import Link from "next/link";
import { Reveal } from "./Reveal";

interface SectionProps {
  /** トップページに置くとき、独立ページへの導線リンクを表示する */
  linkToPage?: boolean;
}

/** About セクション。トップページと独立ページ（/about/）で共有する。 */
export function AboutSection({ linkToPage = false }: SectionProps) {
  return (
    <Reveal as="section" id="about" className="section">
      <h2 className="section-title">About</h2>
      <p>はじめまして、まぶ（Mabu）です。個人開発で Web サービス・Discord Bot・Android アプリを作って、運営しています。</p>
      <p>「あったら便利」「使って楽しい」を形にするのが好きで、作ったものはこのサイトにまとめています。どれもブラウザだけで動くので、気になったものから気軽に触ってみてください。</p>
      <p>最近は、防災情報を届ける「Aegis」系統、通学を支える Android アプリ「T.R.A.S.Y.I（Trasyi）」、夜凪鯖向けの Bot 群「p1228」などの開発・運用にも取り組んでいます。</p>
      {linkToPage && (
        <p className="section-more">
          <Link href="/about/">About のページ →</Link>
        </p>
      )}
    </Reveal>
  );
}
