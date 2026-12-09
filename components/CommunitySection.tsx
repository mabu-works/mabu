import Link from "next/link";
import { Reveal } from "./Reveal";

interface SectionProps {
  /** トップページに置くとき、独立ページへの導線リンクを表示する */
  linkToPage?: boolean;
}

/** コミュニティセクション。トップページと独立ページ（/community/）で共有する。 */
export function CommunitySection({ linkToPage = false }: SectionProps) {
  return (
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
      {linkToPage && (
        <p className="section-more">
          <Link href="/community/">コミュニティのページ →</Link>
        </p>
      )}
    </Reveal>
  );
}
