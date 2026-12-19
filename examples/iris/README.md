# Caso de estudio reproducible: Iris

Informe computacional generado con ayuda de IA sobre un conjunto de datos clásico; no publicado ni revisado por pares. No incluye datos originales de terceros, solo resultados, índices de partición y código. No valida universalmente la herramienta.

1. Lee `articulo.md` y `protocolo.md`.
2. Abre `../../index.html` y evalúa el artículo sin consultar `expediente.json` si deseas contrastar tu juicio con la referencia interna.
3. Importa `expediente.json`: contiene 150 fichas, ocho afirmaciones (cuatro son sondas adversariales), cuatro registros de evidencia, tres brechas y quince dimensiones. Las valoraciones son internas.
4. Reproduce con `python experimento.py` y las versiones documentadas en `resultados.json`. El script sobrescribe ese archivo; conserva una copia para comparar los bytes. El dataset se carga desde scikit-learn.

La aplicación no requiere esas bibliotecas. Una reproducción computacional no sustituye una replicación científica independiente.
