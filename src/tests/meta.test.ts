// Content
import { canonicalUrl, pageTitle } from "@/lib/seo/meta";

describe("pageTitle", () => {
  it("adds the site name after a page title", () => {
    expect(pageTitle("Page not found")).toBe(
      "Page not found | Theodore Schramm"
    );
  });

  it("returns the site name alone when there is no page title", () => {
    expect(pageTitle()).toBe("Theodore Schramm");
  });
});

describe("canonicalUrl", () => {
  it("keeps the trailing slash for the home page", () => {
    expect(canonicalUrl("/")).toBe("https://theodoretx.com/");
  });

  it("treats an empty path as the home page", () => {
    expect(canonicalUrl("")).toBe("https://theodoretx.com/");
  });

  it("drops a trailing slash from inner pages", () => {
    expect(canonicalUrl("/issues/")).toBe("https://theodoretx.com/issues");
  });

  it("adds a missing leading slash", () => {
    expect(canonicalUrl("issues")).toBe("https://theodoretx.com/issues");
  });
});
