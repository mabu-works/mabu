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
