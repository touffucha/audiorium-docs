---
title: 更新履歴
sidebar_position: 99
description: Audiorium のバージョンごとの変更履歴
hide_table_of_contents: true
---

# 更新履歴

<div className="changelog">

<div className="changelog-upcoming">
  <span className="changelog-upcoming__name">v1.0.0</span>
  <span className="changelog-version__meta">発売準備中</span>
  <span>β テストのフィードバックをもとに正式リリース版を仕上げています。</span>
</div>

<details className="changelog-version changelog-version--latest" open>
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.23</span>
    <span className="changelog-version__meta changelog-version__meta--latest">最新</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-12-09</span>
  </span>
  <span className="changelog-version__lead">展示室サンプルシーンの全面刷新、パッケージ構成の整理、照明システムの機能拡張とライトショー刷新、実行時・Unity エディターの負荷軽減、外部スイッチによる Reverb Bypass の追加などを行いました。</span>
</summary>

<nav className="changelog-toc" aria-label="v0.23 の目次">
  <a href="#v023-update" className="changelog-toc__notice">更新手順</a>
  <a href="#v023-samples">サンプルシーン</a>
  <a href="#v023-lighting">照明システム</a>
  <a href="#v023-console">コンソール</a>
  <a href="#v023-setup">セットアップ</a>
  <a href="#v023-performance">軽量化</a>
  <a href="#v023-integrations">外部連携</a>
  <a href="#v023-fixes" className="changelog-toc__fix">不具合修正</a>
</nav>

<div id="v023-update" className="changelog-callout">
  <div className="changelog-callout__title">
    <span className="changelog-badge changelog-badge--notice">重要</span>
    <span>前の β 版（v0.10〜v0.14）からの更新手順</span>
  </div>

  v0.23 では配布パッケージのフォルダー構成を整理しました。前の β 版が入っているプロジェクトへそのまま上書きインポートすると、旧パスのファイルが残りコンパイルエラーになります。次の手順で入れ直してください。

  1. 作業中の Scene を保存し、空の Scene（新規 Scene）を開きます（削除時に Scene 内の参照が切れるのを防ぐため）。
  2. Project ウィンドウで `Assets/Audiorium` フォルダーを削除します（同フォルダー内に独自ファイルや自作マテリアルを置いている場合は、先に別フォルダーへ退避してください）。
  3. 本体（`Audiorium`）の unitypackage をインポートし、照明システムを導入している場合は続けて `AudioriumLightingSystem` をインポートします。
  4. 作業中の Scene を開きます。コンソール・台座・視界エフェクトが自動で v0.23 へ更新されるので、完了後に Scene を保存します。

  `Assets/Audiorium` を削除して入れ直しても、Scene に配置済みのスピーカー・視聴位置・コンソール・照明の位置と回転、Inspector の各設定値（Sound Mode のプリセット、Effects の設定、操作権限など）はそのまま引き継がれます。

  <div className="changelog-note">

  ※v1.0.0 の発売以降はフォルダー構成を維持し、上書きインポートのみで更新できる運用にします。

  </div>
</div>

## サンプルシーン {#v023-samples}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 展示室のモデル・空間・ライティングを全面刷新

サンプルシーンの展示室を一新しました。建築モデル・音響パネル・床グレーチング・スピーカー配置・ベイク済みライティングを見直し、実運用に近い空間で音響と照明の演出を確認できるようになりました。展示室刷新に伴う容量・メモリ負荷の増加を抑えるため、スピーカーの網・床の格子・大きな台座の木目など視認性が重要な箇所は 2048 px の高画質を維持しつつ、そのほかのテクスチャを最適化しています。

<div className="changelog-media-grid">

![刷新された展示室の全景](/img/changelog/v022-showroom-wide.webp "full")

![コンソールとスクリーン周りの視点](/img/changelog/v022-showroom-console.webp "full")

</div>

<p className="changelog-caption">刷新されたサンプルシーンの展示室（左：全景／右：コンソールとスクリーン周り）</p>

### <span className="changelog-badge changelog-badge--add">追加</span> YamaPlayer 用と VizVid 用の 4 シーンを同梱

サンプルシーンを動画プレイヤーごとに用意し、本体 2 シーン・照明システム 2 シーンの計 4 シーン構成にしました。動画プレイヤーと `AudioriumSetup` はあらかじめ接続済みです。

| サンプルシーン | 動画プレイヤー | シーンファイル | 同梱パッケージ |
| --- | --- | --- | --- |
| 照明システムなし | YamaPlayer | `AudioriumNoLighting_YamaPlayer.unity` | Audiorium（本体） |
| 照明システムなし | VizVid | `AudioriumNoLighting_VizVid.unity` | Audiorium（本体） |
| 照明システムあり | YamaPlayer | `Audiorium_YamaPlayer.unity` | AudioriumLightingSystem（照明システム） |
| 照明システムあり | VizVid | `Audiorium_VizVid.unity` | AudioriumLightingSystem（照明システム） |

<div className="changelog-note">

※いずれも `Assets/Audiorium/Samples/Scenes/` に格納しています。詳細は「[サンプルシーン](./getting-started/sample-scene.md)」を参照してください。

</div>

## 照明システム {#v023-lighting}

### <span className="changelog-badge changelog-badge--add">追加</span> パーライト・ブラインダーと完成セットの Prefab を追加

照明の種類に「パーライト」と「ブラインダー」を追加しました。パーライトは個別の Inspector の「光のグループ」で暖色（A）／寒色（B）を切り替えられ、拍に合わせて交互に発光します。

また、`Assets/Audiorium/LightingSystem/Prefabs/Presets/` に灯体をまとめた完成セットの Prefab を 3 種類（`LightSet_Simple`・`LightSet_Standard`・`LightSet_LiveHouse`）追加しました。Scene へドラッグするだけで、既存の配置を消さずにライトショーへ自動で接続されます。

![パーライトとブラインダーを含む照明システムの Inspector](/img/lights/inspector-many.png)

<p className="changelog-caption">パーライトとブラインダーが一覧に追加された照明システムの Inspector</p>

### <span className="changelog-badge changelog-badge--add">追加</span> VRC Light Volumes 連動と「Scene で向きを表示」を追加

照明システムの Inspector と各灯体の Inspector に「VRC Light Volumes」を追加しました（VRC Light Volumes 3 以降に対応）。オンにすると照明の光がライトショーに連動してアバターや対応シェーダーの壁・床に当たります。Scene に `LightVolumeManager` がある場合はデフォルトでオンになります。

あわせて、選択した照明の照射方向を Scene ビューに線で表示する「Scene で向きを表示」を追加しました。また、小規模な部屋でも壁際のムービングライトが自然に機能するよう自動判定を調整しました。

<div className="changelog-note">

※設定の詳細は「[照明システム：配置と設定](./setup/lights.md)」を参照してください。

</div>

### <span className="changelog-badge changelog-badge--update">変更・改善</span> ライトショーの制御を刷新

従来の MODE A / B の切り替えを廃止し、音楽への追従性を中心にライトショーを作り直しました。

- キックとスネアの両方から拍を取得し、A メロでもキックに合わせて動き続けます。
- 曲のブレイク（音の止まり）やサビの勢いに応じて、暗転・ビルドアップ（盛り上がり）・展開が切り替わります。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> LED バーの造形・質感と霧の表現を改善

LED バーの筐体モデル・レンズのディテール・マテリアルを作り直しました。あわせて、消灯時のレンズが空間の霧に自然に馴染むようシェーダーを調整しました。

![作り直した LED バーのレンズと筐体のディテール](/img/changelog/v022-batten.webp)

<p className="changelog-caption">筐体とレンズの造形・質感を刷新した LED バー</p>

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 入場時の光過敏の警告の動作を変更

通行止めのコライダー（バリア）を廃止しました。入場時に警告が表示されている間、ユーザーが同意ボタンを押すまでライトショーと視界エフェクトを自動で停止する方式に変更しています。

<div className="changelog-note">

※設定方法は「[入場時の光過敏の警告](./setup/entry-notice.md)」を参照してください。

</div>

## コンソール {#v023-console}

### <span className="changelog-badge changelog-badge--add">追加</span> マテリアルに「ダークウッド」を追加し、カスタムマテリアルを保護

コンソールの枠と台座のマテリアルに、落ち着いた色味の 4 つ目の選択肢「ダークウッド」を追加しました。

また、枠や台座のマテリアルを手動で差し替えた場合は Inspector に「カスタム」と表示されるようになり、マテリアルの切り替えやパッケージ更新時の自動更新でも差し替えたマテリアルが上書きされなくなりました。Inspector で選び直すと製品のマテリアルに戻せます。

<div className="changelog-media-grid">

![床置きモデルのダークウッドマテリアル](/img/changelog/v022-darkwood-stand.webp "full")

![枠背面のダークウッドマテリアルとロゴ](/img/changelog/v022-darkwood-frame.webp "full")

</div>

<p className="changelog-caption">追加された「ダークウッド」マテリアル（左：床置きモデル／右：枠背面）</p>

### <span className="changelog-badge changelog-badge--add">追加</span> コンソール画面に液晶ガラスの質感を追加

コンソール画面に無彩色の液晶ガラス表現を追加しました。周囲の照明や色が UI に干渉しにくい自然な反射と質感に調整しています。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Reverb の残響グラフを刷新し、HF Decay の上限を変更

Sound Mode タブの Reverb グラフを、実測の残響特性に合わせた「残響の山」表示へ作り直しました。スライダーを操作すると、対応する範囲が強調表示されます。

また、HF Decay の上限を Decay と同じ長さに変更し、Cathedral プリセットの初期値も合わせました。

![新しい Reverb グラフを備えたコンソールの Sound Mode タブ](/img/console/sound.webp)

<p className="changelog-caption">左下の Reverb グラフを「残響の山」表示へ刷新した Sound Mode タブ</p>

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Tips の対象項目と台詞を見直し

英語名だけでは効果を想像しにくい項目を中心に Tips の対象を整理し、ミニキャラの台詞とツールチップの文言を分かりやすく見直しました。Live タブの BLACKOUT や Speaker EQ の VOLUME にも Tips を追加しています。

## セットアップ {#v023-setup}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 配布パッケージのフォルダー構成を整理

二重になっていた `Assets/Audiorium/Assets/` を廃止し、トップ階層を `README_JP.txt`・`README_EN.txt`・`License`・`Prefabs`・`Runtime`・`Editor`・`LightingSystem`（照明システム導入時）・`Samples` に整理しました。

- 照明システム関連のファイルを `LightingSystem/` に集約しました。
- サンプルシーンとサンプル専用アセットを `Samples/` に集約しました。サンプルが不要な場合は、インポート時に `Samples` のチェックを外すだけで除外できます。

### <span className="changelog-badge changelog-badge--add">追加</span> Inspector の表示言語に Scene 上のコンソール言語が連動

`AudioriumSetup` の Inspector で Language を切り替えると、Scene ビューに配置されたコンソールの表示言語も連動して切り替わるようになりました。VRChat 上では従来どおり各ユーザーの言語に合わせて表示されます。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Inspector のテーマプレビュー・操作感・文言を改善

テーマのプレビュー表示を見やすく刷新し、Inspector 全体の文言と表記を統一しました。また、Inspector 操作時の引っかかりを軽減し、Reverb が Off のプリセットでは Decay と HF Decay を「Off」と表示して操作不可にしました。

![刷新された 16 種類のテーマプレビュー一覧](/img/setup/console-themes.png)

<p className="changelog-caption">見やすく刷新されたコンソールのテーマプレビュー（全 16 種類）</p>

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 利用規約の免責表記を改訂

同梱している `License/LICENSE.txt` の免責条項を、現状提供・仕様変更・損害免責に関する標準的な表現へ改訂しました。

## 軽量化 {#v023-performance}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 照明システムの待機中・描画負荷を軽減

- コンソールで照明をオフ（または明るさ 0）にして消灯した後や、入場時の光過敏の警告に同意する前の待機中、ムービングライトの駆動計算・ビーム情報の転送・フォグ更新を休止するようにしました。
- 入場時の光過敏の警告を閉じた後の不要な毎フレーム更新を停止しました。
- ムービングライトのビーム描画と、消灯時の VRC Light Volumes 制御を軽量化しました。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 視界エフェクトの GPU・追従負荷を軽減

- 揺れ・グリッチ・色収差が発生していない平常時の画面読み取り回数を 3 回から 1 回へ削減し、BEAT エフェクトを使っていないときの余分な再読み取りも省きました。
- 頭への追従処理も、頭の位置や向きが動いたときだけ更新するようにしました。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 音声処理と待機中の負荷を軽減

- 音声分配処理の負荷を全体的に軽減しました。
- 動画停止中の待機負荷を約半減し、再生終了時の無音処理も軽量化しました。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> コンソール UI と Unity エディター操作を軽快化

- コンソール上で開いていないタブの不要な毎フレーム更新を停止し、コンソールから離れている間の画面内トグル状態のチェック頻度を抑えました。
- オブジェクト数の多いワールドを Unity で編集しているときのバックグラウンド監視や自動更新処理を軽量化し、エディター操作時の引っかかりを軽減しました。

## 外部連携 {#v023-integrations}

### <span className="changelog-badge changelog-badge--add">追加</span> 外部スイッチから自分だけ残響を切る「Reverb Bypass」を追加

外部スイッチ用イベントに `_ReverbBypassOn`・`_ReverbBypassOff`・`_ReverbBypassToggle` を追加しました。押したユーザー本人の残響のみをオン・オフでき、操作権限は不要です。切り替え状態はユーザーごとに保存され、次回入場時も維持されます。

<div className="changelog-note">

※設定手順は「[スイッチから操作する](./setup/switches.md)」を参照してください。

</div>

<div className="changelog-section--fix">

## 不具合修正 {#v023-fixes}

### スピーカーと音

- 曲を切り替えた際、前の曲が一瞬鳴る問題を修正しました。
- Sound Mode の EQ 周波数表示が、Inspector とコンソールで 59 Hz / 60 Hz と食い違う問題を修正しました。
- 動画プレイヤーを差し替えた際、Stereo Mix・Subwoofer の届く範囲が前のプレイヤー設定のままになる問題を修正しました。

### コンソール

- 操作権限のないユーザーが Live タブのキューを離すと、ほかのユーザーが押し続けているキューが解除される問題を修正しました。
- ほかのユーザーが切り替えたスイッチを押した際、オンとオフの操作音が逆になる問題を修正しました。
- ボタンを押したままタブを切り替えると、押された状態のまま残る問題を修正しました。
- Speaker EQ タブのスピーカー配置図で点を押してもスピーカーが選択されない問題を修正しました。
- 手持ちモデルでコンソールを持ち歩いた際、スピーカー配置図のコンソール位置が現在位置へ更新されない問題を修正しました。
- 入場時にコンソールが非表示の場合、Slot と Tips の保存した設定が復元されない問題を修正しました。
- 言語を切り替えても、表示中の Tips の吹き出しが前の言語のまま残る問題を修正しました。

### 視界エフェクト

- VR 環境で視界エフェクト・Echo・Invert が正しく描画されない問題を修正しました。
- 視界エフェクトの描画範囲外にカメラがあるときも、不要な描画処理が行われる問題を修正しました。

### 照明システム

- ムービングライトが上限の 16 台を超えていると、照明を削除できなくなる問題を修正しました。
- 外部設定の「照明システム」をオフにした際、`AudioriumLights` の外に配置した照明が無効化されない問題を修正しました。

### 外部連携

- 部屋の Prefab の中に入れ子で配置した動画プレイヤーに接続できない問題を修正しました。
- VizVid を配置した直後に LTCGI を接続すると、画面の光が映らない問題を修正しました。
- VizVid のフェード時間が長い場合、ミュート解除後に音量が二重に下がる問題を修正しました。
- VizVid の LTCGI のチェックを外した際、自分で追加した `LTCGI_Screen` コンポーネントまで削除される問題を修正しました。
- 別の Scene にある LTCGI を数えて「接続済み」と表示される問題を修正しました。

### セットアップ・Inspector

- TMP Essentials を導入する前に Add Audiorium を実行すると処理が止まる問題を修正しました。
- コンポーネントの Inspector に表示される各欄の説明（ツールチップ）が空になる問題を修正しました。
- 音声バッファの切り替えが 1 回の Undo で元に戻らない問題を修正しました。

</div>

</details>

<details className="changelog-version">
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.14</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-11-20</span>
  </span>
  <span className="changelog-version__lead">コンソールの Tips モード、外部スイッチからの操作、コンソール枠・台座の「木目」マテリアルを追加しました。</span>
</summary>

## コンソール

### <span className="changelog-badge changelog-badge--add">追加</span> Tips モードを追加

コンソール上の各項目にカーソルを合わせると、ミニキャラが吹き出しで操作内容を説明する Tips モードを追加しました。

![コンソールの Tips モードでミニキャラが項目を説明している画面](/img/changelog/v014-tips.webp)

<p className="changelog-caption">カーソルを合わせた項目をミニキャラが吹き出しで説明する Tips モード</p>

<div className="changelog-note">

※ユーザーはコンソール上で Tips モードのオン・オフを切り替えられます。

※入場時に Tips モードをオンにしておくかは、`AudioriumSetup` の Inspector の「詳細」にある「Tips を有効にする」で変更できます（初期設定はオン）。

</div>

### <span className="changelog-badge changelog-badge--add">追加</span> マテリアルに「木目」を追加

コンソールの枠と台座のマテリアルに「木目」を追加しました。「枠のみ」モデルでもマテリアルを選択できるようになりました。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> VR での文字の視認性を改善

コンソールの UI 描画を見直し、VR 環境で文字のギザギザが目立ちにくくなりました。

## セットアップ

### <span className="changelog-badge changelog-badge--add">追加</span> 以前のバージョンで配置した Scene の自動更新に対応

v0.14 の 2 つの unitypackage を上書きインポートすると、以前のバージョンで配置したコンソール・台座・視界エフェクトを自動で更新するようにしました。

<div className="changelog-note">

※スピーカーと照明の配置、Inspector の設定はそのまま残ります。

※v0.10 で使っていたファイルの一部はプロジェクトに残りますが、動作には影響しません。

</div>

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Add Audiorium 実行時の動作を変更

- 動画プレイヤーを選択している場合：その動画プレイヤーに接続した状態で配置します。
- 動画プレイヤーを選択していない場合：未接続の `AudioriumSetup` を配置し、選択した状態にします。

<div className="changelog-note">

※`AudioriumSetup` は 1 つの Scene に 1 つだけ配置できます。2 つ目を配置しようとすると確認ダイアログが表示され、配置されません。

</div>

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Inspector の初期言語設定と Play モード中の保護を追加

- Inspector の言語の初期設定を Unity の表示言語に合わせて自動で決めるようにしました。
- Play モード中は Audiorium の Inspector を誤って操作できないようにしました。

## 外部連携

### <span className="changelog-badge changelog-badge--add">追加</span> 外部スイッチからの操作に対応

LuraSwitch2、UI の Button、自作の UdonSharp などから、FX Bypass・Reverb・プリセットを操作できるようになりました。

<div className="changelog-note">

※スイッチの送り先として、`AudioriumSetup` の中に `SwitchEvents` オブジェクトを配置します（Add Audiorium 実行時および自動更新時に生成）。

※設定手順は「[スイッチから操作する](./setup/switches.md)」を参照してください。

</div>

<div className="changelog-section--fix">

## 不具合修正

### Add Audiorium

- 高い場所（湖の上のテラスなど）に動画プレイヤーを配置すると、視聴位置とスピーカーが下の地面（湖面など）に配置される場合がある問題を修正しました。

### スピーカーと音

- スピーカー一覧でチェックを外して入れ直したスピーカーのみ、ほかのスピーカーより約 6 dB 大きく鳴る問題を修正しました。
- VizVid でミュートを解除した後、音量が正しく戻らない場合がある問題を修正しました。
- スピーカーから `AudioriumSpeaker` コンポーネントを削除すると、セットアップが停止する問題を修正しました。

### コンソール

- 操作権限のないユーザーのコンソールで、ほかのユーザーが全体（Kill）ボタンを押してもボタンが点灯しない問題を修正しました。
- VR 環境でコンソールの UI の一部が片目にしか表示されない場合がある問題を修正しました。
- コンソールの FX Bypass の表示が途中で止まる問題を修正しました。

### 照明システム

- 照明を追加・削除すると、縦向きに配置したトラスが横向きに戻る問題を修正しました。
- トラスの長さを変更すると、トラスに吊った照明が削除される場合がある問題を修正しました。
- 照明をすべて削除すると、入場時の光過敏の警告も削除される問題を修正しました。

### 外部連携

- 外部設定の「LTCGI」をオフにすると、YamaPlayer に自分で追加した `LTCGI_Screen` コンポーネントも削除される問題を修正しました。
- LTCGI を後から導入すると、コンソールの LTCGI スイッチが機能しない問題を修正しました。
- コンソールの LTCGI Light スライダーで明るさを変更しても、2 回目以降の変更が反映されない問題を修正しました。

### Inspector

- Inspector を開いただけで Scene が変更済みの状態になる問題を修正しました。
- Unity エディターのテーマを Light にしている場合、EQ のグラフと 0 dB の目盛りがほとんど見えない問題を修正しました。
- Inspector のスライダーを動かした直後に、別のプリセットやオブジェクトを選択したり Ctrl+Z を押したりすると変更した値が消える場合がある問題を修正しました。
- プリセット名・説明、入場時の警告、視界エフェクトの注意文に、コンソールの TextMesh Pro フォントにない文字を入力するとエラーが発生する問題を修正しました（フォントに含まれない文字は VRChat 標準フォントで表示されます）。

</div>

</details>

</div>
