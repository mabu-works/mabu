// 🧭 トップページの主要セクションと、その独立ページ（/<slug>/）の定義。
// セクション本文は components/*Section.tsx が正本で、ここはページのメタ情報だけを持つ。

export interface SiteSection {
  /** 独立ページのパス（/<slug>/） */
  slug: string;
  /** トップページ内でのアンカー ID（セクション要素の id と一致させる） */
  anchor: string;
  /** 見出し・ナビ表示名 */
  label: string;
  /** 独立ページのメタ説明（セクション本文の要約） */
  description: string;
}

export const SECTIONS: SiteSection[] = [
  {
    slug: "about",
    anchor: "about",
    label: "About",
    description: "個人で Web サービスや Bot、アプリを作っている「まぶ」の自己紹介。",
  },
  {
    slug: "news",
    anchor: "news",
    label: "お知らせ",
    description: "まぶ個人サイトのお知らせ一覧。",
  },
  {
    slug: "community",
    anchor: "community",
    label: "コミュニティ",
    description: "運営している Discord コミュニティ「まぶ鯖」と「夜凪鯖」の紹介。",
  },
  {
    slug: "dev",
    anchor: "dev",
    label: "その他の開発",
    description: "Web サービス以外の開発（Discord Bot・Android アプリなど）の紹介。",
  },
  {
    slug: "links",
    anchor: "links",
    label: "リンク集",
    description: "まぶのリンク集（X・GitHub・公式サイト）。",
  },
];

/** slug からセクション定義を引く。 */
export function getSectionBySlug(slug: string): SiteSection | undefined {
  return SECTIONS.find((section) => section.slug === slug);
}
