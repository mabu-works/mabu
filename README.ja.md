# 戌月まぶ（Mabu）個人サイト

[English](README.md) | [日本語](README.ja.md)

クリエイター「戌月まぶ」（いぬつき まぶ、別名義「戌貓 まふ」）の個人ポートフォリオサイトです。

| 項目       | 内容                                                        |
| ---------- | ----------------------------------------------------------- |
| バージョン | v3.0.0                                                      |
| 状態       | 公開中                                                      |
| 公開先     | https://mabu.vercel.app                                     |
| 実装       | Next.js（App Router）／TypeScript、PWA |
| 更新履歴   | [CHANGELOG.md](CHANGELOG.md)                                |

## 概要

作った Web サービスの一覧、運営している Discord コミュニティ「まぶ鯖」の紹介、リンク集をまとめています。トップページに全セクションを載せたうえで、Webサービス25件の詳細ページ（`/<slug>/`）と主要セクションの独立ページ（`/about/`・`/news/`・`/community/`・`/dev/`・`/links/`）と、定番ページ（`/now/`・`/uses/`・`/colophon/`・`/slashes/`。慣習の出典は https://www.slashpages.net/ ）も用意しています。月夜・夜桜をモチーフにしたデザインで、ライトテーマ「明け方の夜桜」への切替、星空と舞う花びら、月と夜桜の枝、ヒーローの登場演出とカウントアップ、スクロール連動の出現、フッターの月齢表示などの演出を備えています。設計の詳細は [DESIGN.md](DESIGN.md) を参照してください。

## 技術メモ

- Next.js（App Router）と TypeScript（Google TypeScript Style Guide＋gts準拠）で実装しています。外部フォントは使わず、システムの日本語フォントスタックのみで表示します。GitHub表示とDiscord人数はサーバー側で取得して6時間再検証し、失敗時はスナップショット表示／人数非表示へ切り替えます。秘密のキーは使いません。
- Web サービスのカード（25件・4カテゴリ）は `lib/services.ts` のデータが正本です。トップページのカードは各サービスの詳細ページ（`/<slug>/`、slug は各サービスのサブドメインと一致）へリンクし、詳細ページから各サービス（`https://<名前>.vercel.app/`）へ新しいタブでリンクします。検索ボックスとカテゴリチップで絞り込めます。
- お知らせは `public/news.json`（そのまま配信される正本）からサーバー側で描画し、新しい順に直近5件まで表示します。整形ロジックは `lib/news.ts` です。
- 共通の土台（テーマ切り替え・星空と花びらの演出とそのオン／オフ・出現演出・カウントアップ・月齢表示・コマンドパレット・ドックナビ・Service Worker 登録など）は `components/site-chrome.tsx` に集約し、トップページの作品エクスプローラーは `components/services-explorer.tsx` が担います。
- リンク集: X [@xx_mabu_xx](https://x.com/xx_mabu_xx)、GitHub 個人 [i-mabu](https://github.com/i-mabu)、GitHub org [mabu-works](https://github.com/mabu-works)、GitHub org [mabu-bots](https://github.com/mabu-bots)、GitHub org [atlas-earth-signal](https://github.com/atlas-earth-signal)、GitHub org [trasyi](https://github.com/trasyi)。
- コミュニティ「まぶ鯖」: 公式サイト https://mabusaba.vercel.app / 参加リンク https://discord.gg/GKkW4wCAVp / 公式 X [@mabu_saba](https://x.com/mabu_saba)。
- コミュニティ「夜凪鯖」: 公式サイト https://yanagisaba.pages.dev（本番稼働中）。Bot 群 nightcalm は星燈・言ノ葉・紡言・影縫・月結の5体が稼働中。
- その他の開発: ATLAS（34種別の災害・インフラ情報を集約）、Android アプリ T.R.A.S.Y.I（Trasyi）v1.1.1（GitHub Release 公開、ハブ v1.1.1 稼働中）。運用サーバーは ConoHa 1台（mabu、4GB）。
- テーマはダーク／ライトの手動切り替え（localStorage の `mabu-theme` に保存、旧構成と互換）。`prefers-reduced-motion` 環境では演出を止め、内容を最初から表示します。

## ファイル構成

- `app/` — App Routerのページ（トップ、Webサービス25件の詳細、セクション・定番ページ、`not-found.tsx`、`globals.css`、メタデータ付きルートレイアウト）
- `components/` — 共通枠、作品エクスプローラー、GitHub表示、Discord人数、お知らせ一覧、サービス詳細
- `lib/` — サービスカタログ（`services.ts`、正本）、お知らせ整形（`news.ts`）、GitHub取得・整形（`github.ts`）、Discord人数（`discord.ts`）
- `public/` — PWAマニフェスト、Service Worker（`sw.js`、キャッシュ名 `mabu-next-v1`）、アイコン、`news.json`、`github.json` スナップショット、`robots.txt`、`sitemap.xml`
- `tests/` — 純粋ロジックとページ構成のテスト（Node 標準テストランナー）
- `scripts/check.mjs` — 静的確認（構文・内部リンク・秘密情報パターン・テスト存在）
- `scripts/update-github.mjs` — `public/github.json` スナップショットの再生成

## 開発とデプロイ

```bash
npm run dev     # ローカル開発
npm run build   # 本番ビルド
npm test        # テスト
npm run check   # 静的確認＋型検査
npm run lint    # ESLint（gts）
# 整形は .prettierrc.json（Prettier）＋ .editorconfig が基準
```

`npm run build` で本番ビルドします。Vercel プロジェクトはこの GitHub リポジトリと Git 連携しており、`main` への push で本番デプロイが実行されます。本番反映の判断なしに `main` へ push しないでください。

## ライセンス

MIT License。詳細は [LICENSE](LICENSE) を参照してください。

## 関連文書

- [貢献ガイド](CONTRIBUTING.ja.md)
- [セキュリティポリシー](SECURITY.ja.md)
- [更新履歴](CHANGELOG.md)
- [設計メモ](DESIGN.md)（日本語）
