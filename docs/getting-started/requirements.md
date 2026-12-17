---
title: 動作環境と必要なパッケージ
sidebar_position: 2
description: Audiorium の動作環境と、構成ごとの必要な外部パッケージ・未導入時の制限
---

# 動作環境と必要なパッケージ

Audiorium を導入する前に、Unity のバージョンと必要な外部パッケージを確認します。
**迷った場合は、お使いの動画プレイヤー（YamaPlayer か VizVid）に加えて、AudioLink・LTCGI・VRC Light Volumes の 3 つをすべて入れておくと全機能とサンプルシーンがそのまま使えます。**

## 動作環境

| 項目 | 動作確認済みバージョン |
| --- | --- |
| Unity | 2022.3.22f1 |
| VRChat SDK - Worlds | 3.10.7 |
| プラットフォーム | PC（Windows）専用（Quest / Android 非対応） |

## 外部依存パッケージ

次のパッケージは Audiorium に同梱されていません。各作者の配布先から入手し、それぞれの規約に従ってご利用ください。Audiorium についてのお問い合わせは、各作者ではなく当ショップへお願いいたします。

| パッケージ | 動作確認済み | 本体のみ | 照明システムあり | サンプルシーン | 入手先 |
| --- | --- | --- | --- | --- | --- |
| **動画プレイヤー** | どちらか 1 つ | 必須 | 必須 | 必須 | |
| └ YamaPlayer | 1.5.22 | | | | [BOOTH](https://booth.pm/ja/items/4768863) |
| └ VizVid | 1.8.3 | | | | [BOOTH](https://booth.pm/ja/items/5056077) |
| AudioLink | 3.1.2 | 必須（※） | 必須 | 必須 | [GitHub](https://github.com/llealloo/audiolink) |
| LTCGI | 1.7.4 | 任意 | 必須 | 必須 | [GitHub](https://github.com/PiMaker/ltcgi#download) |
| VRC Light Volumes | 3.0.1 | LTCGI 使用時は必須 | 必須 | 必須 | [GitHub](https://github.com/REDSIM/VRCLightVolumes) |

※ AudioLink が未導入でも、スピーカー・Sound Mode・Speaker EQ の基本機能は動作します。

### 未導入時の制限

:::warning 未導入時に動作が停止するパッケージ

- **YamaPlayer・VizVid**：どちらも未導入だと Audiorium は動作しません。
- **VRC Light Volumes（LTCGI と併用する場合）**：LTCGI 1.7.4 がコンパイルエラーになり、Audiorium も動作しません。サンプルシーンの一部 Prefab も Missing になります。

:::

| 未導入のパッケージ | 使えなくなる機能 |
| --- | --- |
| AudioLink | 視界エフェクト（Effects タブ全体）、Speaker EQ のスペクトル表示、照明システムの音連動 |
| LTCGI | 動画スクリーンの光を壁・床に映す表現、Effects タブの LTCGI 項目 |
| VRC Light Volumes（単独） | 照明システムの光を壁・床・アバターに反映する連動 |

※ LTCGI と VRC Light Volumes の光を壁や床に映すには対応シェーダーが必要です（設定：[トラブルシューティング](../help/troubleshooting.md#ltcgi-や-vrc-light-volumes-の光がワールドの壁や床に映らない)）。

パッケージが揃ったら、[インストール](./install.md) へ進みます。
