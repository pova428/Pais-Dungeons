# Animaciones de enemigos

Los enemigos normales usan tres PNG para atacar. Cada sala de jefe contiene un solo enemigo.

## Isma · Redes

El identificador interno `router-wraith` se conserva para no romper las rutas guardadas. Isma usa una pose de reposo con respiración suave, 10 frames en cada uno de sus tres ataques, 10 frames al recibir daño y 10 al caer. Sus PNG transparentes son de 128 × 128 px y miran hacia la izquierda.

## Tako-Tán · Sushi

El identificador interno `sushi-chef` se conserva. Tako-Tán, «El Pulpo Picantán», usa 10 frames en reposo, sus tres ataques, el daño recibido y el derribo. Los PNG transparentes son de 512 × 512 px y miran hacia la izquierda.

En ambos jefes, la animación de ataque recorre los diez frames durante la acción completa; el daño y el derribo son secuencias de una sola reproducción. La barra de vida se dibuja en el panel superior del jefe y no dentro de los sprites.

Los otros jefes mantienen sus secuencias actuales de tres frames para reposo, ataques y derribo, y diez frames de daño.
