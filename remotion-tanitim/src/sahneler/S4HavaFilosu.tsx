import React from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { AltinCizgi, Belir, CamKart, gorsel, iz, KenBurns, Kelimeler, Sayac, UstBaslik, useSahne, Vinyet } from "../bilesenler/ortak";
import { FONT, RENK } from "../tema";

// 0:27–0:36 · Üç özel yolcu uçağı. Her uçak sırayla TAM EKRAN ve görselin tamamı
// görünecek şekilde (16:9 görsel = 16:9 kare, kırpma yok) tanıtılır; sonunda üçü
// küçük, tam görünen kartlarla yan yana özetlenir.
type Ucak = {
  model: string;
  ad: string;
  gorsel: string;
  koltuk: string;
  ayrinti: string;
  menzil: string;
  hiz: string;
  kart: "sol" | "sag";
};
const UCAKLAR: Ucak[] = [
  { model: "Airbus A320neo", ad: "Gökbörü", gorsel: "ft-ucak-ozel.jpg", koltuk: "180", ayrinti: "16 Business", menzil: "6.300 km", hiz: "833 km/s", kart: "sag" },
  { model: "Boeing 737-800", ad: "Nil Şahini", gorsel: "ft-boeing-nil-sahini.jpg", koltuk: "174", ayrinti: "12 Business", menzil: "5.400 km", hiz: "842 km/s", kart: "sol" },
  { model: "Embraer E195-E2", ad: "Körfez Yıldızı", gorsel: "ft-embraer-korfez.jpg", koltuk: "132", ayrinti: "Orta koltuk yok", menzil: "4.800 km", hiz: "833 km/s", kart: "sag" },
];
// Tasarım karesi (1/90 sn) cinsinden: her uçağın başlangıcı ve çapraz geçiş süresi
// Uçak değişimleri müziğin vuruşlarına (0,75 sn) denk gelir: çapraz geçişin ortası 2,25 / 4,5 / 6,75 sn
const BASLAR = [-22, 183, 385];
const OZET = 588;
const CAPRAZ = 40;
const yumusakAdim = (t: number) => t * t * (3 - 2 * t);

const UcakPlani: React.FC<{ u: Ucak; i: number; f: number }> = ({ u, i, f }) => {
  const bas = BASLAR[i];
  const son = i < 2 ? BASLAR[i + 1] : OZET;
  const yerel = f - bas;
  const sag = u.kart === "sag";
  return (
    <AbsoluteFill>
      {/* Görsel tam kare; çok hafif yakınlaşma (%4) ile uçak hiçbir zaman kesilmez */}
      <KenBurns src={u.gorsel} f={yerel} L={son - bas + CAPRAZ} olcek={[1.012, 1.045]} x={sag ? [8, -8] : [-8, 8]} />
      <AbsoluteFill
        style={{
          background: sag
            ? "linear-gradient(0deg, rgba(4,14,25,0.78) 0%, rgba(4,14,25,0.15) 38%, transparent 55%), linear-gradient(270deg, rgba(4,14,25,0.55) 0%, transparent 45%)"
            : "linear-gradient(0deg, rgba(4,14,25,0.78) 0%, rgba(4,14,25,0.15) 38%, transparent 55%), linear-gradient(90deg, rgba(4,14,25,0.55) 0%, transparent 45%)",
        }}
      />
      <div style={{ position: "absolute", bottom: 112, [sag ? "right" : "left"]: 96 } as React.CSSProperties}>
        <Belir f={yerel} gecikme={i === 0 ? 30 : 18} kayma={20} sure={44}>
          <CamKart style={{ padding: "26px 34px", width: 500, background: "linear-gradient(145deg, rgba(4,14,25,0.62), rgba(4,14,25,0.4))" }}>
            <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 16, letterSpacing: "0.3em", color: RENK.altinAcik }}>
              {"UÇAK 0" + (i + 1) + " / 03 · " + u.model.toUpperCase()}
            </div>
            <div style={{ marginTop: 10, fontFamily: FONT.serif, fontWeight: 600, fontSize: 74, lineHeight: 1, color: RENK.krem }}>{u.ad}</div>
            <AltinCizgi f={yerel} gecikme={(i === 0 ? 30 : 18) + 20} sure={44} genislik={110} style={{ marginTop: 18 }} />
            <div style={{ display: "flex", gap: 30, marginTop: 18 }}>
              {[
                [u.koltuk, "koltuk"],
                [u.menzil, "menzil"],
                [u.hiz, "seyir"],
              ].map(([d, a]) => (
                <div key={a}>
                  <div style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 34, lineHeight: 1, color: RENK.altinAcik }}>{d}</div>
                  <div style={{ marginTop: 6, fontFamily: FONT.sans, fontWeight: 500, fontSize: 16, letterSpacing: "0.1em", color: RENK.soluk }}>{a}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, fontFamily: FONT.sans, fontWeight: 400, fontSize: 19, color: RENK.soluk }}>{u.ayrinti}</div>
          </CamKart>
        </Belir>
      </div>
    </AbsoluteFill>
  );
};

export const S4HavaFilosu: React.FC = () => {
  const { f } = useSahne(3);
  const ozet = yumusakAdim(iz(f, [OZET, OZET + CAPRAZ + 10], [0, 1], Easing.linear));
  return (
    <AbsoluteFill style={{ background: RENK.gece }}>
      {UCAKLAR.map((u, i) => {
        // Giriş: önceki uçağın üzerine yumuşak çapraz geçiş (ilki sahne geçişiyle gelir)
        const giris = i === 0 ? 1 : yumusakAdim(iz(f, [BASLAR[i], BASLAR[i] + CAPRAZ], [0, 1], Easing.linear));
        if (f < BASLAR[i] - 2) return null;
        return (
          <AbsoluteFill key={u.ad} style={{ opacity: giris, scale: String(1.025 - 0.025 * giris) }}>
            <UcakPlani u={u} i={i} f={f} />
          </AbsoluteFill>
        );
      })}

      {/* Sol üst bölüm başlığı */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,14,25,0.6) 0%, transparent 22%)" }} />
      <div style={{ position: "absolute", left: 110, top: 80, opacity: 1 - ozet }}>
        <UstBaslik f={f} gecikme={10}>Hava filosu</UstBaslik>
      </div>

      {/* Özet: üç uçak tam görünen kartlarla yan yana */}
      {f > OZET - 4 ? (
        <AbsoluteFill style={{ opacity: ozet }}>
          <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 80% at 50% 40%, ${RENK.lacivertOrta} 0%, ${RENK.lacivertKoyu} 65%, ${RENK.gece} 100%)` }} />
          <div style={{ position: "absolute", top: 130, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 34 }}>
            <Sayac
              f={f}
              gecikme={OZET + 14}
              sure={60}
              hedef={3}
              style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 150, lineHeight: 1, color: RENK.altinAcik }}
            />
            <Kelimeler
              metin="özel yolcu uçağı"
              f={f}
              gecikme={OZET + 20}
              style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 84, color: RENK.krem }}
            />
          </div>
          <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40 }}>
            {UCAKLAR.map((u, i) => (
              <Belir key={u.ad} f={f} gecikme={OZET + 26 + i * 10} kayma={26} sure={40}>
                <div style={{ width: 520 }}>
                  <div
                    style={{
                      width: 520,
                      height: 292,
                      borderRadius: 22,
                      overflow: "hidden",
                      border: "1px solid rgba(253,230,138,0.3)",
                      boxShadow: "0 30px 70px rgba(0,0,0,0.45)",
                    }}
                  >
                    <Img src={gorsel(u.gorsel)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                  <div style={{ marginTop: 22, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 44, color: RENK.krem }}>{u.ad}</span>
                    <span style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 18, color: RENK.soluk }}>{`${u.koltuk} koltuk`}</span>
                  </div>
                  <div style={{ marginTop: 4, fontFamily: FONT.sans, fontWeight: 600, fontSize: 15, letterSpacing: "0.26em", color: RENK.altinAcik }}>
                    {u.model.toUpperCase()}
                  </div>
                </div>
              </Belir>
            ))}
          </div>
          <div style={{ position: "absolute", bottom: 118, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <Belir f={f} gecikme={OZET + 60}>
              <div style={{ fontFamily: FONT.sans, fontWeight: 300, fontSize: 27, color: RENK.soluk }}>
                Toplam 486 koltuk · tarifeli ve VIP charter uçuşlar · %99,4 zamanında kalkış
              </div>
            </Belir>
          </div>
        </AbsoluteFill>
      ) : null}
      <Vinyet guc={0.42} />
    </AbsoluteFill>
  );
};
