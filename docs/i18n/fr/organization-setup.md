# Configuration de l’organisation pour la rédaction privée

Cette page s’adresse à l’administrateur de l’organisation qui met en place une fois la voie privée, et au responsable du plan qui a répondu non à la question sur les personnes qui peuvent voir les documents.

Ne lisez cette page que si la réponse à « Toutes les personnes qui peuvent lire ce dépôt peuvent-elles voir tous ces documents et vos notes sur l’équipe ? » est non. La voie du « oui » n’en a aucun besoin. La voie privée ajoute trois éléments qu’un administrateur de l’organisation installe une fois, et une courte inscription pour chaque projet :

- **Un dépôt d’outillage.** Il contient le vérificateur indépendant et le fichier d’inscription. Seuls les responsables de diffusion et les administrateurs peuvent y écrire.
- **Un dépôt de préproduction (staging) pour chaque projet.** Il contient les candidats à la diffusion pendant que le responsable du plan les approuve, avant que quoi que ce soit n’atteigne le dépôt d’ingénierie.
- **Une App de vérification.** Une GitHub App qui rapporte deux vérifications obligatoires. Elle a son propre identifiant de connexion, que seul le dépôt d’outillage détient.

Le responsable du plan exécute ensuite deux vérifications, le doctor hors ligne et le doctor en ligne, et lit un court tableau. Les ingénieurs voient une vérification obligatoire sur leurs pull requests.

## Ce dont l’administrateur a besoin d’abord

- L’autorisation de créer des dépôts et une GitHub App dans l’organisation, et de gérer les rulesets et les réglages Actions des dépôts d’ingénierie et de préproduction.
- Un forfait qui prend en charge les fonctionnalités ci-dessous. Avant de proposer cette voie, prouvez sur votre forfait que les vérifications obligatoires propres à une App, les rulesets de dépôt, l’exigence de branche à jour, les pull requests ouvertes par Actions et les autorisations de l’App fonctionnent. GitHub.com et GitHub Enterprise Cloud peuvent utiliser cette configuration une fois vérifiée. GitHub Enterprise Server n’est pas vérifié tant que vous ne l’avez pas testé sur votre version du serveur.
- Les identifiants numériques des dépôts et des comptes. Pour un dépôt, `gh api repos/OWNER/NAME --jq .id`. Pour un compte, `gh api users/LOGIN --jq .id`. Les noms de connexion sont des indices. L’identifiant numérique fait autorité.
- Le temps de lire ce que vous installez. Cette page ne renvoie à aucun code que vous devriez installer sans l’avoir lu.

## Étape 1 : créer le dépôt d’outillage

1. Créez un dépôt privé, par défaut `carrydown-tooling` : `gh repo create OWNER/carrydown-tooling --private`.
2. Limitez l’accès en écriture aux responsables de diffusion et aux administrateurs. Protégez la branche par défaut avec un ruleset qui exige la relecture d’une pull request, bloque les push forcés et la suppression, et n’autorise aucun contournement. Les modifications du vérificateur ou de l’inscription passent alors par une relecture.
3. Copiez deux dossiers complets d’un clone du dépôt carrydown vers le dépôt d’outillage : `scripts/` et `verifier/`. Ils constituent le code épinglé du vérificateur. Ne copiez pas depuis un skill installé. Un skill installé ne contient que les scripts qu’il exécute, et le vérificateur a aussi besoin de `release_engineering.py` et de `release_scan.py`, qu’aucun skill ne contient. Copiez `verifier/carrydown-release-verify.yml` vers `.github/workflows/carrydown-release-verify.yml` dans le dépôt d’outillage. Fusionnez d’abord ce commit. C’est le commit que l’inscription épingle comme code du vérificateur, et l’inscription arrive dans un commit ultérieur.
4. Lisez `.github/workflows/carrydown-release-verify.yml` avant de le fusionner. Il extrait la politique et le code dans des dossiers séparés, prouve que l’extraction du code correspond exactement au commit épinglé et exécute le vérificateur avec `python3 -I`. Ses actions sont épinglées par SHA (Secure Hash Algorithm) de commit complet. Vérifiez chaque commit épinglé sur la page des versions de l’action.

## Étape 2 : créer l’App de vérification

1. Créez une GitHub App appartenant à l’organisation. Désactivez les webhooks. N’accordez que ces autorisations de dépôt : Contents en lecture, Pull requests en lecture, Checks en écriture et Metadata en lecture.
2. Installez-la sur le dépôt d’outillage et sur chaque dépôt d’ingénierie et de préproduction que vous inscrivez. Ne l’accordez à aucun autre dépôt.
3. Notez l’identifiant numérique de l’App. Il devient `verifier_app_id` dans l’inscription, et les deux vérifications obligatoires doivent provenir de cette App.
4. Générez une clé privée. Stockez l’identifiant de l’App et la clé comme deux secrets du seul dépôt d’outillage, nommés `CARRYDOWN_APP_ID` et `CARRYDOWN_APP_PRIVATE_KEY`. N’utilisez jamais un secret d’organisation, et ne les stockez jamais dans un dépôt d’ingénierie ou de préproduction. Avec la ligne de commande GitHub, `gh secret set CARRYDOWN_APP_PRIVATE_KEY --repo OWNER/carrydown-tooling < key.pem` lit la clé depuis le fichier, de sorte qu’elle n’apparaît jamais sur une ligne de commande. Supprimez ensuite le fichier.

Le vérificateur produit un jeton d’installation de courte durée à partir de ces deux secrets au début de chaque exécution. Il n’affiche jamais le jeton.

## Étape 3 : créer le dépôt de préproduction et ses règles

Pour chaque dépôt d’ingénierie :

1. Créez un dépôt privé pour les candidats à la diffusion. La commande `python3 scripts/workspace.py init --root . --answer no --apply` du responsable du plan affiche les commandes exactes. Le dépôt de préproduction ne reçoit que des instantanés et des manifestes, jamais des originaux ni des enregistrements sur l’équipe.
2. Copiez `templates/staging/open-release-request.yml` vers `.github/workflows/open-release-request.yml` sur sa branche par défaut. Un autre administrateur le relit, et personne ne le modifie ensuite, car l’inscription épingle son empreinte : `shasum -a 256 .github/workflows/open-release-request.yml`. Le workflow s’exécute depuis la branche par défaut selon une planification et sur déclenchement manuel. Il liste les branches `request/*` et `state/*` comme des données et ouvre une pull request pour chacune, avec seulement `contents: read` et `pull-requests: write`. Il n’exécute ni n’importe jamais un fichier provenant d’une branche candidate. La commande `release.py approve --github` du responsable du plan le déclenche lorsque les autorisations du responsable le permettent, et sinon la planification prend la branche en charge. Un délai est normal, et une attente qui se termine sans pull request laisse un candidat en attente et aucune approbation.
3. Sous Settings, Actions, General, autorisez GitHub Actions à créer des pull requests. C’est ainsi que le responsable n’est pas l’auteur de la demande.
4. N’autorisez que les commits de fusion. Le squash et le rebase empêcheraient le vérificateur de comparer la tête relue avec l’arbre fusionné.
5. Créez les rulesets. Affichez-les avec l’identifiant de l’App renseigné, puis importez chaque fichier JSON sous Settings, Rules, Rulesets :

   ```bash
   python3 verifier/verify_release.py ruleset --kind staging --app-id <app id> > staging-ruleset.json
   python3 verifier/verify_release.py ruleset --kind engineering --app-id <app id> > engineering-ruleset.json
   ```

   Le ruleset de préproduction exige une relecture approbatrice, annule les approbations périmées à l’arrivée de nouveaux commits, restreint les push forcés et la suppression, n’autorise aucun contournement, exige la vérification `carrydown-staging-verifier` de l’App, et exige que les branches soient à jour avant la fusion. Il règle volontairement `require_last_push_approval` sur false. Le responsable du plan pousse le candidat et peut être la seule personne autorisée. N’activez pas ce réglage. Le ruleset d’ingénierie exige `carrydown-release-verifier` de la même App, bloque les push forcés et la suppression, et n’autorise aucun contournement.
6. Vérifiez qui peut lire le dépôt de préproduction. L’ensemble autorisé comprend le responsable du plan, les relecteurs de divulgation approuvés, les administrateurs de l’organisation nécessaires et les services expressément approuvés. Incluez les autorisations de base de l’organisation, les équipes, les collaborateurs externes, les administrateurs du dépôt, les Apps installées et les clés de déploiement. La seule visibilité privée ne prouve pas cet ensemble.

## Étape 4 : inscrire le projet

1. Ajoutez une entrée à `enrollment.yaml` dans le dépôt d’outillage. [La référence de l’inscription](../../../verifier/enrollment.schema.md) liste chaque champ avec un exemple détaillé. Réglez `verifier_sha` sur le commit de l’étape 1 et `verifier_app_id` sur l’identifiant de l’App.
2. Renseignez les deux empreintes. `python3 verifier/verify_release.py digests --policy-file enrollment.yaml` affiche les valeurs `enrollment_id` et `policy_sha256` que chaque entrée doit porter, et indique si le fichier les contient déjà. Relancez-la après chaque modification. Toute modification d’une autorisation change l’empreinte de la politique, ce qui impose de réévaluer chaque approbation antérieure.
3. Fusionnez l’inscription au moyen d’une pull request relue. Le commit de fusion est le commit de politique. Il doit être postérieur au commit du vérificateur.
4. Dans le dépôt d’ingénierie, ajoutez le pointeur `.carrydown/release-policy.yaml` :

   ```yaml
   format: 1
   tooling_repository: OWNER/carrydown-tooling
   enrollment_id: <the enrollment_id of the entry>
   ```

   Le pointeur n’est qu’un pointeur. Le vérificateur identifie le projet par l’identifiant numérique du dépôt et compare le pointeur avec l’inscription. Supprimer le pointeur ou le bloc de traitement fait échouer la vérification. Cela ne transforme jamais un projet inscrit en projet ancien.

## Étape 5 : attester ce que le responsable du plan ne peut pas examiner

Certains faits ne peuvent pas être lus avec un jeton ordinaire : les Apps installées sur le dépôt de préproduction, les lecteurs d’un tableau de projet, les rulesets d’ingénierie lorsque le responsable n’a pas d’accès administratif en lecture, les noms des secrets d’un dépôt et l’environnement d’agents de l’organisation. Un administrateur peut se porter garant de chaque fait au moyen d’une attestation de portée définie dans l’inscription, [décrite dans la référence](../../../verifier/enrollment.schema.md#attestations). Règles toujours valables :

- L’auteur doit être l’un des administrateurs de l’inscription, identifié par son identifiant numérique, et l’attestation doit figurer dans l’historique protégé de `enrollment.yaml`. Consignez dans `note` la relecture de pull request du dépôt d’outillage qui l’a approuvée.
- Le sujet doit correspondre exactement au composant. Une modification de l’ensemble des lecteurs, du dépôt ou de l’App fait que l’ancienne attestation ne correspond plus.
- Elle a une date d’expiration. Choisissez une durée que vous continuerez à renouveler. carrydown ne fournit aucune attestation qui n’expire jamais.
- Elle ne remplace jamais une empreinte de contenu en vigueur, une identité d’approbation, un état d’événement, une expiration ni l’état d’analyse du vérificateur.

Une attestation expirée ou manquante bloque le premier envoi vers la préproduction, pas l’audit ultérieur. Renouvelez-la avant qu’elle n’expire.

## Étape 6 : exécuter le doctor

Le doctor existe sous deux formes. Les deux affichent un court tableau des composants avec un état : vérifié, non vérifiable ou manquant.

```bash
python3 scripts/workspace.py doctor --root .
python3 scripts/release.py doctor --root .
```

- **Le doctor hors ligne** (`workspace.py doctor`) vérifie les autorisations de l’espace de travail, le fait que l’espace de travail se trouve hors du dépôt, les règles d’exclusion et le schéma du plan local. Il ne fait aucun appel réseau. Il liste chaque composant distant comme non vérifiable, car le premier skill ne contient aucun code de jeton.
- **Le doctor en ligne** (`release.py doctor`) ajoute les composants distants, lus avec le jeton du responsable : l’inscription trouvée par l’identifiant numérique du dépôt, le commit épinglé du vérificateur et l’absence d’identifiant de connexion du vérificateur dans les dépôts d’ingénierie et de préproduction, l’identité, la confidentialité et les lecteurs effectifs du dépôt de préproduction, le workflow de demande installé comparé à son empreinte inscrite, les deux rulesets (y compris l’App propriétaire de chaque vérification obligatoire), les comptes d’approbateurs et d’administrateurs, les destinations, l’état d’analyse du vérificateur et l’attestation d’isolement à l’exécution. Il se termine par deux lignes qui indiquent si un envoi privé vers la préproduction est autorisé et si l’export et la publication sont autorisés. Les mêmes vérifications sont refaites avant chaque envoi, export et publication.

Sur la voie privée, chaque composant obligatoire doit être vérifié avant que quoi que ce soit ne soit envoyé ou diffusé. Un composant non vérifiable ou manquant bloque l’étape qui en a besoin et nomme le code de motif. Sur la voie du « oui », les vérifications distantes sont informatives.

Depuis un skill installé, `workspace.py` se trouve dans le dossier `scripts/` de `carrydown-ground-truth` et `release.py` dans le dossier `scripts/` de `carrydown-plan-to-github`. Les exemples utilisent les chemins d’un clone de carrydown.

Le jeton du responsable n’a besoin que d’un accès en lecture pour le doctor : Metadata, Contents, Pull requests et Administration (lecture) sur les dépôts d’ingénierie et de préproduction, et Actions (lecture) sur le dépôt d’outillage. Il lit les rulesets, les collaborateurs, les clés de déploiement et la dernière exécution terminée du vérificateur.

Le doctor rend aussi compte de l’état du vérificateur. Une analyse est considérée comme saine lorsque sa dernière exécution terminée a couvert chaque pull request ouverte et n’est pas plus ancienne que `check_health_max_age_seconds` (900 secondes par défaut). Quand le vérificateur n’est plus à jour, les écritures côté responsable sont refusées et le doctor vous dit de le rétablir ou d’exécuter le workflow à la main. Le contrôle d’état est une protection opérationnelle. Il ne peut pas faire expirer une vérification que GitHub affiche déjà comme réussie.

## Étape 7 : les commandes de diffusion du responsable

Cette étape concerne la voie privée. Un responsable sur la voie du oui n’en a pas besoin : l’agent exécute la diffusion pour vous, et [le guide du responsable du plan](plan-owner-guide.md#diffuser-ce-que-les-ingénieurs-verront) montre ce qu’il exécute. Sur la voie privée aussi, l’agent exécute ces commandes et vous montre chaque simulation, et vous ne tapez jamais d’identifiant de demande. Elles sont listées pour que vous et votre administrateur puissiez voir ce qui se passe. Chaque commande qui écrit est une simulation tant que `--apply` n’est pas passé. Exécutez-les depuis la racine du projet.

```bash
python3 scripts/release.py preview --root .
python3 scripts/release.py prepare --root .
python3 scripts/release.py prepare --root . --apply
```

`preview` répond à quatre questions dans l’ordre : ce qui sera partagé, avec qui, où, et ce qui reste privé. Il liste ensuite les changements depuis la dernière diffusion. `prepare --apply` n’écrit que dans l’espace de travail privé. Il affiche deux identifiants. L’identifiant de diffusion nomme le contenu exact. L’identifiant de demande nomme une décision d’autorisation portant sur ce contenu. Un même contenu peut faire l’objet de plusieurs demandes, et en approuver une n’en approuve jamais une autre.

Exécutez le doctor en ligne, puis envoyez le candidat, relisez-le dans GitHub et exportez.

```bash
python3 scripts/release.py doctor --root .
python3 scripts/release.py approve --root . --github
python3 scripts/release.py approve --root . --github --apply
```

Aucune de ces commandes n’a besoin d’un identifiant de demande : `approve` prend la dernière demande enregistrée par `prepare`, `export` et `withdraw` la demande active, et `export-state` la demande à laquelle le dernier changement d’état a mis fin. Chacune affiche l’identifiant qu’elle utilise, et `--request <request id>` en désigne un autre. La simulation de `approve --github` vérifie le dépôt de préproduction sans rien pousser. L’exécution avec `--apply` refait d’abord les vérifications en ligne, puis pousse la branche `request/<request id>` vers le dépôt de préproduction avec vos propres identifiants git. Aucun jeton ne figure dans une URL. Elle attend jusqu’à deux minutes que le workflow de préproduction ouvre la pull request. Une expiration affiche `candidate uploaded; approval request pending` et la commande pour réessayer. Ce n’est ni une approbation ni une raison de renvoyer le candidat. Dans GitHub, relisez la révision finale de la pull request, approuvez-la et fusionnez-la avec un commit de fusion. Puis exportez :

```bash
python3 scripts/release.py export --root .
python3 scripts/release.py export --root . --apply
```

`export --apply` vérifie l’approbation au moyen de l’API GitHub avant d’écrire quoi que ce soit. Il crée un worktree isolé sur une nouvelle branche `carrydown/request-<request id>`, n’y copie que les fichiers approuvés et le reçu, et commite en votre nom. Il affiche les commandes push et `gh pr create`. L’agent nomme la branche et la destination et ne les exécute qu’après votre accord, car pousser et créer la pull request d’ingénierie constituent une écriture distincte.

Quand quelque chose change, `release.py diff --root .` nomme les éléments de travail qu’un changement touche, puis viennent un nouveau `preview`, un nouveau `prepare` et une nouvelle approbation. Pour mettre fin à la demande active, exécutez `release.py withdraw --root . --reason <code>` puis avec `--apply`, approuvez le changement d’état de la même manière, puis `release.py export-state --root . --apply` pour publier le reçu terminal. [Récupérer un plan ou une publication](recovery.md#reprendre-une-diffusion-interrompue) indique comment reprendre chaque étape si elle est interrompue.

Accès GitHub minimal pour ces commandes :

| Commande | Accès nécessaire |
| --- | --- |
| `doctor`, `approve --github`, `export`, `export-state` sur la voie du « non » | Le jeton en lecture seule décrit ci-dessus, pour les vérifications. Vos identifiants git avec accès en écriture au dépôt de préproduction, pour pousser la branche candidate. |
| Pousser la branche d’export et ouvrir la pull request d’ingénierie | Vos identifiants git avec accès en écriture au dépôt d’ingénierie, et votre propre connexion `gh` pour créer la pull request. |
| Publier les issues et le tableau avec `carrydown-plan-to-github` | Le jeton décrit dans [le guide du responsable du plan](plan-owner-guide.md#le-jeton) : Issues en lecture et écriture, Metadata en lecture, et Projects en lecture et écriture. |

## Qui détient quel identifiant

| Identifiant | Détenu par | Permet de |
| --- | --- | --- |
| Le jeton du responsable du plan | La machine du responsable, jamais un dépôt | Lire les faits décrits ci-dessus. Les identifiants git du responsable poussent les branches candidates vers la préproduction. |
| La clé de l’App de vérification | Les secrets du seul dépôt d’outillage | Lire le contenu et les pull requests des dépôts inscrits et écrire des vérifications. |
| Le `GITHUB_TOKEN` du workflow de préproduction | L’exécution Actions du dépôt de préproduction | Lire le contenu et écrire des pull requests, pour pouvoir ouvrir une demande. Rien d’autre. |
| Les dépôts d’ingénierie | Rien | Ils ne contiennent ni workflow de vérification ni secret du vérificateur. Le doctor le vérifie. |

## Limites à énoncer à vos relecteurs

- **Cinq minutes est un intervalle demandé, pas une échéance.** GitHub indique que les exécutions planifiées peuvent être retardées ou abandonnées. Un administrateur peut exécuter le workflow à la main avec Run workflow, et un webhook facultatif hébergé par l’organisation peut demander une exécution plus tôt. Ni l’un ni l’autre ne supprime la file d’attente ou la situation de concurrence décrite ci-dessous.
- **Une vérification réussie peut survivre à ses entrées.** GitHub ne fait pas expirer une ancienne réussite. Si le planificateur s’arrête, une ancienne réussite peut rester fusionnable. Le contrôle d’état de l’analyse fait refuser les écritures côté responsable lorsque le vérificateur n’est plus à jour. Il n’invalide pas une réussite qui existe déjà.
- **L’état peut changer entre une interrogation et une fusion.** Le déploiement de référence promet une vérification aux révisions observées. Il ne promet ni une autorisation continue ni une révocation immédiate au moment de la fusion. Une organisation qui a besoin d’une autorisation à jour imposée au moment exact de la fusion doit fournir son propre contrôleur de fusion de confiance. Ce déploiement ne prétend pas en être un.
- **Un retrait n’atteint les ingénieurs qu’après la fusion de la mise à jour du reçu.** L’état de préproduction fait immédiatement autorité pour les écritures côté responsable. Les ingénieurs l’apprennent par les reçus présents sur la branche par défaut qu’ils récupèrent.
- **L’isolement à l’exécution est attesté, pas prouvé.** Les tests prouvent qu’un clone d’ingénierie ne contient ni localisateur d’espace de travail ni texte retenu. Ils ne prouvent pas que l’agent d’un ingénieur ne peut pas lire un dossier réservé au responsable. L’attestation d’isolement à l’exécution enregistre l’affirmation d’un administrateur sur l’environnement réel.

## Recette sur un vrai GitHub

Les tests sur une API simulée couvrent la logique de chacun des points ci-dessous. Ils ne peuvent pas montrer comment GitHub compte les relectures ni quelle identité a créé la demande, donc cette exécution est l’étape de recette de la voie privée. Le responsable du plan ne l’exécute qu’après l’avoir explicitement autorisée. Utilisez une organisation de test dédiée, un candidat fictif, un seul responsable humain, la vraie App et les rulesets exportés. Ne supprimez aucune ressource créée par l’exécution.

Suivez ces étapes dans l’ordre, et consignez le résultat de chacune dans le tableau.

1. Installez le dépôt d’outillage, l’App, le dépôt de préproduction et le dépôt d’ingénierie comme ci-dessus. Exécutez le doctor en ligne. Chaque composant doit être vérifié.
2. Préparez un candidat fictif, approuvez-le avec `release.py approve --root . --github --apply`, et vérifiez que la pull request de demande a été ouverte par l’identité Actions, et non par le responsable.
3. En tant que responsable, approuvez la tête finale. Poussez un autre commit et vérifiez que l’approbation est annulée comme périmée. Approuvez à nouveau la nouvelle tête.
4. Vérifiez que `require_last_push_approval` est désactivé et que le responsable, qui a poussé la branche, peut l’approuver.
5. Vérifiez que `carrydown-staging-verifier` ne réussit qu’après la relecture autorisée de la tête finale, et échoue avant.
6. Fusionnez avec un commit de fusion. Vérifiez que l’activation a eu lieu : la demande est active et `release.py export` l’accepte.
7. Exportez, ouvrez la pull request d’ingénierie et vérifiez que `carrydown-release-verifier` réussit. Modifiez ensuite un octet d’un fichier exporté et vérifiez que la vérification échoue.
8. Préparez un remplacement, approuvez-le et fusionnez-le, et vérifiez que la première demande devient remplacée en un seul lot et que les reçus d’ingénierie sont mis à jour.
9. Retirez la demande active. Vérifiez que la pull request limitée au reçu réussit et qu’une publication de contenu reste refusée.
10. Arrêtez le workflow planifié, attendez au-delà de `check_health_max_age_seconds`, et vérifiez que le doctor indique l’état de l’analyse comme manquant. Relancez-le.

Trois faits à prévoir avant l’exécution :

- **Un second compte GitHub.** Les pull requests d’ingénierie des étapes 7 à 9 demandent un second compte, avec accès en écriture au dépôt d’ingénierie, pour les approuver et les fusionner. Le ruleset d’ingénierie exige une relecture approbatrice, le responsable ouvre ces pull requests, et GitHub ne permet pas à une personne d’approuver sa propre pull request.
- **Le ruleset du dépôt d’outillage vient en dernier.** Pour la même raison, dans cette exécution, le ruleset qui protège la branche par défaut du dépôt d’outillage est créé à la fin de l’étape 5 de l’organisation, une fois le commit du vérificateur, l’inscription et les attestations fusionnés, et non à l’étape 1 de l’organisation. Avec une seule personne, une pull request relue sur le dépôt d’outillage ne pourrait pas être approuvée avant cela. L’état final est celui que décrivent les étapes de l’organisation.
- **Publiez un tableau pendant l’exécution.** Une exécution qui ne publie aucun tableau n’inscrit que la cible `engineering`, donc incluez une cible de tableau pour exercer chaque vérification.

Consignez les résultats dans ce tableau.

| Point | Consignation |
| --- | --- |
| Date de l’exécution | |
| Plateforme et forfait | |
| Identifiants des dépôts (outillage, ingénierie, préproduction) | |
| Identifiant et autorisations de l’App | |
| Identifiants des rulesets et réglages qu’ils contiennent | |
| Demande ouverte par l’identité Actions (étape 2) | |
| Approbation du responsable et annulation de la relecture périmée (étape 3) | |
| Réglage du dernier auteur de push désactivé (étape 4) | |
| Résultats de la vérification de préproduction (étape 5) | |
| Activation par la fusion (étape 6) | |
| Résultats de la vérification d’ingénierie (étape 7) | |
| Remplacement (étape 8) | |
| Retrait limité au reçu (étape 9) | |
| État de l’analyse et comportement du planificateur (étape 10) | |
| Résultats des vérifications épurés (identifiants et codes de motif uniquement) | |

### L’exécuter avec le lanceur

Le dépôt contient un lanceur pour cette section : `tests/acceptance/live_github_run.py`. Il couvre les sept étapes de configuration de l’organisation et les dix étapes de recette ci-dessus, dans l’ordre. Il fait ce qu’un programme peut faire, s’arrête pour ce qui demande une personne, vérifie chaque résultat au moyen de `gh api`, et ajoute un enregistrement par étape dans un fichier. Il a besoin de l’outil en ligne de commande `gh`, connecté en tant que propriétaire de l’organisation jetable. Il ne lit, n’affiche ni ne journalise jamais de jeton, il ne supprime jamais de ressource, et il refuse une organisation tant que vous ne passez pas `--throwaway`.

```bash
python3 tests/acceptance/live_github_run.py doctor --org NAME
python3 tests/acceptance/live_github_run.py plan
python3 tests/acceptance/live_github_run.py run --org NAME --throwaway --record run.jsonl --apply
python3 tests/acceptance/live_github_run.py render --record run.jsonl
```

`doctor` affiche quelles conditions préalables sont vérifiées. `plan` liste les 17 étapes et indique lesquelles sont automatiques et lesquelles demandent une personne. `run` sans `--apply` ne fait que lire. Avec `--apply`, il écrit dans l’organisation jetable, et le responsable du plan l’autorise d’abord explicitement. L’exécution marque une pause à chaque étape humaine, affiche ce qu’il faut faire et ce qu’il faut confirmer, attend que vous appuyiez sur Entrée, et revérifie l’état avant de continuer. Ces étapes sont la création de l’App de vérification dans un navigateur, la garantie des attestations, l’approbation des pull requests de préproduction en tant que responsable, et l’approbation et la fusion des pull requests d’ingénierie avec un second compte, car GitHub ne permet pas à un auteur d’approuver sa propre pull request. Une exécution qui s’arrête reprend avec la même commande, et `--from STEP` démarre à une étape donnée. `render` affiche le tableau ci-dessus à partir des enregistrements, avec les mêmes lignes dans le même ordre. Collez-le à la place du tableau. Une ligne sans enregistrement l’indique.
