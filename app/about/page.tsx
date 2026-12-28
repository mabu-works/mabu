import type {Metadata} from 'next';

// 📄 About｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'About｜戌月まぶ',
  description:
    '個人で Web サービスや Bot、アプリを作っている「戌月まぶ」の自己紹介。',
  alternates: {canonical: '/about/'},
  openGraph: {
    title: 'About｜戌月まぶ',
    description:
      '個人で Web サービスや Bot、アプリを作っている「戌月まぶ」の自己紹介。',
    url: '/about/',
  },
};

/** 📌 About｜戌月まぶを表示する */
export default function AboutPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <span aria-current="page">About</span>
      </nav>
      <section id="about" className="reveal">
        <div className="sec-head">
          <span className="sec-no">壱</span>
          <h2>
            About<span className="en">ABOUT ME</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <div className="about-grid">
          <div className="about">
            <p>
              はじめまして、戌月まぶ（いぬつき まぶ）です。個人開発で Web
              サービス・Discord Bot・Android
              アプリを作って、運営しています。名前の由来は「犬好きなまぶ」。別名義「戌貓
              まふ」も同一人物です。
            </p>
            <p>
              「あったら便利」「使って楽しい」を形にするのが好きで、作ったものはこのサイトにまとめています。どれもブラウザだけで動くので、気になったものから気軽に触ってみてください。
            </p>
            <p>
              最近は、防災情報を届ける「ATLAS」系統、通学を支える Android
              アプリ「T.R.A.S.Y.I（Trasyi）」、夜凪鯖向けの Bot
              群「nightcalm」などの開発・運用にも取り組んでいます。
            </p>
            <p>
              いまの取り組みは <a href="/now/">Now</a>、日常の道具は
              <a href="/uses/">Uses</a>、このサイトの作り方は
              <a href="/colophon/">Colophon</a>{' '}
              に分けています。定番ページの一覧は
              <a href="/slashes/">Slashes</a> です。
            </p>
          </div>
          <div className="profile-card">
            <img src="/assets/icons/icon-512.png" alt="戌月まぶのアイコン" />
            <p className="name">戌月まぶ</p>
            <p className="yomi">いぬつき まぶ</p>
            <p className="aka">別名義：戌貓 まふ（同一人物）</p>
            <p className="one">
              個人で Web サービスや Bot、アプリを作っています。
            </p>
            <div className="btns" style={{justifyContent: 'center'}}>
              <a
                className="btn sub"
                href="https://x.com/xx_mabu_xx"
                target="_blank"
                rel="noopener"
              >
                X @xx_mabu_xx
              </a>
              <a
                className="btn sub"
                href="https://github.com/i-mabu"
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
