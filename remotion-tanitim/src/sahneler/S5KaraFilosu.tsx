import React from "react";
import { AbsoluteFill } from "remotion";
import { AKIS, AltinCizgi, Belir, CamKart, iz, KenBurns, Kelimeler, Sayac, UstBaslik, useSahne, Vinyet } from "../bilesenler/ortak";
import { FONT, RENK } from "../tema";

// 0:36–0:42 · 80 araçlık kara filosu: çapraz bölünmüş ekran, sonra kabin içi.
const ICERI = 300;

const Etiket: React.FC<{ f: number; gecikme: number; ust: string; ad: string; hiza: "sol" | "sag" }> = ({ f, gecikme, ust, ad, hiza }) => (
  <Belir f={f} gecikme={gecikme} style={{ textAlign: hiza === "sol" ? "left" : "right" }}>
    <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 17, letterSpacing: "0.3em", color: RENK.altinAcik }}>{ust}</div>
    <div style={{ marginTop: 8, fontFamily: FONT.serif, fontWeight: 600, fontSize: 58, color: RENK.krem, lineHeight: 1 }}>{ad}</div>
  </Belir>
);

export const S5KaraFilosu: React.FC = () => {
  const { f, L } = useSahne(4);
  const sol = iz(f, [-10, 60], [-110, 0], AKIS);
  const sag = iz(f, [0, 70], [110, 0], AKIS);
  const ic = iz(f, [ICERI, ICERI + 70], [0, 1], AKIS);
  return (
    <AbsoluteFill style={{ background: RENK.gece }}>
      <AbsoluteFill style={{ clipPath: "polygon(0 0, 57% 0, 43% 100%, 0 100%)", translate: `${sol}% 0` }}>
        <KenBurns src="ft-vip-sprinter.jpg" f={f} L={L} olcek={[1.04, 1.1]} x={[40, -10]} />
        <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,14,25,0.85), rgba(4,14,25,0.1) 50%)" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: "polygon(57% 0, 100% 0, 100% 100%, 43% 100%)", translate: `${sag}% 0` }}>
        <KenBurns src="ft-otobus-ozel.jpg" f={f} L={L} olcek={[1.1, 1.04]} x={[-40, 10]} />
        <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,14,25,0.85), rgba(4,14,25,0.1) 50%)" }} />
      </AbsoluteFill>
      {/* Altın çapraz ayraç */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line
          x1={1094}
          y1={0}
          x2={826}
          y2={1080}
          stroke={RENK.altinAcik}
          strokeWidth={3}
          strokeDasharray={1114}
          strokeDashoffset={iz(f, [20, 90], [1114, 0], AKIS)}
        />
      </svg>
      <div style={{ position: "absolute", left: 90, bottom: 120 }}>
        <Etiket f={f} gecikme={50} ust="VIP KONVOY" ad="Sprinter filosu" hiza="sol" />
      </div>
      <div style={{ position: "absolute", right: 90, bottom: 120 }}>
        <Etiket f={f} gecikme={62} ust="ŞEHİRLERARASI" ad="2+1 lüks otobüs" hiza="sag" />
      </div>
      <div style={{ position: "absolute", left: 90, top: 80 }}>
        <UstBaslik f={f} gecikme={14}>Kara filosu</UstBaslik>
      </div>

      {/* Ortadaki sayaç kartı */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: 1 - ic }}>
        <Belir f={f} gecikme={40} kayma={30}>
          <CamKart style={{ padding: "40px 64px", textAlign: "center", background: "linear-gradient(145deg, rgba(4,14,25,0.7), rgba(4,14,25,0.5))" }}>
            <Sayac f={f} gecikme={50} sure={110} hedef={80} style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 200, lineHeight: 0.9, color: RENK.altinAcik }} />
            <div style={{ marginTop: 10, fontFamily: FONT.sans, fontWeight: 600, fontSize: 22, letterSpacing: "0.34em", color: RENK.krem }}>VIP KARA ARACI</div>
          </CamKart>
        </Belir>
      </AbsoluteFill>

      {/* Kabin içi */}
      <AbsoluteFill style={{ opacity: ic, scale: String(1.04 - 0.04 * ic) }}>
        <KenBurns src="ft-kabin-kara.jpg" f={f - ICERI} L={L - ICERI} olcek={[1.02, 1.08]} x={[0, -30]} />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,14,25,0.94) 0%, rgba(4,14,25,0.78) 40%, rgba(4,14,25,0.2) 64%, transparent 78%)" }} />
        <div style={{ position: "absolute", left: 130, top: 320, width: 820 }}>
          <UstBaslik f={f} gecikme={ICERI + 20}>Yolda konfor</UstBaslik>
          <Kelimeler
            metin="Her kilometre, birinci sınıf."
            f={f}
            gecikme={ICERI + 34}
            style={{ marginTop: 24, fontFamily: FONT.serif, fontWeight: 600, fontSize: 92, lineHeight: 1.04, color: RENK.krem }}
          />
          <AltinCizgi f={f} gecikme={ICERI + 70} genislik={150} style={{ marginTop: 30 }} />
          <Belir f={f} gecikme={ICERI + 80}>
            <p style={{ marginTop: 24, fontFamily: FONT.sans, fontWeight: 300, fontSize: 28, lineHeight: 1.5, color: RENK.soluk }}>
              2+1 ortopedik deri koltuklar · 50 cm diz mesafesi · kişisel ekran ve ikram
            </p>
          </Belir>
        </div>
      </AbsoluteFill>
      <Vinyet guc={0.5} />
    </AbsoluteFill>
  );
};
