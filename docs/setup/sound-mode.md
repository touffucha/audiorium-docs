---
title: Sound Mode
sidebar_position: 5
description: AudioriumSetup の Inspector の「Sound Mode」セクション。音の響きのプリセットの選択と編集
---

# Sound Mode

コンソールの Sound Mode タブに並ぶ 5 つの音の響き（Cinema・Concert・Lounge・Submerged・Radio）は、初期状態でバランス調整済みです。
**入場時の初期プリセットを変えたいときや、ワールドに合わせて中身をカスタマイズしたいときだけ編集します。**

設定は Hierarchy で `AudioriumSetup` を選択し、Inspector の「Sound Mode」セクションから行います。

## デフォルトプリセット

<CropImage crop={[0, 0, 763, 77]}>

![Sound Mode セクションの「デフォルトプリセット」](/img/setup/sound-mode.png)

</CropImage>

ワールドに入ったときに最初から適用されるプリセットを選択します。

## プリセットを編集する

一覧から編集したいプリセットを選び、下の欄を変更します。変更したプリセットには一覧の名前の後ろに「*」が付きます。

<CropImage crop={[0, 75, 763, 341]}>

![プリセットの一覧。Cinema を選択した状態](/img/setup/sound-mode.png)

</CropImage>

### 名前と説明

<CropImage crop={[0, 416, 763, 130]}>

![「プリセット名」「説明 1 行目」「説明 2 行目」](/img/setup/sound-mode.png)

</CropImage>

コンソールのカードに表示される文言です。次の条件に当てはまる場合は設定できず、ダイアログが表示されて変更前に戻ります。

- 空欄になっている
- ほかのプリセット名と重複している
- カードの幅に収まらない長さになっている

※ コンソールのフォントにない文字は Unity 上では □ で表示されますが、VRChat 上では VRChat 標準フォントで補完される場合があります（VRChat 側にも含まれない文字は表示されません）。

### Volume・EQ・Reverb

<CropImage crop={[0, 546, 763, 683]}>

![Volume・EQ・Reverb の調整欄](/img/setup/sound-mode.png)

</CropImage>

| 項目 | 調整の目安・制約 |
| --- | --- |
| **Level** | プリセット全体の音量（`0.0 dB` の縦棒が原音のまま） |
| **Low Cut / High Cut** | 指定した周波数より低い音／高い音をカットします（`Q` はカット付近の強調度合いで、`1.0` が強調なし） |
| **Type** | 残響の種類。Room（短い）・Hall（中くらい）・Cathedral（長い）・Off（残響なし） |
| **Wet / Reverb Send / Reverb Level** | 残響の量と余韻の音量（`Wet 0 %` で残響なし。Reverb Level を上げると全体の音量も大きく聴こえることがあります） |
| **Decay / HF Decay** | 残響が消えるまでの時間と高域の残り方。`HF Decay` の上限は `Decay` と同じ長さです（`Type` が Off のときは操作不可） |
| **Pre-Delay** | 音が鳴ってから最初の反射が始まるまでの時間 |

## 初期値に戻す

<Figure className="figure--crop">

![Cinema を変更した後。一覧の「Cinema *」と、その下に表示される「Cinema の初期値に戻す」](/img/setup/sound-mode-edited.png)

</Figure>

「*」が付いたプリセットを選択すると、一覧の下に「（プリセット名）の初期値に戻す」が表示されます。確認ダイアログで「リセット」を押すと名前・説明を含めて初期値に戻ります（Ctrl+Z で元に戻せます）。
