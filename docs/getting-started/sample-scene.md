---
title: サンプルシーン
sidebar_position: 5
description: 付属のサンプルシーン（照明システムなし・照明システムあり）の内容と開き方、同梱ライトマップについて
---

import { links } from '@site/src/links';

# サンプルシーン

スピーカーの配置や Inspector 設定の参考として使える、展示室のサンプルシーンを同梱しています（初期設定では視界エフェクトがオンになっています）。
実際の動作と演出は、<a href={links.world} target="_blank" rel="noopener noreferrer">公開ワールド</a>で確認できます。

:::warning 開く前の前提

サンプルシーンを開くには、**AudioLink・LTCGI・VRC Light Volumes の 3 つをすべて導入**しておく必要があります（[外部依存パッケージ](./requirements.md#外部依存パッケージ)）。不足していると一部 Prefab が Missing になります。

:::

## シーン一覧

いずれも Project ウィンドウの `Assets/Audiorium/Samples/Scenes/` にあります。導入している動画プレイヤーの名前が付いたシーンを開いてください（未導入側のシーンは Missing Prefab になります）。

| 構成 | 動画プレイヤー | シーンファイル | 同梱パッケージ |
| --- | --- | --- | --- |
| 照明システムなし | YamaPlayer | `AudioriumNoLighting_YamaPlayer.unity` | Audiorium（本体） |
| 照明システムなし | VizVid | `AudioriumNoLighting_VizVid.unity` | Audiorium（本体） |
| 照明システムあり | YamaPlayer | `Audiorium_YamaPlayer.unity` | AudioriumLightingSystem（照明システム） |
| 照明システムあり | VizVid | `Audiorium_VizVid.unity` | AudioriumLightingSystem（照明システム） |

## ライトマップ

サンプルシーンのライトマップは [Hikari Lightmapper](https://doc.suzufactory.com/Hikari/) でベイクしています。
ベイク済みのライトマップを同梱しているため、シーンを変更せずに使う場合、Hikari Lightmapper の導入は不要です。

ライトや配置を変更した場合は、再ベイクが必要です。
同梱時の見た目に近づけるには、Hikari Lightmapper の .unitypackage 版を使用してください（Unity 標準のライトマッパーでは、明るさや質感が変わることがあります）。

{/* 画像を戻す場所：![Project ウィンドウのサンプルシーン](/img/sample/scenes.png)。配布物ができてから撮る */}
