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
  lines?: { tag: string; text: string }[];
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

const Logos: React.FC<{ light?: boolean; top?: number }> = ({ light, top = 38 }) => {
  const f = light ? "brightness(0) invert(1) drop-shadow(0 2px 6px rgba(0,0,0,0.35))" : undefined;
  return (
    <>
      <Img src={staticFile("_marca/beautyech/beautyech-cami.png")} style={{ position: "absolute", left: M - 6, top: top - 4, width: 270, filter: f }} />
      <div style={{ position: "absolute", right: M, top: top + 6, display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Img src={staticFile("_marca/beautyech/glow-palabra.png")} style={{ width: 142, filter: f }} />
        <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 700, fontSize: 60, lineHeight: 0.8, color: POP, marginBottom: -2, textShadow: light ? "0 2px 6px rgba(0,0,0,0.3)" : undefined }}>Up</span>
      </div>
    </>
  );
};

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
        <Logos light />
        <div style={{ position: "absolute", left: M, top: 868, width: 1080 - M * 2, color: C.ink, textAlign: "center" }}>
          <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 60, lineHeight: 1.12, whiteSpace: "pre-line" }}>{parse(p.title!, C.rosa, { fontFamily: PLAYFAIR, fontWeight: 700, color: POP })}</div>
          <div style={{ fontFamily: MANROPE, fontWeight: 500, fontSize: 33, lineHeight: 1.38, marginTop: 24 }}>{p.sub}</div>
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
        <div style={{ position: "absolute", left: 0, top: 590, width: 1080, height: 760, overflow: "hidden", background: C.carbon }}>
          {p.fondo ? (
            <Img src={staticFile(p.fondo)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: p.fondoPos ?? "50% 50%", transform: p.flip ? "scaleX(-1)" : undefined }} />
          ) : null}
          <div style={{ position: "absolute", inset: 0, background: p.fondo ? "rgba(16,16,19,0.85)" : "transparent" }} />
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 590, background: topBg }}>
          <Logos />
          {!p.noFlower && <Flower />}
          {(p.sparkles ?? []).map((q, i) => <Sparkle key={i} {...q} c={q.c ?? POP} />)}
          {(p.decor ?? []).map((d, i) => (
            <div key={i} style={{ position: "absolute", left: d.x - d.s / 2, top: d.y - d.s / 2, fontSize: d.s, lineHeight: 1, transform: `rotate(${d.r}deg)`, filter: "drop-shadow(0 4px 8px rgba(56,42,48,0.16))" }}>{d.e}</div>
          ))}
          <div style={{ position: "absolute", left: M, top: 140, width: 1080 - M * 2, height: 420, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: C.ink, fontFamily: POPPINS, fontWeight: 800, fontSize: p.topSize ?? 60, lineHeight: 1.14, whiteSpace: "pre-line" }}>
            <div>{parse(p.top!, mant ? C.rosa : C.mantequilla, { fontFamily: PLAYFAIR, fontWeight: 700, color: POP })}</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: M, top: 590 + 58, width: 1080 - M * 2, color: "#fff", fontFamily: TIMES, textAlign: "center" }}>
          <div style={{ fontSize: p.factSize ?? ((p.fact ?? "").length < 80 ? 62 : (p.fact ?? "").length < 112 ? 60 : 57), lineHeight: 1.12, whiteSpace: "pre-line", textWrap: "balance" as never }}>{parse(p.fact!, "transparent")}</div>
          <div style={{ marginTop: 34, fontSize: 34, lineHeight: 1.2, color: C.soft }}>
            <div>{place}</div>
            <div>{scope}</div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (p.kind === "cierre") {
    const BAND = p.photo ? 860 : 800;
    return (
      <AbsoluteFill style={{ background: C.carbon }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: BAND, overflow: "hidden", background: "linear-gradient(160deg,#3a2a2e,#1c1517)" }}>
          {p.photo ? (
            <Img src={staticFile(p.photo)} style={{ position: "absolute", left: 0, top: -70, width: 1080, height: 1350, objectFit: "cover" }} />
          ) : (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", border: "2px dashed rgba(250,246,241,0.45)", margin: 28, color: "rgba(250,246,241,0.7)", fontFamily: MANROPE, fontWeight: 500, fontSize: 30, textAlign: "center", lineHeight: 1.4, whiteSpace: "pre-line" }}>
              ESPACIO RESERVADO{"\n"}Retrato de Sharbat Gula · reproducción autorizada
            </div>
          )}
        </div>
        {p.fondo ? (
          <div style={{ position: "absolute", left: 0, top: BAND, width: 1080, height: 1350 - BAND, overflow: "hidden" }}>
            <Img src={staticFile(p.fondo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.fondoPos ?? "50% 50%" }} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(16,16,19,0.85)" }} />
          </div>
        ) : null}
        <div style={{ position: "absolute", left: M, top: BAND + 40, width: 1080 - M * 2, color: C.porcelana }}>
          <div style={{ fontFamily: NUNITO, fontWeight: 800, fontStyle: "italic", fontSize: 46, lineHeight: 1.12, whiteSpace: "pre-line" }}>{p.closing![0]}</div>
          <div style={{ fontFamily: NUNITO, fontWeight: 800, fontStyle: "italic", fontSize: 46, lineHeight: 1.12, whiteSpace: "pre-line", marginTop: 20 }}>{p.closing![1]}</div>
          <div style={{ marginTop: 28, fontFamily: MANROPE, fontWeight: 600, fontSize: 34, lineHeight: 1.25 }}>{p.signature![0]}</div>
          <div style={{ fontFamily: MANROPE, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: "rgba(250,246,241,0.85)" }}>{p.signature![1]}</div>
          <div style={{ marginTop: 22, fontFamily: MANROPE, fontWeight: 500, fontSize: 25, lineHeight: 1.3, color: "rgba(250,246,241,0.8)", whiteSpace: "nowrap" }}>{p.credit}</div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ background: C.porcelana, color: C.ink, fontFamily: MANROPE, fontWeight: 500 }}>
      {p.photo ? <Img src={staticFile(p.photo)} style={{ position: "absolute", left: 0, top: -40, width: 1080, height: 1440, objectFit: "cover" }} /> : null}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(250,246,241,0.90) 0%, rgba(250,246,241,0.86) 60%, rgba(250,246,241,0.80) 100%)" }} />
      <Logos />
      <div style={{ position: "absolute", left: M, top: 168, width: 1080 - M * 2 }}>
        <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 52, lineHeight: 1.1, marginBottom: 34 }}>Fuentes del <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 700, color: POP }}>carrusel</span></div>
        {p.lines!.map((l, i) => (
          <div key={i} style={{ fontSize: 34, lineHeight: 1.3, marginBottom: 18 }}>
            <span style={{ fontWeight: 600 }}>{l.tag}</span> · {l.text}
          </div>
        ))}
        <div style={{ fontSize: 34, lineHeight: 1.3, marginTop: 30 }}>
          <span style={{ fontWeight: 600 }}>Fotografías</span> · {p.credits}
        </div>
      </div>
    </AbsoluteFill>
  );
};
