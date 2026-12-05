---
name: diseno-motion
description: Sistema de diseño y reglas de motion graphics para que los videos se vean profesionales — tipografía mixta, paleta, jerarquía, burbujas, imágenes y clips de referencia, zonas seguras y animación. Úsala al decidir cómo se ve cualquier pantalla, al cambiar la marca o al crear un componente visual nuevo.
---

# Diseño y motion profesional

Los tokens viven en `studio/src/theme.ts` (colores, fuentes, radios, zonas seguras). Cambiar ahí = cambiar la marca en todos los videos. Las fuentes son locales (`@fontsource`, cargadas en `studio/src/fonts.ts`); para añadir una: `npm i -E @fontsource/<fuente>` en `studio/`, importarla en `fonts.ts` y añadirla a `toLoad`.

## Tipografía mixta (el "look" editorial)
En `title` el texto acepta marcado:
- `*palabra*` → **Bebas Neue** gigante en color acento (la palabra clave, 1 por línea).
- `_palabra_` → **Playfair Display** itálica (matiz, emoción, contraste elegante).
- `~palabra~` → **Permanent Marker** con subrayado animado (lo "humano", la sorpresa).
- `[palabra]` → píldora de color (etiqueta, categoría).
- `|` → salto de línea.
Reglas: máximo 2 estilos especiales por titular; la base (Montserrat 800) carga el resto. Cifras con `stat` (Bebas) y datos técnicos en Space Grotesk.

## Jerarquía y composición (1080×1920)
- Zonas seguras: arriba 220 px, abajo 420 px, derecha 160 px (la UI de la app tapa eso). Revisa con `--safe`.
- Tamaños: titular 90–120, burbuja 38–48, subtítulos 70–80, créditos 22+.
- Un foco por pantalla: si hay imagen/clip grande, el texto va arriba (y≈20–28) o abajo (y≈70), nunca encima del sujeto.
- Subtítulos a y≈64–70. No pongas `lowerThird` y subtítulos al mismo tiempo en la misma franja.
- Ligeras rotaciones (−4° a 4°) en tarjetas y burbujas dan energía; nunca todo recto ni todo torcido.
- Contraste: texto blanco sobre fondo oscuro/dim; sobre video claro usa `box: true` en title o `background.dim` 0.25–0.4.

## Burbujas
- `light` = diálogo/pregunta, `accent` = dato clave, `pop` = alerta/error, `dark` = nota sobre video, `primary` = marca.
- `tail` apunta hacia quien "habla" (izquierda/derecha) o hacia la imagen (bottom). `title` pequeño arriba para "Truco 1", "Dato", "Ojo".
- Alterna lados para crear conversación; nunca más de 2 burbujas en pantalla.

## Imágenes y clips de referencia
- `frame`: `card` (evidencia, capturas), `polaroid` (personal, histórico — el caption va en letra a mano), `circle` (personas), `phone` (clips de redes/apps), `none` (recortes PNG).
- Siempre `credit` si no es material propio. Ken Burns sutil (`zoom` 1.05–1.15).
- Clips de referencia en silencio (`volume: 0`) salvo que el audio sea el punto.

## Animación
- Entradas con resorte (`pop`) 8–15 frames; salidas más rápidas (8 frames). Escalonar palabras 2–4 frames.
- Movimiento continuo suave (flotación, Ken Burns, blobs del fondo) para que nada quede muerto.
- Ritmo: sincroniza entradas con golpes de la música o con la palabra en la voz.
- Menos es más: un efecto protagonista por escena.

## Paletas alternativas (ejemplo para `background.colors`)
- Educativo calmado: `["#2EC4B6", "#6C5CE7", "#1B1D33"]`
- Energía: `["#FF5D8F", "#FFD23F", "#6C5CE7"]`
- Serio/corporativo: `["#1B1D33", "#3A4A7A", "#2EC4B6"]`

## Temas disponibles (`"theme"` en spec.json)
- `agora` (por defecto): violeta/amarillo/rosa, Bebas + Montserrat, burbujas redondeadas, energía alta.
- `vitrina`: estilo de reels de marca/tienda en Instagram (referencias del usuario). Colores muestreados:
  periwinkle `#7B93D0` (caja de selección), azul tirador `#476CE0`, óxido `#923D07`, mantequilla `#F7F698`,
  crema `#FCFDCB`, blanco roto `#F2F1EC`, azul noche `#04164B`. Tipografías: **Inter Tight** 800 con tracking
  muy apretado (−0.045em) para titulares, **Poppins** 400 para la segunda línea ligera y Poppins 800 para títulos
  redondeados. Esquinas casi rectas, sombra de texto suave, entradas con escala+desenfoque (estilo Instagram Edits).

### Capas editoriales (pensadas para `vitrina`, funcionan con cualquier tema)
- `hero` — palabra gigante + segunda línea ligera alineada a la derecha:
  `{"type":"hero","big":"Nueva","small":"colección","size":250,"y":56}`.
  Variante redondeada con destellos: `{"font":"rounded","stars":true,"big":"Ven a|vernos","sub":"(este fin de semana)"}` (`|` = salto de línea).
- `select` — efecto "texto seleccionado": lo que va entre `[corchetes]` se resalta con caja periwinkle, tiradores y cursor:
  `{"type":"select","lines":["Precios","[increíbles]"],"size":150,"delay":0.5}`.
- `stack` — barras apiladas de color que entran con barrido (1.ª periwinkle+crema, 2.ª óxido+mantequilla por defecto):
  `{"type":"stack","bars":[{"text":"Diciembre"},{"text":"Regalos para todos"}],"size":110}`; cada barra acepta `bg`/`color`.
- Subtítulos `"style":"clean"`: blancos sin contorno, la palabra que suena pasa a negrita (como "la seguridad **financiera**").
- Burbuja `"variant":"cream"` para notas suaves.
Reglas del look vitrina: texto centrado sobre el pecho/torso del sujeto (y≈50–64 %), máximo 2 líneas, nunca sobre la cara;
una sola caja de color por pantalla salvo en `stack`; cifras y ofertas en `stack`, emociones en `hero` redondeado.

### Crear un tema nuevo desde referencias
1. Muestrea colores de las capturas con ImageMagick (`convert img -crop WxH+X+Y +repage -colors 3 -format %c histogram:info:-`), escalando las coordenadas al tamaño real de la imagen.
2. Busca la tipografía gratuita equivalente en `@fontsource` (`npm i -E @fontsource/<fuente>`), impórtala en `fonts.ts`.
3. Copia un tema en `studio/src/theme.ts`, ajusta `colors`, `fonts`, `weights`, `tracking`, `radius`, `textShadow` y regístralo en `themes` y en `types.ts`.
4. Haz un `videos/<tema>-demo/spec.json` y revisa fotogramas antes de entregar.

## Clips de referencia animados (`anim`)
Cuando no hay metraje real, usa ilustraciones vectoriales en movimiento dentro de una tarjeta tipo video
(etiqueta ▶, barra de reproducción, entrada con resorte). Escenas en `studio/src/components/AnimClip.tsx`:
`urna` (voto que cae y suma), `voces` (personas con burbujas que "escriben"), `derechos` (escudo + check que se dibuja),
`balanza` (balanza que oscila y se equilibra), `comunidad` (multitud que aparece en ola y salta).
`{"type":"anim","scene":"urna","label":"Votar","x":50,"y":32,"w":60,"rotate":-2}` — `frame`: `card` | `phone` | `none`.
Composición: clip arriba (y≈30), texto debajo (y≈65), burbuja solapando el borde inferior de la tarjeta (y≈50).
Para un tema nuevo, añade una escena como componente SVG (viewBox 1000×1000, colores de `theme.colors`, animación en función de `f`) y regístrala en `scenes`.

## Estilo "contraste" (carrusel → reel, tierno con conciencia)
Capas `contraste` y `fotograma` (`studio/src/components/Contraste.tsx`). Ejemplo: `videos/glow-up-afganistan`.
- Preparación (ImageMagick): de cada imagen 1080×1350 del carrusel se sacan `NN-arriba.jpg` (mitad superior extendida por el borde a 1080×860) y `NN-fondo.jpg` (mitad inferior a 1080×1060, blur 0x38 y oscurecida, para borrar el texto original). Portada, cierre y fuentes → `NN-vertical.jpg` 1080×1920. Originales en `fotogramas/`.
- `contraste`: `arriba`, `fondo`, `texto` (`**negrita**`, `_itálica_`), `meta` (lugar · fecha / tipo de norma), `revela` (s, por defecto 1.1). El dato se reescribe en Source Serif 4 blanco, palabra por palabra; costura con línea rosada y destello.
- Texto de arriba: `python3 scripts/carrusel_limpiar.py videos/<slug> 02 03 …` borra el texto horneado (ajuste del degradado) y deja el panel limpio; la pregunta se reescribe con `pregunta` (`|` = salto, `_palabra_` = itálica rosada con resaltador animado) y `tono` (`amarillo`/`rosa`). Se centra con `preguntaY` (≈505, entre el logo y el borde). El dato blanco se centra en el panel oscuro.
- Portada y cierre 4:5 (foto + texto): `python3 scripts/carrusel_vertical.py fotogramas/01.jpg 01-vertical.jpg --foto 850 --escala 1.6 --texto 850:1290 --y 1260 [--claro]`. Amplía la foto a casi todo el alto, la funde con el color del fondo y baja el bloque de texto (separado del fondo original) para que no queden vacíos abajo.
- Duración por pantalla ≈ 4.3 s + 0.05 s por palabra. Copiar los datos tal como vienen en el carrusel y conservar la diapositiva de fuentes y los créditos de fotos.
