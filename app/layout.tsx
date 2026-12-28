import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, Jost } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import Header from "@/components/Header";
import CookieConsent from "@/components/CookieConsent";
import { siteUrl } from "@/content/site";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--serif" });
const logo = Jost({ subsets: ["latin"], variable: "--logo" });
const body = Geist({ subsets: ["latin"], variable: "--body" });

const description =
  "Studio Andy helps you tell your brand’s story in your own voice, reach the people who matter and grow, one idea, one post and one video at a time.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Studio Andy – Digital Agency", template: "%s | Studio Andy" },
  description,
  openGraph: { siteName: "Studio Andy", type: "website", title: "Studio Andy – Digital Agency", description },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

const loader =
  'if(location.pathname==="/"&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement.classList;d.add("loading");setTimeout(function(){d.remove("loading","opening")},9000)}';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={`${serif.variable} ${body.variable} ${logo.variable}`}>
      <body id="top">
        {/* Runs before the first paint, on the home page only. The timer is a safety net if the page script fails. */}
        <script dangerouslySetInnerHTML={{ __html: loader }} />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <BackToTop />
        <CookieConsent />
      </body>
    </html>
  );
}
