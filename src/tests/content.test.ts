// Content
import { issues } from "@/lib/content/issues";
import { navItems } from "@/lib/content/site";

describe("issues", () => {
  it("lists the three goals in order", () => {
    expect(issues.map((issue) => issue.id)).toEqual([
      "schools",
      "property-taxes",
      "public-safety",
    ]);
  });

  it("gives every issue at least one paragraph", () => {
    expect(issues.every((issue) => issue.paragraphs.length > 0)).toBe(true);
  });

  it("never uses the short form of the county name", () => {
    const text = issues.flatMap((issue) => issue.paragraphs).join(" ");
    expect(text).not.toMatch(/\bwilco\b/i);
  });
});

describe("navItems", () => {
  it("links only to sections that exist on the home page", () => {
    const targets = navItems.map((item) => item.href);
    expect(targets).toEqual(["/#about", "/#issues", "/#contact"]);
  });
});
