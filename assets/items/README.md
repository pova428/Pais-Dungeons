# Ilustraciones de objetos

La carpeta está preparada para que añadas tus imágenes sin cambiar el código del juego.

## Cómo añadir una imagen

1. Busca el objeto en `src/data/equipment.js` y copia su `id`.
2. Guarda o sube la imagen aquí con ese nombre y extensión PNG.
3. Ejemplo: el objeto con `id:"copper-ring"` usa `assets/items/copper-ring.png`.

La ruta y el nombre deben coincidir exactamente, incluidas las letras y guiones. Se recomienda PNG transparente de 256 × 256 px. Al añadir un archivo, se mostrará automáticamente en la colección, la tienda y la recompensa del Gachapón. Si todavía no hay imagen, el objeto aparece solo con su nombre y sus datos.

La interfaz conserva sus nombres, rareza, descripción, tipo y ventajas en `src/data/equipment.js`.
