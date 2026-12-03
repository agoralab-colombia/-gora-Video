// Sistema de diseño de Ágora Video. Cambia estos tokens para cambiar la marca en TODOS los videos.
export const theme = {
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
    bubble: "#FFFFFF",
    bubbleInk: "#0E0F1A",
  },
  fonts: {
    display: "'Bebas Neue', 'Montserrat', sans-serif", // titulares grandes, MAYÚSCULAS
    heading: "'Montserrat', sans-serif", // titulares secundarios, 800/900
    body: "'Inter', sans-serif", // texto de apoyo y burbujas
    serif: "'Playfair Display', serif", // énfasis elegante en _itálica_
    hand: "'Permanent Marker', cursive", // anotaciones a mano ~así~
    tech: "'Space Grotesk', sans-serif", // datos, cifras
    mono: "'JetBrains Mono', monospace", // código
  },
  radius: { sm: 14, md: 28, lg: 44, pill: 999 },
  shadow: "0 18px 50px rgba(0,0,0,0.35)",
  // Márgenes seguros para 1080x1920 (UI de TikTok/Reels/Shorts tapa arriba, abajo y a la derecha)
  safe: { top: 220, bottom: 420, left: 70, right: 160 },
};

export type Theme = typeof theme;
export const palette = (name?: string): string =>
  (name && (theme.colors as Record<string, string>)[name]) || name || theme.colors.primary;
