import { z } from "zod";
import { AFGHAN_PROVINCES, CAR_STATUSES, FUEL_TYPES, TRANSMISSION_TYPES } from "../constants/afghanistan.js";

export const registerSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(20).optional(),
  password: z.string().min(8).max(128),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const updateProfileSchema = z.object({
  full_name: z.string().trim().min(2).max(120).optional(),
  phone: z.string().trim().max(20).optional(),
});

export const changePasswordSchema = z.object({
  current_password: z.string().min(1),
  new_password: z.string().min(8).max(128),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

export const carFiltersSchema = z.object({
  search: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  model: z.string().trim().optional(),
  min_price: z.coerce.number().nonnegative().optional(),
  max_price: z.coerce.number().nonnegative().optional(),
  year: z.coerce.number().int().optional(),
  fuel_type: z.enum(FUEL_TYPES).optional(),
  location: z.enum(AFGHAN_PROVINCES).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const createCarSchema = z.object({
  title: z.string().trim().min(3).max(200),
  brand: z.string().trim().min(1).max(80),
  model: z.string().trim().min(1).max(80),
  year: z.number().int().min(1980).max(new Date().getFullYear() + 1),
  price: z.number().positive().max(999_999_999_999),
  mileage: z.number().int().nonnegative(),
  fuel_type: z.enum(FUEL_TYPES),
  transmission: z.enum(TRANSMISSION_TYPES),
  color: z.string().trim().min(1).max(40),
  description: z.string().trim().max(5000).optional(),
  location: z.enum(AFGHAN_PROVINCES),
  status: z.enum(CAR_STATUSES).default("active"),
});

export const updateCarSchema = createCarSchema.partial();

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const carImageParamSchema = z.object({
  id: z.coerce.number().int().positive(),
  imageId: z.coerce.number().int().positive(),
});

export const favoriteParamSchema = z.object({
  carId: z.coerce.number().int().positive(),
});

export const adminBlockSchema = z.object({
  blocked: z.boolean().default(true),
});

export type CarFiltersInput = z.infer<typeof carFiltersSchema>;
export type CreateCarInputValidated = z.infer<typeof createCarSchema>;
export type UpdateCarInputValidated = z.infer<typeof updateCarSchema>;
