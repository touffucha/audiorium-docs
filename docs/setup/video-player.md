---
title: 動画プレイヤー
sidebar_position: 2
description: AudioriumSetup の Inspector の「動画プレイヤー」セクション。配置、接続、差し替え、移動
---

# 動画プレイヤー

通常の導入では、[クイックスタート](../getting-started/quick-start.md) で動画プレイヤーをドラッグして接続すれば設定は完了です。
このページでは、**別の動画プレイヤーへ差し替えたい場合**や、**スクリーン・プレイヤーが複数あるワールドでの扱い**をまとめます。

設定は Hierarchy で `AudioriumSetup` を選択し、Inspector の「動画プレイヤー」セクションから行います（対応バージョン：[動作環境と必要なパッケージ](../getting-started/requirements.md#外部依存パッケージ)）。

![動画プレイヤーセクション](/img/setup/player.png)

| Inspector の項目 | 役割 |
| --- | --- |
| **動画プレイヤー** | 接続先の動画プレイヤー（Hierarchy からドラッグ＆ドロップで接続・差し替え） |
| **スクリーン** | スピーカーとコンソール配置の基準になる画面（接続時に自動選択。未接続時は非表示） |

## 動画プレイヤーを配置する

:::warning 配置順の注意

動画プレイヤーは **Audiorium に接続する前に**配置し、位置と向きを決めておきます。スピーカーとコンソールは接続時のスクリーンを基準に配置されます。

:::

VCC で導入した後、Hierarchy の右クリックメニュー（またはメニューの **GameObject**）から配置します。

| 動画プレイヤー | 配置メニュー |
| --- | --- |
| YamaPlayer | **YamaPlayer › Main (With screen and UI)** |
| VizVid | **VizVid › Video Player (On-Screen Controls)** |

※ 動作確認済みバージョンでのメニュー名です。異なる場合は各プレイヤーのマニュアルを参照してください。配置後は [クイックスタート](../getting-started/quick-start.md#audiorium-を配置して接続する) で接続します。

## 場面ごとの設定

### 別の動画プレイヤーに差し替える

同じ Scene 内にある別の対応動画プレイヤー（YamaPlayer / VizVid）を、`AudioriumSetup` の Inspector の「動画プレイヤー」欄へドラッグします（YamaPlayer と VizVid 間の差し替えも可能です）。

- スピーカー・コンソール・視聴位置は現在位置のまま維持されます。離れた場所のプレイヤーへ差し替えた場合は、`AudioriumSetup` も移動し、[外部設定](./external.md) の接続状態を確認してください。

### スクリーンを変更する（複数スクリーンがある場合）

基準にしたいスクリーンの GameObject（Mesh Renderer）を、`AudioriumSetup` の Inspector の「スクリーン」欄へドラッグします。

### 動画プレイヤーを移動した場合

スピーカー・コンソール・視聴位置もまとめて動かすには、Hierarchy で `AudioriumSetup` を選択し、同じ距離だけ移動します。

### 動画プレイヤーが複数あるワールド

Audiorium は 1 つの Scene に 1 つ（接続できるプレイヤーは 1 台）までです。未接続のプレイヤーは通常どおり再生されます。接続先を変える場合は、2 つ目を配置せず上の手順で差し替えてください。
