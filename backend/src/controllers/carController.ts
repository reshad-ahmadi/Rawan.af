import { Request, Response } from "express";
import { z } from "zod";
import { CarService } from "../services/carService";
import { createCarSchema } from "../validators/car.schema";

export class CarController {
  constructor(private readonly carService: CarService) {}

  list = async (_req: Request, res: Response): Promise<void> => {
    const cars = await this.carService.listCars();
    res.status(200).json(cars);
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ message: "Invalid car id" });
      return;
    }

    const car = await this.carService.getCar(id);
    if (!car) {
      res.status(404).json({ message: "Car not found" });
      return;
    }
    res.status(200).json(car);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    const payload = createCarSchema.parse(req.body);
    const createdCar = await this.carService.addCar(payload);
    res.status(201).json(createdCar);
  };
}

export function isZodError(error: unknown): error is z.ZodError {
  return error instanceof z.ZodError;
}
