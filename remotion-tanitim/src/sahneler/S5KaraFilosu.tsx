import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { AKIS, AltinCizgi, Belir, iz, KenBurns, Kelimeler, Sayac, UstBaslik, useSahne, Vinyet } from "../bilesenler/ortak";
import { FONT, RENK } from "../tema";

// 0:36–0:42 · 80 araçlık kara filosu. Araçlar sırayla TAM KAREDE (kırpmasız) görünür:
// VIP Sprinter → 2+1 lüks otobüs; ardından kabin içi. Sayaç sol üstte sabit kalır.
const OTOBUS = 150; // otobüse çapraz geçiş anı (tasarım karesi)
const ICERI = 300;
const CAPRAZ = 40;
const yumusakAdim = (t: number) => t * t * (3 - 2 * t);

const Arac: React.FC<{ f: number; gecikme: number; ust: string; ad: string }> = ({ f, gecikme, ust, ad }) => (
  <Belir f={f} gecikme={gecikme} kayma={16} sure={36}>
    <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 16, letterSpacing: "0.3em", color: RENK.altinAcik }}>{ust}</div>
    <div style={{ marginTop: 8, fontFamily: FONT.serif, fontWeight: 600, fontSize: 50, color: RENK.krem, lineHeight: 1 }}>{ad}</div>
  </Belir>
);

export const S5KaraFilosu: React.FC = () => {
  const { f, L } = useSahne(4);
  const otobus = yumusakAdim(iz(f, [OTOBUS, OTOBUS + CAPRAZ], [0, 1], Easing.linear));
  const ic = iz(f, [ICERI, ICERI + 70], [0, 1], AKIS);
  return (
    <AbsoluteFill style={{ background: RENK.gece }}>
      <KenBurns src="ft-vip-sprinter.jpg" f={f} L={OTOBUS + CAPRAZ + 30} olcek={[1.012, 1.045]} x={[-8, 8]} />
      {f > OTOBUS - 2 ? (
        <AbsoluteFill style={{ opacity: otobus, scale: String(1.025 - 0.025 * otobus) }}>
          <KenBurns src="ft-otobus-ozel.jpg" f={f - OTOBUS} L={ICERI - OTOBUS + 70} olcek={[1.012, 1.045]} x={[8, -8]} />
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 0% 0%, rgba(4,14,25,0.88) 0%, rgba(4,14,25,0.55) 50%, transparent 100%), linear-gradient(180deg, rgba(4,14,25,0.35) 0%, transparent 30%)",
        }}
      />
      <div style={{ position: "absolute", left: 100, top: 80, opacity: 1 - ic }}>
        <UstBaslik f={f} gecikme={14}>Kara filosu</UstBaslik>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 14, opacity: iz(f, [14, 44], [0, 1]) }}>
          <Sayac f={f} gecikme={24} sure={110} hedef={80} style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 140, lineHeight: 1, color: RENK.altinAcik }} />
          <Belir f={f} gecikme={40}>
            <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 20, letterSpacing: "0.3em", color: RENK.krem }}>VIP KARA ARACI</div>
          </Belir>
        </div>
        <div style={{ position: "relative", height: 90, marginTop: 6 }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - otobus }}>
            <Arac f={f} gecikme={50} ust="VIP KONVOY" ad="Mercedes Sprinter" />
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: otobus }}>
            <Arac f={f} gecikme={OTOBUS + 10} ust="ŞEHİRLERARASI" ad="2+1 lüks otobüs" />
          </div>
        </div>
      </div>

      {/* Kabin içi */}
      <AbsoluteFill style={{ opacity: ic, scale: String(1.04 - 0.04 * ic) }}>
        <KenBurns src="ft-kabin-kara.jpg" f={f - ICERI} L={L - ICERI} olcek={[1.02, 1.06]} x={[0, -20]} />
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
