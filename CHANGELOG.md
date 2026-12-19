# v2.6 — Integración de experiencia guiada (roadmap v2.1–v2.6)

Tres espacios, diez pasos, 150 ejemplos, ayuda contextual, diez ejercicios, glosario, historial y guardado local. Ruta y navegación ES/EN; validación científica sin cambios. Traducción científica integral y pruebas de usabilidad humana pendientes.

# v1.4 — Priorización de incertidumbre

- Cola heurística determinista con impacto transitivo, factores explícitos y exclusiones justificadas.
- Validación de factores y vínculos, interfaz, informe y compatibilidad de expedientes anteriores.
- Sin cambios a puntuaciones ni puertas científicas.

# Historial de cambios

## v1.2
- Relaciones obligatorias entre afirmaciones y propagación transitiva de restricciones.
- Genealogía de evidencias, verificación de ancestros y guardas de independencia para E=4.
- Vista de relaciones, impacto potencial y exportación de vínculos.
- Validación de ciclos, autorreferencias y referencias inexistentes.
- Compatibilidad de formato; los E=4 históricos requieren genealogía para volver a acreditarse.
- Se conservan catálogo, puertas, escalas y modos.

# v1.1 — Integridad de expedientes

Correcciones: duplicados textuales por proposición y contexto; referencias estructuradas inexistentes; estados inválidos; puntuaciones fuera de rango. La interfaz impide exportar registros inválidos y mantiene intacto el expediente activo tras una importación rechazada. No cambia la escala científica ni el catálogo de 150 criterios. El test de 99 afirmaciones se ajustó para usar proposiciones distintas, manteniendo sus aserciones originales.

Pruebas: `node tests/core.test.cjs`, `python tests/browser.py`, `python tests/integrity_browser.py`. El último usa `tests/fixtures/iris.json`, un expediente de prueba con sondas adversariales y evaluación interna. No constituye validación científica independiente.

No se realiza deduplicación de paráfrasis ni verificación de fuentes. No se ha publicado el proyecto ni asignado licencia.

## v1.3

- Registro estructurado de contrastes y materialidad, con reconciliación verificable y propagación local.
- Informe con cobertura de refutación y registros completos.
- Pruebas adversariales nuevas y regresión de v1.2.
- Sin cambios en catálogo, puntuaciones, modos ni puertas.

## v1.5 — Perfiles por diseño

Cinco perfiles combinables: matemática, experimental, computacional/IA, observacional y revisión sistemática. Guías sobre IDs existentes; selección y justificación exportables, unión sin duplicar criterios y avisos de exclusión. No alteran automáticamente D/E/R, criticidad, aplicabilidad ni puertas. No equivalen a certificación ni cobertura completa de una disciplina.

## v1.6

- Capturas de evaluación con estado declarado, E efectivo y puertas.
- Comparación por proposición y contexto, acuerdo nominal, kappa, subconjunto evaluado y discrepancias G02.
- Registro de lecciones con evidencia y reapertura ante invalidación de la fuente.
- Validación de importaciones y exportación de revisiones y lecciones. Sin cambios al catálogo ni a la autoridad científica.

## v2.0 — Consolidación

- Validación explícita de tipos de campos conocidos: textos y booleanos.
- Metadatos estructurados legibles en informe Markdown.
- Pruebas cruzadas, regresión de expedientes anteriores y ejecutor de pruebas único.
- Caso Iris y documentación de distribución autónoma.
- Catálogo, puntuaciones, perfiles y puertas preservados.
