# Control de stock automatizado por mail

Proyecto armado con Prototype to code para trabajar en Claude Code.

## Cómo seguir
1. Abrí esta carpeta en Claude Code. En la web, abrí una sesión sobre este repositorio.
2. Si la etapa 0 no empezó sola, escribí `/etapa-0` y seguí las preguntas.
3. Cada etapa necesita tu aprobación por escrito antes de pasar a la siguiente.

## Flujo de la etapa 0 a la 7
```mermaid
flowchart TB
  texto["Texto o captura"] --> ficha["Ficha: Control de stock automatizado por mail"]
  ficha --> P
  subgraph P["Preparar"]
    direction LR
    E0["E0 Extracción<br/>/etapa-0 · extraccion-artefacto<br/>Haiku lee, Sonnet escribe"] -->|aprobación| E1["E1 Especificación<br/>/etapa-1 · planeacion-optimizada<br/>Sonnet. Opus solo en clases C y D"] -->|aprobación| E2["E2 Arquitectura<br/>/etapa-2 · planeacion-optimizada<br/>Sonnet. Opus solo en clases C y D"] -->|aprobación| E3["E3 Entorno<br/>/etapa-3 · orquestacion-conectores-paralelismo<br/>Sonnet"]
  end
  P -->|aprobación| C
  subgraph C["Construir y entregar"]
    direction LR
    E4["E4 Implementación<br/>/etapa-4 · implementacion-optimizada<br/>Sonnet"] -->|aprobación| E5["E5 Auditoría<br/>/etapa-5 · auditoria-optimizada<br/>Sonnet en A y B. Opus en C y D"] -->|aprobación| E6["E6 UX y marca<br/>/etapa-6 · ux-branding-accesibilidad<br/>Sonnet"] -->|aprobación| E7["E7 Entrega<br/>/etapa-7 · readme-entrega<br/>Sonnet"]
  end
  C --> fin["Proyecto entregado"]
  fin ~~~ S
  subgraph S["Siempre activo"]
    direction LR
    ahorro["Skill ahorro-tokens"]
    hooks["Hooks: secretos, claves y commits"]
    commits["Skill commits-trazables desde E4"]
  end
```

Los documentos `docs/especificacion.md` y `docs/arquitectura.md` son borradores por confirmar. La estructura de carpetas y el detalle de cada etapa están en `docs/mapa.md`.
