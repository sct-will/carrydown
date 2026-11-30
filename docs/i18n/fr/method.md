# La méthode

Un agent d’IA planifie le projet en fonction de personnes réelles, y compris de leurs compétences et préférences de travail facultatives, puis transmet l’architecture à chaque issue et à l’agent de programmation de chaque ingénieur. Vous installez deux skills, et un skill est généré pour vos ingénieurs.

Les skills carrydown transmettent un ensemble validé de sources du référentiel (ground truth) jusqu’à un plan encadré. Cet ensemble peut combiner des documents techniques, des exigences, des règles de gouvernance, des normes et le contexte de l’entreprise, dans plusieurs formats de fichiers. Le plan comporte une spécification par élément de travail, un ensemble d’issues GitHub, un tableau de projet et le skill des ingénieurs vers lequel renvoie chaque issue. Cette référence facultative explique les règles de planification et pourquoi elles comptent. Le responsable du plan et les ingénieurs prennent les décisions. Les skills rédigent et vérifient les fichiers.

**Gardez votre équipe alignée quand le projet change.**

Dites à votre agent ce qui a changé ou en quoi une spécification semble fausse. Il repère le travail potentiellement concerné, conserve les corrections des ingénieurs et reporte les mises à jour approuvées dans la transmission aux ingénieurs.

L’idée est ancienne en ingénierie des systèmes, où on l’appelle la déclinaison des exigences (flow-down) : une exigence de haut niveau est suivie jusqu’à chaque partie située en dessous. Les skills carrydown appliquent la même idée au travail logiciel réalisé avec des agents de programmation. Le contexte validé suit une seule ligne traçable à travers le plan, les spécifications, les issues, le tableau et l’agent.

## Les cinq étapes

| Étape | Ce qui se passe | Qui décide | Ce qu’elle produit |
| --- | --- | --- | --- |
| 1. Générer, avec `carrydown-ground-truth` | L’agent demande qui peut voir les documents. Il interroge le responsable du plan sur les personnes, le temps et les dates, et conserve les informations personnelles dans un fichier privé. Il rédige le plan et une spécification par élément de travail. | Le responsable du plan décide, l’agent rédige | Les rendus, le plan avec son tableau de charge et son chemin critique, présenté au responsable du plan sous forme de page du plan, et une spécification par élément de travail. |
| 2. Relire | Après les vérifications ordinaires, l’agent fait un passage contradictoire distinct sur l’ensemble terminé. Il enregistre la couverture, les éléments probants, le raisonnement et les risques. Le responsable du plan décide des corrections, et l’agent applique et vérifie les modifications acceptées. | Le responsable du plan | Un rapport de revue, des corrections acceptées et un plan que le responsable approuve, avec 0 constat du vérificateur. |
| 3. Diffuser | L’agent montre un aperçu en quatre questions, construit le contenu exact, et le responsable du plan l’approuve pour un public nommé. Seuls les fichiers approuvés et un petit reçu parviennent au dépôt. | Le responsable du plan, à chaque approbation nommée | Un contexte approuvé par élément de travail, un reçu, et les fichiers exportés dans le dépôt. |
| 4. Transmettre à GitHub, avec `carrydown-plan-to-github` | Après une simulation et l’accord du responsable du plan, l’agent crée les issues et le tableau à partir de la diffusion approuvée. Enfin, il génère le skill des ingénieurs. | Le responsable du plan, après chaque simulation | Les issues, le tableau, et le skill des ingénieurs avec la ligne d’installation à envoyer à chaque ingénieur. |
| 5. Démarrer un élément de travail | Chaque ingénieur installe une fois le skill des ingénieurs et nomme l’identifiant de l’élément de travail, par exemple "Work on [work item ID]". Le skill vérifie le contexte approuvé de l’élément. L’agent lit la spécification, le contexte approuvé et les conventions, puis planifie le code. | Les ingénieurs montrent, les parties prenantes décident | Du code, des commentaires de clôture avec des éléments probants, des commentaires de point de contrôle et une note de démonstration sur chaque sous-epic. |

Les décisions de planification restent du ressort du responsable du plan. L’agent rédige, valide et renseigne. Il ne décide pas qui fait quoi, quand, ni dans quel ordre.

Les cinq étapes ne forment pas une ligne à sens unique. L’étape 1 couvre aussi les changements après la première diffusion, comme l’explique la section suivante. Il y a toujours deux skills que vous installez et un skill généré pour vos ingénieurs. Le premier skill couvre désormais la planification initiale et les mises à jour.

## Quand le projet change

Les projets changent après la planification. Une exigence est révisée, une règle de l’entreprise change, ou un ingénieur découvre qu’une spécification ne correspond pas à l’implémentation. Le skill du référentiel compare cette information avec les sources relues et le travail en cours. Il prépare des corrections ciblées et présente les conflits au responsable du plan. Après approbation, le skill de publication existant reporte la mise à jour dans la transmission aux ingénieurs.

Les vérifications du dépôt évaluent le contenu qu’elles peuvent observer. Pour les sources conservées ailleurs, fournissez le contenu révisé. Une intégration configurée pourra ajouter plus tard une observation automatique. Les conseils au responsable invitent aussi à une relecture lorsque l’équipe prend des décisions importantes.

La méthode appelle cette étape le rapprochement. Elle compare trois versions du contenu en aval : le contenu précédemment approuvé de la diffusion existante, le contenu actuel y compris toute correction d’ingénieur, et le contenu proposé qui découle de la source révisée ou de la clarification acceptée.

| Situation | Ce qui se passe |
| --- | --- |
| Le contenu actuel n’a pas changé depuis l’approbation | L’agent prépare un correctif ciblé. |
| La modification d’un ingénieur et le changement de source sont compatibles | Les deux sont conservés, et la relecture explique le résultat. |
| Ils sont en conflit | Le responsable du plan voit le conflit et décide. Rien n’est écrasé au préalable. |
| La correction d’un ingénieur révèle un défaut dans une source | L’agent propose une correction au responsable de la source. carrydown ne modifie pas le document d’origine. |
| L’historique est incomplet | La relecture dit ce qui est incertain et demande la relecture d’une personne. |

**Chaque changement observé est pris en compte.** Chaque passage modifié d’une source reçoit une suite : mettre à jour un travail existant, ajouter du travail, évaluer un travail terminé, aucune conséquence en aval avec une raison, reporter avec la conséquence acceptée, ou non résolu avec la décision manquante nommée. Un passage sans correctif proposé n’est pas pour autant un passage sans conséquence. Une exigence supprimée ne supprime pas une issue et ne réécrit pas ce qui a été terminé. Le responsable du plan décide de toute suite à donner.

**Les conséquences sont évaluées au-delà des citations.** Une règle modifiée peut compter pour un élément qui ne l’a jamais citée. L’agent trouve les consommateurs directs par les citations, puis lit un index compact avec une ligne par élément de travail : son périmètre, ses critères d’acceptation, ses sources, ses contrats partagés, ses dépendances et ses décisions enregistrées, chacun extrait sur une longueur indiquée. Il nomme les candidats, lit leurs spécifications complètes et élargit la lecture quand un extrait ne permet pas de conclure à l’absence de conséquence. La catégorie de la source fixe l’ordre de l’examen, pas le fait qu’un élément soit examiné ou non. Une simple dépendance de calendrier ne fait pas d’un élément un consommateur d’une règle modifiée. Un passage distinct relit ensuite les changements d’origine au regard des correctifs proposés et de l’absence de conséquence revendiquée. Les scripts vérifient la comptabilité, et ce sont les personnes qui décident de ce que signifie un changement.

**Les décisions des ingénieurs sont préservées.** Lorsqu’un projet permet aux ingénieurs d’ajouter des entrées à « Decisions recorded », ces entrées sont validées par rapport à la spécification approuvée, et elles alimentent la relecture. Une entrée ne peut pas à elle seule modifier un contrat ou une obligation d’acceptation. Cela exige la relecture du responsable du plan et une mise à jour diffusée. Un ingénieur qui trouve un problème de spécification soulève plutôt une demande. Elle parvient au responsable du plan sous forme de mention ou d’issue affectée, et elle garde une seule suite : pending, accepted, declined ou deferred (en attente, acceptée, refusée ou reportée).

**L’historique des sources reste privé.** L’agent compare un changement avec les versions des sources que le responsable du plan a relues en dernier. Il conserve ces versions dans l’historique git propre à l’espace de travail privé, et le processus ne les pousse jamais ni ne les place dans une diffusion. Rendre une nouvelle version d’une source n’en fait pas la version relue. Si aucun point de contrôle complet antérieur n’est disponible, l’agent dit que la comparaison est incomplète et demande au responsable du plan de relire les sources actuelles.

**Ce que signifie « à jour ».** Cela signifie que, pour les sources que l’agent a pu observer, chaque changement a une suite enregistrée, que le responsable du plan a approuvé la mise à jour et que chaque étape de publication requise a été vérifiée. Cela ne signifie pas que l’agent a vu des sources qui ne lui ont pas été données, qu’aucune conséquence n’a été manquée, ni que chaque ingénieur a reçu ou compris la mise à jour. Une copie hors ligne et une conversation de programmation en cours peuvent contenir un contenu plus ancien. Tant qu’une étape de publication n’est pas vérifiée, l’agent l’indique comme en attente et ne dit pas « à jour ».

**Limites de l’observation.** Les scripts comparent le contenu du dépôt et de l’espace de travail privé. Ils ne surveillent pas un système documentaire, et un changement des personnes qui peuvent lire une source échappe à ce qu’ils peuvent voir. Le responsable du plan fournit le contenu révisé, et la question posée lors de la revue de jalon demande si quelque chose a changé. Des vérifications aux limites des scripts, des éléments de travail et des pull requests couvrent le travail que l’agent n’exécute pas lui-même. Un skill qui demande à un agent d’exécuter une vérification n’est qu’une instruction tant que la vérification n’a pas été exécutée.

Ce que fait le responsable du plan se trouve dans [le guide du responsable du plan](plan-owner-guide.md#quand-le-projet-change). Ce qui s’arrête en cours de route et la manière de reprendre se trouvent dans [récupérer un plan ou une publication](recovery.md#reprendre-une-mise-à-jour-du-projet).

## Diffuser le plan

Un plan est un ensemble de fichiers dans Git que de nombreuses personnes peuvent lire, donc ce qui sort des mains du responsable du plan est un acte délibéré. La version 1 le traite en quatre idées.

**D’abord une question.** Avant de rendre un document ou de poser des questions sur les personnes, l’agent demande : toutes les personnes qui peuvent lire ce dépôt peuvent-elles voir tous ces documents et vos notes sur l’équipe ? La réponse choisit entre une rédaction partagée dans le dépôt et une rédaction privée dans un espace de travail sur la machine du responsable du plan. Les noms, les compétences, les jours d’absence et les taux d’affectation restent privés, quelle que soit la réponse. Le plan contient des identifiants et des pistes, et les vérifications qui ont besoin des informations personnelles s’exécutent sur la machine du responsable du plan.

**Un contenu exact, une décision.** Une diffusion liste chaque fichier avec son empreinte. L’empreinte de cette liste est l’identifiant de diffusion, et elle nomme un contenu. L’approbation du responsable du plan est une demande distincte, avec son propre identifiant. Elle nomme le contenu avec le public, les destinations, les cibles GitHub exactes, l’usage autorisé du texte et une expiration. Un même contenu peut faire l’objet de plusieurs demandes, et en approuver une n’en approuve jamais une autre. Comme l’approbation nomme des octets, un octet, une destination ou un public modifié l’invalide.

**Un aperçu avant chaque approbation.** Le responsable du plan voit ce qui sera partagé, avec qui, où et ce qui reste privé, puis ce qui a changé depuis la dernière diffusion et ce qui n’est pas résolu. Sur la voie privée, l’approbation est la relecture, par le responsable du plan, de la révision finale d’une pull request dans un dépôt de préproduction privé, ouverte par un workflow de confiance pour que le responsable n’en soit pas l’auteur. Un vérificateur indépendant, dans le dépôt d’outillage de l’organisation, revérifie les mêmes faits sur la pull request d’ingénierie. Sur la voie partagée, l’approbation est la propre confirmation du responsable du plan, enregistrée comme non authentifiée.

**Un cycle de vie relu.** Une demande devient active lorsque son activation est approuvée et fusionnée. Un remplacement rend l’ancienne demande caduque et active la nouvelle en une seule étape relue, et une seule demande est active à la fois. Un retrait est une autre étape relue. Chaque étape est enregistrée comme un événement, et les reçus du dépôt suivent les événements. Une modification d’un plan, d’une spécification ou d’une source après l’approbation lance une nouvelle demande. Elle ne modifie jamais une ancienne demande. La vérification des ingénieurs ne voit un remplacement ou un retrait qu’une fois son reçu arrivé sur la branche qu’ils récupèrent, et un texte déjà transmis ne peut pas être rappelé.

Ce que fait le responsable du plan à chaque moment se trouve dans [le guide du responsable du plan](plan-owner-guide.md#diffuser-ce-que-les-ingénieurs-verront). Ce que les contrôles prouvent et ce qu’ils ne prouvent pas se trouve dans [les questions de sécurité pour les entreprises](enterprise-security.md).

## Revue de second passage par l’agent

Le skill du référentiel exécute ce passage une fois que les spécifications terminées ont passé le vérificateur et avant l’approbation finale du responsable. Son invite se trouve dans `templates/plan-review-prompt.md`, avec un modèle de rapport à côté. Chaque skill installé contient ses propres copies. Les instructions de revue détaillées ne sont chargées qu’au début de cette étape.

![Le plan et les spécifications terminés sont relus au regard du référentiel et des contraintes confirmées. L’agent remet en question le périmètre, les personnes, les dates, les pistes, les jalons, les dépendances et les transmissions, puis présente des tableaux de couverture et de constats sans modifier le plan. Le responsable du plan accepte, rejette ou reporte les constats. L’agent applique les corrections acceptées, relance les vérifications et enregistre le risque restant.](../../images/second-pass-review.png)

La revue utilise le véritable référentiel, les contraintes confirmées et les artefacts terminés. Elle vérifie la couverture des exigences, les personnes et les taux d’affectation, les pistes des ingénieurs, les dépendances, les jalons, l’intégration, les démonstrations et le risque de calendrier. Elle lit le travail de chaque ingénieur semaine par semaine. Le calcul de fin au plus tôt du vérificateur ne met pas en série les éléments d’un même responsable, donc l’agent examine aussi les demandes concurrentes dans le temps disponible. Les entrées incertaines et les enchaînements quotidiens déduits sont enregistrés comme des limites.

Le rapport, dans `docs/spec/plan-review.md`, comporte des tableaux de couverture, de constats et de corrections. Chaque constat cite des éléments probants et explique son risque, son degré de confiance et la modification proposée. Le responsable du plan l’accepte, le rejette ou le reporte. L’agent applique d’abord les modifications acceptées dans les fichiers canoniques, actualise le contenu généré et vérifie le résultat. Un rapport sans constat enregistre tout de même ce qui a été évalué et ce qui n’a pas pu être vérifié. La revue par un agent ne prouve pas l’exactitude.

Pour un plan publié, le skill de publication propose la même revue et une voie de correction distincte. Il conserve les identifiants des issues et les modifications faites par des personnes, prévisualise les modifications externes et vérifie les issues et les valeurs du tableau après approbation. Les commandes de création existantes, le format du plan et l’exemple restent valides sans rapport de revue. Il n’y a ni nouveau skill à installer ni service obligatoire.

## Avant l’étape 1 : un référentiel stable

Un référentiel est n’importe quel mélange de :

- un document d’architecture,
- des exigences,
- des notes d’analyste métier,
- des règles de gouvernance de l’entreprise,
- des normes de développement,
- un contexte propre à l’entreprise, comme des règles de sécurité, de confidentialité et d’accessibilité,
- des diagrammes, des captures d’écran et d’autres sources visuelles dont le sens influe sur le travail.

Gardez les fichiers là où votre organisation les stocke et donnez leurs chemins à l’agent. Demandez qui peut les voir avant d’en copier dans un projet. Les fichiers Word, Markdown et texte brut sont rendus directement. L’agent peut extraire des PDF lisibles, des images et d’autres formats en rendus Markdown relus. Il enregistre les fichiers illisibles comme des limites de couverture et continue avec les sources lisibles. Il ne s’arrête que si aucune partie du référentiel prévu ne peut être traitée.

Pendant la rédaction, vérifiez les affirmations sur le monde existant. Lisez le code. Exécutez la suite de tests. Interrogez le service en production. Mesurez. Tout ce que vous ne pouvez pas prouver, marquez-le « à vérifier lors de l’implémentation » au lieu de l’affirmer. Faites ensuite des passages contradictoires : demandez à l’agent, dans un nouveau contexte, de trouver ce qui manque, ce qui est faux ou contradictoire, et réintégrez les constats avec une entrée de journal des modifications et, pour les choix d’architecture, un enregistrement de décision.

Les skills carrydown ne peuvent pas écrire votre document à votre place. Ils peuvent vous aider à le relire : le skill du référentiel dispose d’invites d’entretien et d’invites de relecture.

## L’étape 1 en détail : le plan

Les unités de travail sont des périodes de durée variable. Une première tranche fine peut prendre une semaine et le cœur trois. Les interruptions se placent entre elles. Il n’y a ni vocabulaire de sprint, ni points d’histoire, ni vélocité. Chaque unité de travail a un critère de sortie, et chaque jalon a des critères d’acceptation écrits avant le début du travail.

Pourquoi pas des sprints ? Des périodes de durée égale obligent le travail à tenir dans la case. Les unités de travail prennent la durée dont le travail a besoin. Le vérificateur rejette le vocabulaire de sprint, de points d’histoire et de vélocité, sauf configuration contraire.

Les éléments sont les plus petits travaux qu’un ingénieur peut terminer, montrer et clore, en général de deux à cinq jours. Chacun a un responsable sur une piste, une date d’achèvement, des dépendances, une taille et les sections du référentiel qu’il cite. Le tableau de charge montre les éléments et les jours par personne et par unité de travail. Le chemin critique montre la plus longue chaîne de dépendances.

Les éléments qui dépendent d’un travail relevant d’une autre équipe (une équipe pilote, une approbation, une revue) portent une note "external input" (entrée externe). Ce travail est un élément externe : le plan ne le planifie pas, et il laisse un trou dans la numérotation.

## La rigueur de la planification

Une liste de tâches générée et un plan se ressemblent sur un tableau. Ce qui les distingue, c’est le raisonnement, donc le plan l’écrit. Ces onze règles ont été élaborées à la main avec une vraie équipe. Le skill du référentiel rédige en les suivant, et la revue de planification du vérificateur confronte le plan à ces règles.

1. Un jalon est la tranche verticale la plus fine qui prouve de bout en bout une capacité visible par l’utilisateur, nommée d’après ce qu’un utilisateur peut faire ensuite. Le premier prouve tout le parcours avec le moins de comportement possible. Le dernier prouve que le projet peut être livré et exploité.
2. Un jalon contient des éléments de chaque piste que la capacité traverse, et les pistes se rejoignent lors d’une vérification conjointe nommée avant la démonstration. Un jalon qui reste dans une seule piste dit pourquoi.
3. Le critère de sortie est une phrase que les parties prenantes peuvent vérifier en direct. Les ingénieurs dont les pistes se rejoignent présentent la démonstration ensemble, et le plan dit ce qu’ils montrent ensemble.
4. À l’intérieur d’un jalon, le contrat partagé vient en premier, pour que les deux pistes puissent démarrer sans attendre. La première semaine ne laisse personne inoccupé.
5. Les éléments consécutifs de chaque ingénieur restent dans une même partie du système, un thème. Les éléments liés d’une même personne occupent des jours adjacents pour réduire les changements de contexte.
6. La taille en jours divisée par le taux d’affectation donne les jours ouvrés calendaires : quatre jours à 60 pour cent font près de sept jours ouvrés. Personne n’est planifié au-delà de 100 pour cent de sa capacité affectée dans une unité de travail, visez environ 80, et les jours d’absence et les interruptions sont bien réels.
7. Les compétences et les préférences de travail sont des entrées facultatives et indicatives. Lorsqu’elles sont fournies, utilisez-les pour proposer l’affectation la mieux adaptée et enregistrez le raisonnement. Lorsqu’elles manquent ou ne sont pas claires, utilisez les règles par défaut de piste, de capacité, de dépendances et de changement de contexte. Ni leur absence ni une correspondance imparfaite ne font échouer le plan.
8. Une marge précède chaque point de contrôle et chaque démonstration. Un élément qui se termine à la date de son point de contrôle n’en a aucune.
9. Le chemin critique est examiné pour savoir qui est responsable de chacun de ses éléments, car l’absence d’un seul responsable à cet endroit déplacerait la date de fin. S’il passe par une seule personne, le plan le dit et propose une alternative.
10. Le travail hors du plan, qui relève d’une autre équipe, garde ses identifiants sous forme de trous dans la numérotation.
11. Le plan enregistre sa justification là où chacun peut la discuter : pour chaque jalon, pourquoi ces éléments le forment et ce que prouve la démonstration conjointe, et pour chaque piste, pourquoi ses éléments sont dans cet ordre. Le responsable du plan lit le plan semaine par semaine, de façon critique, avant que quoi que ce soit ne soit échafaudé.

Dans `plan.yaml`, la justification est portée par `rationale`, `joint_demonstration` et, si nécessaire, `single_track_reason` sur chaque jalon, `order_rationale` sur chaque piste et `theme` sur chaque élément. L’échafaudage la recopie dans chaque `milestone.md` et dans la section « How this plan was composed » du README des spécifications. Le vérificateur fait échouer un plan qui omet une justification, et `check_specs.py --report` se termine par la revue de planification que lit le responsable du plan.

## L’étape 1 en détail : les spécifications

Chaque spécification a les mêmes sections, dans le même ordre : pourquoi l’élément existe, résultat, contexte pour l’agent, contrat ou protocole, guide d’implémentation, critères d’acceptation, preuves d’achèvement, points d’intégration, hors périmètre, points de vigilance, références, décisions enregistrées. Les extraits de contrats sont copiés mot pour mot. Quand le rédacteur trouve une contradiction dans le référentiel, la spécification indique quel côté l’emporte, et la contradiction est ajoutée à la liste pour la prochaine version du document.

Le vérificateur valide les lignes d’en-tête par rapport à `plan.yaml`, l’ordre des sections, la longueur, le vocabulaire interdit, les identifiants des éléments externes, les liens cassés et les numéros de section cités.

## Ce qui le limite

- Un nombre quelconque de pistes. Chaque ingénieur est sur une piste. Les points de contrôle les relient.
- Les jalons et les éléments. Le vérificateur et les scripts ne fixent aucune limite à leur nombre. La méthode a été appliquée à un projet de cinq jalons et trente-sept éléments. Les sous-epics les regroupent. Les spécifications sont rédigées en parallèle, un sous-agent par lot de deux ou trois éléments. Un sous-agent est une session d’agent distincte qui rédige son lot à partir du même référentiel et du même modèle.
- Le travail hors du plan. Le travail qui relève d’une autre équipe reste hors du plan, sous forme de trous dans la numérotation et de notes "external input".
- Un seul skill dans chaque éditeur. Les mêmes conventions et la même définition de « terminé » parviennent à chaque ingénieur, dans l’agent qu’il utilise déjà.

## Où il atteint ses limites

- Le référentiel doit exister et mériter la confiance. S’il est mince, le plan l’est aussi.
- Le premier jour est chargé en relecture pour le responsable du plan. L’agent rédige vite, et une personne doit lire ce qu’il a rédigé.
- Les démonstrations demandent que les parties prenantes soient présentes.
- Le vérificateur demande de l’attention quand vos conventions changent.
- L’agent rédige, les personnes décident, et le responsable du plan doit continuer à décider.

## Le résultat

Tout est traçable. Chaque issue nomme les sections du référentiel à partir desquelles elle a été construite. Les contrats sont figés à une date. Chaque spécification a une section hors périmètre, pour que l’ingénieur et son agent sachent ce qu’il ne faut pas construire. Le plan est un ensemble de fichiers dans Git, donc il peut être régénéré. Le tableau est construit pour vous. Les parties prenantes peuvent lire le tableau et les critères d’acceptation et savoir où en sont les choses.
