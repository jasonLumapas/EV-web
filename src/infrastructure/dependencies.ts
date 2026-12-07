import { GetVehicleBySlug, GetVehicles } from "@/application/get-vehicles";
import { InMemoryVehicleRepository } from "@/infrastructure/in-memory-vehicle-repository";

export const vehicleRepository = new InMemoryVehicleRepository();

export const getVehicles = new GetVehicles(vehicleRepository);
export const getVehicleBySlug = new GetVehicleBySlug(vehicleRepository);
