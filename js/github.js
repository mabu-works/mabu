"use strict";
// 🐙 GitHub動的表示: スナップショット（github.json）を即表示し、
// 💡 キャッシュが古い場合だけGitHub APIでライブ更新する。失敗時はスナップショットのまま。
(function () {
  const core = window.MabuGitHub;
  if (!core) return;
  const root = document.getElementById("githubLive");
  if (!root) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function render(data, sourceLabel) {
    if (!data || !data.summary) return;
    const stats = root.querySelector("[data-gh-stats]");
    if (stats) {
      stats.textContent = "";
      const items = [
        [String(data.summary.repoCount), "公開リポジトリ"],
        [String(core.GITHUB_OWNERS.length), "アカウント／組織"],
        [core.formatRelative(data.summary.latestPushAt) || "—", "最新の更新"],
        [String((data.releases || []).length), "注目の最新リリース"],
      ];
      if (data.summary.totalStars > 0) {
        items.splice(2, 0, [String(data.summary.totalStars), "合計スター"]);
      }
      for (const [value, label] of items) {
        const box = el("div", "gh-stat");
        box.appendChild(el("b", null, value));
        box.appendChild(el("span", null, label));
        stats.appendChild(box);
      }
    }

    const langBox = root.querySelector("[data-gh-languages]");
    if (langBox) {
      langBox.textContent = "";
      for (const lang of data.languages || []) {
        const row = el("div", "gh-lang");
        const head = el("div", "gh-lang-head");
        head.appendChild(el("span", null, lang.language));
        head.appendChild(el("span", null, lang.count + "件・" + lang.percent + "%"));
        const bar = el("div", "gh-lang-bar");
        const fill = el("span");
        fill.style.width = Math.max(lang.percent, 2) + "%";
        bar.appendChild(fill);
        row.appendChild(head);
        row.appendChild(bar);
        langBox.appendChild(row);
      }
    }

    const repoGrid = root.querySelector("[data-gh-repos]");
    if (repoGrid) {
      repoGrid.textContent = "";
      for (const repo of (data.repos || []).slice(0, 8)) {
        const card = el("a", "gh-repo");
        card.setAttribute("href", repo.url);
        card.setAttribute("target", "_blank");
        card.setAttribute("rel", "noopener");
        const top = el("span", "gh-repo-top");
        top.appendChild(el("span", "gh-owner", repo.owner));
        top.appendChild(el("span", "gh-updated", core.formatRelative(repo.pushedAt) + "に更新"));
        card.appendChild(top);
        card.appendChild(el("h3", null, repo.name));
        if (repo.description) card.appendChild(el("p", null, repo.description));
        const foot = el("span", "gh-repo-foot");
        if (repo.language) foot.appendChild(el("span", "gh-lang-dot", repo.language));
        if (repo.stars > 0) foot.appendChild(el("span", null, "★ " + repo.stars));
        if (repo.forks > 0) foot.appendChild(el("span", null, "⑂ " + repo.forks));
        card.appendChild(foot);
        repoGrid.appendChild(card);
      }
    }

    const releaseList = root.querySelector("[data-gh-releases]");
    if (releaseList) {
      releaseList.textContent = "";
      for (const release of data.releases || []) {
        const li = el("li");
        const a = el("a", null, release.repo.split("/").pop() + " " + release.tag);
        a.setAttribute("href", release.url);
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener");
        li.appendChild(a);
        li.appendChild(el("span", "gh-when", core.formatRelative(release.publishedAt)));
        releaseList.appendChild(li);
      }
    }

    const eventList = root.querySelector("[data-gh-events]");
    if (eventList) {
      eventList.textContent = "";
      const events = (data.events || [])
        .slice()
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
        .slice(0, 6);
      for (const event of events) {
        const li = el("li");
        li.appendChild(el("span", "gh-event-label", event.label));
        const a = el("a", null, event.repo);
        a.setAttribute("href", event.url);
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener");
        li.appendChild(a);
        if (event.detail) li.appendChild(el("span", "gh-detail", event.detail));
        li.appendChild(el("span", "gh-when", core.formatRelative(event.createdAt)));
        eventList.appendChild(li);
      }
    }

    const note = root.querySelector("[data-gh-note]");
    if (note) {
      const when = data.generatedAt
        ? new Date(data.generatedAt).toLocaleString("ja-JP", {
            month: "numeric",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Tokyo",
          })
        : "";
      note.textContent =
        sourceLabel + (when ? "（" + when + "時点）" : "") + "・GitHub APIから取得";
    }
    root.classList.add("loaded");
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(core.GITHUB_CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveCache(data) {
    try {
      localStorage.setItem(core.GITHUB_CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), data }));
    } catch (e) {
      // 💡 保存できなくても表示は続ける
    }
  }

  async function fetchJson(url) {
    const res = await fetch(url, { headers: { accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  }

  async function fetchLive(snapshot) {
    const repos = [];
    for (const owner of core.GITHUB_OWNERS) {
      const path = owner === "i-mabu" ? "users/" + owner + "/repos" : "orgs/" + owner + "/repos";
      const list = await fetchJson(
        "https://api.github.com/" + path + "?per_page=100&type=owner&sort=pushed",
      );
      for (const raw of list) {
        const repo = core.normalizeRepo(raw);
        if (repo) repos.push(repo);
      }
    }
    const eventsRaw = await fetchJson(
      "https://api.github.com/users/i-mabu/events/public?per_page=30",
    );
    return {
      generatedAt: new Date().toISOString(),
      user: snapshot ? snapshot.user : null,
      summary: core.summarizeRepos(repos),
      repos: core.topRecentRepos(repos, 12),
      starred: core.topStarredRepos(repos, 5),
      languages: core.languageBreakdown(repos, 6),
      // 💡 リリースは回数制限に配慮しスナップショット側を使う
      releases: snapshot ? snapshot.releases : [],
      events: eventsRaw.map(core.normalizeEvent).filter(Boolean).slice(0, 10),
    };
  }

  async function init() {
    let snapshot = null;
    try {
      const res = await fetch("/github.json", { cache: "no-cache" });
      if (res.ok) snapshot = await res.json();
    } catch (e) {
      // 💡 スナップショットが無くてもライブ取得を試す
    }
    if (snapshot) render(snapshot, "スナップショット表示中");

    const cache = readCache();
    if (cache && core.isFreshCache(cache) && cache.data) {
      render(cache.data, "キャッシュ表示中");
      return;
    }
    try {
      const live = await fetchLive(snapshot);
      saveCache(live);
      render(live, "ライブ表示中");
    } catch (e) {
      // 💡 取得失敗時はスナップショット／キャッシュの表示を維持する
      if (!snapshot && cache && cache.data) render(cache.data, "キャッシュ表示中");
      if (!snapshot && !(cache && cache.data)) {
        const note = root.querySelector("[data-gh-note]");
        if (note) note.textContent = "GitHubの情報を取得できませんでした。";
      }
    }
  }

  // 💬 公開Discordサーバーの人数（招待API・キー不要）。失敗時は表示しない
  function initDiscordCounts() {
    document.querySelectorAll("[data-discord-invite]").forEach((node) => {
      const code = node.getAttribute("data-discord-invite");
      fetch("https://discord.com/api/v10/invites/" + code + "?with_counts=true")
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.json();
        })
        .then((data) => {
          const total = data.approximate_member_count;
          const online = data.approximate_presence_count;
          if (typeof total !== "number") return;
          node.textContent =
            "メンバー約" +
            total +
            "人" +
            (typeof online === "number" ? "・オンライン約" + online + "人" : "");
          node.hidden = false;
        })
        .catch(() => {
          // 💡 取得できない場合は人数表示を出さない
        });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    init();
    initDiscordCounts();
  });
})();
