#!/usr/bin/env python3
"""Transcribe un audio/video a subtítulos palabra por palabra (formato @remotion/captions).

Uso: python3 scripts/transcribe.py videos/<slug>/voz.mp4 videos/<slug>/captions.json [--model small] [--lang es]

Requiere: pip install faster-whisper. La primera vez descarga el modelo (~470 MB para "small") desde huggingface.co y us.aws.cdn.hf.co, ya permitidos en el entorno "-gora-Video".
"""
import argparse, json, subprocess, sys, os

# Descarga por HTTP normal (el protocolo "xet" de Hugging Face usa hosts que la red puede bloquear)
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--model", default="small"); ap.add_argument("--lang", default="es")
a = ap.parse_args()

try:
    import numpy as np
    from faster_whisper import WhisperModel
except ImportError:
    sys.exit("Falta faster-whisper: pip install faster-whisper")

# Decodificamos con ffmpeg (evita incompatibilidades de PyAV) → float32 mono 16 kHz
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.src, "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], check=True, capture_output=True).stdout
audio = np.frombuffer(raw, dtype=np.float32)
model = WhisperModel(a.model, device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language=a.lang, word_timestamps=True, vad_filter=True)
caps = []
for seg in segments:
    for w in seg.words or []:
        s, e = int(w.start * 1000), int(w.end * 1000)
        caps.append({"text": w.word if caps else w.word.lstrip(), "startMs": s, "endMs": e, "timestampMs": (s + e) // 2, "confidence": round(w.probability, 3)})

json.dump(caps, open(a.out, "w"), ensure_ascii=False, indent=1)
print(f"{len(caps)} palabras → {a.out}")
