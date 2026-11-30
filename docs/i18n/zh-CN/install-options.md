# 其他安装方式

本页适用于这样的计划负责人：想要不同的安装范围，需要明确指定代理，或者无法安装 Node.js。大多数人使用的是[设置指南中的默认方式](setup.md#安装两个-skill)。

设置指南中的默认方式会在一个项目中为一个代理安装两个 skill。只有当您想要不同的范围、需要明确选择代理或无法使用安装程序时，才使用这些方式。采用其他方式安装后，请接着[检查安装](setup.md#检查安装)；手动安装后，请接着[开始您的计划](setup.md#开始您的计划)。

## 选择安装位置

**本项目是推荐的起点。** skill 在您运行命令的项目文件夹中可用。每次使用 carrydown 时，都请打开那个文件夹。

**您的所有项目是一种个人安装。** 它让您的代理在这台电脑上的所有项目中都能使用这些 skill。它不会为其他人安装。请选择一种范围；您不需要两条命令都运行。

展开下面您的代理对应的条目，查看完整的命令。每条命令都会选择两个 carrydown skill 和指定的代理。您仍然需要查看安装程序的确认信息。

<details>
<summary>Claude Code</summary>

**本项目：** 在您的项目文件夹中运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code
```

**您的所有项目：** 如需个人安装，请改为运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code --global
```

</details>

<details>
<summary>GitHub Copilot</summary>

**本项目：** 在您的项目文件夹中运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot
```

**您的所有项目：** 如需个人安装，请改为运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot --global
```

</details>

<details>
<summary>Cursor</summary>

**本项目：** 在您的项目文件夹中运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor
```

**您的所有项目：** 如需个人安装，请改为运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor --global
```

</details>

<details>
<summary>Codex</summary>

**本项目：** 在您的项目文件夹中运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex
```

**您的所有项目：** 如需个人安装，请改为运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex --global
```

</details>

<details>
<summary>Gemini CLI</summary>

**本项目：** 在您的项目文件夹中运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli
```

**您的所有项目：** 如需个人安装，请改为运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli --global
```

</details>

<details>
<summary>IBM Bob</summary>

**本项目：** 在您的项目文件夹中运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob
```

**您的所有项目：** 如需个人安装，请改为运行：

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob --global
```

</details>

## 手动安装，无需 Node.js

<details>
<summary>安装步骤和目标文件夹</summary>

如果您无法安装 Node.js，请使用这种方式。要用 carrydown 做规划，您仍然需要一个编码代理、Python 和 Git。请跳过设置指南中的 `npx` 命令。

1. 在浏览器中打开 [carrydown 仓库](https://github.com/sct-will/carrydown)。选择 **Code**，然后选择 **Download ZIP**。
2. 解压下载的压缩包。打开解压后的文件夹，再打开 `skills`。其中包含 `carrydown-ground-truth` 和 `carrydown-plan-to-github`。
3. 在下面的目标位置表中找到您的代理。为本项目安装请选择项目列，个人安装请选择主文件夹列。如果目标文件夹不存在，请创建它们。在 Windows 上，您的主文件夹通常位于 `C:\Users\` 下，后面跟着您的账户名。
4. 把两个完整的 skill 文件夹复制到那个目标位置。把其中的内容一起复制，包括 `SKILL.md`、`scripts`、`templates` 和 `references`。只复制 `SKILL.md` 会漏掉脚本。
5. 如果以点开头的文件夹被隐藏了，在 macOS 的访达中按 Command、Shift 和句点键。在 Windows 文件资源管理器中，在“查看”菜单里启用 **Hidden items**（隐藏的项目）。在许多 Linux 文件管理器中，按 Control 和 H 可以显示隐藏文件。
6. 打开每个复制过去的 skill 文件夹，确认里面有 `SKILL.md` 及其配套文件夹。例如，使用共享 skills 文件夹的项目安装会有 `.agents/skills/carrydown-ground-truth/SKILL.md` 和 `.agents/skills/carrydown-plan-to-github/SKILL.md`。
7. 关闭代理，然后在项目文件夹中重新打开它。接着从[开始您的计划](setup.md#开始您的计划)继续。如果代理无法识别第一个 skill，请使用[故障排除指南](troubleshooting.md#代理看不到-skill)中明确的启动语句。

文件夹名称开头的点表示它可能被隐藏。`~/` 表示您的主文件夹，例如 macOS 上的 `/Users/your-name/` 或 Windows 上的 `C:\Users\your-name\`。

| 代理 | 在您的项目文件夹中 | 在您的主文件夹中 |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| GitHub Copilot | `.agents/skills/` | `~/.copilot/skills/` |
| Cursor | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `.agents/skills/` | `~/.gemini/skills/` |
| IBM Bob | `.bob/skills/` | `~/.bob/skills/` |

</details>

<details>
<summary>预览 skill，或为所有代理安装</summary>

**安装前预览。** 这会列出 carrydown 提供的 skill，但不会安装它们。

```bash
npx skills add sct-will/carrydown --list
```

**为所有受支持的代理安装。** 这会在项目范围内为所有代理安装两个 skill，并跳过安装程序的确认提示。只有当您确实想要这种更广泛的安装时才使用它。

```bash
npx skills add sct-will/carrydown --all
```

通常的安装请使用设置指南中的默认方式。

</details>
