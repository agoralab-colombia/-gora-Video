import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, smooth } from "./anim";
import { theme } from "../theme";

// Logos oficiales: entrada sobria (desvanecido + leve subida), sin rebotes ni rotaciones.
// Usa siempre la versión del logo que contraste con el fondo (blanco sobre oscuro, color/oscuro sobre placa clara).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Logo suelto: marca de agua (opacity baja, esquina) o logo protagonista (centrado, grande). */
export const Logo: React.FC<{ src: string; x?: number; y?: number; w?: number; opacity?: number; align?: "left" | "center" | "right"; duration: number }> = ({ src, x = 50, y = 30, w = 70, opacity = 1, align = "center", duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = smooth(frame, fps);
  const width = (w / 100) * 1080;
  const left = align === "left" ? (x / 100) * 1080 : align === "right" ? (x / 100) * 1080 - width : (x / 100) * 1080 - width / 2;
  return (
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        left,
        top: `${y}%`,
        width,
        transform: `translateY(calc(-50% + ${interpolate(s, [0, 1], [18, 0])}px))`,
        opacity: opacity * interpolate(s, [0, 0.8], [0, 1], clamp) * inOut(frame, fps, duration, 8),
      }}
    />
  );
};

/**
 * Bloque de créditos institucionales: rótulo ("Organizan", "Con el apoyo de") y logos alineados
 * sobre una placa clara, separados por filetes finos. Alturas por logo para equilibrar el peso visual.
 */
export const Logos: React.FC<{
  label?: string;
  items: { src: string; h?: number }[];
  plate?: "light" | "none";
  note?: string;
  y?: number;
  w?: number;
  duration: number;
}> = ({ label, items, plate = "light", note, y = 60, w, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const width = w ? (w / 100) * 1080 : 1080 - theme.safe.left - theme.safe.right;
  const left = theme.safe.left + (1080 - theme.safe.left - theme.safe.right - width) / 2;
  const light = plate === "light";
  return (
    <div style={{ position: "absolute", left, width, top: `${y}%`, transform: "translateY(-50%)", opacity: inOut(frame, fps, duration, 8) }}>
      {label ? (
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 18, opacity: interpolate(smooth(frame, fps), [0, 1], [0, 1]) }}>
          <div style={{ fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 28, letterSpacing: "0.14em", textTransform: "uppercase", color: theme.colors.ink }}>{label}</div>
          <div style={{ flex: 1, height: 2, background: theme.colors.inkSoft, opacity: 0.4 }} />
        </div>
      ) : null}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
          background: light ? "#FFFFFF" : "transparent",
          borderRadius: theme.radius.md,
          boxShadow: light ? theme.shadow : undefined,
          padding: light ? "30px 24px" : 0,
          clipPath: `inset(0 ${interpolate(smooth(frame, fps, 3), [0, 1], [100, 0])}% 0 0)`,
        }}
      >
        {items.map((it, i) => (
          <React.Fragment key={i}>
            {i > 0 ? <div style={{ width: 2, alignSelf: "stretch", background: light ? "rgba(10,26,51,0.15)" : "rgba(255,255,255,0.3)", margin: "6px 0" }} /> : null}
            <Img
              src={staticFile(it.src)}
              style={{ height: it.h ?? 120, width: "auto", opacity: interpolate(smooth(frame, fps, 8 + i * 5), [0, 1], [0, 1]), transform: `translateY(${interpolate(smooth(frame, fps, 8 + i * 5), [0, 1], [12, 0])}px)` }}
            />
          </React.Fragment>
        ))}
      </div>
      {note ? (
        <div style={{ marginTop: 16, fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 28, color: theme.colors.inkSoft, textAlign: "center", opacity: interpolate(smooth(frame, fps, 16), [0, 1], [0, 1]) }}>{note}</div>
      ) : null}
    </div>
  );
};
