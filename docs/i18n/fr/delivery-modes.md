# Modes de livraison : les modes prévus et leurs ébauches de contrat

La version 1 de carrydown prend en charge la livraison intégrée : le contenu approuvé se trouve dans le dépôt d’ingénierie, à la disposition de toutes les personnes qui peuvent le lire. Les deux autres modes de livraison ci-dessous sont prévus. Cette page est le contrat que respectent les formats de la version 1, afin que ces modes puissent être ajoutés plus tard sans refonte. Elle reprend la partie H de la spécification de transmission. Pour les positions de prise en charge en langage courant, lisez [les questions de sécurité pour les entreprises](enterprise-security.md). Pour le détail technique, lisez [le guide de sécurité](security.md).

Réserver une extension de format ne vaut pas prise en charge. Les deux modes sont **Prévus : indisponibles dans la version 1**. Les conceptions des points de terminaison, les flux d’authentification, l’hébergement, la mise en cache et les produits de stockage sont laissés à leurs futures spécifications. Les choix non tranchés sont signalés.

## H1. Contraintes communes que la version 1 doit respecter dès maintenant

- L’identité et l’intégrité d’un lot dépendent de `content_sha256` et du manifeste de contenu, jamais d’un chemin dans le dépôt ni d’une URL GitHub.
- Une diffusion lie un manifeste de contenu exact à l’autorité d’approbation, au public, aux destinations, aux versions des sources et aux autorisations d’usage en aval. Les futurs modes ajoutent des champs sous `extensions`. Ils ne modifient pas les champs existants.
- L’emplacement de stockage n’établit pas l’autorisation. Un lot trouvé dans un magasin n’est pas pour autant approuvé pour la personne qui le lit.
- Les champs `bundle_format`, `receipt_format` et `format` sont des entiers. Les lecteurs refusent les formats qu’ils ne connaissent pas. `extensions` est une table indexée par nom de mode, avec son propre entier `format`.
- Un mode non pris en charge, ou un contrôle requis qui manque, provoque un refus clair (`restricted-destination-unsupported`). Il ne se replie jamais sur la livraison intégrée.
- Les métadonnées privées d’approbation et d’identité n’apparaissent pas dans le dépôt d’ingénierie. Le reçu ne contient que ce dont le vérificateur a besoin pour trouver les éléments probants.

## H2. Les deux ébauches

| Domaine du contrat | Livraison stockée restreinte | Récupération par intermédiaire |
| --- | --- | --- |
| Objet | Distribuer les lots approuvés par un magasin dont le public est plus restreint que celui du dépôt d’ingénierie. | Livrer le contexte approuvé après avoir vérifié l’autorisation à chaque récupération. |
| Frontière d’accès | Le magasin et l’environnement du destinataire font respecter l’accès. | Le service de récupération et le système d’identité font respecter l’accès. |
| Approbation | Identifier le lot approuvé exact, son public, sa destination et les usages en aval autorisés. | Conserver les mêmes exigences d’approbation, plus l’autorisation de récupération en vigueur. |
| Fraîcheur et retrait | Définir l’usage hors ligne autorisé et reconnaître que les copies existantes ne peuvent pas être rappelées. | Définir les vérifications de l’état en vigueur, le comportement en cas de panne et le retrait des récupérations futures. Le texte en clair déjà livré reste hors de portée de tout rappel. |
| Éléments probants | Identifier la diffusion et la version du lot utilisées. Distinguer les registres de distribution des registres de lecture effective. | Enregistrer le demandeur, la diffusion, la version du lot, la décision d’autorisation et l’heure, sans journaliser de contenu confidentiel. |
| État de la prise en charge | Prévu, indisponible dans la version 1. | Prévu, indisponible dans la version 1. |
| Non tranché | Type de magasin (dépôt git privé, stockage d’objets, registre) ; manière dont le skill des ingénieurs apprend l’emplacement du magasin sans le lire dans un fichier suivi ; politique de cache hors ligne. | Protocole (un serveur de ressources sur un protocole d’agent ouvert est le candidat principal) ; intégration de l’identité ; comportement en cas de panne ; agents capables de présenter l’identité de l’utilisateur. |
