---
title: 更新履歴
sidebar_position: 99
description: Audiorium のバージョンごとの変更履歴
hide_table_of_contents: true
---

# 更新履歴

<div className="changelog">

<details id="v1.0.0" className="changelog-version changelog-version--latest" open>
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v1.0.0</span>
    <span className="changelog-version__meta changelog-version__meta--latest">最新</span>
    <span className="changelog-version__meta">2026-12-17</span>
    <VersionLink id="v1.0.0" />
  </span>
  <span className="changelog-version__lead">Audiorium の正式リリース版です。β v0.26 以降、照明システムの Auto 演出の改善、テーマの入れ替え、サンプルシーンの更新、Inspector の更新通知の追加、各所の不具合修正を行いました。</span>
</summary>

<div id="v100-update" className="changelog-callout">
  <div className="changelog-callout__title">
    <span className="changelog-badge changelog-badge--notice">重要</span>
    <span>β 版からの更新手順</span>
  </div>

  作業前にプロジェクトのバックアップを取り、`Assets/Audiorium` 内に置いた自作ファイルを別のフォルダーへ移してください。

  1. 作業中のシーンを保存し、空のシーンを開きます。
  2. Project ウィンドウで `Assets/Audiorium` フォルダーを削除します。
  3. 本体をインポートします。照明システムも使う場合は、本体に続けてインポートしてください。
  4. 元のシーンを開き、自動更新が完了したらシーンを保存します。

</div>

## 照明システム {#v100-lighting}

- Auto でサビに入ると、ムービングライトのビームが扇状に開き、白い光に舞台側から順に色が戻るようにしました。
- Auto の A メロで、キックへの反応を速め、床置きのムービングライトもキックに合わせて光るようにしました。
- Auto で、ボーカルだけが残る短い間をブレイクとして検出するようにしました。
- 曲の切り替えやシークの直後に、前の曲の反応が残らないようにしました。
- 照明システムと VRC Light Volumes 連動時の処理を見直し、不要な更新や描画計算を省きました。

## コンソール {#v100-console}

- テーマの「White」を「Navy」に入れ替えました（全 16 種類）。「White」を選んでいた場合は、更新後に既定の「Graphite」になります。

## スピーカー・音響 {#v100-audio}

- Sound Mode の初期プリセット「Cinema」で、Subwoofer の設定を調整しました。

## サンプルシーン {#v100-samples}

- 展示室のコンソール台座、ステージ周り、壁面の駆動部を更新し、床下に支柱を追加しました。
- 照明システム付きのサンプルシーンで、キックに合わせて床下の縁の光が舞台側から後方へ流れ、縁の光と照明のビームが水面に映り込むようにしました。
- YamaPlayer 用サンプルシーンの待機画面を更新し、プレイリストを外しました。

## セットアップ・システム {#v100-system}

- 新しいバージョンが公開されたとき、`AudioriumSetup` と照明システムの Inspector の上部に更新履歴へのリンクを表示するようにしました。
- 同梱の README とライセンス表記を正式版向けに改訂しました。

<div className="changelog-section--fix">

## 不具合修正 {#v100-fixes}

- パーライトを正面から見たとき、光の中に丸い切れ目が見える不具合を修正しました。
- コンソールの Speaker EQ タブで、選択中のスピーカー名や長いスピーカー名が「L R」表示と重なる不具合を修正しました。
- Inspector の Sound Mode で、Level スライダーの 0 dB 目盛りがつまみの中心からずれて表示される不具合を修正しました。

</div>

</details>

<details id="v0.26" className="changelog-version">
<summary>
  <span className="changelog-version__head">
    <span className="changelog-version__name">v0.26</span>
    <span className="changelog-version__meta">β</span>
    <span className="changelog-version__meta">2026-12-15</span>
    <VersionLink id="v0.26" />
  </span>
  <span className="changelog-version__lead">照明システムと音声処理を軽量化し、コンソールの表示不具合を修正しました。</span>
</summary>

<div id="v026-update" className="changelog-callout">
  <div className="changelog-callout__title">
    <span className="changelog-badge changelog-badge--notice">重要</span>
    <span>v0.14 以前からの更新手順</span>
  </div>

  詳しい手順は <a href="#v023-update">v0.23 の更新手順</a> を参照してください。

</div>

## 照明システム {#v026-lighting}

- ムービングライト・パーライトのビーム描画と、VRC Light Volumes 連動時の処理負荷を軽減しました。
- ビームの中に入ったときの縁の見え方を、外から見たときと揃えました。

## スピーカー・音響 {#v026-audio}

- 音声処理の負荷とメモリ使用量を軽減しました。

<div className="changelog-section--fix">

## 不具合修正 {#v026-fixes}

- 半透明にした VRChat のパーソナルミラー越しにコンソールを見ると、画面外周の黒い縁だけが鏡の手前に表示される不具合を修正しました。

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

- テーマ 16 種類のうち 11 種類を入れ替えました。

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
  <span className="changelog-version__lead">展示室サンプルシーンの一新、パッケージ構成の整理、照明システムの機能拡張と全体的な軽量化、外部スイッチによる Reverb Bypass の追加などを行いました。</span>
</summary>

<nav className="changelog-toc" aria-label="v0.23 の目次">
  <a href="#v023-update" className="changelog-toc__notice">更新手順</a>
  <a href="#v023-samples">サンプルシーン</a>
  <a href="#v023-lighting">照明システム</a>
  <a href="#v023-console">コンソール</a>
  <a href="#v023-audio">スピーカー・音響</a>
  <a href="#v023-integrations">外部連携</a>
  <a href="#v023-system">セットアップ・システム</a>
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

- **展示室を一新しました。**
  - スクリーンが見やすくなるよう、コンソール台の高さもわずかに低く調整しています。

<div className="changelog-media-grid">

![一新された展示室の全景](/img/changelog/v022-showroom-wide.webp#full)

![コンソールとスクリーン周りの視点](/img/changelog/v022-showroom-console.webp#full)

</div>

<p className="changelog-caption">一新されたサンプルシーンの展示室（左：全景／右：コンソールとスクリーン周り）</p>

- **YamaPlayer 用と VizVid 用の 4 シーンを同梱しました。**
  - 本体 2 シーン・照明システム 2 シーンの計 4 シーン構成とし、動画プレイヤーと `AudioriumSetup` を接続済みで格納しています（詳細：[サンプルシーン](./getting-started/sample-scene.md)）。

## 照明システム {#v023-lighting}

- **照明の種類に「パーライト」「ブラインダー」と、完成セットの Prefab を追加しました。**
  - パーライトは個別の Inspector の「光のグループ」で暖色（A）／寒色（B）を切り替えられ、拍に合わせて交互に発光します。
  - `Assets/Audiorium/LightingSystem/Prefabs/Presets/` に完成セット 3 種類（`LightSet_Simple`・`LightSet_Standard`・`LightSet_LiveHouse`）を追加しました。Scene へドラッグするだけで、既存の配置を消さずにライトショーへ自動で接続されます。

![パーライトとブラインダーを含む照明システムの Inspector](/img/lights/inspector-many.png "パーライトとブラインダーが一覧に追加された照明システムの Inspector")

- **VRC Light Volumes との連動に対応しました。**
  - 照明システムと各灯体の Inspector から連動のオン・オフを切り替えられます（Scene に `LightVolumeManager` がある場合は初期値オン。詳細：[照明システム](./setup/lights.md)）。
- 選択した照明の照射方向を Scene ビューに線で表示する「Scene で向きを表示」を追加しました。
- **ライトショーの制御を刷新しました。**
  - 従来の MODE A / B の切り替えを廃止し、曲の拍・盛り上がり・暗転に合わせて自然に展開するよう調整しました。
  - 小規模な部屋でも壁際のムービングライトが自然に動くよう調整しています。
- LED バーの筐体モデルとレンズの質感を作り直しました。

![作り直した LED バーのレンズと筐体のディテール](/img/changelog/v022-batten.webp "筐体とレンズの造形・質感を刷新した LED バー")

- **入場時の光過敏の警告の動作を変更しました。**
  - 通行止めコライダーを廃止し、来訪者が同意ボタンを押すまでライトショーと視界エフェクトを停止する方式に変更しました（詳細：[入場時の光過敏の警告](./setup/entry-notice.md)）。
- 照明システムの待機中・描画負荷を軽減しました。

## コンソール {#v023-console}

- 枠・台座のマテリアルに「ダークウッド」を追加しました。

<div className="changelog-media-grid">

![床置きモデルのダークウッドマテリアル](/img/changelog/v022-darkwood-stand.webp#full)

![枠背面のダークウッドマテリアルとロゴ](/img/changelog/v022-darkwood-frame.webp#full)

</div>

<p className="changelog-caption">追加された「ダークウッド」マテリアル（左：床置きモデル／右：枠背面）</p>

- **手動で差し替えたカスタムマテリアルを保護するようにしました。**
  - Inspector に「カスタム」と表示され、設定変更や自動更新時に製品マテリアルで上書きされなくなります。
- コンソール画面に液晶ガラスの質感を追加しました。
- **Sound Mode タブの Reverb グラフを刷新し、HF Decay の上限を変更しました。**
  - 音の広がりが直感的に分かる「残響の山」表示へ作り直し、HF Decay の上限を Decay に揃えました。

![新しい Reverb グラフを備えたコンソールの Sound Mode タブ](/img/console/sound.webp "左下の Reverb グラフを「残響の山」表示へ刷新した Sound Mode タブ")

- Tips の対象項目と台詞・ツールチップを見直しました。
- コンソール UI と視界エフェクト平常時の負荷を軽減しました。

## スピーカー・音響 {#v023-audio}

- 再生中・動画停止中ともに音声処理の負荷を軽減しました。

## 外部連携 {#v023-integrations}

- **外部スイッチから自分だけ残響を切る「Reverb Bypass」を追加しました。**
  - イベント名 `_ReverbBypassOn`・`_ReverbBypassOff`・`_ReverbBypassToggle` を追加しました。操作権限は不要で、切り替え状態は次回入場時も維持されます（設定：[LuraSwitch2 などから操作する](./setup/switches.md)）。

## セットアップ・システム {#v023-system}

- 配布パッケージのフォルダー構成を整理しました（二重になっていた `Assets/Audiorium/Assets/` を廃止）。
- Inspector の表示言語に Scene 上のコンソール言語が連動するようにしました。
- Inspector のテーマプレビューと文言を見直し、Reverb が Off のプリセットでは Decay と HF Decay を操作不可にしました。
- エディター編集時の動作負荷を軽減しました。
- 同梱している利用規約（`License/LICENSE.txt`）の免責表記を改訂しました。

<div className="changelog-section--fix">

## 不具合修正 {#v023-fixes}

### スピーカー・音響

- 曲を切り替えた際、前の曲が一瞬鳴る不具合を修正しました。
- Sound Mode の EQ 周波数表示が、Inspector とコンソールで 59 Hz / 60 Hz と食い違う不具合を修正しました。
- 動画プレイヤーを差し替えた際、Stereo Mix・Subwoofer の届く範囲が前のプレイヤー設定のままになる不具合を修正しました。

### コンソール・視界エフェクト

- 操作権限のない来訪者が Live タブのキューを離すと、ほかの来訪者が押し続けているキューが解除される不具合を修正しました。
- ほかの来訪者が切り替えたスイッチを押した際、オンとオフの操作音が逆になる不具合を修正しました。
- ボタンを押したままタブを切り替えると、押された状態のまま残る不具合を修正しました。
- Speaker EQ タブのスピーカー配置図で点を押してもスピーカーが選択されない不具合を修正しました。
- 手持ちモデルでコンソールを持ち歩いた際、スピーカー配置図のコンソール位置が現在位置へ更新されない不具合を修正しました。
- 入場時にコンソールが非表示の場合、Slot と Tips の保存した設定が復元されない不具合を修正しました。
- 言語を切り替えても、表示中の Tips の吹き出しが前の言語のまま残る不具合を修正しました。
- VR 環境で視界エフェクト・Echo・Invert が正しく描画されない不具合を修正しました。

### 照明システム

- ムービングライトが上限の 16 台を超えていると、照明を削除できなくなる不具合を修正しました。
- 外部設定の「照明システム」をオフにした際、`AudioriumLights` の外に配置した照明が無効化されない不具合を修正しました。

### 外部連携

- 部屋の Prefab の中に入れ子で配置した動画プレイヤーに接続できない不具合を修正しました。
- VizVid を配置した直後に LTCGI を接続すると、画面の光が映らない不具合を修正しました。
- VizVid のフェード時間が長い場合、ミュート解除後に音量が二重に下がる不具合を修正しました。
- VizVid の LTCGI のチェックを外した際、自分で追加した `LTCGI_Screen` コンポーネントまで削除される不具合を修正しました。
- 別の Scene にある LTCGI を数えて「接続済み」と表示される不具合を修正しました。

### セットアップ・Inspector

- TMP Essentials を導入する前に Add Audiorium を実行すると処理が止まる不具合を修正しました。
- コンポーネントの Inspector に表示される各欄の説明（ツールチップ）が空になる不具合を修正しました。
- 音声バッファの切り替えが 1 回の Undo で元に戻らない不具合を修正しました。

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

- **Tips モードを追加しました。**
  - コンソール上の各項目にカーソルを合わせると、ミニキャラが吹き出しで操作内容を説明します。来訪者はコンソール上でオン・オフを切り替えられ、初期状態は Inspector の「詳細」から変更できます。

![コンソールの Tips モードでミニキャラが項目を説明している画面](/img/changelog/v014-tips.webp "カーソルを合わせた項目をミニキャラが吹き出しで説明する Tips モード")

- 枠・台座のマテリアルに「木目」を追加し、「枠のみ」モデルでもマテリアルを選択できるようにしました。
- VR 環境でのコンソール文字の視認性を改善しました。

## 外部連携

- **外部スイッチからの操作に対応しました。**
  - LuraSwitch2、UI の Button、自作の UdonSharp から FX Bypass・Reverb・プリセットを操作できます（送り先：`AudioriumSetup` 内の `SwitchEvents`、手順：[LuraSwitch2 などから操作する](./setup/switches.md)）。

## セットアップ・システム

- **以前のバージョンで配置した Scene の自動更新に対応しました。**
  - v0.14 を上書きインポートすると、配置済みのコンソール・台座・視界エフェクトを自動で更新します（作業前のバックアップを推奨します）。
- **Add Audiorium 実行時の動作を変更しました。**
  - 動画プレイヤー選択中なら自動接続、未選択なら未接続の `AudioriumSetup` を配置して選択状態にします（1 Scene に 1 つまで）。
- Inspector の初期言語設定を Unity の表示言語に連動させました。
- Play モード中に誤って設定を変更しないよう、Inspector の操作を保護しました。

<div className="changelog-section--fix">

## 不具合修正

### スピーカー・音響

- 高い場所（湖の上のテラスなど）に動画プレイヤーを配置すると、視聴位置とスピーカーが下の地面に配置される場合がある不具合を修正しました。
- スピーカー一覧でチェックを外して入れ直したスピーカーのみ、ほかのスピーカーより約 6 dB 大きく鳴る不具合を修正しました。
- VizVid でミュートを解除した後、音量が正しく戻らない場合がある不具合を修正しました。
- スピーカーから `AudioriumSpeaker` コンポーネントを削除するとセットアップが停止する不具合を修正しました。

### コンソール

- 操作権限のない来訪者のコンソールで、ほかの来訪者が全体（Kill）ボタンを押しても点灯しない不具合を修正しました。
- VR 環境でコンソール UI の一部が片目にしか表示されない場合がある不具合を修正しました。
- コンソールの FX Bypass の表示が途中で止まる不具合を修正しました。

### 照明システム

- 照明を追加・削除すると、縦向きに配置したトラスが横向きに戻る不具合を修正しました。
- トラスの長さを変更すると、トラスに吊った照明が削除される場合がある不具合を修正しました。
- 照明をすべて削除すると、入場時の光過敏の警告も削除される不具合を修正しました。

### 外部連携

- 外部設定の「LTCGI」をオフにすると、YamaPlayer に自分で追加した `LTCGI_Screen` コンポーネントも削除される不具合を修正しました。
- LTCGI を後から導入すると、コンソールの LTCGI スイッチが機能しない不具合を修正しました。
- コンソールの LTCGI Light スライダーで明るさを変更しても、2 回目以降の変更が反映されない不具合を修正しました。

### セットアップ・Inspector

- Inspector を開いただけで Scene が変更済みの状態になる不具合を修正しました。
- Unity エディターのテーマを Light にしている場合、EQ のグラフと 0 dB の目盛りがほとんど見えない不具合を修正しました。
- Inspector のスライダーを動かした直後に別のプリセット選択や Ctrl+Z を行うと変更値が消える場合がある不具合を修正しました。
- コンソールのフォントにない文字をプリセット名・説明や警告文へ入力するとエラーが発生する不具合を修正しました。

</div>

</details>

</div>
