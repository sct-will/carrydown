# 安装 carrydown 并开始您的第一份计划

## 它为您提供什么，又需要您做什么

- **您会得到什么。** 浏览器中的计划页面、每个工作项一份规格、GitHub issue 和项目看板，以及工程师的 skill。[示例导览](https://carriedcontext.dev/sample/)逐一展示了这些内容。
- **适合谁。** 新项目，以及现有代码库的新阶段。目前不支持转换一个已经在进行中的看板。
- **您需要什么，什么时候需要。** 开始时：一个编码代理，以及[快捷路径](#快捷路径)中安装程序所需的工具。本地规划不需要 GitHub 令牌。发布时：一个您可以写入的 GitHub 仓库、创建 issue 和 Projects 的权限，以及一个令牌。由您的用户账户拥有的看板，需要一个带 `repo` 和 `project` 权限范围的经典令牌。您把令牌保存到一个纯文本文件中，或在您自己的终端中出现提示时粘贴，绝不在对话中粘贴，具体见[令牌一节](plan-owner-guide.md#令牌)。如果有些文档是机密的，请先由您组织中的管理员设置好[私有路径](organization-setup.md)。
- **第一个有用的结果。** 访谈之后，会得到一份计划草稿，其中的工作项都引用了各自的来源章节，您可以在浏览器中以页面形式审阅它。
- **它的成本。** 您的编码代理对模型的使用量，会随着文档、工作项和更新的增多而增长。目前还没有实测数据；[常见问题](https://carriedcontext.dev/faq/#cost)列出了影响成本的因素。
- **如果您中途停下。** 在新的代理会话中打开同一个项目文件夹，问一句“What's next?”（下一步是什么？）。代理会告诉您项目进展到了哪里。未完成的更新可以用“Resume the project update.”（继续项目更新。）接着进行，见[继续项目更新](recovery.md#继续项目更新)。

## 快捷路径

1. **您需要什么。** 一个支持 Agent Skills 的编码代理，以及一行安装程序所需的 Node.js 22.20 或更高版本和 Git。如需手动检查，[macOS](#macos)、[Windows](#windows) 和 [Linux](#linux) 的步骤列出了各自的命令。如果您无法安装 Node.js，请使用[手动安装](install-options.md#手动安装无需-nodejs)。您不需要事先安装 Python：skill 启动时会检查 Python 和 Git，并在您同意后提出安装 Python。发布需要一个您可以写入的 GitHub 仓库、创建 issue 和 Projects 的权限，以及发布时的一个令牌；本地规划则都不需要。
2. **在哪里输入安装命令。** 在您的终端中，在您的项目文件夹里，只需一次。[打开您的项目文件夹](#打开您的项目文件夹)说明了怎么做。按照[安装两个 skill](#安装两个-skill)中的说明，选择两个 skill、您的代理和项目范围：

   ```bash
   npx skills add sct-will/carrydown
   ```

3. **怎么知道安装成功了。** 安装程序的摘要中列出 `carrydown-ground-truth` 和 `carrydown-plan-to-github`。在同一个文件夹中开始一个新的代理会话，说出第 4 步中的那句话。代理会列出您的文件，然后在一条以 `carrydown: interview, step 0 of 6` 开头的回复中询问谁可以查看它们。如果没有任何回复带有这一行，说明代理没有加载这个 skill：请参阅[代理看不到 skill](troubleshooting.md#代理看不到-skill)。
4. **开始时说什么。** 在代理的对话中说下面这句话，并给出您的文档路径：

   > Set up a project plan from these documents.

   （意思是：根据这些文档建立一份项目计划。）
5. **需要准备什么。** 您的文档所在的位置，以及[代理会问您什么](plan-owner-guide.md#代理会问您什么)中各个问题的答案。如果有些文档是机密的，请在把任何内容复制到项目中之前，先阅读[谁可以查看您的文档](#添加文档之前谁可以查看它们)。

## 有用的定义

- **Agent skill。** 您的编码代理为完成某一类工作而加载的一个指令文件夹。carrydown 安装两个。
- **Node.js 和 npx。** Node.js 是一个在您的电脑上运行 JavaScript 的免费程序，`npx` 是它提供的命令，用来下载并运行 skill 安装程序。
- **基准事实。** 项目必须遵守的文档，例如架构、需求和公司规则。
- **工作线。** 由一位工程师负责的一条工作通道，例如后端或前端。
- **里程碑和演示。** 里程碑是一组以演示结束的工作；演示是一场会议，工程师在会上向利益相关方展示这一部分可以正常运行。
- **工作项。** 工程师能够完成并展示的最小工作单元，每个工作项一份规格。
- **演练。** 预览一条命令将会做什么。它不写入任何内容，代理会在真正运行之前把它展示给您。

其他词语见[术语表](plan-owner-guide.md#术语表)。

## 详细步骤

按照下面的步骤操作，从设置电脑一直到您与 carrydown 的第一次对话。其中包括安装和验证。

**我的电脑已经准备好了：** 跳到[打开您的项目文件夹](#打开您的项目文件夹)。

**skill 已经安装好了：** 跳到[谁可以查看您的文档](#添加文档之前谁可以查看它们)，然后[开始您的计划](#开始您的计划)。

[Python](#在一切之前python) | [选择代理](#选择编码代理) | [准备电脑](#准备您的电脑) | [打开项目](#打开您的项目文件夹) | [安装](#安装两个-skill) | [检查](#检查安装) | [谁可以查看您的文档](#添加文档之前谁可以查看它们) | [开始计划](#开始您的计划) | [其他方式](install-options.md) | [组织设置](organization-setup.md) | [获取帮助](#出现问题时)

## 在一切之前：Python

carrydown 的脚本需要 Python 3.9 或更新的版本。您不必事先安装。当您启动一个 skill 时，代理会检查 Python；如果缺失或版本太旧，它会询问一次：“运行 carrydown 脚本需要 Python。现在安装吗？”回答是，它会使用适合您系统的官方安装程序安装 Python，并告诉您每一步该点击什么。回答否，它会停下来，并说明没有 Python 时哪些内容无法运行。

如果您更愿意自己动手，或者您的代理还没有设置好，请按照您系统对应的标题操作。链接指向 python.org，即 Python 的官方网站。

### macOS 上的 Python

1. **打开终端。** 同时按下 Command 和空格键，输入 `Terminal`，然后按 Return。
2. **检查 Python。** 输入下面的命令并按 Return：

   ```bash
   python3 --version
   ```

   如果它输出 `Python 3.9` 或更高版本，例如 `Python 3.12.4`，就完成了。如果弹出一个窗口提议安装开发者工具，或者提示找不到该命令，或者版本低于 3.9，请继续。
3. **安装它。** 如果您使用 Homebrew，请运行 `brew install python`。否则请[下载官方安装程序](https://www.python.org/ftp/python/3.15.2/python-3.15.2-macos11.pkg)，双击下载的文件，按照提示操作，并在要求时输入电脑密码。[macOS 下载页面](https://www.python.org/downloads/macos/)始终列出最新版本。如果安装程序无法打开，请运行 `xcode-select --install`，并按照 Apple 的窗口操作。
4. **在新窗口中再检查一次。** 关闭终端，重新打开，然后运行第 2 步中的检查。

### Windows 上的 Python

1. **打开 PowerShell。** 点击“开始”按钮，输入 `PowerShell`，然后点击 Windows PowerShell。
2. **检查 Python。** 输入下面的命令并按 Enter：

   ```powershell
   py -3 --version
   ```

   如果它输出 `Python 3.9` 或更高版本，就完成了。如果提示找不到该命令、打开了 Microsoft Store 或显示较旧的版本，请继续。
3. **安装它。** Windows 10 和 11 自带一个名为 winget 的工具。运行：

   ```powershell
   winget install --id Python.Python.3.12 -e --source winget
   ```

   如果没有 winget，请[下载官方安装程序](https://www.python.org/ftp/python/3.15.2/python-3.15.2-amd64.exe)（ARM 处理器请[使用这个](https://www.python.org/ftp/python/3.15.2/python-3.15.2-arm64.exe)），双击它，并在第一个界面上勾选“Add python.exe to PATH”，然后再点击 Install Now。如果您的电脑阻止了安装程序，请把 [Windows 下载页面](https://www.python.org/downloads/windows/)发给您的管理员，请他们安装 Python 3.9 或更新的版本。
4. **在新窗口中再检查一次。** 关闭 PowerShell，重新打开，然后运行第 2 步中的检查。

### Linux 上的 Python

从应用程序菜单中打开终端，运行 `python3 --version`。如果缺失或版本低于 3.9，请用您的软件包管理器安装，例如在 Debian 或 Ubuntu 上运行 `sudo apt install python3`，在 Fedora 上运行 `sudo dnf install python3`，或者请您的管理员安装。[发布页面](https://www.python.org/downloads/release/python-3152/)列出了所有官方文件。

本文档中的命令是为 macOS 和 Linux 编写的。在 Windows 上，您的代理会在预检时使用每条命令的 Windows 形式，因此您永远不必自己转换。

## 选择编码代理

请选择一个支持 Agent Skills、能够读取和编辑项目文件并运行命令的编码代理。carrydown 利用这些能力来起草和检查计划。

如果您的团队已经在使用某个代理，就从它开始。否则，请从下面的安装列表中选择一个，并按照其官方设置说明操作。安装并登录，然后继续下面的步骤。它的账户、订阅和组织权限与 carrydown 无关。

| 代理 | 官方设置说明 |
| --- | --- |
| Claude Code | [安装并登录](https://code.claude.com/docs/en/quickstart) |
| GitHub Copilot | [在编辑器中设置代理](https://code.visualstudio.com/docs/setup/copilot) |
| Cursor | [入门](https://cursor.com/docs) |
| Codex | [安装并登录](https://developers.openai.com/codex/quickstart) |
| Gemini CLI | [安装代理](https://geminicli.com/docs/get-started/installation/) |
| IBM Bob | [下载并入门](https://www.ibm.com/products/bob) |

安装程序支持[更多代理](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)。在本导览中，请使用代理的本地项目模式。如果您的团队使用远程工作区，请改为准备那个工作区：文件、工具和 skill 必须在代理运行的地方可用。

## 准备您的电脑

| 工具 | 作用 | 所需版本 |
| --- | --- | --- |
| Node.js | 提供 `npx`，用于下载并运行 skill 安装程序。 | 22.20 或更高版本。新安装请选择受支持的长期支持（LTS）版本。 |
| Python | 运行创建和检查规划文件的 carrydown 脚本。 | 3.9 或更高版本。新安装请选择当前的 Python 3 版本。 |
| Git | 下载 skill，并记录计划的变更。 | 使用为您的系统提供的当前版本。 |

选择您的系统：[macOS](#macos)、[Windows](#windows) 或 [Linux](#linux)。这些工具都是免费的。您的编码代理可能需要单独的订阅。如果采用[不使用 Node.js 的手动安装](install-options.md#手动安装无需-nodejs)，请跳过 Node.js，在打开项目文件夹之前准备好 Python 和 Git。

在终端中逐行运行下面的命令。如果遇到命令缺失或安装错误，请参阅[安装帮助](troubleshooting.md#安装)。

### macOS

1. **打开终端。** 按下 Command 和空格键，输入 `Terminal`，然后按 Return。
2. **检查 Node.js。** 运行：

   ```bash
   node --version
   ```

   确认 Node.js 是 22.20 或更高版本。如果命令缺失或版本太旧，请打开 [Node.js 下载页面](https://nodejs.org/en/download)。选择一个 LTS 版本和 macOS 安装程序（`.pkg`）。打开下载的文件，按照安装程序操作。关闭终端并重新打开，然后再次检查。
3. **检查 Python。** 按照上文的 [macOS 上的 Python](#macos-上的-python) 操作。
4. **检查 Git。** 运行：

   ```bash
   git --version
   ```

   如果 macOS 提议安装命令行开发者工具，请点击“安装”并等待完成。如果仍然没有 Git，请运行：

   ```bash
   xcode-select --install
   ```

   按照安装窗口操作，然后再次检查 Git。如果安装没有完成，请参阅 [Git 的 macOS 说明](https://git-scm.com/install/mac)。

安装软件之后，请关闭并重新打开您的编码代理，让它能找到新工具。接着继续[打开您的项目文件夹](#打开您的项目文件夹)。

### Windows

1. **打开 PowerShell。** 点击“开始”，输入 `PowerShell`，然后打开 Windows PowerShell 或 PowerShell。您将在那个窗口中输入下面的命令。
2. **检查 Node.js。** 运行：

   ```powershell
   node --version
   ```

   查看版本是否为 22.20 或更高，例如 `v24.0.0`。如果缺失或太旧，请打开 [Node.js 下载页面](https://nodejs.org/en/download)。选择一个 LTS 版本和 Windows 安装程序（`.msi`）。打开下载的文件，按照安装程序操作。关闭 PowerShell 并重新打开，然后再次检查。
3. **检查 Python。** 按照上文的 [Windows 上的 Python](#windows-上的-python) 操作。
4. **检查 Git。** 运行：

   ```powershell
   git --version
   ```

   如果无法识别该命令，请从 [Git for Windows](https://git-scm.com/install/windows) 下载并运行安装程序。默认选项适用于本导览。关闭 PowerShell 并重新打开，然后再次检查。

安装软件之后，请关闭并重新打开您的编码代理，让它能找到新工具。接着继续[打开您的项目文件夹](#打开您的项目文件夹)。

### Linux

1. 从应用程序菜单中**打开终端**。
2. **检查工具。** 分别运行每条命令：

   ```bash
   node --version
   python3 --version
   git --version
   ```

   您需要 Node.js 22.20 或更高版本、Python 3.9 或更高版本，以及一条以 `git version` 开头的结果。已经满足要求的工具无需安装。
3. **安装缺失的 Python 或 Git。** 在 Debian 或 Ubuntu 上，运行：

   ```bash
   sudo apt update
   sudo apt install python3 git
   ```

   在 Fedora 上，请改用：

   ```bash
   sudo dnf install python3 git
   ```

   这些命令需要管理员权限。输入密码时可能不会显示。在其他发行版上，请按照 [Python 的 Unix 指南](https://docs.python.org/3/using/unix.html)和 [Git 的 Linux 说明](https://git-scm.com/install/linux)操作。
4. **安装缺失或较旧的 Node.js。** 打开 [Node.js 下载页面](https://nodejs.org/en/download)，选择 Linux 和一个 LTS 版本，并按照适合您安装方式的说明操作。发行版自带的软件包可能比 carrydown 的要求更旧。用 `node --version` 检查结果；如果您需要帮助选择安装方式，请向系统管理员索取 Node.js 22.20 或更高版本，并确保 `npx` 可用。

安装软件之后，请关闭并重新打开终端和编码代理，然后再次运行检查。三个工具都可用之后，继续下面的步骤。

## 打开您的项目文件夹

使用一个现有的软件项目，或者为计划专门创建一个文件夹。

1. **选择一个文件夹。** 如果从头开始，请使用 macOS 的访达、Windows 的文件资源管理器或 Linux 的文件管理器，在“文稿”或“文档”中创建一个名为 `carrydown-plan` 的文件夹。如果您已经有一个项目，请改用那个文件夹。

   **如果您在一个新文件夹中规划，** 之后发布时需要一个 GitHub 仓库。在您说“Put the plan on GitHub.”（把计划放到 GitHub 上。）之前，请自己完成三件事。如果仓库还不存在，请在 GitHub 上创建它。把它添加为该文件夹的 `origin` 远程仓库，并检出将存放规划文件的分支。确保这台电脑上的 git 能够访问它，可以通过凭据助手、密钥或您组织的单点登录。代理不会做这些事。当 git 无法访问仓库时，代理会停下来，请您设置 git 访问。git 能够访问之后，代理会在提交和推送已发布的文件之前先询问您。本地规划不需要这些。
2. **在编码代理中打开它。** 使用应用程序的“打开文件夹”或“打开项目”控件。如果您的代理在终端中运行，请在该文件夹中打开一个终端，并按照其设置说明启动代理。
3. **在那个文件夹中打开终端。** 如果您的应用程序有“终端”菜单，请在那里打开一个新终端。否则，请打开系统终端，输入 `cd` 和一个空格，然后把项目文件夹拖进终端。保留插入的路径及其引号，然后按 Enter。如果无法拖动，请从文件管理器中复制该文件夹的完整路径，粘贴到 `cd ` 之后，并给路径加上引号。
4. **检查位置。** 在 macOS 或 Linux 上，运行：

   ```bash
   pwd
   ```

   在 Windows PowerShell 中，运行：

   ```powershell
   Get-Location
   ```

   输出的路径应当以您的项目文件夹名称结尾。如果它指向别的地方，请在安装之前回到第 3 步。

请在这个文件夹中运行其余的终端命令。如果您的编码代理占用了终端，请在同一个文件夹中另开一个终端来进行安装。

## 安装两个 skill

在您的项目文件夹中运行：

```bash
npx skills add sct-will/carrydown
```

安装程序会把 skill 下载到您的项目中。安装需要联网，但不需要 GitHub 令牌。

选项可能因安装程序的版本而异。出现时请这样回答：

| 如果安装程序询问 | 选择 |
| --- | --- |
| 是否下载或运行 `skills` 软件包 | 确认以继续。 |
| 安装哪些 skill | `carrydown-ground-truth` 和 `carrydown-plan-to-github` 两个都选。 |
| 使用哪个代理 | 您为这个项目打开的编码代理。 |
| 安装范围 | **Project**（项目），这样 skill 会为这个文件夹安装。 |
| 安装方式 | **Symlink**（符号链接），推荐的默认选项。它为每个 skill 的同一份副本创建链接。如果您的电脑不允许链接，请改选 **Copy**（复制）。 |
| 确认安装 | 查看所选的 skill、代理和项目范围，然后确认。 |

使用方向键在终端菜单中移动。在多选列表中，空格键通常用于选中或取消某个选项，Enter 键用于继续。请按照安装程序显示的按键提示操作。

等到安装程序报告完成、终端可以接受下一条命令为止。您应当在它的安装摘要中看到两个 skill 的名称。可能还会出现安全扫描结果；可选的[安全指南](security.md#skillssh-显示什么)解释了它们。

没有第三个 skill 需要安装。第一个 skill `carrydown-ground-truth` 涵盖初始规划和之后的更新，第二个 `carrydown-plan-to-github` 负责发布。生成的工程师的 skill 另行安装。

如果以后要更改已安装的 skill，请再次运行安装程序。

如果选择列表中没有您的代理，请使用它的[完整安装命令](install-options.md#选择安装位置)。然后继续进行安装检查。

## 检查安装

在同一个项目文件夹中运行：

```bash
npx skills list
```

查找 `carrydown-ground-truth` 和 `carrydown-plan-to-github` 两者。其他 skill 也可能出现。个人安装请改用下面的检查：

```bash
npx skills list --global
```

这个列表确认的是已安装的文件。要让代理加载它们，请关闭并重新打开应用程序，或者结束当前的代理会话并开始一个新会话。打开同一个项目文件夹。如果代理仍然无法使用任何一个 skill，请参阅[代理看不到 skill](troubleshooting.md#代理看不到-skill)。

## 添加文档之前：谁可以查看它们

在渲染或复制任何内容之前，代理会问您一个问题：

> 所有能读取这个仓库的人，是否都可以看到这些文档的全部内容和您的人员安排笔记？

无论回答哪一种，有两条边界始终成立。进入工程仓库的，是您在发布时批准的内容。您的编码代理在您的会话中、按其通常的数据处理方式读取您的文档，规划时和更新时都是如此。

**如果您可以回答是，这一节就到此为止。** 大多数团队都属于这种情况。您像以前一样工作：代理在仓库中起草，您把文档保留在原处或一个被忽略的 `docs/source/` 文件夹中，变化的只有这几点。您的人员安排笔记会放进您机器上的一个私有文件，而不是计划中。原件不必放在项目里。当您把计划放到 GitHub 上时，您要批准一份简短的预览，说明将共享什么，它和您本来就要回答的 GitHub 问题出现在同一个提示中。除此之外不需要任何东西，您可以跳过[组织设置](organization-setup.md)，它只适用于私有路径。

如果回答是并且您想要文档的本地副本，请使用 `docs/source/`，并在复制任何内容进去之前把 `docs/source/` 添加到 `.gitignore`。代理会在搭建计划时添加这一行，但不会更早。如果您不确定 carrydown 保护的是什么，请阅读[企业安全问题](enterprise-security.md)。

<details>
<summary>如果有些文档是机密的，请回答否，并阅读这一部分</summary>

所有能读取您项目仓库的人，都能读取您提交到其中的内容。如果有些文档不适合给他们看，请回答否。然后：

| | 是 | 否 |
| --- | --- | --- |
| 在哪里起草 | 在仓库中，和以前一样。 | 在您机器上的私有工作区中，包括您认为可以共享的文档。批准之前，不会在仓库中起草任何内容。 |
| 什么会进入仓库 | 渲染结果、计划、规格、已批准上下文和一份回执。绝不包括人员安排笔记。 | 只有您在预览后批准的产出，导出到一个新分支上。 |
| 您需要什么 | 两个 skill。 | 一个已经安装了[私有起草的组织设置](organization-setup.md)中各个组件的组织，以及为您的项目准备的一个私有暂存仓库。 |

这在实践中意味着：

- **把机密文档留在原处。** 把它们在您组织已有系统中的路径告诉代理。不要把机密文档复制到项目文件夹中。检查在没有原件的干净克隆中也能通过。
- **无论哪种回答，人员安排都保持私有。** 姓名、GitHub 登录名、技能、偏好、休假日、投入比例和开始日期都放进私有工作区中的 `people.yaml`，绝不进入计划或项目中的任何文件。负荷表和日期检查在您的机器上运行。
- **忽略规则不会抹去历史。** 如果某个机密文件曾经被提交过，它仍然存在于仓库的历史中。`release.py inventory` 会列出被跟踪的原件、渲染和人员安排字段，以及它们是否出现在历史中。carrydown 无法改写历史。[GitHub 关于删除敏感数据的指南](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)适用于这种情况。
- **已批准上下文对所有能读取仓库的人都可读。** 第 1 版无法对拥有仓库访问权限的队友隐藏某个章节。有些读者不得查看的材料，需要一种已经计划但尚未提供的交付模式。请参阅[交付模式](delivery-modes.md)。
- **只回答一次。** 代理会为每份文档记录您的回答，并用两行展示出来，同时说明将在哪里起草。只有再次运行第 0 步才能更改。

</details>

## 开始您的计划

1. 收集项目必须遵守的文件的位置：根据需要，包括架构、需求、治理规则、开发标准和公司背景。Word、Markdown 和 UTF-8 编码的纯文本可以直接渲染。对于可读的 PDF、PNG 和其他文件，代理可以检查它们，并生成经过审阅的 Markdown 渲染。较旧的 Word 文件请先导出为 `.docx`。您可以包含多个文件。您不需要创建文件夹，也不需要把任何内容复制到项目中。如果还没有读过，请先阅读[谁可以查看您的文档](#添加文档之前谁可以查看它们)。
2. 在代理的对话中说：

   > Set up a project plan from these documents.

   给出要使用的文件路径。一个文件也可以。
3. 代理会清点这些文件，并报告每个文件将如何处理。它会找出无法读取的文件，并继续处理可读的来源。只有当预期的基准事实全部无法处理时，它才会停止。它会报告已经在项目文件夹中的文件。它不会说这个文件是安全的，也不会删除它。它还会检查设置，如果需要初始化 Git，会请求您批准。初始化在本地进行，不会上传项目。
4. 提出这个问题的回复以 `carrydown: interview, step 0 of 6` 开头；在此之前可能先出现一份清点报告或一个关于 Git 的问题。您回答之后，代理会在您的机器上创建一个只有所有者才有权限的私有工作区，并告诉您将在哪里起草。如果回答否，它还会输出创建私有暂存仓库的命令。它不会运行这些命令。
5. 访谈继续进行。回复会以 `carrydown: interview, step N of 6` 标明当前步骤。日期、团队规模和其他约束都可以暂不决定；代理会提出假设供您审阅。您在第 2 步中提供的人员安排细节会保存到私有工作区。
   技能和工作偏好是可选的。只有当您希望它们影响所提议的工作线和分配时，才提供它们。人员安排信息缺失或不清楚，不会让规划停下来。

**当代理开始访谈时，您就准备好了。**

**下一步：** [审阅并发布您的计划](plan-owner-guide.md)。这份指南帮助您回答访谈、审阅草稿，并把获批的计划传递到 GitHub。它还说明了[项目变化时](plan-owner-guide.md#项目发生变化时)该说什么。本地规划不需要 GitHub 令牌。当您准备发布时，它的[令牌一节](plan-owner-guide.md#令牌)列出了组织拥有和用户拥有的看板所需的确切仓库和项目权限。

## 其他安装方式

如需为您的所有项目安装、在命令中指定代理，或者不使用 Node.js 安装，请阅读[其他安装方式](install-options.md)。

## 私有起草的组织设置

仅适用于私有路径，即有些文档并非所有能读取仓库的人都可以看：您的管理员按照[私有起草的组织设置](organization-setup.md)操作。私有路径需要一些由组织管理员一次性安装的共享组件：一个带有独立验证程序的工具仓库，每个项目一个私有暂存仓库，以及一个报告两项必需检查的 GitHub App。然后代理会运行一项检查，说明哪些组件已经验证。没有组织这一部分，私有路径就不可用，carrydown 会在上传任何内容之前告诉您这一点。

## 出现问题时

[故障排除指南](troubleshooting.md#安装)涵盖安装命令缺失或被阻止、缺少 Python 或 Git、代理看不到 skill，以及应当向您的组织申请什么。
