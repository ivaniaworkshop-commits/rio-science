# Protocolo de validación formativa — RÍO Science

Estado: PLAN, NO EJECUTADO CON PARTICIPANTES. Las pruebas automatizadas no sustituyen esta evaluación.

## Objetivo

Observar si una persona que no conoce la aplicación puede completar tareas de investigación guiada sin ayuda externa, distinguir registro de acreditación y recuperar su expediente sin pérdida. No se evaluará el dominio científico de la persona ni se acreditarán artículos reales.

## Diseño y condiciones

- Piloto formativo: 5–8 personas adultas voluntarias con poca experiencia en metodología científica; no representa una muestra poblacional ni permite inferir validez general. Si se requiere otra población, evaluar previamente autorización, consentimiento y privacidad.
- Entorno de prueba sin datos sensibles. Utilizar un escenario ficticio de plántulas y el expediente Iris incluido. No pedir nombres completos ni datos de cuentas. Registrar observaciones con códigos de sesión y consentimiento; permitir detenerse sin consecuencias.
- Probar escritorio y móvil, navegación por teclado y, en sesiones específicas, lector de pantalla. Abrir la URL desplegada en un navegador independiente; registrar versión y condiciones.
- Un facilitador lee los objetivos, no indica dónde hacer clic. Clasificar cada tarea como completada sin ayuda, completada con ayuda, incompleta, o no aplicable. Registrar tiempo, errores, solicitudes de ayuda, abandonos y comentarios. Nunca imputar tiempos ausentes ni convertir incertidumbre en fallo automáticamente.

## Tareas y criterios objetivos

| ID | Tarea | Éxito observable |
|---|---|---|
| U01 | Empezar una investigación desde la portada | Identifica Investigar y escribe título sin consultar manual externo. |
| U02 | Navegar y regresar | Formula pregunta, avanza y vuelve al título sin perder campos. |
| U03 | Usar ayuda contextual | Abre ayuda de un campo y de un botón por teclado o toque; explica la diferencia entre UNKNOWN y falta de evidencia. |
| U04 | Practicar con Iris | Carga ejemplo tras confirmar, localiza una afirmación y su evidencia; distingue ejemplo de investigación propia. |
| U05 | Corregir un error | Identifica un ID inexistente, sigue la orientación y recupera integridad sin borrar registros correctos. |
| U06 | Guardar y recuperar | Exporta JSON, recupera una copia en sesión nueva y verifica que conserva el título y los registros. |
| U07 | Interpretar el cierre | Distingue marca de revisión, puntuaciones y puertas; exporta el informe sin afirmar certificación científica. |

## Umbrales propuestos antes del piloto

- Al menos 80% de tareas aplicables completadas sin ayuda externa, informar además distribución por tarea y persona, no solo promedio.
- Cero pérdidas no recuperables o declaraciones de acreditación inducidas por la interfaz; cualquier incidente material obliga a corregir y repetir la tarea.
- Todas las acciones críticas deben ser accesibles mediante teclado en el recorrido probado. Revisar contraste, orden de foco, anuncios del lector de pantalla y zoom 200%. Una prueba automatizada de ancho no demuestra conformidad WCAG.
- Informar tiempos observados, abandonos y errores sin inventar líneas base. Preguntar: «¿Qué harías después?», «¿Qué queda sin comprobar?» y «¿Qué significa haber revisado un paso?».

## Registro

Sesión | Versión | Dispositivo | Tarea | Resultado | Tiempo real | Ayuda solicitada | Error | Evidencia / observación | Corrección propuesta.

No hay resultados observados con personas al empaquetar v2.6. La evaluación externa, la verificación de almacenamiento real en el sitio y la traducción completa al inglés son deuda abierta; no se declara v3.0 ni conformidad de accesibilidad.
