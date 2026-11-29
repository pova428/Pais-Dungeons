# Animaciones del combate

Aquí se guardan los fotogramas que se reproducen durante cada acción. Cada ataque, habilidad, curación y acción enemiga tiene una carpeta propia.

La cantidad de PNG depende de la secuencia:
- Pol (`heroes/guardian/`) usa diez archivos por acción. Consulta `heroes/README.md` para el orden de sus poses y el reposo en bucle.
- Salim, Igor, Ivan y Alex conservan tres PNG por acción.
- Para enemigos y jefes, consulta `enemies/README.md` y la guía de cada personaje.

Usa PNG RGBA transparente de 512 × 512 px (o el lienzo especificado en la guía de ese personaje), manteniendo la misma escala y línea de suelo. Los héroes miran hacia la derecha; los enemigos, hacia la izquierda. No añadas fondos, números ni barras de vida; los efectos que forman parte de la ilustración original sí pueden permanecer dentro del PNG.

Estructura:
- `heroes/<personaje>/<habilidad>/frame-01.png`
- `enemies/<enemigo>/attack/frame-01.png`

Sube las imágenes a la carpeta exacta y conserva el nombre de archivo. Si una secuencia aún no tiene todos sus frames, el juego usa su recurso alternativo.
