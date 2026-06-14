import { pool } from "../db/pool";
import { Car, CreateCarInput } from "../types/car";

export class CarRepository {
  async findAll(): Promise<Car[]> {
    const { rows } = await pool.query<Car>(
      `SELECT id, title, price::float8 AS price, year, mileage, created_at
       FROM cars
       ORDER BY created_at DESC`,
    );
    return rows;
  }

  async findById(id: number): Promise<Car | null> {
    const { rows } = await pool.query<Car>(
      `SELECT id, title, price::float8 AS price, year, mileage, created_at
       FROM cars
       WHERE id = $1`,
      [id],
    );
    return rows[0] ?? null;
  }

  async create(input: CreateCarInput): Promise<Car> {
    const { rows } = await pool.query<Car>(
      `INSERT INTO cars (title, price, year, mileage)
       VALUES ($1, $2, $3, $4)
       RETURNING id, title, price::float8 AS price, year, mileage, created_at`,
      [input.title, input.price, input.year, input.mileage],
    );
    return rows[0];
  }
}
