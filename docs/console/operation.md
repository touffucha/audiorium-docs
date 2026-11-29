---
title: コンソールの操作
sidebar_label: コンソールの操作
sidebar_position: 1
description: コンソールの各タブの表示条件、反映範囲、操作権限と主な機能
---

# コンソールの操作

ワールド内のコンソールに表示されるタブは、ワールドの設定によって変わります。

| タブ | 反映範囲 | 操作権限 | 表示条件 |
| --- | --- | --- | --- |
| Sound Mode | ワールド全体（GLOBAL） | 必要 | 常に表示 |
| Speaker EQ | ワールド全体（GLOBAL） | 必要 | 常に表示 |
| Live | ワールド全体（GLOBAL） | 必要 | 照明システムが有効 |
| Effects | 操作したユーザーの画面のみ（LOCAL） | 不要 | 「Effects を有効化」がオン |

操作権限は [詳細](../setup/advanced.md#操作権限) で設定します。FX Bypass・Reverb・プリセットはワールド内のスイッチからも切り替えられます（[スイッチから操作する](../setup/switches.md)）。

## Sound Mode

音の響きのプリセットと残響（Reverb）を切り替えます。

![コンソールの Sound Mode タブ](/img/console/sound.webp)

- **PRESETS**：ワールド制作者が用意した 5 つのプリセットを切り替えます。
- **Slot A・B・C**：調整した音を保存・呼び出しできる枠です。呼び出すとワールド全体に反映されます。保存内容は保存したユーザー本人だけが利用でき、次回入室時も残ります。
- **REVERB**：種類（Room・Hall・Cathedral・Off）と、Wet・Reverb Level・Decay・HF Decay・Pre-Delay を調整します。

## Speaker EQ

スピーカーごとに EQ（LOW CUT / HIGH CUT / Q）・REVERB・VOLUME を調整します。MASTER では全体のフィルター（FILTER）と、EQ の一時無効化（EQ Bypass）を操作できます。

![コンソールの Speaker EQ タブ](/img/console/speaker-eq.webp)

## Live

別売またはフルセットに含まれる [照明システム](../setup/lights.md) を配置すると表示されます。

![コンソールの Live タブ](/img/console/live.webp)

| 項目 | 内容 |
| --- | --- |
| SOUND | 全体の音フィルターと、押している間だけ低音（Low）・全体（Kill）・高音（High）を切る操作 |
| LIGHTS | 照明の色（カラーホイール、Auto とプリセット 6 色） |
| PATTERN | 照明パターン（Auto と 7 種類）、SPEED、MODE（パターン名は MODE により変化） |
| CUE | Blinder・Wash・Blackout・Strobe（押している間だけ有効） |

### MODE A と MODE B

照明の動き方を 2 通りから選択します（デフォルト：MODE B）。

| MODE | 動き方 | パターン |
| --- | --- | --- |
| MODE A | 灯体を各パターンの向きに固定したまま、曲のキックに合わせて点灯する灯体の組み合わせを切り替え（無音時は切り替えなし） | Fan・Cross・Tent・Flow・Checker・Swing・Pillar |
| MODE B | ムービングライトが首を振って各パターンの軌跡を描画（速さは SPEED で変更） | Fan・Cross・Tent・Wave・Circle・Sweep・Pillar |

照明の点滅への配慮には [入場時の光過敏の警告](../setup/entry-notice.md) を利用できます。

## Effects

視界エフェクトと LTCGI の光を調整します（操作したユーザーの画面にのみ反映）。LTCGI は Scene に LTCGI がある場合のみ表示されます。

![コンソールの Effects タブ](/img/console/effects.webp)

| 区分 | 項目 | 内容 |
| --- | --- | --- |
| BEAT | Tremor・Radial・Chroma・Glitch | AudioLink に反応して視界にエフェクトを発生 |
| LOOK | NTSC・VHS・Bleach・Dither・Cel・Sketch・Neon | 視界全体の質感を変更 |
| WORLD | Echo | 動画プレイヤーのスクリーンに AudioLink 連動エフェクトを追加 |
| WORLD | Invert | AudioLink に反応して白い立方体をランダムに出現 |
| WORLD | LTCGI | 動画スクリーンの光を壁や床に反映（LTCGI Light で明るさ調整） |
| FX Bypass | — | LTCGI を除くすべてのエフェクトを一時無効化 |

視界エフェクトは画面酔いを起こすことがあります。注意文の表示は [視界エフェクト](../setup/visual-effects.md) で設定します。
