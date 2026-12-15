# Clase 5 · Onboarding con IA · Kit de bienvenida MiniModa vs. la app

**Alumna:** Ariane Somoza (arianesomoza) · Comparación con la app: lunes 30/11/2026, 11:50–12:00 (hora de Bolivia, UTC-4).

La guía pide `clase-05/…`; acá está en `clase-05-onboarding/` con los mismos archivos.

| Entregable | Archivo | Estado |
|---|---|---|
| Mapa de afirmaciones | [mapa-afirmaciones.md](mapa-afirmaciones.md) | Listo (49 afirmaciones de 5 archivos; 46 comparadas con la app) |
| Tabla info vs. app | [tabla-info-vs-app.md](tabla-info-vs-app.md) | Listo (15 filas, cada una probada en la app) |
| Preguntas abiertas | [preguntas-abiertas.md](preguntas-abiertas.md) | Listo |
| 3 casos en Qase + run | [casos-qase.md](casos-qase.md) | Cargados en el proyecto privado [MM](https://app.qase.io/project/MM): MM-4, MM-5 y MM-6. [Run 1](https://app.qase.io/run/MM/dashboard/1) Failed (MM-4 Failed, MM-5 Failed, MM-6 Passed, 100 %). Capturas: `evidencias/clase5-suite.png`, `evidencias/clase5-run.png`. Los enlaces de Qase son privados. |
| Issues en `Simonethg/minimoda-test` | [issues-candidatos.md](issues-candidatos.md) | Abiertos: [#25](https://github.com/Simonethg/minimoda-test/issues/25), [#26](https://github.com/Simonethg/minimoda-test/issues/26), [#27](https://github.com/Simonethg/minimoda-test/issues/27), [#28](https://github.com/Simonethg/minimoda-test/issues/28), [#29](https://github.com/Simonethg/minimoda-test/issues/29) |

Evidencias: `evidencias/` (capturas reales de la app y de Qase: `clase5-suite.png`, `clase5-run.png`). Scripts de Playwright usados: `scripts/`.

## Resumen de lo encontrado

- **Carrito vacío:** la compra se confirma (Orden MM-818183), contra manual, criterios y changelog.
- **Envío gratis:** el banner dice desde $80.000, pero en Argentina se cobró $3.500 con $84.000 y con $111.200.
- **Cupón MINIMODA10:** no hay campo de cupón en el checkout.
- **Créditos:** la página dice «10 % de interés» (3 cuotas de $11.000 por $30.000), y el kit y las fichas dicen «sin interés».
- **Documentación desactualizada:** carrito (se pierde al recargar, como dijo Lucas), productos sin stock (se listan con botón deshabilitado), contraseña (8, no 6), /ayuda (404).
- **Necesita decisión:** edad mínima (17 se registra; criterios decían 18).

## Entrega

- **Qué pedía la consigna:** mapa de afirmaciones del kit de bienvenida, tabla de información del kit contra la app real, preguntas abiertas, suite «Clase 5 · Exploratorio MiniModa» en Qase con 3 casos y un run, e issues abiertos en el repositorio de la profe (`Simonethg/minimoda-test`).
- **Qué entrego:**
  - `[x]` `mapa-afirmaciones.md` (49 afirmaciones, 46 comparadas), `tabla-info-vs-app.md` (15 filas con evidencia) y `preguntas-abiertas.md`.
  - `[x]` Suite «Clase 5 · Exploratorio MiniModa» en Qase (`MM-4`, `MM-5`, `MM-6`) y Run 1 (`Failed`, 100 %) con capturas `evidencias/clase5-suite.png` y `evidencias/clase5-run.png`.
  - `[x]` 21 capturas de la app y scripts en `scripts/`.
  - `[x]` 5 issues abiertos en el repositorio de la profe (`Simonethg/minimoda-test`) con la cuenta `arianesomoza`: [#25](https://github.com/Simonethg/minimoda-test/issues/25) a [#29](https://github.com/Simonethg/minimoda-test/issues/29).
- **Links:**
  - Carpeta en GitHub: https://github.com/arianesomoza/minimoda-entrega/tree/main/clase-05-onboarding
  - Issues abiertos en `Simonethg/minimoda-test`: [#25](https://github.com/Simonethg/minimoda-test/issues/25), [#26](https://github.com/Simonethg/minimoda-test/issues/26), [#27](https://github.com/Simonethg/minimoda-test/issues/27), [#28](https://github.com/Simonethg/minimoda-test/issues/28), [#29](https://github.com/Simonethg/minimoda-test/issues/29)
  - Qase (proyecto privado `MM`, requiere sesión): https://app.qase.io/project/MM · Run 1: https://app.qase.io/run/MM/dashboard/1

### Texto listo para pegar en Telegram
```text
Hola! Comparto mi entrega de la Clase 5 (onboarding: kit de bienvenida vs. MiniModa):
https://github.com/arianesomoza/minimoda-entrega/tree/main/clase-05-onboarding
Issues en Simonethg/minimoda-test: #25, #26, #27, #28 y #29.

Incluye mapa-afirmaciones.md, tabla-info-vs-app.md, preguntas-abiertas.md, evidencias reales y la suite en Qase (MM-4 a MM-6, Run 1).
```
