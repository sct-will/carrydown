# Liste de contrôle des entrées

Cette liste de contrôle facultative vous aide à préparer l’entretien de planification. Le skill du référentiel (ground truth) vous interroge sur ces entrées. Vous pouvez les préparer à l’avance, ou répondre au fur et à mesure de ses questions. Utilisez les valeurs par défaut, ou notez les détails non tranchés « à décider plus tard » ("decide later").

## Trois entrées

0. **Qui peut voir les documents.** Obligatoire, et demandé en premier. Une seule question : « Toutes les personnes qui peuvent lire ce dépôt peuvent-elles voir tous ces documents et vos notes sur l’équipe ? » Consultez la [section 0](#0-qui-peut-voir-les-documents) ci-dessous.
1. **Le référentiel.** Obligatoire. Laissez un ou plusieurs fichiers sources là où vous les conservez aujourd’hui et donnez leurs chemins à l’agent. Vous n’avez pas besoin de les copier dans le projet. Les fichiers Word, Markdown et texte brut sont rendus directement. L’agent peut examiner des PDF lisibles, des images et d’autres fichiers, et créer des rendus Markdown relus. Il signale les fichiers illisibles et continue dès qu’au moins une des sources prévues peut être traitée.
2. **Les contraintes de votre projet.** Facultatives, dans n’importe quelle combinaison : les personnes, chacune avec une piste, un pourcentage d’affectation, une date de début et des jours d’absence, et l’objectif, une date ou un nombre de semaines de travail, plus les interruptions sous forme de plages de dates. Vous pouvez aussi indiquer les compétences et les préférences de travail des ingénieurs. L’agent pose une seule question : « Quelles contraintes avez-vous ? Les personnes, la date cible ou le nombre de semaines, les deux, ou aucune pour l’instant. »

Le pourcentage d’affectation est la part du temps de travail d’une personne consacrée à ce plan. L’agent suppose 100 pour cent pour tout le monde et vous demande une fois de confirmer : « Je vais supposer que tout le monde est affecté à temps plein à ce plan. Est-ce exact, ou certaines personnes doivent-elles avoir un taux plus faible ? » Si quelqu’un travaille sur le plan trois jours sur cinq, indiquez 60.

La règle : donnez les deux, et le plan s’y adapte. Donnez-en un, et l’agent en déduit l’autre. N’en donnez aucun, et il propose une valeur par défaut et vous demande votre avis. Il existe quatre modes.

- **Ajuster** (Fit). Personnes et objectif donnés. Le plan s’y adapte, et le vérificateur signale les dépassements de capacité et les objectifs manqués.
- **Déduire la date** (Derive the date). Personnes données, pas d’objectif. La date de fin du plan est la fin du chemin critique. Elle est écrite dans `plan.yaml` sous la forme `target: {date: ..., derived: true}`.
- **Déduire la capacité** (Derive the capacity). Objectif donné, pas de personnes. L’agent propose des pistes et un effectif à 100 pour cent qui tient la date, sous forme d’entrées `people` avec `derived: true` et des noms provisoires tels que "Engineer 1". Remplacez-les par de vraies personnes.
- **Aucun des deux** (Neither given). Ni personnes ni objectif. L’agent propose une équipe par défaut de deux pistes, "Engineer 1" et "Engineer 2" à 100 pour cent, et une date déduite, marque les deux comme déduites, et vous demande de confirmer ou de donner de vraies contraintes.

Un exemple détaillé du mode Déduire la date, produit en exécutant le vérificateur sur l’exemple dont l’objectif a été retiré, se trouve dans [derive-the-date.md](derive-the-date.md).

Chaque élément de travail reçoit une taille, écrite sous la forme d’un mot et d’un nombre de jours, par exemple "Small, about 2 days" ou "Medium, about 3 days". L’agent propose les tailles. Le vérificateur lit le nombre qui suit "about" pour le tableau de charge, donc conservez cette forme si vous modifiez vous-même `plan.yaml`.

Dans votre `plan.yaml` de travail, les entrées figurent sous `sources`, par ordre de priorité. Chaque entrée enregistre un identifiant, un nom d’affichage, le fichier original, le chemin du rendu, la version, l’état, la limite de couverture, l’usage et la classification (`repo-readers`, `restricted` ou `public`), avec les empreintes de l’original et du rendu. Le plan diffusé et commité ne garde que l’identifiant, le nom et la version de chaque source, si bien qu’un clone vierge n’a besoin ni de l’original ni du rendu. `project.ground_truth` est facultatif et n’est conservé que pour les anciens outils. Les éléments de travail utilisent `source_refs` pour citer des sections d’une ou de plusieurs sources. Les pistes et les éléments spécialisés peuvent enregistrer `skill_needs`. Le bloc facultatif `target` contient `date` ou `weeks`, à côté de la liste `breaks`.

La liste `people` de `plan.yaml` contient un identifiant et une piste pour chaque personne, et rien d’autre. Tout ce qui est personnel va dans `people.yaml`, dans votre espace de travail privé, avec les mêmes identifiants : le nom, l’identifiant GitHub, `allocation` (un nombre entier de 1 à 100, 100 s’il est omis), la date de début, les jours d’absence, et les champs facultatifs `skills`, `preferences` et `assignment_rationale`. L’agent écrit ce fichier pour vous.

Les compétences et les préférences sont indicatives. Laissez-les de côté si elles sont inconnues ou sans intérêt. L’agent affecte quand même le travail selon les règles existantes sur les pistes, la capacité, les dépendances, la continuité des thèmes et la réduction des transmissions. Lorsqu’elles sont fournies, elles orientent la proposition d’affectation la mieux adaptée. Des informations sur l’équipe peu claires ou incomplètes n’arrêtent jamais le plan et ne le font jamais échouer.

Deux autres éléments ressortent de la conversation de planification, et il est utile d’y réfléchir. Les thèmes : les parties du système que touche chaque piste, en quelques mots chacune, comme « client web » ou « tâche d’export ». Chaque élément en reçoit un, pour que le plan puisse garder une personne sur une seule partie à la fois. La justification : pourquoi chaque jalon regroupe ses éléments, ce que les ingénieurs montrent ensemble lors de sa démonstration, et pourquoi les éléments de chaque piste sont dans cet ordre. L’agent les rédige avec vous et les écrit dans `plan.yaml` sous `theme`, `rationale`, `joint_demonstration` et `order_rationale`. Le vérificateur fait échouer un plan sans justification.

Les sections ci-dessous listent ces entrées ainsi que les entrées plus modestes que l’entretien demande aussi.

## 0. Qui peut voir les documents

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Toutes les personnes qui peuvent lire ce dépôt peuvent-elles voir tous ces documents et vos notes sur l’équipe ? | Oui : une équipe dont les documents sont approuvés pour toute personne ayant accès au dépôt. Non : une politique de gouvernance que seuls le responsable et deux relecteurs peuvent lire. | Demander. Il n’y a pas de valeur par défaut, et la réponse n’est jamais devinée. |
| Si non, quels documents sont restreints ? | La politique de gouvernance de l’entreprise. Le document d’architecture peut être partagé. | Tous. |
| Si non, qui peut approuver qu’un document soit partagé avec les lecteurs du dépôt ? | Deux identifiants GitHub. | Vous. Recueillez des identifiants, jamais des adresses électroniques. |
| Si non, les entrées brutes sont-elles conservées après une diffusion ? | Les garder dans l’espace de travail privé. | Conservées dans l’espace de travail, jamais dans le dépôt. Si vous choisissez la suppression, l’export supprime les fichiers du dossier `sources/` de l’espace de travail après la diffusion et enregistre ce qu’il a supprimé. Les copies conservées ailleurs restent. |

La réponse détermine la voie :

| | Oui | Non |
| --- | --- | --- |
| Où se fait la rédaction | Dans le dépôt, comme avant. | Dans l’espace de travail privé, sur votre machine. |
| Où peuvent se trouver les documents | Là où vous les conservez, ou dans un dossier local `docs/source/` ignoré. | Dans votre système documentaire autorisé, ou dans l’espace de travail. Jamais copiés dans le dossier du projet. |
| Fichiers locaux non commités | `.carrydown/local.yaml` (le pointeur vers votre espace de travail privé), `.carrydown/cache/` et `people.yaml`, tous ignorés par git. | Les mêmes. |
| Ce dont vous avez besoin en plus des deux skills | Rien. | Les éléments d’organisation décrits dans [configuration de l’organisation pour la rédaction privée](organization-setup.md) et un dépôt de préproduction (staging) privé. |
| Vérifications avant de commencer | Aucune. | L’agent exécute deux vérifications, l’une hors ligne et l’autre auprès de GitHub, et vous montre pour chacune un court tableau de ce qui est vérifié, non vérifiable ou manquant. Un élément manquant indique son code de motif. |

Si un document se trouve déjà dans le projet, l’agent le signale et ne le considère pas comme sûr. L’agent liste les originaux, les rendus et les champs sur l’équipe qui sont suivis, et indique s’ils figurent dans l’historique git. Une règle d’exclusion empêche les nouveaux fichiers d’entrer dans git, mais n’efface pas l’historique. Consultez [les questions de sécurité pour les entreprises](enterprise-security.md).

## 1. Documents du référentiel

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Quels fichiers le projet doit-il respecter ? | Un document d’architecture en Word. Des exigences en Markdown. Des règles de gouvernance en PDF. Une norme de développement en texte brut. Un diagramme en PNG. | Au moins une source lisible. |
| Lequel l’emporte quand deux se contredisent ? | La gouvernance, puis la norme, puis l’architecture, puis les exigences, puis les notes. | Cet ordre. |
| Quelle version est suffisamment définitive ? | La version 0.3, relue à une date donnée. | La plus récente. |
| Les sections sont-elles numérotées ? | Des titres comme 3.2 et 4.1. | Numérotez-les. L’agent peut proposer une numérotation. |
| Chaque fichier a-t-il été rendu de façon fiable ? | Le PDF de la politique a été rendu. Une image en basse résolution est enregistrée comme illisible. | Relisez les extractions et enregistrez chaque limite de couverture. |

Donnez les chemins des fichiers là où ils se trouvent. Ne copiez pas un document confidentiel dans le dossier du projet, et utilisez un dossier `docs/source/` ignoré si vous voulez une copie locale. Le rendu direct accepte `.docx`, `.md`, `.markdown` et `.txt` en UTF-8. La voie d’extraction relue par l’agent couvre les PDF lisibles, les images et d’autres formats. Les mentions d’en-tête et de pied de page, le texte masqué et les modifications suivies d’un document Word vous sont montrés avant que quoi que ce soit ne soit rendu dans un fichier que vous allez partager.

## 2. Personnes et pistes

Tout ce que vous répondez ici est enregistré dans `people.yaml`, dans votre espace de travail privé. Le plan ne garde que les identifiants et les pistes.

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Qui fait le travail ? | Deux ingénieurs. | Si vous ne donnez ni équipe ni objectif, l’agent propose deux pistes à 100 pour cent et une date déduite, et vous demande de confirmer. Avec un objectif et sans équipe, il déduit la capacité. |
| De quelle piste chacun est-il responsable ? | Workflow et Experience. | Une piste chacun. |
| Des compétences qui doivent influencer l’affectation ? | Services Python, interfaces accessibles, conception de bases de données. | Facultatif. Sans elles, l’approche d’affectation par défaut s’applique. |
| Des préférences de travail qui doivent influencer l’affectation ? | Conception de contrats, parcours destinés aux utilisateurs. | Indication facultative et souple. |
| Quelles parties du système chaque piste touche-t-elle ? | Client web, service de notifications, service des notes de frais, tâche d’export. | Demander. Elles deviennent les thèmes. |
| Pourcentage d’affectation ? | 100, ou 60 pour trois jours sur cinq. | 100 pour tout le monde. L’agent demande une fois de confirmer. |
| Dates de début et jours d’absence ? | Début le 2027-02-01. Absence le 2027-02-22. | Même date de début, aucun jour d’absence. |
| Qui conseille sans être responsable d’aucun élément ? | Une personne de la sécurité, ou l’auteur d’une politique. | Personne. |
| Leurs identifiants GitHub, s’ils doivent être affectés ? | Laisser vide pour aucun. | Vide. |

## 3. L’objectif et les interruptions

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Date cible ou nombre de semaines ? (facultatif) | 2027-04-23, ou 11 semaines de travail. | Demander. |
| Interruptions ? | Une semaine de séminaire d’entreprise, sous forme de plage de dates. | Aucune. |
| Unité de travail la plus longue ? | Trois semaines. | Trois semaines. |
| Jour et durée du point d’intégration ? Le plan fixe la date de chaque point de contrôle. | Le vendredi, 30 minutes. | Vendredi, 30 minutes. |

## 4. Dépôt et Epic

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Quel dépôt contient les issues ? | your-org/your-repo | Demander. |
| Existe-t-il une issue Epic parente ? | L’issue 262, ou aucune. | Aucune. Le script peut en créer une. |
| Quels libellés existent ? | Tous ceux que vous voulez garder. | Ignorer. |
| Quelle branche contient le dossier des spécifications ? | main | main |

## 5. Agents utilisés

Quels éditeurs agentiques les ingénieurs utilisent-ils ? Tout éditeur ou agent en ligne de commande qui lit les Agent Skills fonctionne. Le guide d’installation contient la liste d’installation des agents. Le skill des ingénieurs est installé une fois par ingénieur et par agent.

## 6. Public des démonstrations

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Qui sont les parties prenantes, c’est-à-dire les personnes responsables du résultat, qui regardent les démonstrations et décident de la réussite ou de l’échec ? | Le chef de produit et le directeur des opérations. | Demander. |
| De combien de temps disposent-elles ? | 45 minutes. | 45 minutes. |
| Que doivent-elles voir pour dire qu’un jalon est terminé ? | « Un responsable approuve une note de frais depuis sa boîte de réception. » | L’écrire avec leurs mots. |
| Qui présente chaque démonstration ? | Les ingénieurs dont les pistes se rejoignent dans le jalon, ensemble. | C’est cela. |

## 7. Travail hors du plan

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Quel travail relève d’une autre équipe et reste hors du plan ? | Le recrutement des équipes pilotes. Les approbations. La revue de sécurité. Les textes juridiques. | Aucun. |
| Quels éléments de développement attendent ce travail ? | L’élément pilote attend l’équipe pilote. | Aucun. |

## 8. Conventions d’ingénierie

| Posez-vous la question | Exemple | Valeur par défaut |
| --- | --- | --- |
| Commande de test ? | `npm test` | Demander. |
| Commande de lint ? | `npm run lint` | Demander. |
| Indicateur de fonctionnalité ? | `MY_FEATURE_ENABLED`, désactivé par défaut. | Aucun. |
| Règles sur les secrets, les journaux ou les données personnelles ? | Pas de secrets dans les journaux. | Les mêmes. |
| Taille des pull requests ou règle de relecture ? | Moins de 400 lignes modifiées. | Aucune. |

## Un formulaire à copier

```text
Can everyone who can read the repository see all the documents and the staffing notes (yes or no):
If no, restricted documents (default all), who may approve sharing (GitHub logins), keep raw inputs:
Ground truth files:
Wins on conflict:
Version:
People (name, track if fixed, percent allocation, start date, days off, GitHub login):
Optional skills and work preferences:
Parts of the system each track touches (themes):
Advisors:
Target date or weeks:
Breaks (date ranges):
Longest work unit:
Repository:
Epic number or none:
Agents in use:
Demonstration audience and length:
Who gives each demonstration:
What they must see:
Work owned outside the team and the items that wait for it:
Test command / lint command / feature flag:
Other rules for the definition of done:
```
