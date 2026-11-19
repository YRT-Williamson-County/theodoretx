// Content
import { site } from "@/lib/content/site";

// Full page title: "Page | Theodore Schramm", or the site name alone.
export const pageTitle = (title?: string): string =>
  title ? `${title} | ${site.name}` : site.name;

// Absolute canonical URL for a route path, without a trailing slash
// except for the home page.
export const canonicalUrl = (path: string): string => {
  const clean = `/${path.replace(/^\/+|\/+$/g, "")}`;
  return clean === "/" ? `${site.url}/` : `${site.url}${clean}`;
};
