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
    | ({ type: "title"; text: string; size?: number; color?: string; align?: "left" | "center" | "right"; stagger?: number; box?: boolean } & Pos)
    | ({ type: "bubble"; text: string; emoji?: string; tail?: "left" | "right" | "bottom" | "none"; variant?: "light" | "dark" | "accent" | "pop" | "primary"; size?: number; title?: string } & Pos)
    | ({ type: "image"; src: string; caption?: string; credit?: string; frame?: "card" | "polaroid" | "circle" | "none"; zoom?: number } & Pos)
    | ({ type: "clip"; src: string; label?: string; trimStart?: number; volume?: number; frame?: "card" | "phone" | "none"; speed?: number } & Pos)
    | { type: "lowerThird"; name: string; role?: string; color?: string }
    | ({ type: "stat"; value: number; prefix?: string; suffix?: string; label?: string; decimals?: number; color?: string } & Pos)
    | ({ type: "list"; title?: string; items: string[]; color?: string } & Pos)
    | ({ type: "emoji"; emoji: string; size?: number } & Pos)
    | { type: "flash"; color?: string }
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
  format?: "vertical" | "square" | "portrait" | "horizontal"; // 9:16, 1:1, 4:5, 16:9
  fps?: number;
  duration: number; // segundos totales
  background?: { type: "gradient" | "solid" | "video" | "image"; colors?: string[]; src?: string; volume?: number; trimStart?: number; dim?: number };
  music?: { src: string; volume?: number; fadeOut?: number };
  sfx?: { src: string; at: number; volume?: number }[];
  captions?: { data?: Caption[]; src?: string; style?: "karaoke" | "box" | "minimal"; y?: number; color?: string };
  progressBar?: boolean | string;
  safeZones?: boolean; // muestra guías (solo para previsualizar)
  layers: Layer[];
};
