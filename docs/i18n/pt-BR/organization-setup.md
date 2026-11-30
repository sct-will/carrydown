# Configuração da organização para a redação privada

Esta página é para o administrador da organização que configura o caminho privado uma vez, e para um responsável pelo plano que respondeu não à pergunta sobre quem pode ver os documentos.

Leia esta página só quando a resposta a "Can everyone who can read this repository see all of these documents and your staffing notes?" (todos que podem ler este repositório podem ver todos estes documentos e suas anotações sobre a equipe?) for não. O caminho do "sim" não precisa de nada disto. O caminho privado acrescenta três peças que um administrador da organização instala uma vez, e uma inscrição curta para cada projeto:

- **Um repositório de ferramentas.** Ele guarda o verificador independente e o arquivo de inscrição. Só os responsáveis pelas liberações e os administradores podem escrever nele.
- **Um repositório de preparação para cada projeto.** Ele guarda as candidatas a liberação enquanto o responsável pelo plano as aprova, antes que qualquer coisa chegue ao repositório de engenharia.
- **Um App verificador.** Um GitHub App que informa duas verificações obrigatórias. Ele tem a própria credencial, que só o repositório de ferramentas guarda.

O responsável pelo plano então executa duas verificações, o doctor offline e o doctor ao vivo, e lê uma tabela curta. Os engenheiros veem uma verificação obrigatória nos seus pull requests.

## Do que o administrador precisa primeiro

- Permissão para criar repositórios e um GitHub App na organização, e para gerenciar rulesets e configurações do Actions nos repositórios de engenharia e de preparação.
- Um plano do GitHub que ofereça os recursos abaixo. Antes de oferecer este caminho, comprove no seu plano que funcionam as verificações obrigatórias específicas de um App, os rulesets de repositório, a exigência de branch atualizado, os pull requests abertos pelo Actions e as permissões do App. O GitHub.com e o GitHub Enterprise Cloud podem usar esta configuração depois de verificados. O GitHub Enterprise Server não está verificado até você testá-lo na versão do seu servidor.
- Os ids numéricos dos repositórios e das contas. Para um repositório, `gh api repos/OWNER/NAME --jq .id`. Para uma conta, `gh api users/LOGIN --jq .id`. Os logins são pistas. O id numérico é a autoridade.
- Tempo para ler o que você instala. Esta página não aponta para nenhum código que você deva instalar sem ler.

## Etapa 1: criar o repositório de ferramentas

1. Crie um repositório privado, por padrão `carrydown-tooling`: `gh repo create OWNER/carrydown-tooling --private`.
2. Limite o acesso de escrita aos responsáveis pelas liberações e aos administradores. Proteja o branch padrão com um ruleset que exija a revisão de um pull request, bloqueie force pushes e exclusão, e não permita exceções (bypass). Assim, as mudanças no verificador ou na inscrição passam por revisão.
3. Copie duas pastas inteiras, de um clone do repositório do carrydown para o repositório de ferramentas: `scripts/` e `verifier/`. Elas são o código fixado do verificador. Não copie de uma skill instalada. Uma skill instalada leva só os scripts que executa, e o verificador também precisa de `release_engineering.py` e `release_scan.py`, que nenhuma skill leva. Copie `verifier/carrydown-release-verify.yml` para `.github/workflows/carrydown-release-verify.yml` no repositório de ferramentas. Faça o merge desse commit primeiro. Ele é o commit que a inscrição fixa como o código do verificador, e a inscrição entra em um commit posterior.
4. Leia `.github/workflows/carrydown-release-verify.yml` antes do merge. Ele faz o checkout da política e do código em pastas separadas, prova que o checkout do código é exatamente o commit fixado e executa o verificador com `python3 -I`. Suas actions são fixadas pelo SHA (Secure Hash Algorithm, algoritmo de hash seguro) completo do commit. Confira cada commit fixado na página de releases da action.

## Etapa 2: criar o App verificador

1. Crie um GitHub App de propriedade da organização. Desative os webhooks. Conceda só estas permissões de repositório: Contents de leitura, Pull requests de leitura, Checks de escrita e Metadata de leitura.
2. Instale-o no repositório de ferramentas e em cada repositório de engenharia e de preparação que você inscrever. Não conceda acesso a nenhum outro repositório.
3. Anote o id numérico do App. Ele vira `verifier_app_id` na inscrição, e as duas verificações obrigatórias precisam vir deste App.
4. Gere uma chave privada. Guarde o id do App e a chave como dois segredos de repositório apenas do repositório de ferramentas, com os nomes `CARRYDOWN_APP_ID` e `CARRYDOWN_APP_PRIVATE_KEY`. Nunca use um segredo da organização, e nunca os guarde em um repositório de engenharia ou de preparação. Com a linha de comando do GitHub, `gh secret set CARRYDOWN_APP_PRIVATE_KEY --repo OWNER/carrydown-tooling < key.pem` lê a chave do arquivo, então ela nunca aparece em uma linha de comando. Apague o arquivo depois.

O verificador gera um token de instalação de curta duração a partir desses dois segredos no início de cada execução. Ele nunca imprime o token.

## Etapa 3: criar o repositório de preparação e suas regras

Para cada repositório de engenharia:

1. Crie um repositório privado para as candidatas a liberação. O comando `python3 scripts/workspace.py init --root . --answer no --apply` do responsável pelo plano imprime os comandos exatos. O repositório de preparação recebe só snapshots e manifestos, nunca originais nem registros de equipe.
2. Copie `templates/staging/open-release-request.yml` para `.github/workflows/open-release-request.yml` no branch padrão dele. Outro administrador o revisa, e ninguém o edita depois, porque a inscrição fixa o digest dele: `shasum -a 256 .github/workflows/open-release-request.yml`. O fluxo de trabalho roda a partir do branch padrão em um agendamento e por disparo manual. Ele lista os branches `request/*` e `state/*` como dados e abre um pull request para cada um, apenas com `contents: read` e `pull-requests: write`. Ele nunca executa nem importa um arquivo de um branch candidato. O `release.py approve --github` do responsável pelo plano o dispara quando as permissões do responsável permitem; caso contrário, o agendamento pega o branch. Um atraso é normal, e uma espera que termina sem pull request deixa uma candidata pendente e nenhuma aprovação.
3. Em Settings, Actions, General, permita que o GitHub Actions crie pull requests. É assim que o responsável não é o autor da solicitação.
4. Permita só merge commits. Squash e rebase impediriam o verificador de comparar o head revisado com a árvore incorporada.
5. Crie os rulesets. Imprima-os com o id do App preenchido e depois importe cada arquivo JSON em Settings, Rules, Rulesets:

   ```bash
   python3 verifier/verify_release.py ruleset --kind staging --app-id <app id> > staging-ruleset.json
   python3 verifier/verify_release.py ruleset --kind engineering --app-id <app id> > engineering-ruleset.json
   ```

   O ruleset de preparação exige uma revisão de aprovação, descarta aprovações desatualizadas quando chegam novos commits, restringe force pushes e exclusão, não permite exceções, exige a verificação `carrydown-staging-verifier` do App e exige que os branches estejam atualizados antes do merge. Ele define `require_last_push_approval` como false de propósito. O responsável pelo plano faz o push da candidata e pode ser o único humano autorizado. Não ative essa configuração. O ruleset de engenharia exige `carrydown-release-verifier` do mesmo App, bloqueia force pushes e exclusão, e não permite exceções.
6. Verifique quem pode ler o repositório de preparação. O conjunto permitido é o responsável pelo plano, os revisores de divulgação aprovados, os administradores da organização necessários e os serviços aprovados especificamente. Inclua as permissões base da organização, as equipes, os colaboradores externos, os administradores do repositório, os Apps instalados e as deploy keys. A visibilidade privada, sozinha, não é evidência desse conjunto.

## Etapa 4: inscrever o projeto

1. Acrescente uma entrada a `enrollment.yaml` no repositório de ferramentas. [A referência da inscrição](../../../verifier/enrollment.schema.md) lista cada campo com um exemplo completo. Defina `verifier_sha` como o commit da etapa 1 e `verifier_app_id` como o id do App.
2. Preencha os dois digests. `python3 verifier/verify_release.py digests --policy-file enrollment.yaml` imprime o `enrollment_id` e o `policy_sha256` que cada entrada deve ter, e diz se o arquivo já os contém. Execute de novo depois de cada edição. Qualquer mudança em uma permissão muda o digest da política, e isso força a reavaliação de todas as aprovações anteriores.
3. Faça o merge da inscrição por meio de um pull request revisado. O merge commit é o commit da política. Ele precisa ser posterior ao commit do verificador.
4. No repositório de engenharia, acrescente o ponteiro `.carrydown/release-policy.yaml`:

   ```yaml
   format: 1
   tooling_repository: OWNER/carrydown-tooling
   enrollment_id: <the enrollment_id of the entry>
   ```

   O ponteiro é só um ponteiro. O verificador identifica o projeto pelo id numérico do repositório e compara o ponteiro com a inscrição. Apagar o ponteiro ou o bloco de tratamento reprova a verificação. Isso nunca transforma um projeto inscrito em um projeto legado.

## Etapa 5: atestar o que o responsável pelo plano não consegue inspecionar

Alguns fatos não podem ser lidos com um token comum: os Apps instalados no repositório de preparação, os leitores de um quadro do projeto, os rulesets de engenharia quando o responsável não tem acesso administrativo de leitura, os nomes dos segredos de um repositório e o ambiente de agentes da organização. Um administrador pode responder por cada fato com uma atestação delimitada na inscrição, [descrita na referência](../../../verifier/enrollment.schema.md#attestations). Regras que sempre valem:

- O autor precisa ser um dos administradores da inscrição, pelo id numérico, e a atestação precisa estar no histórico protegido de `enrollment.yaml`. Registre em `note` a revisão do pull request de ferramentas que a aprovou.
- O objeto precisa corresponder ao componente exato. Uma mudança no conjunto de leitores, no repositório ou no App faz a atestação antiga deixar de corresponder.
- Ela tem um prazo de validade. Escolha uma duração que você vai continuar renovando. O carrydown não fornece atestação que nunca expira.
- Ela nunca substitui um hash de conteúdo ao vivo, uma identidade de aprovação, um estado de evento, um prazo de validade ou a saúde da varredura do verificador.

Uma atestação expirada ou ausente bloqueia o primeiro envio para a preparação, não a auditoria posterior. Renove-a antes que ela vença.

## Etapa 6: executar o doctor

O doctor tem duas formas. As duas imprimem uma tabela curta de componentes com um status de verified (verificado), not verifiable (não verificável) ou missing (ausente).

```bash
python3 scripts/workspace.py doctor --root .
python3 scripts/release.py doctor --root .
```

- **O doctor offline** (`workspace.py doctor`) verifica as permissões do espaço de trabalho, se o espaço de trabalho está fora do repositório, as regras de ignorar e o esquema do plano local. Ele não faz nenhuma chamada de rede. Ele lista cada componente remoto como não verificável, porque a primeira skill não contém código de token.
- **O doctor ao vivo** (`release.py doctor`) acrescenta os componentes remotos, lidos com o token do responsável: a inscrição encontrada pelo id numérico do repositório, o commit fixado do verificador e a ausência de uma credencial do verificador nos repositórios de engenharia e de preparação, a identidade, a privacidade e os leitores efetivos do repositório de preparação, o fluxo de trabalho de solicitação instalado em relação ao digest inscrito, os dois rulesets (incluindo o App dono de cada verificação obrigatória), as contas do aprovador e do administrador, os destinos, a saúde da varredura do verificador e a atestação de isolamento em tempo de execução. Ele termina com duas linhas que dizem se um envio privado para a preparação é permitido e se a exportação e a publicação são permitidas. As mesmas verificações rodam de novo antes de cada envio, exportação e publicação.

No caminho privado, todo componente obrigatório precisa estar verificado antes que qualquer coisa seja enviada ou liberada. Um componente não verificável ou ausente bloqueia a etapa que precisa dele e informa o código do motivo. No caminho do "sim", as verificações remotas são informativas.

A partir de uma skill instalada, `workspace.py` fica na pasta `scripts/` de `carrydown-ground-truth`, e `release.py` fica na pasta `scripts/` de `carrydown-plan-to-github`. Os exemplos usam os caminhos de um clone do carrydown.

Para o doctor, o token do responsável só precisa de acesso de leitura: Metadata, Contents, Pull requests e Administration (leitura) nos repositórios de engenharia e de preparação, e Actions (leitura) no repositório de ferramentas. Ele lê os rulesets, os colaboradores, as deploy keys e a última execução concluída do verificador.

O doctor também informa a saúde do verificador. Uma varredura conta como saudável quando sua última execução concluída cobriu todos os pull requests abertos e não é mais antiga que `check_health_max_age_seconds` (900 segundos por padrão). Quando o verificador está desatualizado, as escritas do lado do responsável são recusadas, e o doctor diz para você restaurá-lo ou executar o fluxo de trabalho manualmente. A verificação de saúde é uma proteção operacional. Ela não pode fazer expirar uma verificação que o GitHub já mostra como bem-sucedida.

## Etapa 7: os comandos de liberação do responsável

Esta etapa é para o caminho privado. Um responsável no caminho do sim não precisa dela: o agente executa a liberação por você, e [o guia do responsável pelo plano](plan-owner-guide.md#libere-o-que-os-engenheiros-vão-ver) mostra o que ele executa. No caminho privado também, o agente executa estes comandos e mostra cada simulação, e você nunca digita um id de solicitação. Eles estão listados para que você e seu administrador vejam o que acontece. Todo comando que escreve é uma simulação até `--apply`. Execute-os a partir da raiz do projeto.

```bash
python3 scripts/release.py preview --root .
python3 scripts/release.py prepare --root .
python3 scripts/release.py prepare --root . --apply
```

`preview` responde a quatro perguntas, em ordem: o que será compartilhado, com quem, onde e o que continua privado. Depois, lista as mudanças desde a última liberação. `prepare --apply` escreve só no espaço de trabalho privado. Ele imprime dois ids. O id da liberação nomeia o conteúdo exato. O id da solicitação nomeia uma decisão de permissão sobre esse conteúdo. O mesmo conteúdo pode ter várias solicitações, e aprovar uma nunca aprova outra.

Execute o doctor ao vivo, depois envie a candidata, revise-a no GitHub e exporte.

```bash
python3 scripts/release.py doctor --root .
python3 scripts/release.py approve --root . --github
python3 scripts/release.py approve --root . --github --apply
```

Nenhum destes comandos precisa de um id de solicitação: `approve` usa a solicitação que `prepare` salvou por último, `export` e `withdraw` usam a solicitação ativa, e `export-state` usa a solicitação que a mudança de estado mais recente encerrou. Cada um imprime o id que usa, e `--request <request id>` indica outro. A simulação de `approve --github` verifica o repositório de preparação sem fazer push de nada. A execução com `--apply` primeiro repete as verificações ao vivo e depois faz push do branch `request/<request id>` para o repositório de preparação com as suas próprias credenciais git. Nenhum token vai em uma URL. Ela espera até dois minutos para que o fluxo de trabalho de preparação abra o pull request. Um tempo esgotado imprime `candidate uploaded; approval request pending` e o comando para tentar de novo. Isso não é uma aprovação nem um motivo para enviar de novo. No GitHub, revise a revisão final do pull request, aprove-o e faça o merge com um merge commit. Depois exporte:

```bash
python3 scripts/release.py export --root .
python3 scripts/release.py export --root . --apply
```

`export --apply` verifica a aprovação pela API do GitHub antes de escrever qualquer coisa. Ele cria uma worktree isolada em um novo branch `carrydown/request-<request id>`, copia só os arquivos aprovados e o recibo, e faz o commit em seu nome. Ele imprime os comandos de push e de `gh pr create`. O agente informa o branch e o destino e só os executa depois do seu sim, porque fazer o push e criar o pull request de engenharia são uma escrita separada.

Quando algo muda, `release.py diff --root .` nomeia os itens de trabalho que uma mudança afeta, e seguem-se um novo `preview`, um novo `prepare` e uma nova aprovação. Para encerrar a solicitação ativa, execute `release.py withdraw --root . --reason <code>` e `--apply`, aprove a mudança de estado da mesma forma e depois execute `release.py export-state --root . --apply` para publicar o recibo final. [Recuperar um plano ou uma publicação](recovery.md#retomar-uma-liberação-interrompida) diz como retomar cada etapa se ela for interrompida.

Acesso mínimo ao GitHub para estes comandos:

| Comando | Acesso de que precisa |
| --- | --- |
| `doctor`, `approve --github`, `export`, `export-state` no caminho do "não" | O token somente leitura acima, para as verificações. Suas credenciais git com acesso de escrita ao repositório de preparação, para fazer push do branch candidato. |
| Fazer push do branch de exportação e abrir o pull request de engenharia | Suas credenciais git com acesso de escrita ao repositório de engenharia, e seu próprio login no `gh` para criar o pull request. |
| Publicar as issues e o quadro com `carrydown-plan-to-github` | O token descrito no [guia do responsável pelo plano](plan-owner-guide.md#o-token): Issues de leitura e escrita, Metadata de leitura e Projects de leitura e escrita. |

## Quem guarda qual credencial

| Credencial | Guardada por | O que pode fazer |
| --- | --- | --- |
| O token do responsável pelo plano | A máquina do responsável, nunca um repositório | Ler os fatos acima. As credenciais git do responsável fazem push dos branches candidatos para a preparação. |
| A chave do App verificador | Apenas os segredos do repositório de ferramentas | Ler o conteúdo e os pull requests dos repositórios inscritos e escrever verificações. |
| O `GITHUB_TOKEN` do fluxo de trabalho de preparação | A execução do Actions no repositório de preparação | Ler o conteúdo e escrever pull requests, para poder abrir uma solicitação. Nada mais. |
| Repositórios de engenharia | Nada | Eles não têm fluxo de trabalho do verificador nem segredo do verificador. O doctor verifica isso. |

## Limites para informar aos seus revisores

- **Cinco minutos são um intervalo solicitado, não um prazo.** O GitHub documenta que execuções agendadas podem atrasar ou ser descartadas. Um administrador pode executar o fluxo de trabalho manualmente com Run workflow, e um webhook opcional hospedado pela organização pode pedir uma execução mais cedo. Nenhum dos dois elimina a fila nem a condição de corrida abaixo.
- **Uma verificação bem-sucedida pode durar mais que suas entradas.** O GitHub não faz expirar um sucesso antigo. Se o agendador parar, um sucesso antigo pode continuar permitindo o merge. A verificação de saúde da varredura faz as escritas do lado do responsável serem recusadas quando o verificador está desatualizado. Ela não invalida um sucesso que já existe.
- **O estado pode mudar entre uma consulta e um merge.** A implantação de referência promete verificação nas revisões observadas. Ela não promete autorização contínua nem revogação imediata no momento do merge. Uma organização que precisa de autorização atualizada exigida no momento exato do merge deve fornecer seu próprio controlador de merge confiável. Esta implantação não afirma ser um.
- **A retirada só chega aos engenheiros depois do merge da atualização do recibo.** O estado da preparação vale imediatamente para as escritas do lado do responsável. Os engenheiros ficam sabendo dele pelos recibos no branch padrão que eles buscam.
- **O isolamento em tempo de execução é atestado, não provado.** Os testes provam que um clone de engenharia não leva nenhum localizador de espaço de trabalho nem texto retido. Eles não provam que o agente de um engenheiro não consegue ler uma pasta exclusiva do responsável. A atestação de isolamento em tempo de execução registra a afirmação de um administrador sobre o ambiente real.

## Aceitação no GitHub real

Os testes com a API simulada cobrem a lógica de cada item abaixo. Eles não mostram como o GitHub conta as revisões nem qual identidade criou a solicitação, então esta execução é a etapa de aceitação do caminho privado. O responsável pelo plano só a executa depois de autorizá-la explicitamente. Use uma organização de teste dedicada, uma candidata fictícia, um único responsável humano, o App real e os rulesets exportados. Não apague nenhum recurso que a execução criar.

Execute estas etapas em ordem e registre o resultado de cada uma na tabela.

1. Instale o repositório de ferramentas, o App, o repositório de preparação e o repositório de engenharia como descrito acima. Execute o doctor ao vivo. Todo componente precisa estar verificado.
2. Prepare uma candidata fictícia, aprove-a com `release.py approve --root . --github --apply` e confirme que o pull request da solicitação foi aberto pela identidade do Actions, não pelo responsável.
3. Como responsável, aprove o head final. Faça push de outro commit e confirme que a aprovação é descartada como desatualizada. Aprove o novo head de novo.
4. Confirme que `require_last_push_approval` está desativado e que o responsável, que fez o push do branch, consegue aprová-lo.
5. Confirme que `carrydown-staging-verifier` só passa depois da revisão autorizada do head final, e que falha antes dela.
6. Faça o merge com um merge commit. Confirme que a ativação aconteceu: a solicitação está ativa e `release.py export` a aceita.
7. Exporte, abra o pull request de engenharia e confirme que `carrydown-release-verifier` passa. Depois altere um byte de um arquivo exportado e confirme que a verificação falha.
8. Prepare uma substituição, aprove-a e faça o merge, e confirme que a primeira solicitação fica substituída em um único lote e que os recibos de engenharia são atualizados.
9. Retire a solicitação ativa. Confirme que o pull request só com o recibo passa e que uma publicação de conteúdo continua recusada.
10. Pare o fluxo de trabalho agendado, espere passar `check_health_max_age_seconds` e confirme que o doctor informa a saúde da varredura como ausente. Reinicie-o.

Três fatos para planejar antes da execução:

- **Uma segunda conta do GitHub.** Os pull requests de engenharia das etapas 7 a 9 precisam de uma segunda conta, com acesso de escrita ao repositório de engenharia, para aprová-los e fazer o merge. O ruleset de engenharia exige uma revisão de aprovação, o responsável abre esses pull requests, e o GitHub não deixa uma pessoa aprovar o próprio pull request.
- **O ruleset de ferramentas vem por último.** Pelo mesmo motivo, nesta execução o ruleset que protege o branch padrão do repositório de ferramentas é criado no fim da etapa 5 da organização, depois do merge do commit do verificador, da inscrição e das atestações, e não na etapa 1 da organização. Com um único humano, um pull request revisado no repositório de ferramentas não poderia ser aprovado antes disso. O estado final é o que as etapas da organização descrevem.
- **Publique um quadro na execução.** Uma execução que não publica nenhum quadro inscreve só o alvo `engineering`, então inclua um alvo de quadro para exercitar todas as verificações.

Registre os resultados nesta tabela.

| Item | Registro |
| --- | --- |
| Data da execução | |
| Plataforma e plano | |
| Ids dos repositórios (ferramentas, engenharia, preparação) | |
| Id e permissões do App | |
| Ids dos rulesets e as configurações que eles contêm | |
| Solicitação aberta pela identidade do Actions (etapa 2) | |
| Aprovação do responsável e descarte da revisão desatualizada (etapa 3) | |
| Configuração de último push desativada (etapa 4) | |
| Resultados da verificação de preparação (etapa 5) | |
| Ativação no merge (etapa 6) | |
| Resultados da verificação de engenharia (etapa 7) | |
| Substituição (etapa 8) | |
| Retirada só com o recibo (etapa 9) | |
| Saúde da varredura e comportamento do agendador (etapa 10) | |
| Resultados das verificações sem dados sensíveis (só ids e códigos de motivo) | |

### Executar com o executor

O repositório traz um executor para esta seção: `tests/acceptance/live_github_run.py`. Ele cobre as sete etapas de configuração da organização e as dez etapas de aceitação acima, em ordem. Ele faz o que um programa consegue fazer, para no que precisa de uma pessoa, verifica cada resultado com `gh api` e acrescenta um registro por etapa a um arquivo. Ele precisa da ferramenta de linha de comando `gh`, com login de um proprietário da organização descartável. Ele nunca lê, imprime ou registra um token, nunca apaga um recurso e recusa uma organização a menos que você passe `--throwaway`.

```bash
python3 tests/acceptance/live_github_run.py doctor --org NAME
python3 tests/acceptance/live_github_run.py plan
python3 tests/acceptance/live_github_run.py run --org NAME --throwaway --record run.jsonl --apply
python3 tests/acceptance/live_github_run.py render --record run.jsonl
```

`doctor` imprime quais pré-condições estão verificadas. `plan` lista as 17 etapas e marca quais são automáticas e quais precisam de uma pessoa. `run` sem `--apply` só lê. Com `--apply`, ele escreve na organização descartável, e o responsável pelo plano autoriza isso explicitamente antes. A execução pausa em cada etapa humana, imprime o que fazer e o que confirmar, espera você pressionar enter e verifica o estado de novo antes de continuar. Essas etapas são criar o App verificador em um navegador, responder pelas atestações, aprovar os pull requests de preparação como responsável, e aprovar e fazer o merge dos pull requests de engenharia com uma segunda conta, porque o GitHub não deixa um autor aprovar o próprio pull request. Uma execução que para é retomada com o mesmo comando, e `--from STEP` começa em uma etapa. `render` imprime a tabela acima a partir dos registros, com as mesmas linhas na mesma ordem. Cole-a no lugar da tabela. Uma linha sem registro diz isso.
