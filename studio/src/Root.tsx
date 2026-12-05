import React from "react";
import { Composition } from "remotion";
import { FORMATS, Short } from "./compositions/Short";
import type { ShortSpec } from "./types";
import { Ficha } from "./compositions/Ficha";
import demo from "../../videos/demo/spec.json";

export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="Ficha" component={Ficha as unknown as React.FC<Record<string, unknown>>} fps={30} width={1080} height={1350} durationInFrames={1} defaultProps={{ kind: "dato", bg: "rosa", top: "Prueba", fact: "Prueba", mark: "a / b" }} />
  <Composition
    id="Short"
    component={Short as unknown as React.FC<Record<string, unknown>>}
    fps={30}
    width={1080}
    height={1920}
    durationInFrames={300}
    defaultProps={demo as unknown as Record<string, unknown>}
    calculateMetadata={({ props }) => {
      const spec = props as unknown as ShortSpec;
      const fps = spec.fps ?? 30;
      const f = FORMATS[spec.format ?? "vertical"];
      return { fps, width: f.width, height: f.height, durationInFrames: Math.max(1, Math.round(spec.duration * fps)) };
    }}
  />
  </>
);
