import type { Metadata } from "next";
import Words from "@/components/Words";
import Page from "@/components/Page";
import CookieButton from "@/components/CookieButton";

export const metadata: Metadata = { title: "Cookies", description: "Which cookies this website uses and how to change your choice." };
const ga = !!process.env.NEXT_PUBLIC_GA_ID, pixel = !!process.env.NEXT_PUBLIC_META_PIXEL_ID;

export default function Cookies() {
  return (
    <Page>
      <div className="band policy">
      <section><h1><Words text="Cookies" /></h1><p className="lead">What this website stores in your browser, and how to change your mind.</p></section>
      <div className="prose">
        <h2>Necessary</h2>
        <p>One cookie, sa_consent, remembers the choice you made about cookies. It lasts 180 days and holds nothing else.</p>
        <h2>Analytics</h2>
        <p>{ga ? "If you allow it, Google Analytics sets cookies that start with _ga so we can see which pages people visit." : "We don’t use any analytics cookies right now. If we add them, they will only run if you have allowed this group."}</p>
        <h2>Marketing</h2>
        <p>{pixel ? "If you allow it, the Meta Pixel sets cookies that start with _fb so we can measure our ads on Facebook and Instagram." : "We don’t use any marketing cookies right now. If we add them, they will only run if you have allowed this group."}</p>
        <h2>Change your choice</h2>
        <p>You can switch a group on or off at any time.</p>
        <p><CookieButton /></p>
      </div>
      </div>
    </Page>
  );
}
