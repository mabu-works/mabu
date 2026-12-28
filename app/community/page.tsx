import type {Metadata} from 'next';

// 📄 コミュニティ｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'コミュニティ｜戌月まぶ',
  description:
    '運営している Discord コミュニティ「まぶ鯖」と「夜凪鯖」の紹介。',
  alternates: {canonical: '/community/'},
  openGraph: {
    title: 'コミュニティ｜戌月まぶ',
    description:
      '運営している Discord コミュニティ「まぶ鯖」と「夜凪鯖」の紹介。',
    url: '/community/',
  },
};

/** 📌 コミュニティ｜戌月まぶを表示する */
export default function CommunityPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <span aria-current="page">コミュニティ</span>
      </nav>
      <section id="community" className="reveal">
        <div className="sec-head">
          <span className="sec-no">肆</span>
          <h2>
            コミュニティ<span className="en">COMMUNITY</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <p className="lead">運営している Discord コミュニティ</p>
        <div className="duo">
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>まぶ鯖</h3>
            <p>
              Discord
              の公開コミュニティ「まぶ鯖」を運営しています。雑談・ゲーム・音楽・画像や動画の共有など、ゆるく交流できる場所です。ROM専・初見さんも歓迎です。
            </p>
            <div className="btns">
              <a
                className="btn"
                href="https://mabusaba.vercel.app"
                target="_blank"
                rel="noopener"
              >
                公式サイト
              </a>
              <a
                className="btn sub"
                href="https://discord.gg/GKkW4wCAVp"
                target="_blank"
                rel="noopener"
              >
                Discord に参加
              </a>
              <a
                className="btn sub"
                href="https://x.com/mabu_saba"
                target="_blank"
                rel="noopener"
              >
                公式X @mabu_saba
              </a>
            </div>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>夜凪鯖</h3>
            <p>
              Discord コミュニティ「夜凪鯖」向けに、読み上げなどを担う Bot
              群「nightcalm」を運用しています。星燈・言ノ葉・紡言・影縫・月結の5体が稼働中です。公式サイト「Yanagi」も本番稼働中で、参加申請・お問い合わせを受け付けています。
            </p>
            <div className="btns">
              <a
                className="btn"
                href="https://yanagisaba.pages.dev"
                target="_blank"
                rel="noopener"
              >
                公式サイト
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
