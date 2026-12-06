import Link from "next/link";
import { Icon } from "@/components/icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { VehicleCard } from "@/components/vehicle-card";
import { getVehicles } from "@/infrastructure/dependencies";

const steps = [
  { number: "01", title: "Tell us what matters", text: "A little adventure? A shorter commute? We'll help you find the electric car that fits your actual life." },
  { number: "02", title: "Take the better drive", text: "Come by, get comfortable and take your favorites for a proper spin. No pressure, just good roads." },
  { number: "03", title: "Enjoy the new feeling", text: "We'll make the details simple, sort the home charging and have you on your way in no time." },
];

export default async function HomePage() {
  const vehicles = await getVehicles.execute();
  const featured = vehicles.slice(0, 3);

  return <>
    <section className="hero">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A better kind of car buying</span>
          <h1>Find your<br />kind of <span>electric.</span></h1>
          <p>Less figuring-it-out. More that’s-the-one. Thoughtfully chosen electric cars, with real humans to help you choose yours.</p>
          <div className="hero-actions"><Link className="button button-lime" href="/vehicles">Meet your next car <Icon name="arrow" /></Link><Link className="hero-text-link" href="/about">Get to know us <span aria-hidden="true">↗</span></Link></div>
          <div className="hero-social-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><div className="stars" aria-label="five star rating">★★★★★</div><p>Good journeys begin with good people.</p></div></div>
        </div>
        <div className="hero-art" role="img" aria-label="A midnight-blue electric car in a modern city at twilight">
          <div className="hero-art-glow" />
          <div className="hero-art-shade" />
          <div className="hero-art-caption"><span>THE OPEN ROAD, REIMAGINED</span><span>01 / 03</span></div>
          <div className="hero-range-card"><span className="range-icon"><Icon name="bolt" /></span><span><strong>Just plug in.</strong><small>The rest feels like freedom.</small></span><span className="range-dot" /></div>
        </div>
      </div>
      <div className="hero-bottom wrap"><span>DRIVE ELECTRIC, FEEL MORE</span><span className="hero-bottom-line" /><span>EST. WITH INTENTION · 2021</span></div>
    </section>

    <section className="trust-strip"><div className="wrap trust-inner"><p><Icon name="spark" /> A little different. In all the right ways.</p><div className="trust-items"><span><Icon name="check" /> Cars we’d drive ourselves</span><span><Icon name="check" /> Real humans, useful answers</span><span><Icon name="check" /> No awkward showroom stuff</span></div></div></section>

    <section className="section featured-section"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">THE LINEUP</span><h2>A good place<br className="desktop-break" /> to start looking.</h2></div><div className="section-heading-side"><p>Every car we sell has been personally handpicked, properly checked and ready for its next story.</p><Link className="text-link" href="/vehicles">Browse every car <Icon name="arrow" /></Link></div></div>
      <div className="vehicle-grid">{featured.map((vehicle) => <VehicleCard key={vehicle.slug} vehicle={vehicle} featured />)}</div>
      <div className="center-link"><Link className="button button-outline" href="/vehicles">See all electric cars <Icon name="arrow" /></Link></div>
    </div></section>

    <section className="section process-section"><div className="wrap process-layout"><div className="process-intro"><span className="eyebrow eyebrow-light">HERE FOR THE WHOLE JOURNEY</span><h2>Electric is<br /><span>easier</span> with us.</h2><p>From your first “what even is regenerative braking?” to your very first road trip, we’re along for the ride.</p><Link href="/about" className="button button-outline-light">A little more about us <Icon name="arrow" /></Link></div><div className="process-steps">{steps.map((step) => <article className="process-step" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><span className="step-plus" aria-hidden="true">↗</span></article>)}</div></div></section>

    <section className="offer-banner"><div className="offer-banner-art" /><div className="wrap offer-banner-content"><span className="eyebrow eyebrow-light">A LITTLE SOMETHING TO GET YOU MOVING</span><h2>More car.<br />Less upfront.</h2><p>Enjoy 2.9% APR on selected electric favorites. Thoughtful financing for an even brighter first drive.</p><Link className="button button-lime" href="/offers">Explore this month’s offers <Icon name="arrow" /></Link><small>Representative 2.9% APR. Terms and conditions apply.</small></div><span className="banner-side-note">A FRESH CHAPTER STARTS HERE</span></section>

    <section className="testimonial-section section"><div className="wrap testimonial-layout"><div className="testimonial-mark">“</div><div><span className="eyebrow">GOOD WORDS FROM GOOD PEOPLE</span><blockquote>“For the first time, buying a car felt like someone was actually on <em>my</em> side.”</blockquote><div className="quote-credit"><span className="quote-avatar">M</span><span><strong>Maya R.</strong><small>2024 Volvo EX30 driver</small></span><span className="quote-stars">★★★★★</span></div></div></div></section>

    <section className="newsletter-section"><div className="wrap newsletter-inner"><div className="newsletter-copy"><span className="eyebrow eyebrow-light">A NOTE FROM US</span><h2>A more electric<br />inbox. <span>Nothing more.</span></h2><p>Occasional good reads, new arrivals and the odd open road recommendation.</p></div><div className="newsletter-form-wrap"><NewsletterForm /><small>Only good things. Unsubscribe whenever.</small></div></div></section>
  </>;
}
