---
title: サンプルシーン
sidebar_position: 5
description: 付属のサンプルシーン（照明システムなし・照明システムあり）の内容と開き方
---

# サンプルシーン

スピーカーの配置や Inspector 設定の参考として使える、展示室のサンプルシーンを同梱しています（初期設定では視界エフェクトがオンになっています）。

:::warning 開く前の前提

サンプルシーンを開くには、**AudioLink・LTCGI・VRC Light Volumes の 3 つをすべて導入**しておく必要があります（[外部依存パッケージ](./requirements.md#外部依存パッケージ)）。不足していると一部 Prefab が Missing になります。

:::

## お使いの環境に合わせてシーンを選ぶ

いずれも Project ウィンドウの `Assets/Audiorium/Samples/Scenes/` にあります。導入している動画プレイヤーの名前が付いたシーンを開いてください（未導入側のシーンは Missing Prefab になります）。

| 構成 | 動画プレイヤー | シーンファイル | 同梱パッケージ |
| --- | --- | --- | --- |
| 照明システムなし | YamaPlayer | `AudioriumNoLighting_YamaPlayer.unity` | Audiorium（本体） |
| 照明システムなし | VizVid | `AudioriumNoLighting_VizVid.unity` | Audiorium（本体） |
| 照明システムあり | YamaPlayer | `Audiorium_YamaPlayer.unity` | AudioriumLightingSystem（照明システム） |
| 照明システムあり | VizVid | `Audiorium_VizVid.unity` | AudioriumLightingSystem（照明システム） |

{/* 画像を戻す場所：![Project ウィンドウのサンプルシーン](/img/sample/scenes.png)。配布物ができてから撮る */}
