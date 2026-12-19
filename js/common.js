"use strict";
// ============================================================
// 🏠 まぶ個人サイト — 全ページ共通の土台
// DOMヘルパー、テーマ切り替え（SVGアイコン）、背景演出、スクロール進捗、
// 出現演出、カウントアップ、ヒーローのパララックス、名前のホログラム、
// 粒子イントロ、カードのチルト、ページ遷移演出、Service Worker登録、
// 年表示を集約する。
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
// ------------------------------------------------------------
// 🌓 テーマ: localStorage キー "mabu-theme" は既存互換。保存値が light のときだけライト、既定はダーク。
// ------------------------------------------------------------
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
      btn.setAttribute(
        "aria-label",
        theme === "light" ? "ダークテーマに切り替え" : "ライトテーマに切り替え",
      );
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
      // ------------------------------------------------------------
      // 🎨 切り替えの間だけ theme-anim を付け、色の変化をなめらかにする
      // ------------------------------------------------------------
      if (!prefersReducedMotion()) {
        root.classList.add("theme-anim");
        window.setTimeout(function () {
          root.classList.remove("theme-anim");
          // -----------------------------
          // 色遷移 0.45s が終わる頃に外す
          // -----------------------------
        }, 500);
      }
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
        ctx.fillStyle = light
          ? "rgba(70,100,190," + p.a * tw * 0.55 + ")"
          : "rgba(170,195,255," + p.a * tw + ")";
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
// ------------------------------------------------------------
// 🖱️ ヒーローのマウスパララックス
// 🖱️ data-parallax の値ぶんだけ要素をずらし、ヒーロー内に奥行きを作る
// ------------------------------------------------------------
function initHeroParallax() {
  var hero = document.querySelector(".hero");
  if (!hero || prefersReducedMotion()) return;
  // ------------------------------------------------------------
  // 📱 タッチ環境と小画面では無効（ポインタが細く、画面が広いときだけ）
  // ------------------------------------------------------------
  if (
    !window.matchMedia("(pointer: fine)").matches ||
    !window.matchMedia("(min-width: 641px)").matches
  )
    return;
  var layers = hero.querySelectorAll("[data-parallax]");
  if (!layers.length) return;
  var tx = 0,
    ty = 0,
    cx = 0,
    cy = 0,
    raf = null;
  // ------------------------------------------------------------
  // 🎬 入場アニメーションは最終フレームの transform を保持し続けるため、終わった要素から順に有効化する
  // ------------------------------------------------------------
  layers.forEach(function (layer) {
    layer.addEventListener(
      "animationend",
      function () {
        layer.classList.add("fx-settled");
      },
      { once: true },
    );
  });
  // ------------------------------------------------------------
  // ⏱️ アニメーションの無い要素向けの保険として、一定時間後にも有効化する
  // ------------------------------------------------------------
  window.setTimeout(function () {
    layers.forEach(function (layer) {
      layer.classList.add("fx-settled");
    });
    // -------------------------------------------------
    // 最も遅い入場アニメーション（1.77s）が終わるより後
    // -------------------------------------------------
  }, 2200);
  // -----------------------------------------------------
  // 🌀 目標値へ少しずつ寄せる補間で、動きをなめらかにする
  // -----------------------------------------------------
  function loop() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    layers.forEach(function (layer) {
      if (!layer.classList.contains("fx-settled")) return;
      var depth = parseFloat(layer.getAttribute("data-parallax")) || 0;
      layer.style.transform =
        "translate3d(" + (cx * depth).toFixed(2) + "px," + (cy * depth).toFixed(2) + "px,0)";
    });
    if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) {
      raf = window.requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }
  function kick() {
    if (!raf) raf = window.requestAnimationFrame(loop);
  }
  hero.addEventListener(
    "pointermove",
    function (e) {
      var rect = hero.getBoundingClientRect();
      tx = (e.clientX - rect.left) / rect.width - 0.5;
      ty = (e.clientY - rect.top) / rect.height - 0.5;
      kick();
    },
    { passive: true },
  );
  // ---------------------------------
  // ↩️ ヒーローから離れたら中央へ戻す
  // ---------------------------------
  hero.addEventListener("pointerleave", function () {
    tx = 0;
    ty = 0;
    kick();
  });
}
// ------------------------------------------------------------
// 💡 特集ボックスのスポットライトとチルト
// 💡 マウス位置へ光を追従させ、ごく少しだけ傾ける（サービスカードと同じ作法）
// ------------------------------------------------------------
function initBoxTilt() {
  if (prefersReducedMotion()) return;
  // -----------------------------
  // 📱 タッチ環境と小画面では無効
  // -----------------------------
  if (
    !window.matchMedia("(pointer: fine)").matches ||
    !window.matchMedia("(min-width: 641px)").matches
  )
    return;
  document.querySelectorAll(".feature-box").forEach(function (box) {
    var frame = null;
    box.addEventListener(
      "pointermove",
      function (e) {
        if (frame) return;
        var rect = box.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        frame = window.requestAnimationFrame(function () {
          frame = null;
          box.style.setProperty("--mx", (x / rect.width) * 100 + "%");
          box.style.setProperty("--my", (y / rect.height) * 100 + "%");
          box.classList.add("tilting");
          box.style.transform =
            "perspective(900px) rotateX(" +
            ((y / rect.height - 0.5) * -2.5).toFixed(2) +
            "deg) rotateY(" +
            ((x / rect.width - 0.5) * 2.5).toFixed(2) +
            "deg)";
        });
      },
      { passive: true },
    );
    box.addEventListener("pointerleave", function () {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      box.style.transform = "";
      box.classList.remove("tilting");
    });
  });
}
// ------------------------------------------------------------
// 🚪 ページ遷移の演出
// 🚪 内部リンクの遷移時だけ短くフェードアウトする（入場側は CSS の pageIn が担う）
// ------------------------------------------------------------
function initPageTransitions() {
  // ------------------------------------------------------------
  // 🔁 戻る・進むでキャッシュから復元されたら、退場状態を必ず解除する
  // ------------------------------------------------------------
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("page-leaving");
  });
  if (prefersReducedMotion()) return;
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    // -----------------------------------------------------
    // 🔗 別タブ・ダウンロード・外部サイトは通常動作に任せる
    // -----------------------------------------------------
    if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    var url;
    try {
      url = new URL(a.href, window.location.href);
    } catch (err) {
      return;
    }
    if (url.origin !== window.location.origin) return;
    // ------------------------------------------------------------
    // #️⃣ ページ内アンカーと同一ページへのリンクも通常動作に任せる
    // ------------------------------------------------------------
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    e.preventDefault();
    document.body.classList.add("page-leaving");
    window.setTimeout(function () {
      window.location.href = url.href;
      // -----------------------------
      // 退場フェード 0.18s に合わせる
      // -----------------------------
    }, 180);
  });
}
// ------------------------------------------------------------
// 🌈 ヒーロー名のホログラム駆動
// 🌈 マウス位置へ --hx を寄せ、ホロ層のグラデーションを流す（待機中はゆっくり漂う）
// ------------------------------------------------------------
function initHeroHolo() {
  var name = document.querySelector(".hero-name");
  if (!name || prefersReducedMotion()) return;
  var hero = document.querySelector(".hero");
  if (!hero) return;
  var current = 50,
    target = 50,
    lastPointer = 0,
    visible = true,
    raf = null;
  // ------------------------------------------------------
  // 🖱️ ヒーロー上のマウス位置を目標値にする（rAFで間引く）
  // ------------------------------------------------------
  hero.addEventListener(
    "pointermove",
    function (e) {
      var rect = hero.getBoundingClientRect();
      if (rect.width > 0)
        target = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
      lastPointer = performance.now();
    },
    { passive: true },
  );
  // -----------------------------------------------------
  // 🔁 ヒーローが見えている間だけ、目標へ補間で寄せ続ける
  // -----------------------------------------------------
  function loop(ts) {
    if (!visible) {
      raf = null;
      return;
    }
    // ------------------------------------------------------------
    // ⏳ マウスが3秒止まったら、待機中の漂い（正弦波）に切り替える
    // ------------------------------------------------------------
    if (ts - lastPointer > 3000) target = 50 + 38 * Math.sin(ts / 2400);
    current += (target - current) * 0.07;
    name.style.setProperty("--hx", current.toFixed(2) + "%");
    raf = window.requestAnimationFrame(loop);
  }
  function kick() {
    if (!raf && visible) raf = window.requestAnimationFrame(loop);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        visible = en.isIntersecting;
        if (visible) kick();
      });
    }).observe(hero);
  }
  kick();
}
// ------------------------------------------------------------
// 🎬 イントロ（粒子が集まってタイトルが組み上がる）
// 🎬 セッション初回だけ、粒子が散らばった位置から集まって「まぶ」の字形を作る
// ------------------------------------------------------------
function initIntro() {
  var intro = document.getElementById("intro");
  if (!intro) return;
  function removeIntro() {
    if (intro.parentNode) intro.parentNode.removeChild(intro);
  }
  var seen = false;
  try {
    seen = !!window.sessionStorage.getItem("mabu-intro-seen");
  } catch (e) {}
  // --------------------------------------------------
  // ♿ 動きを減らす設定と、2回目以降は即座に通常表示へ
  // --------------------------------------------------
  if (prefersReducedMotion() || seen) {
    removeIntro();
    return;
  }
  var canvas = intro.querySelector(".intro-canvas");
  if (!canvas || !canvas.getContext) {
    removeIntro();
    return;
  }
  var ctx = canvas.getContext("2d");
  if (!ctx) {
    removeIntro();
    return;
  }
  var W = 0,
    H = 0,
    parts = [],
    raf = null,
    finished = false,
    startAt = null;
  // ------------------------------------------------------------
  // ✅ 終了処理: 記録を残し、フェードさせてからキャンバスごと確実に除去する
  // ------------------------------------------------------------
  function finish() {
    if (finished) return;
    finished = true;
    try {
      window.sessionStorage.setItem("mabu-intro-seen", "1");
    } catch (e) {}
    if (raf) window.cancelAnimationFrame(raf);
    intro.classList.add("done");
    // -------------------------
    // フェード 0.45s の後に消す
    // -------------------------
    window.setTimeout(removeIntro, 500);
  }
  var skip = document.getElementById("introSkip");
  if (skip) skip.addEventListener("click", finish);
  canvas.addEventListener("click", finish);
  // ----------------------------------------
  // ⏱️ 何があっても3.6秒で通常表示へ戻す保険
  // ----------------------------------------
  window.setTimeout(finish, 3600);
  // ------------------------------------------------------------
  // 🔤 オフスクリーンに「まぶ」を描き、字形の内側の点だけを粒子の到達点にする
  // ------------------------------------------------------------
  function build() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    var off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    var octx = off.getContext("2d");
    if (!octx) return false;
    var fontSize = W < 640 ? Math.min(W * 0.44, 200) : Math.min(W * 0.3, 300);
    octx.font =
      "800 " +
      fontSize +
      "px 'Hiragino Kaku Gothic ProN','Hiragino Sans','Noto Sans JP',sans-serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#fff";
    octx.fillText("まぶ", W / 2, H / 2);
    var data;
    try {
      data = octx.getImageData(0, 0, W, H).data;
    } catch (e) {
      return false;
    }
    // ---------------------------------------------------
    // 📱 画面が小さいほど間隔を広げ、粒子数の上限も抑える
    // ---------------------------------------------------
    var gap = W < 640 ? 9 : 7;
    var maxParts = W < 640 ? 650 : 1300;
    var pts = [];
    for (var y = 0; y < H; y += gap) {
      var offset = (Math.round(y / gap) % 2) * (gap / 2);
      for (var x = offset; x < W; x += gap) {
        if (data[(y * W + Math.floor(x)) * 4 + 3] > 120) pts.push({ x: x, y: y });
      }
    }
    if (pts.length > maxParts) {
      var step = pts.length / maxParts;
      var thinned = [];
      for (var i = 0; i < pts.length; i += step) thinned.push(pts[Math.floor(i)]);
      pts = thinned;
    }
    var light = document.documentElement.getAttribute("data-theme") === "light";
    // ---------------------------------------------------------
    // 🎨 粒子の色はサイトのアクセント系から自作のパレットで選ぶ
    // ---------------------------------------------------------
    var palette = light
      ? ["#3d5bd6", "#0f766e", "#8a3b78", "#17263e", "#7c5cd6"]
      : ["#a9c2ff", "#8ef0dd", "#ffd9f6", "#e8eef8", "#a78bfa"];
    parts = pts.map(function (p, idx) {
      var ang = Math.random() * Math.PI * 2;
      var dist = Math.max(W, H) * (0.35 + Math.random() * 0.55);
      return {
        tx: p.x,
        ty: p.y,
        sx: W / 2 + Math.cos(ang) * dist,
        sy: H / 2 + Math.sin(ang) * dist,
        delay: (idx % 7) * 0.05 + Math.random() * 0.25, // 最大で約0.6秒のばらつき
        r: Math.random() * 1.9 + 1.1,
        c: palette[idx % palette.length],
      };
    });
    return parts.length > 0;
  }
  if (!build()) {
    finish();
    return;
  }
  function draw(ts) {
    if (finished) return;
    if (startAt === null) startAt = ts;
    var elapsed = (ts - startAt) / 1000;
    ctx.clearRect(0, 0, W, H);
    parts.forEach(function (p) {
      // ----------------------------
      // 集まりきるまで約1.15秒＋遅延
      // ----------------------------
      var t = (elapsed - p.delay) / 1.15;
      if (t < 0) t = 0;
      if (t > 1) t = 1;
      var e = 1 - Math.pow(1 - t, 3);
      ctx.globalAlpha = 0.25 + 0.75 * e;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.sx + (p.tx - p.sx) * e, p.sy + (p.ty - p.sy) * e, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (elapsed > 1.9) {
      finish();
      return;
    }
    raf = window.requestAnimationFrame(draw);
  }
  raf = window.requestAnimationFrame(draw);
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
  initIntro();
  initTheme();
  initProgress();
  initReveal();
  initBackground();
  initCountUp();
  initHeroParallax();
  initHeroHolo();
  initBoxTilt();
  initPageTransitions();
  initYear();
  registerServiceWorker();
});
