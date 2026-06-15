import { AppError } from "../errors/AppError.js";

const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function assertAllowedImage(mimetype: string): void {
  if (!ALLOWED_MIME.has(mimetype)) {
    throw AppError.badRequest("Only jpg, jpeg, png, and webp are allowed");
  }
}
