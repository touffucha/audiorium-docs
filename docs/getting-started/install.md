---
title: インストール
sidebar_position: 3
description: Audiorium をワールドのプロジェクトにインポートする順番と、インポート後の確認
---

# インストール

VRChat Creator Companion（VCC）で作成したワールドのプロジェクトへ、必要なパッケージと Audiorium をインポートします。
**次の順番でインポートすれば、依存関係によるコンパイルエラーを避けて導入できます。**（各パッケージの入手先は [動作環境と必要なパッケージ](./requirements.md)）

## インポートの順番

| 順番 | パッケージ | 対象 |
| --- | --- | --- |
| 1 | AudioLink・VRC Light Volumes・LTCGI（VCC で追加） | 構成に応じて必要（[早見表](./requirements.md#外部依存パッケージ)） |
| 2 | 動画プレイヤー（[YamaPlayer](https://github.com/koorimizuw/YamaPlayer/wiki/YamaPlayer-%E5%B0%8E%E5%85%A5%E6%89%8B%E9%A0%86) または [VizVid](https://xtlcdn.github.io/VizVid/docs/simple_ja.html)） | 必須 |
| 3 | Audiorium の unitypackage（本体） | 必須 |
| 4 | AudioriumLightingSystem の unitypackage（照明システム） | 購入した場合 |

:::warning 順番を間違えると止まるポイント

- **VizVid と VRC Light Volumes を両方使う場合**：必ず **VRC Light Volumes を先に**導入してください。VizVid を先に入れるとコンパイルエラーになる場合があります（対処：[トラブルシューティング](../help/troubleshooting.md#vizvid-と-vrc-light-volumes-を入れるとコンパイルエラーになるセーフモード)）。
- **照明システムは本体の後に導入**：本体より先にインポートすると、本体を入れるまでコンパイルエラーになります。
- **サンプルシーンを開く場合**：AudioLink・VRC Light Volumes・LTCGI の 3 つをすべて導入してください。不足していると一部 Prefab が Missing になります。

:::

:::tip 既存のワールドプロジェクトへ導入する場合

既存アセットとの干渉でエラーが出たときに原因を切り分けやすくするため、1 つずつインポートすることをおすすめします。

:::

## TMP Essentials の導入（表示された場合のみ）

インポート中に TMP Importer が表示されたら、「Import TMP Essentials」を押してください（未導入だとコンソールの文字が表示されません）。

![TMP Importer のウィンドウ](/img/install/tmp-importer.png)

導入後も文字化けする場合は [トラブルシューティング](../help/troubleshooting.md#コンソールの文字が表示されない) を参照してください。

## インストールを確認する

Unity 上部メニューの **Tools › Audiorium** に **Add Audiorium** が表示されれば完了です（照明システム導入時は **Add Lights** も表示されます）。

- 表示されない場合：[トラブルシューティング](../help/troubleshooting.md#tools--audiorium-のメニューが表示されない)
- 次のステップ：[クイックスタート](./quick-start.md)（Scene への配置と動作確認）
