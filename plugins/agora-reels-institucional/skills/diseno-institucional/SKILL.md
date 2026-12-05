---
name: diseno-institucional
description: Sistema de diseño sobrio para reels serios — páginas de noticias, explicativos, instituciones, escuelas corporativas y formación interna. Temas "noticias" y "corporativo", fondos studio/paper y capas newsbar, headline, ticker, quote, chart, article, timeline, lesson, steps, compare, quiz y callout. Úsala cuando el video deba verse informativo, institucional o corporativo en lugar de "social/divertido".
---

# Diseño institucional (noticias y corporativo)

Requiere el motor del repositorio Ágora Video (`studio/`, `scripts/`), que incluye el plugin `agora-video-base`.
Este paquete **no modifica** los temas sociales (`agora`, `vitrina`): solo añade temas y capas.

## Temas
| | `noticias` | `corporativo` |
|---|---|---|
| Uso | Medios, explicativos, verificación, institucional | Escuela corporativa, onboarding, microlearning |
| Fondo recomendado | `{"type":"studio"}` (marino, retícula, barrido de luz) | `{"type":"paper"}` (claro, retícula, formas suaves) |
| Colores | marino `#0A1A33`, azul `#123A73`, rojo `#D7263D`, oro `#F2C14E`, papel `#F4F1EA` | tinta `#14213D`, azul `#1F5EFF`, turquesa `#00A3A3`, ámbar `#FFB020`, rojo `#E5484D` |
| Tipografía | Source Serif 4 (titulares) · IBM Plex Sans Condensed (rótulos) · IBM Plex Sans (texto) · IBM Plex Mono (cifras) | Plus Jakarta Sans (todo) · IBM Plex Mono (cifras) |
| Esquinas | rectas (0–4 px) | suaves (8–26 px) |
| Tinta | blanca sobre oscuro | **oscura sobre claro** |

Para un cliente: copia `corporativo` o `noticias` en `studio/src/theme.ts`, cambia `name` y colores de su manual de marca, regístralo en `themes` y en `types.ts`.

## Capas (tiempos en segundos; `y` = centro vertical en %)
- `headline` — antetítulo con filete + titular serif línea a línea: `{"type":"headline","kicker":"Explicado","text":"¿Cómo saber si|una noticia|es falsa?","size":104,"y":34}`
- `newsbar` — rótulo de noticiero: `{"type":"newsbar","tag":"Última hora","live":true,"title":"…","sub":"Fuente · fecha","y":60}` (`color` de la etiqueta: `pop` rojo por defecto, `primary` para secciones)
- `ticker` — cintillo de noticiero (filete dorado, etiqueta roja con corte diagonal y punto "en vivo", titulares en mayúsculas separados por cuadros, recuadro fijo a la derecha): `{"type":"ticker","label":"Ágora","right":"940 AM","items":["…","…"],"y":79.5}`. Úsalo para la información del programa; `live:false` quita el punto.
- `quote` — cita textual: `{"type":"quote","text":"…","author":"…","role":"…","source":"…"}`
- `chart` — barras horizontales con fuente: `{"type":"chart","title":"…","items":[{"label":"A","value":40}],"unit":"%","highlight":0,"source":"DANE, 2025"}`. Sin `source` muestra un aviso rojo: no lo entregues así.
- `article` — tarjeta de nota/artículo de referencia con resaltado del titular (y foto opcional `src`).
- `timeline` — hitos con fecha: `{"type":"timeline","title":"…","items":[{"date":"1991","text":"…"}]}`
- `lesson` — cabecera de lección: `{"type":"lesson","module":"Módulo 1","lesson":"Lección 2","title":"Cómo dar|feedback útil","current":2,"total":4}`
- `steps` — proceso numerado: `{"type":"steps","title":"Modelo en 3 pasos","items":["…","…","…"]}`
- `compare` — dos columnas ✓/✕: `{"type":"compare","left":{"title":"Así sí","items":[…]},"right":{"title":"Así no","items":[…]}}`
- `quiz` — pregunta con cuenta regresiva y revelación: `{"type":"quiz","question":"…","options":["…","…","…"],"answer":1,"revealAt":3.2,"explain":"…"}` (`revealAt` relativo al inicio de la capa)
- `callout` — idea clave / advertencia: `{"type":"callout","label":"Idea clave","icon":"💡","title":"…","text":"…","color":"primary"}`
También sirven `image`, `clip`, `lowerThird` y `stat` del motor base. Ejemplos completos: `videos/noticias-demo/spec.json`, `videos/corporativo-demo/spec.json`.

## Reglas de estilo (lo que lo hace verse "serio")
- Un bloque de información por pantalla; nada de rotaciones (salvo `article`, −1.5°), ni rebotes exagerados, ni burbujas de cómic.
- Emojis: ninguno en `noticias`; máximo uno en `corporativo` (íconos de `callout`).
- Un solo color de acento por pantalla. Rojo solo para "última hora", errores o el dato destacado.
- Texto mínimo 32 px; titulares 90–110 px; cifras en monoespaciada.
- Ritmo más pausado que en social: 3–5 s por pantalla, transiciones por desvanecimiento/barrido.
- Subtítulos: `"style":"box"` (noticias y corporativo) o `"minimal"`; nunca `karaoke`.
- Barra de progreso: útil en formación (`"progressBar":"primary"`), opcional en noticias.
- Fuente y fecha visibles siempre que haya datos, citas o capturas de terceros.

## Logos oficiales (manera sobria)
- Guarda cada marca en `videos/marcas/<marca>/`: `original.png` intacto + variantes. Prepara variantes sin alterar la forma:
  logo negro sobre blanco → máscara por luminancia (`-colorspace gray -negate` + `CopyOpacity`) para `blanco.png`/`negro.png`;
  logo de un color → `-fill <color> -colorize 100` (conserva la transparencia). Logos multicolor **no se recolorean**: van sobre placa clara.
- Marca de agua del programa: `{"type":"logo","src":"marcas/<marca>/blanco.png","x":6.5,"y":14.5,"w":25,"align":"left","opacity":0.92}` durante todo el video (no tapes titulares; deja ≥ 40 px con el antetítulo).
- Cierre: logo del programa grande alineado a la izquierda (`w` ≤ 72) + `headline` breve + bloque `logos`:
  `{"type":"logos","label":"Organizan","items":[{"src":"marcas/a/color.png","h":200},{"src":"marcas/b/azul.png","h":74}],"note":"…"}`.
  Ajusta `h` de cada logo para que tengan el mismo peso visual (los logos finos o cuadrados necesitan más altura).
- Pide siempre los logos oficiales en PNG transparente y pregunta el rol de cada entidad (organiza, apoya, produce).
- **Regla del usuario: un solo logo del programa por pantalla** (la marca de agua). Nada de logos repetidos.
  Única excepción: el cierre, con el logo del programa grande + el bloque de productores (sin marca de agua).
- La información del programa va en el `ticker` (no la repitas en un pie). Puede bajar hasta y≈80.
- Espacio libre entre el contenido y el ticker → **burbujas de ideas principales** (`ideas`): se muestran como una conversación
  (mensajes alternados izquierda/derecha, con indicador "escribiendo…" antes de cada uno), sobrias y de valor pedagógico:
  `{"type":"ideas","label":"Señales de alerta","items":["Mensajes con prisa o miedo","Sin autor ni fecha","Datos sin fuente"],"y":71}`
  2–3 ideas cortas (≤ 5 palabras) por pantalla, que amplíen la idea de esa pantalla sin repetirla; entran ~1 s después del bloque principal.
- La capa `footer` (pie de solo texto, y≈88) existe, pero úsala solo si la información no está ya en el ticker.
- **Equilibrio vertical** (pedido del usuario): cada pantalla reparte su contenido de forma pareja entre la marca de agua (y≈15 %)
  y el ticker (y≈79 %), sin huecos grandes ni bloques amontonados. Orden típico: bloque principal (y≈28–35) → rótulo/comparación
  (y≈50–55) → conversación de ideas (y≈70). Revisa fotogramas al FINAL de cada pantalla (todo visible) antes del render.
  `article` acepta `scale` (1.1–1.2) para que la tarjeta pese lo suficiente.
