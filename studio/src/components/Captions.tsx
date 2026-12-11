import React, { useMemo } from "react";
import { Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions } from "@remotion/captions";
import type { Caption } from "../types";
import { palette, theme } from "../theme";
import { pop } from "./anim";

/** Subtítulos estilo TikTok: páginas de 2-4 palabras con la palabra activa resaltada. */
export const Captions: React.FC<{ data: Caption[]; style?: "karaoke" | "box" | "minimal" | "clean" | "podcast"; y?: number; color?: string; highlight?: string[]; fontSize?: number; maxChars?: number }> = ({ data, style = "karaoke", y = 68, color, highlight, fontSize, maxChars }) => {
  const { fps } = useVideoConfig();
  if (style === "podcast") return <PodcastCaptions data={data} y={y} highlight={highlight} fontSize={fontSize} maxChars={maxChars} />;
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


const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");

/** Subtítulos del tema podcast: Poppins, dentro de un marco con ancho fijo (nunca se salen),
 *  páginas cortas de máx. 2 líneas, palabras clave en píldora roja y avance palabra por palabra. */
const PodcastCaptions: React.FC<{ data: Caption[]; y: number; highlight?: string[]; fontSize?: number; maxChars?: number }> = ({ data, y, highlight = [], fontSize = 54, maxChars = 34 }) => {
  const { fps } = useVideoConfig();
  const pages = useMemo(() => {
    const out: Caption[][] = [];
    let cur: Caption[] = [];
    let len = 0;
    data.forEach((w, i) => {
      const t = w.text.trim();
      const prev = cur[cur.length - 1];
      const gap = prev ? w.startMs - prev.endMs : 0;
      const prevEnds = prev && /[.?!]$/.test(prev.text.trim());
      if (cur.length && (len + t.length + 1 > maxChars || gap > 650 || prevEnds || (len > maxChars * 0.7 && /[,;]$/.test(prev.text.trim())))) {
        out.push(cur);
        cur = [];
        len = 0;
      }
      cur.push(w);
      len += t.length + 1;
      if (i === data.length - 1) out.push(cur);
    });
    return out.filter((p) => p.length);
  }, [data, maxChars]);
  const hl = useMemo(() => new Set(highlight.map(norm)), [highlight]);
  return (
    <>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const startMs = page.length ? page[0].startMs : 0;
        const lastEnd = page[page.length - 1].endMs;
        const endMs = next ? Math.min(next[0].startMs, lastEnd + 350) : lastEnd + 350;
        const from = Math.round((startMs / 1000) * fps);
        const dur = Math.max(2, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <PodcastPage page={page} hl={hl} y={y} fontSize={fontSize} />
          </Sequence>
        );
      })}
    </>
  );
};

const PodcastPage: React.FC<{ page: Caption[]; hl: Set<string>; y: number; fontSize: number }> = ({ page, hl, y, fontSize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startMs = page[0].startMs;
  const nowMs = startMs + (frame / fps) * 1000;
  const s = pop(frame, fps);
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: `${y}%`, transform: `translateY(-50%) scale(${0.94 + 0.06 * Math.min(1, s)})`, opacity: Math.min(1, frame / 4), display: "flex", justifyContent: "center" }}>
      <div
        style={{
          maxWidth: 900,
          boxSizing: "border-box",
          padding: "16px 30px 18px",
          borderRadius: 26,
          background: "rgba(0,0,0,0.62)",
          border: "1.5px solid rgba(255,255,255,0.16)",
          boxShadow: "0 14px 34px rgba(0,0,0,0.45)",
          textAlign: "center",
          fontFamily: "'Poppins', sans-serif",
          fontSize,
          lineHeight: 1.32,
          fontWeight: 700,
          textWrap: "balance" as React.CSSProperties["textWrap"],
          overflowWrap: "break-word",
        }}
      >
        {page.map((w, k) => {
          const t = w.text.trim();
          const spoken = nowMs >= w.startMs - 40;
          const key = hl.has(norm(t));
          return (
            <React.Fragment key={k}>
              <span
                style={{
                  display: "inline-block",
                  color: key ? "#fff" : spoken ? "#fff" : "rgba(255,255,255,0.42)",
                  background: key ? (spoken ? "#E5202E" : "rgba(229,32,46,0.45)") : "transparent",
                  padding: key ? "0 12px" : 0,
                  margin: key ? "0 2px" : 0,
                  borderRadius: 14,
                  fontWeight: key ? 800 : 600,
                  transform: key && spoken ? "scale(1.04)" : undefined,
                }}
              >
                {t}
              </span>{" "}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
