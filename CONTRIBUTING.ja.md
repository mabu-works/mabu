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
