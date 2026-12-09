---
title: Sound Mode
sidebar_position: 5
description: AudioriumSetup の Inspector の「Sound Mode」セクション。音の響きのプリセットの選択と編集
---

# Sound Mode

コンソールの Sound Mode タブに並ぶ、5 つの音の響きのプリセット（Cinema・Concert・Lounge・Submerged・Radio）を設定します。

## デフォルトプリセット

<CropImage crop={[0, 0, 780, 77]}>

![Sound Mode セクションの「デフォルトプリセット」](/img/setup/sound-mode.png)

</CropImage>

ユーザーがワールドに入ったときに適用されるプリセットを選択します。

## プリセットを編集する

<CropImage crop={[0, 75, 780, 341]}>

![プリセットの一覧。Cinema を選択した状態](/img/setup/sound-mode.png)

</CropImage>

一覧からプリセットを選択し、下の項目を変更します。変更したプリセットには名前の後に「*」が付きます。

### 名前と説明

<CropImage crop={[0, 416, 780, 130]}>

![「プリセット名」「説明 1 行目」「説明 2 行目」](/img/setup/sound-mode.png)

</CropImage>

3 つともコンソールのカードに表示されます。空欄・ほかのプリセットとの重複・カードに収まらない長さは設定できません（ダイアログが表示され、変更前に戻ります）。

※コンソールのフォントにない文字は Unity 上では □ で表示されますが、VRChat 上では VRChat 標準フォントで補完表示される場合があります（VRChat 側にも含まれない文字は表示されません）。

### Volume・EQ

<CropImage crop={[0, 546, 780, 410]}>

![Volume と EQ](/img/setup/sound-mode.png)

</CropImage>

| 項目 | 内容 |
| --- | --- |
| Level | プリセット全体の音量（0 dB で原音のまま） |
| Low Cut / High Cut | 指定した周波数より低い音／高い音をカットします |
| Low Cut Q / High Cut Q | カットオフ周波数付近の強調の度合い（1.0 で強調なし） |

### Reverb

<CropImage crop={[0, 956, 780, 273]}>

![Reverb](/img/setup/sound-mode.png)

</CropImage>

| 項目 | 内容 |
| --- | --- |
| Type | 残響の種類。Room（短い）・Hall（中くらい）・Cathedral（長い）・Off（残響なし） |
| Wet | 残響全体の音量（0 % で残響なし） |
| Reverb&nbsp;Send | 音を Reverb へ送る量（大きいほど残響が増えます） |
| Reverb&nbsp;Level | 最初の反射に続く余韻の音量（上げると全体の音も大きく聞こえることがあります） |
| Decay | 残響が消えるまでの時間 |
| HF&nbsp;Decay | 高域の残響が残る時間。上限は Decay と同じ長さです（長くすると明るく、短くすると暗く聞こえます） |
| Pre-Delay | 音が鳴ってから最初の反射が始まるまでの時間 |

Type が Off のプリセットでは、Decay と HF Decay は「Off」と表示され操作できません。

## 初期値に戻す

<Figure className="figure--crop">

![Cinema を変更した後。一覧の「Cinema *」と、その下に表示される「Cinema の初期値に戻す」](/img/setup/sound-mode-edited.png)

</Figure>

変更したプリセット（一覧に「*」が付きます）を選ぶと、一覧の下に「（プリセット名）の初期値に戻す」が表示されます。押して確認ダイアログで「リセット」を押すと、名前・説明を含めて初期値に戻ります（Ctrl+Z で元に戻せます）。
