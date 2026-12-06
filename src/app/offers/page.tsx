import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Electric car offers & extras" };

const offers = [
  { number: "01", title: "A little extra breathing room.", rate: "2.9%", unit: "APR", text: "Thoughtful financing on selected new electric cars. More car, less upfront." },
  { number: "02", title: "A brighter start at home.", rate: "$750", unit: "TOWARD CHARGING", text: "A little help getting your home charging setup ready for that first plug-in." },
  { number: "03", title: "An old favorite meets a new one.", rate: "$1,000", unit: "TRADE-IN BONUS", text: "Bring in your current car and take a little more with you toward the next chapter." },
];

export default function OffersPage() {
  return <>
    <section className="page-hero offers-hero"><div className="wrap"><span className="eyebrow"><span className="eyebrow-line" /> A nice little head start</span><h1>Good things<br /><span>come your way.</span></h1><p>A few thoughtful extras to make your first electric journey feel even better.</p><div className="offers-hero-art" role="img" aria-label="A softly lit electric vehicle in a warm modern space"><div className="offer-stamp"><span>A FRESH START</span><strong>feels<br />good.</strong><small>ARC MOTORS · EST. 2021</small></div></div></div></section>
    <section className="offers-list-section section"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">THIS MONTH, MADE A LITTLE NICER</span><h2>Something good<br />for your next move.</h2></div><p>All the lovely details of our current offers, in one easy place.</p></div><div className="offers-grid">{offers.map((offer) => <article className="offer-card" key={offer.number}><div className="offer-card-top"><span className="step-number">{offer.number}</span><Icon name="spark" /></div><div className="offer-card-main"><h3>{offer.title}</h3><p>{offer.text}</p></div><div className="offer-value">{offer.rate}<span>{offer.unit}</span></div><p className="offer-disclaimer">On select vehicles. Subject to availability and approval.</p><Link href="/vehicles" className="text-link">See eligible cars <Icon name="arrow" /></Link></article>)}</div><p className="offers-legal">Financing is subject to credit approval. Offers available on select in-stock vehicles while supplies last. Offers cannot be combined. See an Arc Motors guide for full details. Some feelings of new-car joy may be immediate.</p></div></section>
    <section className="offer-cta"><div className="wrap offer-cta-inner"><div><span className="eyebrow eyebrow-light">THE NEXT STEP IS THE FUN ONE</span><h2>Meet the cars behind<br />the good offers.</h2></div><Link className="button button-lime" href="/vehicles">Find your car <Icon name="arrow" /></Link></div></section>
  </>;
}
