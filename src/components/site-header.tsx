"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icons";

const links = [
  { href: "/vehicles", label: "Our vehicles" },
  { href: "/offers", label: "Offers" },
  { href: "/about", label: "Our story" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Link href="/" aria-label="Arc Motors home" className="wordmark">
          <span className="wordmark-symbol">a<span>.</span></span>
          <span>ARC<span className="wordmark-light">MOTORS</span></span>
        </Link>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {links.map((link) => <Link onClick={() => setMenuOpen(false)} key={link.href} href={link.href}>{link.label}</Link>)}
          <Link onClick={() => setMenuOpen(false)} className="nav-mobile-cta" href="/vehicles">Find your EV <Icon name="arrow" /></Link>
        </nav>
        <Link className="button button-dark header-cta" href="/vehicles">Find your EV <Icon name="arrow" /></Link>
        <button aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} type="button"><Icon name={menuOpen ? "x" : "menu"} /></button>
      </div>
    </header>
  );
}
