import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, pop, posStyle } from "./anim";
import { palette, theme } from "../theme";

// "Clips de referencia animados": ilustraciones vectoriales en movimiento dentro de una tarjeta
// tipo video (con etiqueta y barra de reproducción). Se dibujan con SVG => nítidas a cualquier tamaño.
// Escenas disponibles: urna, voces, derechos, balanza, comunidad.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type SceneProps = { f: number; fps: number };

const skin = ["#E8C29A", "#B5835A", "#F1D3B5", "#8D5A3B", "#D9A982"];

/** Persona plana: cabeza + torso redondeado. */
const Person: React.FC<{ x: number; y: number; s?: number; body: string; head: string }> = ({ x, y, s = 1, body, head }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-150} r={70} fill={head} />
    <path d="M-115 90 V10 C-115 -60 -60 -70 0 -70 C60 -70 115 -60 115 10 V90 Z" fill={body} />
  </g>
);

const Urna: React.FC<SceneProps> = ({ f }) => {
  const c = theme.colors;
  const P = 48;
  const t = (f % P) / P;
  const y = interpolate(t, [0, 0.7], [90, 430], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const rot = interpolate(t, [0, 0.7], [-8, 0], clamp);
  const hit = interpolate(t, [0.68, 0.76, 0.9], [0, 1, 0], clamp);
  const plus = interpolate(t, [0.7, 1], [0, 1], clamp);
  const votes = Math.floor(f / P) + 1;
  return (
    <>
      <ellipse cx={500} cy={865} rx={260} ry={26} fill="rgba(0,0,0,0.12)" />
      <defs>
        <clipPath id="sobreRanura">
          <rect x={0} y={0} width={1000} height={514} />
        </clipPath>
      </defs>
      <g clipPath="url(#sobreRanura)">
        <g transform={`translate(500 ${y}) rotate(${rot})`}>
          <rect x={-85} y={-110} width={170} height={220} rx={14} fill="#fff" stroke={c.primary} strokeWidth={6} />
          <rect x={-55} y={-75} width={110} height={12} rx={6} fill={c.primary} opacity={0.5} />
          <rect x={-55} y={-48} width={80} height={12} rx={6} fill={c.primary} opacity={0.5} />
          <circle cx={0} cy={30} r={42} fill="none" stroke={c.cool} strokeWidth={8} />
          <path d="M-20 30 L-4 48 L24 12" fill="none" stroke={c.cool} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <g transform={`translate(500 690) scale(${1 + hit * 0.03} ${1 - hit * 0.04}) translate(-500 -690)`}>
        <rect x={270} y={520} width={460} height={340} rx={26} fill={c.primary} />
        <rect x={240} y={488} width={520} height={64} rx={18} fill={c.cool} />
        <rect x={395} y={506} width={210} height={18} rx={9} fill={c.dark} />
        <text x={500} y={735} textAnchor="middle" fontFamily={theme.fonts.heading} fontWeight={800} fontSize={96} letterSpacing="-0.03em" fill={c.cream}>
          VOTO
        </text>
      </g>
      <g opacity={1 - plus} transform={`translate(${700 + plus * 30} ${470 - plus * 140})`}>
        <rect x={-60} y={-46} width={120} height={76} rx={38} fill={c.accent} />
        <text x={0} y={14} textAnchor="middle" fontFamily={theme.fonts.heading} fontWeight={800} fontSize={52} fill={c.dark}>
          +1
        </text>
      </g>
      <text x={500} y={950} textAnchor="middle" fontFamily={theme.fonts.tech} fontWeight={700} fontSize={44} fill={c.dark} opacity={0.6}>
        {`${votes} ${votes === 1 ? "voto" : "votos"}`}
      </text>
    </>
  );
};

const Voces: React.FC<SceneProps> = ({ f, fps }) => {
  const c = theme.colors;
  const people = [
    { x: 210, body: c.pop, head: skin[1] },
    { x: 500, body: c.primary, head: skin[2] },
    { x: 790, body: c.cool, head: skin[3] },
  ];
  return (
    <>
      {people.map((p, i) => {
        const local = (f - i * 18 + 600) % 66;
        const s = local < 46 ? pop(local, fps) : interpolate(local, [46, 54], [1, 0], clamp);
        const bob = Math.sin((f + i * 10) / 8) * 6;
        return (
          <g key={i}>
            <Person x={p.x} y={830 + bob} s={0.95} body={p.body} head={p.head} />
            <g transform={`translate(${p.x} 380) scale(${s})`}>
              <rect x={-125} y={-80} width={250} height={150} rx={46} fill={p.body} />
              <path d="M-20 66 L0 110 L22 66 Z" fill={p.body} />
              {[0, 1, 2].map((d) => (
                <circle key={d} cx={-55 + d * 55} cy={-5 - Math.max(0, Math.sin((f - d * 4) / 4)) * 12} r={17} fill={c.cream} />
              ))}
            </g>
          </g>
        );
      })}
    </>
  );
};

const Derechos: React.FC<SceneProps> = ({ f, fps }) => {
  const c = theme.colors;
  const s = pop(f, fps);
  const draw = interpolate(f, [10, 28], [420, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ring = (f % 40) / 40;
  const star = "M0 -50 C4 -16 16 -4 50 0 C16 4 4 16 0 50 C-4 16 -16 4 -50 0 C-16 -4 -4 -16 0 -50 Z";
  return (
    <>
      <circle cx={500} cy={530} r={280 + ring * 200} fill="none" stroke={c.primary} strokeWidth={10} opacity={0.5 * (1 - ring)} />
      <g transform={`translate(500 530) scale(${s}) translate(-500 -530)`}>
        <path d="M500 170 L790 275 V520 C790 705 655 825 500 890 C345 825 210 705 210 520 V275 Z" fill={c.primary} />
        <path d="M500 235 L730 318 V522 C730 670 625 768 500 822 C375 768 270 670 270 522 V318 Z" fill={c.cool} />
        <path d="M375 530 L465 620 L640 430" fill="none" stroke={c.cream} strokeWidth={56} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={420} strokeDashoffset={draw} />
      </g>
      {[
        { x: 170, y: 230, d: 16 },
        { x: 840, y: 190, d: 22 },
        { x: 860, y: 760, d: 28 },
      ].map((p, i) => (
        <path key={i} d={star} fill={c.accent} transform={`translate(${p.x} ${p.y}) scale(${pop(f, fps, p.d) * (1 + Math.sin((f + i * 7) / 6) * 0.15)}) rotate(${f * 2})`} />
      ))}
    </>
  );
};

const Balanza: React.FC<SceneProps> = ({ f }) => {
  const c = theme.colors;
  const a = (18 * Math.exp(-f / 28) * Math.cos(f / 6) * Math.PI) / 180;
  const L = 300;
  const ends = [-1, 1].map((k) => ({ x: 500 + k * L * Math.cos(a), y: 300 + k * L * Math.sin(a) }));
  return (
    <>
      <ellipse cx={500} cy={872} rx={200} ry={22} fill="rgba(0,0,0,0.12)" />
      <rect x={480} y={290} width={40} height={530} rx={12} fill={c.dark} />
      <rect x={350} y={815} width={300} height={52} rx={22} fill={c.dark} />
      <g transform={`rotate(${(a * 180) / Math.PI} 500 300)`}>
        <rect x={190} y={288} width={620} height={24} rx={12} fill={c.dark} />
      </g>
      <circle cx={500} cy={292} r={34} fill={c.accent} />
      {ends.map((e, i) => (
        <g key={i}>
          <line x1={e.x} y1={e.y} x2={e.x - 90} y2={e.y + 200} stroke={c.dark} strokeWidth={6} />
          <line x1={e.x} y1={e.y} x2={e.x + 90} y2={e.y + 200} stroke={c.dark} strokeWidth={6} />
          <path d={`M${e.x - 120} ${e.y + 200} H${e.x + 120} A120 70 0 0 1 ${e.x - 120} ${e.y + 200} Z`} fill={i === 0 ? c.primary : c.pop} />
          {i === 0 ? (
            [-50, 0, 50].map((dx, k) => <circle key={k} cx={e.x + dx} cy={e.y + 170 - (k === 1 ? 14 : 0)} r={26} fill={skin[k + 1]} />)
          ) : (
            <g transform={`translate(${e.x} ${e.y + 135})`}>
              <path d="M-60 60 V0 L0 -45 L60 0 V60 Z" fill={c.cream} />
              <rect x={-40} y={10} width={18} height={50} fill={c.pop} opacity={0.5} />
              <rect x={-9} y={10} width={18} height={50} fill={c.pop} opacity={0.5} />
              <rect x={22} y={10} width={18} height={50} fill={c.pop} opacity={0.5} />
            </g>
          )}
        </g>
      ))}
    </>
  );
};

const Comunidad: React.FC<SceneProps> = ({ f, fps }) => {
  const c = theme.colors;
  const colors = [c.primary, c.cool, c.pop, c.accent];
  const items: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 5; col++) {
      const x = 160 + col * 170;
      const y = 250 + r * 190;
      const d = Math.hypot(col - 2, r - 1.5);
      const s = pop(f, fps, d * 5);
      const jump = Math.max(0, Math.sin((f - 25 - d * 4) / 5)) * (f > 25 ? 16 : 0);
      const lit = f > 40 && ((f / 6 + col + r) % 7 < 1);
      const body = colors[(r + col) % colors.length];
      items.push(
        <g key={`${r}-${col}`} transform={`translate(${x} ${y - jump}) scale(${s * 0.42})`}>
          {lit ? <circle cx={0} cy={-60} r={170} fill={c.accent} opacity={0.35} /> : null}
          <circle cx={0} cy={-150} r={70} fill={skin[(r * 5 + col) % skin.length]} />
          <path d="M-115 90 V10 C-115 -60 -60 -70 0 -70 C60 -70 115 -60 115 10 V90 Z" fill={body} />
        </g>,
      );
    }
  }
  return <>{items}</>;
};

const scenes = { urna: Urna, voces: Voces, derechos: Derechos, balanza: Balanza, comunidad: Comunidad };
export type AnimScene = keyof typeof scenes;

export const AnimClip: React.FC<{
  scene: AnimScene;
  label?: string;
  bg?: string;
  frame?: "card" | "phone" | "none";
  duration: number;
  x?: number;
  y?: number;
  w?: number;
  rotate?: number;
}> = ({ scene, label, bg, frame: kind = "card", duration, rotate = 0, ...p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(f, fps);
  const v = inOut(f, fps, duration);
  const Scene = scenes[scene] ?? Urna;
  const panel = palette(bg ?? "bubble");
  const phone = kind === "phone";
  return (
    <div
      style={{
        ...posStyle(p, { x: 50, y: 31, w: phone ? 50 : 62 }),
        transform: `translate(-50%, -50%) translateY(${interpolate(s, [0, 1], [180, 0])}px) scale(${interpolate(s, [0, 1], [0.85, 1])}) rotate(${interpolate(s, [0, 1], [rotate + 6, rotate])}deg)`,
        opacity: v,
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: phone ? 60 : theme.radius.md,
          border: phone ? "18px solid #111" : kind === "card" ? "8px solid rgba(255,255,255,0.95)" : undefined,
          overflow: "hidden",
          boxShadow: kind === "none" ? undefined : theme.shadow,
          aspectRatio: phone ? "9 / 16" : "1 / 1",
          background: panel,
          backgroundImage: "radial-gradient(rgba(0,0,0,0.07) 2px, transparent 2px)",
          backgroundSize: "36px 36px",
        }}
      >
        <svg viewBox={phone ? "0 -280 1000 1780" : "0 0 1000 1000"} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <Scene f={f} fps={fps} />
        </svg>
        {kind !== "none" ? (
          <div style={{ position: "absolute", left: 24, right: 24, bottom: 20, height: 8, borderRadius: 99, background: "rgba(0,0,0,0.12)" }}>
            <div style={{ height: "100%", width: `${(f / duration) * 100}%`, borderRadius: 99, background: theme.colors.cool }} />
          </div>
        ) : null}
      </div>
      {label ? (
        <div
          style={{
            position: "absolute",
            top: -30,
            left: 26,
            background: theme.colors.pop,
            color: theme.colors.accent,
            fontFamily: theme.fonts.heading,
            fontWeight: theme.weights.heading,
            letterSpacing: theme.tracking.heading,
            fontSize: 36,
            padding: "6px 20px",
            borderRadius: theme.radius.box,
            transform: "rotate(-3deg)",
            boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
          }}
        >
          ▶ {label}
        </div>
      ) : null}
    </div>
  );
};
