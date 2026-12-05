import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, smooth } from "./anim";
import { palette, theme } from "../theme";

// Paquete institucional: componentes sobrios para noticias/explicativos y formación corporativa.
// Leen los tokens del tema activo (pensados para "noticias" y "corporativo").

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const W = () => 1080 - theme.safe.left - theme.safe.right; // ancho útil

/** Subida suave con opacidad (entrada estándar del paquete). */
const rise = (frame: number, fps: number, delay = 0, dist = 40): React.CSSProperties => {
  const s = smooth(frame, fps, delay);
  return { opacity: interpolate(s, [0, 0.7], [0, 1], clamp), transform: `translateY(${interpolate(s, [0, 1], [dist, 0])}px)` };
};
/** Barrido de izquierda a derecha. */
const wipe = (frame: number, fps: number, delay = 0): React.CSSProperties => ({
  clipPath: `inset(-20% ${interpolate(smooth(frame, fps, delay), [0, 1], [100, 0])}% -20% -2%)`,
});

const Block: React.FC<{ y?: number; x?: number; w?: number; duration: number; children: React.ReactNode; center?: boolean }> = ({ y = 50, x, w, duration, children, center }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const width = w ? (w / 100) * 1080 : W();
  const left = x !== undefined ? (x / 100) * 1080 - width / 2 : theme.safe.left;
  return (
    <div style={{ position: "absolute", left, width, top: `${y}%`, transform: "translateY(-50%)", opacity: inOut(frame, fps, duration, 6), textAlign: center ? "center" : "left" }}>
      {children}
    </div>
  );
};

const Label: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color, style }) => (
  <div style={{ fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", textTransform: "uppercase", color: palette(color ?? "accent"), ...style }}>{children}</div>
);

const card: () => React.CSSProperties = () => ({
  background: theme.colors.bubble,
  color: theme.colors.bubbleInk,
  borderRadius: theme.radius.md,
  boxShadow: theme.shadow,
});

type Pos = { x?: number; y?: number; w?: number; duration: number };

/** Rótulo de noticiero: etiqueta (ÚLTIMA HORA / EXPLICADO), titular en barra blanca y franja de fuente/fecha. */
export const NewsBar: React.FC<Pos & { tag?: string; title: string; sub?: string; live?: boolean; color?: string }> = ({ tag = "Explicado", title, sub, live, color, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Block y={p.y ?? 66} duration={p.duration}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 14, background: palette(color ?? "pop"), color: "#fff", padding: "8px 20px", fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 32, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: theme.radius.box, ...wipe(frame, fps) }}>
        {live ? <span style={{ width: 18, height: 18, borderRadius: 99, background: "#fff", opacity: 0.5 + 0.5 * Math.sin(frame / 4) }} /> : null}
        {tag}
      </div>
      <div style={{ ...card(), borderRadius: theme.radius.box, padding: "18px 26px", fontFamily: theme.fonts.heading, fontWeight: 700, fontSize: 56, lineHeight: 1.08, letterSpacing: theme.tracking.heading, ...wipe(frame, fps, 4) }}>{title}</div>
      {sub ? (
        <div style={{ display: "inline-block", background: theme.colors.primary, color: "#fff", padding: "8px 24px", fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 28, ...wipe(frame, fps, 9) }}>{sub}</div>
      ) : null}
    </Block>
  );
};

/** Titular editorial: antetítulo con filete, titular serif línea a línea y firma. `|` = salto de línea. */
export const Headline: React.FC<Pos & { kicker?: string; text: string; byline?: string; size?: number; color?: string; align?: "left" | "center" }> = ({ kicker, text, byline, size = 96, color, align = "left", ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = text.split("|");
  const rule = interpolate(smooth(frame, fps), [0, 1], [0, 120]);
  return (
    <Block y={p.y ?? 40} x={p.x} w={p.w} duration={p.duration} center={align === "center"}>
      {kicker ? (
        <div style={{ display: "flex", alignItems: "center", gap: 18, justifyContent: align === "center" ? "center" : "flex-start", marginBottom: 22 }}>
          <div style={{ width: rule, height: 6, background: palette(color ?? "accent") }} />
          <Label color={color}>{kicker}</Label>
        </div>
      ) : null}
      {lines.map((l, i) => (
        <div key={i} style={{ overflow: "hidden", paddingBottom: size * 0.08 }}>
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: theme.weights.display,
              letterSpacing: theme.tracking.display,
              fontSize: size,
              lineHeight: 1.04,
              color: theme.colors.ink,
              transform: `translateY(${interpolate(smooth(frame, fps, 4 + i * 4), [0, 1], [110, 0])}%)`,
            }}
          >
            {l}
          </div>
        </div>
      ))}
      {byline ? <div style={{ marginTop: 18, fontFamily: theme.fonts.body, fontSize: 32, color: theme.colors.inkSoft, ...rise(frame, fps, 12, 16) }}>{byline}</div> : null}
    </Block>
  );
};

/**
 * Cintillo de noticiero: filete superior dorado, etiqueta con corte diagonal (punto "en vivo" opcional),
 * banda oscura con titulares en mayúsculas separados por cuadros de color y recuadro fijo a la derecha.
 */
export const Ticker: React.FC<Pos & { label?: string; items: string[]; speed?: number; color?: string; right?: string; live?: boolean }> = ({ label = "En breve", items, speed = 3.2, color, right, live = true, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = palette(color ?? "pop");
  const H = 84;
  const unit = items.join("").length * 16 + items.length * 70;
  const reps = Math.ceil((p.duration * speed + 1400) / Math.max(200, unit)) + 1;
  const enter = smooth(frame, fps);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: `${p.y ?? 76}%`, height: H, opacity: inOut(frame, fps, p.duration, 6) }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -4, height: 4, background: theme.colors.accent, transform: `scaleX(${enter})`, transformOrigin: "left" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${theme.colors.primary} 0%, ${theme.colors.bgAlt} 100%)`, boxShadow: "0 -8px 24px rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 6%, #000 94%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 6%, #000 94%, transparent 100%)" }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, display: "flex", alignItems: "center", whiteSpace: "nowrap", transform: `translateX(${260 - frame * speed}px)` }}>
          {Array.from({ length: reps }).flatMap((_, r) =>
            items.map((it, i) => (
              <span key={`${r}-${i}`} style={{ display: "inline-flex", alignItems: "center" }}>
                <span style={{ width: 12, height: 12, background: c, margin: "0 26px" }} />
                <span style={{ fontFamily: theme.fonts.label, fontWeight: 600, fontSize: 30, letterSpacing: "0.04em", textTransform: "uppercase", color: "#fff" }}>{it}</span>
              </span>
            )),
          )}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", gap: 14, padding: "0 46px 0 60px", background: c, clipPath: `polygon(0 0, 100% 0, calc(100% - 26px) 100%, 0 100%)`, transform: `translateX(${interpolate(enter, [0, 1], [-100, 0])}%)` }}>
        {live ? <span style={{ width: 16, height: 16, borderRadius: 99, background: "#fff", opacity: 0.45 + 0.55 * Math.abs(Math.sin(frame / 10)) }} /> : null}
        <span style={{ fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 32, letterSpacing: "0.12em", textTransform: "uppercase", color: "#fff" }}>{label}</span>
      </div>
      {right ? (
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", padding: "0 36px 0 46px", background: theme.colors.bubble, clipPath: "polygon(26px 0, 100% 0, 100% 100%, 0 100%)", transform: `translateX(${interpolate(enter, [0, 1], [100, 0])}%)` }}>
          <span style={{ fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 30, letterSpacing: "0.06em", color: theme.colors.bubbleInk }}>{right}</span>
        </div>
      ) : null}
    </div>
  );
};

/** Cita textual: comillas grandes, texto serif en itálica, autor y fuente. Usar solo citas reales y verificadas. */
export const Quote: React.FC<Pos & { text: string; author: string; role?: string; source?: string; color?: string }> = ({ text, author, role, source, color, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <Block y={p.y ?? 45} duration={p.duration}>
      <div style={{ fontFamily: theme.fonts.serif, fontWeight: 700, fontSize: 260, lineHeight: 0.6, height: 120, color: palette(color ?? "accent"), transform: `scale(${pop(frame, fps)})`, transformOrigin: "left top" }}>“</div>
      <div style={{ fontFamily: theme.fonts.serif, fontStyle: "italic", fontWeight: 400, fontSize: 62, lineHeight: 1.2, color: theme.colors.ink }}>
        {words.map((w, i) => (
          <span key={i} style={{ opacity: interpolate(frame, [6 + i * 1.6, 12 + i * 1.6], [0.12, 1], clamp) }}>
            {w}{" "}
          </span>
        ))}
      </div>
      <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 20, ...rise(frame, fps, 10 + words.length * 1.6, 20) }}>
        <div style={{ width: 60, height: 4, background: palette(color ?? "accent") }} />
        <div>
          <div style={{ fontFamily: theme.fonts.heading, fontWeight: 700, fontSize: 38, color: theme.colors.ink }}>{author}</div>
          {role ? <div style={{ fontFamily: theme.fonts.body, fontSize: 28, color: theme.colors.inkSoft }}>{role}</div> : null}
        </div>
      </div>
      {source ? <div style={{ marginTop: 18, fontFamily: theme.fonts.body, fontSize: 24, color: theme.colors.inkSoft, ...rise(frame, fps, 18 + words.length * 1.6, 10) }}>Fuente: {source}</div> : null}
    </Block>
  );
};

/** Gráfico de barras horizontal con fuente obligatoria (si falta, lo marca en rojo). */
export const Chart: React.FC<Pos & { title: string; items: { label: string; value: number }[]; unit?: string; source?: string; highlight?: number; decimals?: number; note?: string }> = ({ title, items, unit = "", source, highlight, decimals = 0, note, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <Block y={p.y ?? 48} duration={p.duration}>
      <div style={{ ...card(), padding: "40px 40px 30px", ...rise(frame, fps) }}>
        <div style={{ fontFamily: theme.fonts.heading, fontWeight: 700, fontSize: 46, lineHeight: 1.1, marginBottom: 30, letterSpacing: theme.tracking.heading }}>{title}</div>
        {items.map((it, i) => {
          const g = interpolate(smooth(frame, fps, 6 + i * 4), [0, 1], [0, 1]);
          const hi = i === highlight;
          return (
            <div key={i} style={{ marginBottom: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: theme.fonts.body, fontWeight: hi ? 700 : 500, fontSize: 32, marginBottom: 8 }}>
                <span>{it.label}</span>
                <span style={{ fontFamily: theme.fonts.mono, fontWeight: 500 }}>
                  {(it.value * g).toLocaleString("es-CO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
                  {unit}
                </span>
              </div>
              <div style={{ height: 30, background: "rgba(0,0,0,0.07)", borderRadius: theme.radius.sm }}>
                <div style={{ height: "100%", width: `${(it.value / max) * 100 * g}%`, background: hi ? theme.colors.pop : theme.colors.primary, borderRadius: theme.radius.sm }} />
              </div>
            </div>
          );
        })}
        <div style={{ marginTop: 10, fontFamily: theme.fonts.body, fontSize: 24, color: source ? "rgba(0,0,0,0.55)" : theme.colors.pop, fontWeight: source ? 400 : 700 }}>
          {source ? `Fuente: ${source}` : "⚠ Falta la fuente de estos datos"}
          {note ? ` · ${note}` : ""}
        </div>
      </div>
    </Block>
  );
};

/** Tarjeta de artículo/nota de referencia (medio, sección, titular, fecha, imagen opcional) con resaltado. */
export const Article: React.FC<Pos & { outlet: string; category?: string; title: string; date?: string; src?: string; rotate?: number; scale?: number }> = ({ outlet, category, title, date, src, rotate = -1.5, scale = 1, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = smooth(frame, fps);
  const mark = interpolate(frame, [16, 30], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Block y={p.y ?? 40} x={p.x ?? 50} w={p.w ?? 80} duration={p.duration}>
      <div style={{ ...card(), borderRadius: theme.radius.sm, overflow: "hidden", transform: `translateY(${interpolate(s, [0, 1], [160, 0])}px) rotate(${rotate}deg) scale(${scale})`, opacity: s }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 28px", borderBottom: "2px solid rgba(0,0,0,0.08)" }}>
          <div style={{ fontFamily: theme.fonts.serif, fontWeight: 800, fontSize: 40 }}>{outlet}</div>
          {category ? <div style={{ fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 22, letterSpacing: "0.1em", textTransform: "uppercase", color: theme.colors.pop }}>{category}</div> : null}
        </div>
        {src ? <Img src={staticFile(src)} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }} /> : null}
        <div style={{ padding: "22px 28px 26px" }}>
          <div style={{ fontFamily: theme.fonts.serif, fontWeight: 700, fontSize: 48, lineHeight: 1.15 }}>
            <span style={{ backgroundImage: `linear-gradient(${theme.colors.accent}99, ${theme.colors.accent}99)`, backgroundRepeat: "no-repeat", backgroundSize: `${mark}% 42%`, backgroundPosition: "0 88%" }}>{title}</span>
          </div>
          {date ? <div style={{ marginTop: 14, fontFamily: theme.fonts.body, fontSize: 24, color: "rgba(0,0,0,0.5)" }}>{date}</div> : null}
        </div>
      </div>
    </Block>
  );
};

/** Línea de tiempo vertical: la línea se dibuja y cada hito aparece en orden. */
export const Timeline: React.FC<Pos & { title?: string; items: { date: string; text: string }[]; color?: string }> = ({ title, items, color, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = Math.max(6, Math.floor((p.duration * 0.6) / Math.max(1, items.length)));
  const c = palette(color ?? "accent");
  return (
    <Block y={p.y ?? 50} duration={p.duration}>
      {title ? <div style={{ fontFamily: theme.fonts.display, fontWeight: theme.weights.display, fontSize: 72, letterSpacing: theme.tracking.display, color: theme.colors.ink, marginBottom: 34, ...rise(frame, fps) }}>{title}</div> : null}
      <div style={{ position: "relative", paddingLeft: 70 }}>
        <div style={{ position: "absolute", left: 18, top: 10, width: 5, background: c, opacity: 0.6, height: `${interpolate(frame, [0, step * items.length], [0, 100], clamp)}%` }} />
        {items.map((it, i) => {
          const s = pop(frame, fps, 4 + i * step);
          return (
            <div key={i} style={{ position: "relative", marginBottom: 40, ...rise(frame, fps, 4 + i * step, 24) }}>
              <div style={{ position: "absolute", left: -66, top: 6, width: 36, height: 36, borderRadius: 99, background: c, transform: `scale(${s})`, border: `6px solid ${theme.colors.bg}` }} />
              <Label color={color}>{it.date}</Label>
              <div style={{ fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 40, lineHeight: 1.25, color: theme.colors.ink, marginTop: 6 }}>{it.text}</div>
            </div>
          );
        })}
      </div>
    </Block>
  );
};

/** Cabecera de lección (escuela corporativa): chip de módulo, título y progreso por segmentos. */
export const Lesson: React.FC<Pos & { module?: string; lesson?: string; title: string; current?: number; total?: number; color?: string }> = ({ module, lesson, title, current = 1, total = 3, color, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = palette(color ?? "primary");
  return (
    <Block y={p.y ?? 40} duration={p.duration}>
      <div style={{ display: "flex", gap: 12, ...rise(frame, fps, 0, 20) }}>
        {module ? <div style={{ background: c, color: "#fff", fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 28, padding: "10px 22px", borderRadius: theme.radius.pill }}>{module}</div> : null}
        {lesson ? <div style={{ background: theme.colors.bubble, color: c, fontFamily: theme.fonts.label, fontWeight: 700, fontSize: 28, padding: "10px 22px", borderRadius: theme.radius.pill, boxShadow: theme.shadow }}>{lesson}</div> : null}
      </div>
      <div style={{ marginTop: 30, fontFamily: theme.fonts.display, fontWeight: theme.weights.display, fontSize: 104, lineHeight: 1.02, letterSpacing: theme.tracking.display, color: theme.colors.ink }}>
        {title.split("|").map((l, i) => (
          <div key={i} style={rise(frame, fps, 4 + i * 4)}>
            {l}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 40 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{ flex: 1, height: 14, borderRadius: 99, background: "rgba(127,127,127,0.25)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${i < current ? interpolate(smooth(frame, fps, 10 + i * 5), [0, 1], [0, 100]) : 0}%`, background: c }} />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, fontFamily: theme.fonts.body, fontSize: 26, color: theme.colors.inkSoft }}>
        {current} de {total}
      </div>
    </Block>
  );
};

/** Proceso paso a paso: tarjetas numeradas unidas por un conector, aparecen en orden. */
export const Steps: React.FC<Pos & { title?: string; items: string[]; color?: string }> = ({ title, items, color, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = Math.max(6, Math.floor((p.duration * 0.6) / Math.max(1, items.length)));
  const c = palette(color ?? "primary");
  return (
    <Block y={p.y ?? 50} duration={p.duration}>
      {title ? <div style={{ fontFamily: theme.fonts.display, fontWeight: theme.weights.display, fontSize: 70, letterSpacing: theme.tracking.display, color: theme.colors.ink, marginBottom: 30, ...rise(frame, fps) }}>{title}</div> : null}
      {items.map((it, i) => (
        <div key={i} style={{ position: "relative", ...rise(frame, fps, 4 + i * step, 30) }}>
          {i > 0 ? <div style={{ position: "absolute", left: 50, top: -30, width: 4, height: 30, background: c, opacity: 0.5 }} /> : null}
          <div style={{ ...card(), display: "flex", alignItems: "center", gap: 26, padding: "22px 28px", marginBottom: 30 }}>
            <div style={{ flex: "0 0 auto", width: 48, height: 48, borderRadius: theme.radius.sm, background: c, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 30 }}>{i + 1}</div>
            <div style={{ fontFamily: theme.fonts.body, fontWeight: 600, fontSize: 40, lineHeight: 1.2 }}>{it}</div>
          </div>
        </div>
      ))}
    </Block>
  );
};

/** Comparación en dos columnas (Sí/No, Antes/Después, Mito/Realidad). */
export const Compare: React.FC<Pos & { left: { title: string; items: string[] }; right: { title: string; items: string[] } }> = ({ left, right, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const col = (side: { title: string; items: string[] }, ok: boolean, d: number) => (
    <div style={{ ...card(), flex: 1, padding: "26px 24px", borderTop: `10px solid ${ok ? theme.colors.cool : theme.colors.pop}`, ...rise(frame, fps, d, 40) }}>
      <div style={{ fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 44, marginBottom: 20, color: ok ? theme.colors.cool : theme.colors.pop }}>
        {ok ? "✓ " : "✕ "}
        {side.title}
      </div>
      {side.items.map((it, i) => (
        <div key={i} style={{ fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 36, lineHeight: 1.25, marginBottom: 18, ...rise(frame, fps, d + 6 + i * 6, 12) }}>
          {it}
        </div>
      ))}
    </div>
  );
  return (
    <Block y={p.y ?? 50} duration={p.duration}>
      <div style={{ display: "flex", gap: 22 }}>
        {col(left, true, 0)}
        {col(right, false, 6)}
      </div>
    </Block>
  );
};

/** Mini-quiz interactivo: pregunta, opciones, cuenta regresiva y revelación de la respuesta correcta. */
export const Quiz: React.FC<Pos & { question: string; options: string[]; answer: number; revealAt?: number; explain?: string }> = ({ question, options, answer, revealAt, explain, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r = Math.round((revealAt ?? (p.duration / fps) * 0.55) * fps);
  const revealed = frame >= r;
  const t = interpolate(frame, [12, r], [1, 0], clamp);
  return (
    <Block y={p.y ?? 48} duration={p.duration}>
      <Label color="primary" style={rise(frame, fps, 0, 12)}>Pregunta rápida</Label>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: theme.weights.display, fontSize: 64, lineHeight: 1.1, letterSpacing: theme.tracking.display, color: theme.colors.ink, margin: "14px 0 30px", ...rise(frame, fps, 2) }}>{question}</div>
      {options.map((o, i) => {
        const ok = i === answer;
        const bg = revealed ? (ok ? theme.colors.cool : theme.colors.bubble) : theme.colors.bubble;
        return (
          <div
            key={i}
            style={{
              ...card(),
              background: bg,
              color: revealed && ok ? "#fff" : theme.colors.bubbleInk,
              opacity: revealed && !ok ? 0.45 : 1,
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "20px 24px",
              marginBottom: 18,
              transform: `scale(${revealed && ok ? 1 + 0.04 * pop(frame - r, fps) : 1})`,
              ...rise(frame, fps, 6 + i * 4, 20),
            }}
          >
            <div style={{ flex: "0 0 auto", width: 54, height: 54, borderRadius: theme.radius.sm, border: `3px solid ${revealed && ok ? "#fff" : theme.colors.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 30 }}>
              {revealed && ok ? "✓" : String.fromCharCode(65 + i)}
            </div>
            <div style={{ fontFamily: theme.fonts.body, fontWeight: 600, fontSize: 38 }}>{o}</div>
          </div>
        );
      })}
      <div style={{ height: 10, borderRadius: 99, background: "rgba(127,127,127,0.25)", marginTop: 8, opacity: revealed ? 0 : 1 }}>
        <div style={{ height: "100%", width: `${t * 100}%`, borderRadius: 99, background: theme.colors.accent }} />
      </div>
      {explain && revealed ? <div style={{ marginTop: 10, fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 32, lineHeight: 1.3, color: theme.colors.ink, ...rise(frame - r, fps, 4, 14) }}>{explain}</div> : null}
    </Block>
  );
};

/** Tarjeta de idea clave / advertencia / dato, con barra de color lateral. */
export const Callout: React.FC<Pos & { label?: string; title?: string; text: string; icon?: string; color?: string }> = ({ label = "Idea clave", title, text, icon, color, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = palette(color ?? "primary");
  return (
    <Block y={p.y ?? 50} x={p.x} w={p.w} duration={p.duration}>
      <div style={{ ...card(), display: "flex", gap: 26, padding: "32px 34px", borderLeft: `14px solid ${c}`, ...rise(frame, fps) }}>
        {icon ? <div style={{ fontSize: 76, lineHeight: 1, transform: `scale(${pop(frame, fps, 6)})` }}>{icon}</div> : null}
        <div>
          <Label color={color ?? "primary"}>{label}</Label>
          {title ? <div style={{ fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 50, lineHeight: 1.1, marginTop: 8 }}>{title}</div> : null}
          <div style={{ fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 36, lineHeight: 1.3, marginTop: 10 }}>{text}</div>
        </div>
      </div>
    </Block>
  );
};

/**
 * Ideas principales como conversación: mensajes que se alternan izquierda/derecha, cada uno precedido
 * por un indicador de "escribiendo…". Sobrio: sin rotación, entrada corta desde la esquina de la colita.
 */
export const Ideas: React.FC<Pos & { label?: string; items: string[]; color?: string; size?: number }> = ({ label, items, color, size = 34, ...p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = items.length;
  const step = Math.max(14, Math.floor((p.duration * 0.55) / Math.max(1, n)));
  const typing = 10;
  const sides = [
    { bg: palette(color ?? "primary"), ink: "#fff", border: `2px solid ${theme.colors.cool}` },
    { bg: theme.colors.bubble, ink: theme.colors.bubbleInk, border: "2px solid transparent" },
  ];
  return (
    <Block y={p.y ?? 70} duration={p.duration}>
      {label ? (
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, ...rise(frame, fps, 0, 10) }}>
          <Label color="cool" style={{ fontSize: 24 }}>{label}</Label>
          <div style={{ flex: 1, height: 2, background: theme.colors.cool, opacity: 0.35 }} />
        </div>
      ) : null}
      {items.map((it, i) => {
        const right = i % 2 === 1;
        const st = sides[i % 2];
        const t0 = 4 + i * step;
        const showTyping = frame >= t0 && frame < t0 + typing;
        const m = smooth(frame, fps, t0 + typing);
        const radius = right ? "26px 26px 6px 26px" : "26px 26px 26px 6px";
        if (frame < t0) return <div key={i} style={{ height: size * 1.2 + size * 0.8 + 14 }} />;
        return (
          <div key={i} style={{ display: "flex", justifyContent: right ? "flex-end" : "flex-start", marginBottom: 14 }}>
            {showTyping ? (
              <div style={{ background: st.bg, border: st.border, borderRadius: radius, padding: `${size * 0.42}px ${size * 0.6}px`, display: "flex", gap: 10 }}>
                {[0, 1, 2].map((d) => (
                  <span key={d} style={{ width: 12, height: 12, borderRadius: 99, background: st.ink, opacity: 0.35 + 0.65 * Math.max(0, Math.sin((frame - d * 3) / 3)) }} />
                ))}
              </div>
            ) : (
              <div
                style={{
                  maxWidth: "82%",
                  background: st.bg,
                  color: st.ink,
                  border: st.border,
                  borderRadius: radius,
                  padding: `${size * 0.4}px ${size * 0.65}px`,
                  fontFamily: theme.fonts.body,
                  fontWeight: 500,
                  fontSize: size,
                  lineHeight: 1.2,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
                  opacity: interpolate(m, [0, 0.6], [0, 1], clamp),
                  transform: `translateY(${interpolate(m, [0, 1], [14, 0])}px) scale(${interpolate(m, [0, 1], [0.92, 1])})`,
                  transformOrigin: right ? "100% 100%" : "0% 100%",
                }}
              >
                {it}
              </div>
            )}
          </div>
        );
      })}
    </Block>
  );
};
