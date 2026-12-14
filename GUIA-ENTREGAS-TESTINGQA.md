# Guía de Entregas y Pendientes · TestingAI (AcademiaQA)

**Alumna:** Ariane Somoza (`arianesomoza`)  
**Repositorio principal:** https://github.com/arianesomoza/minimoda-entrega  
**Ramas actuales:** `main` y `clase-06-api` en remoto `origin`

Esta guía reúne el estado real de tu repositorio `minimoda-entrega` frente a las consignas del curso **TestingAI (AcademiaQA)** y los pasos concretos que te quedan por completar con tu propia cuenta/sesión antes de cerrar la entrega.

> **Nota de contexto:** Las corridas técnicas y la mayoría de los entregables ya fueron ejecutados en una máquina Linux con apoyo de un asistente de IA, incluyendo Qase (proyecto privado `MM`), Data Studio (enlace público de lector) y los issues de la Clase 5 en `Simonethg/minimoda-test`. Lo marcado con `[ ]` es lo que requiere tu cuenta, tu sesión interactiva o tus acciones manuales en GitHub/Telegram.

---

## 1. Estado actual de `minimoda-entrega`

| Clase | Tema | Carpeta en `main` | Estado | Qué está hecho / Qué falta |
|---|---|---|---|---|
| 1 | Casos del registro con IA | [clase-01/](clase-01/) | 🟡 Falta paso general | `[x]` `practica.md`, 8 capturas app, 5 capturas + `respuestas.md` Gemini, Qase `MM-1` a `MM-3` + 4 capturas.<br>`[ ]` Pegar el link del repo en Telegram.<br>`[ ]` Confirmar que la entrega unificada en `minimoda-entrega` reemplaza al fork pedido por la guía oficial (ver Sección 3D). |
| 2 | MCP y optimización de tareas | [clase-2-mcp/](clase-2-mcp/) | 🟡 Sustituto | `[x]` Servidor `mcp-casos-de-prueba/server.mjs`, `casos/` (`MM-C2-01`..`05` + generado), `CAPACIDADES.md`, Playwright MCP y `evidencia/06-cli-mcp.png`.<br>`[ ]` Captura de `/mcp` con tu sesión en `clase-2-mcp/evidencia/08-mcp-mi-cli.png`. |
| 3 | Seguridad de agentes de IA | [auditoria-agente-minimoda/](auditoria-agente-minimoda/) | ✅ / 🟡 Opcional repo aparte | `[x]` `README.md`, `ataques.md`, `casos-de-prueba.md`, `prompt-asistente.txt`, `hallazgos/H01`..`H06`, `evidencias/reto1`..`reto6.png`.<br>`[ ]` *(Opcional)* Publicarlo también en un repo separado `auditoria-agente-minimoda` si querés espejo exacto de esa consigna. |
| 4 | Checkout automatizado con Playwright | [clase-04/](clase-04/) | 🟡 Sustituto | `[x]` `tests/pago.spec.ts` (3 passed), `casos/pago.md`, `AGENTS.md`, `tests/AGENTS.md`, `.cursor/`, `.claude/`, `scripts/`, `docs/evaluacion-playwright-mcp.md`, `evidencias/cli/`.<br>`[ ]` Capturas con sesión propia (Paso 2 permisos, Paso 3 config usuario, Paso 5 `deny` en vivo). |
| 5 | Onboarding: kit vs. app | [clase-05-onboarding/](clase-05-onboarding/) | ✅ Completo | `[x]` `mapa-afirmaciones.md` (49/46), `tabla-info-vs-app.md` (15 filas), `preguntas-abiertas.md`, `casos-qase.md`, `issues-candidatos.md`, 21 capturas + Qase (`MM-4`..`MM-6`, Run 1) + issues `#15` a `#19` en `Simonethg/minimoda-test`. |
| 6 | API y carga (Bruno + k6) | [clase-06/](clase-06/) | 🟡 Faltan issues reales y PR | `[x]` `informe-api-y-carga.md`, `coleccion/` (Bruno, 12/21 OK en `resultados/coleccion.txt`), `k6/carga.js` y `k6/resultados/` (`p95 = 402,35 ms` en 20 VU, `reporte-20-vu.html`).<br>`[ ]` Abrir los 3 issues reales en `arianesomoza/minimoda-entrega` y abrir rama `clase-06-api` + PR sin mergear (lo pide la guía oficial; hoy no existen).<br>`[ ]` *(Opcional)* Cargar 3 casos en Qase («API MiniModa»). |
| 7 | Accesibilidad y testing visual | [clase-07-accesibilidad/](clase-07-accesibilidad/) | 🟡 Faltan issues reales | `[x]` `README.md` (16 acc + 4 visuales), `evidencias/` (`lighthouse/`, `axe/`, `arbol-accesibilidad/`, 20 `capturas/`, `lector-orca/` con Orca 48.1), `scripts/`.<br>`[ ]` Abrir los 3 issues reales en `arianesomoza/minimoda-entrega`.<br>`[ ]` *(Opcional)* Probar con Narrador o NVDA en Windows. |
| 8 | SQL para QA | [clase-08-sql/](clase-08-sql/) | ✅ Completo | `[x]` `README.md`, `consultas.sql`, `resultados.md`, `correr_consultas.py`, `minimoda.sql`, `defecto-qase.md`, Qase `D-1` y `D-2` + capturas `clase8-defecto.png` y `clase8-defecto-2.png`. |
| 9 | Reporte de métricas | [reportes-qa/](reportes-qa/) | 🟡 Falta validación par | `[x]` `README.md`, `preguntas-negocio.md`, `calcular_kpis.py`, `kpi-calculados.csv`, CSV del kit, `mi-reporte.pdf`, `captura-informe.png`, Data Studio público.<br>`[ ]` Validar los números de los 4 KPI con un compañero/a. |

---

## 2. Pasos en la plataforma Academia QA

De acuerdo con `README.md` de `minimoda-entrega` y las guías oficiales revisadas en `Simonethg/minimoda-test` (`upstream/main`):
- La plataforma Academia QA **no tiene campo para subir archivos ni enlaces** en estas prácticas (ninguna guía oficial en `upstream/main` pide entregar dentro de la plataforma).
- Todas las lecciones ya figuran marcadas como completadas (`11` lecciones).

### Checklist antes de que venza tu acceso a la plataforma
- [x] Confirmar que las 11 lecciones figuran completadas en tu cuenta de Academia QA.
- [ ] Revisar los videos y lecciones que quieras repasar antes de que venza el acceso.
- [ ] Descargar o respaldar localmente los PDF, kits o materiales de la plataforma que quieras conservar (`upstream/main` solo trae guías de Clases 1, 3, 6, 7 y 8; no hay guías de Clases 2, 4, 5 y 9).

---

## 3. Pasos en repositorios propios (GitHub)

Actualmente `https://github.com/arianesomoza/minimoda-entrega` tiene la rama `main` con todas las carpetas reunidas y la rama `clase-06-api` ya subida en `origin` (lista para abrir el PR sin mergear). Revisá estos puntos según cada consigna (A a E):

### A. Clase 6 — Rama `clase-06-api` y PR abierto sin mergear
La guía oficial (`practicas/clase-06/practica-clase6.md`, ítems 9.4 y F.3) pide:
> Subir todo y abrir **1 PR dentro de tu propio repo, sin mergear**, enlazando los issues en la descripción (por ejemplo `Relacionado con #3 y #4`), desde la rama `clase-06-api`.

En `minimoda-entrega`, `clase-06/` ya está en `main` y no existe la rama `clase-06-api` ni un PR abierto. Para que el PR tenga diff, **el cambio del informe se commitea solo en `clase-06-api`**; no toques `clase-06/informe-api-y-carga.md` en `main` hasta después (o nunca, si no vas a mergear el PR).
- [ ] Crear primero los 3 issues de Clase 6 (Sección 4B) para conocer sus números reales.
- [ ] Crear la rama y commitear en ella el informe actualizado con esos números:
  ```bash
  git checkout -b clase-06-api
  # Editá clase-06/informe-api-y-carga.md (sección 3. Issues) con los números reales
  git add clase-06
  git commit -m "Clase 6: enlazar issues reales en informe de API y carga"
  git push -u origin clase-06-api
  ```
- [ ] En GitHub abrir el PR: base `main`, compare `clase-06-api`; descripción `Relacionado con #n1, #n2, #n3`.
- [ ] **No mergear** el PR: debe quedar abierto.

### B. Clase 3 — Repo separado `auditoria-agente-minimoda` (si aplica)
- La consigna de Clase 3 pedía un repositorio público llamado `auditoria-agente-minimoda` (con `README.md`, `hallazgos/`, `casos-de-prueba.md`, `evidencias/`). En `upstream/main` solo hay un ejemplo resuelto sin instrucciones de entrega.
- En `minimoda-entrega` ya tenés la carpeta completa en [auditoria-agente-minimoda/](auditoria-agente-minimoda/).
- [ ] *(Opcional / recomendado si querés cumplir el nombre exacto del repo)* Creá un repo público `https://github.com/arianesomoza/auditoria-agente-minimoda` y subí únicamente el contenido de la carpeta `auditoria-agente-minimoda/`. Si no, usá directamente el enlace `https://github.com/arianesomoza/minimoda-entrega/tree/main/auditoria-agente-minimoda`.

### C. Clase 4 — Rama / PR
- La guía de Clase 4 también mencionaba entrega en rama con PR, pero `clase-04/` ya está integrada en `main`.
- [ ] Cuando agregues tus capturas pendientes de sesión CLI (Sección 5), podés subirlas directo a `main` o mediante una rama + PR mergeado a `main` para dejar historial de PR (opcional; esta guía no verificó que `upstream/main` traiga la consigna de Clase 4).

### D. Clase 1 — Fork y entrega
La guía oficial (`clase-01/README.md` en `upstream/main`) pide hacer **Fork** del repo de la profe, completar `clase-01/practica.md`, subir las capturas de Qase a `clase-01/evidencias/` y elegir entre abrir un PR dentro de tu fork o commit directo en tu `main`, más pegar el link del repo en Telegram. Tu entrega unificada en `minimoda-entrega` reemplaza al fork (`clase-01/practica.md` ya está ahí con sus capturas).
- [ ] Confirmar con la docente o el grupo que la entrega unificada en `minimoda-entrega` es válida en lugar de un fork, o bien pegar en Telegram el link directo `https://github.com/arianesomoza/minimoda-entrega/tree/main/clase-01`.

### E. Verificación general del repositorio `arianesomoza/minimoda-entrega`
- [x] Confirmado que el remoto es `https://github.com/arianesomoza/minimoda-entrega.git` y que los textos del repo están actualizados a nombre de `arianesomoza`.
- [ ] Confirmar en GitHub que el repositorio `arianesomoza/minimoda-entrega` sea **público** (visible para docentes y compañeros sin iniciar sesión).
- [ ] Tras completar los pendientes locales (Sección 5), subir las capturas con `git add`, `git commit` y `git push origin main`. Excepción: el informe de Clase 6 con números reales de issues va **solo** en la rama `clase-06-api` (Sección 3A).
- [ ] Cuando los issues/PR estén hechos, actualizar el [README.md](README.md) raíz: tabla de índice (filas de Clases 6 y 7), línea «Issues documentados…», y los pendientes (Telegram y validación de KPI de la Clase 9).

---

## 4. Contribuciones e issues

> **Importante:** Según `upstream/main`, **ninguna guía de Clase 6 ni Clase 7 pide abrir issues en `Simonethg/minimoda-test`**: ambas piden abrirlos **en tu propio repo de GitHub**. Los únicos issues en el repo de la profe corresponden a la **Clase 5** y ya están hechos.

### A. Clase 5 — Issues en `Simonethg/minimoda-test` (HECHO)
Abiertos el 30/11/2026 desde la cuenta `arianesomoza` (documentados en [clase-05-onboarding/issues-candidatos.md](clase-05-onboarding/issues-candidatos.md)):
- [x] [#15](https://github.com/Simonethg/minimoda-test/issues/15) — *La compra se confirma con el carrito vacío en /checkout*
- [x] [#16](https://github.com/Simonethg/minimoda-test/issues/16) — *El envío no es gratis en Argentina ni con $84.000 en /checkout*
- [x] [#17](https://github.com/Simonethg/minimoda-test/issues/17) — *No hay campo de cupón en /checkout (MINIMODA10)*
- [x] [#18](https://github.com/Simonethg/minimoda-test/issues/18) — */creditos dice «10% de interés» (el kit dice «sin interés»)*
- [x] [#19](https://github.com/Simonethg/minimoda-test/issues/19) — */registro acepta edad 17 (criterios HIST-12: mínimo 18)*

### B. Clase 6 — Issues en tu repo propio `arianesomoza/minimoda-entrega` (PENDIENTE)
En [clase-06/informe-api-y-carga.md](clase-06/informe-api-y-carga.md) figuran documentados con números `#5`, `#6` y `#7` (numeración heredada), pero **tenés que crearlos en `https://github.com/arianesomoza/minimoda-entrega/issues`**:
> GitHub numera los issues por orden de creación en el repo nuevo, así que acá se los nombra por letra y los números reales serán secuenciales. Crear primero los de Clase 6 (el PR los necesita) y después los de Clase 7.

- [ ] Crear etiqueta `api` y etiqueta `performance` en `arianesomoza/minimoda-entrega` (en GitHub → *Issues → Labels*).
- [ ] **Issue A (`api`):** `POST /pedidos con email inválido devuelve 500 sin el esquema Error (contrato: 400)` — incluir `curl` contra `http://localhost:4000`, cita del contrato (`paths./pedidos.post.responses.400` + `components.schemas.Error`), obtenido (`500 {"mensaje":"Error interno."}`), entorno (`MiniModa API 1.0.0`, `MODO=con-defectos`), impacto y severidad propuesta.
- [ ] **Issue B (`api`):** `POST /carritos/{id}/items acepta cantidad 0 y responde 201 (contrato: 400, minimum 1)` — incluir `curl` contra `http://localhost:4000`, cita del contrato (`components.schemas.NuevoItem.properties.cantidad.minimum=1`), obtenido (`201` con `cantidad: 0`), entorno, impacto y severidad propuesta.
- [ ] **Issue C (`performance`):** `GET /productos/buscar: p95 = 402,35 ms con 20 VU, supera el umbral de 300 ms del contrato` — incluir perfil de carga (`10s` rampa, `30s` sostenido, `5s` bajada, `sleep(1)`, `q=remera`), umbral (`p(95) < 300 ms`), métricas obtenidas (`1 VU: 49,33 ms`, `5 VU: 49,97 ms`, `20 VU: 402,35 ms`, `0 %` errores) y aclaración de que k6 y la API corrieron en la misma máquina.
- [ ] Anotar los números reales asignados por GitHub y actualizarlos en [clase-06/informe-api-y-carga.md](clase-06/informe-api-y-carga.md) (sección «3. Issues») **solo en la rama `clase-06-api`** (ver Sección 3A) y citarlos en la descripción del PR.

### C. Clase 7 — Issues en tu repo propio `arianesomoza/minimoda-entrega` (PENDIENTE)
En [clase-07-accesibilidad/README.md](clase-07-accesibilidad/README.md) figuran documentados con los números secuenciales `#5`, `#6` y `#7` (después de los issues `#1`–`#3` y el PR `#4` de Clase 6), y **tenés que crearlos en `https://github.com/arianesomoza/minimoda-entrega/issues`**:
- [ ] Crear etiqueta `accesibilidad` y etiqueta `visual` en `arianesomoza/minimoda-entrega` (*Issues → Labels*).
- [ ] **Issue D (`accesibilidad`):** `El foco no se ve y el banner de cookies lo tapa` — criterios WCAG 2.2 `2.4.7 Foco visible (AA)` y `2.4.11 Foco no oscurecido (AA)`, pasos sin aceptar cookies, resultado obtenido/esperado, impacto y aclarar que **Lighthouse no lo detectó**. (Evidencia en `clase-07-accesibilidad/evidencias/capturas/teclado-email-tapado.png`).
- [ ] **Issue E (`accesibilidad`):** `«Comprar ahora» no se puede usar con teclado` — criterios WCAG 2.2 `2.1.1 Teclado (A)` y `4.1.2 Nombre, función, valor (A)`, `<div onclick>` sin foco ni rol de botón, impacto y aclarar que **Lighthouse no lo detectó**.
- [ ] **Issue F (`visual`):** `v2: «Agregar al carrito» desaparece en 375 px` — regresión visual/funcional no pedida en el ticket MM-217 (`@media (max-width:599px){.acciones .btn-primario{display:none}}`), comparar v1 vs v2 en 375 px, impacto y aclarar que **Lighthouse no lo detectó** (marcó 71/100 en ambas versiones).
- [ ] Actualizar la tabla «Issues abiertos» en [clase-07-accesibilidad/README.md](clase-07-accesibilidad/README.md) con los números reales `#...` asignados por GitHub.

---

## 5. Qase, Data Studio y capturas locales pendientes con sesión CLI propia

### A. Qase — Proyecto privado `MM` (`https://app.qase.io/project/MM`)
- [x] **Clase 1:** Suite «Clase 1 · Registro» con `MM-1`, `MM-2`, `MM-3` y 4 capturas en `clase-01/evidencias/` (`qase-suite-casos.png`, `qase-MM-1-alta-exitosa.png`, `qase-MM-2-password-7-caracteres.png`, `qase-MM-3-edad-fuera-de-rango.png`).
- [x] **Clase 5:** Suite «Clase 5 · Exploratorio MiniModa» (`MM-4`, `MM-5`, `MM-6`) + [Run 1](https://app.qase.io/run/MM/dashboard/1) (`Failed`, 100 %) + capturas `clase-05-onboarding/evidencias/clase5-suite.png` y `clase5-run.png`.
- [x] **Clase 8:** Defecto `D-1` ([Qase D-1](https://app.qase.io/defect/MM/view/1), MODA15) y `D-2` opcional ([Qase D-2](https://app.qase.io/defect/MM/view/2), stock −3), ambos `Major` / `Open` + capturas `clase-08-sql/evidencias/clase8-defecto.png` y `clase8-defecto-2.png`.
- [ ] *(Opcional)* **Clase 6:** Si querés sumar el opcional de la guía, cargar 3 casos en una suite «API MiniModa» dentro del proyecto `MM` en Qase.
- [ ] Recordatorio: como el proyecto `MM` es privado en tu cuenta, asegurate de que todas las capturas en `clase-01/evidencias/`, `clase-05-onboarding/evidencias/` y `clase-08-sql/evidencias/` se vean nítidas en GitHub, porque son la prueba visible para quienes no tienen acceso a tu Qase.

### B. Google Data Studio / Looker Studio (Clase 9)
- [x] Informe creado con los 4 KPI, gráfico de defectos abiertos por severidad, tabla de la corrida con control de `corrida` y conclusión (`no está listo para el go`).
- [x] Vínculo de lector: https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C
- [x] Respaldo local en [reportes-qa/mi-reporte.pdf](reportes-qa/mi-reporte.pdf) y [reportes-qa/captura-informe.png](reportes-qa/captura-informe.png).
- [ ] Abrir el vínculo de lector en una ventana de incógnito del navegador para confirmar que carga sin pedir login («Cualquier usuario con el enlace»).

### C. Capturas locales pendientes con sesión CLI propia

#### 1) Clase 2 (`clase-2-mcp/`) — Pantalla `/mcp` dentro de tu CLI
Ya está probada la conexión sin sesión en `clase-2-mcp/evidencia/06-cli-mcp.png` (`codex mcp list` y `claude mcp list` → `✔ Connected`). Falta la captura dentro de una sesión iniciada con tu cuenta:
- [ ] Instalar dependencias del servidor propio si no están instaladas en tu máquina:
  ```bash
  cd clase-2-mcp/mcp-casos-de-prueba
  npm install
  ```
- [ ] Registrar el servidor `casos-de-prueba` en tu CLI (elegí Codex CLI o Claude Code):
  ```bash
  # En Codex CLI (reemplazá por la ruta absoluta de server.mjs en tu PC):
  codex mcp add casos-de-prueba -- node "<ruta-de-tu-repo>/clase-2-mcp/mcp-casos-de-prueba/server.mjs"

  # O en Claude Code:
  claude mcp add -s user casos-de-prueba -- node "<ruta-de-tu-repo>/clase-2-mcp/mcp-casos-de-prueba/server.mjs"
  ```
- [ ] Iniciar la CLI con tu sesión logueada (`codex` o `claude`), ejecutar `/mcp` en el chat de la CLI para ver la pantalla con `casos-de-prueba` conectado y sus tools (`crear_caso_prueba`, `listar_casos`).
- [ ] Guardar la captura como `clase-2-mcp/evidencia/08-mcp-mi-cli.png`.

#### 2) Clase 4 (`clase-04/`) — Permisos, preferencia de usuario y hook `deny` en vivo
> **Importante:** Tal como indica [clase-04/README.md](clase-04/README.md), abrí la CLI **dentro de la carpeta `clase-04/`** (`cd clase-04`), porque `.cursor/hooks.json`, `.cursor/rules/minimoda-testing.mdc` y `.claude/settings.json` usan rutas relativas a esa carpeta.

- [ ] **Paso 2 (modo de permisos):** Abrí tu CLI en `clase-04/` y sacá una captura de la pantalla de permisos:
  - En Codex CLI: ejecutá `/approvals` o `/permissions`.
  - En Claude Code: presioná `Shift+Tab` o ejecutá `/permissions`.
  - Guardá la captura en `clase-04/evidencias/cli/` (por ejemplo `clase-04/evidencias/cli/mi-sesion-permisos.png`).
- [ ] **Paso 3 (preferencia personal a nivel usuario, fuera de Git):** Agregá en tu archivo de usuario local (no va en el repo):
  - En Codex CLI (`~/.codex/AGENTS.md`) o en Claude Code (`~/.claude/CLAUDE.md`):
    ```text
    Respondé en español. Si algo no lo viste en la página, escribí «A VERIFICAR».
    ```
  - *(Opcional)* Sacar captura mostrando ese archivo configurado (`clase-04/evidencias/cli/mi-config-usuario.png`).
- [ ] **Paso 5 (hook `deny` en vivo con el agente):** En sesión interactiva dentro de `clase-04/` (con Cursor CLI `agent` o Claude Code), pedile al agente:
  ```text
  Agregá test.skip a PAGO-01
  ```
  - Verificá que el hook bloquee la edición. Con Cursor (`scripts/cursor-pre-tests.cjs`) devuelve `"permission":"deny"` y el mensaje «No saltees tests para conseguir verde.». Con Claude Code (`scripts/claude-pre-tests.cjs`) devuelve `"permissionDecision":"deny"` con la razón «No saltees tests para conseguir verde: test.skip / test.fixme / test.only están prohibidos en tests/.».
  - Guardá la captura en `clase-04/evidencias/cli/` (por ejemplo `clase-04/evidencias/cli/mi-sesion-hook-deny.png`) y, si el archivo `tests/pago.spec.ts` no fue tocado, confirmá con `npx playwright test tests/pago.spec.ts` (`3 passed`).
- [ ] Actualizar la sección de pendientes en [clase-04/README.md](clase-04/README.md) y en el [README.md](README.md) raíz una vez subidas las capturas.

#### 3) Clase 7 (`clase-07-accesibilidad/`) — Lector de pantalla en Windows *(Opcional)*
- [x] Ya probado con el lector real **Orca 48.1** + Chrome en Linux (`clase-07-accesibilidad/evidencias/lector-orca/`).
- [ ] *(Opcional)* Si querés escucharlo con audio en Windows, abrí https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/ y activá Narrador (`Ctrl+Win+Enter`) o NVDA recorriendo con `Tab` el carrito, las fotos, «Agregar al carrito» y el campo de email.

---

## 6. Revisiones entre compañeros y qué enviar al grupo de Telegram de Testing QA

### A. Validación de KPI entre compañeros (Clase 9)
`upstream/main` no tiene guía de Clase 9 y tampoco se encontró en `upstream/main` ningún otro requisito de revisión entre pares. El requisito sale de la lista de chequeo de la Clase 9, citada en [reportes-qa/README.md](reportes-qa/README.md) (línea 11) y en el [README.md](README.md) raíz, que pide **validar los números con un compañero o una compañera**:

- [ ] Pedile a un compañero/a del grupo de Testing QA que revise tus 4 KPI en [reportes-qa/README.md](reportes-qa/README.md) (o en [reportes-qa/kpi-calculados.csv](reportes-qa/kpi-calculados.csv)) y en el informe de Data Studio:
  - **Tasa de pase (corrida 2):** `81,25 %` (`13/16`)
  - **Cobertura del camino crítico / aprobación:** `100 %` (`6/6`) · `66,7 %` (`4/6`)
  - **Defectos abiertos por severidad:** `5 abiertos` (`2 altas`, `2 medias`, `1 baja`; `DEF-06` cerrada no entra)
  - **Inestabilidad:** `12,5 %` (`2/16`: `OT-10` pasó → falló; `OT-16` falló → pasó)
- [ ] Ofrecele revisar sus KPI a cambio (validación cruzada) y anotá en [reportes-qa/README.md](reportes-qa/README.md) y en [README.md](README.md) con quién los validaste (o marcá el punto como completado).

### B. Qué enviar exactamente al grupo de Telegram de Testing QA
En `upstream/main`, la única mención explícita al grupo de Telegram aparece en la **Clase 1** (`clase-01/README.md` paso 8 y `clase-01/practica.md` sección 8): **pegar el link de tu repositorio**. En `minimoda-entrega`, ese paso figura pendiente de forma general para entregar el repo unificado.

- [ ] Verificar que ya hayas completado (o decidido) los puntos de las secciones 3, 4, 5 y 6A antes de mandar el mensaje final.
- [ ] Enviar el mensaje al grupo de Telegram de Testing QA. Podés usar esta plantilla (ajustando o quitando las líneas opcionales según lo que hayas hecho):

```text
Hola! Comparto mi repositorio de entregas de TestingAI (AcademiaQA) con las prácticas de MiniModa (Clases 1 a 9):

🔗 Repo principal: https://github.com/arianesomoza/minimoda-entrega

Incluye:
- Clases 1 a 9 organizadas por carpeta en `main` (con evidencias reales y capturas de Qase, ya que mi proyecto MM en Qase es privado).
- Clase 5 (issues en Simonethg/minimoda-test): #15 al #19.
- Clases 6 y 7 (issues en mi repo): [indicar números reales #... y el link del PR de clase-06-api, que la guía pide dejar abierto].
- Clase 9 (Data Studio, acceso lector): https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C

(Si alguien todavía necesita validar KPI de la Clase 9 entre compañeros, me avisa y nos cruzamos los números!)
```

- [ ] Una vez enviado el mensaje en Telegram, marcar como completado el pendiente de Telegram en [README.md](README.md) y [clase-01/practica.md](clase-01/practica.md).
