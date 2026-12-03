---
name: subtitulos
description: Generar, corregir y estilizar subtítulos palabra por palabra (karaoke estilo TikTok) para videos con voz. Úsala cuando un video tenga narración o entrevista, cuando el usuario pida subtítulos/captions o cuando haya que sincronizar capas con lo que se dice.
---

# Subtítulos animados

## Transcribir
```bash
pip install -q faster-whisper   # una vez por sesión
python3 scripts/transcribe.py videos/<slug>/voz.mp4 videos/<slug>/captions.json --model small --lang es
```
La primera vez descarga el modelo (~470 MB) desde `huggingface.co` y `us.aws.cdn.hf.co` (permitidos en el entorno "-gora-Video"). Si la red lo bloquea (error 403 del proxy), propone permitir ese host con la herramienta de entorno, o pide al usuario el texto y reparte las palabras sobre la duración de cada frase.

Formato (`@remotion/captions`): lista de `{text, startMs, endMs, timestampMs, confidence}`; cada palabra (salvo la primera) empieza con espacio.

## Corregir siempre
Whisper se equivoca en nombres propios, marcas y siglas. Lee captions.json, corrige `text` sin tocar tiempos y pregunta por los términos dudosos. Quita muletillas ("eh", "este") si el usuario lo desea, junto con su tramo de video.

## Estilos (`captions.style`)
- `karaoke` (por defecto): MAYÚSCULAS, contorno negro, palabra activa en acento y ampliada. Ideal para retención.
- `box`: caja oscura detrás; para fondos muy cargados.
- `minimal`: minúsculas, sin contorno; para tono elegante/educativo calmado.
- `clean`: blanco sin contorno, la palabra activa en negrita (look editorial del tema `vitrina`).
`y` controla la altura (64–70 en vertical). `color` cambia el resaltado (`accent`, `pop`, `cool` o hex).

## Sincronizar capas con la voz
Busca en captions.json el `startMs` de la palabra que dispara una capa y usa `from = startMs/1000 - 0.1`. Así burbujas, imágenes y stats aparecen justo cuando se mencionan.
