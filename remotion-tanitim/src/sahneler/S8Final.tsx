import React from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { AltinCizgi, Amblem, Belir, GeceZemin, gorsel, iz, Isik, KenBurns, Kelimeler, SINEMA, useSahne, Vinyet, Zerreler } from "../bilesenler/ortak";
import { ALTIN_GRADYAN, FONT, RENK } from "../tema";

// 0:54–1:00 · Kapanış: marka, davet cümlesi, dört şube; müzikle birlikte karanlığa iner.
const SUBELER = [
  { ad: "Bakü", bayrak: "bayrak-azerbaycan.svg" },
  { ad: "Dubai", bayrak: "bayrak-bae.svg" },
  { ad: "Riyad", bayrak: "bayrak-suudi.svg" },
  { ad: "Kahire", bayrak: "bayrak-misir.svg" },
];

export const S8Final: React.FC = () => {
  const { f, L } = useSahne(7);
  const harf = iz(f, [10, 150], [0.4, 0.16], SINEMA);
  return (
    <GeceZemin>
      <AbsoluteFill style={{ opacity: 0.3 }}>
        <KenBurns src="ft-kampanya-2026.jpg" f={f} L={L} olcek={[1.02, 1.1]} y={[0, -20]} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 55% at 50% 46%, rgba(4,14,25,0.55) 0%, rgba(4,14,25,0.2) 100%)" }}>
      </AbsoluteFill>
      <Isik x={960} y={420} r={iz(f, [0, 200], [380, 640])} opaklik={0.24} />
      <Zerreler f={f + 900} adet={30} tohum="final" />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", scale: String(iz(f, [0, L], [1.0, 1.035], Easing.linear)) }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", translate: "0 -30px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 34, opacity: iz(f, [0, 60], [0, 1]), scale: String(iz(f, [0, 90], [0.92, 1])) }}>
            <Amblem boyut={130} style={{ filter: "drop-shadow(0 14px 30px rgba(212,175,55,0.35))" }} />
            <div>
              <div style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 104, lineHeight: 1, color: RENK.krem, letterSpacing: `${harf}em` }}>FERHAT</div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONT.sans,
                  fontWeight: 600,
                  fontSize: 27,
                  letterSpacing: `${harf * 3.2}em`,
                  backgroundImage: ALTIN_GRADYAN,
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                TURİZM
              </div>
            </div>
          </div>

          <AltinCizgi f={f} gecikme={50} sure={80} genislik={720} merkez style={{ marginTop: 50 }} />

          <Kelimeler
            metin="Rotanızı birlikte çizelim."
            f={f}
            gecikme={70}
            style={{ marginTop: 44, justifyContent: "center", fontFamily: FONT.serif, fontStyle: "italic", fontWeight: 500, fontSize: 76, color: RENK.krem }}
          />

          <div style={{ display: "flex", gap: 46, marginTop: 50 }}>
            {SUBELER.map((s, i) => (
              <Belir key={s.ad} f={f} gecikme={120 + i * 10} kayma={14} sure={36}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Img src={gorsel(s.bayrak)} style={{ width: 42, height: 28, borderRadius: 4, boxShadow: "0 4px 12px rgba(0,0,0,0.4)" }} />
                  <span style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 26, letterSpacing: "0.12em", color: RENK.krem }}>{s.ad}</span>
                </div>
              </Belir>
            ))}
          </div>

          <Belir f={f} gecikme={170} kayma={10}>
            <div style={{ marginTop: 46, fontFamily: FONT.sans, fontWeight: 600, fontSize: 24, letterSpacing: "0.24em", color: RENK.altinAcik }}>
              ferhatturizm.com  ·  TÜRSAB A-14820
            </div>
          </Belir>
        </div>
      </AbsoluteFill>
      <Vinyet guc={0.75} />
      {/* Müzikle birlikte karanlığa iniş */}
      <AbsoluteFill style={{ background: "#000", opacity: iz(f, [L - 110, L], [0, 1], Easing.inOut(Easing.quad)) }} />
    </GeceZemin>
  );
};
