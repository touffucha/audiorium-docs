---
title: Sound Mode
sidebar_position: 5
description: AudioriumSetup の Inspector の「Sound Mode」セクション。音の響きのプリセットの選択と編集
---

# Sound Mode

コンソールの Sound Mode タブに並ぶ、5 つの音の響きのプリセット（Cinema・Concert・Lounge・Submerged・Radio）を設定します。

![Sound Mode セクション。Cinema を選択した状態](/img/setup/sound-mode.png)

## デフォルトプリセット

ユーザーがワールドに入ったときに適用されるプリセットを選択します。

## プリセットを編集する

一覧からプリセットを選択し、下部の項目を変更します。変更したプリセットには名前の後に「*」が付きます。

### 名前と説明

「プリセット名」「説明 1 行目」「説明 2 行目」はコンソールのカードに表示されます。空欄・ほかのプリセットとの重複・カードに収まらない長さは設定できません（ダイアログが表示され、変更前に戻ります）。

※コンソールのフォントにない文字は、Unity 上では □ で表示されますが、VRChat では VRChat 標準フォントで表示されます。

### Volume・EQ・Reverb

| 項目 | 内容 |
| --- | --- |
| Level | プリセット全体の音量（0 dB で原音のまま） |
| Low Cut / High Cut | 指定した周波数より低い音／高い音をカットします |
| Low Cut Q / High Cut Q | カットオフ周波数付近の強調度合い（1.0 では強調なし） |
| Type | 残響の種類。Room（短い）・Hall（中くらい）・Cathedral（長い）・Off（残響なし） |
| Wet | 残響全体の音量（0 % で残響が消えます） |
| Reverb Send | 音を Reverb へ送る量（大きいほど残響が増えます） |
| Reverb Level | 最初の反射に続く余韻の音量（上げると全体の音も大きく聞こえることがあります） |
| Decay | 残響が消えるまでの時間 |
| HF Decay | 高域の残響が残る時間。上限は Decay と同じ長さです（上げると明るく、短くすると暗く聞こえます） |
| Pre-Delay | 音が鳴ってから最初の反射が始まるまでの時間 |

Type が Off のプリセットでは、Decay と HF Decay は「Off」と表示され操作できません。

## 初期値に戻す

セクション下部の「（プリセット名）の初期値に戻す」を押し、確認ダイアログで「リセット」を押すと、名前・説明を含めて初期値に戻ります（Ctrl+Z で元に戻せます）。

![Cinema を変更した後。一覧の「Cinema *」と、下の「Cinema の初期値に戻す」](/img/setup/sound-mode-edited.png)
