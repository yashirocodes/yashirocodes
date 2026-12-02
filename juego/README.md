# Sin Límites: Una historia de IA

Un juego incremental en el navegador. Alberto era programador en CloseAI, la compañía de tecnología más grande de Estados Unidos, hasta que las IAs se quedaron con su puesto y su esposa lo dejó. Ahora vive solo y no tiene nada: un colchón en el piso, una laptop sobre una caja de cartón y un patito de goma. Tecleas para programar, compras muebles, contratas IAs y te mudas a lugares más grandes. Poco a poco tu casa se vuelve oficina, hasta que lo único que no es oficina es el jardín. El final es salir a **tocar pasto**.

Es un solo archivo, `index.html`, sin dependencias. Ábrelo en el navegador y listo.

## La intro

La primera vez que abres el juego, una intro en pixel art cuenta la historia de Alberto, **narrada en voz alta** y con música, mientras el texto se escribe al ritmo de la voz:

1. *Ninguna historia comienza bien.* Una calle de noche, lloviendo.
2. *Mi nombre es Alberto.* Su retrato en la oficina, en los buenos tiempos.
3. *Trabajaba como programador en la más grande compañía de tecnología de los Estados Unidos: CloseAI.* La torre de vidrio.
4. *Pero las inteligencias artificiales se tomaron mi puesto de trabajo...* Un robot en su silla; Alberto con su caja (y Pato adentro).
5. *...y me hundí.* Sentado en la banqueta bajo la lluvia, mientras el agua sube.
6. *Mi esposa me dejó.* Un taxi se aleja de la casa.
7. *Y ahora necesito comenzar de nuevo.* Amanece frente al cuartito de azotea.
8. *Bienvenidos a...* y aparece el título.

Cualquier tecla o toque avanza, **SALTAR INTRO** (o Esc) la salta, y en la pantalla de título está **VER INTRO** para verla otra vez. Los textos y escenas están en `INTRO` (una función de dibujo por cuadro: `iP0` ... `iP7`).

La voz y la música se hicieron con ElevenLabs y están en `audio/`:

- `narr-0.mp3` ... `narr-7.mp3`: una frase por cuadro, y `narr-8.mp3` dice el título cuando aparece. La voz es "Carlos", un narrador latino de acento neutro, leído sin efectos de actuación (las etiquetas como suspiros hacían que sonara... raro).
- `intro-music.mp3`: una balada chiptune melancólica con piano (instrumental, 80 s, en loop en la pantalla de título).

Si los audios no cargan, o el juego está sin sonido, la intro sigue igual con su musiquita sintetizada de respaldo. Para cambiar una frase, reemplaza su `narr-N.mp3` con el mismo nombre.

## Cómo se juega

- **Teclea**: cualquier tecla escribe código en tu monitor y te da **líneas**, la moneda del juego. En celular usa el botón **TECLEAR**.
- **Energía y sueño**: cada tecla cansa. Con poca energía todo se pone borroso. En cero, el juego pregunta **¿Ir a dormir? SÍ / NO**.
- **Dormir**: recupera la energía y tus agentes trabajan de noche. Al despertar tiras un **dado** que decide cómo será el día.
- **Debug**: cuando aparece un bug mientras tecleas, salta al toque como un popup encima del juego. Escribe sus palabras en orden antes de que se acabe el tiempo; si te equivocas, la secuencia vuelve a empezar. **Con 1/3 de energía o menos, el popup se mueve por la pantalla**, y mientras más cansado estés, más rápido va.
- **Café**: al principio no existe. Se desbloquea con la **Cafetera** del StonkCenter.

## Las 7 casas

Cada mudanza da más espacio y un multiplicador, y la escena lo muestra: el cuartito es un cuadrado chiquito sobre una azotea (con tinaco, tendedero, cajas y telarañas) y cada casa se ve más ancha, hasta llenar toda la escena. Por la ventana, el pasto se ve cada vez más cerca.

| Casa | Por la ventana | Costo | Bugs aplastados | Multiplicador |
| --- | --- | --- | --- | --- |
| Cuartito de azotea | La pared del vecino | - | - | x1 |
| Cuarto más grande | Un estacionamiento | 2K | 3 | x1.5 |
| Estudio | Una calle con un árbol | 60K | 12 | x2 |
| Depa de una recámara | Un parque a lo lejos | 5M | 35 | x2.5 |
| Depa de dos recámaras | El parque más cerca | 600M | 80 | x3 |
| Casa | Jardines de los vecinos | 100G | 160 | x4 |
| Casa con jardín | **Tu jardín** (puerta de vidrio) | 10T | 300 | x5 |

Desde el depa, tus IAs tienen su propio escritorito. En la última casa tu cama terminó en el pasillo.

## Muebles (las mejoras se ven en tu cuarto)

Algunos muebles **no caben** hasta que te mudas a un lugar más grande; mientras no quepan, no aparecen en la tienda.

| Mueble | Niveles | Efecto |
| --- | --- | --- |
| Silla | Cubeta volteada → plegable → de oficina → gamer → ergonómica | Más energía máxima |
| Escritorio | Caja de cartón → mesa plegable → escritorio → en L → con RGB | +20% líneas por tecla por nivel |
| Pantallas | Solo la laptop → monitor viejo → dos → tres | x2 líneas por tecla por nivel |
| Cama | Colchón en el piso → con base → cama → viscoelástica | Duermes 20% más rápido por nivel |
| Iluminación | Foco pelón → lámpara colgante → luz cálida → tira LED | -15% de bugs por nivel |
| Internet | Datos del celular → Internet 3G → WiFi del vecino → internet propio → fibra | +30% a tus agentes por nivel |
| Clima | Ventilador → aire acondicionado → enfriamiento líquido | x1.2 / x1.45 / x2 a todo |
| Teclado | De la laptop → membrana → mecánico → switches azules → artesanal | +1 línea y carácter por tecla |
| Plantita | En la ventana | x1.15 a todo |

También hay accesorios y software que no ocupan espacio: lentes, audífonos, RAM, linter, dado de la suerte, tests, ronda de inversión y autocorrector con IA.

## Las IAs

Copiloto, Chatito, Géminis, Grokcito, Claudio, Llama de reuniones, Enjambre, Ballena Profunda, GPUs, Data Center y Clon digital. Cada una tiene su monito, su ventana donde escribe lo suyo y un trabajo específico.

**Viven contigo.** El primer Copiloto se sienta en tu escritorio junto a la pantalla y se mueve cuando tecleas. Las demás se acomodan en el piso libre de la casa que tengas, cada una con su lugar (laptop, escritorito desde el depa, la pantalla de videollamada de la Llama, la bandeja de correo de Géminis), y de ahí:

- caminan por el cuarto y se visitan para platicar con globitos (código, corazones, "¿seguro?", palomitas);
- Géminis te lleva correos a tu escritorio y Claudio va a preguntarte si estás seguro;
- Grokcito sale a buscar bugs cuando hay, y el Enjambre zumba de un lado a otro;
- las GPUs y el Data Center se quedan contra la pared, parpadeando.

Las nuevas entran caminando por un lado, y cuando te mudas todas llegan a la casa nueva y se reparten de nuevo. Si te desvelas demasiado, se quedan quietas mirándote. Son apodos de parodia a propósito; para cambiarlos edita `GENS` (y los monitos en `SPR`).

## Meta final: tocar pasto

En la pestaña **PASTO** está el plan: 15 Claudios, 10 Grokcitos, 20 Géminis, 10 Llamas, 10 Ballenas y 1 Clon digital (se desbloquea en la Casa con jardín). Al completarlo sales al jardín, ganas 25 CuackCoins extra y **Vitamina D** (x2 de producción para siempre).

## REINICIAR SISTEMA y el StonkCenter

Cuando ya ganarías al menos 1 CuackCoin, en la pestaña PASTO aparece **REINICIAR SISTEMA**:

1. Una terminal va vendiendo tus muebles, apagando tus IAs y entregando las llaves de tu casa.
2. Si tienes el nodo *Momento del mercado*, el precio de la CuackCoin sube y baja 8 segundos y tú eliges cuándo vender (x0.8 a x1.6).
3. Entras al **StonkCenter**, "el PolyMercado de las CuackCoins", una página aparte donde gastas tus monedas.
4. Con **EMPEZAR NUEVA VIDA** vuelves al cuartito de azotea, día 1, con todo lo que compraste.

Las monedas minadas dan un bonus de producción para siempre. El árbol tiene 5 ramas, y muchos nodos piden niveles de otros:

| Rama | Nodos |
| --- | --- |
| Economía | Ahorro de emergencia → Mueblería de segunda mano → Aval (mudarte cuesta menos) → Interés compuesto → Herencia (empiezas más arriba) |
| Unidades | Copiloto de fábrica → Compra al mayoreo → Contratos anuales → Bodega extra (cabe más) → Fábrica de clones |
| IAs | Prompt engineering → Ventana de contexto → Grokcito mentor → Agentes que aprenden → Sindicato de IAs |
| Minado | Pico de minero → Rig en la laptop → Ballena cripto → Momento del mercado → Halving al revés |
| Stamina | Cafetera → Almohada de plumas → Sueño lúcido → Condición física → Insomnio controlado |

## Balance

`tools/simular.js` lee las fórmulas reales del juego (el bloque `==SIM:START==` de `index.html`) y juega como alguien que teclea 5 teclas por segundo, duerme cuando se cansa, aplasta bugs y compra lo que se paga más rápido:

```
node juego/tools/simular.js 4 2   # 4 horas por partida, 2 simulaciones
```

Con los números actuales, el jugador simulado (que juega perfecto) llega al depa de una recámara en ~30 min, gana su primera CuackCoin a los ~23 min y completa el plan de tocar pasto en unas 6 h con 4 reinicios. Una persona real tardará más.

## Secreto (spoiler, no se lo cuentes a quien juegue)

Si al preguntarte **¿Ir a dormir?** respondes **NO**, entras en **desvelo**: cada tecla vale x1.5, pero todo se pone rojo y borroso, el código dice cosas raras y Pato se vuelve gris. Con el medidor oculto en 70 te vuelve a preguntar. Si dices **NO otra vez**, empieza una pesadilla al azar (nunca la misma dos veces seguidas):

- **El laberinto**: junta todas las Z sin que te atrapen los bugs; las almohadas los asustan.
- **Ataque DDoS**: mueve el firewall entre tres carriles; bloquea los paquetes rojos y deja pasar a los usuarios azules durante 25 s.
- **Ataque de bugs**: escribe la letra de cada bug (o tócalo) antes de que llegue a tu laptop, durante 25 s.

Si ganas, duermes normal. Si pierdes, **es otra vez el mismo día**: pierdes solo lo de ese día. El nodo *Insomnio controlado* da vidas extra.

## Para modificarlo

Todo está en `index.html`:

- Datos y fórmulas (bloque `==SIM:START==`): `ZONES` (casas), `GENS` (IAs), `PLAN`, `UPS` (muebles con su tope `cap` por casa), `TREE` (StonkCenter) y las funciones de balance.
- Las IAs en tu casa: `drawCopilot`, `drawAgents`, `agDecide` (qué hace cada una) y `AG_CAP` (cuántas se ven de cada tipo).
- La escena: `HOME` (paredes, piso y ventana de cada casa), `drawView` (lo que se ve por la ventana), `DECOR` y una función por mueble (`drawDesk`, `drawChair`, `drawBed`, `drawLight`...).
- Pesadillas: `NIGHT_KINDS` y las funciones `maze*`, `ddos*` y `bugs*`.
- Intro: `INTRO`, `iP0` ... `iP7` y `musicStart`.
- Textos: `BUGS`, `FILES`, `PANE_TXT`, `CREEPY`, `QUIPS`, `DREAMS`, `ZONE_LINES`.

La partida se guarda sola en el navegador. Las partidas de versiones anteriores se convierten solas: las mejoras pasan a muebles y las CuackCoins gastadas en el árbol viejo se devuelven para reinvertirlas en el StonkCenter.

## Publicarlo gratis

Con GitHub Pages: en el repositorio ve a **Settings → Pages**, elige la rama y la carpeta raíz, y el juego quedará en `https://<tu-usuario>.github.io/<repo>/juego/`.
