import React from "react";
import { Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut } from "./anim";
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

export const Veil: React.FC<{ top?: number; height?: number; color?: string; opacity?: number; solid?: number; fadeFrames?: number; fadeTop?: number; duration: number }> = ({
  top = 0,
  height = 800,
  color,
  opacity = 1,
  solid = 55,
  fadeFrames = 4,
  fadeTop = 0,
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
        background: fadeTop > 0 ? `linear-gradient(180deg, ${c}00 0%, ${c} ${fadeTop}%, ${c} ${solid}%, ${c}00 100%)` : `linear-gradient(180deg, ${c} 0%, ${c} ${solid}%, ${c}00 100%)`,
      }}
    />
  );
};


/**
 * "pile": varias fotos polaroid que caen una encima de otra en secuencia; la última (la mejor) queda de portada.
 * `images` en orden de caída, `stagger` = segundos entre fotos, `rotations` = ángulo final de cada una.
 */
export const Pile: React.FC<{
  images: string[];
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  stagger?: number;
  rotations?: number[];
  offsets?: number[];
}> = ({ images, duration, x = 50, y = 55, w = 56, stagger = 0.55, rotations, offsets }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rot = rotations ?? images.map((_, i) => (i % 2 ? 5 : -6) * (1 - i * 0.12));
  const off = offsets ?? images.map((_, i) => (i % 2 ? 26 : -26) * (images.length - 1 - i) / Math.max(1, images.length - 1));
  const v = inOut(frame, fps, duration, 8);
  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: `${w}%`, transform: "translate(-50%,-50%)", opacity: v }}>
      {images.map((src, i) => {
        const f = frame - Math.round(i * stagger * fps);
        const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 120, mass: 0.9 } });
        const drop = interpolate(s, [0, 1], [-1500, 0]);
        const r = interpolate(s, [0, 1], [rot[i] + (i % 2 ? 28 : -28), rot[i]]);
        const top = i === images.length - 1;
        return (
          <div
            key={i}
            style={{
              position: i === 0 ? "relative" : "absolute",
              left: 0,
              top: 0,
              width: "100%",
              opacity: f < 0 ? 0 : 1,
              transform: `translate(${off[i]}px, ${drop}px) rotate(${r}deg)`,
              background: "#fff",
              padding: "16px 16px 64px",
              boxSizing: "border-box",
              borderRadius: 6,
              boxShadow: top ? theme.shadow : "0 10px 28px rgba(56,42,48,0.28)",
            }}
          >
            {/\.(mp4|mov|webm)$/i.test(src) ? (
              <Sequence layout="none" from={Math.max(0, Math.round(i * stagger * fps))}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 5", overflow: "hidden", borderRadius: 3 }}>
                  <OffthreadVideo src={staticFile(src)} muted style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </Sequence>
            ) : (
              <Img src={staticFile(src)} style={{ width: "100%", display: "block", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 3 }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

/** "sticker": emoji/ícono cute que entra con rebote y se mueve en bucle (float | wiggle | spin | pulse). */
export const Sticker: React.FC<{
  emoji: string;
  duration: number;
  x?: number;
  y?: number;
  size?: number;
  rotate?: number;
  motion?: "float" | "wiggle" | "spin" | "pulse";
  bg?: string;
}> = ({ emoji, duration, x = 80, y = 30, size = 150, rotate = 0, motion = "float", bg = "rgba(255,255,255,0.88)" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 9, stiffness: 150, mass: 0.7 } });
  const t = frame / fps;
  let tf = "";
  if (motion === "float") tf = `translateY(${Math.sin(t * 3) * 16}px) rotate(${Math.sin(t * 2) * 6}deg)`;
  if (motion === "wiggle") tf = `rotate(${Math.sin(t * 9) * 12}deg)`;
  if (motion === "spin") tf = `rotate(${t * 140}deg)`;
  if (motion === "pulse") tf = `scale(${1 + Math.sin(t * 7) * 0.12})`;
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size * 1.35,
        height: size * 1.35,
        transform: `translate(-50%,-50%) scale(${s}) rotate(${rotate}deg)`,
        opacity: inOut(frame, fps, duration, 8),
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: bg, boxShadow: "0 10px 26px rgba(56,42,48,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size, lineHeight: 1, transform: tf }}>
        {emoji}
      </div>
    </div>
  );
};
