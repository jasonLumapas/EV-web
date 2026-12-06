"use client";

import { useMemo, useState } from "react";
import { VehicleCard } from "@/components/vehicle-card";
import type { Vehicle, VehicleCategory } from "@/domain/vehicle";

const categories: ("All cars" | VehicleCategory)[] = ["All cars", "SUV", "Sedan", "Coupe"];
const priceOptions = ["Any price", "Under $45k", "$45k–$60k", "$60k+"];

export function InventoryExplorer({ vehicles }: { vehicles: Vehicle[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All cars");
  const [price, setPrice] = useState(priceOptions[0]);
  const filtered = useMemo(() => vehicles.filter((vehicle) => {
    const inCategory = category === "All cars" || vehicle.category === category;
    const inPrice = price === "Any price" || price === "Under $45k" && vehicle.price < 45000 || price === "$45k–$60k" && vehicle.price >= 45000 && vehicle.price <= 60000 || price === "$60k+" && vehicle.price > 60000;
    return inCategory && inPrice;
  }), [vehicles, category, price]);

  return <>
    <div className="inventory-controls">
      <div className="category-tabs" aria-label="Filter by vehicle type">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? "category-tab is-active" : "category-tab"}>{item}</button>)}</div>
      <label className="price-select-label"><span className="sr-only">Filter by price</span><select value={price} onChange={(event) => setPrice(event.target.value)}>{priceOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
    </div>
    <div className="inventory-result-line"><p><strong>{filtered.length} thoughtfully chosen cars</strong><span> All electric. All ready for your next chapter.</span></p><span>Prices in USD</span></div>
    {filtered.length ? <div className="vehicle-grid">{filtered.map((vehicle) => <VehicleCard key={vehicle.slug} vehicle={vehicle} />)}</div> : <div className="empty-state"><h3>Nothing in this lane just yet.</h3><p>Try a different body style or price range.</p><button className="text-button" onClick={() => { setCategory("All cars"); setPrice(priceOptions[0]); }} type="button">Show every car <span aria-hidden="true">→</span></button></div>}
  </>;
}
