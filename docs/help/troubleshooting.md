---
title: トラブルシューティング
sidebar_position: 1
description: Inspector に表示される警告と、よくある問題の原因と対処方法
---

# トラブルシューティング

## Inspector に警告が表示される

問題がある場合、`AudioriumSetup` の Inspector 上部（Language の下）に黄色の警告が表示されます。まずここを確認してください。

| 警告 | 原因 | 対処方法 |
| --- | --- | --- |
| ビルド先が PC（Windows）ではありません | ビルド先が Android などになっている | **File › Build Settings** で PC（Windows）に切り替え（PC 専用） |
| TMP Essentials がプロジェクトにないため、コンソールの文字が表示されません | TMP Essentials が未導入 | 警告内の「TMP Essentials を導入」を押す |
| コンソールがありません | コンソールが削除された | Ctrl+Z で元に戻すか、`AudioriumSetup` を削除して Add Audiorium をやり直す（設定は初期化されます） |
| スピーカーがありません | スピーカーがすべて削除された | Ctrl+Z で元に戻すか、[スピーカー](../setup/speakers.md) の一覧で再度追加する |

## 導入・コンパイル時の問題

### Tools › Audiorium のメニューが表示されない

**原因**：Unity・VRChat SDK のバージョン不一致、またはコンパイルエラーが発生しています。

**対処方法**：[動作環境と必要なパッケージ](../getting-started/requirements.md) を確認し、Console にエラーがある場合は最初のエラー全文を添えて [お問い合わせ](#お問い合わせ) ください。

### Add Audiorium で「準備が終わっていません」と表示される

**原因**：Unity がスクリプトをコンパイル中です。

**対処方法**：Unity 画面右下の読み込み表示が消えてから、再度 **Tools › Audiorium › Add Audiorium** を実行します。

### 照明システムを本体より先にインポートした

**原因**：照明システム単体では動作せず、本体より先にインポートすると本体を導入するまで UdonSharp のコンパイルエラーが出ます。

**対処方法**：本体をインポートし、コンパイルが完了すると照明システム起因のエラーは解消されます。その後 **Tools › Audiorium › Add Audiorium** を実行します（手順：[インストール](../getting-started/install.md#インポートの順番)）。

### LTCGI を導入するとコンパイルエラーが出る

**原因**：LTCGI 1.7.4 の動作には VRC Light Volumes が必須です。

**対処方法**：VRC Light Volumes を導入します（バージョン：[動作環境と必要なパッケージ](../getting-started/requirements.md#外部依存パッケージ)）。

### VizVid と VRC Light Volumes を入れるとコンパイルエラーになる（セーフモード）

**原因**：動作確認済みバージョン（VizVid 1.8.3 / VRC Light Volumes 3.0.1）では、VizVid が入ったプロジェクトに後から VRC Light Volumes を追加すると、VizVid 側でコンパイルエラーが発生する場合があります。次のようなエラーが出ます。

```text
ScreenConfiguratorEditor.cs(114,32): error CS1061: 'ScreenConfigurator' does not contain a definition for 'CreateLightVolume'
```

**対処方法**：

1. Unity を閉じます（セーフモードの表示が出た場合は「Quit」を押します）。
2. VCC または ALCOM のパッケージ管理画面から、VizVid を除去します。
3. プロジェクトを再度開き、正常に開くことを確認します。
4. VCC または ALCOM で改めて VizVid をインストールします。
5. Unity 側で Ctrl+R などでリフレッシュし、VizVid の再インポート後に該当エラーが消えていることを確認します。

## 配置・接続時の問題

### Add Audiorium の後、スピーカーとコンソールが配置されない

**原因**：動画プレイヤーを選択せずに Add Audiorium を実行すると、未接続の `AudioriumSetup` のみが配置されます。

**対処方法**：Hierarchy で `AudioriumSetup` を選択し、接続する動画プレイヤーを Inspector の「動画プレイヤー」欄へドラッグします（[クイックスタート](../getting-started/quick-start.md#audiorium-を配置する)）。

### 「このシーンには AudioriumSetup がすでに配置されています。」と表示される

**原因**：Audiorium は 1 つの Scene に 1 つまでしか配置できません。

**対処方法**：

- **未接続の場合**：既存の `AudioriumSetup` を選択し、動画プレイヤーを「動画プレイヤー」欄へドラッグします。
- **差し替える場合**：同じ欄へ別の動画プレイヤーをドラッグします（[別の動画プレイヤーに差し替える](../setup/video-player.md#別の動画プレイヤーに差し替える)）。

### 動画プレイヤーに接続できない

対応しているのは YamaPlayer と VizVid です。「動画プレイヤー」欄へドラッグした際にダイアログが出る場合は以下を確認してください。

| 表示 | 原因 | 対処方法 |
| --- | --- | --- |
| この Scene にある、音源を持つ対応動画プレイヤーを 1 台選択してください。 | 未対応のオブジェクト、または別 Scene にある | YamaPlayer か VizVid のルート GameObject をドラッグする |
| ほかの Audiorium がこの動画プレイヤーに接続しています。 | `AudioriumSetup` が複製などで 2 つある | 不要な `AudioriumSetup` を削除する |

### 照明システムの Inspector に「別のライトショーに接続しています」と表示される

**原因**：Scene がすでに別のライトショーに接続しています。

**対処方法**：照明システムの Inspector にある「ライトショー」欄を空にしてから照明を配置します。

### Console に「VizVid に LTCGI を自動で接続できませんでした」と表示される

**原因**：VizVid のバージョンが動作確認済みと異なる場合など、自動接続に対応できない構成です。

**対処方法**：`LTCGI_Controller` の Inspector で、VizVid の Auto-Configure を押します。

## 動作・見た目・音の問題

### コンソールの文字やアイコンが欠けて見える

**原因**：ワールドが原点（0, 0, 0）から離れすぎていることなどにより、描画精度が落ちている場合があります。

**対処方法**：動画プレイヤーと `AudioriumSetup`（またはワールド全体）を原点付近へ移動します。

### LTCGI や VRC Light Volumes の光が、ワールドの壁や床に映らない

Unity 標準の Standard シェーダーは対応していません。光を映したいマテリアルを対応シェーダー（Filamented、Mochie Standard など）に切り替え、LTCGI と VRC Light Volumes を有効にしてください（サンプルシーンは Filamented を使用）。動画の光を映す場合は、[外部設定](../setup/external.md#ltcgi) で動画プレイヤーと LTCGI が接続されていることも確認します。

各シェーダーの設定手順：

- [LTCGI 対応シェーダー一覧](https://ltcgi.dev/Getting%20Started/Installation/Compatible_Shaders)（英語）
- [Filamented：Standard マテリアルの一括置換](https://gitlab.com/s-ilent/filamented/-/wikis/ja/1.-%E3%81%AF%E3%81%98%E3%82%81%E3%81%AB#マテリアルの一括置換) / [LTCGI・VRC Light Volumes の設定](https://gitlab.com/s-ilent/filamented/-/wikis/ja/4.-%E5%A4%96%E9%83%A8%E3%83%84%E3%83%BC%E3%83%AB%E9%80%A3%E6%90%BA#vrc-light-volumes-vrclv)
- [Mochie Standard：一括置換](https://github.com/MochiesCode/Mochies-Unity-Shaders/wiki/Utilities#swap-shaders)（英語） / [LTCGI・VRC Light Volumes の設定](https://github.com/MochiesCode/Mochies-Unity-Shaders/wiki/Standard-Shader#ltcgi)（英語）

### Play モードで音が鳴らない

**原因**：動画の外部 URL は Play モードでは再生できません（VRChat SDK 3.10.6 時点）。

**対処方法**：ビルドして VRChat で確認します（[クイックスタート](../getting-started/quick-start.md#ビルドして-vrchat-で確認する)）。

### コンソールの Effects タブが表示されない

**原因**：「Effects を有効化」がオフ、または Scene に AudioLink が配置されていません。

**対処方法**：「視界エフェクト」の「Effects を有効化」と、「外部設定」の「AudioLink」をオンにします。「入手先を開く」が表示される場合は、先に VCC で AudioLink を追加してください。

### 外部設定に「照明システム」が表示されない

**原因**：照明システム（拡張パッケージ）が未導入です。

**対処方法**：本体の後に照明システムをインポートします。

### コンソールの文字が表示されない

**原因**：TextMesh Pro の Essentials（TMP Essentials）がプロジェクトに入っていません。

**対処方法**：

- **Inspector に警告が出ている**：警告の「TMP Essentials を導入」を押します。
- **導入後も文字が四角のまま**：Unity を再起動します（TMP Essentials 導入直後は Unity 側でフォントが正しく反映されない場合があります）。

### プリセットの名前を変更できない

**原因**：名前が空、ほかのプリセットと重複、またはカードに収まらない長さのため元に戻されています（[Sound Mode](../setup/sound-mode.md#名前と説明)）。

## お問い合わせ

解決しない場合は、次の情報を添えて BOOTH ショップのメッセージよりお問い合わせください。

- Audiorium のバージョン
- Unity と VRChat SDK のバージョン
- 動画プレイヤーの名称とバージョン
- Unity の Console に出た最初のエラーの全文
