import { AnchorScroll } from "@/components/AnchorScroll";
import { BackgroundFx } from "@/components/BackgroundFx";
import { CurrentYear } from "@/components/CurrentYear";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { NewsList } from "@/components/NewsList";
import { Reveal } from "@/components/Reveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { Topbar } from "@/components/Topbar";

const LINK_LIST = [
  { href: "https://x.com/xx_mabu_xx", label: "X", value: "@xx_mabu_xx" },
  { href: "https://github.com/i-mabu", label: "GitHub（個人）", value: "github.com/i-mabu" },
  { href: "https://github.com/mabu-works", label: "GitHub（mabu-works）", value: "github.com/mabu-works" },
  { href: "https://github.com/mabu-bots", label: "GitHub（mabu-bots）", value: "github.com/mabu-bots" },
  { href: "https://github.com/aegis-app", label: "GitHub（aegis-app）", value: "github.com/aegis-app" },
  { href: "https://github.com/trasyi", label: "GitHub（trasyi）", value: "github.com/trasyi" },
  { href: "https://mabusaba.vercel.app", label: "まぶ鯖 公式サイト", value: "mabusaba.vercel.app" },
  { href: "https://aegis-signal.vercel.app", label: "Aegis 公式サイト", value: "aegis-signal.vercel.app" },
  { href: "https://yanagisaba.pages.dev", label: "夜凪 公式サイト", value: "yanagisaba.pages.dev" },
];

const DEV_LINKS = [
  { href: "https://github.com/i-mabu", label: "GitHub（個人）", primary: true },
  { href: "https://github.com/mabu-works", label: "GitHub（mabu-works）", primary: false },
  { href: "https://github.com/mabu-bots", label: "GitHub（mabu-bots）", primary: false },
  { href: "https://github.com/aegis-app", label: "GitHub（aegis-app）", primary: false },
  { href: "https://github.com/trasyi", label: "GitHub（trasyi）", primary: false },
];

export default function HomePage() {
  return (
    <>
      <BackgroundFx />
      <ScrollProgress />
      <Topbar />

      <Hero />
      <Marquee />

      <main>
        <Reveal as="section" id="about" className="section">
          <h2 className="section-title">About</h2>
          <p>はじめまして、まぶ（Mabu）です。個人開発で Web サービス・Discord Bot・Android アプリを作って、運営しています。</p>
          <p>「あったら便利」「使って楽しい」を形にするのが好きで、作ったものはこのサイトにまとめています。どれもブラウザだけで動くので、気になったものから気軽に触ってみてください。</p>
          <p>最近は、防災情報を届ける「Aegis」系統、通学を支える Android アプリ「T.R.A.S.Y.I（Trasyi）」、夜凪鯖向けの Bot 群「p1228」などの開発・運用にも取り組んでいます。</p>
        </Reveal>

        <Reveal as="section" id="news" className="section">
          <h2 className="section-title">お知らせ</h2>
          <NewsList />
        </Reveal>

        <Reveal as="section" id="services" className="section">
          <h2 className="section-title">Webサービス</h2>
          <p className="section-lead">個人開発した Web サービスの一覧です。すべてブラウザだけで動きます（インストール・登録不要）。</p>
          <ServicesExplorer />
        </Reveal>

        <Reveal as="section" id="community" className="section">
          <h2 className="section-title">コミュニティ</h2>
          <Reveal className="feature-box">
            <h3>まぶ鯖</h3>
            <p>Discord の公開コミュニティ「まぶ鯖」を運営しています。雑談・ゲーム・音楽・画像や動画の共有など、ゆるく交流できる場所です。ROM専・初見さんも歓迎です。</p>
            <div className="button-row">
              <a className="button" href="https://mabusaba.vercel.app" target="_blank" rel="noopener">
                公式サイト
              </a>
              <a className="button button-sub" href="https://discord.gg/GKkW4wCAVp" target="_blank" rel="noopener">
                Discord に参加
              </a>
              <a className="button button-sub" href="https://x.com/mabu_saba" target="_blank" rel="noopener">
                公式X @mabu_saba
              </a>
            </div>
          </Reveal>
          <Reveal className="feature-box">
            <h3>夜凪鯖</h3>
            <p>Discord コミュニティ「夜凪鯖」向けに、読み上げや AI 対話などを担う Bot 群「p1228」を運用しています。星燈・言ノ葉・紡言・影縫・月結の5体が稼働中です。公式サイト「Yanagi」も本番稼働中で、参加申請・お問い合わせを受け付けています。</p>
            <div className="button-row">
              <a className="button" href="https://yanagisaba.pages.dev" target="_blank" rel="noopener">
                公式サイト
              </a>
            </div>
          </Reveal>
        </Reveal>

        <Reveal as="section" id="dev" className="section">
          <h2 className="section-title">その他の開発</h2>
          <p>Web サービスのほか、Discord Bot や Android アプリの開発もしています。コードは GitHub で公開しています。</p>
          <p>防災情報の「Aegis」は、中継ハブ A.A.S（Aegis Alert Service）が34種別・67データセットを集約し、Discord Bot や Web へ配信する系統です。公式サイトは v1.21.0 で公開中です。通学支援の Android アプリ「T.R.A.S.Y.I（Trasyi）」は v1.1.1 を GitHub Release で公開し、ハブ v1.1.1 も稼働中です。Bot 群の運用サーバーは ConoHa の3台（yanagi／mabu／minase）で、mabu は2026年12月8日に 4GB へ増強しました。</p>
          <div className="button-row">
            <a className="button" href="https://aegis-signal.vercel.app" target="_blank" rel="noopener">
              Aegis 公式サイト
            </a>
            <a className="button button-sub" href="https://yanagisaba.pages.dev" target="_blank" rel="noopener">
              夜凪 公式サイト
            </a>
          </div>
          <div className="button-row">
            {DEV_LINKS.map((link) => (
              <a
                key={link.href}
                className={link.primary ? "button" : "button button-sub"}
                href={link.href}
                target="_blank"
                rel="noopener"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="links" className="section">
          <h2 className="section-title">リンク集</h2>
          <ul className="link-list">
            {LINK_LIST.map((link, index) => (
              <Reveal as="li" key={link.href} index={index}>
                <a href={link.href} target="_blank" rel="noopener">
                  <span className="link-label">{link.label}</span>
                  <span className="link-value">{link.value}</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </main>

      <footer className="footer">
        <p>
          © <CurrentYear /> まぶ
        </p>
      </footer>

      <AnchorScroll />
      <ServiceWorkerRegister />
    </>
  );
}
