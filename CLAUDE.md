# Ágora Video — estudio de edición de videos cortos

Repositorio para producir videos profesionales para redes (Reels, TikTok, Shorts, LinkedIn):
educativos, interactivos y de marca, con burbujas, imágenes y clips de referencia, tipografía
mixta, subtítulos animados y motion graphics. El usuario trabaja normalmente desde **Claude Code en iPhone**
(sesiones en la nube): entrega siempre previsualizaciones con SendUserFile y responde en español.

## Estructura
- `studio/` — proyecto Remotion 4 (React). Componentes en `src/components/`, plantilla principal `src/compositions/Short.tsx`, tipos del spec en `src/types.ts`, temas de marca en `src/theme.ts` (`agora`, `vitrina`; se elige con `"theme"` en el spec), fuentes locales en `src/fonts.ts`.
- `videos/<slug>/` — un video = `spec.json` + sus assets (imágenes, clips, audio, captions.json). Es el `publicDir` de Remotion: las rutas del spec son relativas a `videos/`.
- `scripts/render.mjs` — renderiza un spec (`--still=t`, `--preview`, `--safe`).
- `scripts/ff.sh` — utilidades FFmpeg (vertical, cortes, loudness, silencios, export, hoja de contactos, versión liviana).
- `scripts/transcribe.py` — transcripción palabra por palabra (faster-whisper).
- `out/` — renders (ignorado por git).

## Skills del proyecto (`.claude/skills/`)
- `editar-video` — flujo maestro de punta a punta (empieza aquí).
- `guion-video` — ganchos, estructuras y storyboard → línea de tiempo.
- `diseno-motion` — sistema de diseño, tipografía mixta, burbujas, referencias, animación.
- `subtitulos` — transcripción, corrección y estilos de captions.
- `qa-video` — checklist de calidad, especificaciones y entrega.

## Comandos
```bash
cd studio && npm ci                                  # instalar (si no hay node_modules)
node ../scripts/render.mjs demo --still=1.5 --safe   # fotograma de prueba
node ../scripts/render.mjs demo                      # video final → out/demo.mp4
npx tsc --noEmit                                     # revisar tipos
```

## Notas del entorno en la nube
- Chrome headless: se usa el de `/opt/pw-browsers` (configurado en `studio/remotion.config.ts`, o variable `REMOTION_BROWSER`).
- Red: npm y PyPI funcionan. El entorno "-gora-Video" permite Hugging Face (modelos de Whisper) e instala dependencias al arrancar. Bancos de imágenes y otros sitios pueden estar bloqueados; pide habilitar un host solo cuando se necesite.
- Remotion es gratis para personas y empresas de hasta 3 empleados; organizaciones más grandes necesitan licencia de empresa (remotion.dev/license).
- No inventar datos ni citas en los videos; marcar como "dato de ejemplo" cuando sea un placeholder.
