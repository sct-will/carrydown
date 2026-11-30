# carrydown

O carrydown é a implementação de referência de código aberto do [desenvolvimento com contexto transportado (carried-context development)](https://carriedcontext.dev). Seu agente de IA usa duas skills para criar, a partir dos documentos acordados do projeto e das restrições da equipe, um plano conectado, especificações, issues do GitHub e um quadro do projeto. Ele também gera uma skill específica do projeto para os agentes de programação dos seus engenheiros.

- **As decisões do projeto continuam conectadas entre as especificações.** O plano e as especificações usam as mesmas fontes acordadas. Dependências, interfaces compartilhadas e critérios de aceitação são revisados em conjunto, em busca de lacunas e conflitos.
- **As decisões e as fontes chegam a cada agente de programação.** A skill de projeto gerada orienta o agente de programação de cada engenheiro a ler a especificação aprovada, os trechos das fontes citados e as convenções do projeto antes de planejar o código.
- **Mantenha o repasse alinhado conforme o projeto muda.** Informe uma fonte alterada ou um problema em uma especificação. Seu agente propõe atualizações para o trabalho que pode ter sido afetado e mantém as correções dos engenheiros que ainda se aplicam. Você resolve os conflitos e aprova as atualizações antes da publicação.

[![Status da integração contínua](https://github.com/sct-will/carrydown/actions/workflows/ci.yml/badge.svg)](https://github.com/sct-will/carrydown/actions/workflows/ci.yml) [![Licença](https://img.shields.io/github/license/sct-will/carrydown?v=2)](../../../LICENSE) [![Agent Skills](https://img.shields.io/badge/Agent%20Skills-2%20skills-BC5A2E)](https://agentskills.io)

[Comece aqui](#comece-aqui) | [O que dizer ao seu agente, e quando](#o-que-dizer-ao-seu-agente-e-quando) | [Perguntas frequentes](https://carriedcontext.dev/faq/) | [Como funciona](#como-funciona) | [Explore o exemplo](#explore-o-exemplo) | [O que você recebe](#o-que-você-recebe) | [Governança de IA](#como-o-carrydown-apoia-a-governança-de-ia) | [Contribuição e licença](#contribuição-e-licença)

<br />

## Comece aqui

**Vai começar um plano novo?** Siga [Instale o carrydown e comece seu primeiro plano](setup.md), o único lugar onde você instala as skills e começa. O guia cobre a preparação do computador, a instalação e a primeira conversa com o seu agente. Para ver o que as skills produzem antes de instalar, leia [o passo a passo do exemplo](https://carriedcontext.dev/sample/). Se você já instalou as skills, use o atalho no início desse guia. O agente faz uma pergunta extra antes de começar: se todos que podem ler o repositório podem ver todos os seus documentos e as suas anotações sobre a equipe. A maioria das equipes responde sim, e nada mais muda. Se alguns documentos forem confidenciais, leia primeiro [quem pode ver seus documentos](setup.md#antes-de-adicionar-documentos-quem-pode-vê-los).

**Requisitos.** Um agente de programação compatível com Agent Skills e, para o instalador padrão, o Node.js 22.20 ou posterior, que também usa o Git. Sem o Node.js, use a [instalação manual](install-options.md#instalação-manual-sem-nodejs). As skills também precisam do Python 3.9 ou mais recente e do Git. Elas verificam os dois ao iniciar e se oferecem para instalar o Python depois do seu sim. O [guia de instalação](setup.md#antes-de-tudo-python) mostra as etapas manuais do Python para macOS, Windows e Linux. Para publicar, você precisa de um repositório do GitHub em que possa gravar, de permissão para criar issues e Projects e de um token no momento da publicação; o planejamento local não precisa de nada disso.

**Três termos que você encontra primeiro.** A fonte de verdade (ground truth) é o conjunto de documentos que o seu projeto precisa obedecer; uma skill é uma pasta de instruções que o seu agente de programação carrega; e uma simulação (dry run) mostra o que um comando faria, sem gravar nada. O [glossário](plan-owner-guide.md#glossário) explica os demais.

**Tem um plano para revisar ou publicar?** Continue em [Revise e publique seu plano](plan-owner-guide.md).

**O projeto mudou depois do planejamento?** Leia [quando o projeto muda](#quando-o-projeto-muda) e diga o que mudou.

**Algo não está funcionando?** Leia a [solução de problemas](troubleshooting.md): instalação, formatos de fonte, permissões do GitHub, publicação e atualizações.

<br />

## O que dizer ao seu agente, e quando

Use as frases abaixo para começar o planejamento, publicar o trabalho aprovado, informar uma mudança ou iniciar um item de trabalho. Seu agente conduz você pelas etapas, pede suas decisões e aprovações e diz o que fazer em seguida.

**Responsável pelo plano**

| O que você quer fazer | O que dizer |
| --- | --- |
| Começar um plano novo | "Set up a project plan from these documents." (monte um plano de projeto a partir destes documentos) |
| Publicar um plano ou uma atualização aprovados | "Put the plan on GitHub." (publique o plano no GitHub) |
| Atualizar um plano existente do carrydown | "This changed: [describe the change or provide revised documents]." (isto mudou: descreva a mudança ou forneça os documentos revisados) |

**Engenheiros**

| O que você quer fazer | O que dizer |
| --- | --- |
| Iniciar um item de trabalho | "Work on WI-03." (trabalhe no WI-03) |
| Informar um problema em uma especificação | "This specification seems wrong because [explanation]." (esta especificação parece errada porque: explicação) |

Quando você informa um problema em uma especificação, seu agente redige uma solicitação para você revisar e publicar.

<br />

## Como funciona

![Quatro etapas. Primeira: seus documentos e as restrições da equipe. Segunda: seu agente de IA redige o plano conectado e as especificações. Terceira: você revisa o plano e as especificações e depois aprova a publicação. Quarta: o agente de programação de cada engenheiro verifica e lê o seu repasse aprovado: a especificação, os trechos aprovados das fontes e as convenções do projeto. Uma linha âmbar leva os trechos aprovados das fontes do rascunho, passando pela sua aprovação, até o agente de programação. Cada engenheiro instala a skill gerada uma vez e depois pede ao seu agente que inicie um item de trabalho. Uma seta de retorno indica que você deve contar ao seu agente de planejamento o que mudou e revisar as atualizações propostas antes da publicação. Seus documentos podem ficar onde estão, e você aprova quais trechos das fontes chegam aos engenheiros.](../../images/handoff.png)

*Seu agente redige, você aprova, e cada agente de programação começa pelo seu repasse aprovado.*

1. **Planeje para a sua equipe.** Diga ao agente onde está a fonte de verdade. Ela pode incluir arquivos Word, Markdown, texto simples, PDF e imagem com arquitetura, requisitos, regras de governança, padrões de desenvolvimento e contexto da empresa. O agente faz o inventário dos arquivos e cria renderizações em Markdown que podem ser revisadas. Ele informa os arquivos que não consegue ler e continua com as fontes que consegue processar. Coloque primeiro as fontes de maior precedência quando elas puderem entrar em conflito. Se você souber o tamanho da equipe e a duração prevista do projeto, inclua essas informações. Você também pode informar as habilidades e o trabalho preferido de cada engenheiro. O agente usa essas informações para propor as trilhas e as atribuições mais adequadas, explica as concessões e volta à abordagem padrão de atribuição quando a informação falta ou não está clara. Quando os dados da equipe estão ausentes ou pouco claros, o planejamento continua com as regras padrão de capacidade, dependências e troca de contexto. A skill `carrydown-ground-truth` entrevista você e depois redige um plano e uma especificação por item de trabalho, de acordo com as suas restrições. Cada engenheiro tem uma trilha, ou linha de trabalho. Cada marco termina com uma demonstração integrada. Nomes, habilidades, folgas e alocação ficam em um arquivo privado na sua máquina, não no plano. Os documentos confidenciais podem ficar fora do projeto: a primeira pergunta do agente decide se a redação acontece no repositório ou em um espaço de trabalho privado.
2. **Questione, corrija e aprove.** Depois das verificações normais, o agente faz uma passagem adversarial separada sobre o plano e as especificações completos. Ele procura escopo ausente, conflitos de recursos, erros de dependência e sequências melhores. Revise as tabelas de cobertura e de risco em `docs/spec/plan-review.md` e depois deixe o agente aplicar as correções que você aceitar. Você decide os responsáveis, as datas, o escopo e a ordem.
3. **Publique no GitHub.** Diga "Put the plan on GitHub." (publique o plano no GitHub). A skill `carrydown-plan-to-github` mostra uma prévia curta do que será compartilhado, com quem e onde, e pergunta em uma única solicitação se essas saídas podem ser compartilhadas e se ela pode criar os itens no GitHub. Em seguida, ela grava os arquivos aprovados, um pequeno recibo e a skill dos engenheiros, e faz o commit e o push deles depois de um sim separado seu. Depois das simulações, ela cria um épico principal para o plano, um subépico para cada marco, uma issue com link para a especificação de cada item de trabalho e o quadro.
4. **Inicie um item de trabalho.** Cada engenheiro instala a skill gerada uma vez e depois indica o identificador do item de trabalho, por exemplo, "Work on [work item ID]" (trabalhe no item indicado). A skill verifica se o contexto aprovado do item está íntegro e atualizado. Em seguida, o agente lê a especificação, o contexto aprovado e as convenções do projeto antes de planejar o código. O contexto aprovado contém o texto exato das seções das fontes que o item cita, e nada mais dos seus documentos. Todos que leem o repositório podem lê-lo, então só entra nele texto aprovado para todas essas pessoas. A skill gerada recebe o nome do projeto.
5. **Atualize quando o projeto mudar.** Diga "This changed: [describe the change or provide revised documents]." (isto mudou: descreva a mudança ou forneça os documentos revisados). A skill `carrydown-ground-truth` compara a mudança com as fontes revisadas e com o trabalho atual, e o responsável pelo plano aprova a atualização. A skill `carrydown-plan-to-github` então leva a atualização ao repasse para a engenharia.

<br />

## Quando o projeto muda

Abra seu agente na pasta do projeto existente e diga:

> **“This changed: [describe the change or give the revised document’s path].”**

(Isto mudou: descreva a mudança ou informe o caminho do documento revisado.)

Seus documentos podem ficar onde estão. O agente identifica o trabalho que pode ter sido afetado, preserva as correções dos engenheiros que ainda se aplicam e traz os conflitos para você decidir. Revisem juntos as atualizações propostas e aprove o que deve mudar.

Quando estiver pronto para publicar, diga:

> **“Put the plan on GitHub.”**

O agente mostra uma prévia do que será compartilhado e pede sua aprovação antes de publicar.

Os engenheiros veem as atualizações depois de baixar os arquivos publicados com pull e de o agente deles executar a verificação do item de trabalho. Avise a equipe quando uma mudança afetar um trabalho já em andamento.

O [guia do responsável pelo plano](plan-owner-guide.md#quando-o-projeto-muda) explica a revisão. Para uma atualização interrompida, consulte a [recuperação](recovery.md#retomar-uma-atualização-do-projeto).

<br />

## Explore o exemplo

[O passo a passo do exemplo](https://carriedcontext.dev/sample/) mostra o que um agente de IA gerou com o carrydown para um projeto fictício de aprovação de despesas: seis artefatos, do plano ao quadro do projeto, e uma mudança acompanhada ao longo do projeto. Cada artefato tem link para o arquivo real. Tudo o que as duas skills produziram está público em [carrydown-sample](https://github.com/sct-will/carrydown-sample).

<br />

## O que você recebe

Seu agente de IA gera estes artefatos com as skills do carrydown. O plano registra cada fonte em ordem de precedência. Cada item de trabalho pode citar seções de uma ou mais fontes, com datas e capacidade verificadas em relação à equipe indicada.

- **Um plano** que você revisa como uma página no navegador: marcos, trilhas, responsáveis e datas ajustados às suas pessoas e ao seu prazo, com uma tabela de carga, um caminho crítico e uma justificativa escrita para cada marco. Habilidades e preferências de trabalho opcionais orientam atribuições explicáveis e bem ajustadas, sem se tornarem pré-requisitos. O agente grava a página do plano no seu espaço de trabalho privado, a partir dos mesmos dados que as verificações usam, e a atualiza depois de cada mudança; você pede alterações na conversa. O plano que recebe commit, `docs/spec/plan.yaml`, contém apenas ids e trilhas. Nomes, habilidades, folgas e alocação ficam em um arquivo privado na sua máquina, e a tabela de carga e as verificações de datas rodam ali.
- **Uma especificação por item de trabalho**, a menor parte do trabalho que um engenheiro consegue terminar e mostrar, citando as seções de onde vem e verificada em relação ao plano por um script que também roda na integração contínua (verificações automáticas em cada pull request). As verificações passam em um clone limpo, sem espaço de trabalho privado e sem os documentos originais.
- **Um contexto aprovado por item de trabalho** em `docs/context/`: o texto exato das seções das fontes que o item cita, as decisões que resolvem conflitos entre elas e para que o texto pode ser usado. Você aprova esse texto para todos que podem ler o repositório, e ele é a única parte dos seus documentos que chega aos agentes dos engenheiros.
- **Um recibo de liberação** em `docs/release/`: um pequeno arquivo público que identifica a liberação aprovada, o estado e a validade dela, para que as verificações e a skill dos engenheiros possam encontrá-la.
- **Um relatório de revisão em segunda passagem**, com cobertura das fontes, evidências, raciocínio e riscos, além das suas decisões e das verificações das correções aceitas. O agente questiona como o plano vai funcionar para cada engenheiro, além das verificações de consistência do script.
- **Issues do GitHub**, uma por item de trabalho, sob um subépico por marco, cada uma dizendo ao agente do engenheiro o que ler.
- **Um quadro do GitHub Projects** com unidades de trabalho, trilhas, datas e pontos de verificação preenchidos.
- **A skill dos engenheiros**, gerada a partir das suas especificações e com commit no seu repositório, para que "Work on [work item ID]" diga ao agente de programação que verifique e leia a especificação e o contexto aprovado desse item antes de mexer no código.

<details>
<summary>Onde os arquivos ficam no seu projeto</summary>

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

Seu espaço de trabalho privado não fica no projeto. Ele fica em `~/.carrydown/workspaces/<slug>/` e guarda o arquivo de equipe, os originais e as renderizações dos documentos restritos, e todos os rascunhos, snapshots e registros de aprovação. Um ponteiro para ele, `.carrydown/local.yaml`, é o único vestígio no projeto, e o git o ignora.

</details>

[Leia o método de planejamento](method.md) para conhecer as regras por trás dos marcos, trilhas, capacidade e pontos de verificação.

<br />

## Como o carrydown apoia a governança de IA?

Você pode entregar ao agente regras de governança, padrões de engenharia e contexto específico da empresa junto com o documento técnico. Word, markdown e texto simples são renderizados diretamente. O agente pode fazer extrações revisadas em markdown de arquivos PDF e de imagem legíveis, entre outros. O plano registra a versão e a precedência de cada fonte, e cada item de trabalho registra referências de seção específicas de cada fonte. O verificador valida essas referências em relação ao documento renderizado enquanto você redige, e em relação ao contexto aprovado do item em um clone limpo. A skill gerada para os engenheiros verifica esse contexto e aponta o agente de programação para ele, de modo que o agente lê as regras aplicáveis antes de planejar o código.

Isso torna o contexto organizacional parte do repasse comum para a engenharia. Uma empresa pode codificar regras de segurança, privacidade, acessibilidade, tratamento de dados, padrões aprovados ou evidências de revisão em documentos de origem mantidos, e depois rastrear cada regra aplicável até as especificações, as issues e o editor com agente. Você revisa os rascunhos e aprova exatamente o que é compartilhado, com quem e onde, depois de ver uma prévia e uma simulação. O plano, as especificações, as versões das fontes e as decisões registradas ficam no seu repositório para revisão conforme o projeto muda.

As verificações automáticas validam a consistência com o plano e se as seções citadas existem. A revisão do agente em segunda passagem examina se o trabalho concluído cobre as fontes e cabe nas restrições da equipe, e registra as evidências e os riscos para a sua decisão. A revisão do agente pode deixar passar problemas. Sua equipe continua julgando se a interpretação e o trabalho resultante atendem aos requisitos da sua organização.

Alguns documentos não são para todos que podem ler o repositório do projeto. O carrydown pode mantê-los em um espaço de trabalho privado e compartilhar apenas as seções que você aprovar. Ele não consegue esconder texto de um colega que pode ler o repositório, e não consegue recolher um texto que já foi entregue. Para saber o que o carrydown protege e o que não protege, leia as [perguntas de segurança corporativa](enterprise-security.md).

<br />

## Contribuição e licença

O [CONTRIBUTING.md](../../../CONTRIBUTING.md) mostra como executar os scripts e as verificações você mesmo, sob o [código de conduta](../../../CODE_OF_CONDUCT.md); o [SECURITY.md](../../../SECURITY.md) trata de relatos privados. Tudo neste repositório está licenciado sob a [Apache 2.0](../../../LICENSE). Leitura opcional: [solução de problemas](troubleshooting.md), [perguntas de segurança corporativa](enterprise-security.md) ao lado do [guia de segurança](security.md), [registro de alterações](../../../CHANGELOG.md).

Se o carrydown ajudou você, dê uma estrela ao repositório para que o próximo responsável pelo plano o encontre. Se encontrar algum bug, abra uma [issue](https://github.com/sct-will/carrydown/issues).
