# AIバックエンド学習ポータル
2026-11-04：入室画面を追加し、GitHub Pagesへ公開。

## 公開
リポジトリ：https://github.com/yawalogi/ai-backend-learning-portal  
サイト：https://yawalogi.github.io/ai-backend-learning-portal/  
GitHub Actionsで `dist/` のみをPagesへ配信。既存の管理職サイトは変更しない。

## 入室ゲートについて（重要）
共通パスワードによるクライアント側の簡易ゲートです。

- **本当の認証・アクセス制限ではありません。** HTML・JS・教材ファイルはURLから取得でき、ゲートは回避できます。
- パスワードのSHA-256比較も、アクセス保護を提供しません。
- 検索エンジン向け `noindex` は除外依頼であり、URLの秘匿やアクセス制限ではありません。
- **受講者限定動画・秘密資料の保護には使わないでください。** 将来必要になる資料側のアクセス権管理は別に設計します。
- PDF／EPUBはゲートの背後に置かず、URLを知る誰でも取得できる公開配布です。

入室状態はAI版専用の `sessionStorage` キーで保持し、パスワード自体は保存しません。「退室する」で解除できます。

## 配布教材
AIと長く仕事するための、小さな入門書／受講前スタートアッププログラム  
表紙の年月：2026年11月。登録日：2026-11-04。独自の版番号は付けない。

- `dist/downloads/2026-11-04/ai-startup-book_A5.pdf`（1,383,860 bytes、A5・225ページ）  
  SHA-256: `bb9853afcdef189a70bf2fba448b707cbd2564851520ae3884a1795d211eac81`
- `dist/downloads/2026-11-04/ai-startup-book.epub`（68,190 bytes）  
  SHA-256: `7e5cd4548c3e1afb0718f2be9893d679a8f6207f15840c39dd0298e8438e4d1b`

公開直リンク（メール掲載用）：
- PDF：https://yawalogi.github.io/ai-backend-learning-portal/downloads/2026-11-04/ai-startup-book_A5.pdf
- EPUB：https://yawalogi.github.io/ai-backend-learning-portal/downloads/2026-11-04/ai-startup-book.epub

ユーザー指定のVaultフォルダから原本のままコピー。将来の差し替えは新しい日付フォルダへ置き、過去メールの直リンクを維持する。  
公開リポジトリには `dist/`、公開設定、README、`.gitignore` のみを含める。`.work` と教材原稿は含めない。

## 更新
`dist/content.js`：教材名・版・URL・容量、8テーマ、日程、実施状況。  
`lecture` / `review` の `status` と `url`、`editorialStatus` は独立管理。日付だけで実施済みにしない。  
固定ID `lesson-1`〜`lesson-8` を維持。`points` 配列は将来の復習ポイント用。  
ポイントは固定ID、画像、元スライド比率、出典、本文段落、関連先IDと理由を持つ設計。  
3カラム、本文展開、画像拡大、相互リンクの描画は講義後の追加時に実装・確認する。

## 正本
講座名：商品定義v1.0（2026-10-29）。8テーマと日程：LP原稿10_20261028.md。  
操作設計参照：management-learning-portal（識別子・公開先・動画URLは流用しない）。

## 検証
PDF全225ページをテキスト抽出。表紙・本文冒頭を画像で確認。  
EPUBのZIP、XML、全spine文書読込、参照ファイル存在を確認。本文比較の残差はリスト番号のみ。  
制作メモ・URLプレースホルダーなし。機械検査のメール・電話番号・PC絶対パス候補なし。個人情報の完全検出を保証する検査ではない。  
PC 1366px／スマホ390px幅で画面表示、上部ナビから第8回へ移動を確認。  
ローカル配置ファイルのSHA-256は上記と一致。  
検証データは `.work/verification` に保持（Git対象外）。
