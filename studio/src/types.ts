// Formato del guion de render: videos/<slug>/spec.json
// Los tiempos están en SEGUNDOS. Las rutas de archivos son relativas a /videos (ej. "demo/foto.jpg").

export type Pos = {
  x?: number; // centro en % del ancho (0-100)
  y?: number; // centro en % del alto (0-100)
  w?: number; // ancho en % del ancho
  rotate?: number; // grados
};

type Timed = { from: number; duration: number };

export type Layer = Timed &
  (
    | ({ type: "podvideo"; src: string; trimStart?: number; volume?: number; aspect?: number } & Pos)
    | { type: "podcard"; label?: string; text: string; emoji?: string; variant?: "light" | "red" | "dark"; y?: number; w?: number }
    | { type: "nametag"; name: string; role?: string; x?: number; y?: number }
    | { type: "contraste"; arriba: string; fondo: string; texto: string; meta?: string[]; split?: number; revela?: number }
    | { type: "fotograma"; src: string; zoom?: number; destellos?: boolean }
    | ({ type: "title"; text: string; size?: number; color?: string; align?: "left" | "center" | "right"; stagger?: number; box?: boolean } & Pos)
    | ({ type: "bubble"; text: string; emoji?: string; tail?: "left" | "right" | "bottom" | "none"; variant?: "light" | "dark" | "accent" | "pop" | "primary" | "cream"; size?: number; title?: string } & Pos)
    | ({ type: "image"; src: string; caption?: string; credit?: string; frame?: "card" | "polaroid" | "circle" | "none"; zoom?: number } & Pos)
    | ({ type: "clip"; src: string; label?: string; trimStart?: number; volume?: number; frame?: "card" | "phone" | "none"; speed?: number } & Pos)
    | { type: "lowerThird"; name: string; role?: string; color?: string }
    | ({ type: "stat"; value: number; prefix?: string; suffix?: string; label?: string; decimals?: number; color?: string } & Pos)
    | ({ type: "list"; title?: string; items: string[]; color?: string } & Pos)
    | ({ type: "emoji"; emoji: string; size?: number } & Pos)
    | { type: "flash"; color?: string }
    | ({ type: "hero"; big: string; small?: string; sub?: string; size?: number; color?: string; smallColor?: string; font?: "grotesk" | "rounded"; align?: "left" | "center" | "right"; stars?: boolean } & Pos)
    | ({ type: "select"; lines: string[]; size?: number; color?: string; highlight?: string; highlightInk?: string; cursor?: boolean; delay?: number } & Pos)
    // ── Logos oficiales (motor base) ──
    | { type: "logo"; src: string; x?: number; y?: number; w?: number; opacity?: number; align?: "left" | "center" | "right" }
    | { type: "logos"; label?: string; items: { src: string; h?: number }[]; plate?: "light" | "none"; note?: string; y?: number; w?: number }
    | { type: "footer"; src?: string; text?: string; y?: number }
    // ── Paquete institucional (noticias / corporativo) ──
    | { type: "newsbar"; tag?: string; title: string; sub?: string; live?: boolean; color?: string; y?: number }
    | ({ type: "headline"; kicker?: string; text: string; byline?: string; size?: number; color?: string; align?: "left" | "center" } & Pos)
    | { type: "ticker"; label?: string; items: string[]; speed?: number; color?: string; right?: string; live?: boolean; y?: number }
    | { type: "quote"; text: string; author: string; role?: string; source?: string; color?: string; y?: number }
    | { type: "chart"; title: string; items: { label: string; value: number }[]; unit?: string; source?: string; highlight?: number; decimals?: number; note?: string; y?: number }
    | ({ type: "article"; outlet: string; category?: string; title: string; date?: string; src?: string; rotate?: number; scale?: number } & Pos)
    | { type: "timeline"; title?: string; items: { date: string; text: string }[]; color?: string; y?: number }
    | { type: "lesson"; module?: string; lesson?: string; title: string; current?: number; total?: number; color?: string; y?: number }
    | { type: "steps"; title?: string; items: string[]; color?: string; y?: number }
    | { type: "compare"; left: { title: string; items: string[] }; right: { title: string; items: string[] }; y?: number }
    | { type: "quiz"; question: string; options: string[]; answer: number; revealAt?: number; explain?: string; y?: number }
    | { type: "ideas"; label?: string; items: string[]; color?: string; size?: number; y?: number }
    | ({ type: "callout"; label?: string; title?: string; text: string; icon?: string; color?: string } & Pos)
    | ({ type: "anim"; scene: "urna" | "voces" | "derechos" | "balanza" | "comunidad"; label?: string; bg?: string; frame?: "card" | "phone" | "none" } & Pos)
    | ({ type: "stack"; bars: { text: string; bg?: string; color?: string; size?: number }[]; size?: number; handle?: boolean; align?: "left" | "center" | "right" } & Pos)
  );

export type Caption = {
  text: string;
  startMs: number;
  endMs: number;
  timestampMs: number | null;
  confidence: number | null;
};

export type ShortSpec = {
  title?: string;
  theme?: "agora" | "vitrina" | "noticias" | "corporativo"; // sistema de diseño (studio/src/theme.ts)
  format?: "vertical" | "square" | "portrait" | "horizontal"; // 9:16, 1:1, 4:5, 16:9
  fps?: number;
  duration: number; // segundos totales
  background?: { type: "gradient" | "solid" | "video" | "image" | "studio" | "paper" | "podcast"; colors?: string[]; src?: string; volume?: number; trimStart?: number; dim?: number };
  music?: { src: string; volume?: number; fadeOut?: number };
  sfx?: { src: string; at: number; volume?: number }[];
  captions?: { data?: Caption[]; src?: string; style?: "karaoke" | "box" | "minimal" | "clean" | "podcast"; y?: number; color?: string; highlight?: string[]; fontSize?: number; maxChars?: number };
  progressBar?: boolean | string;
  safeZones?: boolean; // muestra guías (solo para previsualizar)
  layers: Layer[];
};
