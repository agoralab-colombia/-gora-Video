// Tipografías locales (npm @fontsource) => no dependen de internet al renderizar.
import "@fontsource/bebas-neue/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/800.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/700-italic.css";
import "@fontsource/playfair-display/900-italic.css";
import "@fontsource/permanent-marker/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/inter-tight/300.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/inter-tight/800.css";
import "@fontsource/inter-tight/900.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/800.css";
import "@fontsource/poppins/900.css";
// Paquete institucional (noticias / corporativo)
import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/400-italic.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/source-serif-4/700.css";
import "@fontsource/source-serif-4/800.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-sans-condensed/500.css";
import "@fontsource/ibm-plex-sans-condensed/600.css";
import "@fontsource/ibm-plex-sans-condensed/700.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
// Paquete Beautyech
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import { continueRender, delayRender } from "remotion";

const toLoad = [
  "400 64px 'Bebas Neue'",
  "500 64px 'Montserrat'",
  "700 64px 'Montserrat'",
  "800 64px 'Montserrat'",
  "900 64px 'Montserrat'",
  "400 64px 'Inter'",
  "600 64px 'Inter'",
  "800 64px 'Inter'",
  "700 64px 'Playfair Display'",
  "italic 700 64px 'Playfair Display'",
  "italic 900 64px 'Playfair Display'",
  "400 64px 'Permanent Marker'",
  "500 64px 'Space Grotesk'",
  "700 64px 'Space Grotesk'",
  "500 64px 'JetBrains Mono'",
  ...[300, 400, 500, 700, 800, 900].map((w) => `${w} 64px 'Inter Tight'`),
  ...[400, 500, 800, 900].map((w) => `${w} 64px 'Poppins'`),
  ...[400, 600, 700, 800].map((w) => `${w} 64px 'Source Serif 4'`),
  "italic 400 64px 'Source Serif 4'",
  ...[400, 500, 600, 700].map((w) => `${w} 64px 'IBM Plex Sans'`),
  ...[500, 600, 700].map((w) => `${w} 64px 'IBM Plex Sans Condensed'`),
  "500 64px 'IBM Plex Mono'",
  ...[400, 500, 700, 800].map((w) => `${w} 64px 'Plus Jakarta Sans'`),
  "500 64px 'Cormorant Garamond'",
  "italic 500 64px 'Cormorant Garamond'",
  "500 64px 'Manrope'",
  "600 64px 'Manrope'",
];

let started = false;
export const ensureFonts = () => {
  if (started || typeof document === "undefined") return;
  started = true;
  const handle = delayRender("Cargando tipografías");
  Promise.all(toLoad.map((f) => document.fonts.load(f)))
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
};
