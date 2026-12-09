import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#news", label: "お知らせ" },
  { href: "#services", label: "Webサービス" },
  { href: "#community", label: "コミュニティ" },
  { href: "#links", label: "リンク集" },
];

interface TopbarProps {
  /**
   * ページ内リンクの前に付ける接頭辞。詳細ページなど別ページから使うときは "/"
   * を渡し、トップページの該当セクションへ遷移させる。
   */
  hrefPrefix?: string;
}

/** 画面上部に固定されるナビゲーションバー。テーマ切り替えだけがクライアント側。 */
export function Topbar({ hrefPrefix = "" }: TopbarProps) {
  return (
    <nav className="topbar">
      <div className="topbar-in">
        <a className="brand" href={`${hrefPrefix}#top`}>
          まぶ <span className="brand-en">/ Mabu</span>
        </a>
        <span className="topbar-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={`${hrefPrefix}${link.href}`}>
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </span>
      </div>
    </nav>
  );
}
