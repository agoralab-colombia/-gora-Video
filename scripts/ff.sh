#!/usr/bin/env bash
# Utilidades FFmpeg para redes sociales. Uso: scripts/ff.sh <comando> [args]
set -euo pipefail
cmd="${1:-help}"; shift || true

case "$cmd" in
  info)      # info <video>  → duración, resolución, fps, audio
    ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate -of compact "$1" ;;
  vertical)  # vertical <entrada> <salida> [blur|crop]  → 16:9 a 9:16 1080x1920
    mode="${3:-blur}"
    if [ "$mode" = crop ]; then
      ffmpeg -y -i "$1" -vf "scale=-2:1920,crop=1080:1920,setsar=1" -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k "$2"
    else
      ffmpeg -y -i "$1" -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:5,eq=brightness=-0.08[bg];[0:v]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1" -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k "$2"
    fi ;;
  cut)       # cut <entrada> <salida> <inicio> <fin>   (segundos o hh:mm:ss, re-codifica para corte exacto)
    ffmpeg -y -ss "$3" -to "$4" -i "$1" -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k "$2" ;;
  loudness)  # loudness <entrada> <salida>  → normaliza voz a -14 LUFS (estándar redes)
    ffmpeg -y -i "$1" -af "highpass=f=80,acompressor=threshold=-18dB:ratio=3:attack=5:release=120,loudnorm=I=-14:TP=-1.5:LRA=11" -c:v copy -c:a aac -b:a 192k "$2" ;;
  silences)  # silences <entrada> [umbral_dB] [min_seg]  → lista silencios (para cortar pausas)
    ffmpeg -hide_banner -i "$1" -af "silencedetect=noise=${2:--35}dB:d=${3:-0.45}" -f null - 2>&1 | grep -E "silence_(start|end)" ;;
  audio)     # audio <video> <salida.wav>  → audio mono 16 kHz para transcribir
    ffmpeg -y -i "$1" -vn -ac 1 -ar 16000 "$2" ;;
  export)    # export <entrada> <salida>  → H.264 High, 30 fps, AAC 48k, +faststart (TikTok/Reels/Shorts)
    ffmpeg -y -i "$1" -c:v libx264 -profile:v high -pix_fmt yuv420p -r 30 -crf 19 -preset slow -maxrate 16M -bufsize 32M -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$2" ;;
  light)     # light <entrada> <salida>  → versión liviana para enviar/revisar en el iPhone (≈720p)
    ffmpeg -y -i "$1" -vf "scale=-2:1280" -c:v libx264 -crf 27 -preset veryfast -c:a aac -b:a 128k -movflags +faststart "$2" ;;
  sheet)     # sheet <video> <salida.jpg> [n]  → hoja de contactos con n fotogramas para revisión
    n="${3:-12}"; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
    ffmpeg -y -v error -i "$1" -vf "fps=${n}/${d},scale=270:-2,drawtext=text='%{pts\:hms}':x=8:y=8:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=${n}x1" -frames:v 1 "$2" ;;
  frame)     # frame <video> <segundo> <salida.png>
    ffmpeg -y -v error -ss "$2" -i "$1" -frames:v 1 "$3" ;;
  gif)       # gif <entrada> <salida.gif> [ancho]
    w="${3:-480}"; ffmpeg -y -i "$1" -vf "fps=15,scale=${w}:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" "$2" ;;
  *)
    grep -E '^  [a-z]+\)' "$0" | sed 's/)//' ;;
esac
