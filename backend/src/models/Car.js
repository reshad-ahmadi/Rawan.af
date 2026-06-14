const { query } = require("../config/db");

async function createCar(userId, payload) {
  const {
    title,
    brand,
    model,
    year,
    price,
    mileage,
    fuel_type,
    transmission,
    color,
    description,
    location,
    status = "active",
  } = payload;

  const { rows } = await query(
    `
      INSERT INTO cars (
        user_id, title, brand, model, year, price, mileage, fuel_type,
        transmission, color, description, location, status
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      RETURNING *
    `,
    [
      userId,
      title,
      brand,
      model,
      year,
      price,
      mileage,
      fuel_type,
      transmission,
      color,
      description || null,
      location,
      status,
    ],
  );

  return rows[0];
}

function buildFilterQuery(filters) {
  const where = ["c.status = 'active'"];
  const values = [];

  if (filters.search) {
    values.push(`%${filters.search}%`);
    where.push(`(c.title ILIKE $${values.length} OR c.brand ILIKE $${values.length} OR c.model ILIKE $${values.length})`);
  }
  if (filters.brand) {
    values.push(filters.brand);
    where.push(`c.brand ILIKE $${values.length}`);
  }
  if (filters.model) {
    values.push(filters.model);
    where.push(`c.model ILIKE $${values.length}`);
  }
  if (filters.min_price) {
    values.push(Number(filters.min_price));
    where.push(`c.price >= $${values.length}`);
  }
  if (filters.max_price) {
    values.push(Number(filters.max_price));
    where.push(`c.price <= $${values.length}`);
  }
  if (filters.year) {
    values.push(Number(filters.year));
    where.push(`c.year = $${values.length}`);
  }
  if (filters.fuel_type) {
    values.push(filters.fuel_type);
    where.push(`c.fuel_type ILIKE $${values.length}`);
  }
  if (filters.location) {
    values.push(filters.location);
    where.push(`c.location ILIKE $${values.length}`);
  }

  return { where: where.join(" AND "), values };
}

async function listCars(filters = {}) {
  const { where, values } = buildFilterQuery(filters);
  const { rows } = await query(
    `
      SELECT c.*
      FROM cars c
      WHERE ${where}
      ORDER BY c.created_at DESC
    `,
    values,
  );
  return rows;
}

async function getCarById(id) {
  const { rows } = await query("SELECT * FROM cars WHERE id = $1", [id]);
  return rows[0] || null;
}

async function updateCar(id, userId, payload) {
  const { rows } = await query(
    `
      UPDATE cars
      SET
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
      RETURNING *
    `,
    [
      id,
      userId,
      payload.title ?? null,
      payload.brand ?? null,
      payload.model ?? null,
      payload.year ?? null,
      payload.price ?? null,
      payload.mileage ?? null,
      payload.fuel_type ?? null,
      payload.transmission ?? null,
      payload.color ?? null,
      payload.description ?? null,
      payload.location ?? null,
      payload.status ?? null,
    ],
  );
  return rows[0] || null;
}

async function deleteCar(id, userId) {
  const { rowCount } = await query("DELETE FROM cars WHERE id = $1 AND user_id = $2", [id, userId]);
  return rowCount > 0;
}

async function listUserCars(userId) {
  const { rows } = await query("SELECT * FROM cars WHERE user_id = $1 ORDER BY created_at DESC", [userId]);
  return rows;
}

async function listAllCarsAdmin() {
  const { rows } = await query("SELECT * FROM cars ORDER BY created_at DESC");
  return rows;
}

async function deleteCarAdmin(id) {
  const { rowCount } = await query("DELETE FROM cars WHERE id = $1", [id]);
  return rowCount > 0;
}

async function addImage(carId, imageUrl) {
  const { rows } = await query(
    "INSERT INTO car_images (car_id, image_url) VALUES ($1, $2) RETURNING *",
    [carId, imageUrl],
  );
  return rows[0];
}

async function removeImage(imageId, carId) {
  const { rowCount } = await query(
    "DELETE FROM car_images WHERE id = $1 AND car_id = $2",
    [imageId, carId],
  );
  return rowCount > 0;
}

async function listImages(carId) {
  const { rows } = await query("SELECT * FROM car_images WHERE car_id = $1", [carId]);
  return rows;
}

async function addFavorite(userId, carId) {
  const { rows } = await query(
    `
      INSERT INTO favorites (user_id, car_id)
      VALUES ($1, $2)
      ON CONFLICT (user_id, car_id) DO NOTHING
      RETURNING *
    `,
    [userId, carId],
  );
  return rows[0] || null;
}

async function removeFavorite(userId, carId) {
  const { rowCount } = await query(
    "DELETE FROM favorites WHERE user_id = $1 AND car_id = $2",
    [userId, carId],
  );
  return rowCount > 0;
}

async function listFavorites(userId) {
  const { rows } = await query(
    `
      SELECT c.*
      FROM favorites f
      JOIN cars c ON c.id = f.car_id
      WHERE f.user_id = $1
      ORDER BY c.created_at DESC
    `,
    [userId],
  );
  return rows;
}

module.exports = {
  createCar,
  listCars,
  getCarById,
  updateCar,
  deleteCar,
  listUserCars,
  listAllCarsAdmin,
  deleteCarAdmin,
  addImage,
  removeImage,
  listImages,
  addFavorite,
  removeFavorite,
  listFavorites,
};
