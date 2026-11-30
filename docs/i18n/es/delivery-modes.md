# Modos de entrega: los modos previstos y sus contratos preliminares

La versión 1 de carrydown admite la entrega integrada: el material aprobado vive en el repositorio de ingeniería, al alcance de todas las personas que pueden leerlo. Los otros dos modos de entrega que se describen abajo están previstos. Esta página es el contrato que respetan los formatos de la versión 1 para que esos modos puedan añadirse más adelante sin rediseñar nada. Se reproduce de la parte H de la especificación del traspaso. Para las posiciones de soporte en lenguaje sencillo, lea [las preguntas de seguridad empresarial](enterprise-security.md); para el detalle técnico, lea [la guía de seguridad](security.md).

Reservar una extensión de formato no equivale a ofrecer soporte. Ambos modos están **Previstos: no disponibles en la versión 1**. Los diseños de los puntos de acceso, los flujos de autenticación, el alojamiento, la caché y los productos de almacenamiento quedan para sus especificaciones futuras. Las decisiones sin resolver están marcadas.

## H1. Restricciones compartidas que la versión 1 debe respetar ya

- La identidad y la integridad de un paquete dependen de `content_sha256` y del manifiesto de contenido, nunca de una ruta del repositorio ni de una URL de GitHub.
- Las versiones vinculan un manifiesto de contenido exacto con la autoridad de aprobación, la audiencia, los destinos, las versiones de las fuentes y los permisos de uso posterior. Los modos futuros añaden campos bajo `extensions`; no cambian los existentes.
- El lugar de almacenamiento no establece la autorización. Que un paquete esté en un almacén no significa que esté aprobado para quien lo lee.
- Los campos `bundle_format`, `receipt_format` y `format` son enteros; los lectores rechazan los formatos que no conocen. `extensions` es un mapa cuya clave es el nombre del modo, con su propio entero `format`.
- Un modo no admitido, o un control obligatorio que falta, provoca un rechazo claro (`restricted-destination-unsupported`). Nunca recurre a la entrega integrada.
- Los metadatos privados de aprobación e identidad no aparecen en el repositorio de ingeniería; el recibo lleva solo lo que el verificador necesita para encontrar la evidencia.

## H2. Los dos contratos preliminares

| Área del contrato | Entrega almacenada restringida | Recuperación intermediada |
| --- | --- | --- |
| Propósito | Distribuir paquetes aprobados mediante un almacén con una audiencia más reducida que la del repositorio de ingeniería. | Entregar el contexto aprobado después de comprobar la autorización en cada recuperación. |
| Límite de acceso | El almacén y el entorno del destinatario imponen el acceso. | El servicio de recuperación y el sistema de identidad imponen el acceso. |
| Aprobación | Identificar el paquete aprobado exacto, la audiencia, el destino y los usos posteriores permitidos. | Conservar los mismos requisitos de aprobación, más la autorización de recuperación vigente. |
| Vigencia y retirada | Definir el uso sin conexión permitido y reconocer que las copias existentes no pueden recuperarse. | Definir las comprobaciones del estado actual, el comportamiento ante interrupciones y la retirada de recuperaciones futuras. El texto en claro ya entregado queda fuera de toda recuperación. |
| Evidencia | Identificar la versión y la versión del paquete que se usaron. Distinguir los registros de distribución de los registros de lectura reales. | Registrar a quien solicita, la versión, la versión del paquete, la decisión de autorización y la hora, sin registrar contenido confidencial. |
| Estado de soporte | Previsto; no disponible en la versión 1. | Previsto; no disponible en la versión 1. |
| Sin resolver | Tipo de almacén (repositorio git privado, almacén de objetos, registro); cómo aprende la skill de los ingenieros la ubicación del almacén sin leerla de un archivo bajo control de versiones; política de caché sin conexión. | Protocolo (el candidato principal es un servidor de recursos sobre un protocolo abierto para agentes); integración de identidad; comportamiento ante interrupciones; qué agentes pueden presentar la identidad del usuario. |
