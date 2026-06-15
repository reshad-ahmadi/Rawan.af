import { query } from "./pool.js";

export async function runMigrations(): Promise<void> {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      password TEXT NOT NULL,
      is_admin BOOLEAN NOT NULL DEFAULT FALSE,
      is_blocked BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS cars (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      brand TEXT NOT NULL,
      model TEXT NOT NULL,
      year INTEGER NOT NULL CHECK (year >= 1980 AND year <= 2100),
      price NUMERIC(14,2) NOT NULL CHECK (price >= 0),
      currency CHAR(3) NOT NULL DEFAULT 'AFN',
      mileage INTEGER NOT NULL CHECK (mileage >= 0),
      fuel_type TEXT NOT NULL,
      transmission TEXT NOT NULL,
      color TEXT NOT NULL,
      description TEXT,
      location TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS car_images (
      id SERIAL PRIMARY KEY,
      car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
      image_url TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS favorites (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(user_id, car_id)
    );
  `);

  await query(`ALTER TABLE cars ADD COLUMN IF NOT EXISTS currency CHAR(3) NOT NULL DEFAULT 'AFN';`);

  const indexes = [
    "CREATE INDEX IF NOT EXISTS idx_users_email ON users (LOWER(email));",
    "CREATE INDEX IF NOT EXISTS idx_cars_user_id ON cars (user_id);",
    "CREATE INDEX IF NOT EXISTS idx_cars_status ON cars (status);",
    "CREATE INDEX IF NOT EXISTS idx_cars_brand ON cars (brand);",
    "CREATE INDEX IF NOT EXISTS idx_cars_model ON cars (model);",
    "CREATE INDEX IF NOT EXISTS idx_cars_year ON cars (year);",
    "CREATE INDEX IF NOT EXISTS idx_cars_price ON cars (price);",
    "CREATE INDEX IF NOT EXISTS idx_cars_location ON cars (location);",
    "CREATE INDEX IF NOT EXISTS idx_cars_created_at ON cars (created_at DESC);",
    "CREATE INDEX IF NOT EXISTS idx_car_images_car_id ON car_images (car_id);",
    "CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites (user_id);",
  ];

  for (const statement of indexes) {
    await query(statement);
  }
}
