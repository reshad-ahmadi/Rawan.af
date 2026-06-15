import { createWriteStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import type { FastifyPluginAsync } from "fastify";
import { env } from "../config/env.js";
import { AppError } from "../errors/AppError.js";
import { authenticate } from "../plugins/auth.js";
import { carService } from "../services/carService.js";
import { assertAllowedImage } from "../utils/upload.js";
import {
  carFiltersSchema,
  carImageParamSchema,
  createCarSchema,
  idParamSchema,
  updateCarSchema,
} from "../validators/schemas.js";

const uploadsDir = path.resolve(process.cwd(), "uploads");

export const carRoutes: FastifyPluginAsync = async (app) => {
  await mkdir(uploadsDir, { recursive: true });

  app.get("/", async (request) => {
    const filters = carFiltersSchema.parse(request.query);
    return carService.list(filters);
  });

  app.get("/:id", async (request) => {
    const { id } = idParamSchema.parse(request.params);
    return carService.getById(id);
  });

  app.post("/", { preHandler: [authenticate] }, async (request, reply) => {
    if (!request.authUser) throw AppError.unauthorized();
    const body = createCarSchema.parse(request.body);
    const car = await carService.create(request.authUser.id, body);
    return reply.code(201).send(car);
  });

  app.put("/:id", { preHandler: [authenticate] }, async (request) => {
    if (!request.authUser) throw AppError.unauthorized();
    const { id } = idParamSchema.parse(request.params);
    const body = updateCarSchema.parse(request.body);
    return carService.update(id, request.authUser.id, body);
  });

  app.delete("/:id", { preHandler: [authenticate] }, async (request) => {
    if (!request.authUser) throw AppError.unauthorized();
    const { id } = idParamSchema.parse(request.params);
    await carService.remove(id, request.authUser.id);
    return { message: "Car deleted" };
  });

  app.post("/:id/images", { preHandler: [authenticate] }, async (request, reply) => {
    if (!request.authUser) throw AppError.unauthorized();
    const { id } = idParamSchema.parse(request.params);

    const imageUrls: string[] = [];
    let count = 0;

    for await (const part of request.parts()) {
      if (part.type !== "file" || part.fieldname !== "images") {
        continue;
      }

      if (count >= 8) {
        throw AppError.badRequest("Maximum 8 images allowed per upload");
      }

      assertAllowedImage(part.mimetype);
      const ext = path.extname(part.filename).toLowerCase() || ".jpg";
      const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      const filepath = path.join(uploadsDir, filename);

      await pipeline(part.file, createWriteStream(filepath));
      imageUrls.push(`/uploads/${filename}`);
      count += 1;
    }

    if (imageUrls.length === 0) {
      throw AppError.badRequest("No images uploaded");
    }

    const created = await carService.addImages(id, request.authUser.id, imageUrls);
    return reply.code(201).send(created);
  });

  app.delete("/:id/images/:imageId", { preHandler: [authenticate] }, async (request) => {
    if (!request.authUser) throw AppError.unauthorized();
    const { id, imageId } = carImageParamSchema.parse(request.params);
    await carService.removeImage(id, imageId, request.authUser.id);
    return { message: "Image removed" };
  });
};
