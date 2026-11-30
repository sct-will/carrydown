# Weitere Installationsoptionen

Diese Seite richtet sich an Planverantwortliche, die einen anderen Installationsumfang möchten, den Agenten ausdrücklich angeben müssen oder Node.js nicht installieren können. Die meisten nutzen stattdessen [den Standardweg in der Einrichtungsanleitung](setup.md#die-beiden-skills-installieren).

Der Standardweg in der Einrichtungsanleitung installiert beide Skills für einen Agenten in einem Projekt. Nutzen Sie diese Optionen nur, wenn Sie einen anderen Umfang möchten, einen Agenten ausdrücklich auswählen müssen oder den Installer nicht verwenden können. Fahren Sie nach einer alternativen Installation mit [die Installation prüfen](setup.md#die-installation-prüfen) fort, nach einer manuellen Installation mit [Ihren Plan beginnen](setup.md#ihren-plan-beginnen).

## Installationsort wählen

**Dieses Projekt ist der empfohlene Ausgangspunkt.** Die Skills stehen in dem Projektordner zur Verfügung, in dem Sie den Befehl ausführen. Öffnen Sie diesen Ordner immer, wenn Sie carrydown verwenden.

**Alle Ihre Projekte ist eine persönliche Installation.** Damit stehen die Skills Ihrem Agenten in allen Projekten auf diesem Computer zur Verfügung. Für andere Personen werden sie dadurch nicht installiert. Wählen Sie einen Umfang; Sie müssen nicht beide Befehle ausführen.

Öffnen Sie unten den Eintrag Ihres Agenten, um die vollständigen Befehle zu sehen. Jeder Befehl wählt beide carrydown-Skills und den genannten Agenten aus. Die Bestätigung des Installers prüfen Sie trotzdem selbst.

<details>
<summary>Claude Code</summary>

**Dieses Projekt:** Führen Sie diesen Befehl in Ihrem Projektordner aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code
```

**Alle Ihre Projekte:** Führen Sie stattdessen diesen Befehl für eine persönliche Installation aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code --global
```

</details>

<details>
<summary>GitHub Copilot</summary>

**Dieses Projekt:** Führen Sie diesen Befehl in Ihrem Projektordner aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot
```

**Alle Ihre Projekte:** Führen Sie stattdessen diesen Befehl für eine persönliche Installation aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot --global
```

</details>

<details>
<summary>Cursor</summary>

**Dieses Projekt:** Führen Sie diesen Befehl in Ihrem Projektordner aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor
```

**Alle Ihre Projekte:** Führen Sie stattdessen diesen Befehl für eine persönliche Installation aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor --global
```

</details>

<details>
<summary>Codex</summary>

**Dieses Projekt:** Führen Sie diesen Befehl in Ihrem Projektordner aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex
```

**Alle Ihre Projekte:** Führen Sie stattdessen diesen Befehl für eine persönliche Installation aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex --global
```

</details>

<details>
<summary>Gemini CLI</summary>

**Dieses Projekt:** Führen Sie diesen Befehl in Ihrem Projektordner aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli
```

**Alle Ihre Projekte:** Führen Sie stattdessen diesen Befehl für eine persönliche Installation aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli --global
```

</details>

<details>
<summary>IBM Bob</summary>

**Dieses Projekt:** Führen Sie diesen Befehl in Ihrem Projektordner aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob
```

**Alle Ihre Projekte:** Führen Sie stattdessen diesen Befehl für eine persönliche Installation aus.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob --global
```

</details>

## Manuelle Installation, ohne Node.js

<details>
<summary>Installationsschritte und Zielordner</summary>

Nutzen Sie diesen Weg, wenn Sie Node.js nicht installieren können. Um carrydown für die Planung zu verwenden, brauchen Sie trotzdem einen Coding-Agenten, Python und Git. Überspringen Sie die `npx`-Befehle in der Einrichtungsanleitung.

1. Öffnen Sie [das carrydown-Repository](https://github.com/sct-will/carrydown) in Ihrem Browser. Wählen Sie **Code** und dann **Download ZIP**.
2. Entpacken Sie das heruntergeladene Archiv. Öffnen Sie den entpackten Ordner und darin `skills`. Er enthält `carrydown-ground-truth` und `carrydown-plan-to-github`.
3. Suchen Sie Ihren Agenten in der Tabelle der Zielordner unten. Wählen Sie die Spalte für den Projektordner für dieses Projekt oder die Spalte für den Benutzerordner für eine persönliche Installation. Legen Sie die Zielordner an, falls sie nicht existieren. Unter Windows liegt Ihr Benutzerordner meist unter `C:\Users\`, gefolgt von Ihrem Kontonamen.
4. Kopieren Sie beide vollständigen Skill-Ordner in dieses Ziel. Kopieren Sie ihren gesamten Inhalt, einschließlich `SKILL.md`, `scripts`, `templates` und `references`. Wenn Sie nur `SKILL.md` kopieren, fehlen die Skripte.
5. Wenn Ordner, deren Name mit einem Punkt beginnt, ausgeblendet sind, drücken Sie im macOS-Finder Befehl, Umschalt und Punkt. Aktivieren Sie im Windows-Explorer im Menü Ansicht die Option **Ausgeblendete Elemente**. In vielen Linux-Dateimanagern zeigt Strg und H ausgeblendete Dateien an.
6. Öffnen Sie jeden kopierten Skill-Ordner und prüfen Sie, dass `SKILL.md` und die zugehörigen Ordner darin liegen. Eine Projektinstallation mit dem gemeinsamen Skills-Ordner enthält zum Beispiel `.agents/skills/carrydown-ground-truth/SKILL.md` und `.agents/skills/carrydown-plan-to-github/SKILL.md`.
7. Schließen Sie Ihren Agenten und öffnen Sie ihn im Projektordner erneut. Fahren Sie bei [Ihren Plan beginnen](setup.md#ihren-plan-beginnen) fort. Wenn der Agent den ersten Skill nicht erkennt, verwenden Sie die ausdrückliche Startformulierung aus [der Fehlerbehebung](troubleshooting.md#der-agent-sieht-die-skills-nicht).

Ein Punkt am Anfang eines Ordnernamens bedeutet, dass der Ordner ausgeblendet sein kann. `~/` steht für Ihren Benutzerordner, etwa `/Users/your-name/` unter macOS oder `C:\Users\your-name\` unter Windows.

| Agent | In Ihrem Projektordner | In Ihrem Benutzerordner |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| GitHub Copilot | `.agents/skills/` | `~/.copilot/skills/` |
| Cursor | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `.agents/skills/` | `~/.gemini/skills/` |
| IBM Bob | `.bob/skills/` | `~/.bob/skills/` |

</details>

<details>
<summary>Die Skills vorab ansehen oder für jeden Agenten installieren</summary>

**Vor der Installation ansehen.** Dieser Befehl listet die Skills auf, die carrydown anbietet. Er installiert sie nicht.

```bash
npx skills add sct-will/carrydown --list
```

**Für jeden unterstützten Agenten installieren.** Dieser Befehl installiert beide Skills für alle Agenten im Projektumfang und überspringt die Bestätigungsabfragen des Installers. Verwenden Sie ihn nur, wenn Sie diese breitere Installation wirklich möchten.

```bash
npx skills add sct-will/carrydown --all
```

Für die übliche Installation verwenden Sie den Standardweg in der Einrichtungsanleitung.

</details>
