"use strict";
// ------------------------------------------------------------
// 📰 お知らせ（news.json）の整形ロジック。元の lib/news.ts と lib/theme.ts を移植。
// ------------------------------------------------------------
const NEWS_LIMIT = 5;
const THEME_STORAGE_KEY = "mabu-theme";
function isNewsItem(v) {
  return (
    typeof v === "object" &&
    v !== null &&
    typeof v.date === "string" &&
    v.date !== "" &&
    typeof v.text === "string" &&
    v.text !== ""
  );
}
function parseNewsItems(data, limit) {
  const lim = limit === undefined ? NEWS_LIMIT : limit;
  if (typeof data !== "object" || data === null) return [];
  if (!Array.isArray(data.items)) return [];
  return data.items
    .filter(isNewsItem)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, lim)
    .map((item) => {
      const r = { date: item.date, text: item.text };
      if (typeof item.link === "string" && item.link !== "") r.link = item.link;
      if (typeof item.linkLabel === "string" && item.linkLabel !== "") r.linkLabel = item.linkLabel;
      return r;
    });
}
function formatNewsDate(date) {
  return date.replace(/-/g, "/");
}
function newsLinkLabel(item) {
  if (!item.link) return null;
  return item.linkLabel != null ? item.linkLabel : item.link;
}
function resolveInitialTheme(saved) {
  return saved === "light" ? "light" : "dark";
}
function isTheme(v) {
  return v === "light" || v === "dark";
}
function nextTheme(current) {
  return current === "light" ? "dark" : "light";
}
const api = {
  NEWS_LIMIT,
  THEME_STORAGE_KEY,
  parseNewsItems,
  formatNewsDate,
  newsLinkLabel,
  resolveInitialTheme,
  isTheme,
  nextTheme,
};
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.MabuNews = api;
