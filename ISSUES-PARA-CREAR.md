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

## Clase 7 · Issue D · etiqueta `accesibilidad`

**Título:** `El foco no se ve y el banner de cookies lo tapa`

```markdown
**Página:** https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/ (v1 y v2)

**Qué pasa:**
- `*:focus{outline:none}` sin reemplazo: en los 18 pasos de Tab no hay contorno ni `box-shadow`.
- Sin aceptar cookies, el banner fijo (120 px) tapa el campo de email y el botón «Suscribirme» cuando reciben el foco.

**Criterios WCAG 2.2:** 2.4.7 Foco visible (AA) · 2.4.11 Foco no oscurecido (AA).
**¿Lo detectó Lighthouse?** No.
**Evidencia:** `clase-07-accesibilidad/evidencias/capturas/teclado-email-tapado.png` y `resultados-playwright.json` (`tabOrder`).
```

## Clase 7 · Issue E · etiqueta `accesibilidad`

**Título:** `«Comprar ahora» no se puede usar con teclado`

```markdown
**Página:** https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/

**Qué pasa:** «Comprar ahora» es un `<div onclick>`: no recibe foco con Tab (`tabIndex = -1`), no tiene rol de botón y el árbol de accesibilidad lo muestra como texto. Orca solo lo lee como «Comprar ahora. clickable.».

**Criterios WCAG 2.2:** 2.1.1 Teclado (A) · 4.1.2 Nombre, función, valor (A).
**¿Lo detectó Lighthouse?** No.
**Evidencia:** `clase-07-accesibilidad/README.md` (hallazgo 10) y `evidencias/lector-orca/`.
```

## Clase 7 · Issue F · etiqueta `visual`

**Título:** `v2: «Agregar al carrito» desaparece en 375 px`

```markdown
**Páginas:** v1 `.../kit/` y v2 `.../kit/index-v2.html`

**Qué pasa:** en 375 px, la v2 oculta «Agregar al carrito» por la regla `@media (max-width:599px){.acciones .btn-primario{display:none}}`. El ticket MM-217 solo pedía el banner «Envío gratis». En celular no se puede agregar al carrito.

**Esperado:** el botón visible en todos los anchos, igual que en la v1.
**¿Lo detectó Lighthouse?** No: dio 71/100 en las dos versiones.
**Evidencia:** `clase-07-accesibilidad/evidencias/capturas/v1-375.png` y `v2-375.png`.
```
