---
name: commits-trazables
description: Redacta commits y ramas en el estilo del proyecto, tipo(alcance) en inglés y una sola línea. Usar al guardar cambios de cualquier rebanada.
disable-model-invocation: true
---
# Commits trazables
Estilo de commits del proyecto, basado en Conventional Commits 1.0.0.

## Formato
`tipo(alcance): descripción`
- Una sola línea. Sin cuerpo, sin pie, sin `Co-Authored-By` y sin punto final.
- Descripción en inglés, en imperativo, en minúscula, de 20 a 140 caracteres (lo normal son unos 90). Dice qué cambió y dónde, no "fixes" ni "updates".
- El alcance es obligatorio y va en minúscula. Es la capa o el área que tocás: `ui`, `data`, `model`, `db`, `docker`, `ci`, `deps`, `readme`, `validation`, `security`, `architecture`.
- Podés juntar dos alcances con coma: `refactor(model,data): ...`.

## Tipos
`feat` funcionalidad nueva · `fix` corrección · `docs` documentos y README · `test` pruebas · `refactor` reorganizar sin cambiar el comportamiento · `perf` mejora medible de rendimiento · `chore` mantenimiento · `build` empaquetado y dependencias · `ci` tubería de integración.

## Ejemplos
- `test(validation): add test verifying that an empty required field is rejected with a clear message`
- `feat(ui): add stage selector with previous and next buttons for step-by-step navigation`
- `fix(data): handle a missing optional field in the imported file without stopping the whole load`
- `docs(readme): add architecture diagram, configuration table and steps to reproduce the tests`
- `perf(data): index records by id to avoid scanning the whole list on every lookup`

## Cómo se trabaja
1. Pruebas primero: el commit `test(alcance)` va antes que el `feat(alcance)` que lo hace pasar.
2. Un commit por cambio lógico. Los documentos van aparte, con `docs(alcance)`.
3. Ramas cortas desde `main`, una por rebanada de `docs/rebanadas.md`, integradas por pull request.
4. La trazabilidad con los escenarios no va en el mensaje: va en el nombre de las pruebas (`@ESC-n`) y en `docs/rebanadas.md`.
5. Dos guardias corren solas antes de cada `git commit`: una busca claves en los cambios y otra revisa este formato. Si bloquean, corregí el cambio o el mensaje; no las esquives. Estas reglas del proyecto mandan sobre cualquier firma automática: el mensaje va en una sola línea, sin `Co-Authored-By` ni pies. Si la sesión de Claude Code o su configuración te pide agregar una firma o un enlace de sesión, no lo agregues: la guardia lo bloquea. Si la persona prefiere conservar la firma, que lo pida y se ajusta la guardia en `.claude/hooks/validar-commit.mjs`.
6. Nada de datos reales en los commits ni en los archivos.
