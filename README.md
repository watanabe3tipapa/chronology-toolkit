# chronology-toolkit

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Version](https://img.shields.io/badge/version-1.0.0-green.svg) ![LP](https://img.shields.io/badge/LP-GitHub%20Pages-6c8cff.svg)

防災クロノロジー・ツールキットは、ブラウザだけで完結する 2 本の Web アプリを収録した小さなコレクションです。フレームワークを使わない Vanilla HTML/CSS/JS の SPA として実装されており、サーバやビルド手順なしに動作します。

ランディングページ（GitHub Pages）から直接ブラウザで利用できます。

ランディングページ: https://watanabe3tipapa.github.io/chronology-toolkit/

---

## ハイライト

- 地震マイ・タイムライン (mtl): 家族の防災行動を13フェーズで整理（担当者割当・持ち出し品チェックリスト・印刷プレビュー・JSON バックアップ対応）
- 災害クロノロジー (ptl): 災害の年表化とノート管理（サンプルデータ 83 件を同梱・カテゴリフィルタ・キーワード検索・CSV/Markdown 出力・CSV インポート・JSON バックアップ）
- データはブラウザの localStorage に保存（サーバ送信なし／JSON バックアップで端末間移行が可能）
- フレームワーク不使用（Vanilla JS）で、依存関係やビルド不要のシンプル構成
- GitHub Actions による GitHub Pages 自動デプロイ（`.github/workflows/deploy.yml`）

---

## 収録ツール（概要）

- mtl/ — 地震マイ・タイムライン
  - 発災直後からの行動計画を作成するツール。13フェーズ入力、家族メンバー登録と担当者割当、持ち出し品チェックリスト（標準セット付）、印刷プレビュー、JSON バックアップなどを備えます。

- ptl/ — 災害クロノロジー
  - 災害を時系列で整理・記録する調査向けツール。災害ノート管理、カテゴリ（10 種）による集計、年表ビュー（日付グルーピング・キーワード検索）、CSV/Markdown 出力、CSV インポート、JSON バックアップをサポートします。初回アクセス時や localStorage が空／破損した場合は、サンプルデータ（83 件）が自動投入されます。

両ツールとも日本語 UI の SPA で、データは localStorage に保存されます。

---

## 始め方

サーバ・ビルド・インストールは不要です。ブラウザで開くだけで動作します。

- GitHub Pages で利用: 上記ランディングページを開く
- ローカルで確認する場合（リポジトリのルートで実行）:

```bash
python3 -m http.server 8000    # リポジトリのルートで実行
open http://localhost:8000     # ブラウザで開く
```

---

## プロジェクト構成（抜粋）

```
.
├── index.html                 # ポータル（2 ツールへのリンク）
├── mtl/                       # 地震マイ・タイムライン
│   ├── index.html
│   ├── style.css
│   └── app.js
├── ptl/                       # 災害クロノロジー
│   ├── index.html
│   ├── style.css
│   └── app.js
├── PLAN.md                    # 開発メモ（リポジトリ内のみ）
├── DEV-MEMO.md                # 開発メモ（リポジトリ内のみ）
├── README.md                  # 本ドキュメント
└── .github/workflows/
    └── deploy.yml             # GitHub Pages への自動デプロイ
```

---

## 開発・確認用コマンド（README に記載のもの）

```bash
node -c mtl/app.js             # mtl の構文チェック
node -c ptl/app.js             # ptl の構文チェック
python3 -m http.server 8000    # ローカル確認用サーバ
```

更新を公開するには、main ブランチへ push するだけで自動デプロイが走ります（`.github/workflows/deploy.yml` が Pages に `index.html` / `mtl/` / `ptl/` をアップロードします）。

---

## データ保存と注意点

- 入力データはブラウザの localStorage にのみ保存されます（外部サーバへ送信されません）。
- ブラウザや端末をまたいだ自動同期は行われません。別端末へ移行するには JSON バックアップ／復元を用いてください。
- ブラウザのキャッシュクリアやシークレットモードではデータは保持されません。
- ptl は初回起動時や localStorage が空・破損している場合にサンプルデータ（2024〜2026 年の主な地震 83 件）を投入します。
- データをリセットしたい場合はブラウザの開発者ツールで `localStorage.clear()` を実行し、ページをリロードしてください。

---

## 更新履歴

### v1.0.0
- 初期リリース
- mtl: 13 フェーズ入力、家族メンバー登録、持ち出し品チェックリスト、印刷プレビュー、プリセット、JSON バックアップ
- ptl: 災害ノート管理、年表ビュー（カテゴリフィルタ・キーワード検索・日付グルーピング・カテゴリ統計）、CSV/Markdown 出力、CSV インポート、JSON バックアップ
- サンプルデータ 83 件（2024.1〜2026.7 の主な地震を含む）
- GitHub Pages 自動デプロイ設定

---

## ライセンス

このプロジェクトは MIT License の下で配布されています。

---

ランディングページ／各ツールはブラウザで直接利用できます。問題や提案がある場合は、リポジトリの Issue をご利用ください。
