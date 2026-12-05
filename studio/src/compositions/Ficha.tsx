import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile } from "remotion";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/800-italic.css";
import "@fontsource/tinos/400.css";
import "@fontsource/tinos/400-italic.css";
import "@fontsource/tinos/700.css";
import "@fontsource/tinos/700-italic.css";
import "@fontsource/poppins/800.css";
import "@fontsource/playfair-display/700-italic.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/700.css";
import "@fontsource/dancing-script/600.css";
import "@fontsource/manrope/600.css";

/**
 * Ficha de carrusel Instagram 1080x1350 (Beautyech · Día 3).
 * Marcado: ==palabra== subrayado pastel · **negrilla** · _cursiva_ · "\n" salto de línea.
 */
export type FichaProps = {
  kind: "portada" | "dato" | "cierre" | "fuentes";
  bg?: "rosa" | "mantequilla";
  top?: string; // voz íntima
  topSize?: number;
  noFlower?: boolean;
  fact?: string;
  factSize?: number;
  mark?: string; // "lugar · fecha / alcance"
  title?: string;
  sub?: string;
  photo?: string;
  lines?: { tag: string; org: string; ref: string; note?: string }[];
  credits?: string;
  closing?: string[];
  signature?: string[];
  credit?: string;
  fondo?: string;
  fondoPos?: string;
  flip?: boolean;
  decor?: { e: string; x: number; y: number; s: number; r: number }[];
  sparkles?: { x: number; y: number; s: number; c?: string }[];
  light?: boolean;
};

const C = { rosa: "#F8DBE4", mantequilla: "#FFF0B5", ink: "#382A30", carbon: "#101013", porcelana: "#FAF6F1", soft: "#F2EEEE" };
const M = 84;
const NUNITO = "'Nunito', sans-serif";
const TIMES = "'Tinos', 'Times New Roman', Times, serif";
const MANROPE = "'Manrope', sans-serif";

const parse = (s: string, ul: string, em?: React.CSSProperties, boldW = 700): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(==.+?==|\*\*.+?\*\*|_[^_]+_)/g;
  s.split(re).forEach((p, i) => {
    if (!p) return;
    if (p.startsWith("==")) {
      out.push(
        <span key={i} style={{ background: `linear-gradient(transparent 56%, ${ul} 56%, ${ul} 92%, transparent 92%)`, padding: "0 6px", margin: "0 -6px" }}>
          {parse(p.slice(2, -2), ul, em, boldW)}
        </span>,
      );
    } else if (p.startsWith("**")) {
      out.push(<strong key={i} style={{ fontWeight: boldW }}>{parse(p.slice(2, -2), ul, em, boldW)}</strong>);
    } else if (p.startsWith("_")) {
      out.push(<em key={i} style={{ fontStyle: "italic", ...em }}>{p.slice(1, -1)}</em>);
    } else out.push(p);
  });
  return out;
};

const POP = "#E6007E";
const PLAYFAIR = "'Playfair Display', serif";
const POPPINS = "'Poppins', sans-serif";

const Beautyech: React.FC<{ light?: boolean; width?: number; style?: React.CSSProperties }> = ({ light, width = 270, style }) => (
  <Img src={staticFile("_marca/beautyech/beautyech-cami.png")} style={{ width, filter: light ? "brightness(0) invert(1) drop-shadow(0 2px 6px rgba(0,0,0,0.35))" : undefined, ...style }} />
);

const GlowUp: React.FC<{ light?: boolean; scale?: number }> = ({ light, scale = 1 }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 6 * scale }}>
    <Img src={staticFile("_marca/beautyech/glow-palabra.png")} style={{ width: 150 * scale, filter: light ? "brightness(0) invert(1)" : undefined }} />
    <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 700, fontSize: 62 * scale, lineHeight: 0.8, color: light ? "#FF4FA3" : POP, marginBottom: -2 * scale }}>Up</span>
  </div>
);

const Sparkle: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = POP }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{ position: "absolute", left: x - s / 2, top: y - s / 2 }}>
    <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill={c} />
  </svg>
);

const Flower: React.FC = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: "absolute", left: 540 - 32, top: 40 }} fill="none" stroke="#E58AA6" strokeWidth="2.2" strokeLinecap="round">
    {[0, 72, 144, 216, 288].map((a) => (
      <path key={a} transform={`rotate(${a} 32 32)`} d="M32 30 C22 20 24 6 32 5 C40 6 42 20 32 30 Z" />
    ))}
    <circle cx="32" cy="32" r="4" />
  </svg>
);

const useFonts = () => {
  const [h] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    Promise.all([
      document.fonts.load("800 70px Nunito"),
      document.fonts.load("italic 800 70px Nunito"),
      document.fonts.load("400 50px Tinos"),
      document.fonts.load("italic 400 50px Tinos"),
      document.fonts.load("700 50px Tinos"),
      document.fonts.load("800 60px Poppins"),
      document.fonts.load("italic 700 60px 'Playfair Display'"),
      document.fonts.load("500 36px Manrope"),
      document.fonts.load("700 36px Manrope"),
      document.fonts.load("600 44px 'Dancing Script'"),
      document.fonts.load("600 36px Manrope"),
    ]).then(() => continueRender(h));
  }, [h]);
};

export const Ficha: React.FC<FichaProps> = (p) => {
  useFonts();
  const other = p.bg === "mantequilla" ? C.rosa : C.mantequilla;

  if (p.kind === "portada") {
    return (
      <AbsoluteFill style={{ background: C.porcelana }}>
        <Img src={staticFile(p.photo!)} style={{ position: "absolute", left: 0, top: -70, width: 1080, height: 1440, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0) 16%, rgba(250,246,241,0) 50%, rgba(250,246,241,0.80) 66%, rgba(250,246,241,0.97) 80%, #FAF6F1 100%)" }} />
        <Beautyech light width={340} style={{ position: "absolute", left: 370, top: 34 }} />
        <div style={{ position: "absolute", left: M, top: 868, width: 1080 - M * 2, color: C.ink, textAlign: "center" }}>
          <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 60, lineHeight: 1.12, whiteSpace: "pre-line" }}>{parse(p.title!, C.rosa, { fontFamily: PLAYFAIR, fontWeight: 700, color: POP })}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 30 }}>
            <div style={{ width: 90, height: 2, background: "linear-gradient(90deg, rgba(230,0,126,0), #E6007E)" }} />
            <svg width={24} height={24} viewBox="0 0 24 24"><path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#E6007E" /></svg>
            <div style={{ width: 90, height: 2, background: "linear-gradient(270deg, rgba(230,0,126,0), #E6007E)" }} />
          </div>
          <div style={{ fontFamily: MANROPE, fontWeight: 500, fontSize: 35, lineHeight: 1.42, marginTop: 22, whiteSpace: "pre-line", letterSpacing: "0.01em", color: "#4A3640" }}>{parse(p.sub!, "transparent", { fontFamily: PLAYFAIR, fontWeight: 700, fontSize: 40, color: POP })}</div>
        </div>
        {(p.decor ?? []).map((d, i) => (
          <div key={i} style={{ position: "absolute", left: d.x - d.s / 2, top: d.y - d.s / 2, fontSize: d.s, lineHeight: 1, transform: `rotate(${d.r}deg)`, filter: "drop-shadow(0 4px 8px rgba(56,42,48,0.18))" }}>{d.e}</div>
        ))}
        {(p.sparkles ?? []).map((q, i) => <Sparkle key={i} {...q} />)}
      </AbsoluteFill>
    );
  }

  if (p.kind === "dato") {
    const [place, scope] = (p.mark ?? "").split(" / ");
    const mant = p.bg === "mantequilla";
    const topBg = mant
      ? "radial-gradient(circle at 88% 8%, #FFE690 0%, rgba(255,230,144,0) 45%), radial-gradient(circle at 8% 95%, #FFF9DB 0%, rgba(255,249,219,0) 55%), #FFF0B5"
      : "radial-gradient(circle at 88% 8%, #F6BFD1 0%, rgba(246,191,209,0) 45%), radial-gradient(circle at 8% 95%, #FDEFF3 0%, rgba(253,239,243,0) 55%), #F8DBE4";
    return (
      <AbsoluteFill style={{ background: C.carbon }}>
        <div style={{ position: "absolute", left: 0, top: 675, width: 1080, height: 675, overflow: "hidden", background: C.carbon }}>
          {p.fondo ? (
            <Img src={staticFile(p.fondo)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: p.fondoPos ?? "50% 50%", transform: p.flip ? "scaleX(-1)" : undefined }} />
          ) : null}
          <div style={{ position: "absolute", inset: 0, background: p.fondo ? "rgba(16,16,19,0.85)" : "transparent" }} />
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 675, background: topBg }}>
          {!p.noFlower && <Flower />}
          {(p.sparkles ?? []).map((q, i) => <Sparkle key={i} {...q} c={q.c ?? POP} />)}
          {(p.decor ?? []).map((d, i) => (
            <div key={i} style={{ position: "absolute", left: d.x - d.s / 2, top: d.y - d.s / 2, fontSize: d.s, lineHeight: 1, transform: `rotate(${d.r}deg)`, filter: "drop-shadow(0 4px 8px rgba(56,42,48,0.16))" }}>{d.e}</div>
          ))}
          <div style={{ position: "absolute", left: M, top: 0, width: 1080 - M * 2, height: 675, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: C.ink, fontFamily: POPPINS, fontWeight: 800, fontSize: p.topSize ?? 60, lineHeight: 1.14, whiteSpace: "pre-line" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><Beautyech width={250} style={{ marginBottom: 30 }} /><div>{parse(p.top!, mant ? C.rosa : C.mantequilla, { fontFamily: PLAYFAIR, fontWeight: 700, color: POP })}</div></div>
          </div>
        </div>
        <div style={{ position: "absolute", left: M, top: 675, width: 1080 - M * 2, height: 675, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: TIMES, textAlign: "center" }}>
          <div style={{ fontSize: p.factSize ?? ((p.fact ?? "").length < 80 ? 64 : (p.fact ?? "").length < 112 ? 61 : 58), lineHeight: 1.12, whiteSpace: "pre-line", textWrap: "balance" as never }}>{parse(p.fact!, "transparent")}</div>
          <div style={{ marginTop: 34, fontSize: 34, lineHeight: 1.2, color: C.soft }}>
            <div>{place}</div>
            <div>{scope}</div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (p.kind === "cierre") {
    const HL = { fontFamily: PLAYFAIR, fontWeight: 700, color: "#FF9CC2" } as React.CSSProperties;
    return (
      <AbsoluteFill style={{ background: C.carbon }}>
        <Img src={staticFile(p.photo!)} style={{ position: "absolute", left: 0, top: -90, width: 1080, height: 1350, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 14%, rgba(16,16,19,0) 52%, rgba(16,16,19,0.70) 64%, rgba(16,16,19,0.94) 76%, #101013 100%)" }} />
        <Beautyech light width={340} style={{ position: "absolute", left: 370, top: 34 }} />
        <div style={{ position: "absolute", left: M, top: 868, width: 1080 - M * 2, height: 440, color: C.porcelana, textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 38, lineHeight: 1.18, whiteSpace: "pre-line", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>{parse(p.closing![0], "transparent", HL)}</div>
            <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 38, lineHeight: 1.18, whiteSpace: "pre-line", marginTop: 22, textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>{parse(p.closing![1], "transparent", HL)}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}><GlowUp light scale={1.1} /></div>
          <div style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 600, fontSize: 50, lineHeight: 1.1, color: "#FFD3E4" }}>{p.signature![1]}</div>
          <div style={{ fontFamily: MANROPE, fontWeight: 500, fontSize: 17, lineHeight: 1.3, letterSpacing: "0.02em", color: "rgba(250,246,241,0.46)", whiteSpace: "nowrap" }}>{p.credit}</div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 92% 6%, #F9D3E0 0%, rgba(249,211,224,0) 42%), radial-gradient(circle at 6% 96%, #FFF0B5 0%, rgba(255,240,181,0) 40%), #FAF6F1", color: C.ink, fontFamily: MANROPE, fontWeight: 500 }}>
      <Beautyech style={{ position: "absolute", right: M - 6, top: 34 }} />
      <Flower />
      <div style={{ position: "absolute", left: 960, top: 150, fontSize: 64, transform: "rotate(10deg)" }}>🌸</div>
      <Sparkle x={880} y={176} s={28} />
      <div style={{ position: "absolute", left: M, top: 172, width: 1080 - M * 2 }}>
        <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, marginBottom: 30, textAlign: "center" }}>Fuentes del <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 700, color: POP }}>carrusel</span></div>
        {p.lines!.map((l, i) => (
          <div key={i} style={{ display: "flex", gap: 22, alignItems: "flex-start", padding: "15px 0", borderTop: "1.5px solid rgba(56,42,48,0.14)" }}>
            <div style={{ flex: "0 0 150px", fontFamily: POPPINS, fontWeight: 800, fontSize: 30, lineHeight: 1.2, color: POP, paddingTop: 3 }}>{l.tag}</div>
            <div style={{ flex: 1, fontSize: 31, lineHeight: 1.32 }}>
              <strong style={{ fontWeight: 700 }}>{l.org}</strong>, {l.ref}
              {l.note ? <> <em style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 700, color: "#7A4A5A", fontSize: 32 }}>{l.note}</em></> : null}
            </div>
          </div>
        ))}
        <div style={{ borderTop: "1.5px solid rgba(56,42,48,0.14)", padding: "18px 0 0", fontSize: 31, lineHeight: 1.32 }}>
          <strong style={{ fontFamily: POPPINS, fontWeight: 800, color: POP }}>Fotografías</strong> · <strong style={{ fontWeight: 700 }}>Portada:</strong> archivo personal de Cami. <strong style={{ fontWeight: 700 }}>Cierre:</strong> <em style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 700, color: "#7A4A5A", fontSize: 32 }}>retrato de archivo histórico</em>, Sharbat Gula, fotografía de Steve McCurry para National Geographic, Pakistán, 1984.
        </div>
      </div>
    </AbsoluteFill>
  );
};
