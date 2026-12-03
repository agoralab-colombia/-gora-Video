#!/usr/bin/env python3
"""Transcribe un audio/video a subtítulos palabra por palabra (formato @remotion/captions).

Uso: python3 scripts/transcribe.py videos/<slug>/voz.mp4 videos/<slug>/captions.json [--model small] [--lang es]

Requiere: pip install faster-whisper  y acceso de red a huggingface.co la primera vez (descarga del modelo).
"""
import argparse, json, subprocess, sys, tempfile, os

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--model", default="small"); ap.add_argument("--lang", default="es")
a = ap.parse_args()

try:
    from faster_whisper import WhisperModel
except ImportError:
    sys.exit("Falta faster-whisper: pip install faster-whisper")

with tempfile.TemporaryDirectory() as d:
    wav = os.path.join(d, "a.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", a.src, "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(wav, language=a.lang, word_timestamps=True, vad_filter=True)
    caps = []
    for seg in segments:
        for w in seg.words or []:
            s, e = int(w.start * 1000), int(w.end * 1000)
            caps.append({"text": w.word if caps else w.word.lstrip(), "startMs": s, "endMs": e, "timestampMs": (s + e) // 2, "confidence": round(w.probability, 3)})

json.dump(caps, open(a.out, "w"), ensure_ascii=False, indent=1)
print(f"{len(caps)} palabras → {a.out}")
