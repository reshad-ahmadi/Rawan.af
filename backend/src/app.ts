import path from "node:path";
import compress from "@fastify/compress";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import jwt from "@fastify/jwt";
import multipart from "@fastify/multipart";
import rateLimit from "@fastify/rate-limit";
import staticPlugin from "@fastify/static";
import Fastify from "fastify";
import { ZodError } from "zod";
import { env } from "./config/env.js";
import { AppError } from "./errors/AppError.js";
import { apiRoutes } from "./routes/index.js";

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === "production" ? "info" : "debug",
    },
    trustProxy: true,
    requestTimeout: 30_000,
  });

  await app.register(compress, { global: true });
  await app.register(helmet, {
    crossOriginResourcePolicy: { policy: "cross-origin" },
  });
  await app.register(cors, {
    origin: env.CORS_ORIGIN.split(",").map((value) => value.trim()),
    credentials: true,
  });
  await app.register(rateLimit, {
    max: env.RATE_LIMIT_MAX,
    timeWindow: "1 minute",
  });
  await app.register(jwt, {
    secret: env.JWT_SECRET,
    sign: { expiresIn: env.JWT_EXPIRES_IN },
  });
  await app.register(multipart, {
    limits: {
      fileSize: env.UPLOAD_MAX_MB * 1024 * 1024,
      files: 8,
    },
  });

  const uploadsDir = path.resolve(process.cwd(), "uploads");
  await app.register(staticPlugin, {
    root: uploadsDir,
    prefix: "/uploads/",
    decorateReply: false,
  });

  app.setErrorHandler((error: unknown, _request, reply) => {
    if (error instanceof AppError) {
      return reply.code(error.statusCode).send({
        message: error.message,
        code: error.code,
      });
    }

    if (error instanceof ZodError) {
      return reply.code(400).send({
        message: "Validation failed",
        issues: error.flatten(),
      });
    }

    if (
      typeof error === "object" &&
      error !== null &&
      "validation" in error &&
      (error as { validation?: unknown }).validation
    ) {
      return reply.code(400).send({
        message: "Validation failed",
        issues: (error as { validation: unknown }).validation,
      });
    }

    app.log.error(error);
    return reply.code(500).send({ message: "Internal server error" });
  });

  app.setNotFoundHandler((_request, reply) => {
    reply.code(404).send({ message: "Route not found" });
  });

  await app.register(apiRoutes, { prefix: "/api" });

  return app;
}
