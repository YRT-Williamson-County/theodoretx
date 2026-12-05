// Types
import type { NavItemT, SiteT } from "@/lib/types/content";

export const site: SiteT = {
  name: "Theodore Schramm",
  tagline: "The State of Texas",
  url: "https://theodoretx.com",
  domain: "theodoretx.com",
  donateUrl: "https://secure.fundhero.com/therealtheodoretx",
  disclaimer:
    "Political advertising. Paid for by the Theodore Schramm Campaign.",
};

export const navItems: NavItemT[] = [
  { label: "About", href: "/#about" },
  { label: "Issues", href: "/#issues" },
  { label: "Donate", href: "/#donate" },
];

export const hero = {
  eyebrow: "For Williamson County. For Texas.",
  intro:
    "I'm Theodore Schramm. Born in Austin, raised in Round Rock, and a dad " +
    "here in the State of Texas. My goals for the State of Texas are " +
    "schools, property taxes, and public safety.",
};

export const about = {
  heading: "I'm not a politician. I'm your neighbor.",
  bio:
    "I was born at St. David's in downtown Austin, raised in Round Rock, " +
    "and I live in the State of Texas. I'm a dad, a stay-at-home parent, " +
    "and I work in marketing, logistics, and operations.",
  promise:
    "When you leave this page, you should know exactly where I stand. " +
    "I'll fight every day to protect you, your families, and the place we " +
    "call home.",
};

export const pledge = {
  heading: "For Williamson County. For Texas.",
  body:
    "I'm not a politician. I have no title and no seat in Austin. What I " +
    "do have is you. I am a Texan. I am your neighbor.",
};

export const donate = {
  heading: "The State of Texas",
  body: "Chip in to support the campaign.",
  buttonLabel: "Donate",
};
