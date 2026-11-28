# Mapa del proyecto: Control de stock automatizado por mail

Dos diagramas en Mermaid. Se ven dibujados en GitHub, en Claude y en cualquier visor de Markdown con Mermaid.

## Flujo de la etapa 0 a la 7
Cada etapa necesita la aprobación escrita de la anterior. Cada nodo muestra el comando, la skill, el modelo, el documento que produce y lo que aporta el texto de la persona.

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

## Estructura de carpetas
```mermaid
flowchart LR
  raiz["proyecto/"]
  raiz --> claude[".claude/<br/>Permisos, guardias, reglas, comandos, skills y agentes"]
  claude --> settings["settings.json<br/>Permisos y hooks"]
  claude --> hooks["hooks/<br/>3 guardias: bloquean secretos, revisan claves y el formato de cada commit"]
  claude --> rules["rules/<br/>4 reglas: negocio, código, pruebas y visual"]
  claude --> commands["commands/<br/>8 comandos guiados: /etapa-0 a /etapa-7"]
  claude --> skills["skills/<br/>9 skills: una por tema de trabajo"]
  claude --> agents["agents/<br/>3 agentes: lector Haiku, implementador Sonnet, auditor Opus"]
  raiz --> docs["docs/<br/>Ficha, flujo, especificación, arquitectura, decisiones y más"]
  raiz --> codigo["src/ y tests/<br/>El código y sus pruebas"]
  raiz --> claude_md["CLAUDE.md<br/>Memoria corta del proyecto"]
  raiz --> mcp[".mcp.json<br/>Conexiones a apps, solo las necesarias"]
```

## Qué aporta el texto de la persona a cada etapa
- E0 Extracción: Sector: otro. Clase: B. 2 capacidades detectadas.
- E1 Especificación: 3 reglas y 4 escenarios en borrador.
- E2 Arquitectura: 4 módulos propuestos, uno por etapa del proceso.
- E3 Entorno: Revisar si alguna de las 2 capacidades necesita un conector. Por defecto, ninguno.
- E4 Implementación: 4 etapas del proceso son las candidatas a rebanadas.
- E5 Auditoría: Clase B: auditoría con Sonnet.
- E6 UX y marca: Se mantiene el diseño original. Rediseñar es opcional y lo pide la persona.
- E7 Entrega: README, .env.example y publicación manual guiada.
