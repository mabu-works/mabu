"use strict";
// ------------------------------------------------------------
// 🏠 トップページ固有: Webサービスの検索・カテゴリ絞り込みと、お知らせの描画。
// データと純粋ロジックは services.js / news-core.js。
// ------------------------------------------------------------
(function () {
  function renderServices(filter, query) {
    var container = document.getElementById("servicesResults");
    if (!container || !window.MabuData) return;
    var result = window.MabuData.groupVisibleServices(window.MabuData.SERVICES, filter, query);
    container.textContent = "";
    var position = 0;
    result.groups.forEach(function (group) {
      var wrap = el("div");
      var h = el("h3", "service-cat", group.category.label);
      h.classList.add("reveal", "revealed");
      wrap.appendChild(h);
      var grid = el("div", "card-grid");
      group.services.forEach(function (service) {
        var card = el("a", "card");
        card.setAttribute("href", "/" + service.slug + "/");
        card.appendChild(el("h3", null, service.name));
        card.appendChild(el("p", null, service.description));
        card.appendChild(el("span", "card-url", service.urlLabel));
        attachCardFx(card);
        grid.appendChild(card);
        position++;
      });
      wrap.appendChild(grid);
      container.appendChild(wrap);
    });
    if (result.visibleCount === 0)
      container.appendChild(el("p", "section-lead", "条件に合うサービスが見つかりませんでした。"));
    var count = document.getElementById("servicesCount");
    if (count) count.textContent = result.visibleCount + "件";
  }
  function attachCardFx(card) {
    var frame = null;
    card.addEventListener("pointermove", function (e) {
      if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches || frame) return;
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      frame = window.requestAnimationFrame(function () {
        frame = null;
        card.style.setProperty("--mx", (x / rect.width) * 100 + "%");
        card.style.setProperty("--my", (y / rect.height) * 100 + "%");
        card.classList.add("tilting");
        card.style.transform =
          "perspective(700px) rotateX(" +
          ((y / rect.height - 0.5) * -7).toFixed(2) +
          "deg) rotateY(" +
          ((x / rect.width - 0.5) * 7).toFixed(2) +
          "deg) translateY(-4px) scale(1.015)";
      });
    });
    card.addEventListener("pointerleave", function () {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      card.style.transform = "";
      card.classList.remove("tilting");
    });
  }
  function initExplorer() {
    var search = document.getElementById("serviceSearch");
    var chips = document.querySelectorAll(".chip[data-filter]");
    if (!search || !chips.length) return;
    var filter = "all",
      query = "",
      timer = null;
    function schedule(immediate) {
      if (prefersReducedMotion()) {
        renderServices(filter, query);
        return;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(
        function () {
          renderServices(filter, query);
          popCards();
        },
        immediate ? 30 : 180,
      );
    }
    function popCards() {
      document.querySelectorAll("#servicesResults .card").forEach(function (card, i) {
        card.classList.remove("pop");
        void card.offsetWidth;
        card.style.animationDelay = Math.min(i, 10) * 0.04 + "s";
        card.classList.add("pop");
      });
    }
    search.addEventListener("input", function () {
      query = search.value;
      schedule(false);
    });
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        filter = chip.getAttribute("data-filter");
        chips.forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        schedule(true);
      });
    });
    renderServices("all", "");
  }
  function renderNews(data) {
    var lists = document.querySelectorAll(".news-list[data-news]");
    if (!lists.length || !window.MabuNews) return;
    var items = window.MabuNews.parseNewsItems(data);
    lists.forEach(function (list) {
      list.textContent = "";
      items.forEach(function (item) {
        var li = el("li", "news-item");
        var time = el("time", "news-date", window.MabuNews.formatNewsDate(item.date));
        time.setAttribute("datetime", item.date);
        var body = el("div", "news-body");
        body.appendChild(el("p", null, item.text));
        var label = window.MabuNews.newsLinkLabel(item);
        if (item.link && label) {
          var a = el("a", null, label);
          a.setAttribute("href", item.link);
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener");
          body.appendChild(a);
        }
        li.appendChild(time);
        li.appendChild(body);
        list.appendChild(li);
      });
      var empty = list.parentElement ? list.parentElement.querySelector(".news-empty") : null;
      if (empty) empty.hidden = items.length !== 0;
    });
  }
  function initNews() {
    if (!document.querySelector(".news-list[data-news]")) return;
    fetch("/news.json", { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("news");
        return r.json();
      })
      .then(renderNews)
      .catch(function () {
        renderNews(null);
      });
  }
  document.addEventListener("DOMContentLoaded", function () {
    initExplorer();
    initNews();
  });
})();
