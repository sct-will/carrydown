# その他のインストール方法

このページは、インストールの範囲を変えたい、エージェントを明示的に指定する必要がある、または Node.js をインストールできないプランオーナー向けです。ほとんどの人は、代わりに[セットアップガイドの標準の手順](setup.md#2つのスキルをインストールする)を使います。

セットアップガイドの標準の手順では、1つのプロジェクトで1つのエージェントに両方のスキルをインストールします。以下の方法は、範囲を変えたい場合、エージェントを明示的に選ぶ必要がある場合、またはインストーラーを使えない場合にだけ使ってください。別の方法でインストールした後は[インストールを確認する](setup.md#インストールを確認する)に進みます。手動でインストールした場合は[プランを始める](setup.md#プランを始める)に進みます。

## インストール先を選ぶ

**このプロジェクトが、おすすめの出発点です。** コマンドを実行したプロジェクトフォルダーでスキルを使えるようになります。carrydown を使うときは、毎回そのフォルダーを開いてください。

**すべてのプロジェクトは、個人用のインストールです。** このコンピューター上のすべてのプロジェクトで、あなたのエージェントがスキルを使えるようになります。他の人にはインストールされません。範囲はどちらか1つを選んでください。両方のコマンドを実行する必要はありません。

完全なコマンドは、下にあるあなたのエージェントの項目を開いて確認してください。どのコマンドも、carrydown の両方のスキルと、指定したエージェントを選びます。インストーラーの確認画面は、引き続きあなたが確認します。

<details>
<summary>Claude Code</summary>

**このプロジェクト：** プロジェクトフォルダーで次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code
```

**すべてのプロジェクト：** 個人用にインストールする場合は、代わりに次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code --global
```

</details>

<details>
<summary>GitHub Copilot</summary>

**このプロジェクト：** プロジェクトフォルダーで次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot
```

**すべてのプロジェクト：** 個人用にインストールする場合は、代わりに次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot --global
```

</details>

<details>
<summary>Cursor</summary>

**このプロジェクト：** プロジェクトフォルダーで次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor
```

**すべてのプロジェクト：** 個人用にインストールする場合は、代わりに次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor --global
```

</details>

<details>
<summary>Codex</summary>

**このプロジェクト：** プロジェクトフォルダーで次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex
```

**すべてのプロジェクト：** 個人用にインストールする場合は、代わりに次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex --global
```

</details>

<details>
<summary>Gemini CLI</summary>

**このプロジェクト：** プロジェクトフォルダーで次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli
```

**すべてのプロジェクト：** 個人用にインストールする場合は、代わりに次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli --global
```

</details>

<details>
<summary>IBM Bob</summary>

**このプロジェクト：** プロジェクトフォルダーで次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob
```

**すべてのプロジェクト：** 個人用にインストールする場合は、代わりに次を実行します。

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob --global
```

</details>

## Node.js を使わない手動インストール

<details>
<summary>インストール手順とインストール先フォルダー</summary>

Node.js をインストールできない場合は、この手順を使います。carrydown で計画を立てるには、引き続きコーディングエージェント、Python、Git が必要です。セットアップガイドの `npx` コマンドは飛ばしてください。

1. ブラウザーで [carrydown リポジトリ](https://github.com/sct-will/carrydown)を開きます。**Code** を選び、次に **Download ZIP** を選びます。
2. ダウンロードしたアーカイブを展開します。展開したフォルダーを開き、次に `skills` を開きます。中には `carrydown-ground-truth` と `carrydown-plan-to-github` があります。
3. 下のインストール先の表で、あなたのエージェントを探します。このプロジェクトに入れる場合はプロジェクトの列を、個人用に入れる場合はホームの列を選びます。インストール先のフォルダーがなければ作成します。Windows では、ホームフォルダーは通常 `C:\Users\` の下の、あなたのアカウント名のフォルダーです。
4. 両方のスキルフォルダーを、中身ごとそのインストール先にコピーします。`SKILL.md`、`scripts`、`templates`、`references` を含め、中身をまとめてコピーしてください。`SKILL.md` だけをコピーすると、スクリプトが含まれません。
5. ドットで始まるフォルダーが隠れている場合、macOS の Finder では Command、Shift、ピリオドを押します。Windows のエクスプローラーでは、表示メニューで **隠しファイル** を有効にします。多くの Linux のファイルマネージャーでは、Control と H で隠しファイルを表示できます。
6. コピーした各スキルフォルダーを開き、`SKILL.md` とその補助フォルダーが入っていることを確認します。たとえば、共有のスキルフォルダーを使うプロジェクトへのインストールでは、`.agents/skills/carrydown-ground-truth/SKILL.md` と `.agents/skills/carrydown-plan-to-github/SKILL.md` があります。
7. エージェントを閉じ、プロジェクトフォルダーで開き直します。[プランを始める](setup.md#プランを始める)に進みます。エージェントが最初のスキルを認識しない場合は、[トラブルシューティングガイド](troubleshooting.md#エージェントがスキルを認識しない)にある明示的な開始フレーズを使ってください。

フォルダー名の先頭にドットがある場合、そのフォルダーは隠れていることがあります。`~/` はホームフォルダーを意味します。たとえば macOS では `/Users/your-name/`、Windows では `C:\Users\your-name\` です。

| エージェント | プロジェクトフォルダー内 | ホームフォルダー内 |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| GitHub Copilot | `.agents/skills/` | `~/.copilot/skills/` |
| Cursor | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `.agents/skills/` | `~/.gemini/skills/` |
| IBM Bob | `.bob/skills/` | `~/.bob/skills/` |

</details>

<details>
<summary>スキルをプレビューする、またはすべてのエージェントにインストールする</summary>

**インストールする前にプレビューします。** carrydown から使えるスキルを一覧表示します。インストールはしません。

```bash
npx skills add sct-will/carrydown --list
```

**サポートされているすべてのエージェントにインストールします。** 両方のスキルをプロジェクト範囲ですべてのエージェントにインストールし、インストーラーの確認を省略します。そこまで広くインストールしたい場合にだけ使ってください。

```bash
npx skills add sct-will/carrydown --all
```

通常のインストールには、セットアップガイドの標準の手順を使ってください。

</details>
