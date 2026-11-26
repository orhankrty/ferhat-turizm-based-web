import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { BRAND, CinemaFrameWatermark } from "./components/CinematicHelpers";
import { Scene1Intro } from "./scenes/Scene1Intro";
import { Scene2RouteMap } from "./scenes/Scene2RouteMap";
import { Scene3Capitals } from "./scenes/Scene3Capitals";
import { Scene4AirFleet } from "./scenes/Scene4AirFleet";
import { Scene5LandFleet } from "./scenes/Scene5LandFleet";
import { Scene6CabinLounge } from "./scenes/Scene6CabinLounge";
import { Scene7BranchesLounge } from "./scenes/Scene7BranchesLounge";
import { Scene8Experiences } from "./scenes/Scene8Experiences";
import { Scene9CrewOcc } from "./scenes/Scene9CrewOcc";
import { Scene10MetricsTrust } from "./scenes/Scene10MetricsTrust";
import { Scene11Finale } from "./scenes/Scene11Finale";

export const FPS = 60;
export const TOTAL_FRAMES = 10800; // Exact 180.00 seconds (03:00) @ 60 FPS
const T = 24; // 0.40s physics-driven overlap (10 x 24 = 240; 11040 - 240 = 10800)

const silkySpring = () =>
  springTiming({
    config: { damping: 200 },
    durationInFrames: T,
  });

export const FerhatTurizmTanitim: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark }}>
      {/* Background Music: DYSTINCT - YAMA.mp3 (Full 03:08 track fits 03:00 seamlessly, NO voiceover) */}
      <Audio
        src={staticFile("audio/yama.mp3")}
        volume={(f) => {
          // Graceful 3.0s S-curve intro swell ("saniyelik idrak" - never loud/shocking on frame 0)
          const fadeIn = interpolate(f, [0, 180], [0.02, 0.92], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          });
          // 5.0s cinematic finale fade-out
          const fadeOut = interpolate(f, [TOTAL_FRAMES - 300, TOTAL_FRAMES], [0.92, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.quad),
          });
          return Math.min(fadeIn, fadeOut);
        }}
      />

      {/* 11-Chapter 03:00 Ultra-Smooth Corporate Commercial with Dynamic Spring Transitions */}
      <TransitionSeries>
        {/* 1. 00:00 - 00:15 | Premiere Onboarding Prelude (0:00-0:04) & Brand Launch (0:04-0:15) */}
        <TransitionSeries.Sequence durationInFrames={924}>
          <Scene1Intro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1920, height: 1080 })}
          timing={silkySpring()}
        />

        {/* 2. 00:15 - 00:30 | 4 Capitals Dynamic Radar & Animated Flight Network */}
        <TransitionSeries.Sequence durationInFrames={924}>
          <Scene2RouteMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom-right" })}
          timing={silkySpring()}
        />

        {/* 3. 00:30 - 00:54 | 4 Prestigious Capitals Showcase (Nested Dynamic Slides) */}
        <TransitionSeries.Sequence durationInFrames={1464}>
          <Scene3Capitals />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={silkySpring()}
        />

        {/* 4. 00:54 - 01:16 | Private Air Fleet: 3 Branded Aircraft (Nested Dynamic Slides) */}
        <TransitionSeries.Sequence durationInFrames={1344}>
          <Scene4AirFleet />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={silkySpring()}
        />

        {/* 5. 01:16 - 01:38 | 80-Vehicle Luxury Land Fleet (Nested Dynamic Slides) */}
        <TransitionSeries.Sequence durationInFrames={1344}>
          <Scene5LandFleet />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={silkySpring()}
        />

        {/* 6. 01:38 - 01:56 | Business Class Air & Land Cabins + Split-Screen Comparison */}
        <TransitionSeries.Sequence durationInFrames={1104}>
          <Scene6CabinLounge />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={silkySpring()}
        />

        {/* 7. 01:56 - 02:12 | 4 Capitals Flagship Branches & VIP CIP Lounges */}
        <TransitionSeries.Sequence durationInFrames={984}>
          <Scene7BranchesLounge />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top-right" })}
          timing={silkySpring()}
        />

        {/* 8. 02:12 - 02:26 | Signature Experiences: Desert Safari, Cultural Tours & VIP Charter */}
        <TransitionSeries.Sequence durationInFrames={864}>
          <Scene8Experiences />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={silkySpring()}
        />

        {/* 9. 02:26 - 02:40 | Ferhat Aviation Academy Crew & 24/7 Global OCC Command Center */}
        <TransitionSeries.Sequence durationInFrames={864}>
          <Scene9CrewOcc />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1920, height: 1080 })}
          timing={silkySpring()}
        />

        {/* 10. 02:40 - 02:51 | Live Corporate Metrics & Global Safety Accreditations */}
        <TransitionSeries.Sequence durationInFrames={684}>
          <Scene10MetricsTrust />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={silkySpring()}
        />

        {/* 11. 02:51 - 03:00 | Grand Corporate Finale & Brand Seal */}
        <TransitionSeries.Sequence durationInFrames={540}>
          <Scene11Finale />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CinemaFrameWatermark totalFrames={TOTAL_FRAMES} />
    </AbsoluteFill>
  );
};
