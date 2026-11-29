# Animaciones de los héroes

Identificadores:
- `guardian` — Pol «El Flaco»
- `duelist` — Salim «El Moro»
- `arcanist` — Igor «El Alto»
- `tracker` — Ivan «El Gordo»
- `alchemist` — Alex «El Mujeriego»

## Estado actual

Pol (`guardian`) tiene diez archivos PNG numerados `frame-01.png` a `frame-10.png` en cada carpeta: `idle`, `basic-attack`, `arcane-bolt`, `burn-mark` y `nova`. Los tres dibujos originales se conservan píxel por píxel: en ataques, los frames 01–03 usan la pose 1, 04–07 la pose 2 y 08–10 la pose 3; en reposo, 01–03 usan la pose 1, 04–06 la pose 2, 07–09 la pose 3 y el 10 vuelve a la pose 1.

Salim, Igor, Ivan y Alex mantienen tres PNG por animación. Sus secuencias se ampliarán por separado.

## Formato y rutas

PNG RGBA transparente de 512 × 512 px. Mantén escala, línea de suelo y orientación del personaje. Las habilidades de los héroes miran hacia la derecha. Los efectos que ya forman parte del arte original permanecen dentro de los PNG.

Ruta: `assets/battles/animations/heroes/<personaje>/<acción>/frame-01.png`.

Consulta las carpetas de cada personaje para ver las acciones y frames que usa.
