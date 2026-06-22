import { DEFAULT_CURRENCY } from "../constants/afghanistan.js";
import { query } from "../db/pool.js";
import type {
  Car,
  CarFilters,
  CarImage,
  CreateCarInput,
  PaginatedCars,
  UpdateCarInput,
} from "../types/car.js";

interface FilterClause {
  where: string;
  values: unknown[];
}

function buildFilterQuery(filters: CarFilters): FilterClause {
  const where = ["c.status = 'active'"];
  const values: unknown[] = [];

  const add = (value: unknown, clause: string) => {
    values.push(value);
    where.push(clause.replace("$n", `$${values.length}`));
  };

  if (filters.search) {
    add(`%${filters.search}%`, "(c.title ILIKE $n OR c.brand ILIKE $n OR c.model ILIKE $n)");
  }
  if (filters.brand) {
    add(filters.brand, "c.brand ILIKE $n");
  }
  if (filters.model) {
    add(filters.model, "c.model ILIKE $n");
  }
  if (filters.min_price !== undefined) {
    add(filters.min_price, "c.price >= $n");
  }
  if (filters.max_price !== undefined) {
    add(filters.max_price, "c.price <= $n");
  }
  if (filters.year !== undefined) {
    add(filters.year, "c.year = $n");
  }
  if (filters.fuel_type) {
    add(filters.fuel_type, "c.fuel_type ILIKE $n");
  }
  if (filters.location) {
    add(filters.location, "c.location = $n");
  }

  return { where: where.join(" AND "), values };
}

export class CarRepository {
  async create(userId: number, input: CreateCarInput): Promise<Car> {
    const { rows } = await query<Car>(
      `INSERT INTO cars (
         user_id, title, brand, model, year, price, currency, mileage,
         fuel_type, transmission, color, description, location, status
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
       RETURNING *`,
      [
        userId,
        input.title,
        input.brand,
        input.model,
        input.year,
        input.price,
        DEFAULT_CURRENCY,
        input.mileage,
        input.fuel_type,
        input.transmission,
        input.color,
        input.description ?? null,
        input.location,
        input.status ?? "active",
      ],
    );
    return rows[0]!;
  }

  async list(filters: CarFilters = {}): Promise<PaginatedCars> {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 20;
    const offset = (page - 1) * limit;
    const { where, values } = buildFilterQuery(filters);

    const countResult = await query<{ total: string }>(
      `SELECT COUNT(*)::text AS total FROM cars c WHERE ${where}`,
      values,
    );
    const total = Number(countResult.rows[0]?.total ?? 0);

    const listValues = [...values, limit, offset];
    const { rows } = await query<Car>(
      `SELECT c.*,
       COALESCE(
         json_agg(
           json_build_object(
             'id', ci.id,
             'car_id', ci.car_id,
             'image_url', ci.image_url
           )
         ) FILTER (WHERE ci.id IS NOT NULL),
         '[]'
       ) AS images
       FROM cars c
       LEFT JOIN car_images ci ON c.id = ci.car_id
       WHERE ${where}
       GROUP BY c.id
       ORDER BY c.created_at DESC
       LIMIT $${listValues.length - 1} OFFSET $${listValues.length}`,
      listValues,
    );

    return {
      data: rows,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async findById(id: number): Promise<Car | null> {
    const { rows } = await query<Car>("SELECT * FROM cars WHERE id = $1", [id]);
    return rows[0] ?? null;
  }

  async update(id: number, userId: number, input: UpdateCarInput): Promise<Car | null> {
    const { rows } = await query<Car>(
      `UPDATE cars SET
         title = COALESCE($3, title),
         brand = COALESCE($4, brand),
         model = COALESCE($5, model),
         year = COALESCE($6, year),
         price = COALESCE($7, price),
         mileage = COALESCE($8, mileage),
         fuel_type = COALESCE($9, fuel_type),
         transmission = COALESCE($10, transmission),
         color = COALESCE($11, color),
         description = COALESCE($12, description),
         location = COALESCE($13, location),
         status = COALESCE($14, status),
         updated_at = NOW()
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [
        id,
        userId,
        input.title ?? null,
        input.brand ?? null,
        input.model ?? null,
        input.year ?? null,
        input.price ?? null,
        input.mileage ?? null,
        input.fuel_type ?? null,
        input.transmission ?? null,
        input.color ?? null,
        input.description ?? null,
        input.location ?? null,
        input.status ?? null,
      ],
    );
    return rows[0] ?? null;
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const { rowCount } = await query("DELETE FROM cars WHERE id = $1 AND user_id = $2", [
      id,
      userId,
    ]);
    return (rowCount ?? 0) > 0;
  }

  async listByUser(userId: number): Promise<Car[]> {
    const { rows } = await query<Car>(
      `SELECT c.*,
       COALESCE(
         json_agg(
           json_build_object(
             'id', ci.id,
             'car_id', ci.car_id,
             'image_url', ci.image_url
           )
         ) FILTER (WHERE ci.id IS NOT NULL),
         '[]'
       ) AS images
       FROM cars c
       LEFT JOIN car_images ci ON c.id = ci.car_id
       WHERE c.user_id = $1
       GROUP BY c.id
       ORDER BY c.created_at DESC`,
      [userId],
    );
    return rows;
  }

  async listAllAdmin(): Promise<Car[]> {
    const { rows } = await query<Car>("SELECT * FROM cars ORDER BY created_at DESC");
    return rows;
  }

  async deleteAdmin(id: number): Promise<boolean> {
    const { rowCount } = await query("DELETE FROM cars WHERE id = $1", [id]);
    return (rowCount ?? 0) > 0;
  }

  async addImage(carId: number, imageUrl: string): Promise<CarImage> {
    const { rows } = await query<CarImage>(
      "INSERT INTO car_images (car_id, image_url) VALUES ($1, $2) RETURNING *",
      [carId, imageUrl],
    );
    return rows[0]!;
  }

  async removeImage(imageId: number, carId: number): Promise<boolean> {
    const { rowCount } = await query("DELETE FROM car_images WHERE id = $1 AND car_id = $2", [
      imageId,
      carId,
    ]);
    return (rowCount ?? 0) > 0;
  }

  async listImages(carId: number): Promise<CarImage[]> {
    const { rows } = await query<CarImage>(
      "SELECT * FROM car_images WHERE car_id = $1 ORDER BY id ASC",
      [carId],
    );
    return rows;
  }

  async addFavorite(userId: number, carId: number): Promise<void> {
    await query(
      `INSERT INTO favorites (user_id, car_id) VALUES ($1, $2)
       ON CONFLICT (user_id, car_id) DO NOTHING`,
      [userId, carId],
    );
  }

  async removeFavorite(userId: number, carId: number): Promise<boolean> {
    const { rowCount } = await query("DELETE FROM favorites WHERE user_id = $1 AND car_id = $2", [
      userId,
      carId,
    ]);
    return (rowCount ?? 0) > 0;
  }

  async listFavorites(userId: number): Promise<Car[]> {
    const { rows } = await query<Car>(
      `SELECT c.*,
       COALESCE(
         json_agg(
           json_build_object(
             'id', ci.id,
             'car_id', ci.car_id,
             'image_url', ci.image_url
           )
         ) FILTER (WHERE ci.id IS NOT NULL),
         '[]'
       ) AS images
       FROM favorites f
       JOIN cars c ON c.id = f.car_id
       LEFT JOIN car_images ci ON c.id = ci.car_id
       WHERE f.user_id = $1
       GROUP BY c.id, f.created_at
       ORDER BY f.created_at DESC`,
      [userId],
    );
    return rows;
  }
}

export const carRepository = new CarRepository();
