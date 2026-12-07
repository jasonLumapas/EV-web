import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { storeProfile } from "@/domain/store";

export const metadata: Metadata = { title: "A little about Arc Motors" };

const values = [
  { number: "01", title: "People before horsepower.", text: "We start by asking about your life, your people and the places you go. Then we find a car that feels right." },
  { number: "02", title: "Care is in the details.", text: "Every car is thoughtfully selected, independently inspected and prepared like we’re handing it to a friend." },
  { number: "03", title: "Here for the whole ride.", text: "Questions don’t stop at the sale. We’ll help with charging, road trips and the little things in between." },
];

export default function AboutPage() {
  return <>
    <section className="page-hero about-hero"><div className="wrap"><span className="eyebrow"><span className="eyebrow-line" /> GOOD PEOPLE, GOOD CARS, GOOD ENERGY</span><h1>Buying a car<br />should feel <span>good.</span></h1><p>We started Arc Motors because a big decision deserves a small human touch. And because the future felt a little brighter on electric.</p><div className="about-hero-foot"><span>FIND US AT {storeProfile.location.toUpperCase()}</span><span>OPEN THE DOOR, WE’RE FRIENDLY</span></div></div></section>
    <section className="about-story-section section"><div className="wrap about-story-grid"><div className="about-photo" role="img" aria-label="A peaceful tree-lined street, the kind of places quiet electric journeys open up"><span className="about-photo-caption">SOMEWHERE BETTER IS ALWAYS A LITTLE CLOSER.</span></div><div className="about-story-copy"><span className="eyebrow">A THOUGHT THAT TURNED INTO A PLACE</span><h2>Not just getting<br />from A to <em>better.</em></h2><p>Back in 2021, we asked ourselves a simple question: what if buying a car felt more like finding a favorite place than getting through a sales pitch?</p><p>That little question turned into Arc Motors: a calm, considered corner of the world for people curious about electric. We handpick cars we believe in, keep the conversation honest and stay in your corner long after the keys are yours.</p><p>Turns out a better way to get around can begin with a better way to be treated.</p><Link className="text-link" href="/vehicles">Come meet your next car <Icon name="arrow" /></Link></div></div></section>
    <section className="values-section section"><div className="wrap"><div className="values-header"><div><span className="eyebrow eyebrow-light">WHAT WE BELIEVE IN</span><h2>The good stuff,<br /><span>always.</span></h2></div><p>Not a long manifesto. Just the things we try to get right, every day.</p></div><div className="values-grid">{values.map((value) => <article className="value-card" key={value.number}><span>{value.number}</span><div><h3>{value.title}</h3><p>{value.text}</p></div><Icon name="arrowUpRight" /></article>)}</div></div></section>
    <section className="about-numbers"><div className="wrap about-numbers-grid"><div><strong>{storeProfile.foundedYear}</strong><span>A little idea became a real place</span></div><div><strong>100%</strong><span>Electric, by choice and with love</span></div><div><strong>1 to 1</strong><span>A real person, all the way through</span></div><div className="about-location"><Icon name="pin" /><span>{storeProfile.location}</span></div></div></section>
    <section className="about-contact"><div className="wrap about-contact-inner"><div><span className="eyebrow eyebrow-light">COME SAY HELLO</span><h2>Good coffee.<br /><span>Great first drives.</span></h2><p>Drop by our home base in {storeProfile.location}. We’ll put the kettle on and save you the good parking spot.</p></div><div className="contact-card"><span>ARC MOTORS · SHOWROOM</span><p>{storeProfile.location}</p><a href={`tel:${storeProfile.phone}`}>{storeProfile.phone}</a><small>{storeProfile.hours}</small><Link className="button button-lime" href="/vehicles">Come take a look <Icon name="arrow" /></Link></div></div></section>
  </>;
}
