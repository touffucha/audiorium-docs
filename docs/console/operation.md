---
title: コンソールの操作
sidebar_label: コンソールの操作
sidebar_position: 1
description: コンソールの各タブの表示条件、反映範囲、操作権限と主な機能
---

# コンソールの操作

ワールド内のコンソールは、**最大 4 つのタブ**（Sound Mode・Speaker EQ・Live・Effects）で構成されます。
上の 3 タブはワールド全体（GLOBAL）に反映され、Effects タブだけは操作した本人の画面（LOCAL）にのみ反映されます。

| タブ | 反映範囲 | 操作権限 | 表示条件 |
| --- | --- | --- | --- |
| **Sound Mode** | ワールド全体（GLOBAL） | 必要 | 常に表示 |
| **Speaker EQ** | ワールド全体（GLOBAL） | 必要 | 常に表示 |
| **Live** | ワールド全体（GLOBAL） | 必要 | 照明システムが有効 |
| **Effects** | 操作した来訪者の画面のみ（LOCAL） | 不要 | 「Effects を有効化」がオン＋AudioLink あり |

※ 操作権限は [詳細](../setup/advanced.md#操作権限) で設定します。FX Bypass・Reverb・プリセットはワールド内のスイッチからも切り替えられます（[LuraSwitch2 などから操作する](../setup/switches.md)）。

## Sound Mode

音の響きのプリセットと残響（Reverb）を切り替えます。

<AnnotatedImage>

![コンソールの Sound Mode タブ。1 PRESETS、2 Slot A–C、3 CURRENT STATE、4 REVERB](/img/console/sound.webp)

<Spot n={1} box={[62, 172, 1876, 270]} />
<Spot n={2} box={[62, 459, 1116, 182]} />
<Spot n={3} box={[1202, 459, 736, 182]} />
<Spot n={4} box={[62, 658, 1876, 341]} />

</AnnotatedImage>

<div className="spot-guide">

### PRESETS

ワールド制作者が用意した 5 つのプリセットを切り替えます。

### Slot A–C

調整した音を「保存」して呼び出せる個人枠です。呼び出すとワールド全体に反映されます。保存内容は本人だけが利用でき、次回入場時も残ります。

### CURRENT STATE

いまワールドに適用されているプリセットと残響の種類を表示します。

### REVERB

<CropImage crop={[20, 648, 960, 360]}>

![REVERB の種類のボタンとグラフ](/img/console/sound.webp)

</CropImage>

残響の種類を選びます（Room・Hall・Cathedral の順に長く響き、Off で残響なし）。下のグラフは残響の大きさと長さを表します。

<CropImage crop={[985, 648, 960, 360]}>

![REVERB のスライダー](/img/console/sound.webp)

</CropImage>

各スライダーで残響の量や長さを調整します。項目の意味は Inspector の [Volume・EQ・Reverb](../setup/sound-mode.md#volumeeqreverb) と同じです。

</div>

## Speaker EQ

スピーカーごとに音質・音量・残響を調整します。

<AnnotatedImage>

![コンソールの Speaker EQ タブ。1 SPEAKERS、2 EQ・VOLUME・REVERB、3 MASTER](/img/console/speaker-eq.webp)

<Spot n={1} box={[62, 172, 404, 660]} />
<Spot n={2} box={[490, 172, 1466, 724]} />
<Spot n={3} box={[62, 945, 1876, 80]} />

</AnnotatedImage>

<div className="spot-guide">

### SPEAKERS

調整するスピーカーを選びます（上の図は真上から見たスピーカー配置）。「L R」表記のスピーカーは左右 2 つの出力をまとめて調整します。

### EQ・VOLUME・REVERB

選んだスピーカー（左上に名前を表示）の音を調整します。LOW CUT・HIGH CUT は指定周波数より低い／高い音をカットし、LOW Q・HIGH Q はカット付近の強調度合いを決めます。VOLUME と REVERB はこのスピーカーの音量と残響の量です。

### MASTER

FILTER は全スピーカーにかかるフィルターです（中央で Off、左で高音カット、右で低音カット）。EQ Bypass を押すと全スピーカーの EQ を一時的に無効にします。

</div>

## Live

拡張パッケージの [照明システム](../setup/lights.md) を配置すると表示されます。

<AnnotatedImage>

![コンソールの Live タブ。1 SOUND、2 LIGHTS、3 PATTERN、4 CUE](/img/console/live.webp)

<Spot n={1} box={[62, 172, 392, 830]} />
<Spot n={2} box={[497, 172, 418, 830]} />
<Spot n={3} box={[930, 172, 1008, 540]} />
<Spot n={4} box={[930, 742, 1008, 258]} />

</AnnotatedImage>

<div className="spot-guide">

### SOUND

Filter は全体の音にかかるフィルターです。Low・Kill・High は押している間だけ低音・全体・高音を切ります。

### LIGHTS

照明の色を、カラーホイールまたは Auto・プリセット 6 色のボタンで選びます。

### PATTERN

照明の動きを Auto と 7 種類（Fan・Cross・Tent・Wave・Circle・Sweep・Pillar）から選び、SPEED で動きの速さを変えます。

### CUE

Blinder・Wash・Blackout・Strobe は押している間だけ有効になります。点滅への配慮には [入場時の光過敏の警告](../setup/entry-notice.md) を利用できます。

</div>

## Effects

視界エフェクトと LTCGI の光を調整します。操作した本人の画面にのみ反映されます。

<AnnotatedImage>

![コンソールの Effects タブ。1 BEAT、2 LOOK、3 WORLD、4 FX Bypass](/img/console/effects.webp)

<Spot n={1} box={[54, 172, 1894, 562]} />
<Spot n={2} box={[54, 778, 1894, 68]} />
<Spot n={3} box={[54, 880, 1008, 140]} />
<Spot n={4} box={[1640, 880, 308, 74]} />

</AnnotatedImage>

<div className="spot-guide">

### BEAT

AudioLink に反応する視界エフェクト（Tremor・Radial・Chroma・Glitch）を、チェックと強さスライダーで調整します。

### LOOK

視界全体の質感を変えます（NTSC・VHS・Bleach・Dither・Cel・Sketch・Neon）。

### WORLD

| 項目 | 内容 |
| --- | --- |
| **LTCGI** | 動画スクリーンの光を対応シェーダーの壁や床に反映（LTCGI Light で明るさ調整。Scene に LTCGI がある場合のみ表示） |
| **Echo** | 動画プレイヤーのスクリーンに AudioLink 連動のエフェクトを追加 |
| **Invert** | AudioLink に反応して白い立方体をランダムに出現 |

### FX Bypass

LTCGI を除くすべてのエフェクトを一時的に無効にします。

</div>

視界エフェクトは画面酔いを起こすことがあります。右上の注意文は [視界エフェクト](../setup/visual-effects.md) で設定できます。
