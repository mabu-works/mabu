import Link from "next/link";
import { Reveal } from "./Reveal";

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

interface SectionProps {
  /** トップページに置くとき、独立ページへの導線リンクを表示する */
  linkToPage?: boolean;
}

/** リンク集セクション。トップページと独立ページ（/links/）で共有する。 */
export function LinksSection({ linkToPage = false }: SectionProps) {
  return (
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
      {linkToPage && (
        <p className="section-more">
          <Link href="/links/">リンク集のページ →</Link>
        </p>
      )}
    </Reveal>
  );
}
