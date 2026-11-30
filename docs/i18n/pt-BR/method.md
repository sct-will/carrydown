# O método

Um agente de IA planeja o projeto em torno de pessoas reais, incluindo habilidades e preferências de trabalho opcionais, e depois leva a arquitetura a cada issue e ao agente de programação de cada engenheiro. São duas skills que você instala e uma skill gerada para seus engenheiros.

As skills do carrydown levam um conjunto acordado de fontes de verdade (ground truth) até um plano governado. O conjunto pode combinar documentos técnicos, requisitos, regras de governança, padrões e contexto da empresa, em vários formatos de arquivo. O plano tem uma especificação por item de trabalho, um conjunto de issues no GitHub, um quadro do projeto e a skill dos engenheiros, à qual cada issue aponta. Esta referência opcional explica as regras de planejamento e por que elas importam. O responsável pelo plano e os engenheiros tomam as decisões; as skills redigem e verificam os arquivos.

**Mantenha sua equipe alinhada à medida que o projeto muda.**

Diga ao seu agente o que mudou ou onde uma especificação parece errada. Ele identifica o trabalho que pode ser afetado, preserva as correções dos engenheiros e leva as atualizações aprovadas ao repasse para a engenharia.

A ideia é antiga na engenharia de sistemas, onde se chama desdobramento de requisitos (flow-down): um requisito no topo é rastreado até cada parte abaixo dele. As skills do carrydown aplicam a mesma ideia ao trabalho de software feito com agentes de programação. O contexto acordado segue uma única linha rastreável pelo plano, pelas especificações, pelas issues, pelo quadro e pelo agente.

## As cinco etapas

| Etapa | O que acontece | Quem decide | O que ela produz |
| --- | --- | --- | --- |
| 1. Gerar, com `carrydown-ground-truth` | O agente pergunta quem pode ver os documentos. Ele entrevista o responsável pelo plano sobre pessoas, tempo e datas, e guarda os dados pessoais em um arquivo privado. Ele redige o plano e uma especificação por item de trabalho. | O responsável pelo plano decide, o agente redige | As renderizações, o plano com a tabela de carga e o caminho crítico, mostrado ao responsável pelo plano como uma página do plano, e uma especificação por item de trabalho. |
| 2. Revisar | Depois das verificações comuns, o agente faz uma passagem adversarial separada sobre o conjunto completo. Ele registra cobertura, evidências, raciocínio e risco. O responsável pelo plano decide os reparos, e o agente aplica e verifica as mudanças aceitas. | Responsável pelo plano | Um relatório de revisão, os reparos aceitos e um plano que o responsável aprova, com 0 achados do verificador. |
| 3. Liberar | O agente mostra uma prévia de quatro perguntas, monta o conteúdo exato, e o responsável pelo plano o aprova para um público nomeado. Só os arquivos aprovados e um pequeno recibo chegam ao repositório. | Responsável pelo plano, em cada aprovação nomeada | Um contexto aprovado para cada item de trabalho, um recibo e os arquivos exportados para o repositório. |
| 4. Levar ao GitHub, com `carrydown-plan-to-github` | Depois de uma simulação (dry run) e do sim do responsável pelo plano, o agente cria as issues e o quadro a partir da liberação aprovada. Por último, gera a skill dos engenheiros. | Responsável pelo plano, depois de cada simulação | Issues, o quadro e a skill dos engenheiros, com a linha de instalação para enviar a cada engenheiro. |
| 5. Começar um item de trabalho | Cada engenheiro instala a skill dos engenheiros uma vez e informa o identificador do item de trabalho, por exemplo, "Work on [work item ID]" (trabalhe no item indicado). A skill verifica o contexto aprovado do item. O agente lê a especificação, o contexto aprovado e as convenções, e então planeja o código. | Os engenheiros demonstram, as partes interessadas decidem | Código, comentários de encerramento com evidências, comentários de ponto de verificação e uma nota de demonstração em cada subépico. |

As decisões de planejamento ficam com o responsável pelo plano. O agente redige, valida e preenche. Ele não decide quem faz o quê, quando, nem em que ordem.

As cinco etapas não formam uma linha de mão única. A etapa 1 também cobre mudanças depois da primeira liberação, como explica a próxima seção. Continuam sendo duas skills que você instala e uma skill gerada para seus engenheiros. A primeira skill agora cobre o planejamento inicial e as atualizações.

## Quando o projeto muda

Projetos mudam depois do planejamento. Um requisito é revisado, uma regra da empresa muda, ou um engenheiro descobre que uma especificação não se encaixa na implementação. A skill de fonte de verdade compara essa informação com as fontes revisadas e com o trabalho atual. Ela prepara correções focadas e mostra os conflitos ao responsável pelo plano. Depois da aprovação, a skill de publicação existente leva a atualização ao repasse para a engenharia.

As verificações do repositório avaliam o material que conseguem observar. Para fontes guardadas em outro lugar, forneça o material revisado. Uma integração configurada pode acrescentar observação automática mais tarde. As orientações para o responsável também pedem uma revisão quando a equipe toma decisões significativas.

O método chama esta etapa de reconciliação. Ela compara três versões do conteúdo derivado: o conteúdo aprovado anteriormente, da liberação existente; o conteúdo atual, incluindo qualquer correção de engenheiro; e o conteúdo proposto, que decorre da fonte revisada ou do esclarecimento aceito.

| Situação | O que acontece |
| --- | --- |
| O conteúdo atual não mudou desde a aprovação | O agente prepara um patch focado. |
| A edição de um engenheiro e a mudança na fonte combinam entre si | As duas são mantidas, e a revisão explica o resultado. |
| Elas entram em conflito | O responsável pelo plano vê o conflito e decide. Nada é sobrescrito antes. |
| A correção de um engenheiro expõe um defeito em uma fonte | O agente propõe uma correção para o responsável pela fonte. O carrydown não altera o documento original. |
| O histórico está incompleto | A revisão diz o que é incerto e pede a revisão de uma pessoa. |

**Toda mudança observada é contabilizada.** Cada trecho alterado de uma fonte recebe uma destinação: atualizar trabalho existente, acrescentar trabalho, avaliar trabalho concluído, sem impacto derivado com um motivo, adiar com a consequência aceita, ou não resolvido com a decisão que falta nomeada. Um trecho sem patch proposto não é, por isso, um trecho sem impacto. Um requisito removido não apaga uma issue nem reescreve o que foi concluído. O responsável pelo plano decide qualquer acompanhamento.

**O impacto é avaliado além das citações.** Uma regra alterada pode importar para um item que nunca a citou. O agente encontra os consumidores diretos pela citação e depois lê um índice compacto com uma linha para cada item de trabalho: escopo, critérios de aceitação, fontes, contratos compartilhados, dependências e decisões registradas, cada um resumido até um tamanho declarado. Ele nomeia os candidatos, lê as especificações completas deles e amplia a busca quando um trecho não sustenta a conclusão de que não há impacto. A categoria da fonte define a ordem da investigação, não se um item é examinado. Uma dependência de cronograma, sozinha, não torna um item consumidor de uma regra alterada. Uma passagem separada então revisa as mudanças originais em relação aos patches propostos e à alegada ausência de impacto. Scripts verificam a contabilização, e pessoas decidem o que uma mudança significa.

**As decisões dos engenheiros sobrevivem.** Quando um projeto permite que os engenheiros acrescentem entradas em "Decisions recorded" (decisões registradas), essas entradas são validadas em relação à especificação aprovada e alimentam a revisão. Uma entrada não pode, sozinha, mudar um contrato ou uma obrigação de aceitação. Isso exige a revisão do responsável pelo plano e uma atualização liberada. Um engenheiro que encontra um problema em uma especificação abre uma solicitação. Ela chega ao responsável pelo plano como uma menção ou uma issue atribuída e mantém uma única destinação: pendente, aceita, recusada ou adiada.

**O histórico das fontes fica privado.** O agente compara uma mudança com as versões das fontes que o responsável pelo plano revisou por último. Ele guarda essas versões no próprio histórico git do espaço de trabalho privado, e o fluxo nunca faz push delas nem as coloca em uma liberação. Renderizar uma nova versão de uma fonte não a torna a versão revisada. Se um ponto de verificação completo anterior não estiver disponível, o agente diz que a comparação está incompleta e pede ao responsável pelo plano que revise as fontes atuais.

**O que significa "atualizado".** Significa que, para as fontes que o agente conseguiu observar, cada mudança tem uma destinação registrada, o responsável pelo plano aprovou a atualização e cada etapa de publicação exigida foi verificada. Não significa que o agente viu fontes que não recebeu, que nenhum impacto passou despercebido, nem que todos os engenheiros receberam ou entenderam a atualização. Uma cópia local sem conexão e uma conversa de programação em andamento podem conter material anterior. Até que uma etapa de publicação seja verificada, o agente a informa como pendente e não diz "atualizado".

**Limites de observação.** Os scripts comparam o material no repositório e no espaço de trabalho privado. Eles não monitoram um sistema de documentos, e uma mudança em quem pode ler uma fonte fica fora do que conseguem ver. O responsável pelo plano fornece o material revisado, e o roteiro de revisão do marco pergunta se algo mudou. Verificações nas fronteiras de script, de item de trabalho e de pull request cobrem o trabalho que o próprio agente não executa. Uma skill que manda um agente executar uma verificação é só uma instrução até que a verificação rode.

O que o responsável pelo plano faz está no [guia do responsável pelo plano](plan-owner-guide.md#quando-o-projeto-muda). O que para no meio do caminho e como é retomado está em [recuperar um plano ou uma publicação](recovery.md#retomar-uma-atualização-do-projeto).

## Liberar o plano

Um plano são arquivos no Git que muitas pessoas podem ler, então o que sai das mãos do responsável pelo plano é um ato deliberado. A versão 1 trata disso em quatro ideias.

**Uma pergunta primeiro.** Antes de o agente renderizar um documento ou perguntar sobre pessoas, ele pergunta: todos que podem ler este repositório podem ver todos estes documentos e suas anotações sobre a equipe? A resposta escolhe a redação compartilhada no repositório ou a redação privada em um espaço de trabalho na máquina do responsável pelo plano. Nomes, habilidades, folgas e alocação são privados nas duas respostas. O plano guarda ids e trilhas, e as verificações que precisam dos dados pessoais rodam na máquina do responsável pelo plano.

**Conteúdo exato, uma decisão.** Uma liberação lista cada arquivo com seu digest. O digest dessa lista é o id da liberação, e ele nomeia conteúdo. A aprovação do responsável pelo plano é uma solicitação separada, com id próprio. Ela nomeia o conteúdo junto com o público, os destinos, os alvos exatos no GitHub, o uso permitido do texto e um prazo de validade. O mesmo conteúdo pode ter várias solicitações, e aprovar uma nunca aprova outra. Como a aprovação nomeia bytes, um byte, um destino ou um público alterado a invalida.

**Uma prévia antes de cada aprovação.** O responsável pelo plano vê o que será compartilhado, com quem, onde e o que continua privado, e depois o que mudou desde a última liberação e o que não está resolvido. No caminho privado, a aprovação é a revisão, pelo responsável pelo plano, da revisão final de um pull request em um repositório privado de preparação, aberto por um fluxo de trabalho confiável para que o responsável não seja o autor. Um verificador independente, no repositório de ferramentas da organização, confere os mesmos fatos de novo no pull request de engenharia. No caminho compartilhado, a aprovação é a própria confirmação do responsável pelo plano, registrada como não autenticada.

**Um ciclo de vida revisado.** Uma solicitação se torna ativa quando sua ativação é aprovada e incorporada (merge). Uma substituição supera a solicitação antiga e ativa a nova em uma única etapa revisada, e só uma solicitação fica ativa por vez. Uma retirada é outra etapa revisada. Cada etapa é registrada como um evento, e os recibos no repositório acompanham os eventos. Uma mudança em um plano, uma especificação ou uma fonte depois da aprovação inicia uma nova solicitação. Ela nunca edita uma antiga. A verificação dos engenheiros só vê uma substituição ou uma retirada depois que o recibo chega ao branch que eles buscam, e um texto já entregue não pode ser recolhido.

O que o responsável pelo plano faz em cada momento está no [guia do responsável pelo plano](plan-owner-guide.md#libere-o-que-os-engenheiros-vão-ver). O que os controles provam e o que não provam está nas [perguntas de segurança corporativa](enterprise-security.md).

## Revisão em segunda passagem pelo agente

A skill de fonte de verdade executa esta passagem depois que as especificações completas passam pelo verificador e antes da aprovação final do responsável. O roteiro dela fica em `templates/plan-review-prompt.md`, com um modelo de relatório ao lado. Cada skill instalada leva suas próprias cópias. As instruções detalhadas da revisão só são carregadas quando essa etapa começa.

![O plano e as especificações completos são revisados em relação à fonte de verdade e às restrições confirmadas. O agente questiona escopo, pessoas, datas, trilhas, marcos, dependências e repasses, e depois apresenta tabelas de cobertura e de achados sem alterar o plano. O responsável pelo plano aceita, rejeita ou adia os achados. O agente aplica os reparos aceitos, executa as verificações de novo e registra o risco restante.](../../images/second-pass-review.png)

A revisão usa a fonte de verdade real, as restrições confirmadas e os artefatos completos. Ela verifica a cobertura dos requisitos, as pessoas e a alocação, as trilhas dos engenheiros, as dependências, os marcos, a integração, as demonstrações e o risco de cronograma. Ela lê o trabalho de cada engenheiro semana a semana. O cálculo de término mais cedo do verificador não coloca em série os itens de um mesmo responsável, então o agente também considera demandas concorrentes dentro do tempo disponível. Entradas incertas e sequências diárias inferidas são registradas como limites.

O relatório em `docs/spec/plan-review.md` tem tabelas de cobertura, de achados e de reparos. Cada achado cita evidências e explica seu risco, sua confiança e a mudança proposta. O responsável pelo plano o aceita, rejeita ou adia. O agente aplica primeiro as mudanças aceitas nos arquivos canônicos, atualiza o conteúdo gerado e verifica o resultado. Um relatório sem achados ainda registra o que foi avaliado e o que não pôde ser verificado. A revisão pelo agente não prova que o plano está correto.

Para um plano publicado, a skill de publicação oferece a mesma revisão e um caminho de reparo separado. Ela preserva os identificadores das issues e as edições humanas, mostra uma prévia das mudanças externas e verifica as issues e os valores do quadro depois da aprovação. Os comandos de criação existentes, o formato do plano e o exemplo continuam válidos sem um relatório de revisão. Não há nova skill instalada nem serviço obrigatório.

## Antes da etapa 1: uma fonte de verdade que fica parada

Uma fonte de verdade é qualquer combinação de:

- um documento de arquitetura,
- requisitos,
- anotações de analistas de negócios,
- regras de governança corporativa,
- padrões de desenvolvimento,
- contexto específico da empresa, como regras de segurança, privacidade e acessibilidade,
- diagramas, capturas de tela e outras fontes visuais cujo significado afeta o trabalho.

Mantenha os arquivos onde sua organização os guarda e passe os caminhos ao agente. Pergunte quem pode vê-los antes de copiar qualquer um para um projeto. Word, Markdown e texto simples são renderizados diretamente. O agente pode extrair PDFs legíveis, imagens e outros formatos para renderizações em Markdown revisadas. Ele registra os arquivos ilegíveis como limites de cobertura e continua com as fontes legíveis. Ele só para quando nenhuma parte da fonte de verdade pretendida pode ser processada.

Enquanto você a escreve, verifique as afirmações sobre o mundo existente. Leia o código. Rode a suíte de testes. Sonde o serviço em produção. Meça. Tudo o que você não conseguir provar, marque como "verify at implementation" (verificar na implementação) em vez de afirmar. Depois faça passagens adversariais: peça ao agente, em um contexto novo, que encontre o que está faltando, errado ou contraditório, e incorpore os achados com uma entrada no changelog e, para escolhas de arquitetura, um registro de decisão.

As skills do carrydown não podem escrever seu documento por você. Elas podem ajudar a revisá-lo: a skill de fonte de verdade tem roteiros de entrevista e de revisão.

## A etapa 1 em mais detalhes: o plano

Unidades de trabalho são caixas de tempo de duração variável. Uma primeira fatia fina pode levar uma semana, e o núcleo pode levar três. Há intervalos entre elas. Não há vocabulário de sprint, nem story points, nem velocidade. Cada unidade de trabalho tem um critério de saída, e cada marco tem critérios de aceitação escritos antes de o trabalho começar.

Por que não sprints? Caixas de tempo de mesma duração forçam o trabalho a caber na caixa. As unidades de trabalho têm a duração de que o trabalho precisa. O verificador rejeita o vocabulário de sprint, story point e velocidade, a menos que você configure de outra forma.

Os itens são as menores partes que um engenheiro consegue terminar, mostrar e fechar, geralmente de dois a cinco dias. Cada um tem um responsável em uma trilha, uma data de conclusão, dependências, um tamanho e as seções da fonte de verdade que cita. A tabela de carga mostra itens e dias por pessoa em cada unidade de trabalho. O caminho crítico mostra a cadeia de dependências mais longa.

Itens que dependem de trabalho de responsabilidade de fora da equipe (uma equipe piloto, uma aprovação, uma revisão) levam uma nota "external input" (entrada externa). Esse trabalho é um item externo: o plano não o agenda, e ele deixa uma lacuna na numeração.

## Rigor no planejamento

Uma lista de tarefas gerada e um plano parecem iguais em um quadro. O que os separa é o raciocínio, então o plano o registra por escrito. Estas onze regras foram elaboradas à mão com uma equipe real. A skill de fonte de verdade redige seguindo-as, e a revisão de planejamento do verificador lê o plano à luz delas.

1. Um marco é a fatia vertical mais fina que prova uma capacidade visível ao usuário de ponta a ponta, com nome dado pelo que o usuário consegue fazer depois dele. O primeiro prova o caminho inteiro com o mínimo de comportamento. O último prova que o projeto pode ser lançado e operado.
2. Um marco contém itens de cada trilha que a capacidade atravessa, e as trilhas se encontram em uma verificação conjunta nomeada antes da demonstração. Um marco que fica dentro de uma única trilha diz por quê.
3. O critério de saída é uma frase que as partes interessadas conseguem verificar ao vivo. Os engenheiros cujas trilhas se encontram fazem a demonstração juntos, e o plano diz o que eles mostram juntos.
4. Dentro de um marco, o contrato compartilhado vem primeiro, para que as duas trilhas possam começar sem esperar. Na primeira semana, ninguém fica ocioso.
5. Os itens consecutivos de cada engenheiro ficam em uma mesma parte do sistema, um tema. Itens relacionados da mesma pessoa ficam em dias adjacentes para reduzir a troca de contexto.
6. O tamanho em dias dividido pela alocação dá os dias úteis de calendário: quatro dias a 60 por cento são quase sete dias úteis. Ninguém é planejado acima de 100 por cento da capacidade alocada em uma unidade de trabalho, mire em cerca de 80, e folgas e intervalos são reais.
7. Habilidades e preferências de trabalho são entradas consultivas opcionais. Quando fornecidas, use-as para propor a melhor correspondência e registre o raciocínio. Quando ausentes ou pouco claras, use as regras padrão de trilha, capacidade, dependência e troca de contexto. Nem a ausência nem uma correspondência imperfeita reprovam o plano.
8. Há folga antes de cada ponto de verificação e de cada demonstração. Um item que termina na data do seu ponto de verificação não tem folga.
9. O caminho crítico é verificado quanto a quem é responsável por cada item nele, porque a ausência de um único responsável ali mudaria a data final. Se ele passa por uma única pessoa, o plano diz isso e oferece uma alternativa.
10. O trabalho fora do plano, de responsabilidade de fora da equipe, mantém seus ids como lacunas na numeração.
11. O plano registra sua justificativa onde qualquer pessoa possa contestá-la: para cada marco, por que estes itens o formam e o que a demonstração conjunta prova, e para cada trilha, por que seus itens estão nesta ordem. O responsável pelo plano lê o plano semana a semana, de forma adversarial, antes que qualquer estrutura seja gerada.

Em `plan.yaml`, a justificativa fica em `rationale`, `joint_demonstration` e, quando necessário, `single_track_reason` em cada marco, `order_rationale` em cada trilha e `theme` em cada item. O scaffold a copia para cada `milestone.md` e para a seção "How this plan was composed" (como este plano foi composto) do README das especificações. O verificador reprova um plano que omite um motivo, e `check_specs.py --report` termina com a revisão de planejamento para o responsável pelo plano ler.

## A etapa 1 em mais detalhes: as especificações

Toda especificação tem as mesmas seções, na mesma ordem: por que o item existe, resultado, contexto para o agente, contrato ou protocolo, guia de implementação, critérios de aceitação, evidência de conclusão, pontos de integração, fora do escopo, atenção a, referências, decisões registradas. Os trechos de contrato são copiados palavra por palavra. Quando quem escreve encontra uma contradição na fonte de verdade, a especificação registra qual lado prevalece, e a contradição entra na lista para a próxima versão do documento.

O verificador valida as linhas de cabeçalho em relação ao `plan.yaml`, a ordem das seções, o tamanho, o vocabulário proibido, os ids dos itens externos, os links quebrados e os números de seção citados.

## O que o limita

- Qualquer número de trilhas. Cada engenheiro fica em uma trilha. Os pontos de verificação as unem.
- Marcos e itens. O verificador e os scripts não impõem limite à quantidade. O método foi usado em um projeto de cinco marcos e trinta e sete itens. Os subépicos os agrupam. As especificações são escritas em paralelo, um subagente por lote de dois ou três itens. Um subagente é uma sessão de agente separada que escreve seu lote a partir da mesma fonte de verdade e do mesmo modelo.
- Trabalho fora do plano. O trabalho de responsabilidade de fora da equipe fica fora do plano, como lacunas na numeração e notas "external input".
- Uma skill em cada editor. As mesmas convenções e a mesma definição de pronto chegam a cada engenheiro, no agente que ele já usa.

## Onde ele se esforça

- A fonte de verdade precisa existir e merecer confiança. Se ela for rasa, o plano será raso.
- O primeiro dia tem muita revisão para o responsável pelo plano. O agente redige rápido, e uma pessoa precisa ler o que ele redigiu.
- As demonstrações precisam que as partes interessadas compareçam.
- O verificador precisa de cuidado quando suas convenções mudam.
- O agente redige, as pessoas decidem, e o responsável pelo plano precisa continuar decidindo.

## O resultado

Tudo é rastreável até a origem. Cada issue nomeia as seções da fonte de verdade a partir das quais foi construída. Os contratos são congelados em uma data. Toda especificação tem uma seção de fora do escopo, então o engenheiro e seu agente sabem o que não construir. O plano são arquivos no Git, então pode ser gerado de novo. O quadro é montado para você. As partes interessadas podem ler o quadro e os critérios de aceitação e saber em que pé as coisas estão.
