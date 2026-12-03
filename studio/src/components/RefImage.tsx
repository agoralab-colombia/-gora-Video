import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, posStyle } from "./anim";
import { theme } from "../theme";

/** Imagen de referencia en tarjeta / polaroid / círculo, con Ken Burns y crédito de fuente. */
export const RefImage: React.FC<{
  src: string;
  caption?: string;
  credit?: string;
  frame?: "card" | "polaroid" | "circle" | "none";
  zoom?: number;
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ src, caption, credit, frame: kind = "card", zoom = 1.12, duration, rotate = 0, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps);
  const v = inOut(frame, fps, duration);
  const kb = interpolate(frame, [0, duration], [1, zoom]);
  const isPolaroid = kind === "polaroid";
  const isCircle = kind === "circle";
  return (
    <div
      style={{
        ...posStyle(p, { x: 50, y: 45, w: 78 }),
        transform: `translate(-50%, -50%) scale(${interpolate(s, [0, 1], [0.7, 1])}) rotate(${interpolate(s, [0, 1], [rotate + 10, rotate])}deg)`,
        opacity: v,
      }}
    >
      <div
        style={{
          background: isPolaroid ? "#fff" : "transparent",
          padding: isPolaroid ? "22px 22px 90px" : 0,
          borderRadius: isCircle ? "50%" : kind === "none" ? 0 : theme.radius.md,
          boxShadow: kind === "none" ? undefined : theme.shadow,
          border: kind === "card" ? "6px solid rgba(255,255,255,0.9)" : isCircle ? `10px solid ${theme.colors.accent}` : undefined,
          overflow: "hidden",
          position: "relative",
          aspectRatio: isCircle ? "1 / 1" : undefined,
        }}
      >
        <div style={{ overflow: "hidden", borderRadius: isPolaroid ? 6 : 0, height: isCircle ? "100%" : undefined }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: isCircle ? "100%" : undefined, objectFit: "cover", display: "block", transform: `scale(${kb})` }} />
        </div>
        {isPolaroid && caption ? (
          <div style={{ position: "absolute", bottom: 18, left: 0, right: 0, textAlign: "center", fontFamily: theme.fonts.hand, fontSize: 44, color: "#222" }}>{caption}</div>
        ) : null}
        {credit ? (
          <div style={{ position: "absolute", right: 14, bottom: isPolaroid ? 96 : 14, background: "rgba(0,0,0,0.6)", color: "#fff", fontFamily: theme.fonts.body, fontSize: 22, padding: "4px 12px", borderRadius: 99 }}>
            {credit}
          </div>
        ) : null}
      </div>
      {!isPolaroid && caption ? (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <span style={{ background: theme.colors.accent, color: theme.colors.dark, fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 40, padding: "8px 22px", borderRadius: 99 }}>{caption}</span>
        </div>
      ) : null}
    </div>
  );
};
