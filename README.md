# chronology-toolkit

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![LP](https://img.shields.io/badge/LP-GitHub%20Pages-6c8cff.svg)

地震に備える個人用ツール（mtl）と、災害を時系列で記録・整理する調査用ツール（ptl）の 2 つの Web アプリを収録した
**防災クロノロジー・ツールキット** です。フレームワーク不使用の Vanilla JS で動作し、ブラウザだけで完結します。

> **📄 ランディングページ**: [https://watanabe3tipapa.github.io/chronology-toolkit/](https://watanabe3tipapa.github.io/chronology-toolkit/)
> 2 つのツールをブラウザで直接利用できます。

## 目次

- [ハイライト](#ハイライト)
- [収録ツール](#収録ツール)
- [始め方](#始め方)
- [プロジェクト構成](#プロジェクト構成)
- [開発コマンド](#開発コマンド)
- [ランディングページ](#ランディングページ)
- [データ保存について](#データ保存について)
- [更新履歴](#更新履歴)
- [ライセンス](#ライセンス)

## ハイライト

- 🏠 **地震マイ・タイムライン (mtl)** — 13 フェーズで家族の防災行動を時系列に整理。担当者割当・持ち出し品チェックリスト・1 枚紙の印刷に対応
- 📋 **災害クロノロジー (ptl)** — 実際の災害を年表化（サンプルデータ 83 件を同梱）。カテゴリフィルタ・キーワード検索・CSV/MD 出力・CSV インポートに対応
- 💾 **データ保全** — JSON バックアップ／復元で端末間のデータ移行が可能
- 🧩 **フレームワーク不使用** — Vanilla HTML/CSS/JS のみ。サーバ・ビルド・依存関係なしで動く SPA
- 🌐 **GitHub Pages で自動公開** — main への push で `deploy.yml` が起動し、即座に反映

## 収録ツール

> 両ツールとも日本語 UI 専用・SPA 構成です。データはブラウザの localStorage に保存されます。

| ツール | 内容 | 主な機能 |
| :--- | :--- | :--- |
| [mtl/](mtl/) | 地震マイ・タイムライン — 発災直後からの行動計画を作成 | 13 フェーズ入力 / 家族メンバー登録と担当者割当 / 防災行動プリセット / 持ち出し品チェックリスト（標準セット付き）/ 印刷プレビュー / JSON バックアップ |
| [ptl/](ptl/) | 災害クロノロジー — 実際の災害を時系列で整理 | 災害ノート管理 / カテゴリ 10 種（地震情報〜その他）/ 年表ビュー（日付グルーピング・キーワード検索・カテゴリ統計）/ CSV・Markdown 出力 / CSV インポート / JSON バックアップ |

## 始め方

サーバ・ビルド・インストールは一切不要です。ブラウザで開くだけです。

- **GitHub Pages で利用**: [ランディングページ](https://watanabe3tipapa.github.io/chronology-toolkit/) を開く
- **ローカルで確認**:

```bash
python3 -m http.server 8000    # このリポジトリのルートで実行
open http://localhost:8000     # ブラウザで開く
```

## プロジェクト構成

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
├── PLAN.md                    # 開発メモ（リポジトリのみ・Pages 非公開）
├── DEV-MEMO.md                # 開発メモ（リポジトリのみ・Pages 非公開）
├── README.md                  # 本ドキュメント（リポジトリのみ・Pages 非公開）
└── .github/workflows/
    └── deploy.yml             # GitHub Pages への自動デプロイ
```

## 開発コマンド

```bash
node -c mtl/app.js             # mtl の構文チェック
node -c ptl/app.js             # ptl の構文チェック
python3 -m http.server 8000    # ローカル確認用サーバ
```

更新内容を公開するには main へ push するだけです（`.github/workflows/deploy.yml` が自動デプロイ）。

## ランディングページ

GitHub Pages で公開しています。main への push で `deploy.yml` が
`index.html` / `mtl/` / `ptl/` のみを Pages にアップロードします（メモ類は非公開）。

- **ポータル**: [https://watanabe3tipapa.github.io/chronology-toolkit/](https://watanabe3tipapa.github.io/chronology-toolkit/)
- **地震マイ・タイムライン**: [https://watanabe3tipapa.github.io/chronology-toolkit/mtl/](https://watanabe3tipapa.github.io/chronology-toolkit/mtl/)
- **災害クロノロジー**: [https://watanabe3tipapa.github.io/chronology-toolkit/ptl/](https://watanabe3tipapa.github.io/chronology-toolkit/ptl/)

## データ保存について

- 入力データはブラウザの `localStorage` に保存されます（サーバ送信なし）
- ブラウザや端末をまたいだデータ共有はできません（別端末への移行は JSON バックアップ／復元を使用）
- ブラウザのキャッシュクリア・シークレットモードではデータは保持されません
- ptl 初回アクセス時、または localStorage が空／破損の場合はサンプルデータ（2024〜2026 年の主な地震 83 件）が自動投入されます
- データをリセットしたい場合はブラウザの開発者ツールで `localStorage.clear()` を実行後、ページをリロードしてください

## 更新履歴

### v1.0.0

- 初期リリース
- 地震マイ・タイムライン（mtl）: 13 フェーズ入力 / 家族メンバー登録 / 持ち出し品チェックリスト / 印刷プレビュー / 防災行動・標準セットのプリセット / JSON バックアップ
- 災害クロノロジー（ptl）: 災害ノート管理 / 年表ビュー（カテゴリフィルタ・キーワード検索・日付グルーピング・カテゴリ統計）/ CSV・Markdown 出力 / CSV インポート / イベント編集 / JSON バックアップ
- サンプルデータ 83 件（2024.1〜2026.7 の主な地震、令和 8 年熊本地震を含む）
- GitHub Pages への自動デプロイ（GitHub Actions）

## ライセンス

MIT License
