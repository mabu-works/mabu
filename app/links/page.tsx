import type {Metadata} from 'next';

// 📄 リンク集｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'リンク集｜戌月まぶ',
  description: '戌月まぶのリンク集（X・GitHub・公式サイト）。',
  alternates: {canonical: '/links/'},
  openGraph: {
    title: 'リンク集｜戌月まぶ',
    description: '戌月まぶのリンク集（X・GitHub・公式サイト）。',
    url: '/links/',
  },
};

/** 📌 リンク集｜戌月まぶを表示する */
export default function LinksPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <span aria-current="page">リンク集</span>
      </nav>
      <section id="links" className="reveal">
        <div className="sec-head">
          <span className="sec-no">陸</span>
          <h2>
            リンク集<span className="en">LINKS</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <p className="lead">各種アカウントと公式サイト</p>
        <ul className="links">
          <li>
            <a href="https://x.com/xx_mabu_xx" target="_blank" rel="noopener">
              <span>X</span>
              <small>@xx_mabu_xx</small>
            </a>
          </li>
          <li>
            <a href="https://github.com/i-mabu" target="_blank" rel="noopener">
              <span>GitHub（個人）</span>
              <small>github.com/i-mabu</small>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/mabu-works"
              target="_blank"
              rel="noopener"
            >
              <span>GitHub（mabu-works）</span>
              <small>github.com/mabu-works</small>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/mabu-bots"
              target="_blank"
              rel="noopener"
            >
              <span>GitHub（mabu-bots）</span>
              <small>github.com/mabu-bots</small>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/atlas-earth-signal"
              target="_blank"
              rel="noopener"
            >
              <span>GitHub（atlas-earth-signal）</span>
              <small>github.com/atlas-earth-signal</small>
            </a>
          </li>
          <li>
            <a href="https://github.com/trasyi" target="_blank" rel="noopener">
              <span>GitHub（trasyi）</span>
              <small>github.com/trasyi</small>
            </a>
          </li>
          <li>
            <a
              href="https://mabusaba.vercel.app"
              target="_blank"
              rel="noopener"
            >
              <span>まぶ鯖 公式サイト</span>
              <small>mabusaba.vercel.app</small>
            </a>
          </li>
          <li>
            <a href="https://bosai.vercel.app" target="_blank" rel="noopener">
              <span>防災情報サイト「bosai」</span>
              <small>bosai.vercel.app</small>
            </a>
          </li>
          <li>
            <a
              href="https://yanagisaba.pages.dev"
              target="_blank"
              rel="noopener"
            >
              <span>夜凪 公式サイト</span>
              <small>yanagisaba.pages.dev</small>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
