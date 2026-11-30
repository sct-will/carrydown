# Exemplo: aprovação de despesas

Um agente de IA planeja o projeto em torno de pessoas reais e depois leva a arquitetura a cada issue e ao agente de programação de cada engenheiro. Você instala duas skills, e uma terceira é gerada para os seus engenheiros.

Para ver o exemplo sem abrir os arquivos, leia [o passo a passo do exemplo](https://carriedcontext.dev/sample/): o que o agente gerou, cada artefato com um trecho e um link para o arquivo, e uma mudança acompanhada ao longo do projeto.

Este é um exemplo. O projeto é fictício. As pessoas, a empresa e os números são inventados. Substitua tudo pelo seu próprio material.

Ele mostra o que as duas skills do carrydown produzem a partir de uma fonte de verdade (ground truth) curta, incluindo a skill que elas geram para os engenheiros. É um projeto já liberado: o responsável pelo plano respondeu sim à pergunta "Can everyone who can read this repository see all of these documents and your staffing notes?" (todos que podem ler este repositório podem ver todos estes documentos e as suas anotações sobre a equipe?), aprovou as saídas exatas e as exportou com um recibo.

Esta pasta é publicada duas vezes. Ela fica no [repositório principal do carrydown](https://github.com/sct-will/carrydown), em `sample/expense-approvals/`, e é a raiz do [repositório carrydown-sample](https://github.com/sct-will/carrydown-sample), onde os scripts do carrydown criaram as issues reais e o quadro do projeto a partir deste plano. O README desse repositório mostra as renderizações e a saída do exemplo.

## O que há aqui

| Caminho | O que é | Feito por |
| --- | --- | --- |
| `ground-truth/architecture.md` | O documento de origem. Cerca de oito páginas: contexto, requisitos, arquitetura, duas regras de governança, um padrão de desenvolvimento, uma nota de analista de negócios, interfaces e riscos. Um material de teste público e fictício. Um projeto real não precisa dos seus originais no git. | O responsável pelo plano |
| `people.yaml` | Duas pessoas com trilhas, percentual de alocação (uma a 100, outra a 60), folgas e um consultor. Um material de teste público e fictício. Em um projeto real, este arquivo fica no espaço de trabalho privado e nunca no git. | A entrevista |
| `timeline.yaml` | Data de início, data meta, 11 semanas de trabalho, uma semana de pausa, o trabalho sob responsabilidade de fora da equipe, convenções. | A entrevista |
| `docs/ground-truth/architecture.md` | A renderização com um índice de seções. Opcional em um projeto: as verificações passam sem ela. | `render_ground_truth.py` |
| `docs/ground-truth/architecture.index.txt` | Uma linha por título, com o número da linha. | `render_ground_truth.py` |
| `docs/spec/plan.yaml` | O plano liberado: cinco marcos, nove itens de trabalho, duas trilhas, uma pausa, pontos de verificação. Ele guarda ids e trilhas para as pessoas e, para cada fonte, apenas um id, um nome e uma versão. Nenhum nome, nenhum caminho de origem, nenhuma classificação, nenhum digest. | `release.py prepare`, a partir do plano do responsável |
| `docs/spec/README.md` | Convenções, cronograma, modelos de comentário e o índice. Não cita nenhum caminho de origem. | `scaffold_spec.py` |
| `docs/spec/m*/milestone.md` | Um arquivo por marco: o conteúdo do subépico. | `scaffold_spec.py`, depois redigido |
| `docs/spec/m*/wi-NN-*.md` | Uma especificação por item de trabalho. Cita seções das fontes em linhas como `architecture section 3.5`. | `scaffold_spec.py --stubs`, depois redigido |
| `docs/context/wi-NN.md` e `wi-NN.bundle.json` | O contexto aprovado de cada item de trabalho: o texto exato das seções que ele cita, as decisões que resolvem conflitos e para que o texto pode ser usado, com o registro de integridade. | `compile_bundles.py`, por meio de `release.py prepare` |
| `docs/release/<request id>.receipt.json` | O recibo público da liberação: ids, estado, público, destinos, versões das fontes e o digest de cada arquivo. Ele traz evidências locais do responsável, identificadas como não autenticadas. | `release.py export` |
| `docs/dev/skills/expense-approvals-dev/` | A skill dos engenheiros para este projeto, com `scripts/check_context.py`. | `generate_dev_skill.py`, a última etapa de `carrydown-plan-to-github` |
| `.github/workflows/check-specs.yml` e `tools/carrydown/` | O verificador na integração contínua e sua cópia. | `scaffold_spec.py --ci` |
| `.gitignore` | As quatro linhas de exclusão que o scaffold grava: `docs/source/`, `people.yaml`, `.carrydown/local.yaml` e `.carrydown/cache/`. | `scaffold_spec.py --init` |

Os ids 5 e 10 faltam de propósito. São trabalhos que o plano não agenda, sob responsabilidade de fora da equipe (recrutamento da equipe piloto, aprovação do financeiro), e aparecem nas especificações apenas como "external input" (entrada externa).

## Por que os originais e a alocação da equipe estão aqui

Um projeto real não copia registros de equipe nem originais confidenciais para o git. O exemplo mantém `people.yaml` e `ground-truth/architecture.md` porque eles são explicitamente públicos e fictícios, e porque permitem executar cada etapa. O `.gitignore` lista `people.yaml` como o de um projeto real listaria, e o git ainda rastreia o arquivo aqui porque ele foi adicionado antes da linha.

O projeto liberado não precisa deles. Um clone novo, sem espaço de trabalho privado, sem original, sem renderização e sem `people.yaml`, passa no verificador (`check_specs.py --view released`, 0 achados) e na verificação de contexto dos engenheiros (`check_context.py WI-06`, código de saída 0 assim que o clone tem um `origin` de onde atualizar). A linha `people overlay not loaded: capacity, dates and names not checked` é esperada ali. Essas verificações de planejamento rodam na máquina do responsável, onde está o arquivo de pessoas.

O lado do responsável no exemplo é um material de teste no repositório principal do carrydown, em `tests/fixtures/sample-workspace/`. Ele guarda o plano de trabalho do responsável, `drafts/plan.yaml`, com a classificação da fonte (`repo-readers`), o caminho do original e da renderização e seus digests, e os registros da liberação: o snapshot, o manifesto, a solicitação, a aprovação local e o evento de ativação. `python3 tests/rebuild_sample_release.py --check` reconstrói a liberação inteira a partir desta pasta e compara cada byte.

## Execute o exemplo

Na raiz do repositório principal do carrydown. É a pasta para onde você clonou o repositório do carrydown, a que contém `scripts/` e `sample/`: abra um terminal nela, ou entre nela com `cd`. Estes comandos não alteram nada. Eles verificam o exemplo, geram um relatório do plano, mostram uma prévia do renderizador e da sincronização com o GitHub, e reconstroem a liberação em uma pasta temporária para compará-la. Nenhum deles precisa de token nem de rede.

Comece pela prévia do renderizador. É a primeira etapa de um plano: renderizar a fonte de verdade. Uma renderização é a cópia em Markdown de um documento de origem, com números de seção estáveis, que o plano e as especificações citam.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --version 0.3 --date 2026-10-24 --dry-run
```

Ele mostra o que gravaria e termina com a linha que diz que nada foi gravado:

```text
would write docs/ground-truth/architecture.md: 344 lines, 31 headings, 0 figures
would write docs/ground-truth/architecture.index.txt
1 document(s) checked
note: docs/spec/plan.yaml is a released plan, so content_sha256 and rendering_sha256 for architecture are not recorded in it. They are recorded in the workspace plan when the project has one
Dry run: nothing was written.
```

A nota significa que o plano liberado não guarda nenhuma impressão digital da fonte. O plano de trabalho do responsável, no espaço de trabalho privado, guarda, para que uma mudança posterior na fonte seja percebida.

Depois, os outros cinco. A verificação do plano do exemplo e das suas nove especificações:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals
```

A mesma verificação do ponto de vista de um clone novo, com o plano liberado comparado aos seus contextos aprovados e recibos:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --view released
```

O cronograma, a tabela de carga e o caminho crítico, com o arquivo de equipe para as verificações de capacidade, datas e nomes:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --report --people sample/expense-approvals/people.yaml
```

A prévia da sincronização com o GitHub, apenas a partir do plano:

```bash
python3 scripts/github_sync.py --root sample/expense-approvals --offline
```

A liberação reconstruída em uma pasta temporária e comparada byte a byte com o que o repositório contém:

```bash
python3 tests/rebuild_sample_release.py --check
```

A forma `--offline` de `github_sync.py` mostra o plano sem ler o GitHub. Para ver os comandos de liberação em uma cópia descartável do exemplo, com o plano de trabalho do responsável no lugar, leia a primeira seção da [execução registrada](https://github.com/sct-will/carrydown/blob/main/docs/sample-run.md) no repositório principal: ela mostra `release.py release`, o único comando do caminho do sim, como simulação (dry run) e com `--apply`, junto com o que cada um imprime.

O renderizador grava arquivos locais, a menos que você passe `--dry-run`: a renderização, o índice dela e, em um plano de trabalho, as impressões digitais da fonte. O scaffold e o gerador de skill gravam arquivos locais apenas com `--apply`. Todo comando que grava no GitHub é uma simulação até você passar `--apply`. Use um repositório descartável seu para qualquer gravação no GitHub e só acrescente `--apply` depois de ler o que o comando faria.

## Grave uma renderização (isto altera o exemplo)

Este comando grava arquivos no exemplo. Execute-o apenas em uma cópia descartável do repositório do carrydown, como um clone novo que você apaga ao terminar, nunca em uma cópia que queira manter. Ele grava a renderização em uma pasta separada, `sample/expense-approvals/my-test/`, para não sobrescrever a renderização distribuída, e deixa o plano liberado como está. O git ignora essa pasta.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --out-dir my-test/ground-truth --version 0.3
```

## No GitHub

As issues e o quadro público deste plano estão no repositório do exemplo: [as issues](https://github.com/sct-will/carrydown-sample/issues) e [o quadro público](https://github.com/users/sct-will/projects/2). Comece pela visualização Board do quadro. A visualização Roadmap só mostra barras depois que os campos de data são escolhidos à mão uma vez (Complete by, e Checkpoint para os marcadores), porque o script ainda não os define. Esse clique está na lista que `github_project.py` imprime ao final de cada execução.

## Use com o seu projeto

[Instale o carrydown](https://github.com/sct-will/carrydown/blob/main/docs/setup.md) e, na pasta do seu próprio projeto, informe ao seu agente os caminhos dos documentos do projeto e diga "Set up a project plan from these documents." (monte um plano de projeto a partir destes documentos). Coloque "Use the carrydown-ground-truth skill." (use a skill carrydown-ground-truth) antes, se ele não reconhecer a skill. Os documentos podem ficar onde estão. O agente primeiro pergunta quem pode vê-los. Leia [quem pode ver seus documentos](https://github.com/sct-will/carrydown/blob/main/docs/setup.md#before-you-add-documents-who-may-see-them) antes de responder.
