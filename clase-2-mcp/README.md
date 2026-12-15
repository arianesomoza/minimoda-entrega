# Clase 2 · Conexión con MCP y optimización de tareas

**Qué pedía la guía:** probar un MCP que ya existe, crear un MCP propio que guarde casos de prueba y entregar esta carpeta con `casos/`, `CAPACIDADES.md` y capturas.

| Qué | Dónde | Estado |
|---|---|---|
| MCP que ya existe: Playwright MCP (25 tools, lee /tienda) | `evidencia/05-playwright-mcp-salida.txt` | ✅ |
| Casos verificados con Playwright MCP (MM-C2-01, 02 y 03) | `evidencia/07-verificar-casos-playwright-mcp.png` | ✅ |
| MCP propio `casos-de-prueba` (tools `crear_caso_prueba` y `listar_casos`) | `mcp-casos-de-prueba/server.mjs` | ✅ |
| Caso generado por el MCP propio | `casos/agregar-un-producto-con-stock-al-carrito.md`, `evidencia/03-mcp.png` | ✅ |
| 5 casos escritos y confirmados contra la tienda | `casos/MM-C2-01` a `MM-C2-05` | ✅ |
| `CAPACIDADES.md` (qué funcionó, límites, optimización) | `CAPACIDADES.md` | ✅ |
| Capturas de la tienda y del carrito | `evidencia/01-tienda.png`, `evidencia/02-carrito.png` | ✅ |
| MCP conectado desde una CLI de agente | `evidencia/06-cli-mcp.png`: Codex CLI (`codex mcp list`) y Claude Code (`claude mcp list` → ✔ Connected), en la máquina del asistente | ✅ |
| Pantalla `/mcp` dentro de mi propia CLI, con mi sesión | no instalada en esta máquina Windows (`claude` y `codex` CLI no están instalados; ver nota abajo) | 🟡 **[HACER A MANO]** |

Cómo correr todo: ver `mcp-casos-de-prueba/README.md` y el script `evidencia/06-cli-mcp.sh`.

## Entrega

- **Qué pedía la consigna:** probar un MCP existente, crear un MCP propio orientado a casos de prueba y entregar `clase-2-mcp/` con `casos/`, `CAPACIDADES.md` y capturas.
- **Qué entrego:**
  - `[x]` Servidor MCP propio `casos-de-prueba` (`mcp-casos-de-prueba/server.mjs`) con `crear_caso_prueba` y `listar_casos`.
  - `[x]` Pruebas con Playwright MCP (`evidencia/05-playwright-mcp-salida.txt` y `evidencia/07-verificar-casos-playwright-mcp.png`).
  - `[x]` `casos/` (`MM-C2-01` a `MM-C2-05` verificados + `agregar-un-producto-con-stock-al-carrito.md` generado por el MCP) y `CAPACIDADES.md`.
  - `[x]` Capturas de tienda, carrito, cliente MCP y registro en Codex CLI / Claude Code (`evidencia/01` a `07`).
  - `[ ]` **[HACER A MANO]** Sacar la captura de `/mcp` funcionando dentro de tu propia CLI con tu sesión iniciada (en esta máquina Windows no están instaladas ni `claude` CLI ni `codex` CLI, por lo que no se pudo generar `evidencia/08-mcp-mi-cli.png` aquí):
    1. Instalá dependencias en `clase-2-mcp/mcp-casos-de-prueba`: `npm install`.
    2. Registrá el servidor en tu CLI:
       - Codex CLI: `codex mcp add casos-de-prueba -- node "<ruta-al-repo>/clase-2-mcp/mcp-casos-de-prueba/server.mjs"`
       - Claude Code: `claude mcp add -s user casos-de-prueba -- node "<ruta-al-repo>/clase-2-mcp/mcp-casos-de-prueba/server.mjs"`
    3. Abrí tu CLI con sesión iniciada (`codex` o `claude`), ejecutá `/mcp` para ver `casos-de-prueba` conectado y sus dos tools, y guardá la captura en `clase-2-mcp/evidencia/08-mcp-mi-cli.png`.
    4. Subila con `git add`, `git commit` y `git push origin main`.
- **Links:**
  - Carpeta en GitHub: https://github.com/arianesomoza/minimoda-entrega/tree/main/clase-2-mcp
  - `CAPACIDADES.md`: https://github.com/arianesomoza/minimoda-entrega/blob/main/clase-2-mcp/CAPACIDADES.md

### Texto listo para pegar en Telegram
```text
Hola! Comparto mi entrega de la Clase 2 (MCP y optimización de tareas):
https://github.com/arianesomoza/minimoda-entrega/tree/main/clase-2-mcp

Incluye el servidor MCP propio `casos-de-prueba`, casos verificados en `casos/`, pruebas con Playwright MCP, `CAPACIDADES.md` y evidencias.
```
