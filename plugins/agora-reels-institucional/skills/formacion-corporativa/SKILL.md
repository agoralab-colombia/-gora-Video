---
name: formacion-corporativa
description: Crear microlecciones en video para escuelas corporativas, onboarding, capacitación interna o cursos — un objetivo por video, estructura pedagógica, quiz interactivo, idea clave y tema visual "corporativo". Úsala cuando el usuario pida videos de formación, e-learning, cápsulas educativas para empleados o contenido de una academia/escuela corporativa.
---

# Formación corporativa (microlearning)

Diseño: skill `diseno-institucional` (tema `corporativo`, fondo `paper`). Flujo de render: skill `editar-video`.

## Antes de guionizar, pide
- **Objetivo de aprendizaje** (uno solo, con verbo observable: "identificar", "aplicar", "evitar").
- Público (rol, nivel), nombre del programa, módulo y número de lección, duración meta (45–90 s).
- Manual de marca del cliente (colores, logo, tipografía). Si hay, crea un tema propio a partir de `corporativo`.
- Contenido fuente (política, procedimiento, curso): no inventes normas internas ni cifras de la empresa.

## Estructura de una microlección
| Tramo | Qué | Capas |
|---|---|---|
| 0–4 s | Módulo, lección y título (promesa concreta) | `lesson` |
| 4–10 s | Por qué importa (situación real del trabajo) | `callout` (label "Situación") o `headline` |
| 10–25 s | Concepto o procedimiento | `steps`, `timeline`, `chart` |
| 25–35 s | Ejemplo aplicado | `compare` (Así sí / Así no) |
| 35–45 s | Comprobación | `quiz` con `revealAt` ≈ 3 s y `explain` |
| Cierre | Idea clave + siguiente lección | `callout` ("Idea clave") + `lesson` con `current` siguiente |

## Buenas prácticas
- Un concepto por video; si hay más, divide en una serie (Lección 1, 2, 3…) con el mismo título de módulo.
- Lenguaje en segunda persona, frases cortas, ejemplos del día a día del público.
- Accesibilidad: subtítulos `box` si hay voz, contraste alto, nada de información solo por color (✓/✕ además de verde/rojo).
- `progressBar` en el color primario para reforzar la sensación de curso.
- Si el contenido es normativo (seguridad, cumplimiento, salud), cita el documento interno y su versión en un `callout` al final.
- Entrega también el texto del quiz y la idea clave en el mensaje, para que el usuario los reutilice en su LMS.
