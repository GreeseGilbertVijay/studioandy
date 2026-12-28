import type { Metadata } from "next";
import Link from "next/link";
import PostCard, { PostCover } from "@/components/PostCard";
import Words from "@/components/Words";
import Page from "@/components/Page";
import { excerpt, posts, type Block } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug)!;
  return { title: p.title, description: excerpt(p), openGraph: { type: "article", title: p.title, description: excerpt(p) } };
}

function Render({ b }: { b: Block }) {
  switch (b.type) {
    case "h2": return <h2>{b.text}</h2>;
    case "h3": return <h3>{b.text}</h3>;
    case "p": return <p>{b.text}</p>;
    case "ul": return <ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case "compare":
      return (
        <div className="compare">
          {b.columns.map((c) => <div key={c.title}><h3>{c.title}</h3><ul>{c.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
        </div>
      );
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const at = posts.findIndex((x) => x.slug === slug);
  const post = posts[at];
  const more = [1, 2].map((n) => (at + n) % posts.length);
  return (
    <Page>
      <article>
        <header className="band page-head post-head">
          <div><Link className="back-blog" href="/blog/" transitionTypes={["return-blog"]}>&larr; All articles</Link><p className="tag">{post.tag}</p><h1><Words text={post.title} /></h1></div>
          <PostCover slug={slug} index={at} />
        </header>
        <div className="band prose">{post.body.map((b, i) => <Render key={i} b={b} />)}
          <Link className="btn dark" href="/contact/">Let’s talk</Link>
        </div>
      </article>
      <section className="band more">
        <div className="head"><h2>Keep reading</h2></div>
        <div className="posts">{more.map((i) => <PostCard key={i} post={posts[i]} index={i} still />)}</div>
      </section>
    </Page>
  );
}
