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
  KenBurnsBg,
} from "../components/CinematicHelpers";

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sealS = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 80 } });
  const logoS = spring({ frame: frame - 34, fps, config: { damping: 15, stiffness: 90 } });
  const sloganOp = interpolate(frame, [68, 108], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const contactOp = interpolate(frame, [115, 160], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeToBlack = interpolate(frame, [425, 480], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sealRotate = interpolate(frame, [0, 480], [0, 14]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img/ft-kampanya-2026.jpg"
        durationInFrames={480}
        scaleFrom={1.08}
        scaleTo={1.01}
        overlayGradient="radial-gradient(circle at 50% 48%, rgba(11,34,56,0.68) 0%, rgba(5,17,31,0.92) 74%, rgba(3,9,18,0.98) 100%)"
      />
      <GoldParticles count={36} opacity={0.75} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 120px",
        }}
      >
        {/* Rotating Golden Quality Seal */}
        <div
          style={{
            marginBottom: 24,
            opacity: interpolate(frame, [10, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `scale(${interpolate(sealS, [0, 1], [0.7, 1])}) rotate(${sealRotate}deg)`,
            filter: "drop-shadow(0 12px 32px rgba(212,175,55,0.45))",
          }}
        >
          <Img
            src={staticFile("img/filo-muhur.svg")}
            style={{ width: 150, height: 150 }}
          />
        </div>

        {/* Main Brand Logo */}
        <div
          style={{
            opacity: interpolate(frame, [30, 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `scale(${interpolate(logoS, [0, 1], [0.82, 1])}) translateY(${interpolate(
              logoS,
              [0, 1],
              [26, 0]
            )}px)`,
            filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.65))",
          }}
        >
          <Img
            src={staticFile("img/logo-ft.svg")}
            style={{ height: 142, width: "auto" }}
          />
        </div>

        <GoldAccentLine width={320} delay={52} />

        {/* Grand Finale Slogan */}
        <h2
          style={{
            color: BRAND.white,
            fontSize: 54,
            fontWeight: 900,
            margin: "6px 0 14px",
            letterSpacing: -0.5,
            opacity: sloganOp,
            textShadow: "0 6px 26px rgba(0,0,0,0.7)",
          }}
        >
          Yolculuğunuz Bir Ayrıcalıktır
        </h2>

        <div
          style={{
            color: BRAND.goldLight,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 4.5,
            textTransform: "uppercase",
            opacity: sloganOp,
            marginBottom: 40,
          }}
        >
          BAKÜ &middot; DUBAİ &middot; RİYAD &middot; KAHİRE
        </div>

        {/* Contact & Brand Footer Pill */}
        <div
          style={{
            opacity: contactOp,
            transform: `translateY(${interpolate(contactOp, [0, 1], [20, 0])}px)`,
            display: "inline-flex",
            alignItems: "center",
            gap: 32,
            padding: "18px 40px",
            borderRadius: 999,
            background: "rgba(6, 20, 36, 0.82)",
            border: "1.5px solid rgba(212, 175, 55, 0.55)",
            boxShadow: "0 14px 36px rgba(0,0,0,0.5)",
            color: BRAND.white,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          <span>📞 7/24 Çağrı: <strong style={{ color: BRAND.goldLight }}>+971 4 800 3374</strong></span>
          <span style={{ color: "rgba(212,175,55,0.45)" }}>|</span>
          <span>🌐 <strong style={{ color: BRAND.goldLight }}>ferhatturizm.com</strong></span>
        </div>
      </AbsoluteFill>

      {/* Smooth Cinematic Fade-to-Dark Ending */}
      <AbsoluteFill
        style={{
          backgroundColor: "#030a14",
          opacity: fadeToBlack,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
