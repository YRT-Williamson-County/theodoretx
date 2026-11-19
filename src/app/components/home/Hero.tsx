// Content
import { hero, site } from "@/lib/content/site";

// Components
import { ButtonLink } from "../shared/ButtonLink";

export const Hero = () => (
  <section
    aria-labelledby="hero-title"
    className="bg-primary text-primary-content"
  >
    <div className="site-container grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
      <div>
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1
          id="hero-title"
          className="mt-4 text-5xl leading-none font-bold tracking-wide uppercase sm:text-6xl"
        >
          Theodore <span className="text-accent block">Schramm</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed">{hero.intro}</p>
        <div className="mt-8 flex flex-col gap-4">
          <ButtonLink href={site.donateUrl} variant="donate">
            Donate
          </ButtonLink>
          <ButtonLink href="/#issues" variant="outline">
            See where I stand
          </ButtonLink>
        </div>
      </div>
      <div className="border-base-100 w-full max-w-md justify-self-center border-4 md:justify-self-end">
        <img
          src="/images/theodore-schramm.webp"
          alt="Theodore Schramm in a navy blazer in front of the Texas flag"
          width={342}
          height={342}
          fetchPriority="high"
          decoding="async"
          className="aspect-square w-full object-cover"
        />
      </div>
    </div>
  </section>
);
