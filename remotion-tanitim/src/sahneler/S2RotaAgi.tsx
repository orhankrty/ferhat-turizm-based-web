import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { evolvePath, getLength, getPointAtLength, getTangentAtLength } from "@remotion/paths";
import { Belir, CamKart, GeceZemin, iz, Kelimeler, UstBaslik, useSahne, Vinyet } from "../bilesenler/ortak";
import { FONT, RENK } from "../tema";

// 0:06–0:15 · Stilize bölge haritası, dört başkent ve karşılıklı rota ağı.
// Basit eşdikdörtgen izdüşüm (boylam/enlem → piksel)
const px = (lon: number, lat: number): [number, number] => [200 + (lon - 26) * 44.7, 60 + (45 - lat) * 37];
const poligon = (n: number[][]) => "M" + n.map(([lo, la]) => px(lo, la).map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
const cizgi = (n: number[][]) => "M" + n.map(([lo, la]) => px(lo, la).map((v) => v.toFixed(1)).join(" ")).join(" L");

const DENIZLER = [
  // Doğu Akdeniz + Ege
  [[14, 30], [14, 42], [26, 40.6], [26.8, 39.5], [26.5, 38.5], [27.2, 37.5], [28, 36.7], [30, 36.2], [32, 36.1], [34, 36.5], [36, 36.8], [35.9, 35.5], [35.6, 34.5], [35.1, 33.1], [34.6, 32.0], [34.2, 31.3], [32.5, 31.1], [31, 31.6], [30, 31.3], [29, 30.9], [27, 31.3], [25, 31.7], [20, 32]],
  // Karadeniz
  [[28, 41.6], [29, 41.2], [31, 41.1], [33, 42], [35, 42.1], [36.5, 41.3], [38, 41], [40, 41], [41.5, 41.5], [41.8, 42.5], [40, 43.5], [38, 44.4], [37, 45], [36.5, 45.4], [35, 45], [33.5, 44.5], [32, 45.5], [31, 46.6], [30, 45.8], [29.6, 45], [28.6, 44], [28, 43]],
  // Hazar Denizi
  [[49, 46.5], [51, 47], [53, 46.8], [53.2, 45.3], [51.3, 44.5], [50.3, 44.4], [51.3, 43.2], [52.6, 42.3], [52.8, 41.2], [53, 40], [53.8, 39], [53.9, 37.4], [52, 36.8], [50.4, 37.1], [49.2, 37.6], [48.9, 38.5], [49.1, 39.4], [49.4, 40.2], [50.3, 40.3], [49.6, 40.6], [48.6, 41.8], [47.6, 43], [47.4, 44], [46.8, 44.7], [47.6, 45.6], [48.6, 46.3]],
  // Kızıldeniz + Süveyş ve Akabe körfezleri
  [[32.5, 29.9], [33.2, 28.6], [33.9, 27.6], [35.5, 24], [36.9, 22], [37.4, 20], [38.6, 18], [40, 15.5], [43.3, 12.6], [43.5, 12.0], [42.8, 15], [42.6, 16.5], [41, 19], [39.1, 21.5], [38.4, 23.7], [36.6, 26], [35.2, 28.0], [34.95, 29.5], [34.4, 28.0], [33.7, 27.9], [32.8, 29.6]],
  // Basra Körfezi + Umman Denizi
  [[48.0, 30.0], [49.5, 30.0], [50.3, 29.2], [50.9, 28.8], [51.5, 27.9], [53, 26.9], [54.8, 26.5], [56.3, 27.2], [57.3, 25.8], [58.8, 25.5], [61.5, 25.2], [70, 25], [70, 5], [43.5, 5], [43.5, 12.7], [45, 13], [48, 14], [50, 15], [52.2, 16], [54, 17], [55.4, 17.8], [56.8, 18.7], [57.8, 19.8], [58.8, 21], [59.8, 22.5], [58.8, 23.6], [57, 23.9], [56.4, 24.9], [56.3, 26.2], [55.5, 25.6], [55.0, 25.0], [54.3, 24.3], [53, 24.1], [51.6, 24.2], [51.3, 25.6], [51.2, 26.1], [50.8, 25.5], [50.7, 24.8], [50.2, 25.8], [50.1, 26.6], [49.6, 27.0], [48.8, 27.7], [48.4, 28.5]],
];
const NIL = [[31.0, 31.5], [31.2, 30.0], [31.0, 28.5], [30.8, 27.2], [31.9, 26.2], [32.7, 25.7], [32.9, 24.1], [32.6, 22.5], [31.5, 21.5], [30.5, 19]];
const ULKELER: [string, number, number][] = [
  ["TÜRKİYE", 33, 39.2],
  ["İRAN", 55.5, 32.5],
  ["MISIR", 28.6, 26.6],
  ["SUUDİ ARABİSTAN", 44.4, 21.6],
  ["IRAK", 43.6, 33.2],
];

const SEHIRLER = {
  baku: { ad: "Bakü", kod: "GYD", p: px(49.87, 40.41), yon: [1, -1] },
  dubai: { ad: "Dubai", kod: "DXB", p: px(55.27, 25.2), yon: [1, 1] },
  riyad: { ad: "Riyad", kod: "RUH", p: px(46.68, 24.71), yon: [-1, 1] },
  kahire: { ad: "Kahire", kod: "CAI", p: px(31.24, 30.04), yon: [-1, 1] },
};
type Kod = keyof typeof SEHIRLER;

const yay = (a: Kod, b: Kod, bukum: number) => {
  const [x1, y1] = SEHIRLER[a].p;
  const [x2, y2] = SEHIRLER[b].p;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  const cx = mx + (-dy / d) * d * bukum, cy = my + (dx / d) * d * bukum;
  return `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
};
const ROTALAR = [
  { kod: "FT-101", a: "baku" as Kod, b: "dubai" as Kod, d: yay("baku", "dubai", 0.14), bas: 70 },
  { kod: "FT-204", a: "dubai" as Kod, b: "riyad" as Kod, d: yay("dubai", "riyad", 0.22), bas: 175 },
  { kod: "FT-308", a: "riyad" as Kod, b: "kahire" as Kod, d: yay("riyad", "kahire", 0.16), bas: 280 },
  { kod: "FT-412", a: "kahire" as Kod, b: "baku" as Kod, d: yay("kahire", "baku", 0.13), bas: 385 },
];
const UCUS = 150;

const Ucak: React.FC<{ x: number; y: number; aci: number; opaklik: number }> = ({ x, y, aci, opaklik }) => (
  <g transform={`translate(${x} ${y}) rotate(${aci})`} opacity={opaklik}>
    <circle r={26} fill="rgba(253,230,138,0.16)" />
    <path
      d="M15 0 L4 -2.2 L-3 -13 L-7 -13 L-3 -2.2 L-10 -1.8 L-13 -6 L-15.5 -6 L-14 0 L-15.5 6 L-13 6 L-10 1.8 L-3 2.2 L-7 13 L-3 13 L4 2.2 Z"
      fill={RENK.krem}
      stroke={RENK.altin}
      strokeWidth={0.8}
    />
  </g>
);

export const S2RotaAgi: React.FC = () => {
  const { f, L } = useSahne(1);
  const kamera = iz(f, [-30, L + 30], [0, 1], Easing.linear);
  return (
    <GeceZemin>
      <AbsoluteFill
        style={{
          scale: String(1.02 + 0.07 * kamera),
          translate: `${-40 * kamera}px ${-10 * kamera}px`,
        }}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <pattern id="izgara" width={48} height={48} patternUnits="userSpaceOnUse">
              <circle cx={24} cy={24} r={1.6} fill="rgba(253,230,138,0.13)" />
            </pattern>
            <linearGradient id="rotaAltin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={RENK.altinAcik} />
              <stop offset="100%" stopColor={RENK.altin} />
            </linearGradient>
            <radialGradient id="kara" cx="55%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#173b5e" />
              <stop offset="100%" stopColor="#0d2742" />
            </radialGradient>
          </defs>
          {/* Kara + deniz */}
          <rect width={1920} height={1080} fill="url(#kara)" opacity={iz(f, [-20, 40], [0, 1])} />
          <rect width={1920} height={1080} fill="url(#izgara)" />
          {DENIZLER.map((d, i) => (
            <path key={i} d={poligon(d)} fill="#061727" stroke="rgba(253,230,138,0.28)" strokeWidth={1.6} strokeLinejoin="round" />
          ))}
          <path d={cizgi(NIL)} fill="none" stroke="rgba(120,170,220,0.45)" strokeWidth={2.4} strokeLinecap="round" />
          {ULKELER.map(([ad, lo, la]) => {
            const [x, y] = px(lo, la);
            return (
              <text key={ad} x={x} y={y} textAnchor="middle" fill="rgba(248,244,234,0.2)" fontFamily={FONT.sans} fontWeight={600} fontSize={17} letterSpacing={7}>
                {ad}
              </text>
            );
          })}

          {/* Rotalar */}
          {ROTALAR.map((r) => {
            const t = iz(f, [r.bas, r.bas + UCUS], [0, 1], Easing.bezier(0.45, 0, 0.25, 1));
            const ev = evolvePath(t, r.d);
            const uz = getLength(r.d);
            const nokta = getPointAtLength(r.d, Math.max(0.01, t * uz)) ?? { x: 0, y: 0 };
            const tan = getTangentAtLength(r.d, Math.max(0.01, t * uz)) ?? { x: 1, y: 0 };
            const aci = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
            // Çizim bittikten sonra rota üzerinde akan ışık
            const akis = ((f - r.bas - UCUS) / 160) % 1;
            return (
              <g key={r.kod}>
                <path d={r.d} fill="none" stroke="rgba(212,175,55,0.16)" strokeWidth={10} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
                <path d={r.d} fill="none" stroke="url(#rotaAltin)" strokeWidth={3} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
                {f > r.bas + UCUS ? (
                  <path
                    d={r.d}
                    fill="none"
                    stroke="rgba(255,246,214,0.9)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeDasharray={`60 ${uz}`}
                    strokeDashoffset={-akis * (uz + 60) + 60}
                    opacity={iz(f, [r.bas + UCUS, r.bas + UCUS + 30], [0, 0.85])}
                  />
                ) : null}
                <Ucak x={nokta.x} y={nokta.y} aci={aci} opaklik={iz(f, [r.bas - 10, r.bas + 12, r.bas + UCUS - 8, r.bas + UCUS + 18], [0, 1, 1, 0], Easing.linear)} />
              </g>
            );
          })}

          {/* Şehir noktaları */}
          {(Object.keys(SEHIRLER) as Kod[]).map((k, i) => {
            const s = SEHIRLER[k];
            const g = f - 10 - i * 14;
            const nabiz = ((f + i * 30) % 110) / 110;
            const [x, y] = s.p;
            const lx = x + s.yon[0] * 26, ly = y + s.yon[1] * 30;
            return (
              <g key={k} opacity={iz(g, [0, 30], [0, 1])}>
                <circle cx={x} cy={y} r={14 + nabiz * 42} fill="none" stroke={RENK.altinAcik} strokeWidth={2} opacity={(1 - nabiz) * 0.55} />
                <circle cx={x} cy={y} r={iz(g, [0, 40], [0, 15])} fill="rgba(212,175,55,0.3)" />
                <circle cx={x} cy={y} r={iz(g, [0, 40], [0, 7.5])} fill={RENK.altinAcik} />
                <text x={lx} y={ly} textAnchor={s.yon[0] > 0 ? "start" : "end"} fill={RENK.krem} fontFamily={FONT.serif} fontWeight={600} fontSize={44}>
                  {s.ad}
                </text>
                <text x={lx} y={ly + 30 * (s.yon[1] > 0 ? 1 : 1)} textAnchor={s.yon[0] > 0 ? "start" : "end"} fill={RENK.altinAcik} fontFamily={FONT.sans} fontWeight={600} fontSize={17} letterSpacing={5}>
                  {s.kod}
                </text>
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
      <Vinyet guc={0.7} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 42% 44% at 15% 22%, rgba(4,14,25,0.9) 0%, rgba(4,14,25,0.55) 55%, transparent 100%)" }} />

      {/* Sol başlık bloğu */}
      <div style={{ position: "absolute", left: 120, top: 150, width: 640 }}>
        <UstBaslik f={f} gecikme={8}>Rota ağı</UstBaslik>
        <Kelimeler
          metin="Dört başkent, tek bir ağ."
          f={f}
          gecikme={24}
          style={{ marginTop: 26, fontFamily: FONT.serif, fontWeight: 600, fontSize: 86, lineHeight: 1.04, color: RENK.krem }}
        />
        <Belir f={f} gecikme={70}>
          <p style={{ marginTop: 26, fontFamily: FONT.sans, fontWeight: 300, fontSize: 27, lineHeight: 1.55, color: RENK.soluk }}>
            Bakü, Dubai, Riyad ve Kahire arasında karşılıklı tarifeli uçuşlar ve kara seferleri.
          </p>
        </Belir>
      </div>

      {/* Sol alt rota kartı */}
      <div style={{ position: "absolute", left: 120, bottom: 90 }}>
        <Belir f={f} gecikme={60} kayma={30}>
          <CamKart style={{ padding: "28px 34px", width: 470 }}>
            <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 16, letterSpacing: "0.32em", color: RENK.altinAcik }}>KARŞILIKLI SEFERLER</div>
            {ROTALAR.map((r) => (
              <div
                key={r.kod}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  marginTop: 16,
                  fontFamily: FONT.sans,
                  fontSize: 24,
                  color: RENK.krem,
                  opacity: iz(f, [r.bas, r.bas + 30], [0.25, 1]),
                }}
              >
                <span style={{ fontWeight: 700, color: RENK.altin, width: 98, fontVariantNumeric: "lining-nums tabular-nums" }}>{r.kod}</span>
                <span style={{ fontWeight: 500 }}>
                  {SEHIRLER[r.a].kod} <span style={{ color: RENK.altinAcik }}>→</span> {SEHIRLER[r.b].kod}
                </span>
                <span
                  style={{
                    marginLeft: "auto",
                    width: 70,
                    height: 3,
                    borderRadius: 3,
                    background: "rgba(255,255,255,0.12)",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      height: "100%",
                      width: `${iz(f, [r.bas, r.bas + UCUS], [0, 100], Easing.linear)}%`,
                      background: RENK.altin,
                    }}
                  />
                </span>
              </div>
            ))}
          </CamKart>
        </Belir>
      </div>
    </GeceZemin>
  );
};
