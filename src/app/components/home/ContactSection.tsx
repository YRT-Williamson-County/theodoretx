// Content
import { contact } from "@/lib/content/site";

// Components
import { SectionHeader } from "../shared/SectionHeader";

export const ContactSection = () => (
  <section id="contact" aria-labelledby="contact-title" className="bg-base-100">
    <div className="site-container py-16">
      <SectionHeader
        eyebrow="Contact"
        title={contact.heading}
        id="contact-title"
      />
      <p className="text-base-content/70 mt-4">{contact.body}</p>
    </div>
  </section>
);
