import type { Metadata } from "next";
import Link from "next/link";
import ServiceArt from "@/components/ServiceArt";
import Words from "@/components/Words";
import Page from "@/components/Page";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Our services",
  description: "One friendly team for everything your brand needs: marketing, social media, branding, video, websites, SEO and more.",
};

export default function Services() {
  return (
    <Page>
      <section className="band page-head"><div><h1><Words text="Our services" accent={1} /></h1><p className="lead">One friendly team for everything your brand needs.</p></div>
        <svg className="orbit" aria-hidden="true" viewBox="0 0 330 180" fill="none">
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx={81 + i * 15} cy="90" rx="46" ry="78" stroke="currentColor" strokeWidth="2" transform={`rotate(${i * 6 - 30} ${81 + i * 15} 90)`} />
          ))}
          <circle cx="245" cy="78" r="31" fill="#ff6036" />
        </svg>
      </section>
      <div className="band svc">
        <details className="service-jump">
          <summary>Jump to a service</summary>
          {services.map(s => <a key={s.slug} href={`#${s.slug}`}>{s.name}</a>)}
        </details>
        <nav aria-label="Services">{services.map((s) => <a key={s.slug} href={`#${s.slug}`}>{s.name}</a>)}</nav>
        <div>
          {services.map((s) => (
            <section key={s.slug} id={s.slug}>
              <div className="svc-top">
                <ServiceArt slug={s.slug} />
                <div><h2>{s.name}</h2><p className="lead">{s.intro}</p></div>
              </div>
              <ul className="chips">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          ))}
          <Link className="btn dark" href="/contact/">Let’s talk</Link>
        </div>
      </div>
    </Page>
  );
}
