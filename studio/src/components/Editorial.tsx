import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, posStyle, smooth } from "./anim";
import { palette, theme } from "../theme";

// Componentes editoriales inspirados en reels de marca de Instagram (tema "vitrina"),
// pero funcionan con cualquier tema porque leen los tokens activos.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Entrada "pop" estilo Instagram Edits: escala de 1.18→1, desenfoque→nítido, opacidad. */
const popIn = (frame: number, fps: number, delay = 0) => {
  const s = smooth(frame, fps, delay);
  return {
    opacity: interpolate(s, [0, 0.6], [0, 1], clamp),
    transform: `scale(${interpolate(s, [0, 1], [1.18, 1])})`,
    filter: `blur(${interpolate(s, [0, 1], [10, 0])}px)`,
  };
};

/** Estrella de 4 puntas (destellos alrededor de los títulos). */
export const Star: React.FC<{ size: number; color: string; style?: React.CSSProperties }> = ({ size, color, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <path d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0 Z" fill={color} />
  </svg>
);

/**
 * Título protagonista de dos niveles:
 *   big   → palabra enorme, grotesca apretada (o redondeada con font:"rounded")
 *   small → segunda línea ligera, alineada a la derecha del big ("en el sorteo")
 *   sub   → nota pequeña entre paréntesis debajo
 *   stars → destellos de 4 puntas alrededor
 */
export const Hero: React.FC<{
  big: string;
  small?: string;
  sub?: string;
  size?: number;
  color?: string;
  smallColor?: string;
  font?: "grotesk" | "rounded";
  align?: "left" | "center" | "right";
  stars?: boolean;
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ big, small, sub, size = 230, color, smallColor, font = "grotesk", align = "center", stars, duration, rotate = 0, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = inOut(frame, fps, duration, 6);
  const rounded = font === "rounded";
  const c = palette(color ?? (rounded ? "cream" : "ink"));
  const lines = big.split("|");
  const bigStyle: React.CSSProperties = {
    fontFamily: rounded ? theme.fonts.rounded : theme.fonts.display,
    fontWeight: rounded ? theme.weights.rounded : theme.weights.display,
    letterSpacing: rounded ? "-0.035em" : theme.tracking.display,
    textTransform: theme.displayUppercase && !rounded ? "uppercase" : "none",
    fontSize: size,
    lineHeight: 0.92,
    color: c,
    textShadow: theme.textShadow,
    whiteSpace: "nowrap",
  };
  const starC = palette(color ?? "cream");
  return (
    <div style={{ ...posStyle(p, { x: 50, y: 56, w: 90 }), transform: `translate(-50%,-50%) rotate(${rotate}deg)`, opacity: v, textAlign: align }}>
      <div style={{ display: "inline-block", position: "relative", textAlign: align }}>
        {lines.map((l, i) => (
          <div key={i} style={{ ...bigStyle, ...popIn(frame, fps, i * 4) }}>
            {l}
          </div>
        ))}
        {small ? (
          <div
            style={{
              textAlign: "right",
              fontFamily: theme.fonts.light,
              fontWeight: theme.weights.light,
              fontSize: size * 0.46,
              letterSpacing: "-0.01em",
              color: palette(smallColor ?? "ink"),
              textShadow: theme.textShadow,
              marginTop: size * 0.02,
              whiteSpace: "nowrap",
              ...popIn(frame, fps, 7 + lines.length * 3),
            }}
          >
            {small}
          </div>
        ) : null}
        {sub ? (
          <div style={{ fontFamily: theme.fonts.body, fontWeight: 500, fontSize: Math.max(38, size * 0.2), color: "#fff", textShadow: theme.textShadow, marginTop: size * 0.12, textAlign: "center", ...popIn(frame, fps, 12) }}>
            {sub}
          </div>
        ) : null}
        {stars
          ? [
              { l: "-12%", t: "38%", s: 0.42, d: 6 },
              { l: "62%", t: "-30%", s: 0.36, d: 10 },
              { l: "100%", t: "52%", s: 0.4, d: 14 },
            ].map((st, i) => {
              const k = pop(frame, fps, st.d);
              const tw = 1 + Math.sin((frame + i * 9) / 7) * 0.12;
              return (
                <Star
                  key={i}
                  size={size * st.s}
                  color={starC}
                  style={{ position: "absolute", left: st.l, top: st.t, transform: `scale(${k * tw}) rotate(${(1 - k) * 90}deg)`, filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.25))" }}
                />
              );
            })
          : null}
      </div>
    </div>
  );
};

/** Flecha de cursor de ratón. */
const Cursor: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 20 28" style={style}>
    <path d="M1 1 L1 22 L6.5 17 L10.5 26.5 L14 25 L10 15.8 L17.5 15.8 Z" fill="#fff" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

/**
 * Efecto "texto seleccionado": líneas grandes en blanco; lo que va entre [corchetes] recibe
 * una caja de selección que se barre de izquierda a derecha, con tiradores y cursor opcional.
 * Ej: lines: ["Demasiado", "[Lindas]"]
 */
export const Select: React.FC<{
  lines: string[];
  size?: number;
  color?: string;
  highlight?: string;
  highlightInk?: string;
  cursor?: boolean;
  delay?: number; // segundos antes de seleccionar
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ lines, size = 150, color, highlight, highlightInk, cursor = true, delay = 0.4, duration, rotate = 0, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = inOut(frame, fps, duration, 6);
  const sel = interpolate(frame, [delay * fps, delay * fps + 10], [0, 100], clamp);
  const hb = palette(highlight ?? "primary");
  const handle = theme.colors.cool;
  const textStyle: React.CSSProperties = {
    fontFamily: theme.fonts.display,
    fontWeight: theme.weights.display,
    letterSpacing: theme.tracking.display,
    fontSize: size,
    lineHeight: 1.02,
    color: palette(color ?? "bubble"),
    whiteSpace: "nowrap",
  };
  return (
    <div style={{ ...posStyle(p, { x: 50, y: 64, w: 90 }), transform: `translate(-50%,-50%) rotate(${rotate}deg)`, textAlign: "center", opacity: v }}>
      {lines.map((line, i) => {
        const parts = line.split(/(\[[^\]]+\])/).filter(Boolean);
        return (
          <div key={i} style={{ ...popIn(frame, fps, i * 4) }}>
            {parts.map((part, k) => {
              const isSel = part.startsWith("[");
              const txt = isSel ? part.slice(1, -1) : part;
              if (!isSel) return <span key={k} style={{ ...textStyle, textShadow: theme.textShadow }}>{txt}</span>;
              return (
                <span key={k} style={{ position: "relative", display: "inline-block", padding: `0 ${size * 0.05}px` }}>
                  <span style={{ position: "absolute", left: 0, top: "6%", bottom: "2%", width: `${sel}%`, background: hb, opacity: 0.92, borderRadius: theme.radius.box }} />
                  {sel > 0 ? (
                    <>
                      <span style={{ position: "absolute", left: -size * 0.035, top: "6%", width: size * 0.035, height: "88%", background: handle }} />
                      <span style={{ position: "absolute", left: -size * 0.075, top: `calc(6% - ${size * 0.1}px)`, width: size * 0.11, height: size * 0.11, borderRadius: 99, background: handle }} />
                      <span style={{ position: "absolute", left: `calc(${sel}% - ${size * 0.015}px)`, top: "6%", width: size * 0.035, height: "88%", background: handle }} />
                      <span style={{ position: "absolute", left: `calc(${sel}% - ${size * 0.05}px)`, bottom: `-${size * 0.08}px`, width: size * 0.11, height: size * 0.11, borderRadius: 99, background: handle }} />
                    </>
                  ) : null}
                  <span style={{ ...textStyle, position: "relative", color: sel > 0 ? palette(highlightInk ?? "cream") : textStyle.color, textShadow: sel > 0 ? "none" : theme.textShadow }}>{txt}</span>
                  {cursor ? (
                    <Cursor
                      size={size * 0.32}
                      style={{
                        position: "absolute",
                        left: `calc(${interpolate(frame, [delay * fps - 8, delay * fps + 10], [-30, 100], clamp)}% + ${size * 0.25}px)`,
                        top: `${interpolate(frame, [delay * fps - 8, delay * fps + 10], [-60, -10], clamp)}%`,
                        opacity: interpolate(frame, [delay * fps - 8, delay * fps - 2], [0, 1], clamp),
                        filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.4))",
                      }}
                    />
                  ) : null}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Barras de texto apiladas (rótulos tipo etiqueta): cada línea en su propia caja de color,
 * entrando con barrido. Ej: bars: [{text:"Noviembre", bg:"primary", color:"cream"},
 * {text:"Adelanto los regalos", bg:"pop", color:"accent"}]
 */
export const Stack: React.FC<{
  bars: { text: string; bg?: string; color?: string; size?: number }[];
  size?: number;
  handle?: boolean;
  align?: "left" | "center" | "right";
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ bars, size = 108, handle = true, align = "center", duration, rotate = 0, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = inOut(frame, fps, duration, 6);
  const defaults = [
    { bg: "primary", color: "cream" },
    { bg: "pop", color: "accent" },
    { bg: "accent", color: "dark" },
    { bg: "bubble", color: "dark" },
  ];
  return (
    <div
      style={{
        ...posStyle(p, { x: 50, y: 52, w: 92 }),
        transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : align === "left" ? "flex-start" : "flex-end",
        opacity: v,
      }}
    >
      {bars.map((b, i) => {
        const d = defaults[i % defaults.length];
        const s = smooth(frame, fps, i * 5);
        const fs = b.size ?? size * (i === 0 ? 0.92 : 1);
        return (
          <div
            key={i}
            style={{
              position: "relative",
              marginTop: i === 0 ? 0 : -fs * 0.04,
              background: palette(b.bg ?? d.bg),
              color: palette(b.color ?? d.color),
              fontFamily: theme.fonts.heading,
              fontWeight: theme.weights.heading,
              letterSpacing: theme.tracking.heading,
              fontSize: fs,
              lineHeight: 1.08,
              padding: `${fs * 0.02}px ${fs * 0.1}px ${fs * 0.06}px`,
              borderRadius: theme.radius.box,
              whiteSpace: "nowrap",
              clipPath: `inset(-40% ${interpolate(s, [0, 1], [100, 0])}% -40% -40%)`,
              boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
            }}
          >
            {b.text}
            {handle && i === 0 ? (
              <>
                <span style={{ position: "absolute", left: -fs * 0.03, top: 0, width: fs * 0.04, height: "100%", background: theme.colors.cool }} />
                <span style={{ position: "absolute", left: -fs * 0.07, top: -fs * 0.09, width: fs * 0.12, height: fs * 0.12, borderRadius: 99, background: theme.colors.cool }} />
              </>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
