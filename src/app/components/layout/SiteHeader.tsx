// Router
import { Link } from "react-router";

// Content
import { navItems, site } from "@/lib/content/site";

export const SiteHeader = () => (
  <header className="bg-primary text-primary-content border-secondary border-b-4">
    <div className="site-container flex flex-wrap items-center justify-between gap-4 py-3">
      <Link to="/" className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="border-primary-content flex size-8 items-center justify-center border-2 text-sm font-bold"
        >
          TX
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-bold tracking-[0.1em] uppercase">
            {site.name}
          </span>
          <span className="block text-xs opacity-80">{site.tagline}</span>
        </span>
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-6 text-xs font-bold tracking-[0.1em] uppercase">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-accent">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </header>
);
