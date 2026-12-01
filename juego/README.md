# 404: Sueño No Encontrado

Un juego incremental en el navegador sobre programar sin dormir. Tecleas para escribir código, aplastas bugs, pones a tus IAs a trabajar, minas **CuackCoins** al renunciar y, cuando las IAs hagan todo tu trabajo, sales a **tocar pasto**.

Es un solo archivo, `index.html`, sin dependencias. Ábrelo en el navegador y listo.

## Cómo se juega

- **Teclea**: cualquier tecla escribe código en tu monitor (el PATOTRON 3000) y te da **líneas**, la moneda del juego. En celular usa el botón **TECLEAR**. La pantalla tiene tamaño fijo: el código corre adentro y la página no se mueve.
- **Energía y sueño**: cada tecla cansa. Con poca energía todo se pone borroso y parpadeas. En cero, el juego te pregunta **¿Ir a dormir? SÍ / NO**.
- **Dormir**: termina el día y recupera la energía. Tus agentes trabajan de noche (x1.25). Al despertar tiras un **dado** que decide cómo será tu día.
- **Bugs y debug**: cada bug baja tu producción. Cuando aparece uno mientras tecleas, **el debug salta solo** (con 8 s de respiro entre encuentros):
  - Escribe una **secuencia de palabras en orden** (2 al principio, 3 desde el Coworking, 4 desde el Rascacielos). El espacio no cuenta.
  - **Si te equivocas, la secuencia vuelve a empezar** y pierdes 3 de energía.
  - Hay **tiempo límite**: si se acaba, el bug se esconde, pierdes 8 de energía y puedes reintentar. En celular tienes 60% más de tiempo.
  - Mientras más rápido lo aplastes, más líneas te da (hasta x1.5). El primer segundo es de "¿LISTO?" para que las teclas que venías pulsando no cuenten.
  - Los bugs que aparecen mientras no tecleas esperan en **DEBUGUEAR**.
- **Café**: al principio **no existe**. Se desbloquea en el árbol (nodo Cafetera). Cada taza rinde menos que la anterior, sube de precio y te quita 6% de energía máxima al día siguiente.

## Las IAs (cada una con su monito y su trabajo)

| Agente | Guiño a | Qué hace |
| --- | --- | --- |
| Copiloto | un copiloto de código | Autocompleta en tu pantalla (texto gris) |
| Chatito | un chatbot que dice "¡claro que sí!" | Escribe rápido e inventa librerías (genera bugs) |
| Géminis | unos gemelos | Contestan correos, cada uno en dos versiones |
| Grokcito | una IA sarcástica | Revisa tu código con lentes oscuros y aplasta bugs |
| Claudio | una IA muy educada | Escribe código con tests y pregunta si estás seguro |
| Llama de reuniones | una llama | Va a tus videollamadas y asiente |
| Enjambre | muchos agentes juntos | Cien mini agentes en un chat grupal |
| Ballena Profunda | una ballena | Hace deploy desde las profundidades |
| Granja de GPUs, Data Center | hardware | Producen mucho y calientan el barrio |
| Clon digital | tú | Habla con tu jefe y con tu mamá por ti |

Los nombres son apodos de parodia a propósito (no los nombres ni logos reales). Para cambiarlos edita `GENS` en `index.html`; los monitos están en `SPR`.

## Meta final: tocar pasto

En la pestaña **PASTO** está el plan. Necesitas 15 Claudios, 10 Grokcitos, 20 Géminis, 10 Llamas, 10 Ballenas y 1 Clon digital (se desbloquea en La Nube). Al completarlo sales a tocar pasto: ganas 25 CuackCoins extra y **Vitamina D** (x2 de producción para siempre) y empiezas otra partida.

## Rebirth y CuackCoins

**Renunciar** (pestaña PASTO) reinicia líneas, agentes, mejoras y zona, y te paga en **CuackCoins** según las líneas de esa partida (la primera llega con 5M líneas). Las monedas minadas suben tu producción para siempre (las primeras valen más) y se gastan en el **árbol de desbloqueos**:

| Rama | Nodos (cada uno pide el anterior a cierto nivel) |
| --- | --- |
| Café | Cafetera (desbloquea el café, +1 taza por nivel) → Barista robot (pide Cafetera Nv.2) → Espresso doble → Café de especialidad |
| Descanso | Almohada de plumas → Sueño lúcido (pide Almohada Nv.2) → Cortinas blackout → Despertador amable |
| Código | Memoria muscular → Snippets → Ojo de debugger (pide Snippets Nv.2) → Flow state (pide Ojo y Memoria Nv.3) |
| IAs | Copiloto de fábrica → Contactos → Prompt engineering → Sindicato de IAs (pide Prompt Nv.3) |

## Zonas

| Zona | Costo | Bugs aplastados | Multiplicador |
| --- | --- | --- | --- |
| Tu cuarto | - | - | x1 |
| Cafetería con WiFi | 2K | 3 | x1.5 |
| Coworking hipster | 60K | 12 | x2 |
| Startup en un garage | 3M | 35 | x2.5 |
| Rascacielos Tech | 300M | 80 | x3 |
| Tu propio Data Center | 50G | 160 | x4 |
| La Nube | 10T | 300 | x5 |

## Balance

`tools/simular.js` lee las fórmulas reales del juego (el bloque `==SIM:START==` de `index.html`) y juega como una persona que teclea 5 teclas por segundo, duerme cuando se cansa, aplasta bugs y compra lo que se paga más rápido:

```
node juego/tools/simular.js 4 2   # 4 horas por partida, 2 simulaciones
```

Con los números actuales, el jugador simulado (que juega perfecto y tarda ~9 s por bug) llega a la zona 4 en ~40 min y a la 6 en ~4 h en su primera partida, y gana su primera CuackCoin a los ~30 min. Con rebirths, completa el plan de tocar pasto en unas 8 h. Una persona real tardará más.

## Secreto (spoiler, no se lo cuentes a quien juegue)

Si al preguntarte **¿Ir a dormir?** respondes **NO**, entras en **desvelo**:

- Cada tecla vale x1.5, pero sube un medidor oculto de pesadilla (+1 por tecla y +0.8 por segundo aunque no teclees).
- La pantalla se pone borrosa y roja, el código dice "duerme" o "te estoy viendo", los agentes tienen ojos rojos, Pato se vuelve gris y aparece un pato gigante en la ventana.
- Con el medidor en 70 te vuelve a preguntar. Si dices **NO otra vez**, se abre el **laberinto de la pesadilla**: junta todas las Z sin que te atrapen los bugs (tienes 2 vidas; las almohadas los asustan).
  - **Si ganas**: por fin duermes, normal.
  - **Si pierdes**: despiertas y **es otra vez el mismo día**, como si no hubiera pasado nada. Pierdes solo lo de ese día; las CuackCoins y el árbol se quedan.
- Si dices SÍ en la segunda pregunta, duermes con pesadillas y el dado de la mañana sale 1.

## Para modificarlo

Todo está en `index.html`:

- Datos y fórmulas (bloque `==SIM:START==`): `ZONES`, `GENS`, `PLAN`, `UPS`, `TREE`, y las funciones `locPerKey`, `perSecond`, `maxEnergy`, `coffeeCost`, `coinGain`, `coinBonus`...
- Textos: `BUGS`, `FILES` (código que escribes), `PANE_TXT` (lo que escribe cada IA), `CREEPY`, `QUIPS`, `DREAMS`.
- Monitos de las IAs: `SPR` (mapas de 10x12 pixeles). El laberinto: `MAZE`.
- La escena se dibuja con canvas (`BG` por zona, `drawGrass` para el final). Los sonidos son WebAudio (`SFX`).

La partida se guarda sola en el navegador (`localStorage`). **BORRAR PARTIDA** borra todo, incluido el árbol.

## Publicarlo gratis

Con GitHub Pages: en el repositorio ve a **Settings → Pages**, elige la rama y la carpeta raíz, y el juego quedará en `https://<tu-usuario>.github.io/<repo>/juego/`.
