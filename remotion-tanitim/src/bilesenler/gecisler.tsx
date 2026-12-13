import React from "react";
import { AbsoluteFill } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { RENK } from "../tema";

// 1) Yumuşak zoom çapraz geçişi: çıkan sahne hafifçe büyüyüp söner,
//    giren sahne hafif küçükten yerine oturur. Sert kesim yok.
type Bos = Record<string, never>;
const YumusakBilesen: React.FC<TransitionPresentationComponentProps<Bos>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  const giren = presentationDirection === "entering";
  return (
    <AbsoluteFill
      style={{
        opacity: giren ? Math.min(1, p * 1.25) : 1 - Math.max(0, (p - 0.2) / 0.8),
        scale: String(giren ? 1.045 - 0.045 * p : 1 + 0.06 * p),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
export const yumusak = (): TransitionPresentation<Bos> => ({ component: YumusakBilesen, props: {} });

// 2) Altın perde: giren sahne soldan sağa açılır, açılma kenarında
//    yumuşak bir altın ışık bandı gezer; çıkan sahne hafifçe geri çekilir.
// Yönlü geçişlerin ortak tipi (TransitionSeries içinde karışık kullanılabilsin diye)
type YonProps = { yon: "sag" | "sol" | "alt" };
type PerdeProps = YonProps;
const PerdeBilesen: React.FC<TransitionPresentationComponentProps<PerdeProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
  passedProps,
}) => {
  const sag = passedProps.yon === "sag";
  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill style={{ translate: `${(sag ? -1 : 1) * 90 * p}px 0`, scale: String(1 + 0.03 * p) }}>
        {children}
        <AbsoluteFill style={{ background: RENK.gece, opacity: 0.55 * p }} />
      </AbsoluteFill>
    );
  }
  const acik = p * 100;
  const kenar = sag ? acik : 100 - acik;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: sag ? `inset(0 ${100 - acik}% 0 0)` : `inset(0 0 0 ${100 - acik}%)`,
          translate: `${(sag ? 1 : -1) * 60 * (1 - p)}px 0`,
        }}
      >
        {children}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `calc(${kenar}% - 160px)`,
          width: 320,
          opacity: Math.sin(Math.PI * p),
          background:
            "linear-gradient(90deg, rgba(212,175,55,0) 0%, rgba(253,230,138,0.35) 40%, rgba(255,240,190,0.95) 50%, rgba(253,230,138,0.35) 60%, rgba(212,175,55,0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
export const perde = (yon: "sag" | "sol" = "sag"): TransitionPresentation<PerdeProps> => ({
  component: PerdeBilesen,
  props: { yon },
});

// 3) Kayan panel: giren sahne bir yönden kayar, çıkan sahne yarı hızda
//    ters yöne kayıp kararır (parallax hissi).
type KaymaProps = YonProps;
const KaymaBilesen: React.FC<TransitionPresentationComponentProps<KaymaProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
  passedProps,
}) => {
  const yatay = passedProps.yon === "sag";
  const giren = presentationDirection === "entering";
  const m = giren ? (1 - p) * 100 : -p * 32;
  return (
    <AbsoluteFill
      style={{
        translate: yatay ? `${m}% 0` : `0 ${m}%`,
        boxShadow: giren ? "-40px 0 90px rgba(0,0,0,0.55)" : undefined,
      }}
    >
      {children}
      {giren ? null : <AbsoluteFill style={{ background: RENK.gece, opacity: 0.6 * p }} />}
    </AbsoluteFill>
  );
};
export const kayma = (yon: "sag" | "alt" = "sag"): TransitionPresentation<KaymaProps> => ({
  component: KaymaBilesen,
  props: { yon },
});
