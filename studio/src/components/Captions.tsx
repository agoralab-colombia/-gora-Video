import React, { useMemo } from "react";
import { Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions } from "@remotion/captions";
import type { Caption } from "../types";
import { palette, theme } from "../theme";
import { pop } from "./anim";

/** Subtítulos estilo TikTok: páginas de 2-4 palabras con la palabra activa resaltada. */
export const Captions: React.FC<{ data: Caption[]; style?: "karaoke" | "box" | "minimal" | "clean"; y?: number; color?: string }> = ({ data, style = "karaoke", y = 68, color }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(() => createTikTokStyleCaptions({ captions: data, combineTokensWithinMilliseconds: 900 }), [data]);
  return (
    <>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const from = Math.round((page.startMs / 1000) * fps);
        const endMs = next ? Math.min(next.startMs, page.startMs + page.durationMs + 400) : page.startMs + page.durationMs + 400;
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Page page={page} style={style} y={y} color={color} />
          </Sequence>
        );
      })}
    </>
  );
};

const Page: React.FC<{ page: ReturnType<typeof createTikTokStyleCaptions>["pages"][number]; style: string; y: number; color?: string }> = ({ page, style, y, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;
  const s = pop(frame, fps);
  const hi = palette(color ?? "accent");
  if (style === "clean") {
    // Estilo editorial: blanco, sin contorno, la palabra que suena pasa a negrita
    return (
      <div style={{ position: "absolute", left: theme.safe.left, right: theme.safe.right, top: `${y}%`, transform: "translateY(-50%)", textAlign: "center", opacity: Math.min(1, s * 1.5) }}>
        {page.tokens.map((t, k) => {
          const active = nowMs >= t.fromMs && nowMs < t.toMs;
          return (
            <span key={k} style={{ fontFamily: theme.fonts.body, fontWeight: active ? 800 : 400, letterSpacing: "-0.02em", fontSize: 72, lineHeight: 1.15, color: color ? (active ? hi : "#fff") : "#fff", textShadow: theme.textShadow, whiteSpace: "pre" }}>
              {t.text}
            </span>
          );
        })}
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: theme.safe.left, right: theme.safe.right, top: `${y}%`, transform: `translateY(-50%) scale(${0.85 + 0.15 * s})`, textAlign: "center" }}>
      <span
        style={{
          fontFamily: theme.fonts.heading,
          fontWeight: 900,
          fontSize: style === "minimal" ? 58 : 76,
          textTransform: style === "minimal" ? "none" : "uppercase",
          lineHeight: 1.15,
          color: "#fff",
          WebkitTextStroke: style === "karaoke" ? "3px #000" : undefined,
          paintOrder: "stroke fill",
          textShadow: style === "karaoke" ? "0 6px 0 rgba(0,0,0,0.85)" : "0 4px 16px rgba(0,0,0,0.6)",
          background: style === "box" ? "rgba(14,15,26,0.82)" : undefined,
          padding: style === "box" ? "10px 24px" : undefined,
          borderRadius: style === "box" ? 18 : undefined,
          boxDecorationBreak: "clone",
          WebkitBoxDecorationBreak: "clone",
        }}
      >
        {page.tokens.map((t, k) => {
          const active = nowMs >= t.fromMs && nowMs < t.toMs;
          return (
            <span key={k} style={{ color: active ? hi : "#fff", display: "inline-block", transform: active && style !== "minimal" ? "scale(1.12)" : undefined, whiteSpace: "pre" }}>
              {t.text}
            </span>
          );
        })}
      </span>
    </div>
  );
};
