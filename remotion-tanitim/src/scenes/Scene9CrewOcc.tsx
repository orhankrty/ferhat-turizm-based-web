import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  BRAND,
  GoldAccentLine,
  GoldPillBadge,
  KenBurnsBg,
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

const CrewSlide: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const langs = ["Türkçe", "Azərbaycan Dili", "العربية (Arapça)", "English"];

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img-hd/ft-ekip-kabin.jpg"
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.1}
        objectPosition="center 22%"
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.50) 0%, rgba(4,15,28,0.18) 42%, rgba(4,15,28,0.92) 100%)"
      />
      <LightSweep delay={14} duration={60} opacity={0.18} />

      <div style={{ position: "absolute", top: 62, left: 96 }}>
        <GoldPillBadge icon="👨‍✈️" text="FERHAT HAVACILIK AKADEMİSİ · 320+ UZMAN KADRO" delay={5} />
      </div>

      <div style={{ position: "absolute", left: 96, right: 96, bottom: 86 }}>
        <MaskedHeadline delay={10} fontSize={64}>
          4 Dilde Güler Yüzlü &amp; Sertifikalı Ekip
        </MaskedHeadline>
        <GoldAccentLine width={220} delay={16} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.92)",
            fontSize: 27,
            maxWidth: 1200,
            margin: "0 0 26px",
            lineHeight: 1.42,
            opacity: interpolate(frame, [16, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          6.000+ saat tecrübeli EASA/ICAO kaptan pilotlarımız, çift kaptanlı karayolu güvenlik protokolümüz ve uluslararası eğitimli kabin ekibimizle daima güvendesiniz.
        </p>
        <div style={{ display: "flex", gap: 14 }}>
          {langs.map((l, i) => {
            const s = spring({ frame: frame - 22 - i * 8, fps, config: { damping: 16, stiffness: 120 } });
            return (
              <div
                key={l}
                style={{
                  padding: "12px 24px",
                  borderRadius: 999,
                  background: "rgba(5, 18, 34, 0.84)",
                  border: "1.5px solid rgba(212, 175, 55, 0.6)",
                  color: BRAND.goldLight,
                  fontSize: 20,
                  fontWeight: 700,
                  transform: `translateY(${interpolate(s, [0, 1], [18, 0])}px)`,
                }}
              >
                🌐 {l}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const OccCommandSlide: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.14);

  const items = [
    { label: "CANLI UÇUŞ RADARI", val: "3 Uçak · Anlık Telemetri" },
    { label: "GPS FİLO TAKİP", val: "80 Araç · Uydu İzleme" },
    { label: "ACİL DESTEK HIZI", val: "< 45 Saniye Yanıt" },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img-hd/ft-kurumsal-merkez.jpg"
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.11}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.58) 0%, rgba(4,15,28,0.28) 44%, rgba(4,15,28,0.94) 100%)"
      />
      <LightSweep delay={16} duration={60} opacity={0.18} />

      <div style={{ position: "absolute", top: 62, left: 96, display: "flex", alignItems: "center", gap: 18 }}>
        <GoldPillBadge icon="📡" text="7/24 GLOBAL UÇUŞ & FİLO KOMUTA MERKEZİ (OCC)" delay={5} />
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            background: "rgba(22, 163, 74, 0.22)",
            border: "1.5px solid rgba(74, 222, 128, 0.7)",
            color: "#86efac",
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              background: "#4ade80",
              opacity: pulse,
              boxShadow: "0 0 12px #4ade80",
            }}
          />
          CANLI İZLEME AKTİF
        </div>
      </div>

      <div style={{ position: "absolute", left: 96, right: 96, bottom: 86 }}>
        <MaskedHeadline delay={10} fontSize={62}>
          Her Kilometrede Kesintisiz Dijital Gözetim
        </MaskedHeadline>
        <GoldAccentLine width={220} delay={16} align="left" />
        <div style={{ display: "flex", gap: 22, marginTop: 18 }}>
          {items.map((it, idx) => {
            const p = spring({ frame: frame - 22 - idx * 10, fps, config: { damping: 16, stiffness: 110 } });
            return (
              <div
                key={it.label}
                style={{
                  flex: 1,
                  padding: "24px 28px",
                  borderRadius: 18,
                  background: "rgba(5, 18, 34, 0.86)",
                  border: "1.5px solid rgba(212, 175, 55, 0.56)",
                  transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
                }}
              >
                <div style={{ color: BRAND.goldLight, fontSize: 15, fontWeight: 800, letterSpacing: 2 }}>
                  {it.label}
                </div>
                <div style={{ color: BRAND.white, fontSize: 27, fontWeight: 900, marginTop: 8 }}>
                  {it.val}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Exact total = 444 * 2 - 24 = 864 frames (02:26 - 02:40)
export const Scene9CrewOcc: React.FC = () => {
  const dur = 444;
  const t = () => springTiming({ config: { damping: 200 }, durationInFrames: 24 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={dur}>
        <CrewSlide dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <OccCommandSlide dur={dur} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
