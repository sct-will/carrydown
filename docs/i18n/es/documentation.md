# carrydown

carrydown es la implementación de referencia de código abierto del [desarrollo con contexto transmitido (carried-context development)](https://carriedcontext.dev). Su agente de IA usa dos skills para crear un plan conectado, especificaciones, issues de GitHub y un tablero del proyecto a partir de los documentos acordados del proyecto y de las restricciones de su equipo. También genera una skill específica del proyecto para los agentes de programación de sus ingenieros.

- **Las decisiones del proyecto se mantienen conectadas entre especificaciones.** El plan y las especificaciones usan las mismas fuentes acordadas. Las dependencias, las interfaces compartidas y los criterios de aceptación se revisan en conjunto para detectar vacíos y conflictos.
- **Las decisiones y las fuentes llegan a cada agente de programación.** La skill del proyecto generada indica al agente de programación de cada ingeniero que lea la especificación aprobada, los extractos citados de las fuentes y las convenciones del proyecto antes de planificar el código.
- **Mantenga el traspaso alineado a medida que el proyecto cambia.** Informe de una fuente modificada o de un problema en una especificación. Su agente propone actualizaciones para el trabajo que podría verse afectado y conserva las correcciones de los ingenieros que todavía encajan. Usted resuelve los conflictos y aprueba las actualizaciones antes de su publicación.

[![Estado de la integración continua](https://github.com/sct-will/carrydown/actions/workflows/ci.yml/badge.svg)](https://github.com/sct-will/carrydown/actions/workflows/ci.yml) [![Licencia](https://img.shields.io/github/license/sct-will/carrydown?v=2)](../../../LICENSE) [![Agent Skills](https://img.shields.io/badge/Agent%20Skills-2%20skills-BC5A2E)](https://agentskills.io)

[Comience aquí](#comience-aquí) | [Qué decirle a su agente, y cuándo](#qué-decirle-a-su-agente-y-cuándo) | [Preguntas frecuentes](https://carriedcontext.dev/faq/) | [Cómo funciona](#cómo-funciona) | [Explore el ejemplo](#explore-el-ejemplo) | [Qué obtiene](#qué-obtiene) | [Gobernanza de la IA](#cómo-apoya-carrydown-la-gobernanza-de-la-ia) | [Contribuir y licencia](#contribuir-y-licencia)

<br />

## Comience aquí

**¿Va a empezar un plan nuevo?** Siga [Instale carrydown y comience su primer plan](setup.md), el único lugar donde se instalan las skills y se empieza. Explica la preparación de la computadora, la instalación y la primera conversación con su agente. Para ver lo que producen las skills antes de instalarlas, lea [el recorrido por el ejemplo](https://carriedcontext.dev/sample/). Si ya instaló las skills, use el atajo que está al principio de esa guía. El agente hace una pregunta adicional antes de empezar: si todas las personas que pueden leer el repositorio pueden ver todos sus documentos y sus notas de personal. La mayoría de los equipos responde que sí, y no cambia nada más. Si algunos documentos son confidenciales, lea primero [quién puede ver sus documentos](setup.md#antes-de-agregar-documentos-quién-puede-verlos).

**Requisitos.** Un agente de programación compatible con Agent Skills y Node.js 22.20 o posterior para el instalador estándar, que también usa Git. Sin Node.js, use la [instalación manual](install-options.md#instalación-manual-sin-nodejs). Las skills también necesitan Python 3.9 o posterior y Git. Comprueban ambos al iniciarse y ofrecen instalar Python después de que usted diga que sí. La [guía de instalación](setup.md#antes-de-nada-python) muestra los pasos manuales de Python para macOS, Windows y Linux. Para publicar necesita un repositorio de GitHub en el que pueda escribir, permiso para crear issues y Projects, y un token en el momento de publicar; para planificar en local no necesita nada de eso.

**Tres términos que encontrará primero.** La verdad de referencia (ground truth) es el conjunto de documentos que su proyecto debe cumplir, una skill es una carpeta de instrucciones que carga su agente de programación, y una simulación (dry run) muestra de antemano lo que haría un comando sin escribir nada. El [glosario](plan-owner-guide.md#glosario) explica los demás.

**¿Tiene un plan que revisar o publicar?** Continúe con [Revise y publique su plan](plan-owner-guide.md).

**¿El proyecto cambió después de la planificación?** Lea [cuando el proyecto cambia](#cuando-el-proyecto-cambia) y diga qué cambió.

**¿Algo no funciona?** Lea [solución de problemas](troubleshooting.md): instalación, formatos de las fuentes, permisos de GitHub, publicación y actualizaciones.

<br />

## Qué decirle a su agente, y cuándo

Use las frases siguientes para empezar a planificar, publicar el trabajo aprobado, informar de un cambio o comenzar un elemento de trabajo. Su agente le guía por los pasos, le pide sus decisiones y aprobaciones, y le dice qué hacer a continuación. Las frases se dicen en inglés, porque las skills las reconocen así.

**Responsable del plan**

| Lo que quiere hacer | Lo que debe decir |
| --- | --- |
| Empezar un plan nuevo | "Set up a project plan from these documents." (prepare un plan del proyecto a partir de estos documentos) |
| Publicar un plan o una actualización aprobados | "Put the plan on GitHub." (ponga el plan en GitHub) |
| Actualizar un plan de carrydown existente | "This changed: [describe the change or provide revised documents]." (esto cambió: describa el cambio o aporte los documentos revisados) |

**Ingenieros**

| Lo que quiere hacer | Lo que debe decir |
| --- | --- |
| Comenzar un elemento de trabajo | "Work on WI-03." (trabaje en WI-03) |
| Informar de un problema en una especificación | "This specification seems wrong because [explanation]." (esta especificación parece incorrecta porque [explicación]) |

Cuando informa de un problema en una especificación, su agente redacta una solicitud para que usted la revise y la publique.

<br />

## Cómo funciona

![Cuatro etapas. Primero, sus documentos y las restricciones de su equipo. Segundo, su agente de IA redacta el plan conectado y las especificaciones. Tercero, usted revisa el plan y las especificaciones y después aprueba la publicación. Cuarto, el agente de programación de cada ingeniero comprueba y lee su traspaso aprobado: la especificación, los extractos aprobados de las fuentes y las convenciones del proyecto. Una línea ámbar lleva los extractos aprobados de las fuentes desde el borrador, a través de su aprobación, hasta el agente de programación. Cada ingeniero instala la skill generada una vez y después pide a su agente que comience un elemento de trabajo. Una flecha de retorno indica que debe decirle a su agente de planificación qué cambió y revisar las actualizaciones propuestas antes de publicarlas. Sus documentos pueden quedarse donde están, y usted aprueba qué extractos de las fuentes llegan a los ingenieros.](../../images/handoff.png)

*Su agente redacta, usted aprueba y cada agente de programación parte de su traspaso aprobado.*

1. **Planifique para su equipo.** Indique al agente dónde está la verdad de referencia. Puede incluir archivos de Word, Markdown, texto sin formato, PDF e imágenes sobre arquitectura, requisitos, reglas de gobernanza, estándares de desarrollo y contexto de la empresa. El agente hace un inventario de los archivos y crea renderizaciones en Markdown que se pueden revisar. Informa de los archivos que no puede leer y continúa con las fuentes que puede procesar. Ponga primero las fuentes de mayor precedencia cuando puedan entrar en conflicto. Si conoce el tamaño del equipo y la duración prevista del proyecto, inclúyalos. También puede aportar las habilidades y el trabajo preferido de cada ingeniero. El agente los usa para proponer las líneas de trabajo y las asignaciones que mejor encajan, explica las ventajas y desventajas, y recurre al enfoque de asignación predeterminado cuando la información falta o no es clara. Cuando los datos de personal no están o no son claros, la planificación continúa con las reglas predeterminadas de capacidad, dependencias y cambio de contexto. La skill `carrydown-ground-truth` le hace una entrevista y después redacta un plan y una especificación por elemento de trabajo, ajustados a sus restricciones. Cada ingeniero tiene una línea de trabajo, o carril de trabajo. Cada hito termina con una demostración integrada. Los nombres, las habilidades, los días libres y la dedicación se guardan en un archivo privado en su máquina, no en el plan. Los documentos confidenciales pueden quedarse fuera del proyecto: la primera pregunta que hace el agente decide si la redacción se hace en el repositorio o en un espacio de trabajo privado.
2. **Cuestione, repare y apruebe.** Después de las comprobaciones habituales, el agente hace una pasada adversarial aparte sobre el plan y las especificaciones completos. Busca alcance que falte, conflictos de recursos, errores de dependencias y una mejor secuencia. Revise sus tablas de cobertura y de riesgos en `docs/spec/plan-review.md` y después deje que el agente aplique las reparaciones que usted acepte. Usted decide los responsables, las fechas, el alcance y el orden.
3. **Publique en GitHub.** Diga "Put the plan on GitHub." (ponga el plan en GitHub). La skill `carrydown-plan-to-github` muestra una vista previa breve de lo que se compartirá, con quién y dónde, y le pregunta en una sola solicitud si esos resultados se pueden compartir y si puede crear los elementos de GitHub. Después escribe los archivos aprobados, un pequeño recibo y la skill de los ingenieros, y hace commit y push de ellos después de un sí aparte de usted. Tras las simulaciones, crea una épica principal para el plan, una subépica por hito, un issue que enlaza con la especificación de cada elemento de trabajo, y el tablero.
4. **Comience un elemento de trabajo.** Cada ingeniero instala la skill generada una vez y después nombra el identificador del elemento de trabajo, por ejemplo, "Work on [work item ID]" (trabaje en [identificador del elemento de trabajo]). La skill comprueba que el contexto aprobado del elemento esté intacto y al día. A continuación, su agente lee la especificación, el contexto aprobado y las convenciones del proyecto antes de planificar el código. El contexto aprobado contiene el texto exacto de las secciones de las fuentes que cita el elemento, y nada más de sus documentos. Todas las personas que leen el repositorio pueden leerlo, así que solo contiene texto aprobado para todas ellas. La skill generada lleva el nombre del proyecto.
5. **Actualice cuando el proyecto cambie.** Diga "This changed: [describe the change or provide revised documents]." (esto cambió: describa el cambio o aporte los documentos revisados). La skill `carrydown-ground-truth` compara el cambio con las fuentes revisadas y con el trabajo actual, y el responsable del plan aprueba la actualización. Después, la skill `carrydown-plan-to-github` la lleva al traspaso de ingeniería.

<br />

## Cuando el proyecto cambia

Abra su agente en la carpeta del proyecto existente y diga:

> **“This changed: [describe the change or give the revised document’s path].”**

(Esto cambió: describa el cambio o indique la ruta del documento revisado.)

Sus documentos pueden quedarse donde están. El agente identifica el trabajo que podría verse afectado, conserva las correcciones de los ingenieros que todavía encajan y le presenta los conflictos para que usted decida. Revisen juntos las actualizaciones propuestas y apruebe lo que deba cambiar.

Cuando esté listo para publicar, diga:

> **“Put the plan on GitHub.”**

(Ponga el plan en GitHub.)

El agente muestra de antemano lo que se compartirá y le pide su aprobación antes de publicar.

Los ingenieros ven las actualizaciones después de traer los archivos publicados y de que su agente ejecute la comprobación del elemento de trabajo. Avise al equipo cuando un cambio afecte a trabajo que ya está en curso.

La [guía del responsable](plan-owner-guide.md#cuando-el-proyecto-cambia) explica la revisión. Para una actualización interrumpida, consulte [recuperación](recovery.md#reanudar-una-actualización-del-proyecto).

<br />

## Explore el ejemplo

[El recorrido por el ejemplo](https://carriedcontext.dev/sample/) muestra lo que generó un agente de IA con carrydown para un proyecto ficticio de aprobación de gastos: seis artefactos, desde el plan hasta el tablero del proyecto, y un cambio seguido a lo largo del proyecto. Cada artefacto enlaza con su archivo real. Todo lo que crearon las dos skills es público en [carrydown-sample](https://github.com/sct-will/carrydown-sample).

<br />

## Qué obtiene

Su agente de IA genera estos artefactos con las skills de carrydown. El plan registra cada fuente en orden de precedencia. Cada elemento de trabajo puede citar secciones de una o varias fuentes, con las fechas y la capacidad comprobadas frente al equipo nombrado.

- **Un plan** que usted revisa como una página en su navegador: hitos, líneas de trabajo, responsables y fechas ajustados a sus personas y a su tiempo, con una tabla de carga y una ruta crítica, y una razón escrita para cada hito. Las habilidades y preferencias de trabajo opcionales informan asignaciones explicables que encajan mejor, sin convertirse en requisitos previos. El agente escribe la página del plan en su espacio de trabajo privado a partir de los mismos datos que usan las comprobaciones y la actualiza después de cada cambio, y usted pide los cambios en la conversación. El plan confirmado en el repositorio, `docs/spec/plan.yaml`, contiene solo identificadores y líneas de trabajo. Los nombres, las habilidades, los días libres y la dedicación se quedan en un archivo privado en su máquina, y la tabla de carga y las comprobaciones de fechas se ejecutan allí.
- **Una especificación por elemento de trabajo**, la porción de trabajo más pequeña que un ingeniero puede terminar y mostrar, que cita las secciones de las que procede y que se comprueba frente al plan con un script que también se ejecuta en la integración continua (comprobaciones automáticas en cada pull request). Las comprobaciones pasan desde un clon limpio, sin espacio de trabajo privado y sin los documentos originales.
- **Un contexto aprobado por elemento de trabajo** en `docs/context/`: el texto exacto de las secciones de las fuentes que cita el elemento, las decisiones que resuelven los conflictos entre ellas y los usos permitidos del texto. Usted aprueba este texto para todas las personas que pueden leer el repositorio, y es la única parte de sus documentos que llega a los agentes de los ingenieros.
- **Un recibo de versión** en `docs/release/`: un pequeño archivo público que nombra la versión aprobada, su estado y su caducidad, para que las comprobaciones y la skill de los ingenieros puedan encontrarla.
- **Un informe de la revisión de segunda pasada**, con la cobertura de las fuentes, la evidencia, el razonamiento y los riesgos, además de sus decisiones y de las comprobaciones de las reparaciones aceptadas. El agente cuestiona cómo funcionará el plan para cada ingeniero, más allá de las comprobaciones de coherencia del script.
- **Issues de GitHub**, uno por elemento de trabajo bajo una subépica por hito, cada uno de los cuales indica al agente del ingeniero qué debe leer.
- **Un tablero de GitHub Project** con las unidades de trabajo, las líneas de trabajo, las fechas y los puntos de control ya completados.
- **La skill de los ingenieros**, generada a partir de sus especificaciones y confirmada en su repositorio, de modo que "Work on [work item ID]" indica al agente de programación que compruebe y lea la especificación y el contexto aprobado de ese elemento antes de tocar el código.

<details>
<summary>Dónde van los archivos en su proyecto</summary>

```text
docs/
  spec/
    plan.yaml          the schedule as data: ids, tracks and decisions, no staffing details
    README.md          conventions, schedule, comment templates, index
    plan-review.md     second-pass coverage, findings, decisions, repair evidence
    m1-.../            one folder per milestone
      milestone.md     the sub-epic content
      <id>-<slug>.md   one specification per work item
  context/
    <id>.md            the approved text of the sections the item cites
    <id>.bundle.json   its integrity record
  release/
    <request-id>.receipt.json   the public receipt of one approval
  dev/skills/<project>-dev/
    SKILL.md  README.md  references/  scripts/check_context.py  scripts/check_python.py
  ground-truth/        optional. Renderings, only when you answered yes to the one question
  source/              optional, ignored by git. Originals, only if you want a local copy
```

Su espacio de trabajo privado no está en el proyecto. Se encuentra en `~/.carrydown/workspaces/<slug>/` y contiene el archivo de personal, los originales y las renderizaciones de los documentos restringidos, y todos los borradores, instantáneas y registros de aprobación. Un puntero hacia él, `.carrydown/local.yaml`, es el único rastro en el proyecto, y git lo ignora.

</details>

[Lea el método de planificación](method.md) para conocer las reglas que rigen los hitos, las líneas de trabajo, la capacidad y los puntos de control.

<br />

## ¿Cómo apoya carrydown la gobernanza de la IA?

Puede darle al agente reglas de gobernanza, estándares de ingeniería y contexto específico de la empresa junto con el documento técnico. Word, Markdown y el texto sin formato se renderizan directamente. El agente puede hacer extracciones revisadas en Markdown de archivos PDF legibles, de imágenes y de otros archivos. El plan registra la versión y la precedencia de cada fuente, y cada elemento de trabajo registra referencias a secciones concretas de cada fuente. El verificador valida esas referencias frente al documento renderizado mientras usted redacta, y frente al contexto aprobado del elemento en un clon limpio. La skill de los ingenieros generada comprueba ese contexto y dirige hacia él al agente de programación, de modo que el agente lee las reglas aplicables antes de planificar el código.

Así, el contexto de la organización pasa a formar parte del traspaso de ingeniería habitual. Una empresa puede codificar reglas de seguridad, privacidad, accesibilidad, tratamiento de datos, patrones aprobados o evidencia de revisión en documentos fuente mantenidos, y después rastrear cada regla aplicable hasta las especificaciones, los issues y el editor con agentes. Usted revisa los borradores y aprueba exactamente lo que se comparte, con quién y dónde, después de ver una vista previa y una simulación. El plan, las especificaciones, las versiones de las fuentes y las decisiones registradas se quedan en su repositorio para revisarlos a medida que el proyecto cambia.

Las comprobaciones automáticas validan la coherencia con el plan y si existen las secciones citadas. La revisión de segunda pasada del agente examina si el trabajo completado cubre las fuentes y se ajusta a las restricciones del equipo, y registra la evidencia y los riesgos para que usted decida. La revisión de un agente puede pasar por alto problemas. Su equipo sigue siendo quien juzga si la interpretación y el trabajo resultante cumplen los requisitos de su organización.

Algunos documentos no son para todas las personas que pueden leer el repositorio del proyecto. carrydown puede guardarlos en un espacio de trabajo privado y compartir solo las secciones que usted apruebe. No puede ocultar texto a un compañero que puede leer el repositorio, y no puede recuperar un texto que ya se entregó. Para saber qué protege carrydown y qué no puede proteger, lea las [preguntas de seguridad para empresas](enterprise-security.md).

<br />

## Contribuir y licencia

[CONTRIBUTING.md](../../../CONTRIBUTING.md) muestra cómo ejecutar usted mismo los scripts y las comprobaciones, conforme al [código de conducta](../../../CODE_OF_CONDUCT.md); [SECURITY.md](../../../SECURITY.md) trata los informes privados. Todo el contenido de este repositorio tiene licencia [Apache 2.0](../../../LICENSE). Lectura opcional: [solución de problemas](troubleshooting.md), [preguntas de seguridad para empresas](enterprise-security.md) junto a la [guía de seguridad](security.md), [registro de cambios](../../../CHANGELOG.md).

Si carrydown le ha sido útil, marque el repositorio con una estrella para que el próximo responsable de un plan lo encuentre. Si ve algún error, abra un [issue](https://github.com/sct-will/carrydown/issues).
