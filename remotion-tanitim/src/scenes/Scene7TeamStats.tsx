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
  GoldParticles,
  GoldPillBadge,
  KenBurnsBg,
} from "../components/CinematicHelpers";

const CrewSegment: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, stiffness: 105 } });
  const fadeOut = interpolate(frame, [dur - 20, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img/ft-ekip-kabin.jpg"
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.12}
        panYFrom={-10}
        panYTo={10}
        overlayGradient="linear-gradient(180deg, rgba(5,17,31,0.52) 0%, rgba(5,17,31,0.20) 42%, rgba(5,17,31,0.92) 100%)"
      />
      <div style={{ position: "absolute", top: 64, left: 96 }}>
        <GoldPillBadge icon="👨‍✈️" text="FERHAT HAVACILIK AKADEMİSİ · 320+ UZMAN KADRO" delay={5} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 92,
          transform: `translateY(${interpolate(s, [0, 1], [32, 0])}px)`,
        }}
      >
        <h2
          style={{
            color: BRAND.white,
            fontSize: 64,
            fontWeight: 900,
            margin: 0,
            textShadow: "0 8px 26px rgba(0,0,0,0.7)",
          }}
        >
          4 Dilde Güler Yüzlü &amp; Sertifikalı Ekip
        </h2>
        <GoldAccentLine width={220} delay={12} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.9)",
            fontSize: 28,
            maxWidth: 1180,
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          6.000+ saat tecrübeli EASA/ICAO kaptan pilotlarımız, çift kaptanlı karayolu ekiplerimiz ve Türkçe, Azerbaycan Türkçesi, Arapça, İngilizce konuşan kabin personelimizle daima yanınızdayız.
        </p>
      </div>
    </AbsoluteFill>
  );
};

const StatsOccSegment: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const stats = [
    { target: 3, suffix: "", label: "Özel Yolcu Uçağı", isFloat: false },
    { target: 80, suffix: "", label: "Lüks VIP Kara Aracı", isFloat: false },
    { target: 4, suffix: "", label: "Başkent Şubesi", isFloat: false },
    { target: 120, suffix: "K+", label: "Mutlu Yolcu", isFloat: false },
    { target: 4.9, suffix: "/5", label: "Memnuniyet Puanı", isFloat: true },
  ];

  const certs = ["TÜRSAB A-14820", "IATA", "ICAO", "ISO 9001", "ISO 27001", "50.000€ SİGORTA"];

  return (
    <AbsoluteFill style={{ opacity: fadeIn, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img/ft-kurumsal-merkez.jpg"
        durationInFrames={dur}
        scaleFrom={1.04}
        scaleTo={1.13}
        overlayGradient="linear-gradient(180deg, rgba(5,17,31,0.82) 0%, rgba(7,23,42,0.76) 50%, rgba(5,17,31,0.94) 100%)"
      />
      <GoldParticles count={20} opacity={0.5} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: "0 96px",
          textAlign: "center",
        }}
      >
        <GoldPillBadge icon="📡" text="7/24 GLOBAL OPERASYON & TELEMETRİ MERKEZİ" delay={6} />
        <h2
          style={{
            color: BRAND.white,
            fontSize: 62,
            fontWeight: 900,
            margin: "22px 0 8px",
            textShadow: "0 6px 24px rgba(0,0,0,0.65)",
          }}
        >
          Rakamlarla Ferhat Turizm Güvencesi
        </h2>
        <GoldAccentLine width={220} delay={16} />

        {/* 5 Animated Gold Metric Cards */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            marginTop: 28,
            marginBottom: 42,
            width: "100%",
          }}
        >
          {stats.map((st, idx) => {
            const p = spring({
              frame: frame - 18 - idx * 8,
              fps,
              config: { damping: 16, stiffness: 90 },
            });
            const countProg = interpolate(frame - 22 - idx * 6, [0, 70], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const currentVal = st.isFloat
              ? (st.target * countProg).toFixed(1)
              : Math.round(st.target * countProg).toString();

            return (
              <div
                key={st.label}
                style={{
                  flex: 1,
                  padding: "32px 20px",
                  borderRadius: 22,
                  background: "rgba(6, 20, 36, 0.86)",
                  border: "1.5px solid rgba(212, 175, 55, 0.56)",
                  boxShadow: "0 18px 42px rgba(0,0,0,0.48)",
                  transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
                  opacity: interpolate(frame - 14 - idx * 8, [0, 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  style={{
                    fontSize: 68,
                    fontWeight: 900,
                    color: BRAND.goldLight,
                    lineHeight: 1.05,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {currentVal}
                  {st.suffix}
                </div>
                <div
                  style={{
                    color: BRAND.white,
                    fontSize: 21,
                    fontWeight: 700,
                    marginTop: 12,
                  }}
                >
                  {st.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Official Accreditation Badges */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            flexWrap: "wrap",
            opacity: interpolate(frame, [95, 130], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {certs.map((c) => (
            <div
              key={c}
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                background: "rgba(212, 175, 55, 0.14)",
                border: "1px solid rgba(245, 208, 96, 0.55)",
                color: BRAND.goldLight,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: 1.6,
              }}
            >
              ✓ {c}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Scene7TeamStats: React.FC = () => {
  // Total = 624 frames -> 294 frames Crew + 330 frames 24/7 OCC & Live Counters
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark }}>
      <Sequence from={0} durationInFrames={294}>
        <CrewSegment dur={294} />
      </Sequence>
      <Sequence from={294} durationInFrames={330}>
        <StatsOccSegment dur={330} />
      </Sequence>
    </AbsoluteFill>
  );
};
