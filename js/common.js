"use strict";
// ============================================================
// 🏠 まぶ個人サイト — 全ページ共通の土台
// DOMヘルパー、テーマ切り替え（SVGアイコン）、背景演出、スクロール進捗、
// 出現演出、カウントアップ、Service Worker登録、年表示を集約する。
// ============================================================
function el(tag, className, text) {
  var n = document.createElement(tag);
  if (className) n.className = className;
  if (text != null) n.textContent = text;
  return n;
}
function prefersReducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
    return false;
  }
}
// 🌓 テーマ: localStorage キー "mabu-theme" は既存互換。保存値が light のときだけライト、既定はダーク。
function initTheme() {
  var root = document.documentElement;
  var MOON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.innerHTML = theme === "light" ? SUN : MOON;
      btn.setAttribute("aria-label", theme === "light" ? "ダークテーマに切り替え" : "ライトテーマに切り替え");
    }
  }
  var current = root.getAttribute("data-theme");
  if (current !== "light" && current !== "dark") {
    try {
      current = localStorage.getItem("mabu-theme");
    } catch (e) {
      current = null;
    }
  }
  apply(current === "light" ? "light" : "dark");
  var btn = document.getElementById("themeToggle");
  if (btn)
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(next);
      try {
        localStorage.setItem("mabu-theme", next);
      } catch (e) {}
    });
}
function initProgress() {
  var bar = document.querySelector(".scroll-progress span");
  if (!bar) return;
  var ticking = false;
  function update() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, ratio)) + ")";
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
function initReveal() {
  var nodes = document.querySelectorAll(".reveal");
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    nodes.forEach(function (n) {
      n.classList.add("revealed");
    });
    return;
  }
  var obs = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("revealed");
          obs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  nodes.forEach(function (n, i) {
    var idx = n.getAttribute("data-index");
    var num = idx === null ? i : parseInt(idx, 10);
    if (!isNaN(num)) n.style.setProperty("--d", Math.min(num, 8) * 0.06 + "s");
    obs.observe(n);
  });
}
function initBackground() {
  var canvas = document.querySelector(".bg-canvas");
  if (!canvas || prefersReducedMotion()) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  var particles = [],
    w = 0,
    h = 0,
    frame = 0;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    var count = Math.min(70, Math.floor((w * h) / 26000));
    particles = [];
    for (var i = 0; i < count; i++)
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.12 - 0.05,
        a: Math.random() * 0.5 + 0.15,
        phase: Math.random() * Math.PI * 2,
      });
  }
  function draw(ts) {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      var light = document.documentElement.getAttribute("data-theme") === "light";
      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
        if (p.y < -4) p.y = h + 4;
        if (p.y > h + 4) p.y = -4;
        var tw = 0.65 + 0.35 * Math.sin(ts / 1400 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = light ? "rgba(70,100,190," + p.a * tw * 0.55 + ")" : "rgba(170,195,255," + p.a * tw + ")";
        ctx.fill();
      });
    }
    frame = window.requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener("resize", resize);
  frame = window.requestAnimationFrame(draw);
}
function initCountUp() {
  document.querySelectorAll(".stat-num[data-target]").forEach(function (node) {
    var target = parseInt(node.getAttribute("data-target"), 10);
    var suffix = node.getAttribute("data-suffix") || "";
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      node.textContent = target + suffix;
      return;
    }
    node.textContent = "0";
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          obs.unobserve(en.target);
          var started = null;
          function step(ts) {
            if (started === null) started = ts;
            var t = Math.min(1, (ts - started) / 1400);
            var eased = 1 - Math.pow(1 - t, 3);
            node.textContent = Math.round(target * eased) + (t >= 1 ? suffix : "");
            if (t < 1) window.requestAnimationFrame(step);
          }
          window.requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(node);
  });
}
function initYear() {
  document.querySelectorAll("[data-year]").forEach(function (n) {
    n.textContent = String(new Date().getFullYear());
  });
}
function registerServiceWorker() {
  if ("serviceWorker" in navigator)
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
}
document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  initProgress();
  initReveal();
  initBackground();
  initCountUp();
  initYear();
  registerServiceWorker();
});
