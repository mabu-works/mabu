import type { Metadata } from "next";
import Link from "next/link";
import { NewsSection } from "@/components/NewsSection";
import { SiteChrome } from "@/components/SiteChrome";
import { getSectionBySlug } from "@/lib/sections";

const section = getSectionBySlug("news")!;

export const metadata: Metadata = {
  title: `${section.label}｜まぶ（Mabu）個人サイト`,
  description: section.description,
};

/** お知らせセクションの独立ページ（/news/）。本文はトップページと共有する。 */
export default function Page() {
  return (
    <SiteChrome>
      <p className="detail-back page-back">
        <Link href="/">← トップページへ戻る</Link>
      </p>
      <NewsSection />
    </SiteChrome>
  );
}
