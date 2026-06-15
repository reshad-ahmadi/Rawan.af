import rateLimit from "@fastify/rate-limit";
import type { FastifyPluginAsync } from "fastify";
import { env } from "../config/env.js";
import { AppError } from "../errors/AppError.js";
import { authenticate } from "../plugins/auth.js";
import { AuthService } from "../services/AuthService.js";
import {
  changePasswordSchema,
  loginSchema,
  registerSchema,
  updateProfileSchema,
} from "../validators/schemas.js";

export const authRoutes: FastifyPluginAsync = async (app) => {
  await app.register(rateLimit, {
    max: env.RATE_LIMIT_AUTH_MAX,
    timeWindow: "1 minute",
  });

  const authService = new AuthService(app);

  app.post("/register", async (request, reply) => {
    const body = registerSchema.parse(request.body);
    const result = await authService.register(body);
    return reply.code(201).send(result);
  });

  app.post("/login", async (request, reply) => {
    const body = loginSchema.parse(request.body);
    const result = await authService.login(body);
    return reply.send(result);
  });

  app.post("/logout", { preHandler: [authenticate] }, async () => ({
    message: "Logout successful on client side",
  }));

  app.get("/profile", { preHandler: [authenticate] }, async (request) => request.authUser);

  app.put("/profile", { preHandler: [authenticate] }, async (request) => {
    const body = updateProfileSchema.parse(request.body);
    if (!request.authUser) throw AppError.unauthorized();
    return authService.updateProfile(request.authUser.id, body);
  });

  app.put("/change-password", { preHandler: [authenticate] }, async (request) => {
    const body = changePasswordSchema.parse(request.body);
    if (!request.authUser) throw AppError.unauthorized();
    await authService.changePassword(request.authUser.id, body);
    return { message: "Password changed successfully" };
  });
};
