"use client";
import { useEffect } from "react";

const TARGETS =
  "main h2:has(.w), .contact h1:has(.w), .head .lead, .head .btn, .spot > .lead, .cards li, .trio div, .quotes, .post-card, .sheet, .svc-top, .svc .chips, .contact-copy .lead, .contact-copy .reach, .foot-top";

/** Brings content in as it is scrolled to. Without JavaScript, or with reduced motion, everything simply shows. */
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      // The large top margin also counts anything a fast scroll has already jumped past.
      { rootMargin: "99999px 0px -8% 0px" },
    );
    const waiting = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    for (const el of waiting) {
      const place = [...(el.parentElement?.children ?? [])].indexOf(el);
      if (el.matches("li, .trio div, figure, article")) el.style.setProperty("--d", `${(place % 3) * 0.09}s`);
      el.classList.add("pre");
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of waiting) el.classList.remove("pre", "in");
    };
  }, []);
  return null;
}
