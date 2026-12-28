import servicesData from "./services.json";
import clientsData from "./clients.json";
import postsData from "./posts.json";

export type Service = { slug: string; name: string; intro: string; items: string[] };
export type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "compare"; columns: { title: string; items: string[] }[] };
export type Post = { slug: string; title: string; tag: string; body: Block[] };

export const services = servicesData as Service[];
export const clients = clientsData as string[];
export const posts = postsData as Post[];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const contact = {
  phone: "+91 99444 44862",
  instagram: "https://www.instagram.com/thestudioandy/",
  instagramName: "@thestudioandy",
};

export const excerpt = (p: Post) => {
  const first = p.body.find((b) => b.type === "p");
  return first && "text" in first ? first.text : "";
};

/** Add projects here. Put images in /public/work, e.g. { title, client, image: "/work/name.jpg" }. */
export const projects: { title: string; client: string; image: string }[] = [];

/** Set to false once the quotes below are real client quotes. */
export const testimonialsAreSamples = true;
export const testimonials = [
  {
    quote:
      "Our food always looked good in real life, but never on Instagram. Studio Andy changed that. Now people tell us they came because of our reels.",
    who: "Restaurant owner",
    field: "Food and hospitality",
  },
  {
    quote:
      "They actually listened. From our logo to our ads, everything now feels like us, and we never had to explain ourselves twice.",
    who: "Boutique founder",
    field: "Fashion and retail",
  },
  {
    quote:
      "Having one team for our social media, ads and videos means no more chasing five different people. They are creative, easy to talk to and always on time.",
    who: "Business owner",
    field: "Local services",
  },
];
