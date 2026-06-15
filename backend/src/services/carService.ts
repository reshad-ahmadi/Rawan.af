import { AppError } from "../errors/AppError.js";
import { carRepository } from "../repositories/CarRepository.js";
import type { Car, CarWithImages, PaginatedCars } from "../types/car.js";
import type {
  CarFiltersInput,
  CreateCarInputValidated,
  UpdateCarInputValidated,
} from "../validators/schemas.js";

export class CarService {
  async list(filters: CarFiltersInput): Promise<PaginatedCars> {
    return carRepository.list(filters);
  }

  async getById(id: number): Promise<CarWithImages> {
    const car = await carRepository.findById(id);
    if (!car) {
      throw AppError.notFound("Car not found");
    }
    const images = await carRepository.listImages(id);
    return { ...car, images };
  }

  async create(userId: number, input: CreateCarInputValidated): Promise<Car> {
    return carRepository.create(userId, input);
  }

  async update(id: number, userId: number, input: UpdateCarInputValidated): Promise<Car> {
    const updated = await carRepository.update(id, userId, input);
    if (!updated) {
      throw AppError.notFound("Car not found or not owned by user");
    }
    return updated;
  }

  async remove(id: number, userId: number): Promise<void> {
    const ok = await carRepository.delete(id, userId);
    if (!ok) {
      throw AppError.notFound("Car not found or not owned by user");
    }
  }

  async assertOwner(carId: number, userId: number): Promise<Car> {
    const car = await carRepository.findById(carId);
    if (!car || car.user_id !== userId) {
      throw AppError.notFound("Car not found or not owned by user");
    }
    return car;
  }

  async addImages(carId: number, userId: number, imageUrls: string[]) {
    await this.assertOwner(carId, userId);
    const created = [];
    for (const url of imageUrls) {
      created.push(await carRepository.addImage(carId, url));
    }
    return created;
  }

  async removeImage(carId: number, imageId: number, userId: number): Promise<void> {
    await this.assertOwner(carId, userId);
    const ok = await carRepository.removeImage(imageId, carId);
    if (!ok) {
      throw AppError.notFound("Image not found");
    }
  }

  async myListings(userId: number): Promise<Car[]> {
    return carRepository.listByUser(userId);
  }

  async favorites(userId: number): Promise<Car[]> {
    return carRepository.listFavorites(userId);
  }

  async addFavorite(userId: number, carId: number): Promise<void> {
    const car = await carRepository.findById(carId);
    if (!car) {
      throw AppError.notFound("Car not found");
    }
    await carRepository.addFavorite(userId, carId);
  }

  async removeFavorite(userId: number, carId: number): Promise<void> {
    const ok = await carRepository.removeFavorite(userId, carId);
    if (!ok) {
      throw AppError.notFound("Favorite not found");
    }
  }

  async adminList(): Promise<Car[]> {
    return carRepository.listAllAdmin();
  }

  async adminRemove(id: number): Promise<void> {
    const ok = await carRepository.deleteAdmin(id);
    if (!ok) {
      throw AppError.notFound("Car not found");
    }
  }
}

export const carService = new CarService();
