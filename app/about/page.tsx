import type { Metadata } from "next";
import Link from "next/link";
import { AboutSection } from "@/components/AboutSection";
import { SiteChrome } from "@/components/SiteChrome";
import { getSectionBySlug } from "@/lib/sections";

const section = getSectionBySlug("about")!;

export const metadata: Metadata = {
  title: `${section.label}｜まぶ（Mabu）個人サイト`,
  description: section.description,
};

/** Aboutセクションの独立ページ（/about/）。本文はトップページと共有する。 */
export default function Page() {
  return (
    <SiteChrome>
      <p className="detail-back page-back">
        <Link href="/">← トップページへ戻る</Link>
      </p>
      <AboutSection />
    </SiteChrome>
  );
}
