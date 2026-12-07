import type { KnowledgeDocument } from "@/domain/knowledge-document";
import type { VehicleRepository } from "@/domain/vehicle";
import { offerTerms, storeOffers, storeProfile, buyingSteps } from "@/domain/store";
import type { StoreKnowledgeRepository } from "@/application/store-assistant";

export class StoreKnowledgeBase implements StoreKnowledgeRepository {
  constructor(private readonly vehicles: VehicleRepository) {}

  async getAll(): Promise<KnowledgeDocument[]> {
    const vehicles = await this.vehicles.getAll();

    const storeDocuments: KnowledgeDocument[] = [
      {
        id: "store-about",
        title: "About Arc Motors",
        href: "/about",
        content: `${storeProfile.name} was founded in ${storeProfile.foundedYear}. ${storeProfile.description} Arc Motors is based at ${storeProfile.location}.`,
      },
      {
        id: "store-contact",
        title: "Location, contact and hours",
        href: "/about",
        content: `The Arc Motors showroom is at ${storeProfile.location}. Phone: ${storeProfile.phone}. Email: ${storeProfile.email}. Hours: ${storeProfile.hours}.`,
      },
      {
        id: "store-buying-process",
        title: "How buying from Arc Motors works",
        href: "/about",
        content: buyingSteps
          .map((step) => `${step.title}: ${step.text}`)
          .join("\n"),
      },
      {
        id: "store-offers",
        title: "Current offers and promotion terms",
        href: "/offers",
        content: `${storeOffers
          .map(
            (offer) =>
              `${offer.title} Offer: ${offer.rate} ${offer.unit}. ${offer.text}`,
          )
          .join("\n")}\nTerms: ${offerTerms}`,
      },
      {
        id: "ev-help",
        title: "Electric vehicle and charging help",
        href: "/about",
        content:
          "Arc Motors helps customers who are new to electric cars and can talk through home charging as part of the buying journey. The website does not specify charger models, installation prices, charging-network coverage, warranties, or financing approval criteria. Do not invent those details; invite the customer to contact the store.",
      },
    ];

    const vehicleDocuments: KnowledgeDocument[] = vehicles.map((vehicle) => ({
      id: `vehicle-${vehicle.slug}`,
      title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      href: `/vehicles/${vehicle.slug}`,
      content: [
        `Catalog listing: ${vehicle.year} ${vehicle.make} ${vehicle.model}.`,
        `Category: ${vehicle.category}. Color: ${vehicle.color}. Seats: ${vehicle.seats}.`,
        `Listed price: $${vehicle.price.toLocaleString()} USD before tax.`,
        `Estimated range: ${vehicle.range} ${vehicle.rangeUnit}. Battery: ${vehicle.battery}.`,
        `Acceleration: ${vehicle.acceleration}. Top speed: ${vehicle.topSpeed} mph. Drivetrain: ${vehicle.drivetrain}.`,
        `Features: ${vehicle.features.join(", ")}.`,
        `Description: ${vehicle.description}`,
        "The catalog listing does not confirm live stock availability. Direct stock questions to the store.",
      ].join(" "),
    }));

    return [...storeDocuments, ...vehicleDocuments];
  }
}
