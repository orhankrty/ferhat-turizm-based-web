import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { CinemaFrameWatermark, BRAND } from "./components/CinematicHelpers";
import { Scene1Intro } from "./scenes/Scene1Intro";
import { Scene2RouteMap } from "./scenes/Scene2RouteMap";
import { Scene3Capitals } from "./scenes/Scene3Capitals";
import { Scene4AirFleet } from "./scenes/Scene4AirFleet";
import { Scene5LandFleet } from "./scenes/Scene5LandFleet";
import { Scene6CabinLounge } from "./scenes/Scene6CabinLounge";
import { Scene7TeamStats } from "./scenes/Scene7TeamStats";
import { Scene8Outro } from "./scenes/Scene8Outro";

export const FPS = 60;
export const TOTAL_FRAMES = 5400; // Exact 90.00 seconds (01:30) @ 60 FPS
const T = 24; // 0.40s smooth transition overlap (7 x 24 = 168; 5568 - 168 = 5400)

export const FerhatTurizmTanitim: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark }}>
      {/* Background Music: DYSTINCT - YAMA.mp3 (No Voiceover, Studio Fade-In & Fade-Out) */}
      <Audio
        src={staticFile("audio/yama.mp3")}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 90], [0, 0.92], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(f, [TOTAL_FRAMES - 210, TOTAL_FRAMES], [0.92, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return Math.min(fadeIn, fadeOut);
        }}
      />

      {/* 8-Scene 90-Second Corporate Commercial Timeline */}
      <TransitionSeries>
        {/* 1. Brand Intro (00:00 - 00:08) */}
        <TransitionSeries.Sequence durationInFrames={504}>
          <Scene1Intro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 2. 4 Capitals Animated SVG Flight Corridor Network (00:08 - 00:18) */}
        <TransitionSeries.Sequence durationInFrames={624}>
          <Scene2RouteMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 3. 4 Capitals Cinematic Showcase: Baku, Dubai, Riyadh, Cairo (00:18 - 00:34) */}
        <TransitionSeries.Sequence durationInFrames={984}>
          <Scene3Capitals />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 4. Air Fleet: 3 Branded Aircraft (00:34 - 00:48) */}
        <TransitionSeries.Sequence durationInFrames={864}>
          <Scene4AirFleet />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 5. Land Fleet: 80 Luxury Vehicles (00:48 - 01:00) */}
        <TransitionSeries.Sequence durationInFrames={744}>
          <Scene5LandFleet />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 6. Business Class Gourmet Cabin & 4 Capitals VIP CIP Lounges (01:00 - 01:12) */}
        <TransitionSeries.Sequence durationInFrames={744}>
          <Scene6CabinLounge />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 7. Certified Crew, 24/7 OCC & Live Counters (01:12 - 01:22) */}
        <TransitionSeries.Sequence durationInFrames={624}>
          <Scene7TeamStats />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 8. Grand Finale & Official Brand Seal (01:22 - 01:30) */}
        <TransitionSeries.Sequence durationInFrames={480}>
          <Scene8Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle Cinema Top/Bottom Hairlines & Top-Right Brand Signature */}
      <CinemaFrameWatermark />
    </AbsoluteFill>
  );
};
