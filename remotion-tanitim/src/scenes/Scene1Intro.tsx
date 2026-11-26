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
import {
  BRAND,
  GoldAccentLine,
  GoldParticles,
  GoldPillBadge,
  KenBurnsBg,
} from "../components/CinematicHelpers";

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 85 },
  });
  const logoOpacity = interpolate(frame, [12, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleSpring = spring({
    frame: frame - 70,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const subOpacity = interpolate(frame, [105, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const citiesOpacity = interpolate(frame, [160, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringScale = interpolate(frame, [0, 504], [0.88, 1.15]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img/vitrin-anasayfa.jpg"
        durationInFrames={504}
        scaleFrom={1.12}
        scaleTo={1.02}
        overlayGradient="radial-gradient(circle at 50% 45%, rgba(11,34,56,0.52) 0%, rgba(5,17,31,0.88) 78%, rgba(3,10,20,0.96) 100%)"
      />

      {/* Luminous Golden Halo Behind Logo */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 760,
            height: 760,
            borderRadius: "50%",
            border: "1px solid rgba(212, 175, 55, 0.22)",
            background:
              "radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(212,175,55,0.03) 50%, transparent 72%)",
            transform: `scale(${ringScale})`,
            opacity: logoOpacity,
          }}
        />
      </AbsoluteFill>

      <GoldParticles count={34} opacity={0.75} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: "0 120px",
          textAlign: "center",
        }}
      >
        <div style={{ marginBottom: 34 }}>
          <GoldPillBadge icon="✦" text="ORTADOĞU'NUN PRESTİJ SEYAHAT MARKASI" delay={8} />
        </div>

        {/* Flagship Vector Logo Reveal */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${interpolate(logoSpring, [0, 1], [0.78, 1])}) translateY(${interpolate(
              logoSpring,
              [0, 1],
              [36, 0]
            )}px)`,
            filter: "drop-shadow(0 16px 42px rgba(0, 0, 0, 0.65))",
            marginBottom: 14,
          }}
        >
          <Img
            src={staticFile("img/logo-ft.svg")}
            style={{ height: 155, width: "auto" }}
          />
        </div>

        <GoldAccentLine width={280} delay={55} />

        {/* Main Slogan */}
        <h1
          style={{
            color: BRAND.white,
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: -0.8,
            margin: "10px 0 14px",
            lineHeight: 1.15,
            textShadow: "0 8px 30px rgba(0,0,0,0.75)",
            opacity: interpolate(frame, [66, 102], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(titleSpring, [0, 1], [32, 0])}px)`,
          }}
        >
          Gökyüzünde Zarafet, Yollarda Güven
        </h1>

        <p
          style={{
            color: "rgba(255,255,255,0.86)",
            fontSize: 30,
            fontWeight: 500,
            maxWidth: 1120,
            margin: "0 0 42px",
            lineHeight: 1.45,
            opacity: subOpacity,
            textShadow: "0 4px 18px rgba(0,0,0,0.7)",
          }}
        >
          3 Özel Yolcu Uçağı ve 80 Araçlık Lüks Filosuyla Kesintisiz Karşılıklı Sefer Ağı
        </p>

        {/* 4 Capitals Signature Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            opacity: citiesOpacity,
            transform: `translateY(${interpolate(citiesOpacity, [0, 1], [22, 0])}px)`,
          }}
        >
          {[
            { name: "BAKÜ", flag: "img/bayrak-azerbaycan.svg", code: "GYD" },
            { name: "DUBAİ", flag: "img/bayrak-bae.svg", code: "DXB" },
            { name: "RİYAD", flag: "img/bayrak-suudi.svg", code: "RUH" },
            { name: "KAHİRE", flag: "img/bayrak-misir.svg", code: "CAI" },
          ].map((c) => (
            <div
              key={c.code}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 28px",
                borderRadius: 999,
                background: "rgba(11, 34, 56, 0.72)",
                border: "1px solid rgba(212, 175, 55, 0.48)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
              }}
            >
              <Img
                src={staticFile(c.flag)}
                style={{ width: 34, height: 24, borderRadius: 4, objectFit: "cover" }}
              />
              <span style={{ color: BRAND.white, fontSize: 22, fontWeight: 800, letterSpacing: 2 }}>
                {c.name}
              </span>
              <span style={{ color: BRAND.goldLight, fontSize: 18, fontWeight: 700 }}>
                {c.code}
              </span>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
