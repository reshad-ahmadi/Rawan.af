import type { FastifyPluginAsync } from "fastify";
import { authRoutes } from "./auth.routes.js";
import { carRoutes } from "./cars.routes.js";
import { healthRoutes } from "./health.routes.js";
import { metaRoutes } from "./meta.routes.js";
import { userRoutes } from "./users.routes.js";

export const apiRoutes: FastifyPluginAsync = async (app) => {
  await app.register(healthRoutes);
  await app.register(metaRoutes);
  await app.register(authRoutes, { prefix: "/auth" });
  await app.register(carRoutes, { prefix: "/cars" });
  await app.register(userRoutes);
};
