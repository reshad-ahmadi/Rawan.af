import type { FastifyReply, FastifyRequest } from "fastify";
import { AppError } from "../errors/AppError.js";
import { userRepository } from "../repositories/UserRepository.js";
import type { JwtPayload, PublicUser } from "../types/user.js";

declare module "fastify" {
  interface FastifyRequest {
    authUser?: PublicUser;
  }
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: JwtPayload;
    user: JwtPayload;
  }
}

export async function authenticate(request: FastifyRequest, _reply: FastifyReply) {
  try {
    const payload = await request.jwtVerify<JwtPayload>();
    const user = await userRepository.findById(payload.id);

    if (!user) {
      throw AppError.unauthorized("Invalid token user");
    }
    if (user.is_blocked) {
      throw AppError.forbidden("User is blocked");
    }

    request.authUser = user;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw AppError.unauthorized("Invalid or expired token");
  }
}

export async function requireAdmin(request: FastifyRequest, _reply: FastifyReply) {
  if (!request.authUser?.is_admin) {
    throw AppError.forbidden("Admin access required");
  }
}
