import Texture from "./Texture";
import ContactForm from "./ContactForm";
import Reach from "./Reach";
import { Burst, Sticker } from "./Stickers";

export default function Contact({ as: H = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className="band contact textured" id="contact">
      <Texture />
      <div className="contact-copy">
        <H>Let’s talk</H>
        <p className="lead">
          Got an idea, a question, or just want to say hi? Tell us a little about your brand and we’ll get back to you soon.
        </p>
        <Reach />
        <Sticker className="contact-sticker"><Burst lines={["Impossible", "to ignore"]} fill="#17110f" ink="#fff" /></Sticker>
      </div>
      <ContactForm />
    </section>
  );
}
