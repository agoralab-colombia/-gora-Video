# Guía de estilos de edición — Ágora Video

Cómo pedirle a Claude un video y elegir su estilo de edición.

## 1. Abrir una sesión (desde el iPhone o la web)

1. Repositorio: **agoralab-colombia/-gora-video** (rama `main`).
2. Entorno: **-gora-Video**: instala solo el motor de video, las tipografías y los subtítulos automáticos.
3. Escribe tu pedido en lenguaje normal (ver abajo).

Al terminar algo que quieras conservar para todas las sesiones, pide: *"une estos cambios a `main`"*.

## 2. Los estilos

| Dile… | Estilo | Ideal para | Ejemplo en el repo |
|---|---|---|---|
| **"estilo vitrina"**, "casual", "personal" | Textos grandes tipo Instagram, texto seleccionado con cursor, barras de colores, estrellas, clips animados | Marca personal, tiendas, mensajes cercanos | `videos/democracia`, `videos/vitrina-demo` |
| **"estilo Ágora"**, "social", "llamativo" | Violeta, amarillo y rosa, burbujas de cómic, tipografías muy mezcladas | Contenido juvenil, de mucha energía | `videos/demo` |
| **"estilo noticias"**, "noticioso", "explicativo" | Azul marino, titulares en serif, rótulos de noticiero, franja de titulares abajo, gráficos con fuente | Actualidad, verificación, cultura política, el podcast | `videos/informarse-bien`, `videos/noticias-demo` |
| **"estilo contraste"**, "carrusel a reel", "tierno con conciencia" | Arriba la pregunta tierna (pastel, emojis); abajo el dato de noticia en letra blanca sobre negro difuminado, palabra por palabra, con fecha y fuente | Campañas de conciencia, carruseles de Instagram convertidos en reel | `videos/glow-up-afganistan` |
| **"estilo corporativo"**, "escuela corporativa", "formación" | Fondo claro, lecciones, pasos, "Así sí / Así no", quiz, idea clave | Capacitaciones, cursos, onboarding | `videos/corporativo-demo` |

Si no dices el estilo, Claude lo elige según el tema y pregunta cuando haya duda.

## 3. La fórmula de un buen pedido

> **Estilo** + **tema** + **duración** + **material** + **cierre**

Ejemplos para copiar:

- *"Estilo vitrina, 15 segundos, sobre la apertura de la tienda. Te envío 3 fotos. Cierra con 'Te esperamos este sábado'."*
- *"Estilo noticias, 40 segundos, explicativo sobre [tema]. Te paso capturas de [periódicos]. Firma El Laboratorio Político."*
- *"Estilo corporativo, Módulo 2 · Lección 1, sobre atención al cliente, con quiz al final."*
- *"Igual que el de democracia, pero sobre el voto joven."* (puedes tomar un video ya hecho como referencia).

## 4. Otras formas útiles

- **Mezclar estilos:** *"estilo noticias pero con los clips animados de vitrina"*.
- **Comandos rápidos** al inicio del mensaje: `/editar-video`, `/noticias-explicativas`, `/formacion-corporativa`.
- **Formato:** "para el feed (4:5)", "cuadrado" u "horizontal para YouTube". Si no dices nada, el video sale vertical (9:16).
- **Carrusel a reel:** envía las imágenes del carrusel en orden y di *"conviértelo en reel estilo contraste"*. Claude recorta cada imagen en fotogramas verticales y reescribe el dato en texto animado.
- **Estilo nuevo:** envía capturas de un reel que te guste y di *"crea un estilo nuevo llamado X"*.

## 5. Lo que más mejora el resultado

1. **Material propio:** fotos, clips o tu voz (con voz se generan subtítulos automáticos sincronizados).
2. **Noticias:** siempre capturas de pantalla o enlaces de las publicaciones originales (periódicos, comunicados, documentos). Claude las pedirá antes de editar.
3. **Marca:** logos en PNG con fondo transparente, para el cierre y como marca de agua.
4. **Datos y citas:** solo con su fuente; Claude no inventa cifras ni declaraciones.

## 6. Cómo enviar el material desde el iPhone

- **Imágenes y capturas:** adjúntalas directamente en el chat.
- **Videos:** súbelos a Google Drive y pega el enlace.
- **Archivos de menos de ~25 MB:** también se pueden subir al repo desde GitHub, en `videos/<nombre-del-video>/`.
