---
name: marca-beautyech
description: Producir reels de la marca Beautyech y el reto Glow Skin (Glow Up Club, productos Nu Skin) con tono casual, cálido y "nice" — tema visual "beautyech", paleta Porcelain/Midnight Plum, tipografía Cormorant Garamond + Manrope, logos con transparencia, firma "cami" y créditos. Úsala cuando el video sea de Beautyech, Glow Skin, autocuidado o cualquier pieza de la carpeta AUDIOVISUAL/BEAUTYECH. Se combina con editar-video, guion-video, subtitulos y qa-video; no sustituye a diseno-motion ni a diseno-institucional.
---

# Marca Beautyech × Glow Skin

Paquete **aditivo**: usa `"theme": "beautyech"` (letras serif elegantes) o `"theme": "beautyech-pop"` (letras gruesas Inter Tight/Poppins, alegres, con estrellas; es el que pidió la usuaria para reels). No toca los temas `agora`, `vitrina`, `noticias`, `corporativo`.
Flujo general: skill `editar-video`. Esta skill solo decide **cómo se ve y se siente** una pieza de la marca.
Ejemplo vivo: `videos/beautyech-demo/spec.json`.

## Dirección creativa (casual, nice)
- Tono: amiga que te acompaña, no vendedora. Frases cortas, segunda persona ("tu piel, tu ritual"), calidez sin exclamaciones en exceso. Español neutro-colombiano.
- Ritmo suave: cambio visual cada 2–3 s, entradas con resorte lento, sin flashes ni glitch. Un foco por pantalla.
- Mucho aire: fondo Porcelain, texto centrado o alineado a un margen común. Redonda y cursiva comparten margen.
- Lo humano manda: si hay A-roll de Cami o de las participantes, la marca acompaña, no tapa.
- Estructura sugerida (15–30 s): gancho (frase principal con énfasis en cursiva) → idea/ritual (1–3 pasos con `list` o `steps`) → prueba social del reto (con foto real) → CTA + firma.
- Valores del reto (de la lámina "Propósito del Reto"): **Autocuidado, Disciplina, Comunidad, Confianza**. Propósito: "Nos unimos para potenciar nuestra mejor versión a través de un ritual diario." Eslogan Glow Skin: "Tu piel. Tu ritual. Tu mejor versión."
- No inventes resultados, testimonios, precios ni claims de producto/salud. Cifras o antes/después solo con material y permiso del usuario; si es placeholder, rotular "dato de ejemplo".

## Tipografía (lienzo 1080×1920)
| Elemento | Familia | Tamaño / interlineado |
|---|---|---|
| Frase principal | Cormorant Garamond Medium 500 (redonda) | 80 / 84 |
| Énfasis | Cormorant Garamond Medium Italic 500, **una línea breve** | 80 / 84 |
| Subtítulos | Manrope Medium 500 | 46 / 58 |
| Nombre del reto y crédito | Manrope Semibold 600 | 36 / 46 |
En `title`: `_palabra_` = cursiva de énfasis (usa `size: 80`; el tema ya fija peso 500). No uses `*…*` (Bebas) ni `~…~` (marcador): no son de la marca. Respeta la ortografía «Glow Skin», «Glow Up Club», «Nu Skin».

## Color (HEX sRGB; el tema ya los carga)
Porcelain `#FAF6F1` fondo · Midnight Plum `#382A30` titulares · Dusty Rose `#C99CA4` solo acentos · Soft Mocha `#76535D` texto secundario · Rose Milk `#ECD9D8` fondo autocuidado · Champagne `#D8C1A9` acento cálido · Warm Sand `#E5D8C9` mentorías · Lavender Mist `#E2DCE4` educativo · Graphite `#29272A` subtítulos/alta legibilidad.
Base del reto: Midnight Plum sobre Porcelain o Rose Milk. Texto pequeño: Midnight Plum o Graphite. Sobre video/foto, texto en un soporte Porcelain propio (`bubble` variante `light` o `title` con `box: true`) o sobre zona uniforme; nunca directo sobre imagen ruidosa.
Fondos: `{"type":"solid","colors":["#FAF6F1"]}` (base) · `["#ECD9D8"]` autocuidado · `["#E5D8C9"]` mentoría · `["#E2DCE4"]` educativo. No uses `paper`/`studio` (su retícula es azul).

## Logos (en `videos/_marca/beautyech/`, rutas `_marca/beautyech/…`)
- `beautyech-cami.png` — Beautyech con rúbrica y «cami» (RGBA, fondo transparente). Insertarlo **completo**, sin recolorear ni redibujar la firma. Ancho inicial **320 px** (≈ `w: 30` en lienzo de 1080); mínimo 180 px visibles. Área libre ≥ altura de la «e» alrededor del dibujo (incluida la rúbrica).
- `glow-skin.png` — arte de campaña «Glow Skin» con eslogan (RGBA). Úsalo cuando se presente el reto; como crédito pequeño, texto en Manrope 600: «Glow Skin · un reto de Glow Up Club».
- **Glow Up Club**: aún no hay archivo del logo en el repo → escribir «Un reto de Glow Up Club» en Manrope. Cuando llegue, guardarlo en `_marca/beautyech/` y sustituir el texto.
- **Nu Skin**: conservar la marca impresa del envase; si hace falta logo suelto, usar el recurso original de Nu Skin (no recrearlo).
- Los logos oscuros no se leen sobre tomas oscuras: ponerlos sobre un soporte Porcelain en capa separada (nunca invertirlos).
- Fuente maestra: Drive › ADMINISTRACIÓN › AUDIOVISUAL › BEAUTYECH › `Beautyech_Logo_Aprobado.png` (el PNG aprobado). Los recortes del repo salen de las imágenes enviadas por el usuario; si hay duda de calidad, rehacer el recorte desde el aprobado.
- Convivencia: firma Beautyech y, fuera de su área libre, el crédito Glow Skin. Cierre típico: firma a `y≈82`, crédito debajo.

## Zonas seguras y subtítulos
Mismas que el resto del estudio (arriba 220, abajo 420, derecha 160). Subtítulos con `style: "clean"` o `"minimal"` a `y≈64`; evita `karaoke` chillón. Revisa con `--safe`.

## Combinar con otras líneas
- Un video puede mezclar marca y formato: p. ej. receta de ritual (tema `beautyech`) + capas `steps`/`list` de `diseno-institucional` (funcionan con cualquier tema) para una microlección de autocuidado.
- Capas editoriales de `diseno-motion` (`hero`, `stack`) sirven con este tema; evita `select` (azul periwinkle) salvo que se ajuste el color.
- Un solo `theme` por video. Si una pieza necesita otra línea completa, haz otro video, no mezcles temas.
- Antes de cambiar `theme.ts`/`fonts.ts`, compara un fotograma de `demo` y `vitrina-demo` antes/después (los paquetes no deben alterar lo existente).

## Checklist de entrega (además de `qa-video`)
Logo completo y sin halo · área libre respetada · texto sobre soporte Porcelain si hay imagen · ortografía de marcas · sin claims inventados · crédito «Glow Skin · un reto de Glow Up Club» · Nu Skin solo donde aparece el producto.

## Actualización (Día 1, v4) — decisiones de la usuaria
- **«Glow Up», sin «Club»**: el equipo se llama *Glow Up*. Crédito: «Glow Skin · un reto de» + sello GLOW Up (`_marca/beautyech/glow-palabra.png` + «Up» en Playfair itálica rosa `#E6007E` vía `{"type":"text","text":"_Up_","font":"heading"}`). Ver `videos/beautyech-dia1-v4/spec.json`.
- **Camila nunca a pantalla completa ni en fotogramas fijos**: va en retratos (`clip` frame `card`, 50–62 % de ancho) como **micro-clips mudos en movimiento** recortados 576×680 (sin la etiqueta del nombre), con boomerang (adelante+atrás) si el tramo es corto. Camila solo en apertura y cierre; en el medio, acciones del unboxing (caja, producto, presentación).
- **Letras**: referencias de reels (`hero` grotesca + línea fina, `select` con caja Dusty Rose y tiradores rosa, `hero` redondeada con estrellas). Texto plum `#382A30` o rosa Glow sobre fondos pastel difuminados (`gradient` + `veil` de color por escena).
- Capas nuevas: `text` (posición en px, fuente, `_cursiva_`) y `veil` (degradado localizado). Micro-clips con `ffmpeg crop=576:680:x0:0,scale=720:850`.

## Actualización (Día 2, "Mi caja de herramientas íntimas")
- Reel mudo de 27 s solo con texto: 7 escenas (título + segunda línea) con micro-clips en tarjetas, mismo estilo `beautyech-pop` del Día 1 (fondo pastel degradado, título grueso, "Glow Up" sin "Club").
- Nombres: solo los visibles/confirmados. Producto de cabello sin etiqueta legible completa → se mantiene "Mis favoritos para el cabello". Herramientas de IA: nombres de plataforma visibles en pantalla (Claude, Codex); no inferir modelos ni planes.
- Audio de los clips de apoyo (masterclass de terceros): no usar. Evitar mostrar nombres de participantes de llamadas.
- Fotos fijas → micro-clip con zoom lento (`zoompan`) para que todo esté en movimiento. Spec: `videos/beautyech-dia2/spec.json`.
