# Relire et publier votre plan

Utilisez ce guide une fois les skills installés, lorsque votre agent commence l’entretien. Il vous accompagne pour répondre aux questions, relire les brouillons, publier sur GitHub et garder le projet aligné quand il change.

Si vous n’avez pas installé carrydown, suivez d’abord [Installer carrydown et commencer votre premier plan](setup.md). Une fois l’entretien commencé, continuez ici. Les pages de référence apportent un contexte facultatif.

Vous avez déjà un brouillon ? Passez directement à [relire le plan](#relire-le-plan). Le plan est approuvé et prêt à publier ? Passez directement à [diffuser ce que les ingénieurs verront](#diffuser-ce-que-les-ingénieurs-verront) et à [se préparer pour GitHub](#se-préparer-pour-github).

[Répondre à l’entretien](#ce-que-lagent-vous-demande) | [Relire le plan](#relire-le-plan) | [Revue de second passage](#la-revue-de-second-passage-par-lagent) | [Relire les spécifications](#relire-les-spécifications) | [Diffuser](#diffuser-ce-que-les-ingénieurs-verront) | [Se préparer pour GitHub](#se-préparer-pour-github) | [Publier](#létape-github) | [Transmettre](#confier-le-travail-aux-ingénieurs) | [Quand le projet change](#quand-le-projet-change) | [Mettre à jour le plan](#mettre-à-jour-le-plan) | [Obtenir de l’aide](#en-cas-de-problème)

## Qui fait quoi

| Rôle | Ce qu’il fait |
| --- | --- |
| Responsable du plan | Un responsable de l’ingénierie, un chef de produit ou toute autre personne responsable du plan. Répond à l’entretien, relit les brouillons, approuve la publication et remet aux ingénieurs leur skill généré. |
| Ingénieurs | Installent le skill généré, travaillent à partir de leurs spécifications, signalent un problème de spécification quand ils en trouvent un et font la démonstration du travail terminé. |
| Parties prenantes | Les personnes responsables du résultat. Elles assistent aux démonstrations et décident si les critères d’acceptation sont remplis. Elles n’exécutent rien. |

L’agent rédige, vérifie et renseigne. C’est vous qui décidez des responsables, des dates, du périmètre et de l’ordre.

**Faites-vous accompagner d’un responsable technique si vous connaissez mal la base de code.** Faites-le pour l’entretien et pour la relecture du plan. Certaines questions demandent cette connaissance : quel document l’emporte quand deux se contredisent, quels agents de programmation utilisent les ingénieurs, et comment le code est construit, testé et fusionné. L’agent travaille à partir de vos réponses. Il ne connaît pas votre système.

**Que dire.** Le langage courant est le point d’entrée normal. Les mêmes tableaux figurent dans [le README](documentation.md#que-dire-à-votre-agent-et-quand). Les phrases restent en anglais, car les skills les reconnaissent telles quelles.

Responsable du plan :

| Ce que vous voulez faire | Ce qu’il faut dire |
| --- | --- |
| Créer un plan | "Set up a project plan from these documents." (établir un plan de projet à partir de ces documents) |
| Publier le plan approuvé | "Put the plan on GitHub." (mettre le plan sur GitHub) |
| Mettre à jour un projet existant | "This changed: [describe the change or provide revised documents]." (ceci a changé : décrivez le changement ou fournissez les documents révisés) |

Ingénieurs :

| Ce que vous voulez faire | Ce qu’il faut dire |
| --- | --- |
| Démarrer un élément de travail | "Work on WI-03." (travailler sur WI-03) |
| Signaler un problème de spécification | "This specification seems wrong because [explanation]." (cette spécification semble erronée parce que… suivi de votre explication) |

Le responsable du plan utilise les deux skills installés, les ingénieurs utilisent le skill des ingénieurs que carrydown génère, et les parties prenantes examinent les résultats des jalons. Si votre agent ne choisit pas le bon skill, nommez-le :

> "Use carrydown-ground-truth to update this existing project."

> **Important : quand le projet change**
>
> Si les exigences, l’architecture ou les règles de l’entreprise changent de façon significative, ou si un ingénieur trouve un problème de spécification, dites :
>
> **"This changed: [describe the change or provide revised documents]."**
>
> Votre agent examinera le projet existant, conservera les corrections des ingénieurs et vous montrera les mises à jour proposées pour approbation.

Les étapes se trouvent dans [quand le projet change](#quand-le-projet-change).

## Ce que l’agent vous demande

L’entretien commence par l’étape 0, la question sur les personnes qui peuvent voir vos documents, puis comporte six étapes. Les réponses commencent par `carrydown: interview, step N of 6`, avec le numéro de l’étape en cours à la place de `N`. La colonne Étape donne ce numéro pour chaque question. Ces questions vous indiquent ce qu’il faut avoir sous la main. Les [définitions utiles](setup.md#définitions-utiles) du guide d’installation expliquent chaque terme en une phrase, et le [glossaire](#glossaire) donne les autres.

Les étapes 1, 5 et 6 demandent une personne qui connaît le système. Si ce n’est pas vous, répondez-y avec un responsable technique à vos côtés.

| Étape | L’agent demande | Vous répondez par |
| --- | --- | --- |
| 0 | Avant de rendre quoi que ce soit ou de poser des questions sur les personnes : toutes les personnes qui peuvent lire ce dépôt peuvent-elles voir tous ces documents et vos notes sur l’équipe ? | Oui ou non. Si non, quels documents sont restreints (par défaut, tous), qui peut approuver leur partage (des identifiants GitHub, vous par défaut) et si les entrées brutes sont conservées après une diffusion (par défaut, elles sont conservées dans l’espace de travail privé et jamais dans le dépôt). |
| 1 | Quels documents le projet doit-il respecter, et lequel l’emporte si deux se contredisent ? | Les chemins des fichiers, et celui qui l’emporte |
| 2 | Qui fait le travail, de quelle partie du système chaque personne est-elle responsable, à partir de quand et pour quelle part de son temps ? | Des noms, une piste chacun (un couloir de travail dont un ingénieur est responsable, comme le back end ou le front end), des pourcentages d’affectation, des dates de début, des jours d’absence. L’agent les enregistre dans un fichier privé sur votre machine, et le plan ne contient que des identifiants et des pistes. |
| 2, facultatif | Des compétences ou des préférences de travail doivent-elles influencer les affectations proposées ? | Les compétences et le travail préféré, facultatifs, de certains ou de tous les ingénieurs. Laissez-les de côté s’ils sont inconnus. |
| 3 | Quand faut-il livrer, ou de combien de semaines disposez-vous ? | Une date, un nombre de semaines, ou "derive the date" (déduire la date) |
| 4 | Quel dépôt contiendra les issues ? | owner/repo |
| 5 | Quels agents de programmation utilisent les ingénieurs, et que doivent voir les parties prenantes à chaque démonstration de jalon pour le considérer comme terminé ? | Les agents, et les mots des parties prenantes, qui deviennent les critères d’acceptation. Par exemple : « un approbateur peut approuver une note de frais soumise depuis sa boîte de réception ». |
| 6 | Comment le code est-il construit, testé et fusionné ici ? | Les commandes et la règle de branches |

Vos fichiers sources sont obligatoires. Donnez à l’agent le document technique et le contexte plus large là où vous les conservez. Vous n’avez pas besoin de les copier dans le projet, et un document confidentiel doit rester où il est. Si vous voulez un dossier local, utilisez `docs/source/` et ajoutez-le d’abord à `.gitignore`.

L’agent fait l’inventaire des fichiers Word, Markdown, texte brut, PDF, images et autres fichiers lisibles, puis crée des rendus Markdown que vous pouvez relire. Il signale un fichier qui se trouve déjà dans le projet sans le considérer comme sûr. Il repère les fichiers illisibles et continue avec les autres. Il ne s’arrête que si aucune source prévue ne peut être traitée. Avec la réponse oui, il écrit les rendus sous `docs/ground-truth/`. Avec la réponse non, il écrit chaque rendu dans l’espace de travail privé, y compris ceux des documents que vous déclarez partageables. Pour savoir ce que chaque réponse signifie en pratique, lisez [qui peut voir vos documents](setup.md#avant-dajouter-des-documents-qui-peut-les-voir).

La taille de l’équipe, les taux d’affectation et les dates cibles peuvent rester à décider. Si vous avez une équipe et pas de date, l’agent déduit une date. Si vous avez une date et pas d’équipe, il propose la capacité nécessaire. Si aucune des deux n’est connue, il propose un point de départ et vous demande de le confirmer. Les compétences et les préférences de travail sont toujours facultatives. Si vous les fournissez, l’agent propose l’affectation la mieux adaptée et l’explique. Si elles manquent ou ne sont pas claires, l’agent applique l’approche d’affectation par défaut et continue.

Les capacités requises, les décisions d’affectation figées, les disponibilités, les dépendances et les contraintes de livraison passent avant les préférences. L’agent enregistre son raisonnement et les compromis pour chaque affectation proposée, et c’est vous qui approuvez les affectations. L’approche par défaut affecte selon les pistes, la capacité, les dépendances et la réduction des changements de contexte. Le vérificateur rend compte des informations fournies sur l’équipe, mais il ne note pas une affectation et ne la rejette pas.

Le taux d’affectation est la part du temps de travail de chaque personne disponible pour ce plan. L’agent suppose 100 pour cent et vous demande de confirmer. Pour une personne disponible trois jours sur cinq, indiquez 60 pour cent. Mentionnez les dates de début, les jours d’absence, les interruptions, le travail relevant d’une autre équipe et tout epic parent existant. Un epic est l’issue GitHub parente de l’ensemble du plan.

Le travail qui relève d’une autre équipe, comme une équipe pilote, une approbation ou une revue, devient un [élément externe](#glossaire). Le plan ne le planifie pas, donc ce n’est pas une issue du plan. Les éléments qui l’attendent portent la mention "external input" (entrée externe).

Les noms et les informations personnelles restent privés, quelle que soit la réponse. L’agent les écrit dans `people.yaml`, dans votre espace de travail privé, avec les mêmes identifiants que le plan, et vous montre le chemin. Le tableau de charge, les dates et les vérifications des noms s’exécutent sur votre machine, là où se trouve ce fichier. Dans un clone vierge, comme pour les vérifications exécutées sur chaque pull request, ces vérifications affichent `people overlay not loaded: capacity, dates and names not checked` et sont ignorées. C’est normal.

Les noms restent hors de `plan.yaml` et des spécifications, parce que les personnes changent et que les noms sont personnels. Le plan contient des identifiants et des pistes. Le vérificateur fusionne le fichier privé quand vous l’exécutez, si bien que les fichiers de spécification restent exacts lorsqu’une personne en remplace une autre. Les responsables figurent dans les issues GitHub, et c’est vous qui choisissez si les identifiants sont publiés.

Confirmez les commandes d’ingénierie et les règles de branches avec l’équipe d’ingénierie, ou notez-les "decide later" (à décider plus tard). L’agent résume vos réponses avant d’écrire le plan. Relisez et corrigez le résumé avant de l’approuver.

Si votre document n’a pas de sections numérotées, demandez à l’agent de proposer une numérotation dans le document source. Relisez ces modifications avant qu’il ne rende le document pour la planification.

Au moment de publier, le second skill pose une question de plus, une seule fois : qui reçoit la demande de clarification d’un ingénieur ? La réponse est soit la mention d’une personne nommée sur l’élément de travail, soit une issue existante dont vous ou un collègue êtes déjà responsable à cette fin. Donnez un identifiant GitHub ou un numéro d’issue. L’agent réutilise ce que le projet enregistre déjà, ne devine pas un destinataire à partir d’un nom d’organisation et demande votre approbation avant de publier l’identifiant d’une personne. Sans destinataire, la demande d’un ingénieur est affichée comme non envoyée, et l’ingénieur la transmet à la main.

Préparation facultative : la [liste de contrôle détaillée des entrées](inputs.md) contient des exemples, des valeurs par défaut et un formulaire à copier. Vous pouvez aussi répondre aux questions au fur et à mesure que l’agent les pose.

## Relire le plan

L’agent écrit la page du plan, une page de votre espace de travail privé que vous ouvrez dans votre navigateur, et vous en donne le chemin. La page est produite à partir du plan, des spécifications et du vérificateur, donc elle montre les mêmes chiffres que ceux qu’utilisent les vérifications. Elle comporte cinq parties : la vue d’ensemble du projet, les personnes et la faisabilité, les jalons, les éléments de travail avec leurs critères d’acceptation et leurs sources, et les constats de la revue. Demandez les modifications dans la conversation, par exemple "Move milestone 2 back a week." (décaler le jalon 2 d’une semaine) L’agent modifie les fichiers, exécute les vérifications et actualise la page. Approuvez la version que vous avez lue : la page indique quand elle a été écrite. Approuver le calendrier n’approuve pas chaque spécification, donc lisez aussi les éléments de travail et leurs sources. Quand le projet changera plus tard, la page commencera par ce qui a changé et ce qui demande votre décision.

L’agent rédige. Vous décidez. Il vous montre :

- les **jalons**, chacun avec un critère de sortie que vous pouvez vérifier lors d’une démonstration,
- les **unités de travail** (les blocs de temps), avec leurs dates et vos interruptions,
- chaque **élément de travail** avec un responsable, une date, ce dont il dépend et une taille comme "Small, about 2 days" (le tableau de charge lit le nombre qui suit "about"),
- le **tableau de charge**, la quantité de travail de chaque personne dans chaque unité de travail en pourcentage de la capacité que lui donne son taux d’affectation, avec un signalement de toute unité de travail au-delà de 100 pour cent,
- le **chemin critique**, la chaîne d’éléments qui fixe la date de fin, et s’il respecte votre objectif,
- le **travail hors du plan**, qui relève d’une autre équipe et apparaît comme des trous dans la numérotation,
- la **justification** : pour chaque jalon, pourquoi il regroupe ses éléments et ce que les ingénieurs montrent ensemble lors de sa démonstration, et pour chaque piste, pourquoi ses éléments sont dans cet ordre,
- la **revue de planification**, le dernier bloc du rapport du vérificateur, qui liste les pistes que couvre chaque jalon, les éléments sans marge avant leur point de contrôle, les changements de thème, les responsables du chemin critique et le rapport de charge.

Questions utiles à poser :

- Que se passe-t-il si l’un des ingénieurs est absent la troisième semaine ?
- Quel élément peut glisser d’une semaine sans déplacer la date de fin ? Lequel ne le peut pas ?
- Quelqu’un n’a-t-il rien à faire, ou trois échéances, un jour donné ?
- Quels éléments attendent un travail qui relève d’une autre équipe ?
- Quel jalon a le critère de sortie le plus faible ?
- Chaque justification donnée est-elle vraie au regard des dates ? Choisissez-en une et vérifiez-la par rapport au calendrier.

Après une modification du calendrier, relisez le tableau de charge et le chemin critique mis à jour avant d’approuver le plan.

## La revue de second passage par l’agent

Une fois que le plan et les spécifications terminés ont passé le vérificateur ordinaire, l’agent fait une revue contradictoire distincte. Il revient aux documents sources et aux contraintes confirmées, puis remet en question la couverture, les dépendances, les personnes, les taux d’affectation, les pistes, les correspondances avec les compétences et les préférences fournies, la composition des jalons et le calendrier. Il examine aussi les améliorations possibles et leurs compromis. L’absence de compétences ou de préférences est valable et ne crée pas de constat. C’est un passage distinct, même lorsqu’un nouveau contexte d’agent n’est pas disponible.

Lisez `docs/spec/plan-review.md`, ou le même fichier dans le dossier de spécifications que vous avez configuré. Son tableau de couverture montre quelles exigences et quels domaines de revue ont été évalués. Son tableau des constats donne les éléments probants, le raisonnement, la probabilité, l’impact, le degré de confiance et une modification proposée. Le tableau des décisions enregistre ce que vous acceptez, rejetez ou reportez, et comment les corrections acceptées ont été vérifiées.

C’est vous qui décidez des modifications des responsables, des dates, du périmètre et de l’ordre. L’agent applique les corrections que vous acceptez, met à jour les spécifications et le contenu des jalons concernés, actualise les en-têtes générés, et relance le vérificateur et le rapport de calendrier. Relisez le plan corrigé et les risques restants avant l’approbation finale. Un vérificateur sans erreur ou une revue d’agent sans constat ne garantit pas que le plan est juste.

Pour un plan local existant, dites "Review this plan with the second-pass prompt." (relire ce plan avec l’invite de second passage). Pour un plan publié, dites "Review and repair the published plan." (relire et corriger le plan publié). La voie du plan publié sauvegarde l’ancien plan, examine les vrais artefacts GitHub et prévisualise les corrections externes une fois les modifications locales acceptées. Elle conserve les numéros d’issues et les modifications faites par des personnes. L’agent enregistre toute mise à jour qui reste en attente de publication.

## Relire les spécifications

Relisez chaque spécification générée avec l’agent avant de publier. Vérifiez qu’un ingénieur pourrait commencer à travailler à partir de ce seul fichier. Commencez par « Why this work item exists » et « Acceptance criteria », puis vérifiez les hypothèses par rapport au code existant sur lequel la spécification s’appuie. Demandez des révisions si nécessaire. L’agent modifie les fichiers et relance le vérificateur.

Le vérificateur compare chaque spécification au plan. Il s’exécute sur votre ordinateur, et l’agent peut l’ajouter à l’intégration continue (CI, les vérifications automatiques sur chaque pull request). En CI, il échoue de façon visible : une marque rouge sur toute pull request qui met une spécification en désaccord avec le plan. Demandez à l’agent d’ajouter le vérificateur de spécifications à la CI. L’agent écrit alors le workflow de vérification, un modèle de pull request avec les lignes `Work items:` et `Outside the plan:`, et la copie du vérificateur. Les ingénieurs remplissent ces deux lignes dans chaque pull request, et le workflow fait échouer une pull request qui ne nomme aucun élément de travail et ne donne aucune raison.

## Diffuser ce que les ingénieurs verront

Une diffusion transforme votre plan et vos spécifications approuvés en un contenu exact et enregistre votre décision à son sujet. Rien ne parvient au dépôt ni à GitHub avant cela. La diffusion est la première chose que fait l’agent après que vous avez dit "Put the plan on GitHub." et une fois le jeton configuré. **Avec la réponse oui, vous répondez à une ligne de plus, dans la même invite que la question GitHub à laquelle vous avez toujours répondu.** Vous répondez et vous approuvez, l’agent exécute les commandes. Il ne vous demande jamais de saisir un identifiant de demande, un identifiant de dépôt, un public ou une destination. Les exceptions sont l’invite facultative pour le jeton dans votre propre terminal, et un commit et un push par votre propre équipe si vous le choisissez. Vous décidez. L’agent montre l’aperçu, exécute les commandes et rapporte ce qu’elles affichent.

**Ce que vous voyez avec la réponse oui.**

1. Vous approuvez le plan à la fin de la planification, comme avant : "The plan and specifications are correct." (le plan et les spécifications sont corrects).
2. Après "Put the plan on GitHub." et le jeton, l’agent montre un court aperçu en langage courant : ce qui sera partagé, avec qui, où, et ce qui reste privé. Il liste ensuite ce qui a changé depuis la diffusion précédente et tout ce qui n’est pas résolu. carrydown vérifie automatiquement que chaque section citée figure dans le contexte approuvé d’un élément de travail. Savoir si ce contexte suffit pour faire le travail relève de votre relecture, donc lisez-en quelques-uns comme le ferait l’ingénieur.
3. Il pose deux lignes dans une seule invite. « Ces éléments exacts peuvent être partagés avec toutes les personnes qui peuvent lire ce dépôt » est la seule ligne nouvelle. Quand le dépôt est public, elle dit « publiés publiquement » à la place, car tout le monde peut le lire. « Carrydown peut créer ou mettre à jour ces éléments GitHub », avec les nombres, est la question à laquelle vous avez toujours répondu avant que quoi que ce soit ne soit écrit sur GitHub. Elle couvre désormais les issues et le tableau en une seule réponse, et elle nomme le tableau lorsque carrydown doit le créer. Un oui à une ligne n’est jamais un oui à l’autre.
4. Après votre accord, l’agent crée le tableau vide s’il n’existe pas encore, construit le contenu exact, enregistre votre approbation et écrit les fichiers approuvés, un petit reçu et le skill des ingénieurs dans votre copie de travail. L’agent vérifie ensuite si ces fichiers sont commités et poussés. S’ils ne le sont pas, il nomme les fichiers et la branche et pose une question de plus : peut-il les commiter et les pousser ? Il ne fait rien avant votre accord. L’approbation est votre propre confirmation. Elle est marquée comme non authentifiée, et aucune garantie de protection n’est revendiquée pour elle. Si un fichier a changé après que vous avez vu l’aperçu, rien n’est écrit et l’agent vous montre le nouvel aperçu.

<details>
<summary>Ce que l’agent exécute pour vous avec la réponse oui</summary>

Ce que l’agent exécute. Vous ne tapez pas ces commandes. Chaque commande qui écrit est une simulation tant que `--apply` n’est pas passé.

```bash
python3 scripts/release.py release --root .            # the preview and the lines to ask; writes nothing to the project or GitHub
python3 scripts/release.py release --root . --apply    # after your yes: the empty board if needed, then prepare, your approval and the export
```

La commande lit l’identifiant numérique du dépôt avec le jeton GitHub, déduit le public de la visibilité du dépôt et recherche le tableau d’après le titre de projet du plan, sous le compte qui en est propriétaire. La simulation conserve une empreinte de l’aperçu dans votre espace de travail privé, et `--apply` n’approuve qu’un contenu et une portée qui y correspondent. L’identifiant de diffusion nomme le contenu exact. L’identifiant de demande nomme une décision d’autorisation portant sur ce contenu : ce contenu, pour ce public, ces destinations et ces usages en aval. Un même contenu peut faire l’objet de plusieurs demandes, par exemple pour un second public, et en approuver une n’en approuve jamais une autre. Si une nouvelle tentative trouve le même contenu et la même portée, elle réutilise la demande enregistrée, et une approbation que vous avez donnée plus tôt n’est jamais recopiée dans une nouvelle demande.

`export` refuse d’écraser un fichier que vous avez modifié depuis la diffusion (`working-copy-differs`). Après la première diffusion, `docs/spec/plan.yaml` dans le projet est le plan diffusé, exactement tel qu’il a été approuvé : il liste chaque source par identifiant, nom et version, et c’est lui que lisent un clone vierge et les vérifications exécutées sur chaque pull request. Votre plan de travail, avec ses commentaires et les chemins des sources, passe dans `drafts/plan.yaml` dans votre espace de travail privé, et c’est celui-là que l’agent modifie désormais. Les spécifications restent dans le projet.

</details>

**Ce qui bloque une diffusion.** Les identifiants de connexion, les chemins privés et les champs sur l’équipe présents dans un élément produit ne peuvent jamais être diffusés. Un passage copié d’une source restreinte, ou une expression que votre organisation a listée, ne peut être diffusé qu’avec une exception que vous approuvez nommément, et il apparaît dans l’aperçu. Le moteur de rendu s’arrête aussi en cas de mention Word en désaccord avec votre réponse, et en cas de texte masqué ou de modifications suivies que vous n’avez pas résolus.

**Quand quelque chose change.** Une modification du plan, d’une spécification ou d’une source après l’approbation exige un nouvel aperçu et une nouvelle approbation. L’agent nomme les éléments de travail concernés. Une modification d’une source privée n’est pas visible des ingénieurs tant que vous ne diffusez pas à nouveau. La nouvelle demande remplace l’ancienne, le nouveau reçu nomme celui qu’il remplace, et l’ancien reçu reste, marqué comme remplacé. Ne modifiez jamais à la main un fichier sous `docs/context/` ou `docs/release/`. Pour mettre fin à une diffusion, demandez à l’agent de la retirer, en donnant une raison. Le contenu retiré ne peut plus être publié, et rien d’autre ne change.

**Ce qu’il faut dire aux ingénieurs.** Ils n’apprennent un remplacement ou un retrait que lorsque son reçu atteint la branche par défaut qu’ils récupèrent, et un ingénieur qui travaille hors ligne ne peut pas l’apprendre avant la prochaine actualisation. Un ingénieur peut travailler hors ligne pendant le délai de tolérance indiqué dans le reçu (7 jours par défaut) après une actualisation réussie de ce clone. Une diffusion n’a de date d’expiration que si vous demandez à l’agent d’en fixer une. À partir de cette date, la diffusion ne peut plus être publiée, et la vérification des ingénieurs s’arrête sur ses éléments de travail jusqu’à ce que vous approuviez une nouvelle diffusion. Un texte déjà transmis, dans un clone, un fork ou une transcription d’agent, ne peut pas être rappelé. [Les questions de sécurité pour les entreprises](enterprise-security.md) donnent les limites, en langage courant, à communiquer à votre équipe de sécurité.

<details>
<summary>Si vous avez répondu non : la voie privée</summary>

L’approbation n’est pas une réponse dans la conversation. Après l’aperçu, l’agent envoie le candidat dans votre dépôt de préproduction (staging) privé une fois les vérifications de votre organisation réussies, en vous demandant d’abord l’autorisation d’écrire sur GitHub. Un workflow de confiance du dépôt de préproduction ouvre une pull request, donc vous n’en êtes pas l’auteur. Vous relisez sa révision finale dans GitHub et vous l’approuvez. Si quelqu’un ajoute un commit ensuite, GitHub annule votre relecture et vous approuvez la nouvelle révision. Vous fusionnez avec un commit de fusion. carrydown vérifie votre relecture auprès de GitHub avant d’exporter quoi que ce soit. Il crée ensuite une nouvelle branche dans une copie isolée de votre dépôt, n’y copie que les fichiers approuvés et le reçu, commite en votre nom, et affiche les commandes push et `gh pr create`. L’agent nomme la branche et la destination et ne les exécute qu’après votre accord, car pousser et créer la pull request d’ingénierie sont une écriture à part entière. L’administrateur de votre organisation met cela en place une fois. Les étapes et les commandes se trouvent dans [les commandes de diffusion du responsable](organization-setup.md#étape-7-les-commandes-de-diffusion-du-responsable).

Sur cette voie, un élément de travail restreint que vous avez marqué d’un résumé est exclu de tout et apparaît comme un élément externe, avec seulement votre résumé.

</details>

## Se préparer pour GitHub

Vous pouvez rédiger et relire en local avant de publier. Si les autorisations risquent de prendre du temps, demandez-les pendant la relecture. Avant de publier, il vous faut :

- Un dépôt GitHub, identifié sous la forme `owner/repository`, et la branche qui contiendra les fichiers de planification.
- Si vous avez planifié dans un nouveau dossier, créez vous-même ce dépôt, ajoutez-le comme remote `origin` du dossier avec cette branche extraite, et assurez-vous que git peut l’atteindre depuis cet ordinateur. L’agent ne fait rien de tout cela, s’arrête si git ne peut pas atteindre le dépôt, et demande votre accord avant de commiter et de pousser, comme le décrit [ouvrir le dossier de votre projet](setup.md#ouvrir-le-dossier-de-votre-projet).
- Votre approbation du plan. La diffusion décrite dans la section précédente a lieu après que vous avez dit "Put the plan on GitHub." La publication n’écrit que ce que cette diffusion a approuvé, et chaque commande de publication revérifie l’approbation avant d’écrire.
- L’autorisation de créer des issues dans ce dépôt, et un tableau de projet dans le compte ou l’organisation qui en sera propriétaire. Avec la réponse oui, la diffusion crée le tableau vide s’il n’existe pas encore, donc vous n’avez pas à le créer vous-même.
- Le numéro d’issue de l’epic parent, s’il existe, ou l’approbation d’en créer un.
- Les noms d’utilisateur GitHub des ingénieurs, si les issues doivent leur être affectées. Ils sont conservés dans le fichier d’équipe privé. Leur publication est un choix distinct, montré dans l’aperçu sous « Avec qui », et la publication de la part du temps de chaque personne consacrée au plan est un autre choix distinct.
- Un jeton GitHub, préparé dans la section suivante. Si votre organisation utilise l’authentification unique (SSO), elle peut exiger une autorisation ou l’approbation d’un administrateur.

Quand vous êtes prêt, dites à l’agent :

> Put the plan on GitHub.

Le second skill vérifie les fichiers et les prérequis avant de procéder à la publication.

## Le jeton

Utilisez un jeton d’accès personnel GitHub pour autoriser la création des issues et du projet. Ouvrez le lien de création de jeton fourni par l’agent.

| Propriétaire du tableau | Jeton | Accès requis |
| --- | --- | --- |
| Organisation | Jeton à granularité fine limité au dépôt | Autorisations sur le dépôt **Issues: read and write** et **Metadata: read**, autorisation d’organisation **Projects: read and write** |
| Votre compte utilisateur | Jeton classique | Portées `repo` et `project` |

Ce sont des autorisations GitHub. Le jeton ne peut agir que dans les limites de l’accès dont votre compte GitHub dispose déjà. Une organisation peut aussi exiger l’approbation d’un administrateur pour un jeton à granularité fine. GitHub recommande les jetons à granularité fine lorsqu’ils permettent la tâche, mais [les jetons à granularité fine ne peuvent pas accéder aux projets appartenant à un compte utilisateur](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#fine-grained-personal-access-tokens-limitations).

1. **Choisissez le type.** Si une organisation est propriétaire du tableau, créez un jeton à granularité fine sur [la page de GitHub pour un nouveau jeton à granularité fine](https://github.com/settings/personal-access-tokens/new), pour ce seul dépôt, avec Issues en lecture et écriture, Metadata en lecture, et l’autorisation d’organisation Projects en lecture et écriture. Seulement si votre propre compte utilisateur est propriétaire du tableau, utilisez un jeton classique depuis [la page de jeton classique préremplie](https://github.com/settings/tokens/new?scopes=repo,project&description=carrydown). Elle coche `repo` et `project` pour vous.
2. **Réglez l’expiration sur 7 jours.** Cliquez sur Generate token. Copiez le jeton. GitHub ne l’affiche qu’une fois.
3. **Enregistrez-le dans un fichier texte brut en dehors de votre projet**, par exemple `Downloads/token.txt`. Dans TextEdit, choisissez Format, puis Convertir au format texte, avant d’enregistrer.
4. **Indiquez à l’agent le chemin du fichier.** Ne collez pas le jeton dans la conversation. L’agent n’ouvre jamais le fichier. Il exécute le script du jeton avec `--from-file`. Le script lit le fichier, stocke le jeton dans `~/.config/carrydown/github_token`, où vous seul pouvez le lire, et vérifie ce que le jeton permet de faire. Il conserve votre fichier.
5. **Lisez la vérification.** L’agent exécute la vérification. Elle indique à qui appartient le jeton, ce qu’il permet de faire et si le dépôt est accessible.
6. **Supprimez votre fichier.** Il contient toujours le jeton en clair.

Quand le plan et le tableau sont sur GitHub, révoquez le jeton sur [la page de vos jetons GitHub](https://github.com/settings/tokens). Créez-en un nouveau si vous en avez de nouveau besoin.

Au lieu des étapes 3, 4 et 6, l’agent peut vous donner une commande à exécuter dans votre propre terminal. Collez le jeton à son invite. Les caractères ne s’affichent pas pendant la saisie. Revenez ensuite dans la conversation et dites que c’est fait.

Si la vérification échoue, elle nomme la solution :

- **Authentification unique.** Allez sur [la page de vos jetons GitHub](https://github.com/settings/tokens), trouvez le jeton, cliquez sur son bouton "Configure SSO", puis sur "Authorize" à côté de votre organisation. Demandez ensuite à l’agent de relancer la vérification.
- **Autorisation d’organisation manquante.** Demandez à un administrateur de l’organisation l’autorisation de créer des issues et des Projects.

Si vous pensez que le jeton a fuité, révoquez-le sur [la page de vos jetons GitHub](https://github.com/settings/tokens) et créez-en un nouveau. [security.md](security.md) donne les détails.

## L’étape GitHub

Pour savoir ce que fait la publication sur GitHub et ce qu’elle ne peut pas faire, lisez [les questions de sécurité pour les entreprises](enterprise-security.md) avant cette étape. Le contenu des issues est visible de toutes les personnes qui peuvent lire le dépôt, et les divulgations antérieures ne peuvent pas être annulées.

1. **Approuvez la diffusion, puis placez les fichiers dans le dépôt.** L’agent montre l’aperçu de la diffusion et pose les deux lignes décrites dans [diffuser ce que les ingénieurs verront](#diffuser-ce-que-les-ingénieurs-verront). L’export place les fichiers approuvés, le reçu et le skill des ingénieurs dans votre copie de travail, ou sur une nouvelle branche avec la réponse non. Chaque issue renvoie à sa spécification sur la branche prévue, donc les fichiers doivent s’y trouver d’abord. L’agent le vérifie lui-même et vous dit ce qu’il a trouvé. Si les fichiers ne sont pas commités et poussés, il les nomme ainsi que la branche, et vous demande s’il peut les commiter et les pousser. C’est une question distincte des deux lignes de diffusion, et l’agent ne fait rien avant votre accord. Si vous répondez non, vous ou votre équipe d’ingénierie les commitez et les poussez, puis revenez dans la conversation.
2. **Relisez la simulation des issues.** Une simulation prévisualise les modifications. L’agent exécute d’abord la prévérification des destinations, qui affiche une ligne de visibilité par cible et refuse une destination que le public approuvé n’autorise pas. Il affiche ensuite des nombres tels que « 1 Epic, 5 sous-epics, 9 issues d’éléments de travail » et nomme le dépôt. Vérifiez la destination, les nombres et le contenu proposé. Pour une diffusion approuvée, votre accord à la ligne d’écriture externe couvre déjà cette exécution. L’agent ne vous redemande votre accord que si la simulation montre quelque chose que cette ligne ne nommait pas. Pour un projet sans politique de diffusion, dites s’il faut continuer. Si une exécution s’arrête en cours de route, une nouvelle exécution reprend à partir de la liste enregistrée de ce qui a été publié et ne crée rien deux fois. Si quelqu’un a modifié sur GitHub une partie gérée d’une issue, l’exécution s’arrête avec `target changed since publication` pour que vous décidiez, et ne la réécrit jamais.
3. **Relisez la simulation du tableau.** Vérifiez son propriétaire, son nom, ses champs et ses dates. Pour une diffusion approuvée, elle est couverte par la même ligne d’écriture externe. Pour un projet sans politique de diffusion, le tableau fait l’objet d’une approbation distincte.
4. **Terminez les réglages du tableau.** Après la publication, l’agent vérifie les résultats et vous donne le lien du tableau. Il liste les réglages que vous devez choisir dans GitHub, comme le regroupement et le tri. Suivez cette liste pour terminer la vue.
5. **Relisez le skill des ingénieurs.** L’agent le génère à partir de vos spécifications et des contextes approuvés, et vous demande de relire les conventions du projet. Il fait partie de la diffusion, donc il est arrivé avec l’export et figurait dans le commit de l’étape 1. Si vous modifiez à la main son `SKILL.md` ou son `README.md`, la diffusion suivante conserve vos modifications. L’agent les commite et les pousse après votre accord, comme à l’étape 1.

Vous êtes prêt à transmettre quand les issues renvoient à leurs spécifications, que le tableau montre le plan et que le skill généré est disponible sur la branche prévue. Si une destination est publique, relisez le contenu en vue de sa publication avant d’approuver l’écriture.

**Ce que vous voyez à la fin d’une étape.** Après la planification, l’agent dit :

> **Votre plan est prêt à être relu.**
>
> Relisez-le avec votre agent. Quand vous l’approuvez, dites "Put the plan on GitHub."

Après la publication, il dit :

> **Votre projet approuvé a été publié.**
>
> Les ingénieurs peuvent commencer avec "Work on [work item ID]."

À la fin des deux étapes, l’agent affiche l’avis « Important : quand le projet change », situé en haut de ce guide, avant les nombres et les liens habituels. Vous pouvez demander "What's next?" (et maintenant ?) ou "Is this project up to date?" (ce projet est-il à jour ?) à tout moment. L’agent répond à partir de l’état du projet et nomme ce qu’il a vérifié et ce qu’il n’a pas pu observer.

## Confier le travail aux ingénieurs

L’agent fournit une commande d’installation complète pour le skill généré de votre projet. Envoyez cette commande et le lien du tableau aux ingénieurs. Les ingénieurs ont besoin d’un agent de programmation qui prend en charge les Agent Skills, de Git et de Python 3.9 ou ultérieur, et de Node.js s’ils utilisent la ligne d’installation. Le README du skill liste les options. Ils installent une fois le skill généré dans leurs agents de programmation. Chacun démarre un élément en nommant son identifiant, par exemple "Work on [work item ID]". Leur agent exécute d’abord la vérification du skill sur le contexte approuvé de l’élément, puis lit la spécification et ce contexte, qui contient le texte exact de chaque section des sources que l’élément cite, et applique les décisions enregistrées avant de planifier le code. Il n’ouvre pas les documents sources. Quand les entrées sont prêtes, il affiche un court bloc qui comprend une ligne `baseline:`, laquelle identifie la diffusion approuvée et la spécification à partir desquelles l’ingénieur a commencé. Quand les entrées approuvées ont changé depuis la dernière vérification de l’ingénieur, il montre aussi l’écart approuvé : quels fichiers ont changé et les passages modifiés, pour que l’ingénieur puisse réévaluer son plan. Quand la vérification ne peut pas continuer, elle affiche l’un de six messages simples et s’arrête : pas de contexte approuvé pour l’élément, le contexte approuvé est périmé, l’élément cite une obligation absente de son contexte, l’élément a une destination restreinte que le projet ne publie pas, la spécification ne correspond pas à sa diffusion approuvée, ou les entrées approuvées proviennent de plusieurs diffusions. Le README des ingénieurs les liste avec la conduite à tenir. La vérification s’exécute dans la copie de l’ingénieur, c’est donc une commodité et un contrôle d’intégrité, pas le contrôle lui-même. Les contrôles sont votre processus de diffusion et le vérificateur indépendant sur les pull requests.

Les ingénieurs suivent trois rythmes :

- **Pour chaque élément de travail :** publier un commentaire de clôture indiquant ce qu’ils peuvent démontrer, les éléments probants, les décisions et tout ce qu’une autre piste doit savoir.
- **Pour chaque point de contrôle :** se réunir pour le point d’intégration prévu et exécuter la vérification conjointe, le test qui prouve que les pistes s’emboîtent. Publier le résultat.
- **Pour chaque jalon :** faire la démonstration de la capacité terminée aux parties prenantes, par rapport à ses critères d’acceptation écrits. Enregistrer la réussite ou l’échec sur le sous-epic du jalon.

Les parties prenantes décident si le résultat répond aux critères. Vous tenez le plan à jour à mesure que l’équipe apprend.

## Quand le projet change

Les changements arrivent dans un projet par deux voies. Une source change : une exigence, une décision d’architecture ou une règle de l’entreprise. Ou un ingénieur découvre qu’une spécification est fausse, incomplète, ambiguë ou irréaliste. Les deux peuvent toucher le plan, les spécifications, les critères d’acceptation, les contrats partagés, le contexte approuvé, les éléments GitHub et le travail déjà réalisé.

Dites ce qui a changé, avec vos propres mots :

> This changed: [describe the change or provide revised documents].

(Ceci a changé : décrivez le changement ou fournissez les documents révisés.)

Ouvrez votre agent dans le dossier même du projet. Pour remettre un document révisé, indiquez où il se trouve dans la même phrase, par exemple "This changed: the revised architecture document is at ~/Documents/architecture.docx." (ceci a changé : le document d’architecture révisé se trouve dans ~/Documents/architecture.docx). Gardez-le là où vous conservez vos sources : vous n’avez pas besoin de le déplacer dans le projet. Vous pouvez aussi décrire le changement avec des mots ou coller le passage modifié.

Vous n’avez pas besoin de nommer un skill ou un script. Si l’agent ne prend pas la voie de mise à jour, nommez le skill, comme le montre le tableau en haut de ce guide. L’agent part du projet existant. Il ne commence pas un nouveau plan, et il n’écrase pas le plan diffusé comme s’il s’agissait de votre brouillon de travail. Il ne pose de questions que si le projet ou l’ensemble des sources est ambigu.

### Ce qui compte comme un changement significatif

Un changement demande une évaluation s’il peut modifier l’un de ces points :

- Ce qui est construit, ou la manière de juger la réussite.
- Une interface partagée ou une hypothèse d’intégration.
- Une règle applicable ou un usage autorisé.
- Le travail d’un autre ingénieur.
- Les dates de livraison, la capacité de l’équipe, les dépendances ou le périmètre.
- La validité du travail déjà terminé.

Les changements rédactionnels peuvent suivre une voie plus légère. Une petite modification d’un nombre, d’une exception, d’une condition ou d’une interdiction peut tout de même avoir de larges conséquences, donc l’agent traite une quantité, une exception ou une négation modifiée comme potentiellement significative. C’est l’agent qui évalue le changement, pas vous : en cas de doute, signalez-le quand même. L’agent ne surveille pas les documents conservés dans un autre système, donc prévenez-le quand l’un d’eux change.

À chaque revue de jalon, vous demandez à l’équipe :

> « Des décisions issues des sources, des exigences, des contraintes ou des constats d’implémentation ont-ils changé depuis la dernière revue ? »

C’est une question posée à des personnes. Ce n’est pas une approbation automatique, et cela ne signifie pas qu’une source a été vérifiée.

### La relecture unique

Pour une mise à jour ordinaire, avec le contenu révisé disponible et sans conflit non résolu, vous dites une phrase, vous voyez une relecture consolidée et vous donnez une approbation finale. Vous ne tapez aucune commande de script et ne manipulez aucun identifiant interne.

Cette approbation finale accepte les brouillons. Elle ne publie rien. La publication est la phrase suivante, "Put the plan on GitHub.", et le skill de publication demande alors ses propres approbations : ce qui peut être divulgué, à qui et où, et s’il peut écrire sur GitHub. Pour approuver, dites-le avec vos propres mots, par exemple "Approve the update." (approuver la mise à jour).

La relecture commence par un résumé simple, par exemple : « Deux spécifications doivent être mises à jour. Un élément terminé demande une décision de suivi. Une correction d’ingénieur est en conflit avec la source révisée. » Elle montre ensuite :

- Les correctifs proposés, chacun petit et ciblé, jamais une spécification entière réécrite parce qu’il serait plus simple de la régénérer.
- Pourquoi chaque autre candidat a été examiné et laissé inchangé.
- Comment une correction compatible d’un ingénieur a été conservée, et quelles corrections sont en conflit.
- Les décisions qui vous reviennent, et ce que chaque choix toucherait.
- Si la mise à jour change ce qui serait divulgué, à qui et où. L’approbation de la divulgation elle-même vient plus tard, du skill de publication.

Chaque changement que l’agent a trouvé dans les sources reçoit une suite, c’est-à-dire son résultat enregistré : mettre à jour un travail existant, ajouter du travail, évaluer un travail terminé (vérifier si le travail fini tient toujours), aucune conséquence en aval avec la raison, reporter avec la conséquence acceptée, ou non résolu avec la décision manquante nommée. « Aucun correctif proposé » ne signifie pas « aucune conséquence ». Une exigence supprimée ne supprime pas une issue et ne réécrit pas ce qui a été terminé. C’est vous qui décidez de toute suite à donner.

Un conflit, une décision manquante ou une approbation exigée par votre organisation peut signifier une question de plus. Chacune de ces questions nomme la décision lourde de conséquences qui la rend nécessaire. Les autorisations distinctes restent distinctes : approuver une mise à jour des brouillons ne permet ni de la divulguer ni d’écrire sur GitHub.

L’agent lit l’index compact de tous les éléments de travail, puis les spécifications complètes des candidats. Avant d’évaluer, il vous indique le volume de ce qu’il va lire, une estimation de la consommation du modèle de votre agent. Un changement de règle de grande portée peut tout de même demander une lecture étendue. Il dit ce qu’il a vérifié et ce qu’il n’a pas pu observer. Quand il liste quelque chose qu’il n’a pas pu observer, comme une source conservée ailleurs, fournissez-lui ce contenu ou acceptez la limite. Il ne prétend pas avoir trouvé chaque élément concerné, et un passage de revue indépendant réexamine les changements d’origine, l’absence de conséquence revendiquée et les correctifs proposés avant que vous ne voyiez la relecture. Vous n’exécutez pas ce passage et ne l’attendez pas séparément. Ce sont les personnes qui décident de ce que signifient les changements.

L’agent conserve une copie privée de chaque version des sources que vous avez relue, dans votre espace de travail privé sur votre machine, pour pouvoir y comparer le changement suivant. [Le guide de sécurité](security.md#historique-local-des-sources) indique ce que contient cette copie et ce que la suppression d’une entrée brute n’efface pas. Si un point de contrôle des sources complet antérieur manque, l’agent dit ce qu’il ne peut pas comparer et vous demande de relire les sources actuelles pour en établir un. Dans ce cas, les changements antérieurs non cités ne peuvent pas être évalués automatiquement.

### Demandes des ingénieurs

Un ingénieur qui trouve un problème dit "This specification seems wrong because [explanation]." Le skill généré rédige une `Rule clarification request` (demande de clarification d’une règle) avec l’élément de travail, l’emplacement dans la spécification, le problème et les éléments probants, la correction ou la question proposée, la base approuvée à partir de laquelle travaille l’ingénieur, la possibilité ou non de poursuivre le travail non concerné, et ce que vous devez faire ensuite. Il n’a besoin d’aucun accès à vos documents confidentiels ni à votre espace de travail privé.

Un brouillon dans la conversation n’est pas une demande transmise. C’est l’ingénieur qui décide de le publier. Le skill généré ne détient aucun identifiant de publication, donc c’est l’ingénieur ou un outil autorisé qui la publie, et la demande porte la mention « not sent » (non envoyée) jusque-là.

Votre réponse à la question du destinataire lors de la publication détermine où vont les demandes : une mention de la personne que vous avez nommée sur l’élément de travail, ou une issue existante dont vous êtes responsable à cette fin. Une mention ou une affectation attire l’attention. Elle ne garantit ni la remise d’un courriel ni un accusé de réception. La remise, votre décision et la mise à jour terminée sont trois états distincts.

Chaque demande garde une seule suite dans la conversation de l’issue :

| Suite | Signification |
| --- | --- |
| `pending` | Soulevée, pas encore tranchée. |
| `accepted` | Vous êtes d’accord. La décision et la mise à jour qui en résulte sont liées lorsqu’elles existent. |
| `declined` | Vous avez décidé de ne pas y donner suite. La raison reste attachée à la demande. |
| `deferred` | Vous avez décidé d’attendre. La conséquence que vous avez acceptée et le travail concerné restent visibles. |

Les commentaires humains restent tels qu’ils ont été écrits. Rien ne clôt une demande en silence. Quand vous reprenez la planification ou une mise à jour, l’agent lit les demandes en suspens si vous avez autorisé la lecture du projet. S’il ne peut pas les lire, il le dit. Ce message signifie que le skill de publication n’a pas encore lu les éléments de travail : dites "Put the plan on GitHub." ou demandez d’abord à l’agent de lire les demandes des ingénieurs. Le skill de publication liste les demandes des ingénieurs en suspens, une ligne chacune, et enregistre votre décision sur l’issue, donc vous répondez dans la conversation, par exemple "Accept the request on WI-08." (accepter la demande sur WI-08), et la réponse est conservée avec la demande. Seule votre décision compte : une suite écrite par la personne que vous avez nommée pour les mentions, ou par le compte avec lequel vous publiez, est enregistrée. Une suite écrite par quelqu’un d’autre est listée comme non vérifiée et laisse la demande telle quelle.

La demande d’un ingénieur ne modifie pas une obligation en amont. Une note d’implémentation enregistrée non plus. Seule une mise à jour diffusée le fait. Une correction de source demande la décision de son auteur, et l’agent ne dit jamais que votre document d’origine a été corrigé quand seule une demande a été rédigée. L’agent rédige cette demande dans la relecture, avec la mention « Nothing has been sent. » (rien n’a été envoyé), et c’est vous qui l’envoyez à l’auteur.

### Reprendre la mise à jour du projet

Si une mise à jour s’est arrêtée, dites :

> Resume the project update.

(Reprendre la mise à jour du projet.)

Si vous ne vous souvenez pas si une mise à jour s’est arrêtée, demandez "What's next?" ou "Is this project up to date?". L’agent retrouve la proposition enregistrée ou la publication inachevée et reprend à partir de ce qui est vérifié. Il vous dit d’abord où en sont les choses. Il ne vous interroge que s’il reste plus d’un choix lourd de conséquences. Avant d’écrire quoi que ce soit, il revérifie les sources et les brouillons, car une entrée qui a changé pendant la relecture demande une nouvelle évaluation. [Récupérer un plan ou une publication](recovery.md#reprendre-une-mise-à-jour-du-projet) liste les états dans lesquels une mise à jour peut s’arrêter.

### Quand la mise à jour est terminée

L’agent indique chaque état séparément et ne dit pas « à jour » tant qu’une étape requise est en attente. Voici les six états, avec les valeurs que chacun peut prendre. [Récupérer un plan ou une publication](recovery.md#où-en-est-une-mise-à-jour-du-projet) explique ce que signifie chacun.

- Rapprochement des brouillons : accepté, ou pas encore accepté.
- Diffusion : approuvée, ou pas encore approuvée.
- Mise à jour du dépôt d’ingénierie : en attente, ou disponible.
- Mises à jour des issues : en attente, ou vérifiées.
- Mises à jour du tableau : en attente, ou vérifiées.
- Action des ingénieurs : requise, avec les éléments de travail, ou aucune. Ce sont les ingénieurs de ces éléments qui agissent, pas vous.

carrydown ne prévient pas les ingénieurs. Rien ne leur est poussé ni envoyé. GitHub peut prévenir les personnes qui suivent une issue mise à jour, ce qui ne garantit pas la remise. Une fois la diffusion publiée, la prochaine exécution de la vérification d’un élément de travail par un ingénieur montre l’écart approuvé : quels fichiers et quels passages ont changé depuis sa dernière vérification. Un ingénieur qui ne récupère pas les modifications ou qui n’exécute pas la vérification garde l’ancien contenu, donc prévenez l’équipe quand le moment compte.

Quand un élément de travail a une mise à jour approuvée, un ingénieur voit un avis tel que : **Action requise : WI-03 a une mise à jour approuvée.** Le comportement d’approbation déléguée et un critère d’acceptation ont changé. Relisez la mise à jour et réévaluez votre plan d’implémentation avant de continuer.

L’agent ne prétend pas que chaque ingénieur a reçu ou compris la mise à jour. Une copie hors ligne et une conversation en cours peuvent conserver l’ancien contenu. La vérification de l’ingénieur compare la spécification, son contexte approuvé, le README et les fichiers du skill avec un reçu actif, et elle valide les notes de décision que le projet autorise.

Vous acceptez d’abord la mise à jour pour les brouillons. Le skill de publication existant se charge ensuite de la diffusion, de l’approbation de la divulgation, de l’autorisation d’écrire sur GitHub, du commit et du push exacts, des mises à jour des issues et du tableau, et des vérifications qui suivent. Votre approbation antérieure ne vaut que dans sa portée inchangée. La diffusion précédente reste active pendant votre relecture, sauf si vous la retirez séparément.

## Mettre à jour le plan

Ouvrez le même projet dans votre agent de programmation et décrivez ce qui a changé. Relisez les éléments et les dates concernés avant de publier une nouvelle mise à jour. Pour une source modifiée ou la correction d’un ingénieur, utilisez [quand le projet change](#quand-le-projet-change). Pour une modification des personnes, des dates ou des dépendances, vous pouvez utiliser ces invites.

### Modifier les personnes, les dates ou les dépendances

> Update the plan for these changes. Show me the effects on each person's load, the critical path and the checkpoints. Refresh the specification headers and run the checker. Show me the differences before changing GitHub.

(Mettez à jour le plan en fonction de ces changements. Montrez-moi les effets sur la charge de chaque personne, sur le chemin critique et sur les points de contrôle. Actualisez les en-têtes des spécifications et exécutez le vérificateur. Montrez-moi les différences avant de modifier GitHub.)

Donnez les noms, les disponibilités, les dates ou les dépendances qui ont changé. L’agent met à jour votre plan de travail pour les identifiants, les pistes et les dates (`docs/spec/plan.yaml` avant la première diffusion, `drafts/plan.yaml` dans l’espace de travail privé ensuite), et le fichier d’équipe privé pour les informations personnelles. Il actualise les en-têtes des spécifications concernées et vérifie les fichiers. Lisez le calendrier révisé et ne l’approuvez que s’il convient. Une modification après l’approbation exige une nouvelle diffusion avant de parvenir aux ingénieurs ou à GitHub.

### Modifier le document source

> This changed: the source document has a new version at [path]. Render it again, identify the affected specifications and update the plan with me. Run the checker before we publish anything.

(Ceci a changé : le document source a une nouvelle version à [chemin]. Rendez-le à nouveau, repérez les spécifications concernées et mettez à jour le plan avec moi. Exécutez le vérificateur avant que nous publiions quoi que ce soit.)

Modifiez le document source plutôt que sa copie rendue. Le vérificateur signale les citations de sections qui n’existent plus. Relisez aussi le contenu concerné avec l’agent. Un numéro de section valide ne prouve pas à lui seul qu’une spécification correspond toujours au document révisé. carrydown enregistre la version de chaque source et une empreinte de son contenu. Après le rendu de la nouvelle version, l’aperçu de l’agent nomme les éléments de travail dont le contexte approuvé changerait, et l’ancienne diffusion reste en vigueur jusqu’à ce que vous en approuviez une nouvelle. carrydown ne peut pas voir une modification des autorisations d’un document dans votre propre système documentaire, donc vérifiez-le vous-même chaque fois que vous changez les personnes qui peuvent lire une source.

### Réapprouver ou retirer une diffusion

> Show me what changed since the active release, then prepare a new request.

(Montrez-moi ce qui a changé depuis la diffusion active, puis préparez une nouvelle demande.)

Une nouvelle demande remplace la demande active en une seule étape relue. Vous pouvez aussi approuver à nouveau le même contenu, par exemple pour un autre public. Cela crée une nouvelle demande et laisse intactes chaque approbation antérieure et son historique. Pour arrêter une diffusion, retirez-la avec un code de motif. Le retrait est lui aussi un changement d’état relu, et l’export limité au reçu le publie sans permettre la publication d’aucun contenu. Consultez [les commandes de diffusion du responsable](organization-setup.md#étape-7-les-commandes-de-diffusion-du-responsable).

### Publier une mise à jour approuvée

> Show me a dry run to bring GitHub up to date with this approved plan. Include the existing issue bodies that need updating.

(Montrez-moi une simulation pour mettre GitHub à jour avec ce plan approuvé. Incluez le contenu des issues existantes qui doit être mis à jour.)

Diffusez d’abord la mise à jour. L’agent la commite et la pousse après votre accord, comme dans l’étape GitHub. Les scripts de synchronisation rapprochent les issues existantes, ajoutent les nouveaux éléments et laissent inchangé le contenu existant, sauf si une mise à jour est demandée. Demandez à l’agent de montrer quels contenus il réécrirait. Approuvez les mises à jour des issues et du tableau après leurs aperçus. La synchronisation ordinaire ne supprime pas d’issues et ne modifie pas leurs titres. Après une revue de second passage, l’agent peut prévisualiser et corriger, dans une étape de correction distincte, les titres générés, l’affectation au responsable du plan, les libellés de piste et les liens parents, à l’aide du plan sauvegardé avant correction. Les modifications de titres faites par des personnes et le travail abandonné demandent votre décision. Lisez la [procédure de correction d’un plan publié](../../../skills/carrydown-plan-to-github/references/plan-review-repair.md) avant de l’appliquer.

Si les spécifications ou les conventions d’ingénierie ont changé, la diffusion régénère le skill des ingénieurs avec les autres fichiers approuvés, donc il n’y a pas d’étape distincte. Les ingénieurs dont la copie installée ne suit pas leur copie de travail le réinstallent, comme l’indique le README des ingénieurs.

## En cas de problème

- **L’agent ne reconnaît pas une étape.** Nommez explicitement son skill : "Use the carrydown-ground-truth skill" pour la planification, ou "Use the carrydown-plan-to-github skill" pour la publication. Décrivez ensuite ce que vous voulez faire.
- **Un vérificateur signale des constats.** Demandez à l’agent d’expliquer chaque constat et de corriger le plan ou les spécifications avec vous. Demandez une vérification sans constat avant de publier.
- **Une commande de diffusion est refusée.** Le refus est un code de motif fixe, comme `not-approved`, `working-copy-differs`, `approval-scope-mismatch`, `withdrawn`, `superseded`, `expired`, `mixed-release` ou `staging-access-not-verified`. Demandez à l’agent ce que signifie le code et ce que vous pouvez faire. Aucun ne peut être contourné. N’en cherchez pas le moyen : ne modifiez pas un fichier sous `docs/context/` ou `docs/release/`, ne régénérez pas des fichiers approuvés pour effacer une non-concordance, et ne demandez pas qu’une approbation soit forcée. Préparez plutôt une nouvelle demande.
- **Une étape de publication est refusée.** Demandez à l’agent d’expliquer la vérification du jeton ou des autorisations. Confirmez le dépôt, le propriétaire du tableau et toute autorisation d’authentification unique. Ne collez pas de jeton dans la conversation.
- **Une exécution de publication s’arrête en cours de route.** Demandez à l’agent d’examiner ce qui existe et de montrer une nouvelle simulation. Une nouvelle exécution rapproche les issues existantes et répare les liens manquants. Relisez l’aperçu avant de l’approuver.
- **Une mise à jour s’est arrêtée en cours de route.** Dites "Resume the project update." Un échec ne vaut pas autorisation de réinitialiser, de forcer une approbation, de réessayer à l’aveugle ni de supprimer du travail humain. [Récupérer un plan ou une publication](recovery.md#reprendre-une-mise-à-jour-du-projet) explique chaque état.
- **Vous voulez reconstruire le brouillon.** Demandez à l’agent de montrer les modifications proposées et de préserver le travail relu avant de remplacer des fichiers.

Pour les problèmes d’installation, consultez le [guide de dépannage](troubleshooting.md#installation). La [méthode de planification](method.md) et le [guide de sécurité](security.md) apportent un contexte facultatif.

## Glossaire

- **Agent Skills.** Un format ouvert pour empaqueter des instructions destinées à un agent de programmation, sous la forme d’un dossier contenant un fichier `SKILL.md`.
- **Contexte approuvé (approved context).** Un fichier par élément de travail, `docs/context/<id>.md`, avec le texte exact des sections des sources que l’élément cite. Vous l’approuvez pour toutes les personnes qui peuvent lire le dépôt.
- **Base (baseline).** La diffusion approuvée et la spécification à partir desquelles un ingénieur a commencé. La vérification des ingénieurs l’affiche.
- **Point de contrôle (checkpoint).** Un point d’intégration daté entre les pistes, listé sous `checkpoints` dans `plan.yaml`. Chacun exécute une vérification conjointe, et chaque élément de travail nomme le point de contrôle avant lequel il doit être terminé.
- **Chemin critique (critical path).** La plus longue chaîne d’éléments qui dépendent les uns des autres, selon les dates prévues. Il fixe la date de fin du plan. La fin au plus tôt calculée à partir des seules tailles peut être antérieure.
- **Démonstration.** Une réunion à la fin d’une unité de travail où les ingénieurs montrent aux parties prenantes le jalon en fonctionnement, par rapport à des critères écrits à l’avance.
- **Suite (disposition).** Le résultat enregistré pour un passage de source modifié ou pour une demande d’ingénieur, comme mis à jour, aucune conséquence en aval, reporté ou non résolu.
- **Simulation (dry run).** Un aperçu de ce que ferait une commande. Elle n’écrit rien. L’agent vous montre la simulation et vous demande votre accord avant que l’exécution réelle n’écrive quoi que ce soit.
- **Epic.** Une issue GitHub parente qui représente l’ensemble du projet.
- **Critère de sortie (exit gate).** L’unique phrase qui doit être vraie pour qu’une unité de travail soit considérée comme terminée.
- **Élément externe (external item).** Un travail hors du plan, qui relève d’une autre équipe, comme le recrutement d’une équipe pilote ou l’obtention d’une approbation. Il garde un identifiant, laissé comme un trou dans la numérotation, et il est listé sous `external` dans `plan.yaml`. Un élément qui l’attend porte une note "external input".
- **Référentiel (ground truth).** Le ou les documents que le projet doit respecter, comme un document d’architecture, des exigences, des règles et des normes.
- **Champ d’itération (iteration field).** Un champ de GitHub Project qui regroupe les éléments en blocs de temps avec des dates de début et des durées. Ici, il s’appelle Work unit.
- **Vérification conjointe (joint check).** Le test qu’exécute un point de contrôle, écrit en une phrase dans le plan : ce que les pistes exécutent ensemble pour prouver que les parties qu’elles ont construites s’emboîtent, par exemple une note de frais qui passe du formulaire à la base de données.
- **Démonstration conjointe (joint demonstration).** Ce que les ingénieurs dont les pistes se rejoignent montrent ensemble à la fin d’un jalon, une seule démonstration des éléments terminés fonctionnant comme un tout. Le plan indique ce que montre chacun d’eux.
- **Tableau de charge (load table).** Un tableau de la quantité de travail de chaque personne dans chaque unité de travail.
- **Page du plan (plan page).** La page de relecture que l’agent écrit dans votre espace de travail privé à partir du plan, des spécifications et du vérificateur. Vous l’ouvrez dans votre navigateur et demandez les modifications dans la conversation. Elle n’entre jamais dans le dépôt.
- **Espace de travail privé (private workspace).** Un dossier versionné sur votre machine, hors du projet, accessible à vous seul. Il contient le fichier d’équipe, les documents restreints et leurs rendus, les brouillons et chaque enregistrement de diffusion. carrydown ne le copie jamais nulle part.
- **Proposition (proposal).** La comparaison enregistrée d’une mise à jour, conservée dans votre espace de travail privé, pour qu’une mise à jour interrompue puisse reprendre.
- **Reçu (receipt).** Le petit fichier public de `docs/release/` qui nomme une diffusion, son état et son expiration.
- **Rapprochement (reconciliation).** L’étape au cours de laquelle votre agent compare les sources révisées ou la correction d’un ingénieur avec les sources relues et le travail en cours, prépare des corrections ciblées et vous montre les conflits pour décision.
- **Diffusion (release).** Un contenu approuvé, nommé par son identifiant de diffusion, accompagné d’une décision d’autorisation, nommée par son identifiant de demande.
- **Point de contrôle des sources (source checkpoint).** Une copie privée des rendus des sources que vous avez relus, conservée dans votre espace de travail privé, à laquelle le changement suivant est comparé.
- **Dépôt de préproduction (staging repository).** Un dépôt privé où un candidat à la diffusion est relu et approuvé avant que quoi que ce soit n’atteigne le dépôt d’ingénierie. Voie privée uniquement.
- **Sous-epic (sub-epic).** Une issue pour un jalon, placée sous l’Epic.
- **Sous-issue (sub-issue).** Une issue placée sous une autre issue. Chaque élément de travail est une sous-issue de son sous-epic.
- **Dépôt d’outillage et inscription (tooling repository and enrollment).** Le dépôt protégé de l’organisation qui contient le vérificateur indépendant et la liste des dépôts qui utilisent la voie privée. Voie privée uniquement.
- **Piste (track).** Un couloir de travail dont un ingénieur est responsable, comme le back end ou le front end. Chaque élément de travail appartient à une piste.
- **Unité de travail (work unit).** Un bloc de temps avec sa propre durée et un critère de sortie. Elle remplace le sprint de durée fixe.
- **Brouillons de travail (working drafts).** Votre copie du plan et des spécifications qu’une mise à jour modifie. Le plan diffusé est ce que voient les ingénieurs. Il ne change qu’avec une nouvelle diffusion.
- **YAML.** Un format de texte brut pour les données structurées. `plan.yaml` contient le plan dans ce format.
