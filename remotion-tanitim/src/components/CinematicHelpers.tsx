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

export const BRAND = {
  navyDark: "#040f1c",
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
  objectPosition?: string;
}

export const KenBurnsBg: React.FC<KenBurnsBgProps> = ({
  src,
  durationInFrames,
  scaleFrom = 1.02,
  scaleTo = 1.11,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  overlayGradient = "linear-gradient(180deg, rgba(4,15,28,0.40) 0%, rgba(4,15,28,0.22) 44%, rgba(4,15,28,0.86) 100%)",
  objectPosition = "center center",
}) => {
  const frame = useCurrentFrame();
  // Smooth cinematic bezier easing for fluid 60 FPS motion
  const eased = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  // Subtle opening momentum punch on first 36 frames
  const punch = interpolate(frame, [0, 36], [0.025, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const scale = interpolate(eased, [0, 1], [scaleFrom, scaleTo]) + punch;
  const tx = interpolate(eased, [0, 1], [panXFrom, panXTo]);
  const ty = interpolate(eased, [0, 1], [panYFrom, panYTo]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: BRAND.navyDark }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `scale(${scale.toFixed(5)}) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`,
          willChange: "transform",
        }}
      />
      <AbsoluteFill style={{ background: overlayGradient }} />
      {/* Subtle optical cinema edge vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(3, 10, 20, 0.42) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const LightSweep: React.FC<{ delay?: number; duration?: number; opacity?: number }> = ({
  delay = 14,
  duration = 54,
  opacity = 0.22,
}) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame - delay, [0, duration], [-35, 135], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const op = interpolate(frame - delay, [0, 12, duration - 12, duration], [0, opacity, opacity, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: "-20%",
          bottom: "-20%",
          left: `${x}%`,
          width: "34%",
          transform: "skewX(-22deg)",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(253, 230, 138, 0.14) 24%, rgba(253, 230, 138, 0.52) 50%, rgba(253, 230, 138, 0.14) 76%, transparent 100%)",
          opacity: op,
        }}
      />
    </AbsoluteFill>
  );
};

export const GoldParticles: React.FC<{ count?: number; opacity?: number }> = ({
  count = 28,
  opacity = 0.55,
}) => {
  const frame = useCurrentFrame();
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (i * 73.7 + 19) % 100,
      y: (i * 41.3 + 7) % 100,
      size: 2.4 + (i % 5) * 1.4,
      speedY: 0.14 + (i % 4) * 0.06,
      driftX: 14 + (i % 6) * 5,
      phase: i * 1.37,
    }));
  }, [count]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", opacity }}>
      {particles.map((p, i) => {
        const yPos = ((p.y - frame * p.speedY * 0.11 + 120) % 115) - 8;
        const xOffset = Math.sin(frame * 0.024 + p.phase) * p.driftX;
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.055 + p.phase));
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
              boxShadow: `0 0 ${p.size * 3}px rgba(212, 175, 55, 0.72)`,
              transform: `translate3d(${xOffset.toFixed(2)}px, 0, 0)`,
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
  const s = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 120 } });
  const opacity = interpolate(frame - delay, [0, 16], [0, 1], {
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
        background: "rgba(5, 18, 34, 0.78)",
        border: "1.5px solid rgba(245, 208, 96, 0.75)",
        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.42)",
        color: BRAND.goldLight,
        fontFamily: BRAND.font,
        fontSize: 21,
        fontWeight: 800,
        letterSpacing: 3.1,
        textTransform: "uppercase",
        opacity,
        transform: `translateY(${interpolate(s, [0, 1], [22, 0])}px) scale(${interpolate(
          s,
          [0, 1],
          [0.93, 1]
        )})`,
      }}
    >
      {icon ? <span style={{ fontSize: 22 }}>{icon}</span> : null}
      <span>{text}</span>
    </div>
  );
};

export const MaskedHeadline: React.FC<{
  children: React.ReactNode;
  delay?: number;
  fontSize?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, delay = 8, fontSize = 68, color = BRAND.white, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 115 } });
  const op = interpolate(frame - delay, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ overflow: "hidden", paddingBottom: 8 }}>
      <div
        style={{
          color,
          fontFamily: BRAND.font,
          fontSize,
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: -1,
          textShadow: "0 10px 32px rgba(0, 0, 0, 0.72)",
          transform: `translateY(${interpolate(s, [0, 1], [85, 0])}px)`,
          opacity: op,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const GoldAccentLine: React.FC<{
  width?: number;
  delay?: number;
  align?: "center" | "left";
}> = ({ width = 200, delay = 10, align = "center" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 95 } });

  return (
    <div
      style={{
        width: width * prog,
        height: 4,
        borderRadius: 999,
        background: `linear-gradient(90deg, ${BRAND.gold}, ${BRAND.goldLight}, ${BRAND.amber})`,
        boxShadow: "0 0 20px rgba(212, 175, 55, 0.75)",
        margin: align === "center" ? "20px auto" : "18px 0",
      }}
    />
  );
};

export const CinemaFrameWatermark: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  // Hidden during 0:00-0:04 premiere prelude & final outro
  const show = interpolate(frame, [300, 360, totalFrames - 560, totalFrames - 480], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.48), transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.48), transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 36,
          right: 52,
          opacity: show * 0.92,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 20px",
          borderRadius: 999,
          background: "rgba(4, 15, 28, 0.58)",
          border: "1px solid rgba(212, 175, 55, 0.38)",
        }}
      >
        <Img src={staticFile("img/logo-ft.svg")} style={{ height: 34, width: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};
