export type Car = {
  id: number;
  title: string;
  price: number;
  year: number;
  mileage: number;
  created_at: Date;
};

export type CreateCarInput = {
  title: string;
  price: number;
  year: number;
  mileage: number;
};
