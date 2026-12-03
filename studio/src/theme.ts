// Sistemas de diseño (temas). Cada video elige uno con "theme" en su spec.json.
// `theme` es el tema activo: Short.tsx llama a applyTheme() antes de dibujar las capas.

const agora = {
  name: "agora",
  colors: {
    bg: "#0E0F1A",
    bgAlt: "#1B1D33",
    ink: "#FFFFFF",
    inkSoft: "rgba(255,255,255,0.78)",
    dark: "#0E0F1A",
    primary: "#6C5CE7", // violeta
    accent: "#FFD23F", // amarillo
    pop: "#FF5D8F", // rosa
    cool: "#2EC4B6", // turquesa
    cream: "#FFF6E0",
    bubble: "#FFFFFF",
    bubbleInk: "#0E0F1A",
  },
  fonts: {
    display: "'Bebas Neue', 'Montserrat', sans-serif", // titulares grandes, MAYÚSCULAS
    heading: "'Montserrat', sans-serif", // titulares secundarios
    light: "'Montserrat', sans-serif", // segunda línea ligera de los hero
    body: "'Inter', sans-serif", // texto de apoyo y burbujas
    serif: "'Playfair Display', serif", // énfasis elegante en _itálica_
    hand: "'Permanent Marker', cursive", // anotaciones a mano ~así~
    tech: "'Space Grotesk', sans-serif", // datos, cifras
    mono: "'JetBrains Mono', monospace", // código
    rounded: "'Poppins', sans-serif", // titulares gruesos redondeados
    label: "'Montserrat', sans-serif", // etiquetas en mayúsculas (componentes institucionales)
  },
  weights: { display: 400, heading: 800, light: 500, body: 600, rounded: 800, serifItalic: 900 },
  tracking: { display: "0.01em", heading: "0em" },
  displayUppercase: true,
  radius: { sm: 14, md: 28, lg: 44, pill: 999, box: 10 },
  shadow: "0 18px 50px rgba(0,0,0,0.35)",
  textShadow: "0 6px 24px rgba(0,0,0,0.35)",
  // Márgenes seguros para 1080x1920 (UI de TikTok/Reels/Shorts tapa arriba, abajo y a la derecha)
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};

export type Theme = typeof agora;

/**
 * "vitrina": estilo de reels de marca/tienda en Instagram (referencias del usuario, dic-2026).
 * Grotesca condensada y apretada en blanco, segunda línea ligera, cajas tipo "texto seleccionado"
 * azul periwinkle con tiradores, barras apiladas óxido + amarillo mantequilla, títulos gruesos
 * redondeados en crema con estrellas, y subtítulos limpios con la palabra clave en negrita.
 * Colores muestreados de las capturas.
 */
const vitrina: Theme = {
  name: "vitrina",
  colors: {
    bg: "#04164B", // azul noche
    bgAlt: "#010624",
    ink: "#FFFFFF",
    inkSoft: "rgba(255,255,255,0.82)",
    dark: "#1D1B1B",
    primary: "#7B93D0", // periwinkle (caja de selección)
    accent: "#F7F698", // amarillo mantequilla
    pop: "#923D07", // óxido / caramelo
    cool: "#476CE0", // azul de los tiradores
    cream: "#FCFDCB", // crema amarillenta
    bubble: "#F2F1EC", // blanco roto
    bubbleInk: "#1D1B1B",
  },
  fonts: {
    display: "'Inter Tight', sans-serif",
    heading: "'Inter Tight', sans-serif",
    light: "'Poppins', sans-serif",
    body: "'Inter Tight', sans-serif",
    serif: "'Playfair Display', serif",
    hand: "'Permanent Marker', cursive",
    tech: "'Inter Tight', sans-serif",
    mono: "'JetBrains Mono', monospace",
    rounded: "'Poppins', sans-serif",
    label: "'Inter Tight', sans-serif",
  },
  weights: { display: 800, heading: 700, light: 400, body: 500, rounded: 800, serifItalic: 900 },
  tracking: { display: "-0.045em", heading: "-0.03em" },
  displayUppercase: false,
  radius: { sm: 4, md: 10, lg: 18, pill: 999, box: 2 },
  shadow: "0 14px 36px rgba(0,0,0,0.28)",
  textShadow: "0 4px 10px rgba(0,0,0,0.35), 0 1px 2px rgba(0,0,0,0.25)",
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};

// ───────────── Paquete institucional ─────────────

/**
 * "noticias": página de noticias / explicativos. Azul marino institucional, rojo de última hora,
 * titulares en serif (Source Serif 4), rótulos en IBM Plex Sans Condensed, esquinas rectas.
 */
const noticias: Theme = {
  name: "noticias",
  colors: {
    bg: "#0A1A33",
    bgAlt: "#06101F",
    ink: "#FFFFFF",
    inkSoft: "rgba(255,255,255,0.75)",
    dark: "#0A1A33",
    primary: "#123A73", // azul institucional
    accent: "#F2C14E", // oro sobrio (resaltes, cifras)
    pop: "#D7263D", // rojo "última hora"
    cool: "#4FA3D9", // azul informativo
    cream: "#F4F1EA", // papel
    bubble: "#FFFFFF",
    bubbleInk: "#0A1A33",
  },
  fonts: {
    display: "'Source Serif 4', Georgia, serif",
    heading: "'IBM Plex Sans Condensed', sans-serif",
    light: "'IBM Plex Sans', sans-serif",
    body: "'IBM Plex Sans', sans-serif",
    serif: "'Source Serif 4', Georgia, serif",
    hand: "'Source Serif 4', Georgia, serif",
    tech: "'IBM Plex Sans Condensed', sans-serif",
    mono: "'IBM Plex Mono', monospace",
    rounded: "'IBM Plex Sans', sans-serif",
    label: "'IBM Plex Sans Condensed', sans-serif",
  },
  weights: { display: 700, heading: 700, light: 400, body: 500, rounded: 700, serifItalic: 900 },
  tracking: { display: "-0.015em", heading: "0.01em" },
  displayUppercase: false,
  radius: { sm: 2, md: 4, lg: 6, pill: 999, box: 0 },
  shadow: "0 12px 32px rgba(0,0,0,0.35)",
  textShadow: "0 2px 8px rgba(0,0,0,0.45)",
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};

/**
 * "corporativo": escuela corporativa / microlearning. Fondo claro, azul corporativo, turquesa y ámbar,
 * todo en Plus Jakarta Sans, tarjetas blancas con sombra suave. OJO: tinta oscura sobre fondo claro.
 */
const corporativo: Theme = {
  name: "corporativo",
  colors: {
    bg: "#F5F7FB",
    bgAlt: "#E9EEF7",
    ink: "#14213D",
    inkSoft: "rgba(20,33,61,0.68)",
    dark: "#14213D",
    primary: "#1F5EFF", // azul corporativo
    accent: "#FFB020", // ámbar
    pop: "#E5484D", // error / alerta
    cool: "#00A3A3", // turquesa / correcto
    cream: "#FFF8EC",
    bubble: "#FFFFFF",
    bubbleInk: "#14213D",
  },
  fonts: {
    display: "'Plus Jakarta Sans', sans-serif",
    heading: "'Plus Jakarta Sans', sans-serif",
    light: "'Plus Jakarta Sans', sans-serif",
    body: "'Plus Jakarta Sans', sans-serif",
    serif: "'Source Serif 4', Georgia, serif",
    hand: "'Plus Jakarta Sans', sans-serif",
    tech: "'Plus Jakarta Sans', sans-serif",
    mono: "'IBM Plex Mono', monospace",
    rounded: "'Plus Jakarta Sans', sans-serif",
    label: "'Plus Jakarta Sans', sans-serif",
  },
  weights: { display: 800, heading: 700, light: 400, body: 500, rounded: 800, serifItalic: 900 },
  tracking: { display: "-0.03em", heading: "-0.01em" },
  displayUppercase: false,
  radius: { sm: 10, md: 18, lg: 26, pill: 999, box: 8 },
  shadow: "0 14px 36px rgba(20,33,61,0.12)",
  textShadow: "none",
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};


// ───────────── Paquete Beautyech × Glow Skin ─────────────

/**
 * "beautyech": identidad Beautyech v1.2 para el reto Glow Skin. Fondo Porcelain, titulares Midnight Plum en
 * Cormorant Garamond Medium con énfasis en cursiva, subtítulos Manrope. Rosa Dusty Rose solo como acento.
 * OJO: tinta oscura sobre fondo claro (como "corporativo"). Ver skill `marca-beautyech`.
 */
const beautyech: Theme = {
  name: "beautyech",
  colors: {
    bg: "#FAF6F1", // Porcelain
    bgAlt: "#ECD9D8", // Rose Milk
    ink: "#382A30", // Midnight Plum
    inkSoft: "#76535D", // Soft Mocha
    dark: "#29272A", // Graphite
    primary: "#C99CA4", // Dusty Rose (acento)
    accent: "#D8C1A9", // Champagne
    pop: "#C99CA4", // Dusty Rose
    cool: "#E2DCE4", // Lavender Mist
    cream: "#E5D8C9", // Warm Sand
    bubble: "#FAF6F1",
    bubbleInk: "#382A30",
  },
  fonts: {
    display: "'Cormorant Garamond', Georgia, serif",
    heading: "'Cormorant Garamond', Georgia, serif",
    light: "'Manrope', sans-serif",
    body: "'Manrope', sans-serif",
    serif: "'Cormorant Garamond', Georgia, serif",
    hand: "'Cormorant Garamond', Georgia, serif",
    tech: "'Manrope', sans-serif",
    mono: "'IBM Plex Mono', monospace",
    rounded: "'Manrope', sans-serif",
    label: "'Manrope', sans-serif",
  },
  weights: { display: 500, heading: 500, light: 500, body: 500, rounded: 600, serifItalic: 500 },
  tracking: { display: "-0.01em", heading: "-0.01em" },
  displayUppercase: false,
  radius: { sm: 12, md: 22, lg: 36, pill: 999, box: 8 },
  shadow: "0 14px 36px rgba(56,42,48,0.14)",
  textShadow: "none",
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};

/**
 * "beautyech-pop": mismo universo pastel de Beautyech pero con letras gruesas, anchas y alegres
 * (Inter Tight / Poppins 800) como en las referencias de reels de marca. Texto claro sobre video con velo rosa;
 * caja de selección Dusty Rose con tiradores rosa Glow. Ver skill `marca-beautyech`.
 */
const beautyechPop: Theme = {
  name: "beautyech-pop",
  colors: {
    bg: "#FAF6F1",
    bgAlt: "#ECD9D8",
    ink: "#FFFFFF",
    inkSoft: "rgba(255,255,255,0.85)",
    dark: "#382A30",
    primary: "#C99CA4", // caja de selección (Dusty Rose)
    accent: "#F7E3D0",
    pop: "#E6007E", // rosa Glow
    cool: "#E6007E", // tiradores
    cream: "#FFF3E6", // letras/estrellas
    bubble: "#FFFFFF",
    bubbleInk: "#382A30",
  },
  fonts: {
    display: "'Inter Tight', sans-serif",
    heading: "'Inter Tight', sans-serif",
    light: "'Poppins', sans-serif",
    body: "'Manrope', sans-serif",
    serif: "'Playfair Display', serif",
    hand: "'Permanent Marker', cursive",
    tech: "'Inter Tight', sans-serif",
    mono: "'JetBrains Mono', monospace",
    rounded: "'Poppins', sans-serif",
    label: "'Manrope', sans-serif",
  },
  weights: { display: 800, heading: 800, light: 400, body: 500, rounded: 800, serifItalic: 700 },
  tracking: { display: "-0.045em", heading: "-0.03em" },
  displayUppercase: false,
  radius: { sm: 10, md: 22, lg: 36, pill: 999, box: 4 },
  shadow: "0 14px 36px rgba(56,42,48,0.22)",
  textShadow: "0 4px 18px rgba(56,42,48,0.45), 0 1px 3px rgba(56,42,48,0.35)",
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};

export const themes: Record<string, Theme> = { agora, vitrina, noticias, corporativo, beautyech, "beautyech-pop": beautyechPop };

export const theme: Theme = structuredClone(agora);

export const applyTheme = (name?: string) => {
  const t = themes[name ?? "agora"] ?? agora;
  if (theme.name === t.name) return;
  Object.assign(theme, structuredClone(t));
};

export const palette = (name?: string): string =>
  (name && (theme.colors as Record<string, string>)[name]) || name || theme.colors.primary;
