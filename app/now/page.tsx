import type {Metadata} from 'next';

// 📄 Now（いまの取り組み）｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'Now（いまの取り組み）｜戌月まぶ',
  description:
    '戌月まぶがいま取り組んでいること（ATLAS・nightcalm・Webサービスなど）のまとめ。',
  alternates: {canonical: '/now/'},
  openGraph: {
    title: 'Now（いまの取り組み）｜戌月まぶ',
    description:
      '戌月まぶがいま取り組んでいること（ATLAS・nightcalm・Webサービスなど）のまとめ。',
    url: '/now/',
  },
};

/** 📌 Now（いまの取り組み）｜戌月まぶを表示する */
export default function NowPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <a href="/slashes/">Slashes</a>
        <span>›</span>
        <span aria-current="page">Now</span>
      </nav>
      <section id="now" className="reveal">
        <div className="sec-head">
          <span className="sec-no">/now</span>
          <h2>
            Now<span className="en">NOW</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <p className="lead">いま取り組んでいること</p>
        <p className="slash-updated">
          最終更新：<time dateTime="2026-12-25">2026年12月25日</time>
        </p>
        <div className="about slash-prose">
          <p>
            いま取り組んでいることを、時点を切って置いておくページです。変わらない自己紹介は
            <a href="/about/">About</a>、出来事の履歴は
            <a href="/news/">お知らせ</a>
            に分けています。ここは更新日の時点の様子なので、時間が経っていたら古くなっている可能性があります。
          </p>
        </div>
        <div className="duo slash-grid">
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>ATLAS</h3>
            <p>
              防災情報を届ける系統です。34種別の災害・インフラ情報を集約し、Discord
              Bot や Web へ配信する形を育てています。
            </p>
            <div className="btns">
              <a
                className="btn sub"
                href="https://bosai.vercel.app"
                target="_blank"
                rel="noopener"
              >
                防災情報サイト「bosai」
              </a>
            </div>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>nightcalm</h3>
            <p>
              夜凪鯖向けの Bot
              群です。星燈・言ノ葉・紡言・影縫・月結の5体が稼働中で、読み上げや案内などを担っています。
            </p>
            <div className="btns">
              <a className="btn sub" href="/community/">
                コミュニティ
              </a>
            </div>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>Webサービス25件</h3>
            <p>
              ブラウザだけで動く小さな道具や遊びを、このサイトにまとめています。気になったものから触れる形を保ちながら、手入れを続けています。
            </p>
            <div className="btns">
              <a className="btn sub" href="/#services">
                Webサービス一覧
              </a>
            </div>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>Trasyi と運営</h3>
            <p>
              通学を支える Android アプリ「T.R.A.S.Y.I（Trasyi）」と、Discord
              コミュニティ「まぶ鯖」「夜凪鯖」の運営も並行して進めています。
            </p>
            <div className="btns">
              <a className="btn sub" href="/dev/">
                その他の開発
              </a>
            </div>
          </div>
        </div>
        <p className="slash-note">
          このサイト自体も月夜・夜桜のデザインへ刷新したばかりで、定番ページ（
          <a href="/slashes/">
            Slashes
          </a>）の整備を進めています。普段の道具は <a href="/uses/">Uses</a>
          、サイトの作り方は
          <a href="/colophon/">Colophon</a> に分けています。
        </p>
      </section>
    </main>
  );
}
