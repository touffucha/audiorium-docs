---
title: クイックスタート
sidebar_position: 4
description: Scene に Audiorium を配置してから、VRChat で動作を確認するまでの手順
hide_table_of_contents: true
---

# クイックスタート

[インストール](./install.md) を済ませたプロジェクトで、ワールドの Scene を開いた状態から始めます。

## 動画プレイヤーを配置する

YamaPlayer か VizVid を Scene に配置し、位置と向きを決めます（配置手順：[動画プレイヤーを配置する](../setup/video-player.md#動画プレイヤーを配置する)）。スピーカーとコンソールは、動画プレイヤーのスクリーンを基準に配置されます。

![Scene に YamaPlayer を配置して選択した状態。Hierarchy に YamaPlayer、Scene ビューに動画プレイヤーの画面が表示されている。Audiorium を配置する前](/img/quick-start/player-placed.png "full")

## Audiorium を配置する

<div className="paren-list">

1. メニューの **Tools › Audiorium › Add Audiorium** を実行します（Hierarchy の右クリックメニューの **Audiorium › Add Audiorium** でも同じです）。`AudioriumSetup` が Hierarchy に追加され、選択状態になります。

   ※動画プレイヤーを選択した状態で実行すると自動で接続されるため、手順 2 は不要です。

2. Hierarchy から接続する動画プレイヤーを、`AudioriumSetup` の Inspector にある「動画プレイヤー」欄へそのままドラッグ＆ドロップします（クリックして選択が切り替わってしまった場合は、Hierarchy で `AudioriumSetup` を選択し直してください）。

   ![Add Audiorium の直後の画面。Hierarchy で AudioriumSetup が選択され、Inspector の「動画プレイヤー」の欄は空。Hierarchy の YamaPlayer から Inspector の欄へ、ドラッグする向きを矢印で示している](/img/quick-start/player-drag.png)

</div>

TMP Importer のウィンドウが表示された場合は、「Import TMP Essentials」を押してください（導入後も文字化けする場合は [トラブルシューティング](../help/troubleshooting.md#コンソールの文字が表示されない)）。

動画プレイヤーに接続されると、スクリーンの手前にコンソールが、周囲にスピーカーが配置されます。`AudioriumSetup` 配下に生成されたオブジェクト（灰色で非アクティブのものも含む）は、手動で移動・削除しないでください。

![動画プレイヤーに接続した直後。Scene にスピーカーとコンソールが配置され、Inspector に AudioriumSetup の設定が表示される](/img/quick-start/editor-after-add.png)

![動画プレイヤーに接続した直後の Hierarchy。AudioriumSetup を開いた状態](/img/setup/hierarchy.png)

## Inspector の警告を確認する

`AudioriumSetup` の Inspector 上部（Language の下）に黄色の警告が表示されている場合は、警告内の案内または [トラブルシューティング](../help/troubleshooting.md) に従って対処します。

## スピーカーとコンソールの位置を調整する

スピーカーとコンソールは、`AudioriumSetup` の Inspector から選択し、Scene ビューで移動・回転します。

### スピーカー

<div className="paren-list">

1. `AudioriumSetup` の Inspector にある「スピーカー」一覧で、位置を調整するスピーカーの右側の欄（スピーカー名が表示されている欄）をダブルクリックします。

   ![AudioriumSetup の Inspector の「スピーカー」の一覧。Front の右側の欄を赤枠で示している](/img/quick-start/speaker-list.png)

2. Hierarchy でそのスピーカーが選択されます。

   ![ダブルクリックの後の Hierarchy。AudioriumSetup の中の Front が選択されている](/img/quick-start/speaker-selected.png)

</div>

左のチェックボックスを外すとスピーカーを削除し、付け直すと既定の位置に置き直します（[追加と削除](../setup/speakers.md#追加と削除)）。

### コンソール

`AudioriumSetup` の Inspector の「Audiorium コンソール」セクションで「コンソールを選択」を押します。台付きのモデルでは台ごと選択されます。

![Scene ビューのスピーカーと視聴位置。音が届く範囲が表示されている](/img/scene/speakers.png)

## ビルドして VRChat で確認する

動画の外部 URL は Unity の Play モードでは再生できません（VRChat SDK 3.10.6 時点）。**VRChat SDK › Show Control Panel** の「Builder」タブにある「Build & Test」または「Build & Publish」で動作を確認します。

---

### 次のステップ（任意）

基本的な導入はここまでで完了です。見た目や設定を変更したい場合のみ、以下を参照してください。

| やりたいこと | 参照先 |
| --- | --- |
| コンソールの配色・台座・マテリアルを変える | [Audiorium コンソール](../setup/console.md) |
| スピーカーを追加・削除する、音の届く範囲を変える | [スピーカー](../setup/speakers.md) |
| 音のプリセットや視界エフェクトの初期設定を変える | [Sound Mode](../setup/sound-mode.md) / [視界エフェクト](../setup/visual-effects.md) |
| 操作権限・Tips・操作音・音声バッファを変える | [詳細](../setup/advanced.md) |
| 照明システムや外部スイッチ連携を追加する | [照明システム](../setup/lights.md) / [LuraSwitch2 などから操作する](../setup/switches.md) |
