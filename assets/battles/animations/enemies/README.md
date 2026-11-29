# Animaciones de enemigos

Los enemigos normales usan una animación de ataque de tres PNG:
`assets/battles/animations/enemies/<enemy-id>/attack/frame-01.png` hasta `frame-03.png`.

## Jefes

Cada sala de jefe contiene un solo enemigo. La plantilla general usa tres frames de reposo y tres por ataque; todos los jefes tienen diez frames de daño recibido.

### Isma · Redes

Isma conserva el identificador interno `router-wraith` para mantener las rutas del juego. Su carpeta contiene:

- `idle/frame-01.png`: pose neutral, con respiración suave aplicada por el juego.
- `attack/`, `attack-2/`, `attack-3/`: diez frames cada uno; se reproducen en orden durante el ataque.
- `hurt/`: diez frames consecutivos al recibir daño, 100 ms por frame.
- `downed/`: diez frames al ser derrotado; al finalizar queda visible el frame 10.

Todos los PNG de Isma son transparentes, de 128 × 128 px, y miran hacia la izquierda. La barra de vida pertenece al panel del jefe en la parte superior; no la dibujes dentro de los sprites.

Los otros jefes conservan su secuencia de tres frames para reposo, ataques y derribo. Mantén en cada secuencia un lienzo y una línea de suelo consistentes.
