---
title: クイックスタート
sidebar_position: 4
description: Scene に Audiorium を配置してから、VRChat で動作を確認するまでの手順
hide_table_of_contents: true
---

# クイックスタート

ワールドの Scene に Audiorium を導入し、VRChat で動作確認するまでの最短手順です。
[インストール](./install.md) を済ませたプロジェクトで、ワールドの Scene を開いた状態から始めます。

:::info この手順の全体像（4 ステップ）

1. **動画プレイヤーを配置する**（スクリーンの位置と向きを決める）
2. **Audiorium を配置して接続する**（コンソールとスピーカーが自動配置される）
3. **スピーカーとコンソールの位置を合わせる**（ワールドの広さに合わせて微調整）
4. **VRChat で動作を確認する**（Build & Test で音を鳴らす）

※ 見た目やプリセットの細かい調整は、動いた後で必要に応じて行います。

:::

## 動画プレイヤーを配置する

YamaPlayer または VizVid を Scene に配置し、スクリーンの位置と向きを決めます。
スピーカーとコンソールは、**接続した時点のスクリーン位置を基準に**自動配置されます。

- **YamaPlayer**：Hierarchy 右クリック › **YamaPlayer › Main (With screen and UI)**
- **VizVid**：Hierarchy 右クリック › **VizVid › Video Player (On-Screen Controls)**

![Scene に YamaPlayer を配置して選択した状態。Hierarchy に YamaPlayer、Scene ビューに動画プレイヤーの画面が表示されている。Audiorium を配置する前](/img/quick-start/player-placed.png#full)

## Audiorium を配置して接続する

<div className="paren-list">

1. メニューの **Tools › Audiorium › Add Audiorium** を実行します（Hierarchy 右クリック › **Audiorium › Add Audiorium** でも同じです）。
   Hierarchy に `AudioriumSetup` が追加され、選択された状態になります（この時点では、スピーカーとコンソールはまだ配置されません）。
2. Hierarchy から接続する動画プレイヤーを、`AudioriumSetup` の Inspector にある「動画プレイヤー」欄へそのままドラッグ＆ドロップします（クリックして選択が切り替わってしまった場合は、Hierarchy で `AudioriumSetup` を選択し直してください）。

   ![Add Audiorium の直後の画面。Hierarchy で AudioriumSetup が選択され、Inspector の「動画プレイヤー」の欄は空。Hierarchy の YamaPlayer から Inspector の欄へ、ドラッグする向きを矢印で示している](/img/quick-start/player-drag.png)

</div>

接続されると、スクリーンの手前にコンソール、周囲にスピーカーが自動で配置されます。

![動画プレイヤーに接続した直後。Scene にスピーカーとコンソールが配置され、Inspector に AudioriumSetup の設定が表示される](/img/quick-start/editor-after-add.png)

![動画プレイヤーに接続した直後の Hierarchy。AudioriumSetup を開いた状態](/img/setup/hierarchy.png)

:::warning 配置後に確認すること

- **TMP Importer が表示された場合**：「Import TMP Essentials」を押してください（導入後も文字化けする場合は [トラブルシューティング](../help/troubleshooting.md#コンソールの文字が表示されない)）。
- **`AudioriumSetup` の Inspector 上部に黄色の警告が出た場合**：警告内の案内または [トラブルシューティング](../help/troubleshooting.md) に従って対処してください。
- **`AudioriumSetup` 配下のオブジェクト**：灰色で非アクティブのものも含め、手動で移動・削除しないでください。

:::

<details>
<summary>ショートカット：動画プレイヤーを選択した状態で実行する</summary>

Hierarchy で動画プレイヤーを選択したまま **Tools › Audiorium › Add Audiorium** を実行すると、手順 2（ドラッグ＆ドロップ）を省略して自動で接続されます。

</details>

## スピーカーとコンソールの位置を合わせる

ワールドの広さや客席に合わせて、Scene ビューで移動・回転します。
Hierarchy から探す必要はなく、**Hierarchy で `AudioriumSetup` を選び、Inspector から対象を選択**できます。

| 対象 | `AudioriumSetup` の Inspector からの選択方法 |
| --- | --- |
| スピーカー | 「スピーカー」セクションの一覧で、右側の名前欄をダブルクリック |
| コンソール | 「Audiorium コンソール」セクションで「コンソールを選択」を押す（台座付きは台ごと選択） |

![AudioriumSetup の Inspector の「スピーカー」の一覧。Front の右側の欄を赤枠で示している](/img/quick-start/speaker-list.png)

![Scene ビューのスピーカーと視聴位置。音が届く範囲が表示されている](/img/scene/speakers.png)

## VRChat で動作を確認する

**VRChat SDK › Show Control Panel** の「Builder」タブにある「Build & Test」または「Build & Publish」で動作を確認します。
※ 動画の外部 URL は Unity の Play モードでは再生できません。

---

### 次にやりたいこと（任意）

基本的な導入はここまでで完了です。ワールドに合わせて調整したい項目だけ参照してください。

| やりたいこと | 参照先 |
| --- | --- |
| スピーカーの増減・音の届く範囲を変える | [スピーカー](../setup/speakers.md) |
| 音のプリセットをカスタマイズする | [Sound Mode](../setup/sound-mode.md) |
| コンソールの配色・台座・マテリアルを変える | [Audiorium コンソール](../setup/console.md) |
| 操作権限・Tips・操作音・音声バッファを変える | [詳細](../setup/advanced.md) |
| 照明システムや外部スイッチ連携を追加する | [照明システム](../setup/lights.md) / [LuraSwitch2 などから操作する](../setup/switches.md) |
