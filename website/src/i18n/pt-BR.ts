// Brazilian Portuguese strings. Same shape as en.ts, so the compiler flags a missing key. Brand names,
// the term "Carried-context development" and the quoted agent commands stay in English. A native
// speaker has not reviewed this translation yet, and every translated page says so.
import { en, type Strings } from './en';

export const ptBR: Strings = {
  lang: 'pt-BR',
  dir: 'ltr',
  label: 'Português (Brasil)',

  site: {
    name: 'Carried-context development',
    skipLink: 'Ir para o conteúdo principal',
    homeLabel: 'Carried-context development, início',
  },

  nav: {
    label: 'Principal',
    definition: 'Definição',
    github: 'GitHub',
    docs: 'Docs',
    faq: 'FAQ',
    sample: 'Exemplo',
    accessibility: 'Declaração de acessibilidade',
    menu: 'Menu',
    docsMenu: 'Menu dos docs',
    docsNav: 'Documentação',
    docsToc: 'Nesta página',
    codeRegion: 'Exemplo de código {n}',
  },

  controls: {
    languageLabel: 'Idioma',
  },

  search: {
    button: 'Buscar',
    title: 'Buscar neste site',
    close: 'Fechar',
    unavailable: 'A busca funciona no site publicado. Ela não está disponível na prévia de desenvolvimento.',
  },

  copyPage: {
    button: 'Copiar página',
    copied: 'Copiado',
    menu: 'Mais formas de usar esta página',
    asMarkdown: 'Copiar a página como Markdown',
    open: 'Abrir o Markdown',
    source: 'Ver a fonte no GitHub',
    ok: 'Página copiada para a área de transferência como Markdown.',
    fail: 'Não foi possível copiar. Abra o Markdown e copie a partir dele.',
  },

  translation: {
    note: 'Esta tradução aguarda revisão de um falante nativo. A página em inglês é a referência.',
    link: 'Ler a página em inglês',
  },

  footer: {
    label: 'Rodapé',
    copyright: en.footer.copyright,

    /** The footer's links to the enterprise security page and the troubleshooting page. */
    security: 'Segurança',
    help: 'Obter ajuda',
  },

  definition: {
    title: 'Carried-context development, definição',
    description:
      'Carried-context development leva a verdade de referência acordada por uma equipe até o plano, cada especificação, cada issue e as instruções de cada agente de programação, citada por seção, e a leva de novo quando ela muda.',
    h1: 'Carried-context development',
    status: ['Status: método aberto', 'Versão 1.0', 'Novembro de 2026', 'Will Scott, PhD'],
    contents: 'Conteúdo',
    sections: [
      'Definição',
      'As regras',
      'Como difere do desenvolvimento orientado por especificações',
      'Implementação de referência',
      'Como citar',
      'Histórico de alterações',
    ],
    definition:
      'Carried-context development leva a verdade de referência acordada por uma equipe até o plano, cada especificação, cada issue e as instruções de cada agente de programação, citada por seção, e a leva de novo quando ela muda.',
    rules: [
      {
        title: 'Uma única verdade de referência.',
        body: 'Os documentos que a equipe acordou são a única entrada escrita por pessoas. Tudo o que vem depois é derivado deles, e nada posterior prevalece sobre eles.',
      },
      {
        title: 'Ajustado a pessoas e datas reais.',
        body: 'O plano é construído em torno de quem está disponível, de quanto tempo tem e de quando é o prazo. Defina um e o outro é derivado.',
      },
      {
        title: 'Uma especificação por item de trabalho.',
        body: 'Um item de trabalho é a menor parte do trabalho que um engenheiro consegue concluir e demonstrar. Cada um tem sua própria especificação.',
      },
      {
        title: 'Citado por seção.',
        body: 'Cada especificação, issue e instrução nomeia as seções da verdade de referência de onde veio. Uma verificação valida cada citação, a partir de um clone limpo.',
      },
      {
        title: 'Aprovado, não gerado.',
        body: 'Uma pessoa decide responsáveis, datas, escopo e ordem, aprova o que pode ser compartilhado e com quem, e aprova o que é publicado. Nada é postado sem um sim.',
      },
      {
        title: 'Levado até o agente.',
        body: 'O agente de programação do engenheiro lê a especificação e as seções citadas antes de planejar uma linha de código.',
      },
      {
        title: 'Levado de novo a cada mudança.',
        body: 'Quando a verdade de referência muda, uma única revisão encontra o trabalho afetado e mantém as correções dos engenheiros. A atualização aprovada desce até cada parte do trabalho.',
      },
    ],
    differs:
      'Especificações podem se afastar quando as equipes não têm referências de fontes compartilhadas nem um processo de atualização revisado. Carried-context development combina quatro coisas: cada especificação cita seções da mesma verdade de referência acordada, o responsável pelo plano revisa em conjunto as especificações conectadas do projeto inteiro, a passagem para a engenharia dá a cada agente de programação seu contexto aprovado, e cada mudança desce por meio de uma atualização aprovada. A engenharia de contexto, uma vizinha, decide o que um modelo vê em uma etapa; o contexto levado decide o que o projeto inteiro deve obedecer.',
    compare: {
      aspect: 'Aspecto',
      specDriven: 'Desenvolvimento orientado por especificações',
      carried: 'Carried-context development',
      rows: [
        ['Unidade de planejamento', 'Definido pelo fluxo de trabalho da equipe', 'O projeto inteiro'],
        ['O que viaja', 'A especificação', 'A verdade de referência, citada por seção'],
        [
          'Quando as fontes mudam',
          'Depende do processo de atualização da equipe',
          'Uma revisão. Correções dos engenheiros mantidas',
        ],
        [
          'Quem escreve a especificação',
          'Definido pelo fluxo de trabalho da equipe',
          'Derivada pelo agente de IA a partir da verdade de referência, revisada pelo responsável pelo plano',
        ],
        [
          'Consistência entre especificações',
          'Depende das fontes compartilhadas e da revisão',
          'Revisadas em conjunto, cada citação verificada',
        ],
        ['Quem decide', 'Definido pela equipe', 'O responsável pelo plano, os engenheiros, as partes interessadas'],
      ],
    },
    reference: {
      body: 'carrydown, dois Agent Skills e um terceiro gerado, Apache 2.0, primeiro commit em 24 de outubro de 2026.',
      link: 'github.com/sct-will/carrydown',
    },
    cite: {
      heading: 'Como citar',
      text: en.definition.cite.text,
      bibtex: en.definition.cite.bibtex,
    },
    changelog: '1.0, novembro de 2026. Primeira publicação.',
    /** The two actions at the end of the page, before the footer. */
    next: {
      heading: 'Próximo',
      seeSample: 'Ver o exemplo',
      install: 'Instalar o carrydown',
    },
  },

  faq: {
    title: 'Perguntas, carried-context development',
    description:
      'Respostas sobre carried-context development e carrydown: como difere do desenvolvimento orientado por especificações, por que não é cascata, como o trabalho no GitHub se mantém reconciliado com a verdade de referência e o que o carrydown não faz.',
    h1: 'Perguntas',
    intro: 'Respostas às perguntas mais frequentes, com links para a documentação onde há mais.',
    methodHeading: 'Sobre carried-context development',
    toolHeading: 'Sobre o carrydown',
    anchorLabel: 'Link para esta pergunta',
    items: [
      {
        id: 'what-is-carried-context-development',
        group: 'method',
        q: 'O que é carried-context development?',
        a: 'Carried-context development é uma abordagem de desenvolvimento com agentes que leva as decisões e o contexto do projeto até o agente de programação de cada engenheiro e ajuda a manter especificações e agentes de programação alinhados à medida que o projeto muda. Carried-context development leva a verdade de referência acordada por uma equipe até o plano, cada especificação, cada issue e as instruções de cada agente de programação, citada por seção, e a leva de novo quando ela muda.',
        more: { label: 'Ler a definição e as regras na página de definição.', href: '/definition/' },
      },
      {
        id: 'spec-driven',
        group: 'method',
        q: 'Em que carried-context development difere do desenvolvimento orientado por especificações tradicional?',
        a: 'Especificações podem se afastar quando as equipes não têm referências de fontes compartilhadas nem um processo de atualização revisado. Carried-context development combina as duas coisas para o projeto inteiro. Seu agente de IA deriva cada especificação da mesma verdade de referência acordada e cita as seções de onde ela veio. O responsável pelo plano revisa em conjunto as especificações conectadas antes de publicar qualquer coisa, e uma verificação valida cada citação a partir de um clone limpo. O skill dos engenheiros dá a cada agente de programação o contexto aprovado do seu item de trabalho. Quando a verdade de referência muda, uma única revisão leva a atualização aprovada a cada especificação, cada issue e cada agente de programação.',
        more: { label: 'Ver a comparação lado a lado na página de definição.', href: '/definition/#differs' },
      },
      {
        id: 'rag',
        group: 'method',
        q: 'Em que carried-context development difere da geração aumentada por recuperação?',
        a: 'A geração aumentada por recuperação fornece a um modelo o material que ele encontra no momento da solicitação. Carried-context development registra, durante o planejamento e após uma revisão humana, quais seções de origem aprovadas um trabalho deve seguir, e oferece a você um caminho revisado para alterá-las depois. A recuperação pode fazer parte de uma implementação. Sozinha, ela não define essas decisões do projeto nem a revisão delas.',
      },
      {
        id: 'prompts',
        group: 'method',
        q: 'Não são só prompts?',
        a: 'Não. O verificador é código, e ele faz a integração contínua falhar quando uma especificação quebra as regras. Scripts montam o quadro pela interface de programação de aplicações do GitHub. O plano e as especificações são arquivos no Git que você pode ler, comparar e revisar. Os prompts são a menor parte.',
      },
      {
        id: 'waterfall',
        group: 'method',
        q: 'Carried-context development não é só cascata?',
        a: 'Não. A cascata fixa o plano inteiro de antemão e trata uma mudança como falha do plano. Aqui o plano, as especificações e as issues são arquivos no Git, então mudá-los é barato e a mudança é revisada como código. As unidades de trabalho duram o que o trabalho precisa, não caixas de tamanho fixo. Cada marco termina com uma demonstração que as partes interessadas aprovam ou reprovam, e o que a equipe aprende volta para a verdade de referência e se propaga de novo. Você pode planejar, construir um pouco, aprender e atualizar o plano quantas vezes o projeto precisar.',
        more: { label: 'Ler no método como uma mudança se propaga.', href: '/docs/method/#quando-o-projeto-muda' },
      },
      {
        id: 'what-is-carrydown',
        group: 'carrydown',
        q: 'O que é o carrydown e em que ele difere de carried-context development?',
        a: 'Carried-context development é uma abordagem de desenvolvimento com agentes. Carried-context development leva a verdade de referência acordada por uma equipe até o plano, cada especificação, cada issue e as instruções de cada agente de programação, citada por seção, e a leva de novo quando ela muda. O carrydown é a implementação de referência: dois Agent Skills que você instala juntos com um único comando, um terceiro que ele gera para seus engenheiros e as verificações que validam cada citação. É de código aberto sob Apache 2.0 e funciona com qualquer agente de programação que suporte Agent Skills, pastas de instruções que seu agente carrega; o guia de configuração lista quais são.',
        more: { label: 'Ler na documentação como funciona.', href: '/docs/#como-funciona' },
      },
      {
        id: 'reconciled',
        group: 'carrydown',
        q: 'Como o carrydown mantém o quadro do projeto, as issues, as especificações e o skill dos engenheiros reconciliados com a verdade de referência?',
        a: 'Você diz ao seu agente o que mudou. Diga “This changed: …” e descreva a mudança ou entregue os documentos revisados. O agente compara a mudança com as fontes que você revisou por último e com o trabalho atual, encontra as especificações e as issues que a mudança atinge, mantém as correções dos engenheiros que ainda se encaixam e mostra a você uma única revisão das atualizações propostas e de qualquer conflito. Nada se move até você aprovar. A atualização aprovada passa então pela mesma publicação que o plano: atualiza o quadro e as issues que você escolher, não exclui nenhuma delas e regenera o skill dos engenheiros. Depois que um engenheiro atualiza os arquivos do projeto, a próxima verificação desse item de trabalho informa qualquer mudança nas entradas aprovadas e orienta o agente de programação a reavaliar seu plano. Uma conversa de programação em andamento não se atualiza automaticamente.',
        more: { label: 'Seguir os passos do guia do responsável pelo plano.', href: '/docs/plan-owner-guide/#quando-o-projeto-muda' },
      },
      {
        id: 'certify',
        group: 'carrydown',
        q: 'O carrydown certifica que meus documentos estão certos?',
        a: 'Não. A verdade de referência é o que a sua equipe acordou, e o agente a toma como dada. O que ele acrescenta é revisão. Ele renderiza cada documento, ajuda você a revisá-lo com perguntas, e uma segunda revisão confronta o plano pronto com suas fontes, suas restrições e suas escolhas de alocação. Se um documento está errado, o plano está errado do mesmo jeito, e a correção pertence ao documento, não ao plano.',
      },
      {
        id: 'one-person',
        group: 'method',
        q: 'Carried-context development serve para um spike de uma pessoa só?',
        a: 'Não muito. O método compensa quando vários engenheiros compartilham semanas de trabalho sob uma arquitetura acordada e especificações que se afastam custam tempo real. Para um spike de uma pessoa só, o plano, as especificações e o quadro são mais estrutura do que o trabalho precisa. Ele é adequado a equipes em que regras de governança, padrões de engenharia e contexto da empresa fazem parte da verdade de referência, e em que mais de um engenheiro constrói sobre uma mesma arquitetura. Use-o quando uma equipe entrega trabalho a agentes de programação e precisa que todos partam das mesmas decisões.',
      },
      {
        id: 'midway',
        group: 'carrydown',
        q: 'Posso adotar carried-context development com o carrydown no meio de um projeto em andamento?',
        a: 'Hoje não como fluxo de trabalho suportado. O carrydown permite criar novos planos de projeto, incluindo novas fases de bases de código existentes. Ele ainda não oferece um processo de conversão para adotar um quadro do GitHub existente e seu trabalho em andamento.',
      },
      {
        id: 'governance',
        group: 'carrydown',
        q: 'Como o carrydown apoia a governança de IA?',
        a: 'Regras de governança, padrões de engenharia e contexto da empresa entram como verdade de referência ao lado dos documentos técnicos, em Word, Markdown, texto simples ou extrações revisadas de arquivos PDF e de imagem. O plano registra a versão e a precedência de cada fonte, cada item de trabalho cita as seções que se aplicam a ele, e as verificações validam essas citações enquanto você redige e de novo em um clone limpo. O skill gerado dos engenheiros aponta cada agente de programação para o contexto aprovado, de modo que o agente lê as regras aplicáveis antes de planejar o código. Você revisa os rascunhos e aprova exatamente o que é compartilhado, com quem e onde, depois de uma prévia e de um ensaio, e o plano, as especificações, as versões das fontes e as decisões registradas ficam no seu repositório. As verificações automáticas e a segunda revisão registram evidências e riscos, e a sua equipe continua a julgar se o trabalho atende aos requisitos da sua organização.',
        more: { label: 'Ler como o carrydown apoia a governança de IA.', href: '/docs/#como-o-carrydown-apoia-a-governança-de-ia' },
      },
      {
        id: 'withhold',
        group: 'carrydown',
        q: 'Com o carrydown, posso manter certo contexto fora das especificações, do skill dos engenheiros e dos agentes de programação?',
        a: 'Sim. Os engenheiros e seus agentes de programação só veem o contexto aprovado de cada item de trabalho: o texto exato da fonte que o item cita e as decisões por trás dele, que você aprova antes de qualquer publicação. Antes de renderizar ou copiar qualquer coisa, o agente faz uma pergunta: todos que podem ler este repositório podem ver todos esses documentos e suas notas de alocação? Se a resposta for não, ele redige em um espaço de trabalho privado na sua máquina, e o repositório recebe só os resultados que você aprova, nunca um original restrito nem a sua renderização completa. Cada publicação mostra a você uma prévia do que será compartilhado, com quem e onde, e um ensaio antes de escrever qualquer coisa. Nomes, dias de folga e alocação ficam em um arquivo privado e nunca chegam ao plano, a uma especificação ou ao skill. Restam dois limites. Todos que podem ler o repositório podem ler cada contexto aprovado, então uma seção não pode ser mostrada a um engenheiro e escondida de outro, e o trabalho que alguns leitores não devem ver fica fora da publicação como item restrito. E um texto já entregue não pode ser recolhido.',
        more: { label: 'Ler quem pode ver seus documentos, no guia de configuração.', href: '/docs/setup/#antes-de-adicionar-documentos-quem-pode-vê-los' },
      },
      {
        id: 'watch',
        group: 'carrydown',
        q: 'O carrydown vigia meus documentos?',
        a: 'Não. O carrydown não tem observador de arquivos e nunca lê seu sistema de documentos por conta própria. Uma atualização começa quando você diz o que mudou e fornece o material revisado, e termina quando você aprova a revisão. As revisões de marco também levam o responsável pelo plano a informar mudanças em fontes, requisitos ou restrições.',
      },
      {
        id: 'agents',
        group: 'carrydown',
        q: 'Com quais agentes de programação o carrydown funciona?',
        a: 'Qualquer agente de programação que suporte Agent Skills e possa ler e editar os arquivos do projeto e executar comandos. Seus engenheiros continuam com o que já usam. O skill gerado é uma pasta de instruções que o agente deles carrega, e não contém nenhuma credencial. O guia de configuração lista os agentes suportados e os passos de instalação de cada um.',
        more: { label: 'Escolher um agente de programação no guia de configuração.', href: '/docs/setup/#escolha-um-agente-de-programação' },
      },
      {
        id: 'tracker',
        group: 'carrydown',
        q: 'Posso usar o Jira ou outro gerenciador de tarefas?',
        a: 'Hoje o gerenciador de tarefas é o GitHub. Jira, Azure Boards, GitLab e Linear são convites abertos à comunidade. De qualquer forma, o plano, as especificações e o skill dos engenheiros ficam no seu repositório como arquivos simples.',
        more: { label: 'Ler o convite aberto no GitHub.', href: 'https://github.com/sct-will/carrydown/issues/1' },
      },
      {
        id: 'cost',
        group: 'carrydown',
        q: 'Quanto custa em uso de IA?',
        a: 'Aqui, custo é o uso do modelo pelo seu agente, o texto que o modelo de IA lê e escreve. Ele é separado do token do GitHub. O planejamento lê os documentos e escreve uma especificação por item de trabalho, então o custo cresce com o número de documentos e itens, e cada atualização se soma a ele. Uma atualização lê o material alterado, um índice compacto de todos os itens de trabalho e as especificações completas dos candidatos que encontra, e reescreve só o que precisa de um ajuste. O agente informa o tamanho desse índice antes de avaliar. Os números são estimativas, e uma mudança ampla de regra ainda pode exigir uma leitura ampla. Quando um engenheiro começa um item de trabalho, o skill gerado carrega uma especificação e as seções citadas, não o documento inteiro. As descrições dos dois skills continuam curtas para caber na lista de cada sessão. Ainda não há números de custo medidos.',
      },
      {
        id: 'does-not',
        group: 'carrydown',
        q: 'Onde o carrydown para?',
        a: 'O carrydown redige o plano e as especificações, verifica tudo e publica o que você aprova. As decisões ficam com pessoas, e o código da aplicação também.',
        /** The literal text --apply is set in a monospace face wherever it appears. */
        list: [
          'Ele não escreve código de aplicação.',
          'O agente mostra um ensaio de cada escrita no GitHub e pergunta antes da real. Você instala, responde à entrevista e aprova; o agente executa os comandos.',
          'Ele nunca apaga issues, rótulos, projetos nem repositórios.',
          'Os scripts de comparação de atualização rodam na sua máquina: sem rede, sem token e sem chamada própria a modelo. A leitura do seu agente continua usando o modelo dele.',
          'Uma atualização verifica o trabalho que consegue observar e relata o que não conseguiu observar. Ela não afirma encontrar todos os itens afetados.',
          'O que chega ao repositório de engenharia é o que você aprova na publicação. Seu agente de programação lê seus documentos na sua sessão, sob o tratamento de dados habitual dele, tanto no planejamento quanto nas atualizações.',
          'Nomes, folgas e alocação ficam em um arquivo privado, nunca no plano.',
          'Se você parar, fica com Markdown simples e issues comuns do GitHub.',
        ],
      },
      {
        id: 'license',
        group: 'carrydown',
        q: 'Qual licença o carrydown usa?',
        a: 'Apache 2.0, para os skills, os scripts e os modelos. O repositório traz a política de segurança, o histórico de alterações e as respostas às perguntas de segurança comuns das empresas, cada uma marcada como suportada, suportada com pré-requisitos ou planejada.',
        more: { label: 'Abrir o repositório no GitHub.', href: 'https://github.com/sct-will/carrydown' },
      },
      {
        id: 'help',
        group: 'carrydown',
        q: 'Quem mantém o carrydown e onde consigo ajuda?',
        a: 'Will Scott, PhD mantém o carrydown e este site. Diante de um problema, comece pelo guia de solução de problemas. Se ele não cobrir o seu, abra uma issue no repositório. Relate um problema de segurança em particular, como descreve a política de segurança do repositório, e não em uma issue pública.',
        more: { label: 'Solução de problemas', href: '/docs/troubleshooting/' },
      },
    ],
  },

  accessibility: {
    title: 'Declaração de acessibilidade',
    description:
      'Este site foi feito para ser utilizável por todos. Ele busca atender às Web Content Accessibility Guidelines (WCAG) 2.2 no nível AA.',
    h1: 'Declaração de acessibilidade',
    intro:
      'Este site foi feito para ser utilizável por todos, inclusive por pessoas que usam leitor de tela, apenas o teclado, ampliação ou movimento reduzido. Ele busca atender às Web Content Accessibility Guidelines (WCAG) 2.2 no nível AA.',
    doneHeading: 'O que foi feito',
    done: [
      'As cores do texto e da interface são verificadas quanto ao contraste.',
      'Todas as páginas funcionam apenas com o teclado, com indicador de foco visível e um link para pular ao conteúdo principal.',
      'O diagrama é desenhado com texto e formas vetoriais, então ele escala e traz uma descrição escrita para leitores de tela.',
      'O vídeo de 93 segundos da página inicial é mudo e nunca começa sozinho. Ele tem um controle de pausa, uma faixa de legendas com cada linha de texto na tela, uma faixa de descrições para leitores de tela e um resumo em texto anunciado junto com o player.',
      'As animações e as transições entre páginas se desativam quando o seu sistema está configurado para reduzir o movimento. Continuam breves mudanças de cor e de sublinhado em links e botões, e também o giro de uma seta da barra lateral da documentação.',
      'Títulos, regiões e textos de links são escritos para serem lidos em ordem e fora de contexto.',
      'O site é verificado com ferramentas automáticas antes de cada versão e revisado à mão com um leitor de tela.',
    ],
    notFinishedHeading: 'O que não está concluído',
    notFinished:
      'As páginas de documentação estão traduzidas para todos os idiomas do site. Como o restante do site, essas traduções ainda não foram revisadas por falantes nativos, e a página em inglês é a referência. As páginas de documentação são geradas a partir do Markdown do repositório, então seus diagramas e capturas de tela são imagens rasterizadas com descrição escrita. As legendas e as descrições do vídeo estão apenas em inglês.',
    contactHeading: 'Conte-nos sobre um problema',
    contactBefore:
      'Se algo neste site for difícil de usar com tecnologia assistiva, ou se você precisar do conteúdo em outra forma, escreva para ',
    contactAfter: '. Diga qual página e o que aconteceu. Você deve receber uma resposta em até dez dias úteis.',
    review:
      'Esta declaração descreve a intenção do site e seu estado atual. Ela é revisada quando o site muda. Última revisão em 30 de novembro de 2026.',
  },

  home: {
    howItWorksAnchor: 'como-funciona',
    title: 'Carried context, uma verdade de referência para cada agente de programação',
    description:
      'Carried-context development é uma abordagem de desenvolvimento com agentes que leva as decisões e o contexto do projeto até o agente de programação de cada engenheiro e ajuda a manter especificações e agentes de programação alinhados à medida que o projeto muda.',
    h1: 'Carried-context development dá a cada agente de programação as decisões e fontes por trás do trabalho.',
    /** The part of the title set in amber, a styling choice a native reviewer may move or empty. */
    h1Emphasis: 'decisões e fontes',
    definition:
      'Seu agente de IA cria um plano conectado e as especificações a partir dos seus documentos de projeto acordados. Um skill específico do projeto orienta cada agente de programação a ler sua especificação aprovada e as seções citadas das fontes antes de planejar o código.',
    paragraph:
      'Carried-context development é uma abordagem de desenvolvimento com agentes. Sua equipe fornece os documentos do projeto, os requisitos e as decisões sobre pessoas e prazos. Seu agente de IA usa essa verdade de referência para criar um plano conectado, uma especificação para cada item de trabalho e issues do GitHub que ligam cada especificação e citam as seções de documentos por trás dela. Seu agente de IA também gera um agent skill específico do projeto que leva a especificação, as decisões por trás do trabalho e as seções citadas até o agente de programação de cada engenheiro. Quando um documento muda, você revisa uma única atualização.',
    buttons: {
      try: 'Instalar o carrydown',
      sample: 'Ver o exemplo',
    },
    /** A small line under the buttons. */
    license: 'Código aberto sob Apache 2.0.',
    howHeading: 'Como funciona',
    /** The last sentence under How it works; the middle word is the link to the README section. */
    learnMore: 'Ler na documentação como funciona.',
    sideCarrydown:
      'O carrydown é a implementação de código aberto: dois Agent Skills que você instala e um terceiro que ele gera para seus engenheiros.',
    sideParagraphs: [
      'Quando o projeto muda, seu agente propõe atualizações do trabalho afetado para a sua aprovação.',
    ],
    values: [
      {
        eyebrow: 'Plano conectado',
        title: 'As decisões do projeto continuam conectadas entre as especificações.',
        body: 'Seu agente monta o plano e as especificações a partir dos mesmos documentos e decisões acordados. Dependências, interfaces compartilhadas e critérios de aceitação são revisados em conjunto para achar lacunas e conflitos. Verificações validam as citações das fontes.',
      },
      {
        eyebrow: 'Passagem para a engenharia',
        title: 'Decisões e fontes chegam a cada agente de programação.',
        body: 'Um skill gerado para o seu projeto orienta o agente de programação de cada engenheiro a ler a especificação aprovada, os trechos citados das fontes e as convenções do projeto antes de planejar o código. Cada issue liga sua especificação, para que os engenheiros também possam inspecionar o contexto.',
      },
      {
        eyebrow: 'Contexto do projeto sempre em dia',
        title: 'Mantenha a passagem alinhada conforme o projeto muda.',
        body: 'Avise o agente com que você planeja quando uma fonte mudar ou uma especificação parecer errada. Ele identifica o trabalho que pode ser afetado e mantém as correções dos engenheiros que ainda servem. Você decide como os conflitos são resolvidos e aprova as atualizações das especificações, das issues e do contexto dos agentes de programação.',
      },
    ],
    carrydown: {
      heading: 'Experimente',
      intro:
        'O carrydown é a implementação de referência de código aberto de carried-context development: dois Agent Skills que você instala, um terceiro que ele gera para seus engenheiros e as verificações que validam cada citação. É licenciado sob Apache 2.0 e funciona com qualquer agente de programação que suporte Agent Skills, pastas de instruções que seu agente carrega; o guia de configuração lista quais são.',
      tiles: [
        {
          step: 'Passo 1',
          title: 'Veja como o contexto da verdade de referência percorre um projeto de exemplo.',
          body: 'Um passeio pelo que o agente gerou, sem instalar nada.',
          command: '',
          note: '',
          button: 'Ver o exemplo',
        },
        {
          step: 'Passo 2',
          title: 'Execute o carrydown no seu projeto.',
          body: 'Instale os dois skills do carrydown e então diga',
          command: en.home.carrydown.tiles[1].command,
          note: 'Para projetos novos e novas fases de bases de código existentes. Dois skills, um comando. O planejamento local não precisa de token do GitHub; o agente começa a entrevista.',
          button: 'Instalar o carrydown',
        },
      ],
      stepsHeading: 'Seu agente de IA orienta você ao usar o carrydown no seu projeto',
      steps: [
        {
          who: 'Responsável pelo plano',
          what: 'Instala os dois skills do carrydown e inicia o plano.',
          say: en.home.carrydown.steps[0].say,
        },
        {
          who: 'Responsável pelo plano',
          what: 'Revisa o plano e as especificações e depois publica.',
          say: en.home.carrydown.steps[1].say,
        },
        {
          who: 'Cada engenheiro',
          what: 'Instala uma vez o agent skill gerado e cita um item de trabalho.',
          say: en.home.carrydown.steps[2].say,
        },
        {
          who: 'Responsável pelo plano',
          what: 'Informa uma fonte alterada ou uma especificação que parece errada. Uma revisão, e a atualização aprovada se propaga.',
          say: en.home.carrydown.steps[3].say,
        },
      ],
      reviewNote: 'As partes interessadas assistem a cada marco e decidem se passou ou não; o responsável pelo plano mantém o plano atualizado. A revisão humana é explicitamente parte do método.',
      video: {
        eyebrow: 'O vídeo',
        caption: 'Um olhar ilustrativo sobre momentos-chave do carrydown. De três documentos a um plano, uma primeira tarefa e uma mudança aprovada, no projeto de exemplo.',
        length: '93 segundos.',
        name: 'Carried-context development, em 93 segundos, sem som',
        play: 'Reproduzir o vídeo, 93 segundos, sem som',
        fullScreen: 'Reproduzir o vídeo em tela cheia',
        summary: 'O vídeo é mudo e tem 93 segundos, sem fala, música ou som. Ele ilustra momentos-chave do carrydown e não é uma gravação de tela. Um responsável pelo plano, uma engenheira chamada Tamsin Hale e um segundo engenheiro chamado Idris Okoye usam agentes de programação em um mesmo projeto, Expense approvals. O agente deles transforma os três documentos do responsável em um plano conectado, especificações, issues do GitHub e um skill feito para o projeto. O agente de programação de cada engenheiro então parte das decisões e regras por trás da tarefa. Quando um requisito muda, o responsável aprova a atualização, e o agente de Tamsin a recebe enquanto a decisão anterior dela permanece. A decisão mantida da engenheira, “reminders at the start of the approver’s business day”, é ilustrativa: ela não está no projeto de exemplo, e o vídeo a marca como ilustrativa nas duas vezes em que aparece. Todo o restante do texto da interface vem do projeto de exemplo.',
        captionsLabel: 'Legendas em inglês, o texto na tela',
        descriptionsLabel: 'Descrições em inglês',
      },
    },
    /** The What you get section: the outputs, summarized from the README's list. */
    whatYouGet: {
      heading: 'O que você recebe',
      intro:
        'Seu agente de IA gera estes itens com os skills do carrydown. Cada item de trabalho pode citar seções de uma ou mais fontes, e as datas e a capacidade são verificadas contra a equipe nomeada.',
      /** The word between a title and the path that follows it, where there is one. */
      inWord: 'em',
      items: [
        { title: 'Uma página do plano que você revisa no seu navegador web', path: '', body: 'Marcos, trilhas, responsáveis e datas ajustados às suas pessoas e ao seu tempo, com uma tabela de carga e um caminho crítico, e uma razão escrita para cada marco. O agente a escreve como review/plan-page.html no seu espaço de trabalho privado e a atualiza após cada mudança. O plano confirmado no seu repositório contém apenas identificadores e trilhas.' },
        { title: 'O skill de agente de IA do engenheiro', path: '', body: 'Gerado a partir das suas especificações e commitado no seu repositório. Um engenheiro começa um item de trabalho nomeando-o, por exemplo “Work on [work item ID]”, e o agente de programação lê primeiro a especificação e o contexto aprovado desse item.' },
        { title: 'Uma especificação por item de trabalho', path: '', body: 'A menor parte do trabalho que um engenheiro consegue terminar e mostrar, citando suas seções e verificada contra o plano a cada pull request.' },
        { title: 'Um contexto aprovado por item de trabalho', path: 'docs/context/', body: 'O texto exato das seções que o item cita e as decisões por trás dele, aprovados por você. A única parte dos seus documentos que chega aos agentes dos engenheiros.' },
        { title: 'Um recibo de release', path: 'docs/release/', body: 'Um pequeno arquivo público que nomeia o release aprovado, seu estado e sua validade.' },
        { title: 'Um relatório de segunda revisão', path: '', body: 'Cobertura, evidências, raciocínio e risco, com suas decisões e as verificações dos reparos aceitos.' },
        { title: 'Issues do GitHub', path: '', body: 'Uma por item de trabalho sob um sub-épico por marco, cada uma dizendo ao agente do engenheiro o que ler.' },
        { title: 'Um quadro do GitHub Projects', path: '', body: 'Unidades de trabalho, trilhas, datas e pontos de verificação preenchidos.' },
      ],
    },
  },

  /** The sample page, /sample/. Same shape as en.ts. The excerpts, commands, paths and identifiers
   * are in src/lib/sample-excerpts.mjs and stay in English. */
  sample: {
    stepHelpAnchors: ['o-python-ou-o-git-está-ausente', 'o-agente-não-encontra-ou-não-segue-o-arquivo-da-skill', 'o-agente-não-encontra-ou-não-segue-o-arquivo-da-skill', 'a-verificação-exibe-um-erro'],
    title: 'Um projeto de exemplo, carried-context development',
    description: 'Examine um projeto fictício de aprovação de despesas antes de instalar qualquer coisa. Um documento de arquitetura de cerca de 3.000 palavras, levado a um plano, especificações, contexto aprovado, o skill dos engenheiros, issues e um quadro.',
    eyebrow: 'O exemplo',
    h1: 'Veja como o contexto da verdade de referência percorre um projeto de exemplo.',
    intro: [
      {
        before: 'Você pode examinar este ',
        link: 'projeto fictício de aprovação de despesas',
        href: 'https://github.com/sct-will/carrydown-sample',
        after: ', planejado com carrydown, antes de instalar qualquer coisa. A empresa, a equipe e as datas são inventadas. No exemplo, os funcionários enviam relatórios de despesas com recibos. A aprovação segue limites de gasto e linhas hierárquicas, sem autoaprovação e com delegados para aprovadores ausentes. O serviço envia notificações, mantém uma trilha de auditoria não editável por sete anos e exporta toda noite para o financeiro as despesas aprovadas.',
      },
      {
        before: 'Neste exemplo, o contexto de fonte de referência é um único ',
        link: 'documento de arquitetura',
        href: 'https://github.com/sct-will/carrydown-sample/blob/main/ground-truth/architecture.md',
        after: ' de cerca de 3.000 palavras. Ele inclui requisitos, design, regras da empresa e seus responsáveis, descobertas com usuários, interfaces e riscos.',
      },
    ],
    install: 'Instale o carrydown',
    installNote: 'Dois skills, um comando e depois os documentos do seu projeto para que o agente crie o plano e as especificações que você vai revisar.',
    run: 'Execute o exemplo com o seu agente de programação',
    runNote: 'Seu agente de codificação usa o skill dos engenheiros que o carrydown gerou, uma pasta de instruções que o agente lê, para ler as especificações aprovadas e o contexto aprovado delas, as seções citadas das fontes aprovadas para os engenheiros, e então propõe um plano de implementação antes de escrever código. Não precisa de conta do GitHub nem de token.',
    callout: 'Os seis artefatos abaixo são saída real de um agente de IA para o projeto de exemplo.',
    newTab: 'abre em uma nova aba',
    notice: 'O que observar',
    labels: {
      planPage: 'A página do plano, visão geral do projeto',
      excerpt: 'Trecho',
      abridged: 'Trecho abreviado',
      board: 'A imagem publicada do quadro',
    },
    boardAlt: 'A visualização em tabela do projeto de exemplo no GitHub, agrupada por unidade de trabalho. Cada grupo lista seus itens de trabalho com as colunas Track, Complete by e Checkpoint.',
    /** The text alternative of the plan page capture. */
    planPageAlt: 'A página do plano do exemplo: a visão geral do projeto com sua fonte, a data alvo, o caminho crítico e os cinco marcos com suas datas e critérios de passagem.',
    tiles: [
      {
        key: 'plan',
        title: 'Veja a página do plano que o responsável aprovou',
        value: 'Permite revisar um cronograma ajustado às suas pessoas e ao seu tempo: marcos, trilhas, responsáveis e datas, com uma razão escrita para cada marco.',
        what: 'Você o revisa como uma página no navegador e pede mudanças na conversa. O repositório guarda apenas identificadores e trilhas.',
        note: 'Num projeto real, as respostas sobre a equipe ficam na máquina do responsável. Este exemplo publica respostas fictícias.',
        notice: [
          'Cada marco tem um critério de passagem de uma frase, que o responsável pode cobrar, e uma demonstração conjunta do que cada engenheiro mostra.',
          'Uma razão escrita para cada marco. O roteamento e a caixa de entrada são duas metades de uma mesma capacidade, por isso dividem um marco.',
          'As pessoas aparecem só como identificadores e trilhas. Nomes completos, habilidades e folgas estão em people.yaml, que um projeto real mantém privado.',
          'A página do plano tem um link para o relatório de segunda revisão que o agente escreveu depois do planejamento, o registro que ele usa para os reparos. No exemplo, nenhum reparo alterou uma especificação publicada.',
        ],
      },
      {
        key: 'specification',
        title: 'Veja uma especificação com suas fontes',
        value: 'Permite entregar a cada engenheiro a menor parte do trabalho que ele consegue terminar e mostrar, citando as seções de onde ela vem.',
        what: 'Uma por item de trabalho: por que existe, o contrato, os critérios de aceitação e um lugar para registrar decisões. Um script a verifica contra o plano e roda de novo na integração contínua a partir de um clone limpo.',
        note: '',
        notice: [
          'As referências nomeiam as seções de origem que este item segue.',
          'O contrato cita a regra do lembrete e o critério de aceitação a transforma num teste com nome. A mesma regra nos dois lugares.',
          'Depende de WI-01 e desbloqueia três itens: é assim que o trabalho relacionado se conecta.',
        ],
      },
      {
        key: 'context',
        title: 'Veja o contexto aprovado que um agente lê primeiro',
        value: 'Permite decidir exatamente qual texto dos seus documentos chega aos agentes dos engenheiros: as seções que cada item de trabalho cita, e nada mais.',
        what: 'Com as decisões que resolvem conflitos entre fontes e o uso permitido do texto. Uma verificação o confere antes de o agente planejar.',
        note: '',
        notice: [
          'Só estão aqui as quatro seções que WI-03 cita: as três do cabeçalho e a 6.2 das referências. Nada mais do documento.',
          'Um conflito e sua resolução. O financeiro pediu 2 dias, o documento diz 3, e o agente lê “use 3” em vez de adivinhar.',
          'O uso permitido do texto: código e testes, não texto de issue.',
        ],
      },
      {
        key: 'skill',
        title: 'Veja o skill dos engenheiros que foi gerado',
        value: 'Permite que seus engenheiros comecem um item de trabalho com uma frase: um skill gerado a partir das suas especificações e commitado no seu repositório.',
        what: 'Instalado uma vez. “Work on WI-03” faz o agente de programação verificar e ler o contexto aprovado e a especificação desse item antes de mexer no código.',
        note: '',
        notice: [
          'A verificação é o primeiro comando de cada item de trabalho. Só quando ela passa o agente lê o contexto aprovado.',
          'O agente nunca abre o documento de origem. O contexto aprovado é completo para o item.',
          'Se as entradas aprovadas mudaram desde a última verificação, o agente as lê de novo e reavalia o plano.',
        ],
      },
      {
        key: 'issues',
        title: 'Veja as issues que o agente criou',
        value: 'Permite acompanhar cada item de trabalho onde sua equipe já trabalha, e cada issue diz ao agente do engenheiro o que ler.',
        what: 'Um épico, cinco sub-épicos e nove itens de trabalho, cada um com sua data-alvo, seu ponto de verificação e os motivos de existir.',
        note: '',
        notice: [
          'A seção “AI engineering notes” liga a especificação e o skill e diz o que pedir ao seu agente.',
          'A linha “Ground truth” nomeia as mesmas seções do cabeçalho da especificação: 3.4, 3.5 e 7.1.',
          '“Depends on WI-01” liga a issue pela qual esta espera.',
        ],
      },
      {
        key: 'project',
        title: 'Veja o projeto no GitHub',
        value: 'Permite tocar o plano na ferramenta que sua equipe já usa, com unidades de trabalho, trilhas, datas e pontos de verificação preenchidos.',
        what: 'Agrupado por unidade de trabalho. Cada item de trabalho liga sua especificação, o skill dos engenheiros e as seções que cita.',
        note: '',
        notice: [
          'Na imagem publicada, a tabela está agrupada por unidade de trabalho, com suas datas, e a linha do marco fica junto dos seus itens de trabalho.',
          'Track, Complete by e Checkpoint vêm do plano. Ninguém os digitou.',
        ],
      },
    ],
    changeHeading: 'Os artefatos gerados pelo agente são atualizados quando algo muda.',
    change: {
      title: 'Veja como uma mudança na fonte atualiza o trabalho relacionado',
      value: 'Seu agente identifica o trabalho que pode ser afetado e reúne as atualizações propostas para sua aprovação. Você decide o que muda e o que é publicado.',
      what: 'Neste exemplo, uma regra nova afetou o motor de roteamento e a caixa de entrada que depende dele. O agente propôs mudanças nos dois rascunhos de especificação, e o responsável revisou e aceitou as atualizações juntas.',
      aside: 'O exemplo é deliberadamente simples para que você possa seguir a regra da fonte pelas especificações e pelas instruções para os agentes de programação. Projetos reais podem envolver muitos documentos, regras que se sobrepõem, exceções e decisões de diferentes responsáveis.',
      notice: [
        'A caixa de entrada não cita a seção 3.5 e mesmo assim foi atualizada. Ela depende do motor de roteamento, e o agente seguiu a dependência.',
        'Três outros itens citam a seção. O agente os leu, não achou conflito e os deixou como estavam.',
        'O responsável aceitou os dois rascunhos numa única revisão. Mesmo assim, nada é publicado até os rascunhos serem liberados.',
        'O agente do engenheiro leu o contexto aprovado, não o documento. Seu plano cita a seção 3.5 e a regra do lembrete desse contexto.',
      ],
      addedRule: 'regra adicionada',
      items: [
        'Regra de contrato e critério de aceitação adicionados (reproduzidos)',
        'Critério de aceitação adicionado (resumo, texto não reproduzido)',
      ],
      status: 'Exercício local registrado · Rascunhos aceitos aguardando o release do responsável pelo plano, a aprovação exata do que os engenheiros veem',
      agent: {
        heading: 'O que o agente do engenheiro faz com o contexto do release atual',
        recorded: 'Registrado em 28 de novembro de 2026 com um agente de programação, a partir do contexto publicado.',
        honesty: 'Os rascunhos aceitos acima aguardam o release do responsável pelo plano; depois do release, o mesmo caminho leva a regra nova até o agente.',
      },
    },
    trial: {
      heading: 'Execute o exemplo com o seu agente de programação',
      intro: 'Git, Python 3.9 ou mais recente, um agente de programação que lê arquivos e executa comandos, e acesso à rede para a primeira verificação. Sem Node.js, sem conta no GitHub e sem token.',
      lead: 'Nada a instalar: seu agente lê o skill dos engenheiros no próprio exemplo. O teste executa o skill que o carrydown gerou para os engenheiros, não os skills de planejamento e publicação do responsável pelo plano. A última linha diz ao agente para parar antes de qualquer implementação. O exemplo contém artefatos de planejamento, não código de aplicação, então o plano pode começar observando que WI-01 ainda não foi entregue. Isso é coerente com um teste bem-sucedido.',
      steps: [
        { label: 'Pegue o exemplo', copyLabel: 'Copiar o comando de clonagem', expect: 'O Git cria a pasta carrydown-sample e imprime:', help: 'Se o Git não for encontrado' },
        { label: 'Trabalhe nessa pasta', copyLabel: 'Copiar o comando da pasta', expect: 'Seu agente trabalha em carrydown-sample, a pasta que a clonagem criou.', help: 'Se o agente trabalhar em outra pasta' },
        { label: 'Aponte o agente para o skill dos engenheiros', copyLabel: 'Copiar a frase que carrega o skill', expect: 'O agente lê o skill: o que executar primeiro e o que ler.', help: 'Se o agente não encontrar o skill ou não o seguir' },
        { label: 'Diga isto ao agente', copyLabel: 'Copiar a frase a dizer', expect: 'O agente executa primeiro a verificação:', help: 'Se a verificação mostrar um erro ou não iniciar' },
      ],
      folderNote: 'Abra a mesma pasta no seu agente de programação como pasta de trabalho.',
      copy: 'Copiar',
      copied: 'Copiado',
      copyOk: 'Copiado para a área de transferência.',
      copyFail: 'Não foi possível copiar. Selecione o texto e copie.',
      done: 'Quando funcionou',
      conditions: ['A verificação passou.', 'O agente leu o contexto aprovado, não as fontes.', 'O plano cita a seção 3.5 e a regra do lembrete.'],
      doneNote: 'Citado da execução registrada em 28 de novembro de 2026 com um agente de programação, que recebeu exatamente estes quatro passos; “…” marca um corte. As palavras do seu agente serão diferentes.',
      next: 'Depois',
      nextRole: 'No projeto da sua equipe, o responsável pelo plano executa o carrydown e gera o skill dos engenheiros; cada engenheiro o instala uma vez.',
      nextInstall: 'Instale o carrydown',
    },
  },

  diagram: {
    ariaLabel:
      'O contexto de projeto que você fornece, documentos, decisões e mais tarde uma mudança, alimenta o agente de IA. Ele gera para sua equipe um plano de projeto para revisão e aprovação, uma especificação para cada item de trabalho, um quadro do GitHub com issues e marcos em que cada issue liga sua especificação e cita suas fontes, e um agent skill específico do projeto que cada engenheiro instala uma vez e usa com um agente de programação.',
    provideHeading: 'Contexto que você fornece',
    generatesHeading: 'O agente de IA gera para a equipe',
    documents: 'Documentos',
    documentsNote: 'arquitetura, requisitos, regras',
    decisions: 'Decisões',
    decisionsNote: 'pessoas, alocação, prazos',
    later: 'Depois',
    changed: 'Algo mudou',
    changedNote: 'documento alterado ou spec errada',
    agent: 'Agente de IA',
    agentVerbs: ['lê, planeja, cita,', 'passa, reconcilia'],
    plans: 'Planeja',
    plansTitle: 'Plano para revisão e aprovação',
    plansNote: 'marcos, trilhas, datas ajustadas à equipe',
    writes: 'Escreve',
    writesTitle: 'Uma especificação por item',
    writesNote: 'todas da mesma verdade de referência',
    opens: 'Abre',
    opensTitle: 'Quadro do GitHub com issues e marcos',
    opensNote: 'cada issue liga especificação e fontes',
    generates: 'Gera',
    generatesTitle: 'Agent skill do projeto',
    generatesNote: 'instalado uma vez por cada engenheiro',
    engineers: ['Engenheiros com', 'agentes de código'],
  },
};
