---
title: 概要
sidebar_position: 1
description: Audiorium の概要と主な機能
hide_title: true
hide_table_of_contents: true
---

import Link from '@docusaurus/Link';
import { links } from '@site/src/links';
import heroShowroom from '@site/static/img/overview/hero-showroom.webp';

<div className="overview-hero">
  <img className="overview-hero__photo" src={heroShowroom} alt="サンプルシーンの展示室。スクリーンの手前にコンソールが置かれている" width="1008" height="441" />
  <p className="overview-hero__label">AUDIO / VISUAL CONTROL</p>
  <h1 className="overview-hero__title"><span className="overview-hero__kind">音響・演出コンソール</span>{' '}<span className="overview-hero__name">Audiorium</span></h1>
  <div className="overview-hero__lead">

  Audiorium は音響・照明・シェーダーによる視界エフェクトを自由に操作できるコンソールです。

  いつもの動画視聴、音楽鑑賞を一段上の体験に引き上げます。

  </div>
  <nav className="overview-entries" aria-label="最初に読むページ">
    <Link className="entry-tab" to="/docs/getting-started/requirements"><span className="entry-tab__name">はじめる</span><span className="entry-tab__note">動作環境と導入手順</span></Link>
    <Link className="entry-tab" to="/docs/console/operation"><span className="entry-tab__name">コンソールの操作</span><span className="entry-tab__note">ユーザーが触る画面</span></Link>
    <a className="entry-tab" href={links.world} target="_blank" rel="noopener noreferrer"><span className="entry-tab__name">公開ワールドで試す</span><span className="entry-tab__note">VRChat で動作を確認</span></a>
  </nav>
</div>

## コンソールと Inspector

<div className="overview-pair">

<Figure label="コンソール" note="ユーザーが操作">

![コンソールの Sound Mode タブ](/img/console/sound.webp#full)

ワールド内で音の響きや演出を操作する画面です。詳細は [コンソールの操作](../console/operation.md) を参照してください。

</Figure>

<Figure label="Inspector" note="制作者が設定">

![AudioriumSetup の Inspector 全体](/img/setup/inspector-map.png#full)

Unity でワールドに合わせて設定する画面です。手順は [セットアップ](../setup/video-player.md) を参照してください。

</Figure>

</div>

- **表示言語**：Inspector の Language で切り替えます（English・日本語・简体中文・한국어）。切り替えると、Scene 上のコンソールの表示言語も連動して変わります（VRChat 内では、対応言語の範囲で各ユーザーの言語設定に合わせて表示されます）。

## 主な機能

| 機能 | 詳細 |
| --- | --- |
| 動画の音を前方・側方・後方・上方のスピーカーから鳴らす | [スピーカー](../setup/speakers.md) |
| 音の響きをプリセットで切り替える | [Sound Mode](../setup/sound-mode.md) |
| スピーカーごとに EQ・Reverb・音量を調整する | [コンソールの操作](../console/operation.md#speaker-eq) |
| コンソールの配色と台を選択する | [Audiorium コンソール](../setup/console.md) |
| ビームライトの色・動き・速さや照明演出を操作する（照明システムが必要） | [照明システム](../setup/lights.md) |
| 音に連動する視界エフェクトを切り替える | [視界エフェクト](../setup/visual-effects.md) |
| コンソールを操作できるユーザーを限定する | [詳細](../setup/advanced.md#操作権限) |
