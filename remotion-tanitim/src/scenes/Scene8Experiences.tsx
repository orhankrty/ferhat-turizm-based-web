import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  BRAND,
  GoldAccentLine,
  GoldPillBadge,
  KenBurnsBg,
  LightSweep,
  MaskedHeadline,
} from "../components/CinematicHelpers";

interface ExpSlide {
  icon: string;
  badge: string;
  title: string;
  desc: string;
  img: string;
  tag: string;
  panDir: number;
}

const EXPERIENCES: ExpSlide[] = [
  {
    icon: "🏜️",
    badge: "İMZA DENEYİMLER · ÇÖL SAFARİSİ",
    title: "Altın Kum Tepelerinde Gün Batımı Safarisi",
    desc: "Dubai ve Riyad çöllerinde özel donanımlı 4x4 konvoylarımız, sertifikalı kaptanlarımız ve geleneksel yıldız altı akşam yemeği deneyimi.",
    img: "img-hd/ft-col-safari.jpg",
    tag: "UYDU TAKİPLİ 4x4 VIP KONVOY",
    panDir: 1,
  },
  {
    icon: "🕌",
    badge: "KÜLTÜR & GASTRONOMİ ROTALARI",
    title: "5 Yıldızlı Konaklamalı Rehberli Kültür Turları",
    desc: "Arkeolog ve tarihçi rehberlerimiz eşliğinde Gize Piramitleri'nden Bakü İçerişehir'e, Diriyah'tan Burj Khalifa'ya eksiksiz keşif.",
    img: "img-hd/vitrin-turlar.jpg",
    tag: "GİDİŞ-DÖNÜŞ & 5★ OTEL DAHİL",
    panDir: -1,
  },
  {
    icon: "💎",
    badge: "KURUMSAL & AİLE ÖZEL CHARTER",
    title: "Size Özel Uçuş Planı & Protokol Hizmeti",
    desc: "İş heyetleri, diplomatik gruplar ve büyük aileler için uçaktan VIP Sprinter'a kadar tamamen kişiselleştirilmiş uçtan uca seyahat mimarisi.",
    img: "img-hd/ucak-filo.jpg",
    tag: "ÖZEL TALEP · 7/24 CONCİERGE",
    panDir: 1,
  },
];

const ExperienceCard: React.FC<{ item: ExpSlide; dur: number }> = ({ item, dur }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ fontFamily: BRAND.font }}>
      <KenBurnsBg
        src={item.img}
        durationInFrames={dur}
        scaleFrom={1.03}
        scaleTo={1.12}
        panXFrom={item.panDir * -22}
        panXTo={item.panDir * 22}
        overlayGradient="linear-gradient(180deg, rgba(4,15,28,0.52) 0%, rgba(4,15,28,0.22) 44%, rgba(4,15,28,0.92) 100%)"
      />
      <LightSweep delay={12} duration={54} opacity={0.2} />

      <div style={{ position: "absolute", top: 62, left: 96 }}>
        <GoldPillBadge icon={item.icon} text={item.badge} delay={4} />
      </div>

      <div style={{ position: "absolute", left: 96, right: 96, bottom: 92 }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 22px",
            borderRadius: 999,
            background: "rgba(212, 175, 55, 0.2)",
            border: "1.5px solid rgba(253, 230, 138, 0.65)",
            color: BRAND.goldLight,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 2.2,
            marginBottom: 14,
          }}
        >
          ✦ {item.tag}
        </div>
        <MaskedHeadline delay={8} fontSize={66}>
          {item.title}
        </MaskedHeadline>
        <GoldAccentLine width={220} delay={14} align="left" />
        <p
          style={{
            color: "rgba(255,255,255,0.92)",
            fontSize: 28,
            maxWidth: 1180,
            margin: 0,
            lineHeight: 1.42,
            opacity: interpolate(frame, [16, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {item.desc}
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Exact total = 304 * 3 - 24 * 2 = 912 - 48 = 864 frames (02:12 - 02:26)
export const Scene8Experiences: React.FC = () => {
  const dur = 304;
  const t = () => springTiming({ config: { damping: 200 }, durationInFrames: 24 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={dur}>
        <ExperienceCard item={EXPERIENCES[0]} dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <ExperienceCard item={EXPERIENCES[1]} dur={dur} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={t()} />
      <TransitionSeries.Sequence durationInFrames={dur}>
        <ExperienceCard item={EXPERIENCES[2]} dur={dur} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
