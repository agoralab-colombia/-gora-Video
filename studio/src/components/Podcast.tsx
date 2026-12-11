import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, posStyle } from "./anim";
import { theme } from "../theme";

/** Fondo del tema "podcast": negro con un resplandor rojo muy sutil y ondas de audio abajo. */
export const PodcastBackground: React.FC<{ waves?: boolean }> = ({ waves = true }) => {
  const frame = useCurrentFrame();
  const bars = Array.from({ length: 46 }, (_, i) => {
    const h = 14 + Math.abs(Math.sin(frame / 9 + i * 0.7) * Math.cos(frame / 23 + i * 0.31)) * 70;
    return h;
  });
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${theme.colors.primary}33 0%, transparent 55%)` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px)", backgroundSize: "36px 36px" }} />
      {waves ? <div style={{ position: "absolute", left: 40, right: 40, bottom: 150, height: 100, display: "flex", alignItems: "flex-end", gap: 8, opacity: 0.55 }}>
        {bars.map((h, i) => (
          <div key={i} style={{ flex: 1, height: h, borderRadius: 6, background: i % 5 === 0 ? theme.colors.primary : theme.colors.cool, opacity: i % 5 === 0 ? 1 : 0.45 }} />
        ))}
      </div> : null}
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

const parseEm = (text: string) => {
  // *palabra clave* => énfasis (puede abarcar varias palabras); los grupos seguidos forman una sola píldora
  const out: { w: string; em: boolean }[] = [];
  let em = false;
  text.split(" ").forEach((tok) => {
    const starts = tok.startsWith("*");
    if (starts) em = true;
    const ends = /\*[.,:;?!]*$/.test(tok);
    const clean = tok.replace(/\*/g, "");
    const last = out[out.length - 1];
    if (em && last && last.em && !starts) last.w += " " + clean;
    else out.push({ w: clean, em });
    if (ends) em = false;
  });
  return out;
};

/** Tarjeta animada del tema podcast: insignia circular con emoji/ilustración centrada arriba,
 *  rótulo, texto con palabras clave resaltadas y entrada elástica con brillo. */
export const PodCard: React.FC<{ label?: string; text: string; emoji?: string; variant?: "light" | "red" | "dark"; duration: number; y?: number; w?: number }> = ({ label, text, emoji, variant = "light", duration, y = 65, w = 88 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 13, stiffness: 150, mass: 0.8 } });
  const badge = spring({ frame: frame - 6, fps, config: { damping: 9, stiffness: 160, mass: 0.7 } });
  const out = interpolate(frame, [duration - 9, duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bob = Math.sin(frame / 14) * 5;
  const red = theme.colors.primary;
  const v = variant === "red" ? { bg: red, ink: "#fff", label: "#fff", em: "#0B0B0C", emBg: "#fff", ring: "#fff", badgeBg: "#fff" } : variant === "dark" ? { bg: "#16161A", ink: "#fff", label: red, em: "#fff", emBg: red, ring: red, badgeBg: "#fff" } : { bg: "#FFFFFF", ink: "#0B0B0C", label: red, em: "#fff", emBg: red, ring: red, badgeBg: "#fff" };
  const words = parseEm(text);
  const shine = interpolate(frame, [12, 34], [-60, 160], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = (frame % 54) / 54;
  return (
    <div style={{ position: "absolute", left: `${(100 - w) / 2}%`, top: `${y}%`, width: `${w}%`, opacity: out * Math.min(1, enter * 2), transform: `translateY(${(1 - enter) * 110 + (1 - out) * 30}px) scale(${0.9 + 0.1 * Math.min(enter, 1.04)})` }}>
      {/* insignia */}
      <div style={{ position: "absolute", left: "50%", top: -78, width: 156, height: 156, marginLeft: -78, zIndex: 3, transform: `translateY(${bob}px) scale(${Math.max(0, badge)}) rotate(${(1 - Math.min(badge, 1)) * -25}deg)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `5px solid ${v.ring}`, transform: `scale(${1 + pulse * 0.45})`, opacity: 0.55 * (1 - pulse) }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: v.badgeBg, border: `7px solid ${v.ring}`, boxShadow: "0 12px 30px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 78, lineHeight: 1 }}>{emoji}</div>
      </div>
      {/* cuerpo */}
      <div style={{ position: "relative", overflow: "hidden", background: v.bg, color: v.ink, borderRadius: 30, padding: "88px 44px 30px", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", textAlign: "center", border: variant === "dark" ? "1.5px solid rgba(255,255,255,0.18)" : undefined }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: `${interpolate(frame, [4, 22], [0, 100], { extrapolateRight: "clamp" })}%`, background: variant === "red" ? "#0B0B0C" : red }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, width: 120, left: `${shine}%`, background: "linear-gradient(100deg, transparent, rgba(255,255,255,0.35), transparent)", transform: "skewX(-18deg)" }} />
        {label ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 23, letterSpacing: "0.2em", textTransform: "uppercase", color: v.label, marginBottom: 8 }}>
            <span style={{ width: 44, height: 3, background: v.label, opacity: 0.7 }} />
            {label}
            <span style={{ width: 44, height: 3, background: v.label, opacity: 0.7 }} />
          </div>
        ) : null}
        <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 43, lineHeight: 1.24, textWrap: "balance" as React.CSSProperties["textWrap"] }}>
          {words.map((t, i) => {
            const a = spring({ frame: frame - 10 - i * 2, fps, config: { damping: 15, stiffness: 190 } });
            return (
              <span key={i} style={{ display: "inline-block", opacity: Math.min(1, a * 1.5), transform: `translateY(${(1 - Math.min(a, 1)) * 18}px)`, marginRight: "0.28em", ...(t.em ? { color: variant === "red" ? "#fff" : variant === "dark" ? "#FF4A57" : red, textDecoration: "underline", textDecorationThickness: 5, textUnderlineOffset: 7, fontWeight: 800 } : {}) }}>
                {t.w}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
