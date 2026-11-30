# Récupérer un plan ou une publication

La récupération commence par un aperçu concret. Les réparations locales n’écrivent qu’avec `--apply`. Les réparations sur GitHub exigent en plus une approbation distincte pour chaque exécution. Elles ne suppriment ni ne ferment jamais les issues en double. Les responsables, les dates, le périmètre et l’ordre restent du ressort du responsable du plan.

## Reprendre une mise à jour du projet

Si une mise à jour d’un projet existant s’est arrêtée, parce que la session s’est terminée, qu’une vérification a échoué ou qu’une étape de publication a été interrompue, dites :

> Resume the project update.

(Reprendre la mise à jour du projet.)

Si vous ne vous souvenez pas de cette phrase, ou de l’arrêt éventuel d’une mise à jour, demandez "What's next?" (et maintenant ?) et l’agent vous dit où en est le projet.

Vous n’avez besoin ni d’un identifiant, ni d’une commande, ni d’un nom de fichier. L’agent retrouve la proposition enregistrée ou la publication inachevée, revérifie que les sources et les brouillons n’ont pas changé depuis votre relecture, et poursuit avec le travail dont il a vérifié qu’il restait à faire. Il ne vous pose une question que s’il reste plus d’un choix lourd de conséquences. Si une source ou un brouillon a changé pendant la pause, l’agent réévalue la partie concernée et vous dit ce qui a changé. Il n’applique pas une ancienne proposition par-dessus un contenu plus récent.

Rien de ce que vous avez accepté n’est perdu quand une mise à jour s’arrête. Les modifications de brouillons acceptées restent dans vos brouillons, et la partie qui ne s’est pas terminée reste visible comme en attente.

**Un échec n’autorise ni une réinitialisation, ni une approbation forcée, ni une nouvelle tentative à l’aveugle, ni la suppression du travail humain.** L’agent ne supprime ni issues, ni libellés, ni projets, ni dépôts, et il conserve les commentaires humains et le texte situé hors des parties gérées d’une issue. Si une partie gérée a été modifiée sur GitHub depuis la publication, l’exécution s’arrête et vous demande votre décision.

### Où en est une mise à jour du projet

Chacun des six états est indiqué séparément, avec l’une de ses deux valeurs : rapprochement des brouillons (accepté, ou pas encore accepté), diffusion (approuvée, ou pas encore approuvée), mise à jour du dépôt d’ingénierie (en attente, ou disponible), mises à jour des issues (en attente, ou vérifiées), mises à jour du tableau (en attente, ou vérifiées) et action des ingénieurs (requise, ou aucune). Le tableau montre la valeur qui appelle une suite. L’agent ne dit pas « à jour » tant qu’une étape requise est en attente, et il ne prétend pas que chaque ingénieur a reçu ou compris la mise à jour.

| État | Ce qu’il signifie | Ce qui se passe ensuite |
| --- | --- | --- |
| Rapprochement des brouillons : accepté | Vous avez accepté les modifications proposées du plan et des spécifications. Rien n’est encore diffusé ni publié. | Dites "Put the plan on GitHub." Le skill de publication montre un aperçu de la diffusion et demande vos approbations. |
| Diffusion : approuvée | La diffusion est approuvée pour son public et ses destinations. La diffusion antérieure reste active jusqu’à ce que la nouvelle le soit. | Les fichiers exportés sont commités et poussés, puis viennent les mises à jour des issues et du tableau. |
| Mise à jour du dépôt d’ingénierie : en attente | Les fichiers approuvés ne sont pas encore sur la branche que récupèrent les ingénieurs. | L’agent vérifie la branche, nomme les fichiers et vous demande l’autorisation de les commiter et de les pousser. D’ici là, les ingénieurs ne voient pas la mise à jour. |
| Mises à jour des issues : en attente | Certaines mises à jour d’issues ne sont pas écrites ou n’ont pas été relues. | Reprenez. Les mises à jour relues et conformes sont ignorées, et rien n’est créé deux fois. |
| Mises à jour du tableau : en attente | Les champs du tableau ne correspondent pas encore au plan. | Reprenez. Le tableau est vérifié séparément des issues. |
| Action des ingénieurs : requise | La mise à jour est publiée et un ingénieur doit la relire. | carrydown ne prévient personne. La prochaine exécution de la vérification sur l’élément de travail par l’ingénieur concerné montre l’écart approuvé. L’ingénieur relit ce qui a changé et réévalue son plan d’implémentation avant de continuer. |

Les récupérations techniques qui sous-tendent ces états se trouvent dans [reprendre une diffusion interrompue](#reprendre-une-diffusion-interrompue) et [rapprocher les issues publiées et le tableau](#rapprocher-les-issues-publiées-et-le-tableau).

### Quand un point de contrôle des sources antérieur manque

Une mise à jour compare les nouvelles sources avec les versions des sources que vous avez relues en dernier. Ces versions sont conservées en privé, dans votre espace de travail privé. Si elles n’y sont pas, parce que l’espace de travail a été déplacé ou qu’une relecture antérieure ne les a jamais enregistrées, l’agent dit :

> Aucun point de contrôle des sources complet antérieur n’est disponible. Relisez les sources actuelles pour en établir un. Les changements antérieurs non cités ne peuvent pas être évalués automatiquement.

Cette phrase signifie exactement ce qu’elle dit. L’agent peut encore utiliser les citations que le plan enregistre, et vous pouvez relire les sources actuelles pour que les changements ultérieurs aient un point de comparaison. Il ne peut pas découvrir ce qui a changé dans le passé en dehors de ces citations. Supprimer des entrées brutes ou vider un espace de travail ne fait pas réapparaître l’historique manquant, donc conservez l’espace de travail et ses sauvegardes selon les règles de conservation de votre organisation.

## Réparer les identités locales et les références aux sources

L’agent exécute ces commandes depuis la racine du projet et vous montre chaque aperçu. Elles sont listées pour que vous puissiez voir ce qui se passe. `<skill>` désigne l’un ou l’autre des dossiers de skill carrydown installés.

```bash
python3 <skill>/scripts/plan_repair.py --root .
python3 <skill>/scripts/plan_repair.py --root . --apply
```

L’aperçu liste les enregistrements modifiés, les références concernées et un diff du plan. Les personnes, les pistes, les éléments externes et les points de contrôle strictement identiques sont fusionnés. Les libellés d’affichage en double incluent leurs identifiants de piste existants. Les identifiants d’éléments externes deviennent distincts sans modifier les identifiants des éléments de travail. Des personnes différentes reçoivent des identifiants tirés de leur nom. Des pistes différentes reçoivent des identifiants tirés de leur libellé. La responsabilité d’un élément ne change que lorsqu’un seul candidat correspond à la piste de l’élément. Les références de piste ambiguës restent des décisions à prendre.

Des points de contrôle différents à une même date demandent la confirmation d’un point de contrôle combiné. Son nom proposé et sa vérification conjointe reprennent les deux enregistrements. Sa date reste la même. La question et l’action confirmée nomment chaque référence concernée à un point de contrôle d’élément et à une démonstration de jalon. Aucune source n’est choisie simplement parce qu’elle figure en premier dans une liste.

Lorsque des choix restent à faire, la commande renvoie 1 sans rien écrire. Elle affiche des enregistrements JSON avec `path`, `question` et `options`, puis demande une décision combinée. L’agent enregistre vos choix sous forme de table JSON qui associe chaque chemin à l’option concrète choisie :

```json
{
  "items.1.owner": "alex-quill",
  "items.2.track": "frontend"
}
```

```bash
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json --apply
```

Utilisez exactement la valeur affichée dans une option, y compris l’objet entier pour un point de contrôle combiné. Le responsable du plan peut aussi modifier le plan canonique pour fournir des sections sources explicites. L’aperçu suivant revérifie ce plan.

Chaque élément doit avoir une provenance dans le plan. Une ligne de spécification seule ne suffit pas. Une ancienne citation `ground_truth` est convertie lorsqu’elle nomme une source relue ou qu’elle utilise la source principale héritée configurée explicitement. Elle doit contenir une syntaxe de section explicite, comme `Sections 3.1, 3.2`, et chaque section doit être un titre de cette source lisible. Un numéro de version, un identifiant d’élément ou un nombre dans le texte n’est pas une citation de section.

Une spécification ne peut fournir d’éléments de récupération que si elle nomme une source relue et des sections explicites. Sans sections prouvables, l’aperçu propose une couverture `whole document`, que le responsable du plan confirme. Les sources inconnues, les sources illisibles et les références vides demandent une décision. Les références répétées à une même source sont fusionnées sans perdre les sections distinctes. Les sources illisibles ne sont jamais adoptées automatiquement.

L’application écrit d’abord le plan canonique. Elle valide le plan, actualise les en-têtes des spécifications et le texte de planification généré, actualise les références existantes du skill des ingénieurs et exécute le vérificateur complet. Les problèmes restants renvoient un code non nul. La mise en forme et les commentaires sont remplacés par une représentation normalisée dans le sous-ensemble YAML pris en charge, donc relisez le diff avant d’appliquer. Une réparation répétée n’apporte plus de modification canonique.

Les deux skills contiennent `plan_repair.py`, `scaffold_spec.py` et `generate_dev_skill.py`, car la récupération actualise le contenu généré local existant. Le premier skill ne publie toujours jamais. Le skill de publication contient les modèles d’échafaudage nécessaires à la récupération. La bibliothèque du vérificateur de l’exemple reçoit les mêmes modifications de validation par la synchronisation des ressources.

## Résoudre l’identité des issues GitHub

Les scripts enregistrent les correspondances vérifiées entre dépôt, numéro d’issue et identifiant d’issue dans `docs/spec/github-issues.json`, uniquement lors de l’application. Gardez ce fichier avec le plan. Une correspondance est vérifiée à chaque exécution. À défaut, les scripts comparent tous les marqueurs correspondants et les anciens titres. Un doublon n’est adopté que lorsqu’un seul candidat a un contenu géré et des métadonnées canoniques. L’ordre des numéros d’issue ne décide jamais de l’identité.

Une égalité affiche un tableau avec le marqueur, le titre, l’état, les libellés et les personnes affectées. Choisissez une issue avec `--select-issue WI-01=123`, prévisualisez-la, puis demandez l’approbation avant d’ajouter `--apply`. L’aperçu identifie chaque marqueur en double qui serait remplacé par une note de doublon non correspondante. Les commentaires, le texte humain, les libellés et l’état de l’issue sont conservés. La commande de réparation des métadonnées accepte la même option de sélection.

## Rapprocher les issues publiées et le tableau

```bash
python3 <skill>/scripts/github_sync.py --root . --reconcile
python3 <skill>/scripts/github_sync.py --root . --reconcile --apply
python3 <skill>/scripts/github_sync.py --root . --verify
python3 <skill>/scripts/github_project.py --root .
python3 <skill>/scripts/github_project.py --root . --apply
python3 <skill>/scripts/github_project.py --root . --verify
```

Chaque application demande son propre aperçu et sa propre approbation. Chaque commande exécute d’abord la prévérification des destinations, qui refuse une destination dont le public n’est pas autorisé par la diffusion approuvée, comme un dépôt public pour une diffusion approuvée pour les lecteurs du dépôt. Aucune option ne permet de passer outre. La vérification des issues compare le titre de chaque issue, son contenu géré et ses liens, son marqueur, les libellés requis, la personne affectée prévue, le parent et l’état pertinent. Les rapports indiquent l’identifiant de l’élément de travail, le numéro d’issue, la valeur attendue et la valeur réelle. Ouvert et fermé sont valides, sauf si un élément déclare explicitement `state`. Les libellés et les personnes affectées sans rapport sont conservés. Les issues enfants sans rapport sous un jalon sont conservées et ne bloquent pas la vérification. Le parent de chaque élément de travail attendu doit toujours correspondre à son jalon prévu.

Le contenu des nouvelles issues comporte des commentaires de début et de fin de zone gérée. Le rapprochement modifie cette zone et conserve le texte situé en dehors. Les anciens contenus n’ont pas de limite de responsabilité fiable. Si leur contenu diffère, le rapprochement conserve l’intégralité du contenu précédent sous `Preserved existing issue text` tout en installant la zone gérée qui fait autorité. Les commentaires humains ne sont jamais réécrits.

L’application sur le tableau rétablit les appartenances et les champs gérés manquants. Elle ajoute les options Track manquantes tout en conservant les identifiants, noms, couleurs et descriptions sans rapport. Les identifiants d’options existants sont inclus dans la mise à jour, comme l’exige la [référence des entrées GitHub](https://docs.github.com/en/graphql/reference/projects#projectv2singleselectfieldoptioninput), afin que les valeurs des éléments existants restent attachées. Les noms d’options sont comparés sans tenir compte de la casse. Des options qui ne diffèrent que par la casse demandent un renommage explicite avant une nouvelle tentative. Le champ est relu après la mutation pour vérifier les identifiants des options nouvelles et existantes. Les modifications des itérations Work unit demandent toujours `--reconfigure-iterations`.

Les connexions de projet, de champ, de vue, d’élément, de valeur d’élément et de champ de vue imbriqué suivent les jetons de continuation jusqu’à la dernière page. Un échec sur une page ultérieure nomme sa connexion et son jeton de continuation. Les lectures transitoires et les affectations de champs idempotentes sont réessayées un nombre limité de fois. Cela comprend le remplacement des itérations Work unit, les liens vers le dépôt et les affectations de nom de vue ou de champs visibles. Les erreurs sur Work unit identifient le projet, le champ et la configuration d’itération voulue. Les erreurs sur les champs d’éléments identifient l’issue, le champ et la valeur voulue. Les créations ne sont jamais réessayées à l’aveugle. Les mises à jour partielles réussies sont conservées. Les nouvelles exécutions ne corrigent que les écarts restants.

Les deux voies d’application vérifient après l’écriture et renvoient un code non nul en cas d’écart requis. Exécutez les deux commandes de vérification : chacune couvre sa propre surface de publication. Le regroupement des vues, le tri et les workflows demandent toujours les clics manuels qu’affiche la commande du tableau.

## Reprendre une diffusion interrompue

Une diffusion peut s’arrêter à cinq endroits. Chacun reprend à partir de l’identifiant de demande et de l’identifiant d’événement que les commandes affichent, jamais en régénérant quoi que ce soit. L’agent relance la commande qui s’est arrêtée, après que vous avez lu sa simulation. Chaque commande refait d’abord ses vérifications, donc une nouvelle tentative ne peut pas sauter une vérification qui a échoué.

Aucune de ces récupérations ne supprime une ressource, ne force une activation, ne régénère des octets approuvés pour effacer une non-concordance, ni ne contourne une vérification échouée. La version 1 n’a aucune commande de ce genre, et un refus accompagné d’un code de motif signifie que l’état n’est pas un état à partir duquel le processus peut continuer. Dans ce cas, préparez une nouvelle demande.

| Où elle s’est arrêtée | Ce qui est vrai | Comment reprendre |
| --- | --- | --- |
| **Envoi du candidat.** Le push vers le dépôt de préproduction privé a été interrompu, ou l’attente de la pull request a expiré. | Le candidat est privé et en attente. Il n’est pas approuvé. Une expiration affiche `candidate uploaded; approval request pending`. | L’agent relance `release.py approve --root . --request <request id> --github --apply`, avec l’identifiant de demande que la commande a affiché. Elle retrouve la branche existante `request/<request id>` et sa pull request, et n’ouvre pas de seconde demande. Elle refuse une branche existante au contenu différent et ne force jamais un push. Le lot d’activation est enregistré, donc une nouvelle tentative envoie le même événement. |
| **Relecture en attente.** La pull request est ouverte et personne ne l’a approuvée. | Rien n’est approuvé. L’export refuse (`approval-not-found` ou `approver-not-authorized`). La vérification de préproduction reste rouge jusqu’à ce qu’une relecture autorisée de la révision finale existe. | Relisez et approuvez la révision finale dans GitHub et fusionnez-la avec un commit de fusion. Un commit ajouté après votre relecture l’annule, et vous approuvez la nouvelle révision. L’agent exporte ensuite. |
| **Export.** La copie vers le dépôt d’ingénierie s’est arrêtée. | L’approbation de préproduction est inchangée. Une copie partielle n’approuve rien dans le dépôt d’ingénierie, et le vérificateur contrôle le résultat. | L’agent relance `release.py export --root . --request <request id> --apply`. Les fichiers déjà conformes sont ignorés, donc il ne crée aucun doublon. Sur la voie partagée, un fichier que vous avez modifié depuis la diffusion l’arrête avec `working-copy-differs`. Sur la voie privée, il ne supprime qu’une branche résiduelle qui pointe exactement sur le commit de base et recommence dans une copie isolée propre, et il refuse une branche existante sans rapport. Un instantané d’espace de travail manquant est reconstruit à partir des objets de préproduction vérifiés. |
| **Publication.** `github_sync.py` ou `github_project.py` s’est arrêté après quelques écritures. | Le journal de l’espace de travail, `publication/<request id>.journal.json`, enregistre chaque cible comme commencée ou terminée, avec l’empreinte de ce qui a été envoyé. | L’agent relance la même commande. Elle revérifie l’approbation, relit chaque cible terminée et ignore celles qui sont conformes. Elle ne crée rien deux fois. Si un champ géré a été modifié sur GitHub, elle s’arrête avec `target changed since publication: <key>` pour que vous décidiez, et ne le réécrit jamais. |
| **État du reçu.** Un remplacement ou un retrait a été fusionné en préproduction, mais la mise à jour du reçu n’a pas atteint le dépôt d’ingénierie. | L’état de préproduction fait immédiatement autorité pour les écritures côté responsable, et chaque éditeur de contenu refuse une demande retirée. Les ingénieurs n’apprennent le nouvel état que lorsque le reçu atteint la branche par défaut qu’ils récupèrent. | L’agent relance `release.py export-state --root . --request <request id> --apply`. Elle ne régénère que les reçus déjà publiés et ne crée aucun nouvel événement. Elle n’écrit rien d’autre, et une spécification ajoutée à une modification limitée à l’état est refusée. Tant que la pull request limitée au reçu n’est pas fusionnée, indiquez que la propagation est en attente. Une pull request ouverte, ou un clone hors ligne, ne montre pas le changement. |

Si le même contenu a besoin d’une seconde approbation après un retrait ou pour un autre public, il s’agit d’une nouvelle demande avec un nouveau nonce. Elle ne réutilise pas l’ancienne, et l’ancien historique terminal reste.

## Protéger les sources du jeton

`github_token.py --from-file PATH --delete-after --repo owner/name` ne supprime que le fichier ordinaire explicitement nommé, après la réussite de l’authentification, de l’accès au dépôt et des vérifications d’autorisations. Il rejette les liens symboliques et les dossiers, et revérifie l’identité du fichier avant de le supprimer. Une variable d’environnement n’est jamais une cible de suppression. En cas d’échec, la source est conservée et le script indique qu’elle l’a été.

Les autorisations d’écriture à granularité fine ne peuvent pas toutes être prouvées au moyen de l’API en lecture seule. Dans ce cas, la suppression automatique est refusée. Confirmez les autorisations avec le responsable du plan et supprimez la source à la main après une publication réussie. Par défaut, elle est conservée.

## Exécuter les tests hors ligne

```bash
python3 scripts/selftest.py
python3 scripts/lint_prose.py
python3 scripts/check_specs.py --root sample/expense-approvals --report
python3 -m unittest discover -s tests -v
python3 scripts/sync_skill_assets.py --check
```

La suite utilise des projets temporaires séparés et des réponses REST et GraphQL simulées. L’intégration continue exécute l’autotest avec Python 3.9 et la version stable actuelle de Python sous Ubuntu, macOS et Windows à chaque push sur `main` et chaque nuit, et, pour une pull request, sous Ubuntu avec Python 3.9 et sous Windows avec la version actuelle de Python. Elle exécute cette suite sur les cellules Ubuntu et macOS. La suite n’a pas encore été portée sous Windows. Les tests couvrent les séparateurs de chemins, l’Unicode, les fins de ligne, les fichiers temporaires, la pagination, les décisions d’identité, le rapprochement, les échecs d’autorisation, les nouvelles tentatives et la conservation du jeton.

Les tests de mutation sur un vrai GitHub restent facultatifs. Un responsable de plan peut les approuver dans un dépôt privé jetable après avoir relu la simulation exacte. Gardez le jeton hors du projet. La suite par défaut ne les exécute jamais.

Le lint de prose par défaut inclut les candidats suivis et les candidats non suivis et non ignorés. Les brouillons ignorés ne peuvent pas le faire échouer. Les noms de fichiers explicites fonctionnent toujours pour les fichiers ignorés. `--all` inclut les candidats ignorés mais exclut les dossiers de build, de dépendances et d’environnements virtuels. En dehors de Git, les chemins sont triés avec les mêmes exclusions de dossiers. Chaque constat indique son fichier et sa ligne.
