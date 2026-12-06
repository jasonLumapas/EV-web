export type VehicleCategory = "SUV" | "Sedan" | "Coupe";

export type Vehicle = {
  slug: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  price: number;
  range: number;
  rangeUnit: "mi";
  acceleration: string;
  topSpeed: number;
  seats: number;
  drivetrain: string;
  battery: string;
  image: string;
  imageAlt: string;
  color: string;
  badge?: string;
  description: string;
  features: string[];
};

export interface VehicleRepository {
  getAll(): Promise<Vehicle[]>;
  getBySlug(slug: string): Promise<Vehicle | null>;
}
