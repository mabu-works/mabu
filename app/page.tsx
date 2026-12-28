import type {Metadata} from 'next';
import {DiscordCounts} from '../components/discord-counts';
import {GithubSection} from '../components/github-section';
import {NewsList} from '../components/news-list';
import {ServiceTicker, ServicesExplorer} from '../components/services-explorer';

// 🏠 トップページ（ヒーロー・注目の制作・お知らせ・作品・GitHubの今）
export const metadata: Metadata = {
  title: '戌月まぶ｜個人サイト',
  description:
    '個人で Web サービスや Bot、アプリを作っている「戌月まぶ」の個人サイト。作った Web サービスの一覧とリンク集。',
  alternates: {canonical: '/'},
  openGraph: {
    title: '戌月まぶ｜個人サイト',
    description:
      '個人で Web サービスや Bot、アプリを作っている「戌月まぶ」の個人サイト。作った Web サービスの一覧とリンク集。',
    url: '/',
  },
};

/** 📌 トップページを表示する */
export default function HomePage() {
  return (
    <>
      <div className="hero" id="top">
        <div
          className="cloud"
          style={{
            width: '340px',
            height: '64px',
            top: '120px',
            animationDuration: '95s',
          }}
          aria-hidden="true"
        ></div>
        <div
          className="cloud"
          style={{
            width: '240px',
            height: '48px',
            top: '250px',
            animationDuration: '130s',
            animationDelay: '-60s',
          }}
          aria-hidden="true"
        ></div>
        <div className="moon-wrap" aria-hidden="true">
          <div className="moon"></div>
        </div>
        <svg className="branch" viewBox="0 0 480 260" aria-hidden="true">
          <path
            d="M480 6 C400 30 350 66 300 118 C268 152 232 176 186 192"
            fill="none"
            stroke="#2b1d33"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M372 52 C340 84 322 112 316 148"
            fill="none"
            stroke="#2b1d33"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M300 118 C272 128 246 128 220 118"
            fill="none"
            stroke="#2b1d33"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <g fill="#f4c2d7">
            <circle cx="452" cy="26" r="17" opacity=".92" />
            <circle cx="420" cy="44" r="21" opacity=".85" />
            <circle cx="388" cy="66" r="16" opacity=".95" />
            <circle cx="356" cy="92" r="20" opacity=".8" />
            <circle cx="326" cy="122" r="15" opacity=".92" />
            <circle cx="296" cy="148" r="18" opacity=".82" />
            <circle cx="262" cy="170" r="14" opacity=".9" />
            <circle cx="228" cy="186" r="16" opacity=".78" />
            <circle cx="196" cy="194" r="12" opacity=".88" />
            <circle cx="316" cy="152" r="13" opacity=".85" />
            <circle cx="224" cy="116" r="12" opacity=".8" />
            <circle cx="404" cy="30" r="12" opacity=".75" />
          </g>
          <g fill="#ffd9ea">
            <circle cx="436" cy="34" r="9" />
            <circle cx="372" cy="78" r="10" />
            <circle cx="310" cy="134" r="9" />
            <circle cx="244" cy="178" r="8" />
            <circle cx="344" cy="104" r="8" />
          </g>
        </svg>
        <div className="wrap">
          <p className="kicker rise">MABU — PERSONAL SITE</p>
          <h1 className="rise" style={{animationDelay: '0.12s'}}>
            戌月まぶ<small>いぬつき まぶ ／ 戌貓 まふ</small>
          </h1>
          <p className="tagline rise" style={{animationDelay: '0.26s'}}>
            個人で Web サービスや
            Bot、アプリを作っています。月夜の下で、あったら便利なものと、使って楽しいものを。
          </p>
          <div className="hero-cta rise" style={{animationDelay: '0.4s'}}>
            <a className="btn" href="#services">
              作ったものを見る
            </a>
            <a className="btn sub" href="#about">
              About
            </a>
          </div>
          <div className="stats rise" style={{animationDelay: '0.54s'}}>
            <div className="stat">
              <b data-count="25">0</b>
              <span>Webサービス</span>
            </div>
            <div className="stat">
              <b data-count="60" data-suffix="+">
                0
              </b>
              <span>GitHubリポジトリ</span>
            </div>
            <div className="stat">
              <b data-count="1">0</b>
              <span>運用サーバー</span>
            </div>
          </div>
        </div>
        <svg
          className="hills"
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 78 C240 40 420 88 720 66 C1020 44 1200 84 1440 58 L1440 110 L0 110 Z"
            fill="#0a0e24"
            opacity=".55"
          />
          <path
            d="M0 96 C260 66 520 104 820 88 C1100 74 1280 100 1440 86 L1440 110 L0 110 Z"
            fill="#070b20"
          />
        </svg>
        <p className="hero-vertical" aria-hidden="true">
          月夜に咲く、夜桜の庭
        </p>
        <div className="hero-ticker" aria-hidden="true">
          <ServiceTicker />
        </div>
        <p className="scroll-hint" aria-hidden="true">
          SCROLL
        </p>
      </div>
      <main className="wrap" id="main">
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
          <p className="section-more">
            <a href="/about/">About のページ →</a>
          </p>
        </section>
        <section id="featured" className="reveal">
          <div className="sec-head">
            <span className="sec-no">特</span>
            <h2>
              注目の制作<span className="en">FEATURED WORKS</span>
            </h2>
          </div>
          <div className="sec-rule"></div>
          <div className="bento">
            <a
              className="bento-card bento-wide"
              href="https://bosai.vercel.app"
              target="_blank"
              rel="noopener"
            >
              <span className="bento-tag">防災情報</span>
              <h3>ATLAS ／ bosai</h3>
              <p>
                地震・天気など34種別の防災情報を集約し、ひと目で今の状況が分かる形で届ける系統です。
              </p>
              <span className="bento-more">bosai.vercel.app →</span>
            </a>
            <a
              className="bento-card"
              href="https://yanagisaba.pages.dev"
              target="_blank"
              rel="noopener"
            >
              <span className="bento-tag">コミュニティ</span>
              <h3>夜凪 ／ nightcalm</h3>
              <p>
                月夜と夜桜のDiscordコミュニティと、星燈・影縫・月結・言ノ葉・紡言のBot群。
              </p>
              <span className="bento-more">yanagisaba.pages.dev →</span>
            </a>
            <a
              className="bento-card"
              href="https://sabalang.vercel.app"
              target="_blank"
              rel="noopener"
            >
              <span className="bento-tag">開発言語</span>
              <h3>SabaLang</h3>
              <p>
                Discord
                Bot専用言語。安全な既定値の上で、少ないコードでBotを作れます。
              </p>
              <span className="bento-more">sabalang.vercel.app →</span>
            </a>
            <a
              className="bento-card"
              href="https://aurorasauce.vercel.app"
              target="_blank"
              rel="noopener"
            >
              <span className="bento-tag">開発言語</span>
              <h3>aurorasauce</h3>
              <p>
                料理レシピ風に書けるプログラミング言語。プレイグラウンドでその場で試せます。
              </p>
              <span className="bento-more">aurorasauce.vercel.app →</span>
            </a>
            <a className="bento-card" href="#services">
              <span className="bento-tag">Webサービス25件</span>
              <h3>ブラウザだけで動く道具箱</h3>
              <p>
                くらし・画像づくり・占い・遊びまで、インストールも登録も不要。下のエクスプローラーで探せます。
              </p>
              <span className="bento-more">一覧を見る ↓</span>
            </a>
          </div>
        </section>
        <section id="news" className="reveal">
          <div className="sec-head">
            <span className="sec-no">弐</span>
            <h2>
              お知らせ<span className="en">NEWS</span>
            </h2>
          </div>
          <div className="sec-rule"></div>
          <NewsList />
          <p className="section-more">
            <a href="/news/">お知らせのページ →</a>
          </p>
        </section>
        <section id="services" className="reveal">
          <div className="sec-head">
            <span className="sec-no">参</span>
            <h2>
              Webサービス<span className="en">WEB SERVICES</span>
            </h2>
          </div>
          <div className="sec-rule"></div>
          <p className="lead">
            すべてブラウザだけで動きます（インストール・登録不要）。カードから詳細ページへ進めます。
          </p>
          <ServicesExplorer />
        </section>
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
          <DiscordCounts />
          <p className="section-more">
            <a href="/community/">コミュニティのページ →</a>
          </p>
        </section>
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
          <p className="section-more">
            <a href="/dev/">その他の開発のページ →</a>
          </p>
        </section>
        <section id="github" className="reveal">
          <div className="sec-head">
            <span className="sec-no">漆</span>
            <h2>
              GitHubの今<span className="en">GITHUB LIVE</span>
            </h2>
          </div>
          <div className="sec-rule"></div>
          <p className="lead">
            公開リポジトリの状況をGitHub
            APIから取得して表示しています。取得できない場合は、保存済みのスナップショットを表示します。
          </p>
          <GithubSection />
        </section>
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
              <a
                href="https://github.com/i-mabu"
                target="_blank"
                rel="noopener"
              >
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
              <a
                href="https://github.com/trasyi"
                target="_blank"
                rel="noopener"
              >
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
          <p className="section-more">
            <a href="/links/">リンク集のページ →</a>
          </p>
        </section>
      </main>
    </>
  );
}
