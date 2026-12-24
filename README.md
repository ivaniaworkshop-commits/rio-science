# RÍO Science v2.8 — Aprende, investiga y audita

**Herramienta web autónoma para estructurar investigaciones, evaluar afirmaciones y documentar evidencia, incertidumbre y decisiones científicas.**

No necesita una cuenta, una API, un modelo de IA, un servidor de aplicación ni acceso a un historial de conversación. Toda la interfaz, el catálogo y las reglas están incorporados en `index.html`.

## Uso inmediato

Abre `index.html` o la [aplicación pública](https://ivaniaworkshop-commits.github.io/rio-science/). La ruta por defecto es **Investigar**, nivel principiante. No se necesitan cuentas ni servicios externos.

1. Sigue los diez pasos numerados: Explorar → Preguntar → Formular → Diseñar → Recopilar → Analizar → Contrastar → Reconciliar → Validar → Comunicar. Puedes regresar sin pérdida del expediente.
2. Abre la pequeña `i` al lado de una acción, campo o indicador. Cada paso muestra instrucciones, entradas, ejemplos y resultados esperados. Las marcas de revisión indican recorrido, no acreditación.
3. En **Aprender**, practica los diez ejercicios, busca conceptos y criterios, o carga Iris después de confirmar el reemplazo del expediente activo. Los 150 ejemplos del catálogo son ilustrativos, no evidencia del estudio activo.
4. En **Auditar**, tienes los doce módulos científicos originales. Cambiar de nivel no cambia las reglas. El inglés está disponible para la ruta guiada, navegación, diez ejercicios, retroalimentación y 24 conceptos del glosario. Los formularios científicos, el catálogo, las ayudas detalladas y el manual permanecen en español, con límites de idioma identificados.
5. Abre **Archivos, guardado y recuperación** para importar/exportar, deshacer/rehacer hasta 25 ediciones recientes y, si lo decides, conservar la última copia local válida. Exporta JSON para una copia independiente. El guardado local no sincroniza datos y se suspende al detectar cambios de otra pestaña.

No se envían datos a un servidor. El guardado local es voluntario; evita usarlo con información sensible o dispositivos compartidos. Las copias guardadas persisten en el navegador hasta que se borran. La memoria de deshacer no persiste al recargar. Las marcas de revisión posteriores se reabren ante ediciones en la ruta; editar desde Auditar invalida las marcas didácticas, no las decisiones científicas.

## Mejoras consolidadas (v2.8)

Mantenimiento R006/R007: marca un paso como revisado y avanza mediante una sola acción explícita, o usa los controles originales. Copia el alcance de la ficha al contexto vacío de una afirmación si resulta pertinente; no sobrescribe ni sincroniza datos. Los 16 scripts de navegador se descubren mediante `tests/run_all.py`.

- Asistencia de cierre de contrastes y selección de evidencias por nombre, con atajo explícito para una única fuente.
- Genealogía entre hipótesis y resultados; historial de reclasificación justificada.
- Orientación en cuatro etapas para cinco perfiles, combinables; avisos de raíces compartidas o incompletas.
- `GREMIO.md`: procedimientos adquiridos, evidencia y límites de los veinte roles funcionales.
- Los tests `shortcut_browser.py` y `transfer_browser.py` forman parte de `tests/run_all.py`.

## Qué incorpora

- 15 familias, 150 IDs y 141 unidades puntuables (54 críticas, 71 importantes, 16 opcionales como valores iniciales).
- Evaluación por afirmación y registro de fuentes y contraevidencias.
- Presencia, acceso y sustento separados; UNKNOWN no equivale a ausencia ni a refutación.
- Puntuaciones D, E y R separadas, intervalos conservadores, cobertura y mínimo crítico.
- Cinco puertas de control y restricciones locales; las puntuaciones no sustituyen decisiones materiales.
- Gestión de brechas, quince dimensiones de calidad, bitácora y exportación.
- Plantilla textual y manual completos para uso humano o asistido por IA; no requieren ejecutar la aplicación.

## Archivos

| Archivo | Uso |
|---|---|
| `index.html` | Aplicación autocontenida; es el punto de entrada. |
| `src/guide.js` y `src/examples.es.json` | Capa de orientación, ayuda, ejemplos y recuperación local. |
| `USABILIDAD.md` | Protocolo de evaluación externa, aún no ejecutado. |
| `PLANTILLA.md` | Plantilla completa y rellenable, independiente de software. |
| `MANUAL.md` | Definiciones y reglas normativas. |
| `flow.mmd` | Diagrama de flujo Mermaid editable. |
| `src/` | Catálogo, motor de cálculo, interfaz y estilos. |
| `build.py` | Reconstrucción local del HTML con Python estándar. |
| `tests/` | Pruebas deterministas y de navegador, con resultados observados. |

## Desarrollo y publicación

```sh
python build.py
node tests/core.test.cjs
```

Para las pruebas de navegador se requiere Python con Playwright y Chromium instalado. `python tests/browser.py` usa Chromium local y carga el HTML en un contexto offline. Ajusta el ejecutable según tu sistema. La ejecución de navegador verifica el HTML generado, no un despliegue público.

Para publicar el sitio, sube este paquete a un repositorio y configura un servicio estático (por ejemplo, GitHub Pages) para servir `index.html` desde la raíz. No se necesita un paso de compilación en el servidor. Este paquete no incluye una publicación remota realizada ni un dominio configurado. Antes de distribuir el código con permisos de reutilización, el titular debe elegir una licencia; no se asignó ninguna sin autorización.

## Alcance y limitaciones

La aplicación es un sistema de registro y cálculo determinista, **no un verificador autónomo de la verdad científica**. Los usuarios evalúan fuentes, aplicabilidad, criticidad, suficiencia, pertinencia e independencia; el programa comprueba coherencia de registros y deriva indicadores y algunas restricciones. No comprueba automáticamente la autenticidad de un DOI, la aprobación de un comité, el diseño de un experimento, el contenido de una fuente, las declaraciones del evaluador ni la calidad de una replicación. Las puertas G01, G05, G03 y G04 registran decisiones del evaluador con justificación y referencias; G02 deriva su estado de los registros y las dependencias. La deduplicación semántica, la autoridad y la reconciliación científica requieren juicio. No genera una aprobación editorial global ni certificación externa. El protocolo de detención es una regla de trabajo humana, no un agente automático.

Las pruebas incluidas son sintéticas y funcionales. No constituyen calibración de la escala, certificación científica, auditoría de seguridad completa ni validación externa de utilidad.

**Descripción para portafolio:** aplicación estática de apoyo a la evaluación de investigaciones, con taxonomía científica de 150 criterios, trazabilidad por afirmación, puntuación multidimensional y puertas de control no compensatorias. Diseñada para funcionar offline y exportar expedientes reproducibles sin dependencias de servicios externos.


## Integridad de expedientes (v1.1)

- La importación se valida antes de sustituir el expediente en memoria. Si un registro es inválido, se rechaza el archivo completo y se identifica el primer error, sin modificar el expediente activo.
- Las afirmaciones con igual proposición y contexto normalizados (Unicode NFKC, mayúsculas/minúsculas, espacios y puntuación terminal) deben conciliarse antes de contabilizarlas. Las paráfrasis y las diferencias semánticas requieren revisión humana. Contextos distintos no se fusionan automáticamente.
- Los vínculos estructurados a evidencias, contraevidencias y afirmaciones deben resolver a IDs existentes; los campos de dependencias narrativas siguen siendo texto libre.
- Se rechazan estados fuera del catálogo y puntuaciones D/E/contraevidencia que no sean enteros de 0 a 4 o NULL. R se calcula, no se importa como decisión. Los campos opcionales ausentes siguen permitidos en borradores.
- Durante la edición se suspenden los indicadores globales y la exportación si se detecta un defecto de integridad. Corrige los registros; no se eliminan ni se modifican automáticamente. El formato `rio-science-assessment/1` se conserva.

## Relaciones científicas y genealogía

La sección **Relaciones** muestra dependencias obligatorias entre afirmaciones, ancestros de fuentes y alcance potencial de una corrección. Los ciclos y referencias inexistentes se rechazan. Las ramas dependientes heredan restricciones; las independientes permanecen intactas. E=4 exige al menos dos cadenas probatorias registradas, verificadas, completas y disjuntas, además del juicio explícito de independencia. No es un detector de fuentes falsas, de contaminación no declarada ni de equivalencia semántica. El formato JSON se conserva; los expedientes antiguos pueden abrirse sin migración, pero E=4 sin genealogía se reevalúa a NULL. Consulta el manual para la regla completa.

Prueba adicional: `python tests/relations_browser.py`.

## Refutación estructurada (v1.3)

La pestaña Refutación registra y concilia objeciones por afirmación, con cuatro criterios de materialidad, evidencia, resultado y responsable. Las objeciones materiales no resueltas restringen G02 y las dependencias; las no evaluadas quedan explícitas. Los expedientes previos siguen siendo importables. No se generan ni verifican automáticamente objeciones. Consulta el manual para las reglas exactas.


## Priorización de incertidumbre (orden de trabajo)

Para cada brecha única, registra la próxima acción, su viabilidad/autorización (READY, BLOCKED, UNKNOWN) y la justificación. No confundir permiso de recuperar evidencia con permiso de ejecutar un experimento. Las acciones con brechas verificadamente resueltas, diferidas, bloqueadas en viabilidad o no evaluadas quedan fuera de la cola; un bloqueo de una conclusión no impide priorizar una acción de recuperación autorizada. Un cierre declarado sin evidencia vigente no equivale a resolución.

P = C × I × U × F / K. C = 5/3/1 para crítica/importante/opcional. I = número de afirmaciones distintas afectadas por vínculos explícitos y sus descendientes obligatorios, acotado a 1–5; para un alcance estrictamente local I=1. U, F y K son estimaciones ordinales justificadas de 1 a 5 (reducción esperada de incertidumbre, factibilidad y coste relativo común al expediente). Sin valores o justificación, no hay ranking. Empates: ID lexicográfico estable, no una preferencia científica. Los factores y vínculos permanecen editables, exportables y auditables. No se interpreta P como probabilidad, valor esperado calibrado ni prueba científica. No se cambia D/E/R, G01–G05 ni se ejecuta una acción por alcanzar un P alto. Reevalúa los factores cuando cambien los datos; reentrada y presupuesto siguen las reglas de cierre.

Campos opcionales JSON bajo `gaps[].planning`: readiness, readinessReason, scope (LOCAL/CLAIMS/UNKNOWN), claimIds (IDs separados por espacios o comas), uncertainty, feasibility, cost (entero 1–5 o null), rationale. Los expedientes previos son compatibles: sin estos campos las brechas no resueltas quedan sin estimación (o fuera de cola por estado).

## v1.5 — Perfiles por diseño

Cinco perfiles combinables: matemática, experimental, computacional/IA, observacional y revisión sistemática. Guías sobre IDs existentes; selección y justificación exportables, unión sin duplicar criterios y avisos de exclusión. No alteran automáticamente D/E/R, criticidad, aplicabilidad ni puertas. No equivalen a certificación ni cobertura completa de una disciplina.

## Calibración de evaluaciones

La pestaña **Calibración** captura evaluaciones fechadas, compara pares de la misma versión declarada del material y presenta acuerdo, kappa nominal de Cohen, cobertura de pares y discrepancias G02. Permite conservar lecciones adjudicadas con evidencia. El expediente sintético `tests/fixtures/calibration.json` demuestra una comparación; no representa validación científica real. No se acredita independencia por nombre de evaluador ni se entrena un modelo automáticamente. Consulta el manual para el procedimiento ciego externo.

Prueba adicional: `python tests/calibration_browser.py` (Playwright y Chromium locales para desarrollo; la aplicación final no tiene dependencias externas).

## Distribución consolidada v2.0

- Caso Iris: `examples/iris/README.md`, artículo, protocolo, script, resultados y expediente importable. Las dependencias científicas solo se necesitan para reproducir el ejemplo.
- Ejecuta `python tests/run_all.py` para reconstruir y probar el producto; `python tests/run_all.py --core-only` ejecuta el núcleo sin navegador.
- Las pruebas cruzadas verifican genealogía, dependencias, refutación, prioridades, perfiles y capturas históricas, además de rechazar tipos JSON incompatibles.
- `AUDITORIA.md` documenta resultados y límites. `SHA256SUMS.txt` permite verificar los bytes distribuidos.
- Para portafolio, sirve la raíz del paquete como sitio estático. No publiques expedientes personales. Selecciona una licencia si deseas otorgar permisos de reutilización.

La versión es una consolidación funcional, no una certificación científica. La concordancia interevaluador y las pruebas internas no acreditan la utilidad en otros dominios. La publicación de v2.0 está documentada en GitHub; el despliegue de esta actualización debe verificarse por separado.


## Candidato local de laboratorio R003 — trayectorias epistemológicas
Conserva el tipo original de la hipótesis al evaluar su sustento. Para una proposición distinta, usa **+ Registrar proposición relacionada**, elige tipo y relación con el origen y registra sus propias evidencias. El nuevo registro no hereda fuentes, puntuaciones, puertas ni dependencias obligatorias. Un cambio deliberado del tipo de una hipótesis exige un motivo y conserva el texto/contexto anterior en `typeHistory`. El origen declarado se registra en `originClaimId` y no es una acreditación. Los vínculos de origen inválidos o circulares se rechazan al validar. No elimines un origen mientras existan derivados. Esto no constituye un historial inmutable ni impide editar otros campos.


## R010 · Práctica adaptativa por competencias

En Aprender, abre Práctica adaptativa por competencias. Incluye 30 casos bilingües ficticios: 18 de práctica (hasta tres por dominio) y 12 de transferencia (dos por dominio). Diagnostica los seis dominios antes de repetir, exige dos aciertos consecutivos en casos distintos y difiere la retroalimentación de transferencia hasta terminar. Los dominios son genealogía, refutación, causalidad, calibración, incertidumbre y reconciliación. Exporta la sesión en JSON al concluir; el expediente científico, sus marcas y su historial no cambian. La sesión sólo vive en memoria; recargar la pierde si no se ha exportado. El banco de respuestas es visible en el código offline, no es una prueba ciega. Las políticas emuladas no acreditan comprensión humana ni entrenamiento de pesos. El scheduler generaliza la estrategia de R009; no reutiliza su código Python ni sustituye su oráculo. El catálogo y motor científico no cambian.


## Misiones científicas (R011)

En **Aprender → Misiones científicas ejecutables**, produce seis entregables numéricos o estructurados, comprueba sus campos y exporta la traza JSON. Los casos son sintéticos; no constituyen investigación real ni evaluación ciega.

**Mantenimiento R012:** Aprender incorpora una misión colaborativa por contratos de cinco roles, con trazas exportables, revisión de fuentes e invalidación transitiva. Caso sintético; no ejecuta agentes autónomos.

### R013 · Colaboración generalizada

Dos misiones colaborativas seleccionables en Aprender, motor DAG reutilizable por código local de confianza y revalidación selectiva por fuente. El ejemplo de comparación preserva una de cinco aceptaciones cuando cambia una fuente independiente. Las sesiones son locales y separadas; exporta sus trazas para conservarlas.

### Orquestación por objetivo (R014)

En la misión colaborativa, elige un entregable objetivo. El planificador identifica el cierre de dependencias y recomienda una tarea lista sin ejecutar ni certificar resultados. Reutiliza sólo aceptaciones vigentes y recalcula tras revisiones.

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

En Aprender → Misión colaborativa por contratos, selecciona la misma misión, abre Recuperar sesión exportada, pega el JSON de Exportar traza colaborativa y pulsa Revalidar y reemplazar esta sesión. Sólo se reemplaza esa sesión y sus borradores si la reproducción completa coincide. Un rechazo conserva el estado activo. Límite: 500 eventos y 1 000 000 de caracteres. Compatible con los cuatro reportes rio-collaboration/2 de génesis predeterminada y contratos actuales; versiones incompatibles se rechazan. Conserva manualmente el JSON: no hay persistencia automática. No autentica autoría ni verdad de fuentes.


## R022 — Memoria operativa por compatibilidad de contratos

En Aprender → Misión colaborativa por contratos → Recuperar sesión exportada, pega una traza anterior de la misma misión y pulsa Consultar memoria del objetivo. No reemplaza la sesión. Se revalidan ambas trazas desde su génesis predeterminada (máximo 500 eventos y 1 000 000 de caracteres cada una), se comparan fuentes estructuralmente y dependencias transitivas vigentes con idénticos resultados. Una propuesta puede copiarse sólo a un borrador vacío tras verificar de nuevo la compatibilidad, y requiere una entrega explícita con el contrato actual. No se heredan aceptaciones. Un archivo de otra misión o alterado se rechaza. No introducir datos personales. La identidad de valores no prueba identidad de fuentes reales, independencia ni autoría; el origen del borrador no queda enlazado de forma persistente en la aceptación posterior.


## R023 — Índice de experiencias científicas

En Aprender → Misión colaborativa por contratos → Índice de experiencias, archiva la sesión actual o añade una traza anterior. Busca por objetivo y copia explícitamente una propuesta compatible a un borrador vacío; entrega para validar. Exporta el índice JSON y revalídalo al importarlo en una página nueva. No hay persistencia automática. Máximo 12 experiencias, 500 eventos por traza y un millón de caracteres en total. No introducir datos personales.


## R024 — Genealogía de reutilización

En Aprender → Misión colaborativa por contratos, utiliza una propuesta de memoria o del índice y entrega explícitamente. La procedencia inmediata se registra en el panel Genealogía de reutilización, incluso para intentos rechazados; COPIED significa coincidencia de respuesta normalizada y MODIFIED indica diferencia. Exporta sesión y genealogía para conservar los enlaces y revalidarlos al recuperar. Las trazas simples siguen siendo compatibles, pero no incluyen genealogía. Máximo 32 enlaces y un millón de caracteres, con trazas de hasta 500 eventos. No introducir datos personales.


## R025 — Genealogía entre generaciones

En Aprender → Misión colaborativa por contratos → Genealogía entre generaciones, exporta la genealogía completa registrada. En otra sesión de la misma misión, pega el paquete y consulta las propuestas de su experiencia raíz; elige un borrador compatible y entrégalo explícitamente. Puedes recuperar el paquete en otra página. El formato antiguo conserva sólo el origen inmediato y rechaza exportar si perdería antecesores. No introducir datos personales.


## R026 — Recuperación genealógica profunda

En Aprender → Misión colaborativa por contratos → Genealogía entre generaciones, pega un paquete registrado y consulta los antecesores. El selector muestra todos los orígenes compatibles por entregable, ordenados por distancia mínima desde la raíz y posición canónica descendente. Elige el origen y copia al borrador vacío; entrega explícitamente para revalidar. El nuevo paquete conserva el subgrafo del origen elegido, no sus descendientes. La distancia no mide calidad de evidencia, verdad ni tiempo. No introducir datos personales.


## R027 — Conciliación de múltiples genealogías

En Aprender → Misión colaborativa por contratos → Conciliar múltiples genealogías, pega un array JSON de paquetes multigeneracionales o un bosque exportado. Concilia y consulta el objetivo; inspecciona nodos compartidos, raíces y divergencias. Elige el origen registrado y copia a un borrador vacío; entrega explícitamente para validar. Exporta el bosque para conservarlo. Las divergencias necesitan contexto y no prueban contradicción. No introducir datos personales.


## R028 — Reconciliación semántica

En Aprender → Misión colaborativa por contratos → Conciliar múltiples genealogías, consulta un bosque validado. La sección Reconciliación semántica muestra pares de raíces y relaciones por tarea. Exporta reconciliación semántica para guardar el informe JSON separado del bosque. No introducir datos personales. No se transfieren aceptaciones ni se declara independencia.


## R029 — Puente semántico dirigido

En Aprender → Misión colaborativa por contratos → Comparación de dos fuentes → Transferencia entre misiones, pega la traza observacional exportada. Consulta el puente; introduce manualmente el valor propuesto si corresponde y entrega bajo el contrato actual. Exporta el recibo si necesitas conservar la propuesta. No introduce aceptaciones ni modifica las sesiones. No introducir datos personales.


## R030 — Catálogo de puentes semánticos

En Aprender → Misión colaborativa por contratos → Comparación de dos fuentes → Transferencia entre misiones, selecciona uno de los dos puentes registrados y pega la traza de la misión de origen correspondiente. Consulta el puente y exporta su recibo. Introduce manualmente el valor propuesto y entrega bajo el contrato vigente. No se aceptan transformaciones ejecutables importadas. No introducir datos personales.


## R031 — Composición verificable de puentes

El catálogo incorpora INTEGER_BINARY_SUMS_TO_OBS_COUNTS/1 y la composición fija instrumento → comparación → observación. Utiliza trazas exportadas y aceptaciones intermedias explícitas; verifica el recibo compuesto. Los registros observacionales deben existir previamente y ser binarios completos, con vectores ordenados iguales. No se crean observaciones. No introducir datos personales.


## R032 — Calculadora de rutas semánticas

En Aprender → Misión colaborativa por contratos, consulta el planificador de rutas semánticas. Elige la misión de origen y utiliza la misión activa como destino. Las trazas opcionales y el primer recibo permiten revalidar las transiciones. Una ruta estructural no demuestra ejecución ni aceptación. No introducir datos personales.


## R033 — Costo semántico multidimensional

En Aprender → Misión colaborativa por contratos → Calculadora de rutas semánticas, elige origen, introduce las trazas requeridas y ajusta los cuatro pesos enteros (0–100, al menos uno positivo). Calcula la ruta para consultar sus dimensiones y restricciones. No introducir datos personales.


## R034 — Alternativas y frontera de Pareto

En Aprender → Misión colaborativa por contratos → Calculadora de rutas semánticas, elige origen, introduce las trazas requeridas y pulsa Comparar alternativas (Pareto). En una misión de observación también puedes seleccionar el nuevo puente directo. La consulta no modifica entregables ni crea observaciones. No introducir datos personales.


## R035 — Valor de auditoría en rutas semánticas

En Aprender → Misión colaborativa por contratos → Calculadora de rutas semánticas, consulta trazas y recibo, ajusta el peso de auditoría (entero 0–100) y pulsa Comparar valor de auditoría. El Pareto anterior se conserva. No introduce aceptaciones ni modifica la investigación. No introducir datos personales.


## R036 — Valor marginal del conocimiento

En Aprender → Misión colaborativa por contratos → Valor marginal del conocimiento, pega un array explícito de hasta 12 trazas completas de referencia. Usa [] sólo para una base deliberadamente vacía. Opcionalmente aporta un recibo de puente previo. Pulsa Calcular valor marginal. Para medir incrementos sucesivos, actualiza explícitamente la base con las unidades vigentes; no existe ledger automático. No introducir datos personales.


## R037 — Ledger acumulativo de conocimiento

En Aprender → Misión colaborativa por contratos → Ledger acumulativo de conocimiento, registra la traza actual bajo una etiqueta local (1–24 caracteres ASCII alfanuméricos, guion o guion bajo). Repite la etiqueta sólo si la investigación extiende la traza anterior. Consulta, exporta o revalida un ledger JSON para reemplazar el actual. El archivo conserva trazas, no métricas confiadas. No introducir datos personales.


## R038 — Recuperación indexada de conocimiento histórico

En Aprender → Misión colaborativa por contratos → Ledger acumulativo de conocimiento, registra o importa un ledger revalidado y pulsa Buscar conocimiento compatible. Selecciona una propuesta y copia a un borrador vacío. Entrega explícitamente para revalidar. La genealogía conserva el prefijo de aceptación recuperado. No introducir datos personales.


## R039 — Índices semánticos secundarios

En Aprender → Misión colaborativa por contratos → Ledger acumulativo de conocimiento, registra o importa un ledger validado. Introduce opcionalmente un ID de contrato y pulsa Explorar relaciones del ledger. El panel sólo inspecciona antecedentes; usa Buscar conocimiento compatible para obtener una propuesta revalidada. No introducir datos personales.


## R040 — Relevancia semántica multidimensional

En Aprender → Misión colaborativa por contratos → Ledger acumulativo de conocimiento, registra o importa un ledger validado. Selecciona contrato y procedencia opcionales; consulta la relevancia y navega las páginas. Para recuperar un borrador utiliza Buscar conocimiento compatible. La relevancia sólo autoriza inspección. No introducir datos personales.


## R041 — Historial de ocurrencias de conocimiento

En Aprender → Misión colaborativa por contratos → Ledger acumulativo de conocimiento, consulta el historial de ocurrencias, con filtros de etiqueta y contrato y páginas de resultados. La inspección no autoriza copia ni entrega. No introducir datos personales.

## R042 — Guardado local en origen real

En Archivos, guardado y recuperación, si otra pestaña cambia o borra la copia local, el guardado se suspende y el botón pasa a Reactivar guardado local. Recuperar copia local usa siempre la copia vigente. Una copia que esta versión no puede leer se conserva hasta que la sustituyas o la borres. No introducir datos personales.

## R043 — Almacenamiento lleno o bloqueado y Firefox

Si el navegador no puede guardar, por falta de espacio o por bloqueo, aparece un aviso visible en la página y el botón indica Guardado local con error. Exporta JSON antes de cerrar o recargar: sólo se conserva la última copia que sí se guardó. No introducir datos personales.
