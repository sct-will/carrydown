// Simplified Chinese strings. Same shape as en.ts, so the compiler flags a missing key. Brand names,
// the term "Carried-context development" and the quoted agent commands stay in English. A native
// speaker has not reviewed this translation yet, and every translated page says so.
import { en, type Strings } from './en';

export const zhCN: Strings = {
  lang: 'zh-CN',
  dir: 'ltr',
  label: '简体中文',

  site: {
    name: 'Carried-context development',
    skipLink: '跳到主要内容',
    homeLabel: 'Carried-context development，首页',
  },

  nav: {
    label: '主导航',
    definition: '定义',
    github: 'GitHub',
    docs: '文档',
    faq: 'FAQ',
    sample: '示例',
    accessibility: '无障碍声明',
    menu: '菜单',
    docsMenu: '文档菜单',
    docsNav: '文档',
    docsToc: '本页内容',
    codeRegion: '代码示例 {n}',
  },

  controls: {
    languageLabel: '语言',
  },

  search: {
    button: '搜索',
    title: '搜索本站',
    close: '关闭',
    unavailable: '搜索在已发布的网站上可用。开发预览中不可用。',
  },

  copyPage: {
    button: '复制页面',
    copied: '已复制',
    menu: '使用本页的更多方式',
    asMarkdown: '以 Markdown 复制页面',
    open: '打开 Markdown',
    source: '在 GitHub 上查看源文件',
    ok: '页面已以 Markdown 形式复制到剪贴板。',
    fail: '无法复制。请打开 Markdown，从那里复制。',
  },

  translation: {
    note: '本翻译尚待母语人士审校。以英文页面为准。',
    link: '阅读英文页面',
  },

  footer: {
    label: '页脚',
    copyright: en.footer.copyright,

    /** The footer's links to the enterprise security page and the troubleshooting page. */
    security: '安全',
    help: '获取帮助',
  },

  definition: {
    title: 'Carried-context development，定义',
    description:
      'Carried-context development 把团队商定的基准事实向下传递到计划、每一份规格、每一个 issue 和每个编码代理的指令中，并按章节引用，当基准事实变化时再次向下传递。',
    h1: 'Carried-context development',
    status: ['状态：开放方法', '版本 1.0', '2026年11月', 'Will Scott, PhD'],
    contents: '目录',
    sections: ['定义', '规则', '与规格驱动开发的区别', '参考实现', '如何引用', '更新日志'],
    definition:
      'Carried-context development 把团队商定的基准事实向下传递到计划、每一份规格、每一个 issue 和每个编码代理的指令中，并按章节引用，当基准事实变化时再次向下传递。',
    rules: [
      {
        title: '只有一个基准事实。',
        body: '团队商定的文档是唯一由人撰写的输入。下游的一切都由它们派生，下游的任何内容都不能凌驾于它们之上。',
      },
      {
        title: '贴合真实的人员和日期。',
        body: '计划围绕谁有空、能投入多少时间以及何时交付来制定。确定其一，另一个便可推导出来。',
      },
      {
        title: '每个工作项一份规格。',
        body: '工作项是工程师能够完成并演示的最小工作单元。每个工作项都有自己的规格。',
      },
      {
        title: '按章节引用。',
        body: '每份规格、每个 issue 和每条指令都会写明它出自基准事实的哪些章节。检查会从干净的克隆验证每一处引用。',
      },
      {
        title: '经过批准，而非自动生成。',
        body: '负责人、日期、范围和顺序由人来决定，哪些内容可以与谁共享、哪些内容可以发布也由人批准。没有同意，什么都不会发布。',
      },
      {
        title: '传递到代理。',
        body: '工程师的编码代理在规划任何一行代码之前，先阅读规格和所引用的章节。',
      },
      {
        title: '变化时再次传递。',
        body: '基准事实变化时，一次审阅就能找到受影响的工作，并保留工程师的修正。获批的更新会向下传递到每一项工作。',
      },
    ],
    differs:
      '当团队缺少共享的来源引用和经过审阅的更新流程时，规格可能会逐渐偏离。Carried-context development 结合了四点：每份规格都引用同一份商定基准事实中的章节，计划负责人针对整个项目一并审阅相互关联的规格，工程交接把获批的上下文交给每个编码代理，每项变更都通过获批的更新传递下去。上下文工程是近邻，它决定模型在一个步骤中看到什么；carried context 决定整个项目必须遵守什么。',
    compare: {
      aspect: '方面',
      specDriven: '规格驱动开发',
      carried: 'Carried-context development',
      rows: [
        ['规划单位', '由团队的工作流程决定', '整个项目'],
        ['传递的内容', '规格', '按章节引用的基准事实'],
        ['来源变化时', '取决于团队的更新流程', '一次审阅。保留工程师的修正'],
        ['谁来写规格', '由团队的工作流程决定', '由 AI 代理从基准事实派生，由计划负责人审阅'],
        ['规格之间的一致性', '取决于共享来源和审阅', '一并审阅，逐一检查引用'],
        ['谁来决定', '由团队决定', '计划负责人、工程师、利益相关方'],
      ],
    },
    reference: {
      body: 'carrydown，两个 Agent Skills 和一个生成的第三个，Apache 2.0，首次提交于2026年10月24日。',
      link: 'github.com/sct-will/carrydown',
    },
    cite: {
      heading: '如何引用',
      text: en.definition.cite.text,
      bibtex: en.definition.cite.bibtex,
    },
    changelog: '1.0，2026年11月。首次发布。',
    /** The two actions at the end of the page, before the footer. */
    next: {
      heading: '下一步',
      seeSample: '查看示例',
      install: '安装 carrydown',
    },
  },

  faq: {
    title: '常见问题，carried-context development',
    description:
      '关于 carried-context development 和 carrydown 的解答：它与规格驱动开发的区别、为什么它不是瀑布式、GitHub 上的工作如何与基准事实保持一致，以及 carrydown 不做什么。',
    h1: '常见问题',
    intro: '最常见问题的解答，并在有更多内容处链接到文档。',
    methodHeading: '关于 carried-context development',
    toolHeading: '关于 carrydown',
    anchorLabel: '此问题的链接',
    items: [
      {
        id: 'what-is-carried-context-development',
        group: 'method',
        q: '什么是 carried-context development？',
        a: 'Carried-context development 是一种智能体开发方法，把项目决策和上下文一直传递到每位工程师的编码代理，并帮助规格和编码代理在项目变化时保持一致。Carried-context development 把团队商定的基准事实向下传递到计划、每一份规格、每一个 issue 和每个编码代理的指令中，并按章节引用，当基准事实变化时再次向下传递。',
        more: { label: '在定义页面阅读定义和规则。', href: '/definition/' },
      },
      {
        id: 'spec-driven',
        group: 'method',
        q: 'Carried-context development 与传统的规格驱动开发有什么不同？',
        a: '当团队缺少共享的来源引用和经过审阅的更新流程时，规格可能会逐渐偏离。Carried-context development 在整个项目层面把两者结合起来。您的 AI 代理从同一个商定的基准事实派生每一份规格，并引用它所出自的章节。计划负责人在发布任何内容之前把相互关联的规格放在一起审阅，检查会从干净的克隆验证每一处引用。工程师的 skill 把每个工作项获批的上下文交给对应的编码代理。基准事实变化时，一次审阅就把获批的更新传递到每一份规格、每个 issue 和每个编码代理。',
        more: { label: '在定义页面查看并排对比。', href: '/definition/#differs' },
      },
      {
        id: 'rag',
        group: 'method',
        q: 'Carried-context development 与检索增强生成有什么不同？',
        a: '检索增强生成是在请求发出的那一刻，把模型自己找到的材料提供给模型。Carried-context development 则在规划阶段、经过人工审阅之后，记录一项工作必须遵循哪些已批准的来源章节，并为您提供一条以后修改它们的、经过审阅的途径。检索可以存在于某个实现之内，但它本身并不定义这些项目决策及其审阅。',
      },
      {
        id: 'prompts',
        group: 'method',
        q: '这不就是提示词吗？',
        a: '不是。检查器是代码，规格违反规则时，它会让持续集成失败。看板由脚本通过 GitHub 的应用程序编程接口构建。计划和规格是 Git 中的文件，您可以阅读、比较差异和审阅。提示词只是最小的一部分。',
      },
      {
        id: 'waterfall',
        group: 'method',
        q: 'Carried-context development 不就是瀑布式吗？',
        a: '不是。瀑布式把整个计划预先固定，并把变更视为计划的失败。在这里，计划、规格和 issue 都是 Git 中的文件，所以修改成本低，而且变更像代码一样经过审阅。工作单元按工作所需的时长进行，而不是固定长度的时间盒。每个里程碑以一次演示结束，由相关方决定通过或不通过，团队学到的东西回到基准事实并再次向下传递。您可以规划、构建一点、学习，并按项目需要随时更新计划。',
        more: { label: '在方法页面阅读变更如何向下传递。', href: '/docs/method/#项目变化时' },
      },
      {
        id: 'what-is-carrydown',
        group: 'carrydown',
        q: '什么是 carrydown？它与 carried-context development 有什么不同？',
        a: 'Carried-context development 是一种智能体开发方法。Carried-context development 把团队商定的基准事实向下传递到计划、每一份规格、每一个 issue 和每个编码代理的指令中，并按章节引用，当基准事实变化时再次向下传递。carrydown 是参考实现：你用一条命令一起安装的两个 Agent Skills，它为你的工程师生成的第三个，以及验证每一处引用的检查。它以 Apache 2.0 开源，可与任何支持 Agent Skills（代理加载的指令文件夹）的编码代理配合使用；设置指南列出了这些代理。',
        more: { label: '在文档中阅读它如何工作。', href: '/docs/#工作原理' },
      },
      {
        id: 'reconciled',
        group: 'carrydown',
        q: 'carrydown 如何让项目看板、issue、规格和工程师的 skill 与基准事实保持一致？',
        a: '您告诉代理什么变了。说“This changed: …”并描述变更，或交给它修订后的文档。代理把变更与您上次审阅的来源和当前工作比较，找出受影响的规格和 issue，保留仍然适用的工程师修正，并向您展示一次审阅，列出建议的更新和所有冲突。在您批准之前，什么都不会动。批准的更新随后经过与计划相同的发布流程：更新您选择的看板和 issue，不删除任何一项，并重新生成工程师的 skill。工程师更新自己的项目文件后，该工作项的下一次检查会报告已批准输入的任何变化，并指示编码代理重新评估其计划。正在进行的编码对话不会自动更新。',
        more: { label: '按照计划负责人指南中的步骤操作。', href: '/docs/plan-owner-guide/#项目发生变化时' },
      },
      {
        id: 'certify',
        group: 'carrydown',
        q: 'carrydown 能证明我的文档是正确的吗？',
        a: '不能。基准事实是团队商定的内容，代理把它当作既定事实。它增加的是审阅。它渲染每份文档，用提问帮助您审阅，并由第二轮审阅把完成的计划与其来源、约束和人员安排决定进行对照。如果文档是错的，计划也会以同样的方式出错，修正应该放在文档里，而不是计划里。',
      },
      {
        id: 'one-person',
        group: 'method',
        q: 'Carried-context development 适合一个人做的 spike 吗？',
        a: '不太适合。当多名工程师在商定的架构下共同承担数周的工作，而规格的偏离会真正耗费时间时，这个方法才划算。对于一个人做的 spike，计划、规格和看板的结构超出了工作的需要。它适合这样的团队：治理规则、工程标准和公司背景是基准事实的一部分，并且不止一名工程师在同一个架构上构建。当团队把工作交给编码代理，并且需要每一个代理都从同样的决定出发时，再使用它。',
      },
      {
        id: 'midway',
        group: 'carrydown',
        q: '可以用 carrydown 在项目进行到一半时引入 carried-context development 吗？',
        a: '目前不作为受支持的工作流。carrydown 支持创建新的项目计划，包括现有代码库的新阶段。它目前不提供接管现有 GitHub 看板及其进行中工作的转换流程。',
      },
      {
        id: 'governance',
        group: 'carrydown',
        q: 'carrydown 如何支持 AI 治理？',
        a: '治理规则、工程标准和公司背景与技术文档一起作为基准事实输入，格式可以是 Word、Markdown、纯文本，或从 PDF 和图片文件中经审阅的提取内容。计划记录每个来源的版本和优先级，每个工作项引用适用于它的章节，检查在您起草时验证这些引用，并在干净的克隆中再验证一次。生成的工程师 skill 把每个编码代理指向已批准的上下文，代理在规划代码之前会先读取适用的规则。您审阅草稿，并在看过预览和演练之后，准确批准共享什么、与谁共享、在哪里共享。计划、规格、来源版本和记录的决定都留在您的仓库中。自动检查和第二轮审阅记录证据和风险，而工作是否满足组织要求，仍由您的团队判断。',
        more: { label: '阅读 carrydown 如何支持 AI 治理。', href: '/docs/#carrydown-如何支持-ai-治理' },
      },
      {
        id: 'withhold',
        group: 'carrydown',
        q: '用 carrydown 能否让某些上下文不进入规格、工程师的 skill 和编码代理？',
        a: '可以。工程师及其编码代理只会看到每个工作项的已批准上下文：工作项引用的来源原文和背后的决定，而这些内容在发布前都由您批准。在渲染或复制任何内容之前，代理会先问一个问题：所有能读取这个仓库的人，是否都可以看到这些文档的全部内容和您的人员安排笔记？如果回答否，它会在您机器上的私有工作区起草，仓库只接收您批准的产出，绝不会收到受限的原件或其完整渲染。每次发布都会先向您展示预览，说明将共享什么、与谁共享、在哪里共享，并在写入之前进行一次演练。姓名、休假和投入比例保存在一个私有文件里，绝不会进入计划、规格或 skill。还有两个限制。能读取仓库的人都能读取每一份已批准的上下文，所以无法只让一位工程师看到某个章节而对另一位隐藏，部分读者不得查看的工作会作为受限项留在发布之外。而已经交付的文本无法收回。',
        more: { label: '在设置指南中阅读谁可以看到您的文档。', href: '/docs/setup/#添加文档之前谁可以查看它们' },
      },
      {
        id: 'watch',
        group: 'carrydown',
        q: 'carrydown 会监视我的文档吗？',
        a: '不会。carrydown 没有文件监视器，也从不自行读取您的文档系统。更新在您说明变更并提供修订材料时开始，在您批准审阅时结束。里程碑审阅也会提示计划负责人报告来源、需求或约束的变化。',
      },
      {
        id: 'agents',
        group: 'carrydown',
        q: 'carrydown 支持哪些编码代理？',
        a: '任何支持 Agent Skills、能够读写项目文件并运行命令的编码代理。工程师继续使用他们已有的代理。生成的 skill 是代理加载的一个指令文件夹，不包含任何凭据。设置指南列出了支持的代理和各自的安装步骤。',
        more: { label: '在设置指南中选择编码代理。', href: '/docs/setup/#选择编码代理' },
      },
      {
        id: 'tracker',
        group: 'carrydown',
        q: '可以使用 Jira 或其他跟踪工具吗？',
        a: '目前的跟踪工具是 GitHub。Jira、Azure Boards、GitLab 和 Linear 是向社区开放的邀请。无论哪种情况，计划、规格和工程师的 skill 都以普通文件的形式保存在您的仓库中。',
        more: { label: '在 GitHub 上阅读这份开放邀请。', href: 'https://github.com/sct-will/carrydown/issues/1' },
      },
      {
        id: 'cost',
        group: 'carrydown',
        q: '它在 AI 用量上花费多少？',
        a: '这里的成本指您的代理对模型的使用量，即 AI 模型读取和写入的文本。它独立于 GitHub 令牌。规划会读取文档，并为每个工作项写一份规格，因此成本随文档和工作项的数量增长，每次更新也会增加成本。更新会读取变更的材料、所有工作项的紧凑索引，以及它找到的候选项的完整规格，并且只重写需要修补的部分。代理在评估之前会报告该索引的大小。这些数字都是估算，范围广的规则变更仍可能需要大范围阅读。工程师开始一个工作项时，生成的 skill 只加载一份规格和被引用的章节，而不是整份文档。两个 skill 的描述保持简短，以便出现在每个会话的列表中。目前还没有实测的成本数据。',
      },
      {
        id: 'does-not',
        group: 'carrydown',
        q: 'carrydown 的边界在哪里？',
        a: 'carrydown 起草计划和规格，检查它们，并发布你批准的内容。决定留给人来做，应用代码也由人来写。',
        /** The literal text --apply is set in a monospace face wherever it appears. */
        list: [
          '它不编写应用程序代码。',
          '代理会为每一次对 GitHub 的写入先展示试运行，并在真正写入前询问你。你负责安装、回答访谈并批准；命令由代理运行。',
          '它从不删除 issue、标签、项目或仓库。',
          '更新比较脚本在你的机器上运行：脚本本身不使用网络、不使用令牌，也不调用模型。你的代理在阅读时仍会使用它的模型。',
          '更新会检查它能够观察到的工作，并报告无法观察到的部分。它不声称能找到每一个受影响的项目。',
          '进入工程仓库的，是你在发布时批准的内容。你的编码代理在你的会话中按其通常的数据处理方式读取你的文档，规划时和更新时都是如此。',
          '姓名、休假日和分配情况保存在私有文件中，绝不写入计划。',
          '如果你不再使用，仍然保留纯 Markdown 和普通的 GitHub issue。',
        ],
      },
      {
        id: 'license',
        group: 'carrydown',
        q: 'carrydown 采用什么许可证？',
        a: 'Apache 2.0，涵盖 skill、脚本和模板。仓库中有安全策略、更新日志，以及对企业常见安全问题的解答，每条解答都标注为已支持、有前提条件地支持或计划中。',
        more: { label: '在 GitHub 上打开仓库。', href: 'https://github.com/sct-will/carrydown' },
      },
      {
        id: 'help',
        group: 'carrydown',
        q: '谁在维护 carrydown，我在哪里获得帮助？',
        a: 'Will Scott, PhD 维护 carrydown 和本网站。遇到问题时，请先查看故障排除指南。如果其中没有涵盖你的问题，请在仓库中创建 issue。安全问题请按照仓库安全策略中的说明私下报告，不要发在公开的 issue 中。',
        more: { label: '故障排除', href: '/docs/troubleshooting/' },
      },
    ],
  },

  accessibility: {
    title: '无障碍声明',
    description: '本网站旨在让所有人都能使用。目标是达到 Web Content Accessibility Guidelines (WCAG) 2.2 的 AA 级。',
    h1: '无障碍声明',
    intro:
      '本网站旨在让所有人都能使用，包括使用屏幕阅读器、只用键盘、放大显示或减少动态效果的人。目标是达到 Web Content Accessibility Guidelines (WCAG) 2.2 的 AA 级。',
    doneHeading: '已完成的工作',
    done: [
      '文字和界面颜色已经过对比度检查。',
      '每个页面都可以只用键盘操作，有可见的焦点指示，并提供跳到主要内容的链接。',
      '图表由文字和矢量图形绘制，因此可以缩放，并为屏幕阅读器提供文字说明。',
      '首页上 93 秒的视频没有声音，也不会自动播放。它有暂停控件、包含屏幕上每一行文字的字幕轨道、供屏幕阅读器使用的描述轨道，以及随播放器一起朗读的文字摘要。',
      '当你的系统设置为减少动态效果时，动画和页面切换过渡都会关闭。链接和按钮上简短的颜色和下划线变化仍会保留，文档侧边栏箭头的转动也会保留。',
      '标题、地标区域和链接文字的写法，便于按顺序阅读，也便于脱离上下文阅读。',
      '网站在每次发布前用自动化工具检查，并由人工使用屏幕阅读器审阅。',
    ],
    notFinishedHeading: '尚未完成的工作',
    notFinished:
      '文档页面已翻译成网站支持的所有语言。与网站其他部分一样，这些译文目前尚未经过母语人士审校，以英文页面为准。文档由代码仓库中的 Markdown 生成，因此其中的图表和截图是带有文字说明的位图。视频的字幕和描述只有英文。',
    contactHeading: '告诉我们遇到的问题',
    contactBefore: '如果本网站的某些内容在使用辅助技术时难以使用，或者你需要其他形式的内容，请写信到 ',
    contactAfter: '。请说明是哪个页面以及发生了什么。你应该会在十个工作日内收到回复。',
    review: '本声明说明网站的意图和当前状态。网站变化时会重新审阅。最近一次审阅是2026年11月30日。',
  },

  home: {
    howItWorksAnchor: '工作原理',
    title: 'Carried context，为每个编码代理提供同一个基准事实',
    description:
      'Carried-context development 是一种智能体开发方法，把项目决策和上下文一直传递到每位工程师的编码代理，并帮助规格和编码代理在项目变化时保持一致。',
    h1: 'Carried-context development 为每个编码代理提供工作背后的决策和来源。',
    /** The part of the title set in amber, a styling choice a native reviewer may move or empty. */
    h1Emphasis: '决策和来源',
    definition:
      '你的 AI 代理根据你们商定的项目文档，创建一份相互关联的计划和各项规格。项目专用的 skill 会指示每个编码代理在规划代码之前，先读取它获批的规格和所引用的来源章节。',
    paragraph:
      'Carried-context development 是一种智能体开发方法。你的团队提供项目文档、需求，以及关于人员和截止日期的决策。你的 AI 代理以这些基准事实为依据，创建一份相互关联的计划、每个工作项的规格，以及链接各自规格并引用其背后文档章节的 GitHub issue。你的 AI 代理还会生成一个项目专用的 agent skill，把规格、工作背后的决策和所引用的章节传递给每位工程师的编码代理。文档发生变化时，你只需审阅一次更新。',
    buttons: {
      try: '安装 carrydown',
      sample: '查看示例',
    },
    /** A small line under the buttons. */
    license: '以 Apache 2.0 开源。',
    howHeading: '工作原理',
    /** The last sentence under How it works; the middle word is the link to the README section. */
    learnMore: '在文档中阅读它如何工作。',
    sideCarrydown:
      'carrydown 是开源实现：你安装的两个 Agent Skills，以及它为你的工程师生成的第三个。',
    sideParagraphs: [
      '项目发生变化时，你的代理会对受影响的工作提出更新，交由你批准。',
    ],
    values: [
      {
        eyebrow: '相互关联的计划',
        title: '项目决策在各份规格之间保持关联。',
        body: '你的代理依据同一批商定的文档和决策来构建计划和规格。依赖关系、共享接口和验收标准会一并审阅，找出缺口和冲突。检查会验证对来源的引用。',
      },
      {
        eyebrow: '工程交接',
        title: '决策和来源直达每个编码代理。',
        body: '为你的项目生成的 skill 会指示每位工程师的编码代理，在规划代码之前先读取获批的规格、引用的来源摘录和项目约定。每个 issue 都链接到它的规格，工程师也可以自己查看上下文。',
      },
      {
        eyebrow: '项目上下文保持同步',
        title: '项目变化时，让交接保持一致。',
        body: '当某个来源发生变化，或某份规格看起来有误时，告诉你用来做计划的代理。它会找出可能受影响的工作，并保留仍然适用的工程师修正。冲突如何解决由你决定，规格、issue 和编码代理上下文的更新也由你批准。',
      },
    ],
    carrydown: {
      heading: '试一试',
      intro:
        'carrydown 是 carried-context development 的开源参考实现：你安装的两个 Agent Skills，它为你的工程师生成的第三个，以及验证每一处引用的检查。它采用 Apache 2.0 许可，可与任何支持 Agent Skills（代理加载的指令文件夹）的编码代理配合使用；设置指南列出了这些代理。',
      tiles: [
        {
          step: '第 1 步',
          title: '看看基准事实的上下文如何贯穿一个示例项目。',
          body: '逐一介绍代理生成的内容，无需安装任何东西。',
          command: '',
          note: '',
          button: '查看示例',
        },
        {
          step: '第 2 步',
          title: '在你的项目上运行 carrydown。',
          body: '安装两个 carrydown skill，然后说',
          command: en.home.carrydown.tiles[1].command,
          note: '适用于新项目和现有代码库的新阶段。两个 skill，一条命令。本地规划不需要 GitHub 令牌；代理会开始访谈。',
          button: '安装 carrydown',
        },
      ],
      stepsHeading: '你的 AI 代理引导你在项目中运行 carrydown',
      steps: [
        {
          who: '计划负责人',
          what: '安装两个 carrydown skill，并启动计划。',
          say: en.home.carrydown.steps[0].say,
        },
        {
          who: '计划负责人',
          what: '审阅计划和规格，然后发布。',
          say: en.home.carrydown.steps[1].say,
        },
        {
          who: '每位工程师',
          what: '安装一次生成的 agent skill，并指明一个工作项。',
          say: en.home.carrydown.steps[2].say,
        },
        {
          who: '计划负责人',
          what: '报告某个来源有变化，或某份规格似乎有误。一次审阅之后，获批的更新向下传递。',
          say: en.home.carrydown.steps[3].say,
        },
      ],
      reviewNote: '利益相关方观看每个里程碑并决定通过与否；计划负责人让计划保持最新。人工审核是这一方法明确的一部分。',
      video: {
        eyebrow: '视频',
        caption: '以示意方式呈现 carrydown 的关键时刻。从三份文档到一份计划、第一项任务和一项已批准的变更，基于示例项目。',
        length: '93 秒。',
        name: 'Carried-context development，93 秒，无声',
        play: '播放视频，93 秒，无声',
        fullScreen: '全屏播放视频',
        summary: '这段视频无声，时长 93 秒，没有语音、音乐或声音。它以示意方式呈现 carrydown 的关键时刻，并非屏幕录像。一位计划负责人、一位名叫 Tamsin Hale 的工程师和另一位名叫 Idris Okoye 的工程师在同一个项目 Expense approvals 中使用编码代理。他们的代理把负责人的三份文档变成一份相互关联的计划、各项规格、GitHub issue 和一个为该项目生成的 skill。随后，每位工程师的编码代理都从任务背后的决定和规则开始工作。当一项需求变更时，负责人批准更新，Tamsin 的代理接收这项更新，同时保留她之前的决定。被保留的工程师决定“reminders at the start of the approver’s business day”只是示意：它不在示例项目中，视频在它两次出现时都标为示意。界面上的其余文字都来自示例项目。',
        captionsLabel: '英文字幕，屏幕上的文字',
        descriptionsLabel: '英文描述',
      },
    },
    /** The What you get section: the outputs, summarized from the README's list. */
    whatYouGet: {
      heading: '你会得到什么',
      intro:
        '你的 AI 代理用 carrydown 的 skill 生成这些产出。每个工作项都可以引用一个或多个来源的章节，日期和产能会对照指定的团队进行核对。',
      /** The word between a title and the path that follows it, where there is one. */
      inWord: '位于',
      items: [
        { title: '一份你在网页浏览器中审阅的计划页面', path: '', body: '里程碑、工作线、负责人和日期按你的人员和时间来安排，附带负荷表和关键路径，每个里程碑都写明理由。代理把它写成你私有工作区中的 review/plan-page.html，并在每次更改后刷新。提交到仓库的计划只包含 ID 和工作线。' },
        { title: '工程师的 AI 代理 skill', path: '', body: '由你的规格生成并提交到你的仓库。工程师通过点名来开始一个工作项，例如“Work on [work item ID]”，编码代理会先读取该工作项的规格和已批准的上下文。' },
        { title: '每个工作项一份规格', path: '', body: '工程师能够完成并展示的最小工作单元，引用其依据的章节，并在每次拉取请求时对照计划检查。' },
        { title: '每个工作项一份已批准的上下文', path: 'docs/context/', body: '工作项所引用章节的原文和背后的决策，由你批准。这是你的文档中唯一会到达工程师代理的部分。' },
        { title: '一份发布回执', path: 'docs/release/', body: '一个小的公开文件，写明已批准的发布、其状态和有效期。' },
        { title: '一份二次审阅报告', path: '', body: '覆盖范围、证据、推理和风险，加上你的决定以及对已接受修复的检查。' },
        { title: 'GitHub issue', path: '', body: '每个工作项一个，归在每个里程碑的子史诗之下，每个都告诉工程师的代理该读什么。' },
        { title: '一个 GitHub 项目看板', path: '', body: '工作单元、工作线、日期和检查点均已填好。' },
      ],
    },
  },

  /** The sample page, /sample/. Same shape as en.ts. The excerpts, commands, paths and identifiers
   * are in src/lib/sample-excerpts.mjs and stay in English. */
  sample: {
    stepHelpAnchors: ['缺少-python-或-git', '代理找不到或不遵循-skill-文件', '代理找不到或不遵循-skill-文件', '检查输出错误'],
    title: '示例项目，carried-context development',
    description: '无需安装任何东西，即可查看一个虚构的费用审批项目。一份约 3,000 词的架构文档，被传递到计划、规格、已批准上下文、工程师的 skill、issue 和看板中。',
    eyebrow: '示例',
    h1: '看看基准事实的上下文如何贯穿一个示例项目。',
    intro: [
      {
        before: '你可以在安装任何东西之前查看这个用 carrydown 规划的',
        link: '虚构的费用审批项目',
        href: 'https://github.com/sct-will/carrydown-sample',
        after: '。公司、团队和日期都是虚构的。在示例中，员工提交附有收据的费用报告。审批遵循支出限额和汇报关系，不允许自我审批，审批人不在时由代理人处理。服务会发送通知，保存七年不可修改的审计记录，并在每晚把已批准的费用导出给财务。',
      },
      {
        before: '在这个示例中，作为事实依据的来源上下文是一份约 3,000 词的',
        link: '架构文档',
        href: 'https://github.com/sct-will/carrydown-sample/blob/main/ground-truth/architecture.md',
        after: '。它包括需求、设计、公司规则及其负责人、用户调研发现、接口和风险。',
      },
    ],
    install: '安装 carrydown',
    installNote: '两个 skill，一条命令，然后提供你自己的项目文档，让代理生成供你审阅的计划和规格。',
    run: '用你的编码代理运行示例',
    runNote: '你的编码代理使用 carrydown 生成的工程师的 skill（代理读取的一个指令文件夹），读取已批准的规格及其已批准的上下文，即为工程师批准的引用来源章节，然后在编写代码之前提出实施计划。不需要 GitHub 账号或令牌。',
    callout: '下面的六个产物，都是 AI 代理为示例项目生成的真实输出。',
    newTab: '在新标签页中打开',
    notice: '值得注意',
    labels: {
      planPage: '计划页面，项目概览',
      excerpt: '摘录',
      abridged: '摘录，有删节',
      board: '看板发布的图片',
    },
    boardAlt: 'GitHub 上示例项目的表格视图，按工作单元分组。每组列出其工作项，带有 Track、Complete by 和 Checkpoint 列。',
    /** The text alternative of the plan page capture. */
    planPageAlt: '示例的计划页面：项目概览，包括来源、目标日期、关键路径以及五个里程碑及其日期和通过门槛。',
    tiles: [
      {
        key: 'plan',
        title: '查看负责人批准的计划页面',
        value: '让你审阅一份按你的人员和时间安排的进度：里程碑、工作线、负责人和日期，每个里程碑都写明理由。',
        what: '你在浏览器中以页面形式审阅它，并在对话中提出修改。仓库里只保存 ID 和工作线。',
        note: '在真实项目中，人员配置的回答留在负责人的电脑上。这个示例发布的是虚构的回答。',
        notice: [
          '每个里程碑都有一句话的通过门槛，负责人可以据此验收，还有一场合并演示，说明每位工程师展示什么。',
          '每个里程碑都有书面理由。路由和收件箱是同一项能力的两半，所以放在同一个里程碑。',
          '人员只以 ID 和工作线出现。全名、技能和休假在 people.yaml 中，真实项目会把这个文件保密。',
          '计划页面链接了代理在规划之后写的二次审阅报告，即它用于修复的记录。在这个示例中，没有任何修复改动已发布的规格。',
        ],
      },
      {
        key: 'specification',
        title: '查看一份带来源的规格',
        value: '让你交给每位工程师能完成并展示的最小工作，并引用它所依据的章节。',
        what: '每个工作项一份：为什么存在、契约、验收标准，以及记录决策的位置。一个脚本对照计划检查它，并在持续集成中从干净的克隆再次运行。',
        note: '',
        notice: [
          '引用部分写明这个工作项遵循的来源章节。',
          '契约引用了提醒规则，验收标准把它变成一个有名字的测试。同一条规则，两处一致。',
          '依赖 WI-01，并解除三个工作项的阻塞。相关工作就是这样连接起来的。',
        ],
      },
      {
        key: 'context',
        title: '查看代理最先读取的已批准上下文',
        value: '让你精确决定文档中的哪些文字会到达工程师的代理：每个工作项引用的章节，别无其他。',
        what: '附有解决来源之间冲突的决策，以及这些文字的用途。代理做计划之前，会先有一项检查来验证它。',
        note: '',
        notice: [
          '这里只有 WI-03 引用的四个章节：表头中的三个，以及参考资料中的 6.2。文档的其他内容都不在。',
          '一个冲突及其解决。财务要求 2 天，文档写的是 3 天，代理读到“use 3”，不必猜测。',
          '这些文字的用途：代码和测试，不用于 issue 文本。',
        ],
      },
      {
        key: 'skill',
        title: '查看生成的工程师的 skill',
        value: '让你的工程师用一句话开始一个工作项：一个由你的规格生成、提交在你仓库中的 skill。',
        what: '只需安装一次。说“Work on WI-03”，编码代理就会在动代码之前检查并读取该工作项的已批准上下文和规格。',
        note: '',
        notice: [
          '检查是每个工作项的第一条命令。只有检查通过，代理才读取已批准的上下文。',
          '代理从不打开来源文档。对该工作项来说，已批准的上下文已经完整。',
          '如果已批准的输入在上次检查后有变化，代理会重新读取，并重新评估它的计划。',
        ],
      },
      {
        key: 'issues',
        title: '查看代理创建的 issue',
        value: '让你在团队已经在用的地方跟踪每个工作项，每个 issue 都告诉工程师的代理该读什么。',
        what: '一个史诗、五个子史诗和九个工作项，每个都有目标日期、检查点和存在的理由。',
        note: '',
        notice: [
          '“AI engineering notes”一节链接规格和 skill，并说明该对代理说什么。',
          '“Ground truth”一行列出的章节与规格的表头相同：3.4、3.5 和 7.1。',
          '“Depends on WI-01”链接到这个 issue 所等待的 issue。',
        ],
      },
      {
        key: 'project',
        title: '查看 GitHub 项目',
        value: '让你在团队已经在用的工具里推进计划，工作单元、工作线、日期和检查点都已填好。',
        what: '按工作单元分组。每个工作项都链接到它的规格、工程师的 skill 以及它引用的章节。',
        note: '',
        notice: [
          '在公开的图片中，表格按工作单元分组并带有日期，里程碑那一行与它的工作项放在一起。',
          'Track、Complete by 和 Checkpoint 来自计划，没有人手动输入。',
        ],
      },
    ],
    changeHeading: '发生变化时，代理生成的产物会随之更新。',
    change: {
      title: '看一次来源变化如何更新相关工作',
      value: '你的代理找出可能受影响的工作，把提议的更新汇总起来交你批准。改什么、发布什么，由你决定。',
      what: '在这个示例中，一条新规则影响了路由引擎和依赖它的收件箱。代理对两份规格草稿都提出了修改，负责人一并审阅并接受了这些更新。',
      aside: '这个示例刻意保持简单，便于你把来源中的规则一路追踪到规格和给编码代理的指示。真实项目可能涉及许多文档、相互重叠的规则、例外以及不同负责人的决策。',
      notice: [
        '收件箱没有引用第 3.5 节，但仍然得到了更新。它依赖路由引擎，代理顺着这条依赖找到了它。',
        '另有三个工作项引用这个章节。代理读了它们，没有发现冲突，便保持原样。',
        '负责人在一次审阅中接受了两份草稿。即便如此，在草稿发布之前什么都不会发布。',
        '工程师的代理读取的是已批准上下文，而不是文档。它的计划从这份上下文中引用了第 3.5 节和提醒规则。',
      ],
      addedRule: '新增规则',
      items: [
        '新增契约规则和验收标准，列出原文',
        '新增验收标准，仅为摘要，未列出原文',
      ],
      status: '已记录的本地演练 · 已接受的草稿等待计划负责人发布，即批准工程师所见的确切内容',
      agent: {
        heading: '工程师的代理如何使用当前已发布的上下文',
        recorded: '2026 年 11 月 28 日用一个编码代理记录，基于已发布的上下文。',
        honesty: '上面已接受的草稿还在等待计划负责人发布；发布后，新规则会沿同一路径到达代理。',
      },
    },
    trial: {
      heading: '用你的编码代理运行示例',
      intro: '需要 Git、Python 3.9 或更高版本、一个能读取文件并运行命令的编码代理，以及首次检查所需的网络连接。不需要 Node.js、GitHub 账号或令牌。',
      lead: '无需安装：你的代理直接从示例中读取工程师的 skill。这次试运行使用的是 carrydown 为工程师生成的 skill，而不是计划负责人用于规划和发布的 skill。最后一行会让代理在开始任何实现之前停下来。示例中只有规划产物，没有应用代码，所以计划可能一开始就指出 WI-01 尚未落地。这与试运行成功并不矛盾。',
      steps: [
        { label: '获取示例', copyLabel: '复制克隆命令', expect: 'Git 创建 carrydown-sample 文件夹，并输出：', help: '如果找不到 Git' },
        { label: '在该文件夹中工作', copyLabel: '复制文件夹命令', expect: '你的代理在克隆创建的 carrydown-sample 文件夹中工作。', help: '如果代理在别的文件夹中工作' },
        { label: '让代理读取工程师的 skill', copyLabel: '复制加载 skill 的这句话', expect: '代理读取这个 skill：先运行什么、读取什么。', help: '如果代理找不到或不遵循这个 skill' },
        { label: '对代理说这句话', copyLabel: '复制要说的这句话', expect: '代理先运行检查：', help: '如果检查报错或无法启动' },
      ],
      folderNote: '在编码代理中把同一个文件夹作为工作文件夹打开。',
      copy: '复制',
      copied: '已复制',
      copyOk: '已复制到剪贴板。',
      copyFail: '无法复制。请选中文字后复制。',
      done: '成功时',
      conditions: ['检查通过。', '代理读取的是已批准上下文，而不是来源。', '计划引用了第 3.5 节和提醒规则。'],
      doneNote: '引自 2026 年 11 月 28 日用一个编码代理记录的运行，代理收到的正是这四个步骤；“…”表示删节。你的代理措辞会有所不同。',
      next: '下一步',
      nextRole: '在你团队的项目中，由计划负责人运行 carrydown 并生成工程师的 skill；每位工程师安装一次即可。',
      nextInstall: '安装 carrydown',
    },
  },

  diagram: {
    ariaLabel:
      '你提供的项目上下文，包括文档、决策以及之后的变更，输入 AI 代理。AI 代理为你的团队生成：供审阅和批准的项目计划、每个工作项的规格、带有 issue 和里程碑的 GitHub 看板（每个 issue 链接其规格并引用其来源），以及项目专用的 agent skill，由每位工程师安装一次，并配合编码代理使用。',
    provideHeading: '你提供的项目上下文',
    generatesHeading: 'AI 代理为团队生成',
    documents: '文档',
    documentsNote: '架构、需求、规则等',
    decisions: '决策',
    decisionsNote: '人员、分配、截止日期',
    later: '之后',
    changed: '有变化',
    changedNote: '文档变更，或规格有误',
    agent: 'AI 代理',
    agentVerbs: ['阅读、规划、引用、', '交接、对账'],
    plans: '规划',
    plansTitle: '供审阅和批准的项目计划',
    plansNote: '里程碑、工作线、贴合人员的日期',
    writes: '撰写',
    writesTitle: '每个工作项一份规格',
    writesNote: '全部出自同一个基准事实',
    opens: '创建',
    opensTitle: '带 issue 和里程碑的 GitHub 看板',
    opensNote: '每个 issue 链接规格并引用来源',
    generates: '生成',
    generatesTitle: '项目专用的 agent skill',
    generatesNote: '由每位工程师安装一次',
    engineers: ['使用编码代理的', '工程师'],
  },
};
