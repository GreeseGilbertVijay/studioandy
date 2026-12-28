import Link from "next/link";
import Reach from "./Reach";
import CookieButton from "./CookieButton";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <img className="foot-logo" src="/brand/logo.png" width={630} height={510} alt="Studio Andy, The Think Creative Team" />
        <div>
      <p className="foot-line">Every day is a new chance to create, connect and grow.</p>
      <nav aria-label="Footer">
        <Link href="/services/">Services</Link>
        <Link href="/#work">Portfolio</Link>
        <Link href="/#clients">Clients</Link>
        <Link href="/blog/">Blog</Link>
        <Link href="/contact/">Let’s talk</Link>
        <Link href="/cookies/">Cookies</Link>
        <CookieButton />
      </nav>
      <Reach />
        </div>
      </div>
      <div className="foot-copy">
        <p>© {new Date().getFullYear()} Studio Andy. All rights reserved.</p>
      </div>
    </footer>
  );
}
