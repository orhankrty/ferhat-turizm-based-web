import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  BRAND,
  GoldAccentLine,
  GoldPillBadge,
  KenBurnsBg,
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

interface PlaneData {
  tag: string;
  model: string;
  nickname: string;
  route: string;
  img: string;
  specs: { label: string; value: string }[];
  panDir: number;
}

const PLANES: PlaneData[] = [
  {
    tag: "HAVA FİLOSU · UÇAK 01",
    model: "FT-AIRBUS A320neo",
    nickname: "GÖKBÖRÜ",
    route: "Bakü (GYD) ↔ Dubai (DXB) · Riyad (RUH) · Menzil 6.300 km",
    img: "img-hd/ft-ucak-ozel.jpg",
    specs: [
      { label: "KAPASİTE", value: "180 Koltuk" },
      { label: "DİZ MESAFESİ", value: "34 İnç Konfor" },
      { label: "BAĞLANTI", value: "Uydu Wi-Fi & USB-C" },
    ],
    panDir: 1,
  },
  {
    tag: "HAVA FİLOSU · UÇAK 02",
    model: "FT-BOEING 737-800",
    nickname: "NİL ŞAHİNİ",
    route: "Kahire (CAI) ↔ Riyad (RUH) · Dubai (DXB) · Menzil 5.436 km",
    img: "img-hd/ft-boeing-nil-sahini.jpg",
    specs: [
      { label: "KAPASİTE", value: "174 Koltuk" },
      { label: "BAGAJ HAKKI", value: "30 kg + 8 kg Kabin" },
      { label: "GÜVENLİK", value: "EASA & ICAO" },
    ],
    panDir: -1,
  },
  {
    tag: "HAVA FİLOSU · UÇAK 03",
    model: "FT-EMBRAER E195-E2",
    nickname: "KÖRFEZ YILDIZI",
    route: "Dubai (DXB) ↔ Riyad (RUH) · VIP Charter · Menzil 4.815 km",
    img: "img-hd/ft-embraer-korfez.jpg",
    specs: [
      { label: "DÜZEN", value: "2+2 Orta Koltuksuz" },
      { label: "KAPASİTE", value: "132 Deri Koltuk" },
      { label: "SERVİS", value: "Kırmızı Halı VIP" },
    ],
    panDir: 1,
  },
];

const PlaneSlide: React.FC<{ plane: PlaneData; dur: number }> = ({ plane, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={plane.img}
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.11}
        panXFrom={plane.panDir * -24}
        panXTo={plane.panDir * 24}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.56) 0%, rgba(4,15,28,0.14) 44%, rgba(4,15,28,0.92) 100%)"
      />
      <LightSweep delay={16} duration={64} opacity={0.22} />

      <div style={{ position: "absolute", top: 62, left: 96 }}>
        <GoldPillBadge icon="✈️" text="GÖKYÜZÜNDEKİ GÜCÜMÜZ · 3 ÖZEL YOLCU UÇAĞI" delay={6} />
      </div>

      {/* Bottom Luxury Specification Deck */}
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 40,
        }}
      >
        <div>
          <div
            style={{
              color: BRAND.goldLight,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: 3.2,
              marginBottom: 8,
            }}
          >
            {plane.tag}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
            <MaskedHeadline delay={8} fontSize={72}>
              {plane.model}
            </MaskedHeadline>
            <span
              style={{
                color: BRAND.goldLight,
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: 2,
                opacity: interpolate(frame, [16, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}
            >
              “{plane.nickname}”
            </span>
          </div>
          <GoldAccentLine width={230} delay={16} align="left" />
          <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 24, fontWeight: 600 }}>
            {plane.route}
          </div>
        </div>

        {/* 3 Frosted Spec Tiles */}
        <div style={{ display: "flex", gap: 18 }}>
          {plane.specs.map((sp, i) => {
            const tileS = spring({
              frame: frame - 18 - i * 10,
              fps,
              config: { damping: 16, stiffness: 120 },
            });
            return (
              <div
                key={sp.label}
                style={{
                  minWidth: 218,
                  padding: "20px 24px",
                  borderRadius: 18,
                  background: "rgba(5, 18, 34, 0.86)",
                  border: "1.5px solid rgba(212, 175, 55, 0.56)",
                  boxShadow: "0 16px 36px rgba(0,0,0,0.48)",
                  transform: `translateY(${interpolate(tileS, [0, 1], [28, 0])}px)`,
                  opacity: interpolate(frame - 16 - i * 10, [0, 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  style={{
                    color: BRAND.goldLight,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 2,
                    marginBottom: 6,
                  }}
                >
                  {sp.label}
                </div>
                <div style={{ color: BRAND.white, fontSize: 24, fontWeight: 800 }}>{sp.value}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Exact total = 464 * 3 - 24 * 2 = 1392 - 48 = 1344 frames (ZERO dip-to-black cuts!)
export const Scene4AirFleet: React.FC = () => {
  const dur = 464;
  const t = () => springTiming({ config: { damping: 200 }, durationInFrames: 24 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={dur}>
        <PlaneSlide plane={PLANES[0]} dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <PlaneSlide plane={PLANES[1]} dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <PlaneSlide plane={PLANES[2]} dur={dur} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
