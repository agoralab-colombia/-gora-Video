import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// Capas "contraste" y "fotograma": reels que convierten un carrusel en video.
// contraste = panel tierno arriba (imagen) + dato de noticia en letra blanca sobre fondo negro difuminado abajo.
// fotograma = imagen vertical completa con zoom lento (portada, cierre, fuentes).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ROSA = "#E4157C";

type Word = { text: string; bold: boolean; italic: boolean; glue?: boolean };

// **negrita** y _itálica_ → palabras con estilo
const parse = (src: string): Word[] => {
  const out: Word[] = [];
  let bold = false;
  let italic = false;
  let buf = "";
  const flush = () => {
    buf.split(/(\s+)/).forEach((w) => {
      if (w && !/^\s+$/.test(w)) out.push({ text: w, bold, italic });
    });
    buf = "";
  };
  for (let i = 0; i < src.length; i++) {
    if (src.startsWith("**", i)) {
      flush();
      bold = !bold;
      i++;
    } else if (src[i] === "_") {
      flush();
      italic = !italic;
    } else buf += src[i];
  }
  flush();
  // une signos sueltos a la palabra anterior (ej. "." tras cerrar negrita)
  return out.reduce<Word[]>((acc, w) => {
    if (acc.length && /^[.,:;?!»)]+$/.test(w.text)) acc[acc.length - 1].glue = true;
    acc.push(w);
    return acc;
  }, []);
};

const Sparkle: React.FC<{ x: number; y: number; s: number; delay: number; color?: string }> = ({ x, y, s, delay, color = ROSA }) => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - delay);
  const k = 0.55 + 0.45 * Math.sin(t / 7);
  const o = interpolate(f, [delay, delay + 8], [0, 1], clamp);
  return (
    <svg width={s} height={s} viewBox="-10 -10 20 20" style={{ position: "absolute", left: x - s / 2, top: y - s / 2, opacity: o, transform: `scale(${k}) rotate(${t * 1.5}deg)` }}>
      <path d="M0,-10 C1,-2 2,-1 10,0 C2,1 1,2 0,10 C-1,2 -2,1 -10,0 C-2,-1 -1,-2 0,-10Z" fill={color} />
    </svg>
  );
};

// Pregunta tierna (Poppins 800 + palabra en Playfair itálica rosada con resaltador). "|" = salto de línea.
const Pregunta: React.FC<{ text: string; tono: "amarillo" | "rosa"; y: number }> = ({ text, tono, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = text.split("|");
  const size = lines.length > 3 ? 60 : 64;
  const barra = tono === "rosa" ? "rgba(255,232,140,0.85)" : "rgba(246,178,212,0.6)";
  return (
    <div style={{ position: "absolute", left: 140, width: 800, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: "-0.025em", color: "#2F2229" }}>
      {lines.map((line, li) => {
        const d = 4 + li * 5;
        const sp = spring({ frame: f - d, fps, config: { damping: 15, mass: 0.6 } });
        return (
          <div key={li} style={{ opacity: interpolate(f, [d, d + 8], [0, 1], clamp), transform: `translateY(${(1 - sp) * 26}px)`, filter: `blur(${interpolate(f, [d, d + 8], [5, 0], clamp)}px)` }}>
            {line.split(/(_[^_]+_)/).map((seg, si) => {
              if (!seg.startsWith("_")) return <span key={si}>{seg}</span>;
              const w = seg.slice(1, -1);
              const hd = d + 10;
              const bar = interpolate(f, [hd, hd + 12], [0, 1], clamp);
              const bob = Math.sin((f - hd) / 14) * 2.2;
              const glow = 0.25 + 0.2 * Math.sin((f - hd) / 11);
              return (
                <span key={si} style={{ position: "relative", display: "inline-block", padding: "0 0.06em" }}>
                  <span style={{ position: "absolute", left: 0, right: 0, bottom: "0.12em", height: "0.42em", background: barra, transform: `scaleX(${bar})`, transformOrigin: "left center", borderRadius: 3 }} />
                  <span
                    style={{
                      position: "relative",
                      display: "inline-block",
                      fontFamily: "'Playfair Display', serif",
                      fontStyle: "italic",
                      fontWeight: 700,
                      fontSize: "1.1em",
                      letterSpacing: "-0.01em",
                      color: ROSA,
                      transform: `translateY(${bob}px) rotate(${Math.sin((f - hd) / 19) * 1.2}deg)`,
                      textShadow: `0 0 18px rgba(228,21,124,${f > hd ? glow : 0})`,
                    }}
                  >
                    {w}
                  </span>
                  <span style={{ position: "absolute", right: -6, top: 4, width: 0, height: 0 }}>{f > hd + 8 ? <Sparkle x={0} y={0} s={24} delay={hd + 8} /> : null}</span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export const Contraste: React.FC<{
  arriba: string;
  fondo: string;
  texto: string;
  pregunta?: string; // texto tierno de arriba (si la imagen "arriba" viene sin texto)
  tono?: "amarillo" | "rosa";
  preguntaY?: number; // centro vertical de la pregunta en px
  meta?: string[];
  split?: number; // px donde empieza el panel oscuro (1080x1920)
  revela?: number; // segundos hasta que sube el panel oscuro
  duration: number;
}> = ({ arriba, fondo, texto, pregunta, tono = "amarillo", preguntaY = 505, meta = [], split = 860, revela = 1.1, duration }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = parse(texto);
  const r = Math.round(revela * fps);

  // entrada del slide y panel tierno
  const inO = interpolate(f, [0, 8], [0, 1], clamp);
  const top = spring({ frame: f, fps, config: { damping: 16, mass: 0.7 } });
  const float = Math.sin(f / 22) * 4;

  // panel oscuro sube
  const p = spring({ frame: f - r, fps, config: { damping: 20, mass: 0.8 } });
  const zoom = interpolate(f, [r, duration], [1.12, 1.0], clamp);
  const seamO = interpolate(f, [r + 6, r + 16], [0, 1], clamp);

  const t0 = r + 10;
  const step = Math.max(1.4, Math.min(3, (duration - t0 - 40) / Math.max(words.length, 1)));
  const metaStart = t0 + words.length * step + 6;
  const out = interpolate(f, [duration - 6, duration], [1, 0.0], clamp);

  return (
    <AbsoluteFill style={{ opacity: inO * (out < 1 ? 0.6 + 0.4 * out : 1), backgroundColor: "#0b0b10" }}>
      {/* panel tierno */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: split, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - top) * -40 + float}px) scale(${1.04 - 0.04 * top})` }}>
          <Img src={staticFile(arriba)} style={{ width: 1080, height: split, objectFit: "cover" }} />
          {pregunta ? <Pregunta text={pregunta} tono={tono} y={preguntaY} /> : null}
        </div>
      </div>

      {/* panel oscuro difuminado */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: split,
          width: 1080,
          height: 1920 - split,
          overflow: "hidden",
          clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
          backgroundColor: "#07070b",
        }}
      >
        <Img src={staticFile(fondo)} style={{ width: 1080, height: 1920 - split, objectFit: "cover", transform: `scale(${zoom})` }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.75) 100%)" }} />
      </div>

      {/* costura: líneas rosadas + destello */}
      <div style={{ position: "absolute", left: 0, top: split - 2, width: 1080, height: 4, display: "flex", justifyContent: "center", opacity: seamO }}>
        <div style={{ width: interpolate(f, [r + 6, r + 22], [0, 360], clamp), height: 3, background: `linear-gradient(90deg, transparent, ${ROSA}, transparent)` }} />
      </div>
      {f > r + 6 ? <Sparkle x={540} y={split} s={34} delay={r + 6} /> : null}

      {/* dato */}
      <div
        style={{
          position: "absolute",
          left: 100,
          width: 880,
          top: split,
          height: 1920 - split,
          paddingBottom: 90,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: words.length > 18 ? 60 : 68, lineHeight: 1.16, color: "#fff", textShadow: "0 3px 18px rgba(0,0,0,0.6)" }}>
          {words.map((w, i) => {
            const s = t0 + i * step;
            const o = interpolate(f, [s, s + 7], [0, 1], clamp);
            const b = interpolate(f, [s, s + 7], [8, 0], clamp);
            const y = interpolate(f, [s, s + 9], [14, 0], clamp);
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  marginRight: w.glue ? 0 : "0.24em",
                  opacity: o,
                  filter: `blur(${b}px)`,
                  transform: `translateY(${y}px)`,
                  fontWeight: w.bold ? 700 : 400,
                  fontStyle: w.italic ? "italic" : "normal",
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
        {meta.length ? (
          <div style={{ marginTop: 34, opacity: interpolate(f, [metaStart, metaStart + 10], [0, 1], clamp), transform: `translateY(${interpolate(f, [metaStart, metaStart + 12], [10, 0], clamp)}px)` }}>
            <div style={{ width: 70, height: 3, background: ROSA, margin: "0 auto 18px", borderRadius: 2 }} />
            {meta.map((m, i) => (
              <div key={i} style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: i === 0 ? 34 : 30, lineHeight: 1.3, color: i === 0 ? "#fff" : "rgba(255,255,255,0.78)", fontWeight: i === 0 ? 600 : 400 }}>
                {m}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const Fotograma: React.FC<{ src: string; zoom?: number; duration: number; destellos?: boolean }> = ({ src, zoom = 1.06, duration, destellos }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 10], [0, 1], clamp);
  const s = interpolate(f, [0, duration], [1, zoom], clamp);
  return (
    <AbsoluteFill style={{ opacity: o, backgroundColor: "#000" }}>
      <Img src={staticFile(src)} style={{ width: 1080, height: 1920, objectFit: "cover", transform: `scale(${s})` }} />
      {destellos ? (
        <>
          <Sparkle x={170} y={330} s={30} delay={8} />
          <Sparkle x={900} y={420} s={22} delay={16} color="#fff" />
          <Sparkle x={860} y={1180} s={26} delay={24} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
