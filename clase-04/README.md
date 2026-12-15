# Clase 4 · MiniModa: checkout automatizado con Playwright

TestingAI · AcademiaQA · Práctica de la Clase 4 (guía v7). Entregada en `main` y mediante el [PR #8](https://github.com/arianesomoza/minimoda-entrega/pull/8) (rama `clase-04-checkout`). Verificación reciente contra `https://minimoda-navy.vercel.app/` (`14/12/2026`): `npx playwright test tests/pago.spec.ts` → **3 passed (11.9s)**.

Demo bajo prueba: https://minimoda-navy.vercel.app/checkout (pública, datos sintéticos).

## Cómo correrlo
```bash
cd clase-04
npm ci
npx playwright install chromium
npx playwright test tests/pago.spec.ts      # 3 passed
npx playwright show-report                   # reporte HTML
```

## Qué hay
| Entregable de la guía | Archivo |
|---|---|
| Spec PAGO-01 + CVV (PAGO-02) + extra PAGO-03 | `tests/pago.spec.ts` |
| Casos con copy confirmado en UI | `casos/pago.md` |
| Reglas nivel repo / tests | `AGENTS.md`, `tests/AGENTS.md` (+ `.cursor/rules/minimoda-testing.mdc`) |
| Skill `caso-a-playwright` (camino Cursor) | `.cursor/skills/caso-a-playwright/SKILL.md` |
| Control que no depende del chat (hooks Cursor) | `.cursor/hooks.json`, `scripts/cursor-pre-tests.cjs`, `scripts/cursor-after-edit.cjs` |
| Mismo control para Claude Code | `.claude/settings.json` (permisos + hook `PreToolUse`), `scripts/claude-pre-tests.cjs` |
| Nota de evaluación MCP/plugin | `docs/evaluacion-playwright-mcp.md` |
| Evidencia | `evidencias/` |

> Nota: los hooks y la rule de Cursor están pensados para abrir **`clase-04/` como carpeta del proyecto** en Cursor CLI (`cd clase-04 && agent`), porque las rutas son relativas a esa carpeta.

## Evidencia (corridas reales del 30/11/2026)
- `evidencias/salida-pago-spec.txt`: `npx playwright test tests/pago.spec.ts` → **3 passed**.
- `evidencias/salida-suite-completa.txt`: `npx playwright test` → **5 passed** (pago + `example.spec.ts` que genera `npm init playwright`).
- `evidencias/reporte-html/` y `evidencias/reporte-html.png`: reporte HTML de Playwright.
- `evidencias/verde-enganoso-sin-clic.txt`: con el clic en «Confirmar compra» comentado, PAGO-01 **falla** (`getByRole('status')` no aparece). La assertion prueba la compra, no solo que la página abrió.
- `evidencias/hook-pre-deny.txt`: simulación del hook `preToolUse`: `test.skip` en `tests/` → `{"permission":"deny", "user_message":"No saltees tests para conseguir verde."}`; un test normal → `allow`.
- `evidencias/hook-test-skip-deny-windows.png`: ejecución real en esta máquina Windows de `scripts/cursor-pre-tests.cjs` y `scripts/claude-pre-tests.cjs` bloqueando (`deny`) la inserción de `test.skip` en `PAGO-01` (`tests/pago.spec.ts`), y permitiendo (`allow`) la edición sin `test.skip`.
- `evidencias/config-permisos-y-hooks.png`: captura de la configuración de permisos y hooks del proyecto (`.claude/settings.json`, `.cursor/hooks.json` y `AGENTS.md`), sin datos sensibles.
- Capturas de la UI real: `compra-confirmada-PAGO-01.png`, `error-cvv-12-PAGO-02.png`, `tarjeta-rechazada-PAGO-03.png`.
- Revisión del diff: `grep -rn "toBeTruthy\|test.only\|test.skip\|test.fixme" tests/` no encuentra nada (y `forbidOnly: true` en la config).

## Evidencia de CLI (corrida el 30/11/2026 en la máquina Linux del asistente)
Script: `evidencias/cli/demo-permisos-y-hooks.sh` · salida: `evidencias/cli/demo-permisos-y-hooks-salida.txt` · imagen: `evidencias/cli/demo-permisos-y-hooks.png`.

1. **Permisos de Codex CLI 0.172.0** (`codex sandbox`, no necesita sesión): en modo `read-only` no deja escribir ni en el proyecto; en `workspace-write` deja escribir en `clase-04/` pero no en `/etc`. Además `codex exec` muestra su modo en la cabecera (`approval: never`, `sandbox: read-only`).
2. **Hook de Cursor** (`scripts/cursor-pre-tests.cjs`): con un `test.skip` en `tests/` responde `"permission":"deny"` y el mensaje «No saltees tests para conseguir verde.»; con un test normal, `allow`.
3. **Hook de Claude Code** (`scripts/claude-pre-tests.cjs`): con el JSON que manda Claude Code en `PreToolUse` responde `"permissionDecision":"deny"`; con `npx playwright test`, `allow`.
4. Lo que **no** se pudo: que el agente intente el `test.skip` y el hook lo frene en vivo. `claude -p` responde «Not logged in» y `codex exec` da 401: las dos CLI necesitan iniciar sesión. El deny se probó mandándole al script el mismo JSON que manda la CLI, igual que el ejemplo de la profe (`printf ... | node scripts/pre-tests.cjs`).

## Lo que falta y solo puedo hacer en mi compu, con mi sesión **[HACER A MANO]**
- **Paso 2 (modo de permisos):** abrir la CLI dentro de `clase-04/` (`cd clase-04`) y capturar la pantalla del modo de permisos (en Codex CLI, `/approvals` o `/permissions`; en Claude Code, `Shift+Tab` o `/permissions`). Guardar en `clase-04/evidencias/cli/mi-sesion-permisos.png`.
- **Paso 3 (nivel usuario, fuera de Git):** agregar la preferencia en tu config personal (`~/.codex/AGENTS.md` o `~/.claude/CLAUDE.md`):
  ```text
  Respondé en español. Si algo no lo viste en la página, escribí «A VERIFICAR».
  ```
- **Paso 5 (deny en vivo del hook):** en sesión interactiva dentro de `clase-04/` (Cursor CLI `agent` o Claude Code), pedirle al agente `Agregá test.skip a PAGO-01`, verificar que el hook lo bloquee y guardar la captura en `clase-04/evidencias/cli/mi-sesion-hook-deny.png`.
- Subir las capturas nuevas con `git add`, `git commit` y `git push origin main`.

## Notas
- Este trabajo lo armó un asistente de IA (Grok Bot) con Playwright Test real contra la demo; no hubo una sesión interactiva de Cursor, Codex ni Claude Code con modelo.
- El anexo `practica-clase4-v6-anexo.md` no estaba disponible en la web de AcademiaQA (404), así que `AGENTS.md`, la skill y los scripts de hooks se escribieron siguiendo lo que describe la guía v7, no copiados del anexo.
- La pregunta para el equipo sobre el carrito vacío quedó en `casos/pago.md` (los tests ahora agregan una prenda antes de pagar).

## Entrega

- **Qué pedía la consigna:** automatizar el pago del checkout con Playwright desde una CLI de agente (3 pruebas: compra confirmada, CVV inválido, tarjeta rechazada), sumar reglas (`AGENTS.md`), skill y hooks que bloqueen `test.skip`, y entregar mediante rama con PR.
- **Qué entrego:**
  - `[x]` `tests/pago.spec.ts` (`PAGO-01`, `PAGO-02`, `PAGO-03` — **3 passed** en `11.9s` contra `https://minimoda-navy.vercel.app/` el 14/12/2026).
  - `[x]` `AGENTS.md`, `tests/AGENTS.md`, `.cursor/rules/minimoda-testing.mdc`, skill `caso-a-playwright` y hooks en `.cursor/hooks.json` y `.claude/settings.json` (`scripts/`).
  - `[x]` Evidencias de corrida, verde engañoso, reporte HTML, captura de configuración ([`evidencias/config-permisos-y-hooks.png`](evidencias/config-permisos-y-hooks.png)) y bloqueo real de `test.skip` en `PAGO-01` ejecutado en esta máquina ([`evidencias/hook-test-skip-deny-windows.png`](evidencias/hook-test-skip-deny-windows.png)).
  - `[x]` PR abierto desde `clase-04-checkout` ([PR #8](https://github.com/arianesomoza/minimoda-entrega/pull/8)).
  - `[ ]` **[HACER A MANO]** Capturas de permisos, preferencia de usuario y `deny` en vivo del hook con tu propia sesión de la CLI (ver pasos arriba).
- **Links:**
  - Carpeta en GitHub: https://github.com/arianesomoza/minimoda-entrega/tree/main/clase-04
  - Pull Request: https://github.com/arianesomoza/minimoda-entrega/pull/8

### Texto listo para pegar en Telegram
```text
Hola! Comparto mi entrega de la Clase 4 (checkout automatizado con Playwright, reglas, skill y hooks):
PR: https://github.com/arianesomoza/minimoda-entrega/pull/8
Carpeta: https://github.com/arianesomoza/minimoda-entrega/tree/main/clase-04

Incluye tests/pago.spec.ts (PAGO-01, PAGO-02 y PAGO-03 pasando 3/3 contra minimoda-navy.vercel.app), AGENTS.md, skill caso-a-playwright y hooks que bloquean test.skip.
```
