# Plantilla de evaluación científica

Documento autónomo para uso humano o asistido por IA. Sigue las reglas completas incluidas aquí; no requiere otro documento, servicio ni conversación. Registra datos comprobables, no inventes evidencia. Las fichas no puntuables preservan contenido; las puertas no son compensatorias.

# Manual de evaluación científica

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




## Catálogo rellenable

### F01 · Identificación científica

#### C001 · Título
¿Qué se investiga y bajo qué alcance?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C002 · Subtítulo
¿Qué precisión adicional aporta?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C003 · Título abreviado
¿Qué versión breve exige la revista?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C004 · Autores
¿Quién cumple los criterios de autoría?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G04.
Responsabilidad y atribución identificables para un manuscrito destinado a publicación.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C005 · Afiliaciones
¿Con qué instituciones se vinculan?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C006 · ORCID
¿Qué identificadores están comprobados?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C007 · Autor de correspondencia
¿Quién responde por la correspondencia?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C008 · DOI
¿Existe DOI asignado y verificable?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C009 · Fecha y versión
¿Cuál es la fecha y versión del manuscrito?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C010 · Tipo de artículo
¿Qué clase de artículo es?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F02 · Síntesis científica

#### C011 · Resumen
¿Qué contexto, objetivo, método, resultado y conclusión resume?
Prioridad: CONTAINER. Puntuable: No. Puertas: G04.
Contenedor estructural sin puntos propios.
Contiene: C012, C013, C014, C015, C016
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C012 · Contexto resumido
¿Qué problema explica el resumen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C013 · Objetivo resumido
¿Qué objetivo declara el resumen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C014 · Metodología resumida
¿Qué método sintetiza?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C015 · Resultados principales resumidos
¿Qué hallazgos reales sintetiza?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C016 · Conclusión resumida
¿Qué interpretación respaldada sintetiza?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C017 · Palabras clave
¿Qué términos facilitan su indexación?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C018 · Resumen gráfico
¿Qué representación fiel complementa el resumen?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C019 · Hallazgos destacados
¿Qué aportaciones se destacan sin exagerar?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C020 · Resumen divulgativo
¿Cómo se comunica a no especialistas?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F03 · Introducción y contextualización

#### C021 · Introducción
¿Qué introduce y delimita el artículo?
Prioridad: CONTAINER. Puntuable: No. Puertas: Según dependencia.
Contenedor estructural sin puntos propios.
Contiene: C024, C025, C026, C027, C028, C029, C030, C043
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C022 · Antecedentes
¿Qué antecedentes verificables existen?
Prioridad: SUBCRITERION. Puntuable: No. Puertas: Según dependencia.
Subcriterio conservado, evaluado en unidad destino.
Integrado en: C043
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C023 · Contexto histórico
¿Cómo evolucionó el problema?
Prioridad: SUBCRITERION. Puntuable: No. Puertas: Según dependencia.
Subcriterio conservado, evaluado en unidad destino.
Integrado en: C043
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C024 · Estado del arte
¿Qué métodos y resultados previos se conocen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C025 · Planteamiento del problema
¿Cuál es el problema concreto?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Sin problema definido no se puede evaluar pertinencia de la solución.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C026 · Brecha de conocimiento
¿Qué falta por conocer y cómo se sustenta esa brecha?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C027 · Justificación
¿Por qué merece investigarse?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C028 · Relevancia científica
¿Qué importancia disciplinar tiene?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C029 · Relevancia social o tecnológica
¿Qué utilidad potencial tiene y con qué restricciones?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C030 · Alcance
¿Qué queda dentro y fuera del estudio?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Sin alcance no se pueden delimitar las inferencias.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F04 · Arquitectura epistemológica

#### C031 · Pregunta de investigación
¿Qué pregunta evaluable guía el estudio?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Sin pregunta o proposición equivalente no se puede fijar el criterio de respuesta.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C032 · Preguntas secundarias
¿Qué subpreguntas lo descomponen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C033 · Objetivo general
¿Cuál es el objetivo global?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Sin objetivo no se puede evaluar cumplimiento del diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C034 · Objetivos específicos
¿Qué objetivos parciales son evaluables?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C035 · Hipótesis principal
¿Qué proposición se somete a contraste?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
En diseños confirmatorios con hipótesis explícita, evita redefinirla tras observar resultados; no se exige en todo estudio.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C036 · Hipótesis secundarias
¿Qué proposiciones adicionales se evalúan?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C037 · Hipótesis nula
¿Cuál es H0 si procede?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C038 · Hipótesis alternativa
¿Cuál es H1 si procede?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C039 · Supuestos
¿Qué condiciones se asumen?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Los supuestos materiales delimitan inferencia o demostración.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C040 · Criterios de refutación
¿Qué observaciones o contraejemplos cuestionarían la propuesta?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G03.
Criterio previo de rechazo, contraejemplo o evaluación adecuado al diseño; crítico para afirmaciones confirmatorias refutables.
- Control: Fijar hipótesis, resultado primario, criterio de rechazo/refutación y reglas de detención antes de datos en confirmatorios; en exploratorios marcar como tal.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F05 · Fundamentación científica

#### C041 · Marco teórico
¿Qué teoría sustenta el trabajo?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C042 · Marco conceptual
¿Qué conceptos y fronteras se definen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C043 · Revisión de literatura
¿Qué literatura relevante se examinó y cómo?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C044 · Definiciones operacionales
¿Cómo se operacionalizan conceptos y medidas?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Definiciones operacionales necesarias para interpretar medición o proposición.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C045 · Principios fundamentales
¿Qué principios se usan?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C046 · Axiomas o postulados
¿Qué axiomas se adoptan?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C047 · Modelos existentes
¿Qué alternativas o modelos preceden al estudio?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C048 · Relaciones conceptuales
¿Qué relaciones se postulan y de qué tipo son?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C049 · Contradicciones existentes
¿Qué contradicciones se identificaron?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C050 · Propuesta original
¿Qué se propone y qué novedad queda por verificar?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F06 · Diseño metodológico

#### C051 · Metodología
¿Qué método se eligió y por qué?
Prioridad: CONTAINER. Puntuable: No. Puertas: G05.
Contenedor estructural sin puntos propios.
Contiene: C052, C053, C054, C055, C056, C057, C058, C059, C060, C061, C062, C063, C064, C065, C066, C067, C068, C069, C070
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C052 · Enfoque de investigación
¿Qué enfoque se utiliza?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C053 · Diseño de investigación
¿Qué diseño permite responder la pregunta?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G03.
El diseño determina qué inferencias son identificables.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C054 · Universo o población
¿Cuál es la población o dominio?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Población o universo requerido para inferencias poblacionales.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C055 · Muestra
¿Qué muestra o casos se incluyen?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Unidades, denominador y justificación de tamaño necesarios para precisión y potencia cuando apliquen.
- Control: Unidad de análisis, tamaño por grupo, potencia o precisión objetivo y efecto mínimo cuando pertinente; dependencia/clustering y pérdidas; no tratar respuestas repetidas del mismo ítem/modelo como independientes.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C056 · Método de muestreo
¿Cómo se seleccionan?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Selección, asignación y procedimiento determinan sesgos e inferencia cuando apliquen.
- Control: Método de muestreo, asignación aleatoria o justificación de no aleatorizar; semilla y ocultamiento de asignación cuando pertinente.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C057 · Criterios de inclusión
¿Cuáles son los criterios de inclusión?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Elegibilidad previa evita selección oportunista cuando material.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C058 · Criterios de exclusión
¿Cuáles son los criterios de exclusión?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Exclusiones y pérdidas pueden invalidar comparabilidad cuando material.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C059 · Variables
¿Qué variables y unidades se definen?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Variables y desenlaces definidos previamente para inferencias confirmatorias.
- Control: Variables, resultado primario y secundarios, definición antes de análisis confirmatorio.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C060 · Controles experimentales
¿Qué controles reducen explicaciones alternativas?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G03.
Controles, comparadores, cegamiento y ablaciones pertinentes descartan explicaciones alternativas; no todos los diseños requieren todos.
- Control: Comparador y controles negativos/positivos pertinentes; cegamiento de evaluador/etiquetas cuando posible, declarar límites; ablación controlada de módulos o prompts para atribuir mejoras; igualar presupuesto y condiciones.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F07 · Instrumentación y ejecución

#### C061 · Materiales
¿Qué materiales y versiones se utilizaron?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C062 · Instrumentos
¿Qué instrumentos y precisión se emplearon?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Validez de instrumentos cuando determina la medición principal.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C063 · Equipamiento
¿Qué equipamiento se usó?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C064 · Software
¿Qué software, versiones y dependencias?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Identidad y versión de software/modelo cuando la afirmación depende de él.
- Control: Proveedor, modelo exacto, snapshot/version, fecha, API/SDK y herramientas disponibles; versión dinámica como limitación si no congelable.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C065 · Algoritmos
¿Qué algoritmos y pseudocódigo se usaron?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Algoritmo o procedimiento central reproducible cuando pertinente.
- Control: Prompts de sistema/usuario, pipeline, scoring, herramientas/RAG, código y reglas de evaluación; controlar acceso a respuestas.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C066 · Parámetros y configuraciones
¿Qué parámetros, semillas y configuraciones?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Configuraciones y semillas materiales para reproducir el resultado computacional.
- Control: Temperatura, top-p, semillas si disponibles, max tokens, número de réplicas, presupuesto y configuración; declarar no determinismo.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C067 · Protocolo experimental
¿Qué pasos se planearon y cuáles se ejecutaron?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05.
Protocolo y separación de fases necesarios para ejecutar y auditar sin fuga.
- Control: Protocolo congelado; entrenamiento/ajuste/desarrollo separados de test sellado; custodia de respuestas, sin retroalimentación del holdout; evitar repetir hasta obtener PASS.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C068 · Calibración
¿Cómo se comprobó la calibración?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C069 · Ambiente experimental
¿En qué condiciones se ejecutó?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C070 · Cronología experimental
¿Cuándo ocurrieron los eventos y desviaciones?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G05.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F08 · Datos y evidencia

#### C071 · Fuentes de datos
¿De dónde vienen los datos?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G02.
Origen de los datos necesarios para evaluar la afirmación.
- Control: Identidad/versión y fechas del benchmark y de datos de entrenamiento si disponibles; test privado o temporalmente posterior cuando defendible.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C072 · Datos primarios
¿Qué observaciones originales existen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G02.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C073 · Datos secundarios
¿Qué datos de terceros se reutilizan?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G02.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C074 · Procedencia
¿Qué genealogía y permisos tienen?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G02.
Procedencia y separación de fuentes para detectar contaminación.
- Control: Proveniencia y cronología de ejemplos, hashes/versiones y deduplicación exacta y semántica entre train/dev/test y fuentes de recuperación.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C075 · Recolección de datos
¿Cómo se recopilaron?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Obtención de datos consistente con el diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C076 · Preprocesamiento
¿Qué transformaciones se aplicaron?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G02.
Transformaciones materiales y prevención de fuga cuando apliquen.
- Control: Preprocesamiento, transformaciones y deduplicación; pruebas de fuga directa/indirecta, cache, herramientas/RAG, y acceso a etiquetas.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C077 · Calidad de datos
¿Qué controles de calidad se ejecutaron?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Calidad suficiente de datos para la inferencia.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C078 · Datos faltantes
¿Qué falta y cómo se trata?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Pérdidas/datos faltantes materiales y tratamiento declarado.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C079 · Evidencia documental o experimental
¿Qué artefactos respaldan las observaciones?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Soporte utilizable para las afirmaciones materiales.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C080 · Trazabilidad
¿Cómo se enlaza cada afirmación con su evidencia?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Enlaces verificables entre afirmaciones y soporte.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F09 · Arquitectura matemática y analítica

#### C081 · Modelo matemático
¿Qué modelo y dominio se formalizan?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Modelo formal cuando es el objeto de la investigación.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C082 · Fórmulas y ecuaciones
¿Qué ecuaciones, unidades y condiciones se usan?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G02.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C083 · Notación y nomenclatura
¿Qué símbolos y convenciones se definen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G02.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C084 · Demostraciones
¿Qué proposiciones se demuestran y bajo qué hipótesis?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Demostración adecuada cuando se acredita un teorema.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C085 · Métodos estadísticos
¿Qué pruebas o estimadores se aplican y por qué?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G02, G03.
Análisis apropiado para las inferencias estadísticas declaradas.
- Control: Estimación, intervalos, múltiples comparaciones, agrupación por ítem/sujeto, variación entre semillas; análisis previo frente a post hoc.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C086 · Métricas e indicadores
¿Qué métricas, denominadores y criterios se utilizan?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G02.
Métricas válidas y previamente definidas cuando confirmatorias.
- Control: Métrica primaria fijada antes, rúbrica, evaluación ciega cuando posible, acuerdo entre evaluadores; reportar costo/latencia si forman parte de la afirmación.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C087 · Estimación de parámetros
¿Cómo se ajustan o estiman parámetros?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G02.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C088 · Análisis de sensibilidad
¿Qué cambia al variar supuestos?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G02.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C089 · Cuantificación de incertidumbre
¿Cómo se cuantifica la incertidumbre?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02.
Incertidumbre material reportada conforme al método.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C090 · Análisis de error
¿Qué errores, cotas y fuentes de desviación se identifican?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G02.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F10 · Resultados

#### C091 · Resultados principales
¿Qué resultados responden a los objetivos?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02, G03.
Resultado central real y trazable para informe de resultados.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C092 · Resultados secundarios
¿Qué resultados complementarios se obtuvieron?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C093 · Resultados negativos
¿Qué resultados nulos o adversos se observaron?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02, G03.
Resultados negativos materiales no pueden omitirse selectivamente.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C094 · Resultados inesperados
¿Qué hallazgos exploratorios aparecieron?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C095 · Tablas
¿Qué tablas contienen datos y unidades?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: G03.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C096 · Gráficas
¿Qué gráficas representan fielmente los datos?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: G03.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C097 · Figuras y diagramas
¿Qué figuras se usan y cuál es su naturaleza?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: G03.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C098 · Comparaciones
¿Qué comparaciones y denominadores son válidos?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C099 · Tamaños de efecto
¿Qué magnitudes de efecto se estimaron?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C100 · Intervalos de confianza o credibilidad
¿Qué intervalos se calcularon y con qué interpretación?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F11 · Validación y reproducibilidad

#### C101 · Verificación
¿Qué especificaciones se verificaron y con qué pruebas?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02, G03.
Comprobaciones pertinentes del resultado.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C102 · Validación interna
¿Qué amenazas internas fueron controladas?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G03.
Validez interna suficiente para alcance acreditado.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C103 · Validación externa
¿En qué condiciones externas se evaluó?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C104 · Repetibilidad
¿Qué repetición bajo condiciones semejantes se ejecutó?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C105 · Reproducibilidad
¿Qué datos y código permiten recomputar resultados?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Control: Código, fixtures, datos permitidos, entorno, versión y repetición; si modelo remoto cambia, informar límite.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C106 · Replicación
¿Qué replicación independiente se realizó o sigue pendiente?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C107 · Robustez
¿Qué perturbaciones se ensayaron?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C108 · Benchmarking
¿Contra qué referencias se compara en igualdad de condiciones?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C109 · Análisis de sesgos
¿Qué sesgos se evaluaron?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G03.
Sesgos materiales, incluidos contaminación y selección, evaluados o acotados.
- Control: Contaminación del benchmark, memorización, selección de mejores corridas, juez sesgado; pruebas con ítems inéditos, canarios autorizados, variantes y análisis de sensibilidad. No afirmar ausencia absoluta si corpus de entrenamiento opaco.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C110 · Evaluación independiente
¿Quién evaluó qué de forma independiente y con qué evidencia?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F12 · Discusión científica

#### C111 · Discusión
¿Qué significan los resultados dentro de su alcance?
Prioridad: CONTAINER. Puntuable: No. Puertas: G03.
Contenedor estructural sin puntos propios.
Contiene: C112, C113, C114, C115, C116, C117, C118, C119, C120
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C112 · Interpretación teórica
¿Cómo se relacionan con la teoría?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C113 · Contraste de hipótesis
¿Qué hipótesis quedan respaldadas o cuestionadas?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G03.
Contraste con hipótesis original cuando confirmatorio.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C114 · Comparación con literatura
¿Cómo se comparan con literatura previa?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C115 · Explicaciones alternativas
¿Qué explicaciones rivales siguen siendo plausibles?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C116 · Análisis causal
¿Qué inferencias causales permite realmente el diseño?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G03.
Identificación causal necesaria solamente si se afirma causalidad.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C117 · Limitaciones
¿Qué restricciones afectan el estudio?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G03.
Limitaciones materiales necesarias para no inducir a error.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C118 · Amenazas a la validez
¿Qué amenazas a la validez subsisten?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G03.
Amenazas materiales a la validez identificadas y tratadas.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C119 · Generalización
¿A qué dominios se puede extrapolar y con qué evidencia?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C120 · Incertidumbre residual
¿Qué incertidumbre persiste?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F13 · Conclusiones y evolución científica

#### C121 · Conclusiones
¿Qué síntesis respaldan los resultados?
Prioridad: CONTAINER. Puntuable: No. Puertas: G03.
Contenedor estructural sin puntos propios.
Contiene: C122, C123, C124, C125, C126, C127, C128, C129, C130
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C122 · Respuesta a la pregunta
¿Qué respuesta admite la pregunta inicial?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G03.
Respuesta a la pregunta limitada a lo que permite la evidencia.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C123 · Evaluación de objetivos
¿Qué objetivos se alcanzaron y cuáles no?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C124 · Estado de las hipótesis
¿Qué estado tiene cada hipótesis?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G03.
Estado fiel de hipótesis cuando existe.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C125 · Contribuciones originales
¿Qué aportes se distinguen del conocimiento previo?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C126 · Implicaciones teóricas
¿Qué implicaciones teóricas se justifican?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C127 · Implicaciones prácticas
¿Qué aplicaciones son demostradas frente a potenciales?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C128 · Recomendaciones
¿Qué acciones se recomiendan y con qué evidencia?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C129 · Investigaciones futuras
¿Qué trabajo futuro puede reducir incertidumbre?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C130 · Preguntas abiertas
¿Qué preguntas permanecen abiertas?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F14 · Ética, responsabilidad y transparencia

#### C131 · Declaración ética
¿Qué consideraciones éticas se aplican?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G01, G04.
Declaraciones éticas exigibles según estudio.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C132 · Aprobación de comité ético
¿Qué aprobación verificable existe si se requiere?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G01.
Aprobación ética obligatoria antes de ejecutar lo afectado.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C133 · Consentimiento informado
¿Qué consentimiento se obtuvo si procede?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G01.
Consentimiento obligatorio cuando corresponda.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C134 · Protección de datos
¿Cómo se protege la información?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G01.
Privacidad y tratamiento legítimo cuando hay datos protegidos.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C135 · Conflictos de interés
¿Qué conflictos se declaran?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04, G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C136 · Financiamiento
¿Quién financia y qué papel desempeña?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04, G03.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C137 · Contribución de autores
¿Qué contribución tiene cada autor?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C138 · Agradecimientos
¿Qué colaboradores deben reconocerse?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: Según dependencia.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C139 · Declaración de uso de IA
¿Qué uso de IA debe transparentarse según la política aplicable?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C140 · Registro o prerregistro
¿Qué protocolo se registró y qué desviaciones hubo?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G05, G03, G04.
Registro/prerregistro cuando obligatorio; en confirmatorios exige distinguir fijación previa de exploración, sin fingir prerregistro.
- Control: Fecha y versión del protocolo, historial de cambios, desviaciones; nunca prerregistro retrospectivo.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

### F15 · Referencias, persistencia y materiales complementarios

#### C141 · Referencias bibliográficas
¿Qué referencias verificadas corresponden a las citas?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02, G04.
Fuentes materiales localizables para sostener afirmaciones citadas.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C142 · Apéndices
¿Qué desarrollo adicional se incorpora?
Prioridad: SUBCRITERION. Puntuable: No. Puertas: Según dependencia.
Subcriterio conservado, evaluado en unidad destino.
Integrado en: C144
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C143 · Anexos
¿Qué documentos externos se adjuntan?
Prioridad: SUBCRITERION. Puntuable: No. Puertas: Según dependencia.
Subcriterio conservado, evaluado en unidad destino.
Integrado en: C144
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C144 · Material suplementario
¿Qué material adicional se identifica y versiona?
Prioridad: OPTIONAL. Puntuable: Sí. Puertas: G04.
Complemento no bloqueante por defecto; si es exigencia material/editorial, elevar prioridad antes de evaluar.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C145 · Declaración de disponibilidad de datos
¿Dónde están los datos o por qué se restringen?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C146 · Declaración de disponibilidad de código
¿Dónde está el código o por qué no está disponible?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C147 · Repositorio científico
¿Qué repositorio y versión preservan los artefactos?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: Según dependencia.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C148 · Licencias
¿Qué derechos y licencias corresponden?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G01, G04.
Derechos y licencias necesarios para la acción concreta.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C149 · Historial editorial
¿Qué eventos editoriales realmente ocurrieron?
Prioridad: IMPORTANT. Puntuable: Sí. Puertas: G04.
Contribuye a interpretación y transparencia; puede volverse crítico según afirmación y diseño.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

#### C150 · Correcciones y supersesiones
¿Qué correcciones, retractaciones o versiones existen?
Prioridad: CRITICAL. Puntuable: Sí. Puertas: G02, G03, G04.
Correcciones/retractación materiales no se pueden omitir al acreditar el trabajo.
- Aplicabilidad y motivo / etapa y motivo / prioridad efectiva: ____
- Presencia / acceso / sustento: ____
- Contenido: ____
- D y justificación (NULL si no evaluado; N/A si excluido): ____
- Afirmaciones, evidencias, dependencias y brechas: ____
- Observaciones / siguiente acción: ____

## Registros repetibles

### Afirmación
- ID / proposición exacta / contexto (población, comparador, desenlace): ____
- Tipo epistemológico / prioridad / central: ____
- Evidencias favorables y contrarias / dependencias: ____
- Sustento / E / puntuación de contraevidencia / justificación: ____
- Contradicción material / independencia requerida y verificada: ____
- G01, G05, G02, G03 y G04 por acción: decisión, alcance, autoridad, evidencia, motivo, restricción, continuidad y liberación: ____

### Evidencia
- ID / referencia / localizador exacto / fecha y versión: ____
- Acceso / naturaleza / verificación / evaluador: ____
- Extracto / limitaciones: ____

### Brecha
- ID / localización / criticidad / descripción / dependencias: ____
- Intentos / decisión / restricciones / alternativa / próxima acción: ____
- Estado / R / evidencia de resolución / disparador de reentrada: ____

### Experimento y corrección
- ID / protocolo original / hipótesis y criterios previos / fecha de congelación / primer acceso a datos: ____
- Entorno / entradas / ejecución / resultados esperados y observados / evidencia: ____
- Versión previa / cambio / motivo / fecha / afectados / verificación: ____

## Auditoría y salida
| Dimensión | Estado | Evidencia y limitaciones |
|---|---|---|
| Completitud estructural | ____ | ____ |
| Coherencia semántica | ____ | ____ |
| Exactitud factual | ____ | ____ |
| Solidez matemática | ____ | ____ |
| Calidad metodológica | ____ | ____ |
| Calidad de evidencia | ____ | ____ |
| Validez estadística | ____ | ____ |
| Trazabilidad | ____ | ____ |
| Reproducibilidad | ____ | ____ |
| Falsabilidad | ____ | ____ |
| Originalidad | ____ | ____ |
| Integridad ética | ____ | ____ |
| Incertidumbre residual | ____ | ____ |
| Impacto científico | ____ | ____ |
| Generalización | ____ | ____ |

- D / E / R: puntajes, denominadores, intervalos y cobertura: ____
- E mínimo central y por prioridad: ____
- Brechas abiertas / acotadas / resueltas verificadas: ____
- Puertas por afirmación / operaciones bloqueadas / rutas permitidas: ____
- Conclusión delimitada, incertidumbre residual y siguiente acción: ____
- Motivo de detención / condiciones de reentrada / versión y exportación: ____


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

## Calibración y aprendizaje (opcional)

Material compartido / versión: ____ · Evaluador: ____ · Fecha: ____

Conservar una ficha por afirmación: ID, proposición, contexto, estado declarado, E efectivo o NULL, decisiones G01–G05, razón y referencias históricas. Preservar la evidencia de cada revisión por separado.

Comparación: revisión A ____ / B ____; pares por proposición y contexto ____; solo A ____; solo B ____; acuerdo de estados (incluye UNKNOWN) ____; kappa nominal ____; pares con ambos E evaluados y no UNKNOWN ____; acuerdo de ese subconjunto ____; acuerdo G02 ____; PASS solo A ____; PASS solo B ____. Si no hay pares o kappa es indefinido, declarar N/A. No llamar error a una discrepancia sin adjudicación.

Lección: ID ____; revisiones A/B ____; ID de afirmación en A ____; discrepancia adjudicada ____; regla reutilizable ____; acción correctiva ____; resultado ____; responsable ____; fecha ____; evidencia verificada ____; estado declarado ____; resolución derivada ____. No cerrar por declaración solamente. No modificar automáticamente el método ni acreditar conclusiones mediante concordancia. Mantener la independencia y el cegamiento como requisitos externos cuando correspondan.

## Integridad de importación y distribución

Los campos textuales conocidos deben ser cadenas y los indicadores booleanos conocidos deben ser booleanos JSON reales. No se convierten automáticamente objetos, listas, números o textos como "false" a tipos válidos. Los campos opcionales omitidos siguen admitidos; los valores explícitos incompatibles se rechazan antes de reemplazar el expediente. La referencia científica, la autoridad y la suficiencia siguen siendo juicios documentados, no verificados automáticamente por el programa. El informe Markdown representa los metadatos estructurados como JSON, y el expediente JSON conserva los datos originales. El expediente no es un registro firmado ni inmutable. Guarda copias antes de cerrar.
