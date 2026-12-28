import type {Metadata} from 'next';

// 📄 Uses（日常の道具・環境）｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'Uses（日常の道具・環境）｜戌月まぶ',
  description: '戌月まぶが日常の制作・運用で使っている道具と環境のまとめ。',
  alternates: {canonical: '/uses/'},
  openGraph: {
    title: 'Uses（日常の道具・環境）｜戌月まぶ',
    description: '戌月まぶが日常の制作・運用で使っている道具と環境のまとめ。',
    url: '/uses/',
  },
};

/** 📌 Uses（日常の道具・環境）｜戌月まぶを表示する */
export default function UsesPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <a href="/slashes/">Slashes</a>
        <span>›</span>
        <span aria-current="page">Uses</span>
      </nav>
      <section id="uses" className="reveal">
        <div className="sec-head">
          <span className="sec-no">/uses</span>
          <h2>
            Uses<span className="en">USES</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <p className="lead">日常の道具・環境</p>
        <p className="slash-updated">
          最終更新：<time dateTime="2026-12-25">2026年12月25日</time>
        </p>
        <div className="about slash-prose">
          <p>
            日常の制作・運用で使っている道具と環境のまとめです。機材の型番は載せず、ソフトウェアとサービスを中心に書いています。作ったものの紹介は
            <a href="/dev/">その他の開発</a>、このサイト自体の作り方は
            <a href="/colophon/">Colophon</a> に分けています。
          </p>
        </div>
        <div className="duo slash-grid">
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>開発</h3>
            <ul className="slash-list">
              <li>素の HTML / CSS / JavaScript（ビルド不要の静的サイト）</li>
              <li>Node.js（テストと静的確認、整形は Prettier）</li>
              <li>GitHub（コードの公開と履歴の管理）</li>
              <li>Discord Bot と Android アプリの開発・運用</li>
            </ul>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>公開・運用</h3>
            <ul className="slash-list">
              <li>Vercel（このサイトと Webサービスの配信）</li>
              <li>Cloudflare Pages（夜凪 公式サイトの配信）</li>
              <li>ConoHa のサーバー1台（mabu、4GB。Bot 群の運用）</li>
            </ul>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>コミュニティ</h3>
            <ul className="slash-list">
              <li>Discord（まぶ鯖・夜凪鯖の運営と Bot の稼働先）</li>
              <li>X（お知らせと日常の発信）</li>
            </ul>
            <div className="btns">
              <a className="btn sub" href="/links/">
                リンク集
              </a>
            </div>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>制作の方針</h3>
            <ul className="slash-list">
              <li>
                ブラウザだけで動くものを優先する（インストール・登録不要）
              </li>
              <li>外部フォントやライブラリに頼らず、標準の仕組みで作る</li>
              <li>「あったら便利」「使って楽しい」を小さく形にする</li>
            </ul>
          </div>
        </div>
        <p className="slash-note">
          道具は少しずつ入れ替わるので、ここは更新日時点の記録です。いまの取り組みは
          <a href="/now/">Now</a> に置いています。
        </p>
      </section>
    </main>
  );
}
