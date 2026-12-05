---
name: editar-video
description: Flujo completo para editar un video corto para redes (Reels, TikTok, Shorts) con el estudio Remotion + FFmpeg de este repositorio — recibir el material, prepararlo, armar el spec.json, previsualizar, renderizar, revisar y entregar al iPhone. Úsala siempre que el usuario pida editar, montar, renderizar, exportar o ajustar un video.
---

# Editar un video (flujo maestro)

El estudio está en `studio/` (Remotion 4 + React). Cada video es una carpeta `videos/<slug>/` con
`spec.json` (el guion de render) y sus assets. Los renders salen en `out/` (no se versiona).

## 0. Preparar el entorno (cada sesión nueva en la nube)
```bash
cd studio && [ -d node_modules ] || npm ci
```
`ffmpeg`, Python y Chrome headless ya vienen en el contenedor. Si `npm ci` falla, ver CLAUDE.md.

## 1. Recibir el material
Desde el iPhone el usuario puede:
- **Adjuntar imágenes** en el chat → guárdalas en `videos/<slug>/`.
- **Subir videos** a Google Drive y pasar el enlace → usa el conector de Google Drive (descargar contenido) y guarda en `videos/<slug>/`.
- **Subir al repo** desde la app/web de GitHub (límite ~25 MB por archivo) en `videos/<slug>/`, luego `git pull`.
Pide siempre: objetivo del video, plataforma, duración meta, público, CTA y si hay voz/música.
Nunca inventes datos, estadísticas ni citas: si una cifra no viene del usuario o de una fuente verificable, márcala como "dato de ejemplo" o pregunta.

## 2. Preparar el material (scripts/ff.sh)
- `scripts/ff.sh info archivo` — inspeccionar.
- Material horizontal → `scripts/ff.sh vertical in.mp4 out.mp4 blur` (o `crop` si el sujeto está centrado).
- Voz → `scripts/ff.sh loudness` (-14 LUFS). Pausas → `scripts/ff.sh silences` y luego `cut`.
- Subtítulos → skill `subtitulos`.

## 3. Guion y diseño
Usa la skill `guion-video` para la estructura (gancho en 0–2 s, cambio visual cada 1,5–3 s, CTA)
y la skill `diseno-motion` para elegir capas, tipografías, colores y posiciones. Resultado: `videos/<slug>/spec.json`.

## 4. Formato de spec.json (tiempos en segundos, rutas relativas a /videos)
```json
{
  "format": "vertical", "fps": 30, "duration": 20,
  "background": {"type": "video", "src": "<slug>/aroll.mp4", "volume": 1, "dim": 0.1},
  "music": {"src": "<slug>/musica.mp3", "volume": 0.12},
  "sfx": [{"src": "<slug>/pop.mp3", "at": 2.2}],
  "captions": {"src": "<slug>/captions.json", "style": "karaoke", "y": 66},
  "progressBar": true,
  "layers": [
    {"type": "title", "from": 0, "duration": 2.5, "text": "El *truco* que _nadie_ te ~cuenta~", "y": 30, "size": 100},
    {"type": "bubble", "from": 2.5, "duration": 3, "text": "¿Sabías esto?", "emoji": "🤔", "variant": "light", "tail": "left", "x": 50, "y": 60, "w": 70},
    {"type": "image", "from": 5, "duration": 3, "src": "<slug>/foto.jpg", "caption": "Así se ve", "credit": "Fuente: X", "frame": "polaroid", "x": 50, "y": 42, "w": 70, "rotate": -4},
    {"type": "clip", "from": 8, "duration": 4, "src": "<slug>/ref.mp4", "label": "Ejemplo", "frame": "phone", "trimStart": 1.5},
    {"type": "stat", "from": 12, "duration": 2.5, "value": 3, "suffix": "x", "label": "más rápido"},
    {"type": "list", "from": 14.5, "duration": 4, "title": "Pasos", "items": ["Uno", "Dos", "Tres"]},
    {"type": "lowerThird", "from": 0.5, "duration": 3, "name": "Nombre", "role": "Cargo"},
    {"type": "emoji", "from": 1, "duration": 1.5, "emoji": "🔥", "x": 80, "y": 20},
    {"type": "flash", "from": 4.9, "duration": 0.3}
  ]
}
```
Capas: `title`, `bubble`, `image`, `clip`, `stat`, `list`, `lowerThird`, `emoji`, `flash`, y las editoriales `hero`, `select`, `stack` (ver skill `diseno-motion`).
Logos oficiales: `logo` (suelto: marca de agua o protagonista) y `logos` (bloque de créditos "Organizan" con placa clara). Logos guardados en `videos/marcas/<marca>/` (original + versiones `blanco`, `negro`, `azul`, `color`). Ejemplo: `videos/informarse-bien`.
Paquete institucional: `newsbar`, `headline`, `ticker`, `quote`, `chart`, `article`, `timeline`, `lesson`, `steps`, `compare`, `quiz`, `callout` (ver skill `diseno-institucional`).

**Elige el paquete según el tono del pedido:**
- Social / marca / entretenido → temas `agora` o `vitrina` (skill `diseno-motion`). Ejemplos: `videos/vitrina-demo`, `videos/democracia`.
- Serio / noticias / institucional → tema `noticias` + fondo `studio` (skills `diseno-institucional`, `noticias-explicativas`). Ejemplo: `videos/noticias-demo`.
- Formación / escuela corporativa → tema `corporativo` + fondo `paper` (skills `diseno-institucional`, `formacion-corporativa`). Ejemplo: `videos/corporativo-demo`.
Si el pedido es ambiguo, pregunta al usuario cuál quiere.
Posición: `x`,`y` = centro en % del lienzo; `w` = ancho en %; `rotate` en grados.
Formatos: `vertical` 1080×1920 · `portrait` 1080×1350 · `square` 1080×1080 · `horizontal` 1920×1080.
Fondo: `gradient` (con `colors`), `solid`, `image`, `video` (a-roll), `studio` (plató de noticias), `paper` (aula corporativa).
Los tipos exactos están en `studio/src/types.ts`; si falta un efecto, créalo en `studio/src/components/` y regístralo en `compositions/Short.tsx`.

## 5. Previsualizar barato antes de renderizar
```bash
cd studio
node ../scripts/render.mjs <slug> --still=1.5 --safe   # fotograma PNG con guías de zona segura
node ../scripts/render.mjs <slug> --preview            # MP4 a media resolución
```
Mira los PNG con la herramienta Read (varios momentos clave) y corrige solapes antes del render final.

## 6. Render final, revisión y entrega
```bash
node ../scripts/render.mjs <slug>                         # out/<slug>.mp4 (1080p, CRF 18)
../scripts/ff.sh sheet ../out/<slug>.mp4 ../out/<slug>-sheet.jpg 10
../scripts/ff.sh light ../out/<slug>.mp4 ../out/<slug>-light.mp4
```
Pasa la checklist de la skill `qa-video`. Entrega con SendUserFile: la hoja de contactos y el
`-light.mp4` para verlo en el iPhone; el MP4 completo cuando lo apruebe. Haz commit del `spec.json`
y assets pequeños (no de `out/`).
