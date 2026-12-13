import React from "react";
import { AbsoluteFill } from "remotion";
import { AKIS, AltinCizgi, Belir, CamKart, iz, KenBurns, Kelimeler, Sayac, UstBaslik, useSahne, Vinyet } from "../bilesenler/ortak";
import { FONT, RENK } from "../tema";

// 0:27–0:36 · Üç özel yolcu uçağı: üç dikey panel, sonra amiral gemisi tam ekran.
const UCAKLAR = [
  { model: "Embraer E195-E2", ad: "Körfez Yıldızı", gorsel: "ft-embraer-korfez.jpg", kapasite: "132 koltuk · orta koltuk yok" },
  { model: "Airbus A320neo", ad: "Gökbörü", gorsel: "ft-ucak-ozel.jpg", kapasite: "180 koltuk · 16 Business" },
  { model: "Boeing 737-800", ad: "Nil Şahini", gorsel: "ft-boeing-nil-sahini.jpg", kapasite: "174 koltuk · 12 Business" },
];
const ACIL = 430; // ortadaki panelin tam ekrana açıldığı an

export const S4HavaFilosu: React.FC = () => {
  const { f, L } = useSahne(3);
  const e = iz(f, [ACIL, ACIL + 80], [0, 1], AKIS);
  return (
    <AbsoluteFill style={{ background: RENK.gece }}>
      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
        {UCAKLAR.map((u, i) => {
          const orta = i === 1;
          // Perde sağdan açıldığı için paneller sağdan sola, kesimden önce açılır
          const g = f - (2 - i) * 10;
          const acilma = iz(g, [-62, -12], [100, 0], AKIS);
          const genislik = orta ? 640 + 1280 * e : 640 * (1 - e);
          return (
            <div
              key={u.ad}
              style={{
                position: "relative",
                width: genislik,
                height: 1080,
                overflow: "hidden",
                clipPath: `inset(${acilma}% 0 0 0)`,
                borderRight: i < 2 ? `${2 * (1 - e)}px solid rgba(253,230,138,0.35)` : undefined,
              }}
            >
              <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 1920, marginLeft: -960 }}>
                <KenBurns src={u.gorsel} f={f} L={L} olcek={orta ? [1.12, 1.02] : [1.06, 1.12]} x={orta ? [0, -40] : [0, 0]} />
              </div>
              <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,14,25,0.92) 0%, rgba(4,14,25,0.25) 45%, rgba(4,14,25,0.35) 100%)" }} />
              {/* Panel etiketi */}
              <div style={{ position: "absolute", left: 50, right: 40, bottom: 120, opacity: 1 - iz(f, [ACIL - 30, ACIL + 10], [0, 1]) }}>
                <Belir f={f} gecikme={40 + i * 14}>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 17, letterSpacing: "0.3em", color: RENK.altinAcik }}>
                    {`UÇAK 0${i + 1} · ${u.model.toUpperCase()}`}
                  </div>
                  <div style={{ marginTop: 10, fontFamily: FONT.serif, fontWeight: 600, fontSize: 70, lineHeight: 1, color: RENK.krem }}>{u.ad}</div>
                  <div style={{ marginTop: 12, fontFamily: FONT.sans, fontWeight: 400, fontSize: 22, color: RENK.soluk }}>{u.kapasite}</div>
                </Belir>
              </div>
            </div>
          );
        })}
      </div>

      {/* Üst başlık şeridi */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,14,25,0.8) 0%, transparent 26%)", opacity: 1 - e * 0.4 }} />
      <div style={{ position: "absolute", left: 50, top: 70 }}>
        <UstBaslik f={f} gecikme={20}>Hava filosu</UstBaslik>
      </div>

      {/* Tam ekran amiral gemisi bilgisi */}
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,14,25,0.88) 0%, rgba(4,14,25,0.55) 34%, transparent 60%)", opacity: e }} />
      <div style={{ position: "absolute", left: 130, top: 200, width: 900 }}>
        {f > ACIL ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
              <Sayac
                f={f}
                gecikme={ACIL + 30}
                sure={70}
                hedef={3}
                style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 250, lineHeight: 1, color: RENK.altinAcik, opacity: iz(f, [ACIL + 20, ACIL + 60], [0, 1]) }}
              />
              <Kelimeler
                metin="özel yolcu uçağı"
                f={f}
                gecikme={ACIL + 44}
                style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 92, lineHeight: 1, color: RENK.krem, width: 520 }}
              />
            </div>
            <AltinCizgi f={f} gecikme={ACIL + 70} genislik={160} style={{ marginTop: 26 }} />
            <Belir f={f} gecikme={ACIL + 80}>
              <p style={{ marginTop: 28, fontFamily: FONT.sans, fontWeight: 300, fontSize: 30, lineHeight: 1.5, color: RENK.krem, width: 720 }}>
                Dört başkent arasında tarifeli ve VIP charter uçuşlar; Business kabinde gurme ikram.
              </p>
            </Belir>
            <div style={{ display: "flex", gap: 18, marginTop: 34 }}>
              {[
                ["486", "toplam koltuk"],
                ["6.300 km", "menzil"],
                ["%99,4", "zamanında kalkış"],
              ].map(([d, a], i) => (
                <Belir key={a} f={f} gecikme={ACIL + 100 + i * 10} kayma={16}>
                  <CamKart style={{ padding: "18px 26px", borderRadius: 20, background: "linear-gradient(145deg, rgba(4,14,25,0.6), rgba(4,14,25,0.35))" }}>
                    <div style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 44, color: RENK.altinAcik, lineHeight: 1 }}>{d}</div>
                    <div style={{ marginTop: 6, fontFamily: FONT.sans, fontWeight: 500, fontSize: 18, letterSpacing: "0.08em", color: RENK.soluk }}>{a}</div>
                  </CamKart>
                </Belir>
              ))}
            </div>
          </>
        ) : null}
      </div>
      <Vinyet guc={0.45} />
    </AbsoluteFill>
  );
};
