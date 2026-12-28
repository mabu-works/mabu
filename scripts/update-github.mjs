// 🐙 GitHubスナップショット（github.json）を生成する。手動実行: node scripts/update-github.mjs
// 💡 認証なしAPIの回数制限（60回/時/IP）に配慮し、所有者ごとに1回ずつの取得に抑える。
import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const core = require("../js/github-core.js");

const FEATURED_RELEASE_REPOS = [
  "i-mabu/sabalang",
  "i-mabu/aurorasauce",
  "i-mabu/mojule",
  "i-mabu/touwa-editor",
  "i-mabu/nightcalm-sabalang",
  "mabu-works/mabu",
];

async function getJson(url) {
  const res = await fetch(url, {
    headers: { accept: "application/vnd.github+json", "user-agent": "mabu-site-snapshot" },
  });
  if (!res.ok) throw new Error(url + " -> " + res.status);
  return res.json();
}

const repos = [];
for (const owner of core.GITHUB_OWNERS) {
  const path = owner === "i-mabu" ? "users/" + owner + "/repos" : "orgs/" + owner + "/repos";
  const list = await getJson(
    "https://api.github.com/" + path + "?per_page=100&type=owner&sort=pushed",
  );
  for (const raw of list) {
    const repo = core.normalizeRepo(raw);
    if (repo) repos.push(repo);
  }
}

const user = await getJson("https://api.github.com/users/i-mabu");
const eventsRaw = await getJson("https://api.github.com/users/i-mabu/events/public?per_page=30");
const events = eventsRaw.map(core.normalizeEvent).filter(Boolean).slice(0, 10);

const releases = [];
for (const fullName of FEATURED_RELEASE_REPOS) {
  try {
    const raw = await getJson("https://api.github.com/repos/" + fullName + "/releases/latest");
    const release = core.normalizeRelease(raw, fullName);
    if (release) releases.push(release);
  } catch {
    // 💡 リリースが無いリポジトリは飛ばす
  }
}
releases.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

const snapshot = {
  generatedAt: new Date().toISOString(),
  user: {
    login: user.login,
    followers: user.followers,
    publicRepos: user.public_repos,
    createdAt: user.created_at,
  },
  summary: core.summarizeRepos(repos),
  repos: core.topRecentRepos(repos, 12),
  starred: core.topStarredRepos(repos, 5),
  languages: core.languageBreakdown(repos, 6),
  releases,
  events,
};

await writeFile(
  new URL("../github.json", import.meta.url),
  JSON.stringify(snapshot, null, 2) + "\n",
);
console.log(
  "github.json: repos=" + snapshot.summary.repoCount + " stars=" + snapshot.summary.totalStars,
);
