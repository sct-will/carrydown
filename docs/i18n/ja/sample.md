# サンプル：経費承認

AI エージェントが実在のチームに合わせてプロジェクトを計画し、アーキテクチャをすべてのイシューと、すべてのエンジニアのコーディングエージェントに届けます。インストールするスキルは2つで、エンジニア向けのスキルが1つ生成されます。

ファイルを開かずにサンプルを見るには、[サンプルのウォークスルー](https://carriedcontext.dev/sample/)をお読みください。エージェントが生成したもの、各成果物の抜粋とそのファイルへのリンク、そしてプロジェクト全体を通して追跡した1つの変更を紹介しています。

これはサンプルです。プロジェクトは架空のものです。人物、会社、数字は作り物です。すべてをあなた自身の資料に置き換えてください。

このサンプルは、短いグラウンドトゥルースから carrydown の2つのスキルが作るものを示しています。エンジニア向けに生成されるスキルも含みます。これはリリース後のプロジェクトです。プランオーナーは「このリポジトリを読めるすべての人が、これらの文書すべてと人員に関するメモを見てもよいですか？」という質問に「はい」と答え、正確な出力を承認し、レシートとともにエクスポートしました。

このフォルダーは2か所で公開されています。[carrydown のメインリポジトリ](https://github.com/sct-will/carrydown)の `sample/expense-approvals/` にあり、また [carrydown-sample リポジトリ](https://github.com/sct-will/carrydown-sample)のルートでもあります。carrydown-sample では、carrydown のスクリプトがこのプランから実際のイシューとプロジェクトボードを作成しました。そのリポジトリの README には、レンダリングとサンプルの出力が載っています。

## ここにあるもの

| パス | 内容 | 作成者 |
| --- | --- | --- |
| `ground-truth/architecture.md` | ソース文書です。約8ページで、背景、要件、アーキテクチャ、2つのガバナンスのルール、開発標準、ビジネスアナリストのメモ、インターフェース、リスクを含みます。公開の架空のテスト用データです。実際のプロジェクトでは、原本を git に置く必要はありません。 | プランオーナー |
| `people.yaml` | トラック、割り当てのパーセント（1人は100、1人は60）、休暇日を持つ2人と、助言者1人です。公開の架空のテスト用データです。実際のプロジェクトでは、このファイルはプライベートワークスペースにあり、git には決して入りません。 | インタビュー |
| `timeline.yaml` | 開始日、目標日、11週間の作業、1週間の休止期間、チームの外が担当する作業、規約です。 | インタビュー |
| `docs/ground-truth/architecture.md` | セクションの索引付きのレンダリングです。プロジェクトでは任意で、これがなくてもチェックは合格します。 | `render_ground_truth.py` |
| `docs/ground-truth/architecture.index.txt` | 見出しごとに1行で、その行番号を示します。 | `render_ground_truth.py` |
| `docs/spec/plan.yaml` | リリースされたプランです。5つのマイルストーン、9つの作業項目、2つのトラック、1つの休止期間、チェックポイントを含みます。人員については ID とトラックを、各ソースについては ID、名前、バージョンだけを保持します。名前、ソースのパス、分類、ダイジェストは含みません。 | `release.py prepare`（オーナーのプランから） |
| `docs/spec/README.md` | 規約、スケジュール、コメントのテンプレート、索引です。ソースのパスは含みません。 | `scaffold_spec.py` |
| `docs/spec/m*/milestone.md` | マイルストーンごとに1つのファイルで、サブエピックの内容です。 | `scaffold_spec.py` の後、執筆 |
| `docs/spec/m*/wi-NN-*.md` | 作業項目ごとに1つの仕様書です。ソースのセクションを `architecture section 3.5` という行で引用します。 | `scaffold_spec.py --stubs` の後、執筆 |
| `docs/context/wi-NN.md` と `wi-NN.bundle.json` | 各作業項目の承認済みコンテキストです。引用するセクションの正確なテキスト、矛盾を解決する決定、そのテキストを何に使ってよいかを、完全性の記録とともに含みます。 | `compile_bundles.py`（`release.py prepare` を通じて） |
| `docs/release/<request id>.receipt.json` | リリースの公開レシートです。ID、状態、対象者、対象、ソースのバージョン、すべてのファイルのダイジェストを含みます。ローカルのオーナーの証拠を、認証されていないと明記したうえで含みます。 | `release.py export` |
| `docs/dev/skills/expense-approvals-dev/` | このプロジェクトのエンジニア向けスキルで、`scripts/check_context.py` を含みます。 | `generate_dev_skill.py`（`carrydown-plan-to-github` の最後の手順） |
| `.github/workflows/check-specs.yml` と `tools/carrydown/` | 継続的インテグレーションで動くチェッカーと、そのコピーです。 | `scaffold_spec.py --ci` |
| `.gitignore` | 雛形が書き込む4行の ignore です。`docs/source/`、`people.yaml`、`.carrydown/local.yaml`、`.carrydown/cache/`。 | `scaffold_spec.py --init` |

ID の5と10は意図的に欠けています。これらはプランがスケジュールしない、チームの外が担当する作業（パイロットチームの募集、財務部門の承認）で、仕様書には "external input"（外部からの入力）としてだけ現れます。

## 原本と人員の情報がここにある理由

実際のプロジェクトでは、人員の記録や機密の原本を git にコピーしません。サンプルが `people.yaml` と `ground-truth/architecture.md` を置いているのは、それらが明示的に公開の架空のものであり、すべての手順を実行できるようにするためです。`.gitignore` は実際のプロジェクトと同じように `people.yaml` を挙げていますが、その行より前にファイルが追加されたため、ここでは git が引き続きファイルを追跡しています。

リリースされたプロジェクトには、それらは必要ありません。プライベートワークスペースも、原本も、レンダリングも、`people.yaml` もない新しいクローンで、チェッカー（`check_specs.py --view released`、指摘0件）とエンジニア側のコンテキストのチェック（`check_context.py WI-06`、クローンに更新元の `origin` があれば終了コード0）が合格します。そこでは `people overlay not loaded: capacity, dates and names not checked` という行が出るのが想定どおりです。それらの計画のチェックは、人員ファイルがあるオーナーのマシンで実行されます。

サンプルのオーナー側は、carrydown のメインリポジトリの `tests/fixtures/sample-workspace/` にあるテスト用データです。そこには、オーナーの作業中のプラン `drafts/plan.yaml` があり、ソースの分類（`repo-readers`）、原本とレンダリングのパスとそのダイジェストを含みます。さらにリリースの記録として、スナップショット、マニフェスト、リクエスト、ローカルの承認、有効化のイベントがあります。`python3 tests/rebuild_sample_release.py --check` は、このフォルダーからリリース全体を再構築し、すべてのバイトを比較します。

## 実行する

carrydown のメインリポジトリのルートで実行します。それは carrydown リポジトリをクローンしたフォルダーで、`scripts/` と `sample/` を含むフォルダーです。そこでターミナルを開くか、`cd` でそこに移動してください。これらのコマンドは何も変更しません。サンプルをチェックし、そのプランについて報告し、レンダラーと GitHub の同期をプレビューし、一時フォルダーでリリースを再構築して比較します。どれもトークンもネットワークも必要としません。

まず、レンダラーのプレビューから始めます。これはプランの最初の段階で、グラウンドトゥルースをレンダリングします。レンダリングとは、安定したセクション番号を持つソース文書の Markdown のコピーで、プランと仕様書がそれを引用します。

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --version 0.3 --date 2026-10-24 --dry-run
```

書き込む予定の内容を表示し、何も書き込まなかったことを示す行で終わります。

```text
would write docs/ground-truth/architecture.md: 344 lines, 31 headings, 0 figures
would write docs/ground-truth/architecture.index.txt
1 document(s) checked
note: docs/spec/plan.yaml is a released plan, so content_sha256 and rendering_sha256 for architecture are not recorded in it. They are recorded in the workspace plan when the project has one
Dry run: nothing was written.
```

この注記は、リリースされたプランにはソースの指紋が残らないことを意味します。プライベートワークスペースにあるオーナーの作業中のプランには残るので、後でソースが変わればそれに気付けます。

次に、残りの5つです。サンプルのプランとその9つの仕様書のチェック：

```bash
python3 scripts/check_specs.py --root sample/expense-approvals
```

新しいクローンから見たのと同じチェックで、リリースされたプランをその承認済みコンテキストとレシートに照らします：

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --view released
```

スケジュール、負荷表、クリティカルパスです。キャパシティ、日付、名前のチェックのために人員ファイルを使います：

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --report --people sample/expense-approvals/people.yaml
```

プランだけから行う GitHub の同期のプレビュー：

```bash
python3 scripts/github_sync.py --root sample/expense-approvals --offline
```

一時フォルダーで再構築し、リポジトリにあるものとバイト単位で比較したリリース：

```bash
python3 tests/rebuild_sample_release.py --check
```

`github_sync.py` の `--offline` 形式は、GitHub を読まずにプランを表示します。オーナーの作業中のプランがある状態で、サンプルの使い捨てのコピーに対するリリースのコマンドを見るには、メインリポジトリにある[記録された実行](https://github.com/sct-will/carrydown/blob/main/docs/sample-run.md)の最初のセクションをお読みください。「はい」の経路の唯一のコマンドである `release.py release` を、ドライランと `--apply` 付きの両方で、それぞれの表示内容とともに示しています。

レンダラーは、`--dry-run` を付けない限りローカルのファイルを書き込みます。レンダリング、その索引、そして作業中のプランではソースの指紋です。雛形とスキルの生成ツールは、`--apply` を付けたときだけローカルのファイルを書き込みます。GitHub に書き込むコマンドはすべて、`--apply` を付けるまではドライランです。GitHub への書き込みには自分用の使い捨てのリポジトリを使い、何をするかを読んでから `--apply` を付けてください。

## レンダリングを書き込む（サンプルが変更されます）

このコマンドはサンプルにファイルを書き込みます。終わったら削除する新しいクローンのような、carrydown リポジトリの使い捨てのコピーでだけ実行してください。残しておきたいコピーでは決して実行しないでください。レンダリングは別のフォルダー `sample/expense-approvals/my-test/` に書き込まれるので、同梱のレンダリングは上書きされず、リリースされたプランもそのままです。git はそのフォルダーを無視します。

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --out-dir my-test/ground-truth --version 0.3
```

## GitHub 上

このプランのイシューと公開ボードは、サンプルのリポジトリにあります。[そのイシュー](https://github.com/sct-will/carrydown-sample/issues)と[公開ボード](https://github.com/users/sct-will/projects/2)です。まずボードの Board ビューから見てください。Roadmap ビューは、日付のフィールド（Complete by と、マーカー用の Checkpoint）を一度手動で選ぶまでバーを表示しません。スクリプトがまだそれを設定しないためです。そのクリックは、`github_project.py` が毎回の実行の最後に表示する一覧に含まれています。

## 自分のものにする

[carrydown をインストール](https://github.com/sct-will/carrydown/blob/main/docs/setup.md)し、自分のプロジェクトフォルダーでエージェントにプロジェクト文書のパスを渡して、"Set up a project plan from these documents."（これらの文書からプロジェクトのプランを作って）と伝えます。エージェントがスキルを選ばない場合は、前に "Use the carrydown-ground-truth skill." を付けてください。文書は今ある場所に置いたままで構いません。エージェントは最初に、誰が文書を見てよいかを尋ねます。答える前に[文書を見てよい人](https://github.com/sct-will/carrydown/blob/main/docs/setup.md#before-you-add-documents-who-may-see-them)をお読みください。
