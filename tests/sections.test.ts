import { describe, expect, it } from "vitest";
import { SECTIONS, getSectionBySlug } from "@/lib/sections";
import { SERVICES } from "@/lib/services";

describe("site sections", () => {
  it("defines the five standalone section pages", () => {
    expect(SECTIONS.map((section) => section.slug)).toEqual([
      "about",
      "news",
      "community",
      "dev",
      "links",
    ]);
  });

  it("keeps slugs and anchors unique, with anchor equal to slug", () => {
    const slugs = SECTIONS.map((section) => section.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const section of SECTIONS) {
      expect(section.slug).toMatch(/^[a-z0-9-]+$/);
      expect(section.anchor).toBe(section.slug);
      expect(section.label.length).toBeGreaterThan(0);
      expect(section.description.length).toBeGreaterThan(0);
    }
  });

  it("never collides with a service slug (the /[slug]/ route)", () => {
    const serviceSlugs = new Set(SERVICES.map((service) => service.slug));
    for (const section of SECTIONS) {
      expect(serviceSlugs.has(section.slug)).toBe(false);
    }
  });

  it("getSectionBySlug finds sections and misses unknown slugs", () => {
    expect(getSectionBySlug("about")?.label).toBe("About");
    expect(getSectionBySlug("links")?.label).toBe("リンク集");
    expect(getSectionBySlug("bosai")).toBeUndefined();
  });
});
