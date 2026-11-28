---
name: readme-entrega
description: Arma el README y la entrega final con una estructura estándar. Usar en la etapa 7 para documentar, publicar y dejar listo el traspaso.
---
# README y entrega
El README sigue la estructura de abajo. Las secciones que no aplican al proyecto se omiten, sin inventar nada.

1. **Encabezado**: título, subtítulo con el problema que resuelve, y una fila de insignias: stack, arquitectura, pruebas (solo con el número real que dé la corrida), `Conventional Commits 1.0.0` y, si aplica, Docker.
2. **1. Resumen ejecutivo y capacidades**: qué problema del negocio resuelve y qué hace, en lenguaje claro. Las reglas de negocio de `.claude/rules/negocio.md`.
3. **2. Arquitectura visual (Mermaid)**: el flujo de datos y las capas, tomados de `docs/arquitectura.md` y `docs/mapa.md`. Si hay Docker, el diagrama de despliegue.
4. **3. Auditoría de complejidad (Big-O)**: solo las operaciones que importan, con su costo y por qué.
5. **4. Contratos**: configuración, variables de entorno (de `.env.example`, sin valores) y formatos de entrada y salida.
6. **5. Galería visual**: capturas reales con datos inventados.
7. **6. Guía de despliegue y ejecución**: paso a paso. Si hay Docker, primero `docker compose up --build`, y después la ejecución local. Lo que diga `docs/despliegue.md`, ya confirmado.
8. **7. Entregables**: lista numerada de `docs/` y cómo reproducir las pruebas.

Además:
- Escribí `docs/entrega.md` con lo entregado, lo pendiente y los errores heredados que quedaron.
- Revisá que no haya claves ni datos reales en el repositorio, el historial ni el HTML final.
- Revisá que el historial siga `commits-trazables`: `tipo(alcance): descripción` en inglés, una sola línea.
- Publicación manual guiada: explicá paso a paso cómo publicar. El disparo automático desde GitHub es opcional y solo hacia una versión privada.
- Pedí la aprobación final.
