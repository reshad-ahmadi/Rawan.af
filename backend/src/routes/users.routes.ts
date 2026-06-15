import type { FastifyPluginAsync } from "fastify";
import { AppError } from "../errors/AppError.js";
import { authenticate, requireAdmin } from "../plugins/auth.js";
import { AdminService } from "../services/AuthService.js";
import { carService } from "../services/carService.js";
import { adminBlockSchema, favoriteParamSchema, idParamSchema } from "../validators/schemas.js";

export const userRoutes: FastifyPluginAsync = async (app) => {
  const adminService = new AdminService();

  app.get("/users/me/listings", { preHandler: [authenticate] }, async (request) => {
    if (!request.authUser) throw AppError.unauthorized();
    return carService.myListings(request.authUser.id);
  });

  app.get("/favorites", { preHandler: [authenticate] }, async (request) => {
    if (!request.authUser) throw AppError.unauthorized();
    return carService.favorites(request.authUser.id);
  });

  app.post("/favorites/:carId", { preHandler: [authenticate] }, async (request, reply) => {
    if (!request.authUser) throw AppError.unauthorized();
    const { carId } = favoriteParamSchema.parse(request.params);
    await carService.addFavorite(request.authUser.id, carId);
    return reply.code(201).send({ message: "Added to favorites" });
  });

  app.delete("/favorites/:carId", { preHandler: [authenticate] }, async (request) => {
    if (!request.authUser) throw AppError.unauthorized();
    const { carId } = favoriteParamSchema.parse(request.params);
    await carService.removeFavorite(request.authUser.id, carId);
    return { message: "Removed from favorites" };
  });

  app.get("/admin/users", { preHandler: [authenticate, requireAdmin] }, async () =>
    adminService.listUsers(),
  );

  app.delete("/admin/users/:id", { preHandler: [authenticate, requireAdmin] }, async (request) => {
    const { id } = idParamSchema.parse(request.params);
    await adminService.deleteUser(id);
    return { message: "User deleted" };
  });

  app.put("/admin/users/:id/block", { preHandler: [authenticate, requireAdmin] }, async (request) => {
    const { id } = idParamSchema.parse(request.params);
    const { blocked } = adminBlockSchema.parse(request.body ?? {});
    const user = await adminService.setUserBlocked(id, blocked);
    return user;
  });

  app.get("/admin/cars", { preHandler: [authenticate, requireAdmin] }, async () =>
    carService.adminList(),
  );

  app.delete("/admin/cars/:id", { preHandler: [authenticate, requireAdmin] }, async (request) => {
    const { id } = idParamSchema.parse(request.params);
    await carService.adminRemove(id);
    return { message: "Car deleted" };
  });
};
