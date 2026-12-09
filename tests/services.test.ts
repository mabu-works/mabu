import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  SERVICES,
  categoryLabel,
  getServiceBySlug,
  getServiceNeighbors,
  getStaticServiceParams,
  groupVisibleServices,
  matchesService,
  serviceSearchText,
} from "@/lib/services";

describe("service catalog", () => {
  it("contains 25 services", () => {
    expect(SERVICES).toHaveLength(25);
  });

  it("has the per-category counts (10 / 6 / 2 / 7)", () => {
    const counts = CATEGORIES.map(
      (category) => SERVICES.filter((service) => service.category === category.id).length,
    );
    expect(counts).toEqual([10, 6, 2, 7]);
  });

  it("keeps every service name unique", () => {
    const names = SERVICES.map((service) => service.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("links every service to its vercel.app URL shown on the card", () => {
    for (const service of SERVICES) {
      expect(service.url.endsWith("/")).toBe(true);
      expect(service.url).toContain(service.urlLabel.replace(/\/$/, ""));
    }
  });

  it("gives every service a unique slug usable as a path segment", () => {
    const slugs = SERVICES.map((service) => service.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("keeps each slug equal to the subdomain of the service URL", () => {
    for (const service of SERVICES) {
      const subdomain = new URL(service.url).hostname.split(".")[0];
      expect(service.slug).toBe(subdomain);
      expect(service.urlLabel.startsWith(`${service.slug}.`)).toBe(true);
    }
  });
});

describe("detail page helpers", () => {
  it("getServiceBySlug finds services and misses unknown slugs", () => {
    expect(getServiceBySlug("bosai")?.name).toBe("防災情報Web");
    expect(getServiceBySlug("rimoya")?.name).toBe("リモや");
    expect(getServiceBySlug("sabasute")?.name).toBe("サーバーステータス");
    expect(getServiceBySlug("no-such-service")).toBeUndefined();
  });

  it("getStaticServiceParams covers every service in catalog order", () => {
    const params = getStaticServiceParams();
    expect(params).toHaveLength(SERVICES.length);
    expect(params.map((param) => param.slug)).toEqual(
      SERVICES.map((service) => service.slug),
    );
  });

  it("getServiceNeighbors walks the full list order without wrapping", () => {
    const first = getServiceNeighbors(SERVICES[0].slug);
    expect(first?.prev).toBeUndefined();
    expect(first?.next?.slug).toBe(SERVICES[1].slug);

    const middle = getServiceNeighbors(SERVICES[10].slug);
    expect(middle?.prev?.slug).toBe(SERVICES[9].slug);
    expect(middle?.next?.slug).toBe(SERVICES[11].slug);

    const last = getServiceNeighbors(SERVICES[SERVICES.length - 1].slug);
    expect(last?.prev?.slug).toBe(SERVICES[SERVICES.length - 2].slug);
    expect(last?.next).toBeUndefined();

    expect(getServiceNeighbors("no-such-service")).toBeUndefined();
  });

  it("categoryLabel returns the display label for each category", () => {
    for (const category of CATEGORIES) {
      expect(categoryLabel(category.id)).toBe(category.label);
    }
  });
});

describe("matchesService", () => {
  const bosai = SERVICES[0];

  it("matches everything with filter=all and an empty query", () => {
    expect(matchesService(bosai, "all", "")).toBe(true);
    expect(matchesService(bosai, "all", "   ")).toBe(true);
  });

  it("filters by category", () => {
    expect(matchesService(bosai, "kurashi")).toBe(true);
    expect(matchesService(bosai, "asobi")).toBe(false);
  });

  it("searches across name, description and URL label, case-insensitively", () => {
    expect(matchesService(bosai, "all", "防災")).toBe(true);
    expect(matchesService(bosai, "all", "BOSAI")).toBe(true);
    expect(matchesService(bosai, "all", "地震")).toBe(true);
    expect(matchesService(bosai, "all", "ルーレット")).toBe(false);
  });

  it("combines category and query", () => {
    expect(matchesService(bosai, "kurashi", "防災")).toBe(true);
    expect(matchesService(bosai, "asobi", "防災")).toBe(false);
  });
});

describe("serviceSearchText", () => {
  it("joins name, description and URL label in lower case", () => {
    const service = SERVICES.find((s) => s.name === "QRコードメーカー");
    expect(serviceSearchText(service!)).toBe(
      "qrコードメーカーurlやテキストからqrコードを作って保存できるツール。qruya.vercel.app",
    );
  });
});

describe("groupVisibleServices", () => {
  it("returns all four groups and 25 services without filtering", () => {
    const { groups, visibleCount } = groupVisibleServices(SERVICES, "all", "");
    expect(groups.map((group) => group.category.id)).toEqual(["kurashi", "gazou", "uranai", "asobi"]);
    expect(visibleCount).toBe(25);
  });

  it("drops groups with no visible cards, like the static site hid empty headings", () => {
    const { groups, visibleCount } = groupVisibleServices(SERVICES, "uranai", "");
    expect(groups.map((group) => group.category.id)).toEqual(["uranai"]);
    expect(visibleCount).toBe(2);
  });

  it("returns no groups when nothing matches the query", () => {
    const { groups, visibleCount } = groupVisibleServices(SERVICES, "all", "存在しないサービス");
    expect(groups).toEqual([]);
    expect(visibleCount).toBe(0);
  });

  it("keeps the catalog order inside each group", () => {
    const { groups } = groupVisibleServices(SERVICES, "all", "メーカー");
    const gazou = groups.find((group) => group.category.id === "gazou");
    expect(gazou?.services.map((service) => service.name)).toEqual([
      "Quote画像メーカー",
      "Fake Tweetメーカー",
    ]);
  });
});
