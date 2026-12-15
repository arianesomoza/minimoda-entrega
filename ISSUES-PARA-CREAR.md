# Issues creados en GitHub

> **Estado:** `[x]` Ya creados en `arianesomoza/minimoda-entrega` (`#1`, `#2`, `#3`, PR `#4` abierto sin mergear, `#5`, `#6`, `#7`) y PR `#8` de Clase 4.

Repo: https://github.com/arianesomoza/minimoda-entrega/issues

**El orden importa porque GitHub numera issues y PR en una sola secuencia.** Los README ya apuntan a estos números:

1. Issues A, B, C (Clase 6) → quedan como **#1, #2, #3**.
2. Pull request `clase-06-api` → queda como **#4** (no mergear).
3. Issues D, E, F (Clase 7) → quedan como **#5, #6, #7**.

Antes de todo, crear las etiquetas.

**Etiquetas a crear** (Issues → Labels → New label): `api`, `performance`, `accesibilidad`, `visual`.

---

## Clase 6 · Issue A · etiqueta `api`

**Título:** `POST /pedidos con email inválido devuelve 500 sin el esquema Error (contrato: 400)`

```markdown
**Entorno:** MiniModa API 1.0.0 · `MODO=con-defectos` · http://localhost:4000 (corrida del 30/11/2026)

**Esperado (contrato):** `400` con el esquema `Error` (`codigo`, `mensaje`, `detalles`).
Cita: `paths./pedidos.post.responses.400` + `components.schemas.Error`.

**Obtenido:** `500 {"mensaje":"Error interno."}`

**Pasos:**
1. `POST /carritos` y agregar 1 producto.
2. `POST /pedidos` con `"email": "esto-no-es-un-email"`.

**Impacto:** el cliente no puede distinguir un dato inválido de una falla del servidor.
**Severidad propuesta:** media.
**Evidencia:** `clase-06/informe-api-y-carga.md` (caso C6) y `clase-06/resultados/coleccion.txt`.
```

## Clase 6 · Issue B · etiqueta `api`

**Título:** `POST /carritos/{id}/items acepta cantidad 0 y responde 201 (contrato: 400, minimum 1)`

```markdown
**Entorno:** MiniModa API 1.0.0 · `MODO=con-defectos` · http://localhost:4000 (corrida del 30/11/2026)

**Esperado (contrato):** `400` con el esquema `Error`.
Cita: `components.schemas.NuevoItem.properties.cantidad.minimum=1` + `paths./carritos/{carritoId}/items.post.responses.400`.

**Obtenido:** `201` y el item queda con `cantidad: 0`.
Además, `GET /carritos/{id}` devuelve `precioUnitario` como string (`"5600"`) en vez de `number` (caso C4).

**Pasos:**
1. `POST /carritos`.
2. `POST /carritos/{id}/items` con `{"productoId":3,"cantidad":0}`.

**Impacto:** carritos con cantidades inválidas que pueden romper totales.
**Severidad propuesta:** media.
**Evidencia:** `clase-06/informe-api-y-carga.md` (casos C2 y C4).
```

## Clase 6 · Issue C · etiqueta `performance`

**Título:** `GET /productos/buscar: p95 = 402,35 ms con 20 VU, supera el umbral de 300 ms del contrato`

```markdown
**Entorno:** k6 v1.4.2 y la API en la misma máquina, `http://localhost:4000`, `MODO=con-defectos` (30/11/2026).

**Perfil:** `GET /productos/buscar?q=remera`, rampa de 10 s, 30 s sostenido, bajada de 5 s, `sleep(1)`.

**Umbral:** `p(95) < 300 ms` y menos de 1 % de errores.

| corrida | p95 | errores | umbrales |
|---|---|---|---|
| 1 VU | 49,33 ms | 0 % | ✓ |
| 5 VU | 49,97 ms | 0 % | ✓ |
| 20 VU | **402,35 ms** | 0 % | ✗ `p(95)<300` |

**Limitación:** k6 y la API compartieron CPU y memoria, y fue una sola corrida por perfil.
**Evidencia:** `clase-06/k6/resultados/` (`resumen-1-vu.txt`, `resumen-5-vu.txt`, `resumen-20-vu.txt`, `reporte-20-vu.html`).
```

---

## Clase 7 · Issue D (#5) · etiqueta `accesibilidad`

**Título:** `El foco no se ve y el banner de cookies lo tapa`

```markdown
**Título:** El foco no se ve y el banner de cookies lo tapa

**Página y entorno:** https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/ (v1 y v2) · Chrome 1280×800, navegación solo con teclado, sin aceptar cookies.

**Pasos para reproducir:**
1. Abrir https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/ a `1280×800` sin aceptar el banner de cookies.
2. Recorrer la página presionando `Tab` hasta llegar a la sección «Recibí ofertas».
3. Observar el campo «Tu email» (`#email`) y el botón «Suscribirme».

**Resultado obtenido:**
- Ningún elemento muestra foco visible al tabular (`*:focus{outline:none}` sin reemplazo ni `box-shadow`).
- El banner fijo de cookies (`120 px` de alto) tapa completamente el campo «Tu email» y el botón «Suscribirme» cuando reciben el foco.

**Resultado esperado:** todo elemento enfocable debe mostrar un indicador de foco visible y no quedar oculto detrás del banner fijo de cookies.

**Criterio WCAG 2.2:** `2.4.7 Foco visible (AA)` y `2.4.11 Foco no oscurecido (mínimo) (AA)`.

**Impacto:** una persona que navega con teclado no sabe dónde está el foco ni puede ver los campos tapados por el banner.

**¿Lo detectó Lighthouse?** No.

**Evidencia:**
- [`clase-07-accesibilidad/evidencias/resultados-playwright.json`](https://github.com/arianesomoza/minimoda-entrega/blob/main/clase-07-accesibilidad/evidencias/resultados-playwright.json) (`tabOrder`)
- [`clase-07-accesibilidad/evidencias/capturas/teclado-email-tapado.png`](https://github.com/arianesomoza/minimoda-entrega/blob/main/clase-07-accesibilidad/evidencias/capturas/teclado-email-tapado.png)
```

## Clase 7 · Issue E (#6) · etiqueta `accesibilidad`

**Título:** `«Comprar ahora» no se puede usar con teclado`

```markdown
**Título:** «Comprar ahora» no se puede usar con teclado

**Página y entorno:** https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/ · Chrome 1280×800, navegación solo con teclado y lector de pantalla Orca 48.1 (Linux).

**Pasos para reproducir:**
1. Abrir https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/ a `1280×800`.
2. Recorrer todos los controles interactivos presionando `Tab` (y en lector de pantalla con la tecla `B` para botones).
3. Intentar alcanzar y activar el botón «Comprar ahora».

**Resultado obtenido:** «Comprar ahora» está implementado como un `<div onclick>` sin `tabindex` (`tabIndex = -1`) ni rol de botón. Nunca recibe el foco con `Tab` y el árbol de accesibilidad/lector solo lo expone como texto estático («Comprar ahora. clickable.»), no como botón.

**Resultado esperado:** «Comprar ahora» debe ser un elemento `<button>` nativo (o control equivalente con foco por teclado, `role="button"` y activación con `Enter` / `Espacio`).

**Criterio WCAG 2.2:** `2.1.1 Teclado (A)` y `4.1.2 Nombre, función, valor (A)`.

**Impacto:** bloquea por completo la compra directa para usuarios que navegan solo con teclado o lector de pantalla.

**¿Lo detectó Lighthouse?** No.

**Evidencia:**
- Hallazgo 10 en [`clase-07-accesibilidad/README.md`](https://github.com/arianesomoza/minimoda-entrega/blob/main/clase-07-accesibilidad/README.md)
- [`clase-07-accesibilidad/evidencias/lector-orca/v1-botones.txt`](https://github.com/arianesomoza/minimoda-entrega/blob/main/clase-07-accesibilidad/evidencias/lector-orca/v1-botones.txt)
```

## Clase 7 · Issue F (#7) · etiqueta `visual`

**Título:** `v2: «Agregar al carrito» desaparece en 375 px`

```markdown
**Título:** v2: «Agregar al carrito» desaparece en 375 px

**Página y entorno:**
- v1: https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/
- v2: https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/index-v2.html
- Viewport móvil `375×812` en Chrome.

**Pasos para reproducir:**
1. Abrir la v1 y la v2 en viewport móvil (`375 px` de ancho).
2. Comparar la zona de botones de compra debajo del precio/talles.
3. Inspeccionar la regla CSS agregada en v2 y correr Lighthouse (móvil).

**Resultado obtenido:** en la v2, a `375 px`, desaparece el botón «Agregar al carrito» por la regla `@media (max-width:599px){.acciones .btn-primario{display:none}}` (`display: none`), cuando el ticket solo pedía agregar el banner «Envío gratis».

**Resultado esperado:** el botón «Agregar al carrito» debe permanecer visible y operativo en `375 px`, igual que en la v1.

**Criterio WCAG 2.2:** No aplica (regresión visual/funcional en responsive).

**Impacto:** en celular los usuarios no pueden agregar el producto al carrito.

**¿Lo detectó Lighthouse?** No: dio `71/100` en las dos versiones (en v2 móvil incluso deja de marcar el error de `aria-label` porque el botón está oculto).

**Evidencia:**
- [`clase-07-accesibilidad/evidencias/capturas/v1-375.png`](https://github.com/arianesomoza/minimoda-entrega/blob/main/clase-07-accesibilidad/evidencias/capturas/v1-375.png)
- [`clase-07-accesibilidad/evidencias/capturas/v2-375.png`](https://github.com/arianesomoza/minimoda-entrega/blob/main/clase-07-accesibilidad/evidencias/capturas/v2-375.png)
```
