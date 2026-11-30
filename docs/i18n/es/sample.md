# Ejemplo: aprobaciones de gastos

Un agente de IA planifica el proyecto en función de personas reales y después lleva la arquitectura a cada issue y al agente de programación de cada ingeniero. Usted instala dos skills, y se genera una skill para sus ingenieros.

Para ver el ejemplo sin abrir los archivos, lea [el recorrido por el ejemplo](https://carriedcontext.dev/sample/): lo que generó el agente, cada artefacto con un extracto y un enlace a su archivo, y un cambio seguido a lo largo del proyecto.

Esto es un ejemplo. El proyecto es ficticio. Las personas, la empresa y las cifras son inventadas. Sustitúyalo todo por su propio material.

Muestra lo que producen las dos skills de carrydown a partir de una verdad de referencia (ground truth) breve, incluida la skill que generan para los ingenieros. Es un proyecto después de su publicación: el responsable del plan respondió que sí a la pregunta "Can everyone who can read this repository see all of these documents and your staffing notes?" (¿todas las personas que pueden leer este repositorio pueden ver todos estos documentos y sus notas de personal?), aprobó los resultados exactos y los exportó con un recibo.

Esta carpeta se publica dos veces. Se encuentra en [el repositorio principal de carrydown](https://github.com/sct-will/carrydown), en `sample/expense-approvals/`, y es la raíz de [el repositorio carrydown-sample](https://github.com/sct-will/carrydown-sample), donde los scripts de carrydown crearon los issues reales y el tablero del proyecto a partir de este plan. El README de ese repositorio muestra las renderizaciones y los resultados del ejemplo.

## Qué hay aquí

| Ruta | Qué es | Quién lo hizo |
| --- | --- | --- |
| `ground-truth/architecture.md` | El documento fuente. Unas ocho páginas: contexto, requisitos, arquitectura, dos reglas de gobernanza, un estándar de desarrollo, una nota de un analista de negocio, interfaces y riesgos. Un material de prueba público y ficticio. Un proyecto real no necesita sus originales en git. | El responsable del plan |
| `people.yaml` | Dos personas con líneas de trabajo, porcentaje de dedicación (una al 100, otra al 60), días libres y un asesor. Un material de prueba público y ficticio. En un proyecto real, este archivo está en el espacio de trabajo privado y nunca en git. | La entrevista |
| `timeline.yaml` | Fecha de inicio, fecha objetivo, 11 semanas de trabajo, una semana de pausa, el trabajo que se gestiona fuera del equipo, convenciones. | La entrevista |
| `docs/ground-truth/architecture.md` | La renderización con un índice de secciones. Es opcional en un proyecto: las comprobaciones pasan sin ella. | `render_ground_truth.py` |
| `docs/ground-truth/architecture.index.txt` | Una línea por encabezado con su número de línea. | `render_ground_truth.py` |
| `docs/spec/plan.yaml` | El plan publicado: cinco hitos, nueve elementos de trabajo, dos líneas de trabajo, una pausa y puntos de control. Contiene identificadores y líneas de trabajo para las personas y, para cada fuente, solo un identificador, un nombre y una versión. Ningún nombre, ninguna ruta de fuente, ninguna clasificación, ningún resumen criptográfico. | `release.py prepare`, a partir del plan del responsable |
| `docs/spec/README.md` | Convenciones, calendario, plantillas de comentarios y el índice. No nombra ninguna ruta de fuente. | `scaffold_spec.py` |
| `docs/spec/m*/milestone.md` | Un archivo por hito: el contenido de la subépica. | `scaffold_spec.py`, y después redactado |
| `docs/spec/m*/wi-NN-*.md` | Una especificación por elemento de trabajo. Cita secciones de las fuentes en líneas como `architecture section 3.5`. | `scaffold_spec.py --stubs`, y después redactado |
| `docs/context/wi-NN.md` y `wi-NN.bundle.json` | El contexto aprobado de cada elemento de trabajo: el texto exacto de las secciones que cita, las decisiones que resuelven los conflictos y los usos permitidos del texto, con su registro de integridad. | `compile_bundles.py`, a través de `release.py prepare` |
| `docs/release/<request id>.receipt.json` | El recibo público de la versión: sus identificadores, estado, público, destinos, versiones de las fuentes y el resumen criptográfico de cada archivo. Contiene evidencia local del responsable, marcada como no autenticada. | `release.py export` |
| `docs/dev/skills/expense-approvals-dev/` | La skill de los ingenieros para este proyecto, con `scripts/check_context.py`. | `generate_dev_skill.py`, el último paso de `carrydown-plan-to-github` |
| `.github/workflows/check-specs.yml` y `tools/carrydown/` | El verificador en la integración continua, y su copia. | `scaffold_spec.py --ci` |
| `.gitignore` | Las cuatro líneas de exclusión que escribe el andamiaje: `docs/source/`, `people.yaml`, `.carrydown/local.yaml` y `.carrydown/cache/`. | `scaffold_spec.py --init` |

Los identificadores 5 y 10 faltan a propósito. Son trabajo que el plan no programa, gestionado fuera del equipo (la selección del equipo piloto y la aprobación de finanzas), y aparecen en las especificaciones solo como una "external input" (aportación externa).

## Por qué los originales y el personal están aquí

Un proyecto real no copia en git los registros de personal ni los originales confidenciales. El ejemplo conserva `people.yaml` y `ground-truth/architecture.md` porque son explícitamente públicos y ficticios, y porque le permiten ejecutar todos los pasos. `.gitignore` incluye `people.yaml` igual que lo haría el de un proyecto real, y git sigue rastreando el archivo aquí porque se agregó antes que esa línea.

El proyecto publicado no los necesita. Un clon nuevo sin espacio de trabajo privado, sin original, sin renderización y sin `people.yaml` pasa el verificador (`check_specs.py --view released`, 0 hallazgos) y la comprobación de contexto de los ingenieros (`check_context.py WI-06`, código de salida 0 una vez que el clon tiene un `origin` desde el que actualizarse). La línea `people overlay not loaded: capacity, dates and names not checked` es la esperada en ese caso. Esas comprobaciones de planificación se ejecutan en la máquina del responsable, donde está el archivo de personas.

La parte del responsable en el ejemplo es un material de prueba del repositorio principal de carrydown, en `tests/fixtures/sample-workspace/`. Contiene el plan de trabajo del responsable, `drafts/plan.yaml`, con la clasificación de la fuente (`repo-readers`), la ruta del original y de la renderización y sus resúmenes criptográficos, y los registros de la versión: la instantánea, el manifiesto, la solicitud, la aprobación local y el evento de activación. `python3 tests/rebuild_sample_release.py --check` reconstruye toda la versión a partir de esta carpeta y compara cada byte.

## Ejecútelo

Desde la raíz del repositorio principal de carrydown. Es la carpeta en la que clonó el repositorio de carrydown, la que contiene `scripts/` y `sample/`: abra un terminal allí o entre en ella con `cd`. Estos comandos no cambian nada. Comprueban el ejemplo, informan sobre su plan, muestran de antemano el renderizador y la sincronización con GitHub, y reconstruyen la versión en una carpeta temporal para compararla. Ninguno necesita un token ni la red.

Empiece por la vista previa del renderizador. Es la primera etapa de un plan: renderizar la verdad de referencia. Una renderización es la copia en Markdown de un documento fuente, con números de sección estables, que citan el plan y las especificaciones.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --version 0.3 --date 2026-10-24 --dry-run
```

Imprime lo que escribiría y termina con la línea que dice que no se escribió nada:

```text
would write docs/ground-truth/architecture.md: 344 lines, 31 headings, 0 figures
would write docs/ground-truth/architecture.index.txt
1 document(s) checked
note: docs/spec/plan.yaml is a released plan, so content_sha256 and rendering_sha256 for architecture are not recorded in it. They are recorded in the workspace plan when the project has one
Dry run: nothing was written.
```

La nota significa que el plan publicado no guarda ninguna huella de la fuente. El plan de trabajo del responsable, en el espacio de trabajo privado, sí la guarda, de modo que se detecta un cambio posterior en la fuente.

Después, los otros cinco. La comprobación del plan del ejemplo y de sus nueve especificaciones:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals
```

La misma comprobación tal como la ve un clon nuevo, el plan publicado frente a sus contextos aprobados y sus recibos:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --view released
```

El calendario, la tabla de carga y la ruta crítica, con el archivo de personal para las comprobaciones de capacidad, fechas y nombres:

```bash
python3 scripts/check_specs.py --root sample/expense-approvals --report --people sample/expense-approvals/people.yaml
```

La vista previa de la sincronización con GitHub, a partir del plan solamente:

```bash
python3 scripts/github_sync.py --root sample/expense-approvals --offline
```

La versión reconstruida en una carpeta temporal y comparada byte a byte con lo que contiene el repositorio:

```bash
python3 tests/rebuild_sample_release.py --check
```

La forma `--offline` de `github_sync.py` muestra el plan sin leer GitHub. Para ver los comandos de versión en una copia desechable del ejemplo, con el plan de trabajo del responsable en su sitio, lea la primera sección de [la ejecución registrada](https://github.com/sct-will/carrydown/blob/main/docs/sample-run.md) en el repositorio principal: muestra `release.py release`, el único comando de la ruta del sí, como simulación (dry run) y con `--apply`, junto con lo que imprime cada uno.

El renderizador escribe archivos locales a menos que pase `--dry-run`: la renderización, su índice y, en un plan de trabajo, las huellas de la fuente. El andamiaje y el generador de skills escriben archivos locales solo con `--apply`. Todo comando que escribe en GitHub es una simulación hasta que pase `--apply`. Use un repositorio desechable propio para cualquier escritura en GitHub, y agregue `--apply` solo cuando haya leído lo que haría.

## Escribir una renderización (esto cambia el ejemplo)

Este comando escribe archivos en el ejemplo. Ejecútelo solo en una copia desechable del repositorio de carrydown, como un clon nuevo que elimine al terminar, nunca en una copia que quiera conservar. Escribe la renderización en una carpeta aparte, `sample/expense-approvals/my-test/`, para no sobrescribir la renderización incluida, y deja el plan publicado tal como está. Git ignora esa carpeta.

```bash
python3 scripts/render_ground_truth.py sample/expense-approvals/ground-truth/architecture.md --root sample/expense-approvals --out-dir my-test/ground-truth --version 0.3
```

## En GitHub

Los issues y el tablero público de este plan están en el repositorio del ejemplo: [sus issues](https://github.com/sct-will/carrydown-sample/issues) y [el tablero público](https://github.com/users/sct-will/projects/2). Empiece por la vista Board del tablero. La vista Roadmap muestra barras solo después de elegir sus campos de fecha a mano una vez (Complete by, y Checkpoint para los marcadores), porque el script todavía no los configura. Ese clic figura en la lista que `github_project.py` imprime al final de cada ejecución.

## Hágalo suyo

[Instale carrydown](https://github.com/sct-will/carrydown/blob/main/docs/setup.md) y después, en la carpeta de su propio proyecto, dé a su agente las rutas de los documentos de su proyecto y diga "Set up a project plan from these documents." (prepare un plan del proyecto a partir de estos documentos). Anteponga "Use the carrydown-ground-truth skill." (use la skill carrydown-ground-truth) si no reconoce la skill. Los documentos pueden quedarse donde están. El agente pregunta primero quién puede verlos. Lea [quién puede ver sus documentos](https://github.com/sct-will/carrydown/blob/main/docs/setup.md#before-you-add-documents-who-may-see-them) antes de responder.
