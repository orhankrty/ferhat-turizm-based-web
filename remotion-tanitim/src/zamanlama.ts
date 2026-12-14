// Film zaman tablosu: 120 fps, 7200 kare = 60,0 sn.
// 120 Hz ekranda her kare tam bir yenilemeye denk gelir (60 Hz'de her iki kareden biri).
// Kesimler müziğin ölçü çizgilerine (80 BPM, 1 ölçü = 3 sn) oturur ve SANİYE cinsinden
// tanımlanır; kare sayıları FPS'ten türetilir. Böylece kare hızı değişse de film aynı akar.
export const FPS = 120;
export const SURE_SN = 60;
export const TOPLAM = FPS * SURE_SN;
export const OLCU = 3 * FPS;

// Sahnelerin içindeki animasyon sabitleri "tasarım karesi" (1/90 sn) cinsindendir.
// useSahne() gerçek kareyi bu birime çevirir: hareket hızı FPS'ten bağımsızdır.
export const TASARIM_FPS = 90;
export const tasarim = (kare: number) => (kare * TASARIM_FPS) / FPS;

export const BOLUMLER = [
  { no: "01", ad: "Açılış" },
  { no: "02", ad: "Rota Ağı" },
  { no: "03", ad: "Dört Başkent" },
  { no: "04", ad: "Hava Filosu" },
  { no: "05", ad: "Kara Filosu" },
  { no: "06", ad: "Deneyim" },
  { no: "07", ad: "Rakamlarla" },
  { no: "08", ad: "Final" },
] as const;

// Bölüm başlangıçları (saniye): 0, 6, 15, 27, 36, 42, 48, 54
export const KESIM_SN = [6, 15, 27, 36, 42, 48, 54];
export const KESIMLER = KESIM_SN.map((s) => s * FPS);
// Geçiş uzunlukları (saniye). Uzun ve yumuşak: ekranı ani süpürmeden akar.
const GECIS_SN = [0.9, 0.8, 0.8, 0.8, 0.8, 0.8, 0.9];
// Çift kare sayısı: kesimin iki yanına eşit yayılır
export const GECISLER = GECIS_SN.map((s) => Math.round((s * FPS) / 2) * 2);

export const baslangic = (i: number) => (i === 0 ? 0 : KESIMLER[i - 1]);
export const bitis = (i: number) => (i === KESIMLER.length ? TOPLAM : KESIMLER[i]);
// Sahnenin ilk karesinden kesim anına kadar geçen kare (sahne içi "0" noktası)
export const giris = (i: number) => (i === 0 ? 0 : GECISLER[i - 1] / 2);
export const cikis = (i: number) => (i === KESIMLER.length ? 0 : GECISLER[i] / 2);
// Sahnenin kesimden kesime mantıksal uzunluğu (gerçek kare)
export const uzunluk = (i: number) => bitis(i) - baslangic(i);
// TransitionSeries.Sequence süresi
export const sahneSuresi = (i: number) => uzunluk(i) + giris(i) + cikis(i);

// Toplam süre denetimi: Σ sahne − Σ geçiş = TOPLAM
const toplam = BOLUMLER.reduce((t, _, i) => t + sahneSuresi(i), 0) - GECISLER.reduce((a, b) => a + b, 0);
if (toplam !== TOPLAM) throw new Error(`Zaman tablosu tutarsız: ${toplam} != ${TOPLAM}`);
