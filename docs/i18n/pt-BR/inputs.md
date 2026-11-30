# Lista de verificação das entradas

Esta lista de verificação opcional ajuda você a se preparar para a entrevista de planejamento. A skill de fonte de verdade (ground truth) entrevista você para obter essas entradas. Você pode prepará-las antes ou responder conforme ela pergunta. Use os padrões ou marque os detalhes ainda não decididos como "decide later" (decidir depois).

## Três entradas

0. **Quem pode ver os documentos.** Obrigatório, e perguntado primeiro. Uma pergunta: "Can everyone who can read this repository see all of these documents and your staffing notes?" (todos que podem ler este repositório podem ver todos estes documentos e as suas anotações sobre a equipe?). Consulte a [seção 0](#0-quem-pode-ver-os-documentos) abaixo.
1. **A fonte de verdade.** Obrigatório. Mantenha um ou mais arquivos de origem onde você os guarda hoje e informe ao agente os caminhos deles. Não é preciso copiá-los para o projeto. Word, Markdown e texto simples são renderizados diretamente. O agente pode inspecionar arquivos PDF e de imagem legíveis, entre outros, e criar renderizações em Markdown revisadas. Ele informa os arquivos ilegíveis e continua quando pelo menos uma das fontes pretendidas pode ser processada.
2. **As restrições do seu projeto.** Opcional, em qualquer combinação: as pessoas, cada uma com uma trilha, um percentual de alocação, uma data de início e folgas, e a meta, uma data ou um número de semanas de trabalho, além das pausas como intervalos de datas. Você também pode informar as habilidades e as preferências de trabalho dos engenheiros. O agente faz uma pergunta: "What constraints do you have? The people, the target date or weeks, both, or neither for now." (quais restrições você tem? as pessoas, a data meta ou as semanas, as duas coisas ou nenhuma por enquanto).

O percentual de alocação é a parcela do tempo de trabalho de uma pessoa dedicada a este plano. O agente supõe 100 por cento para todos e pede uma vez que você confirme: "I will assume everyone is allocated full time to this plan. Is that right, or should any of them be lower?" (vou supor que todos estão alocados em tempo integral a este plano; está certo, ou alguém deve ter menos?). Se alguém trabalha no plano três dias em cinco, diga 60.

A regra: informe as duas coisas e o plano se ajusta a elas. Informe uma e o agente deduz a outra. Não informe nenhuma e ele propõe um padrão e pergunta. Há quatro modos.

- **Ajustar.** Pessoas e meta informadas. O plano se ajusta a elas, e o verificador aponta excesso de capacidade e metas não cumpridas.
- **Deduzir a data.** Pessoas informadas, sem meta. A data de término do plano é o fim do caminho crítico. Ela é gravada em `plan.yaml` como `target: {date: ..., derived: true}`.
- **Deduzir a capacidade.** Meta informada, sem pessoas. O agente propõe trilhas e um número de pessoas a 100 por cento que cumpre a data, como entradas em `people` com `derived: true` e nomes provisórios como "Engineer 1". Substitua-os por pessoas reais.
- **Nenhuma informada.** Sem pessoas e sem meta. O agente propõe uma equipe padrão de duas trilhas, "Engineer 1" e "Engineer 2" a 100 por cento, e uma data deduzida, marca as duas coisas como deduzidas e pede que você confirme ou informe restrições reais.

Um exemplo completo do modo Deduzir a data, obtido executando o verificador no exemplo sem a meta, está em [derive-the-date.md](derive-the-date.md).

Cada item de trabalho recebe um tamanho, escrito como uma palavra e um número de dias, por exemplo "Small, about 2 days" ou "Medium, about 3 days". O agente propõe os tamanhos. O verificador lê o número depois de "about" para a tabela de carga, então mantenha esse formato se você mesmo editar `plan.yaml`.

No seu `plan.yaml` de trabalho, as entradas aparecem em `sources`, em ordem de precedência. Cada entrada registra um id, um nome de exibição, o arquivo original, o caminho renderizado, a versão, o status, o limite de cobertura, o uso e a classificação (`repo-readers`, `restricted` ou `public`), com os digests do original e da renderização. O plano que é liberado e recebe commit guarda apenas o id, o nome e a versão de cada fonte, de modo que um clone limpo não precisa nem do original nem da renderização. `project.ground_truth` é opcional e só existe para ferramentas mais antigas. Os itens de trabalho usam `source_refs` para citar seções de uma ou mais fontes. Trilhas e itens especializados podem registrar `skill_needs`. O bloco opcional `target` contém `date` ou `weeks`, ao lado da lista `breaks`.

A lista `people` em `plan.yaml` contém um id e uma trilha para cada pessoa, e nada mais. Tudo o que é pessoal vai para `people.yaml` no seu espaço de trabalho privado, com os mesmos ids: o nome, o login do GitHub, `allocation` (um número inteiro de 1 a 100, 100 se omitido), a data de início, as folgas e os campos opcionais `skills`, `preferences` e `assignment_rationale`. O agente grava esse arquivo para você.

Habilidades e preferências são apenas indicativas. Deixe-as de fora quando forem desconhecidas ou irrelevantes. O agente continua atribuindo o trabalho com as regras existentes de trilhas, capacidade, dependências, continuidade de tema e redução de repasses. Quando informadas, elas orientam uma proposta de melhor correspondência. Um contexto de equipe pouco claro ou incompleto nunca interrompe nem reprova o plano.

Duas outras coisas saem da conversa de planejamento, e vale a pena pensar nelas. Temas: as partes do sistema que cada trilha toca, em poucas palavras cada uma, como "web client" ou "export job". Cada item recebe um, para que o plano mantenha cada pessoa em uma parte por vez. Justificativa: por que cada marco contém os seus itens, o que os engenheiros mostram juntos na demonstração e por que os itens de cada trilha estão nessa ordem. O agente redige isso com você e grava em `plan.yaml` como `theme`, `rationale`, `joint_demonstration` e `order_rationale`. O verificador reprova um plano sem a justificativa.

As seções abaixo listam essas entradas e as entradas menores que a entrevista também pede.

## 0. Quem pode ver os documentos

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Todos que podem ler este repositório podem ver todos estes documentos e as suas anotações sobre a equipe? | Sim: uma equipe cujos documentos estão aprovados para todos com acesso ao repositório. Não: uma política de governança que só o responsável e dois revisores podem ler. | Perguntar. Não há padrão, e a resposta nunca é adivinhada. |
| Se não, quais documentos são restritos? | A política de governança da empresa. O documento de arquitetura é compartilhável. | Todos. |
| Se não, quem pode aprovar que um documento seja compartilhado com os leitores do repositório? | Dois logins do GitHub. | Você. Reúna logins, nunca endereços de e-mail. |
| Se não, as entradas brutas são mantidas depois de uma liberação? | Mantê-las no espaço de trabalho privado. | Mantidas no espaço de trabalho, nunca no repositório. Se você escolher a exclusão, a exportação apaga os arquivos da pasta `sources/` do espaço de trabalho depois da liberação e registra o que apagou. Cópias em outros lugares permanecem. |

A resposta escolhe o caminho:

| | Sim | Não |
| --- | --- | --- |
| Onde a redação acontece | No repositório, como antes. | No espaço de trabalho privado na sua máquina. |
| Onde os documentos podem ficar | Onde você os guarda, ou em uma pasta local `docs/source/` ignorada. | No seu sistema de documentos autorizado, ou no espaço de trabalho. Nunca copiados para a pasta do projeto. |
| Arquivos locais que não recebem commit | `.carrydown/local.yaml` (o ponteiro para o seu espaço de trabalho privado), `.carrydown/cache/` e `people.yaml`, todos ignorados pelo git. | Os mesmos. |
| O que você precisa além das duas skills | Nada. | As peças da organização descritas em [configuração da organização para redação privada](organization-setup.md) e um repositório privado de preparação. |
| Verificações antes de começar | Nenhuma. | O agente executa duas verificações, uma offline e outra no GitHub, e mostra para cada uma delas uma tabela curta com o que foi confirmado, o que não pode ser confirmado e o que está faltando. Um item ausente indica o seu código de motivo. |

Se um documento já estiver dentro do projeto, o agente avisa e não diz que ele é seguro. O agente lista os originais, as renderizações e os campos de equipe rastreados e informa se estão no histórico do git. Uma regra de ignorar mantém arquivos novos fora do git e não apaga o histórico. Consulte [as perguntas de segurança corporativa](enterprise-security.md).

## 1. Documentos da fonte de verdade

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Quais arquivos o projeto deve obedecer? | Um documento de arquitetura em Word. Requisitos em Markdown. Regras de governança em PDF. Um padrão de desenvolvimento em texto simples. Um diagrama em PNG. | Pelo menos uma fonte legível. |
| Qual prevalece quando dois discordam? | Governança, depois o padrão, depois a arquitetura, depois os requisitos, depois as anotações. | Essa ordem. |
| Qual versão é final o bastante? | Versão 0.3, revisada em uma determinada data. | A mais recente. |
| As seções são numeradas? | Títulos como 3.2 e 4.1. | Numere-as. O agente pode sugerir uma numeração. |
| Todos os arquivos foram renderizados de forma confiável? | O PDF da política foi renderizado. Uma imagem de baixa resolução foi registrada como ilegível. | Revise as extrações e registre cada limite de cobertura. |

Informe os caminhos dos arquivos onde eles estão. Não copie um documento confidencial para a pasta do projeto e use uma pasta `docs/source/` ignorada se quiser uma cópia local. A renderização direta aceita `.docx`, `.md`, `.markdown` e `.txt` em UTF-8. O caminho de extração revisada pelo agente cobre PDF, imagens e outros formatos legíveis. As marcações de cabeçalho e rodapé, o texto oculto e as alterações controladas de um documento Word são mostrados a você antes que qualquer coisa seja renderizada em um arquivo que você vai compartilhar.

## 2. Pessoas e trilhas

Tudo o que você responde aqui é salvo em `people.yaml` no seu espaço de trabalho privado. O plano guarda apenas ids e trilhas.

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Quem faz o trabalho? | Dois engenheiros. | Se você não informar nem uma equipe nem uma meta, o agente propõe duas trilhas a 100 por cento e uma data deduzida e pede que você confirme. Com uma meta e sem equipe, ele deduz a capacidade. |
| Qual trilha pertence a cada um? | Workflow e Experience. | Uma trilha para cada. |
| Habilidades que devem influenciar a correspondência? | Serviços em Python, interfaces acessíveis, modelagem de banco de dados. | Opcional. Na ausência, usa a abordagem padrão de atribuição. |
| Preferências de trabalho que devem influenciar a correspondência? | Desenho de contratos, fluxos voltados ao usuário. | Orientação opcional e flexível. |
| Quais partes do sistema cada trilha toca? | Cliente web, worker de notificações, serviço de despesas, job de exportação. | Perguntar. Elas viram os temas. |
| Percentual de alocação? | 100, ou 60 para três dias em cinco. | 100 para todos. O agente pede uma vez que você confirme. |
| Datas de início e folgas? | Início em 2027-02-01. Folga em 2027-02-22. | A mesma data de início, sem folgas. |
| Quem dá consultoria e não é responsável por nenhum item? | Alguém da segurança, ou o autor de uma política. | Ninguém. |
| Os logins do GitHub deles, se tiverem de receber atribuições? | Deixe vazio para nenhum. | Vazio. |

## 3. A meta e as pausas

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Data meta ou número de semanas? (opcional) | 2027-04-23, ou 11 semanas de trabalho. | Perguntar. |
| Pausas? | Uma semana de evento externo da empresa, como intervalo de datas. | Nenhuma. |
| Unidade de trabalho mais longa? | Três semanas. | Três semanas. |
| Dia e duração da verificação de integração? O plano define a data de cada ponto de verificação. | Sextas-feiras, 30 minutos. | Sexta-feira, 30 minutos. |

## 4. Repositório e épico

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Qual repositório guarda as issues? | your-org/your-repo | Perguntar. |
| Já existe uma issue de épico principal? | Issue 262, ou nenhuma. | Nenhuma. O script pode criar uma. |
| Quais labels existem? | Quaisquer que você queira manter. | Ignorar. |
| Qual branch guarda a pasta das especificações? | main | main |

## 5. Agentes em uso

Quais editores com agentes os engenheiros usam? Qualquer editor ou agente de linha de comando que leia Agent Skills funciona. O guia de configuração contém a lista de instalação dos agentes. A skill dos engenheiros é instalada uma vez por engenheiro em cada agente.

## 6. Público da demonstração

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Quem são as partes interessadas, as pessoas responsáveis pelo resultado, que assistem às demonstrações e decidem se passam ou não? | O gerente de produto e o diretor de operações. | Perguntar. |
| Quanto tempo elas podem dedicar? | 45 minutos. | 45 minutos. |
| O que elas precisam ver para dizer que um marco está concluído? | "Um gestor aprova um relatório a partir da caixa de entrada." | Escreva com as palavras delas. |
| Quem apresenta cada demonstração? | Os engenheiros cujas trilhas se encontram no marco, juntos. | Isso. |

## 7. Trabalho fora do plano

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Que trabalho pertence a alguém de fora da equipe e fica fora do plano? | Recrutar equipes piloto. Aprovações. Revisão de segurança. Textos jurídicos. | Nenhum. |
| Quais itens de desenvolvimento esperam por esse trabalho? | O item do piloto espera pela equipe piloto. | Nenhum. |

## 8. Convenções de engenharia

| Pergunte a si mesmo | Exemplo | Padrão |
| --- | --- | --- |
| Comando de testes? | `npm test` | Perguntar. |
| Comando de lint? | `npm run lint` | Perguntar. |
| Feature flag? | `MY_FEATURE_ENABLED`, desligada por padrão. | Nenhuma. |
| Regras para segredos, logs ou dados pessoais? | Nenhum segredo nos logs. | As mesmas. |
| Tamanho de pull request ou regra de revisão? | Menos de 400 linhas alteradas. | Nenhuma. |

## Um formulário para copiar

```text
Can everyone who can read the repository see all the documents and the staffing notes (yes or no):
If no, restricted documents (default all), who may approve sharing (GitHub logins), keep raw inputs:
Ground truth files:
Wins on conflict:
Version:
People (name, track if fixed, percent allocation, start date, days off, GitHub login):
Optional skills and work preferences:
Parts of the system each track touches (themes):
Advisors:
Target date or weeks:
Breaks (date ranges):
Longest work unit:
Repository:
Epic number or none:
Agents in use:
Demonstration audience and length:
Who gives each demonstration:
What they must see:
Work owned outside the team and the items that wait for it:
Test command / lint command / feature flag:
Other rules for the definition of done:
```
