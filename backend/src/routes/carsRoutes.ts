import { Router } from "express";
import { CarController } from "../controllers/carController";
import { CarRepository } from "../repositories/CarRepository";
import { CarService } from "../services/carService";

const carRepository = new CarRepository();
const carService = new CarService(carRepository);
const carController = new CarController(carService);

export const carsRouter = Router();

carsRouter.get("/", carController.list);
carsRouter.get("/:id", carController.getById);
carsRouter.post("/", carController.create);
