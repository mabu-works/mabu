import Link from "next/link";
import { Reveal } from "./Reveal";

const DEV_LINKS = [
  { href: "https://github.com/i-mabu", label: "GitHub（個人）", primary: true },
  { href: "https://github.com/mabu-works", label: "GitHub（mabu-works）", primary: false },
  { href: "https://github.com/mabu-bots", label: "GitHub（mabu-bots）", primary: false },
  { href: "https://github.com/aegis-app", label: "GitHub（aegis-app）", primary: false },
  { href: "https://github.com/trasyi", label: "GitHub（trasyi）", primary: false },
];

interface SectionProps {
  /** トップページに置くとき、独立ページへの導線リンクを表示する */
  linkToPage?: boolean;
}

/** その他の開発セクション。トップページと独立ページ（/dev/）で共有する。 */
export function DevSection({ linkToPage = false }: SectionProps) {
  return (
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
      {linkToPage && (
        <p className="section-more">
          <Link href="/dev/">その他の開発のページ →</Link>
        </p>
      )}
    </Reveal>
  );
}
