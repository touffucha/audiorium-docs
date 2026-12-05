---
title: 概要
sidebar_position: 1
description: Audiorium の概要と主な機能
---

# 概要

Audiorium は、VRChat のワールドに配置する音響・演出コンソールです。
動画プレイヤーの音を、ワールドのスピーカーから鳴らします。
ユーザーは、ワールド内のコンソールで音の響き・照明・視界エフェクトを操作します。

購入前に、[公開ワールド](https://vrchat.com/home/launch?worldId=wrld_3b124d05-d1c4-4ae3-a216-0b58c5f82ab9)で操作を試せます。

## コンソールと Inspector

![コンソール](/img/console/sound.webp "full")

ユーザーがワールド内で操作するコンソールです。詳細は [コンソールの操作](../console/operation.md) を参照してください。

![AudioriumSetup の Inspector。スピーカーセクションを開いた状態](/img/setup/speakers.png "full")

ワールド制作者が Unity で使う、`AudioriumSetup` の Inspector です。設定手順は [セットアップ](../setup/video-player.md) を参照してください。

- **表示言語**：Inspector の Language で切り替えます（English・日本語・简体中文・한국어）。切り替えると、Scene 上のコンソールの表示言語も連動して変わります（VRChat 内では、各ユーザーの言語設定に合わせて表示されます）。

## 主な機能

| 機能 | 詳細 |
| --- | --- |
| 動画の音を前方・側方・後方・上方のスピーカーから鳴らす | [スピーカー](../setup/speakers.md) |
| 音の響きをプリセットで切り替える | [Sound Mode](../setup/sound-mode.md) |
| スピーカーごとに EQ・Reverb・音量を調整する | [コンソールの操作](../console/operation.md#speaker-eq) |
| コンソールの配色と台を選択する | [Audiorium コンソール](../setup/console.md) |
| ムービングライトの色と動きを操作する（照明システムが必要） | [照明システム](../setup/lights.md) |
| 音に連動する視界エフェクトを切り替える | [視界エフェクト](../setup/visual-effects.md) |
| コンソールを操作できるユーザーを限定する | [詳細](../setup/advanced.md#操作権限) |
