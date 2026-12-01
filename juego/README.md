# 404: Sueño No Encontrado

Un juego incremental en el navegador sobre programar sin dormir. Tecleas para escribir código, aplastas bugs, tomas café, duermes cuando ya no puedes y te vas mudando de zona hasta subir tu código a La Nube (la de verdad).

Es un solo archivo, `index.html`, sin dependencias. Ábrelo en el navegador y listo.

## Cómo se juega

- **Teclea**: cualquier tecla escribe código y te da **líneas** (la moneda del juego). En celular usa el botón **TECLEAR**.
- **Energía**: cada tecla te cansa. Con poca energía tecleas más bugs. Cuando llegas a cero, ya no puedes escribir.
- **Café**: te devuelve energía, pero cada taza del día cuesta más. Con 4 o más cafés te tiemblan las manos y salen más bugs.
- **Dormir**: termina el día y recupera toda la energía. Mientras duermes, tus agentes trabajan con bono x1.5.
- **El dado de la mañana**: al despertar tiras un dado de 6 caras que decide cómo será tu día (pesadilla, buen desayuno, racha de inspiración...).
- **Bugs**: aparecen al teclear y por culpa de los agentes IA. Cada bug baja tu producción. Presiona **DEBUGUEAR** y escribe la palabra que aparece para aplastarlo. Si te equivocas, el bug te quita energía.
- **Commits**: cada archivo terminado te da un bono de líneas.

## Tienda

- **Agentes**: producen líneas solos (autocompletado, agentes IA junior y senior, enjambres, granjas de GPUs, data centers, computadora cuántica). El **bot revisor** aplasta bugs automáticamente.
- **Mejoras**: teclado mecánico, silla ergonómica, lentes anti luz azul, audífonos, cafetera, colchón, más RAM, monitores extra, linter, tests, ronda de inversión y más.
- **Zonas**: necesitas líneas y bugs aplastados para mudarte. Cada zona multiplica tu producción y desbloquea cosas nuevas.

| Zona | Multiplicador |
| --- | --- |
| Tu cuarto | x1 |
| Cafetería con WiFi | x1.5 |
| Coworking hipster | x2 |
| Startup en un garage | x3 |
| Rascacielos Tech | x5 |
| Tu propio Data Center | x8 |
| La Nube | x12 (final) |

La partida se guarda sola en el navegador (`localStorage`). El botón **BORRAR PARTIDA** empieza de cero.

## Para modificarlo

Todo está en `index.html`:

- Los datos del juego (zonas, agentes, mejoras, bugs, archivos de código, frases de Pato) están al inicio del `<script>`, en las constantes `ZONES`, `GENS`, `UPS`, `BUGS`, `FILES`, `QUIPS` y `DREAMS`.
- El balance está en la sección `FÓRMULAS` (`locPerKey`, `perSecond`, `maxEnergy`, `coffeeCost`, `bugChance`...).
- La escena en pixel art se dibuja con canvas en la sección `ESCENA EN PIXEL ART`; cada zona tiene su función en `BG`.
- Los sonidos se generan con WebAudio en la sección `SONIDO`, sin archivos de audio.

## Publicarlo gratis

Con GitHub Pages: en el repositorio ve a **Settings → Pages**, elige la rama y la carpeta raíz, y el juego quedará en `https://<tu-usuario>.github.io/<repo>/juego/`.
