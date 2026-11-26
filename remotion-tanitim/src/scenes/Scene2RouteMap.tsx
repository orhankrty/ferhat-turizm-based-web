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
  MaskedHeadline,
} from "../components/CinematicHelpers";

const HUBS = [
  { id: "GYD", city: "Bakü", country: "Azerbaycan", x: 1110, y: 355, flag: "img/bayrak-azerbaycan.svg", delay: 28 },
  { id: "DXB", city: "Dubai", country: "BAE", x: 1445, y: 605, flag: "img/bayrak-bae.svg", delay: 68 },
  { id: "RUH", city: "Riyad", country: "Suudi Arabistan", x: 1020, y: 715, flag: "img/bayrak-suudi.svg", delay: 108 },
  { id: "CAI", city: "Kahire", country: "Mısır", x: 430, y: 575, flag: "img/bayrak-misir.svg", delay: 148 },
];

interface ArcDef {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  delay: number;
  len: number;
  timeTag: string;
}

const ARCS: ArcDef[] = [
  { x0: 1110, y0: 355, cx: 1375, cy: 415, x1: 1445, y1: 605, delay: 80, len: 460, timeTag: "2s 55dk" },
  { x0: 1445, y0: 605, cx: 1240, cy: 735, x1: 1020, y1: 715, delay: 135, len: 470, timeTag: "1s 45dk" },
  { x0: 1020, y0: 715, cx: 720, cy: 745, x1: 430, y1: 575, delay: 190, len: 640, timeTag: "2s 40dk" },
  { x0: 430, y0: 575, cx: 720, cy: 370, x1: 1110, y1: 355, delay: 245, len: 740, timeTag: "3s 20dk" },
  { x0: 1110, y0: 355, cx: 1025, cy: 535, x1: 1020, y1: 715, delay: 300, len: 400, timeTag: "3s 05dk" },
  { x0: 430, y0: 575, cx: 960, cy: 475, x1: 1445, y1: 605, delay: 355, len: 1040, timeTag: "3s 35dk" },
];

function quadPoint(a: ArcDef, t: number) {
  const mt = 1 - t;
  const x = mt * mt * a.x0 + 2 * mt * t * a.cx + t * t * a.x1;
  const y = mt * mt * a.y0 + 2 * mt * t * a.cy + t * t * a.y1;
  const dx = 2 * mt * (a.cx - a.x0) + 2 * t * (a.x1 - a.cx);
  const dy = 2 * mt * (a.cy - a.y0) + 2 * t * (a.y1 - a.cy);
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, deg };
}

// Scene 2: 924 frames (0:15 - 0:30)
export const Scene2RouteMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bottomBarOpacity = interpolate(frame, [280, 340], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const radarAngle = (frame * 0.72) % 360;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img-hd/ft-kampanya-2026.jpg"
        durationInFrames={924}
        scaleFrom={1.03}
        scaleTo={1.11}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.88) 0%, rgba(7,23,42,0.72) 48%, rgba(4,15,28,0.92) 100%)"
      />
      <GoldParticles count={24} opacity={0.48} />

      {/* Top Headline */}
      <div
        style={{
          position: "absolute",
          top: 42,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
        }}
      >
        <GoldPillBadge icon="🌐" text="KARŞILIKLI SEFER & HAVA KORİDORU AĞIMIZ" delay={5} />
        <div style={{ marginTop: 14 }}>
          <MaskedHeadline delay={14} fontSize={58}>
            4 Stratejik Başkent, Tek Kesintisiz Köprü
          </MaskedHeadline>
        </div>
        <GoldAccentLine width={200} delay={24} />
      </div>

      {/* Animated SVG Radar + Flight Arcs + Live Flying Jet Vectors */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="goldArcGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="50%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="radarBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(212, 175, 55, 0.22)" />
            <stop offset="100%" stopColor="rgba(212, 175, 55, 0)" />
          </linearGradient>
          <filter id="arcGlow2" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rotating Radar Sweep Sector */}
        <g transform={`translate(960, 520) rotate(${radarAngle.toFixed(2)})`} opacity={0.55}>
          <path d="M 0 0 L 620 0 A 620 620 0 0 1 537 310 Z" fill="url(#radarBeamGrad)" />
          <line x1="0" y1="0" x2="620" y2="0" stroke="rgba(253, 230, 138, 0.45)" strokeWidth="2" />
        </g>

        {/* Concentric Radar Rings */}
        {[240, 420, 600].map((r, i) => (
          <circle
            key={r}
            cx="960"
            cy="520"
            r={r}
            fill="none"
            stroke="rgba(212, 175, 55, 0.14)"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            opacity={interpolate(frame, [i * 15, i * 15 + 45], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        ))}

        {/* Flight Corridors + Animated Flying Jet Icon */}
        {ARCS.map((arc, i) => {
          const d = `M ${arc.x0} ${arc.y0} Q ${arc.cx} ${arc.cy} ${arc.x1} ${arc.y1}`;
          const p = interpolate(frame - arc.delay, [0, 90], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          });
          // Continuous loop jet once corridor is drawn
          const loopT = ((frame - arc.delay) % 240) / 240;
          const jetPos = quadPoint(arc, p < 1 ? p : Math.max(0, loopT));
          const showJet = frame > arc.delay + 4;

          return (
            <g key={i} filter="url(#arcGlow2)">
              <path
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="2"
                strokeDasharray="6 10"
                opacity={p}
              />
              <path
                d={d}
                fill="none"
                stroke="url(#goldArcGrad2)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={arc.len}
                strokeDashoffset={arc.len * (1 - p)}
              />
              {showJet ? (
                <g transform={`translate(${jetPos.x.toFixed(1)}, ${jetPos.y.toFixed(1)}) rotate(${jetPos.deg.toFixed(1)})`}>
                  <polygon
                    points="14,0 -8,-7 -4,0 -8,7"
                    fill="#fde68a"
                    stroke="#040f1c"
                    strokeWidth="1.5"
                  />
                </g>
              ) : null}
            </g>
          );
        })}

        {/* Pulsing Hub Nodes */}
        {HUBS.map((h) => {
          const s = spring({ frame: frame - h.delay, fps, config: { damping: 14, stiffness: 120 } });
          const pulse = 1 + 0.36 * Math.sin(frame * 0.08 + h.delay);
          return (
            <g key={h.id} transform={`translate(${h.x}, ${h.y})`}>
              <circle
                r={32 * pulse * s}
                fill="rgba(212, 175, 55, 0.22)"
                stroke="rgba(253, 230, 138, 0.55)"
                strokeWidth="1.5"
              />
              <circle r={14 * s} fill={BRAND.goldLight} stroke={BRAND.navyDark} strokeWidth="3.5" />
            </g>
          );
        })}
      </svg>

      {/* Calibrated Zero-Overlap Hub Cards */}
      {HUBS.map((h) => {
        const s = spring({ frame: frame - h.delay - 6, fps, config: { damping: 16, stiffness: 115 } });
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
              background: "rgba(5, 18, 34, 0.86)",
              border: "1.5px solid rgba(212, 175, 55, 0.68)",
              borderRadius: 18,
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: "0 16px 40px rgba(0,0,0,0.48)",
            }}
          >
            <Img
              src={staticFile(h.flag)}
              style={{ width: 44, height: 30, borderRadius: 5, objectFit: "cover" }}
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
              <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 17, fontWeight: 600 }}>
                {h.country} &middot; Tam Yetkili Şube
              </div>
            </div>
          </div>
        );
      })}

      {/* Bottom 4-Column Telemetry Summary Ribbon */}
      <div
        style={{
          position: "absolute",
          bottom: 64,
          left: 110,
          right: 110,
          opacity: bottomBarOpacity,
          transform: `translateY(${interpolate(bottomBarOpacity, [0, 1], [24, 0])}px)`,
          background: "rgba(5, 18, 34, 0.86)",
          border: "1.5px solid rgba(212, 175, 55, 0.52)",
          borderRadius: 22,
          padding: "22px 36px",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
        }}
      >
        {[
          { label: "HAVA KORİDORU", value: "Haftada 32+ Direkt Uçuş" },
          { label: "KARA KONVOYU", value: "Günlük 2+1 Lüks Seferler" },
          { label: "ORTALAMA UÇUŞ", value: "1s 45dk – 3s 35dk" },
          { label: "VIP KARŞILAMA", value: "4 Başkentte Özel Masalar" },
        ].map((item) => (
          <div key={item.label} style={{ textAlign: "center" }}>
            <div style={{ color: BRAND.goldLight, fontSize: 14, fontWeight: 800, letterSpacing: 2.2 }}>
              {item.label}
            </div>
            <div style={{ color: BRAND.white, fontSize: 24, fontWeight: 800, marginTop: 5 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
