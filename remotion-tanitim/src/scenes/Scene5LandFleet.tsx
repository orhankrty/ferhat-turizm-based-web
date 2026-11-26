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
    img: "img-hd/ft-otobus-ozel.jpg",
    panDir: 1,
  },
  {
    badge: "KARAYOLUNDA BUSINESS CLASS",
    count: "50 CM DİZ MESAFESİ",
    title: "2+1 Yatabilen Deri Koltuk & 4K Multimedya",
    desc: "Her koltukta kişisel 4K ekran, 220V priz, 4.5G uydu interneti ve yol boyu sıcak ikram servisi.",
    img: "img-hd/ft-kabin-kara.jpg",
    panDir: -1,
  },
  {
    badge: "HAVALİMANI & PROTOKOL TRANSFER",
    count: "25 ADET",
    title: "Özel Şoförlü VIP Mercedes Sprinter",
    desc: "Bakü, Dubai, Riyad ve Kahire terminallerinden otelinize sıfır bekleme ile kapıdan kapıya ulaşım.",
    img: "img-hd/ft-vip-sprinter.jpg",
    panDir: 1,
  },
  {
    badge: "DUBAİ & RİYAD ÇÖL KEŞFİ",
    count: "10 ADET",
    title: "Özel Donanımlı 4x4 Çöl Safari Konvoyu",
    desc: "Sertifikalı çöl kaptanları ve uydu takip desteğiyle altın kum tepelerinde unutulmaz safari.",
    img: "img-hd/ft-col-safari.jpg",
    panDir: -1,
  },
];

const LandSlide: React.FC<{ data: LandSlideData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 8, fps, config: { damping: 18, stiffness: 110 } });

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={data.img}
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.12}
        panXFrom={data.panDir * -22}
        panXTo={data.panDir * 22}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.50) 0%, rgba(4,15,28,0.16) 45%, rgba(4,15,28,0.92) 100%)"
      />
      <LightSweep delay={14} duration={56} opacity={0.18} />

      <div style={{ position: "absolute", top: 62, left: 96 }}>
        <GoldPillBadge icon="🚌" text={data.badge} delay={5} />
      </div>

      <div style={{ position: "absolute", left: 96, right: 96, bottom: 90 }}>
        <div
          style={{
            display: "inline-block",
            background: `linear-gradient(135deg, ${BRAND.goldLight}, ${BRAND.gold})`,
            color: BRAND.navyDark,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 2,
            padding: "8px 26px",
            borderRadius: 999,
            marginBottom: 14,
            boxShadow: "0 8px 24px rgba(212,175,55,0.48)",
            transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`,
          }}
        >
          {data.count}
        </div>
        <MaskedHeadline delay={8} fontSize={66}>
          {data.title}
        </MaskedHeadline>
        <GoldAccentLine width={210} delay={14} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.92)",
            fontSize: 28,
            fontWeight: 500,
            maxWidth: 1160,
            margin: 0,
            lineHeight: 1.42,
            opacity: interpolate(frame, [16, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            textShadow: "0 4px 16px rgba(0,0,0,0.68)",
          }}
        >
          {data.desc}
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Exact total = 354 * 4 - 24 * 3 = 1416 - 72 = 1344 frames (ZERO dip-to-black cuts!)
export const Scene5LandFleet: React.FC = () => {
  const dur = 354;
  const t = () => springTiming({ config: { damping: 200 }, durationInFrames: 24 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={dur}>
        <LandSlide data={LAND_SLIDES[0]} dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <LandSlide data={LAND_SLIDES[1]} dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-top-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <LandSlide data={LAND_SLIDES[2]} dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <LandSlide data={LAND_SLIDES[3]} dur={dur} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
