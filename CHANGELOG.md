# v2.8 — Mantenimiento R006/R007

- Acción explícita «Marcar revisado y continuar» sin acreditación automática; las opciones anteriores se conservan.
- Copia explícita del alcance al contexto vacío de una afirmación; protege texto existente, sin sincronización silenciosa ni transferencia de sustento.
- `review_continue_browser.py` y `context_reuse_browser.py` incluidos en la regresión oficial.
- Registro de 76 pruebas de núcleo y 75 grupos de navegador (62 recuperados y 13 reejecutados).

# v2.8 — Consolidación del laboratorio y gremio

- Integra LAB R001–R003 y Gremio R001–R004 sobre v2.7: ayudas de contraste, selector, genealogía, atajo y orientación por perfil.
- Integra las pruebas del atajo y transferencia multifuente en el ejecutor oficial.
- Conserva 150 criterios y reglas de acreditación. La validación estructural incluye relaciones de origen.
- Registro de aprendizaje y límites en `GREMIO.md`.

# v2.7 — Formación bilingüe y teclado

- Diez ejercicios con preguntas, opciones y retroalimentación en inglés y español; 24 conceptos del glosario con definición y ejemplo traducidos.
- Cabecera, acciones principales de archivos y navegación de aprendizaje bilingües. Se preservan los formularios científicos y catálogo originales en español y se indican las fronteras de idioma.
- Enlace para saltar al espacio de trabajo, foco visible, conservación del foco al reconstruir controles, retorno del foco al cerrar ayudas y estados accesibles en los módulos.
- Pruebas nuevas de teclado, traducción y roundtrip de expediente. Sin cambio en núcleo, catálogo o formato de datos.
- Pendiente: traducción científica integral, lectura asistida humana, validación de almacenamiento en un origen real y evaluación de usabilidad con principiantes.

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


## Laboratorio R003 (candidato no publicado)
- Registro de proposición relacionada con origen separado de dependencias obligatorias.
- Cambio de tipo de hipótesis con justificación y captura histórica; cancelación conserva el tipo.
- Validación de referencias de origen y ciclos; no altera el algoritmo de puntuaciones o puertas.
- Cuatro pruebas deterministas y tres grupos Chromium adicionales.


## R010 · Práctica adaptativa por competencias

En Aprender, abre Práctica adaptativa por competencias. Incluye 30 casos bilingües ficticios: 18 de práctica (hasta tres por dominio) y 12 de transferencia (dos por dominio). Diagnostica los seis dominios antes de repetir, exige dos aciertos consecutivos en casos distintos y difiere la retroalimentación de transferencia hasta terminar. Los dominios son genealogía, refutación, causalidad, calibración, incertidumbre y reconciliación. Exporta la sesión en JSON al concluir; el expediente científico, sus marcas y su historial no cambian. La sesión sólo vive en memoria; recargar la pierde si no se ha exportado. El banco de respuestas es visible en el código offline, no es una prueba ciega. Las políticas emuladas no acreditan comprensión humana ni entrenamiento de pesos. El scheduler generaliza la estrategia de R009; no reutiliza su código Python ni sustituye su oráculo. El catálogo y motor científico no cambian.


## R011 (mantenimiento v2.8)

- Seis misiones científicas bilingües con entregables estructurados y retroalimentación por campo.
- Trazas exportables de intentos, separación de borrador y último intento evaluado.
- 14 pruebas deterministas nuevas y cuatro grupos de navegador.

### R012 — Misiones colaborativas
- Nueva misión bilingüe con cinco entregables, dependencias, control de revisión, rechazo, invalidación y reconciliación.
- El borrador sólo se conserva cuando el contrato de entrada sigue vigente; la traza de intentos se mantiene.
- 15 comprobaciones deterministas y 4 grupos de navegador nuevos; 82 grupos históricos repetidos.

### R013 · Motor colaborativo reutilizable

- DAG de tareas y fuentes versionadas; invalidación selectiva transitiva.
- Misión de comparación de dos fuentes junto al caso de paridad.
- Contratos vigentes por dependencias y versiones; rechazo de ciclos y referencias inexistentes.
- Sesiones y borradores separados; elección de misión bilingüe.
- 16 controles deterministas y cuatro grupos Chromium nuevos.

### R014 · Orquestación por objetivo

- Cierre de dependencias, reutilización vigente y exclusión de tareas fuera de alcance.
- Recomendación de tarea lista y acceso directo accesible; selección por misión, bilingüe.
- 11 pruebas deterministas y 4 grupos Chromium nuevos; 149 pruebas y 94 grupos totales en 21 scripts.

### R015 — Matriz de capacidades y propuesta de roles por objetivo

En Aprender → Misión colaborativa por contratos → Plan de trabajo por objetivo, abre Matriz de capacidades del gremio. Se conservan 20 roles históricos (18 ejercitados y 2 parciales según el registro previo); 10 vínculos explícitos entre contratos sintéticos y seis roles tienen referencias a pruebas de R014. La selección usa el grafo y tarea del catálogo local de confianza, no coincidencias de nombres. Un contrato listo propone un rol; uno bloqueado espera; un resultado vigente se reutiliza sin nueva asignación; un contrato sin mapeo queda sin propuesta. Dos tareas listas pueden requerir el mismo rol sin fusionar los entregables. El JSON exportado contiene el plan y la propuesta. No acredita personas, no infiere capacidades para grafos arbitrarios, no estima disponibilidad ni ejecuta agentes autónomos. El núcleo científico permanece intacto.

### R016 — Investigación observacional con faltantes

Tercera misión colaborativa bilingüe: ocho contratos, seis roles adicionales vinculados (investigador, metodólogo, bibliotecario, experimentador, replicador, epistemólogo); matriz total de 18 contratos y 12 de 20 roles. El caso es ficticio y finito, con seis registros originales, una copia y dos resultados faltantes. Se calcula el conteo mediante dos algoritmos locales y se enumeran las cuatro completaciones binarias por revisión. Los grupos tienen denominadores iguales: inicialmente A tiene de 2 a 3 positivos y B de 0 a 1; tras corregir B2, B tiene de 1 a 2. La superioridad estricta deja de estar garantizada, aunque no se observa una completación con B>A. La inferencia permanece descriptiva: este caso no aporta identificación causal. El cambio en registros invalida V03,V04,V05,V06,V08 y conserva V01,V02,V07. Los nuevos vínculos citan la prueba relativa a la distribución R016, sin inventar su propio commit. La prueba no acredita agentes, personas ni independencia de autores. Se corrigió el desbordamiento móvil de textos largos en la misión.


### R017 — Validación finita de un instrumento de búsqueda

Cuarta misión bilingüe: ocho contratos nuevos para relacionador, programador, calibrador, optimizador, innovador, pedagogo, principiante y orquestador. Los 20 roles del catálogo tienen al menos un vínculo con un contrato sintético (26 contratos). Esto es cobertura de mapeo, no demostración de competencia personal, programación libre ni aprendizaje humano. Se comparan búsquedas lineal y binaria sobre cuatro claves ordenadas y seis consultas; un índice ideal tiene un costo abstracto de una unidad por clave al construir y una por consulta. Primero se comprueba equivalencia de resultados. En revisión 1 los costos son 19, 13 y 10 unidades respectivamente; la regla ingenua par=presente tiene TP=3, FP=1, TN=2, FN=0. En revisión 2, al cambiar la última consulta de 10 a 6, los costos son 18, 12 y 10 y la matriz pasa a 4,0,2,0. Ninguna medición demuestra tiempo de ejecución ni generalización. La revisión invalida siete entregables y conserva W01 (mapa clave-posición). El conjunto de práctica y transferencia no comparte valores, pero sus respuestas son visibles en el código. Se conserva historial, se comprueban dependencias, se exporta JSON y se preserva el expediente científico. La evidencia de los contratos R016 ahora refiere su commit publicado; R017 se refiere al release local y la ruta de prueba, sin inventar un hash circular.


### R018 — Comparación de fuentes con datos propios

La misión comparison reutiliza los cinco contratos U01–U05 sin crear otro grafo ni otra capacidad. Cada fuente admite de 1 a 64 enteros con magnitud máxima 1 000 000. Las sumas y suma combinada quedan dentro del rango exacto de Number; una réplica BigInt contrasta 1 521 pares ordenados de listas de longitud 1–3 con valores −1,0,1 (7 605 entregables aceptados); además se prueba el límite de 64 valores. No se compara media, tasa, causalidad ni calidad de las fuentes. Los datos introducidos no se verifican externamente. Ediciones inválidas, revisiones obsoletas y no-ops no alteran el grafo. Una corrección de B invalida U02–U05 y preserva U01. El cambio de A es simétrico. La interfaz aplica una fuente a la vez, y al refrescar pierde los borradores de edición de fuentes no aplicados; aplicar B mediante la simulación reemplaza B por un ejemplo. El historial de revisiones aceptadas y de entregas se exporta; el expediente científico y las demás sesiones no cambian. Los contratos siguen siendo locales, no acreditaciones personales ni un runtime autónomo.


## R019/R020 — Investigación observacional con datos propios

En Aprender → Colaboración, elige la misión observacional. Se admiten 2–32 registros JSON, originales en ambos grupos A/B, IDs únicos de 1–8 caracteres en mayúsculas, lista de IDs originales de hasta 128 caracteres, resultado 0, 1 o null. Las copias directas deben concordar con grupo y resultado del original; se rechazan ciclos, cadenas de copias y referencias no resueltas. V08 compara a_min*n_B > b_max*n_A mediante productos cruzados exactos; V06 conserva cuatro límites de conteos, V08 depende explícitamente de V04. La revisión conserva V01/V02/V07 e invalida V03/V04/V05/V06/V08. La demostración puede reemplazar el corpus por el ejemplo; las sesiones sin exportar y los borradores no aplicados son volátiles. No introducir datos personales. Los resultados son descriptivos, no causales ni intervalos de confianza; no existe verificación externa de registros.

Evidencia: 1,521 pares de corpus, 7,056 completaciones BigInt, 12,168 entregables aceptados; 78 discrepancias del conteo absoluto fuera de su dominio resueltas (20 falsas admisiones, 58 omisiones). R020 recuperó dos scripts históricos por identidad Git y ejecutó 211 controles deterministas y 26 scripts Chromium (117 etiquetas PASS), todos con código 0 sobre HTML SHA-256 f5868b743eac72f1316a55abb506fadf83797662474ac71be8862652cc506ecb. Base R018: 6ac1afb38606fc944c06aeac59e6c052aaa54d86. No se modificó el HTML candidato de R019. Despliegue de R020 pendiente al corte de esta evidencia. La cobertura de contratos permanece 26/20 roles, no acreditación independiente ni autonomía multiagente.


## R021 — Recuperación de sesiones colaborativas

Importación explícita con reproducción de eventos, sustitución de sesión únicamente al coincidir el reporte y pruebas de continuidad y rechazo. Base R020 c79140b0291770cae55ea34f60ca6818cacbd5d5, despliegue SUCCESS. 227 controles deterministas y 27 scripts Chromium exit 0 (122 etiquetas PASS); 16 y 5 nuevos respectivamente. Prueba adicional: 500 eventos recuperados, 501 rechazados. HTML SHA-256 b24ba1d8a2ede12fcd3705b54a31c50ba16f83a8c2e2a8e49b869a9eb646ad90. Pruebas offline, no verificación HTTP ni evaluación humana independiente. El token originalmente ofrecido en un rechazo STALE_INPUT no existe en la traza; se reproduce el rechazo con un token inválido de sustitución, no se recupera el token original. La coherencia de una traza no prueba autenticidad. Despliegue R021 pendiente al corte.


## R022 — Memoria operativa por compatibilidad de contratos

Consulta de memoria, rechazo de procedencia incompatible, copia explícita a borrador vacío y pruebas de no mutación. Base R021 2f3ef896bed092c61db47b13149905e7a05cce17, despliegue SUCCESS. 16 controles deterministas nuevos y 6 grupos de navegador nuevos. Regresión local: 243 pruebas deterministas, 28 scripts Chromium exit 0, 128 etiquetas PASS; 371 controles. SHA-256 del HTML final 6e8fbbe2ea2c827939711f19ebd6534ae68b16067bde1fac42fb42df6640e450. Se rechaza la transferencia de resultados con la misma suma y diferentes datos aun si coinciden las respuestas de los antecesores inmediatos. Se conserva la diferencia de orden de arrays y no se usa la igualdad de revisiones como prueba de equivalencia. Los 69 archivos no documentales de la base local coinciden por Git con R021; cinco documentos y manifiesto se toman de la base remota. Los tests de navegador usan page.set_content offline, no son verificación HTTP ni evaluación humana independiente. No hay persistencia automática de memoria ni agentes autónomos. Despliegue R022 pendiente al corte.


## R023 — Índice de experiencias científicas

Añade índice de experiencias, importación transaccional, exportación manual y búsqueda de borradores compatibles. 15 pruebas deterministas y seis grupos de navegador nuevos.


## R024 — Genealogía de reutilización

Genealogía local de reutilización, distinción COPIED/MODIFIED y aceptación/rechazo, exportación e importación revalidada; 14 controles deterministas y siete de navegador nuevos.


## R025 — Genealogía entre generaciones

Añade grafo genealógico transgeneracional portable, validación de relaciones y rechazo de ciclos, importación y reexportación, y protección contra pérdida en el formato anterior. Base R024 a693bf6233bb76def0ff8abdba5e47bb35dba411, despliegue SUCCESS. Regresión: 289 pruebas deterministas, 31 scripts Chromium exit 0, 148 etiquetas PASS, 437 controles; 17 pruebas deterministas y siete grupos de navegador nuevos. SHA-256 HTML fdebfe4ecedc9721995d6bfedf8d4b0a7edc119474074a4adcee3b17e3a8a35a. Siete archivos reconstruidos exactamente desde parche. Los 75 archivos no documentales de R024 coinciden por Git; se preservan cinco documentos remotos y se actualiza manifiesto. Pruebas offline page.set_content, no verificación HTTP ni evaluación independiente. Despliegue R025 pendiente al corte.


## R026 — Recuperación genealógica profunda

Búsqueda profunda y selección explícita de antecedentes, 11 controles deterministas y cinco de navegador nuevos. Base R025 d8e4bbcaa46e486c2e3875b5a5f9f1af501a9f19, despliegue SUCCESS. Regresión: 300 pruebas deterministas, 32 scripts Chromium exit 0, 153 etiquetas PASS; 453 controles. Nuevas: 11 pruebas deterministas y cinco grupos de navegador. HTML SHA-256 6dc38bcd44a56f5433b405ebddb21b2b92d9b8291c34185bd86d5ea1496808bb. Reconstrucción de siete archivos desde parche: hashes coincidentes. Los 77 archivos no documentales coinciden por Git con R025; se conservan documentos remotos y se excluyen los dos scripts locales implement.py y package.py. Pruebas offline page.set_content, sin verificación HTTP ni evaluación independiente. Despliegue R026 pendiente al corte.


## R027 — Conciliación de múltiples genealogías

Añade conciliación de bosques, búsqueda por objetivo, divergencias contextualizadas, exportación y selección explícita con genealogía preservada. Base R026 b331bab1555ca218321ee800c663f8529071083b, despliegue SUCCESS. 313 pruebas deterministas, 33 scripts Chromium exit 0, 159 etiquetas PASS; 472 controles. Nuevas: 13 pruebas deterministas y seis grupos de navegador. HTML SHA-256 eeb9466e0cd994fdc50f0d9dd4aa4544cb9fa81f142c2da7eaef3de2bcb1126f. Dos raíces con un antecesor compartido: cuatro instancias iniciales, tres nodos únicos, dos relaciones; reducción de instancias 25%, no de bytes. Parche reconstruye siete archivos. Los 79 archivos no documentales de R026 coinciden por Git; documentos remotos conservados. Regresión offline page.set_content; no HTTP real ni evaluación independiente. Despliegue R027 pendiente al corte.


## R028 — Reconciliación semántica

Añade clasificación semántica y exportación de informe separado. forestReconcile genera rio-forest-reconciliation/1: hasta 66 pares de 12 raíces. Separa entradas transitivas, respuestas vigentes y trayectoria. Complementariedad requiere tareas vigentes exclusivas en ambas raíces e igualdad de todas las entradas de misión. Igualdad contractual no prueba identidad real; contextos distintos se conservan aunque coincidan respuestas. Misiones distintas: comparabilidad desconocida. SUPERSESSION_IN_REPLAY requiere prefijo estricto, invalidación explícita y nueva aceptación vigente; no establece autoría ni autoridad entre investigaciones. INVARIANT_CONFLICT es una guarda no observada en trazas válidas. No fusiona ni acepta entregables. Independencia UNKNOWN. 20 roles y 26 contratos sin cambios. Base R027 198449053542f47797eb977ee79a5630636c51c8, despliegue SUCCESS. 328 pruebas deterministas, 34 scripts Chromium exit 0, 163 etiquetas PASS; 491 controles. Nuevas: 15 deterministas y cuatro grupos de navegador. HTML SHA-256 20a7db68755156e76137a03ace14e0d10a0a1558f9fe716abeb368a83a495dc9. Parche reconstruye siete archivos; 81 archivos no documentales de la base coinciden por Git. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R028 pendiente al corte.


## R029 — Puente semántico dirigido

Añade puente dirigido de conteo binario a suma y recibo reproducible. OBS_BINARY_ORIGINALS_TO_INTEGER_SUM/1: puente unidireccional observacional → comparación, por grupo A/B. Reproduce ambas trazas, exige V03/V04/V05 vigentes, excluye copias, rechaza faltantes del grupo y vectores que difieren en orden o valores. El conteo de positivos equivale a la suma de originales binarios completos. verifyBridgeReceipt recalcula rio-semantic-bridge/1 y contrasta toda su estructura; límite de un millón de caracteres. El recibo no registra uso posterior. No transfiere tasas, causalidad, identidad real de fuente, autoría ni aceptación. Independencia UNKNOWN. Conserva 20 roles y 26 contratos. Base R028 41e3737e0692a7a32fac87f54d7f385112008228, despliegue SUCCESS confirmado. 341 pruebas deterministas, 35 scripts Chromium exit 0, 167 etiquetas PASS; 508 controles. 13 pruebas deterministas nuevas (incluidos 196 pares de vectores binarios y 392 propuestas) y cuatro grupos de navegador nuevos. Registros completos recuperados de la ejecución anterior, sin afirmar una segunda ejecución integral. HTML SHA-256 69f4957a1f4eb92b1904239ac5d9554955ee9310a514aeb5c5d0a6f5af95bed6. Parche reconstruye 91 archivos de la distribución local, siete nuevos o modificados. 83 archivos no documentales de la base R028 coinciden por Git; documentación remota preservada. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R029 pendiente al corte.


## R030 — Catálogo de puentes semánticos

Añade catálogo cerrado y puente de pertenencia a suma, con despacho versionado y compatibilidad de recibos. Registro cerrado de dos puentes versionados: OBS_BINARY_ORIGINALS_TO_INTEGER_SUM/1 y LOOKUP_MEMBERSHIP_TO_INTEGER_SUM/1. El segundo proyecta bits de pertenencia ordenados de práctica (A) y transferencia (B), con W02/W03 vigentes y W07 adicional para B. Comprueba pertenencia exacta y concordancia con la réplica de transferencia, no valores de consulta ni costos. No transfiere aceptación, tasas, causalidad, aprendizaje humano ni identidad real. Recibo rio-semantic-bridge/1 revalidado por despacho de identificador; compatible con R029. Metadatos descriptivos, no código importado. Consulta de sólo lectura. 20 roles y 26 contratos conservados. Base R029 b1beb7bc6eabd28fa46c192e74fa4b36fff30eae, despliegue SUCCESS confirmado en ronda anterior. Regresión recuperada: 356 pruebas deterministas (excluye resumen), 36 scripts Chromium exit 0, 171 etiquetas PASS; 527 controles. 15 pruebas nuevas; 256 decisiones exhaustivas en dos revisiones del instrumento (32 propuestas, 224 rechazos esperados). Cuatro controles de navegador nuevos. HTML SHA-256 6865a2ec1e8a49cc6e6e444a4f51757ce2771381d876f56d9d6e821891666d65. Evidencia de ejecución anterior, no segunda regresión. Reconstrucción local desde R029: 93 archivos BYTE_EXACT, siete modificados/nuevos. 85 archivos no documentales de la base coinciden por Git. Pruebas offline page.set_content; no verificación HTTP ni evaluación independiente. Despliegue R030 pendiente al corte.


## R031 — Composición verificable de puentes

Añade composición acotada y tercer puente. Tres puentes versionados, 20 roles y 26 contratos. El nuevo puente requiere U01/U02 y V01/V03 vigentes, excluye copias y conserva denominadores. La composición exige un prefijo exacto y ambas aceptaciones intermedias posteriores a la propuesta, sin revisiones intermedias. Reproduce los recibos y vínculos; no acredita uso humano, identidad externa, independencia, causalidad ni aceptación final. Se descartó paridad porque su corpus fijo no admite los vectores de pertenencia. Base R030 2a6f77b22d4de103bd1cff0b6b5726e1ee482181, despliegue SUCCESS confirmado en ronda anterior. Regresión reejecutada: 372 pruebas deterministas con --core-only (sin etiqueta resumen), 37 scripts Chromium exit 0, 171 etiquetas PASS, 543 controles. Corrección de conteo histórico: los registros locales R030 contienen 165 etiquetas de navegador, no 171; total corregido 521. Delta observado +16 deterministas y +6 navegador. Una ejecución adicional sin --core-only agotó el tiempo de herramienta; no se contabiliza. HTML SHA-256 6a4510f76a3e1516398595d70dfdb2723287bedb5d7d8c72f98d17342f28090c. Reconstrucción exacta 95 archivos locales, ocho modificados o nuevos. 87 archivos no documentales de R030 coinciden por Git, documentos históricos remotos preservados. Pruebas offline page.set_content; no HTTP real ni evaluación independiente. Despliegue R031 pendiente al corte.


## R032 — Calculadora de rutas semánticas

Añade enumeración y evaluación de rutas semánticas, 13 pruebas deterministas y seis controles de navegador nuevos. semanticRoutes enumera rutas simples del catálogo cerrado de tres puentes y cuatro misiones: 16 pares ordenados, cuatro rutas no triviales, cuatro identidades y ocho sin ruta. Excluye ciclos; paridad permanece aislada. Ordena por número de saltos, no costo observado. Revalida trazas opcionales con límite agregado de un millón de caracteres; expone bloqueos y propuestas parciales. La única cadena de dos saltos exige primer recibo y composeBridges. No crea observaciones, no transfiere aceptación, no prueba uso humano, autoría ni independencia. No exporta un formato de ruta adicional. Conserva 20 roles y 26 contratos. Base R031 10aa1e6487e1bc306051ccd4c0a8de92de8e6eb9, despliegue SUCCESS confirmado en ronda anterior. Regresión: 385 controles deterministas recuperados de ejecución anterior, sin contar etiqueta resumen; navegador reejecutado 38/38 scripts exit 0, 177 etiquetas PASS; total 562. Dos tandas agotaron el tiempo de herramienta, se completaron sólo los recorridos pendientes. HTML SHA-256 6c4795d74e42037d50d555f1ae1f961a9a4dbf0a2f67d9b02f9fec1c226be0f9. Reconstrucción exacta de 97 archivos locales, siete nuevos o modificados. Los 89 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content; no HTTP real ni evaluación independiente. Despliegue R032 pendiente al corte.


## R033 — Costo semántico multidimensional

Añade modelo de costo y ponderaciones configurables: 14 pruebas deterministas y seis controles de navegador nuevos. semanticRouteCosts conserva semanticRoutes y añade un modelo normativo: D cuenta prerrequisitos no vigentes con cierre transitivo, deduplicados por misión/tarea; V estima una unidad por verificación de puente, una por composición y una por validación de salida pendiente; P cuenta la unión de categorías no transferidas en las salidas proyectadas, no bytes ni entropía; R cuenta tres garantías no resueltas (autoría, identidad real de fuente, independencia), no probabilidad. D/V desconocidos son null. Sólo propuestas admisibles con datos completos reciben puntuación. ALREADY_CURRENT no requiere nueva transferencia. Los bloqueos y propuestas parciales no se puntúan incluso con peso cero. Caso comprobado D=0,V=5,P=8,R=3: costo 16 con pesos iguales, 46 con pesos 9,2,3,4. D y V pueden solaparse; R es constante en el catálogo actual. Sólo existe una ruta simple por cada par alcanzable: no se acredita comparación entre alternativas reales. No mide tiempo ni riesgo real. No se ejecutan contratos ni transfieren aceptaciones. Los pesos no se persisten. Conserva 20 roles, 26 contratos y tres puentes. Base R032 044b1aada74d8d8bf7cb35b2a3f32f04c86048be, despliegue SUCCESS observado. Regresión ejecutada: 399 controles deterministas (excluye resumen) y 39/39 scripts Chromium exit 0, 183 etiquetas PASS, total 582. Una tanda agotó el tiempo de herramienta; los recorridos pendientes se completaron por separado. HTML SHA-256 df29c0f239a23bab74040b33a25bb5f64d5e08dde425c9af7468995e3116072e. Reconstrucción exacta de 99 archivos locales, siete nuevos o modificados. 91 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R033 pendiente al corte.


## R034 — Alternativas y frontera de Pareto

Añade puente directo y selección multiobjetivo mediante Pareto. Cuarto puente LOOKUP_MEMBERSHIP_TO_OBS_COUNTS/1: instrumento → observación, exige W02/W03/W07 vigentes, verifica pertenencia y réplica, originales completos y vectores ordenados iguales; aplica dependencias de V04/V05. El catálogo ampliado bridgeCatalog(true) conserva tres puentes históricos por defecto. semanticRoutePareto usa alternativas ampliadas y minimiza D,V,P,R por objetivo (mismo conjunto de tareas pendientes del destino). Empates y alternativas no dominadas se preservan; incompatibles y desconocidas se excluyen. La recomendación ponderada se restringe a la frontera de un solo objetivo. Caso probado: directa (0,3,8,3), compuesta (0,5,8,3), costos 14 y 16 con pesos iguales. Reducción de unidades V 40%; costo 12.5%, no tiempo real. La auditoría intermedia no está valorada; no se acredita superioridad científica. La nueva ruta indirecta instrumento → observación → comparación no tiene composición soportada. No se infieren aceptaciones, autoría, independencia ni equivalencia de fuentes. Conserva 20 roles y 26 contratos. Base R033 887c3c58241af5364e8c9551636acb5a6db92506, despliegue SUCCESS observado. Regresión ejecutada: 413 controles deterministas (excluye resumen), 40/40 scripts Chromium exit 0, 189 etiquetas PASS, total 602. 14 deterministas y seis de navegador nuevos. Una prueba inicial incluyó por error el ID de una copia en lista de originales; se corrigió el fixture y se reejecutó. HTML SHA-256 72b8e8e8326e00e2fd1f3719916a43947efba3303ae487c1bf097006b82bdc5a. Reconstrucción exacta 101 archivos locales, siete modificados/nuevos. 93 archivos no documentales de la base coinciden por Git; se preservan documentos remotos. Pruebas offline page.set_content; sin HTTP real ni evaluación independiente. Despliegue R034 pendiente al corte.


## R035 — Valor de auditoría en rutas semánticas

Añade valor explícito de cobertura de auditoría y frontera de cinco dimensiones. semanticRouteValue añade A, enlaces distintos de contratos intermedios revalidados, a la frontera que minimiza D,V,P,R y maximiza A. A es null para rutas excluidas. Sólo las cadenas con recibo revalidado reciben crédito intermedio. A=0 directa y 2 compuesta, costos 14 y 16; ambas no dominadas en cinco dimensiones. Costo neto normativo = C - w_A*A. Peso 0 favorece directa, 1 empata, 2–100 favorecen compuesta con pesos de costo iguales. Se preservan todas las recomendaciones empatadas, por mismo objetivo final. Nuevas aceptaciones por consulta = 0; nuevo conocimiento científico = UNKNOWN. No mide entropía, tiempo, calidad científica ni beneficio real. No acredita uso, autoría o independencia. Conserva 20 roles, 26 contratos y cuatro puentes. Base R034 2a98a0b0eed3eaa2e05ad1a5c852a8eaa993406e, despliegue SUCCESS observado. Regresión: 426 deterministas (excluye resumen), 41 scripts Chromium exit 0, 201 etiquetas de navegador; 627 controles. 13 pruebas deterministas y seis controles de navegador nuevos, incluidos 101 pesos enteros. Corrección R034: seis etiquetas PASS: de transfer_browser.py no contadas por el patrón PASS seguido de espacio; 195 controles de navegador y 608 totales, delta R035 +19. Criterio PASS o PASS: al inicio de línea, sin resúmenes. HTML SHA-256 2a2668a05b7f3193983d5da84b363cfd5ba5c6b86ec1805d5ca6f778f13fa31f. Reconstrucción exacta 103 archivos locales, siete modificados/nuevos. 95 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content; no HTTP real ni evaluación humana independiente. Despliegue R035 pendiente al corte.


## R036 — Valor marginal del conocimiento

Añade cálculo marginal relativo a base explícita y clasificación de cuatro estados. knowledgeDelta compara únicamente unidades aceptadas y vigentes por misión, contrato, valores de fuentes transitivas y respuesta. Revalida todas las trazas; deduplica unidades y conserva índices de las referencias. BASELINE_AVAILABLE exige coincidencia, prefijo estructural y misma revisión de aceptación; no prueba identidad de sesión real. RECOVERY_COMPATIBLE es coincidencia sin ese prefijo/revisión; no prueba recuperación efectiva. DERIVATION_COMPATIBLE exige propuesta de puente revalidada, prefijo de destino, token vigente y aceptación posterior no idempotente. NEW_TO_BASELINE indica ausencia en la base aportada sin derivación compatible. Las dos últimas cuentan +1 marginal; coincidencia previa tiene precedencia. No se cuentan intentos rechazados ni resultados obsoletos. Límite agregado un millón de caracteres. Consulta de sólo lectura: cero aceptaciones nuevas. Novedad científica e independencia desconocidas; no se prueba autoría, uso causal ni novedad global. Conserva 20 roles, 26 contratos y cuatro puentes. Base R035 b0a0f9739040de994e09d55d30921c1daac8c7e3, despliegue SUCCESS observado. Regresión: 441 deterministas (excluye resumen), 42 scripts Chromium exit 0, 206 etiquetas de navegador; 647 controles. 15 pruebas deterministas y cinco controles de navegador nuevos, incremento +20 respecto a R035 (627). HTML SHA-256 6a3dc04a2751795d5c60b189b16c4d0b0f7e28b402f0063a9b97fc2b85f3b015. Reconstrucción exacta 105 archivos locales, siete modificados/nuevos. Los 97 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content; no HTTP real ni evaluación humana independiente. Despliegue R036 pendiente al corte.


## R037 — Ledger acumulativo de conocimiento

Añade ledger acumulativo, revalidación, deduplicación e invalidación histórica. rio-knowledge-ledger/1: hasta 12 checkpoints, 500 eventos por traza y un millón de caracteres agregados. Reproduce eventos y conserva unidades aceptadas incluso si se invalidan antes del checkpoint. Identidad contractual por misión, tarea, fuentes transitivas y respuesta. Deduplicación global con pertenencia por etiqueta; primer checkpoint y evento observado. Vigencia = unión de unidades vigentes en última traza registrada de cada etiqueta, no vigencia externa o continua. Misma etiqueta exige extensión estricta; repetición idéntica devuelve NO_DELTA. Bifurcación usa otra etiqueta. Incremento = unidades ausentes del histórico anterior; recuperación y retención comparan extremos del checkpoint, invalidaciones se registran por evento. Diferencias de respuesta bajo misma huella son guardas de invariante, no contradicción científica. Reemplazo de ledger sólo tras revalidación. Exportación manual; sin persistencia automática ni autoridad autenticada. No prueba descubrimiento, uso causal, autoría ni independencia. Base R036 8d154cdb24765caaa1ee8fca90fde31c0a065fd0, despliegue SUCCESS observado. Regresión: 457 controles deterministas (excluye resumen), 43 scripts Chromium exit 0, 211 etiquetas de navegador; 668 combinados. 16 deterministas y cinco controles de navegador nuevos; incremento +21 frente a R036 (647). HTML SHA-256 79fa2b2fbce65b31525b7703af6746f6e2fe2753cf6d13b779505e1f710edd4e. Reconstrucción exacta 107 archivos locales, siete nuevos o modificados; 99 archivos no documentales de la base coinciden por Git. Documentación remota preservada. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R037 pendiente al corte.


## R038 — Recuperación indexada de conocimiento histórico

Añade índice de recuperación histórica, revalidación de aceptación original y copia explícita con genealogía. Índice derivado en memoria del ledger: clave estructural misión, tarea y fuentes transitivas, objetos ordenados por clave y arrays con orden preservado. Se reconstruye al agregar checkpoint o importar. Consulta restringida al objetivo y dependencias; excluye tareas vigentes y bloqueadas del destino. Reconstruye el prefijo de primera aceptación y comprueba dependencias mediante memoryReports. LEDGER_CURRENT significa vigente en algún último checkpoint registrado; HISTORICAL_ONLY conserva origen histórico. No acredita vigencia externa, independencia, identidad real de fuente, autoría ni descubrimiento. Captura revalida la propuesta y el token antes de copiar. No sobrescribe borradores ni acepta automáticamente. Conserva primer origen por unidad, no todas las ocurrencias históricas. Índice no serializado; se reconstruye desde trazas, persistencia manual. Límites R037 sin cambios. Base R037 3199d87df24fbdf39d9eef1519451f3f4ded1a07, despliegue SUCCESS observado. Regresión: 469 controles deterministas (excluye resumen), 44 scripts Chromium exit 0, 216 etiquetas PASS o PASS: de navegador; total 685. Nuevos: 12 deterministas y cinco de navegador, incremento +17 respecto a 668. Prueba de 12 huellas distintas con misma suma: 12 consultas con un candidato y una con cero. Reducción 91.67% de candidatos examinados respecto a revisar 12 unidades en una búsqueda compatible; no mide tiempo ni costo de construir el índice. HTML SHA-256 c46b7ee8cfbc6b7a2dffa04d42f99509c75e972f46c1564677ef1b5e96b649ae. Reconstrucción exacta 109 archivos locales, siete nuevos/modificados. 101 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content, sin HTTP real ni evaluación independiente. Despliegue R038 pendiente al corte.


## R039 — Índices semánticos secundarios

Añade exploración secundaria por relaciones, índices derivados y clasificación conservadora. explore añade índices derivados en memoria por contrato, familia y procedencia. Taxonomía explícita de 26 contratos en 13 familias. Consulta dependencias transitivas en ambas direcciones y entradas de cuatro puentes registrados. Deduplica unidades, conserva relaciones; clasifica EXACT_FOOTPRINT_REVALIDATION_REQUIRED, DIFFERENT_CONTEXT, BRIDGE_HYPOTHESIS y RELATED_ONLY. Todas las filas son INSPECT_ONLY sin tokens de entrega. No se revalidan precondiciones de puentes por mera relación. Filtro API por primer origen o pertenencia vigente, no todas las ocurrencias históricas; no hay filtro de procedencia en UI. Máximo 100 filas por consulta con total y truncamiento explícito, sin paginación. Índices reconstruidos desde ledger, sin persistencia automática. R038 conserva query/capture; no se transfieren aceptaciones ni se demuestra novedad, independencia o identidad real. Base R038 206a73d283d5fb1ab84acd5b439e97ed41b7709e, despliegue SUCCESS observado. Regresión ejecutada: 483 controles deterministas (excluye resumen), 45 scripts Chromium exit 0, 221 etiquetas PASS o PASS: de navegador; total 704. Nuevos: 14 deterministas y cinco de navegador, incremento +19 respecto a R038 (685). Corrección: 13 familias, no 12, según conteo directo de la taxonomía. Pruebas incluyen 110 coincidencias con 100 mostradas y truncamiento explícito. HTML SHA-256 7a328ed3f35fe33763361be9d86884f9c10da6a43bfbc10587160ec153b40f16. Reconstrucción exacta de 111 archivos locales, siete nuevos/modificados; 103 archivos no documentales de la base coinciden por Git. Pruebas offline page.set_content; no HTTP real, evaluación independiente ni medición de velocidad. Despliegue R039 pendiente al corte.


## R040 — Relevancia semántica multidimensional

Añade relevancia lexicográfica, paginación y filtro de procedencia. ledger.relevance(text,targets,track,page,pageSize): orden lexicográfico por categoría contractual, distancia mínima de dependencias locales, vigencia registrada y eventos de prefijo de origen exacto. Desconocidos se ordenan al final y serializan null; procedencia descriptiva, no independencia; valor marginal exacto cero respecto del histórico del ledger, resto desconocido. Filtra por primer origen o pertenencia vigente, no todas las ocurrencias históricas. Paginación 1–100 por página, 20 en UI, orden del conjunto completo antes de paginar; consulta y ledger deben mantenerse inalterados para estabilidad. 110 unidades recuperadas en páginas 100+10 sin duplicados. Explore/query/capture anteriores conservados. No acredita novedad, tiempo real, uso efectivo, identidad de fuente, independencia o aceptación; resultados INSPECT_ONLY. Base R039 862641b0ff6c80451b65418c7ef16043aea850e2, despliegue SUCCESS observado previamente. Regresión: 495 deterministas acreditados en ejecución anterior (excluye resumen), 46 scripts Chromium exit 0, 227 etiquetas PASS o PASS:; total 722. Primeros 15 scripts acreditados previamente, 31 pendientes ejecutados en esta ronda, intento interrumpido anterior excluido. Nuevos: 12 deterministas y seis de navegador; incremento +18 sobre 704. HTML SHA-256 0bb30db2bf54b448ef4b0536b05faf2d26c28b8e22a9ee89b1abf8c7022effad. Reconstrucción exacta de 113 archivos locales, siete modificados/nuevos; 105 archivos no documentales de la base coinciden por Git. Documentos remotos preservados. Pruebas offline page.set_content, sin verificación HTTP ni evaluación independiente. Despliegue R040 pendiente al corte.


## R041 — Historial de ocurrencias de conocimiento

Añade historial de ocurrencias, consulta paginada y filtros históricos. ledger.history(track,taskId,page,pageSize) reconstruye cinco tipos de ocurrencias desde los sufijos de trazas revalidados: FIRST_ACQUISITION, FIRST_ON_TRACK, REACCEPTED_ON_TRACK, INVALIDATED e IDEMPOTENT_CONFIRMATION. Conserva unidad, etiqueta, checkpoint, eventIndex y revisiones cuando aplican. Una confirmación no incrementa conocimiento único. Filtro histórico incluye apariciones invalidadas. Páginas de 1–100, 20 por defecto; estabilidad con consulta y ledger inalterados. Se conserva formato rio-knowledge-ledger/1 y semántica anterior de relevancia. Orden de registro, no cronología externa autenticada. No prueba autoría, independencia, recuperación causal o novedad científica. Base R040 0b881efc15b4ade12f6360b1bfcc6f352ea9af34, despliegue SUCCESS observado previamente. Regresión: 508 deterministas acreditados anteriormente (excluye resumen), 47 scripts Chromium exit 0, 232 etiquetas PASS o PASS:, total 740. Se completaron 30 pendientes y se conservaron 17 previos; intento interrumpido excluido. Incremento +18 frente a R040. Dos scripts históricos recuperados y verificados por Git. HTML SHA-256 69277245d64a42ac782971eb57652d6b50b16e948489bed2ebd195e0a8bf3b1f. Reconstrucción exacta de 115 archivos locales antes de actualizar tests/results.txt; seis hashes funcionales verificados. Base local de 113 archivos con siete discrepancias documentales/de evidencia (cinco documentos, manifiesto y registro de pruebas). Se preservan documentos remotos, se sustituye registro por evidencia nueva. Pruebas offline page.set_content, sin verificación HTTP ni evaluación independiente. Despliegue R041 pendiente al corte.

## R042 — Guardado local en origen real

Corrige el guardado local entre pestañas, tras probarlo en el sitio publicado. (1) Activar el guardado en una pestaña abierta con anterioridad sustituía la copia de otra sin avisar; ahora relee la copia, avisa y no la sustituye si cambia durante la confirmación. (2) Recuperar copia local usaba una versión en memoria posiblemente obsoleta; ahora relee la vigente. (3) Una copia ilegible se presentaba como inexistente y se sustituía sin aviso; ahora se anuncia y se conserva hasta una decisión explícita. (4) Cambiar idioma o nivel en otra pestaña desactivaba la preferencia de guardado; ahora sólo la cambia la acción de activar, desactivar o borrar. (5) Tras localStorage.clear() en otra pestaña, la copia se reescribía; ahora se suspende. Un guardado suspendido muestra «Reactivar guardado local» en vez de «Guardado local activo». build.py fija finales de línea LF para reproducir el mismo HTML en Windows. Nuevo tests/storage_origin_browser.py. Sin cambios en núcleo, catálogo, formato de expediente ni claves de almacenamiento.

## R043 — Almacenamiento lleno o bloqueado y Firefox

Corrige lo que se comunica cuando el navegador no puede guardar. (1) Activar el guardado sin espacio mostraba «Guardado local activo» y una copia anterior inexistente; ahora no se activa y lo explica. (2) Si el espacio se agota con el guardado activo, el botón pasa a «Guardado local con error», el estado distingue escritura rechazada de error de integridad y se conserva la copia anterior; al liberar espacio, la siguiente edición vuelve a guardar. (3) El fallo y la suspensión por otra pestaña sólo se anunciaban dentro de un panel plegable; ahora hay un aviso visible fuera del panel, bilingüe y con role=alert. Nuevo tests/storage_quota_browser.py, con opción --engine firefox. Sin cambios en núcleo, catálogo, formato de expediente ni claves de almacenamiento.
