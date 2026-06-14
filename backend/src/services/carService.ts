import { CarRepository } from "../repositories/CarRepository";
import { CreateCarInput } from "../types/car";

export class CarService {
  constructor(private readonly carRepository: CarRepository) {}

  listCars() {
    return this.carRepository.findAll();
  }

  getCar(id: number) {
    return this.carRepository.findById(id);
  }

  addCar(input: CreateCarInput) {
    return this.carRepository.create(input);
  }
}
