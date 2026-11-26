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

interface HospitalitySlideProps {
  badge: string;
  icon: string;
  title: string;
  subtitle: string;
  img: string;
  perks: string[];
  dur: number;
}

const HospitalitySlide: React.FC<HospitalitySlideProps> = ({
  badge,
  icon,
  title,
  subtitle,
  img,
  perks,
  dur,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [dur - 20, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={img}
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.13}
        overlayGradient="linear-gradient(180deg, rgba(5,17,31,0.48) 0%, rgba(5,17,31,0.22) 44%, rgba(5,17,31,0.92) 100%)"
      />

      <div style={{ position: "absolute", top: 64, left: 96 }}>
        <GoldPillBadge icon={icon} text={badge} delay={6} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 88,
          transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px)`,
        }}
      >
        <h2
          style={{
            color: BRAND.white,
            fontSize: 66,
            fontWeight: 900,
            margin: 0,
            letterSpacing: -0.8,
            textShadow: "0 8px 28px rgba(0,0,0,0.7)",
          }}
        >
          {title}
        </h2>
        <GoldAccentLine width={220} delay={12} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.9)",
            fontSize: 28,
            fontWeight: 500,
            maxWidth: 1180,
            margin: "0 0 28px",
            lineHeight: 1.4,
            textShadow: "0 4px 16px rgba(0,0,0,0.7)",
          }}
        >
          {subtitle}
        </p>

        <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          {perks.map((perk, idx) => (
            <div
              key={perk}
              style={{
                padding: "14px 26px",
                borderRadius: 999,
                background: "rgba(6, 20, 36, 0.82)",
                border: "1.5px solid rgba(212, 175, 55, 0.56)",
                color: BRAND.goldLight,
                fontSize: 21,
                fontWeight: 700,
                opacity: interpolate(frame - 22 - idx * 12, [0, 18], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              ✦ {perk}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene6CabinLounge: React.FC = () => {
  // Total = 744 frames -> 2 slides x 372 frames (6.2s each)
  const dur = 372;
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark }}>
      <Sequence from={0} durationInFrames={dur}>
        <HospitalitySlide
          badge="36.000 FİTTE 5 YILDIZLI MİSAFİRPERVERLİK"
          icon="🍽️"
          title="Business Class & Sıcak Gurme Mutfak"
          subtitle="Şeflerimizin günlük hazırladığı %100 helal sertifikalı sıcak Ortadoğu yemekleri, porselen servis ve HEPA filtreli sessiz kabin konforu."
          img="img/ft-kabin-hava.jpg"
          perks={[
            "%100 Helal Sıcak İkram",
            "Geleneksel Türk & Arap Kahvesi",
            "Vegan & Çocuk Menüleri",
            "160° Yatabilen Deri Koltuklar",
          ]}
          dur={dur}
        />
      </Sequence>
      <Sequence from={dur} durationInFrames={dur}>
        <HospitalitySlide
          badge="4 BAŞKENTTE AMİRAL GEMİSİ ŞUBELER"
          icon="🏛️"
          title="VIP CIP Bekleme Salonları & Hızlı Vize"
          subtitle="Bakü, Dubai, Riyad ve Kahire merkez ofislerimizde kahve ikramı, çok dilli seyahat danışmanlığı ve öncelikli havalimanı geçiş ayrıcalığı."
          img="img/ft-sube-vip-lounge.jpg"
          perks={[
            "4 Başkentte VIP Lounge",
            "48 Saatte BAE & E-Vize Desteği",
            "4 Dilde Şube Temsilcisi",
            "Ücretsiz Bagaj Emanet",
          ]}
          dur={dur}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
