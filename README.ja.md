# 戌月まぶ（Mabu）個人サイト

[English](README.md) | [日本語](README.ja.md)

クリエイター「戌月まぶ」（いぬつき まぶ、別名義「戌貓 まふ」）の個人ポートフォリオサイトです。

| 項目       | 内容                                                        |
| ---------- | ----------------------------------------------------------- |
| バージョン | v1.7.0                                                      |
| 状態       | 公開中                                                      |
| 公開先     | https://mabu.vercel.app                                     |
| 実装       | 素の HTML / CSS / JavaScript（ビルド不要の静的サイト）、PWA |
| 更新履歴   | [CHANGELOG.md](CHANGELOG.md)                                |

## 概要

作った Web サービスの一覧、運営している Discord コミュニティ「まぶ鯖」の紹介、リンク集をまとめています。トップページに全セクションを載せたうえで、Webサービス25件の詳細ページ（`/<slug>/`）と主要セクションの独立ページ（`/about/`・`/news/`・`/community/`・`/dev/`・`/links/`）と、定番ページ（`/now/`・`/uses/`・`/colophon/`・`/slashes/`。慣習の出典は https://www.slashpages.net/ ）も用意しています。月夜・夜桜をモチーフにしたデザインで、ライトテーマ「明け方の夜桜」への切替、星空と舞う花びら、月と夜桜の枝、ヒーローの登場演出とカウントアップ、スクロール連動の出現、フッターの月齢表示などの演出を備えています。設計の詳細は [DESIGN.md](DESIGN.md) を参照してください。

## 技術メモ

- ビルド不要の静的ファイル構成です。外部リソース（Web フォント・ライブラリ）は使わず、システムの日本語フォントスタックのみで表示します。
- Web サービスのカード（25件・4カテゴリ）は `js/services.js` のデータが正本です。トップページのカードは各サービスの詳細ページ（`/<slug>/`、slug は各サービスのサブドメインと一致）へリンクし、詳細ページから各サービス（`https://<名前>.vercel.app/`）へ新しいタブでリンクします。検索ボックスとカテゴリチップで絞り込めます。
- お知らせは `news.json`（そのまま配信される正本）をブラウザ側で読み込み、新しい順に直近5件まで表示します。整形ロジックは `js/news-core.js` です。
- 共通の土台（テーマ切り替え・星空と花びらの演出とそのオン／オフ・出現演出・カウントアップ・月齢表示・Service Worker 登録など）は `js/common.js` に集約し、トップページ固有の検索・絞り込みとお知らせ描画は `js/app.js` が担います。
- リンク集: X [@xx_mabu_xx](https://x.com/xx_mabu_xx)、GitHub 個人 [i-mabu](https://github.com/i-mabu)、GitHub org [mabu-works](https://github.com/mabu-works)、GitHub org [mabu-bots](https://github.com/mabu-bots)、GitHub org [atlas-earth-signal](https://github.com/atlas-earth-signal)、GitHub org [trasyi](https://github.com/trasyi)。
- コミュニティ「まぶ鯖」: 公式サイト https://mabusaba.vercel.app / 参加リンク https://discord.gg/GKkW4wCAVp / 公式 X [@mabu_saba](https://x.com/mabu_saba)。
- コミュニティ「夜凪鯖」: 公式サイト https://yanagisaba.pages.dev（本番稼働中）。Bot 群 nightcalm は星燈・言ノ葉・紡言・影縫・月結の5体が稼働中。
- その他の開発: ATLAS（34種別の災害・インフラ情報を集約）、Android アプリ T.R.A.S.Y.I（Trasyi）v1.1.1（GitHub Release 公開、ハブ v1.1.1 稼働中）。運用サーバーは ConoHa 1台（mabu、2GB）。
- テーマはダーク／ライトの手動切り替え（localStorage の `mabu-theme` に保存、旧構成と互換）。`prefers-reduced-motion` 環境では演出を止め、内容を最初から表示します。

## ファイル構成

- `index.html` — トップページ
- `css/` — スタイルシート（`css/style.css`、デザイントークン→ベース→レイアウト→コンポーネントの層構成）
- `js/` — JavaScript（`js/common.js`・`js/app.js`・`js/services.js`・`js/news-core.js`）
- `<slug>/index.html` — Webサービス25件の詳細ページ、セクション独立ページ（`about/`・`news/`・`community/`・`dev/`・`links/`）、定番ページ（`now/`・`uses/`・`colophon/`・`slashes/`）
- `js/common.js` — 全ページ共通の土台
- `js/services.js` — サービスカタログとセクション定義、検索・絞り込みの純粋ロジック（テスト対象）
- `js/news-core.js` — お知らせ整形とテーマ解決の純粋ロジック（テスト対象）
- `js/app.js` — トップページの検索・絞り込みとお知らせ描画
- `news.json` — お知らせデータ（正本）
- `sw.js` — Service Worker（同一オリジン GET をキャッシュ、キャッシュ名 `mabu-static-v6`）
- `manifest.webmanifest` — PWA マニフェスト（name「戌月まぶ個人サイト」、short_name「まぶ」、standalone）
- `assets/icons/` — アイコン（192 / 512）
- `tests/` — 純粋ロジックとページ構成のテスト（Node 標準テストランナー）
- `scripts/check.mjs` — 静的確認（構文・内部リンク・秘密情報パターン・テスト存在）

## 開発とデプロイ

```bash
npm test        # テスト
npm run check   # 静的確認
# 整形は .prettierrc.json（Prettier）＋ .editorconfig が基準
```

ビルドは不要です。Vercel プロジェクトはこの GitHub リポジトリと Git 連携しており、`main` への push で本番デプロイが実行されます。本番反映の判断なしに `main` へ push しないでください。

## ライセンス

MIT License。詳細は [LICENSE](LICENSE) を参照してください。

## 関連文書

- [貢献ガイド](CONTRIBUTING.ja.md)
- [セキュリティポリシー](SECURITY.ja.md)
- [更新履歴](CHANGELOG.md)
- [設計メモ](DESIGN.md)（日本語）
