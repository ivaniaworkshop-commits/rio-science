# Clasificación de especies Iris con pétalos frente a sépalos: un benchmark pareado y reproducible

**Subtítulo:** Experimento computacional secundario sobre un conjunto de datos clásico.  
**Título corto:** Iris: pétalos frente a sépalos.  
**Versión:** 1.0 · 17 de diciembre de 2026.  
**Autoría:** texto y código generados por GPT a solicitud del usuario; sin autor humano académico acreditado.  
**Tipo:** informe original de benchmark, no sometido a revisión por pares; no pretende descubrir un resultado botánico nuevo.

## Resumen
**Contexto:** la elección de variables puede cambiar el rendimiento de un clasificador aun cuando el algoritmo no cambie. **Objetivo:** comparar la exactitud de un vecino más cercano (1-NN) usando las dos medidas del pétalo frente a las dos del sépalo. **Método:** análisis secundario de 150 registros Iris, partición estratificada de 90 registros para entrenamiento y 60 para prueba, mismo algoritmo y escalado ajustado solo en entrenamiento. **Resultados:** pétalos: 58/60 aciertos; sépalos: 46/60. Diferencia pareada de 20 puntos porcentuales; prueba exacta bilateral p=0.001831. Las 20 particiones de sensibilidad favorecieron a pétalos. **Conclusión:** el resultado favorece al conjunto de variables del pétalo en este benchmark, pero no demuestra rendimiento poblacional ni superioridad para otros algoritmos o especies.

**Palabras clave:** Iris; clasificación; 1-NN; selección de variables; reproducibilidad; control negativo.

## 1. Introducción y fundamentación
El conjunto Iris, utilizado históricamente para estudiar clasificación multivariada, contiene medidas morfológicas de tres especies. Un algoritmo basado en distancias clasifica por proximidad; escalar las variables evita que una escala numérica domine directamente la distancia. En este informe se mantiene fijo el algoritmo y se varía solo el grupo de características, una comparación por ablación de grupos. Se busca un ejemplo trazable de evaluación científica, no una revisión exhaustiva del estado del arte. La brecha abordada es operacional: medir y documentar la diferencia de rendimiento bajo una configuración concreta.

**Pregunta:** ¿mejora la exactitud del mismo clasificador al usar las medidas del pétalo en lugar de las del sépalo? Preguntas secundarias: ¿persiste la dirección del efecto en otras particiones? ¿qué rendimiento obtiene el control con etiquetas de entrenamiento permutadas?

**Hipótesis:** H1: la exactitud de pétalos supera la de sépalos en la partición fijada; H0 estadística: las probabilidades de los dos tipos de discordancia son iguales bajo el modelo de la prueba pareada; alternativa bilateral: son diferentes. Criterio previsto: diferencia positiva y p bilateral menor que 0.05. Si no se satisface, no se acredita H1 automáticamente. La inferencia estadística supone observaciones de prueba adecuadamente independientes y la interpretación se limita al benchmark; el muestreo biológico original no está verificado.

## 2. Materiales y métodos
**Datos:** `sklearn.datasets.load_iris`, distribución instalada de scikit-learn 1.8.0. 150 registros, 4 variables numéricas (longitud y anchura de sépalos, longitud y anchura de pétalos), 50 registros por cada una de tres clases. No se recogieron datos nuevos ni datos personales. Se incluyeron los 150 registros. No se excluyeron filas. No se detectaron valores NaN; hay 149 filas de características distintas. Ninguna fila idéntica completa cruza la partición principal; no se verifica independencia biológica entre muestras ni coincidencia parcial en los grupos de variables.

**Diseño:** benchmark computacional pareado, exploratorio respecto del conocimiento científico previo. `train_test_split` estratificado por clase, proporción 60/40, semilla 1729. Ambos modelos reciben los mismos 90 índices de entrenamiento y se prueban con los mismos 60 índices. No existe solapamiento de índices. Cada modelo emplea `StandardScaler` ajustado únicamente con entrenamiento y `KNeighborsClassifier(n_neighbors=1, algorithm='brute')`, distancia euclídea por defecto. No hay búsqueda de hiperparámetros. El conjunto de prueba no se usa para ajustar el escalador ni el clasificador. Los algoritmos no son LLM; no hay un evaluador humano subjetivo ni prompts en el procedimiento de clasificación.

**Métricas:** exactitud = número de predicciones correctas / número de registros de prueba. Diferencia = exactitud de pétalos menos exactitud de sépalos. El escalado aplica z=(x−media de entrenamiento)/desviación estándar de entrenamiento. La comparación primaria utiliza una prueba binomial exacta bilateral sobre los pares discordantes (McNemar exacta); IC Wilson 95% descriptivos para cada exactitud, no intervalos simultáneos ni intervalo de la diferencia. El test se interpreta condicionado al diseño; no se pretende una inferencia sobre toda la población de Iris.

**Control negativo:** 1,000 permutaciones de etiquetas de entrenamiento, con semilla 2718 y las etiquetas de prueba intactas. En 1-NN la identidad del vecino depende de la geometría, no de la etiqueta; se reutilizan los vecinos de la condición de pétalos y se verifica que sus predicciones originales coincidan con el pipeline. Se reporta la distribución de exactitud de control. Este procedimiento verifica una propiedad del pipeline bajo permutación, no excluye todas las formas de contaminación o sesgo histórico del dataset.

**Sensibilidad:** 20 particiones adicionales, semillas 0–19, mismo método. Se conservan todas; sus conjuntos se solapan, por lo que no son 20 réplicas independientes ni se combinan sus valores p.

**Entorno:** Python 3.13.5, NumPy 2.3.5, SciPy 1.17.0, scikit-learn 1.8.0. Código, protocolo local e índices de partición se acompañan al artículo. El protocolo se escribió antes de la ejecución local documentada; no hay prerregistro público ni testigo externo de esa secuencia. No se documentan calibración original de instrumentos botánicos ni especificaciones físicas del equipo de cómputo.

## 3. Resultados

| Grupo de variables | Aciertos | Exactitud | IC Wilson 95% |
|---|---:|---:|---:|
| Sépalos | 46/60 | 76.67% | 64.56–85.56% |
| Pétalos | 58/60 | 96.67% | 88.64–99.08% |

Comparación pareada: ambos aciertan 45; solo pétalos acierta 13; solo sépalos acierta 1; ambos fallan 1. Diferencia: +20.00 puntos porcentuales; p exacta bilateral = 0.0018310546875. No se calcula un IC específico de la diferencia ni se reporta una matriz de confusión por especie.

Control negativo: media de exactitud 33.455%; percentil 95 = 48.33%; máximo = 66.67%. Cero de 1,000 permutaciones alcanzan la exactitud original de 96.67%; p Monte Carlo con corrección +1 = 1/1001. Esto no implica probabilidad cero de un resultado extremo.

Sensibilidad: 20/20 diferencias positivas, rango +13.33 a +35.00 puntos porcentuales. No se interpreta como replicación independiente.

Resultados negativos y errores: pétalos falla en 2 registros y sépalos en 14. El control permutado no reproduce la exactitud original. No se efectuó un análisis individual de los errores ni se identifican formalmente hallazgos inesperados.

## 4. Discusión
H1 recibe apoyo dentro de la partición evaluada según el criterio previsto. La diferencia puede explicarse por la mayor capacidad discriminativa de las medidas del pétalo en este conjunto, pero no se ha aislado un mecanismo biológico causal. El resultado no demuestra que el pétalo sea óptimo para todas las especies, todos los clasificadores ni nuevos lugares de muestreo. El tamaño reducido, el carácter clásico y ampliamente conocido del conjunto, el desconocimiento del muestreo original y la ausencia de validación externa limitan la generalización. Una repetición del código no constituye una réplica independiente. No se ha realizado una búsqueda bibliográfica exhaustiva ni comparación con métodos de última generación. La sensibilidad solo examina semillas de partición; no examina otras métricas, hiperparámetros ni variaciones de dominio.

## 5. Conclusión y trabajo futuro
El objetivo comparativo se cumple en este benchmark: con el mismo 1-NN y la partición fijada, las medidas de pétalo clasifican más registros correctamente. Se recomienda preservar los índices y el protocolo, evaluar una colección botánica independiente, inspeccionar errores por clase y contrastar otros clasificadores antes de afirmar generalización. La contribución es el expediente reproducible de comparación, no una nueva ley científica. Pregunta abierta: ¿se mantiene la ventaja bajo cambio de dominio y muestreo independiente?

## 6. Ética y transparencia
Análisis computacional secundario de datos botánicos sin intervención nueva sobre personas o animales ni datos personales. Consentimiento humano y comité de experimentación humana no resultan aplicables al procedimiento local; la autorización/licencia para redistribuir el conjunto original no se verificó y no se redistribuyen sus registros. No se declaran financiación externa ni intereses comerciales para la ejecución local; no se ha auditado la situación de posibles autores humanos. GPT generó el texto y código, realizó el cálculo local y preparó el expediente; no hubo revisor externo. No existe DOI, afiliación académica, ORCID ni repositorio público de este artículo. La licencia de los nuevos artefactos queda sin asignar. No hay historial editorial ni correcciones anteriores del artículo.

## 7. Datos, código y referencias
- Fisher, R. A. (1936). *The use of multiple measurements in taxonomic problems*. Annals of Eugenics, 7, 179–188. Referencia histórica, no inspeccionada directamente durante esta ejecución.
- scikit-learn 1.8.0, `sklearn.datasets.load_iris`. Fuente de datos local inspeccionada mediante código; documentación y datos originales de recolección no auditados independientemente.
- `protocolo.md`: criterios y diseño local.
- `experimento.py`: reproducción del cálculo (requiere las dependencias indicadas).
- `resultados.json`: resultados, versiones, índices y huellas SHA-256. La huella de datos se calcula sobre bytes de X float64 little-endian seguidos de y int64 little-endian; acredita identidad de esa representación, no validez científica.

No se incluye el conjunto de datos original: se recupera desde la versión instalada de scikit-learn.
