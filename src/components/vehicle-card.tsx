import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Vehicle } from "@/domain/vehicle";

type Props = { vehicle: Vehicle; featured?: boolean };

export function VehicleCard({ vehicle, featured = false }: Props) {
  return (
    <article className={featured ? "vehicle-card vehicle-card-featured" : "vehicle-card"}>
      <Link href={`/vehicles/${vehicle.slug}`} className="vehicle-card-image" aria-label={`View ${vehicle.make} ${vehicle.model}`}>
        {vehicle.badge && <span className="vehicle-badge">{vehicle.badge}</span>}
        <img src={vehicle.image} alt={vehicle.imageAlt} />
        <span className="card-image-arrow"><Icon name="arrowUpRight" /></span>
      </Link>
      <div className="vehicle-card-info">
        <div className="vehicle-card-heading"><div><span className="vehicle-make">{vehicle.make} · {vehicle.year}</span><h3>{vehicle.model}</h3></div><span className="card-price">${vehicle.price.toLocaleString()}<small> / before tax</small></span></div>
        <div className="vehicle-card-stats"><span><Icon name="bolt" /> {vehicle.range} mi range</span><span><Icon name="steering" /> {vehicle.acceleration}</span><span>{vehicle.category}</span></div>
      </div>
    </article>
  );
}
