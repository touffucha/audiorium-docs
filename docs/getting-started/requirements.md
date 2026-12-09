---
title: 動作環境と必要なパッケージ
sidebar_position: 2
description: Audiorium の動作環境と、構成ごとの必要な外部パッケージ・未導入時の制限
---

# 動作環境と必要なパッケージ

## 動作環境

| 項目 | 動作確認済みバージョン |
| --- | --- |
| Unity | 2022.3.22f1 |
| VRChat SDK - Worlds | 3.10.6 |
| プラットフォーム | PC（Windows）。Quest（Android）には対応していません |

## 外部依存パッケージ

次のパッケージは Audiorium に含まれていません。各作者の配布先から入手し、それぞれの規約に従ってご利用ください。Audiorium についてのお問い合わせは、各作者ではなく当ショップへお願いいたします。

特別な事情がない限り、お使いの動画プレイヤー（YamaPlayer か VizVid）と、AudioLink・LTCGI・VRC Light Volumes の導入をおすすめします。
構成ごとの必須・任意は、次の表のとおりです。

| パッケージ | 動作確認済み | 本体のみ | 照明システムあり | サンプルシーン | 入手先 |
| --- | --- | --- | --- | --- | --- |
| **動画プレイヤー** | どちらか 1 つ | 必須 | 必須 | 必須 |  |
| └ YamaPlayer | 1.5.19 |  |  |  | [BOOTH](https://booth.pm/ja/items/4768863) |
| └ VizVid | 1.8.3 |  |  |  | [BOOTH](https://booth.pm/ja/items/5056077) |
| AudioLink | 3.1.2 | 必須（※） | 必須 | 必須 | [GitHub](https://github.com/llealloo/audiolink) |
| LTCGI | 1.7.4 | 任意 | 必須 | 必須 | [GitHub](https://github.com/PiMaker/ltcgi#download) |
| VRC Light Volumes | 3.0.1 | LTCGI 使用時は必須 | 必須 | 必須 | [GitHub](https://github.com/REDSIM/VRCLightVolumes) |

※ AudioLink が未導入でも、スピーカー・Sound Mode・Speaker EQ の基本機能は動作します。

### 未導入時の制限

:::warning 未導入時に動作が停止するパッケージ

- **YamaPlayer・VizVid**：どちらも未導入だと Audiorium は動作しません。
- **VRC Light Volumes（LTCGI と併用する場合）**：LTCGI 1.7.4 がコンパイルエラーになり、Audiorium も動作しません。サンプルシーンの一部 Prefab も Missing になります。

:::

- **AudioLink**：視界エフェクト（BEAT・LOOK・Echo・Invert・FX Bypass と注意文）、Speaker EQ のスペクトル表示、照明システムの音連動が使えません。
- **LTCGI**：画面の光が壁や床に映らず、Effects タブに LTCGI の項目が表示されません。
- **VRC Light Volumes（単独で未導入の場合）**：照明システムの光が壁・床・アバターに反映されません。

LTCGI と VRC Light Volumes の光を壁や床に映すには対応シェーダーが必要です。設定は [トラブルシューティング](../help/troubleshooting.md#ltcgi-や-vrc-light-volumes-の光がワールドの壁や床に映らない) を参照してください。

インポート手順は [インストール](./install.md) を参照してください。
