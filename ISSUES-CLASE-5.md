# Issues de la Clase 5 creados en `Simonethg/minimoda-test`

> **Estado:** `[x]` Ya creados con la cuenta **`arianesomoza`** en `Simonethg/minimoda-test`:
> - Issue 1 → [#25](https://github.com/Simonethg/minimoda-test/issues/25)
> - Issue 2 → [#26](https://github.com/Simonethg/minimoda-test/issues/26)
> - Issue 3 → [#27](https://github.com/Simonethg/minimoda-test/issues/27)
> - Issue 4 → [#28](https://github.com/Simonethg/minimoda-test/issues/28)
> - Issue 5 → [#29](https://github.com/Simonethg/minimoda-test/issues/29)

Formato de la guía de la Clase 5: título con lo observado en pantalla, qué afirma el kit, pasos con datos sintéticos, esperado vs. actual, evidencia en [`clase-05-onboarding/evidencias/`](clase-05-onboarding/evidencias/) e hipótesis sin cerrar el problema.

---

## Issue 1
**Título:** `La compra se confirma con el carrito vacío en /checkout`

```markdown
**¿Qué afirma el kit?**
«No se puede confirmar una compra si el carrito está vacío: el botón no debería completar la orden.» (`manual-de-uso.pdf`, sección 3). También `criterios-aceptacion-sprint-14.pdf` (HIST-18) y `CHANGELOG.md` 0.9.1 («Se bloqueó la confirmación de compra con carrito vacío»).

**Pasos (datos sintéticos):**
1. En una sesión nueva, abrir https://minimoda-navy.vercel.app/checkout (carrito vacío).
2. Completar: `Ana Prueba` · `Calle Falsa 123` · `ana.prueba@ejemplo.test` · `Argentina` · `4111111111111111` · `12/29` · `123`.
3. Tocar «Confirmar compra».

**Esperado (según esa fuente):** no se completa la orden.
**Actual (qué hizo la app):** «✅ Compra confirmada. Orden MM-818183. Envío a Argentina: $ 3.500. Te enviamos un email de confirmación (ver Bandeja).» El resumen dice «Todavía no hay prendas en el carrito».
**Evidencia:** `clase-05-onboarding/evidencias/checkout-carrito-vacio.png`

**Hipótesis (no estoy cerrando cuál es el problema):**
- [x] Puede ser un problema de la app
- [ ] Puede ser documentación desactualizada o una discrepancia
- [ ] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿el bloqueo de 0.9.1 llegó a producción?
```

---

## Issue 2
**Título:** `El envío no es gratis en Argentina ni con $84.000 en /checkout (el banner dice desde $80.000)`

```markdown
**¿Qué afirma el kit?**
`CHANGELOG.md` 0.9.0: «Se subió el umbral de envío gratis en Argentina a $80.000». Chat de Lucas (12/10): «ya no es 50 lucas, es 80». El manual (sección 3) y los criterios HIST-18 todavía dicen $50.000.

**Pasos (datos sintéticos):**
1. En `/tienda`, buscar «Jean Slim» y tocar «Agregar al carrito» 4 veces (subtotal $84.000).
2. Ir a `/checkout` desde el menú, país `Argentina`.

**Esperado (según changelog y chat):** envío $ 0.
**Actual:** muestra «Costo de envío: $ 3.500» y total estimado $ 87.500; la orden confirma «Envío a Argentina: $ 3.500» (también observado con $ 44.800, $ 61.600 y $ 111.200). El banner superior dice «Envío gratis desde $80.000».
**Evidencia:** `clase-05-onboarding/evidencias/checkout-84k.png`, `checkout-84k-confirmado.png` y `checkout-111200.png`.

**Hipótesis:**
- [x] Puede ser un problema de la app
- [x] Puede ser documentación desactualizada o una discrepancia (manual y criterios con $50.000)
- [x] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿cuál es el umbral vigente y desde qué versión? ¿Hay alguna condición extra para el envío gratis?
```

---

## Issue 3
**Título:** `No hay campo de cupón en /checkout (MINIMODA10 según manual y changelog 0.9.1)`

```markdown
**¿Qué afirma el kit?**
Manual §3: «Cupón de descuento (opcional). El de bienvenida es MINIMODA10 (10% off sobre el subtotal de prendas).» `CHANGELOG.md` 0.9.1: «Se agregó el cupón MINIMODA10». Chat de Lucas: «si no anda avisame porque lo mergeé un viernes a las 8».

**Pasos:**
1. Agregar cualquier prenda y abrir https://minimoda-navy.vercel.app/checkout.
2. Buscar el campo para ingresar un cupón.

**Esperado:** un campo para ingresar `MINIMODA10` que descuente 10 % del subtotal.
**Actual:** los campos visibles son Nombre, Dirección, Email, País de envío, Número de tarjeta, Vencimiento y CVV. No hay campo de cupón.
**Evidencia:** `clase-05-onboarding/evidencias/checkout-84k.png` y `checkout-email-con-confirmado.png`.

**Hipótesis:**
- [x] Puede ser un problema de la app
- [x] Puede ser documentación desactualizada o una discrepancia
- [x] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿el cupón está desplegado?
```

---

## Issue 4
**Título:** `/creditos dice «10% de interés» y el resto del sitio y el kit dicen «sin interés»`

```markdown
**¿Qué afirma el kit?**
README («cuotas sin interés, es el gancho comercial»), criterios HIST-21 («Las cuotas son sin interés») y manual §5 («siempre sin interés»).

**Pasos:**
1. Abrir https://minimoda-navy.vercel.app/creditos.
2. Ingresar monto `30000`, `3` cuotas y tocar «Solicitar crédito».

**Esperado:** 3 cuotas de $ 10.000, sin interés.
**Actual:** muestra el texto «Financiá tus compras en cuotas con 10% de interés» y calcula «3 cuotas de $ 11.000 (interés $ 3.000)». Las fichas de productos siguen diciendo «3 cuotas sin interés».
**Evidencia:** `clase-05-onboarding/evidencias/_creditos.png` y `creditos-30000-3cuotas.png`.

**Hipótesis:**
- [ ] Puede ser un problema de la app
- [ ] Puede ser documentación desactualizada o una discrepancia
- [x] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿cambió la política comercial de Créditos?
```

---

## Issue 5
**Título:** `/registro acepta edad 17; los criterios HIST-12 dicen mínimo 18`

```markdown
**¿Qué afirma el kit?**
Criterios HIST-12 (julio 2026): «La edad mínima para registrarse es 18 años». El manual indica que «el rango exacto está en el formulario», y el formulario muestra «Número entero entre 13 y 120.».

**Pasos (datos sintéticos):**
1. Abrir https://minimoda-navy.vercel.app/registro.
2. Completar datos sintéticos válidos con edad `17` y enviar.

**Esperado (según criterios HIST-12):** rechazo por menor de 18 años.
**Actual:** muestra «¡Registro exitoso!» (con edad `12` sí rechaza con «La edad debe estar entre 13 y 120.»).
**Evidencia:** `clase-05-onboarding/evidencias/registro-pw8-edad17.png` y `registro-pw8-edad12.png`.

**Hipótesis:**
- [ ] Puede ser un problema de la app
- [ ] Puede ser documentación desactualizada o una discrepancia
- [x] No puedo decidirlo: necesito una decisión del equipo (criterio viejo o cambio sin documentar)

**Pregunta para el equipo:** ¿el mínimo vigente es 13 o 18?
```
