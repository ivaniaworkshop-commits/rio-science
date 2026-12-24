# Gremio científico — consolidación de aprendizaje operativo

Estado: 20 roles funcionales emulados, 18 ejercitados y 2 parciales (Pedagogo y Replicador). No son agentes autónomos, ni entrenamiento de pesos ni validación independiente.

| Método reutilizable | Evidencia de origen | Guarda |
|---|---|---|
| Recorrer la UI desde expediente vacío y exportar | LAB R001–R003; paridad y Simpson | No sustituir observación por JSON fabricado; no confundir paso revisado y acreditación. |
| Explicar requisitos de contraste | LAB R001 | No cerrar automáticamente ni cambiar reglas de G02. |
| Seleccionar fuentes por nombre | LAB R002 | Referencia no equivale a verificación. |
| Registrar proposición derivada por separado | LAB R003 | Genealogía no equivale a dependencia ni transferencia de sustento. |
| Comparar algoritmos con oráculo y casos fuera de dominio | Gremio R001/R002 | Sondas no equivalen a tiempo; réplica local no equivale a independencia. |
| Medir fricción en tareas equivalentes | Gremio R002 | 88→82 acciones, 6/88=6.82%; JSON e informe idénticos en ese caso. No extrapolar. |
| Calibrar discrepancias sobre rúbrica | Gremio R002 | 12 casos sintéticos; no inferir concordancia humana. |
| Separar raíces de fuentes y reconciliar contraejemplos | Gremio R003 | Orígenes declarados disjuntos no demuestran independencia real; un resultado refutado no se convierte en acreditado por cerrar objeción. |
| Transferir método a otra disciplina | Gremio R004 | Corpus ficticio, no revisión bibliográfica real; contar documentos no equivale a estimar efecto. |

| Componer acciones consecutivas equivalentes | Gremio R006 | 82→73 acciones; exportaciones BYTE_EXACT; no confundir revisión con acreditación. |
| Reutilizar texto sólo en destino vacío | Gremio R007 | 95 caracteres evitados, 73 acciones; hashes de exportación coincidentes; no sincronizar ni inferir genealogía. |

Procedimiento: recuperar → verificar manifiesto → diseñar dominio y oráculo → ejecutar → registrar trazas → contrastar → reconciliar → exportar y leer → comprobar equivalencia → documentar límites. Reusar antes de inventar otra capacidad.

Deuda: prueba humana de comprensión, evaluación independiente, guardado en origen real, traducción técnica completa y lector de pantalla. No declarar v3.0 certificada.


## R010 · Práctica adaptativa por competencias

En Aprender, abre Práctica adaptativa por competencias. Incluye 30 casos bilingües ficticios: 18 de práctica (hasta tres por dominio) y 12 de transferencia (dos por dominio). Diagnostica los seis dominios antes de repetir, exige dos aciertos consecutivos en casos distintos y difiere la retroalimentación de transferencia hasta terminar. Los dominios son genealogía, refutación, causalidad, calibración, incertidumbre y reconciliación. Exporta la sesión en JSON al concluir; el expediente científico, sus marcas y su historial no cambian. La sesión sólo vive en memoria; recargar la pierde si no se ha exportado. El banco de respuestas es visible en el código offline, no es una prueba ciega. Las políticas emuladas no acreditan comprensión humana ni entrenamiento de pesos. El scheduler generaliza la estrategia de R009; no reutiliza su código Python ni sustituye su oráculo. El catálogo y motor científico no cambian.


## R011 · Misiones científicas ejecutables

Seis tareas bilingües producen entregables estructurados: raíces/pares admisibles, contraejemplo y cuadrado, conteos agregados y estado causal, concordancia y kappa, límites de incertidumbre, y brechas resueltas/pendientes. Las referencias se calculan a partir de datos sintéticos. La traza conserva intentos erróneos y correcciones; un borrador modificado no es un nuevo resultado validado. Sesión separada del expediente y práctica adaptativa; exportación JSON voluntaria. No acredita competencia humana ni valida demostraciones libres. La rúbrica y las referencias son visibles en el código offline.

### R012 — Contratos de colaboración

Caso ficticio de paridad con cinco roles secuenciales: T01→T02/T03→T04→T05. Cada entrega aceptada registra revisión de fuente, revisiones de entradas y revisión propia. El cambio de fuente invalida transitivamente los resultados; una entrega rechazada no elimina la última aceptación; repetir una entrega vigente es idempotente. El export conserva intentos y revisiones. No constituye runtime multiagente ni prueba independiente.

### R013 — Generalización e invalidación selectiva

El motor `RioCollaboration.createGraph` acepta definiciones locales de confianza (fuentes, tareas, dependencias y funciones de referencia), valida el DAG y evalúa vigencia en orden topológico. El segundo grafo conserva una rama cuando cambia otra: U01 vigente, U02–U05 invalidados; 4/5 entregables requieren revalidación, no 5/5. La revisión de B pasa de suma 9 a 12; la suma combinada pasa de 21 a 24 y la relación de A_GT a EQUAL. El aprendizaje reutilizable es conservar resultados cuya procedencia y dependencias no cambiaron. La interfaz no es todavía un editor arbitrario de grafos y las trazas son simulaciones sin firma.

### R014 — Planificador adaptativo por objetivo

`plan(targets)` calcula el cierre transitivo de tareas necesarias, distingue vigentes reutilizables, listas, bloqueadas y fuera de alcance. Prioriza tareas listas por número de descendientes pendientes distintos, con desempate por orden topológico. La recomendación no ejecuta ni acredita resultados. Una revisión de B conserva U01 y replantea U02–U05. Se permite elegir un objetivo en la interfaz y saltar a la tarea sugerida. No es una estimación de tiempo ni un planificador de agentes autónomos.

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

Se recuperan los entregables vigentes y pendientes mediante replay y comparación estructural del reporte completo. El motor preserva las 26 vinculaciones existentes sin sumar contratos. Base R020 c79140b0291770cae55ea34f60ca6818cacbd5d5, despliegue SUCCESS. 227 controles deterministas y 27 scripts Chromium exit 0 (122 etiquetas PASS); 16 y 5 nuevos respectivamente. Prueba adicional: 500 eventos recuperados, 501 rechazados. HTML SHA-256 b24ba1d8a2ede12fcd3705b54a31c50ba16f83a8c2e2a8e49b869a9eb646ad90. Pruebas offline, no verificación HTTP ni evaluación humana independiente. El token originalmente ofrecido en un rechazo STALE_INPUT no existe en la traza; se reproduce el rechazo con un token inválido de sustitución, no se recupera el token original. La coherencia de una traza no prueba autenticidad. Despliegue R021 pendiente al corte.


## R022 — Memoria operativa por compatibilidad de contratos

Memoria conservadora por compatibilidad de entradas y cierre transitivo: propuesta de borrador, nunca acreditación. Los veinte roles y 26 contratos se conservan. Base R021 2f3ef896bed092c61db47b13149905e7a05cce17, despliegue SUCCESS. 16 controles deterministas nuevos y 6 grupos de navegador nuevos. Regresión local: 243 pruebas deterministas, 28 scripts Chromium exit 0, 128 etiquetas PASS; 371 controles. SHA-256 del HTML final 6e8fbbe2ea2c827939711f19ebd6534ae68b16067bde1fac42fb42df6640e450. Se rechaza la transferencia de resultados con la misma suma y diferentes datos aun si coinciden las respuestas de los antecesores inmediatos. Se conserva la diferencia de orden de arrays y no se usa la igualdad de revisiones como prueba de equivalencia. Los 69 archivos no documentales de la base local coinciden por Git con R021; cinco documentos y manifiesto se toman de la base remota. Los tests de navegador usan page.set_content offline, no son verificación HTTP ni evaluación humana independiente. No hay persistencia automática de memoria ni agentes autónomos. Despliegue R022 pendiente al corte.


## R023 — Índice de experiencias científicas

Índice rio-experience-index/1: conserva trazas completas revalidadas, deduplica reportes estructuralmente iguales y conserva historiales distintos aunque los resultados coincidan. Las propuestas están limitadas a misión, objetivo y entradas transitivas compatibles. IDs locales no autentican procedencia ni independencia; no se heredan aceptaciones ni se conserva todavía el vínculo persistente entre borrador reutilizado y aceptación. 20 roles y 26 contratos sin cambios.


## R024 — Genealogía de reutilización

La genealogía registra el origen al copiar y verifica el prefijo y contrato al entregar. El paquete rio-reuse-genealogy/1 incluye sesión, orígenes completos deduplicados y enlaces; el índice puede reemplazarse sin perder el origen inmediato. No autentica autoría ni demuestra descubrimiento o independencia. Los borradores no entregados son volátiles, no se conserva una cadena transgeneracional completa; si falla registrar el enlace, se avisa sin revocar la entrega científica. 20 roles y 26 contratos sin cambios.


## R025 — Genealogía entre generaciones

Grafo portable rio-reuse-ancestry/1: cada nodo preserva sesión y vínculos a antecesores. Deduplicación por historial y enlaces, no por igualdad de respuesta. Límites: 64 nodos, 128 enlaces, 16 aristas de profundidad, 32 enlaces por nodo, 500 eventos por sesión y un millón de caracteres. Cadena de 17 nodos comprobada. Los orígenes sin enlaces tienen genealogía desconocida. La consulta actúa sobre la experiencia raíz importada, no busca automáticamente todos los antecesores. La exportación es manual; no autentica autoría, independencia ni fuentes reales. 20 roles y 26 contratos conservados.


## R026 — Recuperación genealógica profunda

ancestrySearch conserva candidatos distintos aunque coincidan las respuestas. Reutiliza memoryReports y valida todos los nodos. La función anterior ancestryQuery continúa limitada a la raíz para mantener compatibilidad. captureAncestry acepta un origen opcional; preserva su subgrafo. Se comprobó una respuesta disponible sólo a distancia dos y la selección de un origen alternativo. No hereda aceptación ni acredita independencia. Límites R025 y 20 roles/26 contratos sin cambios; persistencia manual.


## R027 — Conciliación de múltiples genealogías

Bosque portable rio-reuse-forest/1: hasta 12 paquetes raíz, 64 nodos y 128 relaciones agregadas; un millón de caracteres, límites de sesión y profundidad R025. Deduplicación de nodos por sesión y enlaces remapeados, preservando raíces distintas. Consulta todos los nodos de misión compatible; una propuesta por nodo/tarea y raíces de pertenencia. Captura el subgrafo seleccionado. Divergencias entre respuestas aceptadas de raíces comparables por misión y contrato se marcan DIVERGENT_RESULTS_CONTEXT_REQUIRED, no contradicción; independencia UNKNOWN. Exportación manual, sin autoridad ni autenticación de fuentes. 20 roles y 26 contratos conservados.


## R028 — Reconciliación semántica

forestReconcile genera rio-forest-reconciliation/1: hasta 66 pares de 12 raíces. Separa entradas transitivas, respuestas vigentes y trayectoria. Complementariedad requiere tareas vigentes exclusivas en ambas raíces e igualdad de todas las entradas de misión. Igualdad contractual no prueba identidad real; contextos distintos se conservan aunque coincidan respuestas. Misiones distintas: comparabilidad desconocida. SUPERSESSION_IN_REPLAY requiere prefijo estricto, invalidación explícita y nueva aceptación vigente; no establece autoría ni autoridad entre investigaciones. INVARIANT_CONFLICT es una guarda no observada en trazas válidas. No fusiona ni acepta entregables. Independencia UNKNOWN. 20 roles y 26 contratos sin cambios.


## R029 — Puente semántico dirigido

OBS_BINARY_ORIGINALS_TO_INTEGER_SUM/1: puente unidireccional observacional → comparación, por grupo A/B. Reproduce ambas trazas, exige V03/V04/V05 vigentes, excluye copias, rechaza faltantes del grupo y vectores que difieren en orden o valores. El conteo de positivos equivale a la suma de originales binarios completos. verifyBridgeReceipt recalcula rio-semantic-bridge/1 y contrasta toda su estructura; límite de un millón de caracteres. El recibo no registra uso posterior. No transfiere tasas, causalidad, identidad real de fuente, autoría ni aceptación. Independencia UNKNOWN. Conserva 20 roles y 26 contratos.


## R030 — Catálogo de puentes semánticos

Registro cerrado de dos puentes versionados: OBS_BINARY_ORIGINALS_TO_INTEGER_SUM/1 y LOOKUP_MEMBERSHIP_TO_INTEGER_SUM/1. El segundo proyecta bits de pertenencia ordenados de práctica (A) y transferencia (B), con W02/W03 vigentes y W07 adicional para B. Comprueba pertenencia exacta y concordancia con la réplica de transferencia, no valores de consulta ni costos. No transfiere aceptación, tasas, causalidad, aprendizaje humano ni identidad real. Recibo rio-semantic-bridge/1 revalidado por despacho de identificador; compatible con R029. Metadatos descriptivos, no código importado. Consulta de sólo lectura. 20 roles y 26 contratos conservados.


## R031 — Composición verificable de puentes

Tres puentes versionados, 20 roles y 26 contratos. El nuevo puente requiere U01/U02 y V01/V03 vigentes, excluye copias y conserva denominadores. La composición exige un prefijo exacto y ambas aceptaciones intermedias posteriores a la propuesta, sin revisiones intermedias. Reproduce los recibos y vínculos; no acredita uso humano, identidad externa, independencia, causalidad ni aceptación final. Se descartó paridad porque su corpus fijo no admite los vectores de pertenencia.


## R032 — Calculadora de rutas semánticas

semanticRoutes enumera rutas simples del catálogo cerrado de tres puentes y cuatro misiones: 16 pares ordenados, cuatro rutas no triviales, cuatro identidades y ocho sin ruta. Excluye ciclos; paridad permanece aislada. Ordena por número de saltos, no costo observado. Revalida trazas opcionales con límite agregado de un millón de caracteres; expone bloqueos y propuestas parciales. La única cadena de dos saltos exige primer recibo y composeBridges. No crea observaciones, no transfiere aceptación, no prueba uso humano, autoría ni independencia. No exporta un formato de ruta adicional. Conserva 20 roles y 26 contratos.


## R033 — Costo semántico multidimensional

semanticRouteCosts conserva semanticRoutes y añade un modelo normativo: D cuenta prerrequisitos no vigentes con cierre transitivo, deduplicados por misión/tarea; V estima una unidad por verificación de puente, una por composición y una por validación de salida pendiente; P cuenta la unión de categorías no transferidas en las salidas proyectadas, no bytes ni entropía; R cuenta tres garantías no resueltas (autoría, identidad real de fuente, independencia), no probabilidad. D/V desconocidos son null. Sólo propuestas admisibles con datos completos reciben puntuación. ALREADY_CURRENT no requiere nueva transferencia. Los bloqueos y propuestas parciales no se puntúan incluso con peso cero. Caso comprobado D=0,V=5,P=8,R=3: costo 16 con pesos iguales, 46 con pesos 9,2,3,4. D y V pueden solaparse; R es constante en el catálogo actual. Sólo existe una ruta simple por cada par alcanzable: no se acredita comparación entre alternativas reales. No mide tiempo ni riesgo real. No se ejecutan contratos ni transfieren aceptaciones. Los pesos no se persisten. Conserva 20 roles, 26 contratos y tres puentes.


## R034 — Alternativas y frontera de Pareto

Cuarto puente LOOKUP_MEMBERSHIP_TO_OBS_COUNTS/1: instrumento → observación, exige W02/W03/W07 vigentes, verifica pertenencia y réplica, originales completos y vectores ordenados iguales; aplica dependencias de V04/V05. El catálogo ampliado bridgeCatalog(true) conserva tres puentes históricos por defecto. semanticRoutePareto usa alternativas ampliadas y minimiza D,V,P,R por objetivo (mismo conjunto de tareas pendientes del destino). Empates y alternativas no dominadas se preservan; incompatibles y desconocidas se excluyen. La recomendación ponderada se restringe a la frontera de un solo objetivo. Caso probado: directa (0,3,8,3), compuesta (0,5,8,3), costos 14 y 16 con pesos iguales. Reducción de unidades V 40%; costo 12.5%, no tiempo real. La auditoría intermedia no está valorada; no se acredita superioridad científica. La nueva ruta indirecta instrumento → observación → comparación no tiene composición soportada. No se infieren aceptaciones, autoría, independencia ni equivalencia de fuentes. Conserva 20 roles y 26 contratos.


## R035 — Valor de auditoría en rutas semánticas

semanticRouteValue añade A, enlaces distintos de contratos intermedios revalidados, a la frontera que minimiza D,V,P,R y maximiza A. A es null para rutas excluidas. Sólo las cadenas con recibo revalidado reciben crédito intermedio. A=0 directa y 2 compuesta, costos 14 y 16; ambas no dominadas en cinco dimensiones. Costo neto normativo = C - w_A*A. Peso 0 favorece directa, 1 empata, 2–100 favorecen compuesta con pesos de costo iguales. Se preservan todas las recomendaciones empatadas, por mismo objetivo final. Nuevas aceptaciones por consulta = 0; nuevo conocimiento científico = UNKNOWN. No mide entropía, tiempo, calidad científica ni beneficio real. No acredita uso, autoría o independencia. Conserva 20 roles, 26 contratos y cuatro puentes.


## R036 — Valor marginal del conocimiento

knowledgeDelta compara únicamente unidades aceptadas y vigentes por misión, contrato, valores de fuentes transitivas y respuesta. Revalida todas las trazas; deduplica unidades y conserva índices de las referencias. BASELINE_AVAILABLE exige coincidencia, prefijo estructural y misma revisión de aceptación; no prueba identidad de sesión real. RECOVERY_COMPATIBLE es coincidencia sin ese prefijo/revisión; no prueba recuperación efectiva. DERIVATION_COMPATIBLE exige propuesta de puente revalidada, prefijo de destino, token vigente y aceptación posterior no idempotente. NEW_TO_BASELINE indica ausencia en la base aportada sin derivación compatible. Las dos últimas cuentan +1 marginal; coincidencia previa tiene precedencia. No se cuentan intentos rechazados ni resultados obsoletos. Límite agregado un millón de caracteres. Consulta de sólo lectura: cero aceptaciones nuevas. Novedad científica e independencia desconocidas; no se prueba autoría, uso causal ni novedad global. Conserva 20 roles, 26 contratos y cuatro puentes.


## R037 — Ledger acumulativo de conocimiento

rio-knowledge-ledger/1: hasta 12 checkpoints, 500 eventos por traza y un millón de caracteres agregados. Reproduce eventos y conserva unidades aceptadas incluso si se invalidan antes del checkpoint. Identidad contractual por misión, tarea, fuentes transitivas y respuesta. Deduplicación global con pertenencia por etiqueta; primer checkpoint y evento observado. Vigencia = unión de unidades vigentes en última traza registrada de cada etiqueta, no vigencia externa o continua. Misma etiqueta exige extensión estricta; repetición idéntica devuelve NO_DELTA. Bifurcación usa otra etiqueta. Incremento = unidades ausentes del histórico anterior; recuperación y retención comparan extremos del checkpoint, invalidaciones se registran por evento. Diferencias de respuesta bajo misma huella son guardas de invariante, no contradicción científica. Reemplazo de ledger sólo tras revalidación. Exportación manual; sin persistencia automática ni autoridad autenticada. No prueba descubrimiento, uso causal, autoría ni independencia.


## R038 — Recuperación indexada de conocimiento histórico

Índice derivado en memoria del ledger: clave estructural misión, tarea y fuentes transitivas, objetos ordenados por clave y arrays con orden preservado. Se reconstruye al agregar checkpoint o importar. Consulta restringida al objetivo y dependencias; excluye tareas vigentes y bloqueadas del destino. Reconstruye el prefijo de primera aceptación y comprueba dependencias mediante memoryReports. LEDGER_CURRENT significa vigente en algún último checkpoint registrado; HISTORICAL_ONLY conserva origen histórico. No acredita vigencia externa, independencia, identidad real de fuente, autoría ni descubrimiento. Captura revalida la propuesta y el token antes de copiar. No sobrescribe borradores ni acepta automáticamente. Conserva primer origen por unidad, no todas las ocurrencias históricas. Índice no serializado; se reconstruye desde trazas, persistencia manual. Límites R037 sin cambios.


## R039 — Índices semánticos secundarios

explore añade índices derivados en memoria por contrato, familia y procedencia. Taxonomía explícita de 26 contratos en 13 familias. Consulta dependencias transitivas en ambas direcciones y entradas de cuatro puentes registrados. Deduplica unidades, conserva relaciones; clasifica EXACT_FOOTPRINT_REVALIDATION_REQUIRED, DIFFERENT_CONTEXT, BRIDGE_HYPOTHESIS y RELATED_ONLY. Todas las filas son INSPECT_ONLY sin tokens de entrega. No se revalidan precondiciones de puentes por mera relación. Filtro API por primer origen o pertenencia vigente, no todas las ocurrencias históricas; no hay filtro de procedencia en UI. Máximo 100 filas por consulta con total y truncamiento explícito, sin paginación. Índices reconstruidos desde ledger, sin persistencia automática. R038 conserva query/capture; no se transfieren aceptaciones ni se demuestra novedad, independencia o identidad real.


## R040 — Relevancia semántica multidimensional

ledger.relevance(text,targets,track,page,pageSize): orden lexicográfico por categoría contractual, distancia mínima de dependencias locales, vigencia registrada y eventos de prefijo de origen exacto. Desconocidos se ordenan al final y serializan null; procedencia descriptiva, no independencia; valor marginal exacto cero respecto del histórico del ledger, resto desconocido. Filtra por primer origen o pertenencia vigente, no todas las ocurrencias históricas. Paginación 1–100 por página, 20 en UI, orden del conjunto completo antes de paginar; consulta y ledger deben mantenerse inalterados para estabilidad. 110 unidades recuperadas en páginas 100+10 sin duplicados. Explore/query/capture anteriores conservados. No acredita novedad, tiempo real, uso efectivo, identidad de fuente, independencia o aceptación; resultados INSPECT_ONLY.


## R041 — Historial de ocurrencias de conocimiento

ledger.history(track,taskId,page,pageSize) reconstruye cinco tipos de ocurrencias desde los sufijos de trazas revalidados: FIRST_ACQUISITION, FIRST_ON_TRACK, REACCEPTED_ON_TRACK, INVALIDATED e IDEMPOTENT_CONFIRMATION. Conserva unidad, etiqueta, checkpoint, eventIndex y revisiones cuando aplican. Una confirmación no incrementa conocimiento único. Filtro histórico incluye apariciones invalidadas. Páginas de 1–100, 20 por defecto; estabilidad con consulta y ledger inalterados. Se conserva formato rio-knowledge-ledger/1 y semántica anterior de relevancia. Orden de registro, no cronología externa autenticada. No prueba autoría, independencia, recuperación causal o novedad científica.

## R042 — Guardado local en origen real

Procedimiento adquirido: una función que depende del navegador se prueba en un origen real, no sólo con un sustituto en memoria. El Storage simulado conservaba 740 controles aprobados mientras existían cinco fallos entre pestañas. Releer el estado compartido antes de sustituirlo o recuperarlo, y tratar lo ilegible como desconocido, no como ausente. Límite: roles emulados, sin evaluación independiente.

## R043 — Almacenamiento lleno o bloqueado y Firefox

Procedimiento adquirido: un indicador de éxito debe derivar del resultado de la operación, no de la intención de activarla, y un aviso de posible pérdida debe verse sin abrir un panel. Provocar el fallo real, agotando la cuota, reveló un estado «activo» falso que las rutas normales no mostraban. Límite: roles emulados, sin evaluación independiente.
