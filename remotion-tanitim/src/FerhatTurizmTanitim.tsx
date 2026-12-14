import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { Amblem, GenelStil, iz } from "./bilesenler/ortak";
import { perde, suzul, yumusak } from "./bilesenler/gecisler";
import { S1Acilis } from "./sahneler/S1Acilis";
import { S2RotaAgi } from "./sahneler/S2RotaAgi";
import { S3Baskentler } from "./sahneler/S3Baskentler";
import { S4HavaFilosu } from "./sahneler/S4HavaFilosu";
import { S5KaraFilosu } from "./sahneler/S5KaraFilosu";
import { S6Deneyim } from "./sahneler/S6Deneyim";
import { S7Rakamlar } from "./sahneler/S7Rakamlar";
import { S8Final } from "./sahneler/S8Final";
import { FONT, RENK } from "./tema";
import { BOLUMLER, FPS, GECISLER, KESIMLER, sahneSuresi, TOPLAM } from "./zamanlama";

const SAHNELER = [S1Acilis, S2RotaAgi, S3Baskentler, S4HavaFilosu, S5KaraFilosu, S6Deneyim, S7Rakamlar, S8Final];
// Kesim i → i+1 arasındaki geçiş biçimi
const GECIS_BICIMLERI = [yumusak(), perde("sag"), yumusak(), suzul("sag"), yumusak(), perde("sag"), yumusak()];

// Alt bölüm göstergesi: hangi bölümde olunduğunu ve filmin ilerleyişini gösterir
const BolumGostergesi: React.FC = () => {
  const kare = useCurrentFrame();
  let i = 0;
  while (i < KESIMLER.length && kare >= KESIMLER[i]) i++;
  const gorunur = iz(kare, [KESIMLER[0] + 0.35 * FPS, KESIMLER[0] + 0.9 * FPS, KESIMLER[6] - 0.45 * FPS, KESIMLER[6]], [0, 1, 1, 0], Easing.linear);
  const bolumBas = i === 0 ? 0 : KESIMLER[i - 1];
  const metinGiris = iz(kare - bolumBas, [0, 0.35 * FPS], [0, 1]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: gorunur }}>
      <div style={{ position: "absolute", right: 60, bottom: 44, display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 15, letterSpacing: "0.3em", color: "rgba(248,244,234,0.75)", opacity: metinGiris, translate: `0 ${(1 - metinGiris) * 8}px` }}>
          {`${BOLUMLER[i].no} · ${BOLUMLER[i].ad.toLocaleUpperCase("tr-TR")}`}
        </span>
        <span style={{ width: 120, height: 2, borderRadius: 2, background: "rgba(255,255,255,0.18)", overflow: "hidden" }}>
          <span style={{ display: "block", height: "100%", width: `${(kare / TOPLAM) * 100}%`, background: RENK.altin }} />
        </span>
        <Amblem boyut={30} style={{ opacity: 0.85 }} />
      </div>
    </AbsoluteFill>
  );
};

export const FerhatTurizmTanitim: React.FC = () => (
  <AbsoluteFill lang="tr" style={{ backgroundColor: RENK.gece }}>
    <GenelStil />
    {/* Özgün müzik: giriş/çıkış yumuşatması WAV içinde; burada yalnız güvenlik sönümü */}
    <Audio
      src={staticFile("muzik/ferhat-kurumsal.wav")}
      volume={(f) => interpolate(f, [TOPLAM - 0.35 * FPS, TOPLAM], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
    />
    <TransitionSeries>
      {SAHNELER.map((Sahne, i) => (
        <React.Fragment key={i}>
          {i > 0 ? (
            <TransitionSeries.Transition
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              presentation={GECIS_BICIMLERI[i - 1] as any}
              // Doğrusal zaman: hız eğrisi geçiş sunumunun içinde (tek yumuşatma)
              timing={linearTiming({ durationInFrames: GECISLER[i - 1] })}
            />
          ) : null}
          <TransitionSeries.Sequence durationInFrames={sahneSuresi(i)} name={`${BOLUMLER[i].no} ${BOLUMLER[i].ad}`}>
            <Sahne />
          </TransitionSeries.Sequence>
        </React.Fragment>
      ))}
    </TransitionSeries>
    <BolumGostergesi />
  </AbsoluteFill>
);
