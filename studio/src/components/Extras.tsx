import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, posStyle, smooth } from "./anim";
import { palette, theme } from "../theme";

/** Rótulo inferior: nombre + cargo. */
export const LowerThird: React.FC<{ name: string; role?: string; color?: string; duration: number }> = ({ name, role, color, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = smooth(frame, fps);
  const v = inOut(frame, fps, duration);
  return (
    <div style={{ position: "absolute", left: theme.safe.left, bottom: theme.safe.bottom + 40, opacity: v }}>
      <div style={{ overflow: "hidden" }}>
        <div style={{ transform: `translateX(${interpolate(s, [0, 1], [-110, 0])}%)`, background: palette(color ?? "primary"), color: "#fff", fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: 54, padding: "10px 28px", borderRadius: "18px 18px 18px 0" }}>
          {name}
        </div>
      </div>
      {role ? (
        <div style={{ overflow: "hidden" }}>
          <div style={{ transform: `translateX(${interpolate(smooth(frame, fps, 6), [0, 1], [-110, 0])}%)`, background: "#fff", color: theme.colors.dark, fontFamily: theme.fonts.body, fontWeight: 600, fontSize: 34, padding: "8px 28px", borderRadius: "0 0 18px 18px", display: "inline-block" }}>
            {role}
          </div>
        </div>
      ) : null}
    </div>
  );
};

/** Cifra que cuenta hacia arriba. */
export const Stat: React.FC<{ value: number; prefix?: string; suffix?: string; label?: string; decimals?: number; color?: string; duration: number; x?: number; y?: number; w?: number }> = ({ value, prefix = "", suffix = "", label, decimals = 0, color, duration, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = smooth(frame, fps);
  const n = interpolate(t, [0, 1], [0, value]);
  return (
    <div style={{ ...posStyle(p, { x: 50, y: 45, w: 80 }), transform: `translate(-50%,-50%) scale(${pop(frame, fps)})`, textAlign: "center", opacity: inOut(frame, fps, duration) }}>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: theme.weights.display, letterSpacing: theme.tracking.display, fontSize: 300, lineHeight: 0.9, color: palette(color ?? "accent"), textShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        {prefix}
        {n.toLocaleString("es-CO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
        {suffix}
      </div>
      {label ? <div style={{ fontFamily: theme.fonts.tech, fontWeight: 700, fontSize: 52, color: "#fff", marginTop: 10 }}>{label}</div> : null}
    </div>
  );
};

/** Lista numerada que aparece ítem por ítem a lo largo de la duración. */
export const List: React.FC<{ title?: string; items: string[]; color?: string; duration: number; x?: number; y?: number; w?: number }> = ({ title, items, color, duration, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = Math.max(8, Math.floor((duration * 0.7) / Math.max(1, items.length)));
  const c = palette(color ?? "accent");
  return (
    <div style={{ ...posStyle(p, { x: 50, y: 50, w: 82 }), transform: "translate(-50%,-50%)", opacity: inOut(frame, fps, duration) }}>
      {title ? <div style={{ fontFamily: theme.fonts.display, fontWeight: theme.weights.display, letterSpacing: theme.tracking.display, fontSize: 120, color: theme.name === "beautyech" ? theme.colors.ink : "#fff", marginBottom: 24 }}>{title}</div> : null}
      {items.map((it, i) => {
        const s = pop(frame, fps, 6 + i * step);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, marginBottom: 26, transform: `translateX(${interpolate(s, [0, 1], [-80, 0])}px)`, opacity: Math.min(1, s) }}>
            <div style={{ flex: "0 0 auto", width: 84, height: 84, borderRadius: 99, background: c, color: theme.colors.dark, fontFamily: theme.fonts.display, fontWeight: theme.weights.display, fontSize: 64, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
            <div style={{ background: "rgba(255,255,255,0.95)", color: theme.colors.dark, fontFamily: theme.fonts.body, fontWeight: 600, fontSize: 46, padding: "16px 28px", borderRadius: theme.radius.md }}>{it}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Emoji/ícono que rebota (para acentuar un momento). */
export const Emoji: React.FC<{ emoji: string; size?: number; duration: number; x?: number; y?: number; rotate?: number }> = ({ emoji, size = 200, duration, rotate = 0, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps);
  return (
    <div style={{ ...posStyle(p, { x: 80, y: 30, w: 0 }), transform: `translate(-50%,-50%) scale(${s}) rotate(${rotate + Math.sin(frame / 6) * 8}deg)`, fontSize: size, opacity: inOut(frame, fps, duration) }}>
      {emoji}
    </div>
  );
};

/** Destello de transición (corte con energía). */
export const Flash: React.FC<{ color?: string; duration: number }> = ({ color, duration }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 2, duration], [0, 0.9, 0], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: palette(color ?? "#ffffff"), opacity: o }} />;
};

/** Barra de progreso superior (retención). */
export const ProgressBar: React.FC<{ color?: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 12, background: "rgba(255,255,255,0.15)" }}>
      <div style={{ height: "100%", width: `${(frame / durationInFrames) * 100}%`, background: palette(color ?? "accent") }} />
    </div>
  );
};

/** Guías de zonas seguras (solo para revisar, nunca en el render final). */
export const SafeZones: React.FC = () => {
  const { width, height } = useVideoConfig();
  const z = theme.safe;
  const shade = "rgba(255,0,80,0.25)";
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width, height: z.top, background: shade }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, width, height: z.bottom, background: shade }} />
      <div style={{ position: "absolute", top: z.top, right: 0, width: z.right, height: height - z.top - z.bottom, background: shade }} />
      <div style={{ position: "absolute", top: z.top, left: z.left, right: z.right, bottom: z.bottom, border: "3px dashed #ff0050" }} />
    </AbsoluteFill>
  );
};
