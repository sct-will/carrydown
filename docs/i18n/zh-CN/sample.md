# 示例：费用审批

AI 代理围绕真实的人员来规划项目，然后把架构传递到每一个 issue 和每位工程师的编码代理。您安装两个 skill，第三个 skill 为您的工程师生成。

如果不想打开文件就查看示例，请阅读[示例导览](https://carriedcontext.dev/sample/)：代理生成了什么，每个产物的摘录及其文件链接，以及一次贯穿整个项目的变化。

这是一个示例。项目是虚构的。人员、公司和数字都是编造的。请用您自己的材料替换全部内容。

它展示了两个 carrydown skill 从一份简短的基准事实中产出的内容，包括它们为工程师生成的 skill。这是一个已经发布之后的项目：计划负责人对“所有能读取这个仓库的人，是否都可以看到这些文档的全部内容和您的人员安排笔记？”这个问题回答了是，批准了确切的产出，并连同一份回执将它们导出。

这个文件夹发布在两个地方。它位于 [carrydown 主仓库](https://github.com/sct-will/carrydown)的 `sample/expense-approvals/`，同时也是 [carrydown-sample 仓库](https://github.com/sct-will/carrydown-sample)的根目录，carrydown 脚本在那里根据这份计划创建了真实的 issue 和项目看板。那个仓库的 README 展示了渲染结果和示例输出。

## 这里有什么

| 路径 | 是什么 | 由谁生成 |
| --- | --- | --- |
| `ground-truth/architecture.md` | 来源文档。约八页：背景、需求、架构、两条治理规则、一项开发标准、一条业务分析师笔记、接口和风险。一个公开的虚构测试素材。真实项目不需要把原件放进 git。 | 计划负责人 |
| `people.yaml` | 两个人及其工作线、投入比例（一人 100，一人 60）、休假日，以及一位顾问。一个公开的虚构测试素材。在真实项目中，这个文件位于私有工作区，绝不进入 git。 | 访谈 |
| `timeline.yaml` | 开始日期、目标日期、11 周的工作量、一周中断、团队之外负责的工作、约定。 | 访谈 |
| `docs/ground-truth/architecture.md` | 带章节索引的渲染。在项目中是可选的：没有它检查也能通过。 | `render_ground_truth.py` |
| `docs/ground-truth/architecture.index.txt` | 每个标题一行，附有其行号。 | `render_ground_truth.py` |
| `docs/spec/plan.yaml` | 已发布的计划：五个里程碑、九个工作项、两条工作线、一次中断和若干检查点。它只包含人员的 id 和工作线，以及每个来源的 id、名称和版本。没有姓名，没有来源路径，没有分类，也没有摘要值。 | `release.py prepare`，基于负责人的计划 |
| `docs/spec/README.md` | 约定、进度、评论模板和索引。它不提及任何来源路径。 | `scaffold_spec.py` |
| `docs/spec/m*/milestone.md` | 每个里程碑一个文件：子史诗的内容。 | `scaffold_spec.py`，然后撰写 |
| `docs/spec/m*/wi-NN-*.md` | 每个工作项一份规格。它以 `architecture section 3.5` 这样的行引用来源章节。 | `scaffold_spec.py --stubs`，然后撰写 |
| `docs/context/wi-NN.md` 和 `wi-NN.bundle.json` | 每个工作项的已批准上下文：它所引用章节的确切文字、解决冲突的决定以及这些文字的用途，附带其完整性记录。 | `compile_bundles.py`，通过 `release.py prepare` |
| `docs/release/<request id>.receipt.json` | 发布的公开回执：它的 id、状态、受众、目标、来源版本以及每个文件的摘要值。它带有本地负责人的证据，标注为未经身份验证。 | `release.py export` |
| `docs/dev/skills/expense-approvals-dev/` | 这个项目的工程师的 skill，附带 `scripts/check_context.py`。 | `generate_dev_skill.py`，即 `carrydown-plan-to-github` 的最后一步 |
| `.github/workflows/check-specs.yml` 和 `tools/carrydown/` | 持续集成中的检查器，及其副本。 | `scaffold_spec.py --ci` |
| `.gitignore` | 搭建脚本写入的四条忽略行：`docs/source/`、`people.yaml`、`.carrydown/local.yaml` 和 `.carrydown/cache/`。 | `scaffold_spec.py --init` |

编号 5 和 10 是有意缺失的。它们是计划不排期、由团队之外的人负责的工作（招募试点团队、财务审批），在规格中只以“external input”（外部输入）的形式出现。

## 为什么原件和人员安排会在这里

真实项目不会把人员安排记录或机密原件复制到 git 中。示例保留 `people.yaml` 和 `ground-truth/architecture.md`，是因为它们明确是公开且虚构的，也因为有了它们您才能运行每一个步骤。`.gitignore` 像真实项目那样列出了 `people.yaml`，而 git 在这里仍然跟踪这个文件，因为它是在添加这一行之前加入的。

已发布的项目并不需要它们。一个没有私有工作区、没有原件、没有渲染、也没有 `people.yaml` 的全新克隆，可以通过检查器（`check_specs.py --view released`，0 个问题）和工程师的上下文检查（`check_context.py WI-06`，在克隆有一个可供刷新的 `origin` 之后退出代码为 0）。在那里出现 `people overlay not loaded: capacity, dates and names not checked` 这一行是预期之内的。那些规划检查在负责人的机器上运行，人员文件就在那里。

示例中负责人一侧的内容，是 carrydown 主仓库中的一个测试素材，位于 `tests/fixtures/sample-workspace/`。它包含负责人工作用的计划 `drafts/plan.yaml`，其中有来源的分类（`repo-readers`）、原件和渲染的路径及其摘要值，以及发布记录：快照、清单、请求、本地批准和激活事件。`python3 tests/rebuild_sample_release.py --check` 会根据这个文件夹重建整个发布，并逐字节进行比较。

## 运行它

在 carrydown 主仓库的根目录下运行。也就是您克隆 carrydown 仓库时所用的文件夹，其中包含 `scripts/` 和 `sample/`：在那里打开一个终端，或者用 `cd` 进入它。这些命令不会改变任何东西。它们检查示例、报告它的计划、预览渲染器和 GitHub 同步，并在一个临时文件夹中重建发布以进行比较。它们都不需要令牌或网络。

先从渲染器预览开始。它是计划的第一个阶段，即渲染基准事实。渲染是来源文档的 Markdown 副本，带有稳定的章节编号，供计划和规格引用。

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --version 0.3 --date 2026-10-24 --dry-run
```

它会输出将要写入的内容，并以一行说明没有写入任何内容结束：

```text
would write docs/ground-truth/architecture.md: 344 lines, 31 headings, 0 figures
would write docs/ground-truth/architecture.index.txt
1 document(s) checked
note: docs/spec/plan.yaml is a released plan, so content_sha256 and rendering_sha256 for architecture are not recorded in it. They are recorded in the workspace plan when the project has one
Dry run: nothing was written.
```

这条说明的意思是，已发布的计划不保存来源的指纹。负责人在私有工作区中工作用的计划保存了它，所以来源之后的变化会被察觉。

然后是其他五条命令。检查示例的计划及其九份规格：

```bash
python3 scripts/check_specs.py --root sample/expense-approvals
```

以全新克隆的视角进行同样的检查，即根据已批准上下文和回执检查已发布的计划：

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --view released
```

进度、负荷表和关键路径，并使用人员安排文件进行产能、日期和姓名检查：

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --report --people sample/expense-approvals/people.yaml
```

仅根据计划进行的 GitHub 同步预览：

```bash
python3 scripts/github_sync.py --root sample/expense-approvals --offline
```

在临时文件夹中重建发布，并与仓库中保存的内容逐字节比较：

```bash
python3 tests/rebuild_sample_release.py --check
```

`github_sync.py` 的 `--offline` 形式在不读取 GitHub 的情况下展示计划。如果想在示例的一次性副本上、在负责人工作用的计划就位的情况下查看发布命令，请阅读主仓库中[录制的运行](https://github.com/sct-will/carrydown/blob/main/docs/sample-run.md)的第一节：它展示了 `release.py release`，即回答“是”的路径上的那一条命令，分别以演练形式和带 `--apply` 的形式运行，以及每次输出的内容。

渲染器会写入本地文件，除非您传入 `--dry-run`：渲染、它的索引，以及在工作用的计划中记录来源的指纹。搭建脚本和 skill 生成器只在使用 `--apply` 时才写入本地文件。每一条向 GitHub 写入的命令，在您传入 `--apply` 之前都只是演练。任何对 GitHub 的写入，都请使用您自己的一个一次性仓库，并且只有在读过它将要做什么之后才添加 `--apply`。

## 写入一份渲染（这会改变示例）

这条命令会把文件写入示例。只在 carrydown 仓库的一个一次性副本中运行它，例如一个用完即删的全新克隆，绝不要在您想保留的副本中运行。它把渲染写入一个单独的文件夹 `sample/expense-approvals/my-test/`，所以不会覆盖随附的渲染，并且会让已发布的计划保持原样。git 会忽略那个文件夹。

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --out-dir my-test/ground-truth --version 0.3
```

## 在 GitHub 上

这份计划的 issue 和公开看板位于示例仓库中：[它的 issue](https://github.com/sct-will/carrydown-sample/issues)和[公开看板](https://github.com/users/sct-will/projects/2)。请从看板的 Board 视图开始。Roadmap 视图只有在手动选择一次日期字段（Complete by，以及用于标记的 Checkpoint）之后才会显示条形，因为脚本目前还不会设置它们。这一步点击操作列在 `github_project.py` 每次运行结束时输出的清单中。

## 变成您自己的

[安装 carrydown](https://github.com/sct-will/carrydown/blob/main/docs/setup.md)，然后在您自己的项目文件夹中，把项目文档的路径交给代理，并说“Set up a project plan from these documents.”（根据这些文档建立一份项目计划。）如果它没有选用这个 skill，请在前面加上“Use the carrydown-ground-truth skill.”（使用 carrydown-ground-truth skill。）文档可以留在原处。代理会先问谁可以查看它们。回答之前，请阅读[谁可以查看您的文档](https://github.com/sct-will/carrydown/blob/main/docs/setup.md#before-you-add-documents-who-may-see-them)。
