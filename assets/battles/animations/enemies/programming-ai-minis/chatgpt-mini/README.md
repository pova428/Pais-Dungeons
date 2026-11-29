# ChatGPT mini enemigo

**Tipo:** IA generalista  
**Color visual:** blanco y cian

## Animaciones

- `idle/` — Movimiento/loop del logo. (9 frames).
- `attack/` — Ataque básico característico del logo. (9 frames).
- `hurt/` — Reacción al recibir daño. (9 frames).
- `downed/` — Derribo / KO final. (9 frames).

## Formato

- PNG RGBA transparente.
- 256 × 256 px por frame.
- Archivos `frame-01.png` a `frame-09.png`.
- `spritesheets/` contiene una tira horizontal por animación.
- `previews/` contiene vistas con damero para comprobar la transparencia; no uses esas JPG dentro del juego.

**Nota:** la hoja conceptual aprobada mostraba nueve poses por animación. Se han extraído esas nueve sin duplicar ni inventar un décimo frame.
