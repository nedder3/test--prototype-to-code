# Despliegue: Control de stock automatizado por mail

> BORRADOR POR CONFIRMAR. Sale de lo que dijo el material. Se completa en `/etapa-3` y se prueba en `/etapa-7`.

## Qué dice el material
- Framework: por confirmar en /etapa-0
- Docker: El material no menciona Docker ni contenedores. Si el stack los necesita, se decide en /etapa-3.
- Servicios de respaldo: ninguno mencionado
- CI/CD: El material no nombra una plataforma de CI/CD. Se decide en /etapa-3.

## Archivos de despliegue
- Ninguno: no hace falta armar archivos de despliegue con lo que dice el material.

## Preguntas abiertas
- ¿El proyecto se va a ejecutar en contenedores o se publica como una página?
- ¿Hay algún sistema de integración continua en la organización?

## Reglas
- Las claves viven en un `.env` local o en el almacén de secretos de la plataforma. Nunca en el código, la imagen ni el repositorio.
- Nada se ejecuta ni se publica sin tu orden escrita.
