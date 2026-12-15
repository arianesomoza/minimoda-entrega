# Reporte de métricas de QA · Checkout MiniModa · Clase 9

- [Ver interactivo](https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C) (vínculo de lector)
- [Ver PDF](mi-reporte.pdf)
- Captura: [captura-informe.png](captura-informe.png)

Datos: `resultados-largo.csv` (16 casos × 2 corridas, sin filas de totales) y `defectos.csv` (6 defectos), los CSV de ejemplo del kit de la clase 9. Sin datos personales.

Preguntas de negocio (Parte 0): [preguntas-negocio.md](preguntas-negocio.md).

Los KPI de abajo los calculé con `python3 calcular_kpis.py` (salida en `kpi-calculados.csv`) y los validé contra la pestaña `kpi` de la hoja modelo del kit (`Checkout-MiniModa-reporte-clase9.xlsx`, recalculada con LibreOffice): dan lo mismo. La guía pide validarlos también con un compañero o una compañera: **[HACER A MANO]** (ver mensaje listo más abajo).

## KPI (corrida 2 = corrida actual)

| Nombre | Fórmula | Valor | Decisión que informa |
|--------|---------|-------|----------------------|
| Tasa de pase | pasados / ejecutados (corrida 2) | **81,25 %** (13/16); igual que en la corrida 1 (13/16) | Si la corrida alcanza la meta de 95 % para el go: no la alcanza |
| Cobertura del camino crítico · aprobación del camino | ejecutados del camino / planificados · pasados del camino / ejecutados del camino | **100 %** (6/6) · **66,7 %** (4/6) | El camino está cubierto pero **no aprobado**: fallan CC-02 «Aplicar un cupón válido» y CC-05 «Confirmar el pedido» |
| Defectos abiertos por severidad | cantidad con estado = abierto (sin cerrados) | **5 abiertos**: 2 altas, 2 medias, 1 baja (DEF-06, alta, está cerrado y no entra) | Bloquean el go las 2 altas: DEF-01 (cupón MINI15 no aplica) y DEF-02 (pedido queda «pendiente» con total $0) |
| Inestabilidad | casos que cambiaron entre corrida 1 y 2 / ejecutados en las dos | **12,5 %** (2/16): OT-10 pasó → falló; OT-16 falló → pasó | Si los resultados son confiables o hay que investigar casos inestables antes de decidir |

## Conclusión y acción

Conclusión y acción: el checkout no está listo para el go. El camino crítico está cubierto al 100 % (6/6), pero solo aprobado al 66,7 % (4/6): fallan en las dos corridas CC-02 (cupón válido) y CC-05 (confirmar el pedido), y cada uno tiene una alta abierta (DEF-01 y DEF-02). El 81,25 % de pase no se movió entre corridas, así que no hubo mejora. Además la inestabilidad es 12,5 %: OT-10 (stock insuficiente) pasó a fallar, ligado a DEF-03, y OT-16 (checkout como invitada) cambió sin defecto asociado. Lo próximo es corregir DEF-01 y DEF-02 y volver a correr el camino crítico completo, y revisar OT-16 antes de confiar en su verde.

## Informe en Data Studio

Creado el 30/11/2026 con cuenta de Google (armado con asistente de IA): título en inglés, 5 cuadros de evaluación (tasa de pase, cobertura y aprobación del camino crítico, defectos abiertos, inestabilidad), gráfico de defectos abiertos por severidad, tabla de la corrida con control de `corrida` y la conclusión de arriba. Datos en una hoja de Google Sheets con los tres CSV.

## Entrega

- **Qué pedía la consigna:** definir preguntas de negocio, calcular 4 KPI de la corrida del checkout, armar un informe en Data Studio compartido como lector, guardar `mi-reporte.pdf` en `reportes-qa/` y validar los números con un compañero.
- **Qué entrego:**
  - `[x]` `preguntas-negocio.md`, `calcular_kpis.py`, `kpi-calculados.csv`, `resultados-largo.csv`, `defectos.csv`.
  - `[x]` Informe en Data Studio con acceso público de lector (verificado sin sesión), `mi-reporte.pdf` y `captura-informe.png`.
  - `[ ]` **[HACER A MANO]** Validar los 4 KPI con un compañero/a del grupo de Telegram y anotar su nombre en este `README.md`.
- **Links:**
  - Carpeta en GitHub: https://github.com/arianesomoza/minimoda-entrega/tree/main/reportes-qa
  - Informe Data Studio (lector): https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C
  - PDF en GitHub: https://github.com/arianesomoza/minimoda-entrega/blob/main/reportes-qa/mi-reporte.pdf

### Mensaje listo para mandarle a un compañero/a (validación de KPI)
```text
Hola! ¿Podés ayudarme a validar los 4 KPI de mi reporte de la Clase 9? Te paso mis números (corrida 2) y el informe para que revises si te dan igual:

1. Tasa de pase (corrida 2): pasados / ejecutados = 13/16 → 81,25 %
2. Camino crítico: cobertura 6/6 (100 %) · aprobación 4/6 (66,7 %) (fallan CC-02 y CC-05)
3. Defectos abiertos por severidad (excluyendo DEF-06 cerrado): 5 abiertos (2 altas DEF-01/DEF-02, 2 medias, 1 baja)
4. Inestabilidad: casos que cambiaron entre corrida 1 y 2 / ejecutados en ambas = 2/16 → 12,5 % (OT-10 y OT-16)

Link del informe (lector): https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C
Si querés, pasame los tuyos y también te los valido!
```

### Texto listo para pegar en Telegram
```text
Hola! Comparto mi entrega de la Clase 9 (reporte de métricas y KPIs de QA):
Carpeta: https://github.com/arianesomoza/minimoda-entrega/tree/main/reportes-qa
Informe Data Studio (lector): https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C

Incluye preguntas-negocio.md, calcular_kpis.py, kpi-calculados.csv y mi-reporte.pdf (conclusión: no listo para el go por DEF-01 y DEF-02).
```
