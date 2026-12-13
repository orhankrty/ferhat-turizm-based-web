import React from "react";
import { Composition, Folder } from "remotion";
import { FerhatTurizmTanitim } from "./FerhatTurizmTanitim";
import { GenelStil } from "./bilesenler/ortak";
import { S1Acilis } from "./sahneler/S1Acilis";
import { S2RotaAgi } from "./sahneler/S2RotaAgi";
import { S3Baskentler } from "./sahneler/S3Baskentler";
import { S4HavaFilosu } from "./sahneler/S4HavaFilosu";
import { S5KaraFilosu } from "./sahneler/S5KaraFilosu";
import { S6Deneyim } from "./sahneler/S6Deneyim";
import { S7Rakamlar } from "./sahneler/S7Rakamlar";
import { S8Final } from "./sahneler/S8Final";
import { BOLUMLER, FPS, sahneSuresi, TOPLAM } from "./zamanlama";

// Sahneler Studio'da tek başına açıldığında da aynı genel stili alsın
const sar = (S: React.FC): React.FC => {
  const Sarili: React.FC = () => (
    <>
      <GenelStil />
      <S />
    </>
  );
  return Sarili;
};
const SAHNELER = [S1Acilis, S2RotaAgi, S3Baskentler, S4HavaFilosu, S5KaraFilosu, S6Deneyim, S7Rakamlar, S8Final].map(sar);
const ORTAK = { width: 1920, height: 1080, fps: FPS };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="FerhatTurizmTanitim" component={FerhatTurizmTanitim} durationInFrames={TOPLAM} {...ORTAK} />
    <Folder name="Sahneler">
      {SAHNELER.map((S, i) => (
        <Composition key={i} id={`Sahne${BOLUMLER[i].no}`} component={S} durationInFrames={sahneSuresi(i)} {...ORTAK} />
      ))}
    </Folder>
  </>
);
