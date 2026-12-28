"use strict";
// 🏠 トップページ固有: Webサービスの検索・カテゴリ絞り込みと、お知らせの描画。
// データと純粋ロジックは services.js / news-core.js。

const CATEGORY_COLORS = {
  kurashi: "#8fd8c7",
  gazou: "#f4c2d7",
  uranai: "#c9b8f5",
  asobi: "#e8c98a",
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

// 🧩 サービスカードの生成・絞り込み・検索・お気に入り・並び替え（トップ）
function loadFavorites() {
  try {
    return new Set(JSON.parse(localStorage.getItem("mabu-favorites") || "[]"));
  } catch (e) {
    return new Set();
  }
}
function initServices() {
  const grid = document.getElementById("serviceGrid");
  if (!grid || !window.MabuData) return;
  const count = document.getElementById("serviceCount");
  const empty = document.getElementById("serviceEmpty");
  const search = document.getElementById("serviceSearch");
  const sort = document.getElementById("serviceSort");
  const favBtn = document.getElementById("favFilter");
  let filter = "all";
  let favOnly = false;
  const favorites = loadFavorites();
  function saveFavorites() {
    try {
      localStorage.setItem("mabu-favorites", JSON.stringify([...favorites]));
    } catch (e) {
      // 💡 保存できなくても画面上の切替は効かせる
    }
  }
  function render() {
    const query = search ? search.value : "";
    const result = window.MabuData.groupVisibleServices(window.MabuData.SERVICES, filter, query);
    let items = [];
    result.groups.forEach((group) => {
      group.services.forEach((service) => items.push({ service, label: group.category.label }));
    });
    if (favOnly) items = items.filter((x) => favorites.has(x.service.slug));
    if (sort && sort.value === "name") {
      items.sort((a, b) => a.service.name.localeCompare(b.service.name, "ja"));
    } else if (sort && sort.value === "fav") {
      items.sort(
        (a, b) => Number(favorites.has(b.service.slug)) - Number(favorites.has(a.service.slug)),
      );
    }
    grid.textContent = "";
    items.forEach(({ service, label }, index) => {
      const card = el("a", "card");
      card.setAttribute("href", "/" + service.slug + "/");
      card.style.setProperty("--acc", CATEGORY_COLORS[service.category] || "#f4c2d7");
      card.style.setProperty("--i", String(Math.min(index, 12)));
      const top = el("span", "card-top");
      top.appendChild(el("span", "cat", label));
      top.appendChild(el("span", "card-no", String(index + 1).padStart(2, "0")));
      card.appendChild(top);
      card.appendChild(el("h3", null, service.name));
      card.appendChild(el("p", null, service.description));
      const foot = el("span", "foot");
      foot.appendChild(el("span", "url", service.urlLabel));
      foot.appendChild(el("span", "more", "詳細 →"));
      card.appendChild(foot);
      const fav = el("button", "fav-star", favorites.has(service.slug) ? "★" : "☆");
      fav.type = "button";
      fav.setAttribute("aria-pressed", String(favorites.has(service.slug)));
      fav.setAttribute(
        "aria-label",
        service.name +
          (favorites.has(service.slug) ? "をお気に入りから外す" : "をお気に入りに追加"),
      );
      fav.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (favorites.has(service.slug)) favorites.delete(service.slug);
        else favorites.add(service.slug);
        saveFavorites();
        render();
      });
      card.appendChild(fav);
      grid.appendChild(card);
    });
    if (count) {
      count.textContent = "";
      count.appendChild(document.createTextNode("全 "));
      count.appendChild(el("b", null, String(window.MabuData.SERVICES.length)));
      count.appendChild(document.createTextNode(" 件中 "));
      count.appendChild(el("b", null, String(items.length)));
      count.appendChild(document.createTextNode(" 件を表示中"));
      if (favorites.size) {
        count.appendChild(document.createTextNode("（★ " + favorites.size + " 件）"));
      }
    }
    if (empty) empty.classList.toggle("show", items.length === 0);
  }
  document.querySelectorAll(".chip[data-f]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip[data-f]").forEach((c) => {
        c.classList.toggle("on", c === chip);
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      filter = chip.getAttribute("data-f");
      render();
    });
  });
  if (favBtn) {
    favBtn.addEventListener("click", () => {
      favOnly = !favOnly;
      favBtn.classList.toggle("on", favOnly);
      favBtn.setAttribute("aria-pressed", String(favOnly));
      render();
    });
  }
  if (search) search.addEventListener("input", render);
  if (sort) sort.addEventListener("change", render);
  const viewGrid = document.getElementById("viewGrid");
  const viewList = document.getElementById("viewList");
  function setView(list) {
    grid.classList.toggle("list-view", list);
    if (viewGrid) {
      viewGrid.classList.toggle("on", !list);
      viewGrid.setAttribute("aria-pressed", String(!list));
    }
    if (viewList) {
      viewList.classList.toggle("on", list);
      viewList.setAttribute("aria-pressed", String(list));
    }
    try {
      localStorage.setItem("mabu-view", list ? "list" : "grid");
    } catch (e) {
      // 💡 保存できなくても切替は効かせる
    }
  }
  if (viewGrid) viewGrid.addEventListener("click", () => setView(false));
  if (viewList) viewList.addEventListener("click", () => setView(true));
  try {
    if (localStorage.getItem("mabu-view") === "list") setView(true);
  } catch (e) {
    // 💡 既定は格子表示
  }
  render();
}

// 🎞️ ヒーロー下部のサービス名ティッカー
function initTicker() {
  const track = document.getElementById("tickerTrack");
  if (!track || !window.MabuData) return;
  const names = window.MabuData.SERVICES.map((s) => s.name);
  const line = names.join("　✦　") + "　✦　";
  track.appendChild(el("span", null, line));
  track.appendChild(el("span", null, line));
}

// 🗞️ お知らせの描画（news.json が正本）
function renderNews(data) {
  const lists = document.querySelectorAll(".news[data-news]");
  if (!lists.length || !window.MabuNews) return;
  lists.forEach((list) => {
    const limit = Number(list.getAttribute("data-news-limit")) || window.MabuNews.NEWS_LIMIT;
    const items = window.MabuNews.parseNewsItems(data, limit);
    list.textContent = "";
    items.forEach((item) => {
      const li = el("li");
      const time = el("time", null, item.date);
      time.setAttribute("datetime", item.date);
      const body = el("div", "news-body");
      body.appendChild(el("p", null, item.text));
      const label = window.MabuNews.newsLinkLabel(item);
      if (item.link && label) {
        const a = el("a", null, label);
        a.setAttribute("href", item.link);
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener");
        body.appendChild(a);
      }
      li.appendChild(time);
      li.appendChild(body);
      list.appendChild(li);
    });
    const empty = list.parentElement ? list.parentElement.querySelector(".news-empty") : null;
    if (empty) empty.hidden = items.length !== 0;
  });
}

function initNews() {
  if (!document.querySelector(".news[data-news]")) return;
  fetch("/news.json", { cache: "no-cache" })
    .then((r) => {
      if (!r.ok) throw new Error("news");
      return r.json();
    })
    .then(renderNews)
    .catch(() => renderNews(null));
}

document.addEventListener("DOMContentLoaded", () => {
  initServices();
  initTicker();
  initNews();
});
