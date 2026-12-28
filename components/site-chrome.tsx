'use client';

// 🌙 月夜・夜桜デザインの共通枠（星空・花びら・テーマ・パレット・ドック）
import Link from 'next/link';
import {usePathname, useRouter} from 'next/navigation';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {SERVICES} from '../lib/services';

/** 📌 パレットの定番ページ */
const PALETTE_PAGES: Array<[string, string, string]> = [
  ['トップ', '/', 'home'],
  ['About', '/about/', '自己紹介'],
  ['お知らせ', '/news/', 'news'],
  ['コミュニティ', '/community/', 'discord まぶ鯖 夜凪'],
  ['その他の開発', '/dev/', 'bot android atlas'],
  ['リンク集', '/links/', 'links'],
  ['Now（いま）', '/now/', 'now'],
  ['Uses（道具）', '/uses/', 'uses'],
  ['Colophon（作り方）', '/colophon/', 'colophon'],
  ['Slashes（索引）', '/slashes/', 'slashes'],
];

interface PaletteEntry {
  name: string;
  href: string;
  keys: string;
  kind: string;
}

interface Star {
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
}

/** 📌 動きを減らす設定か */
function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** 📌 月齢表示を作る */
function moonAgeLabel(): string {
  const synodic = 29.53058867;
  const known = Date.UTC(2000, 0, 6, 18, 14);
  const age = ((Date.now() - known) / 86400000) % synodic;
  const names: Array<[number, string]> = [
    [1.5, '新月'],
    [6.5, '三日月'],
    [9.5, '上弦の月'],
    [13.5, '十三夜月'],
    [16.5, '満月'],
    [20.5, '寝待月'],
    [24.5, '下弦の月'],
    [28.5, '有明月'],
    [99, '新月'],
  ];
  const found = names.find(([limit]) => age < limit);
  return `今夜の月齢 ${age.toFixed(1)}（${found ? found[1] : '新月'}）`;
}

/** 📌 全ページ共通の枠を表示する */
export function SiteChrome({children}: {children: ReactNode}) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [fxOn, setFxOn] = useState(true);
  const [light, setLight] = useState(false);
  const [stars, setStars] = useState<Star[]>([]);
  const [moonAge, setMoonAge] = useState('');
  const [year, setYear] = useState(2026);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [paletteActive, setPaletteActive] = useState(0);
  const petalsRef = useRef<HTMLCanvasElement | null>(null);
  const paletteInputRef = useRef<HTMLInputElement | null>(null);
  const paletteBtnRef = useRef<HTMLButtonElement | null>(null);
  const fxRef = useRef(true);

  const entries = useMemo<PaletteEntry[]>(
    () => [
      ...PALETTE_PAGES.map(([name, href, keys]) => ({
        name,
        href,
        keys,
        kind: 'ページ',
      })),
      ...SERVICES.map(svc => ({
        name: svc.name,
        href: `/${svc.slug}/`,
        keys: `${svc.slug} ${svc.description}`,
        kind: 'サービス',
      })),
    ],
    [],
  );
  const hits = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    return entries
      .filter(e => !q || `${e.name} ${e.keys}`.toLowerCase().includes(q))
      .slice(0, 9);
  }, [entries, paletteQuery]);

  const openPalette = useCallback(() => {
    setPaletteQuery('');
    setPaletteActive(0);
    setPaletteOpen(true);
  }, []);
  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    paletteBtnRef.current?.focus();
  }, []);

  // ✨ 初期状態（テーマ・演出・星空・月齢・年・Service Worker）
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light');
    let on = true;
    try {
      on = localStorage.getItem('mabu-fx') !== 'off';
    } catch {
      on = true;
    }
    fxRef.current = on;
    setFxOn(on);
    if (!reducedMotion()) {
      setStars(
        Array.from({length: 130}, () => ({
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          size: Math.random() < 0.12 ? 2.4 : 1.4,
          duration: `${2.4 + Math.random() * 4}s`,
          delay: `${-Math.random() * 6}s`,
        })),
      );
    }
    setMoonAge(moonAgeLabel());
    setYear(new Date().getFullYear());
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }
  }, []);

  // 🌸 花びら（canvas。スクロールの勢いで少し風が吹く）
  useEffect(() => {
    const cv = petalsRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let raf: number | null = null;
    let wind = 0;
    let lastY = window.scrollY;
    interface Petal {
      x: number;
      y: number;
      r: number;
      vy: number;
      sway: number;
      swaySpeed: number;
      rot: number;
      vr: number;
      alpha: number;
    }
    const spawn = (anywhere: boolean): Petal => ({
      x: Math.random() * cv.width,
      y: anywhere ? Math.random() * cv.height : -20,
      r: 5 + Math.random() * 7,
      vy: 0.35 + Math.random() * 0.75,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.014,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.02,
      alpha: 0.35 + Math.random() * 0.45,
    });
    let petals: Petal[] = [];
    const resize = () => {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
    };
    resize();
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      wind *= 0.96;
      for (const p of petals) {
        p.sway += p.swaySpeed;
        p.rot += p.vr;
        p.y += p.vy;
        p.x += Math.sin(p.sway) * 0.7 + wind;
        if (p.y > cv.height + 24 || p.x < -30 || p.x > cv.width + 30) {
          Object.assign(p, spawn(false));
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        const g = ctx.createLinearGradient(-p.r, -p.r, p.r, p.r);
        g.addColorStop(0, '#ffe0ee');
        g.addColorStop(1, '#ef9cc0');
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
    const start = () => {
      if (!petals.length) {
        petals = Array.from({length: window.innerWidth < 720 ? 16 : 30}, () =>
          spawn(true),
        );
      }
      if (!raf) draw();
      cv.style.display = '';
    };
    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = null;
      cv.style.display = 'none';
    };
    if (fxOn && !reducedMotion()) start();
    else stop();
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      wind = Math.max(-2.4, Math.min(2.4, wind + dy * 0.012));
    };
    const onVisibility = () => {
      if (document.hidden && raf) {
        window.cancelAnimationFrame(raf);
        raf = null;
      } else if (
        !document.hidden &&
        petals.length &&
        cv.style.display !== 'none' &&
        !raf
      ) {
        draw();
      }
    };
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, {passive: true});
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [fxOn]);

  // 🌕 スクロール演出・現在地・出現・カウントアップ（ページ遷移ごとに再設定）
  useEffect(() => {
    setMenuOpen(false);
    const reduced = reducedMotion();
    const moon = document.querySelector<HTMLElement>('.hero .moon-wrap');
    const bar = document.getElementById('progress');
    const toTop = document.getElementById('toTop');
    const header = document.querySelector('header.top');
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) {
        bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }
      if (moon && !reduced) {
        moon.style.transform = `translateY(${window.scrollY * 0.16}px)`;
      }
      toTop?.classList.toggle('show', window.scrollY > 700);
      header?.classList.toggle('scrolled', window.scrollY > 24);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    update();

    const revealEls = [...document.querySelectorAll('.reveal')];
    const checkReveal = () => {
      revealEls.forEach(el => {
        if (el.classList.contains('in')) return;
        const rect = el.getBoundingClientRect();
        if (reduced || rect.top < window.innerHeight * 0.92) {
          el.classList.add('in');
        }
      });
    };
    window.addEventListener('scroll', checkReveal, {passive: true});
    window.addEventListener('resize', checkReveal);
    checkReveal();
    const revealTimer = window.setTimeout(checkReveal, 350);

    const links = [
      ...document.querySelectorAll<HTMLAnchorElement>('nav.main a[href^="/#"]'),
    ];
    let io: IntersectionObserver | null = null;
    if (links.length && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        es =>
          es.forEach(e => {
            if (e.isIntersecting) {
              links.forEach(a =>
                a.classList.toggle('now', a.hash === `#${e.target.id}`),
              );
            }
          }),
        {rootMargin: '-38% 0px -55% 0px'},
      );
      links.forEach(a => {
        const s = document.querySelector(a.hash);
        if (s) io?.observe(s);
      });
    }

    document
      .querySelectorAll<HTMLElement>('.stat b[data-count]')
      .forEach(el => {
        const goal = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        if (reduced) {
          el.textContent = `${goal}${suffix}`;
          return;
        }
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          el.textContent = `${Math.round(goal * (1 - Math.pow(1 - p, 3)))}${suffix}`;
          if (p < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
      });

    const onPointer = (e: PointerEvent) => {
      if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
      const target = e.target as Element | null;
      const card = target?.closest?.('.card, .bento-card, .box') as
        HTMLElement | null | undefined;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onPointer);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', checkReveal);
      window.removeEventListener('resize', checkReveal);
      window.clearTimeout(revealTimer);
      io?.disconnect();
      document.removeEventListener('pointermove', onPointer);
    };
  }, [pathname]);

  // 🔎 パレットのキー操作と本文スクロール止め
  useEffect(() => {
    document.body.classList.toggle('palette-open', paletteOpen);
    if (paletteOpen) paletteInputRef.current?.focus();
  }, [paletteOpen]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (paletteOpen) closePalette();
        else openPalette();
      } else if (e.key === '/' && !paletteOpen) {
        const tag = document.activeElement?.tagName;
        const search = document.getElementById('serviceSearch');
        if (
          search &&
          tag !== 'INPUT' &&
          tag !== 'TEXTAREA' &&
          tag !== 'SELECT'
        ) {
          e.preventDefault();
          search.scrollIntoView({
            behavior: reducedMotion() ? 'auto' : 'smooth',
            block: 'center',
          });
          search.focus({preventScroll: true});
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [paletteOpen, openPalette, closePalette]);

  const toggleFx = () => {
    const on = !fxOn;
    fxRef.current = on;
    setFxOn(on);
    try {
      localStorage.setItem('mabu-fx', on ? 'on' : 'off');
    } catch {
      // 💡 保存できなくても切替は効かせる
    }
  };
  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? 'light' : 'dark';
    const meta = document.getElementById('themeColor');
    if (meta) meta.setAttribute('content', next ? '#f7f1e6' : '#070b20');
    try {
      localStorage.setItem('mabu-theme', next ? 'light' : 'dark');
    } catch {
      // 💡 保存できなくても切替は効かせる
    }
  };

  return (
    <>
      <a className="skip skip-link" href="#main">
        本文へスキップ
      </a>
      <div id="progress" aria-hidden="true"></div>
      <div
        id="stars"
        aria-hidden="true"
        style={{display: fxOn ? undefined : 'none'}}
      >
        {stars.map((s, i) => (
          <i
            key={i}
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>
      <canvas id="petals" aria-hidden="true" ref={petalsRef}></canvas>
      <header className="top">
        <div className="wrap top-in">
          <Link className="brand" href="/#top">
            {/* 💡 アイコンは装飾のため通常の img で表示する */}
            <img src="/assets/icons/icon-512.png" alt="" />
            戌月まぶ
          </Link>
          <button
            id="paletteBtn"
            className="palette-btn"
            type="button"
            aria-label="検索パレットを開く（Ctrl+K）"
            ref={paletteBtnRef}
            onClick={openPalette}
          >
            <span>探す</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            id="menuBtn"
            aria-label="メニューを開く"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
          <nav
            className={`main${menuOpen ? ' open' : ''}`}
            aria-label="メインナビゲーション"
            onClick={() => setMenuOpen(false)}
          >
            <Link href="/#about">About</Link>
            <Link href="/#news">お知らせ</Link>
            <Link href="/#services">Webサービス</Link>
            <Link href="/#community">コミュニティ</Link>
            <Link href="/#dev">その他の開発</Link>
            {isHome && <Link href="/#github">GitHub</Link>}
            <Link href="/#links">リンク集</Link>
          </nav>
          <button
            id="fxBtn"
            className="fx-btn"
            aria-pressed={fxOn}
            onClick={toggleFx}
          >
            {fxOn ? '演出 オン' : '演出 オフ'}
          </button>
          <button
            id="themeBtn"
            className="fx-btn theme-btn"
            aria-pressed={light}
            aria-label={
              light ? 'ダークテーマに切り替える' : 'ライトテーマに切り替える'
            }
            onClick={toggleTheme}
          >
            {light ? 'ライト' : 'ダーク'}
          </button>
        </div>
      </header>
      {children}
      <footer>
        <p className="serif">戌月まぶ ／ Mabu</p>
        <p>
          個人で Web サービスや Bot、アプリを作っている「まぶ」の個人サイト。
        </p>
        <nav className="footer-nav" aria-label="フッターナビゲーション">
          <Link href="/">トップ</Link>
          <Link href="/about/">About</Link>
          <Link href="/news/">お知らせ</Link>
          <Link href="/community/">コミュニティ</Link>
          <Link href="/dev/">その他の開発</Link>
          <Link href="/links/">リンク集</Link>
          <Link href="/slashes/">Slashes</Link>
        </nav>
        <p className="age" id="moonAge">
          {moonAge}
        </p>
        <p>
          © <span data-year>{year}</span> まぶ
        </p>
      </footer>
      <button
        id="toTop"
        aria-label="ページの先頭へ戻る"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: reducedMotion() ? 'auto' : 'smooth',
          })
        }
      >
        ↑
      </button>
      <nav className="dock" aria-label="モバイルナビゲーション">
        <Link href="/" className={pathname === '/' ? 'now' : undefined}>
          トップ
        </Link>
        <Link href="/#services">制作</Link>
        <button type="button" onClick={openPalette}>
          探す
        </button>
        <Link
          href="/about/"
          className={pathname === '/about/' ? 'now' : undefined}
        >
          About
        </Link>
        <Link
          href="/links/"
          className={pathname === '/links/' ? 'now' : undefined}
        >
          リンク
        </Link>
      </nav>
      {paletteOpen && (
        <div
          className="palette-overlay"
          onClick={e => {
            if (e.target === e.currentTarget) closePalette();
          }}
        >
          <div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="検索パレット"
          >
            <input
              id="paletteInput"
              type="search"
              placeholder="サービス・ページ名で探す"
              autoComplete="off"
              aria-label="検索"
              ref={paletteInputRef}
              value={paletteQuery}
              onChange={e => {
                setPaletteQuery(e.target.value);
                setPaletteActive(0);
              }}
              onKeyDown={e => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setPaletteActive(
                    Math.min(paletteActive + 1, hits.length - 1),
                  );
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setPaletteActive(Math.max(paletteActive - 1, 0));
                } else if (e.key === 'Enter' && hits[paletteActive]) {
                  setPaletteOpen(false);
                  router.push(hits[paletteActive].href);
                } else if (e.key === 'Escape') {
                  closePalette();
                }
              }}
            />
            <ul id="paletteList" role="listbox">
              {hits.map((hit, i) => (
                <li
                  key={hit.href}
                  className={i === paletteActive ? 'active' : ''}
                  role="option"
                  aria-selected={i === paletteActive}
                  onClick={() => {
                    setPaletteOpen(false);
                    router.push(hit.href);
                  }}
                >
                  <span>{hit.name}</span>
                  <small>
                    {hit.kind}
                    {'　'}
                    {hit.href}
                  </small>
                </li>
              ))}
              {hits.length === 0 && (
                <li className="palette-empty">見つかりませんでした</li>
              )}
            </ul>
            <p className="palette-hint">{'↑↓ 選択　Enter 移動　Esc 閉じる'}</p>
          </div>
        </div>
      )}
    </>
  );
}
