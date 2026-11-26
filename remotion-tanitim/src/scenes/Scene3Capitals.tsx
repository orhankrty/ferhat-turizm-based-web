import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND, GoldAccentLine, KenBurnsBg } from "../components/CinematicHelpers";

interface CitySlideData {
  name: string;
  subtitle: string;
  tagline: string;
  hub: string;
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
    flag: "img/bayrak-azerbaycan.svg",
    img: "img/ft-baku-ozel.jpg",
    panDir: 1,
  },
  {
    name: "DUBAİ",
    subtitle: "BİRLEŞİK ARAP EMİRLİKLERİ · KÖRFEZ HUB",
    tagline: "Burj Khalifa, lüks çöl safarileri ve 7/24 kesintisiz körfez operasyon merkezimiz.",
    hub: "Sheikh Zayed Tower 3 · Dubai Terminal 3 VIP Masası (DXB)",
    flag: "img/bayrak-bae.svg",
    img: "img/ft-dubai-ozel.jpg",
    panDir: -1,
  },
  {
    name: "RİYAD",
    subtitle: "SUUDİ ARABİSTAN · KRALLIĞIN KALBİ",
    tagline: "Tarihi Diriyah, Kingdom Centre ve 80 araçlık lüks kara filomuzun ana operasyon üssü.",
    hub: "Al Olaya İş Merkezi · Kral Halid Havalimanı (RUH)",
    flag: "img/bayrak-suudi.svg",
    img: "img/ft-riyad-ozel.jpg",
    panDir: 1,
  },
  {
    name: "KAHİRE",
    subtitle: "MISIR · 4.500 YILLIK MEDENİYET",
    tagline: "Gize Piramitleri, Büyük Mısır Müzesi ve Nil gün batımında unutulmaz kültür yolculuğu.",
    hub: "Tahrir Nil İş Kulesi · Kahire Uluslararası (CAI)",
    flag: "img/bayrak-misir.svg",
    img: "img/ft-kahire-ozel.jpg",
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

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 105 } });
  const fadeOut = interpolate(frame, [dur - 20, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={data.img}
        durationInFrames={dur}
        scaleFrom={1.04}
        scaleTo={1.15}
        panXFrom={data.panDir * -26}
        panXTo={data.panDir * 26}
        overlayGradient="linear-gradient(90deg, rgba(5,17,31,0.88) 0%, rgba(5,17,31,0.52) 52%, rgba(5,17,31,0.18) 100%)"
      />

      {/* Left Editorial Cinema Block */}
      <div
        style={{
          position: "absolute",
          left: 110,
          bottom: 120,
          maxWidth: 920,
          transform: `translateY(${interpolate(enter, [0, 1], [42, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 18 }}>
          <Img
            src={staticFile(data.flag)}
            style={{
              width: 58,
              height: 40,
              borderRadius: 6,
              objectFit: "cover",
              boxShadow: "0 4px 16px rgba(0,0,0,0.45)",
              border: "1.5px solid rgba(255,255,255,0.4)",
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

        <h2
          style={{
            color: BRAND.white,
            fontSize: 116,
            fontWeight: 900,
            lineHeight: 0.98,
            margin: 0,
            letterSpacing: -2,
            textShadow: "0 10px 34px rgba(0,0,0,0.7)",
          }}
        >
          {data.name}
        </h2>

        <GoldAccentLine width={220} delay={12} align="left" />

        <p
          style={{
            color: "rgba(255,255,255,0.92)",
            fontSize: 30,
            fontWeight: 500,
            lineHeight: 1.42,
            margin: "0 0 26px",
            textShadow: "0 4px 16px rgba(0,0,0,0.7)",
          }}
        >
          {data.tagline}
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 26px",
            borderRadius: 14,
            background: "rgba(6, 20, 36, 0.78)",
            border: "1px solid rgba(212, 175, 55, 0.55)",
            color: BRAND.goldLight,
            fontSize: 21,
            fontWeight: 700,
          }}
        >
          <span>📍</span>
          <span>{data.hub}</span>
        </div>
      </div>

      {/* Right-Side Chapter Counter (01 / 04) */}
      <div
        style={{
          position: "absolute",
          right: 110,
          bottom: 125,
          textAlign: "right",
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: "rgba(253, 230, 138, 0.9)",
            lineHeight: 1,
            textShadow: "0 6px 24px rgba(0,0,0,0.6)",
          }}
        >
          0{index + 1}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "rgba(255,255,255,0.72)",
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

export const Scene3Capitals: React.FC = () => {
  // Total Scene3Capitals duration = 984 frames -> 4 slides x 246 frames (4.1s each)
  const slideDur = 246;
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark }}>
      {CITIES.map((city, i) => (
        <Sequence key={city.name} from={i * slideDur} durationInFrames={slideDur}>
          <CityCardSlide data={city} index={i} dur={slideDur} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
