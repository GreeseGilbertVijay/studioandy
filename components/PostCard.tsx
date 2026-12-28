import { ViewTransition } from "react";
import Link from "next/link";
import { excerpt, type Post } from "@/content/site";

const art = [
  <svg key="0" viewBox="0 0 400 240"><path fill="#e7493e" d="M0 0h400v240H0z" /><path fill="#17110f" d="M60 44h180a20 20 0 0 1 20 20v62a20 20 0 0 1-20 20H122l-34 32v-32H60a20 20 0 0 1-20-20V64a20 20 0 0 1 20-20z" /><path fill="#fff" d="M200 100h140a20 20 0 0 1 20 20v52a20 20 0 0 1-20 20h-14v30l-32-30h-94a20 20 0 0 1-20-20v-52a20 20 0 0 1 20-20z" /><g fill="#fff"><circle cx="104" cy="94" r="10" /><circle cx="138" cy="94" r="10" /></g><path fill="#e7493e" d="M270 174c-40-26-21-54 0-36 21-18 40 10 0 36z" /></svg>,
  <svg key="1" viewBox="0 0 400 240"><path fill="#b51a29" d="M0 0h400v240H0z" /><rect x="44" y="36" width="312" height="50" rx="25" fill="#fff" /><g fill="none" stroke="#17110f" strokeWidth="7" strokeLinecap="round"><circle cx="76" cy="59" r="10" /><path d="m84 67 9 9" /></g><path fill="#f3c9c4" d="M112 55h130v11H112z" /><rect x="44" y="106" width="312" height="46" rx="10" fill="#ffc4bd" /><path fill="#17110f" d="M62 120h120v9H62zM62 136h210v6H62z" /><path fill="#fff" d="M44 164h312v46H44z" /><path fill="#b51a29" d="M62 178h150v9H62zM62 194h230v6H62z" /></svg>,
  <svg key="2" viewBox="0 0 400 240"><path fill="#fbd3ce" d="M0 0h400v240H0z" /><g stroke="#17110f" strokeWidth="7"><path d="M90 120 200 62M90 120l110 62M200 62l112-24M200 62l112 48M200 182l112-28M200 182l112 32" /></g><circle cx="90" cy="120" r="42" fill="#e7493e" /><g fill="#17110f"><circle cx="76" cy="112" r="5" /><circle cx="104" cy="112" r="5" /><path d="M68 126h44a22 20 0 0 1-44 0z" /></g><g fill="#fff"><circle cx="200" cy="62" r="24" /><circle cx="200" cy="182" r="24" /></g><g fill="#b51a29"><circle cx="312" cy="38" r="16" /><circle cx="312" cy="110" r="16" /><circle cx="312" cy="154" r="16" /><circle cx="312" cy="214" r="16" /></g></svg>,
  <svg key="3" viewBox="0 0 400 240"><path fill="#17110f" d="M0 0h400v240H0z" /><path fill="#e7493e" d="M56 160h46v80H56zM124 128h46v112h-46zM192 92h46v148h-46zM260 48h46v192h-46z" /><path fill="#b51a29" d="M56 160h12v80H56zM124 128h12v112h-12zM192 92h12v148h-12zM260 48h12v192h-12z" /><path fill="#fff" stroke="#17110f" strokeWidth="7" strokeLinejoin="round" d="m292 92 66 60-30 3 17 36-19 9-17-37-20 22z" /></svg>,
];

export default function PostCard({ post, index, level: H = "h3", still }: { post: Post; index: number; level?: "h2" | "h3"; still?: boolean }) {
  return (
    <article className="post-card">
      <PostCover slug={post.slug} index={index} still={still} />
      <p className="tag">{post.tag}</p>
      <H><Link href={`/blog/${post.slug}/`}>{post.title}</Link></H>
      <p className="ex">{excerpt(post)}</p>
    </article>
  );
}

/** The same name on the card and on the article lets the picture travel between the two pages.
    "still" is for the Keep reading cards, so only the picture that was clicked travels. */
export function PostCover({ slug, index, still }: { slug: string; index: number; still?: boolean }) {
  const cover = <div className="cover" aria-hidden="true">{art[index % art.length]}</div>;
  if (still) return cover;
  return <ViewTransition name={`cover-${slug}`} share="cover-move" default="none">{cover}</ViewTransition>;
}
