import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { AltinCizgi, Amblem, GeceZemin, iz, Isik, KenBurns, SINEMA, useSahne, Vinyet, Zerreler } from "../bilesenler/ortak";
import { ALTIN_GRADYAN, FONT, RENK } from "../tema";

// 0:00–0:06 · Karanlıktan altın ışık, amblem, marka adı ve vaat.
export const S1Acilis: React.FC = () => {
  const { f, L } = useSahne(0);
  const itme = iz(f, [0, L + 30], [1, 1.045], Easing.linear);
  const harfAraligi = iz(f, [70, 200], [0.62, 0.2], SINEMA);
  return (
    <GeceZemin>
      {/* Uzakta, çok koyu kurumsal görüntü: derinlik hissi */}
      <AbsoluteFill style={{ opacity: iz(f, [0, 120], [0, 0.2]) }}>
        <KenBurns src="vitrin-anasayfa.jpg" f={f} L={L} olcek={[1.12, 1.03]} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,14,25,0.55), rgba(4,14,25,0.85))" }} />
      <AbsoluteFill style={{ opacity: iz(f, [0, 90], [0, 1]) }}>
        <Isik x={960} y={470} r={iz(f, [0, 220], [260, 620])} opaklik={0.26} />
      </AbsoluteFill>
      <Zerreler f={f} adet={30} tohum="acilis" opaklik={iz(f, [20, 120], [0, 1])} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", scale: String(itme) }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              opacity: iz(f, [30, 100], [0, 1]),
              scale: String(iz(f, [30, 140], [0.82, 1])),
              translate: `0 ${iz(f, [30, 140], [24, 0])}px`,
              filter: "drop-shadow(0 18px 40px rgba(212,175,55,0.35))",
            }}
          >
            <Amblem boyut={190} />
          </div>

          <div
            style={{
              marginTop: 34,
              fontFamily: FONT.serif,
              fontWeight: 600,
              fontSize: 128,
              lineHeight: 1,
              color: RENK.krem,
              letterSpacing: `${harfAraligi}em`,
              marginRight: `-${harfAraligi}em`,
              opacity: iz(f, [70, 150], [0, 1]),
              textShadow: "0 10px 40px rgba(0,0,0,0.45)",
            }}
          >
            FERHAT
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONT.sans,
              fontWeight: 600,
              fontSize: 30,
              letterSpacing: `${harfAraligi * 3.1}em`,
              marginRight: `-${harfAraligi * 3.1}em`,
              backgroundImage: ALTIN_GRADYAN,
              WebkitBackgroundClip: "text",
              color: "transparent",
              opacity: iz(f, [95, 170], [0, 1]),
            }}
          >
            TURİZM
          </div>

          <AltinCizgi f={f} gecikme={120} sure={90} genislik={560} merkez style={{ marginTop: 40 }} />

          <div
            style={{
              marginTop: 32,
              fontFamily: FONT.serif,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: 46,
              color: RENK.soluk,
              opacity: iz(f, [170, 240], [0, 1]),
              translate: `0 ${iz(f, [170, 250], [18, 0])}px`,
            }}
          >
            Orta Doğu'nun seçkin rotaları
          </div>
          <div
            style={{
              marginTop: 26,
              display: "flex",
              gap: 26,
              alignItems: "center",
              fontFamily: FONT.sans,
              fontWeight: 500,
              fontSize: 20,
              letterSpacing: "0.42em",
              color: RENK.altinAcik,
            }}
          >
            {["BAKÜ", "DUBAİ", "RİYAD", "KAHİRE"].map((s, i) => (
              <React.Fragment key={s}>
                {i > 0 ? (
                  <span style={{ width: 6, height: 6, borderRadius: 6, background: RENK.altin, opacity: iz(f, [230 + i * 14, 270 + i * 14], [0, 0.8]) }} />
                ) : null}
                <span style={{ opacity: iz(f, [225 + i * 14, 275 + i * 14], [0, 1]), translate: `0 ${iz(f, [225 + i * 14, 285 + i * 14], [12, 0])}px` }}>
                  {s}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </AbsoluteFill>
      <Vinyet guc={0.75} />
      {/* Siyahtan açılış */}
      <AbsoluteFill style={{ background: RENK.gece, opacity: iz(f, [0, 50], [1, 0], Easing.out(Easing.quad)) }} />
    </GeceZemin>
  );
};
