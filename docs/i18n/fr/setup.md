# Installer carrydown et commencer votre premier plan

## Ce que cela vous apporte, et ce que cela demande

- **Ce que vous obtenez.** La page du plan dans votre navigateur, une spécification par élément de travail, les issues GitHub et le tableau de projet, ainsi que le skill des ingénieurs. [La visite guidée de l’exemple](https://carriedcontext.dev/sample/) montre chacun de ces éléments.
- **À qui cela convient.** Aux nouveaux projets, et aux nouvelles phases de bases de code existantes. La conversion d’un tableau déjà en cours n’est pas prise en charge aujourd’hui.
- **Ce dont vous avez besoin, et quand.** Pour commencer : un agent de programmation et les outils du programme d’installation indiqués dans [le chemin court](#le-chemin-court). La planification en local ne demande aucun jeton GitHub. Pour publier : un dépôt GitHub sur lequel vous pouvez écrire, l’autorisation de créer des issues et des Projects, et un jeton. Un tableau appartenant à votre compte utilisateur demande un jeton classique avec les portées `repo` et `project`. Vous enregistrez le jeton dans un fichier texte brut ou vous le collez à une invite dans votre propre terminal, jamais dans la conversation, comme le montre [la section sur le jeton](plan-owner-guide.md#le-jeton). Si certains documents sont confidentiels, un administrateur de votre organisation met d’abord en place [la voie privée](organization-setup.md).
- **Le premier résultat utile.** Après l’entretien, un brouillon de plan dont les éléments de travail citent leurs sections sources, que vous relisez sous forme de page dans votre navigateur.
- **Ce que cela coûte.** La consommation du modèle de votre agent de programmation, qui augmente avec vos documents, vos éléments de travail et vos mises à jour. Il n’existe pas encore de chiffres mesurés. [La FAQ](https://carriedcontext.dev/faq/#cost) nomme les facteurs de coût.
- **Si vous vous arrêtez en cours de route.** Ouvrez le même dossier de projet dans une nouvelle session de l’agent et demandez "What's next?" (et maintenant ?). L’agent vous dit où en est le projet. Une mise à jour inachevée reprend avec "Resume the project update.", comme le montre [reprendre une mise à jour du projet](recovery.md#reprendre-une-mise-à-jour-du-projet).

## Le chemin court

1. **Ce dont vous avez besoin.** Un agent de programmation qui prend en charge les Agent Skills, ainsi que Node.js 22.20 ou ultérieur et Git pour le programme d’installation en une ligne. Pour les vérifier à la main, les étapes pour [macOS](#macos), [Windows](#windows) et [Linux](#linux) donnent la commande de chacun. Si vous ne pouvez pas installer Node.js, utilisez l’[installation manuelle](install-options.md#installation-manuelle-sans-nodejs). Vous n’avez pas besoin d’installer Python au préalable : le skill vérifie Python et Git au démarrage, et propose d’installer Python après votre accord. La publication demande un dépôt GitHub sur lequel vous pouvez écrire, l’autorisation de créer des issues et des Projects, et un jeton au moment de publier. La planification en local n’exige rien de tout cela.
2. **Où saisir la commande d’installation.** Dans votre terminal, dans le dossier de votre projet, une seule fois. [Ouvrir le dossier de votre projet](#ouvrir-le-dossier-de-votre-projet) montre comment faire. Choisissez les deux skills, votre agent et la portée du projet, comme le montre [installer les deux skills](#installer-les-deux-skills) :

   ```bash
   npx skills add sct-will/carrydown
   ```

3. **Comment savoir que cela a fonctionné.** Le récapitulatif du programme d’installation nomme `carrydown-ground-truth` et `carrydown-plan-to-github`. Démarrez une nouvelle session de l’agent dans le même dossier et dites la phrase de l’étape 4. L’agent liste vos fichiers, puis demande qui peut les voir dans une réponse qui commence par `carrydown: interview, step 0 of 6`. Si aucune réponse ne contient cette ligne, l’agent n’a pas chargé le skill : consultez [l’agent ne voit pas les skills](troubleshooting.md#lagent-ne-voit-pas-les-skills).
4. **Que dire pour commencer.** Dans la conversation de l’agent, dites ceci et donnez les chemins de vos documents :

   > Set up a project plan from these documents.

   (Établissez un plan de projet à partir de ces documents.)

5. **Ce qu’il faut avoir sous la main.** L’emplacement de vos documents et les réponses décrites dans [ce que l’agent vous demande](plan-owner-guide.md#ce-que-lagent-vous-demande). Si certains documents sont confidentiels, lisez [qui peut voir vos documents](#avant-dajouter-des-documents-qui-peut-les-voir) avant de copier quoi que ce soit dans un projet.

## Définitions utiles

- **Skill d’agent.** Un dossier d’instructions que votre agent de programmation charge pour effectuer un type de travail. carrydown en installe deux.
- **Node.js et npx.** Node.js est un programme gratuit qui exécute du JavaScript sur votre ordinateur, et `npx` est la commande qu’il fournit pour télécharger et exécuter le programme d’installation des skills.
- **Référentiel (ground truth).** Les documents que le projet doit respecter, comme l’architecture, les exigences et les règles de l’entreprise.
- **Piste.** Un couloir de travail dont un ingénieur est responsable, comme le back end ou le front end.
- **Jalon et démonstration.** Un jalon est un ensemble de travail qui se termine par une démonstration, une réunion où les ingénieurs montrent aux parties prenantes cette partie en fonctionnement.
- **Élément de travail.** Le plus petit travail qu’un ingénieur peut terminer et montrer, avec une spécification pour chacun.
- **Simulation (dry run).** Un aperçu de ce que ferait une commande. Elle n’écrit rien, et l’agent vous la montre avant l’exécution réelle.

Le [glossaire](plan-owner-guide.md#glossaire) donne les autres termes.

## Les étapes en détail

Suivez les étapes ci-dessous, de la préparation de l’ordinateur jusqu’à votre première conversation avec carrydown. Elles comprennent l’installation et la vérification.

**Mon ordinateur est prêt :** passez directement à [ouvrir le dossier de votre projet](#ouvrir-le-dossier-de-votre-projet).

**Les skills sont déjà installés :** passez directement à [qui peut voir vos documents](#avant-dajouter-des-documents-qui-peut-les-voir), puis à [commencer votre plan](#commencer-votre-plan).

[Python](#avant-tout-python) | [Choisir un agent](#choisir-un-agent-de-programmation) | [Préparer votre ordinateur](#préparer-votre-ordinateur) | [Ouvrir un projet](#ouvrir-le-dossier-de-votre-projet) | [Installer](#installer-les-deux-skills) | [Vérifier](#vérifier-linstallation) | [Qui peut voir vos documents](#avant-dajouter-des-documents-qui-peut-les-voir) | [Commencer un plan](#commencer-votre-plan) | [Autres options](install-options.md) | [Configuration de l’organisation](organization-setup.md) | [Obtenir de l’aide](#quand-quelque-chose-ne-fonctionne-pas)

## Avant tout : Python

Les scripts carrydown ont besoin de Python 3.9 ou ultérieur. Vous n’êtes pas obligé de l’installer au préalable. Quand vous démarrez un skill, votre agent vérifie la présence de Python et, s’il est absent ou trop ancien, demande une fois : « Python est nécessaire pour exécuter les scripts carrydown. L’installer maintenant ? » Répondez oui, et il installe Python avec le programme d’installation officiel pour votre système, en vous indiquant chaque étape sur laquelle cliquer. Répondez non, et il s’arrête et explique ce qui ne peut pas fonctionner sans Python.

Si vous préférez le faire vous-même, ou si votre agent n’est pas encore configuré, suivez la section consacrée à votre système. Les liens mènent à python.org, le site officiel de Python.

### Python sous macOS

1. **Ouvrez Terminal.** Appuyez en même temps sur Commande et Espace, tapez `Terminal`, puis appuyez sur Retour.
2. **Vérifiez la présence de Python.** Tapez ceci et appuyez sur Retour :

   ```bash
   python3 --version
   ```

   Si la commande affiche `Python 3.9` ou ultérieur, par exemple `Python 3.12.4`, c’est terminé. Si une fenêtre propose des outils de développement, si un message indique que la commande est introuvable, ou si la version est antérieure à 3.9, continuez.
3. **Installez-le.** Si vous utilisez Homebrew, exécutez `brew install python`. Sinon, [téléchargez le programme d’installation officiel](https://www.python.org/ftp/python/3.15.2/python-3.15.2-macos11.pkg), double-cliquez sur le fichier téléchargé, suivez les instructions et saisissez le mot de passe de l’ordinateur quand il vous est demandé. La [page de téléchargement pour macOS](https://www.python.org/downloads/macos/) indique toujours la version la plus récente. Si le programme d’installation ne s’ouvre pas, exécutez `xcode-select --install` et suivez la fenêtre d’Apple.
4. **Vérifiez à nouveau dans une nouvelle fenêtre.** Fermez Terminal, rouvrez-le et refaites la vérification de l’étape 2.

### Python sous Windows

1. **Ouvrez PowerShell.** Cliquez sur le bouton Démarrer, tapez `PowerShell`, puis cliquez sur Windows PowerShell.
2. **Vérifiez la présence de Python.** Tapez ceci et appuyez sur Entrée :

   ```powershell
   py -3 --version
   ```

   Si la commande affiche `Python 3.9` ou ultérieur, c’est terminé. Si elle indique que la commande est introuvable, ouvre le Microsoft Store ou affiche une version plus ancienne, continuez.
3. **Installez-le.** Windows 10 et 11 comprennent un outil appelé winget. Exécutez :

   ```powershell
   winget install --id Python.Python.3.12 -e --source winget
   ```

   Si winget n’est pas disponible, [téléchargez le programme d’installation officiel](https://www.python.org/ftp/python/3.15.2/python-3.15.2-amd64.exe) (sur un processeur ARM, [utilisez celui-ci](https://www.python.org/ftp/python/3.15.2/python-3.15.2-arm64.exe)), double-cliquez dessus et cochez la case "Add python.exe to PATH" sur le premier écran avant de cliquer sur Install Now. Si votre ordinateur bloque le programme d’installation, envoyez la [page de téléchargement pour Windows](https://www.python.org/downloads/windows/) à votre administrateur et demandez-lui d’installer Python 3.9 ou ultérieur.
4. **Vérifiez à nouveau dans une nouvelle fenêtre.** Fermez PowerShell, rouvrez-le et refaites la vérification de l’étape 2.

### Python sous Linux

Ouvrez Terminal depuis le menu de vos applications et exécutez `python3 --version`. S’il est absent ou antérieur à 3.9, installez-le avec votre gestionnaire de paquets, par exemple `sudo apt install python3` sous Debian ou Ubuntu, ou `sudo dnf install python3` sous Fedora, ou demandez à votre administrateur. La [page de la version](https://www.python.org/downloads/release/python-3152/) liste tous les fichiers officiels.

Les commandes de cette documentation sont écrites pour macOS et Linux. Sous Windows, votre agent utilise la forme Windows de chaque commande issue de sa prévérification, donc vous n’avez jamais à les traduire.

## Choisir un agent de programmation

Choisissez un agent de programmation qui prend en charge les Agent Skills, qui peut lire et modifier les fichiers du projet et qui peut exécuter des commandes. carrydown utilise ces capacités pour rédiger et vérifier le plan.

Si votre équipe en utilise déjà un, commencez par celui-là. Sinon, choisissez-en un dans cette liste d’installation et suivez ses instructions officielles de configuration. Installez-le et connectez-vous, puis poursuivez ci-dessous. Son compte, son abonnement et les autorisations de votre organisation sont indépendants de carrydown.

| Agent | Instructions officielles de configuration |
| --- | --- |
| Claude Code | [Installer et se connecter](https://code.claude.com/docs/en/quickstart) |
| GitHub Copilot | [Configurer l’agent dans votre éditeur](https://code.visualstudio.com/docs/setup/copilot) |
| Cursor | [Prise en main](https://cursor.com/docs) |
| Codex | [Installer et se connecter](https://developers.openai.com/codex/quickstart) |
| Gemini CLI | [Installer l’agent](https://geminicli.com/docs/get-started/installation/) |
| IBM Bob | [Télécharger et prendre en main](https://www.ibm.com/products/bob) |

Le programme d’installation prend en charge [d’autres agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Utilisez le mode projet local de l’agent pour cette présentation. Si votre équipe utilise un espace de travail distant, préparez plutôt cet espace : les fichiers, les outils et les skills doivent être disponibles là où l’agent s’exécute.

## Préparer votre ordinateur

| Outil | Ce qu’il fait | Version requise |
| --- | --- | --- |
| Node.js | Fournit `npx`, qui télécharge et exécute le programme d’installation des skills. | 22.20 ou ultérieur. Pour une nouvelle installation, choisissez une version à support étendu (LTS) prise en charge. |
| Python | Exécute les scripts carrydown qui créent et vérifient les fichiers de planification. | 3.9 ou ultérieur. Pour une nouvelle installation, choisissez une version récente de Python 3. |
| Git | Télécharge les skills et enregistre les modifications du plan. | Utilisez une version récente fournie pour votre système. |

Choisissez votre système : [macOS](#macos), [Windows](#windows) ou [Linux](#linux). Ces outils sont gratuits. Votre agent de programmation peut nécessiter un abonnement distinct. Pour l’[installation manuelle sans Node.js](install-options.md#installation-manuelle-sans-nodejs), ignorez Node.js et préparez Python et Git avant d’ouvrir le dossier de votre projet.

Exécutez les commandes ci-dessous dans votre terminal, une ligne à la fois. En cas de commande introuvable ou d’erreur d’installation, consultez l’[aide à l’installation](troubleshooting.md#installation).

### macOS

1. **Ouvrez Terminal.** Appuyez sur Commande et Espace, tapez `Terminal`, puis appuyez sur Retour.
2. **Vérifiez la présence de Node.js.** Exécutez :

   ```bash
   node --version
   ```

   Vérifiez que Node.js est en version 22.20 ou ultérieure. Si la commande est introuvable ou si la version est trop ancienne, ouvrez la [page de téléchargement de Node.js](https://nodejs.org/en/download). Choisissez une version LTS et le macOS Installer (`.pkg`). Ouvrez le fichier téléchargé et suivez le programme d’installation. Fermez Terminal et rouvrez-le, puis refaites la vérification.
3. **Vérifiez la présence de Python.** Suivez [Python sous macOS](#python-sous-macos) ci-dessus.
4. **Vérifiez la présence de Git.** Exécutez :

   ```bash
   git --version
   ```

   Si macOS propose les outils de développement en ligne de commande, cliquez sur Installer et attendez la fin de l’installation. Si Git est toujours absent, exécutez :

   ```bash
   xcode-select --install
   ```

   Suivez la fenêtre d’installation, puis refaites la vérification de Git. Consultez [les instructions de Git pour macOS](https://git-scm.com/install/mac) si l’installation ne se termine pas.

Fermez et rouvrez votre agent de programmation après avoir installé des logiciels, afin qu’il trouve les nouveaux outils. Continuez avec [ouvrir le dossier de votre projet](#ouvrir-le-dossier-de-votre-projet).

### Windows

1. **Ouvrez PowerShell.** Cliquez sur Démarrer, tapez `PowerShell`, puis ouvrez Windows PowerShell ou PowerShell. Vous saisirez les commandes ci-dessous dans cette fenêtre.
2. **Vérifiez la présence de Node.js.** Exécutez :

   ```powershell
   node --version
   ```

   Recherchez la version 22.20 ou ultérieure, par exemple `v24.0.0`. Si Node.js est absent ou trop ancien, ouvrez la [page de téléchargement de Node.js](https://nodejs.org/en/download). Choisissez une version LTS et le Windows Installer (`.msi`). Ouvrez le fichier téléchargé et suivez le programme d’installation. Fermez PowerShell et rouvrez-le, puis refaites la vérification.
3. **Vérifiez la présence de Python.** Suivez [Python sous Windows](#python-sous-windows) ci-dessus.
4. **Vérifiez la présence de Git.** Exécutez :

   ```powershell
   git --version
   ```

   Si la commande n’est pas reconnue, téléchargez et exécutez le programme d’installation de [Git for Windows](https://git-scm.com/install/windows). Les choix par défaut conviennent à cette présentation. Fermez PowerShell et rouvrez-le, puis refaites la vérification.

Fermez et rouvrez votre agent de programmation après avoir installé des logiciels, afin qu’il trouve les nouveaux outils. Continuez avec [ouvrir le dossier de votre projet](#ouvrir-le-dossier-de-votre-projet).

### Linux

1. **Ouvrez Terminal** depuis le menu de vos applications.
2. **Vérifiez les outils.** Exécutez chaque commande séparément :

   ```bash
   node --version
   python3 --version
   git --version
   ```

   Il vous faut Node.js 22.20 ou ultérieur, Python 3.9 ou ultérieur, et un résultat qui commence par `git version`. N’installez pas un outil qui répond déjà à l’exigence.
3. **Installez Python ou Git s’ils manquent.** Sous Debian ou Ubuntu, exécutez :

   ```bash
   sudo apt update
   sudo apt install python3 git
   ```

   Sous Fedora, utilisez plutôt :

   ```bash
   sudo dnf install python3 git
   ```

   Ces commandes demandent des privilèges d’administrateur. La saisie du mot de passe peut être masquée. Pour les autres distributions, suivez [le guide de Python pour Unix](https://docs.python.org/3/using/unix.html) et [les instructions de Git pour Linux](https://git-scm.com/install/linux).
4. **Installez Node.js s’il manque ou s’il est trop ancien.** Ouvrez la [page de téléchargement de Node.js](https://nodejs.org/en/download), sélectionnez Linux et une version LTS, et suivez les instructions correspondant à votre méthode d’installation. Les paquets des distributions peuvent être plus anciens que ce qu’exige carrydown. Vérifiez le résultat avec `node --version`. Si vous avez besoin d’aide pour choisir une méthode, demandez à votre administrateur système Node.js 22.20 ou ultérieur avec `npx` disponible.

Fermez et rouvrez votre terminal et votre agent de programmation après avoir installé des logiciels, puis refaites les vérifications. Poursuivez ci-dessous dès que les trois outils sont disponibles.

## Ouvrir le dossier de votre projet

Utilisez un projet logiciel existant, ou créez un dossier dédié au plan.

1. **Choisissez un dossier.** Pour partir de zéro, utilisez le Finder sous macOS, l’Explorateur de fichiers sous Windows ou votre gestionnaire de fichiers sous Linux pour créer un dossier nommé `carrydown-plan` dans Documents. Si vous avez déjà un projet, utilisez plutôt ce dossier.

   **Si vous planifiez dans un nouveau dossier,** la publication demandera plus tard un dépôt GitHub. Avant de dire "Put the plan on GitHub." (mettre le plan sur GitHub), faites vous-même trois choses. Créez le dépôt sur GitHub s’il n’existe pas encore. Ajoutez-le comme remote `origin` du dossier, avec la branche qui contiendra les fichiers de planification extraite. Assurez-vous que git peut l’atteindre depuis cet ordinateur, au moyen de votre gestionnaire d’identifiants, d’une clé ou de l’authentification unique de votre organisation. L’agent ne fait rien de tout cela. Quand git ne peut pas atteindre le dépôt, l’agent s’arrête et vous demande de configurer l’accès git. Une fois que git peut l’atteindre, l’agent demande votre accord avant de commiter et de pousser les fichiers diffusés. La planification en local n’exige rien de tout cela.
2. **Ouvrez-le dans votre agent de programmation.** Utilisez la commande Open Folder ou Open Project de l’application. Si votre agent s’exécute dans un terminal, ouvrez un terminal dans le dossier et démarrez l’agent en suivant ses instructions de configuration.
3. **Ouvrez un terminal dans ce dossier.** Si votre application a un menu Terminal, ouvrez-y un nouveau terminal. Sinon, ouvrez le terminal de votre système, tapez `cd` suivi d’une espace, puis faites glisser le dossier du projet dans le terminal. Conservez le chemin inséré et ses guillemets, puis appuyez sur Entrée. Si le glisser-déposer n’est pas possible, copiez le chemin complet du dossier depuis votre gestionnaire de fichiers et collez-le après `cd `, entre guillemets.
4. **Vérifiez l’emplacement.** Sous macOS ou Linux, exécutez :

   ```bash
   pwd
   ```

   Dans Windows PowerShell, exécutez :

   ```powershell
   Get-Location
   ```

   Le chemin affiché doit se terminer par le nom du dossier de votre projet. S’il pointe ailleurs, revenez à l’étape 3 avant d’installer.

Exécutez les commandes de terminal suivantes depuis ce dossier. Si votre agent de programmation occupe le terminal, utilisez un second terminal ouvert dans le même dossier pour l’installation.

## Installer les deux skills

Exécutez ceci depuis le dossier de votre projet :

```bash
npx skills add sct-will/carrydown
```

Le programme d’installation télécharge les skills dans votre projet. L’installation demande une connexion internet, mais aucun jeton GitHub.

Les choix proposés peuvent varier selon la version du programme d’installation. Utilisez ces réponses lorsqu’ils apparaissent :

| Si le programme d’installation vous demande | Choisissez |
| --- | --- |
| De télécharger ou d’exécuter le paquet `skills` | Confirmez pour continuer. |
| Quels skills installer | `carrydown-ground-truth` et `carrydown-plan-to-github`, les deux. |
| Quel agent utiliser | L’agent de programmation que vous avez ouvert pour ce projet. |
| La portée de l’installation | **Project**, pour que les skills soient installés pour ce dossier. |
| La méthode d’installation | **Symlink**, la valeur par défaut recommandée. Elle crée des liens vers une seule copie de chaque skill. Si votre ordinateur n’autorise pas les liens, choisissez plutôt **Copy**. |
| De confirmer l’installation | Vérifiez les skills, l’agent et la portée du projet sélectionnés, puis confirmez. |

Utilisez les touches fléchées pour vous déplacer dans les menus du terminal. Dans une liste à choix multiples, la barre d’espace sélectionne ou désélectionne généralement un choix, et Entrée permet de continuer. Suivez les indications de touches affichées par votre programme d’installation.

Attendez que le programme d’installation signale la fin de l’installation et que le terminal soit prêt pour une autre commande. Les noms des deux skills doivent figurer dans son récapitulatif d’installation. Des résultats d’analyse de sécurité peuvent aussi apparaître. Le [guide de sécurité](security.md#ce-que-montre-skillssh), facultatif, les explique.

Il n’y a pas de troisième skill à installer. Le premier skill, `carrydown-ground-truth`, couvre la planification initiale et les mises à jour ultérieures, et le second, `carrydown-plan-to-github`, publie. Le skill des ingénieurs généré s’installe séparément.

Pour modifier plus tard les skills installés, relancez le programme d’installation.

Si votre agent ne figure pas dans la liste de choix, utilisez sa [commande d’installation complète](install-options.md#choisir-où-installer). Passez ensuite à la vérification de l’installation.

## Vérifier l’installation

Depuis le même dossier de projet, exécutez :

```bash
npx skills list
```

Recherchez `carrydown-ground-truth` et `carrydown-plan-to-github`. D’autres skills peuvent aussi apparaître. Une installation personnelle se vérifie plutôt ainsi :

```bash
npx skills list --global
```

La liste confirme les fichiers installés. Pour que l’agent les charge, fermez et rouvrez l’application, ou terminez la session actuelle de l’agent et démarrez-en une nouvelle. Ouvrez le même dossier de projet. Si l’agent ne peut toujours utiliser aucun des deux skills, suivez [l’agent ne voit pas les skills](troubleshooting.md#lagent-ne-voit-pas-les-skills).

## Avant d’ajouter des documents : qui peut les voir

Avant de rendre ou de copier quoi que ce soit, l’agent vous pose une question :

> Toutes les personnes qui peuvent lire ce dépôt peuvent-elles voir tous ces documents et vos notes sur l’équipe ?

Quelle que soit votre réponse, deux limites s’appliquent. Ce qui parvient au dépôt d’ingénierie est ce que vous approuvez lors de la diffusion. Votre agent de programmation lit vos documents dans votre session, selon son traitement habituel des données, pour la planification comme pour les mises à jour.

**Si vous pouvez répondre oui, cette section est terminée pour vous.** C’est le cas de la plupart des équipes. Vous travaillez comme avant : l’agent rédige dans le dépôt, vous gardez les documents où ils sont ou dans un dossier `docs/source/` ignoré, et seuls les points suivants changent. Vos notes sur l’équipe vont dans un fichier privé sur votre machine au lieu du plan. Les originaux sont facultatifs dans le projet. Quand vous mettez le plan sur GitHub, vous approuvez un court aperçu de ce qui sera partagé, dans la même invite que la question GitHub à laquelle vous répondez déjà. Rien d’autre n’est exigé, et vous pouvez ignorer la [configuration de l’organisation](organization-setup.md), qui ne concerne que la voie privée.

Si vous voulez une copie locale des documents avec une réponse oui, utilisez `docs/source/` et ajoutez `docs/source/` à `.gitignore` avant d’y copier quoi que ce soit. L’agent ajoute cette ligne lorsqu’il met en place la structure du plan, mais pas avant. Lisez [les questions de sécurité pour les entreprises](enterprise-security.md) si vous n’êtes pas sûr de ce que carrydown protège.

<details>
<summary>Si certains documents sont confidentiels, répondez non et lisez ceci</summary>

Toutes les personnes qui peuvent lire le dépôt de votre projet peuvent lire ce que vous y commitez. Quand certains documents ne leur sont pas destinés, répondez non. Ensuite :

| | Oui | Non |
| --- | --- | --- |
| Où se fait la rédaction | Dans le dépôt, comme avant. | Dans un espace de travail privé sur votre machine, y compris pour les documents que vous déclarez partageables. Rien n’est rédigé dans le dépôt avant l’approbation. |
| Ce qui parvient au dépôt | Les rendus, le plan, les spécifications, les contextes approuvés et un reçu. Jamais les notes sur l’équipe. | Uniquement les éléments que vous approuvez après un aperçu, exportés sur une nouvelle branche. |
| Ce dont vous avez besoin | Les deux skills. | Une organisation qui a installé les éléments décrits dans [configuration de l’organisation pour la rédaction privée](organization-setup.md), et un dépôt de préproduction (staging) privé pour votre projet. |

Ce que cela signifie en pratique :

- **Gardez les documents confidentiels là où ils sont.** Donnez à l’agent leurs chemins dans le système que votre organisation utilise déjà. Ne copiez pas un document confidentiel dans le dossier du projet. Les vérifications réussissent dans un clone vierge sans les originaux.
- **Les données sur l’équipe restent privées, quelle que soit la réponse.** Les noms, les identifiants GitHub, les compétences, les préférences, les jours d’absence, les taux d’affectation et les dates de début vont dans `people.yaml`, dans l’espace de travail privé, jamais dans le plan ni dans aucun fichier du projet. Le tableau de charge et les vérifications de dates s’exécutent sur votre machine.
- **Une règle d’exclusion n’efface pas l’historique.** Si un fichier confidentiel a été commité un jour, il se trouve toujours dans l’historique du dépôt. `release.py inventory` liste les originaux, les rendus et les champs sur l’équipe qui sont suivis, et indique s’ils apparaissent dans l’historique. carrydown ne peut pas réécrire l’historique. [Les recommandations de GitHub sur la suppression des données sensibles](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) s’appliquent.
- **Le contexte approuvé est lisible par toutes les personnes qui peuvent lire le dépôt.** La version 1 ne peut pas cacher une section à un collègue qui a accès au dépôt. Un contenu que certains de ces lecteurs ne doivent pas voir exige un mode de livraison prévu mais pas encore disponible. Consultez [les modes de livraison](delivery-modes.md).
- **Répondez une seule fois.** L’agent enregistre votre réponse pour chaque document et l’affiche en deux lignes, avec l’endroit où se fera la rédaction. Vous ne pouvez la modifier qu’en refaisant l’étape 0.

</details>

## Commencer votre plan

1. Rassemblez l’emplacement des fichiers que le projet doit respecter : architecture, exigences, règles de gouvernance, normes de développement et contexte de l’entreprise selon les besoins. Les fichiers Word, Markdown et texte brut en UTF-8 sont rendus directement. L’agent peut examiner des fichiers PDF, PNG et autres lisibles, et créer des rendus Markdown relus. Exportez d’abord les anciens fichiers Word au format `.docx`. Vous pouvez inclure plusieurs fichiers. Vous n’avez pas besoin de créer un dossier ni de copier quoi que ce soit dans le projet. Lisez d’abord [qui peut voir vos documents](#avant-dajouter-des-documents-qui-peut-les-voir) si ce n’est pas déjà fait.
2. Dans la conversation de l’agent, dites :

   > Set up a project plan from these documents.

   Donnez les chemins des fichiers à utiliser. Un seul fichier suffit.
3. L’agent fait l’inventaire des fichiers et indique comment chacun sera traité. Il repère les fichiers illisibles et continue avec les sources lisibles. Il ne s’arrête que si aucune partie du référentiel prévu ne peut être traitée. Il signale un fichier qui se trouve déjà dans le dossier du projet. Il ne le considère pas comme sûr et ne le supprime pas. Il vérifie aussi la configuration et demande votre approbation s’il faut initialiser Git. L’initialisation est locale et n’envoie pas le projet en ligne.
4. La réponse qui pose la question commence par `carrydown: interview, step 0 of 6`. Un rapport d’inventaire ou une question sur Git peut la précéder. Après votre réponse, l’agent crée l’espace de travail privé sur votre machine, avec des autorisations réservées au propriétaire, et vous indique où se fera la rédaction. Avec la réponse non, il affiche aussi les commandes qui créent le dépôt de préproduction privé. Il ne les exécute pas.
5. L’entretien continue. Les réponses indiquent l’étape en cours sous la forme `carrydown: interview, step N of 6`. Les dates, la taille de l’équipe et les autres contraintes peuvent rester à décider. L’agent propose des hypothèses que vous relisez. Les informations sur l’équipe que vous donnez à l’étape 2 sont enregistrées dans l’espace de travail privé.
   Les compétences et les préférences de travail sont facultatives. Ne les fournissez que si vous voulez qu’elles influencent les pistes et les affectations proposées. Des informations sur l’équipe manquantes ou peu claires n’arrêtent pas la planification.

**Vous êtes prêt quand l’agent commence l’entretien.**

**Ensuite :** [Relire et publier votre plan](plan-owner-guide.md). Ce guide vous aide à répondre à l’entretien, à relire les brouillons et à reporter le plan approuvé dans GitHub. Il explique aussi ce qu’il faut dire [quand le projet change](plan-owner-guide.md#quand-le-projet-change). La planification en local ne demande aucun jeton GitHub. Quand vous êtes prêt à publier, sa [section sur le jeton](plan-owner-guide.md#le-jeton) liste les autorisations exactes sur le dépôt et le projet pour les tableaux appartenant à une organisation ou à un utilisateur.

## Autres options d’installation

Pour installer pour tous vos projets, nommer votre agent dans la commande ou installer sans Node.js, lisez [autres options d’installation](install-options.md).

## Configuration de l’organisation pour la rédaction privée

Uniquement pour la voie privée, lorsque certains documents ne sont pas destinés à toutes les personnes qui peuvent lire le dépôt : votre administrateur suit [configuration de l’organisation pour la rédaction privée](organization-setup.md). La voie privée nécessite des éléments partagés qu’un administrateur de l’organisation installe une fois : un dépôt d’outillage avec le vérificateur indépendant, un dépôt de préproduction privé pour chaque projet, et une GitHub App qui rapporte deux vérifications obligatoires. L’agent exécute ensuite une vérification qui indique quels éléments sont vérifiés. Sans la part de l’organisation, la voie privée n’est pas disponible, et carrydown le dit avant d’envoyer quoi que ce soit.

## Quand quelque chose ne fonctionne pas

Le [guide de dépannage](troubleshooting.md#installation) traite d’une commande d’installation introuvable ou bloquée, de l’absence de Python ou de Git, d’un agent qui ne voit pas les skills, et de ce qu’il faut demander à votre organisation.
