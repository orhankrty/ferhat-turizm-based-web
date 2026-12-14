import React from "react";
import { AbsoluteFill } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { RENK } from "../tema";

// Tüm geçişler kısa mesafeli ve yumuşaktır: ekranı tek seferde süpüren
// büyük kaymalar yoktur (yüksek kare-başı hareket gözde "takılma" olarak algılanır).
const yumusakAdim = (t: number) => t * t * (3 - 2 * t);
const kirp = (t: number) => Math.min(1, Math.max(0, t));
// Hafif "gece"ye dalan çapraz geçiş: çıkan sahne erken söner, giren biraz geç belirir.
// Ortada iki sahnenin yazıları üst üste binip karmaşa (hayalet) oluşturmaz.
const girisOpak = (p: number) => yumusakAdim(kirp((p - 0.15) / 0.85));
const cikisOpak = (p: number) => 1 - yumusakAdim(kirp(p / 0.75));

// 1) Yumuşak zoom çapraz geçişi: çıkan sahne çok hafif büyüyüp söner,
//    giren sahne çok hafif küçükten yerine oturur.
type Bos = Record<string, never>;
const YumusakBilesen: React.FC<TransitionPresentationComponentProps<Bos>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  const giren = presentationDirection === "entering";
  const e = yumusakAdim(p);
  return (
    <AbsoluteFill
      style={{
        opacity: giren ? girisOpak(p) : cikisOpak(p),
        scale: String(giren ? 1.03 - 0.03 * e : 1 + 0.035 * e),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
export const yumusak = (): TransitionPresentation<Bos> => ({ component: YumusakBilesen, props: {} });

// Yönlü geçişlerin ortak tipi (TransitionSeries içinde karışık kullanılabilsin diye)
type YonProps = { yon: "sag" | "sol" };

// 2) Altın perde: giren sahne yumuşak (maskeli, keskin kenarsız) bir cephe ile açılır;
//    cephede ince bir altın ışık süzülür. Çıkan sahne yalnızca hafifçe kararır.
const KENAR = 22; // % cinsinden yumuşak kenar genişliği
const PerdeBilesen: React.FC<TransitionPresentationComponentProps<YonProps>> = ({
  children,
  presentationDirection,
  presentationProgress: ham,
  passedProps,
}) => {
  const p = yumusakAdim(ham);
  const sag = passedProps.yon === "sag";
  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill style={{ scale: String(1 + 0.02 * p) }}>
        {children}
        <AbsoluteFill style={{ background: RENK.gece, opacity: 0.35 * p }} />
      </AbsoluteFill>
    );
  }
  // Cephe: -KENAR'dan 100'e ilerler; maskede cephenin arkası görünür
  const cephe = -KENAR + (100 + KENAR) * p;
  const maske = sag
    ? `linear-gradient(90deg, #000 ${cephe}%, transparent ${cephe + KENAR}%)`
    : `linear-gradient(270deg, #000 ${cephe}%, transparent ${cephe + KENAR}%)`;
  const isikX = sag ? cephe + KENAR * 0.55 : 100 - cephe - KENAR * 0.55;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          WebkitMaskImage: maske,
          maskImage: maske,
          translate: `${(sag ? 1 : -1) * 24 * (1 - p)}px 0`,
        }}
      >
        {children}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `calc(${isikX}% - 110px)`,
          width: 220,
          opacity: 0.55 * Math.sin(Math.PI * p),
          background:
            "linear-gradient(90deg, rgba(212,175,55,0) 0%, rgba(253,230,138,0.18) 38%, rgba(255,240,190,0.55) 50%, rgba(253,230,138,0.18) 62%, rgba(212,175,55,0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
export const perde = (yon: YonProps["yon"] = "sag"): TransitionPresentation<YonProps> => ({
  component: PerdeBilesen,
  props: { yon },
});

// 3) Süzülme: giren sahne kısa bir mesafeden (%3) solarak kayar, çıkan sahne
//    ters yöne çok az kayıp söner. Parallax hissi verir, ekranı süpürmez.
const SuzulBilesen: React.FC<TransitionPresentationComponentProps<YonProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
  passedProps,
}) => {
  const isaret = passedProps.yon === "sag" ? 1 : -1;
  const e = yumusakAdim(p);
  if (presentationDirection === "entering") {
    return (
      // Ölçek, kaymanın açtığı kenarı her an örter (kenarda boş şerit görünmez)
      <AbsoluteFill style={{ opacity: girisOpak(p), translate: `${isaret * 3 * (1 - e)}% 0`, scale: String(1 + 0.065 * (1 - e)) }}>
        {children}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ translate: `${-isaret * 2 * e}% 0`, scale: String(1 + 0.045 * e), opacity: cikisOpak(p) }}>
      {children}
    </AbsoluteFill>
  );
};
export const suzul = (yon: YonProps["yon"] = "sag"): TransitionPresentation<YonProps> => ({
  component: SuzulBilesen,
  props: { yon },
});
