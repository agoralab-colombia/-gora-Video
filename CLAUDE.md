# Ágora Video — estudio de edición de videos cortos

Repositorio para producir videos profesionales para redes (Reels, TikTok, Shorts, LinkedIn):
educativos, interactivos y de marca, con burbujas, imágenes y clips de referencia, tipografía
mixta, subtítulos animados y motion graphics. El usuario trabaja normalmente desde **Claude Code en iPhone**
(sesiones en la nube): entrega siempre previsualizaciones con SendUserFile y responde en español.

Guía para el usuario (cómo pedir cada estilo): `GUIA-ESTILOS.md`.

## Estructura
- `studio/` — proyecto Remotion 4 (React). Componentes en `src/components/`, plantilla principal `src/compositions/Short.tsx`, tipos del spec en `src/types.ts`, temas de marca en `src/theme.ts` (`agora`, `vitrina`, `noticias`, `corporativo`, `beautyech`; se elige con `"theme"` en el spec), fuentes locales en `src/fonts.ts`.
- `videos/<slug>/` — un video = `spec.json` + sus assets (imágenes, clips, audio, captions.json). Es el `publicDir` de Remotion: las rutas del spec son relativas a `videos/`.
- `scripts/render.mjs` — renderiza un spec (`--still=t`, `--preview`, `--safe`).
- `scripts/ff.sh` — utilidades FFmpeg (vertical, cortes, loudness, silencios, export, hoja de contactos, versión liviana).
- `scripts/transcribe.py` — transcripción palabra por palabra (faster-whisper).
- `out/` — renders (ignorado por git).

## Paquetes de skills (`plugins/`, marketplace en `.claude-plugin/marketplace.json`)
Las skills viven en `plugins/<paquete>/skills/` y `.claude/skills/` las enlaza (symlinks) para que carguen en este repo.
Edita siempre el archivo dentro de `plugins/`.
- **agora-video-base** (motor): `editar-video` (flujo maestro, empieza aquí), `guion-video`, `subtitulos`, `qa-video`.
- **agora-reels-social**: `diseno-motion` — temas `agora`/`vitrina`, burbujas, tipografía mixta, clips animados.
- **agora-reels-institucional**: `diseno-institucional`, `noticias-explicativas`, `formacion-corporativa` — temas `noticias`/`corporativo`.
- **agora-reels-beautyech**: `marca-beautyech` — tema `beautyech` (Porcelain/Midnight Plum, Cormorant Garamond + Manrope), logos con transparencia en `videos/_marca/beautyech/`, firma «cami», créditos Glow Skin / Glow Up Club / Nu Skin. Ejemplo: `videos/beautyech-demo`. Fuente de marca en Drive: ADMINISTRACIÓN › AUDIOVISUAL › BEAUTYECH.
Instalar en otro proyecto: `/plugin marketplace add agoralab-colombia/-gora-video` y luego `/plugin install agora-reels-institucional@agora-video` (los paquetes de estilo necesitan el motor `studio/` de este repo).
Los paquetes son aditivos: un paquete nuevo no debe cambiar el aspecto de los temas existentes (verifica con un fotograma antes/después).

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
