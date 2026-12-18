// Ferhat Turizm — Tur Detay Motoru (tur-detay.html)
// Tek şablon sayfa: ?tur=baku | dubai | riyad | kahire parametresiyle doldurulur.
// Galeri + erişilebilir ışık kutusu, klavyeyle gezilebilen sekmeler, canlı fiyat hesaplayan
// rezervasyon kartı, sepete ekleme (script.js → window.ftDinamikSepeteEkle) ve benzer turlar.

document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  // script.js'in DOMContentLoaded işleyicisinden SONRA çalışır (sepet, kur ve ikon yardımcıları hazırdır)

  // ---------------------------------------------------------------------------
  // 1. TUR VERİSİ
  // ---------------------------------------------------------------------------
  const TUR_VERISI = {
    baku: {
      ad: "Bakü Ateşgah & Hazar Rüyası",
      ulke: "Azerbaycan",
      sehir: "Bakü",
      bayrak: "assets/img/bayrak-azerbaycan.svg",
      rozet: "✈️ Uçak + VIP Tur",
      ozet: "İçerişehir'in taş sokaklarından Alev Kuleleri'nin ışıklarına; Hazar kıyısında seçkin rehberlik ve 5 yıldızlı konaklama.",
      fiyat: 380,
      gun: 4,
      gece: 3,
      ulasim: "A320neo “Gökbörü” uçuşu",
      konaklama: "5★ Hazar kıyısı otel",
      grup: "En fazla 16 kişi",
      puan: 4.9,
      yorumSayisi: 128,
      kalkisGunleri: [1, 4], // Pazartesi, Perşembe
      gorseller: [
        { src: "assets/img/ft-baku-ozel.webp", alt: "Akşam ışıklarında Bakü Bulvarı ve Alev Kuleleri" },
        { src: "assets/img/ft-ucak-ozel.webp", alt: "Ferhat Turizm A320neo “Gökbörü” uçağı" },
        { src: "assets/img/ft-sube-vip-lounge.webp", alt: "Ferhat Turizm CIP bekleme salonu" },
        { src: "assets/img/ft-kabin-hava.webp", alt: "A320neo business kabin" },
        { src: "assets/img/ft-vip-sprinter.webp", alt: "VIP Sprinter şehir içi transfer aracı" }
      ],
      program: [
        { baslik: "Varış & Hazar Akşamı", metin: "Haydar Aliyev Havalimanı'nda VIP karşılama, otele transfer. Akşam Bakü Bulvarı'nda yürüyüş ve Hazar manzaralı hoş geldin yemeği." },
        { baslik: "İçerişehir & Kız Kulesi", metin: "UNESCO mirası İçerişehir, Şirvanşahlar Sarayı ve Kız Kulesi. Öğleden sonra Haydar Aliyev Merkezi ve Halı Müzesi." },
        { baslik: "Ateşgah & Yanar Dağ", metin: "Ateşgah Zerdüşt tapınağı ve sönmeyen alevleriyle Yanar Dağ. Akşam Alev Kuleleri ışık gösterisi eşliğinde gurme Azerbaycan mutfağı." },
        { baslik: "Serbest Zaman & Dönüş", metin: "Nizami Caddesi'nde alışveriş için serbest zaman, CIP salonunda dinlenme ve dönüş uçuşu." }
      ],
      dahil: ["Gidiş-dönüş A320neo uçuşu (30 kg bagaj)", "3 gece 5★ otel, açık büfe kahvaltı", "Havalimanı ↔ otel VIP Sprinter transferi", "Türkçe profesyonel rehberlik", "Programdaki tüm müze ve ören yeri girişleri", "2 akşam yemeği (hoş geldin + gala)"],
      haric: ["Programda belirtilmeyen öğle yemekleri", "Kişisel harcamalar ve bahşişler", "Opsiyonel Gobustan kaya resimleri turu ($45)", "Seyahat sigortası (rezervasyonda eklenebilir)"],
      otel: { ad: "Hazar Panorama Grand Hotel", yildiz: 5, konum: "Bakü Bulvarı · Alev Kuleleri'ne 6 dk", ozellikler: ["Hazar manzaralı odalar", "Spa & kapalı havuz", "Çatı katı restoranı", "Ücretsiz Wi-Fi"] },
      pratik: { vize: "Vizesiz (90 güne kadar) · geçerli pasaport", para: "Azerbaycan Manatı (AZN)", saat: "UTC+4 (Türkiye +1 saat)", priz: "Tip C / F · 220V (adaptör gerekmez)", dil: "Azerbaycan Türkçesi", sezon: "Nisan – Ekim", kiyafet: "Rahat; dini mekânlarda omuz ve dizler kapalı", acil: "112 (genel acil)" },
      yorumlar: [
        { ad: "Ayşe K.", sehir: "Samsun", puan: 5, metin: "Rehberimiz İçerişehir'i öyle güzel anlattı ki saatlerin nasıl geçtiğini anlamadık. Otel konumu mükemmeldi." },
        { ad: "Murat D.", sehir: "Ankara", puan: 5, metin: "Havalimanında VIP karşılama ve CIP salonu bambaşka bir deneyimdi. Tekrar tercih edeceğiz." },
        { ad: "Leyla H.", sehir: "Bakü", puan: 4, metin: "Program dolu ama yorucu değil. Yanar Dağ akşamı unutulmazdı." }
      ]
    },
    dubai: {
      ad: "Dubai Lüks Safarisi & Metropol Turu",
      ulke: "Birleşik Arap Emirlikleri",
      sehir: "Dubai",
      bayrak: "assets/img/bayrak-bae.svg",
      rozet: "⭐ Çok Satan",
      ozet: "Burj Khalifa manzaralı akşam yemeği, 4x4 çöl safarisi ve Sheikh Zayed Yolu boyunca VIP transferlerle modern bir masal.",
      fiyat: 520,
      gun: 5,
      gece: 4,
      ulasim: "Uçak + VIP otobüs",
      konaklama: "5★ Downtown otel",
      grup: "En fazla 18 kişi",
      puan: 5.0,
      yorumSayisi: 214,
      kalkisGunleri: [3, 6],
      gorseller: [
        { src: "assets/img/ft-col-safari.webp", alt: "Ferhat Turizm 4x4 aracıyla çöl safarisi" },
        { src: "assets/img/ft-dubai-ozel.webp", alt: "Dubai silüeti önünde çöl kampı akşamı" },
        { src: "assets/img/ft-sube-vip-lounge.webp", alt: "Ferhat Turizm Dubai şubesi VIP salonu" },
        { src: "assets/img/ft-embraer-korfez.webp", alt: "Embraer E195-E2 “Körfez Yıldızı” uçağı" },
        { src: "assets/img/ft-kabin-kara.webp", alt: "2+1 VIP otobüs kabini" }
      ],
      program: [
        { baslik: "Varış & Marina Akşamı", metin: "DXB'de VIP karşılama, Downtown otele transfer. Akşam Dubai Marina'da dhow teknesiyle yemekli tur." },
        { baslik: "Burj Khalifa & Dubai Mall", metin: "At the Top seyir terası (124. kat), Dubai Mall ve akşam dans eden fıskiye gösterisi." },
        { baslik: "Çöl Safarisi", metin: "4x4 araçlarla kum tepeleri, deve gezisi, gün batımı fotoğrafları ve Bedevi kampında barbekü akşamı." },
        { baslik: "Eski Dubai & Souk'lar", metin: "Al Fahidi tarihi bölgesi, abra ile Dubai Creek geçişi, Altın ve Baharat Çarşıları." },
        { baslik: "Serbest Zaman & Dönüş", metin: "Jumeirah plajında serbest zaman, öğleden sonra havalimanına VIP transfer." }
      ],
      dahil: ["Gidiş-dönüş uçuş (30 kg bagaj)", "4 gece 5★ otel, kahvaltı dahil", "Burj Khalifa 124. kat giriş bileti", "4x4 çöl safarisi + barbekü akşam yemeği", "Dhow teknesi yemekli Marina turu", "Tüm transferler VIP araçlarla"],
      haric: ["BAE turizm şehir vergisi (gecelik ~AED 15)", "Öğle yemekleri ve kişisel harcamalar", "Opsiyonel Abu Dabi günübirlik turu ($85)", "Seyahat sigortası (rezervasyonda eklenebilir)"],
      otel: { ad: "Downtown Crescent Residence", yildiz: 5, konum: "Downtown Dubai · Dubai Mall'a 4 dk yürüme", ozellikler: ["Burj Khalifa manzaralı süit seçeneği", "Sonsuzluk havuzu", "Ücretsiz plaj servisi", "7/24 oda servisi"] },
      pratik: { vize: "48 saatte online e-vize · Ferhat vize masası üzerinden", para: "BAE Dirhemi (AED)", saat: "UTC+4 (Türkiye +1 saat)", priz: "Tip G · 230V (adaptör gerekir)", dil: "Arapça · İngilizce yaygın", sezon: "Kasım – Mart", kiyafet: "Kamusal alanda ölçülü; camilerde örtünme", acil: "999 (polis) · 998 (ambulans)" },
      yorumlar: [
        { ad: "Selin A.", sehir: "İstanbul", puan: 5, metin: "Çöl safarisi ve gün batımı inanılmazdı. Her şey dakikası dakikasına planlanmıştı." },
        { ad: "Kerem Y.", sehir: "İzmir", puan: 5, metin: "Burj Khalifa biletini sıra beklemeden kullandık. Otel tam merkezde." },
        { ad: "Fatima R.", sehir: "Riyad", puan: 5, metin: "Ailemle katıldık, çocuklar için de çok uygundu. Rehberimiz çok ilgiliydi." }
      ]
    },
    riyad: {
      ad: "Riyad Diriyah & Krallık Kültür Turu",
      ulke: "Suudi Arabistan",
      sehir: "Riyad",
      bayrak: "assets/img/bayrak-suudi.svg",
      rozet: "🚌 Kara Filosu",
      ozet: "Tarihi Diriyah, Masmak Kalesi ve modern Riyad kuleleri; 80 araçlık kara filomuzun 2+1 lüks otobüsleriyle konforlu bir kültür yolculuğu.",
      fiyat: 310,
      gun: 3,
      gece: 2,
      ulasim: "2+1 lüks otobüs",
      konaklama: "5★ Olaya bölgesi otel",
      grup: "En fazla 24 kişi",
      puan: 4.8,
      yorumSayisi: 96,
      kalkisGunleri: [2, 5],
      gorseller: [
        { src: "assets/img/ft-riyad-ozel.webp", alt: "Riyad'da Kingdom Center kulesi" },
        { src: "assets/img/ft-otobus-ozel.webp", alt: "Mercedes Travego 2+1 lüks otobüs" },
        { src: "assets/img/ft-vip-sprinter.webp", alt: "VIP Sprinter transfer aracı" },
        { src: "assets/img/ft-kabin-kara.webp", alt: "2+1 VIP otobüs kabini" },
        { src: "assets/img/ft-sube-vip-lounge.webp", alt: "Ferhat Turizm VIP bekleme salonu" }
      ],
      program: [
        { baslik: "Varış & Kingdom Center", metin: "Kral Halid Havalimanı'nda karşılama, Olaya'daki otele transfer. Akşam Kingdom Center Sky Bridge'de şehir manzarası." },
        { baslik: "Diriyah & Masmak", metin: "UNESCO mirası At-Turaif bölgesi, Bujairi Terası'nda öğle yemeği, Masmak Kalesi ve Ulusal Müze." },
        { baslik: "Edge of the World & Dönüş", metin: "Sabah Tuwaiq kayalıklarında manzara durağı, öğleden sonra havalimanına veya Dubai hattına aktarma." }
      ],
      dahil: ["Tüm şehir içi ve şehirlerarası 2+1 otobüs transferleri", "2 gece 5★ otel, kahvaltı dahil", "Diriyah ve Ulusal Müze girişleri", "Bujairi Terası öğle yemeği", "Türkçe ve Arapça rehberlik"],
      haric: ["Uçak bileti (bilet sayfasından eklenebilir)", "Kişisel harcamalar", "Opsiyonel AlUla uzatması ($320)", "Seyahat sigortası (rezervasyonda eklenebilir)"],
      otel: { ad: "Olaya Royal Suites", yildiz: 5, konum: "King Fahd Rd. · Kingdom Center'a 3 dk", ozellikler: ["Aile süitleri", "Fitness & spa", "Arap kahvesi lounge", "Ücretsiz Wi-Fi"] },
      pratik: { vize: "Anında turistik e-vize (online)", para: "Suudi Riyali (SAR)", saat: "UTC+3 (Türkiye ile aynı)", priz: "Tip G · 220V (adaptör gerekir)", dil: "Arapça", sezon: "Ekim – Mart", kiyafet: "Ölçülü giyim; omuz ve dizler kapalı", acil: "911 (birleşik acil)" },
      yorumlar: [
        { ad: "Hasan T.", sehir: "Konya", puan: 5, metin: "Diriyah'ın restore edilmiş hali büyüleyici. Otobüsler çok konforluydu." },
        { ad: "Nora S.", sehir: "Kahire", puan: 5, metin: "Rehberin tarih bilgisi çok iyiydi, organizasyon kusursuzdu." },
        { ad: "Emre B.", sehir: "Bursa", puan: 4, metin: "Kısa ama yoğun bir program. Edge of the World manzarası muhteşem." }
      ]
    },
    kahire: {
      ad: "Kahire Piramitler & Nil Seyahati",
      ulke: "Mısır",
      sehir: "Kahire",
      bayrak: "assets/img/bayrak-misir.svg",
      rozet: "🏛️ Tarih & Nil",
      ozet: "Gize Piramitleri, Sfenks, Büyük Mısır Müzesi ve Nil'de gün batımı feluka gezisiyle 5.000 yıllık bir medeniyet keşfi.",
      fiyat: 440,
      gun: 4,
      gece: 3,
      ulasim: "Boeing 737 “Nil Şahini”",
      konaklama: "5★ Nil kıyısı otel",
      grup: "En fazla 16 kişi",
      puan: 4.9,
      yorumSayisi: 171,
      kalkisGunleri: [0, 3],
      gorseller: [
        { src: "assets/img/ft-kahire-ozel.webp", alt: "Gize Piramitleri ve Sfenks" },
        { src: "assets/img/ft-boeing-nil-sahini.webp", alt: "Boeing 737 “Nil Şahini” uçağı" },
        { src: "assets/img/ft-kabin-hava.webp", alt: "Business kabin ikram servisi" },
        { src: "assets/img/ft-sube-vip-lounge.webp", alt: "Ferhat Turizm VIP bekleme salonu" },
        { src: "assets/img/ft-ekip-kabin.webp", alt: "Ferhat Turizm kabin ekibi" }
      ],
      program: [
        { baslik: "Varış & Nil Akşamı", metin: "Kahire Havalimanı'nda VIP karşılama, Nil kıyısındaki otele transfer. Akşam Nil üzerinde yemekli tekne gezisi." },
        { baslik: "Gize Piramitleri & Sfenks", metin: "Keops, Kefren ve Mikerinos piramitleri, Sfenks ve panorama noktası. Öğleden sonra Büyük Mısır Müzesi." },
        { baslik: "İslami Kahire & Han el-Halili", metin: "Muhammed Ali Camii, Kale, El-Ezher ve tarihi Han el-Halili çarşısında Mısır kahvesi molası." },
        { baslik: "Feluka & Dönüş", metin: "Sabah feluka ile Nil'de kısa gezinti, öğleden sonra havalimanına VIP transfer." }
      ],
      dahil: ["Gidiş-dönüş Boeing 737 uçuşu (30 kg bagaj)", "3 gece 5★ Nil manzaralı otel, kahvaltı dahil", "Piramitler, Sfenks ve Büyük Mısır Müzesi girişleri", "Nil yemekli tekne gezisi", "Egyptolog Türkçe rehber", "Tüm transferler VIP araçlarla"],
      haric: ["Mısır giriş vizesi ücreti", "Piramit iç bölümlerine giriş (opsiyonel)", "Öğle yemekleri ve kişisel harcamalar", "Seyahat sigortası (rezervasyonda eklenebilir)"],
      otel: { ad: "Nile Corniche Palace", yildiz: 5, konum: "Zamalek · Nil kıyısı", ozellikler: ["Nil manzaralı balkonlu odalar", "Açık havuz", "Mısır & Akdeniz restoranları", "Ücretsiz Wi-Fi"] },
      pratik: { vize: "Kapıda vize veya önceden e-vize", para: "Mısır Lirası (EGP)", saat: "UTC+2 (yaz saatinde UTC+3)", priz: "Tip C / F · 220V (adaptör gerekmez)", dil: "Arapça", sezon: "Ekim – Nisan", kiyafet: "Rahat ve ölçülü; camilerde örtünme", acil: "122 (polis) · 123 (ambulans)" },
      yorumlar: [
        { ad: "Zeynep Ö.", sehir: "Trabzon", puan: 5, metin: "Piramitleri bir Egyptolog'dan dinlemek bambaşkaydı. Otel manzarası rüya gibi." },
        { ad: "Ahmed M.", sehir: "Dubai", puan: 5, metin: "Uçuştan otele kadar her şey çok düzenliydi. Nil akşam yemeği harikaydı." },
        { ad: "Burak S.", sehir: "Samsun", puan: 5, metin: "Han el-Halili'de serbest zaman tam kararındaydı. Kesinlikle tavsiye ederim." }
      ]
    }
  };

  const ODA_TIPLERI = [
    { id: "standart", ad: "Standart Oda (2 kişilik)", farkGecelik: 0 },
    { id: "deluxe", ad: "Deluxe Manzaralı Oda", farkGecelik: 28 },
    { id: "suit", ad: "Executive Süit", farkGecelik: 75 },
    { id: "tek", ad: "Tek Kişilik Oda", farkGecelik: 40 }
  ];

  const COCUK_ORANI = 0.5;
  const GUN_ADLARI = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  const AY_ADLARI = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

  // ---------------------------------------------------------------------------
  // 2. YARDIMCILAR
  // ---------------------------------------------------------------------------
  const $ = function (id) { return document.getElementById(id); };
  const kok = $("tdVitrin");
  if (!kok) return;

  // Çeviri ve dile göre tarih: kalıp anahtarlar "%s" yer tutucusu taşır
  const T = function (m) { return typeof window.ftCevir === "function" ? window.ftCevir(m) : m; };
  const TK = function (kalip, deger) { return T(kalip).replace("%s", deger); };
  const YEREL = { tr: "tr-TR", en: "en-GB", az: "az-Latn-AZ", ar: "ar-u-nu-latn" };
  function aktifDil() { return typeof window.ftAktifDil === "function" ? window.ftAktifDil() : "tr"; }
  function tarihMetni(d) {
    const dil = aktifDil();
    if (dil === "tr" || typeof Intl === "undefined") return d.getDate() + " " + AY_ADLARI[d.getMonth()] + " " + d.getFullYear() + ", " + GUN_ADLARI[d.getDay()];
    try { return new Intl.DateTimeFormat(YEREL[dil] || dil, { day: "numeric", month: "long", year: "numeric", weekday: "long" }).format(d); }
    catch (e) { return d.toDateString(); }
  }

  function para(usd) {
    return typeof window.ftParaBicimle === "function" ? window.ftParaBicimle(usd, false) : "$" + Math.round(usd);
  }

  function kacis(metin) {
    return String(metin).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function yildizlar(puan) {
    const tam = Math.round(puan);
    return '<span class="td-yildiz" aria-label="' + puan + ' / 5 puan">' + "★★★★★".slice(0, tam) + '<span class="td-yildiz-bos">' + "★★★★★".slice(tam) + "</span></span>";
  }

  // ---------------------------------------------------------------------------
  // 3. AKTİF TURU BUL
  // ---------------------------------------------------------------------------
  let anahtar = "baku";
  try {
    const p = new URLSearchParams(window.location.search);
    const istenen = (p.get("tur") || "").toLowerCase();
    if (TUR_VERISI[istenen]) anahtar = istenen;
  } catch (e) {}
  const tur = TUR_VERISI[anahtar];

  // ---------------------------------------------------------------------------
  // 4. VİTRİN, ÖZET ŞERİDİ & GALERİ
  // ---------------------------------------------------------------------------
  document.title = tur.ad + " — Tur Detayı | Ferhat Turizm";
  // Göreli yol CSS dosyasına göre çözülmesin diye mutlak adrese çevrilir
  kok.style.setProperty("--td-gorsel", "url('" + new URL(tur.gorseller[0].src, document.baseURI).href + "')");
  $("tdBaslik").textContent = tur.ad;
  $("tdAltBaslik").textContent = tur.ozet;
  $("tdKirintiAd").textContent = tur.ad;
  $("tdRozet").textContent = tur.rozet;

  const cipler = [
    '<img src="' + tur.bayrak + '" alt="" class="bayrak-simge"> ' + kacis(tur.ulke + " · " + tur.sehir),
    kacis(tur.gun + " Gün / " + tur.gece + " Gece"),
    "★ " + tur.puan.toFixed(1) + " (" + TK("%s değerlendirme", tur.yorumSayisi) + ")"
  ];
  $("tdVitrinCipler").innerHTML = cipler.map(function (c) { return "<li>" + c + "</li>"; }).join("");

  const ozetKutular = [
    ["ucak", "Süre", tur.gun + " Gün / " + tur.gece + " Gece"],
    ["kalkis", "Ulaşım", tur.ulasim],
    ["sehir", "Konaklama", tur.konaklama],
    ["ekip", "Grup", tur.grup],
    ["yildiz", "Misafir Puanı", tur.puan.toFixed(1) + " / 5"]
  ];
  $("tdOzetSerit").innerHTML = ozetKutular.map(function (k) {
    const ikon = typeof window.ftIkon === "function" ? window.ftIkon(k[0], 20) : "";
    return '<li><span class="td-ozet-ikon" aria-hidden="true">' + ikon + '</span><span class="td-ozet-etiket">' + k[1] + '</span><strong>' + kacis(k[2]) + "</strong></li>";
  }).join("");

  const galeri = $("tdGaleri");
  galeri.innerHTML = tur.gorseller.map(function (g, i) {
    const son = i === tur.gorseller.length - 1;
    return '<button type="button" class="td-galeri-oge' + (i === 0 ? " td-galeri-ana" : "") + '" data-idx="' + i + '" aria-label="' + (son ? "+ Tüm fotoğraflar · " : "") + "Fotoğrafı büyüt: " + kacis(g.alt) + '">' +
      '<img src="' + g.src + '" alt="' + kacis(g.alt) + '" loading="' + (i === 0 ? "eager" : "lazy") + '" decoding="async">' +
      (i === tur.gorseller.length - 1 ? '<span class="td-galeri-tumu">+ Tüm fotoğraflar</span>' : "") +
      "</button>";
  }).join("");

  // Işık kutusu (yerel <dialog>: Esc ile kapanır, odak tuzağı tarayıcıda yerleşik)
  const ik = $("tdIsikKutusu");
  let ikIdx = 0;
  let ikDonus = null;
  function ikGoster(i) {
    ikIdx = (i + tur.gorseller.length) % tur.gorseller.length;
    const g = tur.gorseller[ikIdx];
    $("tdIkGorsel").src = g.src;
    $("tdIkGorsel").alt = g.alt;
    $("tdIkAciklama").textContent = g.alt + " · " + (ikIdx + 1) + " / " + tur.gorseller.length;
  }
  galeri.addEventListener("click", function (e) {
    const btn = e.target.closest(".td-galeri-oge");
    if (!btn || !ik || typeof ik.showModal !== "function") return;
    ikDonus = btn;
    ikGoster(parseInt(btn.getAttribute("data-idx"), 10) || 0);
    ik.showModal();
    $("tdIkKapat").focus();
  });
  if (ik) {
    $("tdIkKapat").addEventListener("click", function () { ik.close(); });
    $("tdIkOnceki").addEventListener("click", function () { ikGoster(ikIdx - 1); });
    $("tdIkSonraki").addEventListener("click", function () { ikGoster(ikIdx + 1); });
    ik.addEventListener("keydown", function (e) {
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") ikGoster(ikIdx + (rtl ? -1 : 1));
      if (e.key === "ArrowLeft") ikGoster(ikIdx + (rtl ? 1 : -1));
    });
    ik.addEventListener("click", function (e) { if (e.target === ik) ik.close(); });
    ik.addEventListener("close", function () { if (ikDonus) ikDonus.focus(); });
  }

  // ---------------------------------------------------------------------------
  // 5. SEKME İÇERİKLERİ
  // ---------------------------------------------------------------------------
  $("tdProgram").innerHTML = tur.program.map(function (g, i) {
    return '<li class="td-gun" style="--sira:' + i + '"><span class="td-gun-no" aria-hidden="true">' + (i + 1) + '</span><div><h3>' + (i + 1) + ". Gün · " + kacis(g.baslik) + "</h3><p>" + kacis(g.metin) + "</p></div></li>";
  }).join("");
  // Program çizelgesi görünür olunca dikey rota çizilir, günler sırayla belirir
  (function () {
    const cizelge = $("tdProgram");
    if (!cizelge || !("IntersectionObserver" in window)) return;
    cizelge.classList.add("td-cizim-hazir");
    const goz = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { cizelge.classList.add("td-cizildi"); goz.disconnect(); }
    }, { threshold: 0.15 });
    goz.observe(cizelge);
  })();
  $("tdDahil").innerHTML = tur.dahil.map(function (d) { return "<li>" + kacis(d) + "</li>"; }).join("");
  $("tdHaric").innerHTML = tur.haric.map(function (d) { return "<li>" + kacis(d) + "</li>"; }).join("");

  $("tdOtel").innerHTML =
    '<div class="td-otel-kart">' +
      '<img src="' + tur.gorseller[0].src + '" alt="' + kacis(tur.otel.ad) + '" loading="lazy" decoding="async">' +
      '<div class="td-otel-govde">' +
        '<div class="td-otel-yildiz" aria-label="' + tur.otel.yildiz + ' yıldızlı otel">' + "★".repeat(tur.otel.yildiz) + "</div>" +
        "<h3>" + kacis(tur.otel.ad) + "</h3>" +
        '<p class="td-otel-konum">' + kacis(tur.otel.konum) + "</p>" +
        '<ul class="td-otel-ozellik">' + tur.otel.ozellikler.map(function (o) { return "<li>" + kacis(o) + "</li>"; }).join("") + "</ul>" +
      "</div>" +
    "</div>" +
    '<div class="td-oda-izgara">' + ODA_TIPLERI.map(function (o) {
      return '<div class="td-oda"><strong>' + o.ad + "</strong><span>" + (o.farkGecelik ? "+" + '<b data-usd="' + o.farkGecelik + '">' + para(o.farkGecelik) + "</b> / gece" : "Fiyata dahil") + "</span></div>";
    }).join("") + "</div>";

  const pratikEtiket = { vize: "Vize", para: "Para Birimi", saat: "Saat Dilimi", priz: "Priz & Voltaj", dil: "Dil", sezon: "En İyi Dönem", kiyafet: "Kıyafet", acil: "Acil Numara" };
  $("tdPratik").innerHTML = Object.keys(pratikEtiket).map(function (k) {
    return '<div class="td-pratik-oge"><span>' + pratikEtiket[k] + "</span><strong>" + kacis(tur.pratik[k]) + "</strong></div>";
  }).join("");

  const dagilim = [5, 4, 3, 2, 1].map(function (y) {
    const say = tur.yorumlar.filter(function (r) { return r.puan === y; }).length;
    const oran = Math.round((say / tur.yorumlar.length) * 100);
    return '<div class="td-dagilim-satir"><span>' + y + ' ★</span><span class="td-dagilim-bar"><i style="--oran:' + oran + '%"></i></span><span>%' + oran + "</span></div>";
  }).join("");
  $("tdYorumOzet").innerHTML =
    '<div class="td-yorum-skor"><strong>' + tur.puan.toFixed(1) + "</strong>" + yildizlar(tur.puan) + "<span>" + TK("%s doğrulanmış değerlendirme", tur.yorumSayisi) + "</span></div>" +
    '<div class="td-dagilim">' + dagilim + "</div>";
  $("tdYorumlar").innerHTML = tur.yorumlar.map(function (r) {
    return '<figure class="td-yorum"><blockquote>“' + kacis(r.metin) + '”</blockquote><figcaption>' + yildizlar(r.puan) + "<strong>" + kacis(r.ad) + "</strong><span>" + kacis(r.sehir) + "</span></figcaption></figure>";
  }).join("");

  // Erişilebilir sekmeler (ok tuşları, Home/End)
  const sekmeler = Array.from(document.querySelectorAll(".td-sekme"));
  function sekmeSec(btn, odakla) {
    sekmeler.forEach(function (s) {
      const secili = s === btn;
      s.classList.toggle("aktif", secili);
      s.setAttribute("aria-selected", secili ? "true" : "false");
      s.tabIndex = secili ? 0 : -1;
      const panel = $(s.getAttribute("aria-controls"));
      if (panel) panel.hidden = !secili;
    });
    if (odakla) btn.focus();
  }
  sekmeler.forEach(function (s, i) {
    s.addEventListener("click", function () { sekmeSec(s, false); });
    s.addEventListener("keydown", function (e) {
      const rtl = document.documentElement.dir === "rtl";
      let hedef = null;
      if (e.key === (rtl ? "ArrowLeft" : "ArrowRight")) hedef = sekmeler[(i + 1) % sekmeler.length];
      if (e.key === (rtl ? "ArrowRight" : "ArrowLeft")) hedef = sekmeler[(i - 1 + sekmeler.length) % sekmeler.length];
      if (e.key === "Home") hedef = sekmeler[0];
      if (e.key === "End") hedef = sekmeler[sekmeler.length - 1];
      if (hedef) { e.preventDefault(); sekmeSec(hedef, true); }
    });
  });

  // ---------------------------------------------------------------------------
  // 6. REZERVASYON KARTI & CANLI FİYAT
  // ---------------------------------------------------------------------------
  const tarihSec = $("tdTarih");
  const odaSec = $("tdOda");
  const yetiskinEl = $("tdYetiskin");
  const cocukEl = $("tdCocuk");
  const sigortaEl = $("tdSigorta");
  const transferEl = $("tdTransfer");

  // Önümüzdeki 8 kalkış tarihi (turun haftalık kalkış günlerine göre)
  const bugun = new Date();
  const tarihler = [];
  for (let g = 3; tarihler.length < 8 && g < 90; g++) {
    const d = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() + g);
    if (tur.kalkisGunleri.indexOf(d.getDay()) !== -1) tarihler.push(d);
  }
  // Tarih, oda ve puan metinleri dile göre yeniden çizilebilir (seçimler korunur)
  function secenekleriCiz() {
    const seciliTarih = tarihSec.value, seciliOda = odaSec.value;
    tarihSec.innerHTML = tarihler.map(function (d, i) {
      const kontenjan = [4, 9, 2, 12, 6, 14, 3, 10][i];
      const etiket = tarihMetni(d) + (kontenjan <= 4 ? " · " + TK("Son %s yer", kontenjan) : "");
      return '<option value="' + d.toISOString().slice(0, 10) + '">' + kacis(etiket) + "</option>";
    }).join("");
    odaSec.innerHTML = ODA_TIPLERI.map(function (o) {
      return '<option value="' + o.id + '">' + kacis(T(o.ad)) + (o.farkGecelik ? " (+" + para(o.farkGecelik) + T("/gece") + ")" : "") + "</option>";
    }).join("");
    if (seciliTarih) tarihSec.value = seciliTarih;
    if (seciliOda) odaSec.value = seciliOda;
    $("tdRezPuan").textContent = "★ " + tur.puan.toFixed(1) + " · " + TK("%s değerlendirme", tur.yorumSayisi);
  }
  secenekleriCiz();
  $("tdBazFiyat").setAttribute("data-usd", String(tur.fiyat));

  function sinirla(el) {
    const min = parseInt(el.min, 10) || 0;
    const max = parseInt(el.max, 10) || 9;
    let v = parseInt(el.value, 10);
    if (isNaN(v)) v = min;
    el.value = String(Math.min(max, Math.max(min, v)));
    return parseInt(el.value, 10);
  }

  let sonHesap = null;
  function hesapla() {
    const yetiskin = sinirla(yetiskinEl);
    const cocuk = sinirla(cocukEl);
    const oda = ODA_TIPLERI.find(function (o) { return o.id === odaSec.value; }) || ODA_TIPLERI[0];
    const kisi = yetiskin + cocuk;
    const turTutar = tur.fiyat * yetiskin + tur.fiyat * COCUK_ORANI * cocuk;
    const odaAdedi = oda.id === "tek" ? yetiskin : Math.ceil(yetiskin / 2);
    const odaTutar = oda.farkGecelik * tur.gece * odaAdedi;
    const sigorta = sigortaEl.checked ? 18 * kisi : 0;
    const transfer = transferEl.checked ? 45 * Math.ceil(kisi / 3) : 0;
    const toplam = turTutar + odaTutar + sigorta + transfer;
    const onceki = sonHesap ? sonHesap.toplam : toplam;

    const satirlar = [[TK("%s yetişkin", yetiskin) + " × " + para(tur.fiyat), tur.fiyat * yetiskin]];
    if (cocuk) satirlar.push([TK("%s çocuk (%50 indirimli)", cocuk), tur.fiyat * COCUK_ORANI * cocuk]);
    if (odaTutar) satirlar.push([TK("%s farkı", T(oda.ad)), odaTutar]);
    if (sigorta) satirlar.push([T("Seyahat sigortası"), sigorta]);
    if (transfer) satirlar.push([T("VIP transfer"), transfer]);
    $("tdDokum").innerHTML = satirlar.map(function (s) { return "<dt>" + kacis(s[0]) + "</dt><dd>" + para(s[1]) + "</dd>"; }).join("");

    toplamiSay(onceki, toplam);
    $("tdBazFiyat").textContent = para(tur.fiyat);
    document.querySelectorAll(".td-rez-ekstra em[data-usd], .td-oda b[data-usd]").forEach(function (el) {
      el.textContent = para(parseFloat(el.getAttribute("data-usd")));
    });
    sonHesap = { yetiskin: yetiskin, cocuk: cocuk, oda: oda, toplam: toplam };
  }

  // Toplam fiyat değişince eski değerden yeniye sayarak akar; kart kısa bir altın vurgu alır
  let sayimKare = 0;
  function toplamiSay(eski, yeni) {
    const yaz = function (d) { $("tdToplam").textContent = para(d); $("tdMobilToplam").textContent = para(d); };
    cancelAnimationFrame(sayimKare);
    if (eski === yeni || document.body.classList.contains("ft-sakin-mod")) { yaz(yeni); return; }
    const kart = $("tdRezervasyon");
    if (kart) { kart.classList.remove("td-fiyat-nabiz"); void kart.offsetWidth; kart.classList.add("td-fiyat-nabiz"); }
    const bas = performance.now(), sure = 520;
    (function adim(simdi) {
      const o = Math.min(1, (simdi - bas) / sure);
      const e = 1 - Math.pow(1 - o, 3);
      yaz(o < 1 ? Math.round(eski + (yeni - eski) * e) : yeni);
      if (o < 1) sayimKare = requestAnimationFrame(adim);
    })(bas);
  }

  document.querySelectorAll(".td-sayac-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      const inp = $(b.closest(".td-sayac").getAttribute("data-hedef"));
      inp.value = String((parseInt(inp.value, 10) || 0) + parseInt(b.getAttribute("data-yon"), 10));
      hesapla();
    });
  });
  [tarihSec, odaSec, yetiskinEl, cocukEl, sigortaEl, transferEl].forEach(function (el) {
    el.addEventListener("change", hesapla);
    el.addEventListener("input", hesapla);
  });
  window.addEventListener("ft:kurDegisti", function () { secenekleriCiz(); hesapla(); });
  window.addEventListener("ft:dilDegisti", function () { secenekleriCiz(); hesapla(); });
  hesapla();

  function sepetUrunu() {
    const h = sonHesap;
    const kisiMetin = h.yetiskin + " yetişkin" + (h.cocuk ? " + " + h.cocuk + " çocuk" : "");
    return {
      id: "tur-detay-" + anahtar + "-" + tarihSec.value + "-" + h.oda.id + "-" + h.yetiskin + "-" + h.cocuk,
      baslik: tur.ad,
      bolge: tur.ulke + " · " + tarihSec.options[tarihSec.selectedIndex].text.split(" · ")[0],
      img: tur.gorseller[0].src,
      fiyatUsd: Math.round(h.toplam),
      sure: tur.gun + " Gün / " + tur.gece + " Gece · " + kisiMetin + " · " + h.oda.ad
    };
  }

  $("tdSepeteEkleBtn").addEventListener("click", function () {
    if (typeof window.ftDinamikSepeteEkle === "function") window.ftDinamikSepeteEkle(sepetUrunu(), this);
  });
  $("tdRezForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (typeof window.ftDinamikSepeteEkle === "function") window.ftDinamikSepeteEkle(sepetUrunu(), $("tdRezervasyonBtn"));
    setTimeout(function () { window.location.href = "sepet.html"; }, 650);
  });

  // ---------------------------------------------------------------------------
  // 7. BENZER TURLAR
  // ---------------------------------------------------------------------------
  $("tdBenzer").innerHTML = Object.keys(TUR_VERISI).filter(function (k) { return k !== anahtar; }).map(function (k) {
    const t = TUR_VERISI[k];
    return '<a class="td-benzer-kart" href="tur-detay.html?tur=' + k + '">' +
      '<span class="td-benzer-gorsel"><img src="' + t.gorseller[0].src + '" alt="" loading="lazy" decoding="async"></span>' +
      '<span class="td-benzer-govde">' +
        '<span class="td-benzer-bolge"><img src="' + t.bayrak + '" alt="" class="bayrak-simge"> ' + kacis(t.ulke + " · " + t.sehir) + "</span>" +
        "<strong>" + kacis(t.ad) + "</strong>" +
        '<span class="td-benzer-alt"><span>' + t.gun + " Gün / " + t.gece + ' Gece</span><b data-usd="' + t.fiyat + '">' + para(t.fiyat) + "</b></span>" +
      "</span></a>";
  }).join("");
  window.addEventListener("ft:kurDegisti", function () {
    document.querySelectorAll(".td-benzer-alt b[data-usd]").forEach(function (el) {
      el.textContent = para(parseFloat(el.getAttribute("data-usd")));
    });
  });

  // ---------------------------------------------------------------------------
  // 8. MOBİL CTA: Rezervasyon kartı ekrandayken gizlenir
  // ---------------------------------------------------------------------------
  const mobilCta = $("tdMobilCta");
  const rezKart = $("tdRezervasyon");
  if ("IntersectionObserver" in window && mobilCta && rezKart) {
    new IntersectionObserver(function (girdiler) {
      mobilCta.classList.toggle("gizli", girdiler[0].isIntersecting);
    }, { threshold: 0.15 }).observe(rezKart);
  }

  // ---------------------------------------------------------------------------
  // 9. SON İNCELENEN TURLAR (turlar & profil şeridi okur) — en fazla 4, en yeni başta
  // ---------------------------------------------------------------------------
  try {
    const SB = "ft_son_bakilan";
    let liste = JSON.parse(localStorage.getItem(SB) || "[]");
    if (!Array.isArray(liste)) liste = [];
    liste = liste.filter(function (x) { return x && x.k !== anahtar; });
    liste.unshift({ k: anahtar, ad: tur.ad, ulke: tur.ulke, sehir: tur.sehir, bayrak: tur.bayrak, img: tur.gorseller[0].src, fiyat: tur.fiyat, gun: tur.gun, gece: tur.gece, t: Date.now() });
    localStorage.setItem(SB, JSON.stringify(liste.slice(0, 4)));
  } catch (e) {}

  // ---------------------------------------------------------------------------
  // 10. FİYAT ALARMI: üye ise profiline, misafirse e-postayla yerel listeye
  // ---------------------------------------------------------------------------
  (function () {
    const btn = $("tdFiyatAlarm");
    const form = $("tdAlarmForm");
    if (!btn || !form) return;
    const t = function (m) { return typeof window.ftCevir === "function" ? window.ftCevir(m) : m; };
    const bildir = function (m) { if (window.ftSayfa && window.ftSayfa.toast) window.ftSayfa.toast(m); };
    const uyeAl = function () { try { return window.ftAuth && window.ftAuth.aktifUyeAl ? window.ftAuth.aktifUyeAl() : null; } catch (e) { return null; } };
    const kayit = { k: anahtar, ad: tur.ad, fiyat: tur.fiyat, t: Date.now() };

    function durumCiz() {
      const uye = uyeAl();
      let var_ = false;
      if (uye) var_ = (uye.fiyatAlarmlari || []).some(function (a) { return a.k === anahtar; });
      else { try { var_ = JSON.parse(localStorage.getItem("ft_fiyat_alarmlari") || "[]").some(function (a) { return a.k === anahtar; }); } catch (e) {} }
      btn.classList.toggle("aktif", var_);
      btn.setAttribute("aria-pressed", var_ ? "true" : "false");
      btn.querySelector("span:last-child").textContent = t(var_ ? "Alarm Kurulu" : "Fiyat Alarmı");
    }

    btn.addEventListener("click", function () {
      const uye = uyeAl();
      if (uye) {
        const l = uye.fiyatAlarmlari || [];
        const i = l.findIndex(function (a) { return a.k === anahtar; });
        if (i > -1) { l.splice(i, 1); bildir(t("Fiyat alarmı kaldırıldı")); }
        else { l.push(kayit); uye.bildirim = Object.assign({}, uye.bildirim, { fiyat: true }); bildir(t("Fiyat alarmı kuruldu. Fiyat düşünce profilinize ve e-postanıza bildireceğiz.")); }
        uye.fiyatAlarmlari = l;
        window.ftAuth.uyeGuncelle(uye);
        durumCiz();
        return;
      }
      const ac = form.hidden;
      form.hidden = !ac;
      btn.setAttribute("aria-expanded", ac ? "true" : "false");
      if (ac) $("tdAlarmEposta").focus();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const inp = $("tdAlarmEposta");
      const re = (window.ftSayfa && window.ftSayfa.EPOSTA_RE) || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!re.test(inp.value.trim())) { inp.classList.add("is-invalid"); inp.focus(); return; }
      inp.classList.remove("is-invalid");
      let l = [];
      try { l = JSON.parse(localStorage.getItem("ft_fiyat_alarmlari") || "[]"); } catch (er) {}
      l = l.filter(function (a) { return a.k !== anahtar; });
      l.push(Object.assign({ e: inp.value.trim() }, kayit));
      localStorage.setItem("ft_fiyat_alarmlari", JSON.stringify(l));
      form.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      bildir(t("Fiyat alarmı kuruldu. Fiyat düşünce e-posta ile haber vereceğiz."));
      durumCiz();
    });
    window.addEventListener("ft:dilDegisti", durumCiz);
    durumCiz();
  })();

  // ---------------------------------------------------------------------------
  // 11. YAPISAL VERİ (JSON-LD): arama motorları için tur ürünü + teklif + puan
  // ---------------------------------------------------------------------------
  try {
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: tur.ad,
      description: tur.ozet,
      image: tur.gorseller.map(function (g) { return new URL(g.src, document.baseURI).href; }),
      brand: { "@type": "Brand", name: "Ferhat Turizm" },
      aggregateRating: { "@type": "AggregateRating", ratingValue: tur.puan, reviewCount: tur.yorumSayisi },
      offers: { "@type": "Offer", price: tur.fiyat, priceCurrency: "USD", availability: "https://schema.org/InStock", url: window.location.href }
    });
    document.head.appendChild(ld);
  } catch (e) {}

  // Dil seçiliyse dinamik içerikleri de çevir
  if (typeof window.ftDilUygula === "function" && typeof window.ftAktifDil === "function" && window.ftAktifDil() !== "tr") {
    window.ftDilUygula(window.ftAktifDil());
  }
});
