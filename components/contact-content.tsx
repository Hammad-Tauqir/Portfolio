import { site } from "@/config/site";
import { SocialLinks, CvLink } from "./links";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { ContactForm } from "./contact-form";

export function ContactContent() {
  return (
    <div className="contact-options">
      <h2>Send an enquiry</h2>
      <p>
        Use this form for project enquiries, job opportunities, or access to the
        AI Receptionist demo.
      </p>
      <ContactForm
        deliveryReady={Boolean(
          process.env.SMTP_USER &&
          process.env.SMTP_PASSWORD &&
          process.env.CONTACT_TO_EMAIL,
        )}
      />
      {site.email ? (
        <a className="btn btn-primary contact-email" href={`mailto:${site.email}`}>
          <Mail size={18} aria-hidden="true" />
          {site.email}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ) : null}
      <div className="contact-actions">
        <SocialLinks />
        <CvLink />
      </div>
      <p className="contact-location">
        <span className="dot" aria-hidden="true" />
        <MapPin size={14} aria-hidden="true" />
        {site.location} · Open to development opportunities
      </p>
    </div>
  );
}
