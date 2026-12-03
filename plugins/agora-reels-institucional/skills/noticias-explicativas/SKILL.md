---
name: noticias-explicativas
description: Producir reels informativos tipo página de noticias o explicativo (actualidad, política pública, verificación, educación cívica) con rigor editorial — estructura, verificación de fuentes, neutralidad, citas y datos con fuente, y el tema visual "noticias". Úsala cuando el usuario pida un video de noticias, un explicativo, un resumen informativo o contenido institucional.
---

# Reels de noticias y explicativos

Diseño: skill `diseno-institucional` (tema `noticias`, fondo `studio`). Flujo de render: skill `editar-video`.

## Primer paso SIEMPRE: pedir las referencias originales
Antes de guionizar, pide al usuario **capturas de pantalla o enlaces de las publicaciones originales**
(periódicos, portales, comunicados oficiales, documentos) que respaldan cada titular, dato o cita.
- Guarda las capturas en `videos/<slug>/` y úsalas como evidencia en pantalla: capa `image`
  (`"frame":"card"`, `"credit":"Medio · fecha"`) o capa `article` con `"src"` y el nombre real del medio,
  titular textual y fecha tal como aparecen en la captura.
- Recorta la captura al titular/párrafo relevante (`convert in.png -crop WxH+X+Y out.png`) y quita la interfaz del teléfono.
- Si falta la referencia de algún titular o dato, no lo inventes: pregunta o déjalo fuera.

## Reglas editoriales (obligatorias)
1. **Nada inventado**: ni cifras, ni citas, ni fechas, ni titulares de medios reales. Si el usuario no da la fuente, pídela o marca el contenido como "ejemplo ilustrativo".
2. **Fuente en pantalla** en cada dato (`chart.source`, `quote.source`, `newsbar.sub`): institución + año o medio + fecha.
3. **Citas textuales** solo si el usuario aporta el texto exacto y su origen; si es paráfrasis, no uses comillas (usa `callout`).
4. **Neutralidad**: describe hechos, separa "qué pasó" de "qué significa"; evita adjetivos valorativos y emojis.
5. **Fechas**: indica cuándo ocurrió y cuándo se publica si el tema puede cambiar ("Actualizado: 3 dic 2026").
6. **Imágenes de terceros** con crédito; no uses logotipos ni capturas de medios reales para simular una noticia que no publicaron.
7. Si hay dudas sobre un hecho, dilo en el guion ("según…", "aún no confirmado") o no lo incluyas.

## Estructura recomendada (30–60 s)
| Tramo | Qué | Capas típicas |
|---|---|---|
| 0–4 s | Titular/pregunta + rótulo | `headline` + `newsbar` (tag "Explicado" / "Última hora") |
| 4–12 s | Contexto: qué pasó, dónde, cuándo | `newsbar` por idea, `article` o `image` de referencia, `timeline` |
| 12–25 s | Datos y voces | `chart` con fuente, `quote` verificada, `stat` |
| 25–35 s | Qué significa / qué sigue | `steps` o `callout` |
| Cierre | Fuente principal + CTA sobrio ("Sigue para más explicativos") | `newsbar` con `sub` de fuentes |
`ticker` opcional durante todo el video con titulares secundarios (propios, verificados).

## Formatos de serie
- **Explicado**: un tema en 3 claves. **Última hora**: `live: true`, 15–25 s, solo hechos confirmados.
- **Verificado**: afirmación → `compare` (Lo que se dice / Lo que muestran los datos) → fuente.
- **Línea de tiempo**: `timeline` con 3–5 hitos y fuente al pie.

## Antes de entregar
Pasa la skill `qa-video` y además: lista todas las cifras/citas del spec con su fuente y muéstrala al usuario para que confirme.
