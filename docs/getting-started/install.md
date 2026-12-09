---
title: インストール
sidebar_position: 3
description: Audiorium をワールドのプロジェクトにインポートする順番と、インポート後の確認
---

# インストール

VRChat Creator Companion（VCC）で作成したワールドのプロジェクトに導入します。必要なパッケージは先に [動作環境と必要なパッケージ](./requirements.md) を確認してください。

## インポートの順番

| 順番 | パッケージ | 必要な場合 |
| --- | --- | --- |
| 1 | AudioLink・VRC Light Volumes・LTCGI（VCC で追加） | 構成に応じて必要（[早見表](./requirements.md#外部依存パッケージ)） |
| 2 | 動画プレイヤー（[YamaPlayer](https://github.com/koorimizuw/YamaPlayer/wiki/YamaPlayer-%E5%B0%8E%E5%85%A5%E6%89%8B%E9%A0%86) か [VizVid](https://xtlcdn.github.io/VizVid/docs/simple_ja.html)） | 必須 |
| 3 | Audiorium の unitypackage（本体） | 必須 |
| 4 | AudioriumLightingSystem の unitypackage（照明システム） | 購入した場合 |

:::tip 既存のプロジェクトへインポートする場合

既存アセットとの干渉でエラーが発生することがあります。原因を特定しやすくするため、1 つずつインポートしてください。

:::

:::warning インポート時の注意

- **VizVid と VRC Light Volumes を両方導入する場合**：VRC Light Volumes を先に導入します。動作確認済みバージョン（VizVid 1.8.3 / VRC Light Volumes 3.0.1）では、VizVid を先に導入するとコンパイルエラーになる場合があります（[トラブルシューティング](../help/troubleshooting.md#vizvid-と-vrc-light-volumes-を入れるとコンパイルエラーになるセーフモード)）。
- **照明システムは本体の後に導入**：先にインポートすると、本体をインポートするまでコンパイルエラーになります（照明システム単体では動作しません）。
- **サンプルシーンを開く場合**：AudioLink・VRC Light Volumes・LTCGI の 3 つをすべて追加します。不足していると一部 Prefab が Missing になります。

:::

:::warning TMP Importer が表示された場合

TMP Essentials がないとコンソールの文字が表示されません。ウィンドウが表示されたら「Import TMP Essentials」を押してください。

![TMP Importer のウィンドウ](/img/install/tmp-importer.png)

導入後も Scene ビューのコンソールが文字化けしている場合は、[トラブルシューティング](../help/troubleshooting.md#コンソールの文字が表示されない) を参照してください。

:::

## インストールを確認する

メニューの **Tools › Audiorium** に **Add Audiorium** が表示されれば完了です（照明システム導入時は **Add Lights** も表示されます）。

表示されない場合は [トラブルシューティング](../help/troubleshooting.md#tools--audiorium-のメニューが表示されない) を参照してください。
