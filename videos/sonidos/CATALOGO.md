# Catálogo de sonidos

Biblioteca **original** de Ágora Video, generada con `scripts/gen_sonidos.py` (síntesis con numpy; sin muestras de terceros).
**Licencia: CC0 1.0 (dominio público)**: uso libre, comercial o no, sin atribución.

| Archivo | Duración | Uso |
|---|---|---|
| `hit.wav` | 0.90 s | Golpe grave de impacto: gancho, cifra clave, revelación |
| `whoosh.wav` | 0.70 s | Barrido de transición entre escenas |
| `pop.wav` | 0.18 s | Burbuja o tarjeta que aparece |
| `tick.wav` | 0.06 s | Tic de contador o cifra que sube |
| `stamp.wav` | 0.50 s | Sello: estado legal, dato confirmado |
| `riser.wav` | 2.00 s | Tensión creciente (2 s) antes de un golpe |
| `chime.wav` | 1.60 s | Campanilla suave de cierre / llamada a la acción |
| `glitch.wav` | 0.30 s | Fallo digital corto: dato en duda, corte brusco |
| `typewriter.wav` | 0.90 s | Teclas: texto que se escribe |
| `ping.wav` | 0.70 s | Notificación doble: dato nuevo, pregunta |
| `burbuja.wav` | 0.25 s | Burbuja suave que aparece (uso en cada burbuja de texto) |
| `tarjeta.wav` | 0.40 s | Tarjeta o titular que se desliza (cada captura de noticia) |
| `brillo.wav` | 0.60 s | Destello de tres notas: llamada a la acción, dato destacado |
| `golpe-suave.wav` | 0.35 s | Golpe grave discreto: portada grande o dato importante |
| `clic.wav` | 0.03 s | Clic de interfaz: cambios menores |
| `cama-suave-100bpm-80s.mp3` | 80.00 s | Cama suave y rítmica 100 BPM (Am-F-C-G) para ir bajo una voz; volumen 0.12–0.18. Los efectos caen bien en múltiplos de 0.3 s (corcheas) |
| `cama-tension-100bpm-80s.mp3` | 80.00 s | Cama musical tensa 100 BPM (La menor): fondo de noticias/denuncias; volumen 0.4–0.6 en reels sin voz, 0.10–0.15 bajo una voz |

## Cómo usarlos en un `spec.json`
Las rutas son relativas a `videos/`:

```json
"music": {"src": "sonidos/cama-tension-100bpm-80s.mp3", "volume": 0.5, "fadeOut": 2},
"sfx": [{"src": "sonidos/hit.wav", "at": 1.5, "volume": 0.8}, {"src": "sonidos/whoosh.wav", "at": 4.7, "volume": 0.5}]
```

## Regenerar o ajustar
`python3 scripts/gen_sonidos.py --musica 90` (duración de la cama en segundos).

## Añadir sonidos de terceros (solo si son libres)
Antes de usar un archivo ajeno, confirma su licencia *vigente* en la página de origen y anótala aquí (nombre, autor, URL, licencia). Fuentes habituales: Pixabay (Content License), Freesound (filtra por CC0), Wikimedia Commons (dominio público/CC0), YouTube Audio Library. Evita pistas comerciales o de tendencia: en Instagram/TikTok pueden generar reclamos de derechos. Este entorno bloquea esos sitios por defecto; pide habilitar el host solo cuando lo necesites.
