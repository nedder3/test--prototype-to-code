# Flujo de trabajo E0 a E7

Cada etapa produce un documento y se cierra con aprobación escrita de la persona.

| Etapa | Comando | Skill | Modelo | Resultado |
| :- | :- | :- | :- | :- |
| E0 Extracción | /etapa-0 | extraccion-artefacto | Haiku lee, Sonnet escribe | docs/ficha-artefacto.md |
| E1 Especificación | /etapa-1 | planeacion-optimizada | Sonnet. Opus solo en clases C y D | docs/especificacion.md |
| E2 Arquitectura | /etapa-2 | planeacion-optimizada | Sonnet. Opus solo en clases C y D | docs/arquitectura.md |
| E3 Entorno | /etapa-3 | orquestacion-conectores-paralelismo | Sonnet | docs/entorno.md |
| E4 Implementación | /etapa-4 | implementacion-optimizada | Sonnet | docs/rebanadas.md |
| E5 Auditoría | /etapa-5 | auditoria-optimizada | Sonnet en A y B. Opus en C y D | docs/auditoria.md |
| E6 UX y marca | /etapa-6 | ux-branding-accesibilidad | Sonnet | docs/ux.md |
| E7 Entrega | /etapa-7 | readme-entrega | Sonnet | docs/entrega.md |

Reglas del flujo: no se salta ninguna etapa; una pregunta por vez; se cambia el componente y no el artefacto entero; los errores heredados se preguntan caso por caso.

## Qué aporta el texto de la persona a cada etapa
- E0 Extracción: Sector: otro. Clase: B. 2 capacidades detectadas.
- E1 Especificación: 3 reglas y 4 escenarios en borrador.
- E2 Arquitectura: 4 módulos propuestos, uno por etapa del proceso.
- E3 Entorno: Revisar si alguna de las 2 capacidades necesita un conector. Por defecto, ninguno.
- E4 Implementación: 4 etapas del proceso son las candidatas a rebanadas.
- E5 Auditoría: Clase B: auditoría con Sonnet.
- E6 UX y marca: Se mantiene el diseño original. Rediseñar es opcional y lo pide la persona.
- E7 Entrega: README, .env.example y publicación manual guiada.

## Proceso de negocio del mentee
### 1. Leer mails de operaciones finalizadas (sistema)
- Objetivo: Detectar qué operaciones comerciales se cerraron según los mails de comercial.
- Entradas: Mails de comercial
- Salidas: Lista de operaciones finalizadas con productos y cantidades
- Controles: Solo se consideran los mails que indican operación finalizada
- Riesgos: Que el mail no tenga un formato claro; Que se procese dos veces el mismo mail
- Depende de: nada

### 2. Descontar stock en el Excel (script)
- Objetivo: Actualizar la existencia con las operaciones finalizadas.
- Entradas: Lista de operaciones finalizadas; Planilla de Excel
- Salidas: Excel con existencias actualizadas
- Controles: No se descuenta stock de operaciones que no están finalizadas
- Riesgos: Que la cantidad a descontar supere la existencia; Que el producto no figure en el Excel
- Depende de: 1

### 3. Armar informe de existencias (script)
- Objetivo: Reunir la existencia al día de cada producto en un informe legible.
- Entradas: Excel con existencias actualizadas
- Salidas: Informe de stock al día
- Controles: faltante
- Riesgos: Que el informe salga con datos desactualizados
- Depende de: 2

### 4. Enviar informe a vendedores (sistema)
- Objetivo: Hacer llegar el stock a los vendedores día por medio a las 8 am.
- Entradas: Informe de stock al día
- Salidas: Mail enviado a los vendedores
- Controles: Envío programado día por medio a las 8 am
- Riesgos: Que el mail no se envíe en horario; Que no llegue a algún vendedor
- Depende de: 3
