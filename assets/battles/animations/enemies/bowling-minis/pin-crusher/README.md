# Pin Crusher

Bolo agrietado de fuerza bruta; se impulsa hacia el jugador como un bolo lanzado.

- Ataque básico: **Embestida**
- Orientación del sprite: izquierda
- Formato: PNG RGBA con transparencia real
- Tamaño de frame: 512 × 512 px
- 10 frames por animación

## Animaciones

| Carpeta | Uso | Frames |
|---|---|---:|
| `idle/` | Respiración y movimiento en reposo | 10 |
| `attack/` | Embestida | 10 |
| `eliminated/` | Secuencia de eliminación | 10 |
| `downed/` | Caída y estado derribado | 10 |

Cada carpeta contiene `frame-01.png` a `frame-10.png`. Las hojas horizontales están en `spritesheets/`.

Estos assets están preparados para integrarse en el motor, pero todavía no están conectados a la lógica de combate.
