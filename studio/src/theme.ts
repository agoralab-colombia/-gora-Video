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
  },
  weights: { display: 400, heading: 800, light: 500, body: 600, rounded: 800 },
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
  },
  weights: { display: 800, heading: 700, light: 400, body: 500, rounded: 800 },
  tracking: { display: "-0.045em", heading: "-0.03em" },
  displayUppercase: false,
  radius: { sm: 4, md: 10, lg: 18, pill: 999, box: 2 },
  shadow: "0 14px 36px rgba(0,0,0,0.28)",
  textShadow: "0 4px 10px rgba(0,0,0,0.35), 0 1px 2px rgba(0,0,0,0.25)",
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};

export const themes: Record<string, Theme> = { agora, vitrina };

export const theme: Theme = structuredClone(agora);

export const applyTheme = (name?: string) => {
  const t = themes[name ?? "agora"] ?? agora;
  if (theme.name === t.name) return;
  Object.assign(theme, structuredClone(t));
};

export const palette = (name?: string): string =>
  (name && (theme.colors as Record<string, string>)[name]) || name || theme.colors.primary;
