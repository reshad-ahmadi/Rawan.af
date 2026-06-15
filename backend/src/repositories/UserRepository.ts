import { query } from "../db/pool.js";
import type { PublicUser } from "../types/user.js";

interface UserRow {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  password: string;
  is_admin: boolean;
  is_blocked: boolean;
  created_at: Date;
  updated_at: Date;
}

export function toPublicUser(row: UserRow | null): PublicUser | null {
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

export class UserRepository {
  async create(data: {
    full_name: string;
    email: string;
    phone?: string;
    password: string;
  }): Promise<PublicUser> {
    const { rows } = await query<UserRow>(
      `INSERT INTO users (full_name, email, phone, password)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at`,
      [data.full_name, data.email.toLowerCase(), data.phone ?? null, data.password],
    );
    return toPublicUser(rows[0] ?? null)!;
  }

  async findByEmail(email: string): Promise<UserRow | null> {
    const { rows } = await query<UserRow>("SELECT * FROM users WHERE LOWER(email) = LOWER($1)", [
      email,
    ]);
    return rows[0] ?? null;
  }

  async findById(id: number): Promise<PublicUser | null> {
    const { rows } = await query<UserRow>(
      `SELECT id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at
       FROM users WHERE id = $1`,
      [id],
    );
    return toPublicUser(rows[0] ?? null);
  }

  async findWithPasswordById(id: number): Promise<UserRow | null> {
    const { rows } = await query<UserRow>("SELECT * FROM users WHERE id = $1", [id]);
    return rows[0] ?? null;
  }

  async updateProfile(
    id: number,
    data: { full_name?: string; phone?: string },
  ): Promise<PublicUser | null> {
    const { rows } = await query<UserRow>(
      `UPDATE users
       SET full_name = COALESCE($2, full_name),
           phone = COALESCE($3, phone),
           updated_at = NOW()
       WHERE id = $1
       RETURNING id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at`,
      [id, data.full_name ?? null, data.phone ?? null],
    );
    return toPublicUser(rows[0] ?? null);
  }

  async updatePassword(id: number, passwordHash: string): Promise<void> {
    await query("UPDATE users SET password = $2, updated_at = NOW() WHERE id = $1", [
      id,
      passwordHash,
    ]);
  }

  async listAll(): Promise<PublicUser[]> {
    const { rows } = await query<UserRow>(
      `SELECT id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at
       FROM users ORDER BY created_at DESC`,
    );
    return rows.map((row) => toPublicUser(row)!);
  }

  async deleteById(id: number): Promise<void> {
    await query("DELETE FROM users WHERE id = $1", [id]);
  }

  async setBlocked(id: number, blocked: boolean): Promise<PublicUser | null> {
    const { rows } = await query<UserRow>(
      `UPDATE users SET is_blocked = $2, updated_at = NOW() WHERE id = $1
       RETURNING id, full_name, email, phone, is_admin, is_blocked, created_at, updated_at`,
      [id, blocked],
    );
    return toPublicUser(rows[0] ?? null);
  }
}

export const userRepository = new UserRepository();
