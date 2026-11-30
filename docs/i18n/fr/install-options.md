# Autres options d’installation

Cette page s’adresse au responsable du plan qui souhaite une autre portée d’installation, doit nommer l’agent explicitement ou ne peut pas installer Node.js. La plupart des gens suivent plutôt [la voie par défaut du guide d’installation](setup.md#installer-les-deux-skills).

La voie par défaut du guide d’installation installe les deux skills pour un agent dans un projet. N’utilisez ces options que si vous voulez une autre portée, devez choisir un agent explicitement ou ne pouvez pas utiliser le programme d’installation. Après une installation alternative, continuez avec [vérifier l’installation](setup.md#vérifier-linstallation), ou avec [commencer votre plan](setup.md#commencer-votre-plan) après une installation manuelle.

## Choisir où installer

**Ce projet est le point de départ recommandé.** Les skills sont disponibles dans le dossier du projet où vous exécutez la commande. Ouvrez ce dossier chaque fois que vous utilisez carrydown.

**Tous vos projets correspond à une installation personnelle.** Les skills sont alors disponibles pour votre agent dans tous les projets de cet ordinateur. Ils ne sont pas installés pour d’autres personnes. Choisissez une seule portée : vous n’avez pas besoin d’exécuter les deux commandes.

Ouvrez ci-dessous l’entrée de votre agent pour obtenir les commandes complètes. Chaque commande sélectionne les deux skills carrydown et l’agent nommé. Vous relisez quand même la confirmation du programme d’installation.

<details>
<summary>Claude Code</summary>

**Ce projet :** exécutez cette commande depuis le dossier de votre projet.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code
```

**Tous vos projets :** exécutez plutôt cette commande pour une installation personnelle.

```bash
npx skills add sct-will/carrydown --skill '*' --agent claude-code --global
```

</details>

<details>
<summary>GitHub Copilot</summary>

**Ce projet :** exécutez cette commande depuis le dossier de votre projet.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot
```

**Tous vos projets :** exécutez plutôt cette commande pour une installation personnelle.

```bash
npx skills add sct-will/carrydown --skill '*' --agent github-copilot --global
```

</details>

<details>
<summary>Cursor</summary>

**Ce projet :** exécutez cette commande depuis le dossier de votre projet.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor
```

**Tous vos projets :** exécutez plutôt cette commande pour une installation personnelle.

```bash
npx skills add sct-will/carrydown --skill '*' --agent cursor --global
```

</details>

<details>
<summary>Codex</summary>

**Ce projet :** exécutez cette commande depuis le dossier de votre projet.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex
```

**Tous vos projets :** exécutez plutôt cette commande pour une installation personnelle.

```bash
npx skills add sct-will/carrydown --skill '*' --agent codex --global
```

</details>

<details>
<summary>Gemini CLI</summary>

**Ce projet :** exécutez cette commande depuis le dossier de votre projet.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli
```

**Tous vos projets :** exécutez plutôt cette commande pour une installation personnelle.

```bash
npx skills add sct-will/carrydown --skill '*' --agent gemini-cli --global
```

</details>

<details>
<summary>IBM Bob</summary>

**Ce projet :** exécutez cette commande depuis le dossier de votre projet.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob
```

**Tous vos projets :** exécutez plutôt cette commande pour une installation personnelle.

```bash
npx skills add sct-will/carrydown --skill '*' --agent bob --global
```

</details>

## Installation manuelle, sans Node.js

<details>
<summary>Étapes d’installation et dossiers de destination</summary>

Suivez cette voie si vous ne pouvez pas installer Node.js. Vous avez toujours besoin d’un agent de programmation, de Python et de Git pour planifier avec carrydown. Ignorez les commandes `npx` du guide d’installation.

1. Ouvrez [le dépôt carrydown](https://github.com/sct-will/carrydown) dans votre navigateur. Choisissez **Code**, puis **Download ZIP**.
2. Décompressez l’archive téléchargée. Ouvrez le dossier extrait, puis ouvrez `skills`. Il contient `carrydown-ground-truth` et `carrydown-plan-to-github`.
3. Trouvez votre agent dans le tableau des destinations ci-dessous. Choisissez la colonne du projet pour ce projet, ou la colonne du dossier personnel pour une installation personnelle. Créez les dossiers de destination s’ils n’existent pas. Sous Windows, votre dossier personnel se trouve généralement sous `C:\Users\` suivi du nom de votre compte.
4. Copiez les deux dossiers de skill complets dans cette destination. Copiez tout leur contenu ensemble, y compris `SKILL.md`, `scripts`, `templates` et `references`. Si vous ne copiez que `SKILL.md`, les scripts manquent.
5. Si les dossiers dont le nom commence par un point sont masqués, appuyez sur Commande, Majuscule et Point dans le Finder de macOS. Dans l’Explorateur de fichiers de Windows, activez **Éléments masqués** (Hidden items) dans le menu Affichage. Dans de nombreux gestionnaires de fichiers sous Linux, Contrôle et H affichent les fichiers masqués.
6. Ouvrez chaque dossier de skill copié et vérifiez que `SKILL.md` et ses dossiers annexes s’y trouvent. Par exemple, une installation de projet qui utilise le dossier de skills partagé contient `.agents/skills/carrydown-ground-truth/SKILL.md` et `.agents/skills/carrydown-plan-to-github/SKILL.md`.
7. Fermez puis rouvrez votre agent dans le dossier du projet. Continuez à [commencer votre plan](setup.md#commencer-votre-plan). Si l’agent ne reconnaît pas le premier skill, utilisez la phrase de démarrage explicite du [guide de dépannage](troubleshooting.md#lagent-ne-voit-pas-les-skills).

Un point au début d’un nom de dossier signifie qu’il peut être masqué. `~/` désigne votre dossier personnel, par exemple `/Users/your-name/` sous macOS ou `C:\Users\your-name\` sous Windows.

| Agent | Dans le dossier de votre projet | Dans votre dossier personnel |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| GitHub Copilot | `.agents/skills/` | `~/.copilot/skills/` |
| Cursor | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `.agents/skills/` | `~/.gemini/skills/` |
| IBM Bob | `.bob/skills/` | `~/.bob/skills/` |

</details>

<details>
<summary>Prévisualiser les skills ou installer pour tous les agents</summary>

**Prévisualiser avant d’installer.** Cette commande liste les skills disponibles dans carrydown. Elle ne les installe pas.

```bash
npx skills add sct-will/carrydown --list
```

**Installer pour tous les agents pris en charge.** Cette commande installe les deux skills pour tous les agents, à la portée du projet, et ignore les demandes de confirmation du programme d’installation. Ne l’utilisez que si vous voulez cette installation plus large.

```bash
npx skills add sct-will/carrydown --all
```

Pour l’installation habituelle, suivez la voie par défaut du guide d’installation.

</details>
