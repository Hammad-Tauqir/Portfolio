import type { Metadata } from "next";
import { site } from "@/config/site";
import { ContactContent } from "@/components/contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss a web application, business integration, or automation with Hammad Tauqir.",
  ...(site.url ? { alternates: { canonical: `${site.url}/contact` } } : {}),
};

export default function ContactPage() {
  return (
    <main id="main-content" className="wrap contact-layout">
      <section className="page-head">
        <span className="eyebrow">Contact</span>
        <h1>
          Let’s build something
          <br />
          <span className="accent">genuinely useful.</span>
        </h1>
      </section>
      <section
        className="contact-page"
        aria-label="Contact information and form"
      >
        <ContactContent />
      </section>
    </main>
  );
}
