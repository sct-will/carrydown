# Otras opciones de instalación

Esta página es para el responsable del plan que quiere otro ámbito de instalación, necesita nombrar el agente de forma explícita o no puede instalar Node.js. La mayoría de las personas usa en su lugar [la ruta predeterminada de la guía de instalación](setup.md#instalar-las-dos-skills).

La ruta predeterminada de la guía de instalación instala las dos skills para un agente en un proyecto. Use estas opciones solo si quiere otro ámbito, necesita seleccionar un agente de forma explícita o no puede usar el instalador. Después de una instalación alternativa, continúe con [comprobar la instalación](setup.md#comprobar-la-instalación), o con [comenzar su plan](setup.md#comenzar-su-plan) después de una instalación manual.

## Elegir dónde instalar

**Este proyecto es el punto de partida recomendado.** Las skills están disponibles en la carpeta del proyecto donde ejecuta el comando. Abra esa carpeta siempre que use carrydown.

**Todos sus proyectos es una instalación personal.** Hace que las skills estén disponibles para su agente en todos los proyectos de esta computadora. No las instala para otras personas. Elija un solo ámbito; no necesita ejecutar los dos comandos.

Abra más abajo la entrada de su agente para ver los comandos completos. Cada comando selecciona las dos skills de carrydown y el agente nombrado. Usted sigue revisando la confirmación del instalador.

<details>
<summary>Claude Code</summary>

**Este proyecto:** ejecute esto desde la carpeta de su proyecto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code
```

**Todos sus proyectos:** ejecute esto en su lugar para una instalación personal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code --global
```

</details>

<details>
<summary>GitHub Copilot</summary>

**Este proyecto:** ejecute esto desde la carpeta de su proyecto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot
```

**Todos sus proyectos:** ejecute esto en su lugar para una instalación personal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot --global
```

</details>

<details>
<summary>Cursor</summary>

**Este proyecto:** ejecute esto desde la carpeta de su proyecto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor
```

**Todos sus proyectos:** ejecute esto en su lugar para una instalación personal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor --global
```

</details>

<details>
<summary>Codex</summary>

**Este proyecto:** ejecute esto desde la carpeta de su proyecto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex
```

**Todos sus proyectos:** ejecute esto en su lugar para una instalación personal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex --global
```

</details>

<details>
<summary>Gemini CLI</summary>

**Este proyecto:** ejecute esto desde la carpeta de su proyecto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli
```

**Todos sus proyectos:** ejecute esto en su lugar para una instalación personal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli --global
```

</details>

<details>
<summary>IBM Bob</summary>

**Este proyecto:** ejecute esto desde la carpeta de su proyecto.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob
```

**Todos sus proyectos:** ejecute esto en su lugar para una instalación personal.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob --global
```

</details>

## Instalación manual, sin Node.js

<details>
<summary>Pasos de instalación y carpetas de destino</summary>

Use esta ruta si no puede instalar Node.js. Sigue necesitando un agente de programación, Python y Git para planificar con carrydown. Omita los comandos `npx` de la guía de instalación.

1. Abra [el repositorio de carrydown](https://github.com/sct-will/carrydown) en su navegador. Elija **Code** y después **Download ZIP**.
2. Extraiga el archivo descargado. Abra la carpeta extraída y después abra `skills`. Contiene `carrydown-ground-truth` y `carrydown-plan-to-github`.
3. Busque su agente en la tabla de destinos que aparece más abajo. Elija la columna del proyecto para este proyecto, o la columna de la carpeta personal para una instalación personal. Cree las carpetas de destino si no existen. En Windows, su carpeta personal suele estar en `C:\Users\` seguido del nombre de su cuenta.
4. Copie las dos carpetas completas de las skills en ese destino. Copie todo su contenido junto, incluidos `SKILL.md`, `scripts`, `templates` y `references`. Si copia solo `SKILL.md`, los scripts quedan fuera.
5. Si las carpetas que empiezan por un punto están ocultas, pulse Comando, Mayúsculas y Punto en el Finder de macOS. En el Explorador de archivos de Windows, active **Hidden items** (Elementos ocultos) en el menú View (Vista). En muchos gestores de archivos de Linux, Control y H muestra los archivos ocultos.
6. Abra cada carpeta de skill copiada y confirme que `SKILL.md` y sus carpetas auxiliares están dentro. Por ejemplo, una instalación en el proyecto que usa la carpeta de skills compartida tiene `.agents/skills/carrydown-ground-truth/SKILL.md` y `.agents/skills/carrydown-plan-to-github/SKILL.md`.
7. Cierre y vuelva a abrir su agente en la carpeta del proyecto. Continúe en [comenzar su plan](setup.md#comenzar-su-plan). Si el agente no reconoce la primera skill, use la frase de inicio explícita de [la guía de solución de problemas](troubleshooting.md#el-agente-no-ve-las-skills).

Un punto al principio del nombre de una carpeta significa que puede estar oculta. `~/` significa su carpeta personal, como `/Users/your-name/` en macOS o `C:\Users\your-name\` en Windows.

| Agente | Dentro de la carpeta de su proyecto | Dentro de su carpeta personal |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| GitHub Copilot | `.agents/skills/` | `~/.copilot/skills/` |
| Cursor | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `.agents/skills/` | `~/.gemini/skills/` |
| IBM Bob | `.bob/skills/` | `~/.bob/skills/` |

</details>

<details>
<summary>Ver las skills de antemano o instalarlas para todos los agentes</summary>

**Vista previa antes de instalar.** Esto enumera las skills disponibles de carrydown. No las instala.

```bash
npx skills add sct-will/carrydown --list
```

**Instalar para todos los agentes compatibles.** Esto instala las dos skills para todos los agentes en el ámbito del proyecto y omite las solicitudes de confirmación del instalador. Úselo solo cuando quiera esa instalación más amplia.

```bash
npx skills add sct-will/carrydown --all
```

Para la instalación habitual, use la ruta predeterminada de la guía de instalación.

</details>
