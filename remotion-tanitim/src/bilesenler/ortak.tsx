import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { ALTIN_GRADYAN, FONT, RENK } from "../tema";
import { giris, tasarim, uzunluk } from "../zamanlama";

// Yumuşak "lüks" hız eğrileri
export const YUMUSAK = Easing.bezier(0.16, 1, 0.3, 1);
export const AKIS = Easing.bezier(0.65, 0, 0.35, 1);
export const SINEMA = Easing.bezier(0.33, 0, 0.15, 1);

// Sınırlı interpolate kısayolu
export const iz = (
  f: number,
  giris_: [number, number] | number[],
  cikis_: [number, number] | number[],
  easing: (t: number) => number = YUMUSAK,
) => interpolate(f, giris_, cikis_, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

// Sahne saati (tasarım karesi, 1/90 sn): f = 0 kesim anı, L = kesimden kesime uzunluk.
// Gerçek kare hızından bağımsızdır; 120 fps'te her kare daha ince bir adımdır.
export const useSahne = (i: number) => {
  const kare = useCurrentFrame();
  return { f: tasarim(kare - giris(i)), L: tasarim(uzunluk(i)) };
};

export const gorsel = (ad: string) => staticFile(`img/${ad}`);

// ---------------------------------------------------------------- KenBurns
export const KenBurns: React.FC<{
  src: string;
  f: number;
  L: number;
  olcek?: [number, number];
  x?: [number, number];
  y?: [number, number];
  konum?: string;
  style?: React.CSSProperties;
}> = ({ src, f, L, olcek = [1.0, 1.07], x = [0, 0], y = [0, 0], konum = "center", style }) => {
  // Geçişlerin tamamını kapsayacak kadar geniş aralık: hareket kesim boyunca hiç durmaz
  const t = iz(f, [-60, L + 60], [0, 1], Easing.linear);
  return (
    <AbsoluteFill style={{ overflow: "hidden", ...style }}>
      <Img
        src={gorsel(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: konum,
          scale: String(olcek[0] + (olcek[1] - olcek[0]) * t),
          translate: `${x[0] + (x[1] - x[0]) * t}px ${y[0] + (y[1] - y[0]) * t}px`,
          willChange: "transform",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Metin
export const UstBaslik: React.FC<{
  children: React.ReactNode;
  f: number;
  gecikme?: number;
  boyut?: number;
  ortali?: boolean;
  style?: React.CSSProperties;
}> = ({ children, f, gecikme = 0, boyut = 21, ortali = false, style }) => {
  const g = f - gecikme;
  const cizgi = (
    <span
      style={{
        display: "inline-block",
        height: 2,
        width: iz(g, [0, 40], [0, 54]),
        background: ALTIN_GRADYAN,
        borderRadius: 2,
      }}
    />
  );
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: ortali ? "center" : "flex-start",
        gap: 18,
        fontFamily: FONT.sans,
        fontWeight: 600,
        fontSize: boyut,
        letterSpacing: "0.38em",
        color: RENK.altinAcik,
        ...style,
      }}
    >
      {cizgi}
      <span style={{ opacity: iz(g, [6, 40], [0, 1]), translate: `0 ${iz(g, [6, 46], [14, 0])}px` }}>
        {typeof children === "string" ? children.toLocaleUpperCase("tr-TR") : children}
      </span>
      {ortali ? cizgi : null}
    </div>
  );
};

// Kelime kelime, maskeden yükselen başlık
export const Kelimeler: React.FC<{
  metin: string;
  f: number;
  gecikme?: number;
  aralik?: number;
  style?: React.CSSProperties;
}> = ({ metin, f, gecikme = 0, aralik = 5, style }) => (
  <div style={{ display: "flex", flexWrap: "wrap", columnGap: "0.26em", ...style }}>
    {metin.split(" ").map((k, i) => {
      const g = f - gecikme - i * aralik;
      return (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
          <span
            style={{
              display: "inline-block",
              translate: `0 ${iz(g, [0, 46], [108, 0])}%`,
              opacity: iz(g, [0, 26], [0, 1]),
            }}
          >
            {k}
          </span>
        </span>
      );
    })}
  </div>
);

export const Belir: React.FC<{
  f: number;
  gecikme?: number;
  sure?: number;
  kayma?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ f, gecikme = 0, sure = 40, kayma = 22, children, style }) => {
  const g = f - gecikme;
  return (
    <div style={{ opacity: iz(g, [0, sure], [0, 1]), translate: `0 ${iz(g, [0, sure + 10], [kayma, 0])}px`, ...style }}>
      {children}
    </div>
  );
};

export const AltinCizgi: React.FC<{
  f: number;
  gecikme?: number;
  sure?: number;
  genislik: number;
  merkez?: boolean;
  kalinlik?: number;
  style?: React.CSSProperties;
}> = ({ f, gecikme = 0, sure = 60, genislik, merkez = false, kalinlik = 2, style }) => (
  <div
    style={{
      width: genislik,
      height: kalinlik,
      borderRadius: kalinlik,
      background: merkez
        ? `linear-gradient(90deg, transparent, ${RENK.altin} 20%, ${RENK.altinAcik} 50%, ${RENK.altin} 80%, transparent)`
        : ALTIN_GRADYAN,
      scale: `${iz(f - gecikme, [0, sure], [0, 1], AKIS)} 1`,
      transformOrigin: merkez ? "center" : "left",
      ...style,
    }}
  />
);

// ---------------------------------------------------------------- Cam kart
export const CamKart: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      background: "linear-gradient(145deg, rgba(255,255,255,0.11), rgba(255,255,255,0.035))",
      border: "1px solid rgba(253, 230, 138, 0.22)",
      borderRadius: 26,
      boxShadow: "0 30px 70px rgba(2, 8, 16, 0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
      backdropFilter: "blur(18px)",
      ...style,
    }}
  >
    {children}
  </div>
);

// ---------------------------------------------------------------- Sayaç
export const Sayac: React.FC<{
  f: number;
  hedef: number;
  gecikme?: number;
  sure?: number;
  ondalik?: number;
  onEk?: string;
  sonEk?: string;
  style?: React.CSSProperties;
}> = ({ f, hedef, gecikme = 0, sure = 80, ondalik = 0, onEk = "", sonEk = "", style }) => {
  const v = iz(f - gecikme, [0, sure], [0, hedef], Easing.bezier(0.22, 1, 0.36, 1));
  const metin = v.toLocaleString("tr-TR", { minimumFractionDigits: ondalik, maximumFractionDigits: ondalik });
  return (
    <span style={{ fontVariantNumeric: "lining-nums tabular-nums", ...style }}>
      {onEk}
      {metin}
      {sonEk}
    </span>
  );
};

// ---------------------------------------------------------------- Atmosfer
export const Vinyet: React.FC<{ guc?: number }> = ({ guc = 0.62 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: `radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(2, 8, 16, ${guc}) 100%)`,
    }}
  />
);

export const Isik: React.FC<{ x: number; y: number; r: number; renk?: string; opaklik?: number }> = ({
  x,
  y,
  r,
  renk = "212, 175, 55",
  opaklik = 0.35,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background: `radial-gradient(circle, rgba(${renk}, ${opaklik}) 0%, rgba(${renk}, ${opaklik * 0.35}) 38%, transparent 70%)`,
      pointerEvents: "none",
    }}
  />
);

// Yavaş süzülen altın ışık zerrecikleri (deterministik)
export const Zerreler: React.FC<{ f: number; adet?: number; tohum?: string; opaklik?: number }> = ({
  f,
  adet = 26,
  tohum = "zerre",
  opaklik = 1,
}) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {new Array(adet).fill(0).map((_, i) => {
      const x0 = random(`${tohum}x${i}`) * 1920;
      const y0 = random(`${tohum}y${i}`) * 1080;
      const r = 3 + random(`${tohum}r${i}`) * 9;
      const hiz = 0.12 + random(`${tohum}h${i}`) * 0.3;
      const faz = random(`${tohum}f${i}`) * Math.PI * 2;
      const y = ((y0 - f * hiz) % 1180 + 1180) % 1180 - 50;
      const x = x0 + Math.sin(f / 140 + faz) * 26;
      const parilti = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f / 70 + faz));
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: r * 2,
            height: r * 2,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(253,230,138,${0.55 * parilti * opaklik}) 0%, rgba(212,175,55,0) 70%)`,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

// ---------------------------------------------------------------- Amblem (logo-ft.svg kanat amblemi)
export const Amblem: React.FC<{ boyut: number; style?: React.CSSProperties }> = ({ boyut, style }) => (
  <svg viewBox="0 0 46 42" width={boyut} height={(boyut * 42) / 46} style={style}>
    <defs>
      <linearGradient id="amblemAltin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fce08b" />
        <stop offset="50%" stopColor="#d4af37" />
        <stop offset="100%" stopColor="#9a6e14" />
      </linearGradient>
      <linearGradient id="amblemBeyaz" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
    </defs>
    <g transform="translate(1, 1)">
      <path d="M4 27 C10 16 22 7 36 4.5 C27 10 23 17 21 25 C15 27 9 27.5 4 27 Z" fill="url(#amblemAltin)" />
      <path d="M8 31 C15 23 23 18 33 16.5 C26 21 23 26 21 32 C16 33 12 33 8 31 Z" fill="url(#amblemBeyaz)" opacity="0.95" />
      <path d="M14 35 C20 30 26 27 33 26 C28 29.5 26 33.5 25 37 C20 37 17 36 14 35 Z" fill="url(#amblemAltin)" opacity="0.8" />
      <path d="M36 4.5 L37.5 1 L39 4.5 L42.5 6 L39 7.5 L37.5 11 L36 7.5 L32.5 6 Z" fill="url(#amblemAltin)" />
    </g>
  </svg>
);

// Türkçe büyük harf ve düz (lining) rakamlar için genel stil
export const GenelStil: React.FC = () => (
  <style>{`* { font-variant-numeric: lining-nums; -webkit-font-smoothing: antialiased; }`}</style>
);

// Koyu, derinlikli sahne zemini
export const GeceZemin: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 90% 80% at 50% 40%, ${RENK.lacivertOrta} 0%, ${RENK.lacivert} 38%, ${RENK.lacivertKoyu} 70%, ${RENK.gece} 100%)`,
    }}
  >
    {children}
  </AbsoluteFill>
);
