# Recuperar un plan o una publicación

La recuperación empieza con una vista previa concreta. Las reparaciones locales solo escriben con `--apply`. Las reparaciones en GitHub requieren además una aprobación aparte para cada ejecución. Nunca eliminan ni cierran issues duplicados. Los responsables, las fechas, el alcance y el orden siguen en manos del responsable del plan.

## Reanudar una actualización del proyecto

Si una actualización de un proyecto existente se detuvo, porque terminó la sesión, falló una comprobación o se interrumpió un paso de publicación, diga:

> Resume the project update.

(Reanude la actualización del proyecto.)

Si no recuerda esa frase, o no sabe si una actualización se detuvo, pregunte "What's next?" (¿qué sigue?) y el agente le dirá en qué punto está el proyecto.

No necesita un identificador, un comando ni un nombre de archivo. El agente encuentra la propuesta guardada o la publicación sin terminar, vuelve a comprobar que las fuentes y los borradores no han cambiado desde que usted los revisó, y continúa con el trabajo que se ha verificado que queda pendiente. Solo le hace una pregunta cuando queda más de una decisión con consecuencias. Si una fuente o un borrador cambió durante la pausa, el agente vuelve a evaluar la parte afectada y le dice qué cambió. No aplica una propuesta antigua sobre contenido más reciente.

No se pierde nada de lo que usted aceptó cuando una actualización se detiene. Los cambios aceptados en los borradores se quedan en sus borradores, y la parte que no terminó sigue visible como pendiente.

**Un fallo no autoriza un restablecimiento, una aprobación forzada, un reintento a ciegas ni la eliminación del trabajo de las personas.** El agente no elimina issues, etiquetas, proyectos ni repositorios, y conserva los comentarios y el texto de las personas fuera de las partes gestionadas de un issue. Si una parte gestionada cambió en GitHub después de la publicación, la ejecución se detiene y le pide su decisión.

### En qué estado puede quedar una actualización del proyecto

Cada uno de los seis estados se informa por separado, con uno de sus dos valores: conciliación de los borradores (aceptada, o aún no aceptada), versión (aprobada, o aún no aprobada), actualización del repositorio de ingeniería (pendiente, o disponible), actualizaciones de los issues (pendientes, o verificadas), actualizaciones del tablero (pendientes, o verificadas) y acción de los ingenieros (necesaria, o ninguna). La tabla muestra el valor que requiere algo a continuación. El agente no dice "up to date" (al día) mientras haya un paso necesario pendiente, y no afirma que todos los ingenieros hayan recibido o entendido la actualización.

| Estado | Qué significa | Qué ocurre a continuación |
| --- | --- | --- |
| Conciliación de los borradores: aceptada | Usted aceptó los cambios propuestos en el plan y en las especificaciones. Todavía no se ha publicado nada. | Diga "Put the plan on GitHub." (ponga el plan en GitHub). La skill de publicación muestra una vista previa de la versión y le pide sus aprobaciones. |
| Versión: aprobada | La versión está aprobada para su público y sus destinos. La versión anterior sigue activa hasta que lo esté la nueva. | Se hace commit y push de los archivos exportados, y después siguen las actualizaciones de los issues y del tablero. |
| Actualización del repositorio de ingeniería: pendiente | Los archivos aprobados todavía no están en la rama que traen los ingenieros. | El agente comprueba la rama, nombra los archivos y le pide aprobación para hacer commit y push de ellos. Hasta entonces, los ingenieros no ven la actualización. |
| Actualizaciones de los issues: pendientes | Algunas actualizaciones de issues no están escritas o no se han vuelto a leer. | Reanude. Las actualizaciones que se volvieron a leer y coinciden se omiten, y no se crea nada dos veces. |
| Actualizaciones del tablero: pendientes | Los campos del tablero todavía no coinciden con el plan. | Reanude. El tablero se verifica por separado de los issues. |
| Acción de los ingenieros: necesaria | La actualización está publicada y un ingeniero debe revisarla. | carrydown no notifica a nadie. La próxima vez que el ingeniero afectado ejecute la comprobación del elemento de trabajo, verá la diferencia aprobada. El ingeniero revisa lo que cambió y vuelve a evaluar el plan de implementación antes de continuar. |

Las recuperaciones técnicas que hay detrás de estos estados están en [reanudar una versión interrumpida](#reanudar-una-versión-interrumpida) y en [conciliar los issues publicados y el tablero](#conciliar-los-issues-publicados-y-el-tablero).

### Cuando falta un punto de control de fuentes anterior

Una actualización compara las fuentes nuevas con las versiones de las fuentes que usted revisó por última vez. Esas versiones se guardan de forma privada, en su espacio de trabajo privado. Si no están allí, porque se movió el espacio de trabajo o porque una revisión anterior nunca las registró, el agente dice:

> A previous complete source checkpoint is unavailable. Review the current sources to establish one. Earlier uncited changes cannot be assessed automatically.

(No hay disponible un punto de control de fuentes anterior completo. Revise las fuentes actuales para establecer uno. Los cambios anteriores no citados no se pueden evaluar automáticamente.)

Esa frase significa exactamente lo que dice. El agente puede seguir usando las citas que registra el plan, y usted puede revisar las fuentes actuales para que los cambios posteriores tengan algo con lo que compararse. No puede descubrir qué cambió en el pasado fuera de esas citas. Eliminar las entradas sin procesar o vaciar un espacio de trabajo no hace reaparecer el historial que falta, así que conserve el espacio de trabajo y sus copias de seguridad conforme a las reglas de conservación de su organización.

## Reparar identidades locales y referencias a fuentes

El agente ejecuta estos comandos desde la raíz del proyecto y le muestra cada vista previa. Se enumeran aquí para que vea lo que ocurre. `<skill>` es cualquiera de las dos carpetas de skills de carrydown instaladas.

```bash
python3 <skill>/scripts/plan_repair.py --root .
python3 <skill>/scripts/plan_repair.py --root . --apply
```

La vista previa enumera los registros modificados, las referencias afectadas y una diferencia del plan. Las personas, líneas de trabajo, elementos externos y puntos de control exactamente idénticos se fusionan. Las etiquetas visibles duplicadas incluyen los identificadores de línea de trabajo que ya tienen. Los identificadores de los elementos externos pasan a ser distintos sin cambiar los identificadores de los elementos de trabajo. Las personas distintas reciben identificadores a partir de sus nombres. Las líneas de trabajo distintas reciben identificadores a partir de sus etiquetas. La responsabilidad solo cambia cuando un candidato coincide con la línea de trabajo del elemento. Las referencias ambiguas a líneas de trabajo quedan como decisiones.

Los puntos de control distintos en una misma fecha requieren que se confirme un punto de control combinado. Su nombre propuesto y su comprobación conjunta conservan los dos registros. Su fecha se mantiene. La pregunta y la acción confirmada nombran cada referencia afectada al punto de control de un elemento y a la demostración de un hito. Ninguna fuente se selecciona solo porque sea la primera de una lista.

Cuando quedan opciones, el comando devuelve 1 sin escribir. Imprime registros JSON con `path`, `question` y `options`, y después pide una decisión combinada. El agente guarda sus elecciones como una correspondencia JSON de cada ruta a la opción concreta seleccionada:

```json
{
  "items.1.owner": "alex-quill",
  "items.2.track": "frontend"
}
```

```bash
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json
python3 <skill>/scripts/plan_repair.py --root . --decisions docs/repair-decisions.json --apply
```

Use exactamente el valor impreso en una opción, incluido el objeto completo en el caso de un punto de control combinado. En su lugar, el responsable del plan puede editar el plan canónico para aportar secciones de fuentes explícitas. La siguiente vista previa vuelve a comprobar ese plan.

Cada elemento necesita una procedencia en el plan. Una fila de una especificación por sí sola no cumple este requisito. Una cita heredada `ground_truth` se convierte cuando nombra una fuente revisada o usa la fuente principal heredada configurada de forma explícita. Debe contener una sintaxis de sección explícita, como `Sections 3.1, 3.2`, y cada sección debe ser un encabezado de esa fuente legible. Un número de versión, un identificador de elemento o un número en la prosa no es una cita de sección.

Una especificación solo puede aportar evidencia para la recuperación cuando nombra una fuente revisada y secciones explícitas. Sin secciones demostrables, la vista previa propone una cobertura de `whole document` (documento completo) para que la confirme el responsable del plan. Las fuentes desconocidas, las fuentes ilegibles y las referencias vacías necesitan una decisión. Las referencias repetidas a una fuente se fusionan sin perder las secciones distintas. Las fuentes ilegibles nunca se adoptan automáticamente.

La aplicación escribe primero el plan canónico. Valida el plan, actualiza los encabezados de las especificaciones y el texto de planificación generado, actualiza las referencias de la skill de los ingenieros existentes y ejecuta el verificador completo. Si quedan problemas, devuelve un valor distinto de cero. El formato y los comentarios se sustituyen por una representación normalizada en el subconjunto de YAML admitido, así que revise la diferencia antes de aplicar. Repetir la reparación no hace más cambios canónicos.

Las dos skills incluyen `plan_repair.py`, `scaffold_spec.py` y `generate_dev_skill.py` porque la recuperación actualiza el material local generado que ya existe. Aun así, la primera skill nunca publica. La skill de publicación incluye las plantillas de andamiaje necesarias para la recuperación. La biblioteca del verificador del ejemplo recibe los mismos cambios de validación mediante la sincronización de recursos.

## Resolver la identidad de los issues de GitHub

Los scripts guardan las correspondencias verificadas de repositorio, número de issue e identificador de issue en `docs/spec/github-issues.json` solo durante la aplicación. Conserve este archivo junto con el plan. Una correspondencia se verifica en cada ejecución. Si no, los scripts comparan todos los marcadores coincidentes y los títulos heredados. Un duplicado solo se adopta cuando exactamente un candidato tiene contenido y metadatos gestionados canónicos. El orden de los números de issue nunca decide la identidad.

Un empate imprime una tabla con el marcador, el título, el estado, las etiquetas y las personas asignadas. Elija un issue con `--select-issue WI-01=123`, vea la vista previa y después pida aprobación antes de agregar `--apply`. La vista previa identifica cada marcador duplicado que se sustituiría por una nota de duplicado no coincidente. Los comentarios, el texto de las personas, las etiquetas y el estado del issue se mantienen. El comando de reparación de metadatos acepta la misma opción de selección.

## Conciliar los issues publicados y el tablero

```bash
python3 <skill>/scripts/github_sync.py --root . --reconcile
python3 <skill>/scripts/github_sync.py --root . --reconcile --apply
python3 <skill>/scripts/github_sync.py --root . --verify
python3 <skill>/scripts/github_project.py --root .
python3 <skill>/scripts/github_project.py --root . --apply
python3 <skill>/scripts/github_project.py --root . --verify
```

Cada aplicación necesita su propia vista previa y su propia aprobación. Cada comando ejecuta primero la comprobación previa del destino, que rechaza un destino cuyo público no permite la versión aprobada, como un repositorio público para una versión aprobada para los lectores del repositorio. No existe ninguna opción que lo anule. La verificación de los issues compara el título de cada issue, el cuerpo gestionado y los enlaces, el marcador, las etiquetas obligatorias, la persona asignada prevista, el elemento principal y el estado pertinente. Los informes incluyen el identificador del elemento de trabajo, el número del issue, el valor esperado y el valor real. Abierto y cerrado son válidos a menos que un elemento declare `state` de forma explícita. Las etiquetas y las personas asignadas no relacionadas se mantienen. Los issues secundarios no relacionados bajo un hito se mantienen y no bloquean la verificación. El elemento principal de cada elemento de trabajo esperado debe seguir coincidiendo con su hito previsto.

Los cuerpos de los issues nuevos tienen comentarios de inicio y de fin gestionados. La conciliación cambia esa región y conserva el texto que está fuera de ella. Los cuerpos heredados no tienen un límite de propiedad fiable. Si su contenido difiere, la conciliación conserva todo el cuerpo anterior bajo `Preserved existing issue text` mientras instala la región gestionada autorizada. Los comentarios de las personas nunca se reescriben.

La aplicación en el tablero restablece la pertenencia y los campos gestionados que faltan. Agrega las opciones de Track que faltan y conserva los identificadores, nombres, colores y descripciones no relacionados. Los identificadores de las opciones existentes se incluyen en la actualización, como exige la [referencia de entrada de GitHub](https://docs.github.com/en/graphql/reference/projects#projectv2singleselectfieldoptioninput), para que los valores de los elementos existentes sigan vinculados. Los nombres de las opciones coinciden sin distinguir mayúsculas y minúsculas. Las opciones que solo difieren en mayúsculas o minúsculas necesitan un cambio de nombre explícito antes de reintentar. El campo se vuelve a leer después de la modificación para verificar los identificadores de las opciones nuevas y existentes. Los cambios de iteración de Work unit siguen necesitando `--reconfigure-iterations`.

Las conexiones de proyectos, campos, vistas, elementos, valores de elementos y campos de vista anidados siguen los tokens de continuación hasta la última página. Un fallo en una página posterior nombra su conexión y su token de continuación. Las lecturas transitorias y las asignaciones de campos idempotentes se reintentan un número limitado de veces. Esto incluye la sustitución de la iteración de Work unit, los enlaces de repositorio y las asignaciones del nombre de una vista o de sus campos visibles. Los errores de Work unit identifican el proyecto, el campo y la configuración de iteración prevista. Los errores de los campos de los elementos identifican el issue, el campo y el valor previsto. Las creaciones nunca se reintentan a ciegas. Las actualizaciones parciales que tuvieron éxito se mantienen. Las nuevas ejecuciones solo reparan la desviación que queda.

Las dos rutas de aplicación verifican después de escribir y devuelven un valor distinto de cero cuando hay una desviación que se debe corregir. Ejecute los dos comandos de verificación: cada uno cubre su propia superficie de publicación. La agrupación de las vistas, la ordenación y los flujos de trabajo siguen necesitando los clics manuales que imprime el comando del tablero.

## Reanudar una versión interrumpida

Una versión tiene cinco puntos en los que puede detenerse. Cada uno se reanuda mediante el identificador de solicitud y el identificador de evento que imprimen los comandos, nunca regenerando nada. El agente vuelve a ejecutar el comando que se detuvo, después de que usted lea su simulación (dry run). Cada comando repite primero sus comprobaciones, de modo que un reintento no puede saltarse una verificación fallida.

Ninguna de estas recuperaciones elimina un recurso, fuerza una activación, regenera los bytes aprobados para eliminar una discrepancia ni elude una verificación fallida. La versión 1 no tiene ningún comando así, y un rechazo con un código de motivo significa que el estado no es uno desde el que el proceso pueda continuar. Cuando eso ocurra, prepare una solicitud nueva.

| Dónde se detuvo | Qué es cierto | Cómo reanudar |
| --- | --- | --- |
| **Subida de la candidata.** Se interrumpió el push al repositorio de preparación (staging) privado, o se agotó el tiempo de espera de la pull request. | La candidata es privada y está pendiente. No está aprobada. Un tiempo de espera agotado imprime `candidate uploaded; approval request pending`. | El agente vuelve a ejecutar `release.py approve --root . --request <request id> --github --apply`, con el identificador de solicitud que imprimió el comando. Encuentra la rama existente `request/<request id>` y su pull request, y no abre una segunda solicitud. Rechaza una rama existente con contenido distinto y nunca hace un push forzado. El lote de activación está guardado, así que un reintento sube el mismo evento. |
| **Revisión pendiente.** La pull request está abierta y nadie la ha aprobado. | No hay nada aprobado. La exportación se rechaza (`approval-not-found` o `approver-not-authorized`). La comprobación de preparación sigue en rojo hasta que exista una revisión autorizada de la revisión final. | Revise y apruebe la revisión final en GitHub y combínela con un commit de combinación. Un commit agregado después de su revisión la descarta, y usted aprueba la nueva revisión. Después, el agente exporta. |
| **Exportación.** Se detuvo la copia al repositorio de ingeniería. | La aprobación de preparación no cambia. Una copia parcial no aprueba nada en el repositorio de ingeniería, y el verificador comprueba el resultado. | El agente vuelve a ejecutar `release.py export --root . --request <request id> --apply`. Los archivos que ya coinciden se omiten, así que no crea duplicados. En la ruta compartida, un archivo que usted editó después de la versión la detiene con `working-copy-differs`. En la ruta privada, solo elimina una rama sobrante que apunta exactamente al commit base y vuelve a empezar en una copia aislada limpia, y rechaza una rama existente no relacionada. Una instantánea del espacio de trabajo que falta se reconstruye a partir de los objetos de preparación verificados. |
| **Publicación.** `github_sync.py` o `github_project.py` se detuvo después de algunas escrituras. | El diario del espacio de trabajo, `publication/<request id>.journal.json`, registra cada destino como iniciado o completado, con el resumen criptográfico de lo que se envió. | El agente vuelve a ejecutar el mismo comando. Vuelve a verificar la aprobación, vuelve a leer cada destino completado y omite los que coinciden. No crea nada dos veces. Si un campo gestionado cambió en GitHub, se detiene con `target changed since publication: <key>` para que usted decida, y nunca lo reescribe. |
| **Estado del recibo.** Una sustitución o una retirada se combinó en el repositorio de preparación, pero la actualización del recibo no llegó al repositorio de ingeniería. | El estado de preparación es autoritativo de inmediato para las escrituras del lado del responsable, y todos los publicadores de contenido rechazan una solicitud retirada. Los ingenieros conocen el nuevo estado solo cuando el recibo llega a la rama predeterminada que traen. | El agente vuelve a ejecutar `release.py export-state --root . --request <request id> --apply`. Solo regenera los recibos que ya estaban publicados y no crea ningún evento nuevo. No escribe nada más, y se rechaza una especificación agregada a un cambio que solo afecta al estado. Hasta que se combine la pull request que solo contiene el recibo, diga que la propagación está pendiente. Una pull request abierta, o un clon sin conexión, no muestra el cambio. |

Si el mismo contenido necesita una segunda aprobación después de una retirada o para otro público, se trata de una solicitud nueva con un nonce nuevo. No reutiliza la anterior, y el historial terminal anterior se mantiene.

## Mantener seguras las fuentes del token

`github_token.py --from-file PATH --delete-after --repo owner/name` elimina solo el archivo normal nombrado de forma explícita, después de que pasen las comprobaciones de autenticación, de acceso al repositorio y de permisos. Rechaza los enlaces simbólicos y los directorios, y vuelve a comprobar la identidad del archivo antes de eliminarlo. Una variable de entorno nunca es un objetivo de eliminación. Si algo falla, se conserva la fuente y se informa de que se conservó.

No todos los permisos de escritura detallados se pueden demostrar mediante la API de solo lectura. En ese caso, se rechaza la eliminación automática. Confirme los permisos con el responsable del plan y elimine la fuente a mano después de una publicación correcta. El comportamiento predeterminado sigue siendo conservarla.

## Ejecutar pruebas sin conexión

```bash
python3 scripts/selftest.py
python3 scripts/lint_prose.py
python3 scripts/check_specs.py --root sample/expense-approvals --report
python3 -m unittest discover -s tests -v
python3 scripts/sync_skill_assets.py --check
```

El conjunto de pruebas usa proyectos temporales independientes y respuestas simuladas de REST y GraphQL. La integración continua ejecuta la autoprueba con Python 3.9 y con la versión estable actual de Python en Ubuntu, macOS y Windows en cada push a `main` y cada noche, y en una pull request en Ubuntu con Python 3.9 y en Windows con la versión actual de Python. Ejecuta este conjunto de pruebas en las celdas de Ubuntu y macOS. El conjunto todavía no se ha adaptado a Windows. Las pruebas cubren los separadores de rutas, Unicode, los saltos de línea, los archivos temporales, la paginación, las decisiones de identidad, la conciliación, los fallos de permisos, los reintentos y la conservación del token.

Las pruebas que modifican GitHub en vivo siguen siendo opcionales. El responsable del plan puede aprobarlas en un repositorio privado desechable después de revisar la simulación exacta. Mantenga el token fuera del proyecto. El conjunto de pruebas predeterminado nunca las ejecuta.

El lint de prosa predeterminado incluye los candidatos rastreados y los candidatos no rastreados que no están ignorados. Los archivos temporales ignorados no pueden hacerlo fallar. Los nombres de archivo explícitos siguen funcionando para los archivos ignorados. `--all` incluye los candidatos ignorados, pero excluye las carpetas de compilación, de dependencias y de entornos virtuales. Fuera de Git, las rutas se ordenan con las mismas exclusiones de carpetas. Cada hallazgo incluye su archivo y su línea.
