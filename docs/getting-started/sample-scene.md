---
title: サンプルシーン
sidebar_position: 5
description: 付属のサンプルシーン（照明システムなし・照明システムあり）の内容と開き方、含まれない要素
---

# サンプルシーン

公開ワールドの展示室を縮小したシーンです。スピーカーの配置や Inspector 設定の参考として使えます（初期設定では視界エフェクトがオンになっています）。

| サンプルシーン | 動画プレイヤー | シーンファイル | 同梱パッケージ |
| --- | --- | --- | --- |
| 照明システムなし | YamaPlayer | `AudioriumNoLighting_YamaPlayer.unity` | Audiorium（本体） |
| 照明システムなし | VizVid | `AudioriumNoLighting_VizVid.unity` | Audiorium（本体） |
| 照明システムあり | YamaPlayer | `Audiorium_YamaPlayer.unity` | AudioriumLightingSystem（照明システム） |
| 照明システムあり | VizVid | `Audiorium_VizVid.unity` | AudioriumLightingSystem（照明システム） |

いずれも `Assets/Audiorium/Samples/Scenes/` にあります。お使いの動画プレイヤーの名前が付いたシーンを開いてください（導入していない側の動画プレイヤーのシーンは Missing Prefab で開きます）。

## 開く

:::warning サンプルシーンを開く前の注意

AudioLink・LTCGI・VRC Light Volumes の 3 つを導入してから開いてください（[外部依存パッケージ](./requirements.md#外部依存パッケージ)）。不足していると一部 Prefab が Missing になります。

:::

{/* 画像を戻す場所：![Project ウィンドウのサンプルシーン](/img/sample/scenes.png)。配布物ができてから撮る */}

## サンプルシーンに含まれない要素

公開ワールドにある以下の要素は、サンプルシーンには含まれていません。

- 入口の通路からアトリウムまでの空間
- QvPen
- 入退室ボード
- エリア切り替えの表示
- 各種効果音（コンソールの効果音を除く）
- 設計図の字幕と、部屋の残響を再現するギミック
