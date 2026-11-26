import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  BRAND,
  GoldAccentLine,
  KenBurnsBg,
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

interface CitySlideData {
  name: string;
  subtitle: string;
  tagline: string;
  hub: string;
  flightInfo: string;
  flag: string;
  img: string;
  panDir: number;
}

const CITIES: CitySlideData[] = [
  {
    name: "BAKÜ",
    subtitle: "AZERBAYCAN · HAZAR'IN İNCİSİ",
    tagline: "İçerişehir'in kadim dokusundan Alev Kuleleri'nin modern silüetine uzanan Kafkasya kapısı.",
    hub: "Nizami Merkez Şubesi · Haydar Aliyev Havalimanı (GYD)",
    flightInfo: "GYD ↔ DXB · RUH · CAI Direkt Uçuş",
    flag: "img/bayrak-azerbaycan.svg",
    img: "img-hd/ft-baku-ozel.jpg",
    panDir: 1,
  },
  {
    name: "DUBAİ",
    subtitle: "BİRLEŞİK ARAP EMİRLİKLERİ · KÖRFEZ HUB",
    tagline: "Burj Khalifa, lüks çöl safarileri ve 7/24 kesintisiz körfez operasyon merkezimiz.",
    hub: "Sheikh Zayed Tower 3 · Dubai Terminal 3 VIP Masası (DXB)",
    flightInfo: "DXB ↔ Günlük Hava & 2+1 Otoyol Seferi",
    flag: "img/bayrak-bae.svg",
    img: "img-hd/ft-dubai-ozel.jpg",
    panDir: -1,
  },
  {
    name: "RİYAD",
    subtitle: "SUUDİ ARABİSTAN · KRALLIĞIN KALBİ",
    tagline: "Tarihi Diriyah, Kingdom Centre ve 80 araçlık lüks kara filomuzun ana operasyon üssü.",
    hub: "Al Olaya İş Merkezi · Kral Halid Havalimanı (RUH)",
    flightInfo: "RUH ↔ Körfez & Kızıldeniz Ana Aktarma",
    flag: "img/bayrak-suudi.svg",
    img: "img-hd/ft-riyad-ozel.jpg",
    panDir: 1,
  },
  {
    name: "KAHİRE",
    subtitle: "MISIR · 4.500 YILLIK MEDENİYET",
    tagline: "Gize Piramitleri, Büyük Mısır Müzesi ve Nil gün batımında unutulmaz kültür yolculuğu.",
    hub: "Tahrir Nil İş Kulesi · Kahire Uluslararası (CAI)",
    flightInfo: "CAI ↔ Arkeolog Rehberli Özel Kültür Turları",
    flag: "img/bayrak-misir.svg",
    img: "img-hd/ft-kahire-ozel.jpg",
    panDir: -1,
  },
];

const CityCardSlide: React.FC<{ data: CitySlideData; index: number; dur: number }> = ({
  data,
  index,
  dur,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: { damping: 18, stiffness: 105 } });
  const subOp = interpolate(frame, [20, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={data.img}
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.12}
        panXFrom={data.panDir * -28}
        panXTo={data.panDir * 28}
        overlayGradient="linear-gradient(90deg, rgba(4,15,28,0.88) 0%, rgba(4,15,28,0.50) 52%, rgba(4,15,28,0.16) 100%)"
      />
      <LightSweep delay={12} duration={60} opacity={0.18} />

      {/* Left Editorial Cinema Block */}
      <div
        style={{
          position: "absolute",
          left: 108,
          bottom: 112,
          maxWidth: 960,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 16,
            opacity: interpolate(frame, [4, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img
            src={staticFile(data.flag)}
            style={{
              width: 60,
              height: 40,
              borderRadius: 6,
              objectFit: "cover",
              boxShadow: "0 6px 18px rgba(0,0,0,0.48)",
              border: "1.5px solid rgba(255,255,255,0.45)",
            }}
          />
          <span
            style={{
              color: BRAND.goldLight,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 3.4,
            }}
          >
            {data.subtitle}
          </span>
        </div>

        <MaskedHeadline delay={10} fontSize={118} style={{ letterSpacing: -2.5 }}>
          {data.name}
        </MaskedHeadline>

        <GoldAccentLine width={240} delay={16} align="left" />

        <p
          style={{
            color: "rgba(255,255,255,0.93)",
            fontSize: 30,
            fontWeight: 500,
            lineHeight: 1.42,
            margin: "0 0 26px",
            opacity: subOp,
            transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
            textShadow: "0 4px 18px rgba(0,0,0,0.72)",
          }}
        >
          {data.tagline}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, opacity: subOp }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "13px 24px",
              borderRadius: 14,
              background: "rgba(5, 18, 34, 0.82)",
              border: "1.5px solid rgba(212, 175, 55, 0.58)",
              color: BRAND.goldLight,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            <span>📍</span>
            <span>{data.hub}</span>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "13px 22px",
              borderRadius: 14,
              background: "rgba(212, 175, 55, 0.16)",
              border: "1.5px solid rgba(253, 230, 138, 0.45)",
              color: BRAND.white,
              fontSize: 19,
              fontWeight: 700,
            }}
          >
            <span>✈️</span>
            <span>{data.flightInfo}</span>
          </div>
        </div>
      </div>

      {/* Right-Side Chapter Counter */}
      <div style={{ position: "absolute", right: 108, bottom: 118, textAlign: "right" }}>
        <div
          style={{
            fontSize: 88,
            fontWeight: 900,
            color: "rgba(253, 230, 138, 0.92)",
            lineHeight: 1,
            textShadow: "0 8px 28px rgba(0,0,0,0.65)",
          }}
        >
          0{index + 1}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "rgba(255,255,255,0.74)",
            letterSpacing: 3,
            marginTop: 6,
          }}
        >
          / 04 BAŞKENT
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Exact total = 384 * 4 - 24 * 3 = 1536 - 72 = 1464 frames (ZERO dip-to-black cuts!)
export const Scene3Capitals: React.FC = () => {
  const slideDur = 384;
  const t = () => springTiming({ config: { damping: 200 }, durationInFrames: 24 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={slideDur}>
        <CityCardSlide data={CITIES[0]} index={0} dur={slideDur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={slideDur}>
        <CityCardSlide data={CITIES[1]} index={1} dur={slideDur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom-left" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={slideDur}>
        <CityCardSlide data={CITIES[2]} index={2} dur={slideDur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={slideDur}>
        <CityCardSlide data={CITIES[3]} index={3} dur={slideDur} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
