# Igor – animaciones PNG

Las secuencias nuevas contienen 10 fotogramas PNG independientes de 512 × 512 px, con transparencia RGBA.

| Carpeta | Uso en el juego |
|---|---|
| `idle/` | Respiración en reposo, en bucle |
| `recibir-dano/` | Reacción al recibir daño |
| `muerte/` | Caída y pose final fuera de combate |
| `antivirus/` | Habilidad Antivirus |
| `life-drain/` | Habilidad Chupadita |
| `diarrea-para-todos/` | Habilidad Diarrea para todos, identificador interno `reboot` |

Se conserva `basic-attack/` con sus tres fotogramas anteriores porque el paquete recibido no incluye un nuevo ataque básico.

Los identificadores internos de las habilidades no se modifican para mantener la compatibilidad con las partidas guardadas.
