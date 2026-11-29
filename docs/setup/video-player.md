---
title: 動画プレイヤー
sidebar_position: 2
description: AudioriumSetup の Inspector の「動画プレイヤー」セクション。配置、接続、差し替え、移動
---

# 動画プレイヤー

`AudioriumSetup` の Inspector の「動画プレイヤー」セクションで、接続する動画プレイヤーと配置基準のスクリーンを設定します。対応プレイヤーとバージョンは [動作環境と必要なパッケージ](../getting-started/requirements.md#外部依存パッケージ) を参照してください。

![動画プレイヤーセクション](/img/setup/player.png)

| 項目 | 内容 |
| --- | --- |
| 動画プレイヤー | Hierarchy から動画プレイヤーをドラッグして接続します |
| スクリーン | スピーカー配置の基準にする画面。プレイヤー接続時に自動選択されます（未接続時は非表示） |

## 動画プレイヤーを配置する

:::warning 動画プレイヤーの配置順の注意

動画プレイヤーは **Audiorium に接続する前に**配置し、位置と向きを決めておきます。スピーカーとコンソールは接続時のスクリーンを基準に配置されます。

:::

VCC で追加した後、Hierarchy の右クリックメニュー（またはメニューの **GameObject**）から配置します。

| 動画プレイヤー | メニュー |
| --- | --- |
| YamaPlayer | **YamaPlayer › Main (With screen and UI)** |
| VizVid | **VizVid › Video Player (On-Screen Controls)** |

続けて [Audiorium を配置して接続します](../getting-started/quick-start.md#audiorium-を配置する)。

## 別の動画プレイヤーに差し替える

同じ Scene 内にある別の対応動画プレイヤー（YamaPlayer / VizVid）を「動画プレイヤー」欄へドラッグします。YamaPlayer と VizVid 間の差し替えも可能です。スピーカー・コンソール・視聴位置は現在位置のまま維持されるため、離れたプレイヤーへ差し替えた場合は `AudioriumSetup` も移動し、[外部設定](./external.md) を確認してください。

## スクリーンを変更する

動画プレイヤーにスクリーンが複数ある場合は、基準にしたいスクリーンの GameObject（Mesh Renderer）を「スクリーン」欄へドラッグします。

## 動画プレイヤーを移動した場合

スピーカー・コンソール・視聴位置もまとめて移動するには、`AudioriumSetup` も同じ距離だけ移動してください。

## 動画プレイヤーが複数あるワールド

Audiorium は 1 つの Scene に 1 つ（接続できるプレイヤーは 1 台）までです。未接続のプレイヤーは通常どおり再生されます。接続先を変える場合は、2 つ目を配置せず [別の動画プレイヤーに差し替える](#別の動画プレイヤーに差し替える) を使用してください。
