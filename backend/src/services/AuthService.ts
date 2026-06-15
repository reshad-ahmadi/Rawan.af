import bcrypt from "bcryptjs";
import type { FastifyInstance } from "fastify";
import { AppError } from "../errors/AppError.js";
import { userRepository } from "../repositories/UserRepository.js";
import type { AuthResponse, PublicUser } from "../types/user.js";
import type {
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
  UpdateProfileInput,
} from "../validators/schemas.js";

const BCRYPT_ROUNDS = 12;

export class AuthService {
  constructor(private readonly app: FastifyInstance) {}

  private signToken(user: PublicUser): string {
    return this.app.jwt.sign({
      id: user.id,
      email: user.email,
      is_admin: user.is_admin,
    });
  }

  async register(input: RegisterInput): Promise<AuthResponse> {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw AppError.conflict("Email is already registered");
    }

    const hash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
    const user = await userRepository.create({
      full_name: input.full_name,
      email: input.email,
      phone: input.phone,
      password: hash,
    });

    return { token: this.signToken(user), user };
  }

  async login(input: LoginInput): Promise<AuthResponse> {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw AppError.unauthorized("Invalid credentials");
    }
    if (user.is_blocked) {
      throw AppError.forbidden("User is blocked");
    }

    const valid = await bcrypt.compare(input.password, user.password);
    if (!valid) {
      throw AppError.unauthorized("Invalid credentials");
    }

    const publicUser = (await userRepository.findById(user.id))!;
    return { token: this.signToken(publicUser), user: publicUser };
  }

  async updateProfile(userId: number, input: UpdateProfileInput): Promise<PublicUser> {
    const updated = await userRepository.updateProfile(userId, input);
    if (!updated) {
      throw AppError.notFound("User not found");
    }
    return updated;
  }

  async changePassword(userId: number, input: ChangePasswordInput): Promise<void> {
    const user = await userRepository.findWithPasswordById(userId);
    if (!user) {
      throw AppError.notFound("User not found");
    }

    const valid = await bcrypt.compare(input.current_password, user.password);
    if (!valid) {
      throw AppError.unauthorized("Current password is incorrect");
    }

    const hash = await bcrypt.hash(input.new_password, BCRYPT_ROUNDS);
    await userRepository.updatePassword(userId, hash);
  }
}

export class AdminService {
  async listUsers(): Promise<PublicUser[]> {
    return userRepository.listAll();
  }

  async deleteUser(id: number): Promise<void> {
    await userRepository.deleteById(id);
  }

  async setUserBlocked(id: number, blocked: boolean): Promise<PublicUser> {
    const updated = await userRepository.setBlocked(id, blocked);
    if (!updated) {
      throw AppError.notFound("User not found");
    }
    return updated;
  }
}
