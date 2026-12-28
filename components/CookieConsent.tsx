"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Choice = { analytics: boolean; marketing: boolean };
const NAME = "sa_consent";
const GA = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;

function read(): Choice | null {
  const v = document.cookie.match(/(?:^|; )sa_consent=v1\.([01])([01])(?:;|$)/);
  return v ? { analytics: v[1] === "1", marketing: v[2] === "1" } : null;
}
function write(c: Choice) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${NAME}=v1.${+c.analytics}${+c.marketing}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax${secure}`;
}
function addScript(id: string, src: string) {
  if (document.getElementById(id)) return false;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.append(s);
  return true;
}
/** Nothing here runs until the visitor has said yes to that group. */
function load(c: Choice) {
  const w = window as any;
  if (c.analytics && GA && addScript("ga", `https://www.googletagmanager.com/gtag/js?id=${GA}`)) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag("js", new Date());
    w.gtag("config", GA);
  }
  if (c.marketing && PIXEL && !w.fbq) {
    const f: any = (w.fbq = function (...a: unknown[]) {
      f.callMethod ? f.callMethod(...a) : f.queue.push(a);
    });
    w._fbq = f;
    f.push = f;
    f.loaded = true;
    f.version = "2.0";
    f.queue = [];
    addScript("pixel", "https://connect.facebook.net/en_US/fbevents.js");
    f("init", PIXEL);
    f("track", "PageView");
  }
}
function clearCookies(test: RegExp) {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; Domain=${parts.slice(i).join(".")}`)];
  for (const c of document.cookie.split("; ")) {
    const n = c.split("=")[0];
    if (test.test(n)) for (const d of domains) document.cookie = `${n}=; Max-Age=0; Path=/${d}`;
  }
}

export default function CookieConsent() {
  const [banner, setBanner] = useState(false);
  const [draft, setDraft] = useState<Choice>({ analytics: false, marketing: false });
  const dialog = useRef<HTMLDialogElement>(null);

  function openSettings() {
    setDraft(read() ?? { analytics: false, marketing: false });
    dialog.current?.showModal();
  }
  useEffect(() => {
    const saved = read();
    if (saved) load(saved);
    else setBanner(true);
    addEventListener("open-cookie-settings", openSettings);
    return () => removeEventListener("open-cookie-settings", openSettings);
  }, []);

  function save(c: Choice) {
    const before = read();
    write(c);
    setBanner(false);
    dialog.current?.close();
    const offA = before?.analytics && !c.analytics;
    const offM = before?.marketing && !c.marketing;
    if (offA) clearCookies(/^_ga|^_gid/);
    if (offM) clearCookies(/^_fb/);
    // A running tracker can only be stopped by reloading without it.
    if ((offA && GA) || (offM && PIXEL)) location.reload();
    else load(c);
  }

  return (
    <>
      {banner && (
        <section className="cookie" aria-label="Cookie choices">
          <h2>Cookies, your call</h2>
          <p>
            We use one cookie to remember this choice. With your OK, we may also use cookies to measure visits and
            our ads. <Link href="/cookies/">Read more</Link>
          </p>
          <div className="cookie-btns">
            <button className="btn dark" onClick={() => save({ analytics: true, marketing: true })}>Accept all</button>
            <button className="btn dark" onClick={() => save({ analytics: false, marketing: false })}>Reject all</button>
            <button className="btn line" onClick={openSettings}>Settings</button>
          </div>
        </section>
      )}
      <dialog ref={dialog} className="cookie-dialog" aria-labelledby="cookie-title">
        <h2 id="cookie-title">Cookie settings</h2>
        <label className="switch">
          <span><b>Necessary</b>Remembers your cookie choice. Always on.</span>
          <input id="ck-necessary" type="checkbox" checked disabled readOnly />
        </label>
        <label className="switch">
          <span><b>Analytics</b>Helps us see which pages people visit.</span>
          <input
            id="ck-analytics" type="checkbox" checked={draft.analytics}
            onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })}
          />
        </label>
        <label className="switch">
          <span><b>Marketing</b>Helps us measure and tailor our ads.</span>
          <input
            id="ck-marketing" type="checkbox" checked={draft.marketing}
            onChange={(e) => setDraft({ ...draft, marketing: e.target.checked })}
          />
        </label>
        <div className="cookie-btns">
          <button className="btn dark" onClick={() => save(draft)}>Save my choices</button>
          <button className="btn line" onClick={() => dialog.current?.close()}>Cancel</button>
        </div>
      </dialog>
    </>
  );
}
