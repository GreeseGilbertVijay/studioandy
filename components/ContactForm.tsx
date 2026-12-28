"use client";
import { useState, type FormEvent } from "react";
import { services } from "@/content/site";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "off">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) return setState("off");
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor="f-name">Full name<input id="f-name" name="name" autoComplete="name" required /></label>
      <label htmlFor="f-phone">Phone number<input id="f-phone" name="phone" type="tel" autoComplete="tel" required /></label>
      <label htmlFor="f-email">Email address<input id="f-email" name="email" type="email" autoComplete="email" required /></label>
      <label htmlFor="f-service">Select service
        <select id="f-service" name="service" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
        </select>
      </label>
      <label htmlFor="f-message" className="wide">Message<textarea id="f-message" name="message" rows={5} required /></label>
      <button className="btn dark wide" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="wide form-note" role="status">
        {state === "sent" && "Thank you. Your message is with us and we’ll get back to you soon."}
        {state === "error" && "Your message didn’t go through. Please check your connection and try again."}
        {state === "off" && "This form isn’t connected yet, so your message was not sent."}
      </p>
    </form>
  );
}
