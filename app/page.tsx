import Link from "next/link";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";
import Phone from "@/components/Phone";
import PostCard from "@/components/PostCard";
import ServiceArt from "@/components/ServiceArt";
import Texture from "@/components/Texture";
import { Burst, Sticker } from "@/components/Stickers";
import Page from "@/components/Page";
import { clients, posts, projects, services, testimonials, testimonialsAreSamples } from "@/content/site";

const tags = ["Digital Marketing", "Social Media", "Branding", "Video & Animation", "Websites", "SEO"];

export default function Home() {
  return (
    <Page>
      <section className="hero textured">
        <Texture light />
        <div className="hero-copy">
          <h1>We don’t just build brands. We help people stop, notice and remember them.</h1>
          <p className="lead">
            Every brand has a story worth telling. At Studio Andy, we help you tell yours in your own voice, reach the
            people who matter and grow, one idea, one post and one video at a time.
          </p>
          <div className="row">
            <Link className="btn dark" href="/#work">See our work</Link>
            <Link className="btn line" href="/services/">What we do</Link>
          </div>
        </div>
        <div className="hero-art">
          <Phone />
          <Sticker className="s1"><Burst lines={["Stop", "scrolling."]} fill="#b51a29" ink="#fff" /></Sticker>
          <Sticker className="s2"><span>We create it.</span></Sticker>
          <Sticker className="s3"><span>Impossible<br />to ignore</span></Sticker>
        </div>
      </section>

      <ul className="tags" aria-label="What we do">{tags.map((t) => <li key={t}>{t}</li>)}</ul>

      <section className="band spot textured">
        <Texture />
        <h2>We don’t wait for the spotlight. We create it.</h2>
        <p className="lead">
          We put people, places and brands in front of the right eyes, with creative ideas and digital marketing that
          really works.
        </p>
        <div className="trio">
          <div><h3>Every place has a story. Every brand has a possibility.</h3><p>We love turning travel, lifestyle and brand stories into content that people enjoy watching and sharing.</p></div>
          <div><h3>Stop scrolling. Start discovering.</h3><p>There is so much out there, from destinations and lifestyle to social media trends and brands, and there is always something new waiting to be found.</p></div>
          <div><h3>Every day is a new chance to create, connect and grow.</h3><p>We bring people, places and ideas together through content and campaigns that are worth remembering.</p></div>
        </div>
      </section>

      <section className="band textured" id="services">
        <Texture light />
        <div className="head"><h2>Our services</h2><p className="lead">One friendly team for everything your brand needs.</p></div>
        <ul className="cards">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/#${s.slug}`}>
                <ServiceArt slug={s.slug} />
                <h3>{s.name}</h3>
                <p>{s.intro}</p>
                <span className="go">{s.items.length} services</span>
              </Link>
            </li>
          ))}
          <li className="ask">
            <Link href="/contact/">
              <h3>Got an idea, a question, or just want to say hi?</h3>
              <span className="go">Let’s talk</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="band work textured" id="work">
        <Texture />
        <div className="head"><h2>Portfolio</h2><p className="lead">Work we’re proud of, made to stop the scroll.</p></div>
        {projects.length ? (
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.image}><img src={p.image} alt={`${p.title} for ${p.client}`} loading="lazy" /><h3>{p.title}</h3><p>{p.client}</p></li>
            ))}
          </ul>
        ) : (
          <div className="sheet">
            <svg viewBox="0 0 1200 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g fill="#fdefed" stroke="#d4372d" strokeWidth="3" strokeDasharray="10 9">
                <rect x="50" y="46" width="230" height="288" rx="22" transform="rotate(-4 165 190)" />
                <circle cx="420" cy="122" r="86" /><rect x="334" y="238" width="180" height="96" rx="48" />
                <rect x="566" y="50" width="270" height="180" rx="22" transform="rotate(3 700 140)" />
                <rect x="590" y="262" width="220" height="74" rx="16" />
                <rect x="894" y="44" width="256" height="146" rx="22" transform="rotate(-2 1020 117)" />
                <circle cx="966" cy="272" r="66" /><rect x="1056" y="216" width="98" height="116" rx="18" />
              </g>
            </svg>
            <p>Project images will be added here soon.</p>
          </div>
        )}
      </section>

      <section className="clients textured" id="clients">
        <Texture light />
        <div className="head"><h2>Our clients</h2><p className="lead">Thank you to every brand that trusted us with its story.</p></div>
        <Marquee names={clients} />
      </section>

      <section className="band words textured">
        <Texture />
        <div className="head"><h2>Kind words from the people we’ve worked with</h2>
          {testimonialsAreSamples && <p className="draft">Sample quotes for the draft. Real client quotes will replace these before launch.</p>}
        </div>
        <div className="quotes">
          {testimonials.map((t) => (
            <figure key={t.who}><blockquote>“{t.quote}”</blockquote><figcaption><b>{t.who}</b>{t.field}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="head"><h2>From the blog</h2><Link className="btn line" href="/blog/">All articles</Link></div>
        <div className="posts">{posts.map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}</div>
      </section>

      <Contact />
    </Page>
  );
}
