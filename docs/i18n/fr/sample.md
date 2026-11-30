# Exemple : approbation des notes de frais

Un agent d’IA planifie le projet en fonction de personnes réelles, puis transmet l’architecture à chaque issue et à l’agent de programmation de chaque ingénieur. Vous installez deux skills, et un skill est généré pour vos ingénieurs.

Pour voir l’exemple sans ouvrir les fichiers, lisez [la visite guidée de l’exemple](https://carriedcontext.dev/sample/) : ce que l’agent a généré, chaque artefact avec un extrait et un lien vers son fichier, et un changement suivi à travers le projet.

Ceci est un exemple. Le projet est fictif. Les personnes, l’entreprise et les chiffres sont inventés. Remplacez le tout par vos propres éléments.

Il montre ce que produisent les deux skills carrydown à partir d’un court référentiel (ground truth), y compris le skill qu’ils génèrent pour les ingénieurs. C’est un projet après sa diffusion : le responsable du plan a répondu oui à la question « Toutes les personnes qui peuvent lire ce dépôt peuvent-elles voir tous ces documents et vos notes sur l’équipe ? », a approuvé les éléments exacts et les a exportés avec un reçu.

Ce dossier est publié deux fois. Il se trouve dans [le dépôt principal de carrydown](https://github.com/sct-will/carrydown) sous `sample/expense-approvals/`, et il constitue la racine du [dépôt carrydown-sample](https://github.com/sct-will/carrydown-sample), où les scripts carrydown ont créé les vraies issues et le tableau de projet à partir de ce plan. Le README de ce dépôt montre les rendus et la sortie de l’exemple.

## Ce qui se trouve ici

| Chemin | Ce que c’est | Produit par |
| --- | --- | --- |
| `ground-truth/architecture.md` | Le document source. Environ huit pages : contexte, exigences, architecture, deux règles de gouvernance, une norme de développement, une note d’analyste métier, interfaces et risques. Un jeu de données public et fictif. Un vrai projet n’a pas besoin de ses originaux dans git. | Le responsable du plan |
| `people.yaml` | Deux personnes avec leurs pistes, leur pourcentage d’affectation (l’une à 100, l’autre à 60), leurs jours d’absence, et un conseiller. Un jeu de données public et fictif. Dans un vrai projet, ce fichier se trouve dans l’espace de travail privé et jamais dans git. | L’entretien |
| `timeline.yaml` | Date de début, date cible, 11 semaines de travail, une semaine d’interruption, le travail relevant d’une autre équipe, les conventions. | L’entretien |
| `docs/ground-truth/architecture.md` | Le rendu avec un index des sections. Facultatif dans un projet : les vérifications réussissent sans lui. | `render_ground_truth.py` |
| `docs/ground-truth/architecture.index.txt` | Une ligne par titre, avec son numéro de ligne. | `render_ground_truth.py` |
| `docs/spec/plan.yaml` | Le plan diffusé : cinq jalons, neuf éléments de travail, deux pistes, une interruption, des points de contrôle. Il contient les identifiants et les pistes des personnes et, pour chaque source, seulement un identifiant, un nom et une version. Aucun nom, aucun chemin de source, aucune classification, aucune empreinte. | `release.py prepare`, à partir du plan du responsable |
| `docs/spec/README.md` | Les conventions, le calendrier, les modèles de commentaires et l’index. Il ne nomme aucun chemin de source. | `scaffold_spec.py` |
| `docs/spec/m*/milestone.md` | Un fichier par jalon : le contenu du sous-epic. | `scaffold_spec.py`, puis rédigé |
| `docs/spec/m*/wi-NN-*.md` | Une spécification par élément de travail. Elle cite les sections des sources sous forme de lignes `architecture section 3.5`. | `scaffold_spec.py --stubs`, puis rédigé |
| `docs/context/wi-NN.md` et `wi-NN.bundle.json` | Le contexte approuvé de chaque élément de travail : le texte exact des sections qu’il cite, les décisions qui règlent les conflits et l’usage autorisé du texte, avec son enregistrement d’intégrité. | `compile_bundles.py`, via `release.py prepare` |
| `docs/release/<request id>.receipt.json` | Le reçu public de la diffusion : ses identifiants, son état, son public, ses cibles, les versions des sources et l’empreinte de chaque fichier. Il contient des éléments probants locaux du responsable, marqués comme non authentifiés. | `release.py export` |
| `docs/dev/skills/expense-approvals-dev/` | Le skill des ingénieurs pour ce projet, avec `scripts/check_context.py`. | `generate_dev_skill.py`, la dernière étape de `carrydown-plan-to-github` |
| `.github/workflows/check-specs.yml` et `tools/carrydown/` | Le vérificateur en intégration continue, et sa copie. | `scaffold_spec.py --ci` |
| `.gitignore` | Les quatre lignes d’exclusion qu’écrit l’échafaudage : `docs/source/`, `people.yaml`, `.carrydown/local.yaml` et `.carrydown/cache/`. | `scaffold_spec.py --init` |

Les identifiants 5 et 10 manquent volontairement. Ce sont des travaux que le plan ne planifie pas, qui relèvent d’une autre équipe (le recrutement de l’équipe pilote, la validation par la finance), et qui n’apparaissent dans les spécifications que comme « entrée externe » ("external input").

## Pourquoi les originaux et les données d’équipe sont ici

Un vrai projet ne copie pas dans git les données sur l’équipe ni les originaux confidentiels. L’exemple conserve `people.yaml` et `ground-truth/architecture.md` parce qu’ils sont explicitement publics et fictifs, et parce qu’ils vous permettent d’exécuter chaque étape. `.gitignore` liste `people.yaml` comme le ferait celui d’un vrai projet, et git suit quand même le fichier ici parce qu’il a été ajouté avant cette ligne.

Le projet diffusé n’en a pas besoin. Un clone neuf sans espace de travail privé, sans original, sans rendu et sans `people.yaml` passe le vérificateur (`check_specs.py --view released`, 0 constat) et la vérification du contexte des ingénieurs (`check_context.py WI-06`, code de sortie 0 dès que le clone a une `origin` depuis laquelle s’actualiser). La ligne `people overlay not loaded: capacity, dates and names not checked` y est attendue. Ces vérifications de planification s’exécutent sur la machine du responsable, là où se trouve le fichier des personnes.

Le côté responsable de l’exemple est un jeu de test du dépôt principal de carrydown, dans `tests/fixtures/sample-workspace/`. Il contient le plan de travail du responsable, `drafts/plan.yaml`, avec la classification de la source (`repo-readers`), le chemin de l’original et du rendu et leurs empreintes, ainsi que les enregistrements de diffusion : l’instantané, le manifeste, la demande, l’approbation locale et l’événement d’activation. `python3 tests/rebuild_sample_release.py --check` reconstruit toute la diffusion à partir de ce dossier et compare chaque octet.

## L’exécuter

Depuis la racine du dépôt principal de carrydown. C’est le dossier dans lequel vous avez cloné le dépôt carrydown, celui qui contient `scripts/` et `sample/` : ouvrez-y un terminal, ou placez-vous-y avec `cd`. Ces commandes ne modifient rien. Elles vérifient l’exemple, produisent un rapport sur son plan, prévisualisent le moteur de rendu et la synchronisation GitHub, et reconstruisent la diffusion dans un dossier temporaire pour la comparer. Aucune n’a besoin d’un jeton ni du réseau.

Commencez par l’aperçu du moteur de rendu. C’est la première étape d’un plan : le rendu du référentiel. Un rendu est la copie Markdown d’un document source, avec des numéros de section stables, que le plan et les spécifications citent.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --version 0.3 --date 2026-10-24 --dry-run
```

Elle affiche ce qu’elle écrirait et se termine par la ligne qui indique que rien n’a été écrit :

```text
would write docs/ground-truth/architecture.md: 344 lines, 31 headings, 0 figures
would write docs/ground-truth/architecture.index.txt
1 document(s) checked
note: docs/spec/plan.yaml is a released plan, so content_sha256 and rendering_sha256 for architecture are not recorded in it. They are recorded in the workspace plan when the project has one
Dry run: nothing was written.
```

La note signifie que le plan diffusé ne conserve aucune empreinte de la source. Le plan de travail du responsable, dans l’espace de travail privé, la conserve, de sorte qu’un changement ultérieur de la source est remarqué.

Ensuite, les cinq autres. La vérification du plan de l’exemple et de ses neuf spécifications :

```bash
python3 scripts/check_specs.py --root sample/expense-approvals
```

La même vérification telle que la voit un clone neuf, le plan diffusé confronté à ses contextes approuvés et à ses reçus :

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --view released
```

Le calendrier, le tableau de charge et le chemin critique, avec le fichier d’équipe pour les vérifications de capacité, de dates et de noms :

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --report --people sample/expense-approvals/people.yaml
```

L’aperçu de la synchronisation GitHub, à partir du seul plan :

```bash
python3 scripts/github_sync.py --root sample/expense-approvals --offline
```

La diffusion reconstruite dans un dossier temporaire et comparée octet par octet avec ce que contient le dépôt :

```bash
python3 tests/rebuild_sample_release.py --check
```

La forme `--offline` de `github_sync.py` montre le plan sans lire GitHub. Pour voir les commandes de diffusion sur une copie jetable de l’exemple, avec le plan de travail du responsable en place, lisez la première section de [l’exécution enregistrée](https://github.com/sct-will/carrydown/blob/main/docs/sample-run.md) dans le dépôt principal : elle montre `release.py release`, l’unique commande de la voie du oui, en simulation puis avec `--apply`, avec ce que chacune affiche.

Le moteur de rendu écrit des fichiers locaux sauf si vous passez `--dry-run` : le rendu, son index et, dans un plan de travail, les empreintes de la source. L’échafaudage et le générateur de skill n’écrivent des fichiers locaux qu’avec `--apply`. Chaque commande qui écrit sur GitHub est une simulation (dry run) tant que vous ne passez pas `--apply`. Utilisez un dépôt jetable qui vous appartient pour toute écriture sur GitHub, et n’ajoutez `--apply` qu’après avoir lu ce que la commande ferait.

## Écrire un rendu (cela modifie l’exemple)

Cette commande écrit des fichiers dans l’exemple. Ne l’exécutez que dans une copie jetable du dépôt carrydown, par exemple un clone neuf que vous supprimez ensuite, jamais dans une copie que vous voulez garder. Elle écrit le rendu dans un dossier séparé, `sample/expense-approvals/my-test/`, pour ne pas écraser le rendu fourni, et elle laisse le plan diffusé tel quel. Git ignore ce dossier.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --out-dir my-test/ground-truth --version 0.3
```

## Sur GitHub

Les issues et le tableau public de ce plan se trouvent dans le dépôt de l’exemple : [ses issues](https://github.com/sct-will/carrydown-sample/issues) et [le tableau public](https://github.com/users/sct-will/projects/2). Commencez par la vue Board du tableau. La vue Roadmap n’affiche des barres qu’après avoir choisi une fois à la main ses champs de date (Complete by, et Checkpoint pour les repères), car le script ne les définit pas encore. Ce clic figure dans la liste que `github_project.py` affiche à la fin de chaque exécution.

## L’adapter à votre projet

[Installez carrydown](https://github.com/sct-will/carrydown/blob/main/docs/setup.md), puis, dans le dossier de votre propre projet, donnez à votre agent les chemins de vos documents de projet et dites "Set up a project plan from these documents." (établir un plan de projet à partir de ces documents). Ajoutez "Use the carrydown-ground-truth skill." au début s’il ne choisit pas le skill. Les documents peuvent rester où ils sont. L’agent demande d’abord qui peut les voir. Lisez [qui peut voir vos documents](https://github.com/sct-will/carrydown/blob/main/docs/setup.md#before-you-add-documents-who-may-see-them) avant de répondre.
