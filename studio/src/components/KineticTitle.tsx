import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, posStyle } from "./anim";
import { palette, theme } from "../theme";

/**
 * Titular cinético con tipografía mixta. Marcado dentro del texto:
 *   *palabra*   → display gigante (Bebas Neue) en color acento
 *   _palabra_   → serif itálica elegante (Playfair)
 *   ~palabra~   → marcador a mano (Permanent Marker) con subrayado animado
 *   [palabra]   → palabra dentro de una "píldora" de color
 *   |           → salto de línea
 */
type Token = { text: string; kind: "base" | "display" | "serif" | "hand" | "pill" | "br" };

export const parseMarkup = (text: string): Token[] => {
  const re = /\*([^*]+)\*|_([^_]+)_|~([^~]+)~|\[([^\]]+)\]|(\|)|([^\s*_~[\]|]+)/g;
  const out: Token[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[1]) out.push({ text: m[1], kind: "display" });
    else if (m[2]) out.push({ text: m[2], kind: "serif" });
    else if (m[3]) out.push({ text: m[3], kind: "hand" });
    else if (m[4]) out.push({ text: m[4], kind: "pill" });
    else if (m[5]) out.push({ text: "", kind: "br" });
    else if (m[6]) out.push({ text: m[6], kind: "base" });
  }
  return out;
};

export const KineticTitle: React.FC<{
  text: string;
  duration: number;
  size?: number;
  color?: string;
  align?: "left" | "center" | "right";
  stagger?: number;
  box?: boolean;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ text, duration, size = 96, color, align = "center", stagger = 3, box, rotate = 0, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tokens = parseMarkup(text);
  const visible = inOut(frame, fps, duration);
  const accent = palette(color ?? "accent");
  let i = 0;

  return (
    <div
      style={{
        ...posStyle(p, { x: 50, y: 30, w: 86 }),
        transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
        textAlign: align,
        opacity: visible,
        lineHeight: 1.05,
        padding: box ? "28px 36px" : 0,
        background: box ? "rgba(14,15,26,0.72)" : undefined,
        borderRadius: box ? theme.radius.md : undefined,
        backdropFilter: box ? "blur(12px)" : undefined,
      }}
    >
      {tokens.map((t, k) => {
        if (t.kind === "br") return <br key={k} />;
        const idx = i++;
        const s = pop(frame, fps, idx * stagger);
        const y = interpolate(s, [0, 1], [40, 0]);
        const base: React.CSSProperties = {
          display: "inline-block",
          margin: `0 ${size * 0.12}px`,
          transform: `translateY(${y}px) scale(${interpolate(s, [0, 1], [0.6, 1])})`,
          opacity: Math.min(1, s * 1.4),
          color: theme.colors.ink,
          fontFamily: theme.fonts.heading,
          fontWeight: theme.weights.heading,
          letterSpacing: theme.tracking.heading,
          fontSize: size,
          textShadow: theme.textShadow,
          verticalAlign: "middle",
        };
        if (t.kind === "display")
          return (
            <span key={k} style={{ ...base, fontFamily: theme.fonts.display, fontWeight: theme.weights.display, fontSize: size * (theme.displayUppercase ? 1.55 : 1.3), color: accent, letterSpacing: theme.tracking.display }}>
              {t.text}
            </span>
          );
        if (t.kind === "serif")
          return (
            <span key={k} style={{ ...base, fontFamily: theme.fonts.serif, fontStyle: "italic", fontWeight: theme.weights.serifItalic, fontSize: size * 1.1 }}>
              {t.text}
            </span>
          );
        if (t.kind === "hand") {
          const u = interpolate(frame, [idx * stagger + 8, idx * stagger + 22], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <span key={k} style={{ ...base, fontFamily: theme.fonts.hand, fontWeight: 400, color: theme.colors.pop, position: "relative" }}>
              {t.text}
              <span style={{ position: "absolute", left: 0, bottom: -6, height: size * 0.12, width: `${u}%`, background: theme.colors.accent, borderRadius: 99, transform: "rotate(-2deg)" }} />
            </span>
          );
        }
        if (t.kind === "pill")
          return (
            <span key={k} style={{ ...base, background: accent, color: theme.colors.dark, padding: `${size * 0.05}px ${size * 0.25}px`, borderRadius: theme.radius.pill, textShadow: "none" }}>
              {t.text}
            </span>
          );
        return (
          <span key={k} style={base}>
            {t.text}
          </span>
        );
      })}
    </div>
  );
};
