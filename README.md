# Ferhat Turizm — Ortadoğu Seçkin Seyahat Ağı

> Samsun Üniversitesi · Ön-Yüz Yazılım Geliştirme · İleri CSS dersi projesi
> Hazırlayan: Hüseyin Orhan Kırtay

Bakü, Dubai, Riyad ve Kahire'de şubesi bulunan; **3 yolcu uçağı** ve **80 araçlık kara filosuyla** bu dört başkent arasında karşılıklı tur ve sefer düzenleyen kurgusal bir turizm firmasının kurumsal web sitesi.

Site yalnızca ön yüz teknolojileriyle yazıldı: **HTML5, CSS3, JavaScript (ES2020) ve Bootstrap 5.3**. Sunucu ve veritabanı yok. Sepet, üyelik, favoriler ve dil tercihi tarayıcının `localStorage` alanında tutulur.

---

## Çalıştırma

Herhangi bir statik sunucu yeterli:

```bash
python -m http.server 8000
# Tarayıcıda: http://localhost:8000
```

> Not: `file://` ile doğrudan açıldığında bazı tarayıcılar video ve harita gibi kaynakları engelleyebilir. Yerel sunucu önerilir.

---

## Jüri İçin: Öne Çıkan 10 Özellik

| # | Özellik | Nerede |
|---|---------|--------|
| 1 | **Tur Detay sayfası**: galeri ve klavyeyle gezilebilen ışık kutusu, erişilebilir sekmeler, gün gün program, dahil/hariç listesi, otel, vize bilgisi, iptal takvimi, puan dağılımlı yorumlar | `tur-detay.html?tur=dubai` |
| 2 | **Canlı fiyat hesaplayan rezervasyon kartı**: tarih, yetişkin/çocuk, oda tipi, sigorta ve transfer seçilir; toplam anında güncellenir ve sepete eklenir | Tur detay, sağ sütun |
| 3 | **4 dil + RTL**: Türkçe, İngilizce, Azerbaycan Türkçesi, Arapça. Arapçada tüm düzen sağdan sola aynalanır | Üst menü, dil seçici |
| 4 | **Kur çevirici**: USD, EUR, TRY, AZN, AED, SAR. Sitedeki bütün fiyatlar tek tıkla değişir | Üst menü, `$` seçici |
| 5 | **Canlı rota sahnesi ve split-flap kalkış panosu**: SVG koridorlarda uçan jetler, 4 başkentin yerel saati | Ana sayfa |
| 6 | **Seyahat stüdyosu**: bütçe sihirbazı, 3D biniş kartı (PNG olarak indirilebilir), "beni şaşırt" çarkı | Ana sayfa |
| 7 | **Ctrl + K komut paleti** ve site içi anlık arama | Her sayfada |
| 8 | **Uçağa/otobüse koltuk seçimi** ve 3D dönen kredi kartlı ödeme akışı | `bilet-detay.html` → `sepet.html` |
| 9 | **Şube açık/kapalı rozeti**: her şubenin kendi saat dilimine göre canlı hesaplanır | `iletisim.html` |
| 10 | **"Rotadan çıktınız" 404 sayfası**: rotadan sapan uçak animasyonu ve hızlı kısayollar | `404.html` |
| 11 | **Açık / koyu tema**: 24 sayfada; site koyu temada açılır, seçim hatırlanır; sayfa açılırken beyaz parlama olmaz | Üst menü, güneş/ay düğmesi |
| 12 | **Karusel vitrin**: 4 saniyede bir kendiliğinden geçen 15 kare (şehirler → şubeler → hava filosu → kara filosu → deneyim), grup sekmeleri, ilerleme çubukları, klavye ve kaydırma | Ana sayfa |
| 13 | **Canlı destek**: Sohbet · SSS · PNR · İletişim sekmeleri, 4 dilde yanıt, tur önerisi ve sepete ekleme, temsilci sırası, puanlama, sohbeti .txt indirme | Sağ alttaki destek düğmesi |
| 14 | **Erişilebilirlik paneli**: yazı boyutu, satır/harf aralığı, yüksek kontrast, hareketi azalt, okunaklı yazı tipi, bağlantı vurgusu, büyük imleç, okuma kılavuzu; `Alt + Shift + A` | Sol alttaki erişilebilirlik düğmesi, `erisilebilirlik.html` |

---

## Sayfa Haritası

```
Anasayfa (index)
├── Seferler & Keşif
│   ├── Turlar & Kategoriler (turlar) ──► Tur Detayı (tur-detay?tur=…)
│   ├── Bilet Al & Koltuk Seçimi (bilet-detay) ──► Sepet & Ödeme (sepet)
│   ├── Şehir Rehberi + Vize & Pratik Bilgi (sehirler)
│   ├── Şube Tanıtımı (sube-tanitim)
│   ├── Canlı Radar & Hatlar (subeler-rotalar)
│   ├── Hava & Kara Filomuz (filomuz)
│   ├── Seyahat Sigortası (seyahat-sigortasi)
│   └── Seyahat Blogu (blog)
├── Kurumsal & Destek
│   ├── Hakkımızda · Personel & Kabin · Referanslar · Kariyer
│   ├── Sıkça Sorulan Sorular (sss) · Memnuniyet Anketi (anket)
│   ├── KVKK & Gizlilik (kvkk) · İletişim (iletisim)
├── Üyelik: Giriş (giris) · Kayıt (kayit) · Profil (profil)
└── 404 — Rotadan Çıktınız
```

---

## Kullanılan CSS Teknikleri

- **Tasarım token'ları**: tek `:root` bloğunda renk, boşluk (4px tabanlı ölçek), kavis, gölge, z-index katmanları, kontrol yükseklikleri ve hareket eğrileri. Dosyanın başında içindekiler tablosu var.
- **CSS Grid & Flexbox**: eşit yükseklikli kart ızgaraları; fiyat/aksiyon satırı her kartta aynı hizada.
- **`clamp()`** ile akışkan tipografi; `aspect-ratio`, `object-fit`.
- **`:has()`**: seçili ek hizmet satırını vurgulama, mobil CTA görünürken yüzen butonları yukarı alma.
- **View Transitions API**: tur kartları filtrelenip sıralanırken yumuşak yer değiştirme.
- **CSS Motion Path (`offset-path`)**: 404 sayfasında rotadan sapan uçak.
- **`position: sticky`**: rezervasyon kartı ve şehir hızlı menüsü.
- **`dir="rtl"`** ve `margin-inline` / `inset-inline` gibi mantıksal özelliklerle Arapçada sağdan sola aynalama.
- **Hareket politikası:** site her ortamda canlı çalışır. Hareketi kapatmak isteyen ziyaretçi, sol alttaki Seyahat Kiti'ndeki **"Sakin Mod"** anahtarını kullanır. Tercih tarayıcıda saklanır ve tüm sürekli animasyonları durdurur.
- **`@media print`**: tur programı, bilet ve sepet özeti temiz çıktı verir; gizli sekmeler kâğıtta alt alta görünür.
- **`content-visibility`**: uzun sayfalarda ekran dışı bölümler geç çizilir.
- **Container queries (`@container`)**: tur kartında puan rozeti görsel yüksekliğine göre konumlanır; dar kartta özellik ikonları çekilir.
- **Koyu tema**: `css/koyu-tema.css`, `style.css`'teki açık zemin, koyu yazı, açık kenarlık ve gölge bildirimlerinden `html[data-tema="koyu"]` önekli karşılıklar olarak **üretilir**. Elle yazılan token'lar ve istisnalar `araclar/koyu-tema-el.css`'tedir. `style.css` değişince yeniden üretmek için:

  ```bash
  npm i --no-save postcss@8
  node araclar/koyu-tema-uret.cjs
  ```

## Erişilebilirlik ve SEO

Hedef **WCAG 2.2 AA** (EN 301 549, WAI-ARIA 1.2). 24 sayfa açık ve koyu temada **axe-core** ile denetlenir; ayrıntılar ve klavye kısayolları `erisilebilirlik.html` beyan sayfasındadır.

- **Erişilebilirlik paneli** (`js/erisilebilirlik.js`): ayarlar `localStorage`'da saklanır ve `<head>`'deki satır içi betikle sayfa çizilmeden uygulanır (yazı boyutu sıçramaz). Panel kendisi de erişilebilir: atlama bağlantısı ve `Alt + Shift + A` ile açılır, odak içeride kalır, Esc kapatır, durumlar `aria-pressed` ile bildirilir.
- **Hareket**: işletim sisteminde "hareketi azalt" açıksa Sakin Mod kendiliğinden açılır; açılış perdesi atlanır, animasyonlar kapanır; vitrin karuseli 4 saniyede bir yalnız sade geçişle ilerlemeye devam eder (duraklat düğmesi her zaman var).
- **Tipografi**: tek ölçek (`--fs-2xs` … `--fs-5xl`, 12–48 px); en küçük metin 12 px.
- Başlık sırası (`aria-level` ile, görünüm korunarak), etiket–alan bağları, iframe başlıkları, `forced-colors` desteği, ≥ 24 px dokunma hedefleri, sabit menünün altında kalmayan odak (`scroll-padding-top`).

- Her sayfada "İçeriğe atla" bağlantısı, tek `<main>` ve tek `<h1>`.
- Breadcrumb'lar `<nav aria-label>` + `aria-current="page"`; aktif menü bağlantıları `aria-current` ile işaretli.
- Altın renkli `:focus-visible` halkası; klavyeyle tüm menü, sekme, sayaç ve ışık kutusu kullanılabilir (ok tuşları, Home/End, Esc).
- Dinamik sonuç alanlarında (`aria-live`): fiyat toplamı, kupon, PNR, filtre sayacı, form onayları.
- SVG favicon, Open Graph etiketleri, sayfaya özel `meta description`, ana sayfada `TravelAgency` JSON-LD yapısal verisi.
- Her sayfa, altın jetli havacılık preloader'ı ile açılır (ana sayfa 2,25 sn, diğer sayfalar 1,8 sn).

## Klasör Yapısı

```
css/style.css          Tek tasarım sistemi (içindekiler başta)
css/koyu-tema.css      Koyu tema karşılıkları (üretilir, elle düzenlenmez)
araclar/               Koyu tema üreticisi ve elle istisnalar
css/bootstrap-5.3.8-dist/
js/script.js           Ortak davranışlar (menü, sepet, kur, arama, animasyonlar …)
js/tur-detay.js        Tur detay sayfası veri ve etkileşimleri
js/i18n.js             TR / EN / AZ / AR sözlüğü ve RTL
js/icons.js            Monokrom SVG ikon seti
assets/img/            Görseller, bayraklar, logo ve favicon
```

---

*Bu site bir ders projesidir. Firma, uçuşlar, fiyatlar ve yorumlar kurgusaldır.*
