## Build 090 — motor preparado para los movimientos de Igor

- El motor de combate admite diez cuadros para reposo y las tres habilidades de Igor: Antivirus, Chupadita y Diarrea para todos.
- Se añade soporte para las secuencias de diez cuadros de recibir daño y caer derrotado, incluida la pose final en el suelo.
- Se conservan los identificadores internos de las habilidades, incluido `reboot`, para mantener la compatibilidad con las partidas guardadas.
- Los cambios de animación se limitan a Igor. Pol, Salim, Iván, Alex, los enemigos y los jefes mantienen su comportamiento.
- El ataque básico de Igor conserva la secuencia anterior, ya que el paquete recibido no incluye una animación nueva para ese movimiento.
- **Pendiente de incorporar los 60 PNG** en `assets/battles/animations/heroes/arcanist/`. El paquete preparado contiene las carpetas `idle`, `recibir-dano`, `muerte`, `antivirus`, `life-drain` y `diarrea-para-todos`. Al añadirlos, el juego los reproducirá automáticamente.

---

## Build 088 — Pol ampliado a diez cuadros

- Se amplían a diez PNG las animaciones de Pol (`guardian`): reposo, ataque básico, `arcane-bolt`, `burn-mark` y `nova`.
- Se conservan las tres poses originales sin alterar sus píxeles; se distribuyen en diez posiciones con retenciones equilibradas. El reposo vuelve al primer cuadro para cerrar el bucle.
- El juego reproduce diez cuadros solo para Pol. Salim, Igor, Iván, Alex, los enemigos y los jefes conservan su animación y ritmo actuales.

---

## Build 087 — fondos regionales sin mapa antiguo

- Se elimina el fondo panorámico antiguo que quedaba por debajo de los mapas regionales y el recorte CSS que lo desplazaba.
- Al cambiar entre Institut Camí de Mar, Baix Penedès y Steam, se muestra solo la ilustración correspondiente a la región seleccionada.
- Se retira del repositorio `assets/maps/treasure-route-map.jpg` al quedar sin uso.

---

## Build 086 — pasivas aprobadas e ilustradas

- Se incorporan las cinco ilustraciones pixel art aprobadas para las pasivas de Pol, Salim, Igor, Ivan y Alex.
- Las pasivas se desbloquean en el nivel 3 y sus efectos se aplican en combate: daño de supervivencia para Pol, golpe oportunista de Salim, curación de Igor al inicio de cada ronda, protección de Ivan y esquiva de Alex.

---

## Build 085 — rótulos, ruta de pergamino e imágenes de cada parada

- El nombre de cada región queda como texto integrado sobre el mapa, sin placa ni icono.
- Se quitan los logos de las paradas. Cada lugar acepta su propia ilustración PNG dentro del área pulsable.
- El camino se dibuja con trazos quebrados de tinta y tierra, sin círculos.
- Mantiene los fondos regionales, los estados de cada lugar y los controles del mapa.

### Imágenes de las paradas

Coloca un PNG para cada lugar en `assets/maps/sites/`, usando exactamente uno de estos nombres: `institute-programming.png`, `institute-database.png`, `institute-yard.png`, `institute-networks.png`, `baix-bowling.png`, `baix-n340.png`, `baix-cinema.png`, `baix-sushi.png`, `steam-content-warning.png`, `steam-labyrinthine.png`, `steam-backrooms.png` o `steam-clubs.png`. La ruta completa para cada uno es `assets/maps/sites/<id>.png`; por ejemplo, `assets/maps/sites/baix-bowling.png`. Recomendación: PNG transparente en pixel art, con el elemento principal centrado.

---

## Build 084 — mapa integrado y espacios para fondos propios

- Los títulos regionales usan placas oscuras pixeladas integradas en cada mapa; el indicador de compañía es más grande.
- Los caminos del mapa se dibujan como tramos independientes de puntos grandes. En Baix Penedès, Bolera, N-340, Cine y el jefe Sushi quedan escalonados.
- Se retiró el mobiliario provisional del escenario de combate. Las imágenes de sala se cargan desde `assets/battles/backgrounds/<id>.jpg`.
- Cada pantalla de carga muestra un hueco con su ruta exacta hasta que la imagen esté cargada.
- Los fondos regionales aprobados siguen en `assets/maps/regions/`.

### Fondos de combate

Añade un JPG con el identificador de cada sala en `assets/battles/backgrounds/`: `institute-programming`, `institute-database`, `institute-yard`, `institute-networks`, `baix-bowling`, `baix-n340`, `baix-cinema`, `baix-sushi`, `steam-content-warning`, `steam-labyrinthine`, `steam-backrooms` o `steam-clubs`.

### Pantallas de carga

Las salas normales usan `assets/loading/rooms/<id>/screen-1.png` y `screen-2.png`. Los jefes usan `assets/loading/bosses/<id>/screen-1.png`, `screen-2.png` y `screen-3.png`. Por ejemplo, el jefe de Redes usa `assets/loading/bosses/institute-networks/`. Lista de IDs: `institute-programming`, `institute-database`, `institute-yard`, `institute-networks`, `baix-bowling`, `baix-n340`, `baix-cinema`, `baix-sushi`, `steam-content-warning`, `steam-labyrinthine`, `steam-backrooms`, `steam-clubs`.

---

# PAIS DUNGEON

**RPG táctico de fantasía oscura · Build 042**

Cinco juramentos. Una tierra condenada. Acompaña a Salim, Pol, Igor, Ivan y Alex en una aventura de exploración, combates por turnos, equipo y supervivencia.

## Proyecto y planificación

Consulta el **[mapa de proyecto y hoja de ruta](ROADMAP.md)** para ver:
- Qué sistemas y contenidos ya están implementados.
- Qué mejoras gráficas, animaciones y objetos están pendientes.
- Qué trabajo queda para los mapas, el lore y la historia.
- Las fases previstas para ampliar el contenido y pulir el juego.

Para localizar sistemas y datos del código, consulta el [mapa de arquitectura](docs/architecture.md).

**Estado actual:** la base jugable incluye campaña, compañía de cinco héroes, combate, habilidades, mercado, inventario, equipamiento, rutas y descanso. El siguiente gran objetivo es elevar la calidad visual y narrativa, ampliar los mapas y el contenido y revisar la experiencia completa.

---

## Historial de builds

## Build 042 — animaciones completas y rutas de prueba

- Se conectan las animaciones PNG de reposo y habilidades de los cinco personajes, y se retiran sus figuras provisionales en combate.
- Se ajustan por personaje la escala de campo y la de combate; Igor e Ivan se muestran más grandes.
- Se activa temporalmente el modo de pruebas para abrir todas las zonas, paradas y habilidades. Desactiva `ANIMATION_TEST_MODE` en `game.js` cuando la campaña vuelva a la progresión por niveles.

## Build 040 — descanso más claro y legible

- Se fija la ilustración del campamento y se retiran el selector y el guardado de fondos personalizados.
- Se simplifican los textos y se agrandan el contador, el botón y el estado de los héroes en escritorio y móvil.

## Build 039 — campamento ilustrado y descanso integrado

- Se incorpora la ilustración nocturna del campamento como fondo predeterminado de Descanso, con una capa de sombra para mantener la lectura.
- El contador destaca los descansos que quedan y aclara que cada ración permite uno; el botón principal muestra el coste y la recuperación.
- El panel y el encuadre se adaptan a escritorio y móvil. Se conserva la opción de cargar un fondo propio y restablecer la ilustración predeterminada.

## Build 038 — fondo personalizable en Descanso

- Se elimina el paisaje fijo y las capas de fondo construidas por CSS en la pantalla Descanso.
- Se añade un selector para cargar una imagen propia, mostrarla como fondo y quitarla cuando se quiera.
- La imagen se guarda localmente en el navegador mediante IndexedDB y se vuelve a cargar al regresar a Descanso.
- El panel de descanso y las mecánicas de raciones y recuperación permanecen sin cambios.

## Build 037 — descanso sin llama ni efectos animados

- Se retira la llama incrustada en el fondo panorámico y se recuperan las ilustraciones del campamento que conservan el anillo de piedras y los troncos, pero no dibujan fuego.
- Se elimina del HTML la capa que añadía el sprite de la llama, el humo, las chispas y el resplandor animado.
- Se mantienen el panel de descanso, el consumo de raciones y la recuperación de los cinco héroes; solo cambia la presentación visual y los textos asociados al fuego.

## Build 036 — ilustración panorámica nueva para Descanso

- Se sustituye únicamente el fondo de la pantalla Descanso por la nueva ilustración panorámica del campamento; el encuadre conserva la escena completa y extiende los laterales con continuidad oscura para el formato ancho.
- Se mantiene la hoguera animada, colocada sobre el fuego de la ilustración, con una escala y altura ajustadas al anillo de piedras.
- Se integra el panel de descanso con fondo oscuro translúcido para mantener la lectura de raciones, recuperación y botón.
- La pestaña Descanso conserva sus datos, acciones y tarjetas de los cinco héroes; las demás pantallas no cambian.

## Build 035 — animaciones de Pol normalizadas con Salim

- Se conectan las cinco secuencias PNG de Pol (`guardian`): `idle`, `basic-attack`, `arcane-bolt`, `burn-mark` y `nova`, con tres frames de 512 × 512 px por secuencia.
- Pol y Salim usan el mismo contenedor de combate, la misma línea de suelo y los mismos tiempos: 3 segundos para el ciclo idle y 520/520/440 ms para preparación, impacto y recuperación.
- Se amplía la presentación de Pol para compensar el mayor margen transparente de sus ilustraciones sin cambiar los archivos originales ni recortar los efectos.
- La ficha de personaje muestra también el reposo PNG de Pol, igual que la de Salim.

## Build 034 — escenario de descanso con más profundidad y detalle

- Se rehace únicamente el fondo del campamento en escritorio y móvil: ahora incluye un valle montañoso, castillo iluminado, puente, cascadas, río, bosque por capas y árboles que enmarcan la zona segura.
- Se enriquecen las tiendas, banderas, faroles, mesas, cofres, barriles, pociones, escudos, espada, alfombra, rocas, vegetación y reflejos del suelo.
- Se conserva el espacio central de la hoguera, con leña y anillo de piedras para que la animación de fuego de cuatro fotogramas siga siendo la misma.
- No se cambian los controles, contadores, recuperación de descanso ni mecánica de la hoguera.

## Build 033 — hoguera animada integrada en el campamento

- Se sustituye la llama construida con polígonos CSS por una secuencia pixel-art de cuatro fotogramas con transparencia.
- El fuego queda alineado sobre la leña y el anillo de piedras del propio escenario, sin duplicar la base de la hoguera.
- Se conservan el humo y las chispas, con un resplandor más contenido para que el fuego no parezca una pegatina ni queme toda la escena.
- Se ajusta la posición y el tamaño en escritorio, tablet y móvil; los controles y la lógica del descanso no cambian.

## Build 032 — hoguera pixel-art de fantasía oscura

- La hoguera geométrica se sustituye por una ilustración pixel-art propia de troncos cruzados, carbón encendido y un anillo de piedras con sombreado por bloques.
- Las llamas usan una paleta más oscura de brasa, terracota y ámbar, con animación por pasos; se mantienen el humo y las chispas.
- Se reduce el resplandor naranja y se oscurece la iluminación ambiental del campamento para reforzar el ambiente nocturno.
- La nueva composición se adapta a escritorio, tablet y móvil. Los botones, contadores y la recuperación del descanso siguen siendo elementos reales de la interfaz.

## Build 031 — ritmo unificado de las animaciones de combate

- Los tres frames de los ataques de los héroes pasan a durar 520 ms por fase, con 440 ms de recuperación.
- Los enemigos usan un ritmo muy parecido: 620 ms de preparación, 520 ms de impacto y 440 ms de recuperación.
- Se sincronizan los movimientos, los destellos de impacto, las magias, las curaciones y los escudos con esos tiempos.
- Se iguala la transición visual de los sprites en móvil y escritorio para que las animaciones mantengan el mismo ritmo.
- Los números de daño y curación permanecen visibles 1,5 segundos.

## Build 030 — ajuste de curación de Chupadita

La curación de Igor se calcula sobre el daño que realmente ha recibido el enemigo, no sobre el daño potencial. Así Chupadita no cura de más cuando el rival tiene pocos puntos de vida.


## Build 029 — nuevas habilidades y efectos de combate

- **Pol:** Ataque Maligno lanza una esfera arcana, Materia oscura invoca un rayo descendente y Estallido primordial golpea a todos con una gran esfera que estalla. Los tres efectos usan magia oscura pixelada.
- **Igor:** Antivirus cura a un aliado; Chupadita inflige daño y devuelve a Igor el 50% del daño; Diarrea para todos cura a todos los aliados vivos.
- **Ivan:** Escudo protector absorbe el siguiente golpe de un aliado; Barrilete derriba y hace perder el próximo turno; Culo Gordo concede un escudo de un golpe a cada aliado y expira al terminar la ronda.
- **Alex:** Dedeo golpea a todos los enemigos y aplica veneno durante dos turnos.
- Se conservan los identificadores internos de las habilidades y sus niveles de desbloqueo para respetar las partidas guardadas.


## Build 028 — Eliminación del spritesheet antiguo de Salim

Se elimina el spritesheet heredado `assets/salim-sprites.webp` y sus referencias en todo el juego. La ficha de personaje y la ruta muestran ahora la animación idle con los mismos PNG nuevos de tres frames que utiliza el combate. El PNG de combate se amplía y conserva una escala idéntica en reposo y ataque.


## Build 027 — Sprite real de Salim sin figura provisional y tamaño ampliado

Salim ya no incluye la silueta CSS provisional en la escena de combate. Solo utiliza sus PNG reales para reposo y ataques. La animación idle se mantiene detrás de la de ataque hasta que el PNG correspondiente carga, por lo que un retraso o error de carga no hace reaparecer el personaje antiguo. El mismo lienzo de mayor tamaño y la misma escala se aplican a reposo y ataques, con ajustes específicos para móvil.


## Build 026 — Escala coherente de sprites en combate

- Las imágenes de reposo y ataque de los héroes comparten ahora el mismo marco visual.
- Se elimina el escalado independiente de hasta el 190% que hacía que Salim creciera bruscamente al atacar.
- El tamaño base del personaje aumenta y se ajusta por anchura de pantalla.
- Los PNG de ataque se colocan dentro del marco del personaje y mantienen proporción, línea de suelo y posición.
- La figura provisional solo se oculta cuando el PNG de ataque se ha cargado correctamente.


## Build 025 — Corrección de las animaciones de Salim

- Las 15 imágenes PNG de Salim se han colocado en la estructura estándar `heroes/duelist/`, en vez de una carpeta anidada dentro de `guardian/`.
- El combate resuelve la ruta de los sprites a partir del identificador del héroe y de la habilidad, tanto para la respiración idle como para los ataques.
- Quedan conectadas las secuencias `idle`, `basic-attack`, `stab`, `multi-stab` y `brothers`.
- Cada acción reproduce los tres PNG en orden: preparación, impacto y recuperación.
- Cuando la imagen de ataque carga, se oculta la silueta provisional para evitar que aparezcan dos personajes superpuestos. Si el PNG falla, se conserva la figura provisional.


## Build 022 — Base de descanso y hoguera animada

La pantalla de descanso se ha rediseñado como un campamento nocturno en torno a una hoguera central.

- Fuego pixelado animado con varias capas de llama, brasas y resplandor.
- Humo que asciende en bucle y pequeñas chispas que saltan de la hoguera.
- Escenario nocturno con luna, estrellas, pinos y suelo de campamento.
- Contador destacado de **descansos disponibles**.
- Cada descanso consume exactamente **1 ración**. Por tanto, las raciones que tengas son el número de descansos que puedes realizar.
- El botón principal queda desactivado si no quedan raciones y ofrece un acceso directo al mercado para comprar.
- Se muestra el estado de vida y maná de los cinco personajes, incluidos los que estén en reserva.
- Cada descanso recupera un 25% de la vida máxima y del maná máximo de los cinco héroes.
- Diseño adaptable a móvil y respeto de la opción de reducir movimiento.

No se ha añadido un límite diario ni un contador adicional: se mantiene la regla existente de una ración por descanso.

## Build 021 — Respiración idle de los cinco héroes

El campo de batalla ya admite una animación de reposo independiente para cada personaje. Mientras un héroe está quieto, reproduce tres PNG en bucle: reposo, inspiración y espiración. Cada frame se mantiene aproximadamente un segundo, para un ciclo de tres segundos. Cuando ataca o recibe un golpe, la animación se oculta y vuelve al terminar la acción.

Carpetas:
- `assets/battles/animations/heroes/guardian/idle/` — Pol
- `assets/battles/animations/heroes/duelist/idle/` — Salim
- `assets/battles/animations/heroes/arcanist/idle/` — Igor
- `assets/battles/animations/heroes/tracker/idle/` — Ivan
- `assets/battles/animations/heroes/alchemist/idle/` — Alex

En cada carpeta sube `frame-01.png`, `frame-02.png` y `frame-03.png`. PNG transparente de 512 × 640 px recomendado, con los pies en la misma línea y el personaje mirando hacia la derecha. Si falta algún PNG, se conserva la figura provisional. No hace falta GIF ni spritesheet.

Consulta `assets/battles/animations/heroes/README.md` y los README de cada carpeta `idle` para las instrucciones de subida.

## Build 020 — Mercado pixel-art y animación del Gachapón

Se ha añadido el nuevo mercado medieval, con un puesto de objetos y una máquina de cápsulas independiente.

### Mercado físico
- Puesto del mercader ampliado, con expositores más grandes, mercancía ordenada y suministros de viaje plegables.
- Se ha eliminado el escenario superior decorativo que no tenía acciones.
- Se muestran cuatro objetos de equipo a la vez.
- Las existencias se renuevan al superar una localización o pagando 35 monedas.
- Los suministros antiguos siguen disponibles en el mostrador secundario.
- La tienda y la máquina se construyen con elementos pixel-art provisionales; no hace falta subir un fondo de mercado adicional.

### Rarezas y Gachapón
Cada tirada cuesta **100 monedas**. La animación tiene cuatro fases: la máquina se carga y gira, cae la cápsula, se abre y muestra el premio a gran tamaño. El objeto se añade a la colección una sola vez al iniciar la tirada y la presentación se puede recuperar tras recargar la partida.

Probabilidades acumuladas al 100%:

| Rareza | Probabilidad |
|---|---:|
| Común | 50% |
| Poco común | 25% |
| Rara | 15% |
| Épica | 7% |
| Legendaria | 2,5% |
| Hyperrara | 0,5% |

La colección Hyperrara contiene cinco piezas únicas ligadas a un personaje:
- **Navaja de Ala** — Salim
- **Varita del Aula Prohibida** — Pol
- **Antivirus Raíz** — Igor
- **Escudo de los Cinco** — Ivan
- **Balón del Último Gol** — Alex

Las piezas Hyperraras no se pueden comprar directamente en el mercader ni equipar a otro personaje. Cuando ya se han conseguido las cinco, un resultado Hyperraro adicional devuelve el coste de la tirada.

### Inventario y equipamiento
- La colección conserva cada unidad de objeto individualmente.
- Cada unidad solo puede estar equipada por un héroe a la vez.
- Cada personaje tiene un máximo de **cinco ranuras de equipo**.
- El equipo se gestiona desde Compañía, en la ficha de cada héroe.
- Se puede equipar y retirar sin perder el objeto.
- Los atributos de ataque, magia, defensa, velocidad y agilidad afectan a las estadísticas del personaje.
- Los objetos también pueden mejorar crítico, curación y escudos.
- El equipo se conserva en el guardado local y se migra desde las partidas antiguas sin borrar la campaña.

### Imágenes para sustituir los gráficos provisionales

**Fondo del mercado**
En esta versión no se necesita una imagen de fondo del mercado: el puesto y el Gachapón están dibujados con elementos de interfaz pixel-art. La carpeta `assets/shop/` queda reservada para futuras piezas gráficas del escenario.

**Iconos de objetos**
Sube un PNG transparente por objeto a `assets/items/`, usando exactamente el identificador del objeto:
`assets/items/navaja-de-ala.png`, `assets/items/antivirus-raiz.png`, etc.
Recomendado 256 × 256 px. Si no existe la imagen, se usa el símbolo pixel-art provisional del objeto.

Consulta las guías:
- `assets/shop/README.md`
- `assets/items/README.md`

En GitHub: abre la carpeta → **Add file → Upload files** → arrastra la imagen → **Commit changes** en `main`.

## Rutas y combate
Se mantienen las tres rutas y los encuentros provisionales. El equipo modifica las estadísticas en combate, incluidos golpes críticos, curación y escudos.


