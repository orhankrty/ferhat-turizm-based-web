import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BRAND,
  GoldAccentLine,
  GoldParticles,
  GoldPillBadge,
  KenBurnsBg,
  MaskedHeadline,
} from "../components/CinematicHelpers";

// Scene 10: 684 frames (02:40 - 02:51)
export const Scene10MetricsTrust: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { target: 3, suffix: "", label: "Özel Yolcu Uçağı", decimals: 0 },
    { target: 80, suffix: "", label: "Lüks VIP Kara Aracı", decimals: 0 },
    { target: 4, suffix: "", label: "Stratejik Başkent", decimals: 0 },
    { target: 120, suffix: "K+", label: "Mutlu Yolcu", decimals: 0 },
    { target: 4.9, suffix: "/5", label: "Müşteri Memnuniyeti", decimals: 1 },
    { target: 99.4, suffix: "%", label: "Zamanında Kalkış", decimals: 1 },
  ];

  const certs = [
    "TÜRSAB A-14820",
    "IATA ÜYESİ",
    "ICAO STANDARTI",
    "ISO 9001 KALİTE",
    "ISO 27001 GÜVENLİK",
    "50.000€ SEYAHAT SİGORTASI",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img-hd/ft-kampanya-2026.jpg"
        durationInFrames={684}
        scaleFrom={1.04}
        scaleTo={1.12}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.86) 0%, rgba(7,23,42,0.78) 50%, rgba(4,15,28,0.95) 100%)"
      />
      <GoldParticles count={28} opacity={0.55} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: "0 92px",
          textAlign: "center",
        }}
      >
        <GoldPillBadge icon="🛡️" text="ULUSLARARASI GÜVENCE & KANITLANMIŞ BAŞARI" delay={6} />
        <div style={{ marginTop: 18 }}>
          <MaskedHeadline delay={14} fontSize={64}>
            Rakamlarla Ferhat Turizm Güvencesi
          </MaskedHeadline>
        </div>
        <GoldAccentLine width={240} delay={22} />

        {/* 6 Live Animated Metric Tiles (3x2 Balanced Grid) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
            width: "100%",
            marginTop: 22,
            marginBottom: 38,
          }}
        >
          {stats.map((st, idx) => {
            const p = spring({
              frame: frame - 22 - idx * 7,
              fps,
              config: { damping: 16, stiffness: 95 },
            });
            const countProg = interpolate(frame - 26 - idx * 6, [0, 85], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const currentVal =
              st.decimals > 0
                ? (st.target * countProg).toFixed(st.decimals)
                : Math.round(st.target * countProg).toString();

            return (
              <div
                key={st.label}
                style={{
                  padding: "28px 24px",
                  borderRadius: 22,
                  background: "rgba(5, 18, 34, 0.88)",
                  border: "1.5px solid rgba(212, 175, 55, 0.58)",
                  boxShadow: "0 18px 44px rgba(0,0,0,0.48)",
                  transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
                  opacity: interpolate(frame - 18 - idx * 7, [0, 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  style={{
                    fontSize: 66,
                    fontWeight: 900,
                    color: BRAND.goldLight,
                    lineHeight: 1.05,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {st.suffix === "%" ? `%${currentVal}` : `${currentVal}${st.suffix}`}
                </div>
                <div style={{ color: BRAND.white, fontSize: 22, fontWeight: 700, marginTop: 10 }}>
                  {st.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Official Global Accreditations Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
            opacity: interpolate(frame, [90, 130], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {certs.map((c) => (
            <div
              key={c}
              style={{
                padding: "11px 22px",
                borderRadius: 999,
                background: "rgba(212, 175, 55, 0.16)",
                border: "1.5px solid rgba(245, 208, 96, 0.58)",
                color: BRAND.goldLight,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: 1.5,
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
