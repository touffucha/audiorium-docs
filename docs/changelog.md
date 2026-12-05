---
title: 更新履歴
sidebar_position: 99
description: Audiorium のバージョンごとの変更履歴
hide_table_of_contents: true
---

# 更新履歴

<div className="changelog">

<details className="changelog-version">
<summary><span className="changelog-version__name">v1.0.0（発売準備中）</span><span className="changelog-version__lead">最初のバージョンです。</span></summary>

</details>

<details className="changelog-version" open>
<summary><span className="changelog-version__name">v0.20（β・2026-12-05）</span><span className="changelog-version__lead">照明システムの拡張（パーライト・ブラインダー・VRC Light Volumes・完成セットの Prefab）とライトショーの刷新、外部スイッチによる Reverb Bypass が追加されます。</span></summary>

### 照明システム関連

#### パーライト・ブラインダーと完成セットの Prefab が追加されます

照明の種類にパーライトとブラインダーが追加されます。また、Scene へドラッグして配置できる完成セットの Prefab が 3 種類（Simple・Standard・LiveHouse）追加されます。

#### VRC Light Volumes の連動と「Scene で向きを表示」が追加されます

照明システムの Inspector と個別の照明の Inspector に「VRC Light Volumes」が追加されます。また、選択した照明の向きを Scene ビューに表示する「Scene で向きを表示」が追加されます。

#### ライトショーが作り直されます

MODE A / B が撤去されます。拍をキックとスネアから取得し、曲のブレイクと勢いに反応するようになります。また、照明のビームの描画が軽量化されます。

#### 入場時の光過敏の警告の動作が変更されます

通行止めの範囲が撤去され、ユーザーが同意ボタンを押すまでライトショーと視界エフェクトを停止するようになります。

### コンソール関連

#### マテリアルに「ダークウッド」が追加されます

コンソールの枠と台のマテリアルに「ダークウッド」が追加されます。マテリアルを手動で差し替えた場合は「カスタム」と表示されます。

#### コンソールの画面に液晶のガラスが追加されます

#### Reverb の図と HF Decay の上限が変更されます

コンソールの Reverb の図が作り直されます。HF Decay の上限が Decay と同じ長さになり、Cathedral の初期値も合わせられます。

#### Tips の台詞が見直されます

### セットアップ関連

#### サンプルシーンが YamaPlayer 用と VizVid 用の 4 つになります

本体と照明システムのサンプルシーンが、それぞれ YamaPlayer 用・VizVid 用の 2 つずつ（計 4 シーン）になります。

#### Inspector の言語に Scene 上のコンソールの表示言語が連動します

#### Inspector のテーマのプレビューと文言が見直されます

Inspector のテーマのプレビューの見た目が変更され、Inspector の文言が統一されます。

#### 音声処理が軽量化されます

### 連携関連

#### 外部スイッチから自分だけ残響を切る Reverb Bypass が追加されます

外部スイッチのイベントに `_ReverbBypassOn`・`_ReverbBypassOff`・`_ReverbBypassToggle` が追加されます。押したユーザーの音のみ残響を切り替えられ、操作権限は不要です。

<p className="changelog-note">※設定手順は「<a href="./setup/switches">スイッチから操作する</a>」をご覧ください。</p>

### 不具合修正

以下の不具合が修正されます。

#### スピーカーと音

- 曲を切り替えると前の曲が一瞬鳴る。
- Inspector とコンソールで周波数の表示が 59 Hz／60 Hz と食い違う。
- 動画プレイヤーを差し替えると、Stereo Mix・Subwoofer の届く範囲が前の動画プレイヤーのままになる。

#### コンソール

- 操作権限のないユーザーが Live タブのキューを離すと、ほかのユーザーが押し続けているキューが解除される。
- ほかのユーザーが切り替えたスイッチを押すと、オンとオフの操作音が逆になる。
- ボタンを押したままタブを切り替えると、押された見た目が残る。
- Speaker EQ タブのスピーカー配置図で点を押してもスピーカーが選択されない。
- 入場時にコンソールが非表示の場合、Slot と Tips の保存した設定が復元されない。
- 言語を切り替えても、表示中の Tips の吹き出しが前の言語のままになる。

#### 視界エフェクト

- VR で視界エフェクト・Echo・Invert が正しく描画されない。

#### 照明システム

- ムービングライトが 16 台を超えていると、照明を削除できない。

#### 連携

- 部屋の Prefab の中にある動画プレイヤーに接続できない。
- VizVid を配置した直後に LTCGI を接続すると、画面の光が映らない。
- VizVid のフェード時間が長い場合、ミュート解除後に音量が二重に下がる。
- VizVid の LTCGI のチェックを外すと、自分で追加した画面まで削除される。
- 別の Scene にある LTCGI を数えて「接続済み」と表示される。

#### Inspector

- 音声バッファの切り替えが 1 回の Undo で元に戻らない。

</details>

<details className="changelog-version">
<summary><span className="changelog-version__name">v0.14（β）</span><span className="changelog-version__lead">コンソールの Tips モードと、外部のスイッチからの操作が追加されます。また、コンソールの枠と台のマテリアルに木目が追加されます。</span></summary>

### 更新関連

#### 以前のバージョンで配置した Scene が自動で作り直されます

v0.14 の 2 つの unitypackage を上書きインポートすると、以前のバージョンで配置したコンソール・台・視界エフェクトが自動で作り直されます。

<p className="changelog-note">※スピーカーと照明の配置、Inspector の設定はそのまま残ります。<br />※v0.10 で使っていたファイルの一部はプロジェクトに残りますが、動作には影響しません。</p>

### コンソール関連

#### Tips モードが追加されます

コンソール上の各項目にカーソルを当てると、ミニキャラが吹き出しで説明します。

<p className="changelog-note">※ユーザーは、コンソールで Tips モードのオン・オフを切り替えられます。<br />※入場時に Tips モードをオンにしておくかは、AudioriumSetup の Inspector の「詳細」にある「Tips を有効にする」で変更できます（初期設定はオン）。</p>

#### マテリアルに「木目」が追加されます

コンソールの枠と台のマテリアルに「木目」が追加されます。「枠のみ」でもマテリアルを選択できるようになります。

#### VR で文字のギザギザが目立ちにくくなります

コンソールの UI の表示が変更されます。

### セットアップ関連

#### Add Audiorium 実行時の動作が変更されます

- 動画プレイヤーを選択している場合：その動画プレイヤーに接続されます。
- 動画プレイヤーを選択していない場合：未接続の AudioriumSetup が配置され、選択された状態になります。

<p className="changelog-note">※AudioriumSetup は、1 つの Scene に 1 つだけ配置できます。2 つ目を配置しようとすると、確認ダイアログが表示され、配置されません。</p>

#### Inspector の言語の初期設定が、Unity の表示言語に合わせて決まります

#### Play モード中は、Audiorium の Inspector を操作できなくなります

### 連携関連

#### スイッチから操作できるようになります

LuraSwitch2、UI の Button、自作の Udon などから、FX Bypass・Reverb・プリセットを操作できます。

<p className="changelog-note">※スイッチの送り先として、AudioriumSetup の中に SwitchEvents オブジェクトが配置されます。Add Audiorium の実行時と、以前のバージョンの Scene が作り直されたときに配置されます。<br />※設定手順は「<a href="./setup/switches">スイッチから操作する</a>」をご覧ください。</p>

### 不具合修正

以下の不具合が修正されます。

#### Add Audiorium

- 高い場所（湖の上のテラスなど）に動画プレイヤーを配置すると、視聴位置とスピーカーが、ずっと下の地面（湖面など）に配置される場合がある。

#### スピーカーと音

- スピーカーの一覧でチェックを外して入れ直したスピーカーのみ、ほかのスピーカーより約 6 dB 大きく鳴る。
- VizVid でミュートを解除した後、音量が正しくならない場合がある。
- スピーカーから AudioriumSpeaker コンポーネントを削除すると、セットアップが停止する。

#### コンソール

- 操作権限のないユーザーのコンソールで、ほかのユーザーが全体（Kill）ボタンを押しても、ボタンが点灯しない。
- VR で、コンソールの UI の一部が片目にしか表示されない場合がある。
- コンソールの FX Bypass の印が途中で止まる。

#### 照明システム

- 照明を追加・削除すると、縦にしたトラスが横向きに戻る。
- トラスの長さを変えると、トラスに吊った照明が削除される場合がある。
- 照明をすべて削除すると、入場時の警告も削除される。

#### 連携

- 外部設定の「LTCGI」をオフにすると、YamaPlayer に自分で追加した LTCGI_Screen コンポーネントも削除される。
- LTCGI を後から導入すると、コンソールの LTCGI のスイッチが機能しない。
- コンソールの LTCGI Light のスライダーで明るさを変えても、2 回目以降の変更が反映されない。

#### Inspector

- Inspector を開いただけで、Scene が変更済みの状態になる。
- Unity のエディターのテーマを Light にしている場合、EQ のグラフと 0 dB の目盛りがほとんど見えない。
- Inspector のスライダーを動かした直後に、別のプリセットやオブジェクトを選択したり Ctrl+Z を押したりすると、変更した値が消える場合がある。
- プリセットの名前と説明、入場時の警告、視界エフェクトの注意の文に、コンソールの TextMesh Pro のフォントにない文字を入力すると、エラーが発生する。

<p className="changelog-note">※フォントにない文字は、VRChat 標準のフォントで表示されます。</p>

</details>

</div>
