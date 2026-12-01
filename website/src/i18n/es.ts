// Spanish strings. Same shape as en.ts, so the compiler flags a missing key. Brand names, the term
// "Carried-context development" and the quoted agent commands stay in English. A native speaker has
// not reviewed this translation yet, and every translated page says so.
import { en, type Strings } from './en';

export const es: Strings = {
  lang: 'es',
  dir: 'ltr',
  label: 'Español',

  site: {
    name: 'Carried-context development',
    skipLink: 'Saltar al contenido principal',
    homeLabel: 'Carried-context development, inicio',
  },

  nav: {
    label: 'Principal',
    definition: 'Definición',
    github: 'GitHub',
    docs: 'Docs',
    faq: 'FAQ',
    sample: 'Ejemplo',
    accessibility: 'Declaración de accesibilidad',
    menu: 'Menú',
    docsMenu: 'Menú de docs',
    docsNav: 'Documentación',
    docsToc: 'En esta página',
    codeRegion: 'Ejemplo de código {n}',
  },

  controls: {
    languageLabel: 'Idioma',
  },

  search: {
    button: 'Buscar',
    title: 'Buscar en este sitio',
    close: 'Cerrar',
    unavailable: 'La búsqueda funciona en el sitio publicado. No está disponible en la vista previa de desarrollo.',
  },

  copyPage: {
    button: 'Copiar página',
    copied: 'Copiado',
    menu: 'Más formas de usar esta página',
    asMarkdown: 'Copiar la página como Markdown',
    open: 'Abrir el Markdown',
    source: 'Ver la fuente en GitHub',
    ok: 'Página copiada al portapapeles como Markdown.',
    fail: 'No se pudo copiar. Abra el Markdown y cópielo desde allí.',
  },

  translation: {
    note: 'Esta traducción está pendiente de revisión por un hablante nativo. La página en inglés es la referencia.',
    link: 'Leer la página en inglés',
  },

  footer: {
    label: 'Pie de página',
    copyright: en.footer.copyright,

    /** The footer's links to the enterprise security page and the troubleshooting page. */
    security: 'Seguridad',
    help: 'Obtener ayuda',
  },

  definition: {
    title: 'Carried-context development, definición',
    description:
      'Carried-context development lleva la verdad de referencia acordada por un equipo hasta el plan, cada especificación, cada incidencia y las instrucciones de cada agente de programación, citada por sección, y la lleva de nuevo cuando cambia.',
    h1: 'Carried-context development',
    status: ['Estado: método abierto', 'Versión 1.0', 'Noviembre de 2026', 'Will Scott, PhD'],
    contents: 'Contenido',
    sections: [
      'Definición',
      'Las reglas',
      'En qué se diferencia del desarrollo guiado por especificaciones',
      'Implementación de referencia',
      'Cómo citar',
      'Registro de cambios',
    ],
    definition:
      'Carried-context development lleva la verdad de referencia acordada por un equipo hasta el plan, cada especificación, cada incidencia y las instrucciones de cada agente de programación, citada por sección, y la lleva de nuevo cuando cambia.',
    rules: [
      {
        title: 'Una sola verdad de referencia.',
        body: 'Los documentos que el equipo acordó son la única entrada escrita por personas. Todo lo posterior se deriva de ellos, y nada posterior está por encima de ellos.',
      },
      {
        title: 'Ajustado a personas y fechas reales.',
        body: 'El plan se construye en torno a quién está disponible, cuánto de su tiempo y cuándo vence. Si se da una cosa, la otra se deriva.',
      },
      {
        title: 'Una especificación por elemento de trabajo.',
        body: 'Un elemento de trabajo es la pieza de trabajo más pequeña que un ingeniero puede terminar y mostrar. Cada uno tiene su propia especificación.',
      },
      {
        title: 'Citado por sección.',
        body: 'Cada especificación, incidencia e instrucción nombra las secciones de la verdad de referencia de las que procede. Una comprobación valida cada cita, desde un clon limpio.',
      },
      {
        title: 'Aprobado, no generado.',
        body: 'Una persona decide responsables, fechas, alcance y orden, aprueba qué se puede compartir y con quién, y aprueba lo que se publica. Nada se publica sin un sí.',
      },
      {
        title: 'Llevado hasta el agente.',
        body: 'El agente de programación del ingeniero lee la especificación y las secciones citadas antes de planificar una línea de código.',
      },
      {
        title: 'Llevado de nuevo ante un cambio.',
        body: 'Cuando cambia la verdad de referencia, una sola revisión encuentra el trabajo afectado y conserva las correcciones de los ingenieros. La actualización aprobada llega hasta cada elemento de trabajo.',
      },
    ],
    differs:
      'Las especificaciones pueden desviarse cuando los equipos no tienen referencias de fuentes compartidas ni un proceso de actualización revisado. Carried-context development combina cuatro cosas: cada especificación cita secciones de la misma verdad de referencia acordada, el responsable del plan revisa en conjunto las especificaciones conectadas de todo el proyecto, el traspaso a ingeniería da a cada agente de programación su contexto aprobado, y cada cambio baja mediante una actualización aprobada. La ingeniería de contexto, una vecina, decide lo que ve un modelo en un paso; el contexto llevado decide lo que debe cumplir todo el proyecto.',
    compare: {
      aspect: 'Aspecto',
      specDriven: 'Desarrollo guiado por especificaciones',
      carried: 'Carried-context development',
      rows: [
        ['Unidad de planificación', 'Lo fija el flujo de trabajo del equipo', 'El proyecto completo'],
        ['Qué viaja', 'La especificación', 'La verdad de referencia, citada por sección'],
        [
          'Cuando cambian las fuentes',
          'Depende del proceso de actualización del equipo',
          'Una revisión. Se conservan las correcciones de los ingenieros',
        ],
        [
          'Quién escribe la especificación',
          'Lo fija el flujo de trabajo del equipo',
          'Derivada por el agente de IA de la verdad de referencia, revisada por el responsable del plan',
        ],
        [
          'Coherencia entre especificaciones',
          'Depende de las fuentes compartidas y la revisión',
          'Revisadas en conjunto, cada cita comprobada',
        ],
        ['Quién decide', 'Lo fija el equipo', 'El responsable del plan, los ingenieros, las partes interesadas'],
      ],
    },
    reference: {
      body: 'carrydown, dos Agent Skills y un tercero generado, Apache 2.0, primer commit el 24 de octubre de 2026.',
      link: 'github.com/sct-will/carrydown',
    },
    cite: {
      heading: 'Cómo citar',
      text: en.definition.cite.text,
      bibtex: en.definition.cite.bibtex,
    },
    changelog: '1.0, noviembre de 2026. Primera publicación.',
    /** The two actions at the end of the page, before the footer. */
    next: {
      heading: 'Siguiente',
      seeSample: 'Ver el ejemplo',
      install: 'Instalar carrydown',
    },
  },

  faq: {
    title: 'Preguntas, carried-context development',
    description:
      'Respuestas sobre carried-context development y carrydown: en qué se diferencia del desarrollo guiado por especificaciones, por qué no es cascada, cómo el trabajo en GitHub se mantiene conciliado con la verdad de referencia y qué no hace carrydown.',
    h1: 'Preguntas',
    intro: 'Respuestas a las preguntas más frecuentes, con enlaces a la documentación donde hay más.',
    methodHeading: 'Sobre carried-context development',
    toolHeading: 'Sobre carrydown',
    anchorLabel: 'Enlace a esta pregunta',
    items: [
      {
        id: 'what-is-carried-context-development',
        group: 'method',
        q: '¿Qué es carried-context development?',
        a: 'Carried-context development es un enfoque de desarrollo con agentes que lleva las decisiones y el contexto del proyecto hasta el agente de programación de cada ingeniero y ayuda a mantener alineados las especificaciones y los agentes de programación a medida que cambia el proyecto. Carried-context development lleva la verdad de referencia acordada por un equipo hasta el plan, cada especificación, cada incidencia y las instrucciones de cada agente de programación, citada por sección, y la lleva de nuevo cuando cambia.',
        more: { label: 'Leer la definición y las reglas en la página de definición.', href: '/definition/' },
      },
      {
        id: 'spec-driven',
        group: 'method',
        q: '¿En qué se diferencia carried-context development del desarrollo guiado por especificaciones tradicional?',
        a: 'Las especificaciones pueden desviarse cuando los equipos no tienen referencias de fuentes compartidas ni un proceso de actualización revisado. Carried-context development combina ambas cosas para todo el proyecto. Su agente de IA deriva cada especificación de la misma verdad de referencia acordada y cita las secciones de las que procede. El responsable del plan revisa en conjunto las especificaciones conectadas antes de publicar nada, y una comprobación valida cada cita desde un clon limpio. El skill de los ingenieros da a cada agente de programación el contexto aprobado de su elemento de trabajo. Cuando la verdad de referencia cambia, una sola revisión lleva la actualización aprobada a cada especificación, cada incidencia y cada agente de programación.',
        more: { label: 'Ver la comparación lado a lado en la página de definición.', href: '/definition/#differs' },
      },
      {
        id: 'rag',
        group: 'method',
        q: '¿En qué se diferencia carried-context development de la generación aumentada por recuperación?',
        a: 'La generación aumentada por recuperación proporciona a un modelo material que encuentra en el momento de la solicitud. Carried-context development registra, durante la planificación y tras una revisión humana, qué secciones de origen aprobadas debe seguir un trabajo, y le ofrece un camino revisado para cambiarlas más adelante. La recuperación puede formar parte de una implementación. Por sí sola no define esas decisiones del proyecto ni su revisión.',
      },
      {
        id: 'prompts',
        group: 'method',
        q: '¿No son solo prompts?',
        a: 'No. El verificador es código, y hace fallar la integración continua cuando una especificación incumple las reglas. Unos scripts construyen el tablero mediante la interfaz de programación de aplicaciones de GitHub. El plan y las especificaciones son archivos en Git que usted puede leer, comparar y revisar. Los prompts son la parte más pequeña.',
      },
      {
        id: 'waterfall',
        group: 'method',
        q: '¿No es carried-context development simplemente cascada?',
        a: 'No. La cascada fija todo el plan por adelantado y trata un cambio como un fallo del plan. Aquí el plan, las especificaciones y las incidencias son archivos en Git, así que cambiarlos es barato y el cambio se revisa como el código. Las unidades de trabajo duran lo que el trabajo necesita, no cajas de longitud fija. Cada hito termina con una demostración que las partes interesadas aprueban o rechazan, y lo que el equipo aprende vuelve a la verdad de referencia y se propaga de nuevo. Puede planificar, construir un poco, aprender y actualizar el plan tantas veces como el proyecto lo necesite.',
        more: { label: 'Leer en el método cómo se propaga un cambio.', href: '/docs/method/#cuando-el-proyecto-cambia' },
      },
      {
        id: 'what-is-carrydown',
        group: 'carrydown',
        q: '¿Qué es carrydown y en qué se diferencia de carried-context development?',
        a: 'Carried-context development es un enfoque de desarrollo con agentes. Carried-context development lleva la verdad de referencia acordada por un equipo hasta el plan, cada especificación, cada incidencia y las instrucciones de cada agente de programación, citada por sección, y la lleva de nuevo cuando cambia. carrydown es la implementación de referencia: dos Agent Skills que usted instala juntos con un solo comando, un tercero que genera para sus ingenieros y las comprobaciones que validan cada cita. Es de código abierto bajo Apache 2.0 y funciona con cualquier agente de programación que admita Agent Skills, carpetas de instrucciones que su agente carga; la guía de instalación los enumera.',
        more: { label: 'Leer en la documentación cómo funciona.', href: '/docs/#cómo-funciona' },
      },
      {
        id: 'reconciled',
        group: 'carrydown',
        q: '¿Cómo mantiene carrydown el tablero del proyecto, las incidencias, las especificaciones y el skill de los ingenieros conciliados con la verdad de referencia?',
        a: 'Usted le dice a su agente qué cambió. Diga «This changed: …» y describa el cambio o entregue los documentos revisados. El agente compara el cambio con las fuentes que revisó por última vez y con el trabajo actual, encuentra las especificaciones y las incidencias que el cambio afecta, conserva las correcciones de los ingenieros que siguen encajando y le muestra una sola revisión de las actualizaciones propuestas y de cualquier conflicto. Nada se mueve hasta que usted aprueba. La actualización aprobada pasa después por la misma publicación que el plan: actualiza el tablero y las incidencias que usted elija, no elimina ninguna y regenera el skill de los ingenieros. Cuando un ingeniero ha actualizado los archivos de su proyecto, la siguiente comprobación de ese elemento de trabajo informa de cualquier cambio en las entradas aprobadas e indica al agente de programación que reevalúe su plan. Una conversación de programación en curso no se actualiza automáticamente.',
        more: { label: 'Seguir los pasos de la guía del responsable del plan.', href: '/docs/plan-owner-guide/#cuando-el-proyecto-cambia' },
      },
      {
        id: 'certify',
        group: 'carrydown',
        q: '¿Certifica carrydown que mis documentos son correctos?',
        a: 'No. La verdad de referencia es lo que su equipo acordó, y el agente la toma como dada. Lo que añade es revisión. Renderiza cada documento, le ayuda a revisarlo con preguntas, y una segunda revisión contrasta el plan terminado con sus fuentes, sus restricciones y sus decisiones de asignación. Si un documento está mal, el plan está mal de la misma forma, y la corrección va en el documento y no en el plan.',
      },
      {
        id: 'one-person',
        group: 'method',
        q: '¿Es carried-context development para un spike de una sola persona?',
        a: 'No mucho. El método compensa cuando varios ingenieros comparten semanas de trabajo bajo una arquitectura acordada y las especificaciones que se separan cuestan tiempo real. Para un spike de una sola persona, el plan, las especificaciones y el tablero son más estructura de la que el trabajo necesita. Es adecuado para equipos donde las reglas de gobernanza, los estándares de ingeniería y el contexto de la compañía forman parte de la verdad de referencia, y donde más de un ingeniero construye sobre una misma arquitectura. Úselo cuando un equipo entrega trabajo a agentes de programación y necesita que todos partan de las mismas decisiones.',
      },
      {
        id: 'midway',
        group: 'carrydown',
        q: '¿Puedo adoptar carried-context development con carrydown a mitad de un proyecto en marcha?',
        a: 'Hoy no como flujo de trabajo admitido. carrydown permite crear planes de proyecto nuevos, incluidas nuevas fases de bases de código existentes. Todavía no ofrece un proceso de conversión para adoptar un tablero de GitHub existente y su trabajo en curso.',
      },
      {
        id: 'governance',
        group: 'carrydown',
        q: '¿Cómo apoya carrydown la gobernanza de la IA?',
        a: 'Las reglas de gobernanza, los estándares de ingeniería y el contexto de la compañía entran como verdad de referencia junto a los documentos técnicos, en Word, Markdown, texto plano o extracciones revisadas de archivos PDF y de imagen. El plan registra la versión y la precedencia de cada fuente, cada elemento de trabajo cita las secciones que le aplican, y las comprobaciones validan esas citas mientras redacta y de nuevo en un clon limpio. El skill generado de los ingenieros dirige a cada agente de programación al contexto aprobado, de modo que el agente lee las reglas aplicables antes de planificar el código. Usted revisa los borradores y aprueba exactamente qué se comparte, con quién y dónde, tras una vista previa y un ensayo, y el plan, las especificaciones, las versiones de las fuentes y las decisiones registradas se quedan en su repositorio. Las comprobaciones automáticas y la segunda revisión registran evidencias y riesgos, y su equipo sigue juzgando si el trabajo cumple los requisitos de su organización.',
        more: { label: 'Leer cómo carrydown apoya la gobernanza de la IA.', href: '/docs/#cómo-apoya-carrydown-la-gobernanza-de-la-ia' },
      },
      {
        id: 'withhold',
        group: 'carrydown',
        q: 'Con carrydown, ¿puedo mantener cierto contexto fuera de las especificaciones, del skill de los ingenieros y de los agentes de programación?',
        a: 'Sí. Los ingenieros y sus agentes de programación solo ven el contexto aprobado de cada elemento de trabajo: el texto exacto de la fuente que el elemento cita y las decisiones que hay detrás, que usted aprueba antes de publicar nada. Antes de renderizar o copiar algo, el agente hace una pregunta: ¿pueden todos los que leen este repositorio ver todos estos documentos y sus notas de asignación? Si responde que no, redacta en un espacio de trabajo privado en su máquina, y el repositorio solo recibe los resultados que usted aprueba, nunca un original restringido ni su renderizado completo. Cada publicación le muestra una vista previa de qué se compartirá, con quién y dónde, y un ensayo antes de escribir nada. Los nombres, los días libres y la asignación se quedan en un archivo privado y nunca llegan al plan, a una especificación ni al skill. Quedan dos límites. Todos los que pueden leer el repositorio pueden leer cada contexto aprobado, así que una sección no puede mostrarse a un ingeniero y ocultarse a otro, y el trabajo que algunos lectores no deben ver se queda fuera de la publicación como elemento restringido. Y el texto ya entregado no se puede retirar.',
        more: { label: 'Leer quién puede ver sus documentos, en la guía de instalación.', href: '/docs/setup/#antes-de-agregar-documentos-quién-puede-verlos' },
      },
      {
        id: 'watch',
        group: 'carrydown',
        q: '¿Vigila carrydown mis documentos?',
        a: 'No. carrydown no tiene ningún observador de archivos y nunca lee su sistema de documentos por su cuenta. Una actualización empieza cuando usted dice qué cambió y aporta el material revisado, y termina cuando aprueba la revisión. Las revisiones de hito también invitan al responsable del plan a informar de cambios en las fuentes, los requisitos o las restricciones.',
      },
      {
        id: 'agents',
        group: 'carrydown',
        q: '¿Con qué agentes de programación funciona carrydown?',
        a: 'Cualquier agente de programación que admita Agent Skills y pueda leer y editar los archivos del proyecto y ejecutar comandos. Sus ingenieros conservan el que ya usan. El skill generado es una carpeta de instrucciones que su agente carga, y no contiene ninguna credencial. La guía de instalación enumera los agentes admitidos y los pasos de instalación de cada uno.',
        more: { label: 'Elegir un agente de programación en la guía de instalación.', href: '/docs/setup/#elegir-un-agente-de-programación' },
      },
      {
        id: 'tracker',
        group: 'carrydown',
        q: '¿Puedo usar Jira u otro gestor de tareas?',
        a: 'Hoy el gestor de tareas es GitHub. Jira, Azure Boards, GitLab y Linear son invitaciones abiertas a la comunidad. En cualquier caso, el plan, las especificaciones y el skill de los ingenieros viven en su repositorio como archivos simples.',
        more: { label: 'Leer la invitación abierta en GitHub.', href: 'https://github.com/sct-will/carrydown/issues/1' },
      },
      {
        id: 'cost',
        group: 'carrydown',
        q: '¿Cuánto cuesta en uso de IA?',
        a: 'Aquí el costo es el uso del modelo por parte de su agente, el texto que el modelo de IA lee y escribe. Es independiente del token de GitHub. La planificación lee los documentos y escribe una especificación por elemento de trabajo, así que su costo crece con el número de documentos y elementos, y cada actualización se suma. Una actualización lee el material cambiado, un índice compacto de todos los elementos de trabajo y las especificaciones completas de los candidatos que encuentra, y reescribe solo lo que necesita un parche. El agente informa del tamaño de ese índice antes de evaluar. Las cifras son estimaciones, y un cambio de regla amplio todavía puede requerir una lectura amplia. Cuando un ingeniero empieza un elemento de trabajo, el skill generado carga una especificación y las secciones citadas, no el documento completo. Las descripciones de los dos skills se mantienen breves para que quepan en la lista de cada sesión. Todavía no hay cifras de costo medidas.',
      },
      {
        id: 'does-not',
        group: 'carrydown',
        q: '¿Dónde se detiene carrydown?',
        a: 'carrydown redacta el plan y las especificaciones, los comprueba y publica lo que usted aprueba. Las decisiones quedan en manos de personas, y el código de la aplicación también.',
        /** The literal text --apply is set in a monospace face wherever it appears. */
        list: [
          'No escribe código de aplicación.',
          'El agente le muestra un ensayo de cada escritura en GitHub y pregunta antes de la real. Usted instala, responde a la entrevista y aprueba; el agente ejecuta los comandos.',
          'Nunca borra incidencias, etiquetas, proyectos ni repositorios.',
          'Los scripts de comparación de actualización se ejecutan en su equipo: sin red, sin token y sin llamada propia a un modelo. La lectura de su agente sigue usando su modelo.',
          'Una actualización revisa el trabajo que puede observar e informa de lo que no pudo observar. No afirma encontrar cada elemento afectado.',
          'Lo que llega al repositorio de ingeniería es lo que usted aprueba en la publicación. Su agente de programación lee sus documentos en su sesión, con su tratamiento habitual de los datos, tanto para la planificación como para las actualizaciones.',
          'Los nombres, los días libres y la asignación quedan en un archivo privado, nunca en el plan.',
          'Si lo deja, conserva Markdown simple e incidencias normales de GitHub.',
        ],
      },
      {
        id: 'license',
        group: 'carrydown',
        q: '¿Qué licencia usa carrydown?',
        a: 'Apache 2.0, para los skills, los scripts y las plantillas. El repositorio contiene la política de seguridad, el registro de cambios y las respuestas a las preguntas de seguridad habituales de las empresas, cada una etiquetada como admitida, admitida con requisitos previos o prevista.',
        more: { label: 'Abrir el repositorio en GitHub.', href: 'https://github.com/sct-will/carrydown' },
      },
      {
        id: 'help',
        group: 'carrydown',
        q: '¿Quién mantiene carrydown y dónde consigo ayuda?',
        a: 'Will Scott, PhD mantiene carrydown y este sitio. Ante un problema, empiece por la guía de solución de problemas. Si no cubre el suyo, abra una incidencia en el repositorio. Informe de un problema de seguridad en privado, como describe la política de seguridad del repositorio, no en una incidencia pública.',
        more: { label: 'Solución de problemas', href: '/docs/troubleshooting/' },
      },
    ],
  },

  accessibility: {
    title: 'Declaración de accesibilidad',
    description:
      'Este sitio está pensado para que lo pueda usar todo el mundo. Aspira a cumplir las Web Content Accessibility Guidelines (WCAG) 2.2 en el nivel AA.',
    h1: 'Declaración de accesibilidad',
    intro:
      'Este sitio está pensado para que lo pueda usar todo el mundo, incluidas las personas que usan un lector de pantalla, solo el teclado, ampliación o movimiento reducido. Aspira a cumplir las Web Content Accessibility Guidelines (WCAG) 2.2 en el nivel AA.',
    doneHeading: 'Lo que se ha hecho',
    done: [
      'Los colores del texto y de la interfaz se comprueban en cuanto a contraste.',
      'Cada página funciona solo con el teclado, con un indicador de foco visible y un enlace para saltar al contenido principal.',
      'El diagrama está dibujado con texto y formas vectoriales, así que se escala y lleva una descripción escrita para lectores de pantalla.',
      'El vídeo de 93 segundos de la página de inicio es mudo y nunca se reproduce solo. Tiene un control de pausa, una pista de subtítulos con cada línea de texto en pantalla, una pista de descripciones para lectores de pantalla y un resumen en texto que se anuncia con el reproductor.',
      'Las animaciones y las transiciones entre páginas se desactivan cuando su sistema está configurado para reducir el movimiento. Se mantienen breves cambios de color y de subrayado en enlaces y botones, y también el giro de una flecha de la barra lateral de la documentación.',
      'Los encabezados, los puntos de referencia y los textos de los enlaces están escritos para leerse en orden y fuera de contexto.',
      'El sitio se comprueba con herramientas automáticas antes de cada versión y se revisa a mano con un lector de pantalla.',
    ],
    notFinishedHeading: 'Lo que no está terminado',
    notFinished:
      'Las páginas de documentación están traducidas a todos los idiomas del sitio. Como el resto del sitio, estas traducciones aún no han sido revisadas por hablantes nativos, y la página en inglés es la referencia. Las páginas de documentación se generan a partir del Markdown del repositorio, así que sus diagramas y capturas de pantalla son imágenes rasterizadas con una descripción escrita. Los subtítulos y las descripciones del vídeo están solo en inglés.',
    contactHeading: 'Cuéntenos un problema',
    contactBefore:
      'Si algo en este sitio es difícil de usar con tecnología de apoyo, o necesita el contenido en otra forma, escriba a ',
    contactAfter: '. Indique qué página y qué ocurrió. Debería recibir respuesta en diez días laborables.',
    review:
      'Esta declaración describe la intención del sitio y su estado actual. Se revisa cuando el sitio cambia. Última revisión el 30 de noviembre de 2026.',
  },

  home: {
    howItWorksAnchor: 'cómo-funciona',
    title: 'Carried context, una verdad de referencia para cada agente de programación',
    description:
      'Carried-context development es un enfoque de desarrollo con agentes que lleva las decisiones y el contexto del proyecto hasta el agente de programación de cada ingeniero y ayuda a mantener alineados las especificaciones y los agentes de programación a medida que cambia el proyecto.',
    h1: 'Carried-context development da a cada agente de programación las decisiones y fuentes detrás del trabajo.',
    /** The part of the title set in amber, a styling choice a native reviewer may move or empty. */
    h1Emphasis: 'decisiones y fuentes',
    definition:
      'Su agente de IA crea un plan conectado y las especificaciones a partir de sus documentos de proyecto acordados. Un skill específico del proyecto indica a cada agente de programación que lea su especificación aprobada y las secciones citadas de las fuentes antes de planificar código.',
    paragraph:
      'Carried-context development es un enfoque de desarrollo con agentes. Su equipo aporta los documentos del proyecto, los requisitos y las decisiones sobre personas y plazos. Su agente de IA usa esta verdad de referencia para crear un plan conectado, una especificación por cada elemento de trabajo e incidencias de GitHub que enlazan cada especificación y citan las secciones de los documentos en que se basa. Su agente de IA también genera un agent skill específico del proyecto que lleva la especificación, las decisiones que la sustentan y las secciones citadas hasta el agente de programación de cada ingeniero. Cuando cambia un documento, usted revisa una sola actualización.',
    buttons: {
      try: 'Instalar carrydown',
      sample: 'Ver el ejemplo',
    },
    /** A small line under the buttons. */
    license: 'Código abierto bajo Apache 2.0.',
    howHeading: 'Cómo funciona',
    /** The last sentence under How it works; the middle word is the link to the README section. */
    learnMore: 'Leer en la documentación cómo funciona.',
    sideCarrydown:
      'carrydown es la implementación de código abierto: dos Agent Skills que usted instala y un tercero que genera para sus ingenieros.',
    sideParagraphs: [
      'Cuando el proyecto cambia, su agente propone actualizaciones del trabajo afectado para que usted las apruebe.',
    ],
    values: [
      {
        eyebrow: 'Plan conectado',
        title: 'Las decisiones del proyecto siguen conectadas entre especificaciones.',
        body: 'Su agente construye el plan y las especificaciones a partir de los mismos documentos y decisiones acordados. Las dependencias, las interfaces compartidas y los criterios de aceptación se revisan en conjunto para detectar huecos y conflictos. Las comprobaciones validan las citas de las fuentes.',
      },
      {
        eyebrow: 'Traspaso a ingeniería',
        title: 'Las decisiones y las fuentes llegan a cada agente de programación.',
        body: 'Un skill generado para su proyecto indica al agente de programación de cada ingeniero que lea la especificación aprobada, los fragmentos citados de las fuentes y las convenciones del proyecto antes de planificar código. Cada incidencia enlaza su especificación para que los ingenieros también puedan revisar el contexto.',
      },
      {
        eyebrow: 'Contexto del proyecto sincronizado',
        title: 'Mantenga el traspaso alineado a medida que cambia el proyecto.',
        body: 'Avise al agente con el que planifica cuando cambie una fuente o una especificación parezca errónea. El agente identifica el trabajo que puede verse afectado y conserva las correcciones de los ingenieros que siguen valiendo. Usted decide cómo se resuelven los conflictos y aprueba las actualizaciones de las especificaciones, las incidencias y el contexto de los agentes de programación.',
      },
    ],
    carrydown: {
      heading: 'Pruébelo',
      intro:
        'carrydown es la implementación de referencia de código abierto de carried-context development: dos Agent Skills que usted instala, un tercero que genera para sus ingenieros y las comprobaciones que validan cada cita. Tiene licencia Apache 2.0 y funciona con cualquier agente de programación que admita Agent Skills, carpetas de instrucciones que su agente carga; la guía de instalación los enumera.',
      tiles: [
        {
          step: 'Paso 1',
          title: 'Vea cómo el contexto de la verdad de referencia recorre un proyecto de ejemplo.',
          body: 'Un recorrido por lo que generó el agente, sin instalar nada.',
          command: '',
          note: '',
          button: 'Ver el ejemplo',
        },
        {
          step: 'Paso 2',
          title: 'Ejecute carrydown en su proyecto.',
          body: 'Instale los dos skills de carrydown y luego diga',
          command: en.home.carrydown.tiles[1].command,
          note: 'Para proyectos nuevos y nuevas fases de bases de código existentes. Dos skills, un comando. La planificación local no necesita token de GitHub; el agente empieza la entrevista.',
          button: 'Instalar carrydown',
        },
      ],
      stepsHeading: 'Su agente de IA le guía para usar carrydown en su proyecto',
      steps: [
        {
          who: 'Responsable del plan',
          what: 'Instala los dos skills de carrydown y empieza el plan.',
          say: en.home.carrydown.steps[0].say,
        },
        {
          who: 'Responsable del plan',
          what: 'Revisa el plan y las especificaciones, y luego publica.',
          say: en.home.carrydown.steps[1].say,
        },
        {
          who: 'Cada ingeniero',
          what: 'Instala una vez el agent skill generado y nombra un elemento de trabajo.',
          say: en.home.carrydown.steps[2].say,
        },
        {
          who: 'Responsable del plan',
          what: 'Informa de una fuente modificada o de una especificación que parece errónea. Una revisión, y la actualización aprobada se propaga.',
          say: en.home.carrydown.steps[3].say,
        },
      ],
      reviewNote: 'Las partes interesadas ven cada hito y deciden si se supera o no; el responsable del plan mantiene el plan al día. La revisión humana es explícitamente parte del método.',
      video: {
        eyebrow: 'El vídeo',
        caption: 'Una mirada ilustrativa a momentos clave de carrydown. De tres documentos a un plan, una primera tarea y un cambio aprobado, en el proyecto de ejemplo.',
        length: '93 segundos.',
        name: 'Carried-context development, en 93 segundos, sin sonido',
        play: 'Reproducir el vídeo, 93 segundos, sin sonido',
        fullScreen: 'Reproducir el vídeo a pantalla completa',
        summary: 'El vídeo es mudo y dura 93 segundos, sin voz, música ni sonido. Ilustra momentos clave de carrydown y no es una grabación de pantalla. Un responsable del plan, una ingeniera llamada Tamsin Hale y un segundo ingeniero llamado Idris Okoye usan agentes de programación en un mismo proyecto, Expense approvals. Su agente convierte los tres documentos del responsable en un plan conectado, especificaciones, issues de GitHub y un skill hecho para el proyecto. El agente de programación de cada ingeniero parte entonces de las decisiones y las reglas que hay detrás de la tarea. Cuando cambia un requisito, el responsable aprueba la actualización, y el agente de Tamsin la recoge mientras su decisión anterior se mantiene. La decisión conservada de la ingeniera, “reminders at the start of the approver’s business day”, es ilustrativa: no está en el proyecto de ejemplo, y el vídeo la marca como ilustrativa las dos veces que aparece. El resto del texto de la interfaz procede del proyecto de ejemplo.',
        captionsLabel: 'Subtítulos en inglés, el texto en pantalla',
        descriptionsLabel: 'Descripciones en inglés',
      },
    },
    /** The What you get section: the outputs, summarized from the README's list. */
    whatYouGet: {
      heading: 'Lo que obtiene',
      intro:
        'Su agente de IA genera estos elementos con los skills de carrydown. Cada elemento de trabajo puede citar secciones de una o más fuentes, y las fechas y la capacidad se comprueban contra el equipo nombrado.',
      /** The word between a title and the path that follows it, where there is one. */
      inWord: 'en',
      items: [
        { title: 'Una página del plan que usted revisa en su navegador web', path: '', body: 'Hitos, líneas de trabajo, responsables y fechas ajustados a sus personas y su tiempo, con una tabla de carga y una ruta crítica, y una razón escrita para cada hito. El agente la escribe como review/plan-page.html en su espacio de trabajo privado y la actualiza después de cada cambio. El plan confirmado en su repositorio contiene solo identificadores y líneas de trabajo.' },
        { title: 'El skill de agente de IA del ingeniero', path: '', body: 'Generado a partir de sus especificaciones y confirmado en su repositorio. Un ingeniero empieza un elemento de trabajo nombrándolo, por ejemplo «Work on [work item ID]», y el agente de programación lee primero la especificación y el contexto aprobado de ese elemento.' },
        { title: 'Una especificación por elemento de trabajo', path: '', body: 'La pieza de trabajo más pequeña que un ingeniero puede terminar y mostrar, que cita sus secciones y se comprueba contra el plan en cada pull request.' },
        { title: 'Un contexto aprobado por elemento de trabajo', path: 'docs/context/', body: 'El texto exacto de las secciones que cita el elemento y las decisiones que lo sustentan, aprobados por usted. La única parte de sus documentos que llega a los agentes de los ingenieros.' },
        { title: 'Un recibo de publicación', path: 'docs/release/', body: 'Un pequeño archivo público que nombra la publicación aprobada, su estado y su caducidad.' },
        { title: 'Un informe de segunda revisión', path: '', body: 'Cobertura, evidencia, razonamiento y riesgo, con sus decisiones y las comprobaciones de las correcciones aceptadas.' },
        { title: 'Incidencias de GitHub', path: '', body: 'Una por elemento de trabajo bajo una subépica por hito, cada una indicando al agente del ingeniero qué leer.' },
        { title: 'Un tablero de GitHub Projects', path: '', body: 'Unidades de trabajo, líneas, fechas y puntos de control rellenados.' },
      ],
    },
  },

  /** The sample page, /sample/. Same shape as en.ts. The excerpts, commands, paths and identifiers
   * are in src/lib/sample-excerpts.mjs and stay in English. */
  sample: {
    stepHelpAnchors: ['falta-python-o-git', 'el-agente-no-encuentra-o-no-sigue-el-archivo-de-la-skill', 'el-agente-no-encuentra-o-no-sigue-el-archivo-de-la-skill', 'la-comprobación-muestra-un-error'],
    title: 'Un proyecto de ejemplo, carried-context development',
    description: 'Examine un proyecto ficticio de aprobación de gastos antes de instalar nada. Un documento de arquitectura de unas 3.000 palabras, llevado a un plan, especificaciones, contexto aprobado, el skill de los ingenieros, incidencias y un tablero.',
    eyebrow: 'El ejemplo',
    h1: 'Vea cómo el contexto de la verdad de referencia recorre un proyecto de ejemplo.',
    intro: [
      {
        before: 'Puede examinar este ',
        link: 'proyecto ficticio de aprobación de gastos',
        href: 'https://github.com/sct-will/carrydown-sample',
        after: ', planificado con carrydown, antes de instalar nada. La empresa, el equipo y las fechas son inventados. En el ejemplo, los empleados envían informes de gastos con sus recibos. La aprobación sigue límites de gasto y líneas jerárquicas, sin autoaprobación y con delegados para los aprobadores ausentes. El servicio envía notificaciones, conserva un registro de auditoría no editable durante siete años y exporta cada noche a finanzas los gastos aprobados.',
      },
      {
        before: 'En este ejemplo, el contexto fuente de referencia es un único ',
        link: 'documento de arquitectura',
        href: 'https://github.com/sct-will/carrydown-sample/blob/main/ground-truth/architecture.md',
        after: ' de unas 3.000 palabras. Incluye requisitos, diseño, reglas de la empresa y sus responsables, hallazgos de usuarios, interfaces y riesgos.',
      },
    ],
    install: 'Instale carrydown',
    installNote: 'Dos skills, un comando y luego los documentos de su proyecto para que su agente cree el plan y las especificaciones que usted revisará.',
    run: 'Ejecute el ejemplo con su agente de programación',
    runNote: 'Su agente de codificación usa el skill de los ingenieros que generó carrydown, una carpeta de instrucciones que el agente lee, para leer las especificaciones aprobadas y su contexto aprobado, las secciones citadas de las fuentes aprobadas para los ingenieros, y luego propone un plan de implementación antes de escribir código. No se necesita cuenta de GitHub ni token.',
    callout: 'Los seis artefactos de abajo son salida real de un agente de IA para el proyecto de ejemplo.',
    newTab: 'se abre en una pestaña nueva',
    notice: 'Qué observar',
    labels: {
      planPage: 'La página del plan, resumen del proyecto',
      excerpt: 'Extracto',
      abridged: 'Extracto abreviado',
      board: 'La imagen publicada del tablero',
    },
    boardAlt: 'La vista de tabla del proyecto de ejemplo en GitHub, agrupada por unidad de trabajo. Cada grupo lista sus elementos de trabajo con las columnas Track, Complete by y Checkpoint.',
    /** The text alternative of the plan page capture. */
    planPageAlt: 'La página del plan del ejemplo: el resumen del proyecto con su fuente, la fecha objetivo, la ruta crítica y los cinco hitos con sus fechas y condiciones de paso.',
    tiles: [
      {
        key: 'plan',
        title: 'Vea la página del plan que aprobó el responsable',
        value: 'Le permite revisar un calendario ajustado a sus personas y su tiempo: hitos, líneas de trabajo, responsables y fechas, con una razón escrita para cada hito.',
        what: 'Lo revisa como una página en su navegador y pide cambios en la conversación. El repositorio guarda solo identificadores y líneas de trabajo.',
        note: 'En un proyecto real, las respuestas sobre el equipo se quedan en la máquina del responsable. Este ejemplo publica respuestas ficticias.',
        notice: [
          'Cada hito tiene una condición de paso de una frase que el responsable puede exigir, y una demostración conjunta de lo que muestra cada ingeniero.',
          'Una razón escrita para cada hito. El enrutamiento y la bandeja de entrada son dos mitades de una misma capacidad, así que comparten hito.',
          'Las personas aparecen solo como identificadores y líneas de trabajo. Los nombres completos, las habilidades y los días libres están en people.yaml, que un proyecto real mantiene privado.',
          'La página del plan enlaza el informe de segunda revisión que el agente escribió después de planificar, el registro que usa para las correcciones. En el ejemplo, ninguna corrección cambió una especificación publicada.',
        ],
      },
      {
        key: 'specification',
        title: 'Vea una especificación con sus fuentes',
        value: 'Le permite dar a cada ingeniero la pieza de trabajo más pequeña que puede terminar y mostrar, citando las secciones de las que procede.',
        what: 'Una por elemento de trabajo: por qué existe, el contrato, los criterios de aceptación y un lugar para anotar decisiones. Un script la comprueba contra el plan y vuelve a ejecutarse en integración continua desde un clon limpio.',
        note: '',
        notice: [
          'Las referencias nombran las secciones de origen que este elemento cumple.',
          'El contrato cita la regla del recordatorio y el criterio de aceptación la convierte en una prueba con nombre. La misma regla en ambos sitios.',
          'Depende de WI-01 y desbloquea tres elementos: así se conecta el trabajo relacionado.',
        ],
      },
      {
        key: 'context',
        title: 'Vea el contexto aprobado que un agente lee primero',
        value: 'Le permite decidir exactamente qué texto de sus documentos llega a los agentes de los ingenieros: las secciones que cita cada elemento de trabajo, y nada más.',
        what: 'Con las decisiones que resuelven conflictos entre fuentes y el uso permitido del texto. Una comprobación lo verifica antes de que el agente planifique.',
        note: '',
        notice: [
          'Solo están las cuatro secciones que cita WI-03: las tres de su encabezado y la 6.2 de sus referencias. Nada más del documento.',
          'Un conflicto y su resolución. Finanzas pidió 2 días, el documento dice 3, y el agente lee «use 3» en lugar de adivinar.',
          'El uso permitido del texto: código y pruebas, no texto de incidencias.',
        ],
      },
      {
        key: 'skill',
        title: 'Vea el skill de los ingenieros que se generó',
        value: 'Permite a sus ingenieros empezar un elemento de trabajo con una frase: un skill generado a partir de sus especificaciones y confirmado en su repositorio.',
        what: 'Se instala una vez. «Work on WI-03» hace que el agente de programación compruebe y lea el contexto aprobado y la especificación de ese elemento antes de tocar el código.',
        note: '',
        notice: [
          'La comprobación es el primer comando de cada elemento de trabajo. Solo si pasa, el agente lee el contexto aprobado.',
          'El agente nunca abre el documento fuente. El contexto aprobado está completo para el elemento.',
          'Si las entradas aprobadas cambiaron desde la última comprobación, el agente las vuelve a leer y reevalúa su plan.',
        ],
      },
      {
        key: 'issues',
        title: 'Vea las incidencias que creó el agente',
        value: 'Le permite seguir cada elemento de trabajo donde su equipo ya trabaja, y cada incidencia le dice al agente del ingeniero qué leer.',
        what: 'Una épica, cinco subépicas y nueve elementos de trabajo, cada uno con su fecha objetivo, su punto de control y las razones de su existencia.',
        note: '',
        notice: [
          'La sección «AI engineering notes» enlaza la especificación y el skill, y dice qué pedirle a su agente.',
          'La línea «Ground truth» nombra las mismas secciones que la cabecera de la especificación: 3.4, 3.5 y 7.1.',
          '«Depends on WI-01» enlaza la incidencia que esta espera.',
        ],
      },
      {
        key: 'project',
        title: 'Vea el proyecto de GitHub',
        value: 'Le permite llevar el plan en la herramienta que su equipo ya usa, con unidades de trabajo, líneas, fechas y puntos de control rellenados.',
        what: 'Agrupado por unidad de trabajo. Cada elemento de trabajo enlaza su especificación, el skill de los ingenieros y las secciones que cita.',
        note: '',
        notice: [
          'En la imagen publicada, la tabla está agrupada por unidad de trabajo, con sus fechas, y la fila del hito está junto a sus elementos de trabajo.',
          'Track, Complete by y Checkpoint salen del plan. Nadie los escribió a mano.',
        ],
      },
    ],
    changeHeading: 'Los artefactos que genera el agente se actualizan cuando algo cambia.',
    change: {
      title: 'Vea cómo un cambio en la fuente actualiza el trabajo relacionado',
      value: 'Su agente identifica el trabajo que puede verse afectado y reúne las actualizaciones propuestas para su aprobación. Usted decide qué cambia y qué se publica.',
      what: 'En este ejemplo, una regla nueva afectó al motor de enrutamiento y a la bandeja de entrada que depende de él. El agente propuso cambios en ambos borradores de especificación, y el responsable revisó y aceptó las actualizaciones juntas.',
      aside: 'El ejemplo es deliberadamente sencillo para que pueda seguir la regla de la fuente a través de las especificaciones y las instrucciones para los agentes de programación. Los proyectos reales pueden incluir muchos documentos, reglas que se solapan, excepciones y decisiones de distintos responsables.',
      notice: [
        'La bandeja de entrada no cita la sección 3.5 y aun así se actualizó. Depende del motor de enrutamiento, y el agente siguió la dependencia.',
        'Otros tres elementos citan la sección. El agente los leyó, no encontró conflictos y los dejó como estaban.',
        'El responsable aceptó ambos borradores en una sola revisión. Aun así, no se publica nada hasta que los borradores se liberan.',
        'El agente del ingeniero leyó el contexto aprobado, no el documento. Su plan cita la sección 3.5 y la regla del recordatorio de ese contexto.',
      ],
      addedRule: 'regla añadida',
      items: [
        'Regla de contrato y criterio de aceptación añadidos (reproducidos)',
        'Criterio de aceptación añadido (resumen, texto no reproducido)',
      ],
      status: 'Ejercicio local registrado · Borradores aceptados pendientes de la publicación del responsable del plan, la aprobación de exactamente lo que ven los ingenieros',
      agent: {
        heading: 'Lo que hace el agente del ingeniero con el contexto publicado actual',
        recorded: 'Registrado el 28 de noviembre de 2026 con un agente de programación, a partir del contexto publicado.',
        honesty: 'Los borradores aceptados de arriba esperan la publicación del responsable del plan; una vez publicados, el mismo camino lleva la regla nueva hasta el agente.',
      },
    },
    trial: {
      heading: 'Ejecute el ejemplo con su agente de programación',
      intro: 'Git, Python 3.9 o posterior, un agente de programación que lea archivos y ejecute comandos, y acceso a la red para la primera comprobación. Sin Node.js, sin cuenta de GitHub y sin token.',
      lead: 'Nada que instalar: su agente lee el skill de los ingenieros desde el propio ejemplo. La prueba ejecuta el skill que carrydown generó para los ingenieros, no los skills de planificación y publicación del responsable del plan. La última línea le dice al agente que se detenga antes de cualquier implementación. El ejemplo contiene artefactos de planificación, no código de la aplicación, así que el plan puede empezar señalando que WI-01 no se ha incorporado. Eso es coherente con una prueba correcta.',
      steps: [
        { label: 'Obtenga el ejemplo', copyLabel: 'Copiar el comando de clonado', expect: 'Git crea la carpeta carrydown-sample e imprime:', help: 'Si no se encuentra Git' },
        { label: 'Trabaje en esa carpeta', copyLabel: 'Copiar el comando de la carpeta', expect: 'Su agente trabaja en carrydown-sample, la carpeta que creó el clonado.', help: 'Si el agente trabaja en otra carpeta' },
        { label: 'Indique al agente el skill de los ingenieros', copyLabel: 'Copiar la frase que carga el skill', expect: 'El agente lee el skill: qué ejecutar primero y qué leer.', help: 'Si el agente no encuentra el skill o no lo sigue' },
        { label: 'Dígale esto al agente', copyLabel: 'Copiar la frase que hay que decir', expect: 'El agente ejecuta primero la comprobación:', help: 'Si la comprobación muestra un error o no arranca' },
      ],
      folderNote: 'Abra la misma carpeta en su agente de programación como carpeta de trabajo.',
      copy: 'Copiar',
      copied: 'Copiado',
      copyOk: 'Copiado al portapapeles.',
      copyFail: 'No se pudo copiar. Seleccione el texto y cópielo.',
      done: 'Cuando funcionó',
      conditions: ['La comprobación pasó.', 'El agente leyó el contexto aprobado, no las fuentes.', 'El plan cita la sección 3.5 y la regla del recordatorio.'],
      doneNote: 'Citado de la ejecución registrada el 28 de noviembre de 2026 con un agente de programación, que recibió exactamente estos cuatro pasos; «…» marca un corte. Las palabras de su agente serán distintas.',
      next: 'Después',
      nextRole: 'En el proyecto de su equipo, el responsable del plan ejecuta carrydown y genera el skill de los ingenieros; cada ingeniero lo instala una vez.',
      nextInstall: 'Instale carrydown',
    },
  },

  diagram: {
    ariaLabel:
      'El contexto de proyecto que usted aporta, documentos, decisiones y más tarde un cambio, alimenta al agente de IA. Este genera para su equipo un plan de proyecto para revisar y aprobar, una especificación por cada elemento de trabajo, un tablero de GitHub con incidencias e hitos donde cada incidencia enlaza su especificación y cita sus fuentes, y un agent skill específico del proyecto que cada ingeniero instala una vez y usa con un agente de programación.',
    provideHeading: 'Contexto que usted aporta',
    generatesHeading: 'El agente de IA genera para su equipo',
    documents: 'Documentos',
    documentsNote: 'arquitectura, requisitos, reglas',
    decisions: 'Decisiones',
    decisionsNote: 'personas, asignación, plazos',
    later: 'Después',
    changed: 'Algo cambió',
    changedNote: 'documento cambiado o spec errónea',
    agent: 'Agente de IA',
    agentVerbs: ['lee, planifica, cita,', 'traspasa, reconcilia'],
    plans: 'Planifica',
    plansTitle: 'Plan para revisar y aprobar',
    plansNote: 'hitos, líneas, fechas ajustadas a su gente',
    writes: 'Escribe',
    writesTitle: 'Una especificación por elemento',
    writesNote: 'todas de la misma verdad de referencia',
    opens: 'Abre',
    opensTitle: 'Tablero de GitHub con incidencias e hitos',
    opensNote: 'cada incidencia enlaza especificación y fuentes',
    generates: 'Genera',
    generatesTitle: 'Agent skill del proyecto',
    generatesNote: 'instalado una vez por cada ingeniero',
    engineers: ['Ingenieros con', 'agentes de código'],
  },
};
