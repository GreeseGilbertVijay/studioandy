"use client";

import { useState } from "react";

type Quote = { quote: string; who: string; field: string };
const number = (value: number) => String(value).padStart(2, "0");

export default function Testimonials({ items }: { items: Quote[] }) {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: -1 });
  const move = (step: number) => setSlide(({ index }) => ({
    index: (index + step + items.length) % items.length,
    previous: index,
  }));

  return (
    <div className="quotes" role="region" aria-label="Testimonials" aria-roledescription="carousel">
      <div className="quote-stack" aria-live="polite" aria-atomic="true">
        {items.map(({ who, field, quote }, i) => (
          <figure key={who} aria-hidden={i !== index} className={i === previous ? "leaving" : undefined}>
            <blockquote>{quote}</blockquote>
            <figcaption>
              <span aria-hidden="true" className="quote-avatar">
                {who.split(" ").map(word => word[0]).join("").toUpperCase()}
              </span>
              <span><b>{who}</b>{field}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="quote-nav">
        {[-1, 1].map(step => (
          <button key={step} type="button" onClick={() => move(step)}
            aria-label={step < 0 ? "Previous testimonial" : "Next testimonial"}>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path transform={step < 0 ? "rotate(180 12 12)" : undefined}
                d="M3 12h18m-8-8 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        ))}
        <strong>{number(index + 1)}</strong><span>–</span><span>{number(items.length)}</span>
      </div>
    </div>
  );
}
