import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, posStyle } from "./anim";
import { theme } from "../theme";

/** Fondo del tema "podcast": negro con un resplandor rojo muy sutil y ondas de audio abajo. */
export const PodcastBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const bars = Array.from({ length: 46 }, (_, i) => {
    const h = 14 + Math.abs(Math.sin(frame / 9 + i * 0.7) * Math.cos(frame / 23 + i * 0.31)) * 70;
    return h;
  });
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${theme.colors.primary}33 0%, transparent 55%)` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px)", backgroundSize: "36px 36px" }} />
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 120, height: 100, display: "flex", alignItems: "flex-end", gap: 8, opacity: 0.55 }}>
        {bars.map((h, i) => (
          <div key={i} style={{ flex: 1, height: h, borderRadius: 6, background: i % 5 === 0 ? theme.colors.primary : theme.colors.cool, opacity: i % 5 === 0 ? 1 : 0.45 }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Tarjeta de video centrada (el corte real de la transmisión) con filete rojo. */
export const PodVideo: React.FC<{ src: string; trimStart?: number; volume?: number; aspect?: number; duration: number; x?: number; y?: number; w?: number }> = ({ src, trimStart = 0, volume = 1, aspect = 4 / 3, duration, ...p }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const v = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ ...posStyle(p, { x: 50, y: 36, w: 100 }), transform: "translate(-50%, -50%)", opacity: v }}>
      <div style={{ aspectRatio: String(aspect), overflow: "hidden", background: "#000", borderTop: `10px solid ${theme.colors.primary}`, borderBottom: `4px solid ${theme.colors.ink}`, boxShadow: theme.shadow }}>
        <OffthreadVideo src={staticFile(src)} trimBefore={Math.round(trimStart * fps)} volume={volume} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </div>
    </div>
  );
};

/** Etiqueta con nombre de quien habla: chip negro con barra roja. */
export const NameTag: React.FC<{ name: string; role?: string; duration: number; x?: number; y?: number }> = ({ name, role, duration, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = inOut(frame, fps, duration);
  const slide = interpolate(frame, [0, 10], [-40, 0], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: `${p.x ?? 6.5}%`, top: `${p.y ?? 55}%`, transform: `translateX(${slide}px)`, opacity: v }}>
      <div style={{ display: "inline-flex", alignItems: "stretch", boxShadow: theme.shadow }}>
        <div style={{ width: 14, background: theme.colors.primary }} />
        <div style={{ background: "#fff", color: "#0B0B0C", padding: "12px 28px" }}>
          <div style={{ fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 38, lineHeight: 1.1 }}>{name}</div>
          {role ? <div style={{ fontFamily: theme.fonts.body, fontWeight: 600, fontSize: 26, color: theme.colors.primary, marginTop: 2 }}>{role}</div> : null}
        </div>
      </div>
    </div>
  );
};
