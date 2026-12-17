---
title: LuraSwitch2 などから操作する
sidebar_label: LuraSwitch2 などから操作する
description: ワールドに配置したスイッチやボタンから、コンソールを使わずに FX Bypass・Reverb Bypass・Reverb・プリセットを切り替える
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# LuraSwitch2 などから操作する

ワールドに置いたスイッチやボタンから、コンソールを使わずに **視界エフェクトの停止・残響の停止・Reverb 切替・プリセット切替** を行えます。
イベント入口に「視界エフェクトを切る」「自分だけ残響を切る」スイッチを置く用途に向いています。

:::info 設定の全体像（2 ステップ）

1. 下の表から **呼び出したいイベント名** を決める
2. スイッチ側の送り先に `AudioriumSetup` 内の **`SwitchEvents`** を指定し、イベント名を設定する

:::

## 1. 切り替えられる操作（イベント名一覧）

スイッチ 1 つにつき、次のイベント名を 1 つ指定します（大文字・小文字と先頭の `_` を完全一致で入力）。

| イベント名 | 動作 | 反映範囲 | 操作権限 |
| --- | --- | --- | --- |
| `_FxBypassOn` | FX Bypass をオンにし、視界エフェクトを停止 | 押した来訪者のみ | 不要 |
| `_FxBypassOff` | FX Bypass をオフにし、視界エフェクトを再開 | 押した来訪者のみ | 不要 |
| `_FxBypassToggle` | FX Bypass のオン・オフを切り替え | 押した来訪者のみ | 不要 |
| `_ReverbBypassOn` | Reverb Bypass をオンにし、残響を停止 | 押した来訪者のみ | 不要 |
| `_ReverbBypassOff` | Reverb Bypass をオフにし、残響を再開 | 押した来訪者のみ | 不要 |
| `_ReverbBypassToggle` | Reverb Bypass のオン・オフを切り替え | 押した来訪者のみ | 不要 |
| `_ReverbRoom` | Reverb を Room に変更 | ワールド全体 | 必要 |
| `_ReverbHall` | Reverb を Hall に変更 | ワールド全体 | 必要 |
| `_ReverbCathedral` | Reverb を Cathedral に変更 | ワールド全体 | 必要 |
| `_ReverbOff` | Reverb を Off に変更 | ワールド全体 | 必要 |
| `_Preset1`〜`_Preset5` | Sound Mode の左から 1〜5 番目のプリセットに切り替え（初期値：Cinema〜Radio） | ワールド全体 | 必要 |

- **FX Bypass**：止まるのは Effects タブのエフェクト（LTCGI を除く）のみで、照明システムは止まりません。コンソールに Effects タブが表示されるワールドで動作します（[表示条件](visual-effects.md#effects-タブが表示される条件)）。
- **Reverb Bypass**：押した本人の耳だけ残響を切ります（コンソール上にボタンはなく外部スイッチ専用）。状態は次回入場時も維持され、オフに戻すとその時点の部屋の Reverb が反映されます。
- **操作権限**：[詳細](advanced.md#操作権限) に従います。権限のない来訪者がワールド全体向けのスイッチを押しても変化しません。

## 2. 設定手順

どの方法でも、送り先は Hierarchy の `AudioriumSetup` 内にある `SwitchEvents` です（見当たらない場合は [動画プレイヤー](video-player.md) が接続されているか確認してください）。

![Hierarchy で AudioriumSetup を開き、中の SwitchEvents を赤枠で示している](/img/setup/switches-hierarchy.png)

使用するスイッチの種類を選んで手順を確認してください。

<Tabs>
<TabItem value="lura" label="LuraSwitch2" default>

[LuraSwitch2](https://booth.pm/ja/items/1969082) を導入したプロジェクトで行います（バージョンによりパスや項目名が異なる場合は [LuraSwitch2 のマニュアル](https://lurathunder.github.io/lura-switch-docs/) もあわせて確認してください）。

<div className="paren-list">

1. Project の `Assets/QuickBrown/LuraSwitch2/01_PREFAB/01_Switch` から、好みのスイッチ Prefab（例：`Switch_PostEffect`）を Scene に配置します。
2. Hierarchy で配置したスイッチを選択し、Inspector の「■ SwitchMode」にある「Mode（モード）」を **External** にします。

   ![スイッチの Inspector の「■ SwitchMode」。Mode の行を赤枠で示している](/img/setup/switches-lura-mode.png)

3. 同じ Inspector の「■ LocalSave」の下にある「■ External」の「External Script」欄へ、Hierarchy の `AudioriumSetup` 内の `SwitchEvents` をドラッグします。

   ![左は Hierarchy で、Switch_PostEffect が選択され、AudioriumSetup の中の SwitchEvents を赤枠で示している。右はスイッチの Inspector の「■ External」で、External Script の欄を赤枠で示し、SwitchEvents から矢印でつないでいる](/img/setup/switches-lura-drag.png)

4. 「External Event Name」欄に、上の表のイベント名を入力します（例：`_FxBypassToggle`）。

   ![スイッチの Inspector の「■ External」。SwitchEvents が入った External Script と、_FxBypassToggle が入った External Event Name を赤枠で示している](/img/setup/switches-lura-external.png)

</div>

- LuraSwitch2 の External モードではオン・オフの状態表示は行われません（Sync Mode の変更は不要です）。

<details>
<summary>持ち運べるスイッチボード（SwitchBoard）にする（任意）</summary>

LuraSwitch2 の SwitchBoard に上のスイッチを載せると、手に持って運べるボードになります（コンソール全操作を持ち運ぶ場合はモデルを [「手持ち」か「置き台」](console.md#選べる項目) にします）。

<div className="paren-list">

1. Project の `Assets/QuickBrown/LuraSwitch2/01_PREFAB/10_Utility/03_SwitchBoard` から、`LuraSwitchBoard_2D` を Scene に配置します。
2. Hierarchy で `LuraSwitchBoard_2D` を選択し、Inspector の「■ 基本設定／Basic Settings」にある「Mode（モード）」を **Pickup** にします。

   ![ボードの Inspector の「■ 基本設定／Basic Settings」。Mode を Pickup にした行を赤枠で示している](/img/setup/switches-board-mode.png)

3. ボードに載せるスイッチを選択し、Inspector の「■ SwitchMode」にある「Switch Visual Mode」を **2D_UI** にします（3D モデルが非表示になります）。
4. Hierarchy でそのスイッチを、`LuraSwitchBoard_2D` 内の `■■■■SwitchHere■■■■`（`Board_Canvas › BoardVisual › BoardMask` 内）へドラッグします。

   ![Hierarchy で、選択した Switch_PostEffect と、LuraSwitchBoard_2D の中の ■■■■SwitchHere■■■■ を赤枠で示し、矢印でつないでいる](/img/setup/switches-board-drag.png)

5. スイッチを選択したまま、Transform の Position を `X 0・Y -0.19・Z 0`、Rotation を `X 0・Y 0・Z 0` にします（2 つ配置する場合は Position の X を `0.06` と `-0.06`）。

   ![スイッチの Inspector の Transform。位置が X 0・Y -0.19・Z 0、回転が X 0・Y 0・Z 0 の行を赤枠で示している](/img/setup/switches-board-transform.png)

   ![ボードの正面。中央に Post Effect のスイッチが配置されている](/img/setup/switches-board-result.png)

</div>

詳細は LuraSwitch2 のマニュアルの [SwitchBoard](https://lurathunder.github.io/lura-switch-docs/docs/utilities/switch-board) を参照してください。

</details>

</TabItem>
<TabItem value="button" label="UI の Button">

VRChat で押せる Canvas の準備は [VRC Ui Shape](https://creators.vrchat.com/worlds/components/vrc_uishape/) を参照してください。

<div className="paren-list">

1. Hierarchy で Button を選択し、Inspector の「On Click ()（クリック時 ()）」の右下にある「＋」を押します。
2. 追加された行の左下の欄へ、Hierarchy の `AudioriumSetup` 内の `SwitchEvents` をドラッグします。

   ![左は Hierarchy で、Canvas の中の Button が選択され、AudioriumSetup の中の SwitchEvents を赤枠で示している。右は Button の Inspector の On Click () で、追加された行の左下の欄を赤枠で示し、SwitchEvents から矢印でつないでいる](/img/setup/switches-button-drag.png)

3. 追加された行の右上にあるプルダウン（No Function）から、**UdonBehaviour › SendCustomEvent (string)** を選択します。

   :::warning 選択する関数の注意

   `AudioriumSwitchEvents` の下にも同名の項目がありますが、VRChat 上では動作しません。必ず **UdonBehaviour** の下にある `SendCustomEvent (string)` を選択してください。

   :::

4. 同じ行の右下の欄に、上の表のイベント名を入力します（例：`_FxBypassToggle`）。

   ![Button の Inspector の On Click ()。左下の SwitchEvents、右上の UdonBehaviour.SendCustomEvent (string)、右下の _FxBypassToggle の欄を赤枠で示している](/img/setup/switches-button.png)

</div>

</TabItem>
<TabItem value="udon" label="自作の UdonSharp">

`SwitchEvents` の UdonBehaviour に `SendCustomEvent` でイベント名を送ります（`SendCustomNetworkEvent` は不可）。

```csharp
using UdonSharp;
using VRC.Udon;

public class FxBypassSwitch : UdonSharpBehaviour
{
    public UdonBehaviour switchEvents;

    public override void Interact()
    {
        switchEvents.SendCustomEvent("_FxBypassToggle");
    }
}
```

スクリプトを追加した GameObject の Inspector で、`Switch Events` 欄へ `AudioriumSetup` 内の `SwitchEvents` をドラッグします。

</TabItem>
</Tabs>

## 動作しない場合のチェックリスト

Build & Test で VRChat に入って確認し、反応しない場合は次を確認してください。

- **イベント名**：表の表記と完全一致しているか（大文字・小文字、先頭の `_` を含む）
- **送り先**：LuraSwitch2 は Mode が External かつ External Script に `SwitchEvents`、UI Button は `SwitchEvents` と **UdonBehaviour › SendCustomEvent (string)** になっているか
- **FX Bypass**：コンソールに Effects タブが表示されているか
- **Reverb・プリセット**：押した来訪者に操作権限があるか
