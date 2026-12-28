"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["/services/", "Services"],
  ["/#work", "Portfolio"],
  ["/#clients", "Clients"],
  ["/blog/", "Blog"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="top">
      <Link href="/" className="logo" aria-label="Studio Andy, The Think Creative Team, home" onClick={() => setOpen(false)}>
        <img src="/brand/mark.png" width={400} height={364} alt="" />
        <span className="logo-name">
          <img src="/brand/name.png" width={616} height={120} alt="" />
          <span className="logo-tag">The Think Creative Team</span>
        </span>
      </Link>
      <button
        className="menu-btn"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        <i /><i />
      </button>
      <nav id="menu" className={open ? "open" : ""} aria-label="Main">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={!href.includes("#") && path.startsWith(href.slice(0, -1)) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link href="/contact/" className="btn dark in-menu" onClick={() => setOpen(false)}>Let’s talk</Link>
      </nav>
      <Link href="/contact/" className="btn dark cta" onClick={() => setOpen(false)}>Let’s talk</Link>
    </header>
  );
}
