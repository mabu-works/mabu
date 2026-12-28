// 🐙 GitHubの今（サーバー取得・再検証、失敗時はスナップショット表示）
import {GITHUB_OWNERS, formatRelative, getGithubData} from '../lib/github';

/** 📌 GitHub動的表示を表示する */
export async function GithubSection() {
  const {data, live} = await getGithubData();
  const stats: Array<[string, string]> = [
    [String(data.summary.repoCount), '公開リポジトリ'],
    [String(GITHUB_OWNERS.length), 'アカウント／組織'],
  ];
  if (data.summary.totalStars > 0) {
    stats.push([String(data.summary.totalStars), '合計スター']);
  }
  stats.push(
    [formatRelative(data.summary.latestPushAt) || '—', '最新の更新'],
    [String(data.releases.length), '注目の最新リリース'],
  );
  const events = data.events
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 6);
  const when = data.generatedAt
    ? new Date(data.generatedAt).toLocaleString('ja-JP', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Tokyo',
      })
    : '';
  const note =
    (live ? 'ライブ表示中' : 'スナップショット表示中') +
    (when ? `（${when}時点）` : '') +
    '・GitHub APIから取得';
  return (
    <div id="githubLive" className="github-live loaded">
      <div className="gh-stats" data-gh-stats>
        {stats.map(([value, label]) => (
          <div className="gh-stat" key={label}>
            <b>{value}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="gh-columns">
        <div className="gh-panel">
          <h3>使用言語</h3>
          <div data-gh-languages>
            {data.languages.map(lang => (
              <div className="gh-lang" key={lang.language}>
                <div className="gh-lang-head">
                  <span>{lang.language}</span>
                  <span>
                    {lang.count}件・{lang.percent}%
                  </span>
                </div>
                <div className="gh-lang-bar">
                  <span style={{width: `${Math.max(lang.percent, 2)}%`}} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="gh-panel">
          <h3>注目の最新リリース</h3>
          <ul className="gh-list" data-gh-releases>
            {data.releases.map(release => (
              <li key={release.url}>
                <a href={release.url} target="_blank" rel="noopener">
                  {release.repo.split('/').pop()} {release.tag}
                </a>
                <span className="gh-when">
                  {formatRelative(release.publishedAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="gh-panel">
          <h3>最近の活動</h3>
          <ul className="gh-list" data-gh-events>
            {events.map((event, i) => (
              <li key={`${event.repo}-${event.createdAt}-${i}`}>
                <span className="gh-event-label">{event.label}</span>
                <a href={event.url} target="_blank" rel="noopener">
                  {event.repo}
                </a>
                {event.detail && (
                  <span className="gh-detail">{event.detail}</span>
                )}
                <span className="gh-when">
                  {formatRelative(event.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <h3 className="gh-subhead">最近更新されたリポジトリ</h3>
      <div className="gh-repos" data-gh-repos>
        {data.repos.slice(0, 8).map(repo => (
          <a
            className="gh-repo"
            key={repo.fullName}
            href={repo.url}
            target="_blank"
            rel="noopener"
          >
            <span className="gh-repo-top">
              <span className="gh-owner">{repo.owner}</span>
              <span className="gh-updated">
                {formatRelative(repo.pushedAt)}に更新
              </span>
            </span>
            <h3>{repo.name}</h3>
            {repo.description && <p>{repo.description}</p>}
            <span className="gh-repo-foot">
              {repo.language && (
                <span className="gh-lang-dot">{repo.language}</span>
              )}
              {repo.stars > 0 && <span>★ {repo.stars}</span>}
              {repo.forks > 0 && <span>⑂ {repo.forks}</span>}
            </span>
          </a>
        ))}
      </div>
      <p className="gh-note" data-gh-note>
        {note}
      </p>
    </div>
  );
}
