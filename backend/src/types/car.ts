import type { CarStatus } from "../constants/afghanistan.js";

export interface Car {
  id: number;
  user_id: number;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: string;
  currency: string;
  mileage: number;
  fuel_type: string;
  transmission: string;
  color: string;
  description: string | null;
  location: string;
  status: CarStatus;
  created_at: Date;
  updated_at: Date;
  images?: CarImage[];
}

export interface CarImage {
  id: number;
  car_id: number;
  image_url: string;
}

export interface CarWithImages extends Car {
  images: CarImage[];
}

export interface PaginatedMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedCars {
  data: Car[];
  meta: PaginatedMeta;
}

export interface CarFilters {
  search?: string;
  brand?: string;
  model?: string;
  min_price?: number;
  max_price?: number;
  year?: number;
  fuel_type?: string;
  location?: string;
  page?: number;
  limit?: number;
}

export interface CreateCarInput {
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  color: string;
  description?: string;
  location: string;
  status?: CarStatus;
}

export type UpdateCarInput = Partial<CreateCarInput>;
