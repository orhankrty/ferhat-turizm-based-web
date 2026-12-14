// =============================================================================
// FERHAT TURİZM — BİLET AL & REZERVASYON SİHİRBAZI (bilet-detay.html)
// 6 adım: Sefer → Tarife → Koltuk → Ekstralar → Yolcular → Onay.
// Çok kabinli koltuk haritası (A320neo · 737-800 · E195-E2 · Travego · Sprinter),
// yolcu başına koltuk atama, tek fiyat motoru ve sepete aktarma.
// Ortak yardımcılar script.js'ten gelir: ftParaBicimle, ftDinamikSepeteEkle,
// ftMiniToast, ftIkon, ftAuth, ftCevir (i18n).
// =============================================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  const form = document.getElementById("biletRezervasyonForm");
  const haritaEl = document.getElementById("bdKoltukHaritasi");
  if (!form || !haritaEl) return;

  // ---------------------------------------------------------------------------
  // Yardımcılar
  // ---------------------------------------------------------------------------
  const $ = function (id) { return document.getElementById(id); };
  const $$ = function (sec, kok) { return Array.prototype.slice.call((kok || document).querySelectorAll(sec)); };
  const t = function (s) { return typeof window.ftCevir === "function" ? window.ftCevir(s) : s; };
  const para = function (usd) {
    return typeof window.ftParaBicimle === "function" ? window.ftParaBicimle(usd, false) : "$" + Math.round(usd);
  };
  const ikon = function (ad, boyut) {
    return typeof window.ftIkon === "function" ? window.ftIkon(ad, boyut || 16) : "";
  };
  const kacis = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  const sakinMi = function () { return document.body.classList.contains("ft-sakin-mod"); };
  const toast = function (m) { if (typeof window.ftMiniToast === "function") window.ftMiniToast(m); };
  const dilKod = function () { return typeof window.ftAktifDil === "function" ? window.ftAktifDil() : "tr"; };
  const YEREL = { tr: "tr-TR", en: "en-GB", az: "az-Latn-AZ", ar: "ar-EG" };

  // Sabit tohumlu sözde rastgele üreteç: aynı sefer her açılışta aynı doluluğu gösterir
  function ozet(metin) {
    let h = 2166136261;
    for (let i = 0; i < metin.length; i++) { h ^= metin.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function uretec(tohum) {
    let a = tohum >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Tarih yardımcıları (UTC ile saat dilimi kaymasından korunur)
  function tarihOku(s) { const p = String(s).split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function tarihYaz(d) { return d.toISOString().slice(0, 10); }
  function gunEkle(s, n) { const d = tarihOku(s); d.setUTCDate(d.getUTCDate() + n); return tarihYaz(d); }
  function tarihBicim(s, ayar) {
    try { return tarihOku(s).toLocaleDateString(YEREL[dilKod()] || "tr-TR", Object.assign({ timeZone: "UTC" }, ayar)); }
    catch (e) { return s; }
  }
  const BUGUN = tarihYaz(new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())));

  function sureYaz(dk) {
    const g = Math.floor(dk / 1440), s = Math.floor((dk % 1440) / 60), d = dk % 60;
    if (g > 0) return g + t("g") + " " + s + t("s");
    return s + t("s") + (d ? " " + d + t("dk") : "");
  }
  function saatEkle(saat, dk) {
    const p = saat.split(":");
    const top = (+p[0]) * 60 + (+p[1]) + dk;
    const gun = Math.floor(top / 1440);
    const kalan = top % 1440;
    return { saat: String(Math.floor(kalan / 60)).padStart(2, "0") + ":" + String(kalan % 60).padStart(2, "0"), gun: gun };
  }

  // ---------------------------------------------------------------------------
  // Veri: şehirler, rota süreleri, sefer saatleri, araçlar ve kabinler
  // ---------------------------------------------------------------------------
  const SEHIR = {
    baku: { ad: "Bakü", iata: "GYD", hava: "Haydar Aliyev Havalimanı", kara: "Bakü Uluslararası Otogarı", bayrak: "assets/img/bayrak-azerbaycan.svg" },
    dubai: { ad: "Dubai", iata: "DXB", hava: "Dubai Uluslararası · Terminal 3", kara: "Al Ghubaiba VIP Terminali", bayrak: "assets/img/bayrak-bae.svg" },
    riyad: { ad: "Riyad", iata: "RUH", hava: "Kral Halid Havalimanı", kara: "Al Olaya VIP Terminali", bayrak: "assets/img/bayrak-suudi.svg" },
    kahire: { ad: "Kahire", iata: "CAI", hava: "Kahire Uluslararası · Terminal 3", kara: "Almaza VIP Terminali", bayrak: "assets/img/bayrak-misir.svg" }
  };
  const SEHIR_SIRA = ["baku", "dubai", "riyad", "kahire"];

  // [uçuş dakikası, karayolu dakikası]
  const SURE = {
    "baku-dubai": [195, 2220], "baku-riyad": [210, 2400], "baku-kahire": [250, 3000],
    "dubai-riyad": [110, 585], "dubai-kahire": [225, 1710], "riyad-kahire": [155, 1260]
  };
  function rotaSure(a, b) { return SURE[a + "-" + b] || SURE[b + "-" + a] || [200, 900]; }

  const SLOTLAR = {
    ucak: [
      { saat: "07:45", etiket: "Sabah Seferi", arac: "e195", kat: 0.92 },
      { saat: "10:30", etiket: "Öğle Seferi", arac: "a320", kat: 1, rozet: "En çok tercih edilen" },
      { saat: "18:15", etiket: "Akşam Seferi", arac: "b738", kat: 1.12 }
    ],
    otobus: [
      { saat: "08:00", etiket: "Sabah Konvoyu", arac: "travego", kat: 1, rozet: "En çok tercih edilen" },
      { saat: "14:30", etiket: "Öğleden Sonra", arac: "sprinter", kat: 1.18 },
      { saat: "22:00", etiket: "Gece Konvoyu", arac: "travego", kat: 0.9 }
    ],
    kombine: [
      { saat: "07:45", etiket: "Sabah Paketi", arac: "a320", kat: 0.95 },
      { saat: "10:30", etiket: "Öğle Paketi", arac: "a320", kat: 1, rozet: "En çok tercih edilen" },
      { saat: "18:15", etiket: "Akşam Paketi", arac: "b738", kat: 1.1 }
    ]
  };

  const OZ = {
    business: ["Tam yatar koltuk · 170°", "114 cm diz mesafesi", "Priz + USB-C · kişisel ekran", "Öncelikli biniş ve ikram"],
    ekstra: ["86 cm diz mesafesi", "Önden iniş ve biniş", "USB-C şarj"],
    standart: ["79 cm diz mesafesi", "USB-C şarj", "Uydu Wi-Fi"],
    panoramik: ["Panoramik ön cam manzarası", "Geniş bacak alanı", "Priz + USB-C"],
    otobusVip: ["Masaj fonksiyonlu deri koltuk", "10\" kişisel ekran", "Uydu Wi-Fi · priz"],
    sprinter: ["Kaptan koltuğu konforu", "Tekli koltuk · her biri cam kenarı", "Mini bar · priz"]
  };

  const ARACLAR = {
    a320: {
      tur: "ucak", ad: "Airbus A320neo", lakap: "Gökbörü", ozet: "Business 2+2 · Ekonomi 3+3",
      kabinler: [
        { kod: "bus", ad: "Business", sinif: "business", ilk: 1, son: 3, duzen: "AC|DF", ucret: 45, oz: OZ.business },
        { kod: "ext", ad: "Ekstra Diz Mesafesi", sinif: "ekstra", ilk: 4, son: 6, duzen: "ABC|DEF", ucret: 18, oz: OZ.ekstra },
        { kod: "eko", ad: "Ekonomi", sinif: "standart", ilk: 7, son: 22, duzen: "ABC|DEF", ucret: 0, oz: OZ.standart }
      ],
      cikis: [11, 12], besik: [7], servis: [{ sonra: 3, ad: "Mutfak · WC" }], on: "Kokpit", arka: "Arka mutfak · 2 WC"
    },
    b738: {
      tur: "ucak", ad: "Boeing 737-800", lakap: "Nil Şahini", ozet: "Business 2+2 · Ekonomi 3+3",
      kabinler: [
        { kod: "bus", ad: "Business", sinif: "business", ilk: 1, son: 3, duzen: "AC|DF", ucret: 45, oz: OZ.business },
        { kod: "ext", ad: "Ekstra Diz Mesafesi", sinif: "ekstra", ilk: 4, son: 5, duzen: "ABC|DEF", ucret: 18, oz: OZ.ekstra },
        { kod: "eko", ad: "Ekonomi", sinif: "standart", ilk: 6, son: 24, duzen: "ABC|DEF", ucret: 0, oz: OZ.standart }
      ],
      cikis: [14, 15], besik: [6], servis: [{ sonra: 3, ad: "Mutfak · WC" }], on: "Kokpit", arka: "Arka mutfak · 2 WC"
    },
    e195: {
      tur: "ucak", ad: "Embraer E195-E2", lakap: "Körfez Yıldızı", ozet: "Business 1+2 · Ekonomi 2+2",
      kabinler: [
        { kod: "bus", ad: "Business", sinif: "business", ilk: 1, son: 3, duzen: "A|DF", ucret: 40, oz: OZ.business },
        { kod: "ext", ad: "Ekstra Diz Mesafesi", sinif: "ekstra", ilk: 4, son: 5, duzen: "AC|DF", ucret: 15, oz: OZ.ekstra },
        { kod: "eko", ad: "Ekonomi", sinif: "standart", ilk: 6, son: 17, duzen: "AC|DF", ucret: 0, oz: OZ.standart }
      ],
      cikis: [10], besik: [6], servis: [{ sonra: 3, ad: "Mutfak · WC" }], on: "Kokpit", arka: "Arka mutfak · WC"
    },
    travego: {
      tur: "otobus", ad: "Mercedes-Benz Travego", lakap: "2+1 VIP", ozet: "Panoramik ön sıra · 2+1 VIP",
      kabinler: [
        { kod: "pan", ad: "Panoramik Ön Sıra", sinif: "tekli", ilk: 1, son: 1, duzen: "AB|C", ucret: 15, oz: OZ.panoramik },
        { kod: "vip", ad: "VIP Konfor", sinif: "standart", ilk: 2, son: 13, duzen: "AB|C", ucret: 0, tekli: { harf: "C", ucret: 10 }, oz: OZ.otobusVip }
      ],
      cikis: [], besik: [], bosluk: { "7C": "Orta kapı" }, servis: [{ sonra: 6, ad: "İkram istasyonu" }], on: "Kaptan · ön kapı", arka: "WC · bagaj bölümü"
    },
    sprinter: {
      tur: "otobus", ad: "Mercedes-Benz Sprinter", lakap: "VIP 1+1", ozet: "8 sıra tekli VIP koltuk",
      kabinler: [
        { kod: "on", ad: "Kaptan Arkası Ön Sıra", sinif: "tekli", ilk: 1, son: 1, duzen: "A|C", ucret: 8, oz: OZ.panoramik },
        { kod: "vip", ad: "VIP Tekli Koltuk", sinif: "standart", ilk: 2, son: 8, duzen: "A|C", ucret: 0, oz: OZ.sprinter }
      ],
      cikis: [], besik: [], servis: [], on: "Kaptan · ön kapı", arka: "Bagaj bölümü"
    }
  };
  function onerilenSlot(mod) {
    const i = SLOTLAR[mod].findIndex(function (s) { return !!s.rozet; });
    return i < 0 ? 0 : i;
  }
  const MOD_ARACLARI = { ucak: ["a320", "b738", "e195"], otobus: ["travego", "sprinter"], kombine: ["a320", "b738", "e195"] };
  const URL_ARAC = { ucak1: "a320", ucak2: "b738", ucak3: "e195" };

  const TARIFE = {
    eco: { ad: "Eco Standart", fark: 0 },
    plus: { ad: "Avantaj Plus", fark: 20 },
    vip: { ad: "Business VIP", fark: 120 }
  };
  const ADIM_ADLARI = ["Sefer Seçimi", "Tarife Seçimi", "Koltuk Seçimi", "Ekstra Hizmetler", "Yolcu Bilgileri", "Onay ve Ödeme"];
  const CIKIS_UCRET = 12;
  const ECO_SECIM_UCRET = 6;
  const KOMBINE_FARK = 90;
  const VERGI = { koltuklu: 25, bebek: 5 };

  // ---------------------------------------------------------------------------
  // Durum
  // ---------------------------------------------------------------------------
  const durum = {
    adim: 1, enIleri: 1,
    mod: "ucak", kalkis: "baku", varis: "dubai",
    gidisDonus: false, gidis: gunEkle(BUGUN, 10), donus: gunEkle(BUGUN, 17),
    yolcu: { yetiskin: 1, cocuk: 0, bebek: 0 },
    slot: 1, sirala: "onerilen",
    arac: null,
    tarife: "plus",
    atamalar: [], aktifYolcu: 0, filtre: "hepsi", odakNo: null,
    yolcuBilgi: [],
    mil: false, kilit: false, kupon: 0, kuponKod: ""
  };

  // ---------------------------------------------------------------------------
  // URL ön seçimi (?hat=baku-dubai · ?sefer=riyad-dubai-otobus · ?tur=kahire · ?arac=ucak2)
  // ---------------------------------------------------------------------------
  try {
    const p = new URLSearchParams(window.location.search);
    const hat = (p.get("hat") || p.get("sefer") || "").toLowerCase();
    const tur = (p.get("tur") || "").toLowerCase();
    const arac = (p.get("arac") || "").toLowerCase();
    if (hat.indexOf("-") > -1) {
      const parca = hat.split("-");
      if (SEHIR[parca[0]]) durum.kalkis = parca[0];
      if (SEHIR[parca[1]] && parca[1] !== durum.kalkis) durum.varis = parca[1];
      if (parca[2] === "otobus" || parca[2] === "kara") durum.mod = "otobus";
      if (parca[2] === "kombine" || parca[2] === "vip") durum.mod = "kombine";
    } else if (SEHIR[tur]) {
      durum.varis = tur;
      durum.kalkis = tur === "baku" ? "dubai" : "baku";
    }
    if (URL_ARAC[arac]) {
      durum.mod = "ucak";
      durum.slot = SLOTLAR.ucak.findIndex(function (s) { return s.arac === URL_ARAC[arac]; });
      durum.arac = URL_ARAC[arac];
    }
    const mod = (p.get("ulasim") || p.get("mod") || "").toLowerCase();
    if (mod === "otobus" || mod === "kombine" || mod === "ucak") durum.mod = mod;
  } catch (e) {}
  if (durum.kalkis === durum.varis) durum.varis = SEHIR_SIRA.find(function (s) { return s !== durum.kalkis; });

  // ---------------------------------------------------------------------------
  // Sefer üretimi
  // ---------------------------------------------------------------------------
  function rotaNo() {
    return SEHIR_SIRA.indexOf(durum.kalkis) * 4 + SEHIR_SIRA.indexOf(durum.varis);
  }
  function gunKatsayi(tarih) {
    return 0.86 + (ozet(tarih + durum.kalkis + durum.varis + durum.mod) % 33) / 100;
  }
  function seferKodu(i) {
    const n = 100 + rotaNo() * 50 + i * 7;
    return (durum.mod === "otobus" ? "FTK-" : durum.mod === "kombine" ? "FTV-" : "FT-") + n;
  }
  function seferFiyat(slot, tarih) {
    const sure = rotaSure(durum.kalkis, durum.varis);
    let baz;
    if (durum.mod === "otobus") baz = 35 + (sure[1] / 60) * 3.2;
    else baz = 60 + sure[0] * 0.28;
    return Math.round(baz * slot.kat * gunKatsayi(tarih));
  }
  function seferler(tarih) {
    const sure = rotaSure(durum.kalkis, durum.varis);
    const dk = durum.mod === "otobus" ? sure[1] : sure[0];
    return SLOTLAR[durum.mod].map(function (s, i) {
      const kod = seferKodu(i);
      const varis = saatEkle(s.saat, dk);
      const harita = koltuklariKur(s.arac, kod + tarih);
      return {
        i: i, kod: kod, saat: s.saat, varis: varis.saat, gunFarki: varis.gun, dk: dk,
        etiket: s.etiket, rozet: s.rozet || "", arac: s.arac,
        fiyat: seferFiyat(s, tarih) + (durum.mod === "kombine" ? KOMBINE_FARK : 0),
        bos: harita.bos
      };
    });
  }
  function aktifSefer() {
    const liste = seferler(durum.gidis);
    return liste[Math.max(0, Math.min(liste.length - 1, durum.slot))];
  }
  function aktifAracKod() {
    const izinli = MOD_ARACLARI[durum.mod];
    if (durum.arac && izinli.indexOf(durum.arac) > -1) return durum.arac;
    return aktifSefer().arac;
  }

  // ---------------------------------------------------------------------------
  // Koltuk haritası verisi
  // ---------------------------------------------------------------------------
  const haritaOnbellek = {};
  function koltuklariKur(aracKod, tohum) {
    const anahtar = aracKod + "|" + tohum;
    if (haritaOnbellek[anahtar]) return haritaOnbellek[anahtar];
    const arac = ARACLAR[aracKod];
    const rnd = uretec(ozet(anahtar));
    const siralar = [];
    const harita = {};
    let toplam = 0, bos = 0;
    arac.kabinler.forEach(function (kabin) {
      const yanlar = kabin.duzen.split("|");
      const doluluk = kabin.sinif === "business" ? 0.48 : kabin.sinif === "tekli" ? 0.5 : 0.4;
      for (let s = kabin.ilk; s <= kabin.son; s++) {
        const cikis = arac.cikis.indexOf(s) > -1;
        const besik = arac.besik.indexOf(s) > -1;
        const sira = { no: s, kabin: kabin, cikis: cikis, besik: besik, yanlar: [] };
        yanlar.forEach(function (harfler, yi) {
          const yan = [];
          harfler.split("").forEach(function (harf, hi) {
            const no = s + harf;
            if (arac.bosluk && arac.bosluk[no]) { yan.push({ bosluk: arac.bosluk[no] }); return; }
            const tek = harfler.length === 1;
            let konum;
            if (tek) konum = "tekli";
            else if (yi === 0) konum = hi === 0 ? "cam" : (hi === harfler.length - 1 ? "koridor" : "orta");
            else konum = hi === harfler.length - 1 ? "cam" : (hi === 0 ? "koridor" : "orta");
            let ucret = kabin.ucret;
            if (kabin.tekli && kabin.tekli.harf === harf) ucret += kabin.tekli.ucret;
            if (cikis) ucret += CIKIS_UCRET;
            const k = {
              no: no, sira: s, harf: harf, kabin: kabin, konum: konum, cikis: cikis, besik: besik,
              tekli: tek || (kabin.tekli && kabin.tekli.harf === harf),
              ucretHam: ucret, dolu: rnd() < doluluk
            };
            toplam++;
            if (!k.dolu) bos++;
            yan.push(k);
            harita[no] = k;
          });
          sira.yanlar.push(yan);
        });
        siralar.push(sira);
      }
    });
    const sonuc = { arac: arac, siralar: siralar, harita: harita, toplam: toplam, bos: bos };
    haritaOnbellek[anahtar] = sonuc;
    return sonuc;
  }
  function aktifHarita() {
    const s = aktifSefer();
    return koltuklariKur(aktifAracKod(), s.kod + durum.gidis);
  }

  // Tarifeye göre net koltuk ücreti
  function koltukNetUcret(k, oto) {
    if (!k) return 0;
    if (durum.tarife === "vip") return 0;
    if (k.ucretHam === 0) return (durum.tarife === "eco" && !oto) ? ECO_SECIM_UCRET : 0;
    return k.ucretHam;
  }
  function ucretEtiket(k) {
    const u = koltukNetUcret(k, false);
    return u === 0 ? t("Dahil") : "+" + para(u);
  }

  // ---------------------------------------------------------------------------
  // Yolcular
  // ---------------------------------------------------------------------------
  function yolcuListesi() {
    const l = [];
    for (let i = 0; i < durum.yolcu.yetiskin; i++) l.push({ tur: "yetiskin", ad: t("Yetişkin") + " " + (i + 1), koltuklu: true });
    for (let i = 0; i < durum.yolcu.cocuk; i++) l.push({ tur: "cocuk", ad: t("Çocuk") + " " + (i + 1), koltuklu: true });
    for (let i = 0; i < durum.yolcu.bebek; i++) l.push({ tur: "bebek", ad: t("Bebek") + " " + (i + 1), koltuklu: false });
    return l;
  }
  function koltukluSayi() { return durum.yolcu.yetiskin + durum.yolcu.cocuk; }
  function atamalariUyarla() {
    const n = koltukluSayi();
    // Sayı değişince yetişkin/çocuk sırası korunur
    const eski = durum.atamalar.slice();
    const eskiY = durum._sonYetiskin || durum.yolcu.yetiskin;
    const yeni = [];
    for (let i = 0; i < durum.yolcu.yetiskin; i++) yeni.push(i < eskiY ? (eski[i] || null) : null);
    const eskiC = eski.slice(eskiY);
    for (let i = 0; i < durum.yolcu.cocuk; i++) yeni.push(eskiC[i] || null);
    durum.atamalar = yeni.slice(0, n);
    durum._sonYetiskin = durum.yolcu.yetiskin;
    if (durum.aktifYolcu >= n) durum.aktifYolcu = Math.max(0, n - 1);
    // Yolcu bilgileri dizisini de aynı sırayla uyarla
    const liste = yolcuListesi();
    const eskiBilgi = durum.yolcuBilgi;
    const tureGore = { yetiskin: [], cocuk: [], bebek: [] };
    eskiBilgi.forEach(function (b) { if (b && tureGore[b.tur]) tureGore[b.tur].push(b); });
    durum.yolcuBilgi = liste.map(function (y) {
      return tureGore[y.tur].shift() || { tur: y.tur, ad: "", belge: "", cinsiyet: "", dogum: "", uyruk: "tr" };
    });
  }
  function haritayaUygunlastir() {
    // Araç/sefer değişince haritada olmayan ya da dolu koltuklar düşer
    const h = aktifHarita();
    let dusen = 0;
    durum.atamalar = durum.atamalar.map(function (a) {
      if (!a) return null;
      const k = h.harita[a.no];
      if (!k || k.dolu) { dusen++; return null; }
      return a;
    });
    return dusen;
  }
  function koltukSahibi(no) {
    for (let i = 0; i < durum.atamalar.length; i++) if (durum.atamalar[i] && durum.atamalar[i].no === no) return i;
    return -1;
  }

  // İlk yolcu: oturum açmış üye ya da örnek bilgiler
  (function ilkYolcu() {
    let uye = null;
    try { uye = window.ftAuth && window.ftAuth.aktifUyeAl ? window.ftAuth.aktifUyeAl() : null; } catch (e) {}
    durum.yolcuBilgi = [{
      tur: "yetiskin",
      ad: uye && uye.adSoyad ? uye.adSoyad : "Hüseyin Orhan Kırtay",
      belge: uye && uye.pasaport ? uye.pasaport : "U12345678",
      cinsiyet: "bay", dogum: "2002-05-15", uyruk: "tr"
    }];
    if (uye) {
      if (uye.telefon && $("bdTelefon")) $("bdTelefon").value = uye.telefon;
      if (uye.eposta && $("bdEposta")) $("bdEposta").value = uye.eposta;
    }
  })();
  atamalariUyarla();

  // ---------------------------------------------------------------------------
  // Fiyat motoru (tek kaynak)
  // ---------------------------------------------------------------------------
  function hesapla() {
    const s = aktifSefer();
    const h = aktifHarita();
    const yonCarpan = durum.gidisDonus ? 1.85 : 1;
    const birim = s.fiyat + TARIFE[durum.tarife].fark;
    const yolcuCarpan = durum.yolcu.yetiskin + durum.yolcu.cocuk * 0.75 + durum.yolcu.bebek * 0.2;
    const bilet = Math.round(birim * yolcuCarpan * yonCarpan);

    let koltuk = 0;
    durum.atamalar.forEach(function (a) { if (a) koltuk += koltukNetUcret(h.harita[a.no], a.oto); });
    if (durum.gidisDonus) koltuk = Math.round(koltuk * 2);

    let ekstra = 0;
    $$(".bd-ekstra input[type='checkbox']").forEach(function (c) {
      if (!c.checked) return;
      const u = parseInt(c.getAttribute("data-ucret"), 10) || 0;
      ekstra += c.getAttribute("data-birim") === "yolcu" ? u * koltukluSayi() : u;
    });

    const vergi = (koltukluSayi() * VERGI.koltuklu + durum.yolcu.bebek * VERGI.bebek) * (durum.gidisDonus ? 2 : 1);
    const kilit = durum.kilit ? 9 : 0;
    const indirim = (durum.mil ? 25 : 0) + durum.kupon;
    const toplam = Math.max(0, bilet + koltuk + ekstra + vergi + kilit - indirim);
    return { birim: birim, bilet: bilet, koltuk: koltuk, ekstra: ekstra, vergi: vergi, kilit: kilit, indirim: indirim, toplam: toplam };
  }

  // ---------------------------------------------------------------------------
  // ÇİZİM: Adım 1 — mod, rota, takvim, seferler
  // ---------------------------------------------------------------------------
  const kalkisSel = $("aramaKalkis");
  const varisSel = $("aramaVaris");
  const gidisInp = $("biletGidisTarih");
  const donusInp = $("biletDonusTarih");

  function modCiz() {
    $$(".bd-mod").forEach(function (b) {
      const ak = b.getAttribute("data-mod") === durum.mod;
      b.classList.toggle("aktif", ak);
      b.setAttribute("aria-checked", ak ? "true" : "false");
      b.tabIndex = ak ? 0 : -1;
    });
    $$(".bd-yon").forEach(function (b) {
      const ak = (b.getAttribute("data-yon") === "gidis-donus") === durum.gidisDonus;
      b.classList.toggle("aktif", ak);
      b.setAttribute("aria-checked", ak ? "true" : "false");
      b.tabIndex = ak ? 0 : -1;
    });
    kalkisSel.value = durum.kalkis;
    varisSel.value = durum.varis;
    gidisInp.min = BUGUN;
    gidisInp.value = durum.gidis;
    donusInp.min = durum.gidis;
    donusInp.value = durum.donus;
    donusInp.disabled = !durum.gidisDonus;
    $("biletDonusTarihKutu").classList.toggle("bd-pasif", !durum.gidisDonus);
    $("ykYetiskin").textContent = durum.yolcu.yetiskin;
    $("ykCocuk").textContent = durum.yolcu.cocuk;
    $("ykBebek").textContent = durum.yolcu.bebek;
    $$("[data-yk]").forEach(function (b) {
      const tur = b.getAttribute("data-yk"), d = +b.getAttribute("data-d");
      const deger = durum.yolcu[tur];
      const sinir = d < 0 ? (tur === "yetiskin" ? 1 : 0) : (tur === "yetiskin" ? 6 : tur === "cocuk" ? 4 : durum.yolcu.yetiskin);
      b.disabled = d < 0 ? deger <= sinir : deger >= sinir;
    });
  }

  function takvimCiz() {
    const kutu = $("biletTakvimSeridi");
    const gunler = [];
    let bas = gunEkle(durum.gidis, -3);
    if (bas < BUGUN) bas = BUGUN;
    for (let i = 0; i < 7; i++) gunler.push(gunEkle(bas, i));
    const fiyatlar = gunler.map(function (g) {
      return Math.min.apply(null, SLOTLAR[durum.mod].map(function (s) { return seferFiyat(s, g); })) + (durum.mod === "kombine" ? KOMBINE_FARK : 0);
    });
    const enUcuz = Math.min.apply(null, fiyatlar);
    kutu.innerHTML = gunler.map(function (g, i) {
      const ak = g === durum.gidis;
      return '<button type="button" class="bd-gun' + (ak ? " aktif" : "") + (fiyatlar[i] === enUcuz ? " en-ucuz" : "") +
        '" data-tarih="' + g + '" role="radio" aria-checked="' + ak + '" tabindex="' + (ak ? 0 : -1) + '">' +
        '<span class="bd-gun-ad">' + kacis(tarihBicim(g, { weekday: "short" })) + '</span>' +
        '<span class="bd-gun-tarih">' + kacis(tarihBicim(g, { day: "numeric", month: "short" })) + '</span>' +
        '<strong>' + para(fiyatlar[i]) + '</strong>' +
        (fiyatlar[i] === enUcuz ? '<em>' + t("En ucuz") + '</em>' : '<em aria-hidden="true">&nbsp;</em>') +
        '</button>';
    }).join("");
  }

  function seferleriCiz() {
    const kutu = $("bdSeferler");
    let liste = seferler(durum.gidis);
    if (durum.sirala === "ucuz") liste = liste.slice().sort(function (a, b) { return a.fiyat - b.fiyat; });
    if (durum.sirala === "erken") liste = liste.slice().sort(function (a, b) { return a.saat.localeCompare(b.saat); });
    const k = SEHIR[durum.kalkis], v = SEHIR[durum.varis];
    const aracIkon = durum.mod === "otobus" ? "otobus" : "ucak";
    $("biletGunBaslik").textContent = tarihBicim(durum.gidis, { day: "numeric", month: "long", weekday: "long" }) + " · " + t("Sefer Saatleri");
    kutu.innerHTML = liste.map(function (s) {
      const ak = s.i === durum.slot;
      const arac = ARACLAR[s.arac];
      const azKaldi = s.bos <= 12;
      return '<button type="button" class="bd-sefer' + (ak ? " aktif" : "") + '" data-slot="' + s.i + '" role="radio" aria-checked="' + ak + '" tabindex="' + (ak ? 0 : -1) + '">' +
        (s.rozet ? '<span class="bd-sefer-rozet">' + kacis(t(s.rozet)) + '</span>' : "") +
        '<span class="bd-sefer-ust"><span class="bd-sefer-etiket">' + kacis(t(s.etiket)) + '</span><span class="bd-sefer-kod">' + s.kod + '</span></span>' +
        '<span class="bd-sefer-rota">' +
          '<span class="bd-sefer-nokta"><strong>' + s.saat + '</strong><small>' + k.iata + '</small></span>' +
          '<span class="bd-sefer-hat"><small>' + sureYaz(s.dk) + '</small><i>' + ikon(aracIkon, 14) + '</i><small>' + (s.dk > 840 ? t("Konaklamalı") : t("Direkt")) + '</small></span>' +
          '<span class="bd-sefer-nokta"><strong>' + s.varis + (s.gunFarki ? '<sup>+' + s.gunFarki + '</sup>' : "") + '</strong><small>' + v.iata + '</small></span>' +
        '</span>' +
        '<span class="bd-sefer-arac">' + kacis(arac.ad) + ' · ' + kacis(arac.lakap) + '</span>' +
        '<span class="bd-sefer-alt"><span class="bd-sefer-bos' + (azKaldi ? " az" : "") + '">' + s.bos + " " + t("koltuk boş") + '</span><strong>' + para(s.fiyat) + '</strong></span>' +
        '</button>';
    }).join("");
  }

  // ---------------------------------------------------------------------------
  // ÇİZİM: Adım 2 — tarifeler
  // ---------------------------------------------------------------------------
  function tarifeCiz() {
    const s = aktifSefer();
    $$(".bd-tarife").forEach(function (b) {
      const kod = b.getAttribute("data-tarife");
      const ak = kod === durum.tarife;
      b.classList.toggle("aktif", ak);
      b.setAttribute("aria-checked", ak ? "true" : "false");
      b.tabIndex = ak ? 0 : -1;
      const f = b.querySelector("[data-tarife-fiyat]");
      if (f) f.textContent = para(s.fiyat + TARIFE[kod].fark);
      const sec = b.querySelector(".bd-tarife-sec");
      if (sec) sec.textContent = ak ? t("Seçildi") + " ✓" : t("Bu tarifeyi seç");
    });
  }

  // ---------------------------------------------------------------------------
  // ÇİZİM: Adım 3 — araç seçici, yolcu çipleri, kabin sekmeleri, harita, bilgi
  // ---------------------------------------------------------------------------
  function aracSeciciCiz() {
    const kutu = $("bdAracSecici");
    const s = aktifSefer();
    const secili = aktifAracKod();
    kutu.innerHTML = MOD_ARACLARI[durum.mod].map(function (kod) {
      const a = ARACLAR[kod];
      const h = koltuklariKur(kod, s.kod + durum.gidis);
      const ak = kod === secili;
      return '<button type="button" class="bd-arac' + (ak ? " aktif" : "") + '" data-arac="' + kod + '" role="radio" aria-checked="' + ak + '" tabindex="' + (ak ? 0 : -1) + '">' +
        '<span class="bd-arac-ikon">' + ikon(a.tur === "otobus" ? "otobus" : "ucak", 20) + '</span>' +
        '<span class="bd-arac-metin"><strong>' + kacis(a.ad) + '</strong><small>“' + kacis(a.lakap) + '”</small><small>' + kacis(t(a.ozet)) + '</small></span>' +
        '<span class="bd-arac-bos">' + h.bos + "/" + h.toplam + " " + t("koltuk boş") + '</span>' +
        '</button>';
    }).join("");
  }

  function yolcuCipleriCiz() {
    const kutu = $("bdYolcuCiplari");
    const liste = yolcuListesi().filter(function (y) { return y.koltuklu; });
    const h = aktifHarita();
    let html = liste.map(function (y, i) {
      const a = durum.atamalar[i];
      const ak = i === durum.aktifYolcu;
      const k = a ? h.harita[a.no] : null;
      return '<div class="bd-yolcu-cip' + (ak ? " aktif" : "") + (a ? " tamam" : "") + '">' +
        '<button type="button" class="bd-yc-sec" data-yolcu="' + i + '" aria-pressed="' + ak + '">' +
          '<span class="bd-yc-no">' + (i + 1) + '</span>' +
          '<span class="bd-yc-metin"><small>' + kacis(y.ad) + '</small><strong>' + (a ? kacis(a.no) + ' · ' + kacis(t(k ? k.kabin.ad : "")) : t("Koltuk seçilmedi")) + '</strong></span>' +
        '</button>' +
        (a ? '<button type="button" class="bd-yc-sil" data-sil="' + i + '" aria-label="' + kacis(y.ad + " " + t("koltuğunu kaldır")) + '">×</button>' : "") +
        '</div>';
    }).join("");
    if (durum.yolcu.bebek > 0) {
      html += '<p class="bd-yolcu-not">' + ikon("kalp", 14) + '<span>' + durum.yolcu.bebek + " " + t("bebek kucakta seyahat eder · beşik sırası önerilir") + '</span></p>';
    }
    kutu.innerHTML = html;
  }

  function kabinSekmeleriCiz() {
    const h = aktifHarita();
    $("bdKabinSekmeleri").innerHTML = h.arac.kabinler.map(function (kb, i) {
      let bos = 0, top = 0;
      h.siralar.forEach(function (s) {
        if (s.kabin !== kb) return;
        s.yanlar.forEach(function (y) { y.forEach(function (k) { if (k.no) { top++; if (!k.dolu) bos++; } }); });
      });
      return '<button type="button" class="bd-kabin-sekme' + (i === 0 ? " aktif" : "") + '" data-kabin-git="' + kb.kod + '" role="tab" aria-selected="' + (i === 0) + '">' +
        '<i class="bd-l bd-l-' + kb.sinif + '"></i><span>' + kacis(t(kb.ad)) + '</span><small>' + bos + " " + t("boş") + '</small></button>';
    }).join("");
  }

  function koltukEtiket(k) {
    const sahip = koltukSahibi(k.no);
    const konum = { cam: "cam kenarı", koridor: "koridor", orta: "orta", tekli: "tekli koltuk" }[k.konum];
    const parca = [t("Koltuk") + " " + k.no, t(k.kabin.ad), t(konum)];
    if (k.cikis) parca.push(t("acil çıkış"));
    if (k.besik) parca.push(t("bebek beşiği"));
    parca.push(k.dolu ? t("dolu") : sahip > -1 ? t("seçili") + " · " + yolcuListesi()[sahip].ad : t("boş"));
    if (!k.dolu) parca.push(ucretEtiket(k));
    return parca.join(", ");
  }

  function haritaCiz() {
    const h = aktifHarita();
    const a = h.arac;
    const enGenis = Math.max.apply(null, a.kabinler.map(function (kb) {
      const y = kb.duzen.split("|"); return Math.max(y[0].length, y[1].length);
    }));
    let html = '<div class="bd-on bd-on-' + a.tur + '"><span>' + kacis(t(a.on)) + '</span></div>';
    let sonKabin = null;
    const odak = durum.odakNo && h.harita[durum.odakNo] && !h.harita[durum.odakNo].dolu ? durum.odakNo : null;
    let ilkOdak = odak;
    h.siralar.forEach(function (s) {
      if (s.kabin !== sonKabin) {
        sonKabin = s.kabin;
        const ucret = s.kabin.ucret ? "+" + para(s.kabin.ucret) : t("Standart");
        html += '<div class="bd-kabin-bant bd-kb-' + s.kabin.sinif + '" id="bdKabin-' + s.kabin.kod + '" data-kabin="' + s.kabin.kod + '">' +
          '<strong>' + kacis(t(s.kabin.ad)) + '</strong><span>' + kacis(s.kabin.duzen.replace("|", " | ").replace(/[A-Z]/g, "■").replace(/■+/g, function (m) { return m.length; }).replace(" | ", "+")) + ' · ' + ucret + '</span></div>';
      }
      const kanat = a.tur === "ucak" && a.cikis.length && s.no >= a.cikis[0] - 2 && s.no <= a.cikis[a.cikis.length - 1] + 3;
      html += '<div class="bd-sira' + (s.cikis ? " bd-sira-cikis" : "") + (kanat ? " bd-sira-kanat" : "") + '" role="row" style="--bd-genis:' + enGenis + '">' +
        '<span class="bd-sira-no" aria-hidden="true">' + s.no + '</span>';
      s.yanlar.forEach(function (yan, yi) {
        html += '<div class="bd-yan" style="--bd-adet:' + yan.length + '">';
        yan.forEach(function (k) {
          if (k.bosluk) { html += '<span class="bd-bosluk" title="' + kacis(t(k.bosluk)) + '">' + ikon("okCapraz", 12) + '</span>'; return; }
          const sahip = koltukSahibi(k.no);
          const sinif = ["bd-koltuk", "bd-k-" + (k.tekli && k.kabin.sinif !== "business" ? "tekli" : k.kabin.sinif)];
          if (k.cikis) sinif.push("bd-k-cikis");
          if (k.besik) sinif.push("bd-k-besik");
          if (k.dolu) sinif.push("dolu");
          if (sahip > -1) sinif.push("secili");
          if (!k.dolu && durum.filtre !== "hepsi") {
            const uygun = k.konum === durum.filtre || k.konum === "tekli";
            sinif.push(uygun ? "bd-uygun" : "bd-soluk");
          }
          if (!ilkOdak && !k.dolu) ilkOdak = k.no;
          html += '<button type="button" role="gridcell" class="' + sinif.join(" ") + '" data-no="' + k.no + '"' +
            ' aria-pressed="' + (sahip > -1) + '"' + (k.dolu ? ' aria-disabled="true"' : "") +
            ' aria-label="' + kacis(koltukEtiket(k)) + '" tabindex="-1">' +
            '<span class="bd-k-harf">' + k.harf + '</span>' +
            (sahip > -1 ? '<span class="bd-k-yolcu">' + (sahip + 1) + '</span>' : "") +
            '</button>';
        });
        html += '</div>';
        if (yi === 0) {
          html += '<span class="bd-koridor" aria-hidden="true">' + (s.cikis ? '<em>' + t("ÇIKIŞ") + '</em>' : "") + '</span>';
        }
      });
      html += '<span class="bd-sira-no" aria-hidden="true">' + s.no + '</span></div>';
      a.servis.forEach(function (sv) {
        if (sv.sonra === s.no) html += '<div class="bd-servis">' + ikon("kahve", 13) + '<span>' + kacis(t(sv.ad)) + '</span></div>';
      });
    });
    html += '<div class="bd-arka"><span>' + kacis(t(a.arka)) + '</span></div>';
    haritaEl.className = "bd-govde bd-govde-" + a.tur;
    haritaEl.innerHTML = html;
    // Gezinti için tek sekme durağı (roving tabindex)
    const hedef = haritaEl.querySelector('[data-no="' + (ilkOdak || "") + '"]') || haritaEl.querySelector(".bd-koltuk");
    if (hedef) hedef.tabIndex = 0;
  }

  function koltukBilgiCiz(no) {
    const kutu = $("bdKoltukBilgi");
    const h = aktifHarita();
    const a = h.arac;
    const k = no ? h.harita[no] : null;
    const yolcular = yolcuListesi().filter(function (y) { return y.koltuklu; });
    const aktifAd = yolcular[durum.aktifYolcu] ? yolcular[durum.aktifYolcu].ad : "";
    if (!k) {
      kutu.innerHTML =
        '<div class="bd-kb-arac">' + ikon(a.tur === "otobus" ? "otobus" : "ucak", 22) +
        '<div><strong>' + kacis(a.ad) + '</strong><small>“' + kacis(a.lakap) + '” · ' + h.bos + "/" + h.toplam + " " + t("koltuk boş") + '</small></div></div>' +
        '<p class="bd-kb-ipucu">' + t("Koltuk ayrıntısı için haritada bir koltuğun üzerine gelin ya da ok tuşlarıyla gezinin.") + '</p>' +
        (aktifAd ? '<p class="bd-kb-sira">' + ikon("kullanici", 14) + '<span>' + t("Sıradaki yolcu") + ': <strong>' + kacis(aktifAd) + '</strong></span></p>' : "");
      return;
    }
    const sahip = koltukSahibi(k.no);
    const konum = { cam: "Cam kenarı", koridor: "Koridor", orta: "Orta koltuk", tekli: "Tekli koltuk" }[k.konum];
    const oz = k.kabin.oz.slice();
    if (k.cikis) oz.unshift("Acil çıkış sırası · ekstra diz mesafesi");
    if (k.besik) oz.unshift("Bebek beşiği bağlantısı");
    let durumMetin;
    if (k.dolu) durumMetin = '<span class="bd-kb-durum dolu">' + t("Bu koltuk dolu") + '</span>';
    else if (sahip > -1) durumMetin = '<span class="bd-kb-durum secili">' + kacis(yolcular[sahip].ad) + " " + t("için seçildi") + '</span>';
    else durumMetin = '<span class="bd-kb-durum bos">' + t("Boş") + (aktifAd ? " · " + t("dokunarak atayın") + ": " + kacis(aktifAd) : "") + '</span>';
    kutu.innerHTML =
      '<div class="bd-kb-ust"><span class="bd-kb-no">' + k.no + '</span>' +
      '<div><strong>' + kacis(t(k.kabin.ad)) + (k.cikis ? " · " + t("Acil Çıkış") : "") + '</strong><small>' + t(konum) + " · " + t("Sıra") + " " + k.sira + '</small></div>' +
      '<span class="bd-kb-fiyat">' + (k.dolu ? "—" : ucretEtiket(k)) + '</span></div>' +
      '<ul class="bd-kb-liste">' + oz.map(function (o) { return '<li>' + ikon("tik", 13) + '<span>' + kacis(t(o)) + '</span></li>'; }).join("") + '</ul>' +
      (k.cikis ? '<p class="bd-kb-not">' + ikon("uyari", 13) + '<span>' + t("Acil çıkış sırasında 15 yaş altı yolcular ve bebekli yolcular oturamaz.") + '</span></p>' : "") +
      durumMetin;
  }

  function koltukAdimiCiz() {
    aracSeciciCiz();
    yolcuCipleriCiz();
    kabinSekmeleriCiz();
    haritaCiz();
    koltukBilgiCiz(durum.odakNo);
    $$("[data-filtre]").forEach(function (b) {
      const ak = b.getAttribute("data-filtre") === durum.filtre;
      b.classList.toggle("aktif", ak);
      b.setAttribute("aria-pressed", ak ? "true" : "false");
    });
  }

  // ---------------------------------------------------------------------------
  // ÇİZİM: Adım 4 — ekstralar
  // ---------------------------------------------------------------------------
  function ekstraCiz() {
    $$(".bd-ekstra").forEach(function (l) {
      const c = l.querySelector("input");
      l.classList.toggle("aktif", c.checked);
      const b = l.querySelector("[data-ekstra-fiyat]");
      if (b) b.textContent = "+" + para(parseInt(c.getAttribute("data-ucret"), 10) || 0);
    });
  }

  // ---------------------------------------------------------------------------
  // ÇİZİM: Adım 5 — yolcu formları
  // ---------------------------------------------------------------------------
  function kayitliAdaylar() {
    const adaylar = [];
    try {
      const uye = window.ftAuth && window.ftAuth.aktifUyeAl ? window.ftAuth.aktifUyeAl() : null;
      if (uye && uye.adSoyad) adaylar.push({ etiket: uye.adSoyad.split(" ")[0] + " (" + t("Üye") + ")", ad: uye.adSoyad, belge: uye.pasaport || "", uyruk: "tr", dogum: uye.dogum || "" });
      const kayitli = window.ftAuth && window.ftAuth.kayitliYolculariGetir ? window.ftAuth.kayitliYolculariGetir() : [];
      kayitli.forEach(function (y) { adaylar.push({ etiket: y.ad, ad: y.ad, belge: y.pasaport || "", uyruk: y.uyruk || "tr", dogum: y.dogum || "" }); });
    } catch (e) {}
    return adaylar;
  }
  const ORNEK = {
    yetiskin: [{ ad: "Zeynep Aydın", belge: "U55102874", cinsiyet: "bayan", dogum: "1994-08-12", uyruk: "tr" }, { ad: "Elvin Məmmədov", belge: "C04418273", cinsiyet: "bay", dogum: "1989-02-03", uyruk: "az" }],
    cocuk: [{ ad: "Ela Aydın", belge: "U77310452", cinsiyet: "bayan", dogum: "2018-04-09", uyruk: "tr" }],
    bebek: [{ ad: "Aras Aydın", belge: "U90218734", cinsiyet: "bay", dogum: "2026-01-20", uyruk: "tr" }]
  };
  const UYRUKLAR = [["tr", "Türkiye (TR)"], ["az", "Azerbaycan (AZ)"], ["ae", "BAE (AE)"], ["sa", "Suudi Arabistan (SA)"], ["eg", "Mısır (EG)"], ["diger", "Diğer"]];

  function yolcuFormlariCiz() {
    const kutu = $("bdYolcuFormlari");
    const liste = yolcuListesi();
    const adaylar = kayitliAdaylar();
    const h = aktifHarita();
    const turAciklama = { yetiskin: "12 yaş ve üzeri", cocuk: "2–11 yaş", bebek: "0–2 yaş · kucakta" };
    kutu.innerHTML = liste.map(function (y, i) {
      const b = durum.yolcuBilgi[i] || {};
      const a = y.koltuklu ? durum.atamalar[i] : null;
      const k = a ? h.harita[a.no] : null;
      const on = "bdY" + i;
      const cipler = adaylar.map(function (ad, ai) {
        return '<button type="button" class="bd-cip bd-cip-kucuk" data-doldur="' + i + '" data-aday="' + ai + '">' + ikon("kullanici", 12) + kacis(ad.etiket) + '</button>';
      }).join("") + '<button type="button" class="bd-cip bd-cip-kucuk" data-ornek="' + i + '">' + ikon("parilti", 12) + t("Örnek doldur") + '</button>';
      return '<fieldset class="bd-kart bd-yolcu-kart" data-yolcu-kart="' + i + '">' +
        '<legend class="bd-yolcu-kart-bas">' +
          '<span class="bd-yc-no">' + (i + 1) + '</span>' +
          '<span class="bd-yk-ad"><strong>' + kacis(y.ad) + '</strong><small>' + t(turAciklama[y.tur]) + (i === 0 ? " · " + t("iletişim kişisi") : "") + '</small></span>' +
          '<span class="bd-yk-koltuk' + (k ? "" : " bos") + '">' + ikon("koltuk", 13) + (k ? kacis(k.no) + " · " + kacis(t(k.kabin.ad)) : t(y.koltuklu ? "Koltuk seçilmedi" : "Kucakta")) + '</span>' +
        '</legend>' +
        '<div class="bd-cipler bd-hizli-doldur">' + cipler + '</div>' +
        '<div class="bd-form-izgara">' +
          '<div class="bd-alan bd-alan-genis"><label class="bd-etiket" for="' + on + 'Ad">' + t("Ad Soyad (pasaporttaki gibi)") + '</label>' +
            '<input type="text" class="form-control" id="' + on + 'Ad" data-alan="ad" data-i="' + i + '" autocomplete="' + (i === 0 ? "name" : "off") + '" value="' + kacis(b.ad) + '" required></div>' +
          '<div class="bd-alan"><label class="bd-etiket" for="' + on + 'Belge">' + t("T.C. / Pasaport No") + '</label>' +
            '<input type="text" class="form-control" id="' + on + 'Belge" data-alan="belge" data-i="' + i + '" value="' + kacis(b.belge) + '" required></div>' +
          '<div class="bd-alan"><label class="bd-etiket" for="' + on + 'Dogum">' + t("Doğum Tarihi") + '</label>' +
            '<input type="date" class="form-control" id="' + on + 'Dogum" data-alan="dogum" data-i="' + i + '" max="' + BUGUN + '" value="' + kacis(b.dogum) + '" required></div>' +
          '<div class="bd-alan"><label class="bd-etiket" for="' + on + 'Cins">' + t("Cinsiyet") + '</label>' +
            '<select class="form-select" id="' + on + 'Cins" data-alan="cinsiyet" data-i="' + i + '">' +
              '<option value=""' + (!b.cinsiyet ? " selected" : "") + '>' + t("Seçiniz") + '</option>' +
              '<option value="bay"' + (b.cinsiyet === "bay" ? " selected" : "") + '>' + t("Erkek") + '</option>' +
              '<option value="bayan"' + (b.cinsiyet === "bayan" ? " selected" : "") + '>' + t("Kadın") + '</option>' +
            '</select></div>' +
          '<div class="bd-alan"><label class="bd-etiket" for="' + on + 'Uyruk">' + t("Uyruk") + '</label>' +
            '<select class="form-select" id="' + on + 'Uyruk" data-alan="uyruk" data-i="' + i + '">' +
              UYRUKLAR.map(function (u) { return '<option value="' + u[0] + '"' + ((b.uyruk || "tr") === u[0] ? " selected" : "") + '>' + kacis(t(u[1])) + '</option>'; }).join("") +
            '</select></div>' +
        '</div>' +
        '</fieldset>';
    }).join("");
  }

  // ---------------------------------------------------------------------------
  // ÇİZİM: Adım 6 — onay listesi
  // ---------------------------------------------------------------------------
  function onayCiz() {
    const s = aktifSefer();
    const h = aktifHarita();
    const k = SEHIR[durum.kalkis], v = SEHIR[durum.varis];
    const liste = yolcuListesi();
    const f = hesapla();
    const ekstralar = $$(".bd-ekstra input:checked").map(function (c) { return c.closest(".bd-ekstra").querySelector("strong").textContent; });
    const blok = function (adim, baslik, govde) {
      return '<div class="bd-onay-blok"><dt>' + kacis(t(baslik)) + '</dt><dd>' + govde + '</dd>' +
        '<button type="button" class="bd-duzenle" data-git-adim="' + adim + '">' + ikon("kalem", 13) + t("Düzenle") + '</button></div>';
    };
    const tarihMetin = tarihBicim(durum.gidis, { day: "numeric", month: "long", year: "numeric", weekday: "short" }) +
      (durum.gidisDonus ? " → " + tarihBicim(durum.donus, { day: "numeric", month: "long", year: "numeric", weekday: "short" }) : "");
    $("bdOnayListe").innerHTML =
      blok(1, "Sefer",
        '<strong>' + kacis(t(k.ad)) + " (" + k.iata + ") → " + kacis(t(v.ad)) + " (" + v.iata + ")</strong>" +
        '<span>' + kacis(tarihMetin) + " · " + s.saat + "–" + s.varis + " · " + s.kod + '</span>' +
        '<span>' + kacis(t(durum.gidisDonus ? "Gidiş-Dönüş" : "Tek Yön")) + " · " + kacis(t({ ucak: "Tarifeli Uçuş", otobus: "Karayolu VIP", kombine: "Kombine VIP Paket" }[durum.mod])) + '</span>') +
      blok(2, "Tarife", '<strong>' + kacis(t(TARIFE[durum.tarife].ad)) + '</strong><span>' + para(f.birim) + " / " + t("yolcu") + '</span>') +
      blok(3, "Koltuklar",
        '<strong>' + kacis(h.arac.ad + " “" + h.arac.lakap + "”") + '</strong>' +
        liste.map(function (y, i) {
          if (!y.koltuklu) return '<span>' + kacis(y.ad) + ": " + t("Kucakta") + '</span>';
          const a = durum.atamalar[i];
          const kk = a ? h.harita[a.no] : null;
          return '<span>' + kacis(y.ad) + ": " + (kk ? '<b>' + kk.no + '</b> · ' + kacis(t(kk.kabin.ad)) + " · " + ucretEtiket(kk) : t("Seçilmedi")) + '</span>';
        }).join("")) +
      blok(4, "Ekstra Hizmetler", ekstralar.length ? ekstralar.map(function (e) { return '<span>' + kacis(e) + '</span>'; }).join("") : '<span>' + t("Ekstra hizmet seçilmedi") + '</span>') +
      blok(5, "Yolcular", liste.map(function (y, i) {
        const b = durum.yolcuBilgi[i] || {};
        return '<span><b>' + kacis(b.ad || y.ad) + '</b> · ' + kacis(y.ad) + (b.belge ? " · " + kacis(b.belge) : "") + '</span>';
      }).join("") + '<span>' + kacis($("bdTelefon").value) + " · " + kacis($("bdEposta").value) + '</span>');
  }

  // ---------------------------------------------------------------------------
  // ÇİZİM: Özet kartı, mobil çubuk, adım çubuğu
  // ---------------------------------------------------------------------------
  let sonToplam = null, sayimKare = 0;
  function toplamYaz(deger) {
    $("toplamTutarGostergesi").textContent = para(deger);
    $("bdMobilToplam").textContent = para(deger);
    $("bdGonderTutar").textContent = para(deger);
  }
  function toplamiSay(eski, yeni) {
    cancelAnimationFrame(sayimKare);
    if (eski === null || eski === yeni || sakinMi()) { toplamYaz(yeni); return; }
    const kart = $("bdOzet");
    kart.classList.remove("bd-nabiz"); void kart.offsetWidth; kart.classList.add("bd-nabiz");
    const bas = performance.now(), sure = 520;
    (function adim(simdi) {
      const o = Math.min(1, (simdi - bas) / sure);
      const e = 1 - Math.pow(1 - o, 3);
      toplamYaz(o < 1 ? Math.round(eski + (yeni - eski) * e) : yeni);
      if (o < 1) sayimKare = requestAnimationFrame(adim);
    })(bas);
  }

  function ozetCiz() {
    const s = aktifSefer();
    const h = aktifHarita();
    const k = SEHIR[durum.kalkis], v = SEHIR[durum.varis];
    const f = hesapla();
    $("aktifKalkisBayrak").src = k.bayrak;
    $("aktifVarisBayrak").src = v.bayrak;
    $("bdOzetKalkisKod").textContent = k.iata;
    $("bdOzetVarisKod").textContent = v.iata;
    $("bdOzetKalkisSaat").textContent = s.saat;
    $("bdOzetVarisSaat").textContent = s.varis + (s.gunFarki ? " +" + s.gunFarki : "");
    $("bdOzetSure").textContent = sureYaz(s.dk);
    $("aktifSeferKoduGosterge").textContent = s.kod;
    const aracIkon = durum.mod === "otobus" ? "otobus" : "ucak";
    $("bdOzetAracIkon").innerHTML = ikon(aracIkon, 14);
    $("bdOzetMetaAracIkon").innerHTML = ikon(aracIkon, 15);
    $("aktifTarihGosterge").textContent = tarihBicim(durum.gidis, { day: "numeric", month: "long", year: "numeric" }) +
      (durum.gidisDonus ? " ⇄ " + tarihBicim(durum.donus, { day: "numeric", month: "short" }) : "") + " · " + s.saat;
    $("aktifAracGosterge").textContent = h.arac.ad + " “" + h.arac.lakap + "” · " + t(TARIFE[durum.tarife].ad);
    const secilen = durum.atamalar.filter(Boolean).map(function (a) { return a.no; });
    $("bdOzetKoltuklar").textContent = secilen.length ? t("Koltuk") + ": " + secilen.join(", ") : t("Koltuk seçilmedi");

    const yolcuMetin = [durum.yolcu.yetiskin + " " + t("Yetişkin")];
    if (durum.yolcu.cocuk) yolcuMetin.push(durum.yolcu.cocuk + " " + t("Çocuk"));
    if (durum.yolcu.bebek) yolcuMetin.push(durum.yolcu.bebek + " " + t("Bebek"));
    const satir = function (ad, alt, tutar, sinif) {
      return '<div class="bd-ozet-satir' + (sinif ? " " + sinif : "") + '"><dt>' + kacis(ad) + (alt ? '<small>' + kacis(alt) + '</small>' : "") + '</dt><dd>' + tutar + '</dd></div>';
    };
    let html = satir(t("Bilet"), yolcuMetin.join(", ") + (durum.gidisDonus ? " · " + t("Gidiş-Dönüş") : ""), para(f.bilet));
    html += satir(t("Koltuk seçimi"), secilen.length + "/" + koltukluSayi() + " " + t("koltuk"), f.koltuk ? para(f.koltuk) : t("Dahil"));
    html += satir(t("Ekstra hizmetler"), "", para(f.ekstra));
    html += satir(t("Vergi ve harçlar"), "", para(f.vergi));
    if (f.kilit) html += satir(t("Fiyat dondurma"), "24 " + t("saat"), para(f.kilit));
    if (f.indirim) html += satir(t("İndirimler"), [durum.mil ? "Ferhat Miles" : "", durum.kupon ? durum.kuponKod : ""].filter(Boolean).join(" · "), "−" + para(f.indirim), "bd-ozet-indirim");
    $("bdOzetDokum").innerHTML = html;
    $("bdOzetNot").textContent = t("Vergiler ve harçlar dahildir.") + (durum.gidisDonus ? " " + t("Fiyat gidiş-dönüş içindir.") : "");
    toplamiSay(sonToplam, f.toplam);
    sonToplam = f.toplam;
  }

  function adimCubuguCiz() {
    $$(".bd-adim").forEach(function (b) {
      const n = +b.getAttribute("data-adim");
      b.classList.toggle("aktif", n === durum.adim);
      b.classList.toggle("tamam", n < durum.adim);
      b.classList.toggle("ziyaret", n > durum.adim && n <= durum.enIleri);
      b.disabled = n > durum.enIleri;
      if (n === durum.adim) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      const no = b.querySelector(".bd-adim-no");
      no.innerHTML = (n < durum.adim) ? ikon("tik", 14) || "✓" : String(n);
    });
    $("bdRayDolu").style.setProperty("--bd-ilerleme", ((durum.adim - 1) / 5).toFixed(3));
    $("bdAdimMobil").textContent = t("Adım") + " " + durum.adim + "/6 · " + t(ADIM_ADLARI[durum.adim - 1]);
    $("bdMobilIleri").innerHTML = durum.adim === 6 ? t("Sepete Ekle") + ' <span aria-hidden="true">→</span>' : t("Devam") + ' <span aria-hidden="true">→</span>';
  }

  function durumCipleriCiz() {
    const s = aktifSefer();
    const secilen = durum.atamalar.filter(Boolean).length;
    $("bdDurum1").textContent = s.kod + " · " + s.saat;
    $("bdDurum2").textContent = t(TARIFE[durum.tarife].ad);
    $("bdDurum3").textContent = secilen + "/" + koltukluSayi() + " " + t("koltuk seçildi");
    $("bdDurum3").classList.toggle("bd-durum-tamam", secilen === koltukluSayi());
    const ek = $$(".bd-ekstra input:checked").length;
    $("bdDurum4").textContent = ek + " " + t("hizmet seçildi");
    $("bdDurum5").textContent = yolcuListesi().length + " " + t("yolcu");
    $("bdDurum6").textContent = t("Son adım");
  }

  function hepsiniCiz() {
    modCiz();
    takvimCiz();
    seferleriCiz();
    tarifeCiz();
    koltukAdimiCiz();
    ekstraCiz();
    if (durum.adim === 5) yolcuFormlariCiz();
    if (durum.adim === 6) onayCiz();
    ozetCiz();
    adimCubuguCiz();
    durumCipleriCiz();
  }
  function fiyatlariYenile() {
    // Sadece fiyat etkileyen küçük değişikliklerde hafif güncelleme
    tarifeCiz();
    ekstraCiz();
    if (durum.adim === 6) onayCiz();
    ozetCiz();
    durumCipleriCiz();
  }

  // ---------------------------------------------------------------------------
  // Doğrulama
  // ---------------------------------------------------------------------------
  function yasHesapla(dogum, referans) {
    if (!dogum) return null;
    const d = tarihOku(dogum), r = tarihOku(referans);
    let y = r.getUTCFullYear() - d.getUTCFullYear();
    if (r.getUTCMonth() < d.getUTCMonth() || (r.getUTCMonth() === d.getUTCMonth() && r.getUTCDate() < d.getUTCDate())) y--;
    return y;
  }
  function adimDogrula(n) {
    if (n === 1) {
      if (durum.kalkis === durum.varis) return { mesaj: t("Kalkış ve varış şehri aynı olamaz."), odak: kalkisSel };
      if (durum.gidis < BUGUN) return { mesaj: t("Gidiş tarihi bugünden önce olamaz."), odak: gidisInp };
      if (durum.gidisDonus && durum.donus < durum.gidis) return { mesaj: t("Dönüş tarihi gidiş tarihinden önce olamaz."), odak: donusInp };
      if (aktifSefer().bos < koltukluSayi()) return { mesaj: t("Bu seferde yeterli boş koltuk yok, başka bir saat seçin."), odak: $("bdSeferler") };
    }
    if (n === 3) {
      const eksik = durum.atamalar.filter(function (a) { return !a; }).length;
      if (eksik > 0) {
        const ilk = durum.atamalar.findIndex(function (a) { return !a; });
        durum.aktifYolcu = ilk;
        yolcuCipleriCiz();
        koltukBilgiCiz(null);
        return { mesaj: koltukluSayi() + " " + t("yolcu için") + " " + eksik + " " + t("koltuk daha seçin."), odak: haritaEl.querySelector('.bd-koltuk:not(.dolu):not(.secili)') };
      }
      const h = aktifHarita();
      const liste = yolcuListesi();
      for (let i = 0; i < durum.atamalar.length; i++) {
        const k = h.harita[durum.atamalar[i].no];
        if (k && k.cikis && (liste[i].tur === "cocuk" || (durum.yolcu.bebek > 0 && i < durum.yolcu.bebek && liste[i].tur === "yetiskin"))) {
          return { mesaj: t("Acil çıkış sırasında çocuklar ve bebekli yolcular oturamaz") + " (" + k.no + ").", odak: haritaEl.querySelector('[data-no="' + k.no + '"]') };
        }
      }
    }
    if (n === 5) {
      const liste = yolcuListesi();
      for (let i = 0; i < liste.length; i++) {
        const b = durum.yolcuBilgi[i] || {};
        const kart = form.querySelector('[data-yolcu-kart="' + i + '"]');
        const alan = function (ad) { return kart ? kart.querySelector('[data-alan="' + ad + '"]') : null; };
        if (!b.ad || b.ad.trim().split(/\s+/).length < 2) return { mesaj: liste[i].ad + ": " + t("ad ve soyadı girin."), odak: alan("ad") };
        if (!b.belge || b.belge.trim().length < 6) return { mesaj: liste[i].ad + ": " + t("geçerli bir kimlik/pasaport numarası girin."), odak: alan("belge") };
        if (!b.dogum) return { mesaj: liste[i].ad + ": " + t("doğum tarihini girin."), odak: alan("dogum") };
        const yas = yasHesapla(b.dogum, durum.gidis);
        const uygun = liste[i].tur === "yetiskin" ? yas >= 12 : liste[i].tur === "cocuk" ? (yas >= 2 && yas <= 11) : (yas >= 0 && yas < 2);
        if (!uygun) return { mesaj: liste[i].ad + ": " + t("doğum tarihi yolcu türüyle uyuşmuyor."), odak: alan("dogum") };
      }
      const tel = $("bdTelefon"), ep = $("bdEposta");
      if (tel.value.replace(/\D/g, "").length < 9) return { mesaj: t("Geçerli bir telefon numarası girin."), odak: tel };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ep.value.trim())) return { mesaj: t("Geçerli bir e-posta adresi girin."), odak: ep };
      if (!$("biletKvkkOnay").checked) return { mesaj: t("Devam etmek için KVKK onayını işaretleyin."), odak: $("biletKvkkOnay") };
    }
    return null;
  }
  function uyariGoster(n, sonuc) {
    const el = $("bdUyari" + n);
    $$(".bd-hatali", form).forEach(function (e) { e.classList.remove("bd-hatali"); e.removeAttribute("aria-invalid"); });
    if (!sonuc) { if (el) el.textContent = ""; return; }
    if (el) el.textContent = sonuc.mesaj;
    if (sonuc.odak) {
      sonuc.odak.classList.add("bd-hatali");
      if (/INPUT|SELECT/.test(sonuc.odak.tagName)) sonuc.odak.setAttribute("aria-invalid", "true");
      try { sonuc.odak.focus({ preventScroll: false }); } catch (e) {}
    }
  }

  // ---------------------------------------------------------------------------
  // Adım geçişi
  // ---------------------------------------------------------------------------
  function adimaGit(hedef, odaklan) {
    hedef = Math.max(1, Math.min(6, hedef));
    if (hedef === durum.adim) return;
    // İleri giderken aradaki adımlar doğrulanır
    if (hedef > durum.adim) {
      for (let n = durum.adim; n < hedef; n++) {
        const sonuc = adimDogrula(n);
        if (sonuc) {
          if (n !== durum.adim) adimaGit(n, true);
          uyariGoster(n, sonuc);
          return;
        }
      }
    }
    const ileri = hedef > durum.adim;
    uyariGoster(durum.adim, null);
    const eski = form.querySelector('[data-panel="' + durum.adim + '"]');
    const yeni = form.querySelector('[data-panel="' + hedef + '"]');
    durum.adim = hedef;
    durum.enIleri = Math.max(durum.enIleri, hedef);
    if (hedef === 5) yolcuFormlariCiz();
    if (hedef === 6) onayCiz();
    if (hedef === 3) koltukAdimiCiz();
    eski.hidden = true;
    yeni.hidden = false;
    yeni.classList.remove("bd-giris-ileri", "bd-giris-geri");
    if (!sakinMi()) { void yeni.offsetWidth; yeni.classList.add(ileri ? "bd-giris-ileri" : "bd-giris-geri"); }
    adimCubuguCiz();
    durumCipleriCiz();
    ozetCiz();
    $("bdDuyuru").textContent = t("Adım") + " " + hedef + "/6: " + t(ADIM_ADLARI[hedef - 1]);
    // Sihirbazın başı görünmüyorsa yumuşakça başa kaydır
    const cubuk = $("bdAdimCubugu");
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--navbar-h"), 10) || 70;
    const ust = cubuk.getBoundingClientRect().top;
    if (ust < 0 || ust > window.innerHeight * 0.5) {
      window.scrollTo({ top: window.scrollY + ust - navH - 12, behavior: sakinMi() ? "auto" : "smooth" });
    }
    if (odaklan !== false) {
      const baslik = $("bdBaslik" + hedef);
      if (baslik) baslik.focus({ preventScroll: true });
    }
    ozetPanelKapat();
  }

  // ---------------------------------------------------------------------------
  // Koltuk işlemleri
  // ---------------------------------------------------------------------------
  function koltukSec(no) {
    const h = aktifHarita();
    const k = h.harita[no];
    if (!k) return;
    durum.odakNo = no;
    if (k.dolu) { koltukBilgiCiz(no); toast("⛔ " + no + " " + t("dolu, başka bir koltuk seçin.")); return; }
    const sahip = koltukSahibi(no);
    if (sahip > -1) {
      durum.atamalar[sahip] = null;
      durum.aktifYolcu = sahip;
    } else {
      const liste = yolcuListesi();
      const y = liste[durum.aktifYolcu];
      if (k.cikis && y && y.tur === "cocuk") {
        toast("⚠️ " + t("Acil çıkış sırasında 15 yaş altı yolcular oturamaz."));
        koltukBilgiCiz(no);
        return;
      }
      durum.atamalar[durum.aktifYolcu] = { no: no, oto: false };
      // Sıradaki koltuksuz yolcuya geç
      const sonraki = durum.atamalar.findIndex(function (a, i) { return !a && i !== durum.aktifYolcu; });
      if (sonraki > -1) durum.aktifYolcu = sonraki;
    }
    koltukDegisti(no);
  }
  function koltukDegisti(odakNo) {
    yolcuCipleriCiz();
    haritaCiz();
    kabinSekmeleriCiz();
    aracSeciciCiz();
    koltukBilgiCiz(odakNo || null);
    ozetCiz();
    durumCipleriCiz();
    uyariGoster(3, null);
    if (odakNo) {
      const b = haritaEl.querySelector('[data-no="' + odakNo + '"]');
      if (b) { $$(".bd-koltuk[tabindex='0']", haritaEl).forEach(function (x) { x.tabIndex = -1; }); b.tabIndex = 0; b.focus({ preventScroll: true }); }
    }
  }

  // Ücretsiz standart koltuklarda yan yana blok arar
  function blokBul(h, adet, cocukVar) {
    const adaylar = [];
    h.siralar.forEach(function (s) {
      if (s.kabin.ucret > 0 || (s.cikis && cocukVar)) return;
      s.yanlar.forEach(function (yan) {
        for (let i = 0; i + adet <= yan.length; i++) {
          const parca = yan.slice(i, i + adet);
          if (parca.every(function (k) { return k.no && !k.dolu && koltukSahibi(k.no) === -1 && !(k.kabin.tekli && k.kabin.tekli.harf === k.harf); })) adaylar.push(parca);
        }
      });
      // Koridorun iki yanına yayılan aile blokları (3+3 düzende 4 kişi gibi)
      if (s.yanlar.length === 2 && adet > s.yanlar[0].length && adet <= s.yanlar[0].length + s.yanlar[1].length) {
        const tum = s.yanlar[0].concat(s.yanlar[1]).filter(function (k) { return k.no && !k.dolu && koltukSahibi(k.no) === -1; });
        if (tum.length >= adet) adaylar.push(tum.slice(0, adet));
      }
    });
    return adaylar[0] || null;
  }
  function otomatikAta() {
    const h = aktifHarita();
    const eksikler = [];
    durum.atamalar.forEach(function (a, i) { if (!a) eksikler.push(i); });
    if (!eksikler.length) { toast("✓ " + t("Tüm yolcuların koltuğu zaten seçili.")); return; }
    const liste = yolcuListesi();
    const cocukVar = eksikler.some(function (i) { return liste[i].tur === "cocuk"; });
    let blok = blokBul(h, eksikler.length, cocukVar);
    if (!blok) {
      // Blok yoksa tek tek boş standart koltuklara dağıt
      blok = [];
      h.siralar.forEach(function (s) {
        if (s.kabin.ucret > 0 || s.cikis) return;
        s.yanlar.forEach(function (yan) { yan.forEach(function (k) { if (k.no && !k.dolu && koltukSahibi(k.no) === -1 && blok.length < eksikler.length) blok.push(k); }); });
      });
    }
    eksikler.forEach(function (yi, j) { if (blok[j]) durum.atamalar[yi] = { no: blok[j].no, oto: true }; });
    durum.aktifYolcu = Math.max(0, durum.atamalar.findIndex(function (a) { return !a; }));
    const ilk = blok[0] ? blok[0].no : null;
    koltukDegisti(ilk);
    kaydirKoltugaGore(ilk);
    toast("✨ " + t("Koltuklar ücretsiz olarak atandı") + ": " + blok.map(function (k) { return k.no; }).join(", "));
  }
  function yanYanaOtur() {
    const n = koltukluSayi();
    const h = aktifHarita();
    const yedek = durum.atamalar.slice();
    durum.atamalar = durum.atamalar.map(function () { return null; });
    const liste = yolcuListesi();
    const cocukVar = liste.some(function (y) { return y.tur === "cocuk"; });
    const blok = blokBul(h, n, cocukVar);
    if (!blok) {
      durum.atamalar = yedek;
      toast("⚠️ " + t("Bu araçta yan yana yeterli boş koltuk yok; başka bir araç ya da sefer deneyin."));
      return;
    }
    blok.forEach(function (k, i) { durum.atamalar[i] = { no: k.no, oto: true }; });
    durum.aktifYolcu = 0;
    koltukDegisti(blok[0].no);
    kaydirKoltugaGore(blok[0].no);
    toast("👨‍👩‍👧 " + t("Yan yana koltuklar ayrıldı") + ": " + blok.map(function (k) { return k.no; }).join(", "));
  }
  function kaydirKoltugaGore(no) {
    const kap = $("bdHaritaKaydir");
    const b = no ? haritaEl.querySelector('[data-no="' + no + '"]') : null;
    if (!b || !kap) return;
    const ust = b.offsetTop - kap.clientHeight / 2;
    kap.scrollTo({ top: Math.max(0, ust), behavior: sakinMi() ? "auto" : "smooth" });
  }

  // Ok tuşlarıyla harita gezintisi
  function komsuKoltuk(no, yon) {
    const h = aktifHarita();
    const k = h.harita[no];
    if (!k) return null;
    const satirlar = h.siralar;
    const si = satirlar.findIndex(function (s) { return s.no === k.sira; });
    const satirKoltuklari = function (s) { return s.yanlar[0].concat(s.yanlar[1] || []).filter(function (x) { return x.no; }); };
    const mevcut = satirKoltuklari(satirlar[si]);
    const ci = mevcut.indexOf(k);
    // Harita her dilde fiziksel yerleşimi korur (A solda), bu yüzden yön çevrilmez
    if (yon === "sol" || yon === "sag") {
      const ad = yon === "sag" ? 1 : -1;
      return mevcut[ci + ad] || null;
    }
    const ad = yon === "asagi" ? 1 : -1;
    const hedefSatir = satirlar[si + ad];
    if (!hedefSatir) return null;
    const liste = satirKoltuklari(hedefSatir);
    const ayniHarf = liste.find(function (x) { return x.harf === k.harf; });
    if (ayniHarf) return ayniHarf;
    // Düzen değiştiyse oransal en yakın koltuk
    return liste[Math.round((ci / Math.max(1, mevcut.length - 1)) * (liste.length - 1))] || null;
  }

  // ---------------------------------------------------------------------------
  // Olay dinleyicileri
  // ---------------------------------------------------------------------------
  // Radyo grubu klavye gezintisi (segmentler, takvim, sefer, tarife, araç)
  function radyoKlavye(kap, secici) {
    kap.addEventListener("keydown", function (e) {
      const tuslar = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in tuslar)) return;
      const ogeler = $$(secici, kap);
      const i = ogeler.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const rtl = document.documentElement.getAttribute("dir") === "rtl";
      let ad = tuslar[e.key];
      if (rtl && (e.key === "ArrowRight" || e.key === "ArrowLeft")) ad = -ad;
      const hedef = ogeler[(i + ad + ogeler.length) % ogeler.length];
      hedef.click();
      const yeniHedef = kap.querySelector(secici + '[tabindex="0"]') || hedef;
      yeniHedef.focus();
    });
  }

  form.addEventListener("click", function (e) {
    const hedef = e.target.closest("button, [data-git-adim]");
    if (!hedef || !form.contains(hedef)) return;

    // Gezinti
    const git = hedef.getAttribute("data-git");
    if (git === "ileri") { adimaGit(durum.adim + 1); return; }
    if (git === "geri") { adimaGit(durum.adim - 1); return; }
    if (hedef.hasAttribute("data-git-adim")) { adimaGit(+hedef.getAttribute("data-git-adim")); return; }

    // Adım 1
    if (hedef.classList.contains("bd-mod")) {
      const mod = hedef.getAttribute("data-mod");
      if (mod === durum.mod) return;
      durum.mod = mod;
      durum.slot = onerilenSlot(mod);
      durum.arac = null;
      const dusen = haritayaUygunlastir();
      if (dusen) toast("ℹ️ " + t("Araç değiştiği için koltuk seçimleriniz sıfırlandı."));
      hepsiniCiz();
      return;
    }
    if (hedef.classList.contains("bd-yon")) {
      durum.gidisDonus = hedef.getAttribute("data-yon") === "gidis-donus";
      if (durum.donus < durum.gidis) durum.donus = gunEkle(durum.gidis, 7);
      modCiz(); ozetCiz(); tarifeCiz();
      if (durum.gidisDonus) donusInp.focus();
      return;
    }
    if (hedef.id === "biletYonSwap") {
      const g = durum.kalkis; durum.kalkis = durum.varis; durum.varis = g;
      hedef.classList.toggle("dondu");
      haritayaUygunlastir();
      hepsiniCiz();
      return;
    }
    if (hedef.hasAttribute("data-yk")) {
      const tur = hedef.getAttribute("data-yk");
      const d = +hedef.getAttribute("data-d");
      const min = tur === "yetiskin" ? 1 : 0;
      const max = tur === "yetiskin" ? 6 : tur === "cocuk" ? 4 : durum.yolcu.yetiskin;
      durum.yolcu[tur] = Math.min(max, Math.max(min, durum.yolcu[tur] + d));
      if (durum.yolcu.bebek > durum.yolcu.yetiskin) durum.yolcu.bebek = durum.yolcu.yetiskin;
      atamalariUyarla();
      modCiz(); seferleriCiz(); koltukAdimiCiz(); ozetCiz(); durumCipleriCiz();
      return;
    }
    if (hedef.classList.contains("bd-gun")) {
      durum.gidis = hedef.getAttribute("data-tarih");
      if (durum.donus < durum.gidis) durum.donus = gunEkle(durum.gidis, 7);
      const dusen = haritayaUygunlastir();
      if (dusen) toast("ℹ️ " + t("Yeni tarihte dolu olan koltuklar seçimden çıkarıldı."));
      hepsiniCiz();
      const ak = $("biletTakvimSeridi").querySelector(".bd-gun.aktif");
      if (ak) ak.focus({ preventScroll: true });
      return;
    }
    if (hedef.hasAttribute("data-sefer-sirala")) {
      durum.sirala = hedef.getAttribute("data-sefer-sirala");
      $$("[data-sefer-sirala]").forEach(function (b) { b.classList.toggle("aktif", b === hedef); });
      seferleriCiz();
      return;
    }
    if (hedef.classList.contains("bd-sefer")) {
      durum.slot = +hedef.getAttribute("data-slot");
      durum.arac = null;
      const dusen = haritayaUygunlastir();
      if (dusen) toast("ℹ️ " + t("Sefer değiştiği için bazı koltuk seçimleri kaldırıldı."));
      seferleriCiz(); tarifeCiz(); koltukAdimiCiz(); ozetCiz(); durumCipleriCiz();
      const ak = $("bdSeferler").querySelector(".bd-sefer.aktif");
      if (ak) ak.focus({ preventScroll: true });
      return;
    }

    // Adım 2
    if (hedef.classList.contains("bd-tarife")) {
      durum.tarife = hedef.getAttribute("data-tarife");
      fiyatlariYenile();
      haritaCiz(); koltukBilgiCiz(durum.odakNo); yolcuCipleriCiz();
      return;
    }

    // Adım 3
    if (hedef.classList.contains("bd-arac")) {
      const kod = hedef.getAttribute("data-arac");
      if (kod === aktifAracKod()) return;
      durum.arac = kod;
      durum.odakNo = null;
      const dusen = haritayaUygunlastir();
      koltukAdimiCiz(); ozetCiz(); durumCipleriCiz();
      $("bdHaritaKaydir").scrollTop = 0;
      const ak = $("bdAracSecici").querySelector(".bd-arac.aktif");
      if (ak) ak.focus({ preventScroll: true });
      toast("✈ " + ARACLAR[kod].ad + " “" + ARACLAR[kod].lakap + "”" + (dusen ? " · " + t("uyumsuz koltuklar kaldırıldı") : ""));
      return;
    }
    if (hedef.classList.contains("bd-yc-sec")) {
      durum.aktifYolcu = +hedef.getAttribute("data-yolcu");
      yolcuCipleriCiz();
      koltukBilgiCiz(durum.odakNo);
      const a = durum.atamalar[durum.aktifYolcu];
      if (a) kaydirKoltugaGore(a.no);
      const yeni = $("bdYolcuCiplari").querySelector('[data-yolcu="' + durum.aktifYolcu + '"]');
      if (yeni) yeni.focus();
      return;
    }
    if (hedef.classList.contains("bd-yc-sil")) {
      const i = +hedef.getAttribute("data-sil");
      durum.atamalar[i] = null;
      durum.aktifYolcu = i;
      koltukDegisti(null);
      const yeni = $("bdYolcuCiplari").querySelector('[data-yolcu="' + i + '"]');
      if (yeni) yeni.focus();
      return;
    }
    if (hedef.classList.contains("bd-koltuk")) { koltukSec(hedef.getAttribute("data-no")); return; }
    if (hedef.id === "bdOtoAta") { otomatikAta(); return; }
    if (hedef.id === "bdYanYana") { yanYanaOtur(); return; }
    if (hedef.hasAttribute("data-filtre")) {
      durum.filtre = hedef.getAttribute("data-filtre");
      koltukAdimiCiz();
      return;
    }
    if (hedef.hasAttribute("data-kabin-git")) {
      const bant = $("bdKabin-" + hedef.getAttribute("data-kabin-git"));
      const kap = $("bdHaritaKaydir");
      if (bant && kap) kap.scrollTo({ top: bant.offsetTop - 8, behavior: sakinMi() ? "auto" : "smooth" });
      return;
    }

    // Adım 5
    if (hedef.hasAttribute("data-doldur") || hedef.hasAttribute("data-ornek")) {
      const i = +(hedef.getAttribute("data-doldur") || hedef.getAttribute("data-ornek"));
      const y = yolcuListesi()[i];
      let kaynak;
      if (hedef.hasAttribute("data-ornek")) {
        const havuz = ORNEK[y.tur];
        const tureSira = yolcuListesi().slice(0, i).filter(function (x) { return x.tur === y.tur; }).length;
        kaynak = havuz[tureSira % havuz.length];
      } else {
        kaynak = kayitliAdaylar()[+hedef.getAttribute("data-aday")];
      }
      if (!kaynak) return;
      const b = durum.yolcuBilgi[i];
      b.ad = kaynak.ad; b.belge = kaynak.belge || b.belge; b.uyruk = kaynak.uyruk || b.uyruk;
      if (kaynak.dogum) b.dogum = kaynak.dogum;
      if (kaynak.cinsiyet) b.cinsiyet = kaynak.cinsiyet;
      yolcuFormlariCiz();
      uyariGoster(5, null);
      toast("✓ " + t("Yolcu bilgileri dolduruldu") + ": " + kaynak.ad);
      return;
    }

    // Adım 6
    if (hedef.id === "kuponUygulaButon") { kuponUygula(); return; }
  });

  // Klavye: koltuk haritası (ok tuşları, Home/End)
  haritaEl.addEventListener("keydown", function (e) {
    const b = e.target.closest(".bd-koltuk");
    if (!b) return;
    const yonler = { ArrowLeft: "sol", ArrowRight: "sag", ArrowUp: "yukari", ArrowDown: "asagi" };
    let hedefNo = null;
    if (yonler[e.key]) {
      const k = komsuKoltuk(b.getAttribute("data-no"), yonler[e.key]);
      if (k) hedefNo = k.no;
    } else if (e.key === "Home" || e.key === "End") {
      const tum = $$(".bd-koltuk", haritaEl);
      hedefNo = (e.key === "Home" ? tum[0] : tum[tum.length - 1]).getAttribute("data-no");
    } else return;
    e.preventDefault();
    if (!hedefNo) return;
    const yeni = haritaEl.querySelector('[data-no="' + hedefNo + '"]');
    b.tabIndex = -1;
    yeni.tabIndex = 0;
    yeni.focus();
    durum.odakNo = hedefNo;
    koltukBilgiCiz(hedefNo);
  });
  // Fareyle üzerine gelince bilgi paneli
  haritaEl.addEventListener("pointerover", function (e) {
    const b = e.target.closest(".bd-koltuk");
    if (b) koltukBilgiCiz(b.getAttribute("data-no"));
  });
  haritaEl.addEventListener("pointerleave", function () { koltukBilgiCiz(durum.odakNo); });
  haritaEl.addEventListener("focusin", function (e) {
    const b = e.target.closest(".bd-koltuk");
    if (b) koltukBilgiCiz(b.getAttribute("data-no"));
  });
  // Haritayı kaydırınca etkin kabin sekmesi
  let haritaKare = 0;
  $("bdHaritaKaydir").addEventListener("scroll", function () {
    if (!haritaKare) haritaKare = requestAnimationFrame(kabinSekmesiGuncelle);
  }, { passive: true });
  function kabinSekmesiGuncelle() {
    haritaKare = 0;
    const kap = $("bdHaritaKaydir");
    let etkin = null;
    $$(".bd-kabin-bant", haritaEl).forEach(function (bant) { if (bant.offsetTop - kap.scrollTop <= 40) etkin = bant.getAttribute("data-kabin"); });
    if (!etkin) { const ilk = haritaEl.querySelector(".bd-kabin-bant"); etkin = ilk ? ilk.getAttribute("data-kabin") : null; }
    $$(".bd-kabin-sekme").forEach(function (s) {
      const ak = s.getAttribute("data-kabin-git") === etkin;
      s.classList.toggle("aktif", ak);
      s.setAttribute("aria-selected", ak ? "true" : "false");
    });
  }

  radyoKlavye($$(".bd-segment-3")[0], ".bd-mod");
  radyoKlavye($$(".bd-segment-2")[0], ".bd-yon");
  radyoKlavye($("biletTakvimSeridi"), ".bd-gun");
  radyoKlavye($("bdSeferler"), ".bd-sefer");
  radyoKlavye($$(".bd-tarifeler")[0], ".bd-tarife");
  radyoKlavye($("bdAracSecici"), ".bd-arac");

  // Form alanları
  kalkisSel.addEventListener("change", function () {
    if (this.value === durum.varis) durum.varis = durum.kalkis;
    durum.kalkis = this.value;
    haritayaUygunlastir();
    hepsiniCiz();
  });
  varisSel.addEventListener("change", function () {
    if (this.value === durum.kalkis) durum.kalkis = durum.varis;
    durum.varis = this.value;
    haritayaUygunlastir();
    hepsiniCiz();
  });
  gidisInp.addEventListener("change", function () {
    if (!this.value) return;
    durum.gidis = this.value < BUGUN ? BUGUN : this.value;
    if (durum.donus < durum.gidis) durum.donus = gunEkle(durum.gidis, 7);
    haritayaUygunlastir();
    hepsiniCiz();
  });
  donusInp.addEventListener("change", function () {
    if (!this.value) return;
    durum.donus = this.value < durum.gidis ? durum.gidis : this.value;
    modCiz(); ozetCiz();
  });
  $$(".bd-ekstra input").forEach(function (c) {
    c.addEventListener("change", function () { ekstraCiz(); ozetCiz(); durumCipleriCiz(); });
  });
  $("bdYolcuFormlari").addEventListener("input", function (e) {
    const el = e.target.closest("[data-alan]");
    if (!el) return;
    const b = durum.yolcuBilgi[+el.getAttribute("data-i")];
    if (b) b[el.getAttribute("data-alan")] = el.value;
    if (el.classList.contains("bd-hatali")) { el.classList.remove("bd-hatali"); el.removeAttribute("aria-invalid"); }
  });
  $("bdYolcuFormlari").addEventListener("change", function (e) {
    const el = e.target.closest("[data-alan]");
    if (!el) return;
    const b = durum.yolcuBilgi[+el.getAttribute("data-i")];
    if (b) b[el.getAttribute("data-alan")] = el.value;
  });
  ["bdTelefon", "bdEposta"].forEach(function (id) {
    $(id).addEventListener("input", function () { this.classList.remove("bd-hatali"); this.removeAttribute("aria-invalid"); });
  });
  $("biletMilKullanChk").addEventListener("change", function () { durum.mil = this.checked; fiyatlariYenile(); });
  $("biletFiyatKilitleChk").addEventListener("change", function () { durum.kilit = this.checked; fiyatlariYenile(); });
  $("kuponInput").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); kuponUygula(); } });

  function kuponUygula() {
    const inp = $("kuponInput"), msj = $("kuponMesaj");
    const kod = inp.value.trim().toUpperCase();
    if (!kod) { msj.textContent = t("Lütfen bir kupon kodu girin."); msj.className = "bd-kupon-mesaj hata"; inp.focus(); return; }
    if (kod === "FERHAT2026") {
      durum.kupon = 20; durum.kuponKod = kod;
      msj.innerHTML = "🎉 <strong>" + t("Tebrikler!") + "</strong> FERHAT2026 · −" + para(20);
      msj.className = "bd-kupon-mesaj basari";
    } else {
      durum.kupon = 0; durum.kuponKod = "";
      msj.textContent = t("Geçersiz veya süresi dolmuş kupon kodu. İpucu: FERHAT2026");
      msj.className = "bd-kupon-mesaj hata";
    }
    fiyatlariYenile();
  }

  // Adım çubuğu
  $("bdAdimCubugu").addEventListener("click", function (e) {
    const b = e.target.closest(".bd-adim");
    if (!b || b.disabled) return;
    adimaGit(+b.getAttribute("data-adim"));
  });

  // Mobil alt çubuk ve özet çekmecesi
  function ozetPanelKapat() {
    document.body.classList.remove("bd-ozet-acik");
    $("bdMobilDetay").setAttribute("aria-expanded", "false");
    $("bdOzetPerde").hidden = true;
  }
  $("bdMobilDetay").addEventListener("click", function () {
    const acik = !document.body.classList.contains("bd-ozet-acik");
    document.body.classList.toggle("bd-ozet-acik", acik);
    this.setAttribute("aria-expanded", acik ? "true" : "false");
    $("bdOzetPerde").hidden = !acik;
    if (acik) $("bdOzetKapat").focus();
  });
  $("bdOzetKapat").addEventListener("click", function () { ozetPanelKapat(); $("bdMobilDetay").focus(); });
  $("bdOzetPerde").addEventListener("click", ozetPanelKapat);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("bd-ozet-acik")) { ozetPanelKapat(); $("bdMobilDetay").focus(); }
  });
  $("bdMobilIleri").addEventListener("click", function () {
    if (durum.adim === 6) { form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true })); return; }
    adimaGit(durum.adim + 1);
  });
  const mobilCubuk = $("bdMobilCubuk");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (g) {
      mobilCubuk.classList.toggle("gizli", !g[0].isIntersecting);
    }, { threshold: 0 }).observe(form);
  }

  // Gönderim → sepete yaz ve sepet.html'e geç
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    for (let n = 1; n <= 5; n++) {
      const sonuc = adimDogrula(n);
      if (sonuc) { adimaGit(n); uyariGoster(n, sonuc); return; }
    }
    const s = aktifSefer();
    const h = aktifHarita();
    const k = SEHIR[durum.kalkis], v = SEHIR[durum.varis];
    const f = hesapla();
    const koltuklar = durum.atamalar.map(function (a) { return a.no; });
    const yolcuMetin = [durum.yolcu.yetiskin + " " + t("Yetişkin")];
    if (durum.yolcu.cocuk) yolcuMetin.push(durum.yolcu.cocuk + " " + t("Çocuk"));
    if (durum.yolcu.bebek) yolcuMetin.push(durum.yolcu.bebek + " " + t("Bebek"));
    const urun = {
      id: "bilet-" + s.kod + "-" + durum.gidis + "-" + koltuklar.join("_"),
      baslik: k.ad + " (" + k.iata + ") → " + v.ad + " (" + v.iata + ") · " + s.kod,
      bolge: h.arac.ad + " “" + h.arac.lakap + "” · " + TARIFE[durum.tarife].ad,
      img: h.arac.tur === "otobus" ? "assets/img/ft-kabin-kara.webp" : "assets/img/ft-kabin-hava.webp",
      fiyatUsd: f.toplam,
      sure: tarihBicim(durum.gidis, { day: "numeric", month: "long", year: "numeric" }) + " · " + s.saat +
        (durum.gidisDonus ? " · " + t("Gidiş-Dönüş") : "") + " · " + yolcuMetin.join(", ") + " · " + t("Koltuk") + ": " + koltuklar.join(", ")
    };
    const btn = $("bdGonder");
    btn.disabled = true;
    btn.classList.add("bd-yukleniyor");
    if (typeof window.ftDinamikSepeteEkle === "function") window.ftDinamikSepeteEkle(urun, btn);
    setTimeout(function () { window.location.href = "sepet.html"; }, 520);
  });

  // Kur ve dil değişimleri
  window.addEventListener("ft:kurDegisti", function () { hepsiniCiz(); });
  window.addEventListener("ft:dilDegisti", function () {
    yolcuBilgileriniFormdanAl();
    atamalariUyarla();
    hepsiniCiz();
  });
  function yolcuBilgileriniFormdanAl() {
    $$("[data-alan]", $("bdYolcuFormlari")).forEach(function (el) {
      const b = durum.yolcuBilgi[+el.getAttribute("data-i")];
      if (b) b[el.getAttribute("data-alan")] = el.value;
    });
  }

  // Statik ikon yer tutucularını vektör ikonlarla doldur
  $$("[data-ikon]").forEach(function (el) {
    if (!el.innerHTML.trim()) el.innerHTML = ikon(el.getAttribute("data-ikon"), +(el.getAttribute("data-boyut") || 18));
  });

  // Başlangıç: araç bağlantısı yoksa modun önerilen seferi seçilir
  if (!durum.arac || durum.slot < 0 || durum.slot > 2) durum.slot = onerilenSlot(durum.mod);
  document.documentElement.classList.add("bd-hazir");
  hepsiniCiz();
});
