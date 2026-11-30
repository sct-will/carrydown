# Solución de problemas

Esta página reúne los problemas que puede encontrar al instalar, planificar, publicar y actualizar, cada uno con su causa y su solución. Para preguntas sobre el método, lea las [preguntas frecuentes del desarrollo con contexto transmitido (carried-context development)](https://carriedcontext.dev/faq/).

## Instalación

### El comando de instalación falta o está bloqueado

**`npx: command not found` o `npx` no se reconoce.** Instale Node.js con [las instrucciones para su sistema](setup.md#preparar-su-computadora), luego cierre y vuelva a abrir la terminal y el agente. Compruebe:

```bash
node --version
npx --version
```

Ambos deben mostrar números de versión. Si Node.js funciona pero `npx` no, repare o reinstale Node.js con sus herramientas de paquetes incluidas.

**PowerShell indica que `npx.ps1` no puede ejecutarse porque los scripts están deshabilitados.** Use este comando en su lugar:

```powershell
npx.cmd skills add sct-will/carrydown
```

Para comprobar la instalación, ejecute:

```powershell
npx.cmd skills list
```

Así se usa el lanzador de comandos de Windows sin cambiar su directiva de ejecución.

**El instalador no puede descargar las skills.** Compruebe su conexión a internet. En una computadora administrada, pregunte a su equipo de soporte si se permiten las descargas desde el registro de paquetes de Node y desde GitHub. Copie el mensaje de error cuando pida ayuda.

### Falta algo en esta computadora

carrydown necesita un agente de programación, Node.js para el instalador, Python 3.9 o posterior para los scripts y Git. Usted usa una terminal para instalar y comprobar las skills. Después de la instalación, trabaja en el chat de su agente.

Lo primero que hace cada skill es comprobar que existe Python 3.9 o posterior. Si falta Python, pregunta una vez si debe instalarlo, y lo instala desde la fuente oficial después de que usted diga que sí. Node.js y Git los sigue instalando usted. Los [pasos para preparar la computadora](setup.md#preparar-su-computadora) indican las versiones y las comprobaciones. Si prefiere instalar Python usted mismo, [siga los pasos de su sistema](setup.md#antes-de-nada-python). La [guía de instalación](setup.md#instalar-las-dos-skills) explica dónde escribir los comandos y qué seleccionar. Si no puede usar Node.js, tiene disponible la [instalación manual](install-options.md#instalación-manual-sin-nodejs).

### Falta Python o Git

**El agente no encuentra Python.** En macOS o Linux, compruebe:

```bash
python3 --version
```

En Windows, compruebe:

```powershell
python --version
```

Si lo instaló hace poco, cierre y vuelva a abrir el agente. Si la comprobación sigue fallando, vuelva a [los pasos de preparación de su sistema](setup.md#antes-de-nada-python). Indique al agente qué comando funcionó para que lo use con los scripts.

**`git` no se reconoce o no se encuentra.** Siga [los pasos de instalación de Git para su sistema](setup.md#preparar-su-computadora) y luego vuelva a abrir la terminal y el agente.

**La carpeta no es un repositorio Git.** Esto es distinto de que falte Git. Pida al agente que inicialice Git en la carpeta de su proyecto. Revise la carpeta que indique y luego apruebe. Puede redactar un plan en local antes de conectar un repositorio de GitHub.

### El agente no ve las skills

Compruebe lo siguiente en este orden:

1. Abra la misma carpeta de proyecto donde instaló las skills. Una instalación de proyecto está disponible en esa carpeta.
2. Siga [comprobar la instalación](setup.md#comprobar-la-instalación) para el alcance que eligió. Deben aparecer los nombres de ambas skills. Para una instalación manual, revise las carpetas copiadas que indica la [instalación manual](install-options.md#instalación-manual-sin-nodejs).
3. Termine la sesión del agente e inicie una nueva, o cierre y vuelva a abrir la aplicación. Active Agent Skills en su configuración si el agente lo requiere.
4. En el chat, diga:

   > Use the carrydown-ground-truth skill. Set up a project plan from these documents.

   (Use la skill carrydown-ground-truth. Prepare un plan de proyecto a partir de estos documentos.)

5. Si las skills siguen sin aparecer, use el comando completo para su agente de la [lista de comandos por agente](install-options.md#elegir-dónde-instalar) y repita la comprobación. Si el instalador informa un error de permisos al crear un enlace simbólico, elija **Copy** o use la vía de instalación manual.

### Necesita ayuda de su organización

Si no puede instalar software, envíe esta solicitud a su equipo de soporte:

> Necesito ejecutar las skills de planificación de carrydown en una carpeta de proyecto local. Por favor, ayúdenme a configurar un agente de programación aprobado con acceso a archivos y comandos, Node.js 22.20 o posterior con npx, una versión actual de Python 3 y Git. El instalador necesita acceso al registro de paquetes de Node y a GitHub. Más adelante, cuando publique el plan revisado, necesitaré permisos sobre el repositorio y el tablero del proyecto.

### Un agente de programación alojado no puede actualizar la comprobación de los ingenieros

Los agentes de programación alojados pueden leer los contextos aprobados desde el repositorio, así que no necesitan un espacio de trabajo local. La comprobación de los ingenieros se actualiza con un `git fetch` de la rama predeterminada, y que un entorno alojado lo permita depende del proveedor. Si el fetch falla, la comprobación aplica la regla de gracia sin conexión o se detiene.

Las pruebas de carrydown no se ejecutan dentro de un agente alojado, así que confirme cómo se comporta el fetch en el suyo.

### Quiero quitar carrydown

El instalador puso las carpetas de las skills en su proyecto. Ejecute `npx skills remove` o elimine las carpetas de las skills. Los archivos bajo `docs/` de su proyecto son suyos.

## La prueba con el ejemplo

[La prueba del recorrido por el ejemplo](https://carriedcontext.dev/sample/#run) ejecuta la skill de los ingenieros del ejemplo público sobre WI-03 y se detiene en un plan. Necesita Git, Python 3.9 o posterior, un agente de programación que lea archivos y ejecute comandos, y acceso a la red para la primera comprobación. No necesita Node.js, ni una cuenta de GitHub, ni un token.

### La clonación falla

Ejecute `git --version`. Si no muestra ninguna versión, siga [Falta Python o Git](#falta-python-o-git). Si la muestra, revise la conexión de red: la clonación descarga desde GitHub, y en una computadora administrada su equipo de soporte puede decirle si GitHub es accesible. Si la carpeta `carrydown-sample` ya existe, clone en una carpeta nueva y vacía.

### El agente no encuentra o no sigue el archivo de la skill

Abra en el agente la propia carpeta `carrydown-sample` como carpeta de trabajo, no la carpeta que la contiene. Luego pida al agente que lea `docs/dev/skills/expense-approvals-dev/SKILL.md` y lo siga, y repita la frase de la prueba. Si el agente empieza a escribir código, deténgalo y repita el final de la frase: detenerse antes de cualquier implementación.

### La comprobación muestra un error

El primer comando de la skill es su comprobación, `check_context.py WI-03`, en la carpeta `scripts/` de la skill. Cuando la supera, muestra `carrydown: approved context for WI-03 is ready`. Si no, muestra un mensaje que empieza por `carrydown:`, una segunda línea que explica el motivo, y se detiene con uno de estos códigos de salida:

- **10, no hay contexto aprobado.** El clon no tiene contexto aprobado para ese identificador. Compruebe que el identificador es WI-03 y vuelva a clonar en una carpeta nueva.
- **11, el contexto aprobado está desactualizado.** Una versión más reciente lo sustituyó, se retiró o caducó, o la comprobación no pudo hacer fetch de la rama predeterminada y no tiene una actualización anterior en la que apoyarse. En una primera ejecución, la causa suele ser la red: revise la conexión y vuelva a ejecutar la comprobación.
- **12, una obligación no está en el contexto aprobado.** La especificación cita una sección que su contexto aprobado no contiene, así que cambió un archivo del clon. Vuelva a clonar. No busque el documento fuente.
- **13, un destino restringido.** El elemento de trabajo está marcado para un destino que este proyecto no publica. El ejemplo no tiene ninguno, así que vuelva a clonar e informe de un error si persiste.
- **14, la especificación no coincide con su versión.** La especificación difiere de su texto aprobado, o git no puede mostrar el texto aprobado. Deshaga sus cambios en ella, que `git status` enumera, o vuelva a clonar.
- **15, entradas de más de una versión.** Los archivos aprobados del clon proceden de versiones distintas. Haga pull de la rama predeterminada o vuelva a clonar.

Una línea `warning: freshness not confirmed; within offline grace` significa que las entradas pasaron la comprobación pero no se pudo contactar con GitHub. La prueba puede continuar. Si ninguna línea empieza por `carrydown:`, falta Python, es anterior a la 3.9 o no se encontró el comando. La nota de comprobación previa de la skill, `references/preflight.md` en la carpeta de la skill, comprueba Python y pregunta antes de instalar nada. [Falta Python o Git](#falta-python-o-git) tiene las comprobaciones manuales.

### Instalar la skill de los ingenieros en su lugar

En lugar de pedir al agente que lea el archivo de la skill, puede instalar la skill con el instalador de skills. Esta vía necesita Node.js 22.20 o posterior, como indica [preparar su computadora](setup.md#preparar-su-computadora). Desde la carpeta `carrydown-sample`, ejecute:

```bash
npx skills add https://github.com/sct-will/carrydown-sample/tree/main/docs/dev/skills/expense-approvals-dev --agent <your agent>
```

Sustituya `<your agent>` por el valor de su agente en la [lista de comandos por agente](install-options.md#elegir-dónde-instalar): la palabra que sigue a `--agent` en su comando. Inicie una nueva sesión del agente en la misma carpeta y diga la frase de la prueba.

## Planificación

### Mi agente no elige la skill correcta

Nombre la skill en su primera frase. Es un recurso alternativo, no la frase principal:

> "Use carrydown-ground-truth to update this existing project."

(Use carrydown-ground-truth para actualizar este proyecto existente.)

Para un plan nuevo, diga "Use the carrydown-ground-truth skill." Para publicar, diga "Use the carrydown-plan-to-github skill."

### Mi documento es un archivo de Word sin números de sección

El agente puede renderizarlo, pero las secciones numeradas facilitan mantener las citas. Pida al agente que proponga una numeración en el documento fuente y revísela antes de planificar.

### Mi fuente es un PDF, una imagen o texto sin formato

Word, Markdown y el texto sin formato en UTF-8 se renderizan directamente. El agente puede examinar archivos PDF legibles, imágenes y otros archivos, y crear una renderización en Markdown con secciones numeradas y procedencia.

Entregue al agente los archivos donde los guarda, o mantenga una copia local en una carpeta `docs/source/` ignorada. Revise las reglas extraídas, las tablas y el significado de los diagramas antes de planificar. Si un archivo no puede leerse de forma fiable, el agente registra el límite de cobertura y continúa con las fuentes legibles. Solo se detiene cuando no puede procesar ninguna parte de la verdad de referencia prevista.

## Publicación y actualización

### No sé qué permisos de token de GitHub solicitar

Para planificar en local no hace falta ningún token. Publicar issues y un tablero del proyecto requiere un token de acceso personal de GitHub. Los permisos dependen de a quién pertenece el tablero:

| Propietario del tablero | Token | Acceso necesario |
| --- | --- | --- |
| Organización | Token detallado (fine-grained) limitado al repositorio | Permisos de repositorio **Issues: read and write** y **Metadata: read**; permiso de organización **Projects: read and write** |
| Su cuenta de usuario | Token clásico | Ámbitos `repo` y `project` |

Por ahora, GitHub no permite que los tokens detallados accedan a proyectos de cuentas de usuario. El token no puede darle un acceso que su cuenta de GitHub no tenga ya, y una organización puede exigir la aprobación de un administrador. Siga [la guía del token](plan-owner-guide.md#el-token) para crearlo, comprobarlo, guardarlo y revocarlo sin ponerlo en el repositorio ni en el chat.

### Necesito estar seguro de que un documento nunca llegue al repositorio del proyecto

Un documento llega al repositorio del proyecto solo si usted indica que todas las personas que pueden leer el repositorio pueden verlo. El proyecto contiene los resultados que usted aprobó, nunca un original restringido ni su renderización completa. Los originales son opcionales en el proyecto incluso cuando un documento es público, y las comprobaciones pasan en un clon limpio sin ellos.

Responda que no a la primera pregunta del agente para ese documento y déjelo donde está. Una regla de exclusión mantiene los archivos nuevos fuera de git, pero no borra un archivo que ya contiene un commit anterior. El comando de inventario, `release.py inventory`, enumera lo que un proyecto heredado tiene bajo control de versiones y si está en el historial. carrydown no puede reescribir el historial. Consulte [quién puede ver sus documentos](setup.md#antes-de-agregar-documentos-quién-puede-verlos) y la [guía de seguridad](security.md) para conocer el modelo.

### Hay que recuperar un documento ya publicado

El texto ya entregado, en un clon, un fork, un issue, una copia guardada o la transcripción de un agente, no puede recuperarse. La revocación inmediata no es una promesa de la entrega integrada.

Pida al agente que retire la versión e indique un motivo, como se explica en [volver a aprobar o retirar una versión](plan-owner-guide.md#volver-a-aprobar-o-retirar-una-versión). Una retirada detiene las publicaciones posteriores e indica a la comprobación de los ingenieros que se detenga en la siguiente actualización. No elimina nada.

### El tablero necesita ajustes manuales y la hoja de ruta muestra pausas

La interfaz de programación de aplicaciones (API) de GitHub no puede configurar todos los ajustes del tablero. Después de crear el tablero, el agente le da una lista. Incluye ajustes de vista como la agrupación, la ordenación y las fechas de la hoja de ruta, además de flujos de trabajo. Termine esos ajustes en GitHub como parte de [los pasos de publicación](plan-owner-guide.md#el-paso-de-github).

Entre dos iteraciones con un hueco en las fechas, GitHub muestra una pausa. Los scripts dejan los huecos de su lista `breaks`, así que las pausas de la hoja de ruta son esperables.

### Una decisión registrada por un ingeniero y un cambio en una fuente no concuerdan

Cuando la decisión del ingeniero y la fuente revisada encajan, la actualización conserva ambas y la revisión explica el resultado. Cuando están en conflicto, la revisión muestra ambos lados y decide el responsable del plan. El agente no sobrescribe la corrección de un ingeniero para simplificar una especificación regenerada.

Resuelva el conflicto en la revisión. Una decisión registrada no cambia una obligación por sí sola. Una actualización publicada sí.

### Una actualización se detuvo a mitad de camino

El agente guardó una propuesta o inició una publicación que no terminó. Un fallo no autoriza un reinicio, una aprobación forzada, un reintento a ciegas ni la eliminación del trabajo humano.

Diga "Resume the project update." (Reanude la actualización del proyecto). El agente encuentra la propuesta guardada o la publicación inacabada y continúa desde lo que está verificado. Consulte [reanudar una actualización del proyecto](recovery.md#reanudar-una-actualización-del-proyecto).

### No estoy seguro de que el proyecto esté al día

"Al día" significa que, para las fuentes que el agente pudo observar, cada cambio tiene una resolución registrada, usted aprobó la actualización y cada paso de publicación necesario está verificado. No significa que el agente viera fuentes que no se le entregaron, que no se pasara por alto ningún impacto ni que todos los ingenieros hayan recibido la actualización.

Pregunte al agente. Mientras un paso de publicación esté pendiente, se lo dirá.

### El plan debe cambiar cuando los issues ya existen

Puede cambiar el plan cuando los issues ya existen. El cuerpo de los issues existentes solo se actualiza cuando se solicita, y los scripts nunca eliminan issues.

Revise primero los cambios locales y luego obtenga una vista previa de las actualizaciones en GitHub. Una fuente modificada o la corrección de un ingeniero siguen el mismo camino: diga qué cambió, revise la propuesta de actualización y apruébela. Siga [actualizar el plan](plan-owner-guide.md#actualizar-el-plan).

### Encontré un error o un problema de seguridad

Los errores se informan en público. Los problemas de seguridad se informan en privado.

Informe de un error con [el formulario de informe de errores](https://github.com/sct-will/carrydown/issues/new?template=bug_report.yml) del repositorio de carrydown. No incluya ningún token, contraseña ni texto de documentos privados.

Informe de un problema de seguridad en privado. No abra un issue público para ello. Use el informe privado de vulnerabilidades de GitHub mediante [el formulario de informe privado](https://github.com/sct-will/carrydown/security/advisories/new) del repositorio de carrydown. Solo el mantenedor puede leer lo que envíe. [SECURITY.md](../../../SECURITY.md) indica qué incluir en el informe y cuándo esperar una respuesta.
