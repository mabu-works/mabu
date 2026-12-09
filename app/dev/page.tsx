import type { Metadata } from "next";
import Link from "next/link";
import { DevSection } from "@/components/DevSection";
import { SiteChrome } from "@/components/SiteChrome";
import { getSectionBySlug } from "@/lib/sections";

const section = getSectionBySlug("dev")!;

export const metadata: Metadata = {
  title: `${section.label}｜まぶ（Mabu）個人サイト`,
  description: section.description,
};

/** その他の開発セクションの独立ページ（/dev/）。本文はトップページと共有する。 */
export default function Page() {
  return (
    <SiteChrome>
      <p className="detail-back page-back">
        <Link href="/">← トップページへ戻る</Link>
      </p>
      <DevSection />
    </SiteChrome>
  );
}
