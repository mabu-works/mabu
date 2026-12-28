import type {Metadata} from 'next';

// 📄 Colophon（サイトの作り方）｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'Colophon（サイトの作り方）｜戌月まぶ',
  description: '戌月まぶ個人サイトの実装・デザイン・配信の記録。',
  alternates: {canonical: '/colophon/'},
  openGraph: {
    title: 'Colophon（サイトの作り方）｜戌月まぶ',
    description: '戌月まぶ個人サイトの実装・デザイン・配信の記録。',
    url: '/colophon/',
  },
};

/** 📌 Colophon（サイトの作り方）｜戌月まぶを表示する */
export default function ColophonPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <a href="/slashes/">Slashes</a>
        <span>›</span>
        <span aria-current="page">Colophon</span>
      </nav>
      <section id="colophon" className="reveal">
        <div className="sec-head">
          <span className="sec-no">/colophon</span>
          <h2>
            Colophon<span className="en">COLOPHON</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <p className="lead">このサイトの作り方</p>
        <p className="slash-updated">
          最終更新：<time dateTime="2026-12-25">2026年12月25日</time>
        </p>
        <div className="about slash-prose">
          <p>
            このサイトがどう作られているかの記録です。自己紹介は
            <a href="/about/">About</a>、普段の道具全般は
            <a href="/uses/">Uses</a>{' '}
            に分け、ここではサイトそのものの作り方だけを書きます。
          </p>
        </div>
        <div className="duo slash-grid">
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>実装</h3>
            <ul className="slash-list">
              <li>Next.js（App Router）と TypeScript で実装しています</li>
              <li>
                外部フォントは使わず、システムの日本語フォントで表示します
              </li>
              <li>
                サービス一覧のデータは <code>lib/services.ts</code>
                、共通の土台は
                <code>components/site-chrome.tsx</code> に集約しています
              </li>
              <li>
                GitHubとDiscordの人数はサーバー側で取得し、取得できない場合は保存済みデータや非表示に切り替えます
              </li>
              <li>テスト・型検査・静的確認を Node.js で回しています</li>
            </ul>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>デザイン</h3>
            <ul className="slash-list">
              <li>月夜・夜桜をモチーフにしたダークテーマが既定です</li>
              <li>
                ライトテーマ「明け方の夜桜」へ切り替えられ、選択はブラウザに記憶されます
              </li>
              <li>星空と舞う花びら、月齢表示などの演出はオン／オフできます</li>
              <li>
                動きを減らす設定（prefers-reduced-motion）では演出を止めます
              </li>
            </ul>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>配信と PWA</h3>
            <ul className="slash-list">
              <li>Vercel で Next.js サイトとして配信しています</li>
              <li>
                Service Worker とマニフェストによる PWA
                対応で、ホーム画面へ追加できます
              </li>
              <li>テーマと演出の選択は、このブラウザの中だけに保存されます</li>
            </ul>
          </div>
          <div className="box">
            <span className="moon-mini" aria-hidden="true"></span>
            <h3>このページ群について</h3>
            <p>
              <a href="/now/">Now</a>・<a href="/uses/">Uses</a>・Colophon・
              <a href="/slashes/">Slashes</a>
              は、個人サイトの定番ページを予測可能な URL に置く「slash
              pages」の慣習を参考に追加しました（考え方のみで、文章は自作です）。出典：
              <a
                href="https://www.slashpages.net/"
                target="_blank"
                rel="noopener"
              >
                slashpages.net
              </a>
            </p>
            <div className="btns">
              <a
                className="btn sub"
                href="https://github.com/mabu-works/mabu"
                target="_blank"
                rel="noopener"
              >
                GitHub のリポジトリ
              </a>
            </div>
          </div>
        </div>
        <p className="slash-note">
          名前の見せ方は「戌月まぶ」（いぬつき
          まぶ、由来は「犬好きなまぶ」）を中心に、別名義「戌貓
          まふ」を併記しています。
        </p>
      </section>
    </main>
  );
}
