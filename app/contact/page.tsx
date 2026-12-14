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
      <section className="page-head contact-head">
        <p className="eyebrow">Contact</p>
        <h1>Have a project in mind? Let’s talk.</h1>
        <p>
          Tell me what you need — a website, a web app, or an automation — and
          I’ll come back with a clear plan.
        </p>
      </section>
      <section className="contact-card" aria-label="Contact information and form">
        <ContactContent />
      </section>
    </main>
  );
}
