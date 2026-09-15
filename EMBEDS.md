# 埋め込みの設定

ユーザー提供の公式X（H_Koda88）とGoogleフォームを設定済みです。URLを空にすると準備中表示に戻ります。

## 公式X

`lib/site-settings.ts` の `xUrl` に公式アカウントのURL、または掲載したい公開投稿のURLを設定します。アカウントはタイムライン、投稿は1件の埋め込みとして表示します。X側の状況や閲覧環境によって表示できない場合には外部リンクを表示します。

## Googleフォーム

`googleFormUrl` に `https://docs.google.com/forms/d/e/.../viewform` 形式の回答者用URLを設定します。短縮URLの場合は元のURLを使用してください。フォームの長さに応じて `googleFormHeight` を調整してください。

フォームは回答者がアクセスできる状態で公開し、実際のスマホで回答・送信を確認してください。受付開始時に `app/page.tsx` 内の個人情報の取り扱いの文章を、取得項目・利用目的・保存期間・運営窓口に合わせて更新してください。

設定後は再ビルド・サイト更新が必要です。

Google公式の案内: https://support.google.com/docs/answer/2839588
Xの公式埋め込みツール: https://publish.twitter.com/

## ページ内移動

- 想い: `/#message`
- プロフィール: `/#profile`
- 大切にしたいこと: `/#vision`
- 活動・公式X: `/#journal`
- ご意見フォーム: `/#contact`
- 個人情報の取り扱い: `/#privacy`

旧6ページはそれぞれ該当位置へ転送します。プロフィールのエピソードは `components/profile-history.tsx` で追加できます。
