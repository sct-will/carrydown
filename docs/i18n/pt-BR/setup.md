# Instale o carrydown e comece seu primeiro plano

## O que isto oferece e o que pede

- **O que você recebe.** A página do plano no seu navegador, uma especificação por item de trabalho, as issues do GitHub e o quadro do projeto, e a skill dos engenheiros. [O passo a passo do exemplo](https://carriedcontext.dev/sample/) mostra cada um deles.
- **Para quem serve.** Projetos novos e novas fases de bases de código existentes. Converter um quadro que já está em andamento não é possível hoje.
- **O que você precisa, e quando.** Para começar: um agente de programação e as ferramentas do instalador descritas em [o caminho curto](#o-caminho-curto). Planejar localmente não exige um token do GitHub. Para publicar: um repositório do GitHub em que você possa escrever, permissão para criar issues e Projects, e um token. Um quadro que pertence à sua conta de usuário precisa de um token clássico com os escopos `repo` e `project`. Você salva o token em um arquivo de texto simples ou o cola em um prompt no seu próprio terminal, nunca no chat, como mostra [a seção sobre o token](plan-owner-guide.md#o-token). Se alguns documentos forem confidenciais, um administrador da sua organização configura antes [o caminho privado](organization-setup.md).
- **O primeiro resultado útil.** Depois da entrevista, um rascunho do plano em que os itens de trabalho citam as seções das fontes, que você revisa como uma página no seu navegador.
- **Quanto custa.** O uso do modelo pelo seu agente de programação, que cresce com seus documentos, itens de trabalho e atualizações. Ainda não há números medidos; [as perguntas frequentes](https://carriedcontext.dev/faq/#cost) indicam o que influencia o custo.
- **Se você parar no meio.** Abra a mesma pasta do projeto em uma nova sessão do agente e pergunte "What's next?" (o que vem agora?). O agente diz em que ponto o projeto está. Uma atualização inacabada continua com "Resume the project update." (retome a atualização do projeto), como mostra [retomar uma atualização do projeto](recovery.md#retomar-uma-atualização-do-projeto).

## O caminho curto

1. **O que você precisa.** Um agente de programação compatível com Agent Skills, além do Node.js 22.20 ou mais recente e do Git para o instalador de uma linha. Para conferir isso manualmente, os passos para [macOS](#macos), [Windows](#windows) e [Linux](#linux) mostram o comando de cada um. Se você não puder instalar o Node.js, use a [instalação manual](install-options.md#instalação-manual-sem-nodejs). Você não precisa instalar o Python antes: a skill verifica o Python e o Git ao iniciar e oferece instalar o Python depois do seu sim. Publicar exige um repositório do GitHub em que você possa escrever, permissão para criar issues e Projects, e um token na hora de publicar; planejar localmente não exige nada disso.
2. **Onde você digita o instalador.** No seu terminal, na pasta do projeto, uma vez. [Abra a pasta do projeto](#abra-a-pasta-do-projeto) mostra como. Escolha as duas skills, o seu agente e o escopo de projeto, como mostra [instale as duas skills](#instale-as-duas-skills):

   ```bash
   npx skills add sct-will/carrydown
   ```

3. **Como saber que funcionou.** O resumo do instalador cita `carrydown-ground-truth` e `carrydown-plan-to-github`. Inicie uma nova sessão do agente na mesma pasta e diga a frase do passo 4. O agente lista seus arquivos e depois pergunta quem pode vê-los, em uma resposta que começa com `carrydown: interview, step 0 of 6`. Se nenhuma resposta trouxer essa linha, o agente não carregou a skill: consulte [o agente não vê as skills](troubleshooting.md#o-agente-não-vê-as-skills).
4. **O que dizer para começar.** No chat do agente, diga isto e informe os caminhos dos seus documentos:

   > Set up a project plan from these documents.

   (Em português: monte um plano de projeto a partir destes documentos.)

5. **O que ter em mãos.** Os locais dos seus documentos e as respostas de [o que o agente pergunta](plan-owner-guide.md#o-que-o-agente-pergunta-a-você). Se alguns documentos forem confidenciais, leia [quem pode ver seus documentos](#antes-de-adicionar-documentos-quem-pode-vê-los) antes de copiar qualquer coisa para um projeto.

## Definições úteis

- **Skill de agente.** Uma pasta de instruções que o seu agente de programação carrega para fazer um tipo de trabalho. O carrydown instala duas.
- **Node.js e npx.** O Node.js é um programa gratuito que executa JavaScript no seu computador, e `npx` é o comando que ele oferece para baixar e executar o instalador de skills.
- **Fonte de verdade (ground truth).** Os documentos que o projeto deve obedecer, como arquitetura, requisitos e regras da empresa.
- **Trilha.** Uma linha de trabalho que pertence a um engenheiro, como back end ou front end.
- **Marco e demonstração.** Um marco é um grupo de trabalho que termina com uma demonstração, uma reunião em que os engenheiros mostram às partes interessadas aquela parte funcionando.
- **Item de trabalho.** A menor parte do trabalho que um engenheiro consegue concluir e mostrar, com uma especificação para cada um.
- **Simulação (dry run).** Uma prévia do que um comando faria. Ela não grava nada, e o agente a mostra a você antes da execução real.

O [glossário](plan-owner-guide.md#glossário) traz os outros termos.

## Os passos em detalhe

Siga os passos abaixo, da preparação do computador até a sua primeira conversa com o carrydown. Eles incluem a instalação e a verificação.

**Meu computador está pronto:** vá direto para [abra a pasta do projeto](#abra-a-pasta-do-projeto).

**As skills já estão instaladas:** vá direto para [quem pode ver seus documentos](#antes-de-adicionar-documentos-quem-pode-vê-los) e depois para [comece seu plano](#comece-seu-plano).

[Python](#antes-de-tudo-python) | [Escolha um agente](#escolha-um-agente-de-programação) | [Prepare seu computador](#prepare-seu-computador) | [Abra um projeto](#abra-a-pasta-do-projeto) | [Instale](#instale-as-duas-skills) | [Verifique](#verifique-a-instalação) | [Quem pode ver seus documentos](#antes-de-adicionar-documentos-quem-pode-vê-los) | [Comece um plano](#comece-seu-plano) | [Outras opções](install-options.md) | [Configuração da organização](organization-setup.md) | [Obtenha ajuda](#quando-algo-não-funciona)

## Antes de tudo: Python

Os scripts do carrydown precisam do Python 3.9 ou mais recente. Você não precisa instalá-lo antes. Quando você inicia uma skill, o seu agente verifica se o Python existe e, se ele estiver ausente ou for antigo demais, pergunta uma vez: "Python is needed to run the carrydown scripts. Install it now?" (o Python é necessário para executar os scripts do carrydown; instalar agora?). Responda sim e ele instala o Python com o instalador oficial do seu sistema e diz cada passo em que você deve clicar. Responda não e ele para e explica o que não pode ser executado sem o Python.

Se preferir fazer isso você mesmo, ou se o seu agente ainda não estiver configurado, siga a seção do seu sistema. Os links levam ao python.org, o site oficial do Python.

### Python no macOS

1. **Abra o Terminal.** Pressione Command e Espaço ao mesmo tempo, digite `Terminal` e pressione Return.
2. **Verifique o Python.** Digite isto e pressione Return:

   ```bash
   python3 --version
   ```

   Se aparecer `Python 3.9` ou mais recente, como `Python 3.12.4`, está pronto. Se uma janela oferecer as ferramentas de desenvolvedor, se uma mensagem disser que o comando não foi encontrado ou se a versão for anterior à 3.9, continue.
3. **Instale.** Se você usa o Homebrew, execute `brew install python`. Caso contrário, [baixe o instalador oficial](https://www.python.org/ftp/python/3.15.2/python-3.15.2-macos11.pkg), clique duas vezes no arquivo baixado, siga as instruções e digite a senha do computador quando ela for pedida. A [página de downloads para macOS](https://www.python.org/downloads/macos/) sempre lista a versão mais recente. Se o instalador não abrir, execute `xcode-select --install` e siga a janela da Apple.
4. **Verifique de novo em uma nova janela.** Feche o Terminal, abra-o de novo e repita a verificação do passo 2.

### Python no Windows

1. **Abra o PowerShell.** Clique no botão Iniciar, digite `PowerShell` e clique em Windows PowerShell.
2. **Verifique o Python.** Digite isto e pressione Enter:

   ```powershell
   py -3 --version
   ```

   Se aparecer `Python 3.9` ou mais recente, está pronto. Se disser que o comando não foi encontrado, abrir a Microsoft Store ou mostrar uma versão anterior, continue.
3. **Instale.** O Windows 10 e o 11 incluem uma ferramenta chamada winget. Execute:

   ```powershell
   winget install --id Python.Python.3.12 -e --source winget
   ```

   Se o winget não estiver disponível, [baixe o instalador oficial](https://www.python.org/ftp/python/3.15.2/python-3.15.2-amd64.exe) (em um processador ARM, [use este](https://www.python.org/ftp/python/3.15.2/python-3.15.2-arm64.exe)), clique duas vezes nele e marque a caixa "Add python.exe to PATH" na primeira tela antes de clicar em Install Now. Se o seu computador bloquear o instalador, envie a [página de downloads para Windows](https://www.python.org/downloads/windows/) ao seu administrador e peça que ele instale o Python 3.9 ou mais recente.
4. **Verifique de novo em uma nova janela.** Feche o PowerShell, abra-o de novo e repita a verificação do passo 2.

### Python no Linux

Abra o Terminal pelo menu de aplicativos e execute `python3 --version`. Se ele estiver ausente ou for anterior à 3.9, instale-o com o seu gerenciador de pacotes, por exemplo `sudo apt install python3` no Debian ou no Ubuntu ou `sudo dnf install python3` no Fedora, ou peça ao seu administrador. A [página da versão](https://www.python.org/downloads/release/python-3152/) lista todos os arquivos oficiais.

Os comandos desta documentação foram escritos para macOS e Linux. No Windows, o seu agente usa a forma Windows de cada comando a partir da verificação inicial, então você nunca precisa convertê-los.

## Escolha um agente de programação

Escolha um agente de programação compatível com Agent Skills, que consiga ler e editar arquivos do projeto e executar comandos. O carrydown usa essas capacidades para redigir e verificar o plano.

Se a sua equipe já usa um, comece por ele. Caso contrário, escolha um desta lista de instalação e siga as instruções oficiais de configuração. Instale-o e entre na sua conta, depois continue abaixo. A conta, a assinatura e as permissões da organização do agente são separadas do carrydown.

| Agente | Instruções oficiais de configuração |
| --- | --- |
| Claude Code | [Instale e entre na conta](https://code.claude.com/docs/en/quickstart) |
| GitHub Copilot | [Configure o agente no seu editor](https://code.visualstudio.com/docs/setup/copilot) |
| Cursor | [Comece a usar](https://cursor.com/docs) |
| Codex | [Instale e entre na conta](https://developers.openai.com/codex/quickstart) |
| Gemini CLI | [Instale o agente](https://geminicli.com/docs/get-started/installation/) |
| IBM Bob | [Baixe e comece a usar](https://www.ibm.com/products/bob) |

O instalador é compatível com [mais agentes](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Use o modo de projeto local do agente neste passo a passo. Se a sua equipe usa um espaço de trabalho remoto, prepare esse espaço: os arquivos, as ferramentas e as skills precisam estar disponíveis onde o agente é executado.

## Prepare seu computador

| Ferramenta | O que faz | Versão exigida |
| --- | --- | --- |
| Node.js | Oferece o `npx`, que baixa e executa o instalador de skills. | 22.20 ou mais recente. Para uma instalação nova, escolha uma versão de suporte de longo prazo (LTS, long-term support) ainda suportada. |
| Python | Executa os scripts do carrydown que criam e verificam os arquivos de planejamento. | 3.9 ou mais recente. Para uma instalação nova, escolha uma versão atual do Python 3. |
| Git | Baixa as skills e registra as alterações no plano. | Use uma versão atual oferecida para o seu sistema. |

Escolha o seu sistema: [macOS](#macos), [Windows](#windows) ou [Linux](#linux). Essas ferramentas são gratuitas. O seu agente de programação pode exigir uma assinatura separada. Para a [instalação manual sem Node.js](install-options.md#instalação-manual-sem-nodejs), pule o Node.js e prepare o Python e o Git antes de abrir a pasta do projeto.

Execute os comandos abaixo no seu terminal, uma linha de cada vez. Para comandos ausentes ou erros de instalação, use a [ajuda com a instalação](troubleshooting.md#instalação).

### macOS

1. **Abra o Terminal.** Pressione Command e Espaço, digite `Terminal` e pressione Return.
2. **Verifique o Node.js.** Execute:

   ```bash
   node --version
   ```

   Confirme que o Node.js está na versão 22.20 ou mais recente. Se o comando não existir ou a versão for antiga demais, abra a [página de download do Node.js](https://nodejs.org/en/download). Escolha uma versão LTS e o instalador para macOS (`.pkg`). Abra o arquivo baixado e siga o instalador. Feche o Terminal, abra-o de novo e repita a verificação.
3. **Verifique o Python.** Siga [Python no macOS](#python-no-macos) acima.
4. **Verifique o Git.** Execute:

   ```bash
   git --version
   ```

   Se o macOS oferecer as ferramentas de desenvolvedor para linha de comando, clique em Instalar e aguarde até terminar. Se o Git continuar ausente, execute:

   ```bash
   xcode-select --install
   ```

   Siga a janela de instalação e repita a verificação do Git. Consulte as [instruções do Git para macOS](https://git-scm.com/install/mac) se a instalação não terminar.

Feche e abra de novo o seu agente de programação depois de instalar programas, para que ele encontre as novas ferramentas. Continue em [abra a pasta do projeto](#abra-a-pasta-do-projeto).

### Windows

1. **Abra o PowerShell.** Clique em Iniciar, digite `PowerShell` e abra o Windows PowerShell ou o PowerShell. Você vai digitar os comandos abaixo nessa janela.
2. **Verifique o Node.js.** Execute:

   ```powershell
   node --version
   ```

   Procure a versão 22.20 ou mais recente, como `v24.0.0`. Se ele estiver ausente ou for antigo demais, abra a [página de download do Node.js](https://nodejs.org/en/download). Escolha uma versão LTS e o instalador para Windows (`.msi`). Abra o download e siga o instalador. Feche o PowerShell, abra-o de novo e verifique outra vez.
3. **Verifique o Python.** Siga [Python no Windows](#python-no-windows) acima.
4. **Verifique o Git.** Execute:

   ```powershell
   git --version
   ```

   Se o comando não for reconhecido, baixe e execute o instalador do [Git for Windows](https://git-scm.com/install/windows). As opções padrão servem para este passo a passo. Feche o PowerShell, abra-o de novo e verifique outra vez.

Feche e abra de novo o seu agente de programação depois de instalar programas, para que ele encontre as novas ferramentas. Continue em [abra a pasta do projeto](#abra-a-pasta-do-projeto).

### Linux

1. **Abra o Terminal** pelo menu de aplicativos.
2. **Verifique as ferramentas.** Execute cada comando separadamente:

   ```bash
   node --version
   python3 --version
   git --version
   ```

   Você precisa do Node.js 22.20 ou mais recente, do Python 3.9 ou mais recente e de um resultado que comece com `git version`. Pule a instalação de qualquer ferramenta que já atenda ao requisito.
3. **Instale o Python ou o Git que estiverem faltando.** No Debian ou no Ubuntu, execute:

   ```bash
   sudo apt update
   sudo apt install python3 git
   ```

   No Fedora, use isto:

   ```bash
   sudo dnf install python3 git
   ```

   Esses comandos exigem privilégios de administrador. A digitação da senha pode ficar oculta. Em outras distribuições, siga o [guia do Python para Unix](https://docs.python.org/3/using/unix.html) e as [instruções do Git para Linux](https://git-scm.com/install/linux).
4. **Instale o Node.js ausente ou desatualizado.** Abra a [página de download do Node.js](https://nodejs.org/en/download), selecione Linux e uma versão LTS e siga as instruções do seu método de instalação. Os pacotes das distribuições podem ser mais antigos do que o carrydown exige. Confira o resultado com `node --version`; se precisar de ajuda para escolher um método, peça ao administrador do sistema o Node.js 22.20 ou mais recente com o `npx` disponível.

Feche e abra de novo o terminal e o agente de programação depois de instalar programas e repita as verificações. Continue abaixo quando as três ferramentas estiverem disponíveis.

## Abra a pasta do projeto

Use um projeto de software existente ou crie uma pasta só para o plano.

1. **Escolha uma pasta.** Para começar do zero, use o Finder no macOS, o Explorador de Arquivos no Windows ou o gerenciador de arquivos do Linux para criar uma pasta chamada `carrydown-plan` em Documentos. Se você já tem um projeto, use a pasta dele.

   **Se você planejar em uma pasta nova,** a publicação vai precisar depois de um repositório do GitHub. Antes de dizer "Put the plan on GitHub." (publique o plano no GitHub), faça você mesmo três coisas. Crie o repositório no GitHub, se ele ainda não existir. Adicione-o como o remoto `origin` da pasta, com o branch que vai guardar os arquivos de planejamento em checkout. Garanta que o git consiga acessá-lo a partir deste computador, por meio do seu auxiliar de credenciais, de uma chave ou do login único (SSO, single sign-on) da sua organização. O agente não faz nenhuma dessas coisas. Quando o git não consegue acessar o repositório, o agente para e pede que você configure o acesso do git. Quando o git conseguir acessá-lo, o agente pergunta antes de fazer o commit e o push dos arquivos liberados. Planejar localmente não exige nada disso.
2. **Abra-a no seu agente de programação.** Use o comando Abrir pasta ou Abrir projeto do aplicativo. Se o seu agente roda em um terminal, abra um terminal na pasta e inicie o agente conforme as instruções de configuração dele.
3. **Abra um terminal nessa pasta.** Se o seu aplicativo tiver um menu Terminal, abra um novo terminal por ali. Caso contrário, abra o terminal do sistema, digite `cd` seguido de um espaço e arraste a pasta do projeto para o terminal. Mantenha o caminho inserido e as aspas dele, depois pressione Enter. Se não for possível arrastar, copie o caminho completo da pasta no gerenciador de arquivos e cole-o depois de `cd `, com aspas em volta do caminho.
4. **Confira o local.** No macOS ou no Linux, execute:

   ```bash
   pwd
   ```

   No Windows PowerShell, execute:

   ```powershell
   Get-Location
   ```

   O caminho exibido deve terminar com o nome da pasta do projeto. Se ele apontar para outro lugar, volte ao passo 3 antes de instalar.

Execute os demais comandos de terminal a partir desta pasta. Se o seu agente de programação ocupar o terminal, use um segundo terminal aberto na mesma pasta para a instalação.

## Instale as duas skills

Execute isto a partir da pasta do projeto:

```bash
npx skills add sct-will/carrydown
```

O instalador baixa as skills para o seu projeto. A instalação exige conexão com a internet, mas não exige um token do GitHub.

As opções podem variar conforme a versão do instalador. Use estas respostas quando elas aparecerem:

| Se o instalador perguntar sobre | Escolha |
| --- | --- |
| Baixar ou executar o pacote `skills` | Confirme para continuar. |
| Quais skills instalar | Tanto `carrydown-ground-truth` quanto `carrydown-plan-to-github`. |
| Qual agente usar | O agente de programação que você abriu para este projeto. |
| Escopo da instalação | **Project**, para que as skills sejam instaladas nesta pasta. |
| Método de instalação | **Symlink**, o padrão recomendado. Ele cria links para uma única cópia de cada skill. Se o seu computador não permitir links, escolha **Copy**. |
| Confirmar a instalação | Revise as skills, o agente e o escopo de projeto selecionados e confirme. |

Use as setas do teclado para percorrer os menus do terminal. Em uma lista de seleção múltipla, a barra de espaço geralmente marca ou desmarca uma opção, e Enter continua. Siga as dicas de teclas que o seu instalador mostrar.

Aguarde até que o instalador informe a conclusão e o terminal esteja pronto para outro comando. Você deve ver os nomes das duas skills no resumo da instalação. Resultados de verificações de segurança também podem aparecer; o [guia de segurança](security.md#o-que-o-skillssh-mostra), de leitura opcional, explica esses resultados.

Não há uma terceira skill para instalar. A primeira skill, `carrydown-ground-truth`, cuida do planejamento inicial e das atualizações posteriores, e a segunda, `carrydown-plan-to-github`, publica. A skill dos engenheiros, que é gerada, é instalada separadamente.

Para alterar as skills instaladas depois, execute o instalador de novo.

Se o seu agente não aparecer na lista de escolha, use o [comando de instalação completo](install-options.md#escolha-onde-instalar) dele. Depois continue com a verificação da instalação.

## Verifique a instalação

Na mesma pasta do projeto, execute:

```bash
npx skills list
```

Procure tanto `carrydown-ground-truth` quanto `carrydown-plan-to-github`. Outras skills também podem aparecer. Uma instalação pessoal usa esta verificação:

```bash
npx skills list --global
```

A lista confirma os arquivos instalados. Para que o agente os carregue, feche e abra de novo o aplicativo ou encerre a sessão atual do agente e inicie uma nova. Abra a mesma pasta do projeto. Se o agente ainda não conseguir usar nenhuma das skills, siga [o agente não vê as skills](troubleshooting.md#o-agente-não-vê-as-skills).

## Antes de adicionar documentos: quem pode vê-los

Antes de renderizar ou copiar qualquer coisa, o agente faz uma pergunta:

> Can everyone who can read this repository see all of these documents and your staffing notes?

(Em português: todos que podem ler este repositório podem ver todos estes documentos e as suas anotações sobre a equipe?)

Com qualquer resposta, dois limites se mantêm. O que chega ao repositório de engenharia é o que você aprova na liberação. O seu agente de programação lê seus documentos na sua sessão, sob o tratamento de dados habitual dele, tanto no planejamento quanto nas atualizações.

**Se você pode responder sim, esta seção termina aqui.** É o caso da maioria das equipes. Você trabalha como antes: o agente redige no repositório, você mantém os documentos onde estão ou em uma pasta `docs/source/` ignorada, e só estas coisas mudam. Suas anotações sobre a equipe vão para um arquivo privado na sua máquina, e não para o plano. Os originais são opcionais no projeto. Quando você publica o plano no GitHub, aprova uma prévia curta do que será compartilhado, no mesmo prompt da pergunta sobre o GitHub que você já responde. Nada mais é exigido, e você pode pular a [configuração da organização](organization-setup.md), que serve apenas para o caminho privado.

Se você quiser uma cópia local dos documentos com a resposta sim, use `docs/source/` e adicione `docs/source/` ao `.gitignore` antes de copiar qualquer coisa para lá. O agente adiciona essa linha quando monta a estrutura do plano, mas não antes. Leia [as perguntas de segurança corporativa](enterprise-security.md) se não tiver certeza do que o carrydown protege.

<details>
<summary>Se alguns documentos forem confidenciais, responda não e leia isto</summary>

Todos que podem ler o repositório do seu projeto podem ler o que você publica nele com commit. Quando alguns documentos não são para essas pessoas, responda não. Então:

| | Sim | Não |
| --- | --- | --- |
| Onde a redação acontece | No repositório, como antes. | Em um espaço de trabalho privado na sua máquina, inclusive para documentos que você diz serem compartilháveis. Nada é redigido no repositório antes da aprovação. |
| O que chega ao repositório | Renderizações, o plano, especificações, contextos aprovados e um recibo. Nunca as anotações sobre a equipe. | Apenas os resultados que você aprova depois de uma prévia, exportados em um novo branch. |
| O que você precisa | As duas skills. | Uma organização que tenha instalado as peças de [configuração da organização para redação privada](organization-setup.md) e um repositório privado de preparação para o seu projeto. |

O que isso significa na prática:

- **Mantenha os documentos confidenciais onde estão.** Informe ao agente os caminhos deles no sistema que a sua organização já usa. Não copie um documento confidencial para a pasta do projeto. As verificações passam em um clone limpo, sem os originais.
- **A alocação da equipe fica privada com qualquer resposta.** Nomes, logins do GitHub, habilidades, preferências, folgas, alocação e datas de início vão para `people.yaml` no espaço de trabalho privado, nunca para o plano nem para qualquer arquivo do projeto. A tabela de carga e as verificações de datas são executadas na sua máquina.
- **Uma regra de ignorar não apaga o histórico.** Se um arquivo confidencial já recebeu commit alguma vez, ele continua no histórico do repositório. `release.py inventory` lista os originais, as renderizações e os campos de equipe rastreados e informa se eles aparecem no histórico. O carrydown não consegue reescrever o histórico. As [orientações do GitHub sobre a remoção de dados sensíveis](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) se aplicam.
- **O contexto aprovado pode ser lido por todos que podem ler o repositório.** A versão 1 não consegue esconder uma seção de um colega que tem acesso ao repositório. Material que alguns desses leitores não podem ver precisa de um modo de entrega que está planejado e ainda não está disponível. Consulte [modos de entrega](delivery-modes.md).
- **Responda uma vez.** O agente registra a sua resposta para cada documento e a mostra em duas linhas, com o local onde a redação vai acontecer. Só é possível alterá-la executando o passo 0 de novo.

</details>

## Comece seu plano

1. Reúna os locais dos arquivos que o projeto deve obedecer: arquitetura, requisitos, regras de governança, padrões de desenvolvimento e contexto da empresa, conforme necessário. Word, Markdown e texto simples em UTF-8 são renderizados diretamente. O agente pode inspecionar arquivos PDF e PNG legíveis, entre outros, e criar renderizações em Markdown revisadas. Exporte antes os arquivos Word mais antigos para `.docx`. Você pode incluir mais de um arquivo. Não é preciso criar uma pasta nem copiar nada para o projeto. Leia antes [quem pode ver seus documentos](#antes-de-adicionar-documentos-quem-pode-vê-los), se ainda não leu.
2. No chat do agente, diga:

   > Set up a project plan from these documents.

   Informe os caminhos dos arquivos a usar. Um arquivo só já basta.
3. O agente faz o inventário dos arquivos e informa como cada um será processado. Ele identifica os arquivos ilegíveis e continua com as fontes legíveis. Ele só para quando nenhuma parte da fonte de verdade pretendida pode ser processada. Ele avisa sobre um arquivo que já está dentro da pasta do projeto. Ele não diz que esse arquivo é seguro e não o apaga. Ele também verifica a configuração e pede aprovação se for preciso inicializar o Git. A inicialização é local e não envia o projeto para lugar nenhum.
4. A resposta que faz a pergunta começa com `carrydown: interview, step 0 of 6`; um relatório de inventário ou uma pergunta sobre o Git podem vir antes. Depois da sua resposta, o agente cria o espaço de trabalho privado na sua máquina, com permissões apenas para o proprietário, e diz onde a redação vai acontecer. Com a resposta não, ele também exibe os comandos que criam o repositório privado de preparação. Ele não os executa.
5. A entrevista continua. As respostas identificam o passo atual como `carrydown: interview, step N of 6`. Datas, tamanho da equipe e outras restrições podem continuar em aberto; o agente propõe premissas para revisão. Os detalhes da equipe que você informa no passo 2 são salvos no espaço de trabalho privado.
   Habilidades e preferências de trabalho são opcionais. Informe-as apenas quando quiser que elas influenciem as trilhas e atribuições propostas. A falta de contexto sobre a equipe, ou um contexto pouco claro, não impede o planejamento.

**Você está pronto quando o agente começa a entrevista.**

**Próximo passo:** [Revise e publique seu plano](plan-owner-guide.md). Esse guia ajuda você a responder à entrevista, revisar os rascunhos e levar o plano aprovado ao GitHub. Ele também explica o que dizer [quando o projeto muda](plan-owner-guide.md#quando-o-projeto-muda). Planejar localmente não exige um token do GitHub. Quando você estiver pronto para publicar, a [seção sobre o token](plan-owner-guide.md#o-token) lista as permissões exatas de repositório e de projeto para quadros de organizações e de usuários.

## Outras opções de instalação

Para instalar em todos os seus projetos, indicar o seu agente no comando ou instalar sem Node.js, leia [outras opções de instalação](install-options.md).

## Configuração da organização para redação privada

Apenas para o caminho privado, quando alguns documentos não são para todos que podem ler o repositório: o seu administrador segue a [configuração da organização para redação privada](organization-setup.md). O caminho privado precisa de peças compartilhadas que um administrador da organização instala uma vez: um repositório de ferramentas com o verificador independente, um repositório privado de preparação para cada projeto e um GitHub App que informa duas verificações obrigatórias. O agente então executa uma verificação que diz quais peças foram confirmadas. Sem a parte da organização, o caminho privado não está disponível, e o carrydown avisa isso antes de enviar qualquer coisa.

## Quando algo não funciona

O [guia de solução de problemas](troubleshooting.md#instalação) cobre um comando de instalação ausente ou bloqueado, a falta do Python ou do Git, um agente que não vê as skills e o que pedir à sua organização.
