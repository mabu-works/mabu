// 🐙 GitHub動的表示: サーバー側で取得し6時間再検証、失敗時はスナップショット
import snapshotData from '../public/github.json';

/** 📌 対象アカウント／組織 */
export const GITHUB_OWNERS = [
  'i-mabu',
  'mabu-works',
  'mabu-bots',
  'atlas-earth-signal',
  'trasyi',
  'kigaketto',
];

/** 📌 再検証間隔（秒） */
export const GITHUB_REVALIDATE_SECONDS = 6 * 60 * 60;

/** 📌 リポジトリ1件 */
export interface Repo {
  fullName: string;
  name: string;
  owner: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  archived: boolean;
  fork: boolean;
  pushedAt: string;
  updatedAt: string;
}

/** 📌 リリース1件 */
export interface Release {
  repo: string;
  tag: string;
  name: string;
  url: string;
  publishedAt: string;
  prerelease: boolean;
}

/** 📌 活動1件 */
export interface GithubEvent {
  type: string;
  label: string;
  repo: string;
  url: string;
  detail: string;
  createdAt: string;
}

/** 📌 言語内訳1件 */
export interface LanguageShare {
  language: string;
  count: number;
  percent: number;
}

/** 📌 GitHub表示データ一式 */
export interface GithubData {
  generatedAt: string;
  summary: {
    repoCount: number;
    totalStars: number;
    totalForks: number;
    latestPushAt: string;
  };
  repos: Repo[];
  starred: Repo[];
  languages: LanguageShare[];
  releases: Release[];
  events: GithubEvent[];
}

type RawRecord = Record<string, unknown>;

/** 📌 文字列だけ取り出す */
function str(v: unknown): string {
  return typeof v === 'string' ? v : '';
}

/** 📌 APIのリポジトリを整える */
export function normalizeRepo(raw: unknown): Repo | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as RawRecord;
  if (typeof r.full_name !== 'string' || typeof r.html_url !== 'string') {
    return null;
  }
  const ownerRaw = r.owner as RawRecord | undefined;
  return {
    fullName: r.full_name,
    name: str(r.name) || r.full_name.split('/').pop() || r.full_name,
    owner: str(ownerRaw?.login) || r.full_name.split('/')[0],
    url: r.html_url,
    description: str(r.description),
    language: str(r.language),
    stars: Number(r.stargazers_count) || 0,
    forks: Number(r.forks_count) || 0,
    archived: r.archived === true,
    fork: r.fork === true,
    pushedAt: str(r.pushed_at),
    updatedAt: str(r.updated_at),
  };
}

/** 📌 リポジトリ群の集計 */
export function summarizeRepos(repos: Repo[]): GithubData['summary'] {
  const list = repos.filter(Boolean);
  return {
    repoCount: list.length,
    totalStars: list.reduce((sum, r) => sum + (r.stars || 0), 0),
    totalForks: list.reduce((sum, r) => sum + (r.forks || 0), 0),
    latestPushAt: list.reduce(
      (latest, r) => (r.pushedAt > latest ? r.pushedAt : latest),
      '',
    ),
  };
}

/** 📌 最近更新されたリポジトリ */
export function topRecentRepos(repos: Repo[], limit = 8): Repo[] {
  return repos
    .filter(r => r && !r.archived)
    .slice()
    .sort((a, b) =>
      a.pushedAt < b.pushedAt ? 1 : a.pushedAt > b.pushedAt ? -1 : 0,
    )
    .slice(0, limit);
}

/** 📌 スターの多いリポジトリ */
export function topStarredRepos(repos: Repo[], limit = 5): Repo[] {
  return repos
    .filter(r => r && r.stars > 0)
    .slice()
    .sort((a, b) => b.stars - a.stars || (a.pushedAt < b.pushedAt ? 1 : -1))
    .slice(0, limit);
}

/** 📌 使用言語の内訳 */
export function languageBreakdown(repos: Repo[], limit = 6): LanguageShare[] {
  const counts = new Map<string, number>();
  for (const r of repos) {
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
    .slice(0, limit);
}

/** 📌 相対時刻表示 */
export function formatRelative(iso: string, nowMs?: number): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return '';
  const diff = (nowMs === undefined ? Date.now() : nowMs) - t;
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'たった今';
  if (min < 60) return min + '分前';
  const hours = Math.floor(min / 60);
  if (hours < 24) return hours + '時間前';
  const days = Math.floor(hours / 24);
  if (days < 30) return days + '日前';
  const months = Math.floor(days / 30);
  if (months < 12) return months + 'か月前';
  return Math.floor(months / 12) + '年前';
}

const EVENT_LABELS: Record<string, string> = {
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

/** 📌 APIの活動を整える */
export function normalizeEvent(raw: unknown): GithubEvent | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as RawRecord;
  const type = str(r.type);
  const repoRaw = r.repo as RawRecord | undefined;
  const repoName = str(repoRaw?.name);
  if (!type || !repoName) return null;
  let detail = '';
  const payload = (
    typeof r.payload === 'object' && r.payload !== null ? r.payload : {}
  ) as RawRecord;
  if (type === 'PushEvent' && Array.isArray(payload.commits)) {
    detail = payload.commits.length + 'コミット';
  } else if (type === 'ReleaseEvent' && payload.release) {
    detail = str((payload.release as RawRecord).tag_name);
  } else if (type === 'CreateEvent' && typeof payload.ref_type === 'string') {
    detail =
      payload.ref_type === 'repository' ? 'リポジトリ' : payload.ref_type;
  } else if (typeof payload.action === 'string') {
    detail = payload.action;
  }
  return {
    type,
    label: EVENT_LABELS[type] || type.replace(/Event$/, ''),
    repo: repoName,
    url: 'https://github.com/' + repoName,
    detail,
    createdAt: str(r.created_at),
  };
}

/** 📌 APIのリリースを整える */
export function normalizeRelease(
  raw: unknown,
  repoFullName: string,
): Release | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as RawRecord;
  if (typeof r.tag_name !== 'string' || typeof r.html_url !== 'string') {
    return null;
  }
  return {
    repo: repoFullName,
    tag: r.tag_name,
    name: str(r.name) || r.tag_name,
    url: r.html_url,
    publishedAt: str(r.published_at),
    prerelease: r.prerelease === true,
  };
}

/** 📌 同梱スナップショット */
export const GITHUB_SNAPSHOT = snapshotData as unknown as GithubData;

/** 📌 GitHub APIをサーバー側で取得する（再検証つき） */
async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url, {
    headers: {accept: 'application/vnd.github+json'},
    next: {revalidate: GITHUB_REVALIDATE_SECONDS},
  });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

/**
 * 📌 GitHub表示データを取得する。
 * 取得は所有者6件＋活動1件の計7回で、認証なし制限に対して余裕がある。
 * リリースは回数節約のためスナップショット側を使う。
 * 失敗時はスナップショットを返し、表示を落とさない。
 */
export async function getGithubData(): Promise<{
  data: GithubData;
  live: boolean;
}> {
  try {
    const repos: Repo[] = [];
    for (const owner of GITHUB_OWNERS) {
      const path =
        owner === 'i-mabu' ? `users/${owner}/repos` : `orgs/${owner}/repos`;
      const list = await fetchJson(
        `https://api.github.com/${path}?per_page=100&type=owner&sort=pushed`,
      );
      if (!Array.isArray(list)) throw new Error('unexpected response');
      for (const raw of list) {
        const repo = normalizeRepo(raw);
        if (repo) repos.push(repo);
      }
    }
    const eventsRaw = await fetchJson(
      'https://api.github.com/users/i-mabu/events/public?per_page=30',
    );
    if (!Array.isArray(eventsRaw)) throw new Error('unexpected response');
    const events = eventsRaw
      .map(normalizeEvent)
      .filter((e): e is GithubEvent => e !== null)
      .slice(0, 10);
    return {
      live: true,
      data: {
        generatedAt: new Date().toISOString(),
        summary: summarizeRepos(repos),
        repos: topRecentRepos(repos, 12),
        starred: topStarredRepos(repos, 5),
        languages: languageBreakdown(repos, 6),
        releases: GITHUB_SNAPSHOT.releases,
        events,
      },
    };
  } catch {
    // 💡 取得失敗時はスナップショット表示を維持する
    return {data: GITHUB_SNAPSHOT, live: false};
  }
}
