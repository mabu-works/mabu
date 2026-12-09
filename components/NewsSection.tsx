import Link from "next/link";
import { NewsList } from "./NewsList";
import { Reveal } from "./Reveal";

interface SectionProps {
  /** トップページに置くとき、独立ページへの導線リンクを表示する */
  linkToPage?: boolean;
}

/** お知らせセクション。トップページと独立ページ（/news/）で共有する。 */
export function NewsSection({ linkToPage = false }: SectionProps) {
  return (
    <Reveal as="section" id="news" className="section">
      <h2 className="section-title">お知らせ</h2>
      <NewsList />
      {linkToPage && (
        <p className="section-more">
          <Link href="/news/">お知らせのページ →</Link>
        </p>
      )}
    </Reveal>
  );
}
