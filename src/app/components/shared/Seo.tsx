// Content
import { canonicalUrl, pageTitle } from "@/lib/seo/meta";

type SeoProps = {
  title?: string;
  description: string;
  path?: string;
  noindex?: boolean;
};

// React 19 hoists these tags into <head>.
export const Seo = ({ title, description, path, noindex }: SeoProps) => (
  <>
    <title>{pageTitle(title)}</title>
    <meta name="description" content={description} />
    {path !== undefined && <link rel="canonical" href={canonicalUrl(path)} />}
    {noindex && <meta name="robots" content="noindex" />}
  </>
);
