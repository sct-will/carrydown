# 私有起草的组织设置

本页面向一次性设置私有路径的组织管理员，以及在“谁可以查看这些文档”这个问题上回答了否的计划负责人。

只有当“所有能读取这个仓库的人，是否都可以看到这些文档的全部内容和您的人员安排笔记？”的答案是否时，才需要阅读本页。回答“是”的路径完全不需要这些内容。私有路径增加三个由组织管理员一次性安装的组件，以及每个项目的一次简短登记：

- **一个工具仓库。** 它存放独立验证程序和登记文件。只有发布负责人和管理员可以写入它。
- **每个项目一个暂存仓库。** 在计划负责人批准发布候选期间，它存放这些候选，任何内容都要经过这里才会到达工程仓库。
- **一个验证程序 App。** 一个报告两项必需检查的 GitHub App。它有自己的凭据，只有工具仓库持有该凭据。

随后，计划负责人运行两项检查，即离线诊断和实时诊断，并阅读一张简短的表格。工程师会在他们的拉取请求上看到一项必需检查。

## 管理员首先需要什么

- 在组织中创建仓库和 GitHub App 的权限，以及管理工程仓库和暂存仓库的规则集和 Actions 设置的权限。
- 一个支持以下功能的套餐。在提供这条路径之前，请在您的套餐上证明以下功能都能正常工作：特定于 App 的必需检查、仓库规则集、分支必须保持最新的要求、由 Actions 创建的拉取请求，以及 App 的权限。GitHub.com 和 GitHub Enterprise Cloud 在经过验证后可以使用这套设置。GitHub Enterprise Server 在您于自己的服务器版本上测试之前，仍属未经验证。
- 仓库和账户的数字 id。仓库用 `gh api repos/OWNER/NAME --jq .id`。账户用 `gh api users/LOGIN --jq .id`。登录名只是提示。数字 id 才是依据。
- 阅读您所安装内容的时间。本页链接的代码，没有一项是您应该不读就安装的。

## 第 1 步：创建工具仓库

1. 创建一个私有仓库，默认名为 `carrydown-tooling`：`gh repo create OWNER/carrydown-tooling --private`。
2. 把写入权限限制给发布负责人和管理员。用一个规则集保护默认分支，要求拉取请求审阅，阻止强制推送和删除，并且不允许任何绕过。这样，对验证程序或登记的修改都要经过审阅。
3. 从 carrydown 仓库的一个克隆中，把两个文件夹完整地复制到工具仓库：`scripts/` 和 `verifier/`。它们是固定版本的验证程序代码。不要从已安装的 skill 中复制。已安装的 skill 只带有它自己运行的脚本，而验证程序还需要 `release_engineering.py` 和 `release_scan.py`，这两个文件没有任何 skill 携带。把 `verifier/carrydown-release-verify.yml` 复制到工具仓库中的 `.github/workflows/carrydown-release-verify.yml`。先合并这个提交。登记会把这个提交固定为验证程序代码，登记本身放在之后的提交中。
4. 在合并之前，阅读 `.github/workflows/carrydown-release-verify.yml`。它把策略和代码检出到不同的文件夹中，证明代码的检出副本恰好就是固定的那个提交，并以 `python3 -I` 运行验证程序。它使用的 action 都通过完整的提交 SHA（Secure Hash Algorithm，安全哈希算法）固定版本。请对照每个 action 的发布页面，确认每一个固定的提交。

## 第 2 步：创建验证程序 App

1. 创建一个由组织拥有的 GitHub App。关闭 webhook。只授予以下仓库权限：Contents 读取、Pull requests 读取、Checks 写入和 Metadata 读取。
2. 把它安装在工具仓库以及您登记的每一个工程仓库和暂存仓库上。不要授予其他任何仓库。
3. 记下该 App 的数字 id。它会成为登记中的 `verifier_app_id`，两项必需检查都必须来自这个 App。
4. 生成一个私钥。把 App id 和私钥只作为工具仓库的两个仓库机密保存，分别命名为 `CARRYDOWN_APP_ID` 和 `CARRYDOWN_APP_PRIVATE_KEY`。绝不要使用组织机密，也绝不要把它们保存在工程仓库或暂存仓库中。使用 GitHub 命令行时，`gh secret set CARRYDOWN_APP_PRIVATE_KEY --repo OWNER/carrydown-tooling < key.pem` 会从文件中读取私钥，因此它不会出现在命令行上。之后请删除该文件。

每次运行开始时，验证程序会用这两个机密生成一个短期的安装令牌。它从不输出这个令牌。

## 第 3 步：创建暂存仓库及其规则

对于每一个工程仓库：

1. 为发布候选创建一个私有仓库。计划负责人运行的 `python3 scripts/workspace.py init --root . --answer no --apply` 会输出确切的命令。暂存仓库只接收快照和清单，绝不接收原件或人员安排记录。
2. 把 `templates/staging/open-release-request.yml` 复制到其默认分支上的 `.github/workflows/open-release-request.yml`。由另一位管理员审阅它，之后任何人都不得编辑，因为登记会固定它的摘要值：`shasum -a 256 .github/workflows/open-release-request.yml`。该工作流程从默认分支按计划运行，也可以手动触发。它把 `request/*` 和 `state/*` 分支作为数据列出，并为每个分支创建一个拉取请求，只使用 `contents: read` 和 `pull-requests: write` 权限。它从不运行或导入候选分支中的文件。在负责人的权限允许时，计划负责人运行的 `release.py approve --github` 会触发它；否则，按计划的运行会拾取这个分支。出现延迟是正常的；如果等待结束时仍没有拉取请求，就会留下一个待定的候选，而没有任何批准。
3. 在 Settings、Actions、General 下，允许 GitHub Actions 创建拉取请求。正是这样，负责人才不是请求的作者。
4. 只允许合并提交。压缩合并和变基合并会让验证程序无法比较经过审阅的头部和合并后的树。
5. 创建规则集。先输出填入了 App id 的规则集，然后在 Settings、Rules、Rulesets 下导入每个 JSON 文件：

   ```bash
   python3 verifier/verify_release.py ruleset --kind staging --app-id <app id> > staging-ruleset.json
   python3 verifier/verify_release.py ruleset --kind engineering --app-id <app id> > engineering-ruleset.json
   ```

   暂存规则集要求一次批准审阅，在有新提交到达时使过时的批准失效，限制强制推送和删除，不允许任何绕过，要求来自该 App 的 `carrydown-staging-verifier` 检查，并要求分支在合并前保持最新。它有意把 `require_last_push_approval` 设为 false。计划负责人推送候选，并且可能是唯一获得授权的人。不要打开这项设置。工程规则集要求来自同一个 App 的 `carrydown-release-verifier`，阻止强制推送和删除，并且不允许任何绕过。
6. 检查谁可以读取暂存仓库。允许的范围是计划负责人、获得批准的披露审阅者、必要的组织管理员以及特别批准的服务。要把组织的基础权限、团队、外部协作者、仓库管理员、已安装的 App 和部署密钥都计算在内。仅凭私有可见性，并不能证明读者就是这个范围。

## 第 4 步：登记项目

1. 在工具仓库的 `enrollment.yaml` 中添加一个条目。[登记参考](../../../verifier/enrollment.schema.md)列出了每个字段，并附有一个实例。把 `verifier_sha` 设为第 1 步中的提交，把 `verifier_app_id` 设为 App id。
2. 填入两个摘要值。`python3 verifier/verify_release.py digests --policy-file enrollment.yaml` 会输出每个条目应当携带的 `enrollment_id` 和 `policy_sha256`，并说明文件中是否已经有它们。每次编辑之后都要再运行一次。对权限的任何修改都会改变策略摘要值，这会迫使对之前的每一次批准重新评估。
3. 通过一个经过审阅的拉取请求合并登记。合并提交就是策略提交。它必须晚于验证程序提交。
4. 在工程仓库中，添加指针 `.carrydown/release-policy.yaml`：

   ```yaml
   format: 1
   tooling_repository: OWNER/carrydown-tooling
   enrollment_id: <the enrollment_id of the entry>
   ```

   这个指针仅仅是一个指针。验证程序按仓库的数字 id 解析项目，并把指针与登记进行比较。删除指针或处理配置块会让检查失败。它绝不会把一个已登记的项目变成旧项目。

## 第 5 步：为计划负责人无法查看的内容出具证明

有些事实无法用普通令牌读取：暂存仓库上安装的 App、项目看板的读者、负责人缺少管理读取权限时的工程规则集、仓库的机密名称，以及组织的代理环境。管理员可以在登记中用一份限定范围的证明为每个事实担保，[参考中有说明](../../../verifier/enrollment.schema.md#attestations)。始终成立的规则：

- 作者必须是登记中的管理员之一（按数字 id 判断），证明必须位于 `enrollment.yaml` 受保护的历史中。请在 `note` 中记录批准它的那次工具仓库拉取请求审阅。
- 对象必须与确切的组件一致。读者集合、仓库或 App 一旦变化，旧的证明就不再匹配。
- 它有有效期。请选择一个您会持续续期的期限。carrydown 不提供永不过期的证明。
- 它绝不代替实时的内容哈希、批准身份、事件状态、有效期或验证程序的扫描健康状况。

过期或缺失的证明会阻止首次上传到暂存仓库，而不是阻止之后的审计。请在它失效之前续期。

## 第 6 步：运行诊断

诊断有两种形式。两者都会输出一张简短的组件表格，状态为已验证、无法验证或缺失。

```bash
python3 scripts/workspace.py doctor --root .
python3 scripts/release.py doctor --root .
```

- **离线诊断**（`workspace.py doctor`）检查工作区权限、工作区是否位于仓库之外、忽略规则以及本地计划的模式。它不进行任何网络调用。它把每个远程组件都列为无法验证，因为第一个 skill 不含任何令牌代码。
- **实时诊断**（`release.py doctor`）增加用负责人的令牌读取的远程组件：按仓库数字 id 找到的登记、固定的验证程序提交以及工程仓库和暂存仓库中不存在验证程序凭据、暂存仓库的身份、私密性和实际读者、已安装的请求工作流程与其登记摘要值是否一致、两个规则集（包括拥有每项必需检查的 App）、批准人和管理员账户、目的地、验证程序的扫描健康状况以及运行时隔离证明。它最后用两行说明是否允许向暂存仓库进行私有上传，以及是否允许导出和发布。每次上传、导出和发布之前，都会再次运行同样的检查。

在私有路径上，上传或发布任何内容之前，每个必需组件都必须是已验证状态。无法验证或缺失的组件会阻止需要它的那一步，并给出原因代码。在回答“是”的路径上，远程检查仅供参考。

在已安装的 skill 中，`workspace.py` 位于 `carrydown-ground-truth` 的 `scripts/` 文件夹，`release.py` 位于 `carrydown-plan-to-github` 的 `scripts/` 文件夹。示例使用的是 carrydown 克隆中的路径。

对于诊断，负责人的令牌只需要读取权限：工程仓库和暂存仓库上的 Metadata、Contents、Pull requests 和 Administration（读取），以及工具仓库上的 Actions（读取）。它读取规则集、协作者、部署密钥以及验证程序最近一次完成的运行。

诊断还会报告验证程序的健康状况。当最近一次完成的运行覆盖了每个打开的拉取请求，并且不早于 `check_health_max_age_seconds`（默认 900 秒）时，扫描就算健康。当验证程序过时时，负责人一侧的写入会被拒绝，诊断会告诉您恢复它，或者手动运行工作流程。健康检查是一项运营保障措施。它无法让 GitHub 已经显示为成功的检查过期。

## 第 7 步：负责人的发布命令

这一步针对私有路径。回答“是”的负责人不需要它：代理会替您运行发布，[计划负责人指南](plan-owner-guide.md#发布工程师将看到的内容)说明了它运行什么。在私有路径上，同样由代理运行这些命令并把每次演练结果展示给您，您永远不需要输入请求 id。列出它们，是为了让您和您的管理员看到会发生什么。每一条写入的命令在使用 `--apply` 之前都只是演练。请在项目根目录下运行这些命令。

```bash
python3 scripts/release.py preview --root .
python3 scripts/release.py prepare --root .
python3 scripts/release.py prepare --root . --apply
```

`preview` 按顺序回答四个问题：将共享什么、与谁共享、在哪里共享，以及哪些保持私有。然后它列出自上次发布以来的变化。`prepare --apply` 只写入私有工作区。它会输出两个 id。发布 id 标识确切的内容。请求 id 标识针对该内容的一个许可决定。同样的内容可以有多个请求，批准其中一个绝不等于批准另一个。

运行实时诊断，然后上传候选，在 GitHub 中审阅它，再导出。

```bash
python3 scripts/release.py doctor --root .
python3 scripts/release.py approve --root . --github
python3 scripts/release.py approve --root . --github --apply
```

这些命令都不需要请求 id：`approve` 使用 `prepare` 最后保存的请求，`export` 和 `withdraw` 使用当前活动的请求，`export-state` 使用最近一次状态变化所终止的请求。每条命令都会输出它所使用的 id，`--request <request id>` 可以指定另一个。`approve --github` 的演练会检查暂存仓库，而不推送任何内容。`--apply` 运行会先重复实时检查，然后用您自己的 git 凭据把分支 `request/<request id>` 推送到暂存仓库。不会把任何令牌放进 URL。它最多等待两分钟，让暂存工作流程创建拉取请求。超时会输出 `candidate uploaded; approval request pending` 以及重试命令。这既不是批准，也不是再次上传的理由。在 GitHub 中，审阅拉取请求的最终修订版，批准它，并用合并提交将其合并。然后导出：

```bash
python3 scripts/release.py export --root .
python3 scripts/release.py export --root . --apply
```

`export --apply` 在写入任何内容之前，会先通过 GitHub API 验证批准。它在新分支 `carrydown/request-<request id>` 上创建一个隔离的工作树，只复制已批准的文件和回执，并以您的身份提交。它会输出推送命令和 `gh pr create` 命令。代理会说明分支和目的地，并只在您同意后才运行它们，因为推送和创建工程拉取请求是另一次单独的写入。

当有变化时，`release.py diff --root .` 会列出变化涉及的工作项，随后进行新的 `preview`、`prepare` 和批准。要结束当前活动的请求，请运行 `release.py withdraw --root . --reason <code>` 并加上 `--apply`，用同样的方式批准状态变化，然后运行 `release.py export-state --root . --apply` 发布终止回执。[恢复计划或发布](recovery.md#继续中断的发布)说明了每一步被中断时如何继续。

这些命令所需的最低 GitHub 访问权限：

| 命令 | 所需访问权限 |
| --- | --- |
| 回答“否”的路径上的 `doctor`、`approve --github`、`export`、`export-state` | 上文的只读令牌，用于检查。您具有暂存仓库写入权限的 git 凭据，用于推送候选分支。 |
| 推送导出分支并创建工程拉取请求 | 您具有工程仓库写入权限的 git 凭据，以及您自己用于创建拉取请求的 `gh` 登录。 |
| 用 `carrydown-plan-to-github` 发布 issue 和看板 | [计划负责人指南](plan-owner-guide.md#令牌)中的令牌：Issues 读写、Metadata 读取以及 Projects 读写。 |

## 谁持有哪种凭据

| 凭据 | 持有者 | 能做什么 |
| --- | --- | --- |
| 计划负责人的令牌 | 负责人的机器，绝不在任何仓库中 | 读取上述事实。负责人的 git 凭据把候选分支推送到暂存仓库。 |
| 验证程序 App 的私钥 | 仅限工具仓库的机密 | 读取已登记仓库的内容和拉取请求，并写入检查。 |
| 暂存工作流程的 `GITHUB_TOKEN` | 暂存仓库的 Actions 运行 | 读取内容和写入拉取请求，以便创建请求。仅此而已。 |
| 工程仓库 | 无 | 它们不含验证程序工作流程，也不含验证程序机密。诊断会检查这一点。 |

## 需要向审阅者说明的局限

- **五分钟是请求的间隔，而不是截止时间。** GitHub 的文档说明，计划的运行可能被延迟或丢弃。管理员可以用 Run workflow 手动运行工作流程，由组织托管的可选 webhook 也可以请求提前运行。两者都无法消除排队或下文所述的竞态。
- **成功的检查可能比它的输入存在得更久。** GitHub 不会让旧的成功结果过期。如果调度器停止，旧的成功结果可能仍然可以合并。扫描健康检查会在验证程序过时时让负责人一侧的写入被拒绝。它不会使已经存在的成功结果失效。
- **状态可能在轮询和合并之间发生变化。** 参考部署承诺的是在所观察到的修订版上进行验证。它不承诺持续的授权，也不承诺在合并时刻立即撤销。需要在合并的确切时刻强制执行最新授权的组织，必须提供自己的受信任合并控制器。本部署并不声称自己是这样的控制器。
- **只有在回执更新合并之后，撤回才会到达工程师。** 对于负责人一侧的写入，暂存状态立即具有权威性。工程师从他们获取的默认分支上的回执中得知这一状态。
- **运行时隔离是出具证明的，而不是证明出来的。** 测试证明工程克隆中不包含工作区定位信息或被保留的文字。它们并不证明工程师的代理无法读取仅所有者可访问的文件夹。运行时隔离证明记录的是管理员对真实环境的声明。

## 在真实 GitHub 上验收

使用模拟 API 的测试涵盖了下面每一项的逻辑。但它们无法展示 GitHub 如何计算审阅，或者请求是由哪个身份创建的，所以这次运行就是私有路径的验收步骤。计划负责人只有在明确授权之后才会运行它。请使用一个专门的测试组织、一个虚构的候选、一位人类负责人、真实的 App 和导出的规则集。不要删除这次运行创建的任何资源。

按顺序运行这些步骤，并在表格中记录每一步的结果。

1. 按照上文安装工具仓库、App、暂存仓库和工程仓库。运行实时诊断。每个组件都必须是已验证状态。
2. 准备一个虚构的候选，用 `release.py approve --root . --github --apply` 批准它，并确认请求的拉取请求是由 Actions 身份创建的，而不是由负责人创建的。
3. 以负责人的身份批准最终头部。再推送一个提交，确认批准作为过时批准而失效。再次批准新的头部。
4. 确认 `require_last_push_approval` 是关闭的，并且推送了分支的负责人可以批准它。
5. 确认 `carrydown-staging-verifier` 只在对最终头部进行了获得授权的审阅之后才通过，而在此之前失败。
6. 用合并提交进行合并。确认激活已经发生：请求处于活动状态，并且 `release.py export` 接受它。
7. 导出，创建工程拉取请求，并确认 `carrydown-release-verifier` 通过。然后修改某个导出文件中的一个字节，确认检查失败。
8. 准备一个替换，批准并合并它，确认第一个请求在一个批次中变为被取代状态，并且工程回执得到更新。
9. 撤回当前活动的请求。确认只含回执的拉取请求通过，并且内容发布仍然被拒绝。
10. 停止计划的工作流程，等待超过 `check_health_max_age_seconds`，确认诊断报告扫描健康状况为缺失。然后重新启动它。

运行之前需要考虑的三个事实：

- **第二个 GitHub 账户。** 第 7 至 9 步中的工程拉取请求，需要一个对工程仓库有写入权限的第二个账户来批准和合并。工程规则集要求一次批准审阅，这些拉取请求由负责人创建，而 GitHub 不允许一个人批准自己的拉取请求。
- **工具仓库的规则集最后创建。** 出于同样的原因，在这次运行中，保护工具仓库默认分支的规则集是在组织第 5 步结束时，即在验证程序提交、登记和证明都合并之后才创建的，而不是在组织第 1 步中。只有一个人时，在那之前工具仓库上经过审阅的拉取请求是无法被批准的。最终状态与组织步骤中描述的一致。
- **在运行中发布一个看板。** 不发布看板的运行只会登记 `engineering` 目标，所以请包含一个看板目标，以便执行每一项检查。

在下面的表格中记录结果。

| 项目 | 记录 |
| --- | --- |
| 运行日期 | |
| 平台和套餐 | |
| 仓库 id（工具、工程、暂存） | |
| App id 和权限 | |
| 规则集 id 及其包含的设置 | |
| 请求由 Actions 身份创建（第 2 步） | |
| 负责人批准和过时审阅失效（第 3 步） | |
| 最后推送者设置已关闭（第 4 步） | |
| 暂存检查结果（第 5 步） | |
| 合并激活（第 6 步） | |
| 工程检查结果（第 7 步） | |
| 替换（第 8 步） | |
| 只含回执的撤回（第 9 步） | |
| 扫描健康状况和调度器行为（第 10 步） | |
| 脱敏后的检查结果（仅 id 和原因代码） | |

### 用运行器来运行

仓库为本节提供了一个运行器：`tests/acceptance/live_github_run.py`。它按顺序涵盖上面的七个组织设置步骤和十个验收步骤。它完成程序能做的部分，在需要人来做的地方停下，通过 `gh api` 检查每一步的结果，并为每一步向一个文件追加一条记录。它需要 `gh` 命令行工具，并以这个一次性组织的所有者身份登录。它从不读取、输出或记录令牌，从不删除资源，并且除非您传入 `--throwaway`，否则会拒绝在组织上运行。

```bash
python3 tests/acceptance/live_github_run.py doctor --org NAME
python3 tests/acceptance/live_github_run.py plan
python3 tests/acceptance/live_github_run.py run --org NAME --throwaway --record run.jsonl --apply
python3 tests/acceptance/live_github_run.py render --record run.jsonl
```

`doctor` 输出哪些前提条件已经验证。`plan` 列出 17 个步骤，并标明哪些是自动的、哪些需要人来做。不带 `--apply` 的 `run` 只做读取。带 `--apply` 时，它会写入这个一次性组织，计划负责人需要事先明确授权。运行会在每个需要人来做的步骤处暂停，输出要做什么和要确认什么，等您按下回车，并在继续之前再次检查状态。这些步骤包括：在浏览器中创建验证程序 App、为各项证明担保、以负责人的身份批准暂存拉取请求，以及用第二个账户批准并合并工程拉取请求，因为 GitHub 不允许作者批准自己的拉取请求。中途停止的运行可以用同一条命令继续，`--from STEP` 可以从某一步开始。`render` 根据记录输出上面的表格，行相同，顺序也相同。请把它粘贴到上面表格的位置。没有记录的行会注明这一点。
