"use client";

import { useEffect, useRef } from "react";

export default function BackToTop() {
  const link = useRef<HTMLAnchorElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const button = link.current!;
    const circle = ring.current!;
    const update = () => {
      const distance = document.documentElement.scrollHeight - innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
      button.hidden = progress === 0;
      circle.style.strokeDashoffset = String(1 - progress);
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a ref={link} className="back-top" href="#top" aria-label="Back to top" hidden>
      <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <circle cx="28" cy="28" r="26" stroke="var(--rule)" strokeWidth="3" />
        <circle ref={ring} cx="28" cy="28" r="26" stroke="#ff6036" strokeWidth="3"
          pathLength="1" strokeDasharray="1" transform="rotate(-90 28 28)" />
        <path d="M28 39V17m-9 9 9-9 9 9" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    </a>
  );
}
