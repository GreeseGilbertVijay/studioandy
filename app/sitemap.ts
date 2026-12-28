import type { MetadataRoute } from "next";
import { posts, siteUrl } from "@/content/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services/", "/blog/", "/contact/", "/cookies/", ...posts.map((p) => `/blog/${p.slug}/`)].map((p) => ({ url: new URL(p, siteUrl).href }));
}
