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

const HUBS = [
  { id: "GYD", city: "Bakü", country: "Azerbaycan", x: 1110, y: 355, flag: "img/bayrak-azerbaycan.svg", delay: 30 },
  { id: "DXB", city: "Dubai", country: "BAE", x: 1445, y: 605, flag: "img/bayrak-bae.svg", delay: 65 },
  { id: "RUH", city: "Riyad", country: "Suudi Arabistan", x: 1020, y: 715, flag: "img/bayrak-suudi.svg", delay: 100 },
  { id: "CAI", city: "Kahire", country: "Mısır", x: 430, y: 575, flag: "img/bayrak-misir.svg", delay: 135 },
];

const ARCS = [
  { d: "M 1110 355 Q 1375 415 1445 605", delay: 75, len: 460 },
  { d: "M 1445 605 Q 1240 735 1020 715", delay: 115, len: 470 },
  { d: "M 1020 715 Q 720 745 430 575", delay: 155, len: 640 },
  { d: "M 430 575 Q 720 370 1110 355", delay: 195, len: 740 },
  { d: "M 1110 355 Q 1025 535 1020 715", delay: 235, len: 400 },
  { d: "M 430 575 Q 960 475 1445 605", delay: 275, len: 1040 },
];

export const Scene2RouteMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bottomBarOpacity = interpolate(frame, [260, 315], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img/ft-kampanya-2026.jpg"
        durationInFrames={624}
        scaleFrom={1.03}
        scaleTo={1.12}
        overlayGradient="linear-gradient(180deg, rgba(5,17,31,0.88) 0%, rgba(7,23,42,0.74) 48%, rgba(5,17,31,0.92) 100%)"
      />
      <GoldParticles count={22} opacity={0.45} />

      {/* Top Headline */}
      <div
        style={{
          position: "absolute",
          top: 46,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
        }}
      >
        <GoldPillBadge icon="🌐" text="KARŞILIKLI SEFER AĞIMIZ" delay={5} />
        <h2
          style={{
            color: BRAND.white,
            fontSize: 58,
            fontWeight: 900,
            margin: "18px 0 6px",
            letterSpacing: -0.5,
            textShadow: "0 6px 24px rgba(0,0,0,0.6)",
          }}
        >
          4 Stratejik Başkent, Tek Kesintisiz Köprü
        </h2>
        <GoldAccentLine width={190} delay={20} />
      </div>

      {/* Animated SVG Flight & Highway Corridor Network */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="goldArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="50%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle Radar Concentric Rings */}
        {[260, 440, 620].map((r, i) => (
          <circle
            key={r}
            cx="960"
            cy="490"
            r={r}
            fill="none"
            stroke="rgba(212, 175, 55, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            opacity={interpolate(frame, [i * 15, i * 15 + 45], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        ))}

        {/* Animated Glowing Flight Arcs */}
        {ARCS.map((arc, i) => {
          const p = interpolate(frame - arc.delay, [0, 75], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <g key={i} filter="url(#arcGlow)">
              <path
                d={arc.d}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="2"
                strokeDasharray="6 10"
                opacity={p}
              />
              <path
                d={arc.d}
                fill="none"
                stroke="url(#goldArcGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={arc.len}
                strokeDashoffset={arc.len * (1 - p)}
              />
            </g>
          );
        })}

        {/* Pulsing Hub Nodes */}
        {HUBS.map((h) => {
          const s = spring({
            frame: frame - h.delay,
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          const pulse = 1 + 0.35 * Math.sin(frame * 0.08 + h.delay);
          return (
            <g key={h.id} transform={`translate(${h.x}, ${h.y})`}>
              <circle
                r={30 * pulse * s}
                fill="rgba(212, 175, 55, 0.2)"
                stroke="rgba(253, 230, 138, 0.5)"
                strokeWidth="1.5"
              />
              <circle r={14 * s} fill={BRAND.goldLight} stroke={BRAND.navyDark} strokeWidth="3.5" />
            </g>
          );
        })}
      </svg>

      {/* Hub Floating Glass Labels */}
      {HUBS.map((h) => {
        const s = spring({
          frame: frame - h.delay - 6,
          fps,
          config: { damping: 15, stiffness: 110 },
        });
        const op = interpolate(frame - h.delay, [0, 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={h.id}
            style={{
              position: "absolute",
              left: h.x + 28,
              top: h.y - 44,
              opacity: op,
              transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`,
              background: "rgba(6, 20, 36, 0.84)",
              border: "1.5px solid rgba(212, 175, 55, 0.65)",
              borderRadius: 18,
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
            }}
          >
            <Img
              src={staticFile(h.flag)}
              style={{ width: 42, height: 30, borderRadius: 5, objectFit: "cover" }}
            />
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: BRAND.white, fontSize: 28, fontWeight: 900 }}>{h.city}</span>
                <span
                  style={{
                    color: BRAND.navyDark,
                    background: BRAND.goldLight,
                    fontSize: 15,
                    fontWeight: 900,
                    padding: "2px 10px",
                    borderRadius: 999,
                  }}
                >
                  {h.id}
                </span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.72)", fontSize: 17, fontWeight: 600 }}>
                {h.country} &middot; Tam Yetkili Şube
              </div>
            </div>
          </div>
        );
      })}

      {/* Bottom Summary Ribbon */}
      <div
        style={{
          position: "absolute",
          bottom: 72,
          left: 160,
          right: 160,
          opacity: bottomBarOpacity,
          transform: `translateY(${interpolate(bottomBarOpacity, [0, 1], [24, 0])}px)`,
          background: "rgba(6, 20, 36, 0.82)",
          border: "1px solid rgba(212, 175, 55, 0.48)",
          borderRadius: 22,
          padding: "24px 44px",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
        }}
      >
        {[
          { label: "HAVA HATLARI", value: "Haftada 32+ Direkt Uçuş" },
          { label: "KARA KONVOYLARI", value: "Günlük 2+1 Lüks Seferler" },
          { label: "VİZE & KARŞILAMA", value: "4 Başkentte VIP Masalar" },
        ].map((item) => (
          <div key={item.label} style={{ textAlign: "center" }}>
            <div style={{ color: BRAND.goldLight, fontSize: 15, fontWeight: 800, letterSpacing: 2.2 }}>
              {item.label}
            </div>
            <div style={{ color: BRAND.white, fontSize: 26, fontWeight: 800, marginTop: 4 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
