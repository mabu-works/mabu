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

// 🧩 サービスカードの生成・絞り込み・検索（トップ）
function initServices() {
  const grid = document.getElementById("serviceGrid");
  if (!grid || !window.MabuData) return;
  const count = document.getElementById("serviceCount");
  const empty = document.getElementById("serviceEmpty");
  const search = document.getElementById("serviceSearch");
  let filter = "all";
  function render() {
    const query = search ? search.value : "";
    const result = window.MabuData.groupVisibleServices(window.MabuData.SERVICES, filter, query);
    grid.textContent = "";
    result.groups.forEach((group) => {
      group.services.forEach((service) => {
        const card = el("a", "card");
        card.setAttribute("href", "/" + service.slug + "/");
        card.style.setProperty("--acc", CATEGORY_COLORS[service.category] || "#f4c2d7");
        card.appendChild(el("span", "cat", group.category.label));
        card.appendChild(el("h3", null, service.name));
        card.appendChild(el("p", null, service.description));
        const foot = el("span", "foot");
        foot.appendChild(el("span", "url", service.urlLabel));
        foot.appendChild(el("span", "more", "詳細 →"));
        card.appendChild(foot);
        grid.appendChild(card);
      });
    });
    if (count) {
      count.textContent = "";
      count.appendChild(document.createTextNode("全 "));
      const total = el("b", null, String(window.MabuData.SERVICES.length));
      count.appendChild(total);
      count.appendChild(document.createTextNode(" 件中 "));
      count.appendChild(el("b", null, String(result.visibleCount)));
      count.appendChild(document.createTextNode(" 件を表示中"));
    }
    if (empty) empty.classList.toggle("show", result.visibleCount === 0);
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
  if (search) search.addEventListener("input", render);
  render();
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
  initNews();
});
