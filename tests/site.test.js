"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ROOT = path.join(__dirname, "..");
const {
  CATEGORIES,
  SERVICES,
  SECTIONS,
  serviceSearchText,
  matchesService,
  groupVisibleServices,
  getServiceBySlug,
  categoryLabel,
  getServiceNeighbors,
  getSectionBySlug,
} = require("../js/services.js");
const news = require("../js/news-core.js");

test("サービスは25件、カテゴリ別 10/6/2/7", () => {
  assert.equal(SERVICES.length, 25);
  assert.deepEqual(
    CATEGORIES.map((c) => SERVICES.filter((s) => s.category === c.id).length),
    [10, 6, 2, 7],
  );
});
test("slugは一意でサブドメインと一致", () => {
  assert.equal(new Set(SERVICES.map((s) => s.slug)).size, 25);
  for (const s of SERVICES) {
    assert.match(s.slug, /^[a-z0-9-]+$/);
    assert.equal(new URL(s.url).hostname.split(".")[0], s.slug);
    assert.ok(s.urlLabel.startsWith(s.slug + "."));
    assert.ok(s.url.endsWith("/"));
  }
});
test("名前は一意", () => {
  assert.equal(new Set(SERVICES.map((s) => s.name)).size, SERVICES.length);
});
test("getServiceBySlug / neighbors / categoryLabel", () => {
  assert.equal(getServiceBySlug("bosai").name, "防災情報Web");
  assert.equal(getServiceBySlug("rimoya").name, "リモや");
  assert.equal(getServiceBySlug("no-such"), undefined);
  const first = getServiceNeighbors(SERVICES[0].slug);
  assert.equal(first.prev, undefined);
  assert.equal(first.next.slug, SERVICES[1].slug);
  const last = getServiceNeighbors(SERVICES[24].slug);
  assert.equal(last.next, undefined);
  assert.equal(last.prev.slug, SERVICES[23].slug);
  for (const c of CATEGORIES) assert.equal(categoryLabel(c.id), c.label);
});
test("matchesService: カテゴリと検索", () => {
  const b = SERVICES[0];
  assert.equal(matchesService(b, "all", ""), true);
  assert.equal(matchesService(b, "kurashi"), true);
  assert.equal(matchesService(b, "asobi"), false);
  assert.equal(matchesService(b, "all", "防災"), true);
  assert.equal(matchesService(b, "all", "BOSAI"), true);
  assert.equal(matchesService(b, "all", "ルーレット"), false);
});
test("serviceSearchText", () => {
  const s = SERVICES.find((x) => x.name === "QRコードメーカー");
  assert.equal(
    serviceSearchText(s),
    "qrコードメーカーurlやテキストからqrコードを作って保存できるツール。qruya.vercel.app",
  );
});
test("groupVisibleServices", () => {
  const all = groupVisibleServices(SERVICES, "all", "");
  assert.equal(all.visibleCount, 25);
  assert.deepEqual(
    all.groups.map((g) => g.category.id),
    ["kurashi", "gazou", "uranai", "asobi"],
  );
  const u = groupVisibleServices(SERVICES, "uranai", "");
  assert.deepEqual(
    u.groups.map((g) => g.category.id),
    ["uranai"],
  );
  assert.equal(u.visibleCount, 2);
  const none = groupVisibleServices(SERVICES, "all", "存在しないサービス");
  assert.deepEqual(none.groups, []);
  assert.equal(none.visibleCount, 0);
});
test("セクションは5件でサービスslugと衝突しない", () => {
  assert.deepEqual(
    SECTIONS.map((s) => s.slug),
    ["about", "news", "community", "dev", "links"],
  );
  const svc = new Set(SERVICES.map((s) => s.slug));
  for (const s of SECTIONS) {
    assert.equal(svc.has(s.slug), false);
    assert.equal(s.anchor, s.slug);
  }
  assert.equal(getSectionBySlug("about").label, "About");
  assert.equal(getSectionBySlug("bosai"), undefined);
});
test("parseNewsItems: 新しい順に5件、不正を除外", () => {
  const data = {
    items: [
      { date: "2026-11-18", text: "古い" },
      { date: "2026-11-28", text: "最新" },
      { date: "2026-11-20", text: "中間" },
      { date: "2026-11-25", text: "二番目" },
      { date: "2026-11-22", text: "三番目" },
      { date: "2026-11-21", text: "四番目" },
    ],
  };
  const items = news.parseNewsItems(data);
  assert.equal(items.length, news.NEWS_LIMIT);
  assert.deepEqual(
    items.map((i) => i.text),
    ["最新", "二番目", "三番目", "四番目", "中間"],
  );
  assert.deepEqual(news.parseNewsItems(null), []);
  assert.deepEqual(news.parseNewsItems({}), []);
  assert.deepEqual(
    news
      .parseNewsItems({
        items: [{ date: "2026-11-20", text: "有効" }, { date: "2026-11-21" }, null],
      })
      .map((i) => i.text),
    ["有効"],
  );
});
test("news日付とリンク、テーマ関数", () => {
  assert.equal(news.formatNewsDate("2026-11-20"), "2026/11/20");
  assert.equal(
    news.newsLinkLabel({
      date: "2026-11-20",
      text: "x",
      link: "https://a.example/",
      linkLabel: "ラベル",
    }),
    "ラベル",
  );
  assert.equal(news.newsLinkLabel({ date: "2026-11-20", text: "x" }), null);
  assert.equal(news.THEME_STORAGE_KEY, "mabu-theme");
  assert.equal(news.resolveInitialTheme("light"), "light");
  assert.equal(news.resolveInitialTheme(null), "dark");
  assert.equal(news.nextTheme("light"), "dark");
  assert.equal(news.isTheme("dark"), true);
  assert.equal(news.isTheme(""), false);
});
test("全ページのHTMLが存在し共通資産を参照する", () => {
  const pages = [
    "index.html",
    ...SECTIONS.map((s) => `${s.slug}/index.html`),
    ...SERVICES.map((s) => `${s.slug}/index.html`),
  ];
  assert.equal(pages.length, 31);
  for (const p of pages) {
    const htmlText = fs.readFileSync(path.join(ROOT, p), "utf8");
    assert.ok(htmlText.includes("/css/style.css"), p);
    assert.ok(htmlText.includes("/js/common.js"), p);
    assert.ok(htmlText.includes("skip-link"), p);
    assert.ok(!htmlText.includes("_next"), p);
    assert.ok(
      !/[\u{1F300}-\u{1FAFF}]/u.test(htmlText.replace(/<!--[\s\S]*?-->/g, "")),
      p + " に絵文字",
    );
  }
});
test("トップに検索・絞り込みが含まれる", () => {
  const t = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(t.includes('id="serviceSearch"'));
  assert.ok(t.includes('data-f="kurashi"'));
  assert.ok(t.includes("/js/app.js"));
  const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
  assert.ok(app.includes("groupVisibleServices"));
  assert.ok(app.includes("serviceSearch"));
});
test("news.json と manifest の整合", () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, "news.json"), "utf8"));
  assert.ok(news.parseNewsItems(data).length > 0);
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.webmanifest"), "utf8"));
  assert.equal(m.short_name, "まぶ");
});
test("v1.6.0: 月夜・夜桜デザインとライト切替が含まれる", () => {
  const t = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(t.includes("戌月まぶ"));
  assert.ok(t.includes("戌貓 まふ"));
  assert.ok(t.includes('id="petals"'));
  assert.ok(t.includes('id="themeBtn"'));
  assert.ok(t.includes('data-count="1"'));
  assert.ok(!t.includes("Aegis"));
  const common = fs.readFileSync(path.join(ROOT, "js/common.js"), "utf8");
  assert.ok(common.includes("initStars"));
  assert.ok(common.includes("mabu-fx"));
  assert.ok(common.includes("initMoonAge"));
  const css = fs.readFileSync(path.join(ROOT, "css/style.css"), "utf8");
  assert.ok(css.includes('html[data-theme="light"]'));
  assert.ok(!/^\*\s/u.test(css));
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  assert.ok(sw.includes("mabu-static-v8"));
  const servicesJs = fs.readFileSync(path.join(ROOT, "js/services.js"), "utf8");
  const newsCoreJs = fs.readFileSync(path.join(ROOT, "js/news-core.js"), "utf8");
  assert.ok(!(servicesJs.includes("const api =") && newsCoreJs.includes("const api =")));
  const newsData = fs.readFileSync(path.join(ROOT, "news.json"), "utf8");
  assert.ok(!newsData.includes("Aegis"));
});
test("クライアント資産に秘密情報パターンがない", () => {
  for (const f of [
    "js/common.js",
    "js/app.js",
    "js/services.js",
    "js/news-core.js",
    "index.html",
  ]) {
    const t = fs.readFileSync(path.join(ROOT, f), "utf8");
    assert.ok(!/(api[_-]?key|secret|password|token)\s*[:=]\s*["'][^"']+/i.test(t), f);
  }
});
test("v1.7.0: 定番ページ4件とsitemap・内部リンク・更新日", () => {
  const slashPages = ["now", "uses", "colophon", "slashes"];
  const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  for (const slug of slashPages) {
    const htmlText = fs.readFileSync(path.join(ROOT, slug, "index.html"), "utf8");
    assert.ok(htmlText.includes(`https://mabu.vercel.app/${slug}/`), slug);
    assert.ok(htmlText.includes("/css/style.css"), slug);
    assert.ok(htmlText.includes("/js/common.js"), slug);
    assert.ok(htmlText.includes("skip-link"), slug);
    assert.ok(htmlText.includes('datetime="2026-12-25"'), slug + " 更新日");
    assert.ok(htmlText.includes('href="/slashes/"'), slug + " 索引へのリンク");
    assert.ok(
      !/[\u{1F300}-\u{1FAFF}]/u.test(htmlText.replace(/<!--[\s\S]*?-->/g, "")),
      slug + " に絵文字",
    );
    assert.ok(sitemap.includes(`https://mabu.vercel.app/${slug}/`), slug + " sitemap");
  }
  const slashes = fs.readFileSync(path.join(ROOT, "slashes/index.html"), "utf8");
  for (const slug of [
    "about",
    "now",
    "uses",
    "colophon",
    "slashes",
    "news",
    "community",
    "dev",
    "links",
  ]) {
    assert.ok(slashes.includes(`href="/${slug}/"`), "索引から " + slug);
  }
  assert.ok(slashes.includes("https://www.slashpages.net/"), "出典");
  const about = fs.readFileSync(path.join(ROOT, "about/index.html"), "utf8");
  assert.ok(about.includes('href="/now/"'));
  const index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(index.includes('href="/slashes/"'), "トップのフッターから索引");
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.equal(pkg.version, "2.1.0");
  for (const readme of ["README.md", "README.ja.md"]) {
    const text = fs.readFileSync(path.join(ROOT, readme), "utf8");
    assert.ok(text.includes("v2.1.0"), readme);
    assert.ok(!text.includes("no Git integration"), readme);
    assert.ok(!text.includes("Git 連携なし"), readme);
  }
});

test("v2.0.0: 本格UI（パレット・ドック・ベントー・エクスプローラー）", () => {
  const t = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  for (const id of [
    "featured",
    "favFilter",
    "serviceSort",
    "viewGrid",
    "viewList",
    "tickerTrack",
  ]) {
    assert.ok(t.includes(id), id);
  }
  const common = fs.readFileSync(path.join(ROOT, "js/common.js"), "utf8");
  for (const fn of ["initPalette", "initDock", "initSpotlight", "initHeaderState"]) {
    assert.ok(common.includes(fn), fn);
  }
  const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
  assert.ok(app.includes("mabu-favorites"));
  assert.ok(app.includes("initTicker"));
  const css = fs.readFileSync(path.join(ROOT, "css/style.css"), "utf8");
  for (const cls of [".bento-card", ".palette-overlay", ".dock", ".fav-star", ".list-view"]) {
    assert.ok(css.includes(cls), cls);
  }
});

test("v2.1.0: GitHub動的表示の整形ロジック", () => {
  const gh = require("../js/github-core.js");
  const repos = [
    gh.normalizeRepo({
      full_name: "i-mabu/a",
      name: "a",
      owner: { login: "i-mabu" },
      html_url: "https://github.com/i-mabu/a",
      description: "説明",
      language: "TypeScript",
      stargazers_count: 3,
      forks_count: 1,
      pushed_at: "2026-12-28T00:00:00Z",
    }),
    gh.normalizeRepo({
      full_name: "mabu-bots/b",
      name: "b",
      owner: { login: "mabu-bots" },
      html_url: "https://github.com/mabu-bots/b",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      archived: true,
      pushed_at: "2026-12-27T00:00:00Z",
    }),
    gh.normalizeRepo(null),
  ].filter(Boolean);
  assert.equal(repos.length, 2);
  const summary = gh.summarizeRepos(repos);
  assert.equal(summary.repoCount, 2);
  assert.equal(summary.totalStars, 3);
  assert.equal(gh.topRecentRepos(repos, 8).length, 1);
  assert.equal(gh.languageBreakdown(repos)[0].percent, 50);
  assert.equal(
    gh.formatRelative("2026-12-28T00:00:00Z", Date.parse("2026-12-28T03:00:00Z")),
    "3時間前",
  );
  const event = gh.normalizeEvent({
    type: "ReleaseEvent",
    repo: { name: "i-mabu/sabalang" },
    payload: { release: { tag_name: "v0.33.0" } },
    created_at: "2026-12-27T00:00:00Z",
  });
  assert.equal(event.label, "リリース");
  assert.equal(event.detail, "v0.33.0");
  assert.equal(gh.isFreshCache({ fetchedAt: 1000 }, 1000 + 60 * 1000), true);
  assert.equal(gh.isFreshCache({ fetchedAt: 1000 }, 1000 + gh.GITHUB_CACHE_TTL_MS + 1), false);
  const snapshot = JSON.parse(fs.readFileSync(path.join(ROOT, "github.json"), "utf8"));
  assert.ok(snapshot.summary.repoCount > 0);
  assert.ok(Array.isArray(snapshot.repos) && snapshot.repos.length > 0);
  const index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(index.includes('id="githubLive"'));
  assert.ok(index.includes("data-discord-invite"));
});
