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

export const BRAND = {
  navyDark: "#05111f",
  navy: "#0b2238",
  navyMid: "#133456",
  gold: "#d4af37",
  goldLight: "#fde68a",
  amber: "#f59e0b",
  white: "#ffffff",
  font: "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif",
};

interface KenBurnsBgProps {
  src: string;
  durationInFrames: number;
  scaleFrom?: number;
  scaleTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  overlayGradient?: string;
}

export const KenBurnsBg: React.FC<KenBurnsBgProps> = ({
  src,
  durationInFrames,
  scaleFrom = 1.04,
  scaleTo = 1.14,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  overlayGradient = "linear-gradient(180deg, rgba(5,17,31,0.42) 0%, rgba(5,17,31,0.28) 42%, rgba(5,17,31,0.84) 100%)",
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(progress, [0, 1], [scaleFrom, scaleTo]);
  const tx = interpolate(progress, [0, 1], [panXFrom, panXTo]);
  const ty = interpolate(progress, [0, 1], [panYFrom, panYTo]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: BRAND.navyDark }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate3d(${tx}px, ${ty}px, 0)`,
          willChange: "transform",
        }}
      />
      <AbsoluteFill style={{ background: overlayGradient }} />
    </AbsoluteFill>
  );
};

export const GoldParticles: React.FC<{ count?: number; opacity?: number }> = ({
  count = 26,
  opacity = 0.55,
}) => {
  const frame = useCurrentFrame();
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: ((i * 73.7 + 19) % 100),
      y: ((i * 41.3 + 7) % 100),
      size: 2.5 + (i % 5) * 1.4,
      speedY: 0.14 + (i % 4) * 0.06,
      driftX: 12 + (i % 6) * 5,
      phase: i * 1.37,
    }));
  }, [count]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", opacity }}>
      {particles.map((p, i) => {
        const yPos = (p.y - frame * p.speedY * 0.12 + 120) % 115 - 8;
        const xOffset = Math.sin(frame * 0.025 + p.phase) * p.driftX;
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.06 + p.phase));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${yPos}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${BRAND.goldLight} 0%, ${BRAND.gold} 60%, transparent 100%)`,
              boxShadow: `0 0 ${p.size * 3}px rgba(212, 175, 55, 0.75)`,
              transform: `translate3d(${xOffset}px, 0, 0)`,
              opacity: twinkle,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const GoldPillBadge: React.FC<{
  text: string;
  delay?: number;
  icon?: string;
}> = ({ text, delay = 0, icon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 120 } });
  const opacity = interpolate(frame - delay, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 28px",
        borderRadius: 999,
        background: "rgba(6, 21, 36, 0.72)",
        border: "1.5px solid rgba(245, 208, 96, 0.72)",
        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.38)",
        color: BRAND.goldLight,
        fontFamily: BRAND.font,
        fontSize: 22,
        fontWeight: 800,
        letterSpacing: 3.2,
        textTransform: "uppercase",
        opacity,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px) scale(${interpolate(s, [0, 1], [0.92, 1])})`,
      }}
    >
      {icon ? <span style={{ fontSize: 24 }}>{icon}</span> : null}
      <span>{text}</span>
    </div>
  );
};

export const GoldAccentLine: React.FC<{
  width?: number;
  delay?: number;
  align?: "center" | "left";
}> = ({ width = 180, delay = 10, align = "center" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 90 } });

  return (
    <div
      style={{
        width: width * prog,
        height: 4,
        borderRadius: 999,
        background: `linear-gradient(90deg, ${BRAND.gold}, ${BRAND.goldLight}, ${BRAND.amber})`,
        boxShadow: "0 0 18px rgba(212, 175, 55, 0.7)",
        margin: align === "center" ? "20px auto" : "18px 0",
      }}
    />
  );
};

export const CinemaFrameWatermark: React.FC = () => {
  const frame = useCurrentFrame();
  const show = interpolate(frame, [240, 300, 5050, 5130], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Subtle Top & Bottom Cinema Vignette Lines */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.45), transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.45), transparent)",
        }}
      />
      {/* Top-Right Subtle Brand Signature */}
      <div
        style={{
          position: "absolute",
          top: 38,
          right: 52,
          opacity: show * 0.9,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 20px",
          borderRadius: 999,
          background: "rgba(5, 17, 31, 0.56)",
          border: "1px solid rgba(212, 175, 55, 0.35)",
        }}
      >
        <Img
          src={staticFile("img/logo-ft.svg")}
          style={{ height: 34, width: "auto" }}
        />
      </div>
    </AbsoluteFill>
  );
};
