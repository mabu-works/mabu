import type {Metadata} from 'next';

// 📄 その他の開発｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'その他の開発｜戌月まぶ',
  description:
    'Web サービス以外の開発（Discord Bot・Android アプリなど）の紹介。',
  alternates: {canonical: '/dev/'},
  openGraph: {
    title: 'その他の開発｜戌月まぶ',
    description:
      'Web サービス以外の開発（Discord Bot・Android アプリなど）の紹介。',
    url: '/dev/',
  },
};

/** 📌 その他の開発｜戌月まぶを表示する */
export default function DevPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <span aria-current="page">その他の開発</span>
      </nav>
      <section id="dev" className="reveal">
        <div className="sec-head">
          <span className="sec-no">伍</span>
          <h2>
            その他の開発<span className="en">DEVELOPMENT</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <p className="lead">Discord Bot・Android アプリ・防災情報</p>
        <p className="dev-note">
          防災情報の「ATLAS」は、34種別の情報を集約し、Discord Bot や Web
          へ配信する系統です。通学支援の Android
          アプリ「T.R.A.S.Y.I（Trasyi）」も公開しています。Bot
          群の運用サーバーは ConoHa の1台（mabu、4GB）です。コードは GitHub
          で公開しています。
        </p>
        <div className="btns">
          <a
            className="btn"
            href="https://bosai.vercel.app"
            target="_blank"
            rel="noopener"
          >
            防災情報サイト「bosai」
          </a>
          <a
            className="btn sub"
            href="https://github.com/i-mabu"
            target="_blank"
            rel="noopener"
          >
            GitHub（個人）
          </a>
          <a
            className="btn sub"
            href="https://github.com/mabu-works"
            target="_blank"
            rel="noopener"
          >
            GitHub（mabu-works）
          </a>
          <a
            className="btn sub"
            href="https://github.com/mabu-bots"
            target="_blank"
            rel="noopener"
          >
            GitHub（mabu-bots）
          </a>
          <a
            className="btn sub"
            href="https://github.com/atlas-earth-signal"
            target="_blank"
            rel="noopener"
          >
            GitHub（atlas-earth-signal）
          </a>
          <a
            className="btn sub"
            href="https://github.com/trasyi"
            target="_blank"
            rel="noopener"
          >
            GitHub（trasyi）
          </a>
        </div>
      </section>
    </main>
  );
}
