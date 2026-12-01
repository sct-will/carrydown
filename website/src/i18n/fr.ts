// French strings. Same shape as en.ts, so the compiler flags a missing key. Brand names, the term
// "Carried-context development" and the quoted agent commands stay in English. A native speaker has
// not reviewed this translation yet, and every translated page says so.
import { en, type Strings } from './en';

export const fr: Strings = {
  lang: 'fr',
  dir: 'ltr',
  label: 'Français',

  site: {
    name: 'Carried-context development',
    skipLink: 'Aller au contenu principal',
    homeLabel: 'Carried-context development, accueil',
  },

  nav: {
    label: 'Principale',
    definition: 'Définition',
    github: 'GitHub',
    docs: 'Docs',
    faq: 'FAQ',
    sample: 'Exemple',
    accessibility: 'Déclaration d’accessibilité',
    menu: 'Menu',
    docsMenu: 'Menu des docs',
    docsNav: 'Documentation',
    docsToc: 'Sur cette page',
    codeRegion: 'Exemple de code {n}',
  },

  controls: {
    languageLabel: 'Langue',
  },

  search: {
    button: 'Rechercher',
    title: 'Rechercher sur ce site',
    close: 'Fermer',
    unavailable: 'La recherche fonctionne sur le site publié. Elle n’est pas disponible dans l’aperçu de développement.',
  },

  copyPage: {
    button: 'Copier la page',
    copied: 'Copié',
    menu: 'Autres façons d’utiliser cette page',
    asMarkdown: 'Copier la page en Markdown',
    open: 'Ouvrir le Markdown',
    source: 'Voir la source sur GitHub',
    ok: 'Page copiée dans le presse-papiers en Markdown.',
    fail: 'Copie impossible. Ouvrez le Markdown et copiez-le depuis là.',
  },

  translation: {
    note: 'Cette traduction est en attente de relecture par un locuteur natif. La page en anglais fait foi.',
    link: 'Lire la page en anglais',
  },

  footer: {
    label: 'Pied de page',
    copyright: en.footer.copyright,

    /** The footer's links to the enterprise security page and the troubleshooting page. */
    security: 'Sécurité',
    help: 'Obtenir de l’aide',
  },

  definition: {
    title: 'Carried-context development, définition',
    description:
      'Carried-context development fait descendre la vérité de référence convenue par une équipe jusque dans le plan, chaque spécification, chaque ticket et les instructions de chaque agent de codage, avec citation par section, et la fait descendre à nouveau quand elle change.',
    h1: 'Carried-context development',
    status: ['Statut : méthode ouverte', 'Version 1.0', 'Novembre 2026', 'Will Scott, PhD'],
    contents: 'Sommaire',
    sections: [
      'Définition',
      'Les règles',
      'En quoi elle diffère du développement piloté par les spécifications',
      'Implémentation de référence',
      'Comment citer',
      'Journal des modifications',
    ],
    definition:
      'Carried-context development fait descendre la vérité de référence convenue par une équipe jusque dans le plan, chaque spécification, chaque ticket et les instructions de chaque agent de codage, avec citation par section, et la fait descendre à nouveau quand elle change.',
    rules: [
      {
        title: 'Une seule vérité de référence.',
        body: 'Les documents que l’équipe a validés sont la seule entrée rédigée par des humains. Tout ce qui en découle en est dérivé, et rien en aval ne prime sur eux.',
      },
      {
        title: 'Ajusté aux personnes et aux dates réelles.',
        body: 'Le plan est bâti autour de qui est disponible, de combien de temps, et de l’échéance. Fixez l’un et l’autre se déduit.',
      },
      {
        title: 'Une spécification par élément de travail.',
        body: 'Un élément de travail est le plus petit morceau de travail qu’un ingénieur peut terminer et montrer. Chacun a sa propre spécification.',
      },
      {
        title: 'Cité par section.',
        body: 'Chaque spécification, ticket et instruction nomme les sections de la vérité de référence dont il provient. Un contrôle valide chaque citation, depuis un clone propre.',
      },
      {
        title: 'Approuvé, pas généré.',
        body: 'Une personne décide des responsables, des dates, du périmètre et de l’ordre, approuve ce qui peut être partagé et avec qui, et approuve ce qui est publié. Rien n’est publié sans un oui.',
      },
      {
        title: 'Porté jusqu’à l’agent.',
        body: 'L’agent de codage de l’ingénieur lit la spécification et les sections citées avant de planifier une ligne de code.',
      },
      {
        title: 'Porté à nouveau en cas de changement.',
        body: 'Quand la vérité de référence change, une seule revue trouve le travail concerné et conserve les corrections des ingénieurs. La mise à jour approuvée descend jusqu’à chaque élément de travail.',
      },
    ],
    differs:
      'Les spécifications peuvent dériver lorsque les équipes n’ont ni références de sources partagées ni processus de mise à jour revu. Carried-context development réunit quatre éléments : chaque spécification cite des sections de la même vérité de référence convenue, le responsable du plan revoit ensemble les spécifications reliées pour tout le projet, la passation à l’ingénierie donne à chaque agent de codage son contexte approuvé, et chaque changement est porté par une mise à jour approuvée. L’ingénierie de contexte, une voisine, décide de ce qu’un modèle voit en une étape ; le contexte porté décide de ce que le projet entier doit respecter.',
    compare: {
      aspect: 'Critère',
      specDriven: 'Développement piloté par les spécifications',
      carried: 'Carried-context development',
      rows: [
        ['Unité de planification', 'Fixée par le mode de travail de l’équipe', 'Le projet entier'],
        ['Ce qui circule', 'La spécification', 'La vérité de référence, citée par section'],
        [
          'Quand les sources changent',
          'Dépend du processus de mise à jour de l’équipe',
          'Une revue. Corrections des ingénieurs conservées',
        ],
        [
          'Qui écrit la spécification',
          'Fixé par le mode de travail de l’équipe',
          'Dérivée par l’agent d’IA de la vérité de référence, relue par le responsable du plan',
        ],
        [
          'Cohérence entre les spécifications',
          'Dépend des sources partagées et de la revue',
          'Revues ensemble, chaque citation vérifiée',
        ],
        ['Qui décide', 'Fixé par l’équipe', 'Le responsable du plan, les ingénieurs, les parties prenantes'],
      ],
    },
    reference: {
      body: 'carrydown, deux Agent Skills et un troisième généré, Apache 2.0, premier commit le 24 octobre 2026.',
      link: 'github.com/sct-will/carrydown',
    },
    cite: {
      heading: 'Comment citer',
      text: en.definition.cite.text,
      bibtex: en.definition.cite.bibtex,
    },
    changelog: '1.0, novembre 2026. Première publication.',
    /** The two actions at the end of the page, before the footer. */
    next: {
      heading: 'Ensuite',
      seeSample: 'Voir l’exemple',
      install: 'Installer carrydown',
    },
  },

  faq: {
    title: 'Questions, carried-context development',
    description:
      'Des réponses sur carried-context development et carrydown : la différence avec le développement piloté par les spécifications, pourquoi ce n’est pas un modèle en cascade, comment le travail sur GitHub reste aligné sur la vérité de référence, et ce que carrydown ne fait pas.',
    h1: 'Questions',
    intro: 'Des réponses aux questions les plus fréquentes, avec des liens vers les docs quand il y a plus à lire.',
    methodHeading: 'À propos de carried-context development',
    toolHeading: 'À propos de carrydown',
    anchorLabel: 'Lien vers cette question',
    items: [
      {
        id: 'what-is-carried-context-development',
        group: 'method',
        q: 'Qu’est-ce que carried-context development ?',
        a: 'Carried-context development est une approche du développement agentique qui fait descendre les décisions et le contexte du projet jusqu’à l’agent de codage de chaque ingénieur et aide à garder les spécifications et les agents de codage alignés à mesure que le projet évolue. Carried-context development fait descendre la vérité de référence convenue par une équipe jusque dans le plan, chaque spécification, chaque ticket et les instructions de chaque agent de codage, avec citation par section, et la fait descendre à nouveau quand elle change.',
        more: { label: 'Lire la définition et les règles sur la page de définition.', href: '/definition/' },
      },
      {
        id: 'spec-driven',
        group: 'method',
        q: 'En quoi carried-context development diffère-t-il du développement piloté par les spécifications classique ?',
        a: 'Les spécifications peuvent dériver lorsque les équipes n’ont ni références de sources partagées ni processus de mise à jour revu. Carried-context development réunit les deux pour tout le projet. Votre agent d’IA dérive chaque spécification de la même vérité de référence convenue et cite les sections dont elle vient. Le responsable du plan relit ensemble les spécifications reliées avant toute publication, et une vérification valide chaque citation depuis un clone propre. Le skill des ingénieurs donne à chaque agent de codage le contexte approuvé de son élément de travail. Quand la vérité de référence change, une seule revue porte la mise à jour approuvée dans chaque spécification, chaque ticket et chaque agent de codage.',
        more: { label: 'Voir la comparaison côte à côte sur la page de définition.', href: '/definition/#differs' },
      },
      {
        id: 'rag',
        group: 'method',
        q: 'En quoi carried-context development diffère-t-il de la génération augmentée par récupération ?',
        a: 'La génération augmentée par récupération fournit à un modèle des éléments qu’il trouve au moment de la demande. Carried-context development consigne, pendant la planification et après une revue humaine, les sections sources approuvées qu’un travail doit suivre, et vous donne un chemin relu pour les modifier ensuite. La récupération peut faire partie d’une implémentation. Elle ne définit pas à elle seule ces décisions de projet ni leur revue.',
      },
      {
        id: 'prompts',
        group: 'method',
        q: 'N’est-ce que des prompts ?',
        a: 'Non. Le vérificateur est du code, et il fait échouer l’intégration continue quand une spécification enfreint les règles. Des scripts construisent le tableau via l’interface de programmation de GitHub. Le plan et les spécifications sont des fichiers dans Git que vous pouvez lire, comparer et relire. Les prompts en sont la plus petite partie.',
      },
      {
        id: 'waterfall',
        group: 'method',
        q: 'Carried-context development, n’est-ce pas simplement un modèle en cascade ?',
        a: 'Non. Le modèle en cascade fige tout le plan au départ et traite un changement comme un échec du plan. Ici, le plan, les spécifications et les tickets sont des fichiers dans Git. Les changer coûte peu et le changement est relu comme du code. Les unités de travail durent le temps que demande le travail, pas des cases de longueur fixe. Chaque jalon se termine par une démonstration que les parties prenantes valident ou refusent, et ce que l’équipe apprend retourne dans la vérité de référence puis redescend. Vous pouvez planifier, construire un peu, apprendre et mettre le plan à jour aussi souvent que le projet le demande.',
        more: { label: 'Lire dans la méthode comment un changement redescend.', href: '/docs/method/#quand-le-projet-change' },
      },
      {
        id: 'what-is-carrydown',
        group: 'carrydown',
        q: 'Qu’est-ce que carrydown, et en quoi diffère-t-il de carried-context development ?',
        a: 'Carried-context development est une approche du développement agentique. Carried-context development fait descendre la vérité de référence convenue par une équipe jusque dans le plan, chaque spécification, chaque ticket et les instructions de chaque agent de codage, avec citation par section, et la fait descendre à nouveau quand elle change. carrydown en est l’implémentation de référence : deux Agent Skills que vous installez ensemble avec une seule commande, un troisième qu’elle génère pour vos ingénieurs, et les contrôles qui valident chaque citation. Elle est open source sous Apache 2.0 et fonctionne avec tout agent de codage qui prend en charge les Agent Skills, des dossiers d’instructions que votre agent charge ; le guide d’installation les liste.',
        more: { label: 'Lire dans les docs comment cela fonctionne.', href: '/docs/#comment-ça-marche' },
      },
      {
        id: 'reconciled',
        group: 'carrydown',
        q: 'Comment carrydown garde-t-il le tableau de projet, les tickets, les spécifications et le skill des ingénieurs alignés sur la vérité de référence ?',
        a: 'Vous dites à votre agent ce qui a changé. Dites « This changed: … » et décrivez le changement ou remettez les documents révisés. L’agent compare le changement avec les sources que vous avez relues en dernier et avec le travail en cours, trouve les spécifications et les tickets que le changement touche, garde les corrections des ingénieurs qui tiennent encore, et vous montre une seule revue des mises à jour proposées et des conflits éventuels. Rien ne bouge avant votre approbation. La mise à jour approuvée passe ensuite par la même publication que le plan : elle met à jour le tableau et les tickets que vous choisissez, n’en supprime aucun et régénère le skill des ingénieurs. Une fois qu’un ingénieur a mis à jour ses fichiers de projet, la vérification suivante de cet élément de travail signale tout changement des entrées approuvées et demande à l’agent de codage de réévaluer son plan. Une conversation de codage en cours ne se met pas à jour automatiquement.',
        more: { label: 'Suivre les étapes du guide du responsable du plan.', href: '/docs/plan-owner-guide/#quand-le-projet-change' },
      },
      {
        id: 'certify',
        group: 'carrydown',
        q: 'carrydown certifie-t-il que mes documents sont justes ?',
        a: 'Non. La vérité de référence est ce que votre équipe a convenu, et l’agent la prend telle quelle. Ce qu’il ajoute, c’est la relecture. Il rend chaque document, vous aide à le relire avec des questions, et une seconde passe confronte le plan terminé à ses sources, à ses contraintes et à ses choix d’affectation. Si un document est faux, le plan est faux de la même façon, et la correction va dans le document, pas dans le plan.',
      },
      {
        id: 'one-person',
        group: 'method',
        q: 'Carried-context development est-il fait pour un spike d’une seule personne ?',
        a: 'Pas vraiment. La méthode paie quand plusieurs ingénieurs partagent des semaines de travail sur une architecture convenue et que des spécifications qui divergent coûtent du vrai temps. Pour un spike d’une seule personne, le plan, les spécifications et le tableau sont plus de structure que le travail n’en demande. Elle convient aux équipes où les règles de gouvernance, les normes d’ingénierie et le contexte de l’entreprise font partie de la vérité de référence, et où plus d’un ingénieur construit sur une même architecture. Utilisez-la quand une équipe confie du travail à des agents de codage et a besoin que chacun parte des mêmes décisions.',
      },
      {
        id: 'midway',
        group: 'carrydown',
        q: 'Puis-je adopter carried-context development avec carrydown au milieu d’un projet en cours ?',
        a: 'Pas comme flux de travail pris en charge aujourd’hui. carrydown permet de créer de nouveaux plans de projet, y compris pour de nouvelles phases de bases de code existantes. Il ne fournit pas encore de processus de conversion pour reprendre un tableau GitHub existant et son travail en cours.',
      },
      {
        id: 'governance',
        group: 'carrydown',
        q: 'Comment carrydown soutient-il la gouvernance de l’IA ?',
        a: 'Les règles de gouvernance, les normes d’ingénierie et le contexte de l’entreprise entrent comme vérité de référence à côté des documents techniques, en Word, Markdown, texte brut ou extractions relues de fichiers PDF et d’images. Le plan enregistre la version et la préséance de chaque source, chaque élément de travail cite les sections qui s’appliquent à lui, et les vérifications valident ces citations pendant la rédaction puis à nouveau depuis un clone propre. Le skill généré des ingénieurs pointe chaque agent de codage vers le contexte approuvé, si bien que l’agent lit les règles applicables avant de planifier le code. Vous relisez les brouillons et approuvez exactement ce qui est partagé, avec qui et où, après un aperçu et une simulation, et le plan, les spécifications, les versions des sources et les décisions enregistrées restent dans votre dépôt. Les vérifications automatiques et la seconde passe consignent les preuves et les risques, et votre équipe reste juge de la conformité du travail aux exigences de votre organisation.',
        more: { label: 'Lire comment carrydown soutient la gouvernance de l’IA.', href: '/docs/#comment-carrydown-soutient-il-la-gouvernance-de-lia' },
      },
      {
        id: 'withhold',
        group: 'carrydown',
        q: 'Avec carrydown, puis-je garder certains éléments de contexte hors des spécifications, du skill des ingénieurs et des agents de codage ?',
        a: 'Oui. Les ingénieurs et leurs agents de codage ne voient jamais que le contexte approuvé de chaque élément de travail : le texte source exact que l’élément cite et les décisions qui le sous-tendent, que vous approuvez avant toute publication. Avant de rendre ou de copier quoi que ce soit, l’agent pose une question : tous ceux qui peuvent lire ce dépôt peuvent-ils voir tous ces documents et vos notes d’affectation ? Sur un non, il rédige dans un espace de travail privé sur votre machine, et le dépôt ne reçoit que les résultats que vous approuvez, jamais un original restreint ni son rendu complet. Chaque publication vous montre un aperçu de ce qui sera partagé, avec qui et où, et une simulation avant toute écriture. Les noms, les jours d’absence et l’allocation restent dans un fichier privé et n’atteignent jamais le plan, une spécification ou le skill. Deux limites demeurent. Tous ceux qui peuvent lire le dépôt peuvent lire chaque contexte approuvé, une section ne peut donc pas être montrée à un ingénieur et cachée à un autre, et le travail que certains lecteurs ne doivent pas voir reste hors de la publication comme élément restreint. Et un texte déjà livré ne peut pas être rappelé.',
        more: { label: 'Lire qui peut voir vos documents, dans le guide d’installation.', href: '/docs/setup/#avant-dajouter-des-documents-qui-peut-les-voir' },
      },
      {
        id: 'watch',
        group: 'carrydown',
        q: 'carrydown surveille-t-il mes documents ?',
        a: 'Non. carrydown n’a aucun observateur de fichiers et ne lit jamais votre système documentaire de lui-même. Une mise à jour commence quand vous dites ce qui a changé et fournissez le matériel révisé, et elle se termine quand vous approuvez la revue. Les revues de jalon invitent aussi le responsable du plan à signaler les changements de sources, d’exigences ou de contraintes.',
      },
      {
        id: 'agents',
        group: 'carrydown',
        q: 'Avec quels agents de codage carrydown fonctionne-t-il ?',
        a: 'Tout agent de codage qui prend en charge les Agent Skills et peut lire et modifier les fichiers du projet et exécuter des commandes. Vos ingénieurs gardent celui qu’ils utilisent déjà. Le skill généré est un dossier d’instructions que leur agent charge, et il ne contient aucun identifiant. Le guide d’installation liste les agents pris en charge et les étapes d’installation de chacun.',
        more: { label: 'Choisir un agent de codage dans le guide d’installation.', href: '/docs/setup/#choisir-un-agent-de-programmation' },
      },
      {
        id: 'tracker',
        group: 'carrydown',
        q: 'Puis-je utiliser Jira ou un autre outil de suivi ?',
        a: 'Aujourd’hui, l’outil de suivi est GitHub. Jira, Azure Boards, GitLab et Linear sont des invitations ouvertes à la communauté. Dans tous les cas, le plan, les spécifications et le skill des ingénieurs vivent dans votre dépôt sous forme de fichiers simples.',
        more: { label: 'Lire l’invitation ouverte sur GitHub.', href: 'https://github.com/sct-will/carrydown/issues/1' },
      },
      {
        id: 'cost',
        group: 'carrydown',
        q: 'Combien cela coûte-t-il en usage d’IA ?',
        a: 'Le coût désigne ici l’usage du modèle par votre agent, c’est-à-dire le texte que le modèle d’IA lit et écrit. Il est distinct du jeton GitHub. La planification lit les documents et écrit une spécification par élément de travail, donc son coût croît avec le nombre de documents et d’éléments, et chaque mise à jour s’y ajoute. Une mise à jour lit le contenu modifié, un index compact de tous les éléments de travail et les spécifications complètes des candidats qu’elle trouve, et ne réécrit que ce qui demande un correctif. L’agent indique la taille de cet index avant d’évaluer. Les chiffres sont des estimations, et un changement de règle étendu peut encore demander une lecture étendue. Quand un ingénieur commence un élément de travail, le skill généré charge une spécification et les sections citées, pas tout le document. Les descriptions des deux skills restent courtes pour tenir dans la liste de chaque session. Aucun chiffre de coût mesuré n’existe encore.',
      },
      {
        id: 'does-not',
        group: 'carrydown',
        q: 'Où s’arrête carrydown ?',
        a: 'carrydown rédige le plan et les spécifications, les vérifie et publie ce que vous approuvez. Les décisions restent aux personnes, et le code applicatif aussi.',
        /** The literal text --apply is set in a monospace face wherever it appears. */
        list: [
          'Il n’écrit aucun code d’application.',
          'L’agent vous montre un essai à blanc de chaque écriture sur GitHub et demande avant la vraie. Vous installez, répondez à l’entretien et approuvez ; l’agent exécute les commandes.',
          'Il ne supprime jamais de tickets, d’étiquettes, de projets ni de dépôts.',
          'Les scripts de comparaison de mise à jour s’exécutent sur votre machine : pas de réseau, pas de jeton et pas d’appel à un modèle de leur part. La lecture faite par votre agent utilise toujours son modèle.',
          'Une mise à jour vérifie le travail qu’elle peut observer et signale ce qu’elle n’a pas pu observer. Elle ne prétend pas trouver chaque élément concerné.',
          'Ce qui atteint le dépôt d’ingénierie, c’est ce que vous approuvez à la publication. Votre agent de codage lit vos documents dans votre session, selon son traitement habituel des données, pour la planification comme pour les mises à jour.',
          'Les noms, les jours d’absence et l’affectation restent dans un fichier privé, jamais dans le plan.',
          'Si vous arrêtez, vous gardez du Markdown brut et de simples tickets GitHub.',
        ],
      },
      {
        id: 'license',
        group: 'carrydown',
        q: 'Sous quelle licence carrydown est-il publié ?',
        a: 'Apache 2.0, pour les skills, les scripts et les modèles. Le dépôt porte la politique de sécurité, le journal des modifications et les réponses aux questions de sécurité courantes des entreprises, chacune étiquetée prise en charge, prise en charge avec prérequis ou prévue.',
        more: { label: 'Ouvrir le dépôt sur GitHub.', href: 'https://github.com/sct-will/carrydown' },
      },
      {
        id: 'help',
        group: 'carrydown',
        q: 'Qui maintient carrydown, et où trouver de l’aide ?',
        a: 'Will Scott, PhD maintient carrydown et ce site. En cas de problème, commencez par le guide de dépannage. S’il ne couvre pas le vôtre, ouvrez un ticket dans le dépôt. Signalez un problème de sécurité en privé, comme le décrit la politique de sécurité du dépôt, et non dans un ticket public.',
        more: { label: 'Dépannage', href: '/docs/troubleshooting/' },
      },
    ],
  },

  accessibility: {
    title: 'Déclaration d’accessibilité',
    description:
      'Ce site est conçu pour être utilisable par tous. Il vise la conformité aux Web Content Accessibility Guidelines (WCAG) 2.2 au niveau AA.',
    h1: 'Déclaration d’accessibilité',
    intro:
      'Ce site est conçu pour être utilisable par tous, y compris par les personnes qui utilisent un lecteur d’écran, le clavier seul, l’agrandissement ou la réduction des animations. Il vise la conformité aux Web Content Accessibility Guidelines (WCAG) 2.2 au niveau AA.',
    doneHeading: 'Ce qui a été fait',
    done: [
      'Les couleurs du texte et de l’interface sont vérifiées pour le contraste.',
      'Chaque page fonctionne au clavier seul, avec un indicateur de focus visible et un lien d’évitement vers le contenu principal.',
      'Le schéma est dessiné avec du texte et des formes vectorielles. Il s’adapte à la taille et porte une description écrite pour les lecteurs d’écran.',
      'La vidéo de 93 secondes de la page d’accueil est muette et ne démarre jamais d’elle-même. Elle a une commande de pause, une piste de sous-titres avec chaque ligne de texte à l’écran, une piste de descriptions pour les lecteurs d’écran et un résumé textuel annoncé avec le lecteur.',
      'Les animations et les transitions entre pages se désactivent quand votre système est réglé pour réduire les mouvements. De brefs changements de couleur et de soulignement sur les liens et les boutons subsistent, ainsi que la rotation d’une flèche de la barre latérale de la documentation.',
      'Les titres, les repères et les textes de liens sont écrits pour être lus dans l’ordre et hors contexte.',
      'Le site est vérifié avec des outils automatiques avant chaque version et relu à la main avec un lecteur d’écran.',
    ],
    notFinishedHeading: 'Ce qui n’est pas terminé',
    notFinished:
      'Les pages de documentation sont traduites dans toutes les langues du site. Comme le reste du site, ces traductions n’ont pas encore été relues par des locuteurs natifs, et la page en anglais fait foi. Les pages de documentation sont générées à partir du Markdown du dépôt, si bien que leurs schémas et captures d’écran sont des images matricielles accompagnées d’une description écrite. Les sous-titres et les descriptions de la vidéo n’existent qu’en anglais.',
    contactHeading: 'Signalez-nous un problème',
    contactBefore:
      'Si quelque chose sur ce site est difficile à utiliser avec une technologie d’assistance, ou si vous avez besoin du contenu sous une autre forme, écrivez à ',
    contactAfter: '. Indiquez la page et ce qui s’est passé. Vous devriez recevoir une réponse sous dix jours ouvrés.',
    review:
      'Cette déclaration décrit l’intention du site et son état actuel. Elle est revue quand le site change. Dernière revue le 30 novembre 2026.',
  },

  home: {
    howItWorksAnchor: 'comment-ça-marche',
    title: 'Carried context, une vérité de référence pour chaque agent de codage',
    description:
      'Carried-context development est une approche du développement agentique qui fait descendre les décisions et le contexte du projet jusqu’à l’agent de codage de chaque ingénieur et aide à garder les spécifications et les agents de codage alignés à mesure que le projet évolue.',
    h1: 'Carried-context development donne à chaque agent de codage les décisions et les sources qui sous-tendent le travail.',
    /** The part of the title set in amber, a styling choice a native reviewer may move or empty. */
    h1Emphasis: 'les décisions et les sources',
    definition:
      'Votre agent d’IA crée un plan connecté et les spécifications à partir de vos documents de projet convenus. Un skill propre au projet indique à chaque agent de codage de lire sa spécification approuvée et les sections de sources citées avant de planifier le code.',
    paragraph:
      'Carried-context development est une approche du développement agentique. Votre équipe fournit les documents du projet, les exigences et les décisions sur les personnes et les échéances. Votre agent d’IA s’appuie sur cette vérité de référence pour créer un plan connecté, une spécification pour chaque élément de travail et des tickets GitHub qui lient chaque spécification et citent les sections de documents sur lesquelles elle repose. Votre agent d’IA génère aussi un agent skill propre au projet, qui porte la spécification, les décisions qui la fondent et les sections citées jusqu’à l’agent de codage de chaque ingénieur. Quand un document change, vous relisez une seule mise à jour.',
    buttons: {
      try: 'Installer carrydown',
      sample: 'Voir l’exemple',
    },
    /** A small line under the buttons. */
    license: 'Open source sous licence Apache 2.0.',
    howHeading: 'Comment ça marche',
    /** The last sentence under How it works; the middle word is the link to the README section. */
    learnMore: 'Lire dans les docs comment cela fonctionne.',
    sideCarrydown:
      'carrydown en est l’implémentation open source : deux Agent Skills que vous installez, et un troisième qu’elle génère pour vos ingénieurs.',
    sideParagraphs: [
      'Quand le projet change, votre agent propose des mises à jour du travail concerné et les soumet à votre approbation.',
    ],
    values: [
      {
        eyebrow: 'Plan connecté',
        title: 'Les décisions du projet restent liées d’une spécification à l’autre.',
        body: 'Votre agent construit le plan et les spécifications à partir des mêmes documents et décisions convenus. Les dépendances, les interfaces partagées et les critères d’acceptation sont revus ensemble pour repérer lacunes et conflits. Des contrôles valident les citations des sources.',
      },
      {
        eyebrow: 'Passation à l’ingénierie',
        title: 'Les décisions et les sources atteignent chaque agent de codage.',
        body: 'Un skill généré pour votre projet indique à l’agent de codage de chaque ingénieur de lire la spécification approuvée, les extraits de sources cités et les conventions du projet avant de planifier le code. Chaque ticket renvoie à sa spécification, pour que les ingénieurs puissent eux aussi examiner le contexte.',
      },
      {
        eyebrow: 'Contexte du projet tenu à jour',
        title: 'Gardez la passation alignée à mesure que le projet évolue.',
        body: 'Prévenez l’agent avec lequel vous planifiez quand une source change ou qu’une spécification semble erronée. Il repère le travail susceptible d’être concerné et garde les corrections des ingénieurs qui tiennent encore. Vous décidez de la résolution des conflits et approuvez les mises à jour des spécifications, des tickets et du contexte des agents de codage.',
      },
    ],
    carrydown: {
      heading: 'Essayez-le',
      intro:
        'carrydown est l’implémentation de référence open source de carried-context development : deux Agent Skills que vous installez, un troisième qu’elle génère pour vos ingénieurs, et les contrôles qui valident chaque citation. Elle est distribuée sous licence Apache 2.0 et fonctionne avec tout agent de codage qui prend en charge les Agent Skills, des dossiers d’instructions que votre agent charge ; le guide d’installation les liste.',
      tiles: [
        {
          step: 'Étape 1',
          title: 'Voyez comment le contexte de la vérité de référence traverse un projet exemple.',
          body: 'Une visite guidée de ce que l’agent a généré, sans rien installer.',
          command: '',
          note: '',
          button: 'Voir l’exemple',
        },
        {
          step: 'Étape 2',
          title: 'Lancer carrydown sur votre projet.',
          body: 'Installez les deux skills carrydown, puis dites',
          command: en.home.carrydown.tiles[1].command,
          note: 'Pour les nouveaux projets et les nouvelles phases de bases de code existantes. Deux skills, une commande. La planification locale ne demande aucun jeton GitHub ; l’agent commence l’entretien.',
          button: 'Installer carrydown',
        },
      ],
      stepsHeading: 'Votre agent d’IA vous guide pour utiliser carrydown sur votre projet',
      steps: [
        {
          who: 'Responsable du plan',
          what: 'Installe les deux skills carrydown et lance le plan.',
          say: en.home.carrydown.steps[0].say,
        },
        {
          who: 'Responsable du plan',
          what: 'Relit le plan et les spécifications, puis publie.',
          say: en.home.carrydown.steps[1].say,
        },
        {
          who: 'Chaque ingénieur',
          what: 'Installe une fois l’agent skill généré et nomme un élément de travail.',
          say: en.home.carrydown.steps[2].say,
        },
        {
          who: 'Responsable du plan',
          what: 'Signale une source modifiée ou une spécification qui semble erronée. Une revue, puis la mise à jour approuvée descend.',
          say: en.home.carrydown.steps[3].say,
        },
      ],
      reviewNote: 'Les parties prenantes assistent à chaque jalon et décident de la réussite ou de l’échec ; le responsable du plan tient le plan à jour. La revue humaine fait explicitement partie de la méthode.',
      video: {
        eyebrow: 'La vidéo',
        caption: 'Un aperçu illustratif des moments clés de carrydown. De trois documents à un plan, une première tâche et une modification approuvée, sur le projet d’exemple.',
        length: '93 secondes.',
        name: 'Carried-context development, en 93 secondes, sans son',
        play: 'Lire la vidéo, 93 secondes, sans son',
        fullScreen: 'Lire la vidéo en plein écran',
        summary: 'La vidéo est muette et dure 93 secondes, sans voix, musique ni son. Elle illustre des moments clés de carrydown et n’est pas un enregistrement d’écran. Un responsable du plan, une ingénieure nommée Tamsin Hale et un second ingénieur nommé Idris Okoye utilisent des agents de codage sur un même projet, Expense approvals. Leur agent transforme les trois documents du responsable en un plan connecté, des spécifications, des issues GitHub et un skill conçu pour le projet. L’agent de codage de chaque ingénieur part ensuite des décisions et des règles qui sous-tendent la tâche. Quand une exigence change, le responsable approuve la mise à jour, et l’agent de Tamsin la reprend tandis que sa décision antérieure est conservée. La décision conservée de l’ingénieure, « reminders at the start of the approver’s business day », est donnée à titre d’illustration : elle ne figure pas dans le projet d’exemple, et la vidéo la signale comme illustrative les deux fois où elle apparaît. Tout le reste du texte de l’interface provient du projet d’exemple.',
        captionsLabel: 'Sous-titres en anglais, le texte à l’écran',
        descriptionsLabel: 'Descriptions en anglais',
      },
    },
    /** The What you get section: the outputs, summarized from the README's list. */
    whatYouGet: {
      heading: 'Ce que vous obtenez',
      intro:
        'Votre agent d’IA produit ces éléments avec les skills carrydown. Chaque élément de travail peut citer des sections d’une ou plusieurs sources, et les dates et la capacité sont vérifiées par rapport à l’équipe nommée.',
      /** The word between a title and the path that follows it, where there is one. */
      inWord: 'dans',
      items: [
        { title: 'Une page du plan que vous relisez dans votre navigateur web', path: '', body: 'Jalons, pistes, responsables et dates ajustés à vos personnes et à votre temps, avec un tableau de charge et un chemin critique, et une raison écrite pour chaque jalon. L’agent l’écrit sous review/plan-page.html dans votre espace de travail privé et la met à jour après chaque changement. Le plan validé dans votre dépôt ne contient que les identifiants et les pistes.' },
        { title: 'Le skill d’agent d’IA de l’ingénieur', path: '', body: 'Généré à partir de vos spécifications et commité dans votre dépôt. Un ingénieur démarre un élément de travail en le nommant, par exemple « Work on [work item ID] », et l’agent de codage lit d’abord la spécification et le contexte approuvé de cet élément.' },
        { title: 'Une spécification par élément de travail', path: '', body: 'La plus petite unité de travail qu’un ingénieur peut terminer et montrer, citant ses sections et vérifiée par rapport au plan à chaque pull request.' },
        { title: 'Un contexte approuvé par élément de travail', path: 'docs/context/', body: 'Le texte exact des sections citées et les décisions qui le fondent, approuvés par vous. La seule partie de vos documents qui atteint les agents des ingénieurs.' },
        { title: 'Un reçu de publication', path: 'docs/release/', body: 'Un petit fichier public qui nomme la publication approuvée, son état et son expiration.' },
        { title: 'Un rapport de seconde revue', path: '', body: 'Couverture, preuves, raisonnement et risque, avec vos décisions et les contrôles des corrections acceptées.' },
        { title: 'Des tickets GitHub', path: '', body: 'Un par élément de travail sous une sous-épopée par jalon, chacun disant à l’agent de l’ingénieur quoi lire.' },
        { title: 'Un tableau GitHub Projects', path: '', body: 'Unités de travail, pistes, dates et points de contrôle remplis.' },
      ],
    },
  },

  /** The sample page, /sample/. Same shape as en.ts. The excerpts, commands, paths and identifiers
   * are in src/lib/sample-excerpts.mjs and stay in English. */
  sample: {
    stepHelpAnchors: ['python-ou-git-est-absent', 'lagent-ne-trouve-pas-le-fichier-du-skill-ou-ne-le-suit-pas', 'lagent-ne-trouve-pas-le-fichier-du-skill-ou-ne-le-suit-pas', 'la-vérification-affiche-une-erreur'],
    title: 'Un projet exemple, carried-context development',
    description: 'Examinez un projet fictif d’approbation des notes de frais avant d’installer quoi que ce soit. Un document d’architecture d’environ 3 000 mots, porté jusqu’à un plan, des spécifications, un contexte approuvé, le skill des ingénieurs, des tickets et un tableau.',
    eyebrow: 'L’exemple',
    h1: 'Voyez comment le contexte de la vérité de référence traverse un projet exemple.',
    intro: [
      {
        before: 'Vous pouvez examiner ce ',
        link: 'projet fictif d’approbation des notes de frais',
        href: 'https://github.com/sct-will/carrydown-sample',
        after: ', planifié avec carrydown, avant d’installer quoi que ce soit. L’entreprise, l’équipe et les dates sont inventées. Dans l’exemple, les employés soumettent des notes de frais avec leurs justificatifs. L’approbation suit des plafonds de dépenses et la ligne hiérarchique, sans auto-approbation et avec des délégués pour les approbateurs absents. Le service envoie des notifications, conserve une piste d’audit non modifiable pendant sept ans et exporte chaque nuit les dépenses approuvées vers la finance.',
      },
      {
        before: 'Dans cet exemple, le contexte source de référence est un seul ',
        link: 'document d’architecture',
        href: 'https://github.com/sct-will/carrydown-sample/blob/main/ground-truth/architecture.md',
        after: ' d’environ 3 000 mots. Il contient les exigences, la conception, les règles de l’entreprise et leurs responsables, les constats des entretiens utilisateurs, les interfaces et les risques.',
      },
    ],
    install: 'Installer carrydown',
    installNote: 'Deux skills, une commande, puis vos propres documents de projet pour que votre agent crée le plan et les spécifications que vous relirez.',
    run: 'Lancer l’exemple avec votre agent de codage',
    runNote: 'Votre agent de codage utilise le skill des ingénieurs généré par carrydown, un dossier d’instructions qu’il lit, pour lire les spécifications approuvées et leur contexte approuvé, les sections sources citées approuvées pour les ingénieurs, puis propose un plan de réalisation avant d’écrire du code. Aucun compte GitHub ni jeton nécessaire.',
    callout: 'Les six artefacts ci-dessous sont de vraies sorties d’un agent d’IA pour le projet exemple.',
    newTab: 's’ouvre dans un nouvel onglet',
    notice: 'À remarquer',
    labels: {
      planPage: 'La page du plan, vue d’ensemble du projet',
      excerpt: 'Extrait',
      abridged: 'Extrait abrégé',
      board: 'L’image publiée du tableau',
    },
    boardAlt: 'La vue en tableau du projet exemple sur GitHub, groupée par unité de travail. Chaque groupe liste ses éléments de travail avec les colonnes Track, Complete by et Checkpoint.',
    /** The text alternative of the plan page capture. */
    planPageAlt: 'La page du plan de l’exemple : la vue d’ensemble du projet avec sa source, la date cible, le chemin critique et les cinq jalons avec leurs dates et leurs critères de passage.',
    tiles: [
      {
        key: 'plan',
        title: 'Voir la page du plan approuvée par le responsable',
        value: 'Vous relisez un calendrier ajusté à vos personnes et à votre temps : jalons, pistes, responsables et dates, avec une raison écrite pour chaque jalon.',
        what: 'Vous le relisez comme une page dans votre navigateur et demandez des changements dans la conversation. Le dépôt ne garde que les identifiants et les pistes.',
        note: 'Dans un vrai projet, les réponses sur l’équipe restent sur la machine du responsable. Cet exemple publie des réponses fictives.',
        notice: [
          'Chaque jalon a un critère de passage en une phrase, que le responsable peut exiger, et une démonstration commune de ce que montre chaque ingénieur.',
          'Une raison écrite pour chaque jalon. Le routage et la boîte de réception sont les deux moitiés d’une même capacité, donc ils partagent un jalon.',
          'Les personnes n’apparaissent que par identifiant et piste. Les noms complets, les compétences et les jours d’absence sont dans people.yaml, qu’un vrai projet garde privé.',
          'La page du plan renvoie au rapport de seconde revue que l’agent a rédigé après la planification, le document qui lui sert pour les corrections. Dans l’exemple, aucune correction n’a modifié une spécification publiée.',
        ],
      },
      {
        key: 'specification',
        title: 'Voir une spécification avec ses sources',
        value: 'Vous confiez à chaque ingénieur la plus petite unité de travail qu’il peut terminer et montrer, en citant les sections dont elle provient.',
        what: 'Une par élément de travail : sa raison d’être, le contrat, les critères d’acceptation et une place pour noter les décisions. Un script la vérifie par rapport au plan, puis à nouveau en intégration continue depuis un clone propre.',
        note: '',
        notice: [
          'Les références nomment les sections sources que cet élément respecte.',
          'Le contrat cite la règle de rappel et le critère d’acceptation en fait un test nommé. La même règle aux deux endroits.',
          'Dépend de WI-01 et débloque trois éléments : c’est ainsi que le travail lié se relie.',
        ],
      },
      {
        key: 'context',
        title: 'Voir le contexte approuvé qu’un agent lit en premier',
        value: 'Vous décidez exactement quel texte de vos documents atteint les agents des ingénieurs : les sections que cite chaque élément de travail, et rien d’autre.',
        what: 'Avec les décisions qui tranchent les conflits entre sources et l’usage permis du texte. Une vérification le contrôle avant que l’agent planifie.',
        note: '',
        notice: [
          'Seules les quatre sections que cite WI-03 sont là : les trois de son en-tête et la 6.2 de ses références. Rien d’autre du document.',
          'Un conflit et sa résolution. La finance demandait 2 jours, le document dit 3, et l’agent lit « use 3 » au lieu de deviner.',
          'L’usage permis du texte : le code et les tests, pas le texte des tickets.',
        ],
      },
      {
        key: 'skill',
        title: 'Voir le skill des ingénieurs généré',
        value: 'Vos ingénieurs démarrent un élément de travail en une phrase, grâce à un skill généré à partir de vos spécifications et commité dans votre dépôt.',
        what: 'Installé une fois. Avec « Work on WI-03 », l’agent de codage vérifie et lit le contexte approuvé et la spécification de cet élément avant de toucher au code.',
        note: '',
        notice: [
          'La vérification est la première commande de chaque élément de travail. L’agent ne lit le contexte approuvé que si elle passe.',
          'L’agent n’ouvre jamais le document source. Le contexte approuvé suffit pour l’élément.',
          'Si les entrées approuvées ont changé depuis la dernière vérification, l’agent les relit et réévalue son plan.',
        ],
      },
      {
        key: 'issues',
        title: 'Voir les tickets créés par l’agent',
        value: 'Vous suivez chaque élément de travail là où votre équipe travaille déjà, et chaque ticket dit à l’agent de l’ingénieur quoi lire.',
        what: 'Une épopée, cinq sous-épopées et neuf éléments de travail, chacun avec sa date cible, son point de contrôle et ses raisons d’être.',
        note: '',
        notice: [
          'La section « AI engineering notes » renvoie à la spécification et au skill, et dit quoi demander à votre agent.',
          'La ligne « Ground truth » nomme les mêmes sections que l’en-tête de la spécification : 3.4, 3.5 et 7.1.',
          '« Depends on WI-01 » renvoie au ticket que celui-ci attend.',
        ],
      },
      {
        key: 'project',
        title: 'Voir le projet GitHub',
        value: 'Vous pilotez le plan dans l’outil que votre équipe utilise déjà, avec les unités de travail, les pistes, les dates et les points de contrôle remplis.',
        what: 'Groupé par unité de travail. Chaque élément de travail renvoie à sa spécification, au skill des ingénieurs et aux sections qu’il cite.',
        note: '',
        notice: [
          'Sur l’image publiée, la table est groupée par unité de travail, avec ses dates, et la ligne du jalon se trouve avec ses éléments de travail.',
          'Track, Complete by et Checkpoint viennent du plan. Personne ne les a saisis.',
        ],
      },
    ],
    changeHeading: 'Les artefacts générés par l’agent sont mis à jour quand quelque chose change.',
    change: {
      title: 'Voir comment un changement de source met à jour le travail lié',
      value: 'Votre agent repère le travail qui peut être concerné et réunit les mises à jour proposées pour votre approbation. Vous décidez de ce qui change et de ce qui est publié.',
      what: 'Dans cet exemple, une nouvelle règle concernait le moteur de routage et la boîte de réception qui en dépend. L’agent a proposé des changements aux deux brouillons de spécification, et le responsable a relu et accepté les mises à jour ensemble.',
      aside: 'L’exemple est volontairement simple pour que vous puissiez suivre la règle source à travers les spécifications et les instructions pour les agents de codage. Les vrais projets peuvent comporter de nombreux documents, des règles qui se recoupent, des exceptions et des décisions de différents responsables.',
      notice: [
        'La boîte de réception ne cite pas la section 3.5 et a pourtant été mise à jour. Elle dépend du moteur de routage, et l’agent a suivi la dépendance.',
        'Trois autres éléments citent la section. L’agent les a lus, n’a trouvé aucun conflit et n’y a pas touché.',
        'Le responsable a accepté les deux brouillons en une seule revue. Même alors, rien n’est publié tant que les brouillons ne sont pas diffusés.',
        'L’agent de l’ingénieur a lu le contexte approuvé, pas le document. Son plan cite la section 3.5 et la règle de rappel tirées de ce contexte.',
      ],
      addedRule: 'règle ajoutée',
      items: [
        'Règle de contrat et critère d’acceptation ajoutés (reproduits)',
        'Critère d’acceptation ajouté (résumé, libellé non reproduit)',
      ],
      status: 'Exercice local enregistré · Brouillons acceptés en attente de la publication par le responsable du plan, l’approbation de ce que voient exactement les ingénieurs',
      agent: {
        heading: 'Ce que fait l’agent de l’ingénieur avec le contexte publié actuel',
        recorded: 'Enregistré le 28 novembre 2026 avec un agent de codage, à partir du contexte publié.',
        honesty: 'Les brouillons acceptés ci-dessus attendent la publication par le responsable du plan ; une fois publiés, le même chemin porte la nouvelle règle jusqu’à l’agent.',
      },
    },
    trial: {
      heading: 'Lancer l’exemple avec votre agent de codage',
      intro: 'Git, Python 3.9 ou plus récent, un agent de codage qui lit des fichiers et exécute des commandes, et un accès réseau pour la première vérification. Ni Node.js, ni compte GitHub, ni jeton.',
      lead: 'Rien à installer : votre agent lit le skill des ingénieurs dans l’exemple même. Cet essai exécute le skill que carrydown a généré pour les ingénieurs, pas les skills de planification et de publication du responsable du plan. La dernière ligne dit à l’agent de s’arrêter avant toute implémentation. L’exemple contient des artefacts de planification, pas de code applicatif ; le plan peut donc commencer par signaler que WI-01 n’est pas encore livré. C’est cohérent avec un essai réussi.',
      steps: [
        { label: 'Récupérer l’exemple', copyLabel: 'Copier la commande de clonage', expect: 'Git crée le dossier carrydown-sample et affiche :', help: 'Si Git est introuvable' },
        { label: 'Travailler dans ce dossier', copyLabel: 'Copier la commande du dossier', expect: 'Votre agent travaille dans carrydown-sample, le dossier créé par le clonage.', help: 'Si l’agent travaille dans un autre dossier' },
        { label: 'Indiquer à l’agent le skill des ingénieurs', copyLabel: 'Copier la phrase qui charge le skill', expect: 'L’agent lit le skill : ce qu’il doit lancer en premier et ce qu’il doit lire.', help: 'Si l’agent ne trouve pas le skill ou ne le suit pas' },
        { label: 'Dire ceci à l’agent', copyLabel: 'Copier la phrase à dire', expect: 'L’agent lance d’abord la vérification :', help: 'Si la vérification affiche une erreur ou ne démarre pas' },
      ],
      folderNote: 'Ouvrez le même dossier dans votre agent de codage comme dossier de travail.',
      copy: 'Copier',
      copied: 'Copié',
      copyOk: 'Copié dans le presse-papiers.',
      copyFail: 'Copie impossible. Sélectionnez le texte et copiez-le.',
      done: 'Quand cela a fonctionné',
      conditions: ['La vérification est passée.', 'L’agent a lu le contexte approuvé, pas les sources.', 'Le plan cite la section 3.5 et la règle de rappel.'],
      doneNote: 'Cité de l’exécution enregistrée le 28 novembre 2026 avec un agent de codage, qui a reçu exactement ces quatre étapes ; « … » marque une coupure. Les mots de votre agent seront différents.',
      next: 'Ensuite',
      nextRole: 'Sur le projet de votre équipe, le responsable du plan exécute carrydown et génère le skill des ingénieurs ; chaque ingénieur l’installe une fois.',
      nextInstall: 'Installer carrydown',
    },
  },

  diagram: {
    ariaLabel:
      'Le contexte de projet que vous fournissez, documents, décisions et plus tard un changement, alimente l’agent d’IA. Celui-ci génère pour votre équipe un plan de projet à relire et à approuver, une spécification pour chaque élément de travail, un tableau GitHub avec tickets et jalons où chaque ticket lie sa spécification et cite ses sources, et un agent skill propre au projet, installé une fois par chaque ingénieur qui utilise un agent de codage.',
    provideHeading: 'Contexte que vous fournissez',
    generatesHeading: 'L’agent d’IA génère pour l’équipe',
    documents: 'Documents',
    documentsNote: 'architecture, exigences, règles',
    decisions: 'Décisions',
    decisionsNote: 'personnes, affectation, échéances',
    later: 'Plus tard',
    changed: 'Quelque chose a changé',
    changedNote: 'document modifié, spécification fausse',
    agent: 'Agent d’IA',
    agentVerbs: ['lit, planifie, cite,', 'transmet, réconcilie'],
    plans: 'Planifie',
    plansTitle: 'Plan de projet à relire et approuver',
    plansNote: 'jalons, pistes, dates ajustées à vos équipes',
    writes: 'Écrit',
    writesTitle: 'Une spécification par élément',
    writesNote: 'toutes issues de la même vérité',
    opens: 'Ouvre',
    opensTitle: 'Tableau GitHub, tickets et jalons',
    opensNote: 'chaque ticket lie sa spécification et ses sources',
    generates: 'Génère',
    generatesTitle: 'Agent skill propre au projet',
    generatesNote: 'installé une fois par chaque ingénieur',
    engineers: ['Ingénieurs avec', 'agents de codage'],
  },
};
