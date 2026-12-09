import type { Metadata } from "next";
import Link from "next/link";
import { LinksSection } from "@/components/LinksSection";
import { SiteChrome } from "@/components/SiteChrome";
import { getSectionBySlug } from "@/lib/sections";

const section = getSectionBySlug("links")!;

export const metadata: Metadata = {
  title: `${section.label}｜まぶ（Mabu）個人サイト`,
  description: section.description,
};

/** リンク集セクションの独立ページ（/links/）。本文はトップページと共有する。 */
export default function Page() {
  return (
    <SiteChrome>
      <p className="detail-back page-back">
        <Link href="/">← トップページへ戻る</Link>
      </p>
      <LinksSection />
    </SiteChrome>
  );
}
