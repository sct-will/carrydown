# El método

Un agente de IA planifica el proyecto en función de personas reales, incluidas sus habilidades y preferencias de trabajo opcionales, y después lleva la arquitectura a cada issue y al agente de programación de cada ingeniero. Usted instala dos skills, y se genera una skill para sus ingenieros.

Las skills de carrydown transmiten un conjunto acordado de fuentes de la verdad de referencia (ground truth) hasta un plan gobernado. El conjunto puede combinar documentos técnicos, requisitos, reglas de gobernanza, estándares y contexto de la empresa en varios formatos de archivo. El plan tiene una especificación por elemento de trabajo, un conjunto de issues de GitHub, un tablero del proyecto y la skill de los ingenieros, a la que enlaza cada issue. Esta referencia opcional explica las reglas de planificación y por qué importan. El responsable del plan y los ingenieros toman las decisiones; las skills redactan y comprueban los archivos.

**Mantenga a su equipo alineado a medida que el proyecto cambia.**

Diga a su agente qué cambió o dónde parece incorrecta una especificación. El agente identifica el trabajo que podría verse afectado, conserva las correcciones de los ingenieros y lleva las actualizaciones aprobadas al traspaso de ingeniería.

La idea es antigua en la ingeniería de sistemas, donde recibe el nombre de flow-down (despliegue descendente): un requisito de nivel superior se rastrea hasta cada parte que está por debajo. Las skills de carrydown aplican la misma idea al trabajo de software que se hace con agentes de programación. El contexto acordado sigue una sola línea rastreable a través del plan, las especificaciones, los issues, el tablero y el agente.

## Los cinco pasos

| Paso | Qué ocurre | Quién decide | Qué produce |
| --- | --- | --- | --- |
| 1. Generar, con `carrydown-ground-truth` | El agente pregunta quién puede ver los documentos. Entrevista al responsable del plan sobre las personas, el tiempo y las fechas, y guarda los datos personales en un archivo privado. Redacta el plan y una especificación por elemento de trabajo. | El responsable del plan decide y el agente redacta | Las renderizaciones, el plan con su tabla de carga y su ruta crítica, que se muestra al responsable del plan como una página del plan, y una especificación por elemento de trabajo. |
| 2. Revisar | Después de las comprobaciones habituales, el agente hace una pasada adversarial aparte sobre el conjunto completo. Registra la cobertura, la evidencia, el razonamiento y los riesgos. El responsable del plan decide las reparaciones, y el agente aplica y verifica los cambios aceptados. | El responsable del plan | Un informe de revisión, las reparaciones aceptadas y un plan que el responsable aprueba, con 0 hallazgos del verificador. |
| 3. Publicar la versión | El agente muestra una vista previa de cuatro preguntas, construye el contenido exacto, y el responsable del plan lo aprueba para un público nombrado. Solo los archivos aprobados y un pequeño recibo llegan al repositorio. | El responsable del plan, en cada aprobación nombrada | Un contexto aprobado para cada elemento de trabajo, un recibo y los archivos exportados al repositorio. |
| 4. Transmitir a GitHub, con `carrydown-plan-to-github` | Después de una simulación (dry run) y del sí del responsable del plan, el agente crea los issues y el tablero a partir de la versión aprobada. Por último, genera la skill de los ingenieros. | El responsable del plan, después de cada simulación | Los issues, el tablero y la skill de los ingenieros, con la línea de instalación que se envía a cada ingeniero. |
| 5. Comenzar un elemento de trabajo | Cada ingeniero instala la skill de los ingenieros una vez y nombra el identificador del elemento de trabajo, por ejemplo, "Work on [work item ID]" (trabaje en [identificador del elemento de trabajo]). La skill comprueba el contexto aprobado del elemento. El agente lee la especificación, el contexto aprobado y las convenciones, y después planifica el código. | Los ingenieros muestran, las partes interesadas deciden | Código, comentarios de cierre con evidencia, comentarios de los puntos de control y una nota de demostración en cada subépica. |

Las decisiones de planificación siguen en manos del responsable del plan. El agente redacta, valida y completa. No decide quién hace qué, cuándo ni en qué orden.

Los cinco pasos no son una línea de un solo sentido. El paso 1 también cubre los cambios posteriores a la primera versión, como explica la sección siguiente. Siguen siendo dos skills que usted instala y una skill generada para sus ingenieros. La primera skill cubre ahora la planificación inicial y las actualizaciones.

## Cuando el proyecto cambia

Los proyectos cambian después de la planificación. Se revisa un requisito, cambia una regla de la empresa o un ingeniero descubre que una especificación no encaja con la implementación. La skill de la verdad de referencia compara esa información con las fuentes revisadas y con el trabajo actual. Prepara correcciones específicas y muestra los conflictos al responsable del plan. Después de la aprobación, la skill de publicación existente lleva la actualización al traspaso de ingeniería.

Las comprobaciones del repositorio evalúan el material que pueden observar. Para las fuentes que se guardan en otro lugar, aporte el material revisado. Una integración configurada puede agregar más adelante la observación automática. Las indicaciones para el responsable también invitan a revisar cuando el equipo toma decisiones significativas.

El método llama conciliación a este paso. Compara tres versiones del contenido derivado: el contenido aprobado anteriormente en la versión existente, el contenido actual con cualquier corrección de un ingeniero, y el contenido propuesto que se deriva de la fuente revisada o de la aclaración aceptada.

| Situación | Qué ocurre |
| --- | --- |
| El contenido actual no ha cambiado desde la aprobación | El agente prepara un parche específico. |
| La edición de un ingeniero y el cambio en la fuente encajan | Se conservan los dos, y la revisión explica el resultado. |
| Entran en conflicto | El responsable del plan ve el conflicto y decide. No se sobrescribe nada antes. |
| La corrección de un ingeniero revela un defecto en una fuente | El agente propone una corrección para el responsable de la fuente. carrydown no cambia el documento original. |
| El historial está incompleto | La revisión dice qué es incierto y pide la revisión de una persona. |

**Se da cuenta de cada cambio observado.** Cada pasaje modificado de una fuente recibe una resolución: actualizar el trabajo existente, agregar trabajo, evaluar el trabajo completado, sin impacto posterior con un motivo, aplazar con la consecuencia aceptada, o sin resolver con la decisión que falta nombrada. Que un pasaje no tenga un parche propuesto no significa que no tenga impacto. Un requisito eliminado no elimina un issue ni reescribe lo que ya se completó. El responsable del plan decide cualquier seguimiento.

**El impacto se evalúa más allá de las citas.** Una regla modificada puede importar a un elemento que nunca la citó. El agente encuentra los consumidores directos por las citas y después lee un índice compacto con una fila por cada elemento de trabajo: su alcance, sus criterios de aceptación, sus fuentes, sus contratos compartidos, sus dependencias y sus decisiones registradas, cada uno extractado hasta una longitud indicada. Nombra los candidatos, lee sus especificaciones completas y amplía la búsqueda cuando un extracto no basta para concluir que no hay impacto. La categoría de la fuente fija el orden de la investigación, no si se examina un elemento. Una dependencia de calendario por sí sola no convierte a un elemento en consumidor de una regla modificada. A continuación, una pasada aparte revisa los cambios originales frente a los parches propuestos y la ausencia de impacto declarada. Los scripts comprueban la contabilidad, y las personas deciden qué significa un cambio.

**Las decisiones de los ingenieros se mantienen.** Cuando un proyecto permite que los ingenieros agreguen entradas a "Decisions recorded" (decisiones registradas), esas entradas se validan frente a la especificación aprobada y alimentan la revisión. Una entrada no puede cambiar por sí sola un contrato ni una obligación de aceptación. Eso necesita la revisión del responsable del plan y una actualización publicada. Un ingeniero que encuentra un problema en una especificación presenta una solicitud en su lugar. Llega al responsable del plan como una mención o un issue asignado, y mantiene una resolución: pendiente, aceptada, rechazada o aplazada.

**El historial de las fuentes se mantiene privado.** El agente compara un cambio con las versiones de las fuentes que el responsable del plan revisó por última vez. Guarda esas versiones en el propio historial de git del espacio de trabajo privado, y el flujo de trabajo nunca hace push de ellas ni las coloca en una versión. Renderizar una versión nueva de una fuente no la convierte en la revisada. Si no hay disponible un punto de control completo anterior, el agente dice que la comparación está incompleta y pide al responsable del plan que revise las fuentes actuales.

**Qué significa "up to date" (al día).** Significa que, para las fuentes que el agente pudo observar, cada cambio tiene una resolución registrada, el responsable del plan aprobó la actualización y se verificaron todos los pasos de publicación necesarios. No significa que el agente viera fuentes que no se le dieron, que no se pasara por alto ningún impacto ni que todos los ingenieros hayan recibido o entendido la actualización. Una copia local sin conexión y una conversación activa con un agente de programación pueden contener material anterior. Hasta que se verifica un paso de publicación, el agente lo informa como pendiente y no dice "up to date".

**Límites de la observación.** Los scripts comparan el material del repositorio y del espacio de trabajo privado. No vigilan un sistema documental, y un cambio en quién puede leer una fuente queda fuera de lo que pueden ver. El responsable del plan aporta el material revisado, y la indicación de revisión de cada hito pregunta si ha cambiado algo. Las comprobaciones en los límites de los scripts, de los elementos de trabajo y de las pull requests cubren el trabajo que el agente no ejecuta por sí mismo. Una skill que indica a un agente que ejecute una comprobación es una instrucción hasta que la comprobación se ejecuta.

Lo que hace el responsable del plan está en [la guía del responsable del plan](plan-owner-guide.md#cuando-el-proyecto-cambia). Lo que se detiene a medias y cómo se reanuda está en [recuperar un plan o una publicación](recovery.md#reanudar-una-actualización-del-proyecto).

## Publicar el plan

Un plan son archivos en Git que muchas personas pueden leer, así que lo que sale de las manos del responsable del plan es un acto deliberado. La versión 1 lo resuelve con cuatro ideas.

**Primero, una pregunta.** Antes de que el agente renderice un documento o pregunte por las personas, pregunta: ¿todas las personas que pueden leer este repositorio pueden ver todos estos documentos y sus notas de personal? La respuesta elige entre la redacción compartida en el repositorio y la redacción privada en un espacio de trabajo en la máquina del responsable del plan. Los nombres, las habilidades, los días libres y la dedicación son privados con las dos respuestas. El plan contiene identificadores y líneas de trabajo, y las comprobaciones que necesitan los datos personales se ejecutan en la máquina del responsable del plan.

**Contenido exacto, una decisión.** Una versión enumera cada archivo con su resumen criptográfico. El resumen criptográfico de esa lista es el identificador de versión, y nombra el contenido. La aprobación del responsable del plan es una solicitud aparte, con su propio identificador. Nombra el contenido junto con el público, los destinos, los destinos exactos en GitHub, los usos permitidos del texto y una caducidad. El mismo contenido puede tener varias solicitudes, y aprobar una nunca aprueba otra. Como la aprobación nombra bytes, un byte, un destino o un público distintos la invalidan.

**Una vista previa antes de cada aprobación.** El responsable del plan ve qué se compartirá, con quién, dónde y qué sigue siendo privado, y después qué cambió desde la última versión y qué está sin resolver. En la ruta privada, la aprobación es la revisión que hace el responsable del plan de la revisión final de una pull request en un repositorio de preparación (staging) privado, abierta por un flujo de trabajo de confianza para que el responsable no sea su autor. Un verificador independiente en el repositorio de herramientas de la organización vuelve a comprobar los mismos hechos en la pull request de ingeniería. En la ruta compartida, la aprobación es la propia confirmación del responsable del plan, registrada como no autenticada.

**Un ciclo de vida revisado.** Una solicitud se vuelve activa cuando su activación se aprueba y se combina. Una sustitución reemplaza la solicitud anterior y activa la nueva en un único paso revisado, y solo hay una solicitud activa a la vez. Una retirada es otro paso revisado. Cada paso se registra como un evento, y los recibos del repositorio siguen a los eventos. Un cambio en un plan, una especificación o una fuente después de la aprobación inicia una solicitud nueva. Nunca edita una anterior. La comprobación de los ingenieros solo ve una sustitución o una retirada después de que su recibo llegue a la rama que traen, y el texto ya entregado no se puede recuperar.

Lo que hace el responsable del plan en cada momento está en [la guía del responsable del plan](plan-owner-guide.md#publicar-lo-que-verán-los-ingenieros). Lo que demuestran los controles y lo que no está en [las preguntas de seguridad para empresas](enterprise-security.md).

## Revisión de segunda pasada del agente

La skill de la verdad de referencia ejecuta esta pasada después de que las especificaciones completadas pasen el verificador y antes de la aprobación final del responsable. Su indicación está en `templates/plan-review-prompt.md`, con una plantilla de informe al lado. Cada skill instalada lleva sus propias copias. Las instrucciones detalladas de revisión solo se cargan cuando empieza esa etapa.

![El plan y las especificaciones completados se revisan frente a la verdad de referencia y las restricciones confirmadas. El agente cuestiona el alcance, las personas, las fechas, las líneas de trabajo, los hitos, las dependencias y los traspasos, y después presenta tablas de cobertura y de hallazgos sin cambiar el plan. El responsable del plan acepta, rechaza o aplaza los hallazgos. El agente aplica las reparaciones aceptadas, vuelve a ejecutar las comprobaciones y registra el riesgo restante.](../../images/second-pass-review.png)

La revisión usa la verdad de referencia real, las restricciones confirmadas y los artefactos completados. Comprueba la cobertura de los requisitos, las personas y su dedicación, las líneas de trabajo de los ingenieros, las dependencias, los hitos, la integración, las demostraciones y el riesgo de calendario. Lee el trabajo de cada ingeniero semana a semana. El cálculo de la finalización más temprana del verificador no pone en serie los elementos de un mismo responsable, así que el agente también considera las demandas que compiten dentro del tiempo disponible. Las entradas inciertas y las secuencias diarias inferidas se registran como límites.

El informe en `docs/spec/plan-review.md` tiene tablas de cobertura, de hallazgos y de reparaciones. Cada hallazgo cita evidencia y explica su riesgo, su confianza y el cambio propuesto. El responsable del plan lo acepta, lo rechaza o lo aplaza. El agente repara primero los cambios aceptados en los archivos canónicos, actualiza el contenido generado y comprueba el resultado. Un informe sin hallazgos sigue registrando qué se evaluó y qué no se pudo verificar. La revisión de un agente no demuestra que todo sea correcto.

Para un plan publicado, la skill de publicación ofrece la misma revisión y una ruta de reparación aparte. Conserva los identificadores de los issues y las ediciones de las personas, muestra de antemano los cambios externos y verifica los issues y los valores del tablero después de la aprobación. Los comandos de creación existentes, el formato del plan y el ejemplo siguen siendo válidos sin un informe de revisión. No hay ninguna skill nueva que instalar ni ningún servicio obligatorio.

## Antes del paso 1: una verdad de referencia estable

Una verdad de referencia es cualquier combinación de:

- un documento de arquitectura,
- requisitos,
- notas de analistas de negocio,
- reglas de gobernanza de la empresa,
- estándares de desarrollo,
- contexto específico de la empresa, como reglas de seguridad, privacidad y accesibilidad,
- diagramas, capturas de pantalla y otras fuentes visuales cuyo significado afecta al trabajo.

Mantenga los archivos donde su organización los guarda y dé al agente sus rutas. Pregunte quién puede verlos antes de copiar alguno en un proyecto. Word, Markdown y el texto sin formato se renderizan directamente. El agente puede extraer archivos PDF legibles, imágenes y otros formatos a renderizaciones revisadas en Markdown. Registra los archivos ilegibles como límites de cobertura y continúa con las fuentes legibles. Solo se detiene cuando no puede procesar ninguna parte de la verdad de referencia prevista.

Mientras la redacta, verifique las afirmaciones sobre el mundo existente. Lea el código. Ejecute el conjunto de pruebas. Pruebe el servicio en vivo. Mida. Lo que no pueda demostrar, márquelo como "verify at implementation" (verificar en la implementación) en lugar de afirmarlo. Después haga pasadas adversariales: pida al agente, en un contexto nuevo, que encuentre lo que falta, lo que está mal o lo que es contradictorio, e incorpore los hallazgos con una entrada en el registro de cambios y, para las decisiones de arquitectura, un registro de decisión.

Las skills de carrydown no pueden escribir su documento por usted. Pueden ayudarle a revisarlo: la skill de la verdad de referencia tiene indicaciones de entrevista e indicaciones de revisión.

## El paso 1 en detalle: el plan

Las unidades de trabajo son bloques de tiempo de duración variable. Una primera porción fina puede llevar una semana y el núcleo puede llevar tres. Las pausas se sitúan entre ellas. No hay vocabulario de sprints, ni puntos de historia, ni velocidad. Cada unidad de trabajo tiene un criterio de salida, y cada hito tiene criterios de aceptación escritos antes de que empiece el trabajo.

¿Por qué no sprints? Los bloques de tiempo de igual duración obligan a que el trabajo quepa en el bloque. Las unidades de trabajo duran lo que el trabajo necesita. El verificador rechaza el vocabulario de sprints, puntos de historia y velocidad, a menos que usted lo configure de otro modo.

Los elementos son las porciones más pequeñas que un ingeniero puede terminar, mostrar y cerrar, normalmente de dos a cinco días. Cada uno tiene un responsable en una línea de trabajo, una fecha de finalización, dependencias, un tamaño y las secciones de la verdad de referencia que cita. La tabla de carga muestra los elementos y los días por persona y por unidad de trabajo. La ruta crítica muestra la cadena de dependencias más larga.

Los elementos que dependen de trabajo gestionado fuera del equipo (un equipo piloto, una aprobación, una revisión) llevan una nota "external input" (aportación externa). Ese trabajo es un elemento externo: el plan no lo programa, y deja un hueco en la numeración.

## Rigor en la planificación

En un tablero, una lista de tareas generada y un plan se parecen. Lo que los distingue es el razonamiento, así que el plan lo pone por escrito. Estas once reglas se elaboraron a mano con un equipo real. La skill de la verdad de referencia redacta siguiéndolas, y la revisión de la planificación del verificador lee el plan a la luz de ellas.

1. Un hito es la porción vertical más fina que demuestra de principio a fin una capacidad visible para el usuario, y lleva el nombre de lo que un usuario puede hacer después. El primero demuestra el recorrido completo con el mínimo comportamiento. El último demuestra que el proyecto se puede publicar y poner en funcionamiento.
2. Un hito contiene elementos de todas las líneas de trabajo que atraviesa la capacidad, y las líneas de trabajo se encuentran en una comprobación conjunta nombrada antes de la demostración. Un hito que se queda dentro de una sola línea de trabajo dice por qué.
3. El criterio de salida es una frase que las partes interesadas pueden comprobar en directo. Los ingenieros cuyas líneas de trabajo se encuentran hacen la demostración juntos, y el plan dice qué muestran juntos.
4. Dentro de un hito, el contrato compartido va primero, para que las dos líneas de trabajo puedan empezar sin esperar. La primera semana no deja a nadie inactivo.
5. Los elementos consecutivos de cada ingeniero se mantienen en una sola parte del sistema, un tema. Los elementos relacionados de la misma persona se sitúan en días contiguos para reducir los cambios de contexto.
6. El tamaño en días dividido por la dedicación da los días laborables de calendario: cuatro días al 60 por ciento son casi siete días laborables. Nadie se planifica por encima del 100 por ciento de la capacidad asignada en una unidad de trabajo, el objetivo es alrededor del 80, y los días libres y las pausas son reales.
7. Las habilidades y las preferencias de trabajo son entradas opcionales y orientativas. Cuando se aportan, se usan para proponer la mejor combinación y registrar el razonamiento. Cuando faltan o no son claras, se usan las reglas predeterminadas de líneas de trabajo, capacidad, dependencias y cambio de contexto. Ni su ausencia ni una combinación imperfecta hacen fallar el plan.
8. Hay margen antes de cada punto de control y de cada demostración. Un elemento que termina en la fecha de su punto de control no tiene ninguno.
9. En la ruta crítica se comprueba quién es responsable de cada elemento, porque una sola ausencia allí movería la fecha de fin. Si pasa por una sola persona, el plan lo dice y ofrece una alternativa.
10. El trabajo fuera del plan, gestionado fuera del equipo, conserva sus identificadores como huecos en la numeración.
11. El plan registra su justificación donde cualquiera pueda discutirla: para cada hito, por qué estos elementos lo forman y qué demuestra la demostración conjunta, y para cada línea de trabajo, por qué sus elementos siguen este orden. El responsable del plan lee el plan semana a semana, de forma adversarial, antes de que se cree la estructura de nada.

En `plan.yaml`, la justificación es `rationale`, `joint_demonstration` y, cuando hace falta, `single_track_reason` en cada hito, `order_rationale` en cada línea de trabajo y `theme` en cada elemento. El andamiaje la copia en cada `milestone.md` y en la sección "How this plan was composed" (cómo se compuso este plan) del README de las especificaciones. El verificador hace fallar un plan que omite un motivo, y `check_specs.py --report` termina con la revisión de la planificación para que la lea el responsable del plan.

## El paso 1 en detalle: las especificaciones

Todas las especificaciones tienen las mismas secciones, en el mismo orden: por qué existe el elemento, resultado, contexto para el agente, contrato o protocolo, guía de implementación, criterios de aceptación, evidencia de finalización, puntos de integración, fuera del alcance, a qué prestar atención, referencias, decisiones registradas. Los extractos de los contratos se copian palabra por palabra. Cuando quien redacta encuentra una contradicción en la verdad de referencia, la especificación registra qué parte prevalece, y la contradicción pasa a la lista para la siguiente versión del documento.

El verificador valida las filas de encabezado frente a `plan.yaml`, el orden de las secciones, la longitud, el vocabulario prohibido, los identificadores de los elementos externos, los enlaces rotos y los números de sección citados.

## Qué lo limita

- Cualquier número de líneas de trabajo. Cada ingeniero está en una línea de trabajo. Los puntos de control las unen.
- Hitos y elementos. El verificador y los scripts no fijan ningún límite a su número. El método se ha aplicado a un proyecto de cinco hitos y treinta y siete elementos. Las subépicas los agrupan. Las especificaciones se escriben en paralelo, un subagente por lote de dos o tres elementos. Un subagente es una sesión de agente aparte que escribe su lote a partir de la misma verdad de referencia y de la misma plantilla.
- Trabajo fuera del plan. El trabajo gestionado fuera del equipo se queda fuera del plan como huecos en la numeración y notas "external input".
- Una sola skill en todos los editores. Las mismas convenciones y la misma definición de terminado llegan a cada ingeniero, en el agente que ya usa.

## Dónde se resiente

- La verdad de referencia debe existir y merecer confianza. Si es escasa, el plan es escaso.
- El primer día exige mucha revisión al responsable del plan. El agente redacta rápido y una persona tiene que leer lo que redactó.
- Las demostraciones necesitan que las partes interesadas asistan.
- El verificador necesita atención cuando cambian sus convenciones.
- El agente redacta, las personas deciden, y el responsable del plan tiene que seguir decidiendo.

## El resultado

Todo se puede rastrear hasta su origen. Cada issue nombra las secciones de la verdad de referencia a partir de las cuales se construyó. Los contratos se congelan en una fecha. Cada especificación tiene una sección de fuera del alcance, para que el ingeniero y su agente sepan qué no deben construir. El plan son archivos en Git, así que se puede regenerar. El tablero se construye por usted. Las partes interesadas pueden leer el tablero y los criterios de aceptación y saber en qué punto están las cosas.
