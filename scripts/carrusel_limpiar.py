"""Borra el texto de la mitad superior (fondo pastel) de cada diapositiva del carrusel y arma el panel 1080x860.
Uso: python3 scripts/carrusel_limpiar.py videos/<slug> 02 03 ...  (lee fotogramas/NN.jpg, escribe NN-arriba.jpg)"""
import sys, numpy as np
from PIL import Image

OFF = 40  # el recorte superior se coloca 40 px más abajo dentro del panel de 860

def clean(path):
    im = np.asarray(Image.open(path).convert("RGB")).astype(float)[:675]
    R, G, B = im[..., 0], im[..., 1], im[..., 2]
    lum = 0.3 * R + 0.59 * G + 0.11 * B
    yy, xx = np.mgrid[0:675, 0:1080]
    dark = (lum < 120) & (yy > 245) & (yy < 565) & (xx > 140) & (xx < 940)
    pink = (R > 170) & (G < 90) & (B > 80) & (yy > 245) & (yy < 545) & (xx > 185) & (xx < 885)
    m = dark | pink
    ys, xs = np.where(m)
    y0, y1, x0, x1 = ys.min() - 18, ys.max() + 18, xs.min() - 16, xs.max() + 16
    # ajuste polinomial (grado 2) del degradado con un anillo alrededor del texto
    ring = (yy > y0 - 60) & (yy < y1 + 60) & (xx > x0 - 60) & (xx < x1 + 60) & ~((yy >= y0) & (yy <= y1) & (xx >= x0) & (xx <= x1))
    def feats(x, y):
        x = x / 1080; y = y / 675
        return np.stack([np.ones_like(x), x, y, x * x, y * y, x * y], -1)
    F = feats(xx[ring], yy[ring]); keep = np.ones(len(F), bool)
    out = im.copy()
    for c in range(3):
        v = im[..., c][ring]; k = keep.copy()
        for _ in range(3):
            coef, *_ = np.linalg.lstsq(F[k], v[k], rcond=None)
            k = np.abs(F @ coef - v) < 8
        box = (yy >= y0) & (yy <= y1) & (xx >= x0) & (xx <= x1)
        out[..., c][box] = feats(xx[box], yy[box]) @ coef
    # ruido muy leve para que no se vea "plano"
    box = (yy >= y0) & (yy <= y1) & (xx >= x0) & (xx <= x1)
    out[box] += np.random.default_rng(1).normal(0, 0.8, (box.sum(), 3))
    # fila de relleno inferior: ajuste suave del degradado (sin emojis ni bordes)
    band = (yy > 590) & (yy < 668)
    Fb = np.stack([np.ones(band.sum()), xx[band] / 1080, (xx[band] / 1080) ** 2, yy[band] / 675], -1)
    xr = np.arange(1080) / 1080
    Fr = np.stack([np.ones(1080), xr, xr ** 2, np.full(1080, 668 / 675)], -1)
    row = np.zeros((1080, 3))
    for c in range(3):
        v = im[..., c][band]; k = np.ones(len(v), bool)
        for _ in range(4):
            coef, *_ = np.linalg.lstsq(Fb[k], v[k], rcond=None)
            k = np.abs(Fb @ coef - v) < 6
        row[:, c] = Fr @ coef
    CUT = 669
    panel = np.zeros((860, 1080, 3))
    panel[OFF:OFF + CUT] = out[:CUT]
    panel[:OFF] = out[0]
    panel[OFF + CUT:] = row
    # fundido de 10 px entre la imagen y el relleno
    for i in range(10):
        a = (i + 1) / 11
        panel[OFF + CUT - 10 + i] = panel[OFF + CUT - 10 + i] * (1 - a) + row * a
    return Image.fromarray(np.clip(panel, 0, 255).astype(np.uint8))

d = sys.argv[1]
for k in sys.argv[2:]:
    clean(f"{d}/fotogramas/{k}.jpg").save(f"{d}/{k}-arriba.jpg", quality=93)
    print(k)
