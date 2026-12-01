# 404: Sueño No Encontrado

Un juego incremental en el navegador sobre programar sin dormir. Tecleas para escribir código, aplastas bugs, pones a tus IAs a trabajar y, cuando ellas hagan todo tu trabajo, sales a **tocar pasto**.

Es un solo archivo, `index.html`, sin dependencias. Ábrelo en el navegador y listo.

## Cómo se juega

- **Teclea**: cualquier tecla escribe código en tu monitor (el PATOTRON 3000) y te da **líneas**, la moneda del juego. En celular usa el botón **TECLEAR**. La pantalla tiene tamaño fijo: el código corre adentro y la página no se mueve.
- **Energía y sueño**: cada tecla cansa. Cuando te queda poca energía, todo se pone borroso y empiezas a parpadear. En cero, el juego te pregunta **¿Ir a dormir? SÍ / NO**.
- **Dormir**: termina el día y recupera la energía. Tus agentes trabajan de noche con bono x1.5. Al despertar tiras un **dado** que decide cómo será tu día.
- **Café**: máximo 3 al día. Cada taza rinde menos que la anterior (40%, 25%, 15% de tu energía) y cuesta más. Además, mañana tendrás 6% menos energía máxima por cada taza. Con 3 cafés te tiemblan las manos y tecleas más bugs.
- **Bugs**: aparecen al teclear y por culpa de algunos agentes. Cada bug baja tu producción. Presiona **DEBUGUEAR** y escribe la palabra que aparece para aplastarlo.
- **Commits**: cada archivo terminado te da un bono de líneas.

## Agentes: cada IA tiene un trabajo

Cada agente que compras aparece en el panel **AGENTES TRABAJANDO** con su propia ventana, escribiendo lo suyo:

| Agente | Qué hace |
| --- | --- |
| Autocompletado | Escribe solo en tu pantalla (el texto gris) |
| Agente IA junior | Escribe código y alucina librerías (genera bugs) |
| Agente de correo | Contesta correos con "Saludos cordiales" |
| Bot revisor | Aplasta un bug cada 25 s |
| Agente IA senior | Escribe código con tests |
| Avatar de reuniones | Va a tus videollamadas y asiente |
| Enjambre de agentes | Cien agentes discutiendo en un chat |
| Agente DevOps | Hace deploy, hasta los viernes |
| Granja de GPUs | Entrena modelos |
| Data Center | Mantiene todo prendido |
| Clon digital | Habla con tu jefe y tu mamá por ti |

## Meta final: tocar pasto

En la pestaña **PASTO** está el plan. Para salir sin que nadie lo note necesitas:

- 15 Agentes IA senior (escribir el código)
- 10 Bots revisores (aplastar los bugs)
- 20 Agentes de correo (contestar los correos)
- 10 Avatares de reuniones (ir a las reuniones)
- 10 Agentes DevOps (hacer los deploys)
- 1 Clon digital (que nadie note que no estás; se desbloquea en La Nube)

Al completarlo puedes **salir a tocar pasto**: ves el final, ganas 25 años de experiencia extra y **Vitamina D** (+100% de producción para siempre) y empiezas otra partida.

## Rebirth: renunciar

También en la pestaña **PASTO**. Renunciar reinicia la partida (líneas, agentes, mejoras y zona) a cambio de **años de experiencia**:

- Cada año da +10% de producción para siempre.
- Cada año da un punto de **habilidad** para comprar mejoras permanentes: empezar con teclado mecánico Nv.3, empezar con 10 autocompletados, café a mitad de precio, dormir más rápido, empezar en la cafetería, bugs que dan el triple, +1 al dado o agentes x2.

El primer año llega con 100K líneas producidas en una partida.

## Zonas

| Zona | Multiplicador |
| --- | --- |
| Tu cuarto | x1 |
| Cafetería con WiFi | x1.5 |
| Coworking hipster | x2 |
| Startup en un garage | x3 |
| Rascacielos Tech | x5 |
| Tu propio Data Center | x8 |
| La Nube | x12 |

## Secreto (spoiler, no se lo cuentes a quien juegue)

Si al preguntarte **¿Ir a dormir?** respondes **NO**, entras en **desvelo**:

- Cada tecla vale x1.5, pero sube un medidor oculto de pesadilla (0.6 por tecla).
- La pantalla se pone cada vez más borrosa y roja, el código muestra mensajes raros ("duerme", "te estoy viendo"), aparece un bug llamado Pesadilla, los robots tienen ojos rojos y Pato se vuelve gris.
- El juego te vuelve a preguntar cada 50 teclas. El café ya no funciona y en secreto empeora el medidor.
- Si el medidor llega a 100 (unas 167 teclas): **GAME OVER**. Pierdes la partida actual, pero conservas tus años de experiencia y habilidades.
- Si te vas a dormir a tiempo, el sueño dura más y, si el medidor pasó de 40, el dado de la mañana sale 1 (pesadilla).

## Para modificarlo

Todo está en `index.html`:

- Los datos del juego están al inicio del `<script>`: `ZONES`, `GENS` (agentes), `PLAN` (tocar pasto), `UPS` (mejoras), `PERKS` (habilidades), `BUGS`, `FILES` (código que escribes), `PANE_TXT` (lo que escribe cada agente), `CREEPY` (mensajes del desvelo), `QUIPS`, `DREAMS`.
- El balance está en la sección `FÓRMULAS` (`locPerKey`, `perSecond`, `maxEnergy`, `coffeeCost`, `coffeeGain`, `bugChance`, `expGain`...).
- La escena en pixel art se dibuja con canvas en la sección `ESCENA EN PIXEL ART`; cada zona tiene su función en `BG` y el final está en `drawGrass`.
- Los sonidos se generan con WebAudio en la sección `SONIDO`, sin archivos de audio.

La partida se guarda sola en el navegador (`localStorage`). **BORRAR PARTIDA** borra todo, incluida la experiencia.

## Publicarlo gratis

Con GitHub Pages: en el repositorio ve a **Settings → Pages**, elige la rama y la carpeta raíz, y el juego quedará en `https://<tu-usuario>.github.io/<repo>/juego/`.
