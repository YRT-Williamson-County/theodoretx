// React
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant: "donate" | "outline";
  children: ReactNode;
};

const variants: Record<ButtonLinkProps["variant"], string> = {
  donate: "btn-secondary ring-2 ring-accent",
  outline:
    "btn-ghost border-base-100 text-base-100 hover:bg-base-100 " +
    "hover:text-primary",
};

// A link styled as one of the campaign's two button styles.
// Links to other sites open in a new tab.
export const ButtonLink = ({ href, variant, children }: ButtonLinkProps) => (
  <a
    href={href}
    {...(href.startsWith("https://") && {
      target: "_blank",
      rel: "noopener noreferrer",
    })}
    className={`btn btn-lg w-full max-w-72 text-base font-bold tracking-[0.12em] whitespace-nowrap uppercase sm:text-lg ${variants[variant]}`}
  >
    {children}
  </a>
);
