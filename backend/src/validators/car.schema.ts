import { z } from "zod";

export const createCarSchema = z.object({
  title: z.string().min(2).max(120),
  price: z.number().positive(),
  year: z.number().int().min(1950).max(2100),
  mileage: z.number().int().nonnegative(),
});
