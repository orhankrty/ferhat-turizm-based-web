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
import { wipe } from "@remotion/transitions/wipe";
import {
  BRAND,
  GoldAccentLine,
  GoldParticles,
  GoldPillBadge,
  KenBurnsBg,
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

const CipLoungeSlide: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const features = ["Hızlı Pasaport & Gümrük", "Açık Büfe Sıcak İkram", "Özel Dinlenme Süitleri", "Sıfır Bekleme VIP Transfer"];

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img-hd/ft-sube-vip-lounge.jpg"
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.11}
        panXFrom={-20}
        panXTo={20}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.52) 0%, rgba(4,15,28,0.22) 44%, rgba(4,15,28,0.92) 100%)"
      />
      <LightSweep delay={18} duration={65} opacity={0.22} />

      <div style={{ position: "absolute", top: 62, left: 96 }}>
        <GoldPillBadge icon="🏛️" text="4 BAŞKENTTE AMİRAL GEMİSİ ŞUBELER & CIP LOUNGE" delay={5} />
      </div>

      <div style={{ position: "absolute", left: 96, right: 96, bottom: 88 }}>
        <MaskedHeadline delay={10} fontSize={66}>
          Yolculuk Daha Başlamadan Ayrıcalık Başlar
        </MaskedHeadline>
        <GoldAccentLine width={240} delay={16} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.92)",
            fontSize: 28,
            maxWidth: 1180,
            margin: "0 0 28px",
            lineHeight: 1.42,
            opacity: interpolate(frame, [18, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Bakü, Dubai, Riyad ve Kahire havalimanları ile şehir merkezlerindeki mermer VIP bekleme salonlarımızda misafirlerimizi şahsen ağırlıyoruz.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {features.map((f, i) => {
            const p = spring({ frame: frame - 22 - i * 8, fps, config: { damping: 16, stiffness: 120 } });
            return (
              <div
                key={f}
                style={{
                  padding: "14px 26px",
                  borderRadius: 999,
                  background: "rgba(5, 18, 34, 0.84)",
                  border: "1.5px solid rgba(212, 175, 55, 0.62)",
                  color: BRAND.goldLight,
                  fontSize: 21,
                  fontWeight: 700,
                  transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(frame - 20 - i * 8, [0, 16], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                ✦ {f}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FourBranchesGridSlide: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const branches = [
    { city: "BAKÜ MERKEZ", flag: "img/bayrak-azerbaycan.svg", address: "Nizami Street 45, Sebail", airport: "Haydar Aliyev (GYD)", hours: "7/24 VIP Masa" },
    { city: "DUBAİ KÖRFEZ", flag: "img/bayrak-bae.svg", address: "Sheikh Zayed Road, Tower 3", airport: "Dubai Terminal 3 (DXB)", hours: "7/24 CIP Lounge" },
    { city: "RİYAD KRALLIK", flag: "img/bayrak-suudi.svg", address: "King Fahd Road, Al Olaya", airport: "Kral Halid (RUH)", hours: "7/24 Filo Üssü" },
    { city: "KAHİRE NİL", flag: "img/bayrak-misir.svg", address: "Tahrir Square, Nile Tower", airport: "Kahire Uluslararası (CAI)", hours: "7/24 Concierge" },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src="img-hd/vitrin-hakkimizda.jpg"
        durationInFrames={dur}
        scaleFrom={1.04}
        scaleTo={1.11}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.84) 0%, rgba(7,23,42,0.78) 50%, rgba(4,15,28,0.95) 100%)"
      />
      <GoldParticles count={20} opacity={0.45} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: "0 92px",
        }}
      >
        <GoldPillBadge icon="📍" text="TAM YETKİLİ 4 BÖLGE TEMSİLCİLİĞİMİZ" delay={6} />
        <div style={{ marginTop: 18, textAlign: "center" }}>
          <MaskedHeadline delay={14} fontSize={60}>
            Her Başkentte Kendi Ofisimiz, Kendi Ekibimiz
          </MaskedHeadline>
        </div>
        <GoldAccentLine width={220} delay={22} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 26,
            width: "100%",
            marginTop: 24,
          }}
        >
          {branches.map((b, idx) => {
            const p = spring({ frame: frame - 24 - idx * 10, fps, config: { damping: 16, stiffness: 105 } });
            return (
              <div
                key={b.city}
                style={{
                  padding: "30px 34px",
                  borderRadius: 22,
                  background: "rgba(5, 18, 34, 0.86)",
                  border: "1.5px solid rgba(212, 175, 55, 0.56)",
                  boxShadow: "0 18px 44px rgba(0,0,0,0.48)",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px)`,
                  opacity: interpolate(frame - 20 - idx * 10, [0, 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <Img
                  src={staticFile(b.flag)}
                  style={{
                    width: 78,
                    height: 54,
                    borderRadius: 8,
                    objectFit: "cover",
                    border: "1.5px solid rgba(255,255,255,0.4)",
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ color: BRAND.white, fontSize: 28, fontWeight: 900 }}>{b.city}</span>
                    <span
                      style={{
                        color: BRAND.navyDark,
                        background: BRAND.goldLight,
                        fontSize: 14,
                        fontWeight: 900,
                        padding: "4px 14px",
                        borderRadius: 999,
                      }}
                    >
                      {b.hours}
                    </span>
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 20, fontWeight: 600 }}>
                    🏢 {b.address}
                  </div>
                  <div style={{ color: BRAND.goldLight, fontSize: 18, fontWeight: 700, marginTop: 4 }}>
                    ✈️ {b.airport}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Exact total = 504 * 2 - 24 = 984 frames (01:56 - 02:12)
export const Scene7BranchesLounge: React.FC = () => {
  const dur = 504;
  const t = () => springTiming({ config: { damping: 200 }, durationInFrames: 24 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={dur}>
        <CipLoungeSlide dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <FourBranchesGridSlide dur={dur} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
