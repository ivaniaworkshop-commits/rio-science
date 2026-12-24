# Manual de evaluación científica

## Inicio guiado — v2.8

**Atajos de mantenimiento R006/R007:** «Marcar revisado y continuar» combina dos acciones deliberadas sin acreditar el paso. «Copiar alcance» sólo está disponible cuando el alcance existe y el contexto de la afirmación está vacío. Comprueba que ese alcance corresponde a la proposición; el texto copiado es editable e independiente. No se registra como relación probatoria ni se actualiza si cambia la ficha.

**Aprender** ofrece diez ejercicios de comprensión, un glosario con búsqueda de criterios y módulos, y el expediente de práctica Iris. **Investigar** propone diez pasos con controles de presencia, ejemplos y acciones. **Auditar** conserva los doce módulos científicos completos. La pequeña `i` abre ayuda sin modificar la investigación; se puede abrir con teclado y cerrar con Escape. Principiante reduce los campos iniciales, intermedio ofrece orientación compacta, experto conserva todos los campos. Los controles de recorrido no son puertas científicas.

Los diez pasos son reversibles y no autorizan actividades: Explorar, Preguntar, Formular, Diseñar, Recopilar, Analizar, Contrastar, Reconciliar, Validar y Comunicar. Antes de ejecutar actividades que requieren autorización o diseño comprobado, revisa G01 y G05. Una marca de revisión no elimina incertidumbre. Si editas el expediente desde la ruta, se reabren las marcas de ese paso y posteriores; desde Auditar, todas las marcas didácticas se reabren.

**Archivos, guardado y recuperación:** conserva copias JSON independientes. El guardado local voluntario mantiene la última copia estructuralmente válida; una edición inválida no debe reemplazarla. Las 25 ediciones recientes se conservan en memoria y no sobreviven a la recarga. Otra pestaña que modifica la copia suspende el guardado automático hasta una reactivación consciente. Puedes borrar la copia sin modificar el expediente abierto. No guardes información sensible en dispositivos compartidos. El comportamiento de almacenamiento se comprobó con una API Storage simulada en Chromium; la persistencia real en el origen público debe comprobarse aparte.

**Idioma:** la ruta, navegación, diez ejercicios y 24 conceptos del glosario ofrecen inglés; el catálogo, los formularios, la ayuda detallada y este manual se conservan en español. El manual científico integrado y el motor mantienen las reglas de v2.0.


Esta herramienta ayuda a organizar y auditar una investigación. No verifica fuentes automáticamente ni certifica la verdad científica. El usuario registra evidencia y decisiones; los cálculos y restricciones son deterministas. No requiere otros documentos.

## Ficha del artículo

- ID / versión / fecha: ____
- Título / autores / disciplina: ____
- Tipo de estudio / modo / etapa: ____
- Pregunta / objetivo / alcance: ____
- Revista de destino y requisitos (si aplica): ____
- Protocolo original / hipótesis originales / fecha de fijación: ____
- Responsable investigador / auditor / autoridad independiente (si procede): ____
- Presupuesto: 3 ciclos de revisión y 2 intentos distintos por brecha por defecto; otro límite justificado: ____

**Uso:** rellenar fichas aplicables, atomizar afirmaciones, vincular evidencia, aplicar puertas por dependencia, reconciliar brechas y emitir una salida proporcional al sustento. No inventar contenido faltante.

**Modos de trabajo:** CREATE, READ, EXTRACT, AUDIT, CONTRAST, REPRODUCE, REPLICATE, ENRICH, UPDATE, REVIEW, PUBLISH_READY, ARCHIVE.

## Catálogo reconciliado

150 identificadores estables; 141 unidades de puntuación: 54 críticas, 71 importantes y 16 opcionales; 5 contenedores y 4 subcriterios integrados. Contenedores y subcriterios no puntúan. Criticidad inicial condicional, congelar antes de evaluar; elevar según diseño, dependencia y exigencia editorial.

## Puertas

### G01 · Autorización y ética

- **when:** Antes de acceder, recolectar, intervenir, usar o divulgar datos/materiales; repetir ante cambios.

- **anchors:** C131, C132, C133, C134, C148

- **condition:** PASS si cada permiso, aprobación, consentimiento, privacidad y derecho obligatorio para la acción está verificado o su no aplicabilidad justificada. BLOQUEA si se verifica incumplimiento; UNKNOWN si falta confirmación. Una declaración de aprobación no equivale a autorización verificada: comprobar autoridad, protocolo, alcance, fechas y correspondencia con la ejecución. Distinguir presencia de la declaración y existencia de la autorización. Una declaración contradicha por evidencia decisiva es REFUTED; conservar cortes temporales sin usar retrospectivamente información que aún no existía.

- **blocks:** Únicamente acceso, intervención, uso o divulgación afectada; UNKNOWN también impide autorizarla.

- **continues:** Diseño, búsqueda pública lícita, análisis independiente autorizado.

- **decider:** Responsable humano autorizado y comité/autoridad competente si aplica; la herramienta registra verificaciones; no concede permisos.

- **release:** Permiso/consentimiento/aprobación válido y verificable, o rediseño lícito con aplicabilidad justificada.

### G05 · Diseño metodológico

- **when:** Antes de ejecución confirmatoria y antes de acreditar inferencia de un estudio ya realizado.

- **anchors:** C025, C030, C031, C032, C033, C034, C035, C036, C037, C038, C039, C040, C041, C042, C043, C044, C045, C046, C047, C048, C049, C050, C051, C052, C053, C054, C055, C056, C057, C058, C059, C060, C061, C062, C063, C064, C065, C066, C067, C068, C069, C070, C071, C074, C076, C085, C086, C109, C140

- **condition:** PASS si cada criterio crítico aplicable al diseño está definido, es adecuado y verificado para la inferencia: pregunta/objetivo, alcance, supuestos, criterios previos, muestra, asignación, controles, medición, análisis y prevención de fuga cuando correspondan. BLOQUEA ante defecto material demostrado; UNKNOWN si no comprobable.

- **blocks:** Ejecución como confirmatoria bajo diseño no aprobado; inferencia causal/confirmatoria o comparación que dependa del defecto. No prohíbe todo estudio observacional o exploratorio.

- **continues:** Rediseño, auditoría retrospectiva, análisis descriptivo explícitamente limitado, exploración autorizada; protocolo preliminar.

- **decider:** Metodólogo y responsable investigador; contraste independiente pertinente en decisiones críticas; el evaluador propone y registra.

- **release:** Diseño corregido y fijado antes de nuevos datos, o nueva evidencia del diseño original; si defecto irreversible, reducir alcance en nueva afirmación sin reescribir original.

### G02 · Evidencia y demostración

- **when:** Antes de acreditar cada afirmación material.

- **anchors:** C071, C072, C073, C074, C075, C076, C077, C078, C079, C080, C081, C082, C083, C084, C085, C086, C087, C088, C089, C090, C091, C093, C101, C141, C150

- **condition:** PASS si E>=3, sustento=SUPPORTED, fuentes pertinentes accesibles y verificadas, sin contradicción material no resuelta y dependencias críticas satisfechas; E=4 solo con contraste independiente pertinente verificado; si la independencia es exigible, debe acreditarse antes de liberar la puerta. BLOQUEA por ausencia/insuficiencia evaluada o refutación; UNKNOWN por no evaluación o acceso insuficiente para decidir.

- **blocks:** Acreditación de la afirmación exacta y conclusiones dependientes; no registro de la hipótesis ni de resultados negativos.

- **continues:** Recuperar evidencia, documentar conjetura, buscar contraejemplos, evaluar afirmaciones independientes.

- **decider:** Investigador/matemático y auditor; decisión de autoridad científica competente cuando se requiera.

- **release:** Evidencia o demostración adecuada verificada, o afirmación nueva acotada con ID propio; refutación original conservada.

### G03 · Validez de resultados y conclusiones

- **when:** Después de resultados y antes de afirmar conclusión.

- **anchors:** C091, C092, C093, C094, C095, C096, C097, C098, C099, C100, C101, C102, C103, C104, C105, C106, C107, C108, C109, C110, C111, C112, C113, C114, C115, C116, C117, C118, C119, C120, C121, C122, C123, C124, C040, C053, C060, C085, C135, C136, C140, C150

- **condition:** PASS si resultados y análisis materiales son válidos, G05 y G02 de dependencias pasan, hipótesis original está preservada, conclusión refleja resultado incluso negativo y no usa material retractado como soporte vigente. BLOQUEA por defecto material, inferencia inválida o retractación relevante verificada; UNKNOWN si no comprobable. Examinar C135 y C136 antes de acreditar: influencia material de conflictos o financiadores sobre diseño, selección de datos, análisis, interpretación o publicación bloquea la conclusión dependiente; incertidumbre crítica no resuelta mantiene UNKNOWN. Financiamiento o conflicto declarado no implica invalidez por sí solo; omisión exclusivamente editorial se gestiona en G04.

- **blocks:** Conclusión positiva/causal no sustentada, uso de evidencia retractada y declaración de validez afectada.

- **continues:** Reporte fiel de refutación, resultados nulos o inconclusos; discusión, corrección, investigación independiente autorizada.

- **decider:** Investigador y auditor; revisión independiente si el protocolo o autoridad editorial la exige.

- **release:** Reanálisis legítimo verificable, evidencia nueva o conclusión corregida limitada al resultado; retractación histórica solo cambia por autoridad editorial verificable, no por puntuación.

### G04 · Preparación editorial

- **when:** Solo al evaluar una salida y revista/tipo concretos.

- **anchors:** C001, C004, C005, C007, C009, C010, C011, C017, C131, C135, C136, C137, C139, C140, C141, C144, C145, C146, C148, C149, C150

- **condition:** PASS si destino y tipo están definidos, cada requisito editorial vigente tiene localizador, ID y veredicto PASS o NA justificado; las otras puertas exigibles para las afirmaciones de esta salida pasan. BLOQUEA por requisito incumplido; UNKNOWN si destino/reglas no comprobados. Cada requisito adicional del destino se vincula al ID pertinente existente, no a todo el catálogo.

- **blocks:** Etiqueta PUBLISH_READY para ese destino y tipo; no significa aceptación ni impide emitir informe parcial o negativo honesto.

- **continues:** Borrador, revisión, protocolo o informe parcial/negativo claramente rotulado; evaluación de otro destino.

- **decider:** Responsable de correspondencia/editorial; revista decide aceptación, la herramienta solo audita preparación.

- **release:** Requisitos específicos cumplidos y verificados para esa salida, o nuevo destino/tipo compatible; conservar historial.

## Reglas de decisión transversales

- **Contradicción material:** la contraevidencia es comparable a la proposición exacta, metodológicamente admisible, incompatible aun considerando incertidumbre, heterogeneidad y contexto, y capaz de cambiar la conclusión. Evaluar precisión, magnitud, diseño, población, independencia y sesgo. Un estudio contrario por sí solo no bloquea indefinidamente. CONFLICT si persiste incompatibilidad material; INSUFFICIENT si no hay evidencia suficiente para acreditar o refutar; REFUTED solo con contraevidencia decisiva para esa proposición. No significación no implica equivalencia. Liberar G02 si se verifica que la contradicción no es material o se reconcilia justificadamente.
- **C140:** cambios previos a conocer los datos relevantes: documentar y evaluar; ajuste por desequilibrio basal: justificar y comprobar robustez; análisis posterior a resultados: preservar original y contrastar sensibilidad, etiquetar como posterior; selección oportunista o desviación material oculta: bloquear la conclusión confirmatoria por G05/G03. Cronología no verificable: UNKNOWN cuando es material. Una desviación no bloquea por sí misma.
- **Afirmación individual:** G02 y G03 se resuelven para cada proposición exacta, con población, intervención, comparador, desenlace, contexto y dependencias pertinentes. No transferir evidencia de una afirmación a otra. Distinguir efecto global, subgrupos e interacción; un resultado negativo válido puede acreditarse sin acreditar la hipótesis refutada.
- **Autoridad:** autoevaluación y doble pasada del mismo modelo son contraste interno. Otra sesión del mismo modelo no garantiza independencia; otro modelo tampoco la demuestra automáticamente. Cuando se requiere una decisión independiente, debe intervenir un evaluador externo competente o responsable humano autorizado según corresponda. Sin autoridad acreditada, el requisito queda UNKNOWN y continúan las acciones independientes autorizadas. E=4 requiere contraste probatorio independiente verificado.

## Estados: presencia, acceso y sustento

```json

{
  "presence": "¿Existe contenido sustantivo? PRESENT/ABSENT/UNKNOWN. ABSENT confirmado => D=0; UNKNOWN => D=null salvo evidencia suficiente de contenido parcial.",
  "access": "¿Se pudo inspeccionar directamente? DIRECT/INDIRECT/SHADOW/UNKNOWN/NOT_APPLICABLE. SHADOW exige localizador o referencia identificada inaccesible; no implica inexistencia.",
  "support": "¿La proposición exacta tiene sustento? SUPPORTED/INSUFFICIENT/NO_EVIDENCE/REFUTED/CONFLICT/UNKNOWN/NOT_APPLICABLE.",
  "legacy": {
    "SI": "Solo proyección por eje declarado: presencia PRESENT o sustento SUPPORTED; nunca inferir uno del otro.",
    "NO": "Presencia ABSENT confirmada, o sustento NO_EVIDENCE/REFUTED según detalle; conservar diferencia.",
    "TAL_VEZ": "Sustento INSUFFICIENT/CONFLICT; no significa probabilidad.",
    "SHADOW": "Acceso SHADOW.",
    "UNKNOWN": "Eje no evaluado o indeterminado; no equivale a NO."
  },
  "precedence": "No usar los 5 estados como enum excluyente global. PRESENCE, ACCESS y SUPPORT pueden coexistir. Evidence score null si no evaluado; E=0 solo evaluación con ausencia o refutación. Si evidencia accesible parcial permite evaluar, puntuar solo esa parte y conservar limitaciones. NOT_APPLICABLE no es cero."
}

```

## Puntuaciones D, E y R

```json

{
  "D": {
    "unit": "applicable_due_non_container_component",
    "range": [
      0,
      4
    ],
    "rubric": {
      "0": "Ausencia comprobada de contenido sustantivo, aunque se documente la carencia.",
      "1": "Contenido sustantivo mínimo.",
      "2": "Contenido parcial utilizable.",
      "3": "Contenido suficiente para etapa con limitaciones explícitas.",
      "4": "Completo y comprobado contra criterio documental."
    },
    "unknown": null
  },
  "E": {
    "unit": "material_claim_requiring_support",
    "range": [
      0,
      4
    ],
    "rubric": {
      "0": "Evaluada: sin soporte utilizable o refutada. Distinguir por support.",
      "1": "Soporte indirecto pertinente insuficiente.",
      "2": "Soporte directo parcial/insuficiente o conflicto material no resuelto con soporte utilizable.",
      "3": "Soporte adecuado accesible y verificado para alcance exacto.",
      "4": "Nivel 3 más contraste independiente pertinente verificado."
    },
    "unknown": null,
    "contra": "Escala 0–4 aplicada por separado a la proposición contraria; una refutación requiere contraevidencia suficiente (>=3) o contraejemplo/demostración decisiva verificada, no mero resultado no significativo."
  },
  "R": {
    "unit": "unique_gap",
    "range": [
      0,
      3
    ],
    "rubric": {
      "0": "Brecha detectada sin ficha.",
      "1": "Ficha con localizador y alcance.",
      "2": "Dependencias, criticidad y siguiente acción.",
      "3": "Decisión revisada, restricciones y alternativa o suspensión justificadas."
    },
    "unknown": null,
    "resolution": "Separada: brecha resuelta solo con evidencia y verificación; una brecha abierta puede tener R=3."
  }
}

```

## Métricas y denominadores

```json

{
  "D": "100*sum(D)/[4*n_applicable_due_score_units]",
  "E": "100*sum(E)/[4*n_material_claims_requiring_support]",
  "R": "100*sum(R)/[3*n_unique_detected_gaps]",
  "null": "No evaluado: null, no equivale a 0; numerador conservador aporta 0, reportar cobertura evaluada y rango [S/(max*N), (S+max*U)/(max*N)].",
  "priority": "Reportar D y E por criticidad; E central mínima por separado con IDs y estado. No promediar puertas ni ocultar critical UNKNOWN.",
  "resolution": "100*n_reconciled_verified/n_unique_detected_gaps; distinguir abiertos, acotados, diferidos y resueltos.",
  "denominator": "NA si N=0; NA y DEFERRED solo con justificación, nunca para eludir un criterio crítico exigible. Aplicabilidad/etapa desconocidas se reportan aparte e incluyen en cota conservadora si potencialmente exigibles. Congelar inventario por versión y conciliar deltas.",
  "dedup": "Mismo ID de afirmación material cuenta una vez aunque figure en resumen y cuerpo. No dividir brechas artificialmente; preservar instancias con contexto distinto."
}

```

## Integridad de hipótesis

```json

"Antes de datos en confirmatorios congelar ID, versión, fecha, objetivo, desenlace, criterio de refutación, análisis y reglas de parada; declarar si no se pudo acreditar anterioridad. Tras datos preservar original y resultados. Outcome SUPPORTED/REFUTED/INCONCLUSIVE/NOT_TESTED; no significativo no implica refutación. Cambio material genera hipótesis nueva vinculada, EXPLORATORY_POST_HOC hasta confirmación independiente con datos nuevos. Resultado negativo válido puede ser COMPLETE y PUBLISH_READY para salida fiel si puertas pertinentes pasan; original REFUTED permanece."

```

## Regla de detención

```json

"Por defecto por sesión de evaluación: tres ciclos de revisión y dos intentos distintos por brecha. Predefinir otros límites con razón. Delta material = nueva evidencia pertinente verificable, corrección comprobada o reducción de incertidumbre que cambia decisión/dependencia; no cuenta cambiar redacción, puntos, timestamp o ID. Al agotar cola viable, repetir huella semántica sin nuevas rutas, agotar presupuesto, o todas rutas bloqueadas/no autorizadas: parar, persistir informe parcial si procede, deuda y disparador. Reentrada por evidencia nueva, autorización o ampliación explícita de presupuesto, no por mera repetición."

```

## Regla de continuidad

```json

"Bloqueo por dependencia y acción; UNKNOWN no autoriza acción crítica. Seguir solo rutas independientes autorizadas. La puntuación jamás libera puerta."

```

## Flujo

```mermaid

flowchart TD
 A[Recuperar contexto y fuentes] --> B[Definir alcance, etapa, destino, hipótesis y presupuesto previos]
 B --> C[150 criterios / 141 unidades: aplicabilidad, criticidad, atomizar afirmaciones y dependencias]
 C --> D[Antes de ejecutar: G01 autorización y G05 diseño]
 D --> E{Acción autorizada y diseño adecuado al alcance?}
 E -- Sí --> F[Ejecutar acción o analizar evidencia existente]
 E -- No o UNKNOWN --> H[Aislar acción dependiente; registrar brecha]
 F --> I[Conciliar fuentes, datos, hipótesis y resultados]
 H --> I
 I --> J{Brecha o conflicto material?}
 J -- Sí --> K[Registrar GAP, localizar dependencias y reconciliar dentro del presupuesto]
 K --> L{Delta material verificable?}
 L -- Sí --> M[Conservar genealogía, revalidar y actualizar cola]
 L -- No --> N[Delimitar incertidumbre y restricciones; no subir E por gestión]
 M --> O[G02 por afirmación y G03 por conclusión y C135/C136; preservar original]
 N --> O
 J -- No --> O
 O --> P{Puertas pertinentes PASS?}
 P -- Sí --> Q[Acreditar solo el alcance sustentado]
 P -- No o UNKNOWN --> R[Restringir acreditación; emitir hipótesis, resultado negativo o incertidumbre fiel]
 Q --> S[Procesar rutas independientes autorizadas; D, E, R y resolución por separado]
 R --> S
 S --> T[Auditar 15 dimensiones y mínimos críticos]
 T --> U{Ruta viable nueva y presupuesto disponible?}
 U -- Sí --> C
 U -- No --> V{Se solicita preparación editorial?}
 V -- Sí --> W[G04 por requisito localizado y salida]
 W --> X{G04 PASS?}
 X -- Sí --> Y[Candidato editorial, no aceptación]
 X -- No o UNKNOWN --> Z[Informe parcial o limitado; sin PUBLISH_READY]
 V -- No --> AA[Salida fiel al alcance evaluado]
 Y --> AB[Persistir versión, evidencia, deuda, disparador y readback]
 Z --> AB
 AA --> AB
 AB --> AC[STOP; reentrada solo con cambio material o presupuesto autorizado]

```




## Integridad de expedientes (v1.1)

- La importación se valida antes de sustituir el expediente en memoria. Si un registro es inválido, se rechaza el archivo completo y se identifica el primer error, sin modificar el expediente activo.
- Las afirmaciones con igual proposición y contexto normalizados (Unicode NFKC, mayúsculas/minúsculas, espacios y puntuación terminal) deben conciliarse antes de contabilizarlas. Las paráfrasis y las diferencias semánticas requieren revisión humana. Contextos distintos no se fusionan automáticamente.
- Los vínculos estructurados a evidencias, contraevidencias y afirmaciones deben resolver a IDs existentes; los campos de dependencias narrativas siguen siendo texto libre.
- Se rechazan estados fuera del catálogo y puntuaciones D/E/contraevidencia que no sean enteros de 0 a 4 o NULL. R se calcula, no se importa como decisión. Los campos opcionales ausentes siguen permitidos en borradores.
- Durante la edición se suspenden los indicadores globales y la exportación si se detecta un defecto de integridad. Corrige los registros; no se eliminan ni se modifican automáticamente. El formato `rio-science-assessment/1` se conserva.

## Dependencias y genealogía probatoria

**Reglas operativas:** cada afirmación puede declarar otras afirmaciones como prerrequisitos obligatorios (`requiresClaims`, IDs separados por espacios o comas). Una dependencia significa que la afirmación posterior necesita la acreditación de la anterior; no representa causalidad, correlación ni una alternativa OR. Antes de vincularlas, justifica que son necesarias. El campo narrativo de dependencias y la decisión manual sobre otras dependencias críticas se conservan.

- Los prerrequisitos se evalúan en orden topológico. Si G01, G05, G02 o G03 de cualquier prerrequisito obligatorio bloquea, G02 de la afirmación dependiente bloquea; si ninguna bloquea pero alguna es desconocida, no se libera G02. G03 y G04 conservan sus reglas. Las ramas independientes no cambian. El puntaje E local puede seguir reflejando el sustento propio; no sustituye la decisión derivada.
- Una evidencia derivada declara los IDs de sus fuentes inmediatas (`parentIds`). Una raíz declara una clave de procedencia (`originKey`) común a todos los registros que representan el mismo origen de datos. En ambos casos se justifica la genealogía (`lineageNote`). No se declara una clave raíz en un derivado.
- Si una evidencia tiene ancestros registrados, su verificación utilizable requiere que toda la cadena esté directamente inspeccionada y registrada como PASS. Una cadena no verificada deja sin acreditar el soporte que depende de ella; no demuestra falsedad.
- E=4 y una exigencia de independencia requieren además de la justificación del evaluador al menos dos evidencias favorables con genealogías completas, verificadas y disjuntas: sin ancestros compartidos ni raíces con la misma clave, fuente normalizada o localizador DOI/URL idéntico. Se rechaza así la independencia inferida de publicaciones que reutilizan datos declarados. No se interpreta un número de raíces como número de réplicas. Claves distintas no prueban independencia real: el evaluador debe verificar procedencia, pertinencia y posibles dependencias no declaradas.
- Los ciclos, autorreferencias, vínculos inexistentes y derivados con clave raíz son defectos de integridad; la importación se rechaza sin reemplazar el expediente. Durante edición se suspenden métricas globales/exportación hasta corregirlos.
- La vista Relaciones y el informe muestran prerrequisitos, raíces, cadenas y afirmaciones potencialmente afectadas, incluso indirectamente. Una corrección obliga a revisar esas afirmaciones y sus registros; el programa recalcula puertas, no certifica que se haya realizado la revisión humana. No modifica las proposiciones ni los juicios de origen automáticamente.
- Expedientes sin campos nuevos se conservan como borradores compatibles: E=3 mantiene sus condiciones; E=4 antiguo sin genealogía suficiente queda NULL hasta aportar datos. No se infieren vínculos a partir de texto libre.

**Ficha de vínculo:** afirmación dependiente: ____; IDs de prerrequisitos obligatorios: ____; motivo de necesidad: ____.

**Ficha de procedencia:** evidencia: ____; IDs de fuentes inmediatas: ____; clave raíz si no tiene padres: ____; justificación de origen compartido o distinto: ____; comprobación de independencia: ____.

## Refutación estructurada y contraste adversarial (v1.3)

La pestaña **Refutación** permite registrar objeciones concretas contra una afirmación sin modificar la hipótesis original. Puede tratarse de contraevidencia, explicación alternativa, defecto metodológico, sensibilidad, desviación de protocolo o extrapolación. No es un generador automático de refutaciones ni un verificador de fuentes.

1. Selecciona la afirmación exacta. Formula la objeción y una prueba discriminante o criterio de rechazo antes de conocer su resultado cuando sea posible.
2. Registra el resultado observado, las limitaciones y los IDs de evidencia pertinentes. Evalúa por separado comparabilidad, admisibilidad, incompatibilidad y relevancia (YES, NO, UNKNOWN). Los cuatro YES identifican una contradicción material registrada. Un NO justificado puede excluir materialidad.
3. Concilia y reconcilia: conserva la evidencia contraria, no cambies la proposición ni suprimas resultados incómodos. Para resolver una objeción se exige una decisión explícita, descripción, prueba, resultado, justificación, responsable, fecha y referencias directamente verificadas con genealogía válida.
4. Una objeción material con evidencia verificada bloquea G02 de una afirmación registrada como SUPPORTED mientras no exista reconciliación favorable verificada. Si la información es insuficiente, G02 queda UNKNOWN, salvo que ya estuviera bloqueada. Una resolución RECONCILED_AGAINST mantiene el bloqueo; no convierte automáticamente el estado en REFUTED. Reclasifica la afirmación usando la escala E y la contraevidencia existentes.
5. RECONCILED_SUPPORT libera la restricción de esa objeción si se han registrado los cuatro YES y una reconciliación comprobada; NON_MATERIAL exige al menos un NO y justificación verificada. Otros registros pendientes conservan sus restricciones: no se compensan por número de contrastes cerrados. Si una fuente de resolución pierde la verificación, se recalculan los contrastes y dependencias.
6. Se conservan las decisiones G01–G05, los 150 criterios, la puntuación D/E/R y los ejes existentes. El contraste sin registros es NOT_EVALUATED: no es un PASS ni una nueva puerta. Por compatibilidad, la ausencia de registro no anula las decisiones anteriores; el informe contabiliza esa falta de cobertura explícitamente. Las objeciones abiertas o desconocidas sólo restringen las proposiciones afectadas y sus dependientes obligatorios. El informe conserva los registros y su estado derivado.

**Ficha de contraste:** ID: ____; afirmación ID: ____; clase: ____; objeción: ____; prueba discriminante: ____; resultado y límites: ____; IDs de evidencia: ____; comparabilidad: ____; admisibilidad: ____; incompatibilidad: ____; relevancia: ____; estado de reconciliación: ____; disposición: ____; justificación: ____; responsable: ____; fecha: ____.

**Limitaciones:** la aplicación controla coherencia de registros, no pertinencia, independencia ni autenticidad real de las pruebas. La reconciliación favorable exige juicio humano documentado; una simple declaración no acredita una revisión independiente. Los expedientes son editables y no constituyen un registro inviolable. No se infiere la ausencia de objeciones no registradas.


## Priorización de incertidumbre (orden de trabajo)

Para cada brecha única, registra la próxima acción, su viabilidad/autorización (READY, BLOCKED, UNKNOWN) y la justificación. No confundir permiso de recuperar evidencia con permiso de ejecutar un experimento. Las acciones con brechas verificadamente resueltas, diferidas, bloqueadas en viabilidad o no evaluadas quedan fuera de la cola; un bloqueo de una conclusión no impide priorizar una acción de recuperación autorizada. Un cierre declarado sin evidencia vigente no equivale a resolución.

P = C × I × U × F / K. C = 5/3/1 para crítica/importante/opcional. I = número de afirmaciones distintas afectadas por vínculos explícitos y sus descendientes obligatorios, acotado a 1–5; para un alcance estrictamente local I=1. U, F y K son estimaciones ordinales justificadas de 1 a 5 (reducción esperada de incertidumbre, factibilidad y coste relativo común al expediente). Sin valores o justificación, no hay ranking. Empates: ID lexicográfico estable, no una preferencia científica. Los factores y vínculos permanecen editables, exportables y auditables. No se interpreta P como probabilidad, valor esperado calibrado ni prueba científica. No se cambia D/E/R, G01–G05 ni se ejecuta una acción por alcanzar un P alto. Reevalúa los factores cuando cambien los datos; reentrada y presupuesto siguen las reglas de cierre.

Campos opcionales JSON bajo `gaps[].planning`: readiness, readinessReason, scope (LOCAL/CLAIMS/UNKNOWN), claimIds (IDs separados por espacios o comas), uncertainty, feasibility, cost (entero 1–5 o null), rationale. Los expedientes previos son compatibles: sin estos campos las brechas no resueltas quedan sin estimación (o fuera de cola por estado).

## Perfiles científicos por diseño

Selecciona uno o varios perfiles según el diseño real, no solo el tema; justifica la selección en la ficha. Los perfiles son guías de revisión, no estándares certificados ni nuevas unidades puntuables. Si el estudio es mixto, aplica la unión de controles sin duplicar IDs. Si no seleccionas ninguno, sigue el catálogo general. Un criterio destacado puede no aplicar: documenta el motivo, conserva la decisión y revisa si afecta una afirmación crítica. No seleccionar un perfil no exime controles, y seleccionarlo no modifica aplicabilidad, criticidad, puntuaciones ni puertas automáticamente. Los avisos son orientativos. No uses un perfil como sustituto de una guía disciplinaria o editorial específica.

- Perfil(s) seleccionado(s): ____
- Justificación y alcance: ____

### Matemática y formalización

Demostraciones, teoremas y modelos formales.

| IDs existentes | Revisión sugerida |
|---|---|
| C039 C046 | Explicitar dominio, axiomas, supuestos y condiciones de existencia. |
| C044 C081 C082 C083 | Definir objetos y notación; comprobar consistencia y dominio de expresiones. |
| C040 C084 C101 | Distinguir demostración completa, lema pendiente, contraejemplo y verificación formal; una prueba numérica no demuestra universalidad. |
| C089 C090 C105 | Si se usa aproximación o software, registrar cotas, precisión, código y dependencias. |
| C117 C119 C124 | Delimitar condiciones del teorema y preservar el estado de conjeturas. |

### Experimental e intervencional

Ensayos controlados, laboratorio y experimentos de campo.

| IDs existentes | Revisión sugerida |
|---|---|
| C035 C040 C140 | Fijar hipótesis, desenlaces, protocolo, reglas de análisis y detención antes de observar resultados. |
| C053 C055 C056 C057 C058 | Precisar unidad experimental, cálculo muestral, asignación, ocultamiento y exclusiones. |
| C059 C060 C067 C068 | Definir comparadores, cegamiento cuando proceda, calibración, controles y fidelidad al protocolo. |
| C078 C085 C088 C099 C100 | Evaluar pérdidas, multiplicidad, sensibilidad, tamaños de efecto e intervalos. |
| C109 C116 C131 C132 C133 C134 | Examinar sesgos, alcance causal y obligaciones éticas según sujetos y datos. |

### Computacional e inteligencia artificial

Software, simulación, algoritmos y evaluación de modelos.

| IDs existentes | Revisión sugerida |
|---|---|
| C053 C055 C059 C060 | Unidad de evaluación, comparadores, ablación, controles negativos y réplicas. |
| C064 C065 C066 C067 | Versiones de software/modelo, prompts, configuración, semillas, herramientas, presupuesto y entorno. |
| C071 C074 C076 C077 C109 | Proveniencia de datos, separación entrenamiento/desarrollo/prueba, fugas, duplicados y contaminación; corpus desconocido no equivale a limpio. |
| C085 C086 C088 C089 C108 | Métricas fijadas, incertidumbre, variabilidad, sensibilidad y benchmarking comparable. |
| C104 C105 C106 C146 | Código, artefactos, entorno y repetición; distinguir replicación independiente de reejecución. |

### Observacional

Cohortes, casos y controles, estudios transversales y registros.

| IDs existentes | Revisión sugerida |
|---|---|
| C031 C053 C054 C055 C056 | Pregunta, población objetivo, muestreo, selección y unidad de análisis. |
| C044 C059 C074 C075 C077 | Definir exposición, desenlace, medición, procedencia y temporalidad. |
| C078 C085 C088 C109 | Confusión, pérdidas, errores de medición, sesgo de selección, ajuste y sensibilidad. |
| C099 C100 C116 C118 C119 | Distinguir asociación de causalidad; justificar identificación causal si se pretende y límites de generalización. |
| C131 C134 C140 | Privacidad, permisos y plan analítico; no asumir exención ética por diseño. |

### Revisión sistemática y síntesis

Revisiones sistemáticas y metaanálisis, cuando corresponda.

| IDs existentes | Revisión sugerida |
|---|---|
| C031 C040 C057 C058 C140 | Pregunta y elegibilidad, protocolo y cambios con fecha. |
| C043 C071 C074 C075 C080 | Bases, estrategia y fechas de búsqueda, selección y extracción trazable. |
| C060 C077 C109 C110 | Evaluación de riesgo de sesgo, revisión independiente cuando corresponda, discrepancias y estudios con datos compartidos. |
| C085 C088 C089 C099 C100 | Justificar síntesis, heterogeneidad, incertidumbre, sensibilidad y sesgo de publicación; no forzar metaanálisis. |
| C117 C118 C119 C120 C145 | Límites de cobertura, aplicabilidad, certeza y disponibilidad del conjunto de extracción. |

## Calibración y aprendizaje de correcciones

1. Fija una versión del material científico compartido (por ejemplo, identificador de expediente o huella del corpus). Registra quién evalúa y la fecha. Para una prueba ciega, custodia las respuestas esperadas fuera de la aplicación hasta congelar las evaluaciones; la interfaz no proporciona aislamiento entre evaluadores.
2. Completa las afirmaciones y sus decisiones. Captura la evaluación desde **Calibración**. La captura conserva texto, contexto, estado declarado, E efectivo, puertas, justificación y referencias históricas por ID; no es una copia completa de las fuentes. Guarda por separado la versión de las fuentes. Repite con otra evaluación del mismo material. Las capturas no son editables en la interfaz, pero un JSON puede modificarse externamente: no existe firma ni garantía de inmutabilidad.
3. Selecciona dos revisiones de la misma versión declarada. Se empareja por proposición y contexto normalizados, no por ID ni orden. Las paráfrasis necesitan conciliación manual. Se informan pares y unidades sin pareja; no se imputan etiquetas. Si no hay pares, las métricas son N/A.
4. Acuerdo = coincidencias de estado declarado / pares; incluye UNKNOWN como categoría. Se informa además el subconjunto con ambos E no NULL y estados distintos de UNKNOWN, y su acuerdo. Kappa nominal de Cohen = (acuerdo observado − acuerdo esperado por los marginales) / (1 − acuerdo esperado); es N/A cuando no hay pares o el acuerdo esperado es 1. Se informan matriz de contingencia, acuerdo G02 y PASS exclusivo de A o B. Una discrepancia no es por sí sola error; una coincidencia no prueba verdad. No se calculan falsos positivos ni exactitud sin una referencia adjudicada. Identidades y equivalencia del material son declaradas; la independencia debe acreditarse externamente.
5. Registra una lección vinculando ambas revisiones y el ID de la afirmación en A. Documenta la discrepancia adjudicada, regla reutilizable, acción, resultado, responsable, fecha y evidencia. Solo se deriva RECONCILED_VERIFIED cuando existe una diferencia de estado, E o G02, los campos exigidos están completos, se declara reconciliación y al menos una fuente vinculada tiene verificación registrada y genealogía válida. Si se invalida esa fuente y no queda otra válida, la lección vuelve a OPEN. El cierre es documental y condicionado a la evidencia registrada: no equivale a certificación externa.
6. Las revisiones y lecciones no alteran las puntuaciones ni las puertas de la evaluación vigente. La corrección científica se hace explícitamente sobre las afirmaciones pertinentes y se captura una nueva evaluación. No hay entrenamiento automático ni modificación de reglas; las lecciones se conservan para auditorías y pruebas futuras.

## Integridad de importación y distribución

Los campos textuales conocidos deben ser cadenas y los indicadores booleanos conocidos deben ser booleanos JSON reales. No se convierten automáticamente objetos, listas, números o textos como "false" a tipos válidos. Los campos opcionales omitidos siguen admitidos; los valores explícitos incompatibles se rechazan antes de reemplazar el expediente. La referencia científica, la autoridad y la suficiencia siguen siendo juicios documentados, no verificados automáticamente por el programa. El informe Markdown representa los metadatos estructurados como JSON, y el expediente JSON conserva los datos originales. El expediente no es un registro firmado ni inmutable. Guarda copias antes de cerrar.


## R010 · Práctica adaptativa por competencias

En Aprender, abre Práctica adaptativa por competencias. Incluye 30 casos bilingües ficticios: 18 de práctica (hasta tres por dominio) y 12 de transferencia (dos por dominio). Diagnostica los seis dominios antes de repetir, exige dos aciertos consecutivos en casos distintos y difiere la retroalimentación de transferencia hasta terminar. Los dominios son genealogía, refutación, causalidad, calibración, incertidumbre y reconciliación. Exporta la sesión en JSON al concluir; el expediente científico, sus marcas y su historial no cambian. La sesión sólo vive en memoria; recargar la pierde si no se ha exportado. El banco de respuestas es visible en el código offline, no es una prueba ciega. Las políticas emuladas no acreditan comprensión humana ni entrenamiento de pesos. El scheduler generaliza la estrategia de R009; no reutiliza su código Python ni sustituye su oráculo. El catálogo y motor científico no cambian.


## Misiones ejecutables

Abre Aprender y el panel de misiones. Elige una, calcula el resultado y escribe los campos. Para conjuntos usa comas sin duplicados; para kappa usa una fracción reducida. Comprueba el entregable para ver las referencias y corregirlo. El resultado representa el último intento evaluado; los cambios posteriores del borrador requieren otra comprobación. Exporta los intentos antes de recargar. Reiniciar misiones no modifica el expediente científico ni la práctica adaptativa.

### Misión colaborativa por contratos (R012)
En Aprender, abre la misión colaborativa. Lee las fuentes ficticias, entrega T01 y después T02 y T03 en cualquier orden. T04 requiere ambas ramas; T05 requiere T04. `ACCEPTED` significa entregable actual comprobado contra el caso sintético; `READY` disponible, `STALE` aceptación no vigente y `BLOCKED` entrada obligatoria no vigente. Un rechazo no borra una aceptación vigente. Simula una revisión de fuente, reentrega y exporta la traza. Los borradores dependientes de entradas modificadas no se reutilizan automáticamente. Los resultados se mantienen en memoria hasta exportarlos; no son acreditaciones ni firmas de identidad.

## R013 · Elegir misión y revisar fuentes

En Aprender → Misión colaborativa por contratos, selecciona Paridad y refutación o Comparación de dos fuentes. Cada misión tiene sus propios entregables, borradores e historial en memoria. En la segunda misión suma A y B por separado, calcula la suma conjunta, compara A con B y entrega la conclusión combinada. Simula una revisión de B: la aceptación de A conserva su vigencia, mientras que los resultados dependientes de B se deben recalcular. Exporta la traza de la misión seleccionada. Cambiar de misión no modifica tu expediente científico. El estado de los contratos es local y no es certificación científica.

### Planificador de colaboración (R014)

En Aprender, abre la misión colaborativa. Selecciona el entregable objetivo: el plan distingue resultados reutilizables, tareas listas, bloqueadas y fuera de alcance. «Ir a la tarea sugerida» mueve el foco al formulario; no entrega respuestas. El orden se basa en descendientes pendientes, no en duración ni coste. Al cambiar una fuente o aceptar un resultado se recalcula el plan. El trabajo fuera del objetivo sigue accesible voluntariamente.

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

Con varias pestañas abiertas sólo una debe guardar. Si aparece «Guardado suspendido»: exporta JSON si necesitas conservar el expediente abierto; después usa Recuperar copia local para cargar la copia vigente, o Reactivar guardado local para sustituirla por el expediente abierto, previa confirmación. Recuperar no reactiva el guardado y puede deshacerse. Si se anuncia una copia ilegible, no se modifica hasta que confirmes su sustitución o su borrado. El guardado local no es una copia de seguridad: exporta JSON.

## R043 — Almacenamiento lleno o bloqueado y Firefox

Aviso «Tus cambios no se están guardando»: si menciona la escritura, exporta JSON y libera espacio del sitio en el navegador; la siguiente edición intentará guardar de nuevo. Si menciona integridad, corrige el error señalado en el expediente. Si menciona otra pestaña, consulta las instrucciones de R042. Al recargar se recupera la última copia guardada, sin las ediciones posteriores al fallo.
