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
  GoldPillBadge,
  KenBurnsBg,
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

// Scene 1: 924 frames (0:00 - 0:15)
// 0:00 - 0:04 (0-240f): Gentle Premiere Onboarding Card ("Saniyelik İdrak" so viewers immediately know the official promo film is starting)
// 0:04 - 0:15 (240-924f): Seamless Zoom-Through into Grand Brand Launch & 4 Capitals
export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Premiere Onboarding Curtain (0 -> 235f)
  const preludeOpacity = interpolate(frame, [0, 26, 195, 245], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const preludeScale = interpolate(frame, [195, 250], [1, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const preludeBarProg = interpolate(frame, [18, 210], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Phase 2: Main Brand Launch (starts smoothly emerging at f=215)
  const mainFrame = Math.max(0, frame - 220);
  const bgReveal = interpolate(frame, [195, 265], [0.16, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const logoSpring = spring({
    frame: mainFrame - 12,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const logoOpacity = interpolate(mainFrame, [6, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subOpacity = interpolate(mainFrame, [82, 124], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const citiesOpacity = interpolate(mainFrame, [135, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringRot = interpolate(frame, [0, 924], [0, 42]);
  const ringScale = interpolate(mainFrame, [0, 700], [0.88, 1.14]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      {/* Ultra-Sharp 2560x1440 Super-Sampled Aircraft Background */}
      <AbsoluteFill style={{ opacity: bgReveal }}>
        <KenBurnsBg
          src="img-hd/vitrin-anasayfa.jpg"
          durationInFrames={924}
          scaleFrom={1.12}
          scaleTo={1.01}
          panXFrom={-18}
          panXTo={18}
          overlayGradient="radial-gradient(circle at 50% 45%, rgba(11,34,56,0.44) 0%, rgba(4,15,28,0.84) 76%, rgba(3,10,20,0.95) 100%)"
        />
      </AbsoluteFill>

      <GoldParticles count={36} opacity={0.7} />

      {/* PHASE 1: 0:00 - 0:04 PREMIERE ONBOARDING CARD ("SANİYELİK İDRAK") */}
      {frame < 260 ? (
        <AbsoluteFill
          style={{
            alignItems: "center",
            justifyContent: "center",
            opacity: preludeOpacity,
            transform: `scale(${preludeScale.toFixed(4)})`,
            pointerEvents: "none",
          }}
        >
          {/* Ambient radial glow */}
          <div
            style={{
              position: "absolute",
              width: 820,
              height: 820,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(11,34,56,0.06) 45%, transparent 72%)",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              padding: "54px 86px",
              borderRadius: 32,
              background: "rgba(5, 17, 31, 0.72)",
              border: "1.5px solid rgba(212, 175, 55, 0.45)",
              boxShadow: "0 28px 80px rgba(0, 0, 0, 0.55)",
            }}
          >
            {/* Subtle animated gold audio equalizer bars (visual cue that music is swelling) */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 30, marginBottom: 22 }}>
              {[0, 1, 2, 3, 4, 5, 6].map((bar) => {
                const h = 8 + 20 * (0.5 + 0.5 * Math.sin(frame * 0.18 + bar * 0.95));
                return (
                  <div
                    key={bar}
                    style={{
                      width: 5,
                      height: h,
                      borderRadius: 99,
                      background: `linear-gradient(180deg, ${BRAND.goldLight}, ${BRAND.gold})`,
                      boxShadow: "0 0 10px rgba(212, 175, 55, 0.65)",
                    }}
                  />
                );
              })}
            </div>

            <div
              style={{
                color: BRAND.goldLight,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 6,
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              RESMİ KURUMSAL TANITIM FİLMİ
            </div>

            <Img
              src={staticFile("img/logo-ft.svg")}
              style={{
                height: 112,
                width: "auto",
                filter: "drop-shadow(0 12px 30px rgba(0,0,0,0.55))",
                marginBottom: 22,
              }}
            />

            <div
              style={{
                color: "rgba(255, 255, 255, 0.82)",
                fontSize: 24,
                fontWeight: 500,
                letterSpacing: 1.5,
                marginBottom: 28,
              }}
            >
              Bakü &middot; Dubai &middot; Riyad &middot; Kahire &nbsp;|&nbsp; 03:00 Full HD
            </div>

            {/* Expanding Golden Opening Bar */}
            <div
              style={{
                width: 420,
                height: 4,
                borderRadius: 999,
                background: "rgba(255,255,255,0.14)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${preludeBarProg}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${BRAND.gold}, ${BRAND.goldLight}, ${BRAND.amber})`,
                  boxShadow: "0 0 14px rgba(253, 230, 138, 0.8)",
                }}
              />
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* PHASE 2: 0:04 - 0:15 GRAND BRAND LAUNCH */}
      {frame >= 210 ? (
        <AbsoluteFill style={{ opacity: logoOpacity }}>
          {/* Rotating Dual Golden Compass Rings */}
          <AbsoluteFill
            style={{
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: 820,
                height: 820,
                borderRadius: "50%",
                border: "1px dashed rgba(212, 175, 55, 0.25)",
                transform: `scale(${ringScale.toFixed(4)}) rotate(${ringRot.toFixed(2)}deg)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 680,
                height: 680,
                borderRadius: "50%",
                border: "1.5px solid rgba(253, 230, 138, 0.22)",
                background:
                  "radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.03) 50%, transparent 72%)",
                transform: `scale(${(ringScale * 0.96).toFixed(4)}) rotate(${(-ringRot * 0.7).toFixed(2)}deg)`,
              }}
            />
          </AbsoluteFill>

          <LightSweep delay={250} duration={70} opacity={0.28} />

          <AbsoluteFill
            style={{
              alignItems: "center",
              justifyContent: "center",
              padding: "0 120px",
              textAlign: "center",
            }}
          >
            <div style={{ marginBottom: 30 }}>
              <GoldPillBadge
                icon="✦"
                text="ORTADOĞU'NUN PRESTİJ SEYAHAT MARKASI"
                delay={228}
              />
            </div>

            <div
              style={{
                transform: `scale(${interpolate(logoSpring, [0, 1], [0.8, 1])}) translateY(${interpolate(
                  logoSpring,
                  [0, 1],
                  [34, 0]
                )}px)`,
                filter: "drop-shadow(0 18px 46px rgba(0, 0, 0, 0.72))",
                marginBottom: 14,
              }}
            >
              <Img src={staticFile("img/logo-ft.svg")} style={{ height: 158, width: "auto" }} />
            </div>

            <GoldAccentLine width={300} delay={265} />

            <MaskedHeadline delay={272} fontSize={68} style={{ margin: "6px 0 12px" }}>
              Gökyüzünde Zarafet, Yollarda Güven
            </MaskedHeadline>

            <p
              style={{
                color: "rgba(255,255,255,0.88)",
                fontSize: 30,
                fontWeight: 500,
                maxWidth: 1180,
                margin: "0 0 42px",
                lineHeight: 1.44,
                opacity: subOpacity,
                textShadow: "0 4px 18px rgba(0,0,0,0.75)",
              }}
            >
              3 Özel Yolcu Uçağı ve 80 Araçlık Lüks Filosuyla Kesintisiz Karşılıklı Sefer Ağı
            </p>

            {/* 4 Capitals Signature Badges */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 24,
                opacity: citiesOpacity,
                transform: `translateY(${interpolate(citiesOpacity, [0, 1], [24, 0])}px)`,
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
                    padding: "14px 30px",
                    borderRadius: 999,
                    background: "rgba(11, 34, 56, 0.78)",
                    border: "1.5px solid rgba(212, 175, 55, 0.55)",
                    boxShadow: "0 10px 28px rgba(0,0,0,0.42)",
                  }}
                >
                  <Img
                    src={staticFile(c.flag)}
                    style={{ width: 36, height: 24, borderRadius: 4, objectFit: "cover" }}
                  />
                  <span style={{ color: BRAND.white, fontSize: 22, fontWeight: 800, letterSpacing: 2 }}>
                    {c.name}
                  </span>
                  <span style={{ color: BRAND.goldLight, fontSize: 18, fontWeight: 800 }}>
                    {c.code}
                  </span>
                </div>
              ))}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
