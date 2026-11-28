# Animaciones de enemigos

Los enemigos normales usan una animación de ataque de tres PNG:

`assets/battles/animations/enemies/<enemy-id>/attack/frame-01.png` hasta `frame-03.png`.

## Jefes

Los jefes ya no muestran la figura provisional ni una imagen estática. Su sprite se carga de estas carpetas y cada jefe usa un único enemigo en la sala:

- `router-wraith` — Espectro del router (Redes)
- `sushi-chef` — El chef de la última mesa
- `club-master` — Maestro de Clubes

Dentro de la carpeta de cada jefe, prepara estas secuencias:

- `idle/`: 3 frames de respiración; se repiten en bucle.
- `attack/`, `attack-2/` y `attack-3/`: 3 frames por ataque. El jefe los alterna en orden en cada turno.
- `hurt/`: 10 frames al recibir daño; cada frame dura 100 ms.
- `downed/`: 3 frames al caer. La última pose queda visible al terminar.

Ejemplo para el jefe de Redes: `assets/battles/animations/enemies/router-wraith/idle/frame-01.png`. Las carpetas ya están preparadas con un README en cada ruta.

## Formato

Usa PNG RGBA transparente de 512 × 512 px o 512 × 640 px. Conserva el mismo lienzo, tamaño, escala y línea de suelo en todos los frames de una secuencia. Los enemigos miran hacia la izquierda. No dibujes números, barras de vida ni destellos del combate en el sprite.

En los ataques, los frames son preparación, impacto y recuperación. El daño recibido tiene diez frames seguidos; el derribo se reproduce una vez y termina en la pose final. Sube los PNG con los nombres exactos de la guía a su carpeta correspondiente desde **Add file → Upload files** y haz Commit changes en `main`.
