# Revisar y publicar su plan

Use esta guía cuando las skills ya estén instaladas y su agente esté empezando la entrevista. Le acompaña al responder las preguntas, revisar los borradores, publicar en GitHub y mantener el proyecto alineado cuando cambia.

Si no ha instalado carrydown, siga primero [Instalar carrydown y empezar su primer plan](setup.md). Cuando empiece la entrevista, continúe aquí. Las páginas de referencia ofrecen contexto opcional.

¿Ya tiene un borrador? Vaya directamente a [revisar el plan](#revisar-el-plan). ¿Está aprobado y listo para publicar? Vaya a [publicar lo que verán los ingenieros](#publicar-lo-que-verán-los-ingenieros) y a [prepararse para GitHub](#prepararse-para-github).

[Responder la entrevista](#qué-le-pregunta-el-agente) | [Revisar el plan](#revisar-el-plan) | [Revisión de segunda pasada](#la-revisión-de-segunda-pasada-del-agente) | [Revisar las especificaciones](#revisar-las-especificaciones) | [Versión](#publicar-lo-que-verán-los-ingenieros) | [Prepararse para GitHub](#prepararse-para-github) | [Publicar](#el-paso-de-github) | [Traspaso](#entregar-el-trabajo-a-los-ingenieros) | [Cuando el proyecto cambia](#cuando-el-proyecto-cambia) | [Actualizar el plan](#actualizar-el-plan) | [Obtener ayuda](#si-algo-sale-mal)

## Quién hace qué

| Rol | Qué hace |
| --- | --- |
| Responsable del plan | Un gerente de ingeniería, un gerente de producto u otra persona responsable del plan. Responde la entrevista, revisa los borradores, aprueba la publicación y entrega a los ingenieros su skill generada. |
| Ingenieros | Instalan la skill generada, trabajan a partir de sus especificaciones, señalan un problema de especificación cuando lo encuentran y demuestran el trabajo terminado. |
| Partes interesadas | Las personas que rinden cuentas del resultado. Asisten a las demostraciones y deciden si se cumplieron los criterios de aceptación. No ejecutan nada. |

El agente redacta, comprueba y completa. Usted decide los responsables, las fechas, el alcance y el orden.

**Traiga a un líder técnico si no conoce bien el código.** Hágalo para la entrevista y para la revisión del plan. Algunas preguntas requieren ese conocimiento: qué documento prevalece cuando dos se contradicen, qué agentes de programación usan los ingenieros y cómo se compila, se prueba y se integra el código. El agente trabaja a partir de sus respuestas. No conoce su sistema.

**Qué decir.** El lenguaje cotidiano es el punto de entrada normal. Las mismas tablas están en [el README](documentation.md#qué-decirle-a-su-agente-y-cuándo).

Responsable del plan:

| Qué quiere hacer | Qué decir |
| --- | --- |
| Crear un plan | "Set up a project plan from these documents." (Prepara un plan de proyecto a partir de estos documentos.) |
| Publicar el plan aprobado | "Put the plan on GitHub." (Publica el plan en GitHub.) |
| Actualizar un proyecto existente | "This changed: [describe the change or provide revised documents]." (Esto cambió: [describa el cambio o aporte los documentos revisados].) |

Ingenieros:

| Qué quiere hacer | Qué decir |
| --- | --- |
| Empezar un elemento de trabajo | "Work on WI-03." (Trabaja en WI-03.) |
| Señalar un problema de especificación | "This specification seems wrong because [explanation]." (Esta especificación parece incorrecta porque [explicación].) |

El responsable del plan usa las dos skills instaladas, los ingenieros usan la skill de los ingenieros que genera carrydown, y las partes interesadas revisan los resultados de cada hito. Si su agente no elige la skill correcta, nómbrela:

> "Use carrydown-ground-truth to update this existing project." (Usa carrydown-ground-truth para actualizar este proyecto existente.)

> **Importante: cuando el proyecto cambia**
>
> Si los requisitos, la arquitectura o las reglas de la empresa cambian de forma significativa, o un ingeniero encuentra un problema de especificación, diga:
>
> **"This changed: [describe the change or provide revised documents]."**
>
> Su agente revisará el proyecto existente, conservará las correcciones de los ingenieros y le mostrará las actualizaciones propuestas para que las apruebe.

Los pasos están en [cuando el proyecto cambia](#cuando-el-proyecto-cambia).

## Qué le pregunta el agente

La entrevista empieza con el paso 0, la pregunta sobre quién puede ver sus documentos, y luego tiene seis pasos. Las respuestas empiezan con `carrydown: interview, step N of 6`, con el número del paso actual en lugar de `N`. La columna del paso da ese número para cada pregunta. Estas preguntas le indican qué tener preparado. Las [definiciones útiles](setup.md#definiciones-útiles) de la guía de instalación explican los términos en una frase cada uno, y el [glosario](#glosario) contiene el resto.

Los pasos 1, 5 y 6 necesitan a alguien que conozca el sistema. Si no es usted, respóndalos con un líder técnico a su lado.

| Paso | El agente pregunta | Usted responde con |
| --- | --- | --- |
| 0 | Antes de renderizar nada o de preguntar por las personas: ¿puede todo el que lea este repositorio ver todos estos documentos y sus notas de personal? | Sí o no. Si responde que no: qué documentos están restringidos (por defecto, todos), quién puede aprobar que se compartan (logins de GitHub; por defecto, usted) y si las entradas originales se conservan después de una versión (por defecto se conservan, en el espacio de trabajo privado y nunca en el repositorio). |
| 1 | ¿Qué documentos debe obedecer el proyecto y cuál prevalece si dos se contradicen? | Rutas de archivo y el que prevalece |
| 2 | ¿Quién hace el trabajo, qué parte del sistema es responsabilidad de cada persona, desde cuándo y con qué porcentaje de su tiempo? | Nombres, una línea de trabajo para cada uno (una parte del trabajo de la que se encarga un ingeniero, como el back end o el front end), porcentajes de dedicación, fechas de inicio y días libres. El agente los guarda en un archivo privado en su equipo, y el plan contiene solo identificadores y líneas de trabajo. |
| 2, opcional | ¿Deben las habilidades o las preferencias de trabajo influir en las asignaciones propuestas? | Habilidades opcionales y trabajo preferido de algunos o todos los ingenieros. Omítalos si no los conoce. |
| 3 | ¿Cuándo debe entregarse, o cuántas semanas tiene? | Una fecha, un número de semanas o "derive the date" (deduce la fecha) |
| 4 | ¿Qué repositorio contendrá los issues? | owner/repo |
| 5 | ¿Qué agentes de programación usan los ingenieros, y qué deben ver las partes interesadas en la demostración de cada hito para darlo por terminado? | Los agentes y las palabras de las partes interesadas, que se convierten en criterios de aceptación. Por ejemplo: "un aprobador puede aprobar un informe enviado desde su bandeja de entrada". |
| 6 | ¿Cómo se compila, se prueba y se integra el código aquí? | Los comandos y la regla de ramas |

Sus archivos fuente son obligatorios. Indique al agente dónde guarda el documento técnico y el contexto más amplio. No necesita copiarlos al proyecto, y un documento confidencial debe quedarse donde está. Si quiere una carpeta local, use `docs/source/` y agréguela primero a `.gitignore`.

El agente hace un inventario de los archivos de Word, Markdown, texto sin formato, PDF, imagen y otros archivos legibles, y luego crea renderizaciones en Markdown que se pueden revisar. Informa de un archivo que ya está dentro del proyecto sin declararlo seguro. Identifica los archivos ilegibles y continúa con el resto. Solo se detiene cuando no puede procesar ninguna de las fuentes previstas. Si la respuesta es sí, escribe las renderizaciones en `docs/ground-truth/`. Si la respuesta es no, escribe todas las renderizaciones en el espacio de trabajo privado, incluidas las de los documentos que usted declare compartibles. Para saber qué significa cada respuesta en la práctica, lea [quién puede ver sus documentos](setup.md#antes-de-agregar-documentos-quién-puede-verlos).

El tamaño del equipo, la dedicación y las fechas objetivo pueden estar sin decidir. Si tiene un equipo y no tiene fecha, el agente deduce una fecha. Si tiene una fecha y no tiene equipo, propone la capacidad necesaria. Si no conoce ninguna de las dos cosas, propone un punto de partida y le pide que lo confirme. Las habilidades y las preferencias de trabajo son siempre opcionales. Si las proporciona, el agente propone la mejor correspondencia y la explica. Si faltan o no están claras, el agente usa el enfoque de asignación predeterminado y continúa.

Las capacidades requeridas, las decisiones de personal ya fijadas, la disponibilidad, las dependencias y las restricciones de entrega tienen prioridad sobre las preferencias. El agente registra su razonamiento y sus compromisos para cada correspondencia propuesta, y usted aprueba las asignaciones. El enfoque predeterminado asigna según las líneas de trabajo, la capacidad, las dependencias y la reducción de los cambios de contexto. El verificador informa del contexto de personal proporcionado, pero no puntúa ni rechaza una correspondencia.

La dedicación es la parte del tiempo de trabajo de cada persona disponible para este plan. El agente supone el 100 por ciento y le pide que lo confirme. Para alguien disponible tres días de cada cinco, indique el 60 por ciento. Mencione las fechas de inicio, los días libres, las pausas, el trabajo del que se encargan personas fuera del equipo y cualquier épica principal existente. Una épica es el issue principal de GitHub para todo el plan.

El trabajo del que se encargan personas fuera del equipo, como un equipo piloto, una aprobación o una revisión, se convierte en un [elemento externo](#glosario). El plan no lo programa, así que no es un issue del plan. Los elementos que lo esperan indican "external input" (entrada externa).

Los nombres y los datos personales son privados con cualquiera de las dos respuestas. El agente los escribe en `people.yaml` en su espacio de trabajo privado, con los mismos identificadores que el plan, y le muestra la ruta. La tabla de carga, las fechas y las comprobaciones de nombres se ejecutan en su equipo, donde está ese archivo. En un clon limpio, como en las comprobaciones que se ejecutan en cada pull request, esas comprobaciones indican `people overlay not loaded: capacity, dates and names not checked` y se omiten. Es lo esperado.

Los nombres no aparecen en `plan.yaml` ni en las especificaciones porque las personas cambian y los nombres son personales. El plan contiene identificadores y líneas de trabajo. El verificador combina el archivo privado cuando usted lo ejecuta, así que los archivos de especificación siguen siendo correctos cuando alguien entra en sustitución de otra persona. Los responsables figuran en los issues de GitHub, y usted elige si se publican los logins.

Confirme los comandos de ingeniería y las reglas de ramas con el equipo de ingeniería, o márquelos como "decide later" (decidir más tarde). El agente resume sus respuestas antes de escribir el plan. Revise y corrija el resumen antes de aprobarlo.

Si su documento no tiene secciones numeradas, pida al agente que proponga una numeración en el documento fuente. Revise esos cambios antes de que renderice el documento para la planificación.

Cuando publique, la segunda skill hace una pregunta más, una sola vez: ¿quién recibe la solicitud de aclaración de un ingeniero? La respuesta es una mención de una persona concreta en el elemento de trabajo o un issue existente del que usted o un compañero ya se encarga con ese fin. Indique un login de GitHub o un número de issue. El agente reutiliza lo que el proyecto ya registra, no adivina un destinatario a partir del nombre de una organización y le pide su aprobación antes de publicar el login de una persona. Sin destinatario, la solicitud de un ingeniero se muestra como no enviada y el ingeniero la entrega a mano.

Preparación opcional: la [lista detallada de entradas](inputs.md) incluye ejemplos, valores predeterminados y un formulario para copiar. También puede responder las preguntas a medida que el agente las hace.

## Revisar el plan

El agente escribe la página del plan, una página en su espacio de trabajo privado que usted abre en su navegador, y le da su ruta. La página se escribe a partir del plan, las especificaciones y el verificador, así que muestra las mismas cifras que usan las comprobaciones. Tiene cinco partes: la descripción general del proyecto, las personas y la viabilidad, los hitos, los elementos de trabajo con sus criterios de aceptación y sus fuentes, y los hallazgos de la revisión. Pida cambios en la conversación, por ejemplo "Move milestone 2 back a week." (Retrasa el hito 2 una semana.) El agente edita los archivos, ejecuta las comprobaciones y actualiza la página. Apruebe la versión que leyó: la página indica cuándo se escribió. Aprobar el calendario no aprueba cada especificación, así que lea también los elementos de trabajo y sus fuentes. Cuando el proyecto cambie más adelante, la página empezará por lo que cambió y lo que necesita su decisión.

El agente redacta. Usted decide. Le muestra:

- los **hitos**, cada uno con un criterio de salida que usted puede comprobar en una demostración,
- las **unidades de trabajo** (los bloques de tiempo), con fechas y sus pausas,
- cada **elemento de trabajo** con un responsable, una fecha, aquello de lo que depende y un tamaño como "Small, about 2 days" (pequeño, unos 2 días; la tabla de carga lee el número que sigue a "about"),
- la **tabla de carga**, cuánto trabajo tiene cada persona en cada unidad de trabajo como porcentaje de la capacidad que le da su dedicación, con una señal en cualquier unidad de trabajo que supere el 100 por ciento,
- la **ruta crítica**, la cadena de elementos que fija la fecha de finalización, y si cumple su objetivo,
- el **trabajo fuera del plan**, del que se encargan personas fuera del equipo y que queda como huecos en la numeración,
- la **justificación**: para cada hito, por qué contiene sus elementos y qué muestran juntos los ingenieros en su demostración, y para cada línea de trabajo, por qué sus elementos siguen este orden,
- la **revisión de la planificación**, el último bloque del informe del verificador, que enumera las líneas de trabajo que cubre cada hito, los elementos sin margen antes de su punto de control, los cambios de tema, los responsables de la ruta crítica y la relación de carga.

Preguntas que vale la pena hacer:

- ¿Qué pasa si uno de los ingenieros falta en la tercera semana?
- ¿Qué elemento puede retrasarse una semana sin mover la fecha de finalización? ¿Cuál no?
- ¿Hay alguien sin nada que hacer, o con tres entregas, en algún día?
- ¿Qué elementos esperan trabajo del que se encargan personas fuera del equipo?
- ¿Qué hito tiene el criterio de salida más débil?
- ¿Cada razón indicada es cierta según las fechas? Elija una y compruébela con el calendario.

Después de cambiar el calendario, revise la tabla de carga y la ruta crítica actualizadas antes de aprobar el plan.

## La revisión de segunda pasada del agente

Cuando el plan y las especificaciones terminados pasan el verificador ordinario, el agente hace una revisión adversarial independiente. Vuelve al material fuente y a las restricciones confirmadas, y luego cuestiona la cobertura, las dependencias, las personas, la dedicación, las líneas de trabajo, las correspondencias con las habilidades y preferencias proporcionadas, la composición de los hitos y los tiempos. También considera mejoras y sus compromisos. La falta de habilidades o preferencias es válida y no genera un hallazgo. Es una pasada distinta, incluso cuando no hay disponible un contexto de agente nuevo.

Lea `docs/spec/plan-review.md`, o el mismo archivo en el directorio de especificaciones que haya configurado. Su tabla de cobertura muestra qué requisitos y áreas de revisión se evaluaron. Su tabla de hallazgos da la evidencia, el razonamiento, la probabilidad, el impacto, la confianza y un cambio propuesto. La tabla de decisiones registra lo que usted acepta, rechaza o aplaza y cómo se verificaron las reparaciones aceptadas.

Usted decide los cambios de responsables, fechas, alcance y orden. El agente aplica las reparaciones que usted acepta, actualiza las especificaciones y el contenido de los hitos afectados, regenera los encabezados generados y vuelve a ejecutar el verificador y el informe del calendario. Revise el plan reparado y los riesgos restantes antes de la aprobación final. Un verificador sin errores o una revisión del agente sin hallazgos no garantizan que el plan sea correcto.

Para un plan local existente, diga "Review this plan with the second-pass prompt." (Revisa este plan con la instrucción de segunda pasada.) Para un plan publicado, diga "Review and repair the published plan." (Revisa y repara el plan publicado.) La ruta del plan publicado guarda el plan anterior, revisa los artefactos reales de GitHub y muestra una vista previa de las reparaciones externas después de que se acepten los cambios locales. Conserva los números de los issues y las ediciones hechas por personas. El agente registra cualquier actualización que quede pendiente de publicación.

## Revisar las especificaciones

Revise con el agente cada especificación generada antes de publicar. Compruebe si un ingeniero podría empezar a trabajar solo con el archivo. Empiece por "Why this work item exists" (por qué existe este elemento de trabajo) y "Acceptance criteria" (criterios de aceptación), y luego verifique las suposiciones con el código existente del que depende la especificación. Pida revisiones cuando haga falta. El agente edita los archivos y vuelve a ejecutar el verificador.

El verificador compara cada especificación con el plan. Se ejecuta en su equipo, y el agente puede agregarlo a la integración continua (CI, las comprobaciones automáticas en cada pull request). En CI falla de forma visible: una marca roja en cualquier pull request que haga que una especificación no coincida con el plan. Pida al agente que agregue el verificador de especificaciones a CI. El agente escribe entonces el flujo de trabajo de comprobación, una plantilla de pull request con las líneas `Work items:` y `Outside the plan:`, y la copia del verificador. Los ingenieros rellenan esas dos líneas en cada pull request, y el flujo de trabajo hace fallar una pull request que no nombra ningún elemento de trabajo ni da una razón.

## Publicar lo que verán los ingenieros

Una versión convierte su plan y sus especificaciones aprobados en un contenido exacto y registra su decisión sobre él. Nada llega al repositorio ni a GitHub antes de eso. La versión es lo primero que hace el agente después de que usted diga "Put the plan on GitHub." y de que el token esté configurado. **Si respondió que sí, contesta una línea adicional, en la misma pregunta que la de GitHub que siempre respondió.** Usted responde y aprueba; el agente ejecuta los comandos. Nunca le pide que escriba un identificador de solicitud, un identificador de repositorio, un público ni un destino. Las excepciones son la solicitud opcional del token en su propia terminal y un commit y un push hechos por su propio equipo, si así lo elige. Usted decide. El agente muestra la vista previa, ejecuta los comandos e informa de lo que imprimen.

**Lo que ve si respondió que sí.**

1. Aprueba el plan al final de la planificación, como antes: "The plan and specifications are correct." (El plan y las especificaciones son correctos.)
2. Después de "Put the plan on GitHub." y del token, el agente muestra una vista previa breve en lenguaje sencillo: qué se compartirá, con quién, dónde y qué sigue siendo privado. Luego enumera lo que cambió desde la versión anterior y todo lo que quede sin resolver. carrydown comprueba de forma automática que cada sección citada está en el contexto aprobado de un elemento de trabajo. Si ese contexto basta para hacer el trabajo es algo que usted revisa, así que lea algunos como lo haría el ingeniero.
3. Hace dos preguntas en un solo mensaje. "These exact outputs may be shared with everyone who can read this repository" (estos resultados exactos pueden compartirse con todos los que pueden leer este repositorio) es la única línea nueva. Cuando el repositorio es público, dice "published publicly" (publicados públicamente), porque todos pueden leerlo. "Carrydown may create or update these GitHub items" (carrydown puede crear o actualizar estos elementos de GitHub), con los recuentos, es la pregunta que siempre respondió antes de que se escribiera nada en GitHub. Ahora cubre los issues y el tablero en una sola respuesta, y nombra el tablero cuando carrydown tiene que crearlo. Un sí a una línea nunca es un sí a la otra.
4. Después de su sí, el agente crea el tablero vacío si todavía no existe, construye el contenido exacto, registra su aprobación y escribe los archivos aprobados, un pequeño recibo y la skill de los ingenieros en su árbol de trabajo. Luego comprueba si esos archivos tienen commit y push. Si no es así, nombra los archivos y la rama y hace una pregunta más: si puede hacer commit y push de ellos. No hace nada antes de su sí. La aprobación es su propia confirmación. Está marcada como no autenticada, y no se afirma ninguna protección sobre ella. Si algún archivo cambió después de que usted viera la vista previa, no se escribe nada y el agente le muestra la nueva vista previa.

<details>
<summary>Lo que el agente ejecuta por usted si respondió que sí</summary>

Lo que ejecuta el agente; usted no escribe estos comandos. Cada comando que escribe es una simulación (dry run) hasta que se pasa `--apply`.

```bash
python3 scripts/release.py release --root .            # the preview and the lines to ask; writes nothing to the project or GitHub
python3 scripts/release.py release --root . --apply    # after your yes: the empty board if needed, then prepare, your approval and the export
```

El comando lee el identificador numérico del repositorio con el token de GitHub, deduce el público a partir de la visibilidad del repositorio y busca el tablero por el título del proyecto del plan en la cuenta que lo posee. La simulación guarda un resumen criptográfico de la vista previa en su espacio de trabajo privado, y `--apply` solo aprueba un contenido y un alcance que coincidan con él. El identificador de versión nombra el contenido exacto. El identificador de solicitud nombra una decisión de permiso sobre él: este contenido, para este público, estos destinos y estos usos posteriores. El mismo contenido puede tener varias solicitudes, por ejemplo para un segundo público, y aprobar una nunca aprueba otra. Si un reintento encuentra el mismo contenido y el mismo alcance, reutiliza la solicitud guardada, y una aprobación que usted dio antes nunca se copia a una nueva.

`export` se niega a sobrescribir un archivo que usted editó después de la versión (`working-copy-differs`). Después de la primera versión, `docs/spec/plan.yaml` en el proyecto es el plan publicado, exactamente como se aprobó: enumera cada fuente por identificador, nombre y versión, y es lo que leen un clon limpio y las comprobaciones de cada pull request. Su plan de trabajo, con sus comentarios y rutas de fuentes, pasa a `drafts/plan.yaml` en su espacio de trabajo privado, y desde entonces el agente edita ese. Las especificaciones se quedan en el proyecto.

</details>

**Qué detiene una versión.** Las credenciales, las rutas privadas y los campos de personal en un resultado nunca pueden publicarse. Un pasaje copiado de una fuente restringida, o una frase que su organización haya incluido en una lista, solo puede publicarse con una excepción que usted apruebe de forma nominal, y aparece en la vista previa. El renderizador también se detiene ante una marca de Word que contradiga su respuesta y ante texto oculto o con control de cambios que usted no haya resuelto.

**Cuando algo cambia.** Un cambio en el plan, en una especificación o en una fuente después de la aprobación necesita una nueva vista previa y una nueva aprobación. El agente nombra los elementos de trabajo afectados. Una edición de una fuente privada no es visible para los ingenieros hasta que vuelva a publicar una versión. La nueva solicitud sustituye a la anterior, el nuevo recibo nombra el que sustituye y el recibo anterior queda como reemplazado. Nunca edite a mano un archivo en `docs/context/` o `docs/release/`. Para terminar una versión, pida al agente que la retire e indique un motivo. El contenido retirado ya no puede publicarse, y nada más cambia con él.

**Qué decir a los ingenieros.** Se enteran de una sustitución o una retirada solo cuando su recibo llega a la rama predeterminada que descargan, y un ingeniero que trabaja sin conexión no puede enterarse hasta la siguiente actualización. Un ingeniero puede trabajar sin conexión durante el período de gracia del recibo (7 días por defecto) después de una actualización correcta de ese clon. Una versión tiene fecha de caducidad solo cuando usted pide al agente que la fije. A partir de esa fecha la versión ya no puede publicarse, y la comprobación de los ingenieros se detiene en sus elementos de trabajo hasta que usted apruebe una nueva versión. El texto ya entregado, en un clon, una bifurcación o la transcripción de un agente, no puede recuperarse. [Las preguntas de seguridad empresarial](enterprise-security.md) dan los límites en lenguaje sencillo para compartir con su equipo de seguridad.

<details>
<summary>Si respondió que no: la ruta privada</summary>

La aprobación no es una respuesta en el chat. Después de la vista previa, el agente sube la versión candidata a su repositorio de preparación (staging) privado una vez que pasan las comprobaciones de su organización, y antes le pide permiso para escribir en GitHub. Un flujo de trabajo de confianza en el repositorio de preparación abre una pull request, así que usted no es su autor. Revisa su revisión final en GitHub y la aprueba. Si alguien agrega un commit después, GitHub descarta su revisión y usted aprueba la nueva revisión. Integra con un commit de fusión. carrydown verifica su revisión a través de GitHub antes de exportar nada. Luego crea una rama nueva en una copia aislada de su repositorio, copia solo los archivos aprobados y el recibo, hace commit en su nombre e imprime los comandos de push y de `gh pr create`. El agente nombra la rama y el destino y solo los ejecuta después de su sí, porque hacer push y crear la pull request de ingeniería son una escritura aparte. El administrador de su organización configura esto una vez. Los pasos y los comandos están en [los comandos de versión del responsable](organization-setup.md#paso-7-los-comandos-de-versión-del-responsable).

En esta ruta, un elemento de trabajo restringido que usted marcó con un resumen queda fuera de todo y se muestra como un elemento externo con solo su resumen.

</details>

## Prepararse para GitHub

Puede redactar y revisar en local antes de publicar. Si los permisos pueden tardar, pídalos durante la revisión. Antes de publicar, necesita:

- Un repositorio de GitHub, identificado como `owner/repository`, y la rama que contendrá los archivos de planificación.
- Si planificó en una carpeta nueva, cree usted mismo ese repositorio, agréguelo como el remoto `origin` de la carpeta con esa rama activa y asegúrese de que git pueda acceder a él desde este equipo. El agente no hace nada de esto, se detiene si git no puede acceder al repositorio y pregunta antes de hacer commit y push, como describe [abrir la carpeta de su proyecto](setup.md#abrir-la-carpeta-de-su-proyecto).
- Su aprobación del plan. La versión de la sección anterior se produce después de que usted diga "Put the plan on GitHub." La publicación escribe solo lo que aprobó esa versión, y cada comando de publicación vuelve a comprobar la aprobación antes de escribir.
- Permiso para crear issues en ese repositorio y un tablero de proyecto en la cuenta u organización que lo poseerá. Si respondió que sí, la versión crea el tablero vacío cuando todavía no existe, así que no tiene que crearlo usted.
- El número de issue de la épica principal, si existe, o la aprobación para crear una.
- Los nombres de usuario de GitHub de los ingenieros, si los issues deben asignárseles. Se guardan en el archivo de personal privado. Publicarlos o no es una decisión aparte, que se muestra en la vista previa en "With whom" (con quién), y publicar qué parte del tiempo de cada persona se dedica al plan es otra decisión aparte.
- Un token de GitHub, que se prepara en la sección siguiente. Si su organización usa inicio de sesión único (SSO), puede requerir una autorización o la aprobación de un administrador.

Cuando esté listo, diga al agente:

> Put the plan on GitHub.

La segunda skill comprueba los archivos y los requisitos previos antes de continuar con la publicación.

## El token

Use un token de acceso personal de GitHub para autorizar la creación de issues y proyectos. Abra el enlace de creación del token que le proporcione el agente.

| Propietario del tablero | Token | Acceso necesario |
| --- | --- | --- |
| Organización | Token detallado (fine-grained) limitado al repositorio | Permisos de repositorio **Issues: read and write** y **Metadata: read**; permiso de organización **Projects: read and write** |
| Su cuenta de usuario | Token clásico | Ámbitos `repo` y `project` |

Estos son permisos de GitHub. El token solo puede actuar dentro del acceso que su cuenta de GitHub ya tiene. Una organización también puede exigir la aprobación de un administrador para un token detallado. GitHub recomienda los tokens detallados cuando admiten la tarea, pero [los tokens detallados no pueden acceder a proyectos que pertenecen a una cuenta de usuario](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#fine-grained-personal-access-tokens-limitations).

1. **Elija el tipo.** Si una organización posee el tablero, cree un token detallado en [la página de GitHub para crear un token detallado](https://github.com/settings/personal-access-tokens/new) para ese único repositorio, con Issues de lectura y escritura, Metadata de lectura y el permiso de organización Projects de lectura y escritura. Solo si su propia cuenta de usuario posee el tablero, use un token clásico desde [la página de token clásico ya rellenada](https://github.com/settings/tokens/new?scopes=repo,project&description=carrydown). Marca `repo` y `project` por usted.
2. **Fije la caducidad en 7 días.** Haga clic en Generate token. Copie el token. GitHub lo muestra una sola vez.
3. **Guárdelo en un archivo de texto sin formato fuera de su proyecto**, por ejemplo `Downloads/token.txt`. En TextEdit, elija Formato y luego Convertir en texto normal antes de guardar.
4. **Indique al agente la ruta del archivo.** No pegue el token en el chat. El agente nunca abre el archivo. Ejecuta el script del token con `--from-file`. El script lee el archivo, guarda el token en `~/.config/carrydown/github_token`, donde solo usted puede leerlo, y comprueba qué puede hacer el token. Conserva su archivo.
5. **Lea la comprobación.** El agente ejecuta la comprobación. Indica quién posee el token, qué puede hacer y si se puede acceder al repositorio.
6. **Elimine su archivo.** Todavía contiene el token en texto sin formato.

Cuando el plan y el tablero estén en GitHub, revoque el token en [su página de tokens de GitHub](https://github.com/settings/tokens). Cree uno nuevo si lo vuelve a necesitar.

En lugar de los pasos 3, 4 y 6, el agente puede darle un comando para ejecutar en su propia terminal. Pegue el token cuando se lo pida. Los caracteres no aparecen mientras escribe. Luego vuelva al chat y diga que ya está.

Si la comprobación falla, indica la solución:

- **Inicio de sesión único.** Vaya a [su página de tokens de GitHub](https://github.com/settings/tokens), busque el token, haga clic en su botón "Configure SSO" y haga clic en "Authorize" junto a su organización. Luego pida al agente que vuelva a ejecutar la comprobación.
- **Falta un permiso de organización.** Pida a un administrador de la organización permiso para crear issues y Projects.

Si cree que el token se filtró, revóquelo en [su página de tokens de GitHub](https://github.com/settings/tokens) y cree uno nuevo. [security.md](security.md) tiene los detalles.

## El paso de GitHub

Para saber qué hace y qué no puede hacer la publicación en GitHub, lea [las preguntas de seguridad empresarial](enterprise-security.md) antes de este paso. El cuerpo de los issues es visible para todos los que pueden leer el repositorio, y las divulgaciones anteriores no se pueden deshacer.

1. **Apruebe la versión y luego ponga los archivos en el repositorio.** El agente muestra la vista previa de la versión y hace las dos preguntas descritas en [publicar lo que verán los ingenieros](#publicar-lo-que-verán-los-ingenieros). La exportación pone los archivos aprobados, el recibo y la skill de los ingenieros en su árbol de trabajo, o en una rama nueva si respondió que no. Cada issue enlaza su especificación en la rama prevista, así que los archivos tienen que estar allí primero. El agente lo comprueba por sí mismo y le dice lo que encontró. Si los archivos no tienen commit y push, los nombra junto con la rama y pregunta si puede hacer commit y push de ellos. Es una pregunta aparte de las dos líneas de la versión, y el agente no hace nada antes de su sí. Si dice que no, usted o su equipo de ingeniería hacen commit y push, y luego vuelven al chat.
2. **Revise la simulación de los issues.** Una simulación muestra una vista previa de los cambios. El agente ejecuta primero la comprobación previa del destino, que imprime una línea de visibilidad para cada destino y rechaza un destino que el público aprobado no permite. Luego imprime recuentos como "1 Epic, 5 sub-epics, 9 work item issues" (1 épica, 5 subépicas, 9 issues de elementos de trabajo) y nombra el repositorio. Compruebe el destino, los recuentos y el contenido propuesto. Para una versión aprobada, su sí a la línea de escritura externa ya cubre esta ejecución; el agente vuelve a preguntar solo si la simulación muestra algo que esa línea no nombraba. Para un proyecto sin política de versiones, diga si debe continuar. Si una ejecución se detiene a medias, una nueva ejecución se reanuda a partir de la lista guardada de lo publicado y no crea nada dos veces. Si alguien editó en GitHub una parte gestionada de un issue, la ejecución se detiene con `target changed since publication` para que usted decida, y nunca la reescribe.
3. **Revise la simulación del tablero.** Compruebe su propietario, su nombre, sus campos y sus fechas. Para una versión aprobada, la cubre la misma línea de escritura externa. Para un proyecto sin política de versiones, el tablero tiene una aprobación aparte.
4. **Termine la configuración del tablero.** Después de publicar, el agente verifica los resultados y le da el enlace del tablero. Enumera los ajustes que usted debe elegir en GitHub, como la agrupación y la ordenación. Siga esa lista para terminar la vista.
5. **Revise la skill de los ingenieros.** El agente la genera a partir de sus especificaciones y de los contextos aprobados, y le pide que revise las convenciones del proyecto. Forma parte de la versión, así que llegó con la exportación y estaba en el commit del paso 1. Si edita a mano su `SKILL.md` o su `README.md`, la siguiente versión conserva sus ediciones. El agente hace commit y push de ellas después de su sí, como en el paso 1.

Está listo para el traspaso cuando los issues enlazan a sus especificaciones, el tablero muestra el plan y la skill generada está disponible en la rama prevista. Si un destino es público, revise el contenido para su publicación antes de aprobar la escritura.

**Lo que ve cuando termina una etapa.** Después de la planificación, el agente dice:

> **Your plan is ready for review.**
>
> Review it with your agent. When you approve it, say "Put the plan on GitHub."

(Su plan está listo para revisión. Revíselo con su agente. Cuando lo apruebe, diga "Put the plan on GitHub.")

Después de la publicación, dice:

> **Your approved project has been published.**
>
> Engineers can start with "Work on [work item ID]."

(Su proyecto aprobado se ha publicado. Los ingenieros pueden empezar con "Work on [work item ID]".)

Al final de las dos etapas, el agente muestra el aviso "Important: when the project changes" (Importante: cuando el proyecto cambia), que está al principio de esta guía, antes de los recuentos y enlaces habituales. Puede preguntar "What's next?" (¿Qué sigue?) o "Is this project up to date?" (¿Está actualizado este proyecto?) en cualquier momento. El agente responde a partir del estado del proyecto y nombra lo que comprobó y lo que no pudo observar.

## Entregar el trabajo a los ingenieros

El agente proporciona un comando de instalación completo para la skill generada de su proyecto. Envíe ese comando y el enlace del tablero a los ingenieros. Los ingenieros necesitan un agente de programación compatible con Agent Skills, Git y Python 3.9 o posterior, y Node.js si usan la línea del instalador; el README de la skill enumera las opciones. Instalan la skill generada una vez en sus agentes de programación. Cada uno empieza un elemento nombrando su identificador, por ejemplo "Work on [work item ID]". Su agente ejecuta primero la comprobación de la skill sobre el contexto aprobado del elemento, luego lee la especificación y ese contexto, que contiene el texto exacto de cada sección de las fuentes que cita el elemento, y aplica las decisiones registradas antes de planificar el código. No abre los documentos fuente. Cuando las entradas están listas, imprime un bloque breve que incluye una línea `baseline:`, que identifica la versión aprobada y la especificación de la que partió el ingeniero. Cuando las entradas aprobadas cambiaron desde la última comprobación del ingeniero, también muestra el delta aprobado: qué archivos cambiaron y los pasajes modificados, para que el ingeniero pueda reevaluar el plan. Cuando la comprobación no puede continuar, imprime uno de seis mensajes sencillos y se detiene: no hay contexto aprobado para el elemento, el contexto aprobado está desactualizado, el elemento cita una obligación que no está en su contexto, el elemento tiene un destino restringido que el proyecto no publica, la especificación no coincide con su versión aprobada, o las entradas aprobadas proceden de más de una versión. El README de los ingenieros los enumera junto con lo que hay que hacer. La comprobación se ejecuta en la copia de trabajo del propio ingeniero, así que es una ayuda y una comprobación de integridad, no el control. Los controles son su proceso de versiones y el verificador independiente en las pull requests.

Los ingenieros siguen tres ritmos:

- **Cada elemento de trabajo:** publican un comentario de cierre con lo que pueden demostrar, la evidencia, las decisiones y todo lo que otra línea de trabajo necesite saber.
- **Cada punto de control:** se reúnen para la comprobación de integración planificada y ejecutan la comprobación conjunta, la prueba que demuestra que las líneas de trabajo encajan. Publican el resultado.
- **Cada hito:** demuestran a las partes interesadas la capacidad terminada según sus criterios de aceptación escritos. Registran si se aprueba o no en la subépica del hito.

Las partes interesadas deciden si el resultado cumple los criterios. Usted mantiene el plan al día a medida que el equipo aprende.

## Cuando el proyecto cambia

Los cambios llegan a un proyecto desde dos direcciones. Cambia una fuente: un requisito, una decisión de arquitectura o una regla de la empresa. O un ingeniero descubre que una especificación es incorrecta, está incompleta, es ambigua o no es práctica. Ambos pueden afectar al plan, a las especificaciones, a los criterios de aceptación, a los contratos compartidos, al contexto aprobado, a los elementos de GitHub y al trabajo ya construido.

Diga qué cambió, con sus propias palabras:

> This changed: [describe the change or provide revised documents].

(Esto cambió: [describa el cambio o aporte los documentos revisados].)

Abra su agente en la carpeta del propio proyecto. Para entregar un documento revisado, indique dónde está en la misma frase, por ejemplo "This changed: the revised architecture document is at ~/Documents/architecture.docx." (Esto cambió: el documento de arquitectura revisado está en ~/Documents/architecture.docx.) Guárdelo donde guarda sus fuentes: no necesita moverlo al proyecto. También puede describir el cambio con palabras o pegar el pasaje modificado.

No necesita nombrar una skill ni un script. Si el agente no toma el camino de actualización, nombre la skill, como muestra la tabla al principio de esta guía. El agente parte del proyecto existente. No empieza un plan nuevo, y no sobrescribe el plan publicado como si fuera su borrador de trabajo. Solo pregunta cuando el proyecto o el conjunto de fuentes es ambiguo.

### Qué cuenta como un cambio significativo

Un cambio necesita evaluación si podría alterar cualquiera de estas cosas:

- Lo que se construye o cómo se juzga el éxito.
- Una interfaz compartida o una suposición de integración.
- Una regla aplicable o un uso permitido.
- El trabajo de otro ingeniero.
- Las fechas de entrega, la capacidad de personal, las dependencias o el alcance.
- La validez del trabajo ya terminado.

Los cambios de redacción pueden seguir un camino más ligero. Una pequeña edición de un número, una excepción, una condición o una prohibición puede tener consecuencias amplias, así que el agente trata un cambio de cantidad, de excepción o de negación como potencialmente significativo. Quien evalúa el cambio es el agente, no usted: cuando tenga dudas, dígalo de todos modos. El agente no vigila los documentos guardados en otro sistema, así que avísele cuando uno de ellos cambie.

En cada revisión de hito, usted pregunta al equipo:

> "Have any source decisions, requirements, constraints or implementation findings changed since the last review?"

(¿Ha cambiado alguna decisión de las fuentes, algún requisito, alguna restricción o algún hallazgo de implementación desde la última revisión?)

Es una pregunta para una persona. No es una aprobación automática, y no significa que se haya comprobado ninguna fuente.

### La revisión única

Para una actualización ordinaria, con el material revisado disponible y sin conflictos sin resolver, usted dice una frase, ve una revisión consolidada y da una aprobación final. No escribe ningún comando de script ni maneja ningún identificador interno.

Esa aprobación final acepta los borradores. No publica nada. Publicar es la frase siguiente, "Put the plan on GitHub.", y la skill de publicación pide entonces sus propias aprobaciones: qué puede divulgarse, a quién y dónde, y si puede escribir en GitHub. Para aprobar, dígalo con sus propias palabras, por ejemplo "Approve the update." (Aprueba la actualización.)

La revisión empieza con un resumen sencillo, por ejemplo: "Dos especificaciones necesitan actualizaciones. Un elemento terminado necesita una decisión de seguimiento. Una corrección de un ingeniero entra en conflicto con la fuente revisada." Luego muestra:

- Los parches propuestos, cada uno pequeño y centrado, nunca una especificación entera reescrita porque regenerarla resulte más fácil.
- Por qué se revisó cada uno de los demás candidatos y se dejó sin cambios.
- Cómo se conservó una corrección compatible de un ingeniero, y qué correcciones entran en conflicto.
- Las decisiones que le corresponden a usted, y lo que afectaría cada opción.
- Si la actualización cambia lo que se divulgaría, a quién y dónde. La aprobación de la divulgación llega más tarde, de la skill de publicación.

Cada cambio que el agente encuentra en las fuentes recibe una resolución, su resultado registrado: actualizar el trabajo existente, agregar trabajo, evaluar el trabajo terminado (comprobar si el trabajo terminado sigue siendo válido), sin impacto posterior con el motivo, aplazar con la consecuencia aceptada, o sin resolver con la decisión que falta nombrada. "No proposed patch" (ningún parche propuesto) no significa "no impact" (ningún impacto). Un requisito eliminado no borra un issue ni reescribe lo que se terminó. Usted decide cualquier seguimiento.

Un conflicto, una decisión que falta o una aprobación que exige su organización pueden suponer una pregunta más. Cada una de esas preguntas nombra la decisión con consecuencias que la hace necesaria. Los permisos distintos siguen siendo distintos: aprobar una actualización de los borradores no es permiso para divulgarla ni para escribir en GitHub.

El agente lee el índice compacto de todos los elementos de trabajo y luego las especificaciones completas de los candidatos. Antes de evaluar, le dice el tamaño de lo que va a leer, una estimación del uso del modelo de su agente. Un cambio amplio de reglas puede requerir una lectura amplia. Dice lo que comprobó y lo que no pudo observar. Cuando enumera algo que no pudo observar, como una fuente guardada en otro lugar, entréguele ese material o acepte el límite. No afirma haber encontrado todos los elementos afectados, y una pasada de revisión independiente vuelve a examinar los cambios originales, la supuesta falta de impacto y los parches propuestos antes de que usted vea la revisión. Usted no ejecuta esa pasada ni la espera por separado. Las personas deciden qué significan los cambios.

El agente guarda una copia privada de cada versión de las fuentes que usted revisó, en su espacio de trabajo privado en su equipo, para poder comparar con ella el siguiente cambio. [La guía de seguridad](security.md#historial-local-de-fuentes) explica qué contiene esa copia y qué no borra la eliminación de una entrada original. Si falta un punto de control de fuentes completo anterior, el agente dice lo que no puede comparar y le pide que revise las fuentes actuales para establecer uno. En ese caso, los cambios anteriores no citados no se pueden evaluar de forma automática.

### Solicitudes de los ingenieros

Un ingeniero que encuentra un problema dice "This specification seems wrong because [explanation]." (Esta especificación parece incorrecta porque [explicación].) La skill generada redacta una `Rule clarification request` con el elemento de trabajo, la ubicación de la especificación, el problema y la evidencia, la corrección o pregunta propuesta, la línea base aprobada con la que trabaja el ingeniero, si el trabajo no afectado puede continuar y lo que usted debe hacer a continuación. No necesita acceso a sus documentos confidenciales ni a su espacio de trabajo privado.

Un borrador en el chat no es una solicitud entregada. El ingeniero decide si la publica. La skill generada no tiene ninguna credencial de publicación, así que la publica el ingeniero o una herramienta autorizada, y hasta entonces la solicitud lleva la etiqueta "not sent" (no enviada).

Su respuesta a la pregunta sobre el destinatario durante la publicación decide adónde van las solicitudes: una mención de la persona que usted nombró en el elemento de trabajo, o un issue existente del que usted se encarga con ese fin. Una mención o una asignación dirige la atención. No garantiza la entrega por correo electrónico ni un acuse de recibo. La entrega, su decisión y la actualización terminada son tres estados distintos.

Cada solicitud conserva una resolución en la conversación del issue:

| Resolución | Significado |
| --- | --- |
| `pending` | Planteada y todavía sin decidir. |
| `accepted` | Usted estuvo de acuerdo. La decisión y la actualización resultante se enlazan cuando existen. |
| `declined` | Usted decidió en contra. El motivo se queda con la solicitud. |
| `deferred` | Usted decidió esperar. La consecuencia que aceptó y el trabajo afectado siguen visibles. |

Los comentarios de las personas se quedan como se escribieron. Nada cierra una solicitud en silencio. Cuando usted reanuda la planificación o una actualización, el agente lee las solicitudes pendientes si usted autorizó la lectura del proyecto. Si no puede leerlas, lo dice. Ese mensaje significa que la skill de publicación todavía no ha leído los elementos de trabajo: diga "Put the plan on GitHub." o pida al agente que lea primero las solicitudes de los ingenieros. La skill de publicación enumera las solicitudes pendientes de los ingenieros, una línea cada una, y registra su decisión en el issue, así que usted responde en el chat, por ejemplo "Accept the request on WI-08." (Acepta la solicitud de WI-08.), y la respuesta se guarda con la solicitud. Solo cuenta su decisión: se registra una resolución escrita por la persona que usted nombró para las menciones o por la cuenta con la que publica. Una escrita por cualquier otra persona se enumera como no verificada y deja la solicitud como estaba.

La solicitud de un ingeniero no cambia una obligación de origen. Una nota de implementación registrada tampoco. Solo lo hace una actualización publicada. Una corrección de una fuente necesita la decisión de su autor, y el agente nunca dice que se corrigió su documento original cuando solo se redactó una solicitud. El agente redacta esa solicitud en la revisión, marcada como "Nothing has been sent." (No se ha enviado nada.), y usted se la envía al autor.

### Reanudar la actualización del proyecto

Si una actualización se detuvo, diga:

> Resume the project update.

(Reanuda la actualización del proyecto.)

Si no recuerda si una actualización se detuvo, pregunte "What's next?" o "Is this project up to date?". El agente encuentra la propuesta guardada o la publicación sin terminar y continúa a partir de lo que está verificado. Primero le dice en qué punto están las cosas. Solo le pregunta cuando queda más de una elección con consecuencias. Antes de escribir nada, vuelve a comprobar las fuentes y los borradores, porque una entrada que cambió durante la revisión necesita una nueva evaluación. [Recuperar un plan o una publicación](recovery.md#reanudar-una-actualización-del-proyecto) enumera los estados en los que puede detenerse una actualización.

### Cuando la actualización termina

El agente informa de cada estado por separado y no dice "up to date" (actualizado) mientras haya un paso necesario pendiente. Estos son los seis estados, con los valores que puede tomar cada uno. [Recuperar un plan o una publicación](recovery.md#en-qué-estado-puede-quedar-una-actualización-del-proyecto) explica qué significa cada uno.

- Conciliación de los borradores: aceptada, o todavía no aceptada.
- Versión: aprobada, o todavía no aprobada.
- Actualización del repositorio de ingeniería: pendiente, o disponible.
- Actualizaciones de los issues: pendientes, o verificadas.
- Actualizaciones del tablero: pendientes, o verificadas.
- Acción de los ingenieros: necesaria, con los elementos de trabajo, o ninguna. Actúan los ingenieros de esos elementos, no usted.

carrydown no avisa a los ingenieros. No se les envía ni se les empuja nada. GitHub puede avisar a las personas que siguen un issue actualizado, lo cual no garantiza la entrega. Después de publicar la versión, la siguiente ejecución que haga un ingeniero de la comprobación de un elemento de trabajo muestra el delta aprobado: qué archivos y pasajes cambiaron desde su última comprobación. Un ingeniero que no descarga los cambios o no ejecuta la comprobación conserva el material anterior, así que avise al equipo cuando el momento importe.

Cuando un elemento de trabajo tiene una actualización aprobada, el ingeniero ve un aviso como: **Action required: WI-03 has an approved update.** (Acción necesaria: WI-03 tiene una actualización aprobada.) Cambiaron el comportamiento de la aprobación delegada y un criterio de aceptación. Revise la actualización y reevalúe su plan de implementación antes de continuar.

El agente no afirma que todos los ingenieros hayan recibido o entendido la actualización. Una copia de trabajo sin conexión y una conversación activa pueden conservar material anterior. La comprobación del ingeniero compara la especificación, su contexto aprobado, el README y los archivos de la skill con un recibo activo, y valida las notas de decisión que el proyecto permita.

Usted acepta primero la actualización de los borradores. Luego la skill de publicación existente se encarga de la versión, la aprobación de la divulgación, el permiso de escritura en GitHub, el commit y el push exactos, las actualizaciones de los issues y del tablero y las comprobaciones posteriores. Su aprobación anterior solo cuenta dentro de su alcance sin cambios. La versión anterior sigue activa mientras usted revisa, a menos que la retire por separado.

## Actualizar el plan

Abra el mismo proyecto en su agente de programación y describa lo que cambió. Revise los elementos y las fechas afectados antes de publicar otra actualización. Para una fuente modificada o la corrección de un ingeniero, use [cuando el proyecto cambia](#cuando-el-proyecto-cambia). Para un cambio de personas, fechas o dependencias, puede usar estas instrucciones.

### Cambiar personas, fechas o dependencias

> Update the plan for these changes. Show me the effects on each person's load, the critical path and the checkpoints. Refresh the specification headers and run the checker. Show me the differences before changing GitHub.

(Actualiza el plan con estos cambios. Muéstrame el efecto en la carga de cada persona, en la ruta crítica y en los puntos de control. Actualiza los encabezados de las especificaciones y ejecuta el verificador. Muéstrame las diferencias antes de cambiar GitHub.)

Indique los nombres, la disponibilidad, las fechas o las dependencias que cambiaron. El agente actualiza su plan de trabajo con los identificadores, las líneas de trabajo y las fechas (`docs/spec/plan.yaml` antes de la primera versión, `drafts/plan.yaml` en el espacio de trabajo privado después), y el archivo de personal privado con los datos personales. Actualiza los encabezados de las especificaciones afectadas y comprueba los archivos. Lea el calendario revisado y apruébelo solo cuando encaje. Un cambio después de la aprobación necesita una nueva versión antes de llegar a los ingenieros o a GitHub.

### Cambiar el documento fuente

> This changed: the source document has a new version at [path]. Render it again, identify the affected specifications and update the plan with me. Run the checker before we publish anything.

(Esto cambió: el documento fuente tiene una nueva versión en [ruta]. Vuelve a renderizarlo, identifica las especificaciones afectadas y actualiza el plan conmigo. Ejecuta el verificador antes de publicar nada.)

Edite el documento fuente y no su copia renderizada. El verificador señala las citas de secciones que ya no existen; revise también con el agente el contenido afectado. Un número de sección válido no demuestra por sí solo que una especificación siga coincidiendo con el documento revisado. carrydown registra la versión de cada fuente y una huella de su contenido. Después de renderizar la nueva versión, la vista previa del agente nombra los elementos de trabajo cuyo contexto aprobado cambiaría, y la versión anterior sigue vigente hasta que usted apruebe una nueva. carrydown no puede ver un cambio en los permisos de un documento en su propio sistema de documentos, así que compruébelo usted cada vez que cambie quién puede leer una fuente.

### Volver a aprobar o retirar una versión

> Show me what changed since the active release, then prepare a new request.

(Muéstrame qué cambió desde la versión activa y luego prepara una nueva solicitud.)

Una nueva solicitud sustituye a la activa en un solo paso revisado. También puede volver a aprobar el mismo contenido, por ejemplo para otro público. Eso crea una nueva solicitud y deja cada aprobación anterior y su historial como estaban. Para detener una versión, retírela con un código de motivo. La retirada también es un cambio de estado revisado, y la exportación de solo el recibo la publica sin permitir que se publique ningún contenido. Consulte [los comandos de versión del responsable](organization-setup.md#paso-7-los-comandos-de-versión-del-responsable).

### Publicar una actualización aprobada

> Show me a dry run to bring GitHub up to date with this approved plan. Include the existing issue bodies that need updating.

(Muéstrame una simulación para poner GitHub al día con este plan aprobado. Incluye el cuerpo de los issues existentes que necesitan actualizarse.)

Publique primero la versión de la actualización. El agente hace commit y push de ella después de su sí, como en el paso de GitHub. Los scripts de sincronización emparejan los issues existentes, agregan los elementos nuevos y dejan sin cambios el cuerpo de los existentes, a menos que se pida una actualización. Pida al agente que le muestre qué cuerpos reescribiría. Apruebe las actualizaciones de los issues y del tablero después de sus vistas previas. La sincronización ordinaria no elimina issues ni cambia sus títulos. Después de una revisión de segunda pasada, el agente puede mostrar una vista previa y reparar, con un paso de reparación aparte, los títulos generados, la asignación del responsable del plan, las etiquetas de las líneas de trabajo y los enlaces a los elementos principales, usando el plan guardado antes de la reparación. Los cambios de título hechos por personas y el trabajo retirado requieren su decisión. Lea el [procedimiento de reparación del plan publicado](../../../skills/carrydown-plan-to-github/references/plan-review-repair.md) antes de aplicarlo.

Si cambiaron las especificaciones o las convenciones de ingeniería, la versión regenera la skill de los ingenieros junto con los demás archivos aprobados, así que no hay un paso aparte. Los ingenieros cuya copia instalada no sigue a su copia de trabajo la vuelven a instalar, como indica el README de los ingenieros.

## Si algo sale mal

- **El agente no reconoce una etapa.** Nombre su skill de forma explícita: "Use the carrydown-ground-truth skill" (usa la skill carrydown-ground-truth) para planificar, o "Use the carrydown-plan-to-github skill" (usa la skill carrydown-plan-to-github) para publicar. Luego describa lo que quiere hacer.
- **Un verificador informa de hallazgos.** Pida al agente que explique cada hallazgo y que corrija con usted el plan o las especificaciones. Pida una comprobación sin errores antes de publicar.
- **Se rechaza un comando de versión.** El rechazo es un código de motivo fijo, como `not-approved`, `working-copy-differs`, `approval-scope-mismatch`, `withdrawn`, `superseded`, `expired`, `mixed-release` o `staging-access-not-verified`. Pida al agente que le diga qué significa el código y qué puede hacer. Ninguno tiene una forma de saltárselo. No la busque: no edite un archivo en `docs/context/` o `docs/release/`, no regenere los archivos aprobados para eliminar una discrepancia y no pida que se fuerce una aprobación. Prepare en su lugar una nueva solicitud.
- **Se rechaza un paso de publicación.** Pida al agente que le explique la comprobación del token o de los permisos. Confirme el repositorio, el propietario del tablero y cualquier autorización de inicio de sesión único. No pegue un token en el chat.
- **Una ejecución de publicación se detiene a medias.** Pida al agente que inspeccione lo que existe y que le muestre otra simulación. Una nueva ejecución empareja los issues existentes y repara los enlaces que faltan. Revise la vista previa antes de aprobarla.
- **Una actualización se detuvo a medias.** Diga "Resume the project update." Un fallo no es permiso para restablecer, forzar una aprobación, reintentar a ciegas ni eliminar trabajo hecho por personas. [Recuperar un plan o una publicación](recovery.md#reanudar-una-actualización-del-proyecto) explica cada estado.
- **Quiere reconstruir el borrador.** Pida al agente que le muestre los cambios propuestos y que conserve el trabajo revisado antes de sustituir archivos.

Para problemas de instalación, use la [guía de solución de problemas](troubleshooting.md#instalación). El [método de planificación](method.md) y la [guía de seguridad](security.md) ofrecen contexto opcional.

## Glosario

- **Agent Skills.** Un formato abierto para empaquetar instrucciones para un agente de programación como una carpeta con un archivo `SKILL.md`.
- **Contexto aprobado.** Un archivo por elemento de trabajo, `docs/context/<id>.md`, con el texto exacto de las secciones de las fuentes que cita el elemento. Usted lo aprueba para todos los que pueden leer el repositorio.
- **Línea base.** La versión aprobada y la especificación de las que partió un ingeniero. La comprobación de los ingenieros la imprime.
- **Punto de control.** Una comprobación de integración con fecha entre las líneas de trabajo, que figura en `checkpoints` en `plan.yaml`. Cada uno ejecuta una comprobación conjunta, y cada elemento de trabajo nombra el punto de control antes del cual debe estar terminado.
- **Ruta crítica.** La cadena más larga de elementos que dependen unos de otros, según las fechas planificadas. Fija la fecha de finalización del plan; la finalización más temprana calculada solo a partir de los tamaños puede ser anterior.
- **Demostración.** Una reunión al final de una unidad de trabajo en la que los ingenieros muestran a las partes interesadas el hito en funcionamiento, según criterios escritos de antemano.
- **Resolución.** El resultado registrado para un pasaje modificado de una fuente o para una solicitud de un ingeniero, como actualizado, sin impacto posterior, aplazado o sin resolver.
- **Simulación (dry run).** Una vista previa de lo que haría un comando. No escribe nada. El agente le muestra la simulación y pregunta antes de que la ejecución real escriba algo.
- **Épica.** Un issue principal de GitHub que representa todo el proyecto.
- **Criterio de salida.** La única frase que debe ser cierta para que una unidad de trabajo cuente como terminada.
- **Elemento externo.** Trabajo fuera del plan, del que se encargan personas fuera del equipo, como reclutar un equipo piloto u obtener una aprobación. Conserva un identificador, que queda como un hueco en la numeración, y figura en `external` en `plan.yaml`. Un elemento que lo espera lleva una nota "external input" (entrada externa).
- **Verdad de referencia (ground truth).** El documento o los documentos que el proyecto debe obedecer, como un documento de arquitectura, los requisitos, las reglas y los estándares.
- **Campo de iteración.** Un campo de GitHub Project que agrupa los elementos en bloques de tiempo con fechas de inicio y duraciones. Aquí recibe el nombre Work unit (unidad de trabajo).
- **Comprobación conjunta.** La prueba que ejecuta un punto de control, escrita en una frase en el plan: lo que las líneas de trabajo ejecutan juntas para demostrar que las partes que construyeron encajan, como un informe que va del formulario a la base de datos.
- **Demostración conjunta.** Lo que muestran juntos, al final de un hito, los ingenieros cuyas líneas de trabajo se encuentran: una demostración de los elementos terminados funcionando como un todo. El plan dice qué muestra cada uno.
- **Tabla de carga.** Una tabla de cuánto trabajo tiene cada persona en cada unidad de trabajo.
- **Página del plan.** La página de revisión que el agente escribe en su espacio de trabajo privado a partir del plan, las especificaciones y el verificador. Usted la abre en su navegador y pide cambios en la conversación. Nunca entra en el repositorio.
- **Espacio de trabajo privado.** Una carpeta con control de versiones en su equipo, fuera del proyecto, a la que solo accede el responsable. Contiene el archivo de personal, los documentos restringidos y sus renderizaciones, los borradores y cada registro de versión. carrydown nunca la copia a ningún lugar.
- **Propuesta.** La comparación guardada de una actualización, que se conserva en su espacio de trabajo privado para que una actualización interrumpida pueda reanudarse.
- **Recibo.** El pequeño archivo público en `docs/release/` que nombra una versión, su estado y su caducidad.
- **Conciliación.** El paso en el que su agente compara las fuentes revisadas o la corrección de un ingeniero con las fuentes revisadas anteriormente y el trabajo actual, prepara correcciones centradas y le muestra los conflictos para que usted decida.
- **Versión (release).** Contenido aprobado, nombrado por su identificador de versión, junto con una decisión de permiso, nombrada por su identificador de solicitud.
- **Punto de control de fuentes.** Una copia privada de las renderizaciones de las fuentes que usted revisó, conservada en su espacio de trabajo privado, con la que se compara el siguiente cambio.
- **Repositorio de preparación (staging).** Un repositorio privado en el que se revisa y aprueba una versión candidata antes de que nada llegue al repositorio de ingeniería. Solo en la ruta privada.
- **Subépica.** Un issue para un hito, situado bajo la épica.
- **Subissue.** Un issue situado bajo otro issue. Cada elemento de trabajo es un subissue de su subépica.
- **Repositorio de herramientas e inscripción.** El repositorio protegido de la organización que contiene el verificador independiente y la lista de repositorios que usan la ruta privada. Solo en la ruta privada.
- **Línea de trabajo.** Una parte del trabajo de la que se encarga un ingeniero, como el back end o el front end. Cada elemento de trabajo pertenece a una línea de trabajo.
- **Unidad de trabajo.** Un bloque de tiempo con su propia duración y un criterio de salida. Sustituye al sprint de duración fija.
- **Borradores de trabajo.** Su copia del plan y de las especificaciones que cambia una actualización. El plan publicado es lo que ven los ingenieros. Solo cambia con una nueva versión.
- **YAML.** Un formato de texto sin formato para datos estructurados. `plan.yaml` contiene el plan en ese formato.
