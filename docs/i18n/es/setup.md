# Instalar carrydown y comenzar su primer plan

## Qué le aporta esto y qué le pide

- **Lo que obtiene.** La página del plan en su navegador, una especificación por elemento de trabajo, los issues de GitHub y el tablero del proyecto, y la skill de los ingenieros. [El recorrido por el ejemplo](https://carriedcontext.dev/sample/) muestra cada uno.
- **Para quién es adecuado.** Proyectos nuevos y nuevas fases de bases de código existentes. Hoy no se admite convertir un tablero que ya está en marcha.
- **Lo que necesita, y cuándo.** Para empezar: un agente de programación y las herramientas del instalador de [la ruta corta](#la-ruta-corta). Para planificar en local no necesita un token de GitHub. Para publicar: un repositorio de GitHub en el que pueda escribir, permiso para crear issues y Projects, y un token. Un tablero que pertenece a su cuenta de usuario necesita un token clásico con los ámbitos `repo` y `project`. Usted guarda el token en un archivo de texto sin formato o lo pega en una solicitud de su propio terminal, nunca en el chat, como muestra [la sección del token](plan-owner-guide.md#el-token). Si algunos documentos son confidenciales, un administrador de su organización configura primero [la ruta privada](organization-setup.md).
- **El primer resultado útil.** Después de la entrevista, un borrador del plan cuyos elementos de trabajo citan sus secciones de origen, que usted revisa como una página en su navegador.
- **Lo que cuesta.** El uso del modelo de su agente de programación, que crece con sus documentos, sus elementos de trabajo y sus actualizaciones. Todavía no hay cifras medidas; [las preguntas frecuentes](https://carriedcontext.dev/faq/#cost) nombran los factores que influyen.
- **Si se detiene a medias.** Abra la misma carpeta del proyecto en una nueva sesión del agente y pregunte "What's next?" (¿qué sigue?). El agente le dice en qué punto está el proyecto. Una actualización sin terminar continúa con "Resume the project update." (reanude la actualización del proyecto), como muestra [reanudar una actualización del proyecto](recovery.md#reanudar-una-actualización-del-proyecto).

## La ruta corta

1. **Lo que necesita.** Un agente de programación compatible con Agent Skills, y Node.js 22.20 o posterior y Git para el instalador de una sola línea. Para comprobarlos a mano, los pasos para [macOS](#macos), [Windows](#windows) y [Linux](#linux) muestran el comando de cada uno. Si no puede instalar Node.js, use la [instalación manual](install-options.md#instalación-manual-sin-nodejs). No necesita instalar Python antes: la skill comprueba Python y Git al iniciarse y ofrece instalar Python después de que usted diga que sí. Para publicar necesita un repositorio de GitHub en el que pueda escribir, permiso para crear issues y Projects, y un token en el momento de publicar; para planificar en local no necesita nada de eso.
2. **Dónde escribe el instalador.** En su terminal, en la carpeta de su proyecto, una sola vez. [Abrir la carpeta de su proyecto](#abrir-la-carpeta-de-su-proyecto) muestra cómo. Elija las dos skills, su agente y el ámbito del proyecto, como muestra [instalar las dos skills](#instalar-las-dos-skills):

   ```bash
   npx skills add sct-will/carrydown
   ```

3. **Cómo sabe que funcionó.** El resumen del instalador nombra `carrydown-ground-truth` y `carrydown-plan-to-github`. Inicie una nueva sesión del agente en la misma carpeta y diga la frase del paso 4. El agente enumera sus archivos y después pregunta quién puede verlos, en una respuesta que empieza por `carrydown: interview, step 0 of 6`. Si ninguna respuesta lleva esa línea, el agente no ha cargado la skill: consulte [el agente no ve las skills](troubleshooting.md#el-agente-no-ve-las-skills).
4. **Qué decir para empezar.** En el chat del agente, diga esto y dé las rutas de sus documentos:

   > Set up a project plan from these documents.

   (Prepare un plan del proyecto a partir de estos documentos.)

5. **Qué tener preparado.** Las ubicaciones de sus documentos y las respuestas de [qué le pregunta el agente](plan-owner-guide.md#qué-le-pregunta-el-agente). Si algunos documentos son confidenciales, lea [quién puede ver sus documentos](#antes-de-agregar-documentos-quién-puede-verlos) antes de copiar nada en un proyecto.

## Definiciones útiles

- **Skill de agente.** Una carpeta de instrucciones que su agente de programación carga para hacer un tipo de trabajo. carrydown instala dos.
- **Node.js y npx.** Node.js es un programa gratuito que ejecuta JavaScript en su computadora, y `npx` es el comando que incluye para descargar y ejecutar el instalador de skills.
- **Verdad de referencia (ground truth).** Los documentos que el proyecto debe cumplir, como la arquitectura, los requisitos y las reglas de la empresa.
- **Línea de trabajo.** Un carril de trabajo del que es responsable un ingeniero, como el back end o el front end.
- **Hito y demostración.** Un hito es un grupo de trabajo que termina con una demostración, una reunión en la que los ingenieros muestran a las partes interesadas que esa parte funciona.
- **Elemento de trabajo.** La porción de trabajo más pequeña que un ingeniero puede terminar y mostrar, con una especificación cada uno.
- **Simulación (dry run).** Una vista previa de lo que haría un comando. No escribe nada, y el agente se la muestra antes de la ejecución real.

El [glosario](plan-owner-guide.md#glosario) contiene los demás términos.

## Los pasos en detalle

Siga los pasos siguientes, desde la preparación de la computadora hasta su primera conversación con carrydown. Incluyen la instalación y la verificación.

**Mi computadora está lista:** pase directamente a [abrir la carpeta de su proyecto](#abrir-la-carpeta-de-su-proyecto).

**Las skills ya están instaladas:** pase directamente a [quién puede ver sus documentos](#antes-de-agregar-documentos-quién-puede-verlos) y después a [comenzar su plan](#comenzar-su-plan).

[Python](#antes-de-nada-python) | [Elegir un agente](#elegir-un-agente-de-programación) | [Preparar su computadora](#preparar-su-computadora) | [Abrir un proyecto](#abrir-la-carpeta-de-su-proyecto) | [Instalar](#instalar-las-dos-skills) | [Comprobar](#comprobar-la-instalación) | [Quién puede ver sus documentos](#antes-de-agregar-documentos-quién-puede-verlos) | [Comenzar un plan](#comenzar-su-plan) | [Otras opciones](install-options.md) | [Configuración de la organización](organization-setup.md) | [Obtener ayuda](#cuando-algo-no-funciona)

## Antes de nada: Python

Los scripts de carrydown necesitan Python 3.9 o posterior. No tiene que instalarlo antes. Cuando inicia una skill, su agente comprueba si hay Python y, si falta o es demasiado antiguo, pregunta una vez: "Python is needed to run the carrydown scripts. Install it now?" (se necesita Python para ejecutar los scripts de carrydown. ¿Instalarlo ahora?). Diga que sí e instalará Python con el instalador oficial de su sistema, indicándole cada paso en el que debe hacer clic. Diga que no y se detendrá y le explicará qué no puede ejecutarse sin Python.

Si prefiere hacerlo usted mismo, o si su agente todavía no está configurado, siga el apartado de su sistema. Los enlaces llevan a python.org, el sitio oficial de Python.

### Python en macOS

1. **Abra Terminal.** Pulse Comando y Espacio a la vez, escriba `Terminal` y pulse Retorno.
2. **Compruebe si hay Python.** Escriba esto y pulse Retorno:

   ```bash
   python3 --version
   ```

   Si muestra `Python 3.9` o posterior, como `Python 3.12.4`, ya terminó. Si una ventana le ofrece herramientas para desarrolladores, un mensaje dice que no se encuentra el comando o la versión es anterior a la 3.9, continúe.
3. **Instálelo.** Si usa Homebrew, ejecute `brew install python`. Si no, [descargue el instalador oficial](https://www.python.org/ftp/python/3.15.2/python-3.15.2-macos11.pkg), haga doble clic en el archivo descargado, siga las indicaciones e introduzca la contraseña de la computadora cuando se la pida. La [página de descargas para macOS](https://www.python.org/downloads/macos/) siempre muestra la versión más reciente. Si el instalador no se abre, ejecute `xcode-select --install` y siga la ventana de Apple.
4. **Vuelva a comprobarlo en una ventana nueva.** Cierre Terminal, ábralo de nuevo y ejecute la comprobación del paso 2.

### Python en Windows

1. **Abra PowerShell.** Haga clic en el botón Inicio, escriba `PowerShell` y después haga clic en Windows PowerShell.
2. **Compruebe si hay Python.** Escriba esto y pulse Intro:

   ```powershell
   py -3 --version
   ```

   Si muestra `Python 3.9` o posterior, ya terminó. Si dice que no se encuentra el comando, abre Microsoft Store o muestra una versión anterior, continúe.
3. **Instálelo.** Windows 10 y 11 incluyen una herramienta llamada winget. Ejecute:

   ```powershell
   winget install --id Python.Python.3.12 -e --source winget
   ```

   Si winget no está disponible, [descargue el instalador oficial](https://www.python.org/ftp/python/3.15.2/python-3.15.2-amd64.exe) (en un procesador ARM, [use este](https://www.python.org/ftp/python/3.15.2/python-3.15.2-arm64.exe)), haga doble clic en él y marque la casilla "Add python.exe to PATH" en la primera pantalla antes de hacer clic en Install Now. Si su computadora bloquea el instalador, envíe la [página de descargas para Windows](https://www.python.org/downloads/windows/) a su administrador y pídale que instale Python 3.9 o posterior.
4. **Vuelva a comprobarlo en una ventana nueva.** Cierre PowerShell, ábralo de nuevo y ejecute la comprobación del paso 2.

### Python en Linux

Abra Terminal desde el menú de aplicaciones y ejecute `python3 --version`. Si falta o es anterior a la 3.9, instálelo con su gestor de paquetes, por ejemplo `sudo apt install python3` en Debian o Ubuntu, o `sudo dnf install python3` en Fedora, o pídaselo a su administrador. La [página de la versión](https://www.python.org/downloads/release/python-3152/) muestra todos los archivos oficiales.

Los comandos de esta documentación están escritos para macOS y Linux. En Windows, su agente usa la forma de Windows de cada comando a partir de su comprobación previa, así que usted nunca tiene que traducirlos.

## Elegir un agente de programación

Elija un agente de programación compatible con Agent Skills que pueda leer y editar los archivos del proyecto y ejecutar comandos. carrydown usa esas capacidades para redactar y comprobar el plan.

Si su equipo ya usa uno, empiece por ese. Si no, elija uno de esta lista de instalación y siga sus instrucciones oficiales de configuración. Instálelo e inicie sesión, y después continúe más abajo. Su cuenta, su suscripción y los permisos de su organización son independientes de carrydown.

| Agente | Instrucciones oficiales de configuración |
| --- | --- |
| Claude Code | [Instalar e iniciar sesión](https://code.claude.com/docs/en/quickstart) |
| GitHub Copilot | [Configurar el agente en su editor](https://code.visualstudio.com/docs/setup/copilot) |
| Cursor | [Primeros pasos](https://cursor.com/docs) |
| Codex | [Instalar e iniciar sesión](https://developers.openai.com/codex/quickstart) |
| Gemini CLI | [Instalar el agente](https://geminicli.com/docs/get-started/installation/) |
| IBM Bob | [Descargar y empezar](https://www.ibm.com/products/bob) |

El instalador admite [más agentes](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Use el modo de proyecto local del agente para este recorrido. Si su equipo usa un espacio de trabajo remoto, prepare ese espacio de trabajo en su lugar: los archivos, las herramientas y las skills deben estar disponibles donde se ejecuta el agente.

## Preparar su computadora

| Herramienta | Qué hace | Versión necesaria |
| --- | --- | --- |
| Node.js | Proporciona `npx`, que descarga y ejecuta el instalador de skills. | 22.20 o posterior. Para una instalación nueva, elija una versión de soporte a largo plazo (LTS) que siga teniendo soporte. |
| Python | Ejecuta los scripts de carrydown que crean y comprueban los archivos de planificación. | 3.9 o posterior. Para una instalación nueva, elija una versión actual de Python 3. |
| Git | Descarga las skills y registra los cambios en el plan. | Use una versión actual disponible para su sistema. |

Elija su sistema: [macOS](#macos), [Windows](#windows) o [Linux](#linux). Estas herramientas son gratuitas. Su agente de programación puede requerir una suscripción aparte. Para la [instalación manual sin Node.js](install-options.md#instalación-manual-sin-nodejs), omita Node.js y prepare Python y Git antes de abrir la carpeta de su proyecto.

Ejecute los comandos siguientes en su terminal, una línea cada vez. Si faltan comandos o hay errores de instalación, use la [ayuda para la instalación](troubleshooting.md#instalación).

### macOS

1. **Abra Terminal.** Pulse Comando y Espacio, escriba `Terminal` y pulse Retorno.
2. **Compruebe si hay Node.js.** Ejecute:

   ```bash
   node --version
   ```

   Confirme que Node.js es la versión 22.20 o posterior. Si falta el comando o la versión es demasiado antigua, abra la [página de descarga de Node.js](https://nodejs.org/en/download). Elija una versión LTS y el instalador para macOS (`.pkg`). Abra el archivo descargado y siga su instalador. Cierre Terminal, vuelva a abrirlo y ejecute de nuevo la comprobación.
3. **Compruebe si hay Python.** Siga [Python en macOS](#python-en-macos), más arriba.
4. **Compruebe si hay Git.** Ejecute:

   ```bash
   git --version
   ```

   Si macOS le ofrece las herramientas de línea de comandos para desarrolladores, haga clic en Instalar y espere a que terminen. Si Git sigue sin estar, ejecute:

   ```bash
   xcode-select --install
   ```

   Siga la ventana de instalación y después ejecute de nuevo la comprobación de Git. Consulte [las instrucciones de Git para macOS](https://git-scm.com/install/mac) si la instalación no se completa.

Cierre y vuelva a abrir su agente de programación después de instalar software, para que encuentre las herramientas nuevas. Continúe con [abrir la carpeta de su proyecto](#abrir-la-carpeta-de-su-proyecto).

### Windows

1. **Abra PowerShell.** Haga clic en Inicio, escriba `PowerShell` y abra Windows PowerShell o PowerShell. Escribirá los comandos siguientes en esa ventana.
2. **Compruebe si hay Node.js.** Ejecute:

   ```powershell
   node --version
   ```

   Busque la versión 22.20 o posterior, como `v24.0.0`. Si falta o es demasiado antigua, abra la [página de descarga de Node.js](https://nodejs.org/en/download). Elija una versión LTS y el instalador para Windows (`.msi`). Abra la descarga y siga su instalador. Cierre PowerShell, vuelva a abrirlo y compruébelo de nuevo.
3. **Compruebe si hay Python.** Siga [Python en Windows](#python-en-windows), más arriba.
4. **Compruebe si hay Git.** Ejecute:

   ```powershell
   git --version
   ```

   Si el comando no se reconoce, descargue y ejecute el instalador de [Git for Windows](https://git-scm.com/install/windows). Las opciones predeterminadas son adecuadas para este recorrido. Cierre PowerShell, vuelva a abrirlo y compruébelo de nuevo.

Cierre y vuelva a abrir su agente de programación después de instalar software, para que encuentre las herramientas nuevas. Continúe con [abrir la carpeta de su proyecto](#abrir-la-carpeta-de-su-proyecto).

### Linux

1. **Abra Terminal** desde el menú de aplicaciones.
2. **Compruebe las herramientas.** Ejecute cada comando por separado:

   ```bash
   node --version
   python3 --version
   git --version
   ```

   Necesita Node.js 22.20 o posterior, Python 3.9 o posterior y un resultado que empiece por `git version`. Omita la instalación de cualquier herramienta que ya cumpla el requisito.
3. **Instale Python o Git si faltan.** En Debian o Ubuntu, ejecute:

   ```bash
   sudo apt update
   sudo apt install python3 git
   ```

   En Fedora, use esto en su lugar:

   ```bash
   sudo dnf install python3 git
   ```

   Estos comandos requieren privilegios de administrador. Es posible que la contraseña no se vea al escribirla. En otras distribuciones, siga [la guía de Python para Unix](https://docs.python.org/3/using/unix.html) y [las instrucciones de Git para Linux](https://git-scm.com/install/linux).
4. **Instale Node.js si falta o es antiguo.** Abra la [página de descarga de Node.js](https://nodejs.org/en/download), seleccione Linux y una versión LTS, y siga las instrucciones de su método de instalación. Los paquetes de las distribuciones pueden ser más antiguos que lo que exige carrydown. Compruebe el resultado con `node --version`; si necesita ayuda para elegir un método, pida a su administrador de sistemas Node.js 22.20 o posterior con `npx` disponible.

Cierre y vuelva a abrir su terminal y su agente de programación después de instalar software, y ejecute de nuevo las comprobaciones. Continúe más abajo cuando las tres herramientas estén disponibles.

## Abrir la carpeta de su proyecto

Use un proyecto de software existente o cree una carpeta dedicada al plan.

1. **Elija una carpeta.** Para empezar desde cero, use el Finder en macOS, el Explorador de archivos en Windows o su gestor de archivos de Linux para crear una carpeta llamada `carrydown-plan` en Documentos. Si ya tiene un proyecto, use esa carpeta en su lugar.

   **Si planifica en una carpeta nueva,** más adelante la publicación necesitará un repositorio de GitHub. Antes de decir "Put the plan on GitHub." (ponga el plan en GitHub), haga usted mismo tres cosas. Cree el repositorio en GitHub si todavía no existe. Agréguelo como remoto `origin` de la carpeta, con la rama que contendrá los archivos de planificación activa. Asegúrese de que git puede llegar a él desde esta computadora, mediante su asistente de credenciales, una clave o el inicio de sesión único de su organización. El agente no hace ninguna de estas cosas. Cuando git no puede llegar al repositorio, el agente se detiene y le pide que configure el acceso de git. Cuando git ya puede llegar, el agente pregunta antes de hacer commit y push de los archivos publicados. Para planificar en local no necesita nada de esto.
2. **Ábrala en su agente de programación.** Use el control Abrir carpeta o Abrir proyecto de la aplicación. Si su agente se ejecuta en un terminal, abra un terminal en la carpeta e inicie el agente según sus instrucciones de configuración.
3. **Abra un terminal en esa carpeta.** Si su aplicación tiene un menú Terminal, abra allí un terminal nuevo. Si no, abra el terminal de su sistema, escriba `cd` seguido de un espacio y arrastre la carpeta del proyecto al terminal. Conserve la ruta insertada y sus comillas, y pulse Intro. Si no puede arrastrar, copie la ruta completa de la carpeta desde su gestor de archivos y péguela después de `cd `, con comillas alrededor de la ruta.
4. **Compruebe la ubicación.** En macOS o Linux, ejecute:

   ```bash
   pwd
   ```

   En Windows PowerShell, ejecute:

   ```powershell
   Get-Location
   ```

   La ruta que se muestra debe terminar con el nombre de la carpeta de su proyecto. Si apunta a otro lugar, vuelva al paso 3 antes de instalar.

Ejecute los demás comandos de terminal desde esta carpeta. Si su agente de programación ocupa el terminal, use para la instalación un segundo terminal abierto en la misma carpeta.

## Instalar las dos skills

Ejecute esto desde la carpeta de su proyecto:

```bash
npx skills add sct-will/carrydown
```

El instalador descarga las skills en su proyecto. La instalación requiere conexión a internet, pero no un token de GitHub.

Las opciones pueden variar según la versión del instalador. Use estas respuestas cuando aparezcan:

| Si el instalador pregunta por | Elija |
| --- | --- |
| Descargar o ejecutar el paquete `skills` | Confirme para continuar. |
| Qué skills instalar | Las dos, `carrydown-ground-truth` y `carrydown-plan-to-github`. |
| Qué agente usar | El agente de programación que abrió para este proyecto. |
| Ámbito de la instalación | **Project**, para que las skills se instalen en esta carpeta. |
| Método de instalación | **Symlink**, la opción predeterminada recomendada. Crea enlaces a una sola copia de cada skill. Si su computadora no permite enlaces, elija **Copy** en su lugar. |
| Confirmar la instalación | Revise las skills, el agente y el ámbito del proyecto seleccionados, y después confirme. |

Use las teclas de flecha para moverse por los menús del terminal. En una lista de selección múltiple, la barra espaciadora suele seleccionar o quitar una opción, e Intro continúa. Siga las indicaciones de teclas que muestre su instalador.

Espere hasta que el instalador informe de que terminó y el terminal esté listo para otro comando. Debería ver los nombres de las dos skills en su resumen de instalación. También pueden aparecer resultados de análisis de seguridad; la [guía de seguridad](security.md#qué-muestra-skillssh) opcional los explica.

No hay una tercera skill que instalar. La primera skill, `carrydown-ground-truth`, cubre la planificación inicial y las actualizaciones posteriores, y la segunda, `carrydown-plan-to-github`, publica. La skill de los ingenieros generada se instala por separado.

Para cambiar más adelante las skills instaladas, vuelva a ejecutar el instalador.

Si su agente no aparece en el selector, use su [comando de instalación completo](install-options.md#elegir-dónde-instalar). Después continúe con la comprobación de la instalación.

## Comprobar la instalación

Desde la misma carpeta del proyecto, ejecute:

```bash
npx skills list
```

Busque `carrydown-ground-truth` y `carrydown-plan-to-github`. También pueden aparecer otras skills. Una instalación personal usa esta comprobación en su lugar:

```bash
npx skills list --global
```

La lista confirma los archivos instalados. Para que el agente los cargue, cierre y vuelva a abrir la aplicación, o termine la sesión actual del agente e inicie una nueva. Abra la misma carpeta del proyecto. Si el agente sigue sin poder usar alguna de las skills, siga [el agente no ve las skills](troubleshooting.md#el-agente-no-ve-las-skills).

## Antes de agregar documentos: quién puede verlos

Antes de renderizar o copiar nada, el agente le hace una pregunta:

> Can everyone who can read this repository see all of these documents and your staffing notes?

(¿Todas las personas que pueden leer este repositorio pueden ver todos estos documentos y sus notas de personal?)

Con cualquiera de las dos respuestas se mantienen dos límites. Lo que llega al repositorio de ingeniería es lo que usted aprueba en la versión. Su agente de programación lee sus documentos en su sesión, con su tratamiento de datos habitual, tanto para la planificación como para las actualizaciones.

**Si puede responder que sí, ha terminado con esta sección.** Es el caso de la mayoría de los equipos. Trabaja como antes: el agente redacta en el repositorio, usted mantiene los documentos donde están o en una carpeta `docs/source/` ignorada, y solo cambian estas cosas. Sus notas de personal van a un archivo privado en su máquina en lugar de al plan. Los originales son opcionales en el proyecto. Cuando pone el plan en GitHub, aprueba una breve vista previa de lo que se compartirá, en la misma solicitud que la pregunta de GitHub que ya responde. No se requiere nada más, y puede omitir la [configuración de la organización](organization-setup.md), que es solo para la ruta privada.

Si quiere una copia local de los documentos con la respuesta sí, use `docs/source/` y agregue `docs/source/` a `.gitignore` antes de copiar nada en ella. El agente agrega esa línea cuando crea la estructura del plan, pero no antes. Lea [las preguntas de seguridad para empresas](enterprise-security.md) si no está seguro de qué protege carrydown.

<details>
<summary>Si algunos documentos son confidenciales, responda que no y lea esto</summary>

Todas las personas que pueden leer el repositorio de su proyecto pueden leer lo que usted confirma en él. Cuando algunos documentos no son para ellas, responda que no. Entonces:

| | Sí | No |
| --- | --- | --- |
| Dónde se redacta | En el repositorio, como antes. | En un espacio de trabajo privado en su máquina, también para los documentos que usted considera que se pueden compartir. No se redacta nada en el repositorio antes de la aprobación. |
| Qué llega al repositorio | Renderizaciones, el plan, las especificaciones, los contextos aprobados y un recibo. Nunca las notas de personal. | Solo los resultados que usted aprueba después de una vista previa, exportados en una rama nueva. |
| Lo que necesita | Las dos skills. | Una organización que haya instalado los componentes de [configuración de la organización para la redacción privada](organization-setup.md), y un repositorio de preparación (staging) privado para su proyecto. |

Lo que esto significa en la práctica:

- **Mantenga los documentos confidenciales donde están.** Dé al agente sus rutas en el sistema que su organización ya usa. No copie un documento confidencial en la carpeta del proyecto. Las comprobaciones pasan en un clon limpio sin originales.
- **El personal se mantiene privado con las dos respuestas.** Los nombres, los usuarios de GitHub, las habilidades, las preferencias, los días libres, la dedicación y las fechas de inicio van a `people.yaml` en el espacio de trabajo privado, nunca al plan ni a ningún archivo del proyecto. La tabla de carga y las comprobaciones de fechas se ejecutan en su máquina.
- **Una regla de exclusión no borra el historial.** Si alguna vez se confirmó un archivo confidencial en el repositorio, sigue en su historial. `release.py inventory` enumera los originales, las renderizaciones y los campos de personal rastreados, y si aparecen en el historial. carrydown no puede reescribir el historial. Se aplica [la guía de GitHub para eliminar datos sensibles](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
- **El contexto aprobado lo pueden leer todas las personas que pueden leer el repositorio.** La versión 1 no puede ocultar una sección a un compañero que tiene acceso al repositorio. El material que algunos de esos lectores no deben ver necesita un modo de entrega que está previsto y que todavía no está disponible. Consulte [modos de entrega](delivery-modes.md).
- **Responda una sola vez.** El agente registra su respuesta para cada documento y la muestra en dos líneas, junto con el lugar donde se hará la redacción. Solo puede cambiarla si vuelve a ejecutar el paso 0.

</details>

## Comenzar su plan

1. Reúna las ubicaciones de los archivos que el proyecto debe cumplir: arquitectura, requisitos, reglas de gobernanza, estándares de desarrollo y contexto de la empresa, según sea necesario. Word, Markdown y el texto sin formato en UTF-8 se renderizan directamente. El agente puede examinar archivos PDF legibles, PNG y otros archivos, y crear renderizaciones revisadas en Markdown. Exporte antes a `.docx` los archivos de Word antiguos. Puede incluir más de un archivo. No necesita crear una carpeta ni copiar nada en el proyecto. Si aún no lo ha hecho, lea primero [quién puede ver sus documentos](#antes-de-agregar-documentos-quién-puede-verlos).
2. En el chat del agente, diga:

   > Set up a project plan from these documents.

   Dé las rutas de los archivos que se deben usar. Un solo archivo es suficiente.
3. El agente hace un inventario de los archivos e informa de cómo se procesará cada uno. Identifica los archivos ilegibles y continúa con las fuentes legibles. Solo se detiene cuando no puede procesar ninguna parte de la verdad de referencia prevista. Informa de un archivo que ya está dentro de la carpeta del proyecto. No considera seguro ese archivo y no lo elimina. También comprueba la configuración y pide su aprobación si hay que inicializar Git. La inicialización es local y no sube el proyecto.
4. La respuesta que hace la pregunta empieza por `carrydown: interview, step 0 of 6`; antes pueden llegar un informe de inventario o una pregunta sobre Git. Después de su respuesta, el agente crea el espacio de trabajo privado en su máquina con permisos solo para el propietario y le dice dónde se hará la redacción. Con la respuesta no, también muestra los comandos que crean el repositorio de preparación privado. No los ejecuta.
5. La entrevista continúa. Las respuestas identifican el paso actual como `carrydown: interview, step N of 6`. Las fechas, el tamaño del equipo y otras restricciones pueden quedar sin decidir; el agente propone supuestos para que los revise. Los datos de personal que dé en el paso 2 se guardan en el espacio de trabajo privado.
   Las habilidades y las preferencias de trabajo son opcionales. Apórtelas solo cuando quiera que influyan en las líneas de trabajo y las asignaciones propuestas. Un contexto de personal que falta o no es claro no detiene la planificación.

**Está listo cuando el agente comienza la entrevista.**

**Siguiente paso:** [Revisar y publicar su plan](plan-owner-guide.md). Esa guía le ayuda a responder a la entrevista, revisar los borradores y llevar el plan aprobado a GitHub. También explica qué decir [cuando el proyecto cambia](plan-owner-guide.md#cuando-el-proyecto-cambia). Para planificar en local no necesita un token de GitHub. Cuando esté listo para publicar, su [sección del token](plan-owner-guide.md#el-token) enumera los permisos exactos de repositorio y de proyecto para los tableros que pertenecen a una organización y a un usuario.

## Otras opciones de instalación

Para instalar en todos sus proyectos, nombrar su agente en el comando o instalar sin Node.js, lea [otras opciones de instalación](install-options.md).

## Configuración de la organización para la redacción privada

Solo para la ruta privada, cuando algunos documentos no son para todas las personas que pueden leer el repositorio: su administrador sigue [configuración de la organización para la redacción privada](organization-setup.md). La ruta privada necesita componentes compartidos que un administrador de la organización instala una vez: un repositorio de herramientas con el verificador independiente, un repositorio de preparación privado para cada proyecto y una GitHub App que informa de dos comprobaciones obligatorias. Después, el agente ejecuta una comprobación que indica qué componentes están verificados. Sin la parte de la organización, la ruta privada no está disponible, y carrydown lo dice antes de subir nada.

## Cuando algo no funciona

La [guía de solución de problemas](troubleshooting.md#instalación) trata un comando de instalación que falta o está bloqueado, la falta de Python o Git, un agente que no ve las skills y qué pedir a su organización.
