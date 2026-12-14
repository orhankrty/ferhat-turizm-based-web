# Ferhat Turizm · Tanıtım Filmi (Remotion)

60 saniyelik, 1920×1080, 120 fps kurumsal tanıtım filmi. Müzik bu projede **özgün olarak üretilir** (telifsiz).

## Komutlar

```bash
npm i
npm run dev      # Remotion Studio önizleme
npm run render   # ../assets/video/ferhat-turizm-tanitim.mp4
npm run poster   # ../assets/img/tanitim-poster.jpg
npm run muzik    # müziği yeniden üret (public/muzik/ferhat-kurumsal.wav)
```

`public/` depoda tutulmaz: `npm run hazirla` sitenin `assets/img` görsellerini kopyalar ve müziği üretir.

## Yapı

- `src/zamanlama.ts` — 8 bölüm, kesimler müziğin ölçü çizgilerinde (80 BPM, 1 ölçü = 3 sn = 360 kare). Sahne animasyonları "tasarım karesi" (1/90 sn) ile yazılır; `useSahne` gerçek kareyi bu birime çevirir, yani kare hızı değişse de film aynı hızda akar.
- `src/sahneler/` — S1 Açılış · S2 Rota Ağı · S3 Dört Başkent · S4 Hava Filosu · S5 Kara Filosu · S6 Deneyim · S7 Rakamlar · S8 Final.
- `src/bilesenler/ortak.tsx` — Ken Burns, başlık, sayaç, cam kart, atmosfer bileşenleri.
- `src/bilesenler/gecisler.tsx` — özel geçişler: yumuşak zoom, altın perde, parallax kayma.
- `scripts/muzik-uret.mjs` — bağımlılıksız sentez: pad, piyano, bas, yumuşak ritim, çan; Freeverb yankı, kompresör, limiter.
