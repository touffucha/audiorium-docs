---
sidebar_label: ワールドから削除する
title: ワールドから削除する
sidebar_position: 2
description: Audiorium をワールドから取り外す手順と、一時的に無効化する方法
---

# ワールドから削除する

Audiorium をワールドから外すには、**① Scene から完全に取り外す** 方法と、**② 配置や設定を残したまま一時的に無効化する** 方法の 2 通りがあります。どちらの場合も、動画プレイヤーの音源設定は接続前の状態へ戻ります。

## Scene から取り外す

Hierarchy で `AudioriumSetup` を削除します（Ctrl+Z で元に戻せます）。

![Hierarchy の AudioriumSetup](/img/setup/hierarchy.png)

- **一緒に削除されるもの**：スピーカー、コンソール、照明、入場時の警告など、`AudioriumSetup` 配下のオブジェクト（手動で中に入れたものも含む）
- **Scene に残るもの**：`AudioriumSetup` の外にあるオブジェクト、および外部設定で配置された AudioLink・LTCGI（Scene ルートにあります。不要であれば個別に削除してください）

### プロジェクトからも削除する

Scene から取り外した後、Project ウィンドウで `Assets/Audiorium` フォルダーを削除します。

## 削除せずに一時的に無効化する

| 方法 | ビルドしたワールドでの扱い |
| --- | --- |
| `AudioriumSetup` の GameObject を無効にする | 無効のまま含まれます（Audiorium は動作しません） |
| `AudioriumSetup` のタグを `EditorOnly` にする | ビルドに含まれません |
