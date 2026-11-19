// Content
import { site } from "@/lib/content/site";

export const StateBanner = () => (
  <p className="bg-secondary text-secondary-content eyebrow py-3 text-center">
    {site.tagline}
  </p>
);
