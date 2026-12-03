#!/usr/bin/env python3
"""Genera la biblioteca de sonidos original de Ágora Video (efectos + cama musical).

Todo se sintetiza con numpy (ondas, ruido filtrado, envolventes): no usa muestras de terceros,
por lo tanto no hay derechos de autor de por medio. Licencia: CC0 1.0 (dominio público).

Uso:  python3 scripts/gen_sonidos.py            # escribe en videos/sonidos/
      python3 scripts/gen_sonidos.py --musica 72  # duración de la cama musical en segundos

Requiere: numpy y ffmpeg (para el MP3 de la música).
"""
import argparse, os, subprocess, wave
import numpy as np

SR = 44100
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "videos", "sonidos")
rng = np.random.default_rng(7)  # semilla fija: mismo resultado siempre


def T(d):
    return np.arange(int(d * SR)) / SR


def lp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / (1 + (f / fc) ** 4), len(x))


def hp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    r = (f / fc) ** 4
    return np.fft.irfft(X * r / (1 + r), len(x))


def bp(x, lo, hi):
    return hp(lp(x, hi), lo)


def norm(x, peak=0.7):
    return x / (np.max(np.abs(x)) + 1e-9) * peak


def edge(x, a=0.003, b=0.02):
    x = x.copy(); ia, ib = int(a * SR), int(b * SR)
    x[:ia] *= np.linspace(0, 1, ia); x[-ib:] *= np.linspace(1, 0, ib)
    return x


def save_wav(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())


def sweep(f0, f1, t, k):
    f = f1 + (f0 - f1) * np.exp(-t * k)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


# ───────────── Efectos ─────────────
def hit():  # golpe grave de impacto (gancho, cifras)
    t = T(0.9)
    body = sweep(140, 42, t, 18) * np.exp(-t * 5)
    click = bp(rng.normal(size=len(t)), 200, 3500) * np.exp(-t * 35) * 0.5
    return edge(norm(body + click))


def whoosh():  # barrido de transición
    t = T(0.7); d = t[-1]; n = rng.normal(size=len(t))
    lo, mid, hi = bp(n, 150, 600), bp(n, 500, 2500), bp(n, 2000, 9000)
    w = lambda c: np.exp(-((t - c) / 0.18) ** 2)
    y = (lo * w(0.22) + mid * w(0.35) + hi * w(0.5)) * np.sin(np.pi * t / d) ** 2
    return edge(norm(y, 0.6))


def pop():  # burbuja que aparece
    t = T(0.18)
    return edge(norm(np.sin(2 * np.pi * np.cumsum(250 + 700 * np.exp(-t * 14)) / SR) * np.exp(-t * 28), 0.6), 0.001, 0.02)


def tick():  # tic de contador / cifra
    t = T(0.06)
    return edge(norm(np.sin(2 * np.pi * 2000 * t) * np.exp(-t * 120), 0.55), 0.0005, 0.01)


def stamp():  # sello (estado legal)
    t = T(0.5)
    thud = sweep(110, 60, t, 40) * np.exp(-t * 11)
    click = bp(rng.normal(size=len(t)), 1000, 5000) * np.exp(-t * 60) * 0.6
    return edge(norm(thud + click, 0.75))


def riser():  # tensión creciente antes de un golpe
    t = T(2.0); d = t[-1]; r = (t / d) ** 2
    noise = bp(rng.normal(size=len(t)), 300, 4000) * r
    tone = np.sin(2 * np.pi * np.cumsum(180 + 1100 * (t / d) ** 2) / SR) * r * 0.5
    return edge(norm(noise + tone, 0.55), 0.01, 0.03)


def chime():  # campanilla de cierre
    t = T(1.6)
    y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k)
            for f, a, k in [(880, 1, 3), (1318.5, .6, 4), (1760, .4, 5), (2637, .2, 7)])
    return edge(norm(y, 0.5), 0.002, 0.05)


def glitch():  # fallo digital corto
    t = T(0.3); n = np.round(rng.normal(size=len(t)) * 4) / 4
    gate = np.repeat(rng.integers(0, 2, size=12), len(t) // 12 + 1)[: len(t)]
    return edge(norm(bp(n, 300, 6000) * gate, 0.5), 0.001, 0.01)


def typewriter():  # 8 teclas
    y = np.zeros(int(0.9 * SR))
    for s in [0.02, 0.12, 0.22, 0.38, 0.47, 0.6, 0.68, 0.8]:
        i = int(s * SR); tt = T(0.04)
        y[i:i + len(tt)] += bp(rng.normal(size=len(tt)), 1500, 6000) * np.exp(-tt * 150)
    return edge(norm(y, 0.5))


def ping():  # notificación doble
    y = np.zeros(int(0.7 * SR))
    for s, f in [(0.0, 1000), (0.16, 1500)]:
        i = int(s * SR); tt = T(0.45)
        y[i:i + len(tt)] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9)
    return edge(norm(y, 0.5), 0.002, 0.04)


def burbuja():  # burbuja suave que aparece (más delicada que "pop")
    t = T(0.25); f = 300 + 600 * (1 - np.exp(-t * 25))
    ph = 2 * np.pi * np.cumsum(f) / SR
    return edge(norm((np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.exp(-t * 16) * (1 - np.exp(-t * 400)), 0.5), 0.001, 0.03)


def tarjeta():  # tarjeta/papel que se desliza
    t = T(0.4); env = (t / 0.12) * np.exp(1 - t / 0.12)
    return edge(norm(bp(rng.normal(size=len(t)), 1200, 7000) * env, 0.45), 0.002, 0.05)


def brillo():  # destello de tres notas altas
    y = np.zeros(int(0.6 * SR))
    for s0, f in [(0.0, 1760), (0.07, 2349), (0.14, 3136)]:
        i = int(s0 * SR); tt = T(0.4)
        y[i:i + len(tt)] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 12)
    return edge(norm(y, 0.4), 0.002, 0.05)


def golpe_suave():  # golpe grave discreto para una portada o dato importante
    t = T(0.35)
    return edge(norm(sweep(90, 45, t, 14) * np.exp(-t * 10), 0.6), 0.002, 0.04)


def clic():  # clic de interfaz
    t = T(0.03)
    return edge(norm(bp(rng.normal(size=len(t)), 2500, 7000) * np.exp(-t * 250), 0.4), 0.0005, 0.005)


EFECTOS = {
    "hit": (hit, "Golpe grave de impacto: gancho, cifra clave, revelación"),
    "whoosh": (whoosh, "Barrido de transición entre escenas"),
    "pop": (pop, "Burbuja o tarjeta que aparece"),
    "tick": (tick, "Tic de contador o cifra que sube"),
    "stamp": (stamp, "Sello: estado legal, dato confirmado"),
    "riser": (riser, "Tensión creciente (2 s) antes de un golpe"),
    "chime": (chime, "Campanilla suave de cierre / llamada a la acción"),
    "glitch": (glitch, "Fallo digital corto: dato en duda, corte brusco"),
    "typewriter": (typewriter, "Teclas: texto que se escribe"),
    "ping": (ping, "Notificación doble: dato nuevo, pregunta"),
    "burbuja": (burbuja, "Burbuja suave que aparece (uso en cada burbuja de texto)"),
    "tarjeta": (tarjeta, "Tarjeta o titular que se desliza (cada captura de noticia)"),
    "brillo": (brillo, "Destello de tres notas: llamada a la acción, dato destacado"),
    "golpe-suave": (golpe_suave, "Golpe grave discreto: portada grande o dato importante"),
    "clic": (clic, "Clic de interfaz: cambios menores"),
}


# ───────────── Cama musical ─────────────
def cama(dur, bpm=100):
    n = int(dur * SR); beat = 60 / bpm; bar = beat * 4
    kick, hat, bass, pad, pluck = (np.zeros(n) for _ in range(5))
    def add(buf, s, x):
        i = int(s * SR)
        if i >= n: return
        seg = x[: n - i]; buf[i:i + len(seg)] += seg
    tk = T(0.35); k = sweep(130, 48, tk, 22) * np.exp(-tk * 9)
    th = T(0.08); h = hp(rng.normal(size=len(th)), 7000) * np.exp(-th * 55)
    roots = [55.0, 55.0, 43.65, 49.0]  # A1 A1 F1 G1
    scale = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25]  # A menor pentatónica+
    nbars = int(dur / bar) + 1
    for b in range(nbars):
        s0 = b * bar
        if b >= 2:
            for i in range(4): add(kick, s0 + i * beat, k)
        if b >= 4:
            for i in range(8): add(hat, s0 + i * beat / 2, h * (0.5 if i % 2 == 0 else 1.0))
        f = roots[b % 4]
        for i in range(8):  # bajo en corcheas
            tb = T(beat / 2); saw = 2 * ((tb * f) % 1) - 1
            add(bass, s0 + i * beat / 2, saw * np.exp(-tb * 7) * (0.8 if i % 2 == 0 else 0.5))
        chord = {0: [110, 130.8, 164.8], 1: [110, 130.8, 164.8], 2: [87.3, 110, 130.8], 3: [98, 123.5, 146.8]}[b % 4]
        tp = T(bar)
        padn = sum(np.sin(2 * np.pi * c * tp) for c in chord) * (0.6 + 0.4 * np.sin(np.pi * tp / bar))
        add(pad, s0, edge(padn / 3, 0.2, 0.2))
        if b >= 6:
            for i in range(4):
                if rng.random() < 0.7:
                    tpl = T(0.5); fr = float(rng.choice(scale))
                    add(pluck, s0 + i * beat + beat / 2, np.sin(2 * np.pi * fr * tpl) * np.exp(-tpl * 6) * 0.5)
    bass = lp(bass, 320)
    y = kick * 0.9 + hat * 0.22 + bass * 0.55 + pad * 0.16 + pluck * 0.12
    y = np.tanh(y * 1.4)
    fi, fo = int(1.0 * SR), int(3.0 * SR)
    y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)
    return norm(y, 0.5)


def cama_suave(dur, bpm=100):
    """Fondo suave y rítmico para usar bajo una voz: pad, pulso grave tenue, plucks y hi-hat muy ligero."""
    n = int(dur * SR); beat = 60 / bpm; bar = beat * 4
    pad, thump, hat, pluck = (np.zeros(n) for _ in range(4))

    def add(buf, s, x):
        i = int(s * SR)
        if i >= n: return
        seg = x[: n - i]; buf[i:i + len(seg)] += seg
    tk = T(0.3); th_ = sweep(80, 50, tk, 16) * np.exp(-tk * 12)
    thh = T(0.05); h = hp(rng.normal(size=len(thh)), 8000) * np.exp(-thh * 70)
    acordes = [[220, 261.63, 329.63], [174.6, 220, 261.63], [261.63, 329.63, 392], [196, 246.9, 293.7]]  # Am F C G
    notas = [[440, 523.25, 659.25], [349.2, 440, 523.25], [523.25, 659.25, 784], [392, 493.9, 587.3]]
    for b in range(int(dur / bar) + 1):
        s0 = b * bar; tp = T(bar)
        padn = sum(np.sin(2 * np.pi * c * tp) for c in acordes[b % 4]) / 3
        add(pad, s0, edge(padn * (0.5 + 0.5 * np.sin(np.pi * tp / bar)), 0.25, 0.25))
        for i in (0, 2): add(thump, s0 + i * beat, th_)
        for i in range(8): add(hat, s0 + i * beat / 2 + beat / 4 * 0, h * (0.35 if i % 2 == 0 else 0.7))
        for i in range(8):
            if i % 2 == 0 or rng.random() < 0.35:
                tpl = T(0.4); fr = notas[b % 4][i % 3]
                add(pluck, s0 + i * beat / 2, np.sin(2 * np.pi * fr * tpl) * np.exp(-tpl * 9) * 0.5)
    y = pad * 0.35 + thump * 0.45 + hat * 0.12 + pluck * 0.22
    y = np.tanh(y * 1.2)
    fi, fo = int(1.5 * SR), int(3.0 * SR)
    y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)
    return norm(y, 0.5)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--musica", type=float, default=80)
    a = ap.parse_args(); os.makedirs(OUT, exist_ok=True)
    filas = []
    for nombre, (fn, uso) in EFECTOS.items():
        x = fn(); save_wav(nombre, x); filas.append((nombre + ".wav", len(x) / SR, uso))
    m = cama(a.musica); wav = os.path.join(OUT, "_tmp.wav")
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m * 32767).astype("<i2").tobytes())
    mp3 = f"cama-tension-100bpm-{int(a.musica)}s.mp3"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", wav, "-c:a", "libmp3lame", "-b:a", "128k", os.path.join(OUT, mp3)], check=True)
    os.remove(wav)
    ms = cama_suave(a.musica); wav2 = os.path.join(OUT, "_tmp2.wav")
    with wave.open(wav2, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((ms * 32767).astype("<i2").tobytes())
    mp3s = f"cama-suave-100bpm-{int(a.musica)}s.mp3"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", wav2, "-c:a", "libmp3lame", "-b:a", "128k", os.path.join(OUT, mp3s)], check=True)
    os.remove(wav2); filas.append((mp3s, a.musica, "Cama suave y rítmica 100 BPM (Am-F-C-G) para ir bajo una voz; volumen 0.12–0.18. Los efectos caen bien en múltiplos de 0.3 s (corcheas)"))
    filas.append((mp3, a.musica, "Cama musical tensa 100 BPM (La menor): fondo de noticias/denuncias; volumen 0.4–0.6 en reels sin voz, 0.10–0.15 bajo una voz"))
    cat = ["# Catálogo de sonidos", "",
           "Biblioteca **original** de Ágora Video, generada con `scripts/gen_sonidos.py` (síntesis con numpy; sin muestras de terceros).",
           "**Licencia: CC0 1.0 (dominio público)**: uso libre, comercial o no, sin atribución.", "",
           "| Archivo | Duración | Uso |", "|---|---|---|"]
    cat += [f"| `{n}` | {d:.2f} s | {u} |" for n, d, u in filas]
    cat += ["", "## Cómo usarlos en un `spec.json`",
            "Las rutas son relativas a `videos/`:", "",
            "```json", '"music": {"src": "sonidos/' + mp3 + '", "volume": 0.5, "fadeOut": 2},',
            '"sfx": [{"src": "sonidos/hit.wav", "at": 1.5, "volume": 0.8}, {"src": "sonidos/whoosh.wav", "at": 4.7, "volume": 0.5}]', "```", "",
            "## Regenerar o ajustar", "`python3 scripts/gen_sonidos.py --musica 90` (duración de la cama en segundos).", "",
            "## Añadir sonidos de terceros (solo si son libres)",
            "Antes de usar un archivo ajeno, confirma su licencia *vigente* en la página de origen y anótala aquí (nombre, autor, URL, licencia). Fuentes habituales: Pixabay (Content License), Freesound (filtra por CC0), Wikimedia Commons (dominio público/CC0), YouTube Audio Library. "
            "Evita pistas comerciales o de tendencia: en Instagram/TikTok pueden generar reclamos de derechos. Este entorno bloquea esos sitios por defecto; pide habilitar el host solo cuando lo necesites."]
    open(os.path.join(OUT, "CATALOGO.md"), "w", encoding="utf-8").write("\n".join(cat) + "\n")
    for n, d, _ in filas: print(f"{n:38s} {d:6.2f} s")


if __name__ == "__main__":
    main()
