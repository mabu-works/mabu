"use strict";
// 🌙 月夜・夜桜デザインの共通スクリプト（星空・花びら・テーマ・演出）

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ✨ 星空の生成
function initStars() {
  const box = document.getElementById("stars");
  if (!box || reducedMotion) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 130; i++) {
    const s = document.createElement("i");
    const size = Math.random() < 0.12 ? 2.4 : 1.4;
    s.style.cssText =
      `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
      `animation-duration:${2.4 + Math.random() * 4}s;animation-delay:${-Math.random() * 6}s`;
    frag.appendChild(s);
  }
  box.appendChild(frag);
}

// 🌸 花びら（canvas。スクロールの勢いで少し風が吹く）
const Petals = (() => {
  const cv = document.getElementById("petals");
  if (!cv) return { setEnabled() {} };
  const ctx = cv.getContext("2d");
  let W = 0;
  let H = 0;
  let petals = [];
  let raf = null;
  let wind = 0;
  let lastY = window.scrollY;
  const resize = () => {
    W = cv.width = window.innerWidth;
    H = cv.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
  const spawn = (anywhere) => ({
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : -20,
    r: 5 + Math.random() * 7,
    vy: 0.35 + Math.random() * 0.75,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.008 + Math.random() * 0.014,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.02,
    alpha: 0.35 + Math.random() * 0.45,
  });
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    wind *= 0.96;
    for (const p of petals) {
      p.sway += p.swaySpeed;
      p.rot += p.vr;
      p.y += p.vy;
      p.x += Math.sin(p.sway) * 0.7 + wind;
      if (p.y > H + 24 || p.x < -30 || p.x > W + 30) Object.assign(p, spawn(false));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      const g = ctx.createLinearGradient(-p.r, -p.r, p.r, p.r);
      g.addColorStop(0, "#ffe0ee");
      g.addColorStop(1, "#ef9cc0");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.bezierCurveTo(p.r, -p.r * 0.4, p.r * 0.7, p.r, 0, p.r);
      ctx.bezierCurveTo(-p.r * 0.7, p.r, -p.r, -p.r * 0.4, 0, -p.r);
      ctx.fill();
      ctx.restore();
    }
    raf = window.requestAnimationFrame(draw);
  };
  window.addEventListener(
    "scroll",
    () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      wind = Math.max(-2.4, Math.min(2.4, wind + dy * 0.012));
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && raf) {
      window.cancelAnimationFrame(raf);
      raf = null;
    } else if (!document.hidden && petals.length && cv.style.display !== "none" && !raf) {
      draw();
    }
  });
  return {
    setEnabled(on) {
      if (on && !reducedMotion) {
        if (!petals.length) {
          petals = Array.from({ length: window.innerWidth < 720 ? 16 : 30 }, () => spawn(true));
        }
        if (!raf) draw();
        cv.style.display = "";
      } else {
        if (raf) window.cancelAnimationFrame(raf);
        raf = null;
        cv.style.display = "none";
      }
    },
  };
})();

// 🎛️ 演出のオン・オフ（記憶つき）
function initFx() {
  const btn = document.getElementById("fxBtn");
  let on = true;
  try {
    on = localStorage.getItem("mabu-fx") !== "off";
  } catch (e) {
    on = true;
  }
  const apply = () => {
    Petals.setEnabled(on);
    const stars = document.getElementById("stars");
    if (stars) stars.style.display = on ? "" : "none";
    if (btn) {
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "演出 オン" : "演出 オフ";
    }
  };
  if (btn) {
    btn.addEventListener("click", () => {
      on = !on;
      try {
        localStorage.setItem("mabu-fx", on ? "on" : "off");
      } catch (e) {
        // 💡 保存できなくても切替は効かせる
      }
      apply();
    });
  }
  apply();
}

// 🌅 テーマ切替（ダーク既定・ライトは明け方。記憶つき、演出切替とは独立）
function initTheme() {
  const btn = document.getElementById("themeBtn");
  const meta = document.getElementById("themeColor");
  let light = document.documentElement.dataset.theme === "light";
  const apply = () => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    if (meta) meta.content = light ? "#f7f1e6" : "#070b20";
    if (btn) {
      btn.setAttribute("aria-pressed", String(light));
      btn.setAttribute(
        "aria-label",
        light ? "ダークテーマに切り替える" : "ライトテーマに切り替える",
      );
      btn.textContent = light ? "ライト" : "ダーク";
    }
  };
  if (btn) {
    btn.addEventListener("click", () => {
      light = !light;
      try {
        localStorage.setItem("mabu-theme", light ? "light" : "dark");
      } catch (e) {
        // 💡 保存できなくても切替は効かせる
      }
      apply();
    });
  }
  apply();
}

// 🌕 月のパララックスと読了プログレス、トップへ戻る
function initScrollFx() {
  const moon = document.querySelector(".hero .moon-wrap");
  const bar = document.getElementById("progress");
  const toTop = document.getElementById("toTop");
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    if (moon && !reducedMotion) moon.style.transform = `translateY(${window.scrollY * 0.16}px)`;
    if (toTop) toTop.classList.toggle("show", window.scrollY > 700);
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
  if (toTop) {
    toTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }),
    );
  }
}

// 📱 モバイルメニュー
function initMenu() {
  const btn = document.getElementById("menuBtn");
  const nav = document.querySelector("nav.main");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

// 🪟 スクロールで静かに現れる
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
}

// 🧭 現在地ナビの強調
function initNavNow() {
  const links = [...document.querySelectorAll('nav.main a[href^="/#"]')];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.toggle("now", a.hash === "#" + e.target.id));
        }
      }),
    { rootMargin: "-38% 0px -55% 0px" },
  );
  links.forEach((a) => {
    const s = document.querySelector(a.hash);
    if (s) io.observe(s);
  });
}

// 🔢 統計のカウントアップ
function initCountUp() {
  document.querySelectorAll(".stat b[data-count]").forEach((el) => {
    const goal = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (reducedMotion) {
      el.textContent = goal + suffix;
      return;
    }
    const t0 = performance.now();
    const dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(goal * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  });
}

// 🌙 フッターの月齢（朔望月29.53日で近似）
function initMoonAge() {
  const el = document.getElementById("moonAge");
  if (!el) return;
  const synodic = 29.53058867;
  const known = Date.UTC(2000, 0, 6, 18, 14);
  const age = ((Date.now() - known) / 86400000) % synodic;
  const names = [
    [1.5, "新月"],
    [6.5, "三日月"],
    [9.5, "上弦の月"],
    [13.5, "十三夜月"],
    [16.5, "満月"],
    [20.5, "寝待月"],
    [24.5, "下弦の月"],
    [28.5, "有明月"],
    [99, "新月"],
  ];
  const label = names.find(([limit]) => age < limit)[1];
  el.textContent = `今夜の月齢 ${age.toFixed(1)}（${label}）`;
}

// 📌 フッターの年表示
function initYear() {
  document.querySelectorAll("[data-year]").forEach((n) => {
    n.textContent = String(new Date().getFullYear());
  });
}

// 📦 Service Worker 登録（PWA）
function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initStars();
  initFx();
  initTheme();
  initScrollFx();
  initMenu();
  initReveal();
  initNavNow();
  initCountUp();
  initMoonAge();
  initYear();
  registerServiceWorker();
});
