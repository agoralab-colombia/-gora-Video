"""Convierte una diapositiva 4:5 (foto arriba + texto abajo) en un fotograma 9:16 a pantalla completa.
La foto se amplía a todo el alto útil, se funde con el color del fondo y el bloque de texto se separa
del fondo original y se coloca más abajo, para que no queden vacíos.
Uso: python3 scripts/carrusel_vertical.py entrada.jpg salida.jpg --foto 860 --escala 1.6 --texto 860:1330 --y 1250 [--claro]"""
import argparse, numpy as np
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--foto", type=int, default=860, help="alto de la foto en el original (sin el texto)")
ap.add_argument("--escala", type=float, default=1.6)
ap.add_argument("--cx", type=float, default=0.5, help="centro horizontal del recorte (0-1)")
ap.add_argument("--texto", default="860:1330", help="filas del bloque de texto en el original")
ap.add_argument("--y", type=int, default=1250, help="dónde empieza el bloque de texto en el 9:16")
ap.add_argument("--claro", action="store_true", help="fondo claro (texto oscuro)")
a = ap.parse_args()

im = Image.open(a.src).convert("RGB")
W, H = 1080, 1920
t0, t1 = map(int, a.texto.split(":"))
strip = np.asarray(im.crop((0, t0, 1080, t1))).astype(float)
bgc = np.median(np.asarray(im.crop((0, 1290, 1080, 1345))).reshape(-1, 3), axis=0)

sw, sh = round(1080 * a.escala), round(a.foto * a.escala)
foto = im.crop((0, 0, 1080, a.foto)).resize((sw, sh), Image.LANCZOS)
x0 = int(np.clip(a.cx * sw - 540, 0, sw - 1080))
foto = np.asarray(foto.crop((x0, 0, x0 + 1080, sh))).astype(float)

c = np.tile(bgc, (H, W, 1)).astype(float)
fade = np.ones(sh); n = int(sh * 0.28); fade[sh - n:] = np.linspace(1, 0, n) ** 1.3
f = fade[:, None, None]
c[:sh] = foto * f + c[:sh] * (1 - f)

# separar el texto del fondo original (mediana por fila) y componer con alfa
bg = np.median(strip, axis=1, keepdims=True)
d = (bg - strip) if a.claro else (strip - bg)
alpha = np.clip((d.max(axis=2, keepdims=True) - 22) / 70, 0, 1)
h = strip.shape[0]
reg = c[a.y:a.y + h]
c[a.y:a.y + h] = reg * (1 - alpha) + strip * alpha
Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).save(a.out, quality=93)
