import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";

/**
 * Capas de la marca Beautyech (aditivas, no usadas por otros temas):
 *  - "text": texto en posición exacta en px (lienzo 1080x1920), fuente elegible, fundido de entrada de 4 fotogramas.
 *            `\n` = salto de línea; `_texto_` = cursiva de énfasis; `lineDelay` = fotogramas de espera entre líneas.
 *  - "veil": degradado Porcelain localizado detrás del texto (sólido hasta `solid` % de su alto y luego transparente).
 */
const fade = (frame: number, delay = 0, n = 4) => n <= 0 ? 1 : interpolate(frame - delay, [0, n], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const BrandText: React.FC<{
  text: string;
  left?: number;
  top?: number;
  width?: number;
  size?: number;
  font?: "heading" | "body" | "label";
  weight?: number;
  color?: string;
  align?: "left" | "center" | "right";
  lineHeight?: number;
  lineDelay?: number;
  fadeFrames?: number;
  duration: number;
}> = ({ text, left = 96, top = 300, width = 804, size = 80, font = "heading", weight, color, align = "left", lineHeight, lineDelay = 0, fadeFrames = 4 }) => {
  const frame = useCurrentFrame();
  const lines = text.split("\n");
  const fam = theme.fonts[font];
  const w = weight ?? (font === "heading" ? theme.weights.heading : font === "label" ? 600 : theme.weights.body);
  return (
    <div style={{ position: "absolute", left, top, width, textAlign: align, color: color ?? theme.colors.ink, fontFamily: fam, fontWeight: w, fontSize: size, lineHeight: `${lineHeight ?? Math.round(size * 1.05)}px`, letterSpacing: font === "heading" ? theme.tracking.heading : "0" }}>
      {lines.map((ln, i) => (
        <div key={i} style={{ opacity: fade(frame, i * lineDelay, fadeFrames), whiteSpace: "pre" }}>
          {ln.split(/(_[^_]+_)/g).map((p, k) =>
            p.startsWith("_") && p.endsWith("_") && p.length > 2 ? (
              <span key={k} style={{ fontFamily: theme.fonts.serif, fontStyle: "italic", fontWeight: theme.weights.serifItalic }}>
                {p.slice(1, -1)}
              </span>
            ) : (
              <span key={k}>{p}</span>
            ),
          )}
        </div>
      ))}
    </div>
  );
};

export const Veil: React.FC<{ top?: number; height?: number; color?: string; opacity?: number; solid?: number; fadeFrames?: number; duration: number }> = ({
  top = 0,
  height = 800,
  color,
  opacity = 1,
  solid = 55,
  fadeFrames = 4,
}) => {
  const frame = useCurrentFrame();
  const c = color ?? theme.colors.bg;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        height,
        opacity: opacity * fade(frame, 0, fadeFrames),
        background: `linear-gradient(180deg, ${c} 0%, ${c} ${solid}%, ${c}00 100%)`,
      }}
    />
  );
};
