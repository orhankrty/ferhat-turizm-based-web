import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BRAND,
  GoldAccentLine,
  GoldPillBadge,
  KenBurnsBg,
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
    route: "Bakü (GYD) ↔ Dubai (DXB) · Riyad (RUH)",
    img: "img/ft-ucak-ozel.jpg",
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
    route: "Kahire (CAI) ↔ Riyad (RUH) · Dubai (DXB)",
    img: "img/ft-boeing-nil-sahini.jpg",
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
    route: "Dubai (DXB) ↔ Riyad (RUH) · VIP Charter",
    img: "img/ft-embraer-korfez.jpg",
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

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 110 } });
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [dur - 20, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={plane.img}
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.13}
        panXFrom={plane.panDir * -22}
        panXTo={plane.panDir * 22}
        overlayGradient="linear-gradient(180deg, rgba(5,17,31,0.58) 0%, rgba(5,17,31,0.16) 44%, rgba(5,17,31,0.92) 100%)"
      />

      {/* Top Left Fleet Title */}
      <div style={{ position: "absolute", top: 64, left: 96 }}>
        <GoldPillBadge icon="✈️" text="GÖKYÜZÜNDEKİ GÜCÜMÜZ · 3 ÖZEL YOLCU UÇAĞI" delay={4} />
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
          transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px)`,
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
            <h2
              style={{
                color: BRAND.white,
                fontSize: 70,
                fontWeight: 900,
                margin: 0,
                letterSpacing: -1,
                textShadow: "0 8px 28px rgba(0,0,0,0.7)",
              }}
            >
              {plane.model}
            </h2>
            <span
              style={{
                color: BRAND.goldLight,
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              “{plane.nickname}”
            </span>
          </div>
          <GoldAccentLine width={220} delay={14} align="left" />
          <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 24, fontWeight: 600 }}>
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
                  minWidth: 215,
                  padding: "20px 24px",
                  borderRadius: 18,
                  background: "rgba(6, 20, 36, 0.84)",
                  border: "1.5px solid rgba(212, 175, 55, 0.52)",
                  boxShadow: "0 14px 32px rgba(0,0,0,0.45)",
                  transform: `translateY(${interpolate(tileS, [0, 1], [24, 0])}px)`,
                  opacity: interpolate(frame - 16 - i * 10, [0, 16], [0, 1], {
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
                <div style={{ color: BRAND.white, fontSize: 24, fontWeight: 800 }}>
                  {sp.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene4AirFleet: React.FC = () => {
  // Total = 864 frames (3 x 288 frames = 4.8s per aircraft)
  const dur = 288;
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark }}>
      {PLANES.map((p, i) => (
        <Sequence key={p.nickname} from={i * dur} durationInFrames={dur}>
          <PlaneSlide plane={p} dur={dur} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
