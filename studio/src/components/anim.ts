import { Easing, interpolate, spring } from "remotion";

// Curvas y helpers de animación compartidos (todo en frames).
export const pop = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 180, mass: 0.7 } });

export const smooth = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: { damping: 200 } });

/** 0→1 al entrar y 1→0 al salir (salida de `outFrames` frames). */
export const inOut = (frame: number, fps: number, duration: number, outFrames = 8) => {
  const enter = smooth(frame, fps);
  const exit = interpolate(frame, [duration - outFrames, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  return Math.min(enter, exit);
};

export const posStyle = (p: { x?: number; y?: number; w?: number }, defaults = { x: 50, y: 50, w: 80 }) => ({
  position: "absolute" as const,
  left: `${p.x ?? defaults.x}%`,
  top: `${p.y ?? defaults.y}%`,
  width: `${p.w ?? defaults.w}%`,
});
