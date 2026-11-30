# Recuperar um plano ou uma publicação

A recuperação começa com uma prévia concreta. Os reparos locais só escrevem com `--apply`. Os reparos no GitHub também exigem uma aprovação separada para cada execução. Eles nunca apagam nem fecham issues duplicadas. Responsáveis, datas, escopo e ordem ficam com o responsável pelo plano.

## Retomar uma atualização do projeto

Se uma atualização de um projeto existente parou, porque a sessão terminou, uma verificação falhou ou uma etapa de publicação foi interrompida, diga:

> Resume the project update.

(Isto significa: retome a atualização do projeto.) Se você não se lembrar dessa frase, ou de se uma atualização parou, pergunte "What's next?" (e agora?), e o agente diz em que pé está o projeto.

Você não precisa de um identificador, de um comando nem de um nome de arquivo. O agente encontra a proposta salva ou a publicação inacabada, verifica de novo se as fontes e os rascunhos não mudaram desde que você os revisou, e continua com o trabalho que se verificou estar faltando. Ele só faz uma pergunta quando resta mais de uma escolha com consequências. Se uma fonte ou um rascunho mudou durante a pausa, o agente reavalia a parte afetada e diz o que mudou. Ele não aplica uma proposta antiga sobre conteúdo mais novo.

Nada do que você aceitou se perde quando uma atualização para. As mudanças aceitas nos rascunhos continuam nos seus rascunhos, e a parte que não terminou continua visível como pendente.

**Uma falha não autoriza um reset, uma aprovação forçada, uma nova tentativa às cegas nem a remoção de trabalho humano.** O agente não apaga issues, labels, projetos ou repositórios, e mantém os comentários humanos e o texto fora das partes gerenciadas de uma issue. Se uma parte gerenciada foi alterada no GitHub desde a publicação, a execução para e pede a sua decisão.

### Em que pé uma atualização do projeto pode estar

Cada um dos seis estados é informado separadamente, com um dos seus dois valores: reconciliação dos rascunhos (aceita, ou ainda não aceita), liberação (aprovada, ou ainda não aprovada), atualização do repositório de engenharia (pendente, ou disponível), atualizações das issues (pendentes, ou verificadas), atualizações do quadro (pendentes, ou verificadas) e ação dos engenheiros (necessária, ou nenhuma). A tabela mostra o valor que exige um próximo passo. O agente não diz "atualizado" enquanto uma etapa exigida estiver pendente, e não afirma que todos os engenheiros receberam ou entenderam a atualização.

| Estado | O que significa | O que acontece a seguir |
| --- | --- | --- |
| Reconciliação dos rascunhos: aceita | Você aceitou as mudanças propostas no plano e nas especificações. Nada foi liberado nem publicado ainda. | Diga "Put the plan on GitHub." (publique o plano no GitHub). A skill de publicação mostra uma prévia da liberação e pede as suas aprovações. |
| Liberação: aprovada | A liberação está aprovada para o seu público e os seus destinos. A liberação anterior continua ativa até que a nova esteja. | Os arquivos exportados recebem commit e push, e depois vêm as atualizações das issues e do quadro. |
| Atualização do repositório de engenharia: pendente | Os arquivos aprovados ainda não estão no branch que os engenheiros buscam. | O agente verifica o branch, nomeia os arquivos e pede a sua aprovação para fazer commit e push deles. Até lá, os engenheiros não veem a atualização. |
| Atualizações das issues: pendentes | Algumas atualizações de issues não foram escritas ou não foram lidas de volta. | Retome. As atualizações que foram lidas de volta e correspondem são ignoradas, e nada é criado duas vezes. |
| Atualizações do quadro: pendentes | Os campos do quadro ainda não correspondem ao plano. | Retome. O quadro é verificado separadamente das issues. |
| Ação dos engenheiros: necessária | A atualização está publicada, e um engenheiro precisa revisá-la. | O carrydown não notifica ninguém. A próxima execução da verificação do item de trabalho pelo engenheiro afetado mostra a diferença aprovada. O engenheiro revisa o que mudou e reavalia o plano de implementação antes de continuar. |

As recuperações técnicas por trás destes estados estão em [retomar uma liberação interrompida](#retomar-uma-liberação-interrompida) e [reconciliar as issues publicadas e o quadro](#reconciliar-as-issues-publicadas-e-o-quadro).

### Quando falta um ponto de verificação anterior das fontes

Uma atualização compara as novas fontes com as versões das fontes que você revisou por último. Essas versões ficam guardadas de forma privada, no seu espaço de trabalho privado. Se elas não estiverem lá, porque o espaço de trabalho foi movido ou uma revisão anterior nunca as registrou, o agente diz:

> A previous complete source checkpoint is unavailable. Review the current sources to establish one. Earlier uncited changes cannot be assessed automatically.

(Isto significa: não há um ponto de verificação completo anterior das fontes; revise as fontes atuais para criar um; mudanças anteriores não citadas não podem ser avaliadas automaticamente.) Essa frase quer dizer exatamente o que diz. O agente ainda pode usar as citações que o plano registra, e você pode revisar as fontes atuais para que as mudanças futuras tenham com o que ser comparadas. Ele não consegue descobrir o que mudou no passado fora dessas citações. Apagar as entradas brutas ou limpar um espaço de trabalho não faz o histórico ausente reaparecer, então mantenha o espaço de trabalho e os backups dele de acordo com as regras de retenção da sua organização.

## Reparar identidades locais e referências às fontes

O agente executa estes comandos a partir da raiz do projeto e mostra cada prévia a você. Eles estão listados para que você veja o que acontece. `<skill>` é qualquer uma das pastas de skill do carrydown instaladas.

```bash
python3 <skill>/scripts/plan_repair.py --root .
python3 <skill>/scripts/plan_repair.py --root . --apply
```

A prévia lista os registros alterados, as referências afetadas e uma diferença do plano. Pessoas, trilhas, itens externos e pontos de verificação exatamente idênticos são unificados. Rótulos de exibição duplicados incluem os IDs de trilha existentes. Os IDs de itens externos ficam distintos sem mudar os IDs dos itens de trabalho. Pessoas diferentes recebem IDs a partir dos nomes. Trilhas diferentes recebem IDs a partir dos rótulos. A responsabilidade por um item só muda quando um único candidato corresponde à trilha do item. Referências ambíguas a trilhas continuam sendo decisões.

Pontos de verificação diferentes na mesma data exigem a confirmação de um ponto de verificação combinado. O nome proposto e a verificação conjunta dele mantêm os dois registros. A data continua a mesma. A pergunta e a ação confirmada nomeiam cada referência afetada a ponto de verificação de item e a demonstração do marco. Nenhuma fonte é escolhida só por ser a primeira de uma lista.

Quando restam escolhas, o comando retorna 1 sem escrever. Ele imprime registros JSON com `path`, `question` e `options`, e depois pede uma única decisão combinada. O agente salva as suas escolhas como um mapeamento JSON de cada caminho para a opção concreta escolhida:

```json
{
  "items.1.owner": "alex-quill",
  "items.2.track": "frontend"
}
```

```bash
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json --apply
```

Use exatamente o valor impresso em uma opção, incluindo o objeto inteiro no caso de um ponto de verificação combinado. Em vez disso, o responsável pelo plano pode editar o plano canônico para fornecer seções de fonte explícitas. A próxima prévia verifica esse plano de novo.

Todo item precisa de procedência no plano. Uma linha da especificação, sozinha, não atende a esta exigência. Uma citação legada `ground_truth` é convertida quando nomeia uma única fonte revisada ou usa a fonte primária legada configurada explicitamente. Ela precisa conter uma sintaxe de seção explícita, como `Sections 3.1, 3.2`, e cada seção precisa ser um título nessa fonte legível. Um número de versão, um ID de item ou um número no meio do texto não é uma citação de seção.

Uma especificação só pode fornecer evidência de recuperação quando nomeia uma única fonte revisada e seções explícitas. Sem seções comprováveis, a prévia propõe a cobertura `whole document` (documento inteiro) para o responsável pelo plano confirmar. Fontes desconhecidas, fontes ilegíveis e referências vazias precisam de uma decisão. Referências repetidas à mesma fonte são mescladas sem perder seções distintas. Fontes ilegíveis nunca são adotadas automaticamente.

O apply escreve primeiro o plano canônico. Ele valida o plano, atualiza os cabeçalhos das especificações e o texto de planejamento gerado, atualiza as referências existentes da skill dos engenheiros e executa o verificador completo. Os problemas restantes retornam um código diferente de zero. A formatação e os comentários são substituídos por uma representação normalizada no subconjunto de YAML suportado, então revise a diferença antes de aplicar. Repetir o reparo não faz mais mudanças canônicas.

As duas skills levam `plan_repair.py`, `scaffold_spec.py` e `generate_dev_skill.py`, porque a recuperação atualiza o material local gerado existente. A primeira skill continua nunca publicando. A skill de publicação leva os modelos do scaffold necessários para a recuperação. A biblioteca do verificador do exemplo recebe as mesmas mudanças de validação pela sincronização de arquivos.

## Resolver a identidade das issues no GitHub

Os scripts salvam os mapeamentos verificados de repositório, número da issue e ID da issue em `docs/spec/github-issues.json` só durante o apply. Mantenha este arquivo junto com o plano. Um mapeamento é verificado em cada execução. Caso contrário, os scripts comparam todos os marcadores correspondentes e os títulos legados. Uma duplicata só é adotada quando exatamente um candidato tem conteúdo e metadados gerenciados canônicos. A ordem dos números das issues nunca decide a identidade.

Um empate imprime uma tabela com marcador, título, estado, labels e responsáveis atribuídos. Escolha uma issue com `--select-issue WI-01=123`, veja a prévia e depois peça aprovação antes de acrescentar `--apply`. A prévia identifica cada marcador duplicado que seria substituído por uma nota de duplicata não correspondente. Os comentários, o texto humano, os labels e o estado da issue continuam. O comando de reparo de metadados aceita a mesma opção de seleção.

## Reconciliar as issues publicadas e o quadro

```bash
python3 <skill>/scripts/github_sync.py --root . --reconcile
python3 <skill>/scripts/github_sync.py --root . --reconcile --apply
python3 <skill>/scripts/github_sync.py --root . --verify
python3 <skill>/scripts/github_project.py --root .
python3 <skill>/scripts/github_project.py --root . --apply
python3 <skill>/scripts/github_project.py --root . --verify
```

Cada apply precisa da sua própria prévia e aprovação. Cada comando executa primeiro a verificação prévia do destino, que recusa um destino cujo público a liberação aprovada não permite, como um repositório público para uma liberação aprovada para os leitores do repositório. Não há opção que a contorne. A verificação das issues compara o título, o corpo gerenciado e os links, o marcador, os labels exigidos, o responsável planejado, o pai e o estado relevante de cada issue. Os relatórios incluem o ID do item de trabalho, o número da issue, o valor esperado e o valor real. Aberta e fechada são válidas, a menos que um item declare `state` explicitamente. Labels e responsáveis sem relação continuam. Issues filhas sem relação sob um marco continuam e não bloqueiam a verificação. O pai de cada item de trabalho esperado ainda precisa corresponder ao marco planejado.

Os corpos de issues novas têm comentários gerenciados de início e de fim. A reconciliação altera essa região e mantém o texto fora dela. Os corpos legados não têm uma fronteira de propriedade confiável. Se o conteúdo deles for diferente, a reconciliação mantém o corpo anterior inteiro sob `Preserved existing issue text` enquanto instala a região gerenciada oficial. Os comentários humanos nunca são reescritos.

O apply do quadro restaura a participação e os campos gerenciados que faltam. Ele acrescenta as opções de Track que faltam, mantendo identificadores, nomes, cores e descrições sem relação. Os identificadores de opções existentes são incluídos na atualização, como exige a [referência de entrada do GitHub](https://docs.github.com/en/graphql/reference/projects#projectv2singleselectfieldoptioninput), para que os valores existentes dos itens continuem vinculados. Os nomes das opções são comparados sem diferenciar maiúsculas de minúsculas. Opções que diferem só em maiúsculas e minúsculas precisam de uma renomeação explícita antes de tentar de novo. O campo é lido de novo depois da mutação para verificar os identificadores de opções novos e existentes. Mudanças nas iterações de Work unit ainda precisam de `--reconfigure-iterations`.

As conexões de projeto, campo, visualização, item, valor de item e campo de visualização aninhado seguem os tokens de continuação até a última página. Uma falha em uma página posterior nomeia a conexão e o token de continuação. Leituras transitórias e atribuições de campo idempotentes são repetidas um número limitado de vezes. Isso inclui a substituição da iteração de Work unit, os links de repositório e as atribuições de nome de visualização ou de campos visíveis. Os erros de Work unit identificam o projeto, o campo e a configuração de iteração pretendida. Os erros de campo de item identificam a issue, o campo e o valor pretendido. As criações nunca são repetidas às cegas. As atualizações parciais bem-sucedidas continuam. Novas execuções reparam só as divergências restantes.

Os dois caminhos de apply verificam depois de escrever e retornam um código diferente de zero para divergências exigidas. Execute os dois comandos de verificação: cada um cobre a sua própria superfície de publicação. O agrupamento e a ordenação das visualizações e os fluxos de trabalho ainda precisam dos cliques manuais que o comando do quadro imprime.

## Retomar uma liberação interrompida

Uma liberação tem cinco pontos onde pode parar. Cada um é retomado pelo id da solicitação e pelo id do evento que os comandos imprimem, nunca gerando algo de novo. O agente executa de novo o comando que parou, depois que você lê a simulação dele. Todo comando repete primeiro as verificações, então uma nova tentativa não pode pular uma verificação que falhou.

Nenhuma destas recuperações apaga um recurso, força uma ativação, gera de novo bytes aprovados para eliminar uma divergência ou contorna uma verificação que falhou. A versão 1 não tem nenhum comando assim, e uma recusa com um código de motivo significa que o estado não é um a partir do qual o processo pode continuar. Quando isso acontecer, prepare uma nova solicitação.

| Onde parou | O que é verdade | Como retomar |
| --- | --- | --- |
| **Envio da candidata.** O push para o repositório privado de preparação foi interrompido, ou a espera pelo pull request esgotou o tempo. | A candidata é privada e está pendente. Ela não está aprovada. Um tempo esgotado imprime `candidate uploaded; approval request pending`. | O agente executa `release.py approve --root . --request <request id> --github --apply` de novo, com o id de solicitação que o comando imprimiu. Ele encontra o branch existente `request/<request id>` e o pull request dele, e não abre uma segunda solicitação. Ele recusa um branch existente com conteúdo diferente e nunca faz force push. O lote de ativação fica salvo, então uma nova tentativa envia o mesmo evento. |
| **Revisão pendente.** O pull request está aberto e ninguém o aprovou. | Nada está aprovado. A exportação recusa (`approval-not-found` ou `approver-not-authorized`). A verificação de preparação continua vermelha até existir uma revisão autorizada da revisão final. | Revise e aprove a revisão final no GitHub e faça o merge com um merge commit. Um commit acrescentado depois da sua revisão a descarta, e você aprova a nova revisão. Depois o agente exporta. |
| **Exportação.** A cópia para o repositório de engenharia parou. | A aprovação na preparação não mudou. Nada no repositório de engenharia fica aprovado por uma cópia parcial, e o verificador confere o resultado. | O agente executa `release.py export --root . --request <request id> --apply` de novo. Os arquivos que já correspondem são ignorados, então ele não cria duplicatas. No caminho compartilhado, um arquivo que você editou desde a liberação o interrompe com `working-copy-differs`. No caminho privado, ele remove só um branch remanescente que aponta exatamente para o commit base e recomeça em uma cópia isolada limpa, e recusa um branch existente sem relação. Um snapshot do espaço de trabalho ausente é reconstruído a partir dos objetos verificados da preparação. |
| **Publicação.** `github_sync.py` ou `github_project.py` parou depois de algumas escritas. | O diário no espaço de trabalho, `publication/<request id>.journal.json`, registra cada alvo como iniciado ou concluído, com o digest do que foi enviado. | O agente executa o mesmo comando de novo. Ele verifica de novo a aprovação, lê de volta cada alvo concluído e ignora os que correspondem. Ele não cria nada duas vezes. Se um campo gerenciado foi alterado no GitHub, ele para com `target changed since publication: <key>` para a sua decisão e nunca o reescreve. |
| **Estado do recibo.** Uma substituição ou uma retirada recebeu merge na preparação, mas a atualização do recibo não chegou ao repositório de engenharia. | O estado da preparação vale imediatamente para as escritas do lado do responsável, e todo publicador de conteúdo recusa uma solicitação retirada. Os engenheiros só ficam sabendo do novo estado quando o recibo chega ao branch padrão que eles buscam. | O agente executa `release.py export-state --root . --request <request id> --apply` de novo. Ele gera de novo só os recibos que já tinham sido publicados e não cria nenhum evento novo. Ele não escreve mais nada, e uma especificação acrescentada a uma mudança só de estado é recusada. Até o merge do pull request só com o recibo, diga que a propagação está pendente. Um pull request aberto, ou um clone sem conexão, não mostra a mudança. |

Se o mesmo conteúdo precisar de uma segunda aprovação depois de uma retirada ou para outro público, isso é uma nova solicitação com um nonce novo. Ela não reutiliza a antiga, e o histórico final antigo permanece.

## Manter seguras as fontes do token

`github_token.py --from-file PATH --delete-after --repo owner/name` apaga só o arquivo comum nomeado explicitamente, depois que as verificações de autenticação, de acesso ao repositório e de permissão passam. Ele rejeita links simbólicos e diretórios e verifica a identidade do arquivo de novo antes de apagá-lo. Uma variável de ambiente nunca é alvo de exclusão. As falhas mantêm a fonte e informam que ela foi mantida.

Nem todas as permissões de escrita refinadas podem ser comprovadas pela API somente leitura. Nesse caso, a exclusão automática é recusada. Confirme as permissões com o responsável pelo plano e apague a fonte manualmente depois de uma publicação bem-sucedida. O padrão continua sendo mantê-la.

## Executar os testes offline

```bash
python3 scripts/selftest.py
python3 scripts/lint_prose.py
python3 scripts/check_specs.py --root sample/expense-approvals --report
python3 -m unittest discover -s tests -v
python3 scripts/sync_skill_assets.py --check
```

A suíte usa projetos temporários separados e respostas REST e GraphQL simuladas. A integração contínua executa o autoteste com o Python 3.9 e o Python estável atual no Ubuntu, no macOS e no Windows a cada push para `main` e todas as noites, e em um pull request no Ubuntu com o Python 3.9 e no Windows com o Python atual. Ela executa esta suíte nas células do Ubuntu e do macOS. A suíte ainda não foi portada para o Windows. Os testes cobrem separadores de caminho, Unicode, quebras de linha, arquivos temporários, paginação, decisões de identidade, reconciliação, falhas de permissão, novas tentativas e retenção do token.

Os testes de mutação no GitHub ao vivo continuam opcionais. Um responsável pelo plano pode aprová-los em um repositório privado descartável depois de revisar a simulação exata. Mantenha o token fora do projeto. A suíte padrão nunca os executa.

O lint de texto padrão inclui os candidatos rastreados e os candidatos não rastreados e não ignorados. Rascunhos ignorados não podem fazê-lo falhar. Nomes de arquivo explícitos continuam funcionando para arquivos ignorados. `--all` inclui os candidatos ignorados, mas exclui as pastas de build, de dependências e de ambientes virtuais. Fora do Git, os caminhos são ordenados com as mesmas exclusões de pastas. Cada achado inclui o arquivo e a linha.
