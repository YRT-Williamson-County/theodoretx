// Content
import { donate, site } from "@/lib/content/site";

// Components
import { ButtonLink } from "../shared/ButtonLink";
import { SectionHeader } from "../shared/SectionHeader";

export const DonateSection = () => (
  <section id="donate" aria-labelledby="donate-title" className="bg-base-100">
    <div className="site-container py-16">
      <SectionHeader
        eyebrow="Donate"
        title={donate.heading}
        id="donate-title"
      />
      <p className="text-base-content/70 mt-4">{donate.body}</p>
      <div className="mt-8">
        <ButtonLink href={site.donateUrl} variant="donate">
          {donate.buttonLabel}
        </ButtonLink>
      </div>
    </div>
  </section>
);
