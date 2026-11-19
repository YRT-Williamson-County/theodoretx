// Content
import { site } from "@/lib/content/site";

export const SiteFooter = () => (
  <footer>
    <div className="bg-primary text-primary-content">
      <div className="site-container py-8">
        <p className="text-sm font-bold">{site.name}</p>
        <p className="mt-1 text-xs opacity-80">
          {site.tagline} · {site.domain}
        </p>
      </div>
    </div>
    <p className="bg-secondary text-secondary-content px-6 py-3 text-center text-[0.65rem] font-bold tracking-[0.1em] uppercase">
      {site.disclaimer}
    </p>
  </footer>
);
