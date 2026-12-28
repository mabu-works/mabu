"use strict";
// 🐙 GitHub動的表示の整形ロジック（取得は github.js、スナップショット生成は scripts/update-github.mjs）。
const GITHUB_OWNERS = [
  "i-mabu",
  "mabu-works",
  "mabu-bots",
  "atlas-earth-signal",
  "trasyi",
  "kigaketto",
];
const GITHUB_CACHE_KEY = "mabu-github-cache-v1";
const GITHUB_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

function normalizeRepo(raw) {
  if (typeof raw !== "object" || raw === null) return null;
  if (typeof raw.full_name !== "string" || typeof raw.html_url !== "string") return null;
  return {
    fullName: raw.full_name,
    name: typeof raw.name === "string" ? raw.name : raw.full_name.split("/").pop(),
    owner:
      raw.owner && typeof raw.owner.login === "string"
        ? raw.owner.login
        : raw.full_name.split("/")[0],
    url: raw.html_url,
    description: typeof raw.description === "string" ? raw.description : "",
    language: typeof raw.language === "string" ? raw.language : "",
    stars: Number(raw.stargazers_count) || 0,
    forks: Number(raw.forks_count) || 0,
    archived: raw.archived === true,
    fork: raw.fork === true,
    pushedAt: typeof raw.pushed_at === "string" ? raw.pushed_at : "",
    updatedAt: typeof raw.updated_at === "string" ? raw.updated_at : "",
  };
}

function summarizeRepos(repos) {
  const list = (Array.isArray(repos) ? repos : []).filter(Boolean);
  return {
    repoCount: list.length,
    totalStars: list.reduce((sum, r) => sum + (r.stars || 0), 0),
    totalForks: list.reduce((sum, r) => sum + (r.forks || 0), 0),
    latestPushAt: list.reduce((latest, r) => (r.pushedAt > latest ? r.pushedAt : latest), ""),
  };
}

function topRecentRepos(repos, limit) {
  const lim = limit === undefined ? 8 : limit;
  return (Array.isArray(repos) ? repos : [])
    .filter((r) => r && !r.archived)
    .slice()
    .sort((a, b) => (a.pushedAt < b.pushedAt ? 1 : a.pushedAt > b.pushedAt ? -1 : 0))
    .slice(0, lim);
}

function topStarredRepos(repos, limit) {
  const lim = limit === undefined ? 5 : limit;
  return (Array.isArray(repos) ? repos : [])
    .filter((r) => r && r.stars > 0)
    .slice()
    .sort((a, b) => b.stars - a.stars || (a.pushedAt < b.pushedAt ? 1 : -1))
    .slice(0, lim);
}

function languageBreakdown(repos, limit) {
  const lim = limit === undefined ? 6 : limit;
  const counts = new Map();
  for (const r of Array.isArray(repos) ? repos : []) {
    if (!r || !r.language) continue;
    counts.set(r.language, (counts.get(r.language) || 0) + 1);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  return [...counts.entries()]
    .map(([language, count]) => ({
      language,
      count,
      percent: total ? Math.round((count / total) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, lim);
}

function formatRelative(iso, nowMs) {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  const diff = (nowMs === undefined ? Date.now() : nowMs) - t;
  const min = Math.floor(diff / 60000);
  if (min < 1) return "たった今";
  if (min < 60) return min + "分前";
  const hours = Math.floor(min / 60);
  if (hours < 24) return hours + "時間前";
  const days = Math.floor(hours / 24);
  if (days < 30) return days + "日前";
  const months = Math.floor(days / 30);
  if (months < 12) return months + "か月前";
  return Math.floor(months / 12) + "年前";
}

const EVENT_LABELS = {
  PushEvent: "プッシュ",
  ReleaseEvent: "リリース",
  CreateEvent: "作成",
  PullRequestEvent: "プルリクエスト",
  IssuesEvent: "イシュー",
  IssueCommentEvent: "コメント",
  WatchEvent: "スター",
  ForkEvent: "フォーク",
  PublicEvent: "公開",
  DeleteEvent: "削除",
};

function normalizeEvent(raw) {
  if (typeof raw !== "object" || raw === null) return null;
  const type = typeof raw.type === "string" ? raw.type : "";
  const repoName = raw.repo && typeof raw.repo.name === "string" ? raw.repo.name : "";
  if (!type || !repoName) return null;
  let detail = "";
  const payload = typeof raw.payload === "object" && raw.payload !== null ? raw.payload : {};
  if (type === "PushEvent" && Array.isArray(payload.commits)) {
    detail = payload.commits.length + "コミット";
  } else if (type === "ReleaseEvent" && payload.release) {
    detail = typeof payload.release.tag_name === "string" ? payload.release.tag_name : "";
  } else if (type === "CreateEvent" && typeof payload.ref_type === "string") {
    detail = payload.ref_type === "repository" ? "リポジトリ" : payload.ref_type;
  } else if (typeof payload.action === "string") {
    detail = payload.action;
  }
  return {
    type,
    label: EVENT_LABELS[type] || type.replace(/Event$/, ""),
    repo: repoName,
    url: "https://github.com/" + repoName,
    detail,
    createdAt: typeof raw.created_at === "string" ? raw.created_at : "",
  };
}

function normalizeRelease(raw, repoFullName) {
  if (typeof raw !== "object" || raw === null) return null;
  if (typeof raw.tag_name !== "string" || typeof raw.html_url !== "string") return null;
  return {
    repo: repoFullName,
    tag: raw.tag_name,
    name: typeof raw.name === "string" && raw.name !== "" ? raw.name : raw.tag_name,
    url: raw.html_url,
    publishedAt: typeof raw.published_at === "string" ? raw.published_at : "",
    prerelease: raw.prerelease === true,
  };
}

function isFreshCache(entry, nowMs) {
  if (typeof entry !== "object" || entry === null) return false;
  if (typeof entry.fetchedAt !== "number") return false;
  const now = nowMs === undefined ? Date.now() : nowMs;
  return now - entry.fetchedAt < GITHUB_CACHE_TTL_MS;
}

const githubApi = {
  GITHUB_OWNERS,
  GITHUB_CACHE_KEY,
  GITHUB_CACHE_TTL_MS,
  normalizeRepo,
  summarizeRepos,
  topRecentRepos,
  topStarredRepos,
  languageBreakdown,
  formatRelative,
  normalizeEvent,
  normalizeRelease,
  isFreshCache,
};
if (typeof module !== "undefined" && module.exports) module.exports = githubApi;
if (typeof window !== "undefined") window.MabuGitHub = githubApi;
