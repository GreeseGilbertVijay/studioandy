import type { Metadata } from "next";
import Link from "next/link";
import ServiceArt from "@/components/ServiceArt";
import Texture from "@/components/Texture";
import Page from "@/components/Page";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Our services",
  description: "One friendly team for everything your brand needs: marketing, social media, branding, video, websites, SEO and more.",
};

export default function Services() {
  return (
    <Page>
      <section className="band page-head textured"><Texture /><h1>Our services</h1><p className="lead">One friendly team for everything your brand needs.</p></section>
      <div className="band svc">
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
