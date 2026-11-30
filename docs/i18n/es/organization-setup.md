# Configuración de la organización para la redacción privada

Esta página es para el administrador de la organización que configura la ruta privada una sola vez, y para el responsable del plan que respondió que no a la pregunta sobre quién puede ver los documentos.

Lea esta página solo cuando la respuesta a "Can everyone who can read this repository see all of these documents and your staffing notes?" (¿todas las personas que pueden leer este repositorio pueden ver todos estos documentos y sus notas de personal?) sea no. La ruta del "sí" no necesita nada de esto. La ruta privada agrega tres componentes que un administrador de la organización instala una vez, y una breve inscripción para cada proyecto:

- **Un repositorio de herramientas.** Contiene el verificador independiente y el archivo de inscripción. Solo los responsables de las versiones y los administradores pueden escribir en él.
- **Un repositorio de preparación (staging) para cada proyecto.** Contiene las versiones candidatas mientras el responsable del plan las aprueba, antes de que nada llegue al repositorio de ingeniería.
- **Una App del verificador.** Una GitHub App que informa de dos comprobaciones obligatorias. Tiene su propia credencial, que solo guarda el repositorio de herramientas.

Después, el responsable del plan ejecuta dos comprobaciones, el doctor sin conexión y el doctor en vivo, y lee una tabla breve. Los ingenieros ven una comprobación obligatoria en sus pull requests.

## Lo que el administrador necesita primero

- Permiso para crear repositorios y una GitHub App en la organización, y para gestionar los conjuntos de reglas y la configuración de Actions en los repositorios de ingeniería y de preparación.
- Un plan de GitHub que admita las funciones siguientes. Antes de ofrecer esta ruta, demuestre en su plan que funcionan las comprobaciones obligatorias específicas de una App, los conjuntos de reglas del repositorio, el requisito de rama actualizada, las pull requests abiertas por Actions y los permisos de la App. GitHub.com y GitHub Enterprise Cloud pueden usar esta configuración una vez verificada. GitHub Enterprise Server no está verificado hasta que usted lo pruebe en la versión de su servidor.
- Los identificadores numéricos de los repositorios y de las cuentas. Para un repositorio, `gh api repos/OWNER/NAME --jq .id`. Para una cuenta, `gh api users/LOGIN --jq .id`. Los nombres de usuario son orientativos. El identificador numérico es el que tiene autoridad.
- Tiempo para leer lo que instala. Esta página no enlaza ningún código que deba instalar sin leerlo.

## Paso 1: crear el repositorio de herramientas

1. Cree un repositorio privado, de forma predeterminada `carrydown-tooling`: `gh repo create OWNER/carrydown-tooling --private`.
2. Limite el acceso de escritura a los responsables de las versiones y a los administradores. Proteja la rama predeterminada con un conjunto de reglas que exija la revisión de una pull request, bloquee los push forzados y la eliminación, y no permita ninguna omisión. Así, los cambios en el verificador o en la inscripción pasan por una revisión.
3. Copie dos carpetas completas desde un clon del repositorio de carrydown al repositorio de herramientas: `scripts/` y `verifier/`. Son el código fijado del verificador. No copie desde una skill instalada. Una skill instalada solo incluye los scripts que ejecuta, y el verificador también necesita `release_engineering.py` y `release_scan.py`, que no incluye ninguna skill. Copie `verifier/carrydown-release-verify.yml` en `.github/workflows/carrydown-release-verify.yml` del repositorio de herramientas. Combine primero ese commit. Es el commit que la inscripción fija como código del verificador, y la inscripción va en un commit posterior.
4. Lea `.github/workflows/carrydown-release-verify.yml` antes de combinarlo. Extrae la política y el código en carpetas separadas, demuestra que la extracción del código es exactamente el commit fijado y ejecuta el verificador con `python3 -I`. Sus acciones están fijadas por el SHA (Secure Hash Algorithm, algoritmo de hash seguro) completo del commit. Confirme cada commit fijado con la página de versiones de la acción.

## Paso 2: crear la App del verificador

1. Cree una GitHub App propiedad de la organización. Desactive los webhooks. Conceda solo estos permisos de repositorio: Contents read, Pull requests read, Checks write y Metadata read.
2. Instálela en el repositorio de herramientas y en cada repositorio de ingeniería y de preparación que inscriba. No conceda acceso a ningún otro repositorio.
3. Anote el identificador numérico de la App. Se convierte en `verifier_app_id` en la inscripción, y las dos comprobaciones obligatorias deben proceder de esta App.
4. Genere una clave privada. Guarde el identificador de la App y la clave como dos secretos de repositorio solo del repositorio de herramientas, con los nombres `CARRYDOWN_APP_ID` y `CARRYDOWN_APP_PRIVATE_KEY`. No use nunca un secreto de organización, y no los guarde nunca en un repositorio de ingeniería o de preparación. Con la línea de comandos de GitHub, `gh secret set CARRYDOWN_APP_PRIVATE_KEY --repo OWNER/carrydown-tooling < key.pem` lee la clave desde el archivo, de modo que nunca aparece en una línea de comandos. Elimine el archivo después.

El verificador genera un token de instalación de corta duración a partir de estos dos secretos al inicio de cada ejecución. Nunca muestra el token.

## Paso 3: crear el repositorio de preparación y sus reglas

Para cada repositorio de ingeniería:

1. Cree un repositorio privado para las versiones candidatas. El comando `python3 scripts/workspace.py init --root . --answer no --apply` del responsable del plan imprime los comandos exactos. El repositorio de preparación recibe solo instantáneas y manifiestos, nunca originales ni registros de personal.
2. Copie `templates/staging/open-release-request.yml` en `.github/workflows/open-release-request.yml` de su rama predeterminada. Otro administrador lo revisa, y nadie lo edita después, porque la inscripción fija su resumen criptográfico: `shasum -a 256 .github/workflows/open-release-request.yml`. El flujo de trabajo se ejecuta desde la rama predeterminada según una programación y por activación manual. Enumera las ramas `request/*` y `state/*` como datos y abre una pull request para cada una, solo con `contents: read` y `pull-requests: write`. Nunca ejecuta ni importa un archivo de una rama candidata. El comando `release.py approve --github` del responsable del plan lo activa cuando los permisos del responsable lo permiten y, si no, la programación recoge la rama. Un retraso es normal, y una espera que termina sin pull request deja una candidata pendiente y ninguna aprobación.
3. En Settings, Actions, General, permita que GitHub Actions cree pull requests. Así es como el responsable no es el autor de la solicitud.
4. Permita solo los commits de combinación. Squash y rebase impedirían que el verificador comparara la cabeza revisada con el árbol combinado.
5. Cree los conjuntos de reglas. Imprímalos con el identificador de la App ya completado, y después importe cada archivo JSON en Settings, Rules, Rulesets:

   ```bash
   python3 verifier/verify_release.py ruleset --kind staging --app-id <app id> > staging-ruleset.json
   python3 verifier/verify_release.py ruleset --kind engineering --app-id <app id> > engineering-ruleset.json
   ```

   El conjunto de reglas de preparación exige una revisión aprobatoria, descarta las aprobaciones obsoletas cuando llegan commits nuevos, restringe los push forzados y la eliminación, no permite ninguna omisión, exige la comprobación `carrydown-staging-verifier` de la App y exige que las ramas estén actualizadas antes de combinarlas. Establece `require_last_push_approval` en false a propósito. El responsable del plan hace push de la candidata y puede ser la única persona autorizada. No active esa opción. El conjunto de reglas de ingeniería exige `carrydown-release-verifier` de la misma App, bloquea los push forzados y la eliminación, y no permite ninguna omisión.
6. Compruebe quién puede leer el repositorio de preparación. El conjunto permitido es el responsable del plan, los revisores de divulgación aprobados, los administradores de la organización necesarios y los servicios aprobados de forma específica. Incluya los permisos base de la organización, los equipos, los colaboradores externos, los administradores del repositorio, las Apps instaladas y las claves de implementación. La visibilidad privada por sí sola no demuestra ese conjunto.

## Paso 4: inscribir el proyecto

1. Agregue una entrada a `enrollment.yaml` en el repositorio de herramientas. [La referencia de la inscripción](../../../verifier/enrollment.schema.md) enumera todos los campos con un ejemplo práctico. Establezca `verifier_sha` en el commit del paso 1 y `verifier_app_id` en el identificador de la App.
2. Complete los dos resúmenes criptográficos. `python3 verifier/verify_release.py digests --policy-file enrollment.yaml` imprime el `enrollment_id` y el `policy_sha256` que debe llevar cada entrada, y dice si el archivo ya los contiene. Vuelva a ejecutarlo después de cada edición. Cualquier cambio en un permiso cambia el resumen criptográfico de la política, y eso obliga a volver a evaluar todas las aprobaciones anteriores.
3. Combine la inscripción mediante una pull request revisada. El commit de combinación es el commit de la política. Debe ser posterior al commit del verificador.
4. En el repositorio de ingeniería, agregue el puntero `.carrydown/release-policy.yaml`:

   ```yaml
   format: 1
   tooling_repository: OWNER/carrydown-tooling
   enrollment_id: <the enrollment_id of the entry>
   ```

   El puntero es solo un puntero. El verificador resuelve el proyecto por el identificador numérico del repositorio y compara el puntero con la inscripción. Eliminar el puntero o el bloque de tratamiento hace fallar la comprobación. Nunca convierte un proyecto inscrito en uno heredado.

## Paso 5: dar fe de lo que el responsable del plan no puede inspeccionar

Algunos hechos no se pueden leer con un token normal: las Apps instaladas en el repositorio de preparación, los lectores de un tablero del proyecto, los conjuntos de reglas de ingeniería cuando el responsable no tiene acceso de lectura administrativo, los nombres de los secretos de un repositorio y el entorno de agentes de la organización. Un administrador puede responder de cada hecho con una atestación acotada en la inscripción, [descrita en la referencia](../../../verifier/enrollment.schema.md#attestations). Reglas que siempre se cumplen:

- El autor debe ser uno de los administradores de la inscripción, por identificador numérico, y la atestación debe estar en el historial protegido de `enrollment.yaml`. Registre en `note` la revisión de la pull request del repositorio de herramientas que la aprobó.
- El sujeto debe coincidir con el componente exacto. Un cambio en el conjunto de lectores, en el repositorio o en la App hace que la atestación anterior deje de coincidir.
- Tiene una caducidad. Elija una duración que vaya a seguir renovando. carrydown no proporciona ninguna atestación que no caduque nunca.
- Nunca sustituye un hash del contenido en vivo, una identidad de aprobación, un estado de evento, una caducidad ni el estado de los análisis del verificador.

Una atestación caducada o ausente bloquea la primera subida al repositorio de preparación, no la auditoría posterior. Renuévela antes de que caduque.

## Paso 6: ejecutar el doctor

El doctor tiene dos formas. Las dos imprimen una tabla breve de componentes con un estado: verificado, no verificable o ausente.

```bash
python3 scripts/workspace.py doctor --root .
python3 scripts/release.py doctor --root .
```

- **El doctor sin conexión** (`workspace.py doctor`) comprueba los permisos del espacio de trabajo, que el espacio de trabajo esté fuera del repositorio, las reglas de exclusión y el esquema del plan local. No hace ninguna llamada de red. Enumera todos los componentes remotos como no verificables, porque la primera skill no contiene código de token.
- **El doctor en vivo** (`release.py doctor`) agrega los componentes remotos, leídos con el token del responsable: la inscripción encontrada por el identificador numérico del repositorio, el commit fijado del verificador y la ausencia de una credencial del verificador en los repositorios de ingeniería y de preparación, la identidad, la privacidad y los lectores efectivos del repositorio de preparación, el flujo de trabajo de solicitudes instalado frente a su resumen criptográfico inscrito, los dos conjuntos de reglas (incluida la App propietaria de cada comprobación obligatoria), las cuentas de quienes aprueban y de los administradores, los destinos, el estado de los análisis del verificador y la atestación de aislamiento en tiempo de ejecución. Termina con dos líneas que dicen si se permite una subida privada al repositorio de preparación y si se permiten la exportación y la publicación. Las mismas comprobaciones se vuelven a ejecutar antes de cada subida, exportación y publicación.

En la ruta privada, todos los componentes obligatorios deben estar verificados antes de subir o publicar nada. Un componente no verificable o ausente bloquea el paso que lo necesita y nombra el código de motivo. En la ruta del "sí", las comprobaciones remotas son informativas.

Desde una skill instalada, `workspace.py` está en la carpeta `scripts/` de `carrydown-ground-truth` y `release.py` está en la carpeta `scripts/` de `carrydown-plan-to-github`. Los ejemplos usan las rutas de un clon de carrydown.

El token del responsable solo necesita acceso de lectura para el doctor: Metadata, Contents, Pull requests y Administration (lectura) en los repositorios de ingeniería y de preparación, y Actions (lectura) en el repositorio de herramientas. Lee los conjuntos de reglas, los colaboradores, las claves de implementación y la última ejecución completada del verificador.

El doctor también informa del estado del verificador. Un análisis se considera en buen estado cuando su última ejecución completada cubrió todas las pull requests abiertas y no tiene más antigüedad que `check_health_max_age_seconds` (900 segundos de forma predeterminada). Cuando el verificador está desactualizado, las escrituras del lado del responsable se rechazan y el doctor le pide que lo restablezca o que ejecute el flujo de trabajo a mano. La comprobación de estado es una protección operativa. No puede hacer caducar una comprobación que GitHub ya muestra como correcta.

## Paso 7: los comandos de versión del responsable

Este paso es para la ruta privada. Un responsable en la ruta del sí no lo necesita: el agente ejecuta la versión por usted, y [la guía del responsable del plan](plan-owner-guide.md#publicar-lo-que-verán-los-ingenieros) muestra lo que ejecuta. También en la ruta privada, el agente ejecuta estos comandos y le muestra cada simulación (dry run), y usted nunca escribe un identificador de solicitud. Se enumeran aquí para que usted y su administrador vean lo que ocurre. Todo comando que escribe es una simulación hasta que se pasa `--apply`. Ejecútelos desde la raíz del proyecto.

```bash
python3 scripts/release.py preview --root .
python3 scripts/release.py prepare --root .
python3 scripts/release.py prepare --root . --apply
```

`preview` responde a cuatro preguntas en orden: qué se compartirá, con quién, dónde y qué sigue siendo privado. Después enumera los cambios desde la última versión. `prepare --apply` escribe solo en el espacio de trabajo privado. Imprime dos identificadores. El identificador de versión nombra el contenido exacto. El identificador de solicitud nombra una decisión de permiso sobre ese contenido. El mismo contenido puede tener varias solicitudes, y aprobar una nunca aprueba otra.

Ejecute el doctor en vivo y después suba la candidata, revísela en GitHub y expórtela.

```bash
python3 scripts/release.py doctor --root .
python3 scripts/release.py approve --root . --github
python3 scripts/release.py approve --root . --github --apply
```

Ninguno de estos comandos necesita un identificador de solicitud: `approve` toma la última solicitud que guardó `prepare`, `export` y `withdraw` toman la solicitud activa, y `export-state` toma la solicitud con la que terminó el cambio de estado más reciente. Cada uno imprime el identificador que usa, y `--request <request id>` nombra otro. La simulación de `approve --github` comprueba el repositorio de preparación sin hacer push de nada. La ejecución con `--apply` repite primero las comprobaciones en vivo y después hace push de la rama `request/<request id>` al repositorio de preparación con sus propias credenciales de git. Ningún token va en una URL. Espera hasta dos minutos a que el flujo de trabajo de preparación abra la pull request. Un tiempo de espera agotado imprime `candidate uploaded; approval request pending` y el comando para reintentar. Eso no es una aprobación ni un motivo para volver a subir. En GitHub, revise la revisión final de la pull request, apruébela y combínela con un commit de combinación. Después, exporte:

```bash
python3 scripts/release.py export --root .
python3 scripts/release.py export --root . --apply
```

`export --apply` verifica la aprobación mediante la API de GitHub antes de escribir nada. Crea un worktree aislado en una rama nueva `carrydown/request-<request id>`, copia solo los archivos aprobados y el recibo, y hace commit con su identidad. Imprime los comandos de push y de `gh pr create`. El agente nombra la rama y el destino y solo los ejecuta después de que usted diga que sí, porque hacer push y crear la pull request de ingeniería son una escritura aparte.

Cuando algo cambia, `release.py diff --root .` nombra los elementos de trabajo que toca un cambio, y siguen un `preview`, un `prepare` y una aprobación nuevos. Para terminar la solicitud activa, ejecute `release.py withdraw --root . --reason <code>` y `--apply`, apruebe el cambio de estado de la misma forma y después ejecute `release.py export-state --root . --apply` para publicar el recibo terminal. [Recuperar un plan o una publicación](recovery.md#reanudar-una-versión-interrumpida) explica cómo reanudar cada paso si se interrumpe.

Acceso mínimo a GitHub para estos comandos:

| Comando | Acceso que necesita |
| --- | --- |
| `doctor`, `approve --github`, `export`, `export-state` en la ruta del "no" | El token de solo lectura descrito más arriba, para las comprobaciones. Sus credenciales de git con acceso de escritura al repositorio de preparación, para hacer push de la rama candidata. |
| Hacer push de la rama de exportación y abrir la pull request de ingeniería | Sus credenciales de git con acceso de escritura al repositorio de ingeniería, y su propio inicio de sesión en `gh` para crear la pull request. |
| Publicar los issues y el tablero con `carrydown-plan-to-github` | El token descrito en [la guía del responsable del plan](plan-owner-guide.md#el-token): Issues read and write, Metadata read y Projects read and write. |

## Quién tiene cada credencial

| Credencial | Quién la tiene | Qué puede hacer |
| --- | --- | --- |
| El token del responsable del plan | La máquina del responsable, nunca un repositorio | Leer los hechos descritos más arriba. Las credenciales de git del responsable hacen push de las ramas candidatas al repositorio de preparación. |
| La clave de la App del verificador | Solo los secretos del repositorio de herramientas | Leer el contenido y las pull requests de los repositorios inscritos y escribir comprobaciones. |
| El `GITHUB_TOKEN` del flujo de trabajo de preparación | La ejecución de Actions del repositorio de preparación | Leer el contenido y escribir pull requests, para poder abrir una solicitud. Nada más. |
| Repositorios de ingeniería | Nada | No contienen ningún flujo de trabajo del verificador ni ningún secreto del verificador. El doctor lo comprueba. |

## Límites que debe comunicar a sus revisores

- **Cinco minutos es un intervalo solicitado, no un plazo.** GitHub documenta que las ejecuciones programadas se pueden retrasar u omitir. Un administrador puede ejecutar el flujo de trabajo a mano con Run workflow, y un webhook opcional alojado por la organización puede solicitar una ejecución anterior. Ninguna de las dos cosas elimina las colas ni la condición de carrera que se describe a continuación.
- **Una comprobación correcta puede sobrevivir a sus entradas.** GitHub no hace caducar un éxito antiguo. Si el programador se detiene, un éxito antiguo puede seguir permitiendo la combinación. La comprobación del estado de los análisis hace que las escrituras del lado del responsable se rechacen cuando el verificador está desactualizado. No invalida un éxito que ya existe.
- **El estado puede cambiar entre una consulta y una combinación.** La implementación de referencia promete la verificación en las revisiones observadas. No promete una autorización continua ni una revocación inmediata en el momento de la combinación. Una organización que necesite que se haga cumplir una autorización actualizada en el momento exacto de la combinación debe aportar su propio controlador de combinaciones de confianza. Esta implementación no afirma serlo.
- **La retirada llega a los ingenieros solo después de que se combine la actualización del recibo.** El estado del repositorio de preparación es autoritativo de inmediato para las escrituras del lado del responsable. Los ingenieros lo conocen por los recibos de la rama predeterminada que traen.
- **El aislamiento en tiempo de ejecución se atestigua, no se demuestra.** Las pruebas demuestran que un clon de ingeniería no contiene ningún localizador del espacio de trabajo ni texto retenido. No demuestran que el agente de un ingeniero no pueda leer una carpeta accesible solo para el propietario. La atestación de aislamiento en tiempo de ejecución registra la afirmación de un administrador sobre el entorno real.

## Aceptación en GitHub real

Las pruebas con una API simulada cubren la lógica de cada punto siguiente. No pueden mostrar cómo cuenta GitHub las revisiones ni qué identidad creó la solicitud, así que esta ejecución es el paso de aceptación de la ruta privada. El responsable del plan solo la ejecuta después de autorizarla de forma explícita. Use una organización de prueba dedicada, una candidata ficticia, un único responsable humano, la App real y los conjuntos de reglas exportados. No elimine ningún recurso que cree la ejecución.

Ejecute estos pasos en orden y registre el resultado de cada uno en la tabla.

1. Instale el repositorio de herramientas, la App, el repositorio de preparación y el repositorio de ingeniería como se describe más arriba. Ejecute el doctor en vivo. Todos los componentes deben estar verificados.
2. Prepare una candidata ficticia, apruébela con `release.py approve --root . --github --apply` y confirme que la pull request de la solicitud la abrió la identidad de Actions, no el responsable.
3. Como responsable, apruebe la cabeza final. Haga push de otro commit y confirme que la aprobación se descarta por obsoleta. Vuelva a aprobar la nueva cabeza.
4. Confirme que `require_last_push_approval` está desactivado y que el responsable, que hizo push de la rama, puede aprobarla.
5. Confirme que `carrydown-staging-verifier` pasa solo después de la revisión autorizada de la cabeza final, y que falla antes.
6. Combine con un commit de combinación. Confirme que se produjo la activación: la solicitud está activa y `release.py export` la acepta.
7. Exporte, abra la pull request de ingeniería y confirme que `carrydown-release-verifier` pasa. Después cambie un byte de un archivo exportado y confirme que la comprobación falla.
8. Prepare una sustitución, apruébela y combínela, y confirme que la primera solicitud queda sustituida en un solo lote y que los recibos de ingeniería se actualizan.
9. Retire la solicitud activa. Confirme que la pull request que solo contiene el recibo pasa y que una publicación de contenido sigue rechazada.
10. Detenga el flujo de trabajo programado, espere más allá de `check_health_max_age_seconds` y confirme que el doctor informa del estado de los análisis como ausente. Vuelva a iniciarlo.

Tres hechos que debe prever antes de la ejecución:

- **Una segunda cuenta de GitHub.** Las pull requests de ingeniería de los pasos 7 a 9 necesitan una segunda cuenta, con acceso de escritura al repositorio de ingeniería, para aprobarlas y combinarlas. El conjunto de reglas de ingeniería exige una revisión aprobatoria, el responsable abre esas pull requests y GitHub no permite que una persona apruebe su propia pull request.
- **El conjunto de reglas de herramientas va al final.** Por el mismo motivo, en esta ejecución el conjunto de reglas que protege la rama predeterminada del repositorio de herramientas se crea al final del paso 5 de la organización, después de combinar el commit del verificador, la inscripción y las atestaciones, y no en el paso 1 de la organización. Con una sola persona, antes de eso no se podría aprobar una pull request revisada en el repositorio de herramientas. El estado final es el que describen los pasos de la organización.
- **Publique un tablero en la ejecución.** Una ejecución que no publica ningún tablero inscribe solo el destino `engineering`, así que incluya un destino de tablero para ejercitar todas las comprobaciones.

Registre los resultados en esta tabla.

| Punto | Registro |
| --- | --- |
| Fecha de la ejecución | |
| Plataforma y plan | |
| Identificadores de los repositorios (herramientas, ingeniería, preparación) | |
| Identificador y permisos de la App | |
| Identificadores de los conjuntos de reglas y la configuración que contienen | |
| Solicitud abierta por la identidad de Actions (paso 2) | |
| Aprobación del responsable y descarte de la revisión obsoleta (paso 3) | |
| Opción del último push desactivada (paso 4) | |
| Resultados de la comprobación de preparación (paso 5) | |
| Activación por la combinación (paso 6) | |
| Resultados de la comprobación de ingeniería (paso 7) | |
| Sustitución (paso 8) | |
| Retirada solo con el recibo (paso 9) | |
| Estado de los análisis y comportamiento del programador (paso 10) | |
| Resultados de las comprobaciones depurados (solo identificadores y códigos de motivo) | |

### Ejecutarla con el ejecutor

El repositorio incluye un ejecutor para esta sección: `tests/acceptance/live_github_run.py`. Cubre los siete pasos de configuración de la organización y los diez pasos de aceptación anteriores, en orden. Hace lo que puede hacer un programa, se detiene en lo que necesita una persona, comprueba cada resultado mediante `gh api` y agrega un registro por paso a un archivo. Necesita la herramienta de línea de comandos `gh`, con la sesión iniciada como propietario de la organización desechable. Nunca lee, muestra ni registra un token, nunca elimina un recurso y rechaza una organización a menos que pase `--throwaway`.

```bash
python3 tests/acceptance/live_github_run.py doctor --org NAME
python3 tests/acceptance/live_github_run.py plan
python3 tests/acceptance/live_github_run.py run --org NAME --throwaway --record run.jsonl --apply
python3 tests/acceptance/live_github_run.py render --record run.jsonl
```

`doctor` imprime qué condiciones previas están verificadas. `plan` enumera los 17 pasos y marca cuáles son automáticos y cuáles necesitan una persona. `run` sin `--apply` solo lee. Con `--apply` escribe en la organización desechable, y el responsable del plan lo autoriza antes de forma explícita. La ejecución se detiene en cada paso humano, imprime qué hacer y qué confirmar, espera a que usted pulse Intro y vuelve a comprobar el estado antes de continuar. Esos pasos son crear la App del verificador en un navegador, dar fe de las atestaciones, aprobar las pull requests de preparación como responsable, y aprobar y combinar las pull requests de ingeniería con una segunda cuenta, porque GitHub no permite que un autor apruebe su propia pull request. Una ejecución que se detiene se reanuda con el mismo comando, y `--from STEP` empieza en un paso concreto. `render` imprime la tabla anterior a partir de los registros, con las mismas filas en el mismo orden. Péguela en lugar de la tabla. Una fila sin registro lo indica.
