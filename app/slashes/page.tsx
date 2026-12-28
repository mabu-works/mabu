import type {Metadata} from 'next';

// 📄 Slashes（定番ページ索引）｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'Slashes（定番ページ索引）｜戌月まぶ',
  description:
    '戌月まぶ個人サイトの定番ページ（About・Now・Uses・Colophonなど）の索引。',
  alternates: {canonical: '/slashes/'},
  openGraph: {
    title: 'Slashes（定番ページ索引）｜戌月まぶ',
    description:
      '戌月まぶ個人サイトの定番ページ（About・Now・Uses・Colophonなど）の索引。',
    url: '/slashes/',
  },
};

/** 📌 Slashes（定番ページ索引）｜戌月まぶを表示する */
export default function SlashesPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <span aria-current="page">Slashes</span>
      </nav>
      <section id="slashes" className="reveal">
        <div className="sec-head">
          <span className="sec-no">/slashes</span>
          <h2>
            Slashes<span className="en">SLASHES</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <p className="lead">定番ページの索引</p>
        <p className="slash-updated">
          最終更新：<time dateTime="2026-12-25">2026年12月25日</time>
        </p>
        <div className="about slash-prose">
          <p>
            このサイトの定番ページの索引です。個人サイトの定番ページを予測可能な
            URL に置く「slash
            pages」の慣習を参考にしています（考え方のみで、文章は自作です）。出典：
            <a
              href="https://www.slashpages.net/"
              target="_blank"
              rel="noopener"
            >
              slashpages.net
            </a>
          </p>
        </div>
        <ul className="links slash-index">
          <li>
            <a href="/about/">
              <span>About</span>
              <small>/about/ ― 自己紹介</small>
            </a>
          </li>
          <li>
            <a href="/now/">
              <span>Now</span>
              <small>/now/ ― いまの取り組み</small>
            </a>
          </li>
          <li>
            <a href="/uses/">
              <span>Uses</span>
              <small>/uses/ ― 日常の道具・環境</small>
            </a>
          </li>
          <li>
            <a href="/colophon/">
              <span>Colophon</span>
              <small>/colophon/ ― サイトの作り方</small>
            </a>
          </li>
          <li>
            <a href="/slashes/">
              <span>Slashes</span>
              <small>/slashes/ ― この索引</small>
            </a>
          </li>
          <li>
            <a href="/news/">
              <span>お知らせ</span>
              <small>/news/ ― 出来事の履歴</small>
            </a>
          </li>
          <li>
            <a href="/community/">
              <span>コミュニティ</span>
              <small>/community/ ― まぶ鯖・夜凪鯖</small>
            </a>
          </li>
          <li>
            <a href="/dev/">
              <span>その他の開発</span>
              <small>/dev/ ― Bot・アプリ・ATLAS</small>
            </a>
          </li>
          <li>
            <a href="/links/">
              <span>リンク集</span>
              <small>/links/ ― 外部アカウント</small>
            </a>
          </li>
          <li>
            <a href="/#services">
              <span>Webサービス</span>
              <small>トップ ― 25件の一覧と詳細</small>
            </a>
          </li>
        </ul>
        <p className="slash-note">
          役割の分け方：About は変わらない自己紹介、Now
          は時点の取り組み、お知らせは出来事の履歴、Uses は道具、Colophon
          はこのサイトの作り方、リンク集は外への案内です。
        </p>
      </section>
    </main>
  );
}
