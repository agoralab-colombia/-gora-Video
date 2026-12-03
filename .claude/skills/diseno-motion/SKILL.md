---
name: diseno-motion
description: Sistema de diseño y reglas de motion graphics para que los videos se vean profesionales — tipografía mixta, paleta, jerarquía, burbujas, imágenes y clips de referencia, zonas seguras y animación. Úsala al decidir cómo se ve cualquier pantalla, al cambiar la marca o al crear un componente visual nuevo.
---

# Diseño y motion profesional

Los tokens viven en `studio/src/theme.ts` (colores, fuentes, radios, zonas seguras). Cambiar ahí = cambiar la marca en todos los videos. Las fuentes son locales (`@fontsource`, cargadas en `studio/src/fonts.ts`); para añadir una: `npm i -E @fontsource/<fuente>` en `studio/`, importarla en `fonts.ts` y añadirla a `toLoad`.

## Tipografía mixta (el "look" editorial)
En `title` el texto acepta marcado:
- `*palabra*` → **Bebas Neue** gigante en color acento (la palabra clave, 1 por línea).
- `_palabra_` → **Playfair Display** itálica (matiz, emoción, contraste elegante).
- `~palabra~` → **Permanent Marker** con subrayado animado (lo "humano", la sorpresa).
- `[palabra]` → píldora de color (etiqueta, categoría).
- `|` → salto de línea.
Reglas: máximo 2 estilos especiales por titular; la base (Montserrat 800) carga el resto. Cifras con `stat` (Bebas) y datos técnicos en Space Grotesk.

## Jerarquía y composición (1080×1920)
- Zonas seguras: arriba 220 px, abajo 420 px, derecha 160 px (la UI de la app tapa eso). Revisa con `--safe`.
- Tamaños: titular 90–120, burbuja 38–48, subtítulos 70–80, créditos 22+.
- Un foco por pantalla: si hay imagen/clip grande, el texto va arriba (y≈20–28) o abajo (y≈70), nunca encima del sujeto.
- Subtítulos a y≈64–70. No pongas `lowerThird` y subtítulos al mismo tiempo en la misma franja.
- Ligeras rotaciones (−4° a 4°) en tarjetas y burbujas dan energía; nunca todo recto ni todo torcido.
- Contraste: texto blanco sobre fondo oscuro/dim; sobre video claro usa `box: true` en title o `background.dim` 0.25–0.4.

## Burbujas
- `light` = diálogo/pregunta, `accent` = dato clave, `pop` = alerta/error, `dark` = nota sobre video, `primary` = marca.
- `tail` apunta hacia quien "habla" (izquierda/derecha) o hacia la imagen (bottom). `title` pequeño arriba para "Truco 1", "Dato", "Ojo".
- Alterna lados para crear conversación; nunca más de 2 burbujas en pantalla.

## Imágenes y clips de referencia
- `frame`: `card` (evidencia, capturas), `polaroid` (personal, histórico — el caption va en letra a mano), `circle` (personas), `phone` (clips de redes/apps), `none` (recortes PNG).
- Siempre `credit` si no es material propio. Ken Burns sutil (`zoom` 1.05–1.15).
- Clips de referencia en silencio (`volume: 0`) salvo que el audio sea el punto.

## Animación
- Entradas con resorte (`pop`) 8–15 frames; salidas más rápidas (8 frames). Escalonar palabras 2–4 frames.
- Movimiento continuo suave (flotación, Ken Burns, blobs del fondo) para que nada quede muerto.
- Ritmo: sincroniza entradas con golpes de la música o con la palabra en la voz.
- Menos es más: un efecto protagonista por escena.

## Paletas alternativas (ejemplo para `background.colors`)
- Educativo calmado: `["#2EC4B6", "#6C5CE7", "#1B1D33"]`
- Energía: `["#FF5D8F", "#FFD23F", "#6C5CE7"]`
- Serio/corporativo: `["#1B1D33", "#3A4A7A", "#2EC4B6"]`
