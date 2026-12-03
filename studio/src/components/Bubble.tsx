import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, posStyle } from "./anim";
import { theme } from "../theme";

const getVariants = () => ({
  light: { bg: theme.colors.bubble, ink: theme.colors.bubbleInk },
  dark: { bg: "rgba(14,15,26,0.88)", ink: theme.colors.ink },
  accent: { bg: theme.colors.accent, ink: theme.colors.dark },
  pop: { bg: theme.colors.pop, ink: theme.colors.ink },
  primary: { bg: theme.colors.primary, ink: theme.colors.ink },
  cream: { bg: theme.colors.cream, ink: theme.colors.dark },
});
type Variant = keyof ReturnType<typeof getVariants>;

/** Burbuja de diálogo / dato con entrada elástica y leve flotación. */
export const Bubble: React.FC<{
  text: string;
  title?: string;
  emoji?: string;
  tail?: "left" | "right" | "bottom" | "none";
  variant?: Variant;
  size?: number;
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ text, title, emoji, tail = "left", variant = "light", size = 46, duration, rotate = -2, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps);
  const v = inOut(frame, fps, duration);
  const float = Math.sin(frame / 18) * 6;
  const c = getVariants()[variant];
  const origin = tail === "left" ? "0% 100%" : tail === "right" ? "100% 100%" : "50% 100%";
  const tailStyle: React.CSSProperties =
    tail === "none"
      ? { display: "none" }
      : {
          position: "absolute",
          bottom: -26,
          left: tail === "left" ? 50 : tail === "bottom" ? "calc(50% - 22px)" : undefined,
          right: tail === "right" ? 50 : undefined,
          width: 0,
          height: 0,
          borderLeft: "22px solid transparent",
          borderRight: "22px solid transparent",
          borderTop: `30px solid ${c.bg}`,
        };
  return (
    <div style={{ ...posStyle(p, { x: 50, y: 60, w: 70 }), transform: `translate(-50%, -50%) translateY(${float}px)`, opacity: v }}>
      <div
        style={{
          position: "relative",
          transform: `scale(${s}) rotate(${interpolate(s, [0, 1], [rotate - 8, rotate])}deg)`,
          transformOrigin: origin,
          background: c.bg,
          color: c.ink,
          borderRadius: theme.radius.lg,
          padding: `${size * 0.6}px ${size * 0.8}px`,
          boxShadow: theme.shadow,
          display: "flex",
          gap: size * 0.5,
          alignItems: "center",
        }}
      >
        {emoji ? <div style={{ fontSize: size * 1.8, lineHeight: 1 }}>{emoji}</div> : null}
        <div>
          {title ? (
            <div style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: size * 0.62, letterSpacing: 2, textTransform: "uppercase", opacity: 0.7, marginBottom: 6 }}>
              {title}
            </div>
          ) : null}
          <div style={{ fontFamily: theme.fonts.body, fontWeight: theme.weights.body, fontSize: size, lineHeight: 1.2 }}>{text}</div>
        </div>
        <div style={tailStyle} />
      </div>
    </div>
  );
};
