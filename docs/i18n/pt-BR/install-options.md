# Outras opções de instalação

Esta página é para o responsável pelo plano que quer outro escopo de instalação, precisa indicar o agente explicitamente ou não pode instalar o Node.js. A maioria das pessoas usa [o caminho padrão do guia de instalação](setup.md#instale-as-duas-skills).

O caminho padrão do guia de instalação instala as duas skills para um agente em um projeto. Use estas opções apenas se você quiser outro escopo, precisar selecionar um agente explicitamente ou não puder usar o instalador. Depois de uma instalação alternativa, continue em [verifique a instalação](setup.md#verifique-a-instalação), ou em [comece seu plano](setup.md#comece-seu-plano) depois de uma instalação manual.

## Escolha onde instalar

**Este projeto é o ponto de partida recomendado.** As skills ficam disponíveis na pasta do projeto onde você executa o comando. Abra essa pasta sempre que usar o carrydown.

**Todos os seus projetos é uma instalação pessoal.** Ela deixa as skills disponíveis para o seu agente em todos os projetos deste computador. Ela não as instala para outras pessoas. Escolha um escopo; você não precisa executar os dois comandos.

Abra a entrada do seu agente abaixo para ver os comandos completos. Cada comando seleciona as duas skills do carrydown e o agente indicado. Você ainda revisa a confirmação do instalador.

<details>
<summary>Claude Code</summary>

**Este projeto:** execute isto na pasta do seu projeto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code
```

**Todos os seus projetos:** execute isto no lugar do anterior para uma instalação pessoal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code --global
```

</details>

<details>
<summary>GitHub Copilot</summary>

**Este projeto:** execute isto na pasta do seu projeto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot
```

**Todos os seus projetos:** execute isto no lugar do anterior para uma instalação pessoal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot --global
```

</details>

<details>
<summary>Cursor</summary>

**Este projeto:** execute isto na pasta do seu projeto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor
```

**Todos os seus projetos:** execute isto no lugar do anterior para uma instalação pessoal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor --global
```

</details>

<details>
<summary>Codex</summary>

**Este projeto:** execute isto na pasta do seu projeto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex
```

**Todos os seus projetos:** execute isto no lugar do anterior para uma instalação pessoal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex --global
```

</details>

<details>
<summary>Gemini CLI</summary>

**Este projeto:** execute isto na pasta do seu projeto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli
```

**Todos os seus projetos:** execute isto no lugar do anterior para uma instalação pessoal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli --global
```

</details>

<details>
<summary>IBM Bob</summary>

**Este projeto:** execute isto na pasta do seu projeto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob
```

**Todos os seus projetos:** execute isto no lugar do anterior para uma instalação pessoal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob --global
```

</details>

## Instalação manual, sem Node.js

<details>
<summary>Etapas de instalação e pastas de destino</summary>

Use este caminho se você não puder instalar o Node.js. Você ainda precisa de um agente de programação, do Python e do Git para usar o carrydown no planejamento. Ignore os comandos `npx` do guia de instalação.

1. Abra [o repositório do carrydown](https://github.com/sct-will/carrydown) no navegador. Escolha **Code** e depois **Download ZIP**.
2. Extraia o arquivo baixado. Abra a pasta extraída e depois abra `skills`. Ela contém `carrydown-ground-truth` e `carrydown-plan-to-github`.
3. Encontre seu agente na tabela de destinos abaixo. Escolha a coluna do projeto para este projeto, ou a coluna da pasta pessoal para uma instalação pessoal. Crie as pastas de destino se elas não existirem. No Windows, sua pasta pessoal costuma ficar em `C:\Users\` seguida do nome da sua conta.
4. Copie as duas pastas de skill completas para esse destino. Copie todo o conteúdo junto, incluindo `SKILL.md`, `scripts`, `templates` e `references`. Copiar apenas o `SKILL.md` deixa os scripts de fora.
5. Se as pastas que começam com ponto estiverem ocultas, pressione Command, Shift e Ponto no Finder do macOS. No Explorador de Arquivos do Windows, ative **Itens ocultos** no menu Exibir. Em muitos gerenciadores de arquivos do Linux, Control e H mostra os arquivos ocultos.
6. Abra cada pasta de skill copiada e confirme que o `SKILL.md` e as pastas de apoio estão dentro dela. Por exemplo, uma instalação de projeto que usa a pasta de skills compartilhada tem `.agents/skills/carrydown-ground-truth/SKILL.md` e `.agents/skills/carrydown-plan-to-github/SKILL.md`.
7. Feche e reabra seu agente na pasta do projeto. Continue em [comece seu plano](setup.md#comece-seu-plano). Se o agente não reconhecer a primeira skill, use a frase de início explícita do [guia de solução de problemas](troubleshooting.md#o-agente-não-vê-as-skills).

Um ponto no início do nome de uma pasta indica que ela pode estar oculta. `~/` significa sua pasta pessoal, como `/Users/your-name/` no macOS ou `C:\Users\your-name\` no Windows.

| Agente | Dentro da pasta do projeto | Dentro da sua pasta pessoal |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| GitHub Copilot | `.agents/skills/` | `~/.copilot/skills/` |
| Cursor | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `.agents/skills/` | `~/.gemini/skills/` |
| IBM Bob | `.bob/skills/` | `~/.bob/skills/` |

</details>

<details>
<summary>Veja uma prévia das skills ou instale para todos os agentes</summary>

**Veja uma prévia antes de instalar.** Este comando lista as skills disponíveis no carrydown. Ele não as instala.

```bash
npx skills add sct-will/carrydown --list
```

**Instale para todos os agentes compatíveis.** Este comando instala as duas skills para todos os agentes no escopo do projeto e ignora as confirmações do instalador. Use-o apenas quando quiser essa instalação mais ampla.

```bash
npx skills add sct-will/carrydown --all
```

Para a instalação habitual, use o caminho padrão do guia de instalação.

</details>
