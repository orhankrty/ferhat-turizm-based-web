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

interface LandSlideData {
  badge: string;
  count: string;
  title: string;
  desc: string;
  img: string;
  panDir: number;
}

const LAND_SLIDES: LandSlideData[] = [
  {
    badge: "80 ARAÇLIK LÜKS KARA FİLOSU",
    count: "45 ADET",
    title: "2+1 Mercedes-Benz Travego & Tourismo",
    desc: "Riyad – Dubai otoyol konvoyları ve uluslararası kültür turları için çift kaptan güvencesi.",
    img: "img/ft-otobus-ozel.jpg",
    panDir: 1,
  },
  {
    badge: "KARAYOLUNDA BUSINESS CLASS",
    count: "50 CM DİZ MESAFESİ",
    title: "2+1 Yatabilen Deri Koltuk & 4K Multimedya",
    desc: "Her koltukta kişisel 4K ekran, 220V priz, 4.5G uydu interneti ve yol boyu sıcak ikram servisi.",
    img: "img/ft-kabin-kara.jpg",
    panDir: -1,
  },
  {
    badge: "HAVALİMANI & PROTOKOL TRANSFER",
    count: "25 ADET",
    title: "Özel Şoförlü VIP Mercedes Sprinter",
    desc: "Bakü, Dubai, Riyad ve Kahire terminallerinden otelinize sıfır bekleme ile kapıdan kapıya ulaşım.",
    img: "img/ft-vip-sprinter.jpg",
    panDir: 1,
  },
  {
    badge: "DUBAİ & RİYAD ÇÖL KEŞFİ",
    count: "10 ADET",
    title: "Özel Donanımlı 4x4 Çöl Safari Konvoyu",
    desc: "Sertifikalı çöl kaptanları ve uydu takip desteğiyle altın kum tepelerinde unutulmaz safari.",
    img: "img/ft-col-safari.jpg",
    panDir: -1,
  },
];

const LandSlide: React.FC<{ data: LandSlideData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, stiffness: 115 } });
  const fadeIn = interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [dur - 16, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={data.img}
        durationInFrames={dur}
        scaleFrom={1.04}
        scaleTo={1.14}
        panXFrom={data.panDir * -20}
        panXTo={data.panDir * 20}
        overlayGradient="linear-gradient(180deg, rgba(5,17,31,0.52) 0%, rgba(5,17,31,0.18) 45%, rgba(5,17,31,0.90) 100%)"
      />

      <div style={{ position: "absolute", top: 64, left: 96 }}>
        <GoldPillBadge icon="🚌" text={data.badge} delay={4} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 92,
          transform: `translateY(${interpolate(s, [0, 1], [34, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: `linear-gradient(135deg, ${BRAND.goldLight}, ${BRAND.gold})`,
            color: BRAND.navyDark,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 2,
            padding: "8px 24px",
            borderRadius: 999,
            marginBottom: 16,
            boxShadow: "0 8px 22px rgba(212,175,55,0.45)",
          }}
        >
          {data.count}
        </div>
        <h2
          style={{
            color: BRAND.white,
            fontSize: 64,
            fontWeight: 900,
            margin: 0,
            letterSpacing: -0.8,
            textShadow: "0 8px 28px rgba(0,0,0,0.7)",
          }}
        >
          {data.title}
        </h2>
        <GoldAccentLine width={200} delay={10} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.9)",
            fontSize: 28,
            fontWeight: 500,
            maxWidth: 1120,
            margin: 0,
            lineHeight: 1.4,
            textShadow: "0 4px 16px rgba(0,0,0,0.65)",
          }}
        >
          {data.desc}
        </p>
      </div>
    </AbsoluteFill>
  );
};

export const Scene5LandFleet: React.FC = () => {
  // Total = 744 frames -> 4 slides x 186 frames (3.1s each)
  const dur = 186;
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark }}>
      {LAND_SLIDES.map((item, i) => (
        <Sequence key={item.title} from={i * dur} durationInFrames={dur}>
          <LandSlide data={item} dur={dur} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
