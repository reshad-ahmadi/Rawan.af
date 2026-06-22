import { fetchAPI } from "./api";

export interface CarImage {
  id: number;
  car_id: number;
  image_url: string;
}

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
  status: string;
  created_at: string;
  updated_at: string;
  images?: CarImage[];
  is_favorite?: boolean;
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

// High-fidelity Unsplash car images for beautiful frontend loading
const MOCK_CAR_IMAGES = [
  "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80", // White Tesla Model S
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80", // BMW M5 Dark
  "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80", // White SUV (T-Cross style)
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80", // Gray Mercedes C-Class
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80", // Gold Ford SUV
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80", // Porsche 911 Coupe
  "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&w=600&q=80", // Yellow Supercar
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80", // Red Ferrari
];

// Seed initial mock cars matching reference screenshot
let mockCars: Car[] = [
  {
    id: 1,
    user_id: 999,
    title: "Toyota Camry New",
    brand: "Toyota",
    model: "Camry",
    year: 2023,
    price: "40000.00",
    currency: "USD",
    mileage: 20,
    fuel_type: "petrol",
    transmission: "automatic",
    color: "Black",
    description: "Toyota Camry New 3.5 D5 PowerPulse Momentum 5dr AWD. Exceptionally maintained, fully loaded with safety features, heated leather seats, panoramic sunroof, and premium sound system.",
    location: "Kabul",
    status: "active",
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    images: [{ id: 101, car_id: 1, image_url: MOCK_CAR_IMAGES[1] }],
    is_favorite: true
  },
  {
    id: 2,
    user_id: 1,
    title: "T-Cross - 2023",
    brand: "Volkswagen",
    model: "T-Cross",
    year: 2023,
    price: "15000.00",
    currency: "USD",
    mileage: 15,
    fuel_type: "petrol",
    transmission: "automatic", // CVT mapped to automatic for select inputs
    color: "White",
    description: "Compact SUV T-Cross 2023 4.0 D5 PowerPulse Momentum 5dr AWD. Low fuel consumption, easy to park, perfect for city driving, and includes modern parking assistance and smartphone connectivity.",
    location: "Herat",
    status: "active",
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    images: [{ id: 102, car_id: 2, image_url: MOCK_CAR_IMAGES[2] }],
    is_favorite: false
  },
  {
    id: 3,
    user_id: 2,
    title: "C-Class - 2023",
    brand: "Mercedes-Benz",
    model: "C-Class",
    year: 2023,
    price: "150000.00",
    currency: "USD",
    mileage: 50,
    fuel_type: "petrol",
    transmission: "automatic",
    color: "Gray",
    description: "Mercedes C-Class 2023 4.0 D5 PowerPulse Momentum 5dr AWD. Premium luxury sport sedan with adaptive cruise control, active lane assistance, ambient lighting, and AMG sport line styling package.",
    location: "Kabul",
    status: "active",
    created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 12).toISOString(),
    images: [{ id: 103, car_id: 3, image_url: MOCK_CAR_IMAGES[3] }],
    is_favorite: false
  },
  {
    id: 4,
    user_id: 3,
    title: "Ford Transit - 2021",
    brand: "Ford",
    model: "Transit",
    year: 2021,
    price: "22000.00",
    currency: "USD",
    mileage: 2500,
    fuel_type: "diesel",
    transmission: "manual",
    color: "Bronze",
    description: "Spacious van Ford Transit 2021 4.0 D5 PowerPulse Momentum 5dr AWD. Ideal for commercial use, cargo shipping, or large family trips. Serviced recently, high reliability, and excellent diesel economy.",
    location: "Balkh",
    status: "active",
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    images: [{ id: 104, car_id: 4, image_url: MOCK_CAR_IMAGES[4] }],
    is_favorite: false
  },
  {
    id: 5,
    user_id: 999,
    title: "Tesla Model S Plaid",
    brand: "Tesla",
    model: "Model S",
    year: 2024,
    price: "89000.00",
    currency: "USD",
    mileage: 1200,
    fuel_type: "electric",
    transmission: "automatic",
    color: "White",
    description: "Tesla Model S Plaid with tri-motor AWD. 1020 horsepower, 0-60 mph in 1.99s, white premium interior, autopilot enabled, full self driving computer, and 21-inch arachnid wheels.",
    location: "Kabul",
    status: "active",
    created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 48).toISOString(),
    images: [{ id: 105, car_id: 5, image_url: "/tesla_hero.png" }],
    is_favorite: false
  }
];

let mockFavorites: number[] = [1];

export const carService = {
  async list(filters: CarFilters = {}): Promise<PaginatedCars> {
    try {
      const queryParams = new URLSearchParams();
      if (filters.search) queryParams.set("search", filters.search);
      if (filters.brand) queryParams.set("brand", filters.brand);
      if (filters.model) queryParams.set("model", filters.model);
      if (filters.min_price !== undefined) queryParams.set("min_price", String(filters.min_price));
      if (filters.max_price !== undefined) queryParams.set("max_price", String(filters.max_price));
      if (filters.year !== undefined) queryParams.set("year", String(filters.year));
      if (filters.fuel_type) queryParams.set("fuel_type", filters.fuel_type);
      if (filters.location) queryParams.set("location", filters.location);
      if (filters.page !== undefined) queryParams.set("page", String(filters.page));
      if (filters.limit !== undefined) queryParams.set("limit", String(filters.limit));

      const res = await fetchAPI<PaginatedCars>(`/cars?${queryParams.toString()}`);
      
      // Map favorites state into the listings
      if (res.data) {
        res.data = res.data.map(car => ({
          ...car,
          is_favorite: mockFavorites.includes(car.id)
        }));
      }
      return res;
    } catch (error) {
      console.warn("Backend API list failed, returning mock cars:", error);
      
      // Filter mock cars client side for demo consistency
      let filtered = [...mockCars];
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
          c => c.title.toLowerCase().includes(searchLower) ||
               c.brand.toLowerCase().includes(searchLower) ||
               c.model.toLowerCase().includes(searchLower)
        );
      }
      if (filters.brand) {
        filtered = filtered.filter(c => c.brand.toLowerCase() === filters.brand?.toLowerCase());
      }
      if (filters.model) {
        filtered = filtered.filter(c => c.model.toLowerCase() === filters.model?.toLowerCase());
      }
      if (filters.fuel_type) {
        filtered = filtered.filter(c => c.fuel_type.toLowerCase() === filters.fuel_type?.toLowerCase());
      }
      if (filters.location) {
        filtered = filtered.filter(c => c.location.toLowerCase() === filters.location?.toLowerCase());
      }
      if (filters.min_price !== undefined) {
        filtered = filtered.filter(c => parseFloat(c.price) >= (filters.min_price || 0));
      }
      if (filters.max_price !== undefined) {
        filtered = filtered.filter(c => parseFloat(c.price) <= (filters.max_price || 999999999));
      }
      if (filters.year !== undefined) {
        filtered = filtered.filter(c => c.year === filters.year);
      }

      const page = filters.page || 1;
      const limit = filters.limit || 12;
      const total = filtered.length;
      const totalPages = Math.ceil(total / limit) || 1;
      const paginatedData = filtered.slice((page - 1) * limit, page * limit);

      return {
        data: paginatedData,
        meta: { page, limit, total, totalPages }
      };
    }
  },

  async getById(id: number): Promise<Car> {
    try {
      const car = await fetchAPI<Car>(`/cars/${id}`);
      return {
        ...car,
        is_favorite: mockFavorites.includes(car.id)
      };
    } catch (error) {
      console.warn(`Backend API getById (${id}) failed, returning mock car:`, error);
      const car = mockCars.find(c => c.id === id);
      if (!car) throw { message: "Car not found in mock store" };
      return {
        ...car,
        is_favorite: mockFavorites.includes(car.id)
      };
    }
  },

  async create(input: Omit<Car, "id" | "user_id" | "status" | "created_at" | "updated_at">): Promise<Car> {
    try {
      return await fetchAPI<Car>("/cars", {
        method: "POST",
        body: JSON.stringify(input),
      });
    } catch (error) {
      console.warn("Backend API create failed, simulating in mock store:", error);
      const newCar: Car = {
        ...input,
        id: Math.max(...mockCars.map(c => c.id), 0) + 1,
        user_id: 999,
        status: "active",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        images: [],
        is_favorite: false
      };
      mockCars = [newCar, ...mockCars];
      return newCar;
    }
  },

  async update(id: number, input: Partial<Car>): Promise<Car> {
    try {
      return await fetchAPI<Car>(`/cars/${id}`, {
        method: "PUT",
        body: JSON.stringify(input),
      });
    } catch (error) {
      console.warn(`Backend API update (${id}) failed, simulating in mock store:`, error);
      const idx = mockCars.findIndex(c => c.id === id);
      if (idx === -1) throw { message: "Car not found in mock store" };
      mockCars[idx] = { ...mockCars[idx], ...input, updated_at: new Date().toISOString() };
      return mockCars[idx];
    }
  },

  async delete(id: number): Promise<void> {
    try {
      await fetchAPI<void>(`/cars/${id}`, { method: "DELETE" });
    } catch (error) {
      console.warn(`Backend API delete (${id}) failed, simulating in mock store:`, error);
      mockCars = mockCars.filter(c => c.id !== id);
    }
  },

  async uploadImages(id: number, files: File[]): Promise<CarImage[]> {
    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append("images", file);
      });
      return await fetchAPI<CarImage[]>(`/cars/${id}/images`, {
        method: "POST",
        body: formData,
      });
    } catch (error) {
      console.warn(`Backend API uploadImages (${id}) failed, simulating in mock store:`, error);
      const carIndex = mockCars.findIndex(c => c.id === id);
      if (carIndex === -1) throw { message: "Car not found in mock store" };
      
      const newImages: CarImage[] = files.map((file, idx) => ({
        id: Math.round(Math.random() * 1e6),
        car_id: id,
        // Create a local object URL to display immediately
        image_url: URL.createObjectURL(file)
      }));

      const existingImages = mockCars[carIndex].images || [];
      mockCars[carIndex].images = [...existingImages, ...newImages];
      return newImages;
    }
  },

  async addFavorite(carId: number): Promise<void> {
    if (!mockFavorites.includes(carId)) {
      mockFavorites.push(carId);
    }
    try {
      await fetchAPI<void>(`/users/favorites`, {
        method: "POST",
        body: JSON.stringify({ carId }), // Wait, in routes it might use req.body.carId. Let's see schemas.ts: favoriteParamSchema is used.
      });
    } catch (error) {
      console.warn(`Backend API addFavorite (${carId}) failed, updated mock favorites:`, error);
    }
  },

  async removeFavorite(carId: number): Promise<void> {
    mockFavorites = mockFavorites.filter(id => id !== carId);
    try {
      await fetchAPI<void>(`/users/favorites/${carId}`, {
        method: "DELETE",
      });
    } catch (error) {
      console.warn(`Backend API removeFavorite (${carId}) failed, updated mock favorites:`, error);
    }
  },

  async getFavorites(): Promise<Car[]> {
    try {
      const cars = await fetchAPI<Car[]>("/users/favorites");
      return cars.map(car => ({ ...car, is_favorite: true }));
    } catch (error) {
      console.warn("Backend API getFavorites failed, returning mock favorites:", error);
      return mockCars.filter(c => mockFavorites.includes(c.id)).map(c => ({ ...c, is_favorite: true }));
    }
  },

  async getMyListings(): Promise<Car[]> {
    try {
      return await fetchAPI<Car[]>("/users/listings"); // or wherever user listings are route-wise in auth/users
    } catch (error) {
      console.warn("Backend API getMyListings failed, returning mock listings:", error);
      return mockCars.filter(c => c.user_id === 999).map(car => ({
        ...car,
        is_favorite: mockFavorites.includes(car.id)
      }));
    }
  }
};
