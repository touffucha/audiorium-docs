---
title: 更新履歴
sidebar_position: 99
description: Audiorium のバージョンごとの変更履歴
hide_table_of_contents: true
---

# 更新履歴

<div className="changelog">

<details id="v0.26" className="changelog-version changelog-version--latest" open>
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.26</span>
    <span className="changelog-version__meta changelog-version__meta--latest">最新</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-12-14</span>
    <VersionLink id="v0.26" />
  </span>
  <span className="changelog-version__lead">照明システムの描画・処理負荷を軽減し、高負荷時に音が途切れにくくなるよう音声処理を見直しました。</span>
</summary>

<div id="v026-update" className="changelog-callout">
  <div className="changelog-callout__title">
    <span className="changelog-badge changelog-badge--notice">重要</span>
    <span>v0.14 以前からの更新手順</span>
  </div>

  詳しい手順は <a href="#v023-update">v0.23 の更新手順</a> を参照してください。

</div>

## 照明システム {#v026-lighting}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> ビームの描画と連動処理を軽量化

ムービングライトとパーライトのビーム描画を見直し、外から見たとき・ビームの中に入ったときともに描画負荷を軽減しました。

あわせて、映像の色を照明に反映する処理や VRC Light Volumes 連動時の負荷も軽減しています。

## スピーカーと音 {#v026-audio}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 高負荷時に音が途切れにくくなるよう音声処理を改善

音声処理とメモリ使用量を見直し、高負荷な環境でも音切れが起きにくくなるようにしました。

</details>

<details id="v0.25" className="changelog-version">
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.25</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-12-14</span>
    <VersionLink id="v0.25" />
  </span>
  <span className="changelog-version__lead">照明システムのビームの見え方を調整し、コンソールの表示不具合を修正しました。</span>
</summary>

<div id="v025-update" className="changelog-callout">
  <div className="changelog-callout__title">
    <span className="changelog-badge changelog-badge--notice">重要</span>
    <span>v0.14 以前からの更新手順</span>
  </div>

  詳しい手順は <a href="#v023-update">v0.23 の更新手順</a> を参照してください。

</div>

## 照明システム {#v025-lighting}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> ビームの中に入ったときの見え方を調整

ビームの中に入ったときに縁の見え方が変わらないよう、柔らかさを外から見たときと同じにしました。

<div className="changelog-section--fix">

## 不具合修正 {#v025-fixes}

### コンソール

- 半透明にした VRChat のパーソナルミラー越しにコンソールを見ると、画面外周の黒い縁だけが鏡の手前に表示される問題を修正しました。

</div>

</details>

<details id="v0.24" className="changelog-version">
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.24</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-12-09</span>
    <VersionLink id="v0.24" />
  </span>
  <span className="changelog-version__lead">コンソールのテーマ 16 種類のうち 11 種類を入れ替えました。</span>
</summary>

<div id="v024-update" className="changelog-callout">
  <div className="changelog-callout__title">
    <span className="changelog-badge changelog-badge--notice">重要</span>
    <span>v0.14 以前からの更新手順</span>
  </div>

  詳しい手順は <a href="#v023-update">v0.23 の更新手順</a> を参照してください。

</div>

## コンソール {#v024-console}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> テーマ 16 種類のうち 11 種類を入れ替え

![v0.24 のコンソールテーマ全 16 種類の一覧](/img/changelog/v024-console-themes.webp#full)

</details>

<details id="v0.23" className="changelog-version">
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.23</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-12-09</span>
    <VersionLink id="v0.23" />
  </span>
  <span className="changelog-version__lead">展示室サンプルシーンの一新、パッケージ構成の整理、照明システムの機能拡張とライトショー刷新、全体的な軽量化、外部スイッチによる Reverb Bypass の追加などを行いました。</span>
</summary>

<nav className="changelog-toc" aria-label="v0.23 の目次">
  <a href="#v023-update" className="changelog-toc__notice">更新手順</a>
  <a href="#v023-samples">サンプルシーン</a>
  <a href="#v023-lighting">照明システム</a>
  <a href="#v023-console">コンソール</a>
  <a href="#v023-setup">セットアップ</a>
  <a href="#v023-performance">軽量化</a>
  <a href="#v023-integrations">外部連携</a>
  <a href="#v023-fixes">不具合修正</a>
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

  上記の手順で入れ直した場合、Scene に配置済みのスピーカー・視聴位置・コンソール・照明の位置と回転、Inspector の各設定値は引き継がれる設計です（念のため、作業前にプロジェクトのバックアップを取ることを推奨します）。

</div>

## サンプルシーン {#v023-samples}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 展示室を一新

サンプルシーンの展示室を一新しました。スクリーンが見やすくなるよう、コンソール台の高さもわずかに低く調整しています。

<div className="changelog-media-grid">

![一新された展示室の全景](/img/changelog/v022-showroom-wide.webp#full)

![コンソールとスクリーン周りの視点](/img/changelog/v022-showroom-console.webp#full)

</div>

<p className="changelog-caption">一新されたサンプルシーンの展示室（左：全景／右：コンソールとスクリーン周り）</p>

### <span className="changelog-badge changelog-badge--add">追加</span> YamaPlayer 用と VizVid 用の 4 シーンを同梱

お使いの動画プレイヤーですぐ確認できるよう、本体 2 シーン・照明システム 2 シーンの計 4 シーン構成にしました。動画プレイヤーと `AudioriumSetup` はあらかじめ接続済みです。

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

また、1 台ずつ配置しなくてもすぐ演出を組めるよう、`Assets/Audiorium/LightingSystem/Prefabs/Presets/` に完成セットの Prefab を 3 種類（`LightSet_Simple`・`LightSet_Standard`・`LightSet_LiveHouse`）追加しました。Scene へドラッグするだけで、既存の配置を消さずにライトショーへ自動で接続されます。

![パーライトとブラインダーを含む照明システムの Inspector](/img/lights/inspector-many.png "パーライトとブラインダーが一覧に追加された照明システムの Inspector")

### <span className="changelog-badge changelog-badge--add">追加</span> VRC Light Volumes 連動と「Scene で向きを表示」を追加

照明システムの Inspector と各灯体の Inspector に「VRC Light Volumes」を追加しました（VRC Light Volumes 3 系に対応。動作確認済みバージョンは「[動作環境と必要なパッケージ](./getting-started/requirements.md)」を参照）。オンにすると照明の光がライトショーに連動してアバターや対応シェーダーの壁・床に当たります。Scene に `LightVolumeManager` がある場合はデフォルトでオンになります。

あわせて、配置時に照射方向を把握しやすくするため、選択した照明の向きを Scene ビューに線で表示する「Scene で向きを表示」を追加しました。

<div className="changelog-note">

※設定の詳細は「[照明システム：配置と設定](./setup/lights.md)」を参照してください。

</div>

### <span className="changelog-badge changelog-badge--update">変更・改善</span> ライトショーの制御を刷新

従来の MODE A / B の切り替えを廃止し、曲の展開に自然に沿うようライトショーを作り直しました。

- 音声のリズム成分（キック・スネア帯域など）から拍を検出するようにし、落ち着いたパートでも動きが途切れにくくなりました。
- 音の途切れや盛り上がりの変化に応じて、暗転や展開が切り替わるように調整しています。
- 小規模な部屋でも壁際のムービングライトが自然に動くよう調整しています。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> LED バーの造形・質感を刷新

LED バーの筐体モデルとレンズの質感を作り直しました。消灯時のレンズも空間の霧に自然に馴染むよう調整しています。

![作り直した LED バーのレンズと筐体のディテール](/img/changelog/v022-batten.webp "筐体とレンズの造形・質感を刷新した LED バー")

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 入場時の光過敏の警告の動作を変更

通行止めのコライダーを廃止し、ユーザーが同意ボタンを押すまでライトショーと視界エフェクトを停止する方式に変更しました。

<div className="changelog-note">

※設定方法は「[入場時の光過敏の警告](./setup/entry-notice.md)」を参照してください。

</div>

## コンソール {#v023-console}

### <span className="changelog-badge changelog-badge--add">追加</span> マテリアルに「ダークウッド」を追加し、カスタムマテリアルを保護

コンソールの枠と台座のマテリアルに、落ち着いた色味の「ダークウッド」を追加しました。

また、枠や台座のマテリアルを手動で差し替えた場合は Inspector に「カスタム」と表示されるようになり、設定の切り替えや自動更新時に製品マテリアルで上書きされないようにしました。Inspector で選び直すと製品のマテリアルに戻せます。

<div className="changelog-media-grid">

![床置きモデルのダークウッドマテリアル](/img/changelog/v022-darkwood-stand.webp#full)

![枠背面のダークウッドマテリアルとロゴ](/img/changelog/v022-darkwood-frame.webp#full)

</div>

<p className="changelog-caption">追加された「ダークウッド」マテリアル（左：床置きモデル／右：枠背面）</p>

### <span className="changelog-badge changelog-badge--add">追加</span> コンソール画面に液晶ガラスの質感を追加

コンソール画面に液晶ガラスの質感を追加しました。周囲の照明や色が UI の見やすさに干渉しにくい無彩色の反射に抑えています。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Reverb の残響グラフを刷新し、HF Decay の上限を変更

Sound Mode タブの Reverb グラフを、音の広がりが直感的に分かる「残響の山」表示へ作り直しました。スライダーを操作すると、対応する範囲が強調表示されます。

また、HF Decay の上限を Decay と同じ長さに揃え、Cathedral プリセットの初期値も合わせました。

![新しい Reverb グラフを備えたコンソールの Sound Mode タブ](/img/console/sound.webp "左下の Reverb グラフを「残響の山」表示へ刷新した Sound Mode タブ")

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Tips の対象項目と台詞を見直し

名前だけでは効果が分かりにくい項目を中心に Tips の対象を整理し、ミニキャラの台詞とツールチップを見直しました（Live タブの BLACKOUT や Speaker EQ の VOLUME にも追加）。

## セットアップ {#v023-setup}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 配布パッケージのフォルダー構成を整理

二重になっていた `Assets/Audiorium/Assets/` を廃止し、`Prefabs`・`Runtime`・`Editor`・`LightingSystem`（照明システム導入時）・`Samples` といった Unity の標準的な構成へ整理しました。サンプルが不要な場合は、インポート時に `Samples` のチェックを外すだけで除外できます。

### <span className="changelog-badge changelog-badge--add">追加</span> Inspector の表示言語に Scene 上のコンソール言語が連動

編集時に画面を確認しやすくなるよう、`AudioriumSetup` の Inspector で Language を切り替えると Scene ビュー上のコンソール表示言語も連動するようにしました。VRChat 上では従来どおり、対応言語の範囲で各ユーザーの言語設定に合わせて表示されます。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> Inspector のテーマプレビューと文言を改善

テーマのプレビュー表示を見やすく刷新し、Inspector 全体の文言を統一しました。Reverb が Off のプリセットでは Decay と HF Decay を操作不可にしています。

![刷新された 16 種類のテーマプレビュー一覧](/img/setup/console-themes.png "見やすく刷新されたコンソールのテーマプレビュー（全 16 種類）")

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 利用規約の免責表記を改訂

同梱している `License/LICENSE.txt` の免責表記を改訂しました。

## 軽量化 {#v023-performance}

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 照明システムの待機中・描画負荷を軽減

照明を消灯している間や、入場時の警告に同意する前の待機中は不要な更新を止めて負荷を抑えるようにしました。あわせて、ビーム描画や VRC Light Volumes 連動時の負荷も軽減しています。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 視界エフェクトの描画負荷を軽減

エフェクトをかけていない平常時の処理を見直し、VRChat 上での GPU 負荷を軽減しました。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> 音声処理の負荷を軽減

音声処理全体を見直し、再生中・動画停止中ともに負荷を軽減しました。

### <span className="changelog-badge changelog-badge--update">変更・改善</span> コンソール UI と Unity エディターの動作を軽快化

開いていないタブやコンソールから離れている間の不要な更新を抑えました。あわせて、オブジェクト数の多いワールドを Unity で編集しているときの引っかかりも軽減しています。

## 外部連携 {#v023-integrations}

### <span className="changelog-badge changelog-badge--add">追加</span> 外部スイッチから自分だけ残響を切る「Reverb Bypass」を追加

残響が苦手なユーザーが自分の耳だけ残響を切れるよう、外部スイッチ用イベントに `_ReverbBypassOn`・`_ReverbBypassOff`・`_ReverbBypassToggle` を追加しました。操作権限は不要で、切り替え状態は次回入場時も維持されます。

<div className="changelog-note">

※設定手順は「[LuraSwitch2 などから操作する](./setup/switches.md)」を参照してください。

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

<details id="v0.14" className="changelog-version">
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.14</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-11-20</span>
    <VersionLink id="v0.14" />
  </span>
  <span className="changelog-version__lead">コンソールの Tips モード、外部スイッチからの操作、コンソール枠・台座の「木目」マテリアルを追加しました。</span>
</summary>

## コンソール

### <span className="changelog-badge changelog-badge--add">追加</span> Tips モードを追加

コンソール上の各項目にカーソルを合わせると、ミニキャラが吹き出しで操作内容を説明する Tips モードを追加しました。

![コンソールの Tips モードでミニキャラが項目を説明している画面](/img/changelog/v014-tips.webp "カーソルを合わせた項目をミニキャラが吹き出しで説明する Tips モード")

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

※スピーカーと照明の配置、Inspector の設定は引き継がれる設計です（作業前のバックアップを推奨します）。

※v0.10 で使用していたファイルの一部がプロジェクトに残りますが、v0.14 時点の動作には通常影響ありません。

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

※設定手順は「[LuraSwitch2 などから操作する](./setup/switches.md)」を参照してください。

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
- プリセット名・説明、入場時の警告、視界エフェクトの注意文に、コンソールの TextMesh Pro フォントにない文字を入力するとエラーが発生する問題を修正しました（フォントに含まれない文字は、VRChat 側で対応している文字であれば VRChat 標準フォントで補完表示されます）。

</div>

</details>

</div>
