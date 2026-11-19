// Components
import { ButtonLink } from "./shared/ButtonLink";
import { Seo } from "./shared/Seo";

const NotFound = () => (
  <section
    aria-labelledby="not-found-title"
    className="bg-primary text-primary-content"
  >
    <Seo
      title="Page not found"
      description="This page doesn't exist. Head back to Theodore Schramm's home page."
      noindex
    />
    <div className="site-container py-24">
      <p className="eyebrow">404</p>
      <h1
        id="not-found-title"
        className="mt-4 text-4xl font-bold tracking-wide uppercase"
      >
        Page not found
      </h1>
      <p className="mt-4 max-w-lg text-lg">
        That page isn't here. Here's where to find what you're looking for.
      </p>
      <div className="mt-8">
        <ButtonLink href="/" variant="outline">
          Back to home
        </ButtonLink>
      </div>
    </div>
  </section>
);

export default NotFound;
