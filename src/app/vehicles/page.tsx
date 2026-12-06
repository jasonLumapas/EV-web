import type { Metadata } from "next";
import { InventoryExplorer } from "@/components/inventory-explorer";
import { getVehicles } from "@/infrastructure/dependencies";

export const metadata: Metadata = { title: "Electric cars for sale" };

export default async function VehiclesPage() {
  const vehicles = await getVehicles.execute();
  return <>
    <section className="page-hero inventory-hero"><div className="wrap"><span className="eyebrow"><span className="eyebrow-line" /> A considered collection</span><h1>Good cars.<br /><span>Good energy.</span></h1><p>Every one of these lovely machines has been picked with care, given a thorough once-over and is looking for its next person.</p><div className="inventory-hero-meta"><span>{String(vehicles.length).padStart(2, "0")} CARS & COUNTING</span><span>ALL FULLY ELECTRIC</span></div></div></section>
    <section className="inventory-section section"><div className="wrap"><InventoryExplorer vehicles={vehicles} /></div></section>
    <section className="inventory-help"><div className="wrap inventory-help-inner"><div><span className="eyebrow eyebrow-light">A QUESTION IN YOUR HEAD?</span><h2>We’re all ears.</h2></div><p>First EV? Finding a home charger? Just want to know which one feels right? A real person can help.</p><a className="button button-lime" href="mailto:hello@arcmotors.com">Let’s talk <span aria-hidden="true">↗</span></a></div></section>
  </>;
}
