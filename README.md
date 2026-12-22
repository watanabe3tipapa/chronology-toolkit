# chronology-toolkit

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![LP](https://img.shields.io/badge/LP-GitHub%20Pages-6c8cff.svg)

このリポジトリは、地震に備える個人用ツール（mtl）と、災害を時系列で記録・整理する調査用ツール（ptl）、災害情報をまとめるダッシュボード試作（dash）の 3 つの Web アプリを収録します。
**防災クロノロジー・ツールキット** はフレームワークを使わない Vanilla JS で動作し、ブラウザだけで完結します。

> **📄 ランディングページ**: [https://watanabe3tipapa.github.io/chronology-toolkit/](https://watanabe3tipapa.github.io/chronology-toolkit/)
> ユーザーは 2 つのツールをブラウザで直接利用します。
> 英語版は末尾の [README (English)](#readme-english) を参照してください。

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

- 🏠 **地震マイ・タイムライン (mtl)** — ユーザーは 13 フェーズで家族の防災行動を時系列に整理し、担当者を割り当て、持ち出し品をチェックし、1 枚紙に印刷します
- 📋 **災害クロノロジー (ptl)** — ユーザーは実際の災害を年表化します（サンプルデータ 188 件・5 ノートを同梱します）。カテゴリで絞り込み、キーワードで検索し、CSV/Markdown を出力し、CSV を読み込みます
- 💾 **データ保全** — ユーザーは JSON でバックアップを保存し、復元し、端末間でデータを移行します
- 🧩 **フレームワーク不使用** — 両ツールは Vanilla HTML/CSS/JS のみで動作します。サーバもビルドも依存関係も用意しません
- 📡 **災害ダッシュボード（試作） (dash)** — ユーザーは災害ごとの公式情報と X・YouTube への原文リンクを時系列とカテゴリ別件数で確認します
- 🌐 **GitHub Pages で自動公開** — ユーザーが main へ push すると `deploy.yml` が起動し、即座に公開します

## 収録ツール

> 両ツールとも日本語 UI に限定し、SPA 形式で動作します。ブラウザが入力データを `localStorage` に保存します。

| ツール | 内容 | 主な機能 |
| :--- | :--- | :--- |
| [mtl/](mtl/) | 地震マイ・タイムライン — ユーザーは発災直後からの行動計画を作成します | 13 フェーズを入力し、家族メンバーを登録して担当者を割り当て、防災行動プリセットと持ち出し品の標準セットを使い、印刷プレビューを表示し、JSON バックアップを保存します |
| [ptl/](ptl/) | 災害クロノロジー — ユーザーは実際の災害を時系列で整理します | 災害ノートを管理し、カテゴリ 10 種（地震情報〜その他）で分類し、年表を表示してカテゴリで絞り込み、キーワードで検索し、日付ごとにまとめ、カテゴリ別の件数を表示し、CSV/Markdown を出力し、CSV を読み込み、イベントを編集し、JSON バックアップを保存します |
| [dash/](dash/) | 災害ダッシュボード（試作） — ユーザーは災害ごとの情報を1画面にまとめます | 災害を選択し、カテゴリ別件数と時系列を確認し、公式情報の原文と X・YouTube の原文リンクを開きます。本ダッシュボードは投稿本文や動画を転載せず、リンクのみを表示します |

## 始め方

ユーザーはサーバもビルドもインストールも用意しません。ブラウザで開くだけで利用を開始します。

- **GitHub Pages で利用**: [ランディングページ](https://watanabe3tipapa.github.io/chronology-toolkit/) を開きます
- **ローカルで確認**:

```bash
python3 -m http.server 8000    # このリポジトリのルートで実行します
open http://localhost:8000     # ブラウザで開きます
```

## プロジェクト構成

```
.
├── index.html                 # ポータル（ユーザーはここから 2 ツールへ移動します）
├── mtl/                       # 地震マイ・タイムライン
│   ├── index.html
│   ├── style.css
│   └── app.js
├── ptl/                       # 災害クロノロジー
│   ├── index.html
│   ├── style.css
│   └── app.js
├── dash/                      # 災害ダッシュボード（試作）
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── data/                  # 災害ごとの集約データ（JSON）
├── PLAN.md                    # 非公開の開発メモ（リポジトリに含めますが、Pages には公開しません）
├── DEV-MEMO.md                # 非公開の開発メモ（リポジトリに含めますが、Pages には公開しません）
├── README.md                  # 本ドキュメント（リポジトリに含めますが、Pages には公開しません）
└── .github/workflows/
    └── deploy.yml             # GitHub Pages への自動デプロイ（GitHub Actions が実行します）
```

## 開発コマンド

```bash
node -c mtl/app.js             # mtl の構文をチェックします
node -c ptl/app.js             # ptl の構文をチェックします
python3 -m http.server 8000    # ローカル確認用サーバを起動します
```

ユーザーが更新内容を公開するときは main へ push します（`.github/workflows/deploy.yml` が自動デプロイを実行します）。

## ランディングページ

GitHub Pages で公開しています。ユーザーが main へ push すると `deploy.yml` が起動し、`index.html` / `mtl/` / `ptl/` / `dash/` のみを Pages にアップロードします（メモ類は公開しません）。

- **ポータル**: [https://watanabe3tipapa.github.io/chronology-toolkit/](https://watanabe3tipapa.github.io/chronology-toolkit/)
- **地震マイ・タイムライン**: [https://watanabe3tipapa.github.io/chronology-toolkit/mtl/](https://watanabe3tipapa.github.io/chronology-toolkit/mtl/)
- **災害クロノロジー**: [https://watanabe3tipapa.github.io/chronology-toolkit/ptl/](https://watanabe3tipapa.github.io/chronology-toolkit/ptl/)
- **災害ダッシュボード（試作）**: [https://watanabe3tipapa.github.io/chronology-toolkit/dash/](https://watanabe3tipapa.github.io/chronology-toolkit/dash/)

## データ保存について

- ブラウザが入力データを `localStorage` に保存します（サーバへはデータを送信しません）
- 各ブラウザ・各端末はそれぞれデータを保持します。ユーザーは別端末へ移行するとき、JSON バックアップを書き出して移行先で復元します
- ブラウザはキャッシュをクリアするとデータを保持しません。シークレットモードでもデータを保持しません
- ptl は初回アクセス時、または `localStorage` が空／破損の場合に、サンプルデータ（5 ノート・188 件）を自動投入します
- データをリセットするときは、ユーザーがブラウザの開発者ツールで `localStorage.clear()` を実行し、ページを再読み込みします

## 更新履歴

### v1.0.0

- 開発者は初期リリースを公開しました
- 地震マイ・タイムライン（mtl）: ユーザーは 13 フェーズを入力し、家族メンバーを登録し、持ち出し品をチェックリストで管理し、印刷プレビューを表示し、防災行動プリセットと標準セットを使い、JSON バックアップを保存します
- 災害クロノロジー（ptl）: ユーザーは災害ノートを管理し、年表を表示してカテゴリで絞り込み、キーワードで検索し、日付ごとにまとめ、カテゴリ別の件数を表示し、CSV/Markdown を出力し、CSV を読み込み、イベントを編集し、JSON バックアップを保存します
- 開発者はサンプルデータ 83 件を収録しました（2024.1〜2026.7 の主な地震、令和 8 年熊本地震を含みます）
- 開発者はサンプルデータを拡充しました（東日本大震災・平成 28 年熊本地震・令和元年台風 19 号・平成 30 年西日本豪雨の 4 ノート 105 件を追加し、合計 188 件・5 ノートにしました）
- 開発者は GitHub Actions で GitHub Pages への自動デプロイを設定しました

## ライセンス

MIT License

問題や提案がある場合は、リポジトリの Issue をご利用ください。

---

## README (English)

# chronology-toolkit

This repository contains three web applications: **mtl**, a personal earthquake my-timeline tool; **ptl**, a research tool that organizes actual disasters into chronological records; and **dash**, a prototype dashboard that summarizes disaster information. The toolkit runs entirely in the browser with vanilla HTML/CSS/JS and uses no framework.

> **📄 Landing page**: [https://watanabe3tipapa.github.io/chronology-toolkit/](https://watanabe3tipapa.github.io/chronology-toolkit/)
> Users open this page and use both tools directly in the browser.
> Read the Japanese version at the top of this file.

### Highlights

- 🏠 **Earthquake My Timeline (mtl)** — Users organize family disaster actions across 13 phases, assign owners, check go-bag items, and print a one-page sheet
- 📋 **Disaster Chronology (ptl)** — Users convert real disasters into timelines, filter records by category, search by keyword, export CSV/Markdown, and import CSV. The toolkit includes 188 sample events in 5 notes
- 💾 **Data portability** — Users back up data to JSON, restore backups, and move data between devices
- 🧩 **No framework** — Both tools run on vanilla HTML/CSS/JS only. Users prepare no server, no build step, and no dependencies
- 📡 **Disaster Dashboard (prototype) (dash)** — Users review official information and original-post links to X and YouTube for each disaster as a timeline with per-category counts
- 🌐 **Automatic publishing on GitHub Pages** — When users push to `main`, `deploy.yml` runs and publishes the site immediately

### Tools in this repository

> Both tools limit the UI to Japanese and run as single-page applications. The browser stores user input in `localStorage`.

| Tool | Purpose | Main features |
| :--- | :--- | :--- |
| [mtl/](mtl/) | Earthquake My Timeline — Users build an action plan for the minutes and hours after a major earthquake | Users enter actions in 13 phases, register family members, assign owners, add preset actions and a preset go-bag set, preview a printable sheet, and save JSON backups |
| [ptl/](ptl/) | Disaster Chronology — Users organize real disasters as timelines | Users manage disaster notes, classify events into 10 categories (earthquake information through other), display timelines, filter by category, search by keyword, group events by date, show per-category counts, export CSV/Markdown, import CSV, edit events, and save JSON backups |
| [dash/](dash/) | Disaster Dashboard (prototype) — Users summarize disaster information on one page | Users select a disaster, review per-category counts and the timeline, and open official sources and original X posts and YouTube videos through links. The dashboard shows links only and never republishes post text or video content |

### Getting started

Users prepare no server, no build step, and no installation. Users just open the pages in a browser.

- **Use GitHub Pages**: Open the [landing page](https://watanabe3tipapa.github.io/chronology-toolkit/)
- **Run locally**:

```bash
python3 -m http.server 8000    # Run this command at the repository root
open http://localhost:8000     # Open the URL in a browser
```

### Project structure

```
.
├── index.html                 # Portal (Users start here and open both tools)
├── mtl/                       # Earthquake My Timeline
│   ├── index.html
│   ├── style.css
│   └── app.js
├── ptl/                       # Disaster Chronology
│   ├── index.html
│   ├── style.css
│   └── app.js
├── dash/                      # Disaster Dashboard (prototype)
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── data/                  # Aggregated disaster data (JSON)
├── PLAN.md                    # Private development memo (the repository keeps this file; Pages never publishes it)
├── DEV-MEMO.md                # Private development memo (the repository keeps this file; Pages never publishes it)
├── README.md                  # This document (the repository keeps this file; Pages never publishes it)
└── .github/workflows/
    └── deploy.yml             # GitHub Pages automatic deployment (GitHub Actions runs this workflow)
```

### Development commands

```bash
node -c mtl/app.js             # Check mtl syntax
node -c ptl/app.js             # Check ptl syntax
python3 -m http.server 8000    # Start a local test server
```

When users push updates to `main`, `.github/workflows/deploy.yml` deploys the site automatically.

### Landing page

GitHub Pages hosts the public site. When users push to `main`, `deploy.yml` runs and uploads only `index.html`, `mtl/`, `ptl/`, and `dash/` to Pages (the workflow never publishes memo files).

- **Portal**: [https://watanabe3tipapa.github.io/chronology-toolkit/](https://watanabe3tipapa.github.io/chronology-toolkit/)
- **Earthquake My Timeline**: [https://watanabe3tipapa.github.io/chronology-toolkit/mtl/](https://watanabe3tipapa.github.io/chronology-toolkit/mtl/)
- **Disaster Chronology**: [https://watanabe3tipapa.github.io/chronology-toolkit/ptl/](https://watanabe3tipapa.github.io/chronology-toolkit/ptl/)
- **Disaster Dashboard (prototype)**: [https://watanabe3tipapa.github.io/chronology-toolkit/dash/](https://watanabe3tipapa.github.io/chronology-toolkit/dash/)

### Data storage

- The browser stores input data in `localStorage`. The tools send no data to a server
- Each browser and each device keeps its own data. When users move to another device, they export a JSON backup and restore it on the new device
- The browser retains no data after users clear the cache or use private browsing mode
- ptl inserts sample data (5 notes, 188 events) on first access or when `localStorage` holds no data or holds corrupted data
- To reset data, users run `localStorage.clear()` in the browser developer tools and reload the page

### Changelog

#### v1.0.0

- The developer published the initial release
- Earthquake My Timeline (mtl): Users enter actions in 13 phases, register family members, manage go-bag items in a checklist, preview a printable sheet, add preset actions and a preset go-bag set, and save JSON backups
- Disaster Chronology (ptl): Users manage disaster notes, display timelines, filter by category, search by keyword, group events by date, show per-category counts, export CSV/Markdown, import CSV, edit events, and save JSON backups
- The developer included 83 sample events (major earthquakes from January 2024 to July 2026, including the 2026 Kumamoto earthquake)
- The developer expanded the sample dataset (added 4 notes with 105 events covering the 2011 Tohoku earthquake and Fukushima accident, the 2016 Kumamoto earthquake, Typhoon Hagibis in 2019, and the 2018 Western Japan floods; the dataset now totals 188 events in 5 notes)
- The developer configured GitHub Actions to deploy the site to GitHub Pages automatically

### License

MIT License
