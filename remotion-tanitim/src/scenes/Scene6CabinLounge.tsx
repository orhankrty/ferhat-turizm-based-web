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
import { slide } from "@remotion/transitions/slide";
import {
  BRAND,
  GoldAccentLine,
  GoldPillBadge,
  KenBurnsBg,
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

const FeatureShowcase: React.FC<{
  badge: string;
  icon: string;
  title: string;
  subtitle: string;
  img: string;
  highlights: string[];
  dur: number;
  panDir: number;
}> = ({ badge, icon, title, subtitle, img, highlights, dur, panDir }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={img}
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.11}
        panXFrom={panDir * -20}
        panXTo={panDir * 20}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.52) 0%, rgba(4,15,28,0.22) 45%, rgba(4,15,28,0.92) 100%)"
      />
      <LightSweep delay={12} duration={56} opacity={0.2} />

      <div style={{ position: "absolute", top: 62, left: 96 }}>
        <GoldPillBadge icon={icon} text={badge} delay={4} />
      </div>

      <div style={{ position: "absolute", left: 96, right: 96, bottom: 86 }}>
        <MaskedHeadline delay={8} fontSize={64}>
          {title}
        </MaskedHeadline>
        <GoldAccentLine width={220} delay={14} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.92)",
            fontSize: 27,
            maxWidth: 1120,
            margin: "0 0 28px",
            lineHeight: 1.4,
            opacity: interpolate(frame, [16, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {subtitle}
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {highlights.map((h, i) => {
            const p = spring({ frame: frame - 18 - i * 8, fps, config: { damping: 16, stiffness: 120 } });
            return (
              <div
                key={h}
                style={{
                  padding: "14px 26px",
                  borderRadius: 999,
                  background: "rgba(5, 18, 34, 0.84)",
                  border: "1.5px solid rgba(212, 175, 55, 0.62)",
                  color: BRAND.goldLight,
                  fontSize: 21,
                  fontWeight: 700,
                  transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`,
                  opacity: interpolate(frame - 16 - i * 8, [0, 16], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                ✦ {h}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Dynamic Split-Screen: Air vs Land Business Hospitality
const SplitComparisonSlide: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const splitProg = spring({ frame: frame - 6, fps, config: { damping: 18, stiffness: 95 } });
  const zoomL = interpolate(frame, [0, dur], [1.04, 1.12]);
  const zoomR = interpolate(frame, [0, dur], [1.12, 1.04]);

  const leftItems = ["34 İnç Geniş Diz Mesafesi", "Sıcak Ortadoğu Gurme Menü", "Yüksek Hızlı Uydu Wi-Fi", "30 kg Ücretsiz Bagaj"];
  const rightItems = ["50 cm 2+1 Yatabilen Deri Koltuk", "Kişisel 4K Multimedya Ekranı", "220V Priz & 4.5G İnternet", "Yol Boyu Sıcak Çay & İkram"];

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navyDark, fontFamily: BRAND.font }}>
      {/* Left Half: Air Cabin */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "50%",
          overflow: "hidden",
          transform: `translateX(${interpolate(splitProg, [0, 1], [-80, 0])}px)`,
        }}
      >
        <Img
          src={staticFile("img-hd/ft-kabin-hava.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoomL})` }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(4,15,28,0.68) 0%, rgba(4,15,28,0.45) 45%, rgba(4,15,28,0.94) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 74, right: 64, bottom: 92 }}>
          <GoldPillBadge icon="✈️" text="GÖKYÜZÜ BUSINESS" delay={10} />
          <h3 style={{ color: BRAND.white, fontSize: 48, fontWeight: 900, margin: "18px 0 18px" }}>
            Özel Hava Kabini
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {leftItems.map((it, idx) => (
              <div
                key={it}
                style={{
                  padding: "12px 20px",
                  borderRadius: 12,
                  background: "rgba(5, 18, 34, 0.78)",
                  border: "1px solid rgba(212, 175, 55, 0.45)",
                  color: BRAND.white,
                  fontSize: 21,
                  fontWeight: 700,
                  opacity: interpolate(frame - 24 - idx * 8, [0, 16], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span style={{ color: BRAND.goldLight, marginRight: 10 }}>✓</span>
                {it}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Half: Land Cabin */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: "50%",
          overflow: "hidden",
          transform: `translateX(${interpolate(splitProg, [0, 1], [80, 0])}px)`,
        }}
      >
        <Img
          src={staticFile("img-hd/ft-kabin-kara.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoomR})` }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(4,15,28,0.68) 0%, rgba(4,15,28,0.45) 45%, rgba(4,15,28,0.94) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 64, right: 74, bottom: 92 }}>
          <GoldPillBadge icon="🚌" text="YERYÜZÜ 2+1 VIP" delay={14} />
          <h3 style={{ color: BRAND.white, fontSize: 48, fontWeight: 900, margin: "18px 0 18px" }}>
            Lüks Kara Kabini
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {rightItems.map((it, idx) => (
              <div
                key={it}
                style={{
                  padding: "12px 20px",
                  borderRadius: 12,
                  background: "rgba(5, 18, 34, 0.78)",
                  border: "1px solid rgba(212, 175, 55, 0.45)",
                  color: BRAND.white,
                  fontSize: 21,
                  fontWeight: 700,
                  opacity: interpolate(frame - 28 - idx * 8, [0, 16], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span style={{ color: BRAND.goldLight, marginRight: 10 }}>✓</span>
                {it}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Luminous Golden Center Divider */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          width: 4,
          marginLeft: -2,
          background: `linear-gradient(180deg, transparent, ${BRAND.goldLight}, ${BRAND.gold}, transparent)`,
          boxShadow: "0 0 24px rgba(212, 175, 55, 0.9)",
        }}
      />

      {/* Top Centered Header Pill */}
      <div style={{ position: "absolute", top: 48, left: 0, right: 0, textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            padding: "14px 38px",
            borderRadius: 999,
            background: "rgba(4, 15, 28, 0.9)",
            border: "1.5px solid rgba(253, 230, 138, 0.72)",
            color: BRAND.goldLight,
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: 3,
            boxShadow: "0 14px 36px rgba(0,0,0,0.6)",
          }}
        >
          HER İKİ ROTADA EŞSİZ FERHAT KONFORU
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Exact total = 384 * 3 - 24 * 2 = 1152 - 48 = 1104 frames (01:38 - 01:56)
export const Scene6CabinLounge: React.FC = () => {
  const dur = 384;
  const t = () => springTiming({ config: { damping: 200 }, durationInFrames: 24 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={dur}>
        <FeatureShowcase
          icon="🍽️"
          badge="GÖKYÜZÜNDE GURME SERVİS"
          title="Sıcak Ortadoğu Mutfağı & Business Konfor"
          subtitle="Tüm uçuşlarımızda helal sertifikalı şef menüleri, taze Türk kahvesi, 34 inç diz mesafesi ve uçak içi uydu bağlantısı standarttır."
          img="img-hd/ft-kabin-hava.jpg"
          highlights={["Helal Gurme Menü", "Sıcak İçecek & Kahve", "Özel Diyet Seçenekleri", "Aile & Çocuk İkramı"]}
          dur={dur}
          panDir={1}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <FeatureShowcase
          icon="🛋️"
          badge="KARAYOLUNDA LÜKS KABİN"
          title="2+1 Geniş Deri Koltuk & Kişisel Sinema"
          subtitle="Uzun mesafeli otoyol seferlerinde tekli VIP koltuklar, ceviz çalışma masaları, ambiyans LED tavan ve sıcak çay servisiyle ev konforu."
          img="img-hd/ft-kabin-kara.jpg"
          highlights={["50 cm Diz Mesafesi", "Kişisel 4K Ekran", "220V & USB-C Güç", "4.5G Uydu Wi-Fi"]}
          dur={dur}
          panDir={-1}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <SplitComparisonSlide dur={dur} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
