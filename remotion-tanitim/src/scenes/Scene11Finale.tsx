import React from "react";
import {
  AbsoluteFill,
  Easing,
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
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

// Scene 11: 540 frames (02:51 - 03:00) — Grand Finale
export const Scene11Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoS = spring({ frame: frame - 16, fps, config: { damping: 14, stiffness: 82 } });
  const subOp = interpolate(frame, [95, 135], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sealOp = interpolate(frame, [150, 195], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const endCurtain = interpolate(frame, [450, 540], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const ringRot = interpolate(frame, [0, 540], [0, 38]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img-hd/vitrin-anasayfa.jpg"
        durationInFrames={540}
        scaleFrom={1.08}
        scaleTo={1.0}
        overlayGradient="radial-gradient(circle at 50% 48%, rgba(11,34,56,0.48) 0%, rgba(4,15,28,0.88) 72%, rgba(3,10,20,0.98) 100%)"
      />
      <GoldParticles count={42} opacity={0.8} />
      <LightSweep delay={48} duration={80} opacity={0.3} />

      {/* Dual Rotating Luminous Golden Halo */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div
          style={{
            width: 840,
            height: 840,
            borderRadius: "50%",
            border: "1.5px dashed rgba(212, 175, 55, 0.30)",
            transform: `rotate(${ringRot.toFixed(2)}deg)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            border: "1.5px solid rgba(253, 230, 138, 0.25)",
            background:
              "radial-gradient(circle, rgba(212,175,55,0.18) 0%, rgba(212,175,55,0.03) 52%, transparent 74%)",
            transform: `rotate(${(-ringRot * 0.65).toFixed(2)}deg)`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 120px",
        }}
      >
        <div
          style={{
            transform: `scale(${interpolate(logoS, [0, 1], [0.76, 1])})`,
            opacity: interpolate(frame, [10, 46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: "drop-shadow(0 20px 50px rgba(0, 0, 0, 0.78))",
            marginBottom: 16,
          }}
        >
          <Img src={staticFile("img/logo-ft.svg")} style={{ height: 174, width: "auto" }} />
        </div>

        <GoldAccentLine width={320} delay={52} />

        <MaskedHeadline delay={58} fontSize={68} style={{ margin: "6px 0 14px" }}>
          Sınırları Aşan Lüks Seyahat
        </MaskedHeadline>

        <p
          style={{
            color: BRAND.goldLight,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 3.4,
            textTransform: "uppercase",
            margin: "0 0 38px",
            opacity: subOp,
          }}
        >
          Bakü &nbsp;&middot;&nbsp; Dubai &nbsp;&middot;&nbsp; Riyad &nbsp;&middot;&nbsp; Kahire
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 28,
            padding: "16px 40px",
            borderRadius: 999,
            background: "rgba(5, 18, 34, 0.84)",
            border: "1.5px solid rgba(212, 175, 55, 0.62)",
            color: "rgba(255,255,255,0.92)",
            fontSize: 22,
            fontWeight: 700,
            opacity: sealOp,
            boxShadow: "0 14px 36px rgba(0,0,0,0.5)",
          }}
        >
          <span>✈️ 3 Özel Uçak</span>
          <span style={{ color: BRAND.gold }}>|</span>
          <span>🚌 80 VIP Araç</span>
          <span style={{ color: BRAND.gold }}>|</span>
          <span>🌐 7/24 Global Concierge</span>
        </div>
      </AbsoluteFill>

      {/* Final Cinematic Blackout Curtain */}
      <AbsoluteFill
        style={{
          backgroundColor: "#020810",
          opacity: endCurtain,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
