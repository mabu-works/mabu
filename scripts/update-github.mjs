// 🐙 GitHubスナップショット（public/github.json）を生成する。手動実行: node scripts/update-github.mjs
// 💡 認証なしAPIの回数制限（60回/時/IP）に配慮し、所有者ごとに1回ずつの取得に抑える。
import {writeFile} from 'node:fs/promises';

// 💡 整形ロジックは lib/github.ts と同じ内容を、単体実行のためここにも置く
const GITHUB_OWNERS = [
  'i-mabu',
  'mabu-works',
  'mabu-bots',
  'atlas-earth-signal',
  'trasyi',
  'kigaketto',
];
function normalizeRepo(raw) {
  if (typeof raw !== 'object' || raw === null) return null;
  if (typeof raw.full_name !== 'string' || typeof raw.html_url !== 'string')
    return null;
  return {
    fullName: raw.full_name,
    name:
      typeof raw.name === 'string' ? raw.name : raw.full_name.split('/').pop(),
    owner:
      raw.owner && typeof raw.owner.login === 'string'
        ? raw.owner.login
        : raw.full_name.split('/')[0],
    url: raw.html_url,
    description: typeof raw.description === 'string' ? raw.description : '',
    language: typeof raw.language === 'string' ? raw.language : '',
    stars: Number(raw.stargazers_count) || 0,
    forks: Number(raw.forks_count) || 0,
    archived: raw.archived === true,
    fork: raw.fork === true,
    pushedAt: typeof raw.pushed_at === 'string' ? raw.pushed_at : '',
    updatedAt: typeof raw.updated_at === 'string' ? raw.updated_at : '',
  };
}
function summarizeRepos(repos) {
  return {
    repoCount: repos.length,
    totalStars: repos.reduce((s, r) => s + (r.stars || 0), 0),
    totalForks: repos.reduce((s, r) => s + (r.forks || 0), 0),
    latestPushAt: repos.reduce((l, r) => (r.pushedAt > l ? r.pushedAt : l), ''),
  };
}
function topRecentRepos(repos, limit) {
  return repos
    .filter(r => !r.archived)
    .slice()
    .sort((a, b) => (a.pushedAt < b.pushedAt ? 1 : -1))
    .slice(0, limit);
}
function topStarredRepos(repos, limit) {
  return repos
    .filter(r => r.stars > 0)
    .slice()
    .sort((a, b) => b.stars - a.stars)
    .slice(0, limit);
}
function languageBreakdown(repos, limit) {
  const counts = new Map();
  for (const r of repos)
    if (r.language) counts.set(r.language, (counts.get(r.language) || 0) + 1);
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  return [...counts.entries()]
    .map(([language, count]) => ({
      language,
      count,
      percent: total ? Math.round((count / total) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
const EVENT_LABELS = {
  PushEvent: 'プッシュ',
  ReleaseEvent: 'リリース',
  CreateEvent: '作成',
  PullRequestEvent: 'プルリクエスト',
  IssuesEvent: 'イシュー',
  IssueCommentEvent: 'コメント',
  WatchEvent: 'スター',
  ForkEvent: 'フォーク',
  PublicEvent: '公開',
  DeleteEvent: '削除',
};
function normalizeEvent(raw) {
  if (typeof raw !== 'object' || raw === null) return null;
  const type = typeof raw.type === 'string' ? raw.type : '';
  const repoName =
    raw.repo && typeof raw.repo.name === 'string' ? raw.repo.name : '';
  if (!type || !repoName) return null;
  const payload =
    typeof raw.payload === 'object' && raw.payload !== null ? raw.payload : {};
  let detail = '';
  if (type === 'PushEvent' && Array.isArray(payload.commits))
    detail = payload.commits.length + 'コミット';
  else if (type === 'ReleaseEvent' && payload.release)
    detail =
      typeof payload.release.tag_name === 'string'
        ? payload.release.tag_name
        : '';
  else if (type === 'CreateEvent' && typeof payload.ref_type === 'string')
    detail =
      payload.ref_type === 'repository' ? 'リポジトリ' : payload.ref_type;
  else if (typeof payload.action === 'string') detail = payload.action;
  return {
    type,
    label: EVENT_LABELS[type] || type.replace(/Event$/, ''),
    repo: repoName,
    url: 'https://github.com/' + repoName,
    detail,
    createdAt: typeof raw.created_at === 'string' ? raw.created_at : '',
  };
}
function normalizeRelease(raw, repoFullName) {
  if (typeof raw !== 'object' || raw === null) return null;
  if (typeof raw.tag_name !== 'string' || typeof raw.html_url !== 'string')
    return null;
  return {
    repo: repoFullName,
    tag: raw.tag_name,
    name:
      typeof raw.name === 'string' && raw.name !== '' ? raw.name : raw.tag_name,
    url: raw.html_url,
    publishedAt: typeof raw.published_at === 'string' ? raw.published_at : '',
    prerelease: raw.prerelease === true,
  };
}
const core = {
  GITHUB_OWNERS,
  normalizeRepo,
  summarizeRepos,
  topRecentRepos,
  topStarredRepos,
  languageBreakdown,
  normalizeEvent,
  normalizeRelease,
};

const FEATURED_RELEASE_REPOS = [
  'i-mabu/sabalang',
  'i-mabu/aurorasauce',
  'i-mabu/mojule',
  'i-mabu/touwa-editor',
  'i-mabu/nightcalm-sabalang',
  'mabu-works/mabu',
];

async function getJson(url) {
  const res = await fetch(url, {
    headers: {
      accept: 'application/vnd.github+json',
      'user-agent': 'mabu-site-snapshot',
    },
  });
  if (!res.ok) throw new Error(url + ' -> ' + res.status);
  return res.json();
}

const repos = [];
for (const owner of core.GITHUB_OWNERS) {
  const path =
    owner === 'i-mabu'
      ? 'users/' + owner + '/repos'
      : 'orgs/' + owner + '/repos';
  const list = await getJson(
    'https://api.github.com/' + path + '?per_page=100&type=owner&sort=pushed',
  );
  for (const raw of list) {
    const repo = core.normalizeRepo(raw);
    if (repo) repos.push(repo);
  }
}

const user = await getJson('https://api.github.com/users/i-mabu');
const eventsRaw = await getJson(
  'https://api.github.com/users/i-mabu/events/public?per_page=30',
);
const events = eventsRaw.map(core.normalizeEvent).filter(Boolean).slice(0, 10);

const releases = [];
for (const fullName of FEATURED_RELEASE_REPOS) {
  try {
    const raw = await getJson(
      'https://api.github.com/repos/' + fullName + '/releases/latest',
    );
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
  new URL('../public/github.json', import.meta.url),
  JSON.stringify(snapshot, null, 2) + '\n',
);
console.log(
  'github.json: repos=' +
    snapshot.summary.repoCount +
    ' stars=' +
    snapshot.summary.totalStars,
);
