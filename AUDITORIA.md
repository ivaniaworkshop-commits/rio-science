# Mantenimiento v2.8 — R006/R007

Reconstrucción desde commit `db17f96b4f04cab1c51a81557af1469b6c7df91e` y parches verificados: 45+11+8 hashes; HTML final SHA-256 `699dcc473053d243cd16c7f78ed0d04dbae12f13b0abda5d82a73297954200e8`. Núcleo y catálogo sin cambios. Se recuperaron 62 grupos históricos aprobados sobre este mismo HTML (14 scripts, códigos 0 de R007); se reejecutaron 76 pruebas de núcleo y las 13 guardas de los dos controles incorporados (16 scripts de navegador en total). No se declara nueva ejecución integral de los 14 scripts históricos. `tests/results.txt` conserva el registro R007 y la revalidación focalizada. Comparaciones R006: 82→73 acciones, exportaciones BYTE_EXACT; R007: 73 acciones, 95 caracteres Unicode evitados, coincidencia de hashes de JSON e informe. Simulaciones, no usuarios reales. La copia de alcance no preserva un evento genealógico persistente; no cambia sustento. Pendientes: validación humana e independiente, lector de pantalla, traducción técnica y persistencia en origen real.

# Auditoría de consolidación v2.8 — R005

- 76 pruebas de núcleo y 62 grupos de navegador en 14 scripts, según logs segmentados. En la recuperación de R005 se reconstruyó `index.html` con SHA-256 `cf260c99052b07c7d93356a42b5bee033c46c455af3e181e439ec5a4802999ce` y se ejecutaron de nuevo `release_browser.py`, `shortcut_browser.py` y `transfer_browser.py` (12 grupos; los tres códigos de salida 0). Los demás resultados se recuperaron de los logs de R005; no se repitió innecesariamente la batería entera.
- La discrepancia de expectativa de versión de la prueba de distribución ya estaba corregida al recuperar R005. La prueba de distribución pasó con v2.8. No se modificaron las reglas científicas para satisfacer pruebas.
- Se consolidan las mejoras de LAB y Gremio, incluida la ampliación de integridad de genealogía. Catálogo idéntico al de v2.6 (SHA-256 `5f59852c293fefb6ade4ee2e56b79431b02806dda9b4c781a255ac38f4b3ea62`). La genealogía añade validación estructural y no concede sustento por origen.
- Evidencia: `tests/results.txt`; reconstrucción reproducible con `build.py`; manifiesto de los archivos distribuidos.
- Pendientes: publicación y verificación del despliegue (al corte de esta auditoría local), pruebas humanas e independientes, guardado en origen web real, traducción técnica integral y lectores de pantalla. Los roles del gremio son emulados, no agentes autónomos.

## Evidencia histórica

# Auditoría v2.7 — Formación bilingüe y teclado

- Regresión local: 72 pruebas del núcleo y 47 grupos de navegador con resultados PASS; el log llegó a su línea final de éxito. El wrapper de ejecución agotó el tiempo de respuesta al finalizar la última ejecución, por lo que no se conserva un código de salida terminal de ese wrapper. El script específico de accesibilidad terminó por separado con código 0.
- Se verificaron 10 ejercicios bilingües y retroalimentación, búsqueda en glosario y roundtrip JSON Iris sin cambios científicos. El catálogo y núcleo conservan identidad de bytes de v2.6.
- Se verificaron salto al área de trabajo, foco en navegación por teclado y cierre de modal con Escape y retorno al activador.
- No se declara conformidad WCAG completa ni auditoría con lector de pantalla. El idioma inglés sigue siendo parcial; no se han traducido los formularios científicos, catálogo, ayudas detalladas ni manual.
- La prueba de navegación a un origen sintético servido mediante interceptación local fue bloqueada por Chromium (ERR_BLOCKED_BY_ADMINISTRATOR); almacenamiento real sigue NOT_OBSERVED. Las pruebas Storage anteriores son simuladas. No hay evaluación humana de usabilidad.

## Evidencia anterior

# Auditoría de experiencia guiada v2.6

## Resultado local de esta actualización

- 72/72 pruebas deterministas del núcleo; 44/44 grupos de controles en Chromium offline (36 heredados y 8 de guía). Se ejecutó `python tests/run_all.py`.
- Los blobs de `src/core.js` (`a514dd10475c65d0ba6366d0cc4de4d2f7fb8807`) y `src/catalog.json` (`a9477b1f203b03c559bd3c47f7f379c579dff0d4`) coinciden con la publicación v2.0.
- 150/150 ejemplos didácticos asociados por ID, 10 pasos, 10 ejercicios, 12 módulos preservados. Los fixtures y el formato de expediente permanecen intactos.
- 3,299 instancias de elementos con ayuda inspeccionadas en módulos con fixtures poblados; no es conteo de controles únicos ni cobertura semántica universal.
- Teclado (apertura de ayuda, cierre con Escape), ancho de 390 px y ausencia de errores JS en el recorrido probado; no se afirma conformidad WCAG ni prueba completa de lectores de pantalla.
- Historial, copia válida, recuperación, borrado y concurrencia probados con API Storage simulada dentro de Chromium. El entorno impide navegar a localhost y file://, por lo que la persistencia real del origen web no está acreditada.
- Ruta e instrucciones bilingües; formularios, catálogo, ayudas detalladas, ejercicios y manual en español. No se declara internacionalización completa.
- No hubo participantes humanos; `USABILIDAD.md` es el protocolo propuesto. v3.0 no se declara validada. La evaluación científica externa y licencia continúan pendientes.

El expediente de ejemplo permanece sin modificación; no se añadieron credenciales ni dependencias externas de ejecución. La capa de guía no ejecuta acciones científicas ni concede autorización. Evidencia de pruebas: `tests/results.txt`.

## Evidencia histórica v2.0 (no describe el estado actual)

# Auditoría de distribución v2.0

## Alcance y resultados observados

| Control | Resultado |
|---|---|
| Regresión núcleo | 72/72 pruebas aprobadas |
| Chromium offline | 36/36 grupos reportados por 8 scripts aprobados |
| Catálogo (familias y componentes), dimensiones, modos y perfiles | Iguales a v1.6; solo se amplió el manual integrado |
| Expedientes de versiones previas | 6/6 aceptados e íntegros en pruebas del núcleo |
| Interacción de módulos | Probada: objeción, genealogía, dependencias, cola, perfil, revisión histórica y readback |
| Entrada malformada | Rechazo de tipos incompatibles antes de sustituir expediente; prueba de navegador conserva el anterior |
| Exportación | JSON estructuralmente equivalente y representación de metadatos estructurados en informe Markdown |
| Red | 0 solicitudes HTTP(S) observadas durante el recorrido offline de las 12 pestañas con expediente sintético integrado |
| Caso Iris | Reejecución local; resultados idénticos byte por byte |

Evidencia: `tests/results.txt`. Núcleo y navegador se cuentan por grupos distintos, no como porcentaje de cobertura de código. El HTML se probó con Playwright `set_content` en Chromium offline. El entorno bloquea la navegación directa a file:// (ERR_BLOCKED_BY_ADMINISTRATOR); esa modalidad no está acreditada en esta prueba. Tampoco se realizó despliegue público.

La prueba del benchmark utiliza Python y las bibliotecas indicadas en `examples/iris/resultados.json`. SHA-256 de los resultados reproducidos: `667f0407abef7a0f65ef39ade5b135bb8088e6eda0f483ec8c4ef214bcf73289`.

## Decisiones y límites

- Se conserva el formato de expediente y se rechazan tipos explícitamente incompatibles; no se modifican automáticamente evaluaciones previas. Compatibilidad acreditada con los seis fixtures probados, no con todo archivo posible.
- Los módulos no emiten verdad científica, no autentican fuentes ni independencia y no ejecutan experimentos automáticamente. No se realizó validación científica ciega externa ni auditoría de seguridad exhaustiva. No se afirma que el instrumento cubra todos los dominios.
- La aplicación no requiere infraestructura. Los datos viven en memoria hasta su exportación. No se añadió persistencia remota ni firma criptográfica.
- No se asignó licencia de código ni se efectuó publicación. La decisión de licencia y el destino público corresponden al titular autorizado.
- Los hashes verifican identidad de bytes, no validez científica.

## Reproducción

`python tests/run_all.py` (Node.js, Python, Playwright, Chromium local). `python tests/run_all.py --core-only` no necesita navegador. Para el ejemplo científico, consultar `examples/iris/README.md`. `sha256sum -c SHA256SUMS.txt` verifica los archivos distribuidos; el manifiesto no se incluye en su propio listado.


## R010 · Práctica adaptativa por competencias

En Aprender, abre Práctica adaptativa por competencias. Incluye 30 casos bilingües ficticios: 18 de práctica (hasta tres por dominio) y 12 de transferencia (dos por dominio). Diagnostica los seis dominios antes de repetir, exige dos aciertos consecutivos en casos distintos y difiere la retroalimentación de transferencia hasta terminar. Los dominios son genealogía, refutación, causalidad, calibración, incertidumbre y reconciliación. Exporta la sesión en JSON al concluir; el expediente científico, sus marcas y su historial no cambian. La sesión sólo vive en memoria; recargar la pierde si no se ha exportado. El banco de respuestas es visible en el código offline, no es una prueba ciega. Las políticas emuladas no acreditan comprensión humana ni entrenamiento de pesos. El scheduler generaliza la estrategia de R009; no reutiliza su código Python ni sustituye su oráculo. El catálogo y motor científico no cambian.


## R011

Base remota R010: `62a79902c2e0c47e607e6d306f8074262f4689f6`. 51 hashes de origen verificados; motor y catálogo intactos. 76 pruebas de núcleo, 17 de práctica adaptativa, 14 de misiones. 78 grupos de navegador heredados más cuatro nuevos (82 grupos); ejecución segmentada. Después de incorporar el aviso de borrador se repitieron guía, distribución y misiones y las 107 pruebas Node; otras pruebas heredadas corresponden al HTML inmediatamente anterior que sólo difiere en el estado de borrador de misiones. Los entregables son sintéticos, referencia local visible, sin evaluación ciega.

### R012
Base R011 verificada por manifiesto y blob de HTML. Pruebas locales: 76 núcleo, 17 entrenador, 14 misiones, 15 colaboración; 82 grupos históricos Chromium más 4 nuevos, todos aprobados sobre el HTML final. Ejecución segmentada. El recorrido de colaboración exporta 12 eventos, diez aceptaciones, un rechazo y una revisión de fuente. No se ha comprobado autonomía ni independencia humana. El despliegue R011 se confirmó; R012 requiere publicación/readback separados.

## R013 — Generalización de contratos

Base remota: `11c993cbcc073a18b26192bff3690c0346d592f9` (despliegue R012 SUCCESS). Motor de contratos por DAG con fuentes versionadas por clave, evaluación topológica, rechazo de dependencias inexistentes y ciclos, rechazo de revisiones de fuente obsoletas y de contratos obsoletos. Dos misiones seleccionables con sesiones y borradores separados. Cambio de B: U01 permanece vigente; U02–U05 se invalidan; se acepta después una suma total de 24 y relación EQUAL. Las 138 pruebas Node y 90 marcadores de grupos de navegador fueron contados directamente en la regresión segmentada de 20 scripts con código de salida 0 (incluyendo los seis marcadores `PASS:` de transfer_browser). Catálogo y núcleo científico sin cambios.

Límites: las definiciones y callbacks son código local de confianza, no se importan programas arbitrarios; los tokens son controles locales de vigencia, no firmas ni credenciales. No garantizan aislamiento entre instancias distintas del mismo grafo. La interfaz ofrece dos misiones, no un editor genérico de grafos. Sesiones y trazas sin firma ni persistencia automática; exportación voluntaria. No hay agentes autónomos verificados, evaluación humana ni independencia de investigadores.

## R014 — Planificador por objetivo

Base R013: a4417c7130210eea98acf305d82129a39e3d5e6e. Pruebas deterministas 149/149, 21 scripts Chromium con código 0 y 94 grupos PASS observados. El caso de comparación conserva U01 tras revisión de B y recomienda U02; el objetivo parcial U01 queda vigente y excluye cuatro tareas. Sin cambios en núcleo, catálogo ni expediente. La recomendación es heurística, no optimización temporal ni ejecución autónoma. Pruebas offline; almacenamiento real y validación humana independiente pendientes.

### R015 — Matriz de capacidades y propuesta de roles por objetivo

En Aprender → Misión colaborativa por contratos → Plan de trabajo por objetivo, abre Matriz de capacidades del gremio. Se conservan 20 roles históricos (18 ejercitados y 2 parciales según el registro previo); 10 vínculos explícitos entre contratos sintéticos y seis roles tienen referencias a pruebas de R014. La selección usa el grafo y tarea del catálogo local de confianza, no coincidencias de nombres. Un contrato listo propone un rol; uno bloqueado espera; un resultado vigente se reutiliza sin nueva asignación; un contrato sin mapeo queda sin propuesta. Dos tareas listas pueden requerir el mismo rol sin fusionar los entregables. El JSON exportado contiene el plan y la propuesta. No acredita personas, no infiere capacidades para grafos arbitrarios, no estima disponibilidad ni ejecuta agentes autónomos. El núcleo científico permanece intacto.

### R016 — Investigación observacional con faltantes

Tercera misión colaborativa bilingüe: ocho contratos, seis roles adicionales vinculados (investigador, metodólogo, bibliotecario, experimentador, replicador, epistemólogo); matriz total de 18 contratos y 12 de 20 roles. El caso es ficticio y finito, con seis registros originales, una copia y dos resultados faltantes. Se calcula el conteo mediante dos algoritmos locales y se enumeran las cuatro completaciones binarias por revisión. Los grupos tienen denominadores iguales: inicialmente A tiene de 2 a 3 positivos y B de 0 a 1; tras corregir B2, B tiene de 1 a 2. La superioridad estricta deja de estar garantizada, aunque no se observa una completación con B>A. La inferencia permanece descriptiva: este caso no aporta identificación causal. El cambio en registros invalida V03,V04,V05,V06,V08 y conserva V01,V02,V07. Los nuevos vínculos citan la prueba relativa a la distribución R016, sin inventar su propio commit. La prueba no acredita agentes, personas ni independencia de autores. Se corrigió el desbordamiento móvil de textos largos en la misión.

Base R015: d7f020171825e47f51028f1ec0b4575eab438340; despliegue previo SUCCESS. Pruebas deterministas 175/175, 23 scripts Chromium con código 0 y 104 líneas PASS de grupos. Núcleo y catálogo idénticos a R015. La sesión científica permaneció intacta; el JSON de trazas y el de staffing se leyeron tras exportación. HTML final SHA-256: 6a833eb68cd9b9417b8ad0e251b9cb9de591aa9d7b20765c31817ec14ed700c1. El estado remoto R016 al corte de esta auditoría es candidato local.


### R017 — Validación finita de un instrumento de búsqueda

Cuarta misión bilingüe: ocho contratos nuevos para relacionador, programador, calibrador, optimizador, innovador, pedagogo, principiante y orquestador. Los 20 roles del catálogo tienen al menos un vínculo con un contrato sintético (26 contratos). Esto es cobertura de mapeo, no demostración de competencia personal, programación libre ni aprendizaje humano. Se comparan búsquedas lineal y binaria sobre cuatro claves ordenadas y seis consultas; un índice ideal tiene un costo abstracto de una unidad por clave al construir y una por consulta. Primero se comprueba equivalencia de resultados. En revisión 1 los costos son 19, 13 y 10 unidades respectivamente; la regla ingenua par=presente tiene TP=3, FP=1, TN=2, FN=0. En revisión 2, al cambiar la última consulta de 10 a 6, los costos son 18, 12 y 10 y la matriz pasa a 4,0,2,0. Ninguna medición demuestra tiempo de ejecución ni generalización. La revisión invalida siete entregables y conserva W01 (mapa clave-posición). El conjunto de práctica y transferencia no comparte valores, pero sus respuestas son visibles en el código. Se conserva historial, se comprueban dependencias, se exporta JSON y se preserva el expediente científico. La evidencia de los contratos R016 ahora refiere su commit publicado; R017 se refiere al release local y la ruta de prueba, sin inventar un hash circular.

Base R016: 0db5c5615b6367b927a6aaf79afd1e3eb9c6c1a9; despliegue SUCCESS. 189 pruebas deterministas, 24 scripts Chromium con código 0, 109 líneas PASS. SHA-256 HTML: 326579b54056deb3863e454f45c0cf689e89f1731aab5509d62a5fe77ffea6a3. Núcleo y catálogo sin cambios. Estado remoto R017 al corte: candidato local.


### R018 — Comparación de fuentes con datos propios

La misión comparison reutiliza los cinco contratos U01–U05 sin crear otro grafo ni otra capacidad. Cada fuente admite de 1 a 64 enteros con magnitud máxima 1 000 000. Las sumas y suma combinada quedan dentro del rango exacto de Number; una réplica BigInt contrasta 1 521 pares ordenados de listas de longitud 1–3 con valores −1,0,1 (7 605 entregables aceptados); además se prueba el límite de 64 valores. No se compara media, tasa, causalidad ni calidad de las fuentes. Los datos introducidos no se verifican externamente. Ediciones inválidas, revisiones obsoletas y no-ops no alteran el grafo. Una corrección de B invalida U02–U05 y preserva U01. El cambio de A es simétrico. La interfaz aplica una fuente a la vez, y al refrescar pierde los borradores de edición de fuentes no aplicados; aplicar B mediante la simulación reemplaza B por un ejemplo. El historial de revisiones aceptadas y de entregas se exporta; el expediente científico y las demás sesiones no cambian. Los contratos siguen siendo locales, no acreditaciones personales ni un runtime autónomo.

Base R017: 539ff9c4d6e4c215e0018d525df115e86e37ac93; despliegue SUCCESS. 200 pruebas deterministas, 25 scripts Chromium con código 0, 113 líneas PASS (incluye prefijos PASS: y PASS espacio). HTML final SHA-256: f58de5c78b01a74cc344cce74d9f50d2202c6adab15a463e30e92352f3bd0291. Estado remoto R018 al corte: candidato local.


## R019/R020 — Investigación observacional con datos propios

En Aprender → Colaboración, elige la misión observacional. Se admiten 2–32 registros JSON, originales en ambos grupos A/B, IDs únicos de 1–8 caracteres en mayúsculas, lista de IDs originales de hasta 128 caracteres, resultado 0, 1 o null. Las copias directas deben concordar con grupo y resultado del original; se rechazan ciclos, cadenas de copias y referencias no resueltas. V08 compara a_min*n_B > b_max*n_A mediante productos cruzados exactos; V06 conserva cuatro límites de conteos, V08 depende explícitamente de V04. La revisión conserva V01/V02/V07 e invalida V03/V04/V05/V06/V08. La demostración puede reemplazar el corpus por el ejemplo; las sesiones sin exportar y los borradores no aplicados son volátiles. No introducir datos personales. Los resultados son descriptivos, no causales ni intervalos de confianza; no existe verificación externa de registros.

Evidencia: 1,521 pares de corpus, 7,056 completaciones BigInt, 12,168 entregables aceptados; 78 discrepancias del conteo absoluto fuera de su dominio resueltas (20 falsas admisiones, 58 omisiones). R020 recuperó dos scripts históricos por identidad Git y ejecutó 211 controles deterministas y 26 scripts Chromium (117 etiquetas PASS), todos con código 0 sobre HTML SHA-256 f5868b743eac72f1316a55abb506fadf83797662474ac71be8862652cc506ecb. Base R018: 6ac1afb38606fc944c06aeac59e6c052aaa54d86. No se modificó el HTML candidato de R019. Despliegue de R020 pendiente al corte de esta evidencia. La cobertura de contratos permanece 26/20 roles, no acreditación independiente ni autonomía multiagente.


## R021 — Recuperación de sesiones colaborativas

Base R020 c79140b0291770cae55ea34f60ca6818cacbd5d5, despliegue SUCCESS. 227 controles deterministas y 27 scripts Chromium exit 0 (122 etiquetas PASS); 16 y 5 nuevos respectivamente. Prueba adicional: 500 eventos recuperados, 501 rechazados. HTML SHA-256 b24ba1d8a2ede12fcd3705b54a31c50ba16f83a8c2e2a8e49b869a9eb646ad90. Pruebas offline, no verificación HTTP ni evaluación humana independiente. El token originalmente ofrecido en un rechazo STALE_INPUT no existe en la traza; se reproduce el rechazo con un token inválido de sustitución, no se recupera el token original. La coherencia de una traza no prueba autenticidad. Despliegue R021 pendiente al corte.


## R022 — Memoria operativa por compatibilidad de contratos

Base R021 2f3ef896bed092c61db47b13149905e7a05cce17, despliegue SUCCESS. 16 controles deterministas nuevos y 6 grupos de navegador nuevos. Regresión local: 243 pruebas deterministas, 28 scripts Chromium exit 0, 128 etiquetas PASS; 371 controles. SHA-256 del HTML final 6e8fbbe2ea2c827939711f19ebd6534ae68b16067bde1fac42fb42df6640e450. Se rechaza la transferencia de resultados con la misma suma y diferentes datos aun si coinciden las respuestas de los antecesores inmediatos. Se conserva la diferencia de orden de arrays y no se usa la igualdad de revisiones como prueba de equivalencia. Los 69 archivos no documentales de la base local coinciden por Git con R021; cinco documentos y manifiesto se toman de la base remota. Los tests de navegador usan page.set_content offline, no son verificación HTTP ni evaluación humana independiente. No hay persistencia automática de memoria ni agentes autónomos. Despliegue R022 pendiente al corte.


## R023 — Índice de experiencias científicas

Base R022 34786e91d9be99c29ae7e8b74b7cab0162d29aa2, despliegue SUCCESS. 258 pruebas deterministas, 29 scripts Chromium exit 0, 134 etiquetas PASS; 392 controles. Siete trazas de 500 eventos ocuparon 947868 caracteres; la octava se rechazó atómicamente. Exportación e importación BYTE_EXACT en página nueva. HTML SHA-256 0dd8f55a51a251c818f5e588896b48438558015ae1f5d4b4546263e04e5cb578. Regresión offline page.set_content; no verificación HTTP ni evaluación independiente. Se recuperaron dos pruebas históricas y los 71 archivos no documentales de R022 coinciden. El parche reproduce siete archivos; la primera preparación de reconstrucción omitió ejemplos/iris, se corrigió y se verificó de nuevo. Despliegue R023 pendiente al corte.


## R024 — Genealogía de reutilización

Base R023 5bb42de98c2678fb2ccd96fc1381c3348f06fe9b, despliegue SUCCESS. 14 controles deterministas y 7 grupos de navegador nuevos. Regresión: 272 pruebas deterministas, 30 scripts Chromium exit 0, 141 etiquetas PASS; 413 controles. SHA-256 HTML 81c2521e8b6e6faf6809460f0c5471eefc98ed5b4db386059e866be5f3a93162. Se verificó reconstrucción exacta de siete archivos desde el parche. Los 73 archivos no documentales de la base coinciden con R023; se conservan los documentos remotos. Pruebas offline page.set_content, sin verificación HTTP ni evaluación humana independiente. Despliegue R024 pendiente al corte.


## R025 — Genealogía entre generaciones

Base R024 a693bf6233bb76def0ff8abdba5e47bb35dba411, despliegue SUCCESS. Regresión: 289 pruebas deterministas, 31 scripts Chromium exit 0, 148 etiquetas PASS, 437 controles; 17 pruebas deterministas y siete grupos de navegador nuevos. SHA-256 HTML fdebfe4ecedc9721995d6bfedf8d4b0a7edc119474074a4adcee3b17e3a8a35a. Siete archivos reconstruidos exactamente desde parche. Los 75 archivos no documentales de R024 coinciden por Git; se preservan cinco documentos remotos y se actualiza manifiesto. Pruebas offline page.set_content, no verificación HTTP ni evaluación independiente. Despliegue R025 pendiente al corte.


## R026 — Recuperación genealógica profunda

Base R025 d8e4bbcaa46e486c2e3875b5a5f9f1af501a9f19, despliegue SUCCESS. Regresión: 300 pruebas deterministas, 32 scripts Chromium exit 0, 153 etiquetas PASS; 453 controles. Nuevas: 11 pruebas deterministas y cinco grupos de navegador. HTML SHA-256 6dc38bcd44a56f5433b405ebddb21b2b92d9b8291c34185bd86d5ea1496808bb. Reconstrucción de siete archivos desde parche: hashes coincidentes. Los 77 archivos no documentales coinciden por Git con R025; se conservan documentos remotos y se excluyen los dos scripts locales implement.py y package.py. Pruebas offline page.set_content, sin verificación HTTP ni evaluación independiente. Despliegue R026 pendiente al corte.


## R027 — Conciliación de múltiples genealogías

Base R026 b331bab1555ca218321ee800c663f8529071083b, despliegue SUCCESS. 313 pruebas deterministas, 33 scripts Chromium exit 0, 159 etiquetas PASS; 472 controles. Nuevas: 13 pruebas deterministas y seis grupos de navegador. HTML SHA-256 eeb9466e0cd994fdc50f0d9dd4aa4544cb9fa81f142c2da7eaef3de2bcb1126f. Dos raíces con un antecesor compartido: cuatro instancias iniciales, tres nodos únicos, dos relaciones; reducción de instancias 25%, no de bytes. Parche reconstruye siete archivos. Los 79 archivos no documentales de R026 coinciden por Git; documentos remotos conservados. Regresión offline page.set_content; no HTTP real ni evaluación independiente. Despliegue R027 pendiente al corte.


## R028 — Reconciliación semántica

Base R027 198449053542f47797eb977ee79a5630636c51c8, despliegue SUCCESS. 328 pruebas deterministas, 34 scripts Chromium exit 0, 163 etiquetas PASS; 491 controles. Nuevas: 15 deterministas y cuatro grupos de navegador. HTML SHA-256 20a7db68755156e76137a03ace14e0d10a0a1558f9fe716abeb368a83a495dc9. Parche reconstruye siete archivos; 81 archivos no documentales de la base coinciden por Git. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R028 pendiente al corte.


## R029 — Puente semántico dirigido

Base R028 41e3737e0692a7a32fac87f54d7f385112008228, despliegue SUCCESS confirmado. 341 pruebas deterministas, 35 scripts Chromium exit 0, 167 etiquetas PASS; 508 controles. 13 pruebas deterministas nuevas (incluidos 196 pares de vectores binarios y 392 propuestas) y cuatro grupos de navegador nuevos. Registros completos recuperados de la ejecución anterior, sin afirmar una segunda ejecución integral. HTML SHA-256 69f4957a1f4eb92b1904239ac5d9554955ee9310a514aeb5c5d0a6f5af95bed6. Parche reconstruye 91 archivos de la distribución local, siete nuevos o modificados. 83 archivos no documentales de la base R028 coinciden por Git; documentación remota preservada. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R029 pendiente al corte.


## R030 — Catálogo de puentes semánticos

Base R029 b1beb7bc6eabd28fa46c192e74fa4b36fff30eae, despliegue SUCCESS confirmado en ronda anterior. Regresión recuperada: 356 pruebas deterministas (excluye resumen), 36 scripts Chromium exit 0, 171 etiquetas PASS; 527 controles. 15 pruebas nuevas; 256 decisiones exhaustivas en dos revisiones del instrumento (32 propuestas, 224 rechazos esperados). Cuatro controles de navegador nuevos. HTML SHA-256 6865a2ec1e8a49cc6e6e444a4f51757ce2771381d876f56d9d6e821891666d65. Evidencia de ejecución anterior, no segunda regresión. Reconstrucción local desde R029: 93 archivos BYTE_EXACT, siete modificados/nuevos. 85 archivos no documentales de la base coinciden por Git. Pruebas offline page.set_content; no verificación HTTP ni evaluación independiente. Despliegue R030 pendiente al corte.


## R031 — Composición verificable de puentes

Base R030 2a6f77b22d4de103bd1cff0b6b5726e1ee482181, despliegue SUCCESS confirmado en ronda anterior. Regresión reejecutada: 372 pruebas deterministas con --core-only (sin etiqueta resumen), 37 scripts Chromium exit 0, 171 etiquetas PASS, 543 controles. Corrección de conteo histórico: los registros locales R030 contienen 165 etiquetas de navegador, no 171; total corregido 521. Delta observado +16 deterministas y +6 navegador. Una ejecución adicional sin --core-only agotó el tiempo de herramienta; no se contabiliza. HTML SHA-256 6a4510f76a3e1516398595d70dfdb2723287bedb5d7d8c72f98d17342f28090c. Reconstrucción exacta 95 archivos locales, ocho modificados o nuevos. 87 archivos no documentales de R030 coinciden por Git, documentos históricos remotos preservados. Pruebas offline page.set_content; no HTTP real ni evaluación independiente. Despliegue R031 pendiente al corte.


## R032 — Calculadora de rutas semánticas

Base R031 10aa1e6487e1bc306051ccd4c0a8de92de8e6eb9, despliegue SUCCESS confirmado en ronda anterior. Regresión: 385 controles deterministas recuperados de ejecución anterior, sin contar etiqueta resumen; navegador reejecutado 38/38 scripts exit 0, 177 etiquetas PASS; total 562. Dos tandas agotaron el tiempo de herramienta, se completaron sólo los recorridos pendientes. HTML SHA-256 6c4795d74e42037d50d555f1ae1f961a9a4dbf0a2f67d9b02f9fec1c226be0f9. Reconstrucción exacta de 97 archivos locales, siete nuevos o modificados. Los 89 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content; no HTTP real ni evaluación independiente. Despliegue R032 pendiente al corte.


## R033 — Costo semántico multidimensional

Base R032 044b1aada74d8d8bf7cb35b2a3f32f04c86048be, despliegue SUCCESS observado. Regresión ejecutada: 399 controles deterministas (excluye resumen) y 39/39 scripts Chromium exit 0, 183 etiquetas PASS, total 582. Una tanda agotó el tiempo de herramienta; los recorridos pendientes se completaron por separado. HTML SHA-256 df29c0f239a23bab74040b33a25bb5f64d5e08dde425c9af7468995e3116072e. Reconstrucción exacta de 99 archivos locales, siete nuevos o modificados. 91 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R033 pendiente al corte.


## R034 — Alternativas y frontera de Pareto

Base R033 887c3c58241af5364e8c9551636acb5a6db92506, despliegue SUCCESS observado. Regresión ejecutada: 413 controles deterministas (excluye resumen), 40/40 scripts Chromium exit 0, 189 etiquetas PASS, total 602. 14 deterministas y seis de navegador nuevos. Una prueba inicial incluyó por error el ID de una copia en lista de originales; se corrigió el fixture y se reejecutó. HTML SHA-256 72b8e8e8326e00e2fd1f3719916a43947efba3303ae487c1bf097006b82bdc5a. Reconstrucción exacta 101 archivos locales, siete modificados/nuevos. 93 archivos no documentales de la base coinciden por Git; se preservan documentos remotos. Pruebas offline page.set_content; sin HTTP real ni evaluación independiente. Despliegue R034 pendiente al corte.


## R035 — Valor de auditoría en rutas semánticas

Base R034 2a98a0b0eed3eaa2e05ad1a5c852a8eaa993406e, despliegue SUCCESS observado. Regresión: 426 deterministas (excluye resumen), 41 scripts Chromium exit 0, 201 etiquetas de navegador; 627 controles. 13 pruebas deterministas y seis controles de navegador nuevos, incluidos 101 pesos enteros. Corrección R034: seis etiquetas PASS: de transfer_browser.py no contadas por el patrón PASS seguido de espacio; 195 controles de navegador y 608 totales, delta R035 +19. Criterio PASS o PASS: al inicio de línea, sin resúmenes. HTML SHA-256 2a2668a05b7f3193983d5da84b363cfd5ba5c6b86ec1805d5ca6f778f13fa31f. Reconstrucción exacta 103 archivos locales, siete modificados/nuevos. 95 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content; no HTTP real ni evaluación humana independiente. Despliegue R035 pendiente al corte.


## R036 — Valor marginal del conocimiento

Base R035 b0a0f9739040de994e09d55d30921c1daac8c7e3, despliegue SUCCESS observado. Regresión: 441 deterministas (excluye resumen), 42 scripts Chromium exit 0, 206 etiquetas de navegador; 647 controles. 15 pruebas deterministas y cinco controles de navegador nuevos, incremento +20 respecto a R035 (627). HTML SHA-256 6a3dc04a2751795d5c60b189b16c4d0b0f7e28b402f0063a9b97fc2b85f3b015. Reconstrucción exacta 105 archivos locales, siete modificados/nuevos. Los 97 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content; no HTTP real ni evaluación humana independiente. Despliegue R036 pendiente al corte.


## R037 — Ledger acumulativo de conocimiento

Base R036 8d154cdb24765caaa1ee8fca90fde31c0a065fd0, despliegue SUCCESS observado. Regresión: 457 controles deterministas (excluye resumen), 43 scripts Chromium exit 0, 211 etiquetas de navegador; 668 combinados. 16 deterministas y cinco controles de navegador nuevos; incremento +21 frente a R036 (647). HTML SHA-256 79fa2b2fbce65b31525b7703af6746f6e2fe2753cf6d13b779505e1f710edd4e. Reconstrucción exacta 107 archivos locales, siete nuevos o modificados; 99 archivos no documentales de la base coinciden por Git. Documentación remota preservada. Pruebas offline page.set_content, no HTTP real ni evaluación independiente. Despliegue R037 pendiente al corte.


## R038 — Recuperación indexada de conocimiento histórico

Base R037 3199d87df24fbdf39d9eef1519451f3f4ded1a07, despliegue SUCCESS observado. Regresión: 469 controles deterministas (excluye resumen), 44 scripts Chromium exit 0, 216 etiquetas PASS o PASS: de navegador; total 685. Nuevos: 12 deterministas y cinco de navegador, incremento +17 respecto a 668. Prueba de 12 huellas distintas con misma suma: 12 consultas con un candidato y una con cero. Reducción 91.67% de candidatos examinados respecto a revisar 12 unidades en una búsqueda compatible; no mide tiempo ni costo de construir el índice. HTML SHA-256 c46b7ee8cfbc6b7a2dffa04d42f99509c75e972f46c1564677ef1b5e96b649ae. Reconstrucción exacta 109 archivos locales, siete nuevos/modificados. 101 archivos no documentales de la base coinciden por Git; documentación remota preservada. Pruebas offline page.set_content, sin HTTP real ni evaluación independiente. Despliegue R038 pendiente al corte.


## R039 — Índices semánticos secundarios

Base R038 206a73d283d5fb1ab84acd5b439e97ed41b7709e, despliegue SUCCESS observado. Regresión ejecutada: 483 controles deterministas (excluye resumen), 45 scripts Chromium exit 0, 221 etiquetas PASS o PASS: de navegador; total 704. Nuevos: 14 deterministas y cinco de navegador, incremento +19 respecto a R038 (685). Corrección: 13 familias, no 12, según conteo directo de la taxonomía. Pruebas incluyen 110 coincidencias con 100 mostradas y truncamiento explícito. HTML SHA-256 7a328ed3f35fe33763361be9d86884f9c10da6a43bfbc10587160ec153b40f16. Reconstrucción exacta de 111 archivos locales, siete nuevos/modificados; 103 archivos no documentales de la base coinciden por Git. Pruebas offline page.set_content; no HTTP real, evaluación independiente ni medición de velocidad. Despliegue R039 pendiente al corte.


## R040 — Relevancia semántica multidimensional

Base R039 862641b0ff6c80451b65418c7ef16043aea850e2, despliegue SUCCESS observado previamente. Regresión: 495 deterministas acreditados en ejecución anterior (excluye resumen), 46 scripts Chromium exit 0, 227 etiquetas PASS o PASS:; total 722. Primeros 15 scripts acreditados previamente, 31 pendientes ejecutados en esta ronda, intento interrumpido anterior excluido. Nuevos: 12 deterministas y seis de navegador; incremento +18 sobre 704. HTML SHA-256 0bb30db2bf54b448ef4b0536b05faf2d26c28b8e22a9ee89b1abf8c7022effad. Reconstrucción exacta de 113 archivos locales, siete modificados/nuevos; 105 archivos no documentales de la base coinciden por Git. Documentos remotos preservados. Pruebas offline page.set_content, sin verificación HTTP ni evaluación independiente. Despliegue R040 pendiente al corte.


## R041 — Historial de ocurrencias de conocimiento

Base R040 0b881efc15b4ade12f6360b1bfcc6f352ea9af34, despliegue SUCCESS observado previamente. Regresión: 508 deterministas acreditados anteriormente (excluye resumen), 47 scripts Chromium exit 0, 232 etiquetas PASS o PASS:, total 740. Se completaron 30 pendientes y se conservaron 17 previos; intento interrumpido excluido. Incremento +18 frente a R040. Dos scripts históricos recuperados y verificados por Git. HTML SHA-256 69277245d64a42ac782971eb57652d6b50b16e948489bed2ebd195e0a8bf3b1f. Reconstrucción exacta de 115 archivos locales antes de actualizar tests/results.txt; seis hashes funcionales verificados. Base local de 113 archivos con siete discrepancias documentales/de evidencia (cinco documentos, manifiesto y registro de pruebas). Se preservan documentos remotos, se sustituye registro por evidencia nueva. Pruebas offline page.set_content, sin verificación HTTP ni evaluación independiente. Despliegue R041 pendiente al corte.

## R042 — Guardado local en origen real

Base R041 5bf79748479d6ffa3f1f66c5361049e3cd25c6e3; HTML publicado idéntico al de R041 por SHA-256, comprobado por HTTP. Los cinco fallos se reprodujeron en el sitio publicado de R041 con datos ficticios, automatizando la interfaz mediante JavaScript, con confirm() sustituido y, en parte de los casos, marcos del mismo origen; los datos se retiraron al terminar. Regresión reejecutada completa sobre el HTML final: 508 deterministas (excluye resumen), 48 scripts Chromium exit 0, 238 etiquetas PASS o PASS: de navegador; total 746, incremento +6 frente a R041 (740). Los seis controles nuevos usan localStorage y eventos storage reales entre pestañas sobre HTTP en 127.0.0.1; la misma prueba falla sobre R041. Entorno: Windows 11, Python 3.15.2, Node 26.13.0, Playwright 1.66.1; scripts lanzados en paralelo, no mediante run_all.py. Un primer intento de navegador falló en 38 scripts porque fijan /usr/bin/chromium; se excluye y se repitieron los 48 con un adaptador externo de ruta, sin modificar esas pruebas. HTML SHA-256 b37400a952d453b79a6cdce524a5995270b55ca7fc112dfbbd29792db1f2a529. La comprobación previa a escribir reduce, pero no elimina, una carrera entre dos pestañas que escriban a la vez: localStorage no ofrece transacciones. No se probaron Firefox, Safari, modo privado ni cuota agotada. Sin evaluación humana ni independiente. Publicación y despliegue R042 pendientes al corte.

## R043 — Almacenamiento lleno o bloqueado y Firefox

Base R042 039a906a9ce860ac5ecb2f3b58fadd2ca3ba6dda. Despliegue R042 confirmado: HTML publicado idéntico por SHA-256 (b37400a952d453b79a6cdce524a5995270b55ca7fc112dfbbd29792db1f2a529) y seis controles entre pestañas aprobados en el sitio publicado. Los fallos de R043 se observaron sobre R042 en Chromium 161 y Firefox 162, con cuota realmente agotada en HTTP sobre 127.0.0.1; el bloqueo se simula haciendo que localStorage lance SecurityError. La prueba nueva falla sobre R042. Regresión reejecutada completa sobre el HTML final: 508 deterministas (excluye resumen), 49 scripts Chromium exit 0, 242 etiquetas PASS o PASS: de navegador; total 750, incremento +4 frente a R042 (746). Aparte, no sumados al total: en Firefox pasan los cuatro controles de cuota y los seis de R042, estos últimos con una copia temporal de la prueba. El resto de la regresión no se ejecutó en Firefox. Entorno: Windows 11, Python 3.15.2, Node 26.13.0, Playwright 1.66.1; scripts lanzados en paralelo, con adaptador externo para la ruta fija /usr/bin/chromium. HTML SHA-256 c9e44394b2846c91ce4999fe63dd8a1dee288ba7bf8765c0ea62ae6c2edf14b8. Aviso comprobado en ancho de 390 px sin desborde. No se probaron Safari, modo privado real ni lector de pantalla. Tras recargar después de un fallo se recupera la última copia que sí se guardó, no las ediciones perdidas. Sin evaluación humana ni independiente. Publicación y despliegue R043 pendientes al corte.
