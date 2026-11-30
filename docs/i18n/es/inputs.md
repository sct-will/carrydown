# Lista de comprobación de entradas

Esta lista de comprobación opcional le ayuda a prepararse para la entrevista de planificación. La skill de la verdad de referencia (ground truth) le pide estas entradas durante la entrevista. Puede prepararlas antes o responder a medida que se las pregunta. Use los valores predeterminados o marque los detalles sin decidir como "decide later" (decidir más tarde).

## Tres entradas

0. **Quién puede ver los documentos.** Obligatoria, y se pregunta primero. Una sola pregunta: "Can everyone who can read this repository see all of these documents and your staffing notes?" (¿todas las personas que pueden leer este repositorio pueden ver todos estos documentos y sus notas de personal?). Consulte la [sección 0](#0-quién-puede-ver-los-documentos) más abajo.
1. **La verdad de referencia.** Obligatoria. Mantenga uno o varios archivos fuente donde los guarda ahora y dé al agente sus rutas. No necesita copiarlos en el proyecto. Word, Markdown y el texto sin formato se renderizan directamente. El agente puede examinar archivos PDF legibles, imágenes y otros archivos, y crear renderizaciones revisadas en Markdown. Informa de los archivos ilegibles y continúa cuando puede procesar al menos una de las fuentes previstas.
2. **Las restricciones de su proyecto.** Opcionales, en cualquier combinación: las personas, cada una con una línea de trabajo, un porcentaje de dedicación, una fecha de inicio y días libres, y el objetivo, una fecha o un número de semanas laborables, además de las pausas como intervalos de fechas. También puede dar las habilidades y las preferencias de trabajo de los ingenieros. El agente hace una sola pregunta: "What constraints do you have? The people, the target date or weeks, both, or neither for now." (¿qué restricciones tiene? Las personas, la fecha objetivo o las semanas, ambas cosas, o ninguna por ahora).

El porcentaje de dedicación es la parte del tiempo de trabajo de una persona que se dedica a este plan. El agente supone el 100 por ciento para todos y le pide una vez que lo confirme: "I will assume everyone is allocated full time to this plan. Is that right, or should any of them be lower?" (supondré que todos se dedican a tiempo completo a este plan. ¿Es correcto, o alguno debería tener menos?). Si alguien trabaja en el plan tres días de cada cinco, diga 60.

La regla: dé las dos cosas y el plan se ajusta a ellas. Dé una y el agente deduce la otra. No dé ninguna y propone un valor predeterminado y pregunta. Hay cuatro modos.

- **Fit (ajustar).** Se dan las personas y el objetivo. El plan se ajusta a ellos, y el verificador señala los excesos de capacidad y los objetivos incumplidos.
- **Derive the date (derivar la fecha).** Se dan las personas, sin objetivo. La fecha de fin del plan es el final de la ruta crítica. Se escribe en `plan.yaml` como `target: {date: ..., derived: true}`.
- **Derive the capacity (derivar la capacidad).** Se da el objetivo, sin personas. El agente propone líneas de trabajo y un número de personas al 100 por ciento que cumple la fecha, como entradas de `people` con `derived: true` y nombres provisionales como "Engineer 1". Sustitúyalos por personas reales.
- **Neither given (no se da ninguno).** Ni personas ni objetivo. El agente propone un equipo predeterminado de dos líneas de trabajo, "Engineer 1" y "Engineer 2" al 100 por ciento, y una fecha derivada, marca ambos como derivados y le pide que los confirme o que dé restricciones reales.

En [derive-the-date.md](derive-the-date.md) hay un ejemplo práctico de Derive the date, obtenido al ejecutar el verificador sobre el ejemplo sin su fecha objetivo.

Cada elemento de trabajo recibe un tamaño, escrito como una palabra y un número de días, por ejemplo "Small, about 2 days" (pequeño, unos 2 días) o "Medium, about 3 days" (mediano, unos 3 días). El agente propone los tamaños. El verificador lee el número que sigue a "about" para la tabla de carga, así que mantenga esa forma si edita `plan.yaml` usted mismo.

En su `plan.yaml` de trabajo, las entradas aparecen bajo `sources`, en orden de precedencia. Cada entrada registra un identificador, un nombre visible, el archivo original, la ruta renderizada, la versión, el estado, el límite de cobertura, el uso y la clasificación (`repo-readers`, `restricted` o `public`), con los resúmenes criptográficos del original y de la renderización. El plan que se publica y se confirma en el repositorio conserva solo el identificador, el nombre y la versión de cada fuente, de modo que un clon limpio no necesita ni el original ni la renderización. `project.ground_truth` es opcional y se conserva solo para herramientas antiguas. Los elementos de trabajo usan `source_refs` para citar secciones de una o varias fuentes. Las líneas de trabajo y los elementos especializados pueden registrar `skill_needs`. El bloque opcional `target` contiene `date` o `weeks`, junto a la lista `breaks`.

La lista `people` de `plan.yaml` contiene un identificador y una línea de trabajo por persona, y nada más. Todo lo personal va a `people.yaml` en su espacio de trabajo privado, con los mismos identificadores: el nombre, el usuario de GitHub, `allocation` (un número entero de 1 a 100, 100 si se omite), la fecha de inicio, los días libres y los campos opcionales `skills`, `preferences` y `assignment_rationale`. El agente escribe ese archivo por usted.

Las habilidades y las preferencias son orientativas. Omítalas cuando se desconozcan o no sean pertinentes. El agente sigue asignando el trabajo con las reglas existentes de líneas de trabajo, capacidad, dependencias, continuidad de temas y reducción de traspasos. Cuando se aportan, orientan la propuesta de la mejor combinación. Un contexto de personal poco claro o incompleto nunca detiene el plan ni lo hace fallar.

De la conversación de planificación salen dos cosas más, y conviene pensar en ellas. Los temas: las partes del sistema que toca cada línea de trabajo, en pocas palabras cada una, como "web client" (cliente web) o "export job" (trabajo de exportación). Cada elemento recibe uno, para que el plan pueda mantener a una persona en una sola parte a la vez. La justificación: por qué cada hito contiene sus elementos, qué muestran juntos los ingenieros en su demostración y por qué los elementos de cada línea de trabajo siguen su orden. El agente las redacta con usted y las escribe en `plan.yaml` como `theme`, `rationale`, `joint_demonstration` y `order_rationale`. El verificador hace fallar un plan sin la justificación.

Las secciones siguientes enumeran estas entradas y las entradas menores que también pide la entrevista.

## 0. Quién puede ver los documentos

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Todas las personas que pueden leer este repositorio pueden ver todos estos documentos y sus notas de personal? | Sí: un equipo cuyos documentos están aprobados para todas las personas con acceso al repositorio. No: una política de gobernanza que solo pueden leer el responsable y dos revisores. | Preguntar. No hay valor predeterminado, y la respuesta nunca se adivina. |
| Si la respuesta es no, ¿qué documentos están restringidos? | La política de gobernanza de la empresa. El documento de arquitectura se puede compartir. | Todos. |
| Si la respuesta es no, ¿quién puede aprobar que un documento se comparta con los lectores del repositorio? | Dos usuarios de GitHub. | Usted. Recopile usuarios, nunca direcciones de correo electrónico. |
| Si la respuesta es no, ¿se conservan las entradas sin procesar después de una versión? | Conservarlas en el espacio de trabajo privado. | Se conservan en el espacio de trabajo, nunca en el repositorio. Si elige eliminarlas, la exportación elimina los archivos de la carpeta `sources/` del espacio de trabajo después de la versión y registra lo que eliminó. Las copias que haya en otros lugares se mantienen. |

La respuesta elige la ruta:

| | Sí | No |
| --- | --- | --- |
| Dónde se redacta | En el repositorio, como antes. | En el espacio de trabajo privado de su máquina. |
| Dónde pueden estar los documentos | Donde usted los guarda, o en una carpeta local `docs/source/` ignorada. | En su sistema documental autorizado, o en el espacio de trabajo. Nunca se copian en la carpeta del proyecto. |
| Archivos locales que no se confirman en el repositorio | `.carrydown/local.yaml` (el puntero a su espacio de trabajo privado), `.carrydown/cache/` y `people.yaml`, todos ignorados por git. | Los mismos. |
| Lo que necesita además de las dos skills | Nada. | Los componentes de la organización descritos en [configuración de la organización para la redacción privada](organization-setup.md) y un repositorio de preparación (staging) privado. |
| Comprobaciones antes de empezar | Ninguna. | El agente ejecuta dos comprobaciones, una sin conexión y otra contra GitHub, y le muestra una tabla breve de cada una con lo que está verificado, lo que no se puede verificar y lo que falta. Un elemento que falta indica su código de motivo. |

Si un documento ya está dentro del proyecto, el agente lo informa y no lo considera seguro. El agente enumera los originales, las renderizaciones y los campos de personal rastreados, y si están en el historial de git. Una regla de exclusión mantiene los archivos nuevos fuera de git y no borra el historial. Consulte [las preguntas de seguridad para empresas](enterprise-security.md).

## 1. Documentos de la verdad de referencia

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Qué archivos debe cumplir el proyecto? | Un documento de arquitectura en Word. Requisitos en Markdown. Reglas de gobernanza en PDF. Un estándar de desarrollo en texto sin formato. Un diagrama en PNG. | Al menos una fuente legible. |
| ¿Cuál prevalece cuando dos no coinciden? | Gobernanza, después estándar, después arquitectura, después requisitos, después notas. | Ese orden. |
| ¿Qué versión es lo bastante definitiva? | La versión 0.3, revisada en una fecha determinada. | La más reciente. |
| ¿Están numeradas las secciones? | Encabezados como 3.2 y 4.1. | Numérelas. El agente puede sugerir una numeración. |
| ¿Se renderizó cada archivo de forma fiable? | El PDF de la política se renderizó. Una imagen de baja resolución queda registrada como ilegible. | Revise las extracciones y registre cada límite de cobertura. |

Dé las rutas de los archivos donde están. No copie un documento confidencial en la carpeta del proyecto, y use una carpeta `docs/source/` ignorada si quiere una copia local. La renderización directa acepta `.docx`, `.md`, `.markdown` y `.txt` en UTF-8. La ruta de extracción revisada por el agente cubre PDF legibles, imágenes y otros formatos. Las marcas del encabezado y del pie de página, el texto oculto y los cambios con seguimiento de un documento de Word se le muestran antes de renderizar nada en un archivo que vaya a compartir.

## 2. Personas y líneas de trabajo

Todo lo que responda aquí se guarda en `people.yaml` en su espacio de trabajo privado. El plan conserva solo los identificadores y las líneas de trabajo.

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Quién hace el trabajo? | Dos ingenieros. | Si no da ni un equipo ni un objetivo, el agente propone dos líneas de trabajo al 100 por ciento y una fecha derivada, y le pide que lo confirme. Con un objetivo y sin equipo, deriva la capacidad. |
| ¿Qué línea de trabajo tiene cada uno? | Workflow y Experience. | Una línea de trabajo cada uno. |
| ¿Qué habilidades deberían influir en la asignación? | Servicios en Python, interfaces accesibles, diseño de bases de datos. | Opcional. Si no se dan, se usa el enfoque de asignación predeterminado. |
| ¿Qué preferencias de trabajo deberían influir en la asignación? | Diseño de contratos, flujos de trabajo de cara al usuario. | Orientación flexible opcional. |
| ¿Qué partes del sistema toca cada línea de trabajo? | Cliente web, proceso de notificaciones, servicio de gastos, trabajo de exportación. | Preguntar. Se convierten en los temas. |
| ¿Porcentaje de dedicación? | 100, o 60 para tres días de cada cinco. | 100 para todos. El agente pregunta una vez para confirmarlo. |
| ¿Fechas de inicio y días libres? | Inicio el 2027-02-01. Libre el 2027-02-22. | La misma fecha de inicio, sin días libres. |
| ¿Quién asesora y no es responsable de ningún elemento? | Alguien de seguridad, o el autor de una política. | Nadie. |
| ¿Sus usuarios de GitHub, si se les debe asignar trabajo? | Déjelo vacío si no hay ninguno. | Vacío. |

## 3. El objetivo y las pausas

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Fecha objetivo o número de semanas? (opcional) | 2027-04-23, u 11 semanas de trabajo. | Preguntar. |
| ¿Pausas? | Una semana de encuentro fuera de la oficina de la empresa, como intervalo de fechas. | Ninguna. |
| ¿Unidad de trabajo más larga? | Tres semanas. | Tres semanas. |
| ¿Día y duración de la comprobación de integración? El plan fija la fecha de cada punto de control. | Los viernes, 30 minutos. | Viernes, 30 minutos. |

## 4. Repositorio y épica

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Qué repositorio contiene los issues? | your-org/your-repo | Preguntar. |
| ¿Existe un issue de épica principal? | El issue 262, o ninguno. | Ninguno. El script puede crear uno. |
| ¿Qué etiquetas existen? | Las que quiera conservar. | Ignorar. |
| ¿Qué rama contiene la carpeta de especificaciones? | main | main |

## 5. Agentes en uso

¿Qué editores con agentes usan los ingenieros? Funciona cualquier editor o agente de línea de comandos que lea Agent Skills. La guía de instalación contiene la lista de instalación de agentes. Cada ingeniero instala la skill de los ingenieros una vez por agente.

## 6. Público de las demostraciones

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Quiénes son las partes interesadas, las personas responsables del resultado, que asisten a las demostraciones y deciden si se aprueban o no? | El gerente de producto y el responsable de operaciones. | Preguntar. |
| ¿Cuánto tiempo pueden dedicar? | 45 minutos. | 45 minutos. |
| ¿Qué deben ver para dar un hito por terminado? | "A manager approves a report from the inbox." (un gerente aprueba un informe desde la bandeja de entrada) | Escríbalo con sus palabras. |
| ¿Quién hace cada demostración? | Los ingenieros cuyas líneas de trabajo se encuentran en el hito, juntos. | Eso. |

## 7. Trabajo fuera del plan

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Qué trabajo se gestiona fuera del equipo y se deja fuera del plan? | Selección de equipos piloto. Aprobaciones. Revisión de seguridad. Textos legales. | Ninguno. |
| ¿Qué elementos de desarrollo esperan a ese trabajo? | El elemento piloto espera al equipo piloto. | Ninguno. |

## 8. Convenciones de ingeniería

| Pregúntese | Ejemplo | Valor predeterminado |
| --- | --- | --- |
| ¿Comando de pruebas? | `npm test` | Preguntar. |
| ¿Comando de lint? | `npm run lint` | Preguntar. |
| ¿Indicador de funcionalidad? | `MY_FEATURE_ENABLED`, desactivado de forma predeterminada. | Ninguno. |
| ¿Reglas para secretos, registros o datos personales? | Ningún secreto en los registros. | Las mismas. |
| ¿Tamaño de las pull requests o regla de revisión? | Menos de 400 líneas cambiadas. | Ninguno. |

## Un formulario para copiar

```text
Can everyone who can read the repository see all the documents and the staffing notes (yes or no):
If no, restricted documents (default all), who may approve sharing (GitHub logins), keep raw inputs:
Ground truth files:
Wins on conflict:
Version:
People (name, track if fixed, percent allocation, start date, days off, GitHub login):
Optional skills and work preferences:
Parts of the system each track touches (themes):
Advisors:
Target date or weeks:
Breaks (date ranges):
Longest work unit:
Repository:
Epic number or none:
Agents in use:
Demonstration audience and length:
Who gives each demonstration:
What they must see:
Work owned outside the team and the items that wait for it:
Test command / lint command / feature flag:
Other rules for the definition of done:
```
