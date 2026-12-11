import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { ensureFonts } from "../fonts";
import type { Layer, ShortSpec } from "../types";
import { Background } from "../components/Background";
import { KineticTitle } from "../components/KineticTitle";
import { Bubble } from "../components/Bubble";
import { RefImage } from "../components/RefImage";
import { RefClip } from "../components/RefClip";
import { Captions } from "../components/Captions";
import { Hero, Select, Stack } from "../components/Editorial";
import { AnimClip } from "../components/AnimClip";
import { Contraste, Fotograma } from "../components/Contraste";
import { NameTag, PodCard, PodVideo } from "../components/Podcast";
import { Footer, Logo, Logos } from "../components/Logos";
import { Ideas } from "../components/Institucional";
import { Article, Callout, Chart, Compare, Headline, Lesson, NewsBar, Quiz, Quote, Steps, Ticker, Timeline } from "../components/Institucional";
import { applyTheme } from "../theme";
import { Emoji, Flash, List, LowerThird, ProgressBar, SafeZones, Stat } from "../components/Extras";

ensureFonts();

export const FORMATS = {
  vertical: { width: 1080, height: 1920 },
  square: { width: 1080, height: 1080 },
  portrait: { width: 1080, height: 1350 },
  horizontal: { width: 1920, height: 1080 },
} as const;

const renderLayer = (l: Layer, durationInFrames: number) => {
  const d = durationInFrames;
  switch (l.type) {
    case "title":
      return <KineticTitle {...l} duration={d} />;
    case "bubble":
      return <Bubble {...l} duration={d} />;
    case "image":
      return <RefImage {...l} duration={d} />;
    case "clip":
      return <RefClip {...l} duration={d} />;
    case "lowerThird":
      return <LowerThird {...l} duration={d} />;
    case "stat":
      return <Stat {...l} duration={d} />;
    case "list":
      return <List {...l} duration={d} />;
    case "emoji":
      return <Emoji {...l} duration={d} />;
    case "flash":
      return <Flash {...l} duration={d} />;
    case "hero":
      return <Hero {...l} duration={d} />;
    case "select":
      return <Select {...l} duration={d} />;
    case "stack":
      return <Stack {...l} duration={d} />;
    case "anim":
      return <AnimClip {...l} duration={d} />;
    case "logo":
      return <Logo {...l} duration={d} />;
    case "footer":
      return <Footer {...l} duration={d} />;
    case "logos":
      return <Logos {...l} duration={d} />;
    case "newsbar":
      return <NewsBar {...l} duration={d} />;
    case "headline":
      return <Headline {...l} duration={d} />;
    case "ticker":
      return <Ticker {...l} duration={d} />;
    case "quote":
      return <Quote {...l} duration={d} />;
    case "chart":
      return <Chart {...l} duration={d} />;
    case "article":
      return <Article {...l} duration={d} />;
    case "timeline":
      return <Timeline {...l} duration={d} />;
    case "lesson":
      return <Lesson {...l} duration={d} />;
    case "steps":
      return <Steps {...l} duration={d} />;
    case "compare":
      return <Compare {...l} duration={d} />;
    case "quiz":
      return <Quiz {...l} duration={d} />;
    case "ideas":
      return <Ideas {...l} duration={d} />;
    case "callout":
      return <Callout {...l} duration={d} />;
    case "podvideo":
      return <PodVideo {...l} duration={d} />;
    case "podcard":
      return <PodCard {...l} duration={d} />;
    case "nametag":
      return <NameTag {...l} duration={d} />;
    case "contraste":
      return <Contraste {...l} duration={d} />;
    case "fotograma":
      return <Fotograma {...l} duration={d} />;
  }
};

export const Short: React.FC<ShortSpec> = (spec) => {
  applyTheme(spec.theme);
  const { fps, durationInFrames } = useVideoConfig();
  const sec = (s: number) => Math.round(s * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <Background bg={spec.background} />
      {spec.layers.map((l, i) => {
        const from = sec(l.from);
        const dur = Math.max(1, Math.min(sec(l.duration), durationInFrames - from));
        return (
          <Sequence key={i} from={from} durationInFrames={dur} name={`${l.type} ${i}`}>
            {renderLayer(l, dur)}
          </Sequence>
        );
      })}
      {spec.captions?.data?.length ? <Captions data={spec.captions.data} style={spec.captions.style} y={spec.captions.y} color={spec.captions.color} highlight={spec.captions.highlight} fontSize={spec.captions.fontSize} maxChars={spec.captions.maxChars} /> : null}
      {spec.progressBar ? <ProgressBar color={typeof spec.progressBar === "string" ? spec.progressBar : undefined} /> : null}
      {spec.music ? (
        <Audio
          src={staticFile(spec.music.src)}
          volume={(f) =>
            (spec.music!.volume ?? 0.15) *
            interpolate(f, [0, 15, durationInFrames - sec(spec.music!.fadeOut ?? 1.5), durationInFrames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }
        />
      ) : null}
      {(spec.sfx ?? []).map((s, i) => (
        <Sequence key={`sfx${i}`} from={sec(s.at)} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume ?? 0.6} />
        </Sequence>
      ))}
      {spec.safeZones ? <SafeZones /> : null}
    </AbsoluteFill>
  );
};
