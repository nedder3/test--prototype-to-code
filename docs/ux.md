# UX, marca y accesibilidad: Control de stock automatizado por mail

> ETAPA 6 APROBADA por la persona el 2026-11-28 (mensaje en el chat: "Aprobada, seguí"). Armada con las respuestas de la persona del 2026-11-28. Por defecto se mantiene el diseño original; no hubo rediseño.

## Qué ve cada persona
| Quién | Qué recibe | Cuándo |
| :- | :- | :- |
| Vendedores | Un mail de texto plano con la existencia de cada producto | Lunes, miércoles y viernes a las 8 am |
| Responsable (casilla por definir) | Un segundo mail con los avisos para revisar a mano, solo si hay alguno | El mismo día, después de los vendedores |
| Persona de depósito o administración | La planilla de Google Sheets | Cuando carga mercadería |
| Comercial | Escribe el mail de operación finalizada | Cuando cierra una operación |

No hay pantalla propia, ni aplicación, ni página web.

## Estilo visual detectado en el original
- No hay original que mostrar. Hoy el producto se ve como un mail de texto y una planilla.
- La persona decidió dejar el informe en texto plano, sin diseño y sin marca. No se hizo rediseño.

## Ejemplo real del informe (datos inventados)
Mail a vendedores:
```
Asunto: Existencia de productos al 30/11/2026

Existencia al día 30/11/2026

A-100 - Producto de prueba A: 7
B-200 - Producto de prueba B: 0 (sin existencia)
```
Mail al responsable, solo si hay avisos:
```
Asunto: Stock: avisos para revisar al 30/11/2026 (2)

Avisos para revisar a mano

- m9: El mail no trae el número de operación.
- 77: El producto no figura en la planilla.
```

## Qué se decidió
- Informe en texto plano, sin diseño. (decidió la persona)
- Las alertas ya no van a los vendedores: las recibe un solo responsable, en un mail aparte y solo si hay avisos. Los vendedores ven solo stock. (decidió la persona; implementado y probado con 7 pruebas nuevas)
- Un producto sin existencia se dice con palabras ("sin existencia"), no solo con el número 0.

## Controles de accesibilidad
- Contraste: no aplica a un mail de texto plano, porque los colores los pone el programa de correo de cada persona.
- Objetivos táctiles de 24 por 24 píxeles, foco visible y teclado: no aplica, no hay botones ni enlaces.
- Nada se comunica solo con color: cumple. No hay colores y el estado "sin existencia" va escrito.
- Texto plano se lee bien con lectores de pantalla y en cualquier casilla. Ventaja real de no usar diseño.
- Texto de IA como HTML: no aplica, no hay IA ni HTML.
- Líneas cortas para el celular: con nombres de producto de unos 20 caracteres cada línea mide unos 50 y entra. Si los nombres reales son largos, se corta en dos líneas pero se sigue entendiendo. No se pudo medir con datos reales porque la planilla todavía no existe.

## Heurísticas de usabilidad (Nielsen)
| Heurística | Resultado |
| :- | :- |
| Visibilidad del estado | Bien: la fecha va en el asunto y en el título |
| Lenguaje del usuario | Bien en el informe de vendedores. En los avisos al responsable, la referencia "m9" es un identificador interno del mail y es poco amigable |
| Consistencia | Bien: mismo formato en cada envío |
| Reconocer antes que recordar | Bien: código y nombre del producto juntos |
| Diseño minimalista | Mejoró: los vendedores ya no ven avisos que no son para ellos |
| Ayudar con los errores | Los avisos explican el motivo en lenguaje claro, pero no dicen cómo arreglarlo |
| Prevención de errores | Pendiente: el formato del mail de Comercial es provisional |

## Mejoras posibles, fuera del MVP
- Mostrar los productos sin existencia primero o en un bloque aparte, para que el vendedor los vea de un vistazo.
- Que la referencia de un aviso muestre el asunto o el remitente del mail en lugar de un código interno.
- Que cada aviso diga cómo resolverlo (por ejemplo "revisá el código en la planilla").
- Mail con diseño y marca, si la persona lo pide más adelante: se ofrecerían 3 propuestas con vista previa filtradas por contraste.

## Pendiente
- Definir la casilla del responsable de avisos. Hasta que no esté definida, el sistema no puede enviar los avisos.
- Confirmar con una captura de un informe real, cuando existan los conectores, cómo se ve en el celular.

## Decisiones
Registradas en `docs/decisiones.md` (2026-11-28).
