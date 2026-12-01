// Every string the pages use, in English. The other locale modules have the same shape: type them as
// `Strings` so the compiler flags a missing key. Brand names and the quoted agent commands stay in
// English in every locale.

export const en = {
  lang: 'en',
  dir: 'ltr',
  /** The name of the language in that language, for the language control. */
  label: 'English',

  site: {
    name: 'Carried-context development',
    skipLink: 'Skip to main content',
    homeLabel: 'Carried-context development, home',
  },

  nav: {
    label: 'Primary',
    definition: 'Definition',
    github: 'GitHub',
    docs: 'Docs',
    faq: 'FAQ',
    sample: 'Sample',
    accessibility: 'Accessibility statement',
    menu: 'Menu',
    /** The label of Starlight's docs sidebar button. It must differ from the site menu button. */
    docsMenu: 'Docs menu',
    /** The name of Starlight's docs sidebar navigation. It must differ from the site's own nav label. */
    docsNav: 'Documentation',
    /** The name of the docs pages' table of contents column, a complementary landmark. */
    docsToc: 'On this page',
    /** The name of a code block that scrolls sideways, which the code renderer makes a region.
     * {n} is its place among the page's code blocks, so each name is unique. */
    codeRegion: 'Code example {n}',
  },

  controls: {
    languageLabel: 'Language',
  },

  /** The site search: the header button, and the dialog it opens. Pagefind supplies the strings inside
   * the results list in the page's language. */
  search: {
    button: 'Search',
    title: 'Search this site',
    close: 'Close',
    unavailable: 'Search works on the published site. It is not available in the development preview.',
  },

  /** The Copy page control at the top of each docs page: the page as Markdown, to copy or to open, and
   * its source in the repository. */
  copyPage: {
    button: 'Copy page',
    copied: 'Copied',
    menu: 'More ways to use this page',
    asMarkdown: 'Copy page as Markdown',
    open: 'Open Markdown',
    source: 'View the source on GitHub',
    ok: 'Page copied to the clipboard as Markdown.',
    fail: 'Could not copy. Open the Markdown and copy it from there.',
  },

  /** Shown at the top of every translated page. The English locale never shows it. */
  translation: {
    note: 'This translation is pending review by a native speaker. The English page is the reference.',
    link: 'Read the English page',
  },

  footer: {
    label: 'Footer',
    copyright: '© 2026-present Will Scott, PhD. Carried-context development. carrydown is Apache 2.0.',

    /** The footer's links to the enterprise security page and the troubleshooting page. */
    security: 'Security',
    help: 'Get help',
  },

  definition: {
    title: 'Carried-context development, definition',
    description:
      'Carried-context development carries a team’s agreed ground truth down into the plan, every specification, every issue and every coding agent’s instructions, cited by section, and carries it down again when the ground truth changes.',
    h1: 'Carried-context development',
    status: ['Status: open method', 'Version 1.0', 'November 2026', 'Will Scott, PhD'],
    contents: 'Contents',
    sections: [
      'Definition',
      'The rules',
      'How it differs from spec-driven development',
      'Reference implementation',
      'How to cite',
      'Changelog',
    ],
    definition:
      'Carried-context development carries a team’s agreed ground truth down into the plan, every specification, every issue and every coding agent’s instructions, cited by section, and carries it down again when the ground truth changes.',
    rules: [
      {
        title: 'One ground truth.',
        body: 'The documents the team agreed are the only human-authored input. Everything downstream is derived from them, and nothing downstream outranks them.',
      },
      {
        title: 'Fitted to real people and dates.',
        body: 'The plan is built around who is available, how much of their time, and when it is due. Give one and the other is derived.',
      },
      {
        title: 'One specification per work item.',
        body: 'A work item is the smallest piece of work an engineer can finish and show. Each one has a specification of its own.',
      },
      {
        title: 'Cited by section.',
        body: 'Every specification, issue and instruction names the sections of the ground truth it came from. A check validates every citation, from a clean clone.',
      },
      {
        title: 'Approved, not generated.',
        body: 'A person decides owners, dates, scope and order, approves what may be shared and with whom, and approves what is published. Nothing posts without a yes.',
      },
      {
        title: 'Carried to the agent.',
        body: 'The engineer’s coding agent reads the specification and the cited sections before it plans a line of code.',
      },
      {
        title: 'Carried again on change.',
        body: 'When the ground truth changes, one review finds the work it touches and keeps the engineers’ corrections. The approved update carries down to every piece of work.',
      },
    ],
    differs:
      'Specifications can drift when teams lack shared source references and a reviewed update process. Carried-context development combines four things: every specification cites sections of the same agreed ground truth, the plan owner reviews the connected specifications together for the whole project, the engineering handoff gives each coding agent its approved context, and every change carries down through an approved update. Context engineering, a neighbor, decides what a model sees in one step; carried context decides what the whole project must obey.',
    compare: {
      aspect: 'Aspect',
      specDriven: 'Spec-driven development',
      carried: 'Carried-context development',
      rows: [
        ['Unit of planning', 'Set by the team’s workflow', 'The whole project'],
        ['What travels', 'The spec', 'The ground truth, cited by section'],
        ['When the sources change', 'Depends on the team’s update process', 'One review. Engineer corrections kept'],
        [
          'Who writes the spec',
          'Set by the team’s workflow',
          'Derived by the AI agent from the ground truth, reviewed by the plan owner',
        ],
        ['Consistency between specs', 'Depends on shared sources and review', 'Reviewed together, every citation checked'],
        ['Who decides', 'Set by the team', 'The plan owner, the engineers, the stakeholders'],
      ],
    },
    reference: {
      body: 'carrydown, two Agent Skills and a generated third, Apache 2.0, first commit 24 October 2026.',
      link: 'github.com/sct-will/carrydown',
    },
    cite: {
      heading: 'How to cite',
      text: 'Scott, W. (2026). Carried-context development, version 1.0. https://carriedcontext.dev/definition/',
      bibtex: `@misc{scott2026carriedcontext,
  author = {Scott, Will},
  title  = {Carried-context development},
  year   = {2026},
  note   = {Version 1.0. Reference implementation: carrydown},
  url    = {https://carriedcontext.dev/definition/}
}`,
    },
    changelog: '1.0, November 2026. First publication.',
    /** The two actions at the end of the page, before the footer. */
    next: {
      heading: 'Next',
      seeSample: 'See the sample',
      install: 'Install carrydown',
    },
  },

  faq: {
    title: 'Questions, carried-context development',
    description:
      'Answers about carried-context development and carrydown: how it differs from spec-driven development, why it is not waterfall, how the GitHub work stays reconciled with the ground truth, and what carrydown does not do.',
    h1: 'Questions',
    intro: 'Answers to the questions that come up most, with links into the docs where there is more.',
    methodHeading: 'About carried-context development',
    toolHeading: 'About carrydown',
    /** The accessible name of the link beside each question; the icon is its only visible sign. */
    anchorLabel: 'Link to this question',
    /** Each item has a stable id, the same in every language, so a link to a question holds across
     * translations. An optional `more` link under the answer leads into the docs or the repository: a
     * site path gets the locale prefix, an address is used as written. */
    items: [
      {
        id: 'what-is-carried-context-development',
        group: 'method',
        q: 'What is carried-context development?',
        a: 'Carried-context development is an approach to agentic development that carries project decisions and context all the way down to each engineer’s coding agent and helps keep specifications and coding agents aligned as the project changes. It carries a team’s agreed ground truth down into the plan, every specification, every issue and every coding agent’s instructions, cited by section, and carries it down again when the ground truth changes. Citations and human checkpoints keep every handoff traceable. Team constraints such as dates, capacity, skills and preferences shape the plan. People still decide the owners, scope and order.',
        more: { label: 'Read the definition and the rules on the definition page.', href: '/definition/' },
      },
      {
        id: 'spec-driven',
        group: 'method',
        q: 'How is carried-context development different from traditional spec-driven development?',
        a: 'Specifications can drift when teams lack shared source references and a reviewed update process. Carried-context development combines both for the whole project. Your AI agent derives every specification from the same agreed ground truth and cites the sections each one came from. The plan owner reviews the connected specifications together before anything is published, and a check validates every citation from a clean clone. The engineers’ skill gives each coding agent the approved context of its work item. When the ground truth changes, one review carries the approved update to every specification, issue and coding agent.',
        more: { label: 'See the side-by-side comparison on the definition page.', href: '/definition/#differs' },
      },
      {
        id: 'rag',
        group: 'method',
        q: 'How is carried-context development different from retrieval-augmented generation?',
        a: 'Retrieval-augmented generation supplies a model with material it finds at the moment of the request. Carried-context development records, during planning and after a human review, which approved source sections a piece of work must follow, and gives you a reviewed path for changing that later. Retrieval can live inside an implementation. It does not by itself define those project decisions or their review.',
      },
      {
        id: 'prompts',
        group: 'method',
        q: 'Isn’t this just prompts?',
        a: 'No. The checker is code, and it fails continuous integration when a spec breaks the rules. Scripts build the board through the GitHub application programming interface. The plan and the specs are files in Git that you can read, diff and review. The prompts are the smallest part.',
      },
      {
        id: 'waterfall',
        group: 'method',
        q: 'Isn’t carried-context development just waterfall?',
        a: 'No. Waterfall fixes the whole plan up front and treats a change as a failure of the plan. Here the plan, the specs and the issues are files in Git, so changing them is cheap and the change is reviewed like code. Work units take the length the work needs rather than fixed-length boxes. Each milestone ends with a demonstration that the stakeholders pass or fail, and what the team learns goes back into the ground truth and is carried down again. You can plan, build a little, learn and update the plan as often as the project needs.',
        more: { label: 'Read how a change is carried down in the method.', href: '/docs/method/#when-the-project-changes' },
      },
      {
        id: 'what-is-carrydown',
        group: 'carrydown',
        q: 'What is carrydown and how does it differ from carried-context development?',
        a: 'Carried-context development is an approach to agentic development. It carries a team’s agreed ground truth down into the plan, every specification, every issue and every coding agent’s instructions, cited by section, and carries it down again when the ground truth changes. carrydown is the reference implementation of that approach: two Agent Skills you install together with one command, a third it generates for your engineers, and the checks that validate every citation. It is open source under Apache 2.0 and works with any coding agent that supports Agent Skills, folders of instructions your agent loads; the setup guide lists them. You work with your agent to turn your documents, team availability and deadlines into a connected plan. The agent writes a spec for every work item and creates the GitHub issues and project board once you approve. Each issue links to its spec, which cites the source sections behind the work.',
        more: { label: 'Read how it works in the docs.', href: '/docs/#how-it-works' },
      },
      {
        id: 'reconciled',
        group: 'carrydown',
        q: 'How does carrydown keep the project board, the issues, the specs and the engineers’ skill reconciled with the ground truth?',
        a: 'You tell your agent what changed. Say “This changed: …” and describe the change or hand over the revised documents. The agent compares the change with the sources you last reviewed and with the current work, finds the specs and issues the change touches, keeps the engineers’ corrections that still fit, and shows you one review of the proposed updates and any conflicts. Nothing moves until you approve. The approved update then goes through the same release as the plan: it updates the board and the issues you choose, never deletes any of them, and regenerates the engineers’ skill. Once an engineer has updated their project files, the next check of that work item reports any changes to the approved inputs and directs the coding agent to reassess its plan. An ongoing coding conversation does not refresh automatically.',
        more: { label: 'Follow the steps in the plan owner guide.', href: '/docs/plan-owner-guide/#when-the-project-changes' },
      },
      {
        id: 'certify',
        group: 'carrydown',
        q: 'Does carrydown certify that my documents are right?',
        a: 'No. The ground truth is whatever your team agreed, and the agent takes it as given. What it adds is review. It renders each document, helps you review it with prompts, and a second-pass review challenges the finished plan against its sources, its constraints and its staffing choices. If a document is wrong, the plan is wrong in the same way, and the fix belongs in the document rather than in the plan.',
      },
      {
        id: 'one-person',
        group: 'method',
        q: 'Is carried-context development for a one-person spike?',
        a: 'Not really. The method pays off when several engineers share weeks of work under an agreed architecture and specs that drift apart cost real time. For a one-person spike the plan, the specs and the board are more structure than the work needs. It suits teams where governance rules, engineering standards and company context are part of the ground truth, and where more than one engineer builds on one architecture. Use it when a team hands work to coding agents and needs every one of them to start from the same decisions.',
      },
      {
        id: 'midway',
        group: 'carrydown',
        q: 'Can I adopt carried-context development midway through a project using carrydown?',
        a: 'Not as a supported workflow today. carrydown supports creating new project plans, including new phases of existing codebases. It does not currently provide a conversion process for adopting an existing GitHub board and its in-flight work.',
      },
      {
        id: 'governance',
        group: 'carrydown',
        q: 'How does carrydown support AI governance?',
        a: 'Governance rules, engineering standards and company context go in as ground truth beside the technical documents, in Word, Markdown, plain text or reviewed extractions from PDF and image files. The plan records each source’s version and precedence, every work item cites the sections that apply to it, and the checks validate those citations while you draft and again in a clean clone. The generated engineers’ skill points each coding agent at the approved context, so the agent reads the applicable rules before it plans code. You review the drafts and approve exactly what is shared, with whom and where, after a preview and a dry run, and the plan, the specs, the source versions and the recorded decisions stay in your repository. The automated checks and the second-pass review record evidence and risk, and your team still judges whether the work meets your organization’s requirements.',
        more: { label: 'Read how carrydown supports AI governance.', href: '/docs/#how-does-carrydown-support-ai-governance' },
      },
      {
        id: 'withhold',
        group: 'carrydown',
        q: 'With carrydown, can I keep some context out of the specs, the engineers’ skill and the coding agents?',
        a: 'Yes. The engineers and their coding agents only ever see the approved context of each work item: the exact source text the item cites and the decisions behind it, which you approve before anything is published. Before the agent renders or copies anything, it asks one question: can everyone who can read this repository see all of these documents and your staffing notes? On no, it drafts in a private workspace on your machine, and the repository receives only the outputs you approve, never a restricted original or its full rendering. Each release shows you a preview of what will be shared, with whom and where, and a dry run before anything is written. Names, days off and allocation stay in a private file and never reach the plan, a spec or the skill. Two limits remain. Everyone who can read the repository can read every approved context, so a section cannot be shown to one engineer and hidden from another, and work that some readers must not see stays out of the release as a restricted item. And text that has already been delivered cannot be recalled.',
        more: { label: 'Read who may see your documents, in the setup guide.', href: '/docs/setup/#before-you-add-documents-who-may-see-them' },
      },
      {
        id: 'watch',
        group: 'carrydown',
        q: 'Does carrydown watch my documents?',
        a: 'No. carrydown has no file watcher and never reads your document system on its own. An update starts when you say what changed and provide the revised material, and it ends when you approve the review. Milestone reviews also prompt the plan owner to report changes to sources, requirements or constraints.',
      },
      {
        id: 'agents',
        group: 'carrydown',
        q: 'Which coding agents does carrydown work with?',
        a: 'Any coding agent that supports Agent Skills and can read and edit project files and run commands. Your engineers keep the one they already use. The generated skill is a folder of instructions that their agent loads, and it holds no credential. The setup guide lists the supported agents and the install steps for each.',
        more: { label: 'Choose a coding agent in the setup guide.', href: '/docs/setup/#choose-a-coding-agent' },
      },
      {
        id: 'tracker',
        group: 'carrydown',
        q: 'Can I use Jira or another tracker?',
        a: 'GitHub is the tracker today. Jira, Azure Boards, GitLab and Linear are open invitations to the community. Either way, the plan, the specs and the engineers’ skill live in your repository as plain files.',
        more: { label: 'Read the open invitation on GitHub.', href: 'https://github.com/sct-will/carrydown/issues/1' },
      },
      {
        id: 'cost',
        group: 'carrydown',
        q: 'What does it cost in AI usage?',
        a: 'Cost here means your agent’s model usage, the text the AI model reads and writes. It is separate from the GitHub token. Planning reads the documents and writes one spec per work item, so its cost grows with the number of documents and work items, and each update adds to it. An update reads the changed material, a compact index of every work item and the full specs of the candidates it finds, and rewrites only what needs a patch. The agent reports the size of that index before it assesses. The figures are estimates, and a broad rule change can still need broad reading. When an engineer starts a work item, the generated skill loads one spec and its cited sections, not the whole document. The two skill descriptions stay short so they fit in every session’s listing. No measured cost figures exist yet.',
      },
      {
        id: 'does-not',
        group: 'carrydown',
        q: 'Where does carrydown stop?',
        a: 'carrydown drafts the plan and the specifications, checks them and publishes what you approve. The decisions stay with people, and so does the application code.',
        /** The literal text --apply is set in a monospace face wherever it appears. */
        list: [
          'It writes no application code.',
          'The agent shows you a dry run of every GitHub write and asks before the real one. You install, answer the interview and approve; the agent runs the commands.',
          'It never deletes issues, labels, projects or repositories.',
          'The update comparison scripts run on your machine: no network, no token and no model call of their own. Your agent’s reading still uses its model.',
          'An update checks the work it can observe and reports what it could not. It does not claim to find every affected item.',
          'What reaches the engineering repository is what you approve at release. Your coding agent reads your documents in your session, under its usual data handling, for planning as well as for updates.',
          'Names, days off and allocation stay in a private file, never in the plan.',
          'If you stop, you keep plain Markdown and ordinary GitHub issues.',
        ],
      },
      {
        id: 'license',
        group: 'carrydown',
        q: 'Which license does carrydown use?',
        a: 'Apache 2.0, for the skills, the scripts and the templates. The repository carries the security policy, the changelog and the answers to common enterprise security questions, each labeled supported, supported with prerequisites or planned.',
        more: { label: 'Open the repository on GitHub.', href: 'https://github.com/sct-will/carrydown' },
      },
      {
        id: 'help',
        group: 'carrydown',
        q: 'Who maintains carrydown, and where do I get help?',
        a: 'Will Scott, PhD maintains carrydown and this site. For a problem, start with the troubleshooting guide. If it does not cover yours, open an issue in the repository. Report a security problem privately, as the repository’s security policy describes, not in a public issue.',
        more: { label: 'Troubleshooting', href: '/docs/troubleshooting/' },
      },
    ],
  },

  accessibility: {
    title: 'Accessibility statement',
    description:
      'This site is meant to be usable by everyone. It aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.',
    h1: 'Accessibility statement',
    intro:
      'This site is meant to be usable by everyone, including people who use a screen reader, a keyboard alone, magnification, or reduced motion. It aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.',
    doneHeading: 'What has been done',
    done: [
      'Text and interface colors are checked for contrast.',
      'Every page works with a keyboard alone, with a visible focus indicator and a skip link to the main content.',
      'The diagram is drawn as text and vector shapes, so it scales and carries a written description for screen readers.',
      'The home page’s 93 second video is silent and never plays on its own. It has a pause control, a captions track with every line of text on screen, a descriptions track for screen readers, and a text summary announced with the player.',
      'Animations and page transitions turn off when your system is set to reduce motion. Brief color and underline changes on links and buttons remain, and so does the turn of a documentation sidebar arrow.',
      'Headings, landmarks and link text are written to be read in order and out of context.',
      'The site is checked with automated tools before each release and reviewed by hand with a screen reader.',
    ],
    notFinishedHeading: 'What is not finished',
    notFinished:
      'The documentation pages are translated into every language of the site. Like the rest of the site, the translations have not been reviewed by native speakers at this time, and the English page is the reference. The documentation pages are built from the repository’s Markdown, so their diagrams and screenshots are raster images with written descriptions. The video’s captions and descriptions are in English only.',
    contactHeading: 'Tell us about a problem',
    contactBefore:
      'If something on this site is hard to use with assistive technology, or you need the content in another form, write to ',
    contactAfter: '. Say which page and what happened. You should hear back within ten working days.',
    review:
      'This statement describes the site’s intent and its current state. It is reviewed when the site changes. Last reviewed 30 November 2026.',
  },

  home: {
    /** The heading of the docs index the intro's link opens: its id in this locale's translated page. */
    howItWorksAnchor: 'how-it-works',
    title: 'Carried context, one ground truth for every coding agent',
    description:
      'Carried-context development is an approach to agentic development that carries project decisions and context all the way down to each engineer’s coding agent and helps keep specifications and coding agents aligned as the project changes.',
    h1: 'Carried-context development gives each coding agent decisions and sources behind the work.',
    /** The part of the title set in amber. The title stays one string; this names which part of it is
     * emphasized. Empty leaves the title plain. */
    h1Emphasis: 'decisions and sources',
    definition:
      'Your AI agent creates a connected plan and specifications from your agreed project documents. A project-specific skill directs each coding agent to read its approved spec and cited source sections before planning code.',
    paragraph:
      'Carried-context development is an approach to agentic development. Your team provides the project documents, the requirements and the decisions about people and deadlines. Your AI agent uses this ground truth to create a connected plan, a spec for every work item, and GitHub issues that link each spec and cite the document sections behind it. Your AI agent also generates a project-specific agent skill that carries the spec, the decisions behind the work and the cited sections to each engineer’s coding agent. When a document changes, you review one update.',
    /** The hero's two actions. sample is the primary button, to the sample page; try is the text link
     * beside it, to the setup guide. The FAQ page uses try for its install button too. */
    buttons: {
      try: 'Install carrydown',
      sample: 'See the sample',
    },
    /** A small line under the hero's two actions. */
    license: 'Open source under Apache 2.0.',
    howHeading: 'How it works',
    /** The last sentence under How it works, the whole of it the link to the docs section. */
    learnMore: 'Read how it works in the docs.',
    /** The line after the definition in the hero's side column. It names the product. */
    sideCarrydown:
      'carrydown is the open source implementation: two Agent Skills you install, and a third it generates for your engineers.',
    sideParagraphs: [
      'When the project changes, your agent proposes updates to the affected work for your approval.',
    ],
    values: [
      {
        eyebrow: 'Connected plan',
        title: 'Project decisions stay connected across specifications.',
        body: 'Your agent builds the plan and specifications from the same agreed documents and decisions. Dependencies, shared interfaces and acceptance criteria are reviewed together for gaps and conflicts. Checks validate the source citations.',
      },
      {
        eyebrow: 'Engineering handoff',
        title: 'Decisions and sources reach each coding agent.',
        body: 'A skill generated for your project directs each engineer’s coding agent to read the approved specification, cited source excerpts and project conventions before planning code. Each issue links to its specification so engineers can inspect the context too.',
      },
      {
        eyebrow: 'Project context kept in sync',
        title: 'Keep the handoff aligned as the project changes.',
        body: 'Tell the agent you plan with when a source changes or a specification seems wrong. It identifies work that may be affected and keeps engineer corrections that still fit. You decide how conflicts are resolved and approve updates to the specifications, issues and coding-agent context.',
      },
    ],
    carrydown: {
      heading: 'Try it out',
      intro:
        'carrydown is the open source reference implementation of carried-context development: two Agent Skills you install, a third it generates for your engineers, and the checks that validate every citation. It is licensed under Apache 2.0 and works with any coding agent that supports Agent Skills, folders of instructions your agent loads; the setup guide lists them.',
      tiles: [
        {
          step: 'Step 1',
          title: 'See how ground truth context carries through a sample project.',
          body: 'A walkthrough of what the agent generated, nothing to install.',
          command: '',
          /** A line after the body and the command. Empty shows nothing. */
          note: '',
          button: 'See the sample',
        },
        {
          step: 'Step 2',
          title: 'Run carrydown on your project.',
          body: 'Install the two carrydown skills, then say',
          command: '“Set up a project plan from these documents.”',
          note: 'For new projects and new phases of existing codebases. Two skills, one command. Local planning needs no GitHub token; the agent begins the interview.',
          button: 'Install carrydown',
        },
      ],
      stepsHeading: 'Your AI agent guides you through running carrydown on your project',
      steps: [
        {
          who: 'Plan owner',
          what: 'Installs the two carrydown skills and starts the plan.',
          say: '“Set up a project plan from these documents.”',
        },
        {
          who: 'Plan owner',
          what: 'Reviews the plan and the specs, then publishes.',
          say: '“Put the plan on GitHub.”',
        },
        {
          who: 'Each engineer',
          what: 'Installs the generated agent skill once and names a work item.',
          say: '“Work on WI-03.”',
        },
        {
          who: 'Plan owner',
          what: 'Reports a changed source or a specification that seems wrong. One review, then the approved update carries down.',
          say: '“This changed: …”',
        },
      ],
      reviewNote: 'Stakeholders watch each milestone and decide pass or fail; the plan owner keeps the plan current. Human-in-the-loop review is explicitly part of the method.',
      /** The video beside the intro paragraph. The eyebrow is set in capitals by the stylesheet. The
       * video's own on-screen text and its two text tracks are English in every locale. */
      video: {
        eyebrow: 'The video',
        caption: 'An illustrative look at key moments in carrydown. From three documents to a plan, a first task and an approved change, on the sample project.',
        length: '93 seconds.',
        /** The video's accessible name. */
        name: 'Carried-context development, in 93 seconds, silent',
        play: 'Play the video, 93 seconds, silent',
        fullScreen: 'Play the video in full screen',
        /** Read after the name by a screen reader, never shown. */
        summary:
          'The video is silent and 93 seconds long, with no speech, music or sound. It illustrates key moments in carrydown and is not a screen recording. A plan owner, an engineer named Tamsin Hale and a second engineer named Idris Okoye use coding agents on one project, Expense approvals. Their agent turns the owner’s three documents into a connected plan, specifications, GitHub issues and a skill made for the project. Each engineer’s coding agent then starts from the decisions and rules behind the task. When a requirement changes, the owner approves the update, and Tamsin’s agent picks it up while her earlier decision stays. The kept engineer decision, “reminders at the start of the approver’s business day”, is illustrative: it is not in the sample project, and the video labels it illustrative both times it appears. All other interface text comes from the sample project.',
        captionsLabel: 'English captions, the text on screen',
        descriptionsLabel: 'English descriptions',
      },
    },
    /** The What you get section: the outputs, summarized from the README's list. */
    whatYouGet: {
      heading: 'What you get',
      intro:
        'Your AI agent generates these with the carrydown skills. Every work item can cite sections from one or more sources, with dates and capacity checked against the named team.',
      /** The word between a title and the path that follows it, where there is one. */
      inWord: 'in',
      items: [
        { title: 'A plan page you review in your web browser', path: '', body: 'Milestones, tracks, owners and dates fitted to your people and time, with a load table and a critical path, and a reason for every milestone. The agent writes it as review/plan-page.html in your private workspace and refreshes it after every change. The plan committed to your repository holds ids and tracks only.' },
        { title: 'The engineer’s AI agent skill', path: '', body: 'Generated from your specifications and committed in your repository. An engineer starts a work item by naming it, for example “Work on [work item ID]”, and the coding agent reads that item’s specification and approved context before it touches code.' },
        { title: 'One specification per work item', path: '', body: 'The smallest piece of work an engineer can finish and show, citing its sections and checked against the plan on every pull request.' },
        { title: 'One approved context per work item', path: 'docs/context/', body: 'The exact source text the item cites and the decisions behind it, approved by you. The only part of your documents that reaches the engineers’ agents.' },
        { title: 'A release receipt', path: 'docs/release/', body: 'A small public file naming the approved release, its state and its expiry.' },
        { title: 'A second-pass review report', path: '', body: 'Coverage, evidence, reasoning and risk, with your decisions and the checks on accepted repairs.' },
        { title: 'GitHub issues', path: '', body: 'One per work item under a sub-epic per milestone, each telling the engineer’s agent what to read.' },
        { title: 'A GitHub Project board', path: '', body: 'Work units, tracks, dates and checkpoints filled in.' },
      ],
    },
  },

  /** The sample page, /sample/: what the agent generated for the fictional expense approvals project,
   * one change followed through it, then the trial. Only the words around the excerpts are here. The
   * excerpts, the commands, the paths, the identifiers such as WI-03, the links and the check's output
   * are in src/lib/sample-excerpts.mjs and stay in English on every page. */
  sample: {
    /** The troubleshooting headings the four trial steps link, one per step: their ids in this locale's translated page. */
    stepHelpAnchors: ['python-or-git-is-missing', 'the-agent-does-not-find-or-follow-the-skill-file', 'the-agent-does-not-find-or-follow-the-skill-file', 'the-check-prints-an-error'],
    title: 'A sample project, carried-context development',
    description:
      'Inspect a fictional expense approvals project before installing anything. One architecture document of about 3,000 words carried into a plan, specifications, approved context, the engineers’ skill, issues and a board.',
    eyebrow: 'The sample',
    h1: 'See how ground truth context carries through a sample project.',
    /** The two paragraphs under the H1. The first is set as the lede. A paragraph is a string, or a
     * sentence with one link in it: the text before, the link's words and target, the text after. */
    intro: [
      {
        before: 'You can inspect this ',
        link: 'fictional expense-approvals project',
        href: 'https://github.com/sct-will/carrydown-sample',
        after: ', planned with carrydown, before installing anything. The company, team and dates are invented. In the sample, employees submit expense reports with receipts. Approval follows spending limits and reporting lines, with no self-approval and delegates for absent approvers. The service sends notifications, keeps an uneditable audit trail for seven years and exports approved expenses to finance each night.',
      },
      {
        before: 'In this example, the ground truth source context is one ',
        link: 'architecture document',
        href: 'https://github.com/sct-will/carrydown-sample/blob/main/ground-truth/architecture.md',
        after: ' of about 3,000 words. It includes requirements, design, company rules and their owners, user findings, interfaces and risks.',
      },
    ] as Array<string | { before: string; link: string; href: string; after: string }>,
    /** The panel beside the intro: the owner's install first, then the engineers' run at the end of the
     * page. Each action has one line saying what it gives and what it needs. */
    install: 'Install carrydown',
    installNote: 'Two skills, one command, then your own project documents to have your agent create the plan and specifications for you to review.',
    run: 'Run the sample with your coding agent',
    runNote: 'Your coding agent uses the engineers’ skill carrydown generated, a folder of instructions it reads, to read the approved specs and their approved context, the cited source sections approved for engineers, then proposes an implementation plan before writing code. No GitHub account or token needed.',
    /** The one line above the list, beside the generated mark. */
    callout: 'The six artifacts below are real output from an AI agent for the sample project.',
    /** Hidden text after each link that opens in a new tab, read by a screen reader. */
    newTab: 'opens in a new tab',
    /** The one sentence under the list of six. */
    /** The summary of the disclosure under each tile's text. */
    notice: 'What to notice',
    /** The visible label above each preview. Each tile names its label by key in sample-excerpts.mjs. */
    labels: {
      planPage: 'The plan page, project overview',
      excerpt: 'Excerpt',
      abridged: 'Excerpt, abridged',
      board: 'The board’s published image',
    },
    /** The text alternative of the board image. */
    boardAlt:
      'The sample project’s table view on GitHub, grouped by work unit. Each group lists its work items with Track, Complete by and Checkpoint columns.',
    /** The text alternative of the plan page capture. */
    planPageAlt: 'The sample’s plan page: the project overview with its source, the target date, the critical path and the five milestones with their dates and gates.',
    /** The six tiles, in the page's order. `key` matches a tile in sample-excerpts.mjs and is not
     * translated. The title is the link to the artifact on GitHub; `value` is the sentence in bold,
     * `what` the description under it, `note` a smaller note (empty means none), and `notice` the
     * numbered points of "What to notice". */
    tiles: [
      {
        key: 'plan',
        title: 'View the plan page the owner approved',
        value: 'Lets you review a schedule fitted to your people and your time: milestones, tracks, owners and dates, with a written reason for every milestone.',
        what: 'You review it as a page in your browser and ask for changes in the conversation. The repository keeps ids and tracks only.',
        note: 'In a real project the staffing answers stay on the owner’s machine. This sample publishes fictional ones.',
        notice: [
          'Each milestone has a one-sentence gate the owner can hold it to, and a joint demonstration of what each engineer shows.',
          'A written reason for every milestone. Routing and the inbox are two halves of one capability, so they share a milestone.',
          'People appear as ids and tracks only. Full names, skills and days off are in people.yaml, which a real project keeps private.',
          'The plan page links the second-pass review report the agent wrote after planning, the record it uses for repairs. In the sample, no repair changed a released specification.',
        ],
      },
      {
        key: 'specification',
        title: 'View a specification with its sources',
        value: 'Lets you hand each engineer the smallest piece of work they can finish and show, with the sections it comes from cited.',
        what: 'One per work item: why it exists, the contract, acceptance criteria and a place to record decisions. A script checks it against the plan, and runs again in continuous integration from a clean clone.',
        note: '',
        notice: [
          'The references name the source sections this item obeys.',
          'The contract quotes the reminder rule and the acceptance criterion turns it into a named test. Same rule, both places.',
          'Depends on WI-01 and unblocks three items: how related work connects.',
        ],
      },
      {
        key: 'context',
        title: 'View the approved context an agent reads first',
        value: 'Lets you decide exactly which text from your documents reaches the engineers’ agents: the sections each work item cites, and nothing else.',
        what: 'With the decisions that settle conflicts between sources and what the text may be used for. A check verifies it before the agent plans.',
        note: '',
        notice: [
          'Only the four sections WI-03 cites are here: the three in its header and 6.2 from its references. Nothing else from the document.',
          'A conflict and its settlement. Finance asked for 2 days, the document says 3, and the agent reads “use 3” instead of guessing.',
          'What the text may be used for: code and tests, not issue text.',
        ],
      },
      {
        key: 'skill',
        title: 'View the engineers’ skill that was generated',
        value: 'Enables your engineers to start a work item with one sentence: a skill generated from your specifications and committed in your repository.',
        what: 'Installed once. “Work on WI-03” makes the coding agent check and read that item’s approved context and specification before touching code.',
        note: '',
        notice: [
          'The check is the first command for every work item. Only when it passes does the agent read the approved context.',
          'The agent never opens the source document. The approved context is complete for the item.',
          'If the approved inputs changed since the last check, the agent reads them again and reassesses its plan.',
        ],
      },
      {
        key: 'issues',
        title: 'View the issues the agent created',
        value: 'Lets you track each work item where your team already works, with every issue telling the engineer’s agent what to read.',
        what: 'An epic, five sub-epics and nine work items, each with its target date, its checkpoint and the reasons it exists.',
        note: '',
        notice: [
          'The AI engineering notes link the specification and the skill, and say what to tell your agent.',
          'The ground truth line names the same sections as the specification’s header: 3.4, 3.5 and 7.1.',
          'Depends on WI-01 links the issue this one waits for.',
        ],
      },
      {
        key: 'project',
        title: 'View the GitHub project',
        value: 'Lets you run the plan in the tool your team already uses, with work units, tracks, dates and checkpoints filled in.',
        what: 'Grouped by work unit. Each work item links its specification, the engineers’ skill and the sections it cites.',
        note: '',
        notice: [
          'In the published image the table is grouped by work unit with its dates, and the milestone row sits with its work items.',
          'Track, complete-by and checkpoint come from the plan. Nobody typed them in.',
        ],
      },
    ],
    /** The heading above the change entry. */
    changeHeading: 'Agent generated artifacts are updated when changes occur.',
    /** The change entry: one change followed through the project, to the engineer's agent. */
    change: {
      title: 'See how one source change updates related work',
      value: 'Your agent identifies the work that may be affected and brings the proposed updates together for your approval. You decide what changes and what gets published.',
      what: 'In this example, a new rule affected the routing engine and its dependent inbox. The agent proposed changes to both draft specifications, and the owner reviewed and accepted the updates together.',
      /** The small italic aside under the text, before the disclosure. */
      aside: 'The example is deliberately simple so you can trace the source rule through the specifications and instructions for the coding agents. Real projects may involve many documents, overlapping rules, exceptions and decisions from different owners.',
      notice: [
        'The inbox does not cite section 3.5 and was updated anyway. It depends on the routing engine, and the agent followed the dependency.',
        'Three other items cite the section. The agent read them, found no conflict and left them alone.',
        'The owner accepted both drafts in one review. Even then nothing is published until the drafts are released.',
        'The engineer’s agent read the approved context, not the document. Its plan cites section 3.5 and the reminder rule from that context.',
      ],
      /** The label after the changed document's path in the preview. */
      addedRule: 'added rule',
      /** What changed in each work item, under its id and name. WI-04's change is described in the
       * record, not printed, so its line says it is a summary. */
      items: [
        'Added contract rule, added acceptance criterion (printed)',
        'Added acceptance criterion (summary; wording not printed)',
      ],
      /** The line under the preview. */
      status: 'Recorded local exercise · Accepted drafts awaiting the owner’s release, the approval of exactly what the engineers see',
      /** The last part of the preview: the engineer's agent acting on the released context, from the
       * recorded run, and the sentence that keeps the accepted drafts' stopping point honest. */
      agent: {
        heading: 'What the engineer’s agent does with the current released context',
        recorded: 'Recorded 28 November 2026 with one coding agent, from the released context.',
        honesty: 'The accepted drafts above await the owner’s release; once released, the same path carries the new rule to the agent.',
      },
    },
    /** The trial, a pine band at the end of the page: the one route the recorded run took. */
    trial: {
      heading: 'Run the sample with your coding agent',
      intro:
        'Git, Python 3.9 or later, a coding agent that reads files and runs commands, and network access for the first check. No Node.js, no GitHub account and no token.',
      lead: 'Nothing to install: your agent reads the engineers’ skill from the sample. It runs the skill carrydown generated for the engineers, not the owner’s planning and publishing skills. The last line tells the agent to stop before any implementation. The sample holds planning artifacts, not application code, so the plan may open by noting that WI-01 has not landed. That is consistent with a successful trial.',
      /** The four steps, in order. `copyLabel` is the accessible name of the step's Copy button and
       * names what it copies; `expect` is the result to look for; `help` is the link to the
       * troubleshooting entry for when it does not appear. The commands and the quoted output are in
       * sample-excerpts.mjs. */
      steps: [
        { label: 'Get the sample', copyLabel: 'Copy the clone command', expect: 'Git creates the carrydown-sample folder and prints:', help: 'If Git is not found' },
        { label: 'Work in that folder', copyLabel: 'Copy the folder command', expect: 'Your agent works in carrydown-sample, the folder the clone created.', help: 'If the agent works in another folder' },
        { label: 'Point the agent at the engineers’ skill', copyLabel: 'Copy the sentence that loads the skill', expect: 'The agent reads the skill: what to run first and what to read.', help: 'If the agent does not find or follow the skill' },
        { label: 'Say this to the agent', copyLabel: 'Copy the sentence to say', expect: 'The agent runs the check first:', help: 'If the check prints an error or does not start' },
      ],
      /** The note under step 2. */
      folderNote: 'Open the same folder in your coding agent as its working folder.',
      /** The visible text of every Copy button, and what it says for a moment after a copy. */
      copy: 'Copy',
      copied: 'Copied',
      /** Read out after a copy, or when the browser refuses it. */
      copyOk: 'Copied to the clipboard.',
      copyFail: 'Could not copy. Select the text and copy it.',
      /** The done state: the three conditions, each over its evidence from the recorded run. */
      done: 'When it worked',
      conditions: ['The check passed.', 'The agent read the approved context, not the sources.', 'The plan cites section 3.5 and the reminder rule.'],
      doneNote: 'Quoted from the recorded run of 28 November 2026 with one coding agent, given exactly these four steps; “…” marks a cut. Your agent’s wording will differ.',
      /** After the trial: the owner path, and the approved context the agent read. */
      next: 'Next',
      /** The one sentence above the Next button: whose step the install is, and the engineer's. */
      nextRole: 'On your team’s project, the plan owner runs carrydown and generates the engineers’ skill; each engineer installs it once.',
      nextInstall: 'Install carrydown',
      /** The link to the troubleshooting entry for the installer route. */
    },
  },

  /** Labels of the How it works diagram, in the wide drawing and in the stacked variant. */
  diagram: {
    ariaLabel:
      'Project context you provide, documents and decisions and later a change, feeds the AI agent, which generates for your team a project plan for review and approval, a spec for each work item, a GitHub board with issues and milestones where each issue links its spec and cites its sources, and a project-specific agent skill installed once by each engineer using a coding agent.',
    provideHeading: 'Project context you provide',
    generatesHeading: 'AI agent generates for your team',
    documents: 'Documents',
    documentsNote: 'architecture, requirements, rules, or other',
    decisions: 'Decisions',
    decisionsNote: 'people, allocation, deadlines',
    later: 'Later',
    changed: 'Something changed',
    changedNote: 'a changed document, or a wrong spec',
    agent: 'AI agent',
    agentVerbs: ['reads, plans, cites,', 'briefs, reconciles'],
    plans: 'Plans',
    plansTitle: 'Project plan for review and approval',
    plansNote: 'milestones, tracks, dates fitted to your people',
    writes: 'Writes',
    writesTitle: 'A spec for each work item',
    writesNote: 'all from the same ground truth',
    opens: 'Opens',
    opensTitle: 'GitHub board with issues and milestones',
    opensNote: 'each issue links its spec and cites its sources',
    generates: 'Generates',
    generatesTitle: 'Project-specific agent skill',
    generatesNote: 'installed once by each engineer',
    engineers: ['Engineers using', 'coding agents'],
  },
};

export type Strings = typeof en;

/** The not-found page's text. Starlight renders one not-found page, in English, at the site root. */
export const notFoundText = 'Page not found. Check the address, search the site, or use the links above.';
