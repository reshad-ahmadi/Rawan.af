const { query } = require("../config/db");

function toPublicUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    full_name: row.full_name,
    email: row.email,
    phone: row.phone,
    is_admin: row.is_admin,
    is_blocked: row.is_blocked,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

async function createUser({ full_name, email, phone, password }) {
  const { rows } = await query(
    `
      INSERT INTO users (full_name, email, phone, password)
      VALUES ($1, $2, $3, $4)
      RETURNING id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at
    `,
    [full_name, email, phone || null, password],
  );
  return rows[0];
}

async function findByEmail(email) {
  const { rows } = await query("SELECT * FROM users WHERE email = $1", [email]);
  return rows[0] || null;
}

async function findById(id) {
  const { rows } = await query(
    `
      SELECT id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at
      FROM users
      WHERE id = $1
    `,
    [id],
  );
  return rows[0] || null;
}

async function findWithPasswordById(id) {
  const { rows } = await query("SELECT * FROM users WHERE id = $1", [id]);
  return rows[0] || null;
}

async function updateProfile(id, { full_name, phone }) {
  const { rows } = await query(
    `
      UPDATE users
      SET
        full_name = COALESCE($2, full_name),
        phone = COALESCE($3, phone),
        updated_at = NOW()
      WHERE id = $1
      RETURNING id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at
    `,
    [id, full_name ?? null, phone ?? null],
  );
  return rows[0] || null;
}

async function updatePassword(id, passwordHash) {
  await query(
    `
      UPDATE users
      SET password = $2, updated_at = NOW()
      WHERE id = $1
    `,
    [id, passwordHash],
  );
}

async function listAll() {
  const { rows } = await query(
    `
      SELECT id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at
      FROM users
      ORDER BY created_at DESC
    `,
  );
  return rows;
}

async function deleteById(id) {
  await query("DELETE FROM users WHERE id = $1", [id]);
}

async function setBlocked(id, blocked) {
  const { rows } = await query(
    `
      UPDATE users
      SET is_blocked = $2, updated_at = NOW()
      WHERE id = $1
      RETURNING id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at
    `,
    [id, blocked],
  );
  return rows[0] || null;
}

module.exports = {
  toPublicUser,
  createUser,
  findByEmail,
  findById,
  findWithPasswordById,
  updateProfile,
  updatePassword,
  listAll,
  deleteById,
  setBlocked,
};
