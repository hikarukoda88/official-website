# 香田ひかる オフィシャルウェブサイト

GitHub Pages向けの1枚構成サイトです。公開先は https://hikarukoda88.github.io/official-website/ です。

## 更新と公開

- mainブランチへ変更するとGitHub Actionsがビルド・公開します。
- GitHubの Settings → Pages → Source は GitHub Actions に設定します。
- `pnpm install --frozen-lockfile` で準備し、`pnpm run check` と `pnpm run build` で検証します。
- distが公開用出力です。HTMLを事前生成するため本文はJavaScriptの実行前にも読めます。

## 編集場所

- 本文: app/page.tsx、components/lp-story.tsx、components/lp-vision.tsx
- プロフィール: components/profile-history.tsx
- 配色・文字・レイアウト: app/globals.css
- X・Googleフォーム: lib/site-settings.ts（EMBEDS.md参照）
- オープニング: components/opening.tsx、public/opening-handwriting.svg

## 確認版の表示

仮原稿のラベルと検索エンジン向けnoindexを維持しています。内容確定後に、index.htmlのrobots設定とプレビュー表示を変更してください。
写真は提供資料由来です。手書き素材の出典・ライセンスはpublic/handwriting-license.txtにあります。

公開先のリポジトリ名を変える場合はvite.config.tsのbaseと、画像・文字素材のパス（/official-website/）、scripts/prerender.mjsの転送先を合わせて変更してください。
