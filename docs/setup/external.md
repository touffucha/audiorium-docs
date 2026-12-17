---
title: 外部設定
sidebar_position: 3
description: AudioriumSetup の Inspector の「外部設定」セクション。AudioLink・LTCGI・照明システムの切り替え
---

# 外部設定

AudioLink・LTCGI・照明システムとの連携を一括でオン／オフするセクションです。
Hierarchy で `AudioriumSetup` を選択し、Inspector の「外部設定」から操作します（必要パッケージ：[動作環境と必要なパッケージ](../getting-started/requirements.md#外部依存パッケージ)）。

![外部設定セクション。AudioLink がオン、LTCGI がオフ、照明システムがオン](/img/setup/external.png)

## 各項目の動作

| 項目 | オン時 | オフ時 |
| --- | --- | --- |
| **AudioLink** | Scene に AudioLink がなければ配置し、動画プレイヤーの音を接続します | 接続を解除します（AudioLink 本体は Scene に残ります） |
| **LTCGI** | Scene に LTCGI がなければ配置し、動画プレイヤーの画面を接続します | 接続を解除します（LTCGI 本体は Scene に残ります） |
| **照明システム** | ムービング（吊り）1 台・ライトショー・入場時の光過敏の警告を配置します（[照明システム](./lights.md)） | 配置と設定を残したまま無効化し、ビルドから除外します |

## LTCGI の注意点

Scene に LTCGI と AudioLink があり、[視界エフェクト](./visual-effects.md) の「Effects を有効化」がオンのとき、コンソールの Effects タブから来訪者ごとに LTCGI のオン・オフと明るさを操作できます。

:::warning VRC Light Volumes がないとコンパイルエラーになります

LTCGI 1.7.4 は VRC Light Volumes が未導入だとコンパイルエラーになり、Audiorium も動作しません。VRC Light Volumes も合わせて導入してください（[トラブルシューティング](../help/troubleshooting.md#ltcgi-を導入するとコンパイルエラーが出る)）。

:::

- **VizVid で LTCGI 側から手動接続（Auto-Configure）していた場合**：ここのチェックを外しても解除されません。`LTCGI_Controller` の Inspector にある「Un-Configure」で解除してください。
- **壁や床に光が映らない場合**：対応シェーダーの設定が必要です（[トラブルシューティング](../help/troubleshooting.md#ltcgi-や-vrc-light-volumes-の光がワールドの壁や床に映らない)）。
- **LTCGI 自体の詳細設定**：[LTCGI 公式ドキュメント](https://ltcgi.dev/Getting%20Started/Setup/Controller)（英語）を参照してください。
