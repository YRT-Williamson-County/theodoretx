// Content
import { about } from "@/lib/content/site";

// Components
import { SectionHeader } from "../shared/SectionHeader";

export const AboutSection = () => (
  <section id="about" aria-labelledby="about-title" className="bg-base-100">
    <div className="site-container grid items-center gap-10 py-16 md:grid-cols-2">
      <img
        src="/images/theodore-schramm-logo.webp"
        alt="Theodore Schramm campaign logo over an outline of Texas"
        width={334}
        height={251}
        loading="lazy"
        decoding="async"
        className="w-full max-w-md"
      />
      <div>
        <SectionHeader eyebrow="About" title={about.heading} id="about-title" />
        <p className="text-base-content/70 mt-5 text-lg leading-relaxed">
          {about.bio}
        </p>
        <p className="mt-6 leading-relaxed">{about.promise}</p>
      </div>
    </div>
  </section>
);
