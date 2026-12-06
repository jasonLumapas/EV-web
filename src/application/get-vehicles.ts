import type { Vehicle, VehicleRepository } from "@/domain/vehicle";

export class GetVehicles {
  constructor(private readonly vehicles: VehicleRepository) {}

  execute(): Promise<Vehicle[]> {
    return this.vehicles.getAll();
  }
}

export class GetVehicleBySlug {
  constructor(private readonly vehicles: VehicleRepository) {}

  execute(slug: string): Promise<Vehicle | null> {
    return this.vehicles.getBySlug(slug);
  }
}
