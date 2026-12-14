import React from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { gorsel, iz, Kelimeler, UstBaslik, useSahne, Vinyet } from "../bilesenler/ortak";
import { FONT, RENK } from "../tema";

// 0:42–0:48 · Deneyim: kabin, CIP salonu ve çöl safarisi; yatay kayan film şeridi.
const KARTLAR = [
  { gorsel: "ft-kabin-hava.jpg", ust: "GÖKYÜZÜNDE", ad: "Business kabin & gurme ikram" },
  { gorsel: "ft-sube-vip-lounge.jpg", ust: "HAVALİMANINDA", ad: "VIP CIP salonları" },
  { gorsel: "ft-col-safari.jpg", ust: "VARIŞTA", ad: "Çöl safarisi & özel turlar" },
];
const KART_G = 1060;
const KART_Y = 600;
const ARALIK = 70;

export const S6Deneyim: React.FC = () => {
  const { f, L } = useSahne(5);
  // Şerit her kartın önünde sakince durur, aralarda yumuşak (smoothstep) bir kaymayla
  // bir sonrakine geçer; altta çok yavaş sabit bir sürüklenme hiç donmamasını sağlar.
  const t = iz(f, [-22, L + 22], [0, 1], Easing.linear);
  const gec = (a: number, b: number) => {
    const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  const odakIndeks = -0.08 + 0.16 * t + 0.92 * gec(0.2, 0.46) + 0.92 * gec(0.54, 0.8);
  const kayma = 960 - KART_G / 2 - odakIndeks * (KART_G + ARALIK);
  return (
    <AbsoluteFill style={{ background: RENK.gece }}>
      {/* Bulanık, koyu arka plan: aktif kartın rengini taşır */}
      {KARTLAR.map((k, i) => (
        <AbsoluteFill key={k.gorsel} style={{ opacity: Math.max(0, 1 - Math.abs(odakIndeks - i)) * 0.5 }}>
          <Img src={gorsel(k.gorsel)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) saturate(1.1)", scale: "1.2" }} />
        </AbsoluteFill>
      ))}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,14,25,0.75), rgba(4,14,25,0.55) 50%, rgba(4,14,25,0.85))" }} />

      <div style={{ position: "absolute", left: 0, right: 0, top: 60, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <UstBaslik f={f} gecikme={6} ortali>
          Ferhat Turizm deneyimi
        </UstBaslik>
        <Kelimeler
          metin="Kalkıştan varışa kusursuz."
          f={f}
          gecikme={18}
          style={{ marginTop: 18, justifyContent: "center", fontFamily: FONT.serif, fontWeight: 600, fontSize: 70, color: RENK.krem }}
        />
      </div>

      {/* Film şeridi */}
      {KARTLAR.map((k, i) => {
        const x = kayma + i * (KART_G + ARALIK);
        const uzaklik = Math.abs(odakIndeks - i);
        const odak = Math.max(0, 1 - uzaklik);
        return (
          <div
            key={k.gorsel}
            style={{
              position: "absolute",
              left: 0,
              top: 300,
              translate: `${x}px 0`,
              width: KART_G,
              height: KART_Y,
              borderRadius: 30,
              overflow: "hidden",
              scale: String(0.9 + 0.1 * odak),
              opacity: 0.45 + 0.55 * odak,
              boxShadow: `0 40px 90px rgba(0,0,0,${0.3 + 0.3 * odak})`,
              border: `1px solid rgba(253,230,138,${0.1 + 0.35 * odak})`,
            }}
          >
            <Img
              src={gorsel(k.gorsel)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                scale: String(1.08 - 0.05 * odak),
                translate: `${(odakIndeks - i) * 60}px 0`,
              }}
            />
            <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,14,25,0.88) 0%, transparent 48%)" }} />
            <div style={{ position: "absolute", left: 46, bottom: 40, opacity: odak, translate: `0 ${(1 - odak) * 20}px` }}>
              <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 17, letterSpacing: "0.3em", color: RENK.altinAcik }}>{k.ust}</div>
              <div style={{ marginTop: 8, fontFamily: FONT.serif, fontWeight: 600, fontSize: 56, color: RENK.krem }}>{k.ad}</div>
            </div>
          </div>
        );
      })}

      {/* Alt gösterge */}
      <div style={{ position: "absolute", bottom: 74, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 12 }}>
        {KARTLAR.map((k, i) => (
          <span
            key={k.gorsel}
            style={{
              width: 12 + 34 * Math.max(0, 1 - Math.abs(odakIndeks - i)),
              height: 6,
              borderRadius: 6,
              background: `rgba(212,175,55,${0.3 + 0.7 * Math.max(0, 1 - Math.abs(odakIndeks - i))})`,
            }}
          />
        ))}
      </div>
      <Vinyet guc={0.5} />
    </AbsoluteFill>
  );
};
