# Solução de problemas

Esta página lista os problemas que você pode encontrar ao instalar, planejar, publicar e atualizar, cada um com a sua causa e a sua correção. Para perguntas sobre o método, leia as [perguntas frequentes sobre o desenvolvimento com contexto transportado (carried-context development)](https://carriedcontext.dev/faq/).

## Instalação

### O comando de instalação está ausente ou bloqueado

**`npx: command not found` ou `npx` não é reconhecido.** Instale o Node.js seguindo [as instruções para o seu sistema](setup.md#prepare-seu-computador), depois feche e abra de novo o terminal e o agente. Verifique:

```bash
node --version
npx --version
```

Os dois devem exibir números de versão. Se o Node.js funcionar mas o `npx` não, repare ou reinstale o Node.js com as ferramentas de pacotes incluídas.

**O PowerShell diz que `npx.ps1` não pode ser executado porque os scripts estão desativados.** Use este comando:

```powershell
npx.cmd skills add sct-will/carrydown
```

Para a verificação da instalação, execute:

```powershell
npx.cmd skills list
```

Isso usa o iniciador de comandos do Windows sem alterar a sua política de execução.

**O instalador não consegue baixar as skills.** Verifique a sua conexão com a internet. Em um computador gerenciado, pergunte à sua equipe de suporte se os downloads do registro de pacotes do Node e do GitHub são permitidos. Copie a mensagem de erro ao pedir ajuda.

### Falta algo neste computador

O carrydown precisa de um agente de programação, do Node.js para o instalador, do Python 3.9 ou mais recente para os scripts e do Git. Você usa um terminal para instalar e verificar as skills. Depois da instalação, você trabalha no chat do seu agente.

A primeira coisa que cada skill faz é verificar se há Python 3.9 ou mais recente. Se o Python estiver ausente, ela pergunta uma vez se deve instalá-lo e o instala a partir da fonte oficial depois do seu sim. O Node.js e o Git você continua instalando por conta própria. Os [passos de preparação do computador](setup.md#prepare-seu-computador) listam as versões e as verificações. Se preferir instalar o Python você mesmo, [siga os passos do seu sistema](setup.md#antes-de-tudo-python). O [passo a passo da instalação](setup.md#instale-as-duas-skills) explica onde digitar os comandos e o que selecionar. A [instalação manual](install-options.md#instalação-manual-sem-nodejs) está disponível se você não puder usar o Node.js.

### O Python ou o Git está ausente

**O agente não encontra o Python.** No macOS ou no Linux, verifique:

```bash
python3 --version
```

No Windows, verifique:

```powershell
python --version
```

Se você o instalou há pouco, feche e abra de novo o agente. Se a verificação continuar falhando, volte aos [passos de preparação do seu sistema](setup.md#antes-de-tudo-python). Diga ao agente qual comando funcionou, para que ele use esse comando nos scripts.

**`git` não é reconhecido ou não é encontrado.** Siga os [passos de instalação do Git para o seu sistema](setup.md#prepare-seu-computador) e depois abra de novo o terminal e o agente.

**A pasta não é um repositório Git.** Isso é diferente de o Git estar ausente. Peça ao agente que inicialize o Git na pasta do projeto. Revise a pasta que ele indicar e depois aprove. Você pode redigir um plano localmente antes de conectar um repositório do GitHub.

### O agente não vê as skills

Verifique estes pontos, nesta ordem:

1. Abra a mesma pasta do projeto em que você instalou as skills. Uma instalação de projeto fica disponível nessa pasta.
2. Siga [verifique a instalação](setup.md#verifique-a-instalação) para o escopo que você escolheu. Os nomes das duas skills devem aparecer. Para uma instalação manual, verifique as pastas copiadas que a [instalação manual](install-options.md#instalação-manual-sem-nodejs) indica.
3. Encerre a sessão do agente e inicie uma nova, ou feche e abra de novo o aplicativo. Ative as Agent Skills nas configurações, se o agente exigir isso.
4. No chat dele, diga:

   > Use the carrydown-ground-truth skill. Set up a project plan from these documents.

   (Em português: use a skill carrydown-ground-truth e monte um plano de projeto a partir destes documentos.)

5. Se as skills continuarem ausentes, use o comando completo para o seu agente na [lista de comandos por agente](install-options.md#escolha-onde-instalar) e repita a verificação. Se o instalador informar um erro de permissão ao criar um symlink, escolha **Copy** ou use o caminho da instalação manual.

### Você precisa de ajuda da sua organização

Se você não pode instalar programas, envie este pedido à sua equipe de suporte:

> Preciso executar as skills de planejamento do carrydown em uma pasta de projeto local. Por favor, me ajudem a configurar um agente de programação aprovado com acesso a arquivos e a comandos, o Node.js 22.20 ou mais recente com npx, uma versão atual do Python 3 e o Git. O instalador precisa de acesso ao registro de pacotes do Node e ao GitHub. Mais tarde, quando eu publicar o plano revisado, vou precisar de permissões no repositório e no quadro do projeto.

### Um agente de programação hospedado não consegue atualizar a verificação dos engenheiros

Agentes de programação hospedados conseguem ler os contextos aprovados a partir do repositório, então não precisam de um espaço de trabalho local. A verificação dos engenheiros se atualiza com um `git fetch` do branch padrão, e se um ambiente hospedado permite isso depende do serviço. Se o fetch falhar, a verificação aplica a regra de tolerância offline ou para.

Os testes do carrydown não são executados dentro de um agente hospedado, então confirme o comportamento do fetch no seu.

### Quero remover o carrydown

O instalador colocou as pastas das skills no seu projeto. Execute `npx skills remove` ou apague as pastas das skills. Os arquivos em `docs/` no seu projeto são seus.

## O teste com o exemplo

[O teste no passo a passo do exemplo](https://carriedcontext.dev/sample/#run) executa a skill dos engenheiros do exemplo público em WI-03 e para em um plano. Ele precisa do Git, do Python 3.9 ou mais recente, de um agente de programação que leia arquivos e execute comandos e de acesso à rede para a primeira verificação. Ele não precisa do Node.js, de uma conta no GitHub nem de um token.

### O clone falha

Execute `git --version`. Se nenhuma versão aparecer, siga [o Python ou o Git está ausente](#o-python-ou-o-git-está-ausente). Caso contrário, verifique a conexão de rede: o clone baixa do GitHub, e em um computador gerenciado a sua equipe de suporte pode dizer se o GitHub está acessível. Se a pasta `carrydown-sample` já existir, faça o clone em uma pasta nova e vazia.

### O agente não encontra ou não segue o arquivo da skill

Abra a própria pasta `carrydown-sample` no agente como pasta de trabalho, e não a pasta acima dela. Depois peça ao agente que leia `docs/dev/skills/expense-approvals-dev/SKILL.md` e o siga, e diga de novo a frase do teste. Se o agente começar a escrever código, interrompa-o e repita o final da frase: pare antes de qualquer implementação.

### A verificação exibe um erro

O primeiro comando da skill é a sua verificação, `check_context.py WI-03`, na pasta `scripts/` da skill. Quando ela passa, exibe `carrydown: approved context for WI-03 is ready`. Caso contrário, exibe uma mensagem que começa com `carrydown:`, uma segunda linha que diz o motivo, e para com um destes códigos de saída:

- **10, sem contexto aprovado.** O clone não tem contexto aprovado para esse id. Confira se o id é WI-03 e faça o clone de novo em uma pasta nova.
- **11, o contexto aprovado está desatualizado.** Uma liberação mais recente o substituiu, ele foi retirado ou expirou, ou a verificação não conseguiu fazer o fetch do branch padrão e não tem uma atualização anterior em que se apoiar. Em uma primeira execução, geralmente é a rede: verifique a conexão e execute a verificação de novo.
- **12, uma obrigação não está no contexto aprovado.** A especificação cita uma seção que o seu contexto aprovado não contém, então um arquivo do clone foi alterado. Faça o clone de novo. Não procure o documento de origem.
- **13, um destino restrito.** O item de trabalho está marcado para um destino que este projeto não publica. O exemplo não tem nenhum, então faça o clone de novo e informe um bug se o problema persistir.
- **14, a especificação não corresponde à sua liberação.** A especificação difere do texto aprovado, ou o git não consegue mostrar o texto aprovado. Desfaça as suas edições nela, que `git status` lista, ou faça o clone de novo.
- **15, entradas de mais de uma liberação.** Os arquivos aprovados do clone vêm de liberações diferentes. Faça o pull do branch padrão ou o clone de novo.

Uma linha `warning: freshness not confirmed; within offline grace` significa que as entradas passaram, mas o GitHub não pôde ser acessado. O teste pode continuar. Se nenhuma linha começar com `carrydown:`, o Python está ausente ou é anterior à 3.9, ou o comando não foi encontrado. A nota de verificação inicial da skill, `references/preflight.md` na pasta da skill, verifica o Python e pergunta antes de instalar qualquer coisa. [O Python ou o Git está ausente](#o-python-ou-o-git-está-ausente) traz as verificações manuais.

### Instale a skill dos engenheiros em vez disso

Em vez de pedir ao agente que leia o arquivo da skill, você pode instalar a skill com o instalador de skills. Esse caminho precisa do Node.js 22.20 ou mais recente, como mostra [prepare seu computador](setup.md#prepare-seu-computador). Na pasta `carrydown-sample`, execute:

```bash
npx skills add https://github.com/sct-will/carrydown-sample/tree/main/docs/dev/skills/expense-approvals-dev --agent <your agent>
```

Substitua `<your agent>` pelo valor do seu agente na [lista de comandos por agente](install-options.md#escolha-onde-instalar): a palavra depois de `--agent` no comando dele. Inicie uma nova sessão do agente na mesma pasta e diga a frase do teste.

## Planejamento

### Meu agente não escolhe a skill certa

Diga o nome da skill na sua primeira frase. Isto é um recurso alternativo, não a frase principal:

> "Use carrydown-ground-truth to update this existing project."

(Em português: use a carrydown-ground-truth para atualizar este projeto existente.)

Para um plano novo, diga "Use the carrydown-ground-truth skill." Para publicar, diga "Use the carrydown-plan-to-github skill."

### Meu documento é um arquivo Word sem números de seção

O agente consegue renderizá-lo, mas seções numeradas tornam as citações mais fáceis de manter. Peça ao agente que proponha uma numeração no documento de origem e revise-a antes de planejar.

### Minha fonte é um PDF, uma imagem ou texto simples

Word, Markdown e texto simples em UTF-8 são renderizados diretamente. O agente pode inspecionar arquivos PDF e de imagem legíveis, entre outros, e criar uma renderização em Markdown com seções numeradas e procedência.

Informe ao agente os arquivos onde você os guarda, ou mantenha uma cópia local em uma pasta `docs/source/` ignorada. Revise as regras, as tabelas e o significado dos diagramas extraídos antes de planejar. Se um arquivo não puder ser lido de forma confiável, o agente registra o limite de cobertura e continua com as fontes legíveis. Ele só para quando nenhuma parte da fonte de verdade (ground truth) pretendida pode ser processada.

## Publicação e atualização

### Não sei quais permissões de token do GitHub pedir

Nenhum token é necessário para planejar localmente. Publicar issues e um quadro do projeto exige um token de acesso pessoal do GitHub. As permissões dependem de quem é o dono do quadro:

| Dono do quadro | Token | Acesso exigido |
| --- | --- | --- |
| Organização | Token fine-grained limitado ao repositório | Permissões de repositório **Issues: read and write** e **Metadata: read**; permissão de organização **Projects: read and write** |
| Sua conta de usuário | Token clássico | Escopos `repo` e `project` |

Hoje o GitHub não permite que tokens fine-grained acessem projetos que pertencem a usuários. O token não pode dar a você um acesso que a sua conta do GitHub ainda não tenha, e uma organização pode exigir a aprovação de um administrador. Siga [o passo a passo do token](plan-owner-guide.md#o-token) para criá-lo, verificá-lo, guardá-lo e revogá-lo sem colocá-lo no repositório nem no chat.

### Preciso ter certeza de que um documento nunca chegue ao repositório do projeto

Um documento só chega ao repositório do projeto se você disser que todos que podem ler o repositório podem vê-lo. O projeto contém os resultados que você aprovou, nunca um original restrito nem a sua renderização completa. Os originais são opcionais no projeto mesmo quando um documento é público, e as verificações passam em um clone limpo sem eles.

Responda não à primeira pergunta do agente para esse documento e mantenha-o onde está. Uma regra de ignorar mantém arquivos novos fora do git, mas não apaga um arquivo que um commit anterior já contém. O comando de inventário, `release.py inventory`, lista o que um projeto legado rastreia e se isso está no histórico. O carrydown não consegue reescrever o histórico. Consulte [quem pode ver seus documentos](setup.md#antes-de-adicionar-documentos-quem-pode-vê-los) e, para o modelo, o [guia de segurança](security.md).

### Um documento liberado precisa ser recolhido

Um texto já entregue, em um clone, um fork, uma issue, uma cópia armazenada ou a transcrição de um agente, não pode ser recolhido. A revogação imediata não é uma promessa da entrega incorporada.

Peça ao agente que retire a liberação e informe um motivo, como mostra [reaprove ou retire uma liberação](plan-owner-guide.md#aprove-de-novo-ou-retire-uma-liberação). Uma retirada interrompe novas publicações e avisa a verificação dos engenheiros para parar na próxima atualização. Ela não remove nada.

### O quadro precisa de configurações manuais, e o roadmap mostra pausas

A interface de programação de aplicativos (API, application programming interface) do GitHub não consegue definir todas as configurações do quadro. Depois de criar o quadro, o agente entrega a você uma lista. Ela inclui configurações de visualização, como agrupamento, ordenação e datas do roadmap, além dos workflows. Conclua essas configurações no GitHub como parte dos [passos de publicação](plan-owner-guide.md#a-etapa-do-github).

Entre duas iterações com um intervalo nas datas, o GitHub mostra uma pausa. Os scripts deixam os intervalos da sua lista `breaks`, então as pausas no roadmap são esperadas.

### Uma decisão registrada por um engenheiro e uma alteração na fonte discordam

Quando a decisão do engenheiro e a fonte revisada se encaixam, a atualização mantém as duas e a revisão explica o resultado. Quando elas entram em conflito, a revisão mostra os dois lados e o responsável pelo plano decide. O agente não sobrescreve a correção de um engenheiro para simplificar uma especificação regenerada.

Decida o conflito na revisão. Uma decisão registrada não altera uma obrigação por si só. Uma atualização liberada altera.

### Uma atualização parou no meio

O agente salvou uma proposta ou começou uma publicação que não terminou. Uma falha não autoriza um reset, uma aprovação forçada, uma nova tentativa às cegas nem a remoção de trabalho humano.

Diga "Resume the project update." (retome a atualização do projeto). O agente encontra a proposta salva ou a publicação inacabada e continua a partir do que está confirmado. Consulte [retomar uma atualização do projeto](recovery.md#retomar-uma-atualização-do-projeto).

### Não tenho certeza de que o projeto está atualizado

"Atualizado" significa que, para as fontes que o agente pôde observar, cada alteração tem uma destinação registrada, você aprovou a atualização e cada passo de publicação exigido está confirmado. Não significa que o agente viu fontes que não lhe foram dadas, que nenhum impacto passou despercebido nem que todos os engenheiros receberam a atualização.

Pergunte ao agente. Enquanto um passo de publicação estiver pendente, ele avisa.

### O plano precisa mudar depois que as issues existem

Você pode alterar o plano depois que as issues existem. O corpo das issues existentes só é atualizado quando isso é pedido, e os scripts nunca apagam issues.

Revise primeiro as alterações locais e depois veja a prévia das atualizações no GitHub. Uma fonte alterada ou a correção de um engenheiro segue o mesmo caminho: diga o que mudou, revise a única atualização proposta e aprove-a. Siga [atualize o plano](plan-owner-guide.md#atualize-o-plano).

### Encontrei um bug ou um problema de segurança

Um bug é informado em público. Um problema de segurança é informado de forma privada.

Informe um bug com [o formulário de relato de bug](https://github.com/sct-will/carrydown/issues/new?template=bug_report.yml) no repositório do carrydown. Não inclua nenhum token, senha ou texto de documento privado.

Informe um problema de segurança de forma privada. Não abra uma issue pública para isso. Use o relato privado de vulnerabilidades do GitHub, pelo [formulário de relato privado](https://github.com/sct-will/carrydown/security/advisories/new) no repositório do carrydown. Só o mantenedor pode ler o que você envia. O [SECURITY.md](../../../SECURITY.md) diz o que colocar no relato e quando esperar uma resposta.
