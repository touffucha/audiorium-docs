---
sidebar_label: ワールドから削除する
title: ワールドから削除する
sidebar_position: 2
description: Audiorium をワールドから取り外す手順と、一時的に無効化する方法
---

# ワールドから削除する

## Scene から取り外す

Hierarchy で `AudioriumSetup` を削除します（Ctrl+Z で元に戻せます）。

![Hierarchy の AudioriumSetup](/img/setup/hierarchy.png)

- **一緒に削除されるオブジェクト**：スピーカー、コンソール、照明、入場時の警告など、`AudioriumSetup` 内のオブジェクト（手動で中に配置したものも含みます）
- **残るオブジェクト**：`AudioriumSetup` の外にあるオブジェクト、および外部設定で配置された AudioLink・LTCGI（Scene ルートにあります）

削除すると、動画プレイヤーは元の設定のまま再生されます。

## プロジェクトから削除する

Scene から取り外した後、Project ウィンドウで `Assets/Audiorium` フォルダーを削除します。

## 削除せずに一時的に無効化する

| 方法 | ビルドしたワールド |
| --- | --- |
| `AudioriumSetup` の GameObject を無効にする | 無効のまま含まれます（Audiorium は動作しません） |
| `AudioriumSetup` のタグを `EditorOnly` にする | 含まれません |

どちらの方法でも、動画プレイヤーは元の設定のまま再生されます。
