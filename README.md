# Audiorium

Audiorium は、VRChat のワールドに設置する音響・演出コンソールです。このリポジトリには、購入された方向けのドキュメントサイトの原稿を置いています。

- ドキュメント: https://touffucha.github.io/audiorium-docs/
- [インストール手順](install.md)
- [更新履歴](changelog.md)

お問い合わせは、BOOTH ショップのメッセージよりお願いいたします。

## サイトの更新

`docs/` の Markdown と `src/` を編集し、`main` に push すると、GitHub Actions が GitHub Pages へ公開します。手元で確認するときは `npm ci` の後に `npm start` を実行します。

公開すると、`docs/changelog.md` の一番上のバージョンが `latest-version.json` に書き出され、購入された方の Unity の Inspector に新しいバージョンとして表示されます。更新履歴は、BOOTH の配布ファイルを差し替えた後に公開します。

本文の折れる位置は、ビルドのときに `src/remark/line-breaks.js` が決めます。段落を「。」の後で改行し、文節の切れ目（BudouX）と読点の後でだけ折れるようにします。
