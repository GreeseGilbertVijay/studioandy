import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import Words from "@/components/Words";
import Page from "@/components/Page";
import { posts } from "@/content/site";

export const metadata: Metadata = { title: "Blog", description: "Notes from Studio Andy on social media, SEO, viral marketing and performance marketing." };

export default function Blog() {
  return (
    <Page>
      <section className="band page-head"><h1><Words text="Studio blog" accent={1} /></h1></section>
      <section className="band journal"><div className="posts">{posts.map((p, i) => <PostCard key={p.slug} post={p} index={i} level="h2" />)}</div></section>
    </Page>
  );
}
