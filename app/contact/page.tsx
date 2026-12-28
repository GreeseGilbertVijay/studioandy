import type { Metadata } from "next";
import Page from "@/components/Page";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Let’s talk",
  description: "Tell us a little about your brand and we’ll get back to you soon.",
};
export default function ContactPage() { return <Page><Contact as="h1" /></Page>; }
