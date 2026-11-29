---
title: サンプルシーン
sidebar_position: 5
description: 付属のサンプルシーン（照明システムなし・照明システムあり）の内容と開き方、含まれない要素
---

# サンプルシーン

公開ワールドの展示室を縮小したシーンです。スピーカーの配置や Inspector 設定の参考として使えます（初期設定では視界エフェクトがオンになっています）。

| サンプルシーン | シーンファイル | 同梱パッケージ |
| --- | --- | --- |
| 照明システムなし | `AudioriumNoLighting.unity` | Audiorium（本体） |
| 照明システムあり | `Audiorium.unity` | AudioriumLightingSystem（照明システム） |

いずれも `Assets/Audiorium/Showroom/Scenes/` にあります。

## 開く

:::warning サンプルシーンを開く前の注意

AudioLink・LTCGI・VRC Light Volumes の 3 つを導入してから開いてください（[外部依存パッケージ](./requirements.md#外部依存パッケージ)）。不足していると一部 Prefab が Missing になります。

:::

{/* 画像を戻す場所：![Project ウィンドウのサンプルシーン](/img/sample/scenes.png)。配布物ができてから撮る */}

## 動画プレイヤーを配置する

:::warning 動画プレイヤーの配置と接続が必要です

サンプルシーンには動画プレイヤーが含まれていません。以下に沿って配置・接続することで動作します。

:::

1. 動画プレイヤーの Prefab を Hierarchy へドラッグし、Transform を次の値に設定します（Rotation はすべて 0）。

   | 動画プレイヤー | Prefab | Position | Scale |
   | --- | --- | --- | --- |
   | YamaPlayer | `YamaPlayer.prefab` | X 0、Y 3.135、Z 7.28 | 2.88 |
   | VizVid | `VVMW (On-Screen Controls).prefab` | X 0、Y -0.105、Z 7.28 | 2.16 |

2. Hierarchy で `AudioriumSetup` を選択し、Inspector の「動画プレイヤー」欄へ動画プレイヤーをドラッグします（スピーカーとコンソールの配置はそのまま維持されます）。

視界エフェクトや照明を音に連動させるには「外部設定」で「AudioLink」をオンにします。動画の光を壁や床に映す場合は [LTCGI に接続](../setup/external.md#ltcgi) してください。

## サンプルシーンに含まれない要素

公開ワールドにある以下の要素は、サンプルシーンには含まれていません。

- 入口の通路からアトリウムまでの空間
- QvPen
- 入退室ボード
- エリア切り替えの表示
- 各種効果音（コンソールの効果音を除く）
- 設計図の字幕と、部屋の残響を再現するギミック
