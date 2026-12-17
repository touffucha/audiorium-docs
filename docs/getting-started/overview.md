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
import heroShowroomWide from '@site/static/img/overview/hero-showroom-wide.webp';

<div className="overview-hero">
  <div className="overview-hero__stage">
    <img className="overview-hero__photo" src={heroShowroom} srcSet={`${heroShowroom} 2016w, ${heroShowroomWide} 3360w`} sizes="100vw" alt="公開ワールドの展示室。青い映像を映したスクリーンの手前にコンソールがあり、照明システムのビームが左右から交差している" width="2016" height="882" />
    <div className="overview-hero__text">
      <h1 className="overview-hero__title"><span className="overview-hero__kind">音響・演出コンソール</span>{' '}<span className="overview-hero__name">Audiorium</span></h1>
      <div className="overview-hero__lead">

  Audiorium は音響・照明・シェーダーによる視界エフェクトを自由に操作できるコンソールです。

  いつもの動画視聴、音楽鑑賞を一段上の体験に引き上げます。

      </div>
    </div>
  </div>
  <nav className="overview-entries" aria-label="最初に読むページ">
    <Link className="entry-tab" to="/docs/getting-started/requirements"><span className="entry-tab__name">はじめる</span><span className="entry-tab__note">動作環境と導入手順</span></Link>
    <Link className="entry-tab" to="/docs/console/operation"><span className="entry-tab__name">コンソールの操作</span><span className="entry-tab__note">来訪者が触る画面</span></Link>
    <a className="entry-tab entry-tab--external" href={links.world} target="_blank" rel="noopener noreferrer"><span className="entry-tab__name">公開ワールドで試す<svg className="entry-tab__external" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 6.5 9.5M11 10.5V13H3V5h2.5" /></svg></span><span className="entry-tab__note">VRChat でコンソールを操作</span></a>
  </nav>
</div>

## コンソールと Inspector

Audiorium は、ワールド内で来訪者が触る **コンソール** と、Unity でワールド制作者が設定する **Inspector** の 2 つで構成されます。

<div className="overview-pair">

<Figure label="コンソール" note="来訪者が操作">

![コンソールの Sound Mode タブ](/img/console/sound.webp#full)

ワールド内で音の響き・EQ・照明・視界エフェクトを操作する画面です。詳細は [コンソールの操作](../console/operation.md) を参照してください。

</Figure>

<Figure label="Inspector" note="制作者が設定">

![AudioriumSetup の Inspector 全体](/img/setup/inspector-map.png#full)

Unity でワールドに合わせて設定する画面です。初期設定のままでも動作し、必要な項目だけ調整できます（[セットアップ](../setup/video-player.md)）。

</Figure>

</div>

- **表示言語**：Inspector の「Language」で切り替えます（English・日本語・简体中文・한국어）。Scene 上のコンソールも連動して切り替わり、VRChat 内では各来訪者の言語設定に合わせて表示されます。

## 主な機能

| 機能 | 詳細 |
| --- | --- |
| 動画の音を前方・側方・後方・上方のスピーカーから鳴らす | [スピーカー](../setup/speakers.md) |
| 音の響きをプリセットで切り替える | [Sound Mode](../setup/sound-mode.md) |
| スピーカーごとに EQ・Reverb・音量を調整する | [コンソールの操作](../console/operation.md#speaker-eq) |
| コンソールの配色と台を選択する | [Audiorium コンソール](../setup/console.md) |
| ビームライトの色・動き・速さや照明演出を操作する（照明システムが必要） | [照明システム](../setup/lights.md) |
| 音に連動する視界エフェクトを切り替える | [視界エフェクト](../setup/visual-effects.md) |
| コンソールを操作できる来訪者を限定する | [詳細](../setup/advanced.md#操作権限) |
| LuraSwitch2 など外部スイッチから操作する | [LuraSwitch2 などから操作する](../setup/switches.md) |
