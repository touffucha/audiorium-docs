---
title: LuraSwitch2 などから操作する
sidebar_label: LuraSwitch2 などから操作する
description: ワールドに配置したスイッチやボタンから、コンソールを使わずに FX Bypass・Reverb Bypass・Reverb・プリセットを切り替える
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# LuraSwitch2 などから操作する

視界エフェクトや残響の停止（FX Bypass・Reverb Bypass）、Reverb、プリセットの切り替えを、ワールド内のスイッチやボタンに割り当てられます。イベント入口にスイッチを配置して、ユーザーがワンクリックで視界エフェクトや残響を切るような使い方ができます。

## 切り替えられる操作

スイッチ 1 つにつき、次のイベント名を 1 つ指定します。

| イベント名 | 動作 | 反映範囲 | 操作権限 |
| --- | --- | --- | --- |
| `_FxBypassOn` | FX Bypass をオンにし、視界エフェクトを停止 | 押したユーザーのみ | 不要 |
| `_FxBypassOff` | FX Bypass をオフにし、視界エフェクトを再開 | 押したユーザーのみ | 不要 |
| `_FxBypassToggle` | FX Bypass のオン・オフを切り替え | 押したユーザーのみ | 不要 |
| `_ReverbBypassOn` | Reverb Bypass をオンにし、残響を停止 | 押したユーザーのみ | 不要 |
| `_ReverbBypassOff` | Reverb Bypass をオフにし、残響を再開 | 押したユーザーのみ | 不要 |
| `_ReverbBypassToggle` | Reverb Bypass のオン・オフを切り替え | 押したユーザーのみ | 不要 |
| `_ReverbRoom` | Reverb を Room に変更 | ワールド全体 | 必要 |
| `_ReverbHall` | Reverb を Hall に変更 | ワールド全体 | 必要 |
| `_ReverbCathedral` | Reverb を Cathedral に変更 | ワールド全体 | 必要 |
| `_ReverbOff` | Reverb を Off に変更 | ワールド全体 | 必要 |
| `_Preset1`〜`_Preset5` | Sound Mode の左から 1〜5 番目のプリセットに切り替え（初期値：Cinema・Concert・Lounge・Submerged・Radio） | ワールド全体 | 必要 |

- FX Bypass で止まるのは Effects タブのエフェクト（LTCGI を除く）のみで、照明システムの光は止まりません。また、コンソールに Effects タブが表示されるワールドで動作します（[表示条件](visual-effects.md#effects-タブが表示される条件)）。
- Reverb Bypass は押したユーザー本人の残響のみを停止します（コンソール上に専用ボタンはなく、外部スイッチから操作します）。状態はユーザーごとに保存され、次回入場時も維持されます。オンの間に部屋側の Reverb やプリセットが変わっても停止したままになり、オフにするとその時点の部屋の設定が反映されます。
- 操作権限は [詳細](advanced.md#操作権限) で設定します。権限のないユーザーが `_ReverbRoom`〜`_ReverbOff` やプリセットのスイッチを押しても変化しません（`_FxBypass*`・`_ReverbBypass*` は権限なしで操作できます）。

## 設定手順

いずれの方法でも、送り先として Hierarchy の `AudioriumSetup` 内にある `SwitchEvents` を指定します。`SwitchEvents` がない場合は、[動画プレイヤー](video-player.md) が接続されているか確認してください。

![Hierarchy で AudioriumSetup を開き、中の SwitchEvents を赤枠で示している](/img/setup/switches-hierarchy.png)

使用するスイッチの種類を選択してください。

<Tabs>
<TabItem value="lura" label="LuraSwitch2" default>

[LuraSwitch2](https://booth.pm/ja/items/1969082) を導入したプロジェクトで行います。

※以下の手順・項目名は執筆時点で確認した LuraSwitch2 の構成例です。バージョンによってパスや項目名が異なる場合は、[LuraSwitch2 のマニュアル](https://lurathunder.github.io/lura-switch-docs/) をあわせて確認してください。

<div className="paren-list">

1. Project の `Assets/QuickBrown/LuraSwitch2/01_PREFAB/01_Switch` から、好みのスイッチの Prefab（例：`Switch_PostEffect`）を Scene に配置します。
2. Hierarchy で配置したスイッチを選択し、Inspector の「■ SwitchMode」にある Mode（「モード」）を External にします。

   ![スイッチの Inspector の「■ SwitchMode」。Mode の行を赤枠で示している](/img/setup/switches-lura-mode.png)

3. 同じ Inspector の「■ LocalSave」の下にある「■ External」の External Script 欄へ、Hierarchy の `AudioriumSetup` 内の `SwitchEvents` をドラッグします。

   ![左は Hierarchy で、Switch_PostEffect が選択され、AudioriumSetup の中の SwitchEvents を赤枠で示している。右はスイッチの Inspector の「■ External」で、External Script の欄を赤枠で示し、SwitchEvents から矢印でつないでいる](/img/setup/switches-lura-drag.png)

4. External Event Name に、上の表のイベント名を入力します（例：`_FxBypassToggle`）。大文字・小文字や先頭の `_` も表のとおりに入力します。

   ![スイッチの Inspector の「■ External」。SwitchEvents が入った External Script と、_FxBypassToggle が入った External Event Name を赤枠で示している](/img/setup/switches-lura-external.png)

</div>

- LuraSwitch2 の External モードでは、通常オン・オフの状態表示は行われません（Sync Mode の変更は不要です）。
- スイッチの見た目の変更は [LuraSwitch2 のマニュアル](https://lurathunder.github.io/lura-switch-docs/) を参照してください。

<details>
<summary>持ち運べるスイッチボードにする（任意）</summary>

LuraSwitch2 の SwitchBoard に上のスイッチを載せると、手に持って運べるボードになります（コンソール全操作を持ち運ぶ場合はモデルを [「手持ち」か「置き台」](console.md#モデル) にします）。

<div className="paren-list">

1. Project の `Assets/QuickBrown/LuraSwitch2/01_PREFAB/10_Utility/03_SwitchBoard` から、`LuraSwitchBoard_2D` を Scene に配置します。
2. Hierarchy で `LuraSwitchBoard_2D` を選択し、Inspector の「■ 基本設定／Basic Settings」にある Mode（「モード」）を Pickup にします。

   ![ボードの Inspector の「■ 基本設定／Basic Settings」。Mode を Pickup にした行を赤枠で示している](/img/setup/switches-board-mode.png)

3. ボードに載せるスイッチを選択し、Inspector の「■ SwitchMode」にある Switch Visual Mode を 2D_UI にします（3D モデルが非表示になります）。
4. Hierarchy でそのスイッチを、`LuraSwitchBoard_2D` 内の `■■■■SwitchHere■■■■`（Board_Canvas › BoardVisual › BoardMask 内）へドラッグします。

   ![Hierarchy で、選択した Switch_PostEffect と、LuraSwitchBoard_2D の中の ■■■■SwitchHere■■■■ を赤枠で示し、矢印でつないでいる](/img/setup/switches-board-drag.png)

5. スイッチを選択したまま、Transform の Position（「位置」）を X 0・Y -0.19・Z 0、Rotation（「回転」）を X 0・Y 0・Z 0 にします（2 つ配置する場合は Position の X を 0.06 と -0.06）。

   ![スイッチの Inspector の Transform。位置が X 0・Y -0.19・Z 0、回転が X 0・Y 0・Z 0 の行を赤枠で示している](/img/setup/switches-board-transform.png)

   ![ボードの正面。中央に Post Effect のスイッチが配置されている](/img/setup/switches-board-result.png)

</div>

詳細は LuraSwitch2 のマニュアルの [SwitchBoard](https://lurathunder.github.io/lura-switch-docs/docs/utilities/switch-board) を参照してください。

</details>

</TabItem>
<TabItem value="button" label="UI の Button">

VRChat で押せる Canvas の準備は [VRC Ui Shape](https://creators.vrchat.com/worlds/components/vrc_uishape/) を参照してください。

<div className="paren-list">

1. Hierarchy で Button を選択し、Inspector の On Click ()（「クリック時 ()」）の右下にある ＋ を押します。
2. 追加された行の左下の欄へ、Hierarchy の `AudioriumSetup` 内の `SwitchEvents` をドラッグします。

   ![左は Hierarchy で、Canvas の中の Button が選択され、AudioriumSetup の中の SwitchEvents を赤枠で示している。右は Button の Inspector の On Click () で、追加された行の左下の欄を赤枠で示し、SwitchEvents から矢印でつないでいる](/img/setup/switches-button-drag.png)

3. 追加された行の右上にあるプルダウン（No Function）から、**UdonBehaviour › SendCustomEvent (string)** を選択します。

   :::warning 選択する関数の注意

   AudioriumSwitchEvents の下にも同名の項目が並びますが、VRChat 上では動作しません。必ず **UdonBehaviour** の下にある `SendCustomEvent (string)` を選択してください。

   :::

4. 同じ行の右下の欄に、上の表のイベント名を入力します（例：`_FxBypassToggle`）。大文字・小文字や先頭の `_` も表のとおりに入力します。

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

スクリプトを追加した GameObject の Inspector で、Switch Events 欄へ `AudioriumSetup` 内の `SwitchEvents` をドラッグします。

</TabItem>
</Tabs>

## 動作しない場合

Build & Test で VRChat に入って確認し、反応しない場合は次を確認してください。

- **イベント名**：表の表記と完全一致しているか（大文字・小文字、先頭の `_` を含む）
- **送り先**：LuraSwitch2 は Mode が External かつ External Script に `SwitchEvents`、UI Button は `SwitchEvents` と `UdonBehaviour › SendCustomEvent (string)` が指定されているか
- **FX Bypass**：コンソールに Effects タブが表示されているか
- **Reverb（`_ReverbRoom`〜`_ReverbOff`）・プリセット**：押したユーザーに操作権限があるか
