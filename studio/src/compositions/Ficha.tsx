import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile } from "remotion";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/800-italic.css";
import "@fontsource/tinos/400.css";
import "@fontsource/tinos/400-italic.css";
import "@fontsource/tinos/700.css";
import "@fontsource/tinos/700-italic.css";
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
};

const C = { rosa: "#F8DBE4", mantequilla: "#FFF0B5", ink: "#382A30", carbon: "#101013", porcelana: "#FAF6F1", soft: "#F2EEEE" };
const M = 84;
const NUNITO = "'Nunito', sans-serif";
const TIMES = "'Tinos', 'Times New Roman', Times, serif";
const MANROPE = "'Manrope', sans-serif";

const parse = (s: string, ul: string, boldW = 700) => {
  const out: React.ReactNode[] = [];
  const re = /(==[^=]+==|\*\*[^*]+\*\*|_[^_]+_)/g;
  s.split(re).forEach((p, i) => {
    if (!p) return;
    if (p.startsWith("==")) {
      out.push(
        <span key={i} style={{ background: `linear-gradient(transparent 52%, ${ul} 52%, ${ul} 94%, transparent 94%)`, padding: "0 4px", margin: "0 -4px" }}>
          {p.slice(2, -2)}
        </span>,
      );
    } else if (p.startsWith("**")) {
      out.push(<strong key={i} style={{ fontWeight: boldW }}>{parse(p.slice(2, -2), ul, boldW)}</strong>);
    } else if (p.startsWith("_")) {
      out.push(<em key={i} style={{ fontStyle: "italic" }}>{p.slice(1, -1)}</em>);
    } else out.push(p);
  });
  return out;
};

const Flower: React.FC = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: "absolute", left: M, top: 52 }} fill="none" stroke="#E58AA6" strokeWidth="2.2" strokeLinecap="round">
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
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 880, overflow: "hidden" }}>
          <Img src={staticFile(p.photo!)} style={{ width: 1080, height: 1440, objectFit: "cover", display: "block" }} />
        </div>
        <div style={{ position: "absolute", left: M, top: 912, width: 1080 - M * 2, color: C.ink }}>
          <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 70, lineHeight: 1.08, whiteSpace: "pre-line" }}>{parse(p.title!, C.rosa)}</div>
          <div style={{ fontFamily: MANROPE, fontWeight: 500, fontSize: 34, lineHeight: 1.38, marginTop: 26, color: C.ink }}>{p.sub}</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (p.kind === "dato") {
    const [place, scope] = (p.mark ?? "").split(" / ");
    return (
      <AbsoluteFill style={{ background: C.carbon }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 590, background: p.bg === "mantequilla" ? C.mantequilla : C.rosa }}>
          {!p.noFlower && <Flower />}
          <div style={{ position: "absolute", left: M, top: 170, width: 1080 - M * 2, color: C.ink, fontFamily: NUNITO, fontWeight: 800, fontStyle: "italic", fontSize: p.topSize ?? 74, lineHeight: 1.08, whiteSpace: "pre-line" }}>
            {parse(p.top!, other)}
          </div>
        </div>
        <div style={{ position: "absolute", left: M, top: 590 + 58, width: 1080 - M * 2, color: "#fff", fontFamily: TIMES }}>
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
    return (
      <AbsoluteFill style={{ background: C.carbon }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 800, overflow: "hidden", background: "linear-gradient(160deg,#3a2a2e,#1c1517)" }}>
          {p.photo ? (
            <Img src={staticFile(p.photo)} style={{ width: 1080, height: 800, objectFit: "cover", objectPosition: "50% 30%" }} />
          ) : (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", border: "2px dashed rgba(250,246,241,0.45)", margin: 28, color: "rgba(250,246,241,0.7)", fontFamily: MANROPE, fontWeight: 500, fontSize: 30, textAlign: "center", lineHeight: 1.4, whiteSpace: "pre-line" }}>
              ESPACIO RESERVADO{"\n"}Retrato de Sharbat Gula · reproducción autorizada{"\n"}(usar imagen original, ojos despejados)
            </div>
          )}
          <div style={{ position: "absolute", left: M, bottom: 26, color: "#fff", fontFamily: MANROPE, fontWeight: 500, fontSize: 26, lineHeight: 1.3, textShadow: "0 1px 6px rgba(0,0,0,0.7)", whiteSpace: "pre-line" }}>{p.credit}</div>
        </div>
        <div style={{ position: "absolute", left: M, top: 800 + 46, width: 1080 - M * 2, color: C.porcelana }}>
          <div style={{ fontFamily: NUNITO, fontWeight: 800, fontStyle: "italic", fontSize: 50, lineHeight: 1.12, whiteSpace: "pre-line" }}>{p.closing![0]}</div>
          <div style={{ fontFamily: NUNITO, fontWeight: 800, fontStyle: "italic", fontSize: 50, lineHeight: 1.12, whiteSpace: "pre-line", marginTop: 26 }}>{p.closing![1]}</div>
          <div style={{ marginTop: 34, fontFamily: MANROPE, fontWeight: 600, fontSize: 36, lineHeight: 1.25 }}>{p.signature![0]}</div>
          <div style={{ fontFamily: MANROPE, fontWeight: 500, fontSize: 31, lineHeight: 1.3, color: "rgba(250,246,241,0.85)" }}>{p.signature![1]}</div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ background: C.porcelana, color: C.ink, fontFamily: MANROPE, fontWeight: 500 }}>
      <div style={{ position: "absolute", left: M, top: 84, width: 1080 - M * 2 }}>
        <div style={{ fontFamily: NUNITO, fontWeight: 800, fontStyle: "italic", fontSize: 64, lineHeight: 1.08, marginBottom: 40 }}>Fuentes del carrusel</div>
        {p.lines!.map((l, i) => (
          <div key={i} style={{ fontSize: 36, lineHeight: 1.32, marginBottom: 20 }}>
            <span style={{ fontWeight: 600 }}>{l.tag}</span> · {l.text}
          </div>
        ))}
        <div style={{ fontSize: 36, lineHeight: 1.32, marginTop: 34 }}>
          <span style={{ fontWeight: 600 }}>Fotografías</span> · {p.credits}
        </div>
      </div>
    </AbsoluteFill>
  );
};
