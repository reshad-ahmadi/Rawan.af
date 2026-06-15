import type { FastifyPluginAsync } from "fastify";
import { checkConnection } from "../db/pool.js";
import { env } from "../config/env.js";

export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get("/health", async () => {
    const db = await checkConnection();
    return {
      status: db ? "ok" : "degraded",
      service: "rawan-af-api",
      version: "2.0.0",
      environment: env.NODE_ENV,
      database: db ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    };
  });
};
