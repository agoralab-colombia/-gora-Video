import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { theme } from "../theme";
import type { ShortSpec } from "../types";

export const Background: React.FC<{ bg?: ShortSpec["background"] }> = ({ bg }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  if (bg?.type === "video" && bg.src) {
    return (
      <AbsoluteFill>
        <OffthreadVideo src={staticFile(bg.src)} volume={bg.volume ?? 1} trimBefore={Math.round((bg.trimStart ?? 0) * fps)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: `rgba(0,0,0,${bg.dim ?? 0})` }} />
      </AbsoluteFill>
    );
  }
  if (bg?.type === "image" && bg.src) {
    const s = interpolate(frame, [0, 600], [1.05, 1.18]);
    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(bg.src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${s})` }} />
        <AbsoluteFill style={{ background: `rgba(0,0,0,${bg.dim ?? 0.35})` }} />
      </AbsoluteFill>
    );
  }
  if (bg?.type === "solid") {
    return <AbsoluteFill style={{ background: bg.colors?.[0] ?? theme.colors.bg }} />;
  }
  // Degradado con "blobs" de color que respiran: fondo con vida, sin distraer.
  const colors = bg?.colors ?? [theme.colors.primary, theme.colors.pop, theme.colors.cool];
  const blobs = colors.map((c, i) => {
    const t = frame / 140;
    const x = 50 + noise2D(`x${i}`, t, i) * 35;
    const y = 50 + noise2D(`y${i}`, i, t) * 40;
    return `radial-gradient(circle at ${x}% ${y}%, ${c}cc 0%, ${c}00 ${Math.max(width, height) * 0.035}%)`;
  });
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <AbsoluteFill style={{ background: blobs.join(","), filter: "blur(40px)", opacity: 0.85 }} />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "34px 34px",
        }}
      />
    </AbsoluteFill>
  );
};
