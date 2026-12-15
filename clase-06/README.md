# Clase 6 · De la API a la carga, automatizada

- Informe: [`informe-api-y-carga.md`](informe-api-y-carga.md)
- Colección de Bruno: [`coleccion/`](coleccion/) (entorno `local` → `http://localhost:4000`)
- Salida de la colección por CLI: [`resultados/coleccion.txt`](resultados/coleccion.txt)
- Script de k6: [`k6/carga.js`](k6/carga.js) · resultados en [`k6/resultados/`](k6/resultados/)

## Cómo reproducir
```bash
# Terminal 1: API local (repo de referencia, carpeta api/)
cd minimoda-test/api && MODO=con-defectos node server.js

# Terminal 2: colección
npm install -g @usebruno/cli
cd clase-06/coleccion && bru run --env local > ../resultados/coleccion.txt

# Carga (solo localhost)
cd ../k6
k6 run -e VUS=1 carga.js > resultados/resumen-1-vu.txt
k6 run -e VUS=5 carga.js > resultados/resumen-5-vu.txt
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=resultados/reporte-20-vu.html k6 run -e VUS=20 carga.js > resultados/resumen-20-vu.txt
```

## Entrega

- **Qué pedía la consigna:** probar la MiniModa API local (`http://localhost:4000`, `MODO=con-defectos`) contra su contrato OpenAPI con Bruno/Postman CLI, ejecutar pruebas de carga con k6 a 1, 5 y 20 VU, abrir 2 issues `api` + 1 `performance`, y abrir un PR sin mergear en la rama `clase-06-api`.
- **Qué entrego:**
  - `[x]` `informe-api-y-carga.md`, colección de Bruno (`coleccion/` + `resultados/coleccion.txt`: 12/21 tests OK) y pruebas k6 (`k6/carga.js` + `resumen-1/5/20-vu.txt` y `reporte-20-vu.html`; `p95 = 402,35 ms` en 20 VU).
  - `[x]` Issues abiertos en este repo: [#1](https://github.com/arianesomoza/minimoda-entrega/issues/1) (`api`), [#2](https://github.com/arianesomoza/minimoda-entrega/issues/2) (`api`) y [#3](https://github.com/arianesomoza/minimoda-entrega/issues/3) (`performance`).
  - `[x]` [PR #4](https://github.com/arianesomoza/minimoda-entrega/pull/4) abierto sin mergear desde la rama `clase-06-api`.
  - `[ ]` *(Opcional)* Cargar 3 casos de API en Qase (suite «API MiniModa»).
- **Links:**
  - Pull Request (abierto sin mergear): https://github.com/arianesomoza/minimoda-entrega/pull/4
  - Rama `clase-06-api`: https://github.com/arianesomoza/minimoda-entrega/tree/clase-06-api/clase-06
  - Issues: [#1](https://github.com/arianesomoza/minimoda-entrega/issues/1), [#2](https://github.com/arianesomoza/minimoda-entrega/issues/2), [#3](https://github.com/arianesomoza/minimoda-entrega/issues/3)

### Texto listo para pegar en Telegram
```text
Hola! Comparto mi entrega de la Clase 6 (testing de API con Bruno y carga con k6):
PR (sin mergear): https://github.com/arianesomoza/minimoda-entrega/pull/4
Issues: #1, #2 (api) y #3 (performance) en https://github.com/arianesomoza/minimoda-entrega/issues

Incluye colección Bruno (12/21 aserciones OK), corridas k6 a 1/5/20 VU (p95 402,35 ms con 20 VU) e informe en `clase-06/informe-api-y-carga.md`.
```
