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
