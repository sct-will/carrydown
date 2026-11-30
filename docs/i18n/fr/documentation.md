# carrydown

carrydown est l’implémentation de référence open source du [développement à contexte transmis (carried-context development)](https://carriedcontext.dev). Votre agent d’IA utilise deux skills pour créer un plan connecté, des spécifications, des issues GitHub et un tableau de projet à partir des documents de projet que vous avez validés et des contraintes de votre équipe. Il génère aussi un skill propre au projet pour les agents de programmation de vos ingénieurs.

- **Les décisions du projet restent connectées d’une spécification à l’autre.** Le plan et les spécifications s’appuient sur les mêmes sources validées. Les dépendances, les interfaces partagées et les critères d’acceptation sont relus ensemble pour repérer les lacunes et les conflits.
- **Les décisions et les sources parviennent à chaque agent de programmation.** Le skill de projet généré demande à l’agent de programmation de chaque ingénieur de lire la spécification approuvée, les extraits des sources cités et les conventions du projet avant de planifier le code.
- **Gardez la transmission alignée quand le projet change.** Signalez une source modifiée ou un problème de spécification. Votre agent propose des mises à jour du travail potentiellement concerné et conserve les corrections des ingénieurs qui restent valables. Vous tranchez les conflits et approuvez les mises à jour avant leur publication.

[![État de l’intégration continue](https://github.com/sct-will/carrydown/actions/workflows/ci.yml/badge.svg)](https://github.com/sct-will/carrydown/actions/workflows/ci.yml) [![Licence](https://img.shields.io/github/license/sct-will/carrydown?v=2)](../../../LICENSE) [![Agent Skills](https://img.shields.io/badge/Agent%20Skills-2%20skills-BC5A2E)](https://agentskills.io)

[Par où commencer](#par-où-commencer) | [Que dire à votre agent, et quand](#que-dire-à-votre-agent-et-quand) | [FAQ](https://carriedcontext.dev/faq/) | [Comment ça marche](#comment-ça-marche) | [Explorer l’exemple](#explorer-lexemple) | [Ce que vous obtenez](#ce-que-vous-obtenez) | [Gouvernance de l’IA](#comment-carrydown-soutient-il-la-gouvernance-de-lia) | [Contribuer et licence](#contribuer-et-licence)

<br />

## Par où commencer

**Vous démarrez un nouveau plan ?** Suivez [Installer carrydown et commencer votre premier plan](setup.md), le seul endroit où installer les skills et démarrer. Ce guide couvre la préparation de l’ordinateur, l’installation et la première conversation avec votre agent. Pour voir ce que produisent les skills avant de les installer, lisez [la visite guidée de l’exemple](https://carriedcontext.dev/sample/). Si vous avez déjà installé les skills, utilisez le raccourci en haut de ce guide. L’agent pose une question supplémentaire avant de commencer : toutes les personnes qui peuvent lire le dépôt peuvent-elles voir tous vos documents et vos notes sur l’équipe ? La plupart des équipes répondent oui, et rien d’autre ne change. Si certains documents sont confidentiels, lisez d’abord [qui peut voir vos documents](setup.md#avant-dajouter-des-documents-qui-peut-les-voir).

**Prérequis.** Un agent de programmation qui prend en charge les Agent Skills, et Node.js 22.20 ou ultérieur pour le programme d’installation standard, qui utilise aussi Git. Sans Node.js, utilisez l’[installation manuelle](install-options.md#installation-manuelle-sans-nodejs). Les skills ont aussi besoin de Python 3.9 ou ultérieur et de Git. Ils vérifient les deux au démarrage et proposent d’installer Python après votre accord. Le [guide d’installation](setup.md#avant-tout-python) montre les étapes manuelles pour Python sous macOS, Windows et Linux. La publication demande un dépôt GitHub sur lequel vous pouvez écrire, l’autorisation de créer des issues et des Projects, et un jeton au moment de publier. La planification en local n’exige rien de tout cela.

**Trois mots que vous rencontrez d’abord.** Le référentiel (ground truth) est l’ensemble des documents que votre projet doit respecter. Un skill est un dossier d’instructions que votre agent de programmation charge. Une simulation (dry run) montre à l’avance ce que ferait une commande, sans rien écrire. Le [glossaire](plan-owner-guide.md#glossaire) explique les autres termes.

**Vous avez un plan à relire ou à publier ?** Continuez avec [Relire et publier votre plan](plan-owner-guide.md).

**Le projet a changé après la planification ?** Lisez [quand le projet change](#quand-le-projet-change) et dites ce qui a changé.

**Quelque chose ne fonctionne pas ?** Lisez le [dépannage](troubleshooting.md) : installation, formats des sources, autorisations GitHub, publication et mises à jour.

<br />

## Que dire à votre agent, et quand

Utilisez les phrases ci-dessous pour commencer à planifier, publier le travail approuvé, signaler un changement ou démarrer un élément de travail. Votre agent vous guide dans les étapes, vous demande vos décisions et vos approbations, et vous indique quoi faire ensuite. Les phrases restent en anglais, car les skills les reconnaissent telles quelles.

**Responsable du plan**

| Ce que vous voulez faire | Ce qu’il faut dire |
| --- | --- |
| Démarrer un nouveau plan | "Set up a project plan from these documents." (établir un plan de projet à partir de ces documents) |
| Publier un plan ou une mise à jour approuvés | "Put the plan on GitHub." (mettre le plan sur GitHub) |
| Mettre à jour un plan carrydown existant | "This changed: [describe the change or provide revised documents]." (ceci a changé : décrivez le changement ou fournissez les documents révisés) |

**Ingénieurs**

| Ce que vous voulez faire | Ce qu’il faut dire |
| --- | --- |
| Démarrer un élément de travail | "Work on WI-03." (travailler sur WI-03) |
| Signaler un problème de spécification | "This specification seems wrong because [explanation]." (cette spécification semble erronée parce que… suivi de votre explication) |

Quand vous signalez un problème de spécification, votre agent rédige une demande que vous relisez puis publiez.

<br />

## Comment ça marche

![Quatre étapes. Premièrement, vos documents et les contraintes de votre équipe. Deuxièmement, votre agent d’IA rédige le plan connecté et les spécifications. Troisièmement, vous relisez le plan et les spécifications, puis vous approuvez la publication. Quatrièmement, l’agent de programmation de chaque ingénieur vérifie et lit la transmission approuvée qui le concerne : la spécification, les extraits des sources approuvés et les conventions du projet. Une ligne ambre porte les extraits des sources approuvés depuis le brouillon, à travers votre approbation, jusqu’à l’agent de programmation. Chaque ingénieur installe une fois le skill généré, puis demande à son agent de démarrer un élément de travail. Une flèche de retour indique de dire à votre agent de planification ce qui a changé et de relire les mises à jour proposées avant leur publication. Vos documents peuvent rester où ils sont, et c’est vous qui approuvez les extraits des sources qui parviennent aux ingénieurs.](../../images/handoff.png)

*Votre agent rédige, vous approuvez, et chaque agent de programmation part de la transmission approuvée qui le concerne.*

1. **Planifiez pour votre équipe.** Indiquez à l’agent où se trouve le référentiel. Il peut comprendre des fichiers Word, Markdown, texte brut, PDF et images pour l’architecture, les exigences, les règles de gouvernance, les normes de développement et le contexte de l’entreprise. L’agent fait l’inventaire des fichiers et crée des rendus Markdown que vous pouvez relire. Il signale les fichiers qu’il ne peut pas lire et continue avec les sources qu’il sait traiter. Placez en premier les sources de plus haute priorité lorsqu’elles peuvent se contredire. Si vous connaissez la taille de l’équipe et la durée visée du projet, indiquez-les. Vous pouvez aussi fournir les compétences et le travail préféré de chaque ingénieur. L’agent s’en sert pour proposer les pistes et les affectations les plus adaptées, explique les compromis, et revient à l’approche d’affectation par défaut lorsque l’information manque ou n’est pas claire. Lorsque les informations sur l’équipe sont absentes ou peu claires, la planification continue avec les règles par défaut de capacité, de dépendances et de changement de contexte. Le skill `carrydown-ground-truth` vous fait passer un entretien, puis rédige un plan et une spécification par élément de travail en fonction de vos contraintes. Chaque ingénieur a une piste, c’est-à-dire un couloir de travail. Chaque jalon se termine par une démonstration intégrée. Les noms, les compétences, les jours d’absence et les taux d’affectation sont conservés dans un fichier privé sur votre machine, et non dans le plan. Les documents confidentiels peuvent rester hors du projet : la première question de l’agent détermine si la rédaction se fait dans le dépôt ou dans un espace de travail privé.
2. **Remettez en question, corrigez et approuvez.** Après les vérifications habituelles, l’agent fait un passage contradictoire distinct sur le plan et les spécifications terminés. Il cherche le périmètre manquant, les conflits de ressources, les erreurs de dépendances et un meilleur ordonnancement. Relisez ses tableaux de couverture et de risques dans `docs/spec/plan-review.md`, puis laissez l’agent appliquer les corrections que vous acceptez. C’est vous qui décidez des responsables, des dates, du périmètre et de l’ordre.
3. **Publiez sur GitHub.** Dites "Put the plan on GitHub." Le skill `carrydown-plan-to-github` affiche un court aperçu de ce qui sera partagé, avec qui et où, et vous demande en une seule fois si ces éléments peuvent être partagés et s’il peut créer les éléments GitHub. Il écrit ensuite les fichiers approuvés, un petit reçu et le skill des ingénieurs, puis les commite et les pousse après un second accord distinct de votre part. Après les simulations, il crée un epic parent pour le plan, un sous-epic par jalon, une issue renvoyant à la spécification de chaque élément de travail, et le tableau.
4. **Démarrez un élément de travail.** Chaque ingénieur installe une fois le skill généré, puis nomme l’identifiant de l’élément de travail, par exemple "Work on [work item ID]". Le skill vérifie que le contexte approuvé de l’élément est intact et à jour. Son agent lit ensuite la spécification, le contexte approuvé et les conventions du projet avant de planifier le code. Le contexte approuvé contient le texte exact des sections des sources que l’élément cite, et rien d’autre de vos documents. Toute personne qui lit le dépôt peut le lire, donc il ne contient jamais que du texte approuvé pour toutes ces personnes. Le skill généré porte le nom du projet.
5. **Mettez à jour quand le projet change.** Dites "This changed: [describe the change or provide revised documents]." Le skill `carrydown-ground-truth` compare le changement avec les sources relues et le travail en cours, et le responsable du plan approuve la mise à jour. Le skill `carrydown-plan-to-github` la reporte ensuite dans la transmission aux ingénieurs.

<br />

## Quand le projet change

Ouvrez votre agent dans le dossier du projet existant et dites :

> **“This changed: [describe the change or give the revised document’s path].”**

(Ceci a changé : décrivez le changement ou donnez le chemin du document révisé.)

Vos documents peuvent rester où ils sont. L’agent repère le travail qui peut être concerné, conserve les corrections des ingénieurs qui restent valables et vous soumet les conflits pour décision. Relisez ensemble les mises à jour proposées et approuvez ce qui doit changer.

Quand vous êtes prêt à publier, dites :

> **“Put the plan on GitHub.”**

L’agent montre à l’avance ce qui sera partagé et vous demande votre approbation avant de publier.

Les ingénieurs voient les mises à jour après avoir récupéré les fichiers publiés et après que leur agent a lancé la vérification de l’élément de travail. Prévenez l’équipe lorsqu’un changement touche un travail déjà commencé.

Le [guide du responsable](plan-owner-guide.md#quand-le-projet-change) explique la relecture. Pour une mise à jour interrompue, consultez la [reprise](recovery.md#reprendre-une-mise-à-jour-du-projet).

<br />

## Explorer l’exemple

[La visite guidée de l’exemple](https://carriedcontext.dev/sample/) montre ce qu’un agent d’IA a généré avec carrydown pour un projet fictif d’approbation des notes de frais : six artefacts, du plan au tableau de projet, et un changement suivi à travers tout le projet. Chaque artefact renvoie à son vrai fichier. Tout ce que les deux skills ont produit est public dans [carrydown-sample](https://github.com/sct-will/carrydown-sample).

<br />

## Ce que vous obtenez

Votre agent d’IA génère ces artefacts avec les skills carrydown. Le plan enregistre chaque source par ordre de priorité. Chaque élément de travail peut citer des sections d’une ou de plusieurs sources, avec des dates et une capacité vérifiées par rapport à l’équipe nommée.

- **Un plan** que vous relisez sous forme de page dans votre navigateur : jalons, pistes, responsables et dates adaptés à vos équipes et à votre calendrier, avec un tableau de charge, un chemin critique et une justification écrite pour chaque jalon. Les compétences et préférences de travail facultatives éclairent des affectations explicables et adaptées, sans devenir des prérequis. L’agent écrit la page du plan dans votre espace de travail privé à partir des mêmes données que les vérifications et l’actualise après chaque changement. Vous demandez les modifications dans la conversation. Le plan commité, `docs/spec/plan.yaml`, ne contient que des identifiants et des pistes. Les noms, les compétences, les jours d’absence et les taux d’affectation restent dans un fichier privé sur votre machine, et le tableau de charge et les vérifications de dates s’exécutent là.
- **Une spécification par élément de travail**, c’est-à-dire le plus petit travail qu’un ingénieur peut terminer et montrer. Elle cite les sections dont elle provient et elle est vérifiée par rapport au plan par un script qui s’exécute aussi en intégration continue (des vérifications automatiques sur chaque pull request). Les vérifications réussissent depuis un clone vierge, sans espace de travail privé et sans les documents originaux.
- **Un contexte approuvé par élément de travail** dans `docs/context/` : le texte exact des sections des sources que l’élément cite, les décisions qui règlent les conflits entre elles, et l’usage autorisé de ce texte. Vous approuvez ce texte pour toutes les personnes qui peuvent lire le dépôt, et c’est la seule partie de vos documents qui parvient aux agents des ingénieurs.
- **Un reçu de diffusion** dans `docs/release/` : un petit fichier public qui nomme la diffusion approuvée, son état et son expiration, pour que les vérifications et le skill des ingénieurs puissent la retrouver.
- **Un rapport de revue de second passage**, avec la couverture des sources, les éléments probants, le raisonnement et les risques, ainsi que vos décisions et les vérifications des corrections acceptées. L’agent examine de façon critique la manière dont le plan fonctionnera pour chaque ingénieur, au-delà des vérifications de cohérence du script.
- **Des issues GitHub**, une par élément de travail sous un sous-epic par jalon, chacune indiquant à l’agent de l’ingénieur ce qu’il doit lire.
- **Un tableau GitHub Project** où les unités de travail, les pistes, les dates et les points de contrôle sont renseignés.
- **Le skill des ingénieurs**, généré à partir de vos spécifications et commité dans votre dépôt, afin que "Work on [work item ID]" demande à l’agent de programmation de vérifier et de lire la spécification et le contexte approuvé de cet élément avant de toucher au code.

<details>
<summary>Où vont les fichiers dans votre projet</summary>

```text
docs/
  spec/
    plan.yaml          the schedule as data: ids, tracks and decisions, no staffing details
    README.md          conventions, schedule, comment templates, index
    plan-review.md     second-pass coverage, findings, decisions, repair evidence
    m1-.../            one folder per milestone
      milestone.md     the sub-epic content
      <id>-<slug>.md   one specification per work item
  context/
    <id>.md            the approved text of the sections the item cites
    <id>.bundle.json   its integrity record
  release/
    <request-id>.receipt.json   the public receipt of one approval
  dev/skills/<project>-dev/
    SKILL.md  README.md  references/  scripts/check_context.py  scripts/check_python.py
  ground-truth/        optional. Renderings, only when you answered yes to the one question
  source/              optional, ignored by git. Originals, only if you want a local copy
```

Votre espace de travail privé ne se trouve pas dans le projet. Il est situé dans `~/.carrydown/workspaces/<slug>/` et contient le fichier d’équipe, les originaux et les rendus des documents restreints, ainsi que chaque brouillon, instantané et enregistrement d’approbation. Un pointeur vers cet espace, `.carrydown/local.yaml`, est la seule trace dans le projet, et git l’ignore.

</details>

[Lisez la méthode de planification](method.md) pour connaître les règles qui régissent les jalons, les pistes, la capacité et les points de contrôle.

<br />

## Comment carrydown soutient-il la gouvernance de l’IA ?

Vous pouvez fournir à l’agent des règles de gouvernance, des normes d’ingénierie et un contexte propre à l’entreprise en plus du document technique. Les fichiers Word, Markdown et texte brut sont rendus directement. L’agent peut produire des extraits Markdown relus à partir de PDF lisibles, d’images et d’autres fichiers. Le plan enregistre la version et la priorité de chaque source, et chaque élément de travail enregistre des références de sections propres à chaque source. Le vérificateur contrôle ces références par rapport au document rendu pendant la rédaction, puis par rapport au contexte approuvé de l’élément dans un clone vierge. Le skill des ingénieurs généré vérifie ce contexte et y dirige l’agent de programmation, de sorte que l’agent lit les règles applicables avant de planifier le code.

Le contexte de l’organisation fait ainsi partie de la transmission ordinaire aux ingénieurs. Une entreprise peut codifier des règles de sécurité, de confidentialité, d’accessibilité, de traitement des données, de modèles approuvés ou de preuves de relecture dans des documents sources tenus à jour, puis suivre chaque règle applicable jusque dans les spécifications, les issues et l’éditeur agentique. Vous relisez les brouillons et approuvez exactement ce qui est partagé, avec qui et où, après avoir vu un aperçu et une simulation. Le plan, les spécifications, les versions des sources et les décisions enregistrées restent dans votre dépôt pour être relus à mesure que le projet évolue.

Les vérifications automatiques contrôlent la cohérence avec le plan et l’existence des sections citées. La revue de second passage par l’agent examine si le travail terminé couvre les sources et respecte les contraintes de l’équipe, et enregistre les éléments probants et les risques pour que vous décidiez. La revue par un agent peut manquer des problèmes. Votre équipe juge toujours si l’interprétation et le travail qui en résulte répondent aux exigences de votre organisation.

Certains documents ne sont pas destinés à toutes les personnes qui peuvent lire le dépôt du projet. carrydown peut les garder dans un espace de travail privé et ne partager que les sections que vous approuvez. Il ne peut pas cacher du texte à un collègue qui peut lire le dépôt, et il ne peut pas rappeler un texte déjà transmis. Pour savoir ce que carrydown protège et ce qu’il ne peut pas protéger, lisez les [questions de sécurité pour les entreprises](enterprise-security.md).

<br />

## Contribuer et licence

[CONTRIBUTING.md](../../../CONTRIBUTING.md) explique comment exécuter vous-même les scripts et les vérifications, dans le respect du [code de conduite](../../../CODE_OF_CONDUCT.md). [SECURITY.md](../../../SECURITY.md) traite des signalements privés. Tout le contenu de ce dépôt est distribué sous licence [Apache 2.0](../../../LICENSE). Lectures facultatives : [dépannage](troubleshooting.md), [questions de sécurité pour les entreprises](enterprise-security.md) à côté du [guide de sécurité](security.md), [journal des modifications](../../../CHANGELOG.md).

Si carrydown vous a aidé, ajoutez une étoile au dépôt pour que le prochain responsable de plan le trouve. Si vous voyez un bogue, ouvrez une [issue](https://github.com/sct-will/carrydown/issues).
