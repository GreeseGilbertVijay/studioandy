import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import CookieConsent from "@/components/CookieConsent";
import { siteUrl } from "@/content/site";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--display" });
const logo = Jost({ subsets: ["latin"], variable: "--logo" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--body" });

const description =
  "Studio Andy helps you tell your brand’s story in your own voice, reach the people who matter and grow, one idea, one post and one video at a time.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Studio Andy – Digital Agency", template: "%s | Studio Andy" },
  description,
  openGraph: { siteName: "Studio Andy", type: "website", title: "Studio Andy – Digital Agency", description },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${logo.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
