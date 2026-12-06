"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return <form className="newsletter-form" onSubmit={handleSubmit}>
    {submitted ? <p className="newsletter-success" role="status" aria-live="polite"><Icon name="check" /> You’re on the list. Talk soon.</p> : <><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" autoComplete="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required /><button type="submit" aria-label="Sign up for updates"><Icon name="arrow" /></button></>}
  </form>;
}
