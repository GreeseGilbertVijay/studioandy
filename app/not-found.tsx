import type { Metadata } from "next";
import Link from "next/link";
import Page from "@/components/Page";
import Reach from "@/components/Reach";
import Texture from "@/components/Texture";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page>
      <section className="band lost textured">
        <Texture light />
        <p className="lost-num" aria-hidden="true">4<i />4</p>
        <h1>This page has scrolled away</h1>
        <p className="lead">The link may be old or mistyped. Let’s get you back to something worth stopping for.</p>
        <div className="row">
          <Link className="btn dark" href="/">Back to home</Link>
          <Link className="btn line" href="/services/">Our services</Link>
          <Link className="btn line" href="/blog/">Blog</Link>
        </div>
        <Reach />
      </section>
    </Page>
  );
}
