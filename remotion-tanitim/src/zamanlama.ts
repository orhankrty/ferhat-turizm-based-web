// Film zaman tablosu: 90 fps, 5400 kare = 60,0 sn.
// Kesimler müziğin ölçü çizgilerine (80 BPM, 1 ölçü = 3 sn = 270 kare) oturur.
// Her geçişin ORTASI kesim anına denk gelir; sahne süreleri buradan hesaplanır.
export const FPS = 90;
export const TOPLAM = 5400;
export const OLCU = 270;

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

// Bölüm başlangıçları (kare): 0, 6, 15, 27, 36, 42, 48, 54. saniye
export const KESIMLER = [540, 1350, 2430, 3240, 3780, 4320, 4860];
// Geçiş uzunlukları (çift sayı, kesimin iki yanına eşit yayılır)
export const GECISLER = [54, 44, 44, 44, 44, 44, 54];

export const baslangic = (i: number) => (i === 0 ? 0 : KESIMLER[i - 1]);
export const bitis = (i: number) => (i === KESIMLER.length ? TOPLAM : KESIMLER[i]);
// Sahnenin ilk karesinden kesim anına kadar geçen kare (sahne içi "0" noktası)
export const giris = (i: number) => (i === 0 ? 0 : GECISLER[i - 1] / 2);
export const cikis = (i: number) => (i === KESIMLER.length ? 0 : GECISLER[i] / 2);
// Sahnenin kesimden kesime mantıksal uzunluğu
export const uzunluk = (i: number) => bitis(i) - baslangic(i);
// TransitionSeries.Sequence süresi
export const sahneSuresi = (i: number) => uzunluk(i) + giris(i) + cikis(i);

// Toplam süre denetimi: Σ sahne − Σ geçiş = 5400
const toplam = BOLUMLER.reduce((t, _, i) => t + sahneSuresi(i), 0) - GECISLER.reduce((a, b) => a + b, 0);
if (toplam !== TOPLAM) throw new Error(`Zaman tablosu tutarsız: ${toplam} != ${TOPLAM}`);
