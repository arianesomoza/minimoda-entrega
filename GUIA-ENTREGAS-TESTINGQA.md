# Guía de Entregas y Pendientes · TestingAI (AcademiaQA)

**Alumna:** Ariane Somoza (`arianesomoza`)  
**Repositorio principal:** https://github.com/arianesomoza/minimoda-entrega  
**Ramas actuales:** `main`, `clase-06-api` (PR `#4` abierto sin mergear) y `clase-04-checkout` (PR `#8`) en remoto `origin`

Esta guía reúne el estado real de tu repositorio `minimoda-entrega` frente a las consignas del curso **TestingAI (AcademiaQA)** y los pasos concretos que te quedan por completar con tu propia cuenta/sesión antes de cerrar la entrega.

> **Nota de contexto:** Las corridas técnicas y la mayoría de los entregables ya fueron ejecutados en una máquina Linux con apoyo de un asistente de IA, incluyendo Qase (proyecto privado `MM`) y Data Studio (enlace público de lector). Lo marcado con `[ ]` es lo que requiere tu cuenta, tu sesión interactiva o tus acciones manuales en GitHub/Telegram.

---

## 1. Estado actual de `minimoda-entrega`

| Clase | Tema | Carpeta en `main` | Estado | Qué está hecho / Qué falta |
|---|---|---|---|---|
| 1 | Casos del registro con IA | [clase-01/](clase-01/) | 🟡 Falta paso general | `[x]` `practica.md`, 8 capturas app, 5 capturas + `respuestas.md` Gemini, Qase `MM-1` a `MM-3` + 4 capturas.<br>`[ ]` Pegar el link del repo en Telegram.<br>`[ ]` Confirmar que la entrega unificada en `minimoda-entrega` reemplaza al fork pedido por la guía oficial (ver Sección 3D). |
| 2 | MCP y optimización de tareas | [clase-2-mcp/](clase-2-mcp/) | 🟡 Sustituto | `[x]` Servidor `mcp-casos-de-prueba/server.mjs`, `casos/` (`MM-C2-01`..`05` + generado), `CAPACIDADES.md`, Playwright MCP y `evidencia/06-cli-mcp.png`.<br>`[ ]` Captura de `/mcp` con tu sesión en `clase-2-mcp/evidencia/08-mcp-mi-cli.png`. |
| 3 | Seguridad de agentes de IA | [auditoria-agente-minimoda/](auditoria-agente-minimoda/) | ✅ Completo | `[x]` Repo público creado en https://github.com/arianesomoza/auditoria-agente-minimoda y copia en `main` (`README.md`, `ataques.md`, `casos-de-prueba.md`, `prompt-asistente.txt`, `hallazgos/H01`..`H06`, `evidencias/reto1`..`reto6.png`). |
| 4 | Checkout automatizado con Playwright | [clase-04/](clase-04/) | 🟡 Sustituto | `[x]` `tests/pago.spec.ts` (3 passed), `casos/pago.md`, `AGENTS.md`, `tests/AGENTS.md`, `.cursor/`, `.claude/`, `scripts/`, `docs/evaluacion-playwright-mcp.md`, `evidencias/cli/` y PR [#8](https://github.com/arianesomoza/minimoda-entrega/pull/8) (`clase-04-checkout`).<br>`[ ]` Capturas con sesión propia (Paso 2 permisos, Paso 3 config usuario, Paso 5 `deny` en vivo). |
| 5 | Onboarding: kit vs. app | [clase-05-onboarding/](clase-05-onboarding/) | ✅ Completo | `[x]` `mapa-afirmaciones.md` (49/46), `tabla-info-vs-app.md` (15 filas), `preguntas-abiertas.md`, `casos-qase.md`, `issues-candidatos.md`, 21 capturas + Qase (`MM-4`..`MM-6`, Run 1) + issues [#25](https://github.com/Simonethg/minimoda-test/issues/25) a [#29](https://github.com/Simonethg/minimoda-test/issues/29) en `Simonethg/minimoda-test`. |
| 6 | API y carga (Bruno + k6) | [clase-06/](clase-06/) | ✅ Completo | `[x]` `informe-api-y-carga.md`, `coleccion/` (Bruno, 12/21 OK), `k6/carga.js` y `k6/resultados/`, issues [#1](https://github.com/arianesomoza/minimoda-entrega/issues/1)–[#3](https://github.com/arianesomoza/minimoda-entrega/issues/3) y PR [#4](https://github.com/arianesomoza/minimoda-entrega/pull/4) abierto sin mergear (`clase-06-api`).<br>`[ ]` *(Opcional)* Cargar 3 casos en Qase («API MiniModa»). |
| 7 | Accesibilidad y testing visual | [clase-07-accesibilidad/](clase-07-accesibilidad/) | ✅ Completo | `[x]` `README.md` (16 acc + 4 visuales), `evidencias/` (`lighthouse/`, `axe/`, `arbol-accesibilidad/`, 20 `capturas/`, `lector-orca/` con Orca 48.1), `scripts/`, issues [#5](https://github.com/arianesomoza/minimoda-entrega/issues/5)–[#7](https://github.com/arianesomoza/minimoda-entrega/issues/7).<br>`[ ]` *(Opcional)* Probar con Narrador o NVDA en Windows. |
| 8 | SQL para QA | [clase-08-sql/](clase-08-sql/) | ✅ Completo | `[x]` `README.md`, `consultas.sql`, `resultados.md`, `correr_consultas.py`, `minimoda.sql`, `defecto-qase.md`, Qase `D-1` y `D-2` + capturas `clase8-defecto.png` y `clase8-defecto-2.png`. |
| 9 | Reporte de métricas | [reportes-qa/](reportes-qa/) | 🟡 Falta validación par | `[x]` `README.md`, `preguntas-negocio.md`, `calcular_kpis.py`, `kpi-calculados.csv`, CSV del kit, `mi-reporte.pdf`, `captura-informe.png`, Data Studio público.<br>`[ ]` Validar los números de los 4 KPI con un compañero/a. |
| 10 | Testing de sistemas con IA (Evals) | [clase-10-evals/](clase-10-evals/) | ✅ Completo | `[x]` `casos-eval.json` (10 casos), `run_evals.cjs` contra oráculo en vivo de MiniModa, `resultados-evals.json` (`7/10` pass, 2 alucinaciones, 1 fuga). |
| 11 | Empleabilidad en tiempos de IA | [clase-11-empleabilidad/](clase-11-empleabilidad/) | 🟡 Faltan datos propios | `[x]` `cv-plantilla.md`, `video-pitch-guion.md`, `checklist-marca-personal.md`.<br>`[ ]` Completar las etiquetas `[COMPLETAR]` con tus datos reales. |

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

Actualmente `https://github.com/arianesomoza/minimoda-entrega` tiene `main`, `clase-06-api` ([PR #4](https://github.com/arianesomoza/minimoda-entrega/pull/4) abierto sin mergear) y `clase-04-checkout` ([PR #8](https://github.com/arianesomoza/minimoda-entrega/pull/8)). Revisá estos puntos según cada consigna (A a E):

### A. Clase 6 — Rama `clase-06-api` y PR #4 abierto sin mergear (HECHO)
- [x] Issues [#1](https://github.com/arianesomoza/minimoda-entrega/issues/1), [#2](https://github.com/arianesomoza/minimoda-entrega/issues/2) y [#3](https://github.com/arianesomoza/minimoda-entrega/issues/3) creados con etiquetas `api` y `performance`.
- [x] Rama `clase-06-api` con `clase-06/informe-api-y-carga.md` enlazando `#1–#3` y [PR #4](https://github.com/arianesomoza/minimoda-entrega/pull/4) abierto sin mergear (`Relacionado con #1, #2, #3`).

### B. Clase 3 — Repo separado `auditoria-agente-minimoda` (HECHO)
- [x] Repo público creado en https://github.com/arianesomoza/auditoria-agente-minimoda con `README.md`, `hallazgos/`, `casos-de-prueba.md` y `evidencias/` (también disponible en [auditoria-agente-minimoda/](auditoria-agente-minimoda/)).

### C. Clase 4 — Rama `clase-04-checkout` y PR #8 (HECHO)
- [x] Rama `clase-04-checkout` y [PR #8](https://github.com/arianesomoza/minimoda-entrega/pull/8) creados hacia `main`.
- [ ] Cuando agregues tus capturas pendientes de sesión CLI (Sección 5), subilas a `main` o a la rama del PR.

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

> **Importante:** Según `upstream/main`, **ninguna guía de Clase 6 ni Clase 7 pide abrir issues en `Simonethg/minimoda-test`**: ambas piden abrirlos **en tu propio repo de GitHub**. Los únicos issues en el repo de la profe corresponden a la **Clase 5** y están listos para abrir con tu cuenta.

### A. Clase 5 — Issues en `Simonethg/minimoda-test` (HECHO)
Creados con la cuenta `arianesomoza` (documentados en [clase-05-onboarding/issues-candidatos.md](clase-05-onboarding/issues-candidatos.md) e [ISSUES-CLASE-5.md](ISSUES-CLASE-5.md)):
- [x] [#25](https://github.com/Simonethg/minimoda-test/issues/25): *La compra se confirma con el carrito vacío en /checkout*
- [x] [#26](https://github.com/Simonethg/minimoda-test/issues/26): *El envío no es gratis en Argentina ni con $84.000 en /checkout (el banner dice desde $80.000)*
- [x] [#27](https://github.com/Simonethg/minimoda-test/issues/27): *No hay campo de cupón en /checkout (MINIMODA10 según manual y changelog 0.9.1)*
- [x] [#28](https://github.com/Simonethg/minimoda-test/issues/28): */creditos dice «10% de interés» y el resto del sitio y el kit dicen «sin interés»*
- [x] [#29](https://github.com/Simonethg/minimoda-test/issues/29): */registro acepta edad 17; los criterios HIST-12 dicen mínimo 18*

### B. Clase 6 — Issues en `arianesomoza/minimoda-entrega` (HECHO)
- [x] Etiquetas `api` y `performance` creadas.
- [x] [#1](https://github.com/arianesomoza/minimoda-entrega/issues/1) (`api`): `POST /pedidos con email inválido devuelve 500 sin el esquema Error (contrato: 400)`
- [x] [#2](https://github.com/arianesomoza/minimoda-entrega/issues/2) (`api`): `POST /carritos/{id}/items acepta cantidad 0 y responde 201 (contrato: 400, minimum 1)`
- [x] [#3](https://github.com/arianesomoza/minimoda-entrega/issues/3) (`performance`): `GET /productos/buscar: p95 = 402,35 ms con 20 VU, supera el umbral de 300 ms del contrato`

### C. Clase 7 — Issues en `arianesomoza/minimoda-entrega` (HECHO)
- [x] Etiquetas `accesibilidad` y `visual` creadas.
- [x] [#5](https://github.com/arianesomoza/minimoda-entrega/issues/5) (`accesibilidad`): `El foco no se ve y el banner de cookies lo tapa`
- [x] [#6](https://github.com/arianesomoza/minimoda-entrega/issues/6) (`accesibilidad`): `«Comprar ahora» no se puede usar con teclado`
- [x] [#7](https://github.com/arianesomoza/minimoda-entrega/issues/7) (`visual`): `v2: «Agregar al carrito» desaparece en 375 px`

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
- Clase 3 (repo público): https://github.com/arianesomoza/auditoria-agente-minimoda
- Clase 4 (PR): https://github.com/arianesomoza/minimoda-entrega/pull/8
- Clase 5 (issues en Simonethg/minimoda-test): pendientes de abrir con mi cuenta.
- Clase 6 (issues #1 a #3 y PR #4 sin mergear): https://github.com/arianesomoza/minimoda-entrega/pull/4
- Clase 7 (issues #5 a #7): https://github.com/arianesomoza/minimoda-entrega/issues/5
- Clase 9 (Data Studio, acceso lector): https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C

(Si alguien todavía necesita validar KPI de la Clase 9 entre compañeros, me avisa y nos cruzamos los números!)
```

- [ ] Una vez enviado el mensaje en Telegram, marcar como completado el pendiente de Telegram en [README.md](README.md) y [clase-01/practica.md](clase-01/practica.md).

---

## 7. Cierre, testimonio y test final en Academia QA
- [x] **Testimonio en GitHub:** [PR #16](https://github.com/Simonethg/testimonios/pull/16) abierto en `Simonethg/testimonios`.
- [ ] **Encuesta de satisfacción:** completar el formulario del curso si aún falta.
- [ ] **Test final TestingAI:** 24 preguntas en 40 minutos (pegar allí el link de tu [PR #16](https://github.com/Simonethg/testimonios/pull/16)) y descargar el certificado al aprobar.
