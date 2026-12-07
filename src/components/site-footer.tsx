import Link from "next/link";
import { Icon } from "@/components/icons";
import { storeProfile } from "@/domain/store";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link href="/" aria-label="Arc Motors home" className="wordmark wordmark-footer"><span className="wordmark-symbol">a<span>.</span></span><span>ARC<span className="wordmark-light">MOTORS</span></span></Link>
            <p>Good cars. Better journeys.<br />A more considered way to go electric.</p>
            <Link className="footer-location" href="/about"><Icon name="pin" /> {storeProfile.location}</Link>
          </div>
          <div className="footer-links"><h3>Explore</h3><Link href="/vehicles">All electric cars</Link><Link href="/offers">Current offers</Link><Link href="/about">Our story</Link></div>
          <div className="footer-links"><h3>We’re here to help</h3><a href={`mailto:${storeProfile.email}`}>{storeProfile.email}</a><a href={`tel:${storeProfile.phone}`}>{storeProfile.phone}</a><span>{storeProfile.hours}</span></div>
          <div className="footer-newsletter"><span className="eyebrow eyebrow-light">A little good news</span><h3>Better driving starts in your inbox.</h3><Link href="/offers" className="footer-submit">See what’s on <Icon name="arrow" /></Link></div>
        </div>
        <div className="footer-bottom"><span>© 2025 Arc Motors. All journeys welcome.</span><div><Link href="/about">Privacy</Link><Link href="/about">Accessibility</Link></div><span className="footer-note"><Icon name="bolt" /> Thoughtfully electric</span></div>
      </div>
    </footer>
  );
}
