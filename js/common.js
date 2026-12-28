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

// 🪟 スクロールで静かに現れる（アンカー直接表示でも取りこぼさない）
function initReveal() {
  const els = [...document.querySelectorAll(".reveal")];
  if (reducedMotion) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const check = () => {
    els.forEach((el) => {
      if (el.classList.contains("in")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) el.classList.add("in");
    });
  };
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check);
  check();
  window.setTimeout(check, 350);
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

// 🔎 コマンドパレット（⌘K / Ctrl+K。全ページ共通、サービスと定番ページへ即移動）
const PALETTE_PAGES = [
  ["トップ", "/", "home"],
  ["About", "/about/", "自己紹介"],
  ["お知らせ", "/news/", "news"],
  ["コミュニティ", "/community/", "discord まぶ鯖 夜凪"],
  ["その他の開発", "/dev/", "bot android atlas"],
  ["リンク集", "/links/", "links"],
  ["Now（いま）", "/now/", "now"],
  ["Uses（道具）", "/uses/", "uses"],
  ["Colophon（作り方）", "/colophon/", "colophon"],
  ["Slashes（索引）", "/slashes/", "slashes"],
];
function initPalette() {
  const header = document.querySelector(".top-in");
  if (!header) return;
  const trigger = document.createElement("button");
  trigger.id = "paletteBtn";
  trigger.className = "palette-btn";
  trigger.type = "button";
  trigger.innerHTML = "<span>探す</span><kbd>⌘K</kbd>";
  trigger.setAttribute("aria-label", "検索パレットを開く（Ctrl+K）");
  const menuBtn = document.getElementById("menuBtn");
  header.insertBefore(trigger, menuBtn || null);

  const overlay = document.createElement("div");
  overlay.className = "palette-overlay";
  overlay.hidden = true;
  overlay.innerHTML =
    '<div class="palette" role="dialog" aria-modal="true" aria-label="検索パレット">' +
    '<input id="paletteInput" type="search" placeholder="サービス・ページ名で探す" autocomplete="off" aria-label="検索">' +
    '<ul id="paletteList" role="listbox"></ul>' +
    '<p class="palette-hint">↑↓ 選択　Enter 移動　Esc 閉じる</p></div>';
  document.body.appendChild(overlay);
  const input = overlay.querySelector("#paletteInput");
  const list = overlay.querySelector("#paletteList");
  let entries = [];
  let active = 0;
  function buildEntries() {
    entries = PALETTE_PAGES.map(([name, href, keys]) => ({ name, href, keys, kind: "ページ" }));
    if (window.MabuData) {
      window.MabuData.SERVICES.forEach((svc) =>
        entries.push({
          name: svc.name,
          href: "/" + svc.slug + "/",
          keys: svc.slug + " " + svc.description,
          kind: "サービス",
        }),
      );
    }
  }
  function render() {
    const q = input.value.trim().toLowerCase();
    const hits = entries
      .filter((e) => !q || (e.name + " " + e.keys).toLowerCase().includes(q))
      .slice(0, 9);
    list.textContent = "";
    active = Math.min(active, Math.max(0, hits.length - 1));
    hits.forEach((hit, i) => {
      const li = document.createElement("li");
      li.className = i === active ? "active" : "";
      li.setAttribute("role", "option");
      li.innerHTML = "";
      const name = document.createElement("span");
      name.textContent = hit.name;
      const kind = document.createElement("small");
      kind.textContent = hit.kind + "　" + hit.href;
      li.append(name, kind);
      li.addEventListener("click", () => {
        window.location.href = hit.href;
      });
      list.appendChild(li);
    });
    if (!hits.length) {
      const li = document.createElement("li");
      li.className = "palette-empty";
      li.textContent = "見つかりませんでした";
      list.appendChild(li);
    }
    return hits;
  }
  let currentHits = [];
  function open() {
    buildEntries();
    overlay.hidden = false;
    document.body.classList.add("palette-open");
    input.value = "";
    active = 0;
    currentHits = render();
    input.focus();
  }
  function close() {
    overlay.hidden = true;
    document.body.classList.remove("palette-open");
    trigger.focus();
  }
  trigger.addEventListener("click", open);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  input.addEventListener("input", () => {
    active = 0;
    currentHits = render();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      active = Math.min(active + 1, currentHits.length - 1);
      currentHits = render();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      active = Math.max(active - 1, 0);
      currentHits = render();
    } else if (e.key === "Enter" && currentHits[active]) {
      window.location.href = currentHits[active].href;
    } else if (e.key === "Escape") {
      close();
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (overlay.hidden) open();
      else close();
    } else if (e.key === "/" && overlay.hidden) {
      const tag = document.activeElement && document.activeElement.tagName;
      const search = document.getElementById("serviceSearch");
      if (search && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        search.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        search.focus({ preventScroll: true });
      }
    }
  });
}

// 📱 スマホ用ドックナビ（主要導線を親指の届く位置へ）
function initDock() {
  const dock = document.createElement("nav");
  dock.className = "dock";
  dock.setAttribute("aria-label", "モバイルナビゲーション");
  const items = [
    ["トップ", "/"],
    ["制作", "/#services"],
    ["探す", null],
    ["About", "/about/"],
    ["リンク", "/links/"],
  ];
  items.forEach(([label, href]) => {
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      if (window.location.pathname === href) a.classList.add("now");
      dock.appendChild(a);
    } else {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => {
        const trigger = document.getElementById("paletteBtn");
        if (trigger) trigger.click();
      });
      dock.appendChild(b);
    }
  });
  document.body.appendChild(dock);
}

// ✨ カードのスポットライト（ポインタ位置に月明かり）
function initSpotlight() {
  if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".card, .bento-card, .box");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - rect.left + "px");
    card.style.setProperty("--my", e.clientY - rect.top + "px");
  });
}

// 🧭 スクロールでヘッダーを締める
function initHeaderState() {
  const header = document.querySelector("header.top");
  if (!header) return;
  const update = () => header.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", update, { passive: true });
  update();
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
  initPalette();
  initDock();
  initSpotlight();
  initHeaderState();
  registerServiceWorker();
});
