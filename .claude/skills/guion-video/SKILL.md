---
name: guion-video
description: Escribir guion, gancho y storyboard de videos cortos educativos, interactivos o de marca para redes sociales, y traducirlo a una línea de tiempo de capas (spec.json). Úsala al planear un video nuevo, al pedir ideas de ganchos o al reestructurar un video que no retiene.
---

# Guion y storyboard para videos cortos

## Principios de retención
- **Gancho en 0–2 s**: promesa concreta, pregunta, contradicción o resultado primero. Texto en pantalla desde el fotograma 0 (muchos ven sin sonido).
- **Un cambio visual cada 1,5–3 s**: nueva capa, zoom, burbuja, imagen o corte. Nunca más de 3 s estático.
- **Una idea por pantalla**. Máximo ~7 palabras en titulares, ~12 en burbujas.
- **Duración**: 15–35 s para alcance, 45–90 s para educativo profundo. Cortar sin piedad.
- **Cierre**: CTA claro (guardar, comentar una palabra, seguir para la parte 2) o loop que empate con el inicio.

## Estructuras
**Educativo (HPCC)**: Gancho (0–2 s) → Problema/por qué importa (2–5 s) → Contenido en 3 pasos/ideas con apoyo visual (5–25 s) → Cierre + CTA.
**Interactivo**: pregunta o mini-quiz en burbuja → pausa visual de 1–2 s ("piénsalo…" + emoji ⏳) → respuesta con `stat`/`flash` → "comenta tu respuesta".
**Mito vs. realidad**: título "MITO" (pop) / "REALIDAD" (cool) alternando con imágenes de referencia.
**Lista / Top N**: `list` o un `title` por ítem con número gigante en `*display*`.
**Antes/después o reacción**: `clip` de referencia en marco `phone` + burbujas comentando.

## Del guion a la línea de tiempo
Escribe primero una tabla:

| t (s) | Voz / idea | En pantalla (capa) | Asset |
|---|---|---|---|
| 0–2 | "¿Por qué tus videos no enganchan?" | title con *énfasis* | – |

Luego conviértela en capas de `spec.json` (ver skill `editar-video`). Reglas:
- Solapa capas 0,2–0,4 s para que las transiciones respiren.
- Usa `flash` (0,3 s) solo en cambios de sección, no en cada corte.
- Imágenes/clips de referencia siempre con `caption` o `label` y `credit` si tienen fuente.
- Si hay voz, la línea de tiempo sigue a la transcripción (captions.json): ancla cada capa a la palabra que la dispara.

## Entregable antes de editar
Muestra al usuario: gancho (2–3 opciones), tabla de storyboard y lista de assets que faltan. Espera su visto bueno si el video es largo o de cliente.
