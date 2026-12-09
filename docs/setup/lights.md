---
title: 照明システム
sidebar_label: 配置と設定
sidebar_position: 9
description: 照明システム（拡張パッケージ）の配置、照明の種類、位置調整、トラスの長さ変更
---

# 照明システム

照明システム（拡張パッケージ）で、ムービングライトなどの照明を配置します。利用するにはフルセットまたは拡張パッケージの購入が必要です。本体の後にインポートしてください（[インストール](../getting-started/install.md)）。

配置するとコンソールに Live タブが表示され、ユーザーが色・パターン・キューを操作できます（[コンソールの操作](../console/operation.md#live)／[操作権限](./advanced.md#操作権限)）。

## 照明システムを配置する

次のどちらかで配置します。

- `AudioriumSetup` の Inspector の [外部設定](./external.md) で「照明システム」をオンにする

  ![外部設定の「照明システム」](/img/lights/external-lights.png)

- `AudioriumSetup` を選択し、**Tools › Audiorium › Add Lights**（Hierarchy の右クリックメニューの **Audiorium › Add Lights** でも同じ）

`AudioriumSetup` 内に `AudioriumLights` が追加され、ムービング（吊り）・ライトショー・[入場時の光過敏の警告](./entry-notice.md) が配置されます。

![照明システムを配置した後の Hierarchy。AudioriumLights の中にムービング（吊り）・ライトショー・光過敏の警告](/img/lights/hierarchy.png)

外部設定の「照明システム」をオフにすると、配置と設定を残したまま無効化し、ビルドから除外できます。

## 照明を追加する

外部設定の「照明システムを選択」から Inspector を開き、一覧の下の「+」で追加します（スクリーンの前に追加されます）。

![照明システムを配置した直後の照明システムの Inspector](/img/lights/inspector.png)

| 種類 | 内容 |
| --- | --- |
| ムービング（吊り） | 天井や梁、トラスに取り付け。音に反応してビームが動きます |
| ムービング（床置き） | 床やスタンドに設置して上方を照らします |
| ストロボ | 高速で明滅します（コンソールの Strobe で発光）。光過敏への注意（[入場時の光過敏の警告](./entry-notice.md)）とあわせて使用してください |
| LED バー | 細長い LED 照明で広範囲を色で染めます（Wash と曲に合わせて発光） |
| パーライト | 舞台を色で照らす丸い照明です（Wash と曲に合わせて発光）。個別の Inspector の「光のグループ」で暖色（A）／寒色（B）を切り替えられ、拍に合わせて交互に光ります |
| ブラインダー | 客席に向けて置く照明です（Wash と曲に合わせて発光） |
| トラス | 照明を吊る金属の枠（支柱なし） |
| スタンド | ムービング（床置き）が載った三脚 |

ムービングライトは吊り・床置き合わせて **16 台まで**制御できます。16 台を超えた分は消灯し、Inspector に警告が表示されます。

![全種類を 1 台ずつ追加した状態](/img/lights/inspector-many.png)

### 完成セットから配置する

`Assets/Audiorium/LightingSystem/Prefabs/Presets/` に、灯体をまとめた完成セットの Prefab が 3 種類あります（`LightSet_Simple.prefab`・`LightSet_Standard.prefab`・`LightSet_LiveHouse.prefab`）。Scene へドラッグすると、既存の配置を消さずにライトショーへ自動で接続されます。

## 照明の位置を調整する

一覧の右側の欄（照明名が入った欄）をダブルクリックすると Hierarchy で選択されるため、Scene ビューで移動・回転します。照明システムの Inspector の「Scene で向きを表示」（デフォルト：オン）をオンにすると、選択した照明から光が向かう方向へ線が引かれます。

![Scene ビューの照明。トラス、スタンド、ムービングライトなど](/img/scene/lights.png)

## VRC Light Volumes との連動

照明システムの Inspector で「VRC Light Volumes」をオンにすると、照明の光がライトショーに合わせてアバターや対応シェーダーの壁・床に当たります（VRC Light Volumes 3 系が必要。動作確認済みバージョンは [動作環境と必要なパッケージ](../getting-started/requirements.md) を参照。Scene に `LightVolumeManager` がある場合はデフォルトでオン）。

個別の照明の Inspector にある「VRC Light Volumes」で灯体ごとにオン・オフを切り替えられます（オンにする照明が多いほど描画が重くなります）。Scene 全体で VRC Light Volumes のライトが 128 個を超えると Inspector に警告が表示され、超過分は光りません。

## トラスの長さを変更する

長さは 0.5〜20 m の範囲で調整できます。

- **Scene ビュー**：両端の緑のつまみを引きます（0.5 m 刻み。反対側の端は固定）。
- **Inspector の「長さ (m)」**：中心から両側へ伸縮します。

![トラスの両端のつまみ](/img/scene/truss-handles.png)

![トラスの Inspector の「長さ (m)」](/img/lights/truss-inspector.png)
