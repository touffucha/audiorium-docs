---
title: 視界エフェクト
sidebar_position: 7
description: AudioriumSetup の Inspector の「視界エフェクト」セクション。Effects タブの初期設定と画面酔いの注意
---

# 視界エフェクト

コンソールの Effects タブと、画面酔いの注意を設定します。視界エフェクトは操作したユーザーの画面にのみ反映されます（操作一覧：[コンソールの操作](../console/operation.md#effects)）。

![視界エフェクトセクション](/img/setup/visual-effects.png)

| 項目 | 内容 |
| --- | --- |
| Effects を有効化 | コンソールに Effects タブを表示します（デフォルト：オン） |
| デフォルト › Effects を有効にする | ワールド入場時に BEAT・LOOK・WORLD の各効果をオンの状態で開始するか（デフォルト：オフ） |
| デフォルト › BEAT・LOOK・WORLD | 入場時に有効にしておく効果（「Effects を有効にする」がオン時のみ選択可） |
| デフォルト › LTCGI を有効にする | 入場時に LTCGI の画面の光をオンにするか（デフォルト：オン。LTCGI 導入時のみ表示） |
| 画面酔いの注意 › 表示 / 注意文 | Effects タブに表示する画面酔いの注意文（デフォルト：表示オン）。注意文は Inspector の Language が日本語なら日本語、それ以外なら英語を編集します |

「デフォルト」の各設定は、Effects タブを一度も操作していないユーザーにのみ適用されます（一度操作したユーザーは自身の保存設定が優先されます）。

照明システムの [入場時の光過敏の警告](./entry-notice.md) を配置しているワールドでは、ユーザーが同意ボタンを押すまで視界エフェクトが停止します。

## Effects タブが表示される条件

「Effects を有効化」がオンで、Scene に AudioLink が配置されている場合に表示されます（[外部設定](./external.md) で「AudioLink」をオンにすると配置されます）。
