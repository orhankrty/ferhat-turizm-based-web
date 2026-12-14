import React from "react";
import { AbsoluteFill, Easing, Img, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { AltinCizgi, Belir, CamKart, gorsel, iz, KenBurns, Kelimeler, UstBaslik, Vinyet } from "../bilesenler/ortak";
import { perde, suzul } from "../bilesenler/gecisler";
import { FONT, RENK } from "../tema";
import { cikis, FPS, giris, OLCU, tasarim } from "../zamanlama";

// 0:15–0:27 · Dört başkent, her biri tam bir ölçü (3 sn).
const SEHIRLER = [
  {
    ad: "Bakü",
    ulke: "Azerbaycan",
    kod: "GYD",
    bayrak: "bayrak-azerbaycan.svg",
    gorsel: "ft-baku-ozel.jpg",
    soz: "Hazar'ın incisi, Alev Kuleleri'nin şehri.",
    duraklar: ["İçerişehir", "Alev Kuleleri", "Hazar Bulvarı"],
    koord: "40.41° K · 49.87° D",
    sube: "Nizami Küçesi No: 44",
    kb: { x: [18, -18] as [number, number], olcek: [1.02, 1.08] as [number, number] },
  },
  {
    ad: "Dubai",
    ulke: "Birleşik Arap Emirlikleri",
    kod: "DXB",
    bayrak: "bayrak-bae.svg",
    gorsel: "ft-dubai-ozel.jpg",
    soz: "Çölün ortasında geleceğin silueti.",
    duraklar: ["Burj Khalifa", "Dubai Marina", "Çöl Safarisi"],
    koord: "25.20° K · 55.27° D",
    sube: "Sheikh Zayed Rd. Tower 3",
    kb: { x: [-18, 18] as [number, number], olcek: [1.08, 1.02] as [number, number] },
  },
  {
    ad: "Riyad",
    ulke: "Suudi Arabistan",
    kod: "RUH",
    bayrak: "bayrak-suudi.svg",
    gorsel: "ft-riyad-ozel.jpg",
    soz: "Necd'in kalbinde tarih ve modernlik.",
    duraklar: ["Diriyah", "Masmak Kalesi", "Kingdom Centre"],
    koord: "24.71° K · 46.68° D",
    sube: "King Fahd Rd. Al Olaya",
    kb: { x: [18, -14] as [number, number], olcek: [1.02, 1.08] as [number, number] },
  },
  {
    ad: "Kahire",
    ulke: "Mısır",
    kod: "CAI",
    bayrak: "bayrak-misir.svg",
    gorsel: "ft-kahire-ozel.jpg",
    soz: "Nil kıyısında yedi bin yıllık miras.",
    duraklar: ["Gize Piramitleri", "Nil", "Han el-Halili"],
    koord: "30.04° K · 31.24° D",
    sube: "Tahrir Meydanı, Nil Kulesi",
    kb: { x: [-14, 18] as [number, number], olcek: [1.08, 1.02] as [number, number] },
  },
];

// İç geçiş 0,6 sn (çift kare sayısı)
const IC_GECIS = Math.round((0.6 * FPS) / 2) * 2;
const icGiris = (k: number) => (k === 0 ? giris(2) : IC_GECIS / 2);
const icCikis = (k: number) => (k === 3 ? cikis(2) : IC_GECIS / 2);

const Sehir: React.FC<{ k: number }> = ({ k }) => {
  const s = SEHIRLER[k];
  const f = tasarim(useCurrentFrame() - icGiris(k));
  const L = tasarim(OLCU);
  return (
    <AbsoluteFill style={{ background: RENK.gece }}>
      <KenBurns src={s.gorsel} f={f} L={L} olcek={s.kb.olcek} x={s.kb.x} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(4,14,25,0.92) 0%, rgba(4,14,25,0.72) 30%, rgba(4,14,25,0.12) 62%, rgba(4,14,25,0) 100%), linear-gradient(0deg, rgba(4,14,25,0.7) 0%, transparent 35%)",
        }}
      />
      <Vinyet guc={0.5} />

      <div style={{ position: "absolute", left: 130, top: 250, width: 820 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Belir f={f} gecikme={0} sure={30} kayma={10}>
            <Img
              src={gorsel(s.bayrak)}
              style={{ width: 66, height: 44, borderRadius: 6, boxShadow: "0 6px 18px rgba(0,0,0,0.4)", display: "block" }}
            />
          </Belir>
          <UstBaslik f={f} gecikme={4} boyut={20}>
            {`${s.ulke} · ${s.kod}`}
          </UstBaslik>
        </div>
        <Kelimeler
          metin={s.ad}
          f={f}
          gecikme={8}
          style={{
            marginTop: 18,
            fontFamily: FONT.serif,
            fontWeight: 600,
            fontSize: 190,
            lineHeight: 1,
            color: RENK.krem,
            textShadow: "0 16px 50px rgba(0,0,0,0.45)",
          }}
        />
        <AltinCizgi f={f} gecikme={26} sure={50} genislik={140} style={{ marginTop: 22 }} />
        <Belir f={f} gecikme={30}>
          <div style={{ marginTop: 26, fontFamily: FONT.serif, fontStyle: "italic", fontWeight: 500, fontSize: 46, color: RENK.krem }}>{s.soz}</div>
        </Belir>
        <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
          {s.duraklar.map((d, i) => (
            <Belir key={d} f={f} gecikme={48 + i * 8} sure={30} kayma={14}>
              <span
                style={{
                  display: "inline-block",
                  padding: "11px 22px",
                  borderRadius: 40,
                  border: "1px solid rgba(253,230,138,0.35)",
                  background: "rgba(4,14,25,0.45)",
                  fontFamily: FONT.sans,
                  fontWeight: 500,
                  fontSize: 22,
                  color: RENK.krem,
                }}
              >
                {d}
              </span>
            </Belir>
          ))}
        </div>
      </div>

      {/* Sağ alt bilgi kartı */}
      <div style={{ position: "absolute", right: 110, bottom: 100 }}>
        <Belir f={f} gecikme={40} kayma={26}>
          <CamKart style={{ padding: "24px 30px", minWidth: 420, background: "linear-gradient(145deg, rgba(4,14,25,0.62), rgba(4,14,25,0.42))" }}>
            <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 15, letterSpacing: "0.32em", color: RENK.altinAcik }}>FERHAT TURİZM ŞUBESİ</div>
            <div style={{ marginTop: 10, fontFamily: FONT.sans, fontWeight: 500, fontSize: 26, color: RENK.krem }}>{s.sube}</div>
            <div style={{ marginTop: 8, fontFamily: FONT.sans, fontWeight: 400, fontSize: 20, color: RENK.soluk, fontVariantNumeric: "lining-nums tabular-nums" }}>{s.koord}</div>
          </CamKart>
        </Belir>
      </div>

      {/* Sağ üst sayaç: 01 / 04 */}
      <div style={{ position: "absolute", right: 110, top: 96, display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 40, color: RENK.krem, fontVariantNumeric: "lining-nums tabular-nums" }}>0{k + 1}</span>
        <div style={{ display: "flex", gap: 8 }}>
          {SEHIRLER.map((_, i) => (
            <span key={i} style={{ width: 46, height: 3, borderRadius: 3, background: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
              <span
                style={{
                  display: "block",
                  height: "100%",
                  background: RENK.altin,
                  width: `${i < k ? 100 : i > k ? 0 : iz(f, [0, L], [0, 100], Easing.linear)}%`,
                }}
              />
            </span>
          ))}
        </div>
        <span style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 20, color: RENK.soluk }}>04</span>
      </div>
    </AbsoluteFill>
  );
};

const ZAMANLAMA = linearTiming({ durationInFrames: IC_GECIS });
export const S3Baskentler: React.FC = () => (
  <TransitionSeries>
    {SEHIRLER.map((s, k) => (
      <React.Fragment key={s.ad}>
        {k > 0 ? (
          <TransitionSeries.Transition presentation={k === 2 ? perde("sag") : suzul("sag")} timing={ZAMANLAMA} />
        ) : null}
        <TransitionSeries.Sequence durationInFrames={OLCU + icGiris(k) + icCikis(k)}>
          <Sehir k={k} />
        </TransitionSeries.Sequence>
      </React.Fragment>
    ))}
  </TransitionSeries>
);
