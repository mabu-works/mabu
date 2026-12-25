# 貢献ガイド

[English](CONTRIBUTING.md) | [日本語](CONTRIBUTING.ja.md)

このプロジェクトは、メンテナーのリポジトリ共通の統一開発フローに従います。

## 開発の流れ

1. **まず Issue を開く。** すべての変更は Issue から始まります（Issue テンプレートを
   使用）。目的・作業内容・完了条件を書いてください。
2. **`main` からブランチを作る。** 名前は `<type>/<issue-number>-<slug>`
   （例: `feat/12-test-command`、`fix/9-summary-resend`、`docs/3-readme`）。
3. **実装とテスト。** プロジェクトのビルドとテストコマンドをローカルで実行し、
   どちらも通ることを確認してください。
4. **プルリクエストを開く。** PR テンプレートを埋め、`Closes #<number>` で
   Issue とリンクしてください。
5. **"Rebase and merge" でマージ**して `main` の履歴を直線に保ち、
   ブランチを削除してください。

## コミットメッセージ

コミットメッセージは **Conventional Commits（英語の subject）** です。

```
feat: add master data counts display
fix: persist the posted date to stop re-sending after restarts
docs: update documentation for v1.1.1
```

使用する type: `feat`、`fix`、`docs`、`test`、`chore`、`refactor`。

## リリース

リリースは `main` から切ります。バージョンを上げ、タグ `vX.Y.Z` を付け、
GitHub Release を公開します（ノートのみ、バイナリは添付しません。
プロジェクト側に別の定めがある場合を除く）。

## 注意

- 秘密情報をコミットしないでください。設定は `.env` に置きます
  （あれば `.env.example` を参照）。`.env` は gitignore 済みです。

## イシューとプルリクエスト

- イシューは小さい話題ごとに一つ作成してください。大きな作業は
  小さい話題へ分けてイシューを切り、親イシューには子イシューへの
  リンクと全体像だけを残してください。
- 作業の節目ごとに、進捗・判断と理由・検証結果・残件をメモとして
  イシューへコメントでまとめて追加してください。イシューを閉じる前に
  結果（コミット、テスト・CI、未確認事項）をコメントし、イシューだけ
  読めば経緯が追える形にしてください。
- イシューテンプレート（バグ報告 / 機能要望 / 作業）を使ってください。
  ラベルは種類 `bug` / `enhancement` / `task` / `documentation`、
  優先度 `priority: high` / `priority: low`、
  状態 `blocked` / `needs decision` です。
- Pull Request は小さく、1イシューの範囲に絞り、`Closes #<番号>` で
  イシューと連携してください。検証結果を書き、CI が緑のときだけ
  マージしてください。
- コミットメッセージは英語の
  [Conventional Commits](https://www.conventionalcommits.org/) 形式で、
  コミットには GPG 署名を付けてください。
- 秘密情報や個人情報をイシュー・Pull Request に書かないでください。
  伏せてから貼ってください。

## 依存関係の更新

- 直接依存は `package.json` で版を固定し、解決結果全体は
  `package-lock.json` で固定します。導入は宣言とロックの不一致で
  失敗する `npm ci` を使い、確認目的で素の `npm install` は
  使わないでください。
- 更新は Dependabot の PR（週次、minor/patch はグループ化、major は
  個別、GitHub Actions も対象）で提案されます。ロックを読む依存監査
  （`npm audit --package-lock-only --audit-level=low`）を含む CI が
  緑のものだけ取り込んでください。major 更新は影響範囲を確認して
  から取り込んでください。
- 手で上げる場合は `package.json` と `package-lock.json` を同じ変更で
  更新し（例: `npm install <名前>@<版>`）、`npm ci`・上記監査・
  テストを通してください。片方だけの更新は CI の `npm ci` で
  止まります。
- 監査の除外は、修正版が無い場合だけ理由と確認日を添えて1件ずつ
  入れてください。修正版が出たら除外を外して版を上げてください。
- 戻す場合は、更新コミットを revert するだけで宣言とロックが一緒に
  戻ります。ロックだけ・宣言だけを戻さないでください。
