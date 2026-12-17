---
title: 照明システム
sidebar_label: 配置と設定
sidebar_position: 9
description: 照明システム（拡張パッケージ）の配置、照明の種類、位置調整、トラスの長さ変更
---

# 照明システム

拡張パッケージ「照明システム（`AudioriumLightingSystem`）」を導入すると、ムービングライトやパーライトなどの演出照明を配置でき、コンソールに **Live タブ** が追加されます（利用にはフルセットまたは拡張パッケージの購入と、本体の後でのインポートが必要です：[インストール](../getting-started/install.md)）。

:::info 導入の流れ（3 ステップ）

1. **照明システムを有効にする**（初期のムービングライト 1 台と警告が自動配置される）
2. **照明を追加する**（1 台ずつ増やすか、完成セット Prefab を置く）
3. **位置・向き・Light Volumes 連動を調整する**

:::

## 1. 照明システムを配置する

次のどちらかで配置します。

- Hierarchy で `AudioriumSetup` を選択し、Inspector の [外部設定](./external.md) で「照明システム」をオンにする

  ![外部設定の「照明システム」](/img/lights/external-lights.png)

- `AudioriumSetup` を選択し、メニューの **Tools › Audiorium › Add Lights**（Hierarchy 右クリック › **Audiorium › Add Lights** でも同じ）

`AudioriumSetup` 内に `AudioriumLights` が追加され、ムービング（吊り）・ライトショー・[入場時の光過敏の警告](./entry-notice.md) が自動で配置されます。

![照明システムを配置した後の Hierarchy。AudioriumLights の中にムービング（吊り）・ライトショー・光過敏の警告](/img/lights/hierarchy.png)

※ 外部設定の「照明システム」をオフにすると、配置と設定を残したまま無効化し、ビルドから除外できます。

## 2. 照明を追加する

### 完成セットから配置する（おすすめ）

1 台ずつ配置しなくてもすぐ演出を組める完成セットの Prefab が 3 種類あります。Project の `Assets/Audiorium/LightingSystem/Prefabs/Presets/` から Scene へドラッグするだけで、既存の配置を消さずにライトショーへ自動で接続されます。

- `LightSet_Simple.prefab` / `LightSet_Standard.prefab` / `LightSet_LiveHouse.prefab`

### 1 台ずつ追加する

`AudioriumSetup` の Inspector の「外部設定」にある「照明システムを選択」を押し、開いた Inspector の一覧の下にある「+」で追加します（スクリーンの前に追加されます）。

![照明システムを配置した直後の照明システムの Inspector](/img/lights/inspector.png)

| 種類 | 用途・動き |
| --- | --- |
| **ムービング（吊り）／（床置き）** | 音に反応してビームが動く照明（吊りは天井・トラス用、床置きは床・スタンド用） |
| **ストロボ** | 高速で明滅します（コンソールの Strobe で発光）。[入場時の光過敏の警告](./entry-notice.md) と併用してください |
| **LED バー** | 細長い LED 照明で広範囲を色で染めます（Wash と曲に合わせて発光） |
| **パーライト** | 舞台を色で照らす丸い照明。個別の Inspector の「光のグループ」で暖色（A）／寒色（B）を切り替え、拍に合わせて交互に光ります |
| **ブラインダー** | 客席に向けて置く照明（Wash と曲に合わせて発光） |
| **トラス／スタンド** | 照明を取り付ける金属枠（支柱なし）／床置きムービングが載った三脚 |

:::warning 台数上限

ムービングライトは吊り・床置き合わせて **16 台まで** 制御できます。16 台を超えた分は消灯し、Inspector に警告が表示されます。

:::

![全種類を 1 台ずつ追加した状態](/img/lights/inspector-many.png)

## 3. 位置・向き・連動を調整する

### 位置と向きを合わせる

照明システムの Inspector の一覧で右側の名前欄をダブルクリックすると Hierarchy で選択されるため、Scene ビューで移動・回転します。「Scene で向きを表示」（初期値：オン）がオンのときは、選択した照明の照射方向が線で表示されます。

![Scene ビューの照明。トラス、スタンド、ムービングライトなど](/img/scene/lights.png)

### VRC Light Volumes との連動

照明システムの Inspector で「VRC Light Volumes」をオンにすると、照明の光がライトショーに合わせてアバターや対応シェーダーの壁・床に当たります（Scene に `LightVolumeManager` がある場合は初期値オン。必要パッケージ：[動作環境と必要なパッケージ](../getting-started/requirements.md)）。

- 個別の照明の Inspector で灯体ごとにオン・オフできます（オンにする照明が多いほど描画負荷が上がります）。
- Scene 全体で VRC Light Volumes のライトが **128 個** を超えると Inspector に警告が表示され、超過分は光りません。

### トラスの長さを変更する（0.5〜20 m）

- **Scene ビュー**：両端の緑のつまみを引きます（0.5 m 刻み。反対側の端は固定）。
- **トラスの Inspector の「長さ (m)」**：中心から両側へ伸縮します。

![トラスの両端のつまみ](/img/scene/truss-handles.png)

![トラスの Inspector の「長さ (m)」](/img/lights/truss-inspector.png)
