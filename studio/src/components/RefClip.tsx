import React from "react";
import { OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, posStyle } from "./anim";
import { theme } from "../theme";

/** Clip de referencia (picture-in-picture) en tarjeta o en mockup de teléfono, con etiqueta. */
export const RefClip: React.FC<{
  src: string;
  label?: string;
  trimStart?: number;
  volume?: number;
  speed?: number;
  frame?: "card" | "phone" | "none";
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ src, label, trimStart = 0, volume = 0, speed = 1, frame: kind = "card", duration, rotate = 0, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps);
  const v = inOut(frame, fps, duration);
  const phone = kind === "phone";
  return (
    <div
      style={{
        ...posStyle(p, { x: 50, y: 45, w: phone ? 52 : 82 }),
        transform: `translate(-50%, -50%) translateY(${interpolate(s, [0, 1], [200, 0])}px) rotate(${rotate}deg)`,
        opacity: v,
      }}
    >
      <div
        style={{
          borderRadius: phone ? 60 : theme.radius.md,
          border: phone ? "18px solid #111" : kind === "card" ? "6px solid rgba(255,255,255,0.9)" : undefined,
          overflow: "hidden",
          boxShadow: kind === "none" ? undefined : theme.shadow,
          aspectRatio: phone ? "9 / 19" : undefined,
          background: "#000",
        }}
      >
        <OffthreadVideo
          src={staticFile(src)}
          trimBefore={Math.round(trimStart * fps)}
          volume={volume}
          playbackRate={speed}
          style={{ width: "100%", height: phone ? "100%" : undefined, objectFit: "cover", display: "block" }}
        />
      </div>
      {label ? (
        <div style={{ position: "absolute", top: -28, left: 28, background: theme.colors.pop, color: "#fff", fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: 34, padding: "8px 22px", borderRadius: 99, letterSpacing: 1, textTransform: "uppercase", transform: "rotate(-3deg)" }}>
          ▶ {label}
        </div>
      ) : null}
    </div>
  );
};
