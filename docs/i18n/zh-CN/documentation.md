# carrydown

carrydown 是 [carried-context development](https://carriedcontext.dev) 的开源参考实现。您的 AI 代理使用两个 skill，根据您商定的项目文档和团队约束，创建一份相互关联的计划、各项规格、GitHub issue 和一个项目看板。它还会为您工程师的编码代理生成一个项目专用的 skill。

- **项目决策在各份规格之间保持关联。** 计划和规格使用同一批商定的来源。依赖关系、共享接口和验收标准会一并审阅，找出缺口和冲突。
- **决策和来源直达每个编码代理。** 生成的项目 skill 会指示每位工程师的编码代理，在规划代码之前先读取已批准的规格、所引用的来源摘录和项目约定。
- **项目变化时，让交接保持一致。** 报告某个来源有变化，或某份规格有问题。您的代理会对可能受影响的工作提出更新，并保留仍然适用的工程师修正。在发布之前，由您解决冲突并批准更新。

[![持续集成状态](https://github.com/sct-will/carrydown/actions/workflows/ci.yml/badge.svg)](https://github.com/sct-will/carrydown/actions/workflows/ci.yml) [![许可证](https://img.shields.io/github/license/sct-will/carrydown?v=2)](../../../LICENSE) [![Agent Skills](https://img.shields.io/badge/Agent%20Skills-2%20skills-BC5A2E)](https://agentskills.io)

[从这里开始](#从这里开始) | [什么时候对代理说什么](#什么时候对代理说什么) | [常见问题](https://carriedcontext.dev/faq/) | [工作原理](#工作原理) | [浏览示例](#浏览示例) | [您会得到什么](#您会得到什么) | [AI 治理](#carrydown-如何支持-ai-治理) | [贡献和许可证](#贡献和许可证)

<br />

## 从这里开始

**要开始一份新计划？** 请按照[安装 carrydown 并开始您的第一份计划](setup.md)操作，这是安装 skill 并开始使用的唯一入口。它涵盖电脑设置、安装以及与代理的第一次对话。如果想在安装之前看看 skill 会产出什么，请阅读[示例导览](https://carriedcontext.dev/sample/)。如果您已经安装了 skill，请使用那份指南顶部的捷径。代理在开始之前会多问一个问题：所有能读取仓库的人，是否都可以看到您的全部文档和人员安排笔记。大多数团队回答是，其他一切都不变。如果有些文档是机密的，请先阅读[谁可以查看您的文档](setup.md#添加文档之前谁可以查看它们)。

**要求。** 一个支持 Agent Skills 的编码代理，以及标准安装程序所需的 Node.js 22.20 或更高版本，安装程序还会用到 Git。没有 Node.js 时，请使用[手动安装](install-options.md#手动安装无需-nodejs)。skill 还需要 Python 3.9 或更新版本以及 Git。它们在启动时会检查这两者，并在您同意后提出安装 Python。[设置指南](setup.md#在一切之前python)列出了在 macOS、Windows 和 Linux 上手动安装 Python 的步骤。发布需要一个您可以写入的 GitHub 仓库、创建 issue 和 Projects 的权限，以及发布时的一个令牌；本地规划则都不需要。

**您最先遇到的三个词。** 基准事实是您的项目必须遵守的一组文档；skill 是您的编码代理加载的一个指令文件夹；演练会预览一条命令将做什么，而不写入任何内容。其他词语见[术语表](plan-owner-guide.md#术语表)。

**有一份计划要审阅或发布？** 请继续阅读[审阅并发布您的计划](plan-owner-guide.md)。

**规划之后项目发生了变化？** 请阅读[项目变化时](#项目变化时)，并说明什么变了。

**有什么不正常？** 请阅读[故障排除](troubleshooting.md)：安装、来源格式、GitHub 权限、发布和更新。

<br />

## 什么时候对代理说什么

使用下面的语句来开始规划、发布已批准的工作、报告变化或开始一个工作项。您的代理会引导您完成各个步骤，征求您的决定和批准，并告诉您下一步做什么。

**计划负责人**

| 您想做什么 | 说什么 |
| --- | --- |
| 开始一份新计划 | "Set up a project plan from these documents."（根据这些文档建立一份项目计划。） |
| 发布已批准的计划或更新 | "Put the plan on GitHub."（把计划放到 GitHub 上。） |
| 更新一份现有的 carrydown 计划 | "This changed: [describe the change or provide revised documents]."（这里变了：[描述变化或提供修订后的文档]。） |

**工程师**

| 您想做什么 | 说什么 |
| --- | --- |
| 开始一个工作项 | "Work on WI-03."（开始处理 WI-03。） |
| 报告规格问题 | "This specification seems wrong because [explanation]."（这份规格似乎有误，因为[说明]。） |

当您报告规格问题时，您的代理会起草一份请求，供您审阅后发布。

<br />

## 工作原理

![四个阶段。第一，您的文档和团队约束。第二，您的 AI 代理起草相互关联的计划和规格。第三，您审阅计划和规格，然后批准发布。第四，每位工程师的编码代理检查并读取它已批准的交接内容：规格、已批准的来源摘录和项目约定。一条琥珀色的线把已批准的来源摘录从草稿经过您的批准带到编码代理。每位工程师安装一次生成的 skill，然后让自己的代理开始一个工作项。一个返回箭头表示：告诉您用来做计划的代理什么变了，并在发布之前审阅提议的更新。您的文档可以留在原处，由您批准哪些来源摘录可以到达工程师。](../../images/handoff.png)

*您的代理起草，您来批准，每个编码代理都从它已批准的交接内容开始。*

1. **为您的团队制定计划。** 告诉代理基准事实在哪里。它可以包括用于架构、需求、治理规则、开发标准和公司背景的 Word、Markdown、纯文本、PDF 和图片文件。代理会清点这些文件，并生成可供审阅的 Markdown 渲染。它会报告无法读取的文件，并继续处理它能处理的来源。当来源之间可能冲突时，请把优先级更高的来源放在前面。如果您知道团队规模和项目的目标工期，请一并提供。您也可以提供每位工程师的技能和偏好的工作。代理会利用这些信息提出最匹配的工作线和分配，解释其中的取舍，并在信息缺失或不清楚时退回到默认的分配方式。当人员安排输入缺失或不清楚时，规划会按照默认的产能、依赖和上下文切换规则继续进行。`carrydown-ground-truth` skill 会对您进行访谈，然后围绕您的约束起草一份计划，并为每个工作项起草一份规格。每位工程师都有一条工作线，即一条工作通道。每个里程碑都以一次集成演示结束。姓名、技能、休假日和投入比例保存在您机器上的一个私有文件中，而不在计划里。机密文档可以留在项目之外：代理问的第一个问题，决定了起草是在仓库中进行，还是在一个私有工作区中进行。
2. **质疑、修复和批准。** 在常规检查之后，代理会对完成的计划和规格单独做一轮对抗性审阅。它寻找遗漏的范围、资源冲突、依赖错误和更好的排序。审阅 `docs/spec/plan-review.md` 中的覆盖范围表和风险表，然后让代理应用您接受的修复。负责人、日期、范围和顺序由您决定。
3. **发布到 GitHub。** 说“Put the plan on GitHub.”。`carrydown-plan-to-github` skill 会展示一份简短的预览，说明将共享什么、与谁共享、在哪里共享，并在一个提示中询问这些产出是否可以共享，以及它是否可以创建 GitHub 项目。然后它写入已批准的文件、一份小小的回执和工程师的 skill，并在您另行同意之后提交和推送它们。经过演练之后，它会为计划创建一个父级史诗，为每个里程碑创建一个子史诗，为每个工作项创建一个链接到其规格的 issue，并创建看板。
4. **开始一个工作项。** 每位工程师安装一次生成的 skill，然后说出工作项标识，例如“Work on [work item ID]”。skill 会检查该工作项的已批准上下文是否完整且是最新的。然后它的代理在规划代码之前，先读取规格、已批准上下文和项目约定。已批准上下文包含该工作项所引用来源章节的确切文字，不包含您文档中的任何其他内容。仓库的每一位读者都能读取它，所以其中只会有获准向所有读者公开的文字。生成的 skill 以项目命名。
5. **项目变化时进行更新。** 说“This changed: [describe the change or provide revised documents].”。`carrydown-ground-truth` skill 会把变化与经过审阅的来源和当前工作进行比较，由计划负责人批准更新。然后 `carrydown-plan-to-github` skill 把它传递到工程交接中。

<br />

## 项目变化时

在现有的项目文件夹中打开您的代理，然后说：

> **“This changed: [describe the change or give the revised document’s path].”**

（意思是：这里变了：[描述变化，或给出修订后文档的路径]。）

您的文档可以留在原处。代理会找出可能受影响的工作，保留仍然适用的工程师修正，并把冲突交给您决定。一起审阅提议的更新，并批准应当修改的内容。

准备发布时，说：

> **“Put the plan on GitHub.”**

代理会预览将要共享的内容，并在发布之前请求您的批准。

工程师在拉取已发布的文件、并且他们的代理运行工作项检查之后，就会看到更新。当某个变化影响到已经在进行中的工作时，请告诉团队。

[负责人指南](plan-owner-guide.md#项目发生变化时)说明了审阅过程。更新被中断时，请参阅[恢复](recovery.md#继续项目更新)。

<br />

## 浏览示例

[示例导览](https://carriedcontext.dev/sample/)展示了 AI 代理用 carrydown 为一个虚构的费用审批项目生成的内容：从计划到项目看板的六个产物，以及一次贯穿整个项目的变化。每个产物都链接到它的真实文件。两个 skill 生成的所有内容都公开在 [carrydown-sample](https://github.com/sct-will/carrydown-sample) 中。

<br />

## 您会得到什么

您的 AI 代理使用 carrydown 的 skill 生成这些产物。计划按优先级顺序记录每个来源。每个工作项都可以引用一个或多个来源中的章节，日期和产能会对照指定的团队进行检查。

- **一份计划**，您在浏览器中以页面形式审阅它：里程碑、工作线、负责人和日期按照您的人员和时间安排，附有负荷表和关键路径，并为每个里程碑写明理由。可选的技能和工作偏好会为可解释的最佳匹配分配提供参考，而不会成为前提条件。代理根据检查所用的同一份数据，把计划页面写入您的私有工作区，并在每次更改之后刷新它，您在对话中提出修改。提交的计划 `docs/spec/plan.yaml` 只包含 id 和工作线。姓名、技能、休假日和投入比例保留在您机器上的一个私有文件中，负荷表和日期检查也在那里运行。
- **每个工作项一份规格**，工作项是工程师能够完成并展示的最小工作单元；规格引用它所依据的章节，并由一个脚本对照计划进行检查，这个脚本也在持续集成（每个拉取请求上的自动检查）中运行。检查在干净的克隆中就能通过，不需要私有工作区，也不需要原始文档。
- **每个工作项一份已批准上下文**，位于 `docs/context/`：该工作项所引用来源章节的确切文字、解决它们之间冲突的决定，以及这些文字的用途。您批准这些文字向所有能读取仓库的人公开，这是您的文档中唯一会到达工程师代理的部分。
- **一份发布回执**，位于 `docs/release/`：一个小小的公开文件，写明已批准的发布、它的状态和有效期，让检查和工程师的 skill 能够找到它。
- **一份二次审阅报告**，包括来源覆盖范围、证据、推理和风险，以及您的决定和对已接受修复的检查。除了脚本的一致性检查之外，代理还会质疑这份计划对每位工程师来说是否行得通。
- **GitHub issue**，每个工作项一个，归在每个里程碑的子史诗之下，每个都告诉工程师的代理该读什么。
- **一个 GitHub Project 看板**，工作单元、工作线、日期和检查点都已填好。
- **工程师的 skill**，由您的规格生成并提交到您的仓库中，因此“Work on [work item ID]”会让编码代理在动代码之前，先检查并读取该工作项的规格和已批准上下文。

<details>
<summary>文件在您项目中的位置</summary>

```text
docs/
  spec/
    plan.yaml          the schedule as data: ids, tracks and decisions, no staffing details
    README.md          conventions, schedule, comment templates, index
    plan-review.md     second-pass coverage, findings, decisions, repair evidence
    m1-.../            one folder per milestone
      milestone.md     the sub-epic content
      <id>-<slug>.md   one specification per work item
  context/
    <id>.md            the approved text of the sections the item cites
    <id>.bundle.json   its integrity record
  release/
    <request-id>.receipt.json   the public receipt of one approval
  dev/skills/<project>-dev/
    SKILL.md  README.md  references/  scripts/check_context.py  scripts/check_python.py
  ground-truth/        optional. Renderings, only when you answered yes to the one question
  source/              optional, ignored by git. Originals, only if you want a local copy
```

您的私有工作区不在项目中。它位于 `~/.carrydown/workspaces/<slug>/`，存放人员安排文件、受限文档的原件和渲染，以及每一份草稿、快照和批准记录。指向它的指针 `.carrydown/local.yaml` 是它在项目中留下的唯一痕迹，并且被 git 忽略。

</details>

[阅读规划方法](method.md)，了解里程碑、工作线、产能和检查点背后的规则。

<br />

## carrydown 如何支持 AI 治理？

您可以把治理规则、工程标准和公司特有的背景，与技术文档一起交给代理。Word、Markdown 和纯文本可以直接渲染。代理可以从可读的 PDF、图片和其他文件中提取经过审阅的 Markdown。计划记录每个来源的版本和优先级，每个工作项记录针对具体来源的章节引用。检查器在您起草时根据渲染后的文档验证这些引用，并在干净的克隆中根据该工作项的已批准上下文再次验证。生成的工程师的 skill 会检查这份上下文，并把编码代理指向它，因此代理在规划代码之前会先读取适用的规则。

这让组织背景成为日常工程交接的一部分。公司可以在受维护的来源文档中，把关于安全、隐私、无障碍、数据处理、批准的模式或审阅证据的规则写成明文，然后把每一条适用的规则追踪到规格、issue 和智能体编辑器中。您审阅草稿，并在看过预览和演练之后，准确批准共享什么、与谁共享、在哪里共享。计划、规格、来源版本和记录的决定都保留在您的仓库中，供项目变化时审阅。

自动检查验证与计划的一致性，以及所引用的章节是否存在。二次代理审阅检查完成的工作是否覆盖了各个来源、是否符合团队的约束，并记录证据和风险，供您做出决定。代理审阅可能会遗漏问题。解读和由此产生的工作是否满足您组织的要求，仍然由您的团队来判断。

有些文档并非所有能读取项目仓库的人都可以看。carrydown 可以把这些文档保存在私有工作区中，只共享您批准的章节。它无法对能读取仓库的队友隐藏文字，也无法收回已经交付的文字。关于 carrydown 保护什么、不能保护什么，请阅读[企业安全问题](enterprise-security.md)。

<br />

## 贡献和许可证

[CONTRIBUTING.md](../../../CONTRIBUTING.md) 说明了如何自己运行脚本和检查，并遵守[行为准则](../../../CODE_OF_CONDUCT.md)；[SECURITY.md](../../../SECURITY.md) 涵盖私下报告。本仓库中的所有内容都以 [Apache 2.0](../../../LICENSE) 许可。可选阅读：[故障排除](troubleshooting.md)、[企业安全问题](enterprise-security.md)以及配套的[安全指南](security.md)、[更新日志](../../../CHANGELOG.md)。

如果 carrydown 对您有帮助，请为仓库加星，让下一位计划负责人也能找到它。如果您发现任何缺陷，请创建一个 [issue](https://github.com/sct-will/carrydown/issues)。
