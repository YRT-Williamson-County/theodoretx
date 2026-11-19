// Content
import { pledge } from "@/lib/content/site";

export const PledgeBand = () => (
  <section
    aria-labelledby="pledge-title"
    className="bg-neutral text-neutral-content"
  >
    <div className="site-container py-14">
      <h2 id="pledge-title" className="text-xl font-bold">
        {pledge.heading}
      </h2>
      <p className="mt-2 max-w-xl leading-relaxed opacity-80">{pledge.body}</p>
    </div>
  </section>
);
