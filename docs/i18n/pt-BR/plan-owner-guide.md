# Revise e publique seu plano

Use este guia depois que as skills estiverem instaladas e seu agente estiver começando a entrevista. Ele acompanha você nas respostas às perguntas, na revisão dos rascunhos, na publicação no GitHub e na manutenção do projeto alinhado quando algo muda.

Se você ainda não instalou o carrydown, siga primeiro [Instale o carrydown e comece seu primeiro plano](setup.md). Quando a entrevista começar, continue aqui. As páginas de referência trazem contexto opcional.

Já tem um rascunho? Vá direto para [a revisão do plano](#revisão-do-plano). Aprovado e pronto para publicar? Vá para [libere o que os engenheiros vão ver](#libere-o-que-os-engenheiros-vão-ver) e [prepare-se para o GitHub](#prepare-se-para-o-github).

[Responda à entrevista](#o-que-o-agente-pergunta-a-você) | [Revise o plano](#revisão-do-plano) | [Revisão em segunda passagem](#a-revisão-do-agente-em-segunda-passagem) | [Revise as especificações](#revisão-das-especificações) | [Liberação](#libere-o-que-os-engenheiros-vão-ver) | [Prepare-se para o GitHub](#prepare-se-para-o-github) | [Publique](#a-etapa-do-github) | [Faça o repasse](#entregue-o-trabalho-aos-engenheiros) | [Quando o projeto muda](#quando-o-projeto-muda) | [Atualize o plano](#atualize-o-plano) | [Peça ajuda](#se-algo-der-errado)

## Quem faz o quê

| Papel | O que faz |
| --- | --- |
| Responsável pelo plano | Um gerente de engenharia, gerente de produto ou outra pessoa responsável pelo plano. Responde à entrevista, revisa os rascunhos, aprova a publicação e entrega aos engenheiros a skill gerada para eles. |
| Engenheiros | Instalam a skill gerada, trabalham a partir das suas especificações, apontam um problema de especificação quando encontram um e demonstram o trabalho concluído. |
| Partes interessadas | As pessoas que respondem pelo resultado. Assistem às demonstrações e decidem se os critérios de aceitação foram atendidos. Não executam nada. |

O agente redige, verifica e preenche. Você decide os responsáveis, as datas, o escopo e a ordem.

**Chame um líder técnico se você não conhece bem a base de código.** Faça isso na entrevista e na revisão do plano. Algumas perguntas exigem esse conhecimento: qual documento prevalece quando dois discordam, quais agentes de programação os engenheiros usam e como o código é compilado, testado e integrado. O agente trabalha a partir das suas respostas. Ele não conhece o seu sistema.

**O que dizer.** A linguagem comum é o ponto de partida normal. As mesmas tabelas estão [no README](documentation.md#o-que-dizer-ao-seu-agente-e-quando).

Responsável pelo plano:

| O que você quer fazer | O que dizer |
| --- | --- |
| Criar um plano | "Set up a project plan from these documents." (monte um plano de projeto a partir destes documentos) |
| Publicar o plano aprovado | "Put the plan on GitHub." (publique o plano no GitHub) |
| Atualizar um projeto existente | "This changed: [describe the change or provide revised documents]." (isto mudou: descreva a mudança ou forneça os documentos revisados) |

Engenheiros:

| O que você quer fazer | O que dizer |
| --- | --- |
| Começar um item de trabalho | "Work on WI-03." (trabalhe no WI-03) |
| Apontar um problema de especificação | "This specification seems wrong because [explanation]." (esta especificação parece errada porque: explicação) |

O responsável pelo plano usa as duas skills instaladas, os engenheiros usam a skill dos engenheiros que o carrydown gera, e as partes interessadas avaliam os resultados de cada marco. Se o seu agente não escolher a skill certa, diga o nome dela:

> "Use carrydown-ground-truth to update this existing project."

> **Importante: quando o projeto muda**
>
> Se os requisitos, a arquitetura ou as regras da empresa mudarem de forma significativa, ou se um engenheiro encontrar um problema de especificação, diga:
>
> **"This changed: [describe the change or provide revised documents]."**
>
> Seu agente vai revisar o projeto existente, preservar as correções dos engenheiros e mostrar as atualizações propostas para aprovação.

Os passos estão em [quando o projeto muda](#quando-o-projeto-muda).

## O que o agente pergunta a você

A entrevista começa pela etapa 0, a pergunta sobre quem pode ver seus documentos, e depois tem seis etapas. As respostas começam com `carrydown: interview, step N of 6`, com o número da etapa atual no lugar de `N`. A coluna da etapa dá esse número para cada pergunta. Estas perguntas dizem o que você deve ter em mãos. As [definições úteis](setup.md#definições-úteis) do guia de instalação explicam os termos em uma frase cada, e o [glossário](#glossário) traz o restante.

As etapas 1, 5 e 6 precisam de alguém que conheça o sistema. Se não for você, responda com um líder técnico ao seu lado.

| Etapa | O agente pergunta | Você responde com |
| --- | --- | --- |
| 0 | Antes de renderizar qualquer coisa ou perguntar sobre pessoas: todos que podem ler este repositório podem ver todos estes documentos e suas anotações sobre a equipe? | Sim ou não. Se não, quais documentos são restritos (o padrão é todos), quem pode aprovar o compartilhamento deles (logins do GitHub, o padrão é você) e se as entradas brutas são mantidas depois de uma liberação (o padrão é mantê-las, no espaço de trabalho privado e nunca no repositório). |
| 1 | Quais documentos o projeto precisa obedecer, e qual prevalece se dois discordarem? | Caminhos de arquivo, e qual prevalece |
| 2 | Quem faz o trabalho, qual parte do sistema cada pessoa assume, a partir de quando e com que parcela do seu tempo? | Nomes, uma trilha para cada um (uma frente de trabalho que um engenheiro assume, como back-end ou front-end), percentuais de alocação, datas de início, dias de folga. O agente salva isso em um arquivo privado na sua máquina, e o plano guarda só ids e trilhas. |
| 2, opcional | Habilidades ou preferências de trabalho devem influenciar as atribuições propostas? | Habilidades e trabalho preferido, opcionais, para alguns ou todos os engenheiros. Deixe de fora quando não souber. |
| 3 | Quando precisa ser entregue, ou quantas semanas você tem? | Uma data, um número de semanas, ou "derive the date" (calcule a data) |
| 4 | Qual repositório vai receber as issues? | owner/repo |
| 5 | Quais agentes de programação os engenheiros usam, e o que as partes interessadas precisam ver em cada demonstração de marco para considerá-lo concluído? | Os agentes, e as palavras das partes interessadas, que viram critérios de aceitação. Por exemplo: "um aprovador consegue aprovar um relatório enviado a partir da sua caixa de entrada". |
| 6 | Como o código é compilado, testado e integrado aqui? | Os comandos e a regra de branches |

Seus arquivos de origem são obrigatórios. Entregue ao agente o documento técnico e o contexto mais amplo no lugar onde você os guarda. Você não precisa copiá-los para o projeto, e um documento confidencial deve ficar onde está. Se quiser uma pasta local, use `docs/source/` e coloque-a no `.gitignore` antes.

O agente faz o inventário de arquivos Word, Markdown, texto simples, PDF, imagem e outros arquivos legíveis e depois cria renderizações em Markdown que podem ser revisadas. Ele informa um arquivo que já está dentro do projeto sem chamá-lo de seguro. Ele identifica os arquivos ilegíveis e continua com o restante. Só para quando nenhuma das fontes pretendidas pode ser processada. Com a resposta sim, ele grava as renderizações em `docs/ground-truth/`. Com a resposta não, ele grava todas as renderizações no espaço de trabalho privado, inclusive as dos documentos que você considera compartilháveis. Para saber o que cada resposta significa na prática, leia [quem pode ver seus documentos](setup.md#antes-de-adicionar-documentos-quem-pode-vê-los).

O tamanho da equipe, a alocação e as datas-alvo podem estar indefinidos. Se você tem uma equipe e nenhuma data, o agente calcula uma data. Se tem uma data e nenhuma equipe, ele propõe a capacidade necessária. Se nenhum dos dois é conhecido, ele propõe um ponto de partida e pede que você o confirme. Habilidades e preferências de trabalho são sempre opcionais. Se você as fornecer, o agente propõe a melhor combinação e a explica. Se estiverem ausentes ou pouco claras, o agente usa a abordagem padrão de atribuição e segue em frente.

Capacidades obrigatórias, decisões de equipe já fixadas, disponibilidade, dependências e restrições de entrega têm prioridade sobre as preferências. O agente registra seu raciocínio e as concessões de cada combinação proposta, e você aprova as atribuições. A abordagem padrão atribui por trilhas, capacidade, dependências e menos troca de contexto. O verificador informa o contexto de equipe fornecido, mas não dá nota a uma combinação nem a rejeita.

Alocação é a parcela do tempo de trabalho de cada pessoa disponível para este plano. O agente assume 100 por cento e pede que você confirme. Para alguém disponível três dias em cada cinco, diga 60 por cento. Mencione datas de início, dias de folga, pausas, trabalho que pertence a quem está fora da equipe e qualquer épico pai já existente. Um épico é a issue pai do GitHub para o plano inteiro.

O trabalho que pertence a quem está fora da equipe, como uma equipe piloto, uma aprovação ou uma revisão, vira um [item externo](#glossário). O plano não o agenda, então ele não é uma issue do plano. Os itens que dependem dele dizem "external input" (entrada externa).

Nomes e dados pessoais são privados nas duas respostas. O agente os grava em `people.yaml` no seu espaço de trabalho privado, com os mesmos ids do plano, e mostra o caminho a você. A tabela de carga, as datas e as verificações de nomes rodam na sua máquina, onde esse arquivo está. Em um clone limpo, como nas verificações que rodam em todo pull request, essas verificações dizem `people overlay not loaded: capacity, dates and names not checked` e são puladas. Isso é esperado.

Os nomes ficam fora de `plan.yaml` e das especificações porque as pessoas mudam e nomes são dados pessoais. O plano guarda ids e trilhas. O verificador mescla o arquivo privado quando você o executa, então os arquivos de especificação continuam corretos quando alguém é substituído. Os responsáveis ficam nas issues do GitHub, e você escolhe se os logins são publicados.

Confirme os comandos de engenharia e as regras de branches com a equipe de engenharia, ou marque-os como "decide later" (decidir depois). O agente resume suas respostas antes de escrever o plano. Revise e corrija o resumo antes de aprová-lo.

Se o seu documento não tem seções numeradas, peça ao agente que proponha uma numeração no documento de origem. Revise essas mudanças antes que ele renderize o documento para o planejamento.

Quando você publica, a segunda skill faz mais uma pergunta, uma única vez: quem recebe a solicitação de esclarecimento de um engenheiro? A resposta é uma menção a uma pessoa nomeada no item de trabalho, ou uma issue existente que você ou alguém da equipe já mantém para isso. Informe um login do GitHub ou um número de issue. O agente reaproveita o que o projeto já registra, não adivinha um destinatário a partir do nome de uma organização e pede sua aprovação antes de publicar o login de uma pessoa. Sem destinatário, a solicitação de um engenheiro aparece como não enviada e o engenheiro a entrega manualmente.

Preparação opcional: a [lista detalhada de entradas](inputs.md) traz exemplos, padrões e um formulário para copiar. Você também pode responder às perguntas à medida que o agente as faz.

## Revisão do plano

O agente escreve a página do plano, uma página no seu espaço de trabalho privado que você abre no navegador, e informa o caminho dela. A página é gerada a partir do plano, das especificações e do verificador, então mostra os mesmos números que as verificações usam. Ela tem cinco partes: a visão geral do projeto, pessoas e viabilidade, os marcos, os itens de trabalho com seus critérios de aceitação e fontes, e os achados da revisão. Peça mudanças na conversa, por exemplo "Move milestone 2 back a week." (adie o marco 2 em uma semana). O agente edita os arquivos, roda as verificações e atualiza a página. Aprove a versão que você leu: a página diz quando foi escrita. Aprovar o cronograma não aprova cada especificação, então leia também os itens de trabalho e suas fontes. Quando o projeto mudar mais tarde, a página começa pelo que mudou e pelo que precisa da sua decisão.

O agente redige. Você decide. Ele mostra:

- os **marcos**, cada um com um critério de saída que você pode verificar em uma demonstração,
- as **unidades de trabalho** (os blocos de tempo), com datas e suas pausas,
- cada **item de trabalho** com um responsável, uma data, o que ele precisa antes e um tamanho como "Small, about 2 days" (pequeno, cerca de 2 dias) (a tabela de carga lê o número depois de "about"),
- a **tabela de carga**, quanto trabalho cada pessoa tem em cada unidade de trabalho como percentual da capacidade que a alocação dela permite, com destaque para qualquer unidade de trabalho acima de 100 por cento,
- o **caminho crítico**, a cadeia de itens que define a data final, e se ele cumpre a sua meta,
- o **trabalho fora do plano**, que pertence a quem está fora da equipe e fica como lacunas na numeração,
- a **justificativa**: para cada marco, por que ele contém seus itens e o que os engenheiros mostram juntos na demonstração, e para cada trilha, por que seus itens estão nesta ordem,
- a **revisão do planejamento**, o último bloco do relatório do verificador, que lista as trilhas que cada marco cobre, os itens sem folga antes do seu ponto de verificação, as trocas de tema, os responsáveis pelo caminho crítico e a razão de carga.

Perguntas que vale fazer:

- E se um dos engenheiros faltar na terceira semana?
- Qual item pode atrasar uma semana sem mover a data final? Qual não pode?
- Alguém fica sem nada para fazer, ou com três entregas, em algum dia?
- Quais itens esperam por trabalho de quem está fora da equipe?
- Qual marco tem o critério de saída mais fraco?
- Cada justificativa declarada é verdadeira em relação às datas? Escolha uma e confira com o cronograma.

Depois de mudanças no cronograma, revise a tabela de carga e o caminho crítico atualizados antes de aprovar o plano.

## A revisão do agente em segunda passagem

Depois que o plano e as especificações finalizados passam pelo verificador comum, o agente faz uma revisão adversarial separada. Ele volta ao material de origem e às restrições confirmadas e então questiona a cobertura, as dependências, as pessoas, a alocação, as trilhas, as combinações com as habilidades e preferências fornecidas, a composição dos marcos e o cronograma. Ele também considera melhorias e suas concessões. A ausência de habilidades ou preferências é válida e não gera um achado. Esta é uma passagem distinta, mesmo quando não há um contexto de agente novo disponível.

Leia `docs/spec/plan-review.md`, ou o mesmo arquivo no diretório de especificações que você configurou. A tabela de cobertura mostra quais requisitos e áreas de revisão foram avaliados. A tabela de achados traz evidências, raciocínio, probabilidade, impacto, confiança e uma mudança proposta. A tabela de decisões registra o que você aceita, rejeita ou adia e como os reparos aceitos foram verificados.

Você decide as mudanças de responsáveis, datas, escopo e ordem. O agente aplica os reparos que você aceita, atualiza as especificações e o conteúdo de marcos afetados, atualiza os cabeçalhos gerados e roda de novo o verificador e o relatório de cronograma. Revise o plano reparado e os riscos restantes antes da aprovação final. Um verificador sem erros, ou uma revisão do agente sem achados, não garante que o plano esteja certo.

Para um plano local existente, diga "Review this plan with the second-pass prompt." (revise este plano com o prompt de segunda passagem). Para um plano publicado, diga "Review and repair the published plan." (revise e repare o plano publicado). O caminho do plano publicado salva o plano antigo, revisa os artefatos reais no GitHub e mostra uma prévia dos reparos externos depois que as mudanças locais são aceitas. Ele preserva os números das issues e as edições feitas por pessoas. O agente registra qualquer atualização que continue com a publicação pendente.

## Revisão das especificações

Revise cada especificação gerada com o agente antes de publicar. Verifique se um engenheiro conseguiria começar o trabalho só com o arquivo. Comece por "Why this work item exists" e "Acceptance criteria" e depois confira as suposições com qualquer código existente de que a especificação dependa. Peça revisões quando precisar. O agente edita os arquivos e roda o verificador de novo.

O verificador compara cada especificação com o plano. Ele roda no seu computador, e o agente pode adicioná-lo à integração contínua (CI, as verificações automáticas em todo pull request). Na CI ele falha de forma visível: uma marca vermelha em qualquer pull request que faça uma especificação discordar do plano. Peça ao agente que adicione o verificador de especificações à CI. O agente então escreve o workflow de verificação, um modelo de pull request com as linhas `Work items:` e `Outside the plan:`, e a cópia do verificador. Os engenheiros preenchem essas duas linhas em todo pull request, e o workflow reprova um pull request que não cita nenhum item de trabalho e não dá nenhum motivo.

## Libere o que os engenheiros vão ver

Uma liberação transforma o plano e as especificações aprovados em um conteúdo exato e registra sua decisão sobre ele. Nada chega ao repositório nem ao GitHub antes disso. A liberação é a primeira coisa que o agente faz depois que você diz "Put the plan on GitHub." e depois que o token está configurado. **Com a resposta sim, você responde a uma linha a mais, no mesmo prompt da pergunta sobre o GitHub que você sempre respondeu.** Você responde e aprova; o agente executa os comandos. Ele nunca pede que você digite um id de solicitação, um id de repositório, um público ou um destino. As exceções são o prompt opcional para o token no seu próprio terminal e, se você escolher isso, um commit e um push feitos pela sua própria equipe. Você decide. O agente mostra a prévia, executa os comandos e informa o que eles imprimem.

**O que você vê com a resposta sim.**

1. Você aprova o plano no fim do planejamento, como antes: "The plan and specifications are correct." (o plano e as especificações estão corretos).
2. Depois de "Put the plan on GitHub." e do token, o agente mostra uma prévia curta em linguagem simples: o que será compartilhado, com quem, onde e o que continua privado. Em seguida, lista o que mudou desde a liberação anterior e o que está pendente. O carrydown verifica automaticamente que cada seção citada está no contexto aprovado de um item de trabalho. Se esse contexto basta para fazer o trabalho é a sua revisão, então leia alguns como o engenheiro leria.
3. Ele faz duas perguntas em um único prompt. "These exact outputs may be shared with everyone who can read this repository" (estas saídas exatas podem ser compartilhadas com todos que podem ler este repositório) é a única linha nova. Quando o repositório é público, ela diz "published publicly" (publicadas publicamente), porque todos podem lê-lo. "Carrydown may create or update these GitHub items" (o carrydown pode criar ou atualizar estes itens do GitHub), com as contagens, é a pergunta que você sempre respondeu antes de qualquer gravação no GitHub. Agora ela cobre as issues e o quadro em uma só resposta, e cita o quadro quando o carrydown precisa criá-lo. Um sim a uma linha nunca é um sim à outra.
4. Depois do seu sim, o agente cria o quadro vazio se ele ainda não existe, monta o conteúdo exato, registra sua aprovação e grava os arquivos aprovados, um pequeno recibo e a skill dos engenheiros na sua árvore de trabalho. Em seguida, o agente verifica se esses arquivos estão em um commit e foram enviados com push. Se não estiverem, ele cita os arquivos e o branch e faz mais uma pergunta: se pode fazer o commit e o push. Ele não faz nada antes do seu sim. A aprovação é a sua própria confirmação. Ela é marcada como não autenticada, e nenhuma garantia protegida é atribuída a ela. Se algum arquivo mudou depois que você viu a prévia, nada é gravado e o agente mostra a nova prévia.

<details>
<summary>O que o agente executa por você com a resposta sim</summary>

O que o agente executa; você não digita isto. Todo comando que grava é uma simulação até receber `--apply`.

```bash
python3 scripts/release.py release --root .            # the preview and the lines to ask; writes nothing to the project or GitHub
python3 scripts/release.py release --root . --apply    # after your yes: the empty board if needed, then prepare, your approval and the export
```

O comando lê o id numérico do repositório com o token do GitHub, deduz o público a partir da visibilidade do repositório e procura o quadro pelo título de projeto do plano na conta proprietária. A simulação guarda um digest da prévia no seu espaço de trabalho privado, e `--apply` só aprova um conteúdo e um escopo que correspondam a ele. O id da liberação identifica o conteúdo exato. O id da solicitação identifica uma decisão de permissão sobre ele: este conteúdo, para este público, estes destinos e estes usos posteriores. O mesmo conteúdo pode ter várias solicitações, por exemplo para um segundo público, e aprovar uma nunca aprova outra. Se uma nova tentativa encontra o mesmo conteúdo e o mesmo escopo, ela reaproveita a solicitação salva, e uma aprovação dada antes nunca é copiada para uma nova.

`export` se recusa a sobrescrever um arquivo que você editou depois da liberação (`working-copy-differs`). Depois da primeira liberação, `docs/spec/plan.yaml` no projeto é o plano liberado, exatamente como foi aprovado: ele lista cada fonte por id, nome e versão, e é o que um clone limpo e as verificações em todo pull request leem. Seu plano de trabalho, com os comentários e os caminhos das fontes, passa para `drafts/plan.yaml` no seu espaço de trabalho privado, e o agente edita esse a partir de então. As especificações continuam no projeto.

</details>

**O que impede uma liberação.** Credenciais, caminhos privados e campos de equipe em uma saída nunca podem ser liberados. Um trecho copiado de uma fonte restrita, ou uma expressão que sua organização listou, só pode ser liberado com uma exceção que você aprova pelo nome, e ele aparece na prévia. O renderizador também para diante de uma marcação do Word que contradiz a sua resposta, e diante de texto oculto ou com controle de alterações que você não resolveu.

**Quando algo muda.** Uma mudança no plano, em uma especificação ou em uma fonte depois da aprovação exige uma nova prévia e uma nova aprovação. O agente cita os itens de trabalho que ela afeta. Uma edição em uma fonte privada não fica visível para os engenheiros até você liberar de novo. A nova solicitação substitui a antiga, o novo recibo cita aquele que ele substitui, e o recibo antigo fica marcado como substituído. Nunca edite à mão um arquivo em `docs/context/` ou `docs/release/`. Para encerrar uma liberação, peça ao agente que a retire e informe um motivo. O conteúdo retirado não pode mais ser publicado, e nada além disso muda.

**O que dizer aos engenheiros.** Eles só ficam sabendo de uma substituição ou de uma retirada quando o recibo correspondente chega ao branch padrão de onde eles fazem fetch, e um engenheiro que trabalha offline só pode saber disso na próxima atualização. Um engenheiro pode trabalhar offline durante o período de tolerância indicado no recibo (7 dias por padrão) depois de uma atualização bem-sucedida daquele clone. Uma liberação só tem data de expiração quando você pede ao agente que defina uma. A partir dessa data, a liberação não pode mais ser publicada, e a verificação dos engenheiros para nos itens de trabalho dela até você aprovar uma nova liberação. Um texto já entregue, em um clone, em um fork ou na transcrição de um agente, não pode ser recolhido. [As perguntas de segurança corporativa](enterprise-security.md) trazem os limites em linguagem simples para compartilhar com sua equipe de segurança.

<details>
<summary>Se você respondeu não: o caminho privado</summary>

A aprovação não é uma resposta no chat. Depois da prévia, o agente envia a candidata para o seu repositório privado de staging quando as verificações da sua organização passam, e antes pede sua permissão para gravar no GitHub. Um workflow confiável no repositório de staging abre um pull request, então você não é o autor dele. Você revisa a versão final dele no GitHub e a aprova. Se alguém adicionar um commit depois, o GitHub descarta sua revisão e você aprova a nova versão. Você faz o merge com um merge commit. O carrydown verifica sua revisão pelo GitHub antes de exportar qualquer coisa. Em seguida, ele cria um novo branch em uma cópia isolada do seu repositório, copia apenas os arquivos aprovados e o recibo, faz o commit em seu nome e imprime os comandos de push e de `gh pr create`. O agente cita o branch e o destino e só os executa depois do seu sim, porque o push e a criação do pull request de engenharia são uma gravação à parte. O administrador da sua organização configura isso uma vez. Os passos e os comandos estão em [os comandos de liberação do responsável](organization-setup.md#etapa-7-os-comandos-de-liberação-do-responsável).

Neste caminho, um item de trabalho restrito que você marcou com um resumo fica fora de tudo e aparece como um item externo, só com o seu resumo.

</details>

## Prepare-se para o GitHub

Você pode redigir e revisar localmente antes de publicar. Se as permissões puderem demorar, peça-as durante a revisão. Antes de publicar, você precisa de:

- Um repositório do GitHub, identificado como `owner/repository`, e o branch que vai guardar os arquivos de planejamento.
- Se você planejou em uma pasta nova, crie você mesmo esse repositório, adicione-o como o remoto `origin` da pasta com esse branch ativo e confirme que o git consegue alcançá-lo a partir deste computador. O agente não faz nada disso, para se o git não conseguir alcançar o repositório e pergunta antes de fazer o commit e o push, como descreve [abra a pasta do seu projeto](setup.md#abra-a-pasta-do-projeto).
- Sua aprovação do plano. A liberação da seção anterior acontece depois que você diz "Put the plan on GitHub." A publicação grava apenas o que essa liberação aprovou, e todo comando de publicação verifica a aprovação de novo antes de gravar.
- Permissão para criar issues nesse repositório e um quadro de projeto na conta ou organização que será a proprietária. Com a resposta sim, a liberação cria o quadro vazio quando ele ainda não existe, então você não precisa criá-lo.
- O número da issue do épico pai, se existir, ou aprovação para criar um.
- Os nomes de usuário do GitHub dos engenheiros, se as issues devem ser atribuídas a eles. Eles ficam no arquivo de equipe privado. Publicá-los ou não é uma escolha separada, mostrada na prévia em "With whom" (com quem), e publicar quanto do tempo de cada pessoa vai para o plano é outra escolha separada.
- Um token do GitHub, preparado na próxima seção. Se a sua organização usa login único (SSO, single sign-on), ela pode exigir autorização ou aprovação de um administrador.

Quando estiver pronto, diga ao agente:

> Put the plan on GitHub.

A segunda skill verifica os arquivos e os pré-requisitos antes de seguir com a publicação.

## O token

Use um token de acesso pessoal do GitHub para autorizar a criação de issues e do projeto. Abra o link de criação de token que o agente fornecer.

| Proprietário do quadro | Token | Acesso necessário |
| --- | --- | --- |
| Organização | Token fine-grained limitado ao repositório | Permissões de repositório **Issues: read and write** e **Metadata: read**; permissão de organização **Projects: read and write** |
| Sua conta de usuário | Token clássico | Escopos `repo` e `project` |

Essas são permissões do GitHub. O token só pode agir dentro do acesso que sua conta do GitHub já tem. Uma organização também pode exigir aprovação de um administrador para um token fine-grained. O GitHub recomenda tokens fine-grained quando eles atendem à tarefa, mas [tokens fine-grained não acessam projetos que pertencem a uma conta de usuário](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#fine-grained-personal-access-tokens-limitations).

1. **Escolha o tipo.** Se uma organização é dona do quadro, crie um token fine-grained na [página de novo token fine-grained do GitHub](https://github.com/settings/personal-access-tokens/new) para aquele único repositório, com Issues em leitura e escrita, Metadata em leitura e a permissão de organização Projects em leitura e escrita. Só se a sua própria conta de usuário for dona do quadro, use um token clássico da [página de token clássico já preenchida](https://github.com/settings/tokens/new?scopes=repo,project&description=carrydown). Ela marca `repo` e `project` para você.
2. **Defina a expiração em 7 dias.** Clique em Generate token. Copie o token. O GitHub o mostra uma única vez.
3. **Salve-o em um arquivo de texto simples fora do seu projeto**, por exemplo `Downloads/token.txt`. No TextEdit, escolha Formatar e depois Converter em Texto Simples antes de salvar.
4. **Informe ao agente o caminho do arquivo.** Não cole o token no chat. O agente nunca abre o arquivo. Ele executa o script do token com `--from-file`. O script lê o arquivo, guarda o token em `~/.config/carrydown/github_token`, onde só você pode lê-lo, e verifica o que o token pode fazer. Ele mantém o seu arquivo.
5. **Leia a verificação.** O agente executa a verificação. Ela diz quem é o dono do token, o que ele pode fazer e se o repositório está acessível.
6. **Apague o seu arquivo.** Ele ainda contém o token em texto simples.

Quando o plano e o quadro estiverem no GitHub, revogue o token na [sua página de tokens do GitHub](https://github.com/settings/tokens). Crie um novo se precisar de novo.

Em vez dos passos 3, 4 e 6, o agente pode dar a você um comando para executar no seu próprio terminal. Cole o token no prompt dele. Os caracteres não aparecem enquanto você digita. Depois volte ao chat e diga que terminou.

Se a verificação falhar, ela indica a correção:

- **Login único.** Vá até a [sua página de tokens do GitHub](https://github.com/settings/tokens), encontre o token, clique no botão "Configure SSO" dele e clique em "Authorize" ao lado da sua organização. Depois peça ao agente que rode a verificação de novo.
- **Falta permissão na organização.** Peça a um administrador da organização permissão para criar issues e Projects.

Se você acha que o token vazou, revogue-o na [sua página de tokens do GitHub](https://github.com/settings/tokens) e crie um novo. O [security.md](security.md) tem os detalhes.

## A etapa do GitHub

Para saber o que a publicação no GitHub faz e o que não pode fazer, leia [as perguntas de segurança corporativa](enterprise-security.md) antes desta etapa. O corpo das issues fica visível para todos que podem ler o repositório, e uma divulgação anterior não pode ser desfeita.

1. **Aprove a liberação e depois coloque os arquivos no repositório.** O agente mostra a prévia da liberação e faz as duas perguntas descritas em [libere o que os engenheiros vão ver](#libere-o-que-os-engenheiros-vão-ver). A exportação coloca os arquivos aprovados, o recibo e a skill dos engenheiros na sua árvore de trabalho, ou em um novo branch com a resposta não. Cada issue aponta para a sua especificação no branch pretendido, então os arquivos precisam estar lá primeiro. O agente verifica isso sozinho e conta o que encontrou. Se os arquivos não estiverem em um commit e com push, ele os cita junto com o branch e pergunta se pode fazer o commit e o push. Essa é uma pergunta separada das duas linhas da liberação, e o agente não faz nada antes do seu sim. Se você disser não, você ou sua equipe de engenharia fazem o commit e o push e depois voltam ao chat.
2. **Revise a simulação das issues.** Uma simulação mostra as mudanças antes. O agente primeiro executa a verificação prévia de destino, que imprime uma linha de visibilidade para cada alvo e recusa um destino que o público aprovado não permite. Em seguida, imprime contagens como "1 Epic, 5 sub-epics, 9 work item issues" e cita o repositório. Confira o destino, as contagens e o conteúdo proposto. Para uma liberação aprovada, seu sim à linha de gravação externa já cobre esta execução; o agente só pergunta de novo se a simulação mostrar algo que essa linha não citou. Para um projeto sem política de liberação, diga se deve prosseguir. Se uma execução parar no meio, uma nova execução retoma a partir da lista salva do que foi publicado e não cria nada duas vezes. Se alguém editou uma parte gerenciada de uma issue no GitHub, a execução para com `target changed since publication` para que você decida, e nunca a reescreve.
3. **Revise a simulação do quadro.** Confira o proprietário, o nome, os campos e as datas. Para uma liberação aprovada, ela fica coberta pela mesma linha de gravação externa. Para um projeto sem política de liberação, o quadro tem uma aprovação separada.
4. **Conclua as configurações do quadro.** Depois da publicação, o agente verifica os resultados e passa o link do quadro. Ele lista as configurações que você precisa escolher no GitHub, como agrupamento e ordenação. Siga essa lista para concluir a visualização.
5. **Revise a skill dos engenheiros.** O agente a gera a partir das suas especificações e dos contextos aprovados e pede que você revise as convenções do projeto. Ela faz parte da liberação, então chegou com a exportação e estava no commit do passo 1. Se você editar o `SKILL.md` ou o `README.md` dela à mão, a próxima liberação mantém suas edições. O agente faz o commit e o push delas depois do seu sim, como no passo 1.

Você está pronto para o repasse quando as issues apontam para as suas especificações, o quadro mostra o plano e a skill gerada está disponível no branch pretendido. Se um destino for público, revise o conteúdo para publicação antes de aprovar a gravação.

**O que você vê quando uma etapa termina.** Depois do planejamento, o agente diz:

> **Your plan is ready for review.**
>
> Review it with your agent. When you approve it, say "Put the plan on GitHub."

Depois da publicação, ele diz:

> **Your approved project has been published.**
>
> Engineers can start with "Work on [work item ID]."

No fim das duas etapas, o agente mostra o aviso "Important: when the project changes", que está no início deste guia, antes das contagens e dos links de rotina. Você pode perguntar "What's next?" (e agora?) ou "Is this project up to date?" (este projeto está atualizado?) a qualquer momento. O agente responde a partir do estado do projeto e cita o que verificou e o que não conseguiu observar.

## Entregue o trabalho aos engenheiros

O agente fornece um comando de instalação completo para a skill gerada do seu projeto. Envie esse comando e o link do quadro aos engenheiros. Os engenheiros precisam de um agente de programação compatível com Agent Skills, de Git e de Python 3.9 ou mais recente, e de Node.js se usarem a linha do instalador; o README da skill lista as opções. Eles instalam a skill gerada uma vez nos seus agentes de programação. Cada um começa um item dizendo o identificador dele, por exemplo "Work on [work item ID]". O agente do engenheiro primeiro executa a verificação da skill sobre o contexto aprovado do item, depois lê a especificação e esse contexto, que contém o texto exato de cada seção de fonte que o item cita, e aplica as decisões registradas antes de planejar o código. Ele não abre os documentos de origem. Quando as entradas estão prontas, ele imprime um bloco curto que inclui uma linha `baseline:`, que identifica a liberação aprovada e a especificação de onde o engenheiro partiu. Quando as entradas aprovadas mudaram desde a última verificação do engenheiro, ele também mostra o delta aprovado: quais arquivos mudaram e os trechos alterados, para que o engenheiro possa reavaliar o plano. Quando a verificação não pode prosseguir, ela imprime uma de seis mensagens simples e para: não há contexto aprovado para o item, o contexto aprovado está desatualizado, o item cita uma obrigação que não está no contexto dele, o item tem um destino restrito que o projeto não publica, a especificação não corresponde à liberação aprovada, ou as entradas aprovadas vêm de mais de uma liberação. O README dos engenheiros lista essas mensagens com o que fazer em cada caso. A verificação roda no checkout do próprio engenheiro, então ela é uma conveniência e uma verificação de integridade, não o controle. Os controles são o seu processo de liberação e o verificador independente nos pull requests.

Os engenheiros seguem três ritmos:

- **A cada item de trabalho:** publicam um comentário de encerramento com o que podem demonstrar, as evidências, as decisões e qualquer coisa que outra trilha precise saber.
- **A cada ponto de verificação:** reúnem-se para a verificação de integração planejada e executam a verificação conjunta, o teste que prova que as trilhas se encaixam. Publicam o resultado.
- **A cada marco:** demonstram a capacidade concluída às partes interessadas com base nos critérios de aceitação escritos. Registram aprovado ou reprovado no subépico do marco.

As partes interessadas decidem se o resultado atende aos critérios. Você mantém o plano atualizado à medida que a equipe aprende.

## Quando o projeto muda

As mudanças chegam a um projeto por dois caminhos. Uma fonte muda: um requisito, uma decisão de arquitetura ou uma regra da empresa. Ou um engenheiro descobre que uma especificação está errada, incompleta, ambígua ou impraticável. As duas coisas podem afetar o plano, as especificações, os critérios de aceitação, os contratos compartilhados, o contexto aprovado, os itens do GitHub e o trabalho que já foi construído.

Diga o que mudou, com as suas palavras:

> This changed: [describe the change or provide revised documents].

Abra seu agente na própria pasta do projeto. Para entregar um documento revisado, diga onde ele está na mesma frase, por exemplo "This changed: the revised architecture document is at ~/Documents/architecture.docx." Deixe-o onde você guarda suas fontes: não é preciso movê-lo para o projeto. Você também pode descrever a mudança em palavras ou colar o trecho alterado.

Você não precisa citar uma skill nem um script. Se o agente não seguir o caminho de atualização, diga o nome da skill, como mostra a tabela no início deste guia. O agente parte do projeto existente. Ele não começa um plano novo e não sobrescreve o plano liberado como se fosse o seu rascunho de trabalho. Ele só pergunta quando o projeto ou o conjunto de fontes é ambíguo.

### O que conta como uma mudança significativa

Uma mudança precisa ser avaliada se puder alterar qualquer um destes pontos:

- O que é construído ou como o sucesso é julgado.
- Uma interface compartilhada ou uma premissa de integração.
- Uma regra aplicável ou um uso permitido.
- O trabalho de outro engenheiro.
- Datas de entrega, capacidade da equipe, dependências ou escopo.
- A validade do trabalho já concluído.

Mudanças editoriais podem seguir um caminho mais leve. Uma pequena edição em um número, uma exceção, uma condição ou uma proibição ainda pode ter consequências amplas, então o agente trata uma quantidade, uma exceção ou uma negação alterada como potencialmente relevante. Quem avalia a mudança é o agente, não você: quando estiver em dúvida, informe mesmo assim. O agente não acompanha documentos guardados em outro sistema, então avise quando um deles mudar.

Em cada revisão de marco, você pergunta à equipe:

> "Have any source decisions, requirements, constraints or implementation findings changed since the last review?"

(Alguma decisão de fonte, requisito, restrição ou descoberta de implementação mudou desde a última revisão?) Esta é uma pergunta para uma pessoa. Não é uma aprovação automática e não significa que alguma fonte foi verificada.

### A revisão única

Em uma atualização comum, com o material revisado disponível e nenhum conflito pendente, você diz uma frase, vê uma revisão consolidada e dá uma aprovação final. Você não digita nenhum comando de script nem lida com nenhum identificador interno.

Essa aprovação final aceita os rascunhos. Ela não publica nada. Publicar é a próxima frase, "Put the plan on GitHub.", e a skill de publicação pede então as aprovações dela: o que pode ser divulgado, para quem e onde, e se pode gravar no GitHub. Para aprovar, diga isso com as suas palavras, por exemplo "Approve the update." (aprove a atualização).

A revisão começa com um resumo simples, por exemplo: "Duas especificações precisam de atualização. Um item concluído precisa de uma decisão de acompanhamento. Uma correção de engenheiro entra em conflito com a fonte revisada." Em seguida, mostra:

- Os patches propostos, cada um pequeno e focado, nunca uma especificação inteira reescrita porque regenerá-la é mais fácil.
- Por que cada um dos outros candidatos foi revisado e deixado como estava.
- Como a correção compatível de um engenheiro foi preservada, e quais correções entram em conflito.
- As decisões que dependem de você, e o que cada escolha afetaria.
- Se a atualização muda o que seria divulgado, para quem e onde. A aprovação da divulgação em si vem depois, da skill de publicação.

Cada mudança que o agente encontrou nas fontes recebe uma destinação, o resultado registrado dela: atualizar o trabalho existente, adicionar trabalho, avaliar o trabalho concluído (verificar se o trabalho terminado ainda se sustenta), nenhum impacto posterior com o motivo, adiar com a consequência aceita, ou pendente com a decisão que falta citada. "Nenhum patch proposto" não significa "nenhum impacto". Um requisito removido não apaga uma issue nem reescreve o que foi concluído. Você decide qualquer acompanhamento.

Um conflito, uma decisão que falta ou uma aprovação exigida pela sua organização pode significar mais uma pergunta. Cada uma dessas perguntas cita a decisão relevante que a torna necessária. Permissões distintas continuam distintas: aprovar uma atualização dos rascunhos não é permissão para divulgá-la nem para gravar no GitHub.

O agente lê o índice compacto de todos os itens de trabalho e depois as especificações completas dos candidatos. Antes de avaliar, ele informa o tamanho do que vai ler, uma estimativa do uso do modelo pelo seu agente. Uma mudança ampla de regra ainda pode exigir uma leitura ampla. Ele diz o que verificou e o que não conseguiu observar. Quando ele listar algo que não conseguiu observar, como uma fonte guardada em outro lugar, entregue a ele esse material ou aceite o limite. Ele não afirma ter encontrado todos os itens afetados, e uma passagem de revisão independente examina de novo as mudanças originais, a alegada ausência de impacto e os patches propostos antes que você veja a revisão. Você não executa essa passagem nem espera por ela separadamente. As pessoas decidem o que as mudanças significam.

O agente guarda uma cópia privada de cada versão de fonte que você revisou, no seu espaço de trabalho privado na sua máquina, para poder comparar a próxima mudança com ela. [O guia de segurança](security.md#histórico-local-das-fontes) diz o que essa cópia contém e o que apagar uma entrada bruta não apaga. Se um ponto de verificação das fontes completo anterior estiver faltando, o agente diz o que não consegue comparar e pede que você revise as fontes atuais para estabelecer um. Nesse caso, mudanças anteriores que não foram citadas não podem ser avaliadas automaticamente.

### Solicitações dos engenheiros

Um engenheiro que encontra um problema diz "This specification seems wrong because [explanation]." A skill gerada redige uma `Rule clarification request` com o item de trabalho, o local na especificação, o problema e as evidências, a correção ou a pergunta proposta, a linha de base aprovada de onde o engenheiro está trabalhando, se o trabalho não afetado pode continuar e o que você precisa fazer em seguida. Ela não precisa de acesso aos seus documentos confidenciais nem ao seu espaço de trabalho privado.

Um rascunho no chat não é uma solicitação entregue. O engenheiro decide se vai publicá-la. A skill gerada não tem nenhuma credencial de publicação, então o engenheiro ou uma ferramenta autorizada a publica, e a solicitação leva a marca "not sent" (não enviada) até lá.

Sua resposta à pergunta sobre o destinatário na publicação decide para onde as solicitações vão: uma menção à pessoa que você indicou no item de trabalho, ou uma issue existente que você mantém para isso. Uma menção ou uma atribuição chama a atenção. Ela não garante a entrega de e-mail nem uma confirmação de leitura. A entrega, a sua decisão e a atualização concluída são três estados separados.

Cada solicitação mantém uma destinação na conversa da issue:

| Destinação | Significado |
| --- | --- |
| `pending` | Levantada e ainda não decidida. |
| `accepted` | Você concordou. A decisão e a atualização resultante ficam vinculadas quando existem. |
| `declined` | Você decidiu contra. O motivo fica junto com a solicitação. |
| `deferred` | Você decidiu esperar. A consequência que você aceitou e o trabalho afetado continuam visíveis. |

Os comentários das pessoas ficam como foram escritos. Nada encerra uma solicitação em silêncio. Quando você retoma o planejamento ou uma atualização, o agente lê as solicitações em aberto se você autorizou a leitura do projeto. Se não conseguir lê-las, ele avisa. Essa mensagem significa que a skill de publicação ainda não leu os itens de trabalho: diga "Put the plan on GitHub." ou peça ao agente que leia primeiro as solicitações dos engenheiros. A skill de publicação lista as solicitações dos engenheiros em aberto, uma linha cada, e registra sua decisão na issue, então você responde no chat, por exemplo "Accept the request on WI-08." (aceite a solicitação no WI-08), e a resposta fica guardada com a solicitação. Só a sua decisão conta: uma destinação escrita pela pessoa que você indicou para as menções, ou pela conta com que você publica, é registrada. Uma escrita por qualquer outra pessoa aparece como não verificada e deixa a solicitação como estava.

A solicitação de um engenheiro não muda uma obrigação de origem. Uma nota de implementação registrada também não. Só uma atualização liberada muda. Uma correção na fonte precisa da decisão do autor dela, e o agente nunca diz que o seu documento original foi corrigido quando só uma solicitação foi redigida. O agente redige essa solicitação na revisão, marcada "Nothing has been sent." (nada foi enviado), e você mesmo a envia ao autor.

### Retome a atualização do projeto

Se uma atualização parou, diga:

> Resume the project update.

(Retome a atualização do projeto.) Se você não lembra se uma atualização parou, pergunte "What's next?" ou "Is this project up to date?". O agente encontra a proposta salva ou a publicação inacabada e continua a partir do que está verificado. Primeiro ele conta em que ponto as coisas estão. Ele só pergunta quando resta mais de uma escolha relevante. Antes de gravar qualquer coisa, ele verifica de novo as fontes e os rascunhos, porque uma entrada que mudou durante a revisão precisa de uma nova avaliação. [Recupere um plano ou uma publicação](recovery.md#retomar-uma-atualização-do-projeto) lista os estados em que uma atualização pode parar.

### Quando a atualização termina

O agente informa cada estado separadamente e não diz "atualizado" enquanto uma etapa obrigatória estiver pendente. Estes são os seis estados, com os valores que cada um pode ter. [Recupere um plano ou uma publicação](recovery.md#em-que-pé-uma-atualização-do-projeto-pode-estar) explica o que cada um significa.

- Reconciliação dos rascunhos: aceita, ou ainda não aceita.
- Liberação: aprovada, ou ainda não aprovada.
- Atualização do repositório de engenharia: pendente, ou disponível.
- Atualizações das issues: pendentes, ou verificadas.
- Atualizações do quadro: pendentes, ou verificadas.
- Ação dos engenheiros: necessária, com os itens de trabalho, ou nenhuma. Quem age são os engenheiros desses itens, não você.

O carrydown não notifica os engenheiros. Nada é enviado a eles. O GitHub pode notificar quem acompanha uma issue atualizada, o que não é uma garantia de entrega. Depois que a liberação é publicada, a próxima execução da verificação de um item de trabalho por um engenheiro mostra o delta aprovado: quais arquivos e trechos mudaram desde a última verificação dele. Um engenheiro que não faz pull ou não executa a verificação continua com o material anterior, então avise a equipe quando o momento for importante.

Quando um item de trabalho tem uma atualização aprovada, o engenheiro vê um aviso como: **Action required: WI-03 has an approved update.** Delegated approval behavior and one acceptance criterion changed. Review the update and reassess your implementation plan before continuing. (Ação necessária: o WI-03 tem uma atualização aprovada. O comportamento da aprovação delegada e um critério de aceitação mudaram. Revise a atualização e reavalie seu plano de implementação antes de continuar.)

O agente não afirma que todos os engenheiros receberam ou entenderam a atualização. Um checkout offline e uma conversa em andamento podem manter material anterior. A verificação do engenheiro compara a especificação, o contexto aprovado dela, o README e os arquivos da skill com um único recibo ativo, e valida as notas de decisão que o projeto permite.

Primeiro você aceita a atualização dos rascunhos. A skill de publicação existente cuida então da liberação, da aprovação da divulgação, da permissão de gravação no GitHub, do commit e do push exatos, das atualizações das issues e do quadro e das verificações que vêm depois. Sua aprovação anterior só vale dentro do mesmo escopo, sem mudanças. A liberação anterior continua ativa enquanto você revisa, a menos que você a retire separadamente.

## Atualize o plano

Abra o mesmo projeto no seu agente de programação e descreva o que mudou. Revise os itens e as datas afetados antes de publicar outra atualização. Para uma fonte alterada ou a correção de um engenheiro, use [quando o projeto muda](#quando-o-projeto-muda). Para uma mudança de pessoas, datas ou dependências, você pode usar estes prompts.

### Mude pessoas, datas ou dependências

> Update the plan for these changes. Show me the effects on each person's load, the critical path and the checkpoints. Refresh the specification headers and run the checker. Show me the differences before changing GitHub.

(Atualize o plano com estas mudanças. Mostre os efeitos na carga de cada pessoa, no caminho crítico e nos pontos de verificação. Atualize os cabeçalhos das especificações e rode o verificador. Mostre as diferenças antes de mudar o GitHub.) Informe os nomes, a disponibilidade, as datas ou as dependências que mudaram. O agente atualiza seu plano de trabalho para os ids, as trilhas e as datas (`docs/spec/plan.yaml` antes da primeira liberação, `drafts/plan.yaml` no espaço de trabalho privado depois dela) e o arquivo de equipe privado para os dados pessoais. Ele atualiza os cabeçalhos das especificações afetadas e verifica os arquivos. Leia o cronograma revisado e só o aprove quando ele fizer sentido. Uma mudança depois da aprovação precisa de uma nova liberação antes de chegar aos engenheiros ou ao GitHub.

### Mude o documento de origem

> This changed: the source document has a new version at [path]. Render it again, identify the affected specifications and update the plan with me. Run the checker before we publish anything.

(Isto mudou: o documento de origem tem uma nova versão em [caminho]. Renderize-o de novo, identifique as especificações afetadas e atualize o plano comigo. Rode o verificador antes de publicarmos qualquer coisa.) Edite o documento de origem, não a cópia renderizada. O verificador aponta citações a seções que não existem mais; revise também o conteúdo afetado com o agente. Um número de seção válido, sozinho, não prova que uma especificação ainda corresponde ao documento revisado. O carrydown registra a versão de cada fonte e uma impressão digital do seu conteúdo. Depois que você renderiza a nova versão, a prévia do agente cita os itens de trabalho cujo contexto aprovado mudaria, e a liberação antiga continua valendo até você aprovar uma nova. O carrydown não enxerga uma mudança nas permissões de um documento no seu próprio sistema de documentos, então verifique isso você mesmo sempre que mudar quem pode ler uma fonte.

### Aprove de novo ou retire uma liberação

> Show me what changed since the active release, then prepare a new request.

(Mostre o que mudou desde a liberação ativa e depois prepare uma nova solicitação.) Uma nova solicitação substitui a ativa em uma única etapa revisada. Você também pode aprovar de novo o mesmo conteúdo, por exemplo para outro público. Isso cria uma nova solicitação e deixa cada aprovação anterior e o histórico dela como estavam. Para interromper uma liberação, retire-a com um código de motivo. A retirada também é uma mudança de estado revisada, e a exportação só de recibo a publica sem permitir que nenhum conteúdo seja publicado. Veja [os comandos de liberação do responsável](organization-setup.md#etapa-7-os-comandos-de-liberação-do-responsável).

### Publique uma atualização aprovada

> Show me a dry run to bring GitHub up to date with this approved plan. Include the existing issue bodies that need updating.

(Mostre uma simulação para atualizar o GitHub com este plano aprovado. Inclua o corpo das issues existentes que precisam de atualização.) Libere a atualização primeiro. O agente faz o commit e o push dela depois do seu sim, como na etapa do GitHub. Os scripts de sincronização encontram as issues existentes, adicionam os itens novos e deixam o corpo das issues existentes sem mudanças, a menos que uma atualização seja pedida. Peça ao agente que mostre quais corpos ele reescreveria. Aprove as atualizações das issues e do quadro depois das prévias. A sincronização comum não apaga issues nem muda o título delas. Depois de uma revisão em segunda passagem, o agente pode mostrar a prévia e reparar, em uma etapa de reparo separada, os títulos gerados, a atribuição do responsável pelo plano, os rótulos de trilha e os vínculos com as issues pai, usando o plano salvo antes do reparo. Mudanças de título feitas por pessoas e trabalho retirado exigem a sua decisão. Leia o [procedimento de reparo do plano publicado](../../../skills/carrydown-plan-to-github/references/plan-review-repair.md) antes de aplicá-lo.

Se as especificações ou as convenções de engenharia mudaram, a liberação regenera a skill dos engenheiros junto com os outros arquivos aprovados, então não há uma etapa separada. Os engenheiros cuja cópia instalada não acompanha o checkout a instalam de novo, como diz o README dos engenheiros.

## Se algo der errado

- **O agente não reconhece uma etapa.** Diga explicitamente o nome da skill: "Use the carrydown-ground-truth skill" para o planejamento, ou "Use the carrydown-plan-to-github skill" para a publicação. Depois descreva o que você quer fazer.
- **Um verificador informa achados.** Peça ao agente que explique cada achado e corrija o plano ou as especificações com você. Peça uma verificação sem erros antes de publicar.
- **Um comando de liberação é recusado.** A recusa é um código de motivo fixo, como `not-approved`, `working-copy-differs`, `approval-scope-mismatch`, `withdrawn`, `superseded`, `expired`, `mixed-release` ou `staging-access-not-verified`. Peça ao agente que diga o que o código significa e o que você pode fazer. Nenhum deles tem um atalho para contorná-lo. Não procure um: não edite um arquivo em `docs/context/` ou `docs/release/`, não regenere arquivos aprovados para eliminar uma divergência e não peça que uma aprovação seja forçada. Prepare uma nova solicitação.
- **Uma etapa de publicação é recusada.** Peça ao agente que explique a verificação do token ou da permissão. Confirme o repositório, o proprietário do quadro e qualquer autorização de login único. Não cole um token no chat.
- **Uma execução de publicação para no meio.** Peça ao agente que examine o que existe e mostre outra simulação. Uma nova execução encontra as issues existentes e repara os vínculos que faltam. Revise a prévia antes de aprová-la.
- **Uma atualização parou no meio.** Diga "Resume the project update." Uma falha não é permissão para reiniciar, forçar uma aprovação, tentar de novo às cegas ou remover trabalho feito por pessoas. [Recupere um plano ou uma publicação](recovery.md#retomar-uma-atualização-do-projeto) explica cada estado.
- **Você quer refazer o rascunho.** Peça ao agente que mostre as mudanças propostas e preserve o trabalho revisado antes de substituir arquivos.

Para problemas de instalação, use o [guia de solução de problemas](troubleshooting.md#instalação). O [método de planejamento](method.md) e o [guia de segurança](security.md) trazem contexto opcional.

## Glossário

- **Agent Skills.** Um formato aberto para empacotar instruções para um agente de programação como uma pasta com um arquivo `SKILL.md`.
- **Contexto aprovado.** Um arquivo por item de trabalho, `docs/context/<id>.md`, com o texto exato das seções de fonte que o item cita. Você o aprova para todos que podem ler o repositório.
- **Linha de base.** A liberação aprovada e a especificação de onde um engenheiro partiu. A verificação dos engenheiros a imprime.
- **Ponto de verificação.** Uma verificação de integração com data marcada entre as trilhas, listada em `checkpoints` no `plan.yaml`. Cada um executa uma verificação conjunta, e cada item de trabalho cita o ponto de verificação até o qual precisa estar pronto.
- **Caminho crítico.** A cadeia mais longa de itens que dependem uns dos outros, ao longo das datas planejadas. Ele define a data final do plano; o término mais cedo calculado só pelos tamanhos pode ser antes.
- **Demonstração.** Uma reunião no fim de uma unidade de trabalho em que os engenheiros mostram às partes interessadas o marco funcionando, com base em critérios escritos antes.
- **Destinação.** O resultado registrado para um trecho de fonte alterado ou para uma solicitação de engenheiro, como atualizado, nenhum impacto posterior, adiado ou pendente.
- **Simulação (dry run).** Uma prévia do que um comando faria. Ela não grava nada. O agente mostra a simulação e pergunta antes que a execução real grave qualquer coisa.
- **Épico.** Uma issue pai do GitHub que representa o projeto inteiro.
- **Critério de saída.** A frase única que precisa ser verdadeira para que uma unidade de trabalho conte como concluída.
- **Item externo.** Trabalho fora do plano, que pertence a quem está fora da equipe, como recrutar uma equipe piloto ou obter uma aprovação. Ele mantém um id, que fica como lacuna na numeração, e é listado em `external` no `plan.yaml`. Um item que depende dele leva uma nota "external input".
- **Fonte de verdade (ground truth).** O documento ou os documentos que o projeto precisa obedecer, como um documento de arquitetura, requisitos, regras e padrões.
- **Campo de iteração.** Um campo do GitHub Projects que agrupa os itens em blocos de tempo com datas de início e durações. Aqui ele se chama Work unit.
- **Verificação conjunta.** O teste que um ponto de verificação executa, escrito em uma frase no plano: o que as trilhas executam juntas para provar que as partes que construíram se encaixam, como um relatório que vai do formulário até o banco de dados.
- **Demonstração conjunta.** O que os engenheiros cujas trilhas se encontram mostram juntos no fim de um marco, uma demonstração dos itens concluídos funcionando como um só. O plano diz o que cada um deles mostra.
- **Tabela de carga.** Uma tabela de quanto trabalho cada pessoa tem em cada unidade de trabalho.
- **Página do plano.** A página de revisão que o agente escreve no seu espaço de trabalho privado a partir do plano, das especificações e do verificador. Você a abre no navegador e pede mudanças na conversa. Ela nunca entra no repositório.
- **Espaço de trabalho privado.** Uma pasta versionada na sua máquina, fora do projeto, que só o responsável acessa. Ela guarda o arquivo de equipe, os documentos restritos e suas renderizações, os rascunhos e todos os registros de liberação. O carrydown nunca a copia para lugar nenhum.
- **Proposta.** A comparação salva de uma atualização, guardada no seu espaço de trabalho privado, para que uma atualização interrompida possa ser retomada.
- **Recibo.** O pequeno arquivo público em `docs/release/` que cita uma liberação, o estado dela e a expiração.
- **Reconciliação.** A etapa em que seu agente compara as fontes revisadas ou a correção de um engenheiro com as fontes revisadas antes e com o trabalho atual, prepara correções focadas e mostra os conflitos para você decidir.
- **Liberação.** Um conteúdo aprovado, identificado pelo id da liberação, junto com uma decisão de permissão, identificada pelo id da solicitação.
- **Ponto de verificação das fontes.** Uma cópia privada das renderizações das fontes que você revisou, guardada no seu espaço de trabalho privado, com a qual a próxima mudança é comparada.
- **Repositório de staging.** Um repositório privado em que uma candidata à liberação é revisada e aprovada antes que qualquer coisa chegue ao repositório de engenharia. Só no caminho privado.
- **Subépico.** Uma issue para um marco, colocada sob o épico.
- **Sub-issue.** Uma issue colocada sob outra issue. Cada item de trabalho é uma sub-issue do seu subépico.
- **Repositório de ferramentas e inscrição.** O repositório protegido da organização que guarda o verificador independente e a lista de repositórios que usam o caminho privado. Só no caminho privado.
- **Trilha.** Uma frente de trabalho que um engenheiro assume, como back-end ou front-end. Cada item de trabalho pertence a uma trilha.
- **Unidade de trabalho.** Um bloco de tempo com duração própria e um critério de saída. Ela substitui o sprint de duração fixa.
- **Rascunhos de trabalho.** Sua cópia do plano e das especificações que uma atualização altera. O plano liberado é o que os engenheiros veem. Ele só muda com uma nova liberação.
- **YAML.** Um formato de texto simples para dados estruturados. O `plan.yaml` guarda o plano nesse formato.
