# Dépannage

Cette page liste les problèmes que vous pouvez rencontrer lors de l’installation, de la planification, de la publication et des mises à jour, chacun avec sa cause et sa solution. Pour les questions sur la méthode, lisez la [FAQ du développement à contexte transmis (carried-context development)](https://carriedcontext.dev/faq/).

## Installation

### La commande d’installation est introuvable ou bloquée

**`npx: command not found`, ou `npx` n’est pas reconnu.** Installez Node.js en suivant [les instructions pour votre système](setup.md#préparer-votre-ordinateur), puis fermez et rouvrez le terminal et l’agent. Vérifiez :

```bash
node --version
npx --version
```

Les deux commandes doivent afficher un numéro de version. Si Node.js fonctionne mais pas `npx`, réparez ou réinstallez Node.js avec ses outils de paquets.

**PowerShell indique que `npx.ps1` ne peut pas s’exécuter parce que les scripts sont désactivés.** Utilisez plutôt cette commande :

```powershell
npx.cmd skills add sct-will/carrydown
```

Pour vérifier l’installation, exécutez :

```powershell
npx.cmd skills list
```

Cette commande utilise le lanceur de commandes de Windows sans modifier votre stratégie d’exécution.

**Le programme d’installation ne parvient pas à télécharger les skills.** Vérifiez votre connexion internet. Sur un ordinateur géré, demandez à votre équipe d’assistance si les téléchargements depuis le registre de paquets Node et depuis GitHub sont autorisés. Copiez le message d’erreur lorsque vous demandez de l’aide.

### Il manque quelque chose sur cet ordinateur

carrydown a besoin d’un agent de programmation, de Node.js pour le programme d’installation, de Python 3.9 ou ultérieur pour les scripts, et de Git. Vous utilisez un terminal pour installer et vérifier les skills. Après l’installation, vous travaillez dans la conversation de votre agent.

La première chose que fait chaque skill est de vérifier la présence de Python 3.9 ou ultérieur. Si Python est absent, il demande une fois s’il doit l’installer, et l’installe depuis la source officielle après votre accord. Vous installez vous-même Node.js et Git. Les [étapes de préparation de l’ordinateur](setup.md#préparer-votre-ordinateur) indiquent les versions et les vérifications. Si vous préférez installer Python vous-même, [suivez les étapes pour votre système](setup.md#avant-tout-python). La [présentation de l’installation](setup.md#installer-les-deux-skills) explique où saisir les commandes et quoi sélectionner. L’[installation manuelle](install-options.md#installation-manuelle-sans-nodejs) est possible si vous ne pouvez pas utiliser Node.js.

### Python ou Git est absent

**L’agent ne trouve pas Python.** Sous macOS ou Linux, vérifiez :

```bash
python3 --version
```

Sous Windows, vérifiez :

```powershell
python --version
```

Si vous l’avez installé récemment, fermez et rouvrez l’agent. Si la vérification échoue toujours, revenez aux [étapes de préparation pour votre système](setup.md#avant-tout-python). Indiquez à l’agent quelle commande a fonctionné, pour qu’il l’utilise pour les scripts.

**`git` n’est pas reconnu ou est introuvable.** Suivez [les étapes d’installation de Git pour votre système](setup.md#préparer-votre-ordinateur), puis rouvrez le terminal et l’agent.

**Le dossier n’est pas un dépôt Git.** Ce n’est pas la même chose qu’un Git absent. Demandez à l’agent d’initialiser Git dans le dossier de votre projet. Vérifiez le dossier qu’il nomme, puis approuvez. Vous pouvez rédiger un plan en local avant de connecter un dépôt GitHub.

### L’agent ne voit pas les skills

Vérifiez ces points dans l’ordre :

1. Ouvrez le dossier de projet dans lequel vous avez installé les skills. Une installation de projet est disponible dans ce dossier.
2. Suivez [vérifier l’installation](setup.md#vérifier-linstallation) pour la portée que vous avez choisie. Les noms des deux skills doivent apparaître. Pour une installation manuelle, vérifiez les dossiers copiés que nomme l’[installation manuelle](install-options.md#installation-manuelle-sans-nodejs).
3. Terminez la session de l’agent et démarrez-en une nouvelle, ou fermez et rouvrez l’application. Activez les Agent Skills dans ses réglages si l’agent l’exige.
4. Dans sa conversation, dites :

   > Use the carrydown-ground-truth skill. Set up a project plan from these documents.

   (Utilisez le skill carrydown-ground-truth. Établissez un plan de projet à partir de ces documents.)

5. Si les skills sont toujours absents, utilisez la commande complète pour votre agent dans la [liste des commandes par agent](install-options.md#choisir-où-installer) et refaites la vérification. Si le programme d’installation signale une erreur d’autorisation lors de la création d’un lien symbolique, choisissez **Copy** ou suivez la voie d’installation manuelle.

### Vous avez besoin de l’aide de votre organisation

Si vous ne pouvez pas installer de logiciels, envoyez cette demande à votre équipe d’assistance :

> J’ai besoin d’exécuter les skills de planification carrydown dans un dossier de projet local. Merci de m’aider à installer un agent de programmation approuvé, avec accès aux fichiers et aux commandes, Node.js 22.20 ou ultérieur avec npx, une version récente de Python 3, et Git. Le programme d’installation a besoin d’accéder au registre de paquets Node et à GitHub. J’aurai besoin plus tard d’autorisations sur le dépôt et sur le tableau de projet, lorsque je publierai le plan relu.

### Un agent de programmation hébergé ne parvient pas à actualiser la vérification des ingénieurs

Les agents de programmation hébergés peuvent lire les contextes approuvés depuis le dépôt, ils n’ont donc pas besoin d’espace de travail local. La vérification des ingénieurs s’actualise par un `git fetch` de la branche par défaut, et la possibilité de le faire dans un environnement hébergé dépend de l’hébergeur. Si le fetch échoue, la vérification applique la règle de tolérance hors ligne ou s’arrête.

Les tests de carrydown ne s’exécutent pas dans un agent hébergé, donc vérifiez le comportement du fetch avec le vôtre.

### Je veux désinstaller carrydown

Le programme d’installation a placé les dossiers des skills dans votre projet. Exécutez `npx skills remove`, ou supprimez les dossiers des skills. Les fichiers sous `docs/` dans votre projet vous appartiennent.

## L’essai sur l’exemple

[L’essai de la visite guidée de l’exemple](https://carriedcontext.dev/sample/#run) exécute le skill des ingénieurs de l’exemple public sur WI-03 et s’arrête à un plan. Il demande Git, Python 3.9 ou ultérieur, un agent de programmation qui lit des fichiers et exécute des commandes, et un accès réseau pour la première vérification. Il ne demande ni Node.js, ni compte GitHub, ni jeton.

### Le clonage échoue

Exécutez `git --version`. Si aucune version ne s’affiche, suivez [Python ou Git est absent](#python-ou-git-est-absent). Sinon, vérifiez la connexion réseau : le clonage télécharge depuis GitHub, et sur un ordinateur géré, votre équipe d’assistance peut vous dire si GitHub est accessible. Si le dossier `carrydown-sample` existe déjà, clonez dans un nouveau dossier vide.

### L’agent ne trouve pas le fichier du skill ou ne le suit pas

Ouvrez dans l’agent le dossier `carrydown-sample` lui-même comme dossier de travail, et non le dossier qui le contient. Demandez ensuite à l’agent de lire `docs/dev/skills/expense-approvals-dev/SKILL.md` et de le suivre, puis répétez la phrase de l’essai. Si l’agent commence à écrire du code, arrêtez-le et répétez la fin de la phrase : s’arrêter avant toute implémentation.

### La vérification affiche une erreur

La première commande du skill est sa vérification, `check_context.py WI-03` dans le dossier `scripts/` du skill. Quand elle réussit, elle affiche `carrydown: approved context for WI-03 is ready`. Sinon, elle affiche un message qui commence par `carrydown:`, une seconde ligne qui en donne la raison, et s’arrête avec l’un de ces codes de sortie :

- **10, pas de contexte approuvé.** Le clone ne contient pas de contexte approuvé pour cet identifiant. Vérifiez que l’identifiant est bien WI-03, puis clonez à nouveau dans un nouveau dossier.
- **11, le contexte approuvé est périmé.** Une diffusion plus récente l’a remplacé, il a été retiré ou il a expiré, ou bien la vérification n’a pas pu récupérer la branche par défaut et ne dispose d’aucune actualisation antérieure sur laquelle s’appuyer. Lors d’une première exécution, c’est généralement le réseau : vérifiez la connexion et relancez la vérification.
- **12, une obligation ne figure pas dans le contexte approuvé.** La spécification cite une section que son contexte approuvé ne contient pas, donc un fichier du clone a été modifié. Clonez à nouveau. Ne cherchez pas le document source.
- **13, une destination restreinte.** L’élément de travail est marqué pour une destination que ce projet ne publie pas. L’exemple n’en a aucune, donc clonez à nouveau, et signalez un bogue si le problème persiste.
- **14, la spécification ne correspond pas à sa diffusion.** La spécification diffère de son texte approuvé, ou git ne peut pas afficher le texte approuvé. Annulez vos modifications de ce fichier, que `git status` liste, ou clonez à nouveau.
- **15, des entrées provenant de plusieurs diffusions.** Les fichiers approuvés du clone proviennent de diffusions différentes. Récupérez la branche par défaut, ou clonez à nouveau.

Une ligne `warning: freshness not confirmed; within offline grace` signifie que les entrées ont passé la vérification mais que GitHub n’a pas pu être joint. L’essai peut continuer. Si aucune ligne ne commence par `carrydown:`, Python est absent ou antérieur à la version 3.9, ou la commande est introuvable. La note de prévérification du skill, `references/preflight.md` dans le dossier du skill, vérifie Python et demande votre accord avant d’installer quoi que ce soit. [Python ou Git est absent](#python-ou-git-est-absent) donne les vérifications manuelles.

### Installer plutôt le skill des ingénieurs

Au lieu de demander à l’agent de lire le fichier du skill, vous pouvez installer le skill avec le programme d’installation des skills. Cette voie demande Node.js 22.20 ou ultérieur, comme l’indique [préparer votre ordinateur](setup.md#préparer-votre-ordinateur). Depuis le dossier `carrydown-sample`, exécutez :

```bash
npx skills add https://github.com/sct-will/carrydown-sample/tree/main/docs/dev/skills/expense-approvals-dev --agent <your agent>
```

Remplacez `<your agent>` par la valeur de votre agent dans la [liste des commandes par agent](install-options.md#choisir-où-installer) : le mot qui suit `--agent` dans sa commande. Démarrez une nouvelle session de l’agent dans le même dossier, puis dites la phrase de l’essai.

## Planification

### Mon agent ne choisit pas le bon skill

Nommez le skill dans votre première phrase. C’est une solution de repli, pas la phrase principale :

> "Use carrydown-ground-truth to update this existing project."

(Utilisez carrydown-ground-truth pour mettre à jour ce projet existant.)

Pour un nouveau plan, dites "Use the carrydown-ground-truth skill." Pour publier, dites "Use the carrydown-plan-to-github skill."

### Mon document est un fichier Word sans numéros de section

L’agent peut le rendre, mais des sections numérotées rendent les citations plus faciles à maintenir. Demandez à l’agent de proposer une numérotation dans le document source et relisez-la avant de planifier.

### Ma source est un PDF, une image ou du texte brut

Les fichiers Word, Markdown et texte brut en UTF-8 sont rendus directement. L’agent peut examiner des PDF lisibles, des images et d’autres fichiers, et créer un rendu Markdown avec des sections numérotées et leur provenance.

Donnez à l’agent les fichiers là où vous les conservez, ou gardez une copie locale dans un dossier `docs/source/` ignoré. Relisez les règles, les tableaux et le sens des diagrammes extraits avant de planifier. Si un fichier ne peut pas être lu de façon fiable, l’agent enregistre la limite de couverture et continue avec les sources lisibles. Il ne s’arrête que si aucune partie du référentiel prévu ne peut être traitée.

## Publication et mise à jour

### Je ne sais pas quelles autorisations de jeton GitHub demander

Aucun jeton n’est nécessaire pour planifier en local. Publier des issues et un tableau de projet demande un jeton d’accès personnel GitHub. Les autorisations dépendent du propriétaire du tableau :

| Propriétaire du tableau | Jeton | Accès requis |
| --- | --- | --- |
| Organisation | Jeton à granularité fine limité au dépôt | Autorisations sur le dépôt **Issues: read and write** et **Metadata: read**, autorisation d’organisation **Projects: read and write** |
| Votre compte utilisateur | Jeton classique | Portées `repo` et `project` |

GitHub ne permet pas actuellement aux jetons à granularité fine d’accéder aux projets appartenant à un utilisateur. Le jeton ne peut pas vous donner un accès que votre compte GitHub n’a pas déjà, et une organisation peut exiger l’approbation d’un administrateur. Suivez [la marche à suivre pour le jeton](plan-owner-guide.md#le-jeton) pour le créer, le vérifier, le stocker et le révoquer sans le placer dans le dépôt ni dans la conversation.

### Je dois être sûr qu’un document n’atteindra jamais le dépôt du projet

Un document n’atteint le dépôt du projet que si vous dites que toutes les personnes qui peuvent lire le dépôt peuvent le voir. Le projet contient les éléments que vous avez approuvés, jamais un original restreint ni son rendu complet. Les originaux sont facultatifs dans le projet, même lorsqu’un document est public, et les vérifications réussissent sans eux dans un clone vierge.

Répondez non à la première question de l’agent pour ce document, et laissez-le où il est. Une règle d’exclusion empêche les nouveaux fichiers d’entrer dans git, mais elle n’efface pas un fichier qu’un commit antérieur contient déjà. La commande d’inventaire, `release.py inventory`, liste ce qu’un ancien projet suit et indique si cela figure dans l’historique. carrydown ne peut pas réécrire l’historique. Consultez [qui peut voir vos documents](setup.md#avant-dajouter-des-documents-qui-peut-les-voir), et le [guide de sécurité](security.md) pour le modèle.

### Un document diffusé doit être rappelé

Un texte déjà transmis, dans un clone, un fork, une issue, une copie stockée ou une transcription d’agent, ne peut pas être rappelé. La révocation immédiate n’est pas une promesse de la livraison intégrée.

Demandez à l’agent de retirer la diffusion, en donnant une raison, comme l’indique [réapprouver ou retirer une diffusion](plan-owner-guide.md#réapprouver-ou-retirer-une-diffusion). Un retrait arrête toute nouvelle publication et indique à la vérification des ingénieurs de s’arrêter à la prochaine actualisation. Il ne supprime rien.

### Le tableau demande des réglages manuels, et la feuille de route affiche des interruptions

L’interface de programmation d’applications (API) de GitHub ne permet pas de définir tous les réglages d’un tableau. Après avoir créé le tableau, l’agent vous donne une liste. Elle comprend des réglages de vue, comme le regroupement, le tri et les dates de la feuille de route, ainsi que des workflows. Terminez ces réglages dans GitHub dans le cadre des [étapes de publication](plan-owner-guide.md#létape-github).

Entre deux itérations séparées par un écart de dates, GitHub affiche une interruption. Les scripts laissent les écarts qui proviennent de votre liste `breaks`, donc les interruptions de la feuille de route sont attendues.

### La décision enregistrée d’un ingénieur et un changement de source se contredisent

Quand la décision de l’ingénieur et la source révisée sont compatibles, la mise à jour conserve les deux et la relecture explique le résultat. Quand elles se contredisent, la relecture montre les deux points de vue et le responsable du plan décide. L’agent n’écrase pas la correction d’un ingénieur pour simplifier une spécification régénérée.

Tranchez le conflit lors de la relecture. Une décision enregistrée ne modifie pas à elle seule une obligation. Une mise à jour diffusée, si.

### Une mise à jour s’est arrêtée en cours de route

L’agent a enregistré une proposition ou commencé une publication qui ne s’est pas terminée. Un échec n’autorise ni une réinitialisation, ni une approbation forcée, ni une nouvelle tentative à l’aveugle, ni la suppression du travail humain.

Dites "Resume the project update." (reprendre la mise à jour du projet). L’agent retrouve la proposition enregistrée ou la publication inachevée et reprend à partir de ce qui est vérifié. Consultez [reprendre une mise à jour du projet](recovery.md#reprendre-une-mise-à-jour-du-projet).

### Je ne suis pas sûr que le projet soit à jour

« À jour » signifie que, pour les sources que l’agent a pu observer, chaque changement a une suite enregistrée, que vous avez approuvé la mise à jour et que chaque étape de publication requise est vérifiée. Cela ne signifie pas que l’agent a vu des sources qui ne lui ont pas été données, qu’aucune conséquence n’a été manquée ni que chaque ingénieur a reçu la mise à jour.

Demandez à l’agent. Tant qu’une étape de publication est en attente, il vous le dit.

### Le plan doit changer alors que les issues existent déjà

Vous pouvez modifier le plan après la création des issues. Le contenu des issues existantes n’est mis à jour que sur demande, et les scripts ne suppriment jamais d’issues.

Relisez d’abord les modifications locales, puis prévisualisez les mises à jour vers GitHub. Une source modifiée ou la correction d’un ingénieur suit le même chemin : dites ce qui a changé, relisez la mise à jour proposée, unique, et approuvez-la. Suivez [mettre à jour le plan](plan-owner-guide.md#mettre-à-jour-le-plan).

### J’ai trouvé un bogue ou un problème de sécurité

Un bogue se signale publiquement. Un problème de sécurité se signale en privé.

Signalez un bogue avec [le formulaire de rapport de bogue](https://github.com/sct-will/carrydown/issues/new?template=bug_report.yml) du dépôt carrydown. N’y mettez aucun jeton, aucun mot de passe ni aucun texte de document privé.

Signalez un problème de sécurité en privé. N’ouvrez pas d’issue publique à son sujet. Utilisez le signalement privé de vulnérabilités de GitHub au moyen du [formulaire de signalement privé](https://github.com/sct-will/carrydown/security/advisories/new) du dépôt carrydown. Seul le mainteneur peut lire ce que vous envoyez. [SECURITY.md](../../../SECURITY.md) indique ce qu’il faut mettre dans le signalement et quand attendre une réponse.
