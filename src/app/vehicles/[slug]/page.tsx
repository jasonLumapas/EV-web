import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { getVehicleBySlug, getVehicles } from "@/infrastructure/dependencies";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const vehicles = await getVehicles.execute();
  return vehicles.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug.execute(slug);
  return { title: vehicle ? `${vehicle.make} ${vehicle.model}` : "Electric car" };
}

export default async function VehicleDetailPage({ params }: Props) {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug.execute(slug);
  if (!vehicle) notFound();

  return <>
    <section className="vehicle-detail-top"><div className="wrap"><Link className="back-link" href="/vehicles">← All electric cars</Link><div className="detail-heading"><div><span className="eyebrow">{vehicle.make} · {vehicle.year}</span><h1>{vehicle.model}</h1><p>{vehicle.color} · {vehicle.category} · {vehicle.seats} seats</p></div><div className="detail-price">${vehicle.price.toLocaleString()}<small>before tax</small></div></div>
      <div className="detail-image"><img src={vehicle.image} alt={vehicle.imageAlt} /><span className="detail-image-tag"><Icon name="spark" /> GOOD THINGS COME IN QUIET PACKAGES</span></div>
    </div></section>
    <section className="section detail-content-section"><div className="wrap detail-content-layout"><div className="detail-overview"><span className="eyebrow">A LITTLE ABOUT THIS ONE</span><h2>Made for the<br />way you <em>move.</em></h2><p>{vehicle.description}</p><div className="feature-list">{vehicle.features.map((feature) => <span key={feature}><Icon name="check" /> {feature}</span>)}</div></div>
      <aside className="detail-specs"><span className="eyebrow">AT A GLANCE</span><div className="spec-row"><span>Estimated range</span><strong>{vehicle.range} mi</strong></div><div className="spec-row"><span>0–60 mph</span><strong>{vehicle.acceleration}</strong></div><div className="spec-row"><span>Top speed</span><strong>{vehicle.topSpeed} mph</strong></div><div className="spec-row"><span>Battery</span><strong>{vehicle.battery}</strong></div><div className="spec-row"><span>Drive</span><strong>{vehicle.drivetrain}</strong></div><a className="button button-dark detail-contact" href={`mailto:hello@arcmotors.com?subject=${encodeURIComponent(`Tell me about the ${vehicle.make} ${vehicle.model}`)}`}>Ask us about this car <Icon name="arrow" /></a><p>Real humans. No pressure. Promise.</p></aside></div></section>
    <section className="detail-bottom-cta"><div className="wrap"><span className="eyebrow eyebrow-light">YOUR NEXT CHAPTER IS CLOSER THAN IT LOOKS</span><h2>Want to meet<br />your <span>{vehicle.make}?</span></h2><a className="button button-lime" href={`mailto:hello@arcmotors.com?subject=${encodeURIComponent(`Book a test drive: ${vehicle.make} ${vehicle.model}`)}`}>Arrange a test drive <Icon name="arrow" /></a></div></section>
  </>;
}
