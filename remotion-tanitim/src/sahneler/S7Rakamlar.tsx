import React from "react";
import { AbsoluteFill } from "remotion";
import { AltinCizgi, Belir, CamKart, iz, KenBurns, Kelimeler, Sayac, UstBaslik, useSahne, Vinyet, Zerreler } from "../bilesenler/ortak";
import { FONT, RENK } from "../tema";

// 0:48–0:54 · Rakamlarla Ferhat Turizm (yalnız sitede yer alan veriler).
const RAKAMLAR = [
  { hedef: 4, ondalik: 0, onEk: "", sonEk: "", ad: "Başkent şubesi", alt: "Bakü · Dubai · Riyad · Kahire" },
  { hedef: 3, ondalik: 0, onEk: "", sonEk: "", ad: "Yolcu uçağı", alt: "A320neo · B737 · E195-E2" },
  { hedef: 80, ondalik: 0, onEk: "", sonEk: "", ad: "VIP kara aracı", alt: "Sprinter ve 2+1 otobüs" },
  { hedef: 120, ondalik: 0, onEk: "", sonEk: "K+", ad: "Mutlu gezgin", alt: "Orta Doğu turlarında" },
  { hedef: 99.4, ondalik: 1, onEk: "%", sonEk: "", ad: "Zamanında kalkış", alt: "Operasyon kontrol merkezi" },
];

export const S7Rakamlar: React.FC = () => {
  const { f, L } = useSahne(6);
  return (
    <AbsoluteFill style={{ background: RENK.gece }}>
      <AbsoluteFill style={{ opacity: 0.32 }}>
        <KenBurns src="ft-kurumsal-merkez.jpg" f={f} L={L} olcek={[1.04, 1.1]} x={[20, -20]} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(11,34,56,0.55) 0%, rgba(4,14,25,0.92) 100%)" }} />
      <Zerreler f={f + 2000} adet={18} tohum="rakam" opaklik={0.7} />

      <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <UstBaslik f={f} gecikme={6} ortali>
          Rakamlarla Ferhat Turizm
        </UstBaslik>
        <Kelimeler
          metin="Güven, ölçülebilir olduğunda değerlidir."
          f={f}
          gecikme={18}
          aralik={4}
          style={{ marginTop: 22, justifyContent: "center", fontFamily: FONT.serif, fontWeight: 600, fontSize: 72, color: RENK.krem }}
        />
      </div>

      <div style={{ position: "absolute", top: 430, left: 110, right: 110, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 26 }}>
        {RAKAMLAR.map((r, i) => (
          <Belir key={r.ad} f={f} gecikme={40 + i * 9} kayma={40} sure={46}>
            <CamKart style={{ padding: "40px 30px 34px", height: 300, display: "flex", flexDirection: "column" }}>
              <Sayac
                f={f}
                gecikme={50 + i * 9}
                sure={120}
                hedef={r.hedef}
                ondalik={r.ondalik}
                onEk={r.onEk}
                sonEk={r.sonEk}
                style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 104, lineHeight: 1, color: RENK.altinAcik }}
              />
              <AltinCizgi f={f} gecikme={70 + i * 9} sure={40} genislik={56} style={{ marginTop: 22 }} />
              <div style={{ marginTop: 20, fontFamily: FONT.sans, fontWeight: 600, fontSize: 26, color: RENK.krem }}>{r.ad}</div>
              <div style={{ marginTop: 8, fontFamily: FONT.sans, fontWeight: 400, fontSize: 18, lineHeight: 1.4, color: RENK.soluk }}>{r.alt}</div>
            </CamKart>
          </Belir>
        ))}
      </div>

      <div style={{ position: "absolute", bottom: 120, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Belir f={f} gecikme={120}>
          <div
            style={{
              display: "flex",
              gap: 34,
              alignItems: "center",
              padding: "16px 36px",
              borderRadius: 50,
              border: "1px solid rgba(253,230,138,0.3)",
              background: "rgba(4,14,25,0.5)",
              fontFamily: FONT.sans,
              fontWeight: 500,
              fontSize: 21,
              letterSpacing: "0.14em",
              color: RENK.krem,
            }}
          >
            {["TÜRSAB A-14820", "IATA", "7/24 ÇOK DİLLİ DESTEK"].map((m, i) => (
              <React.Fragment key={m}>
                {i > 0 ? <span style={{ width: 6, height: 6, borderRadius: 6, background: RENK.altin }} /> : null}
                <span style={{ opacity: iz(f, [120 + i * 10, 160 + i * 10], [0, 1]) }}>{m}</span>
              </React.Fragment>
            ))}
          </div>
        </Belir>
      </div>
      <Vinyet guc={0.55} />
    </AbsoluteFill>
  );
};
