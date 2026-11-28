# HaNas

React と Vite で構築された、ブラウザベースの多言語ファイルマネージャーです。

**Language:** [English](README.md) | [한국어](README.ko.md)

## 主な機能

- ログインとアカウント登録
- フォルダー移動と現在位置の表示
- ファイルおよびフォルダーのアップロード、ドラッグ＆ドロップ対応
- コピー、切り取り、貼り付け、名前変更、削除、複数選択
- ゴミ箱からの復元と完全削除
- 共有リンクの作成と削除
- 画像、PDF、動画、音声のブラウザー内プレビュー
- ファイルのダウンロードと項目情報の表示
- 英語、韓国語、日本語のインターフェース
- ブラウザーの言語を自動検出し、選択した言語を保存
- デスクトップとモバイルに対応したレスポンシブ画面

## 必要環境

- Node.js 18 以上
- npm
- 互換性のある HaNas バックエンド API

## はじめに

依存パッケージをインストールします。

```bash
npm install
```

開発サーバーを起動します。

```bash
npm run dev
```

アプリケーションのアドレスは `http://localhost:3000`です。

開発モードでは、`/api` リクエストが Vite プロキシ経由で `http://localhost:8080` に送信されます。別のバックエンドを使用する場合は、`vite.config.js` の `BACKEND_URL` を変更してください。

## 本番環境の設定

`public/config.js`でバックエンド URL を設定します。

```js
window.APP_CONFIG = {
  BACKEND_URL: 'http://127.0.0.1:80'
}
```

本番ビルドを作成します。

```bash
npm run build
```

ビルド結果をプレビューします。

```bash
npm run preview
```

## プロジェクト構成

```text
public/
  config.js              本番バックエンド設定
  icon.ico
  apple-touch-icon.png
src/
  App.jsx                ルーティングとアプリケーションプロバイダー
  components/            ログイン、ファイル管理、プレビュー、アカウント UI
  context/               認証と国際化の状態
  locales/               英語、韓国語、日本語の翻訳
  utils/api.js           バックエンド API クライアント
vite.config.js           開発サーバーと API プロキシ
```

## バックエンド API

フロントエンドはセッション Cookie 認証と次の API を使用します。

- 認証: `/login`, `/register`, `/logout`, `/me`, `/delete-account`
- ファイルとフォルダー: `/node/:id`, `/upload`, `/rename`, `/move`, `/copy`
- プレビューとダウンロード: `/file/:id`, `/thumbnail/:id`
- ゴミ箱: `/trash`, `/trash/in`, `/trash/restore/:id`, `/trash/info/:id`, `/delete`
- 共有: `/share/create`, `/share/delete`

API とフロントエンドでは互換性のあるオリジンを使用するか、CORS と Cookie を適切に設定してください。
