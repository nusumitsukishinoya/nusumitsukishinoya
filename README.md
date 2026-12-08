# 「盗月」窃月瓷坊

景徳鎮の伝統工芸 × 東方Project のオリジナル陶磁器グッズ制作サークルの公式ウェブサイト。

公開URL：https://nusumitsukishinoya.github.io/nusumitsukishinoya/

## 多言語対応
日本語（ルート）／简体中文（`zh-cn/`）／繁體中文（`zh-tw/`）／English（`en/`）／한국어（`ko/`）の5言語。
- 各ページ右上の🌐ボタンで切り替え。選んだ言語はブラウザに記憶されます。
- 日本語ページを初めて開いたときだけ、ブラウザの言語 → 判断できなければIPの国（geojs.io）で自動的に言語ページへ移動します。
  他言語ページのURLを直接開いた場合は移動しません。
- 各言語ページはビルド時に日本語ページから自動生成しています（日本語ページだけ直接編集すると他言語とずれるので注意）。

## ページ構成
- `index.html` … ホーム（次のイベント・お知らせ・工芸・ミニ皿・活動の歩み・購入/SNS）
- `syoukai.html` … 工芸紹介
- `news.html` … ニュース＋活動の歩み
- `about.html` … 私たちについて（活動内容・景徳鎮・技術監修・メンバー）
- `lineup.html` … ラインナップ（陶磁器グッズ全点・BOOTHリンク）
- `odermade.html` … オーダーメイド相談
- `home.html` … 旧URL用（index.html へ自動で移動）

## ファイル
- `assets/site.css` … 全ページ共通のデザイン
- `assets/site.js` … スマホ用メニュー・スクロール表示
- `assets/img/` … Web用に軽量化した画像（WebP）
- `nusumituki/` … 元画像（サイトでは未使用、保管用）

## 更新のしかた
お知らせを追加するときは `news.html` の `<div class="news-list">` の一番上に、
既存の `<article class="news-item">…</article>` を1つコピーして日付・タイトル・本文を書き換えてください。
トップページ（`index.html`）のお知らせ欄・「NEXT EVENT」・「活動の歩み」も同じように書き換えます。

## ローカル確認
```
python -m http.server 8000
```
ブラウザで http://localhost:8000 を開く

Copyright © 2026 盗月窃月瓷坊 All rights reserved.
