---
name: qa-video
description: Control de calidad antes de entregar un video corto — revisión visual por fotogramas, zonas seguras, legibilidad, audio, especificaciones técnicas por plataforma y entrega al iPhone. Úsala antes de cada entrega o cuando el usuario diga que algo se ve mal.
---

# Control de calidad

## Revisión visual (obligatoria)
1. `node ../scripts/render.mjs <slug> --still=<t> --safe` en el gancho, en cada cambio de sección y en el CTA; o `scripts/ff.sh sheet out/<slug>.mp4 out/<slug>-sheet.jpg 10` sobre el render.
2. Abre las imágenes con Read y verifica:
   - [ ] Nada importante dentro de las zonas rojas (UI de la app).
   - [ ] Sin solapes: subtítulos vs. burbujas, lowerThird vs. subtítulos, texto sobre caras.
   - [ ] Texto legible en un teléfono (≥ 38 px, contraste suficiente).
   - [ ] Ortografía y tildes correctas (revisa cada texto del spec y de captions.json).
   - [ ] Ninguna pantalla estática > 3 s; el gancho tiene texto desde el fotograma 0.
   - [ ] Créditos en imágenes/clips de terceros; ningún dato inventado.

## Audio
- Voz a −14 LUFS (`scripts/ff.sh loudness`), música 10–15 % del volumen bajo la voz, sin picos.
- Verifica: `ffmpeg -i out/<slug>.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12`.

## Especificaciones de exportación
| Plataforma | Formato | Duración recomendada |
|---|---|---|
| TikTok / Reels / Shorts | 1080×1920, 30 fps, H.264, AAC 48 kHz | 15–60 s |
| Feed Instagram/LinkedIn | 1080×1350 (`portrait`) | 15–60 s |
| YouTube / web | 1920×1080 (`horizontal`) | libre |
Si hace falta compatibilidad máxima: `scripts/ff.sh export out/<slug>.mp4 out/<slug>-final.mp4`.

## Entrega
- Envía con SendUserFile la hoja de contactos y `out/<slug>-light.mp4` (`scripts/ff.sh light`) para revisión en el iPhone.
- Lista los cambios hechos y pregunta por ajustes concretos (tiempos, textos, colores).
- Al aprobarse: envía el MP4 final y haz commit de `videos/<slug>/spec.json` (+ assets pequeños) en la rama de trabajo.
