// Ferhat Turizm — Temel Ön-Yüz İşlemleri
// Samsun Üniversitesi İleri CSS Dersi Uygulaması

document.addEventListener("DOMContentLoaded", function () {
  // Ortak çeviri yardımcısı (i18n.js: Türkçede metni olduğu gibi döndürür)
  const cev = function (m) { return typeof window.ftCevir === "function" ? window.ftCevir(m) : m; };

  // 1. Çok-Modlu Arama Formu Sekme Değişimi, Yön Swap, PNR Check-In & Uçuş Durumu (Anasayfa)
  const sekmeButonlari = document.querySelectorAll(".arama-sekme-buton");
  const seferAramaForm = document.getElementById("ftSeferAramaForm");
  const pnrPanel = document.getElementById("ftPnrPanel");
  const durumPanel = document.getElementById("ftDurumPanel");
  const ulasimSec = document.getElementById("ftUlasimSec");

  sekmeButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
      sekmeButonlari.forEach(function (b) { b.classList.remove("aktif"); });
      this.classList.add("aktif");
      const hedef = this.getAttribute("data-hedef") || "hepsi";

      if (seferAramaForm && pnrPanel && durumPanel) {
        const pnrMi = hedef === "pnr";
        const durumMu = hedef === "durum";
        seferAramaForm.classList.toggle("d-none", pnrMi || durumMu);
        pnrPanel.classList.toggle("d-none", !pnrMi);
        durumPanel.classList.toggle("d-none", !durumMu);

        if (!pnrMi && !durumMu && ulasimSec) {
          if (hedef === "ucus") ulasimSec.value = "ucak";
          else if (hedef === "karayolu") ulasimSec.value = "otobus";
          else if (hedef === "paket") ulasimSec.value = "vip";
          else ulasimSec.value = "tumu";
        }
      }
    });
  });

  // Kalkış <-> Varış 180° Dönen Tek Tıkla Değiştir Butonu
  const swapBtn = document.getElementById("ftYonDegistirBtn");
  const kalkisSec = document.getElementById("ftKalkisSec");
  const varisSec = document.getElementById("ftVarisSec");
  if (swapBtn && kalkisSec && varisSec) {
    swapBtn.addEventListener("click", function () {
      const tmp = kalkisSec.value;
      kalkisSec.value = varisSec.value;
      varisSec.value = tmp;
      this.classList.toggle("dondu");
    });
  }

  // Çalışan PNR & Online Check-In Motoru
  const pnrForm = document.getElementById("ftPnrForm");
  const pnrSonuc = document.getElementById("ftPnrSonuc");
  const pnrVeri = {
    FT2026BK: { kod: "FT2026BK", yolcu: "HÜSEYİN ORHAN KIRTAY", sefer: "FT-101", rota: "Bakü (GYD) → Dubai (DXB)", tarih: ileriTarihMetni(21, "09:40"), koltuk: "4A Business", kapi: "B12 · CIP Lounge", ucak: "Airbus A320neo “Gökbörü”", bagaj: "30 kg + 8 kg Kabin" },
    FT2026DX: { kod: "FT2026DX", yolcu: "MEHMET YILMAZ", sefer: "FT-204", rota: "Dubai (DXB) → Riyad (RUH)", tarih: ileriTarihMetni(21, "13:15"), koltuk: "2D First Class", kapi: "T3-A08 VIP", ucak: "Embraer E195-E2 “Körfez Yıldızı”", bagaj: "40 kg + CIP Transfer" },
    FT2026RH: { kod: "FT2026RH", yolcu: "ALİHAN RESULZADE", sefer: "FT-308", rota: "Riyad (RUH) → Kahire (CAI)", tarih: ileriTarihMetni(21, "16:50"), koltuk: "6A Cam Kenarı", kapi: "K1 · Kapı 05", ucak: "Boeing 737-800 “Nil Şahini”", bagaj: "30 kg + Gurme Menü" }
  };
  window.ftPnrVeri = pnrVeri; // canlı destek PNR sekmesi de aynı kayıtları kullanır

  document.querySelectorAll(".ft-ornek-cip").forEach(function (cip) {
    cip.addEventListener("click", function () {
      const k = document.getElementById("ftPnrKodGirdi");
      const s = document.getElementById("ftPnrSoyadGirdi");
      if (k) k.value = this.getAttribute("data-pnr") || "";
      if (s) s.value = this.getAttribute("data-soyad") || "";
      if (pnrForm) pnrForm.dispatchEvent(new Event("submit"));
    });
  });

  if (pnrForm && pnrSonuc) {
    pnrForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const kod = (document.getElementById("ftPnrKodGirdi").value || "").trim().toUpperCase();
      const soyad = (document.getElementById("ftPnrSoyadGirdi").value || "").trim().toUpperCase();
      const kayit = pnrVeri[kod] || {
        kod: kod || "FT2026VIP",
        yolcu: (soyad || "DEĞERLİ MİSAFİRİMİZ") + " · VIP YOLCU",
        sefer: "FT-302",
        rota: "Bakü (GYD) → Dubai (DXB)",
        tarih: ileriTarihMetni(21, "10:30"),
        koltuk: "5A Avantaj Plus",
        kapi: "A04 · VIP Terminal",
        ucak: "Airbus A320neo “Gökbörü”",
        bagaj: "30 kg + 8 kg Kabin"
      };
      pnrSonuc.classList.remove("d-none");
      pnrSonuc.innerHTML =
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-3">' +
          '<div>' +
            '<div class="d-flex flex-wrap align-items-center gap-2 mb-1">' +
              '<span class="badge bg-warning text-dark">PNR: ' + kayit.kod + '</span>' +
              '<span class="badge bg-light text-dark">' + kayit.sefer + '</span>' +
              '<span class="small text-warning fw-bold">' + kayit.ucak + '</span>' +
            '</div>' +
            '<h4 class="h6 text-white fw-bold mb-1">' + kayit.rota + ' · ' + kayit.tarih + '</h4>' +
            '<div class="small text-white-50">Yolcu: <strong class="text-white">' + kayit.yolcu + '</strong> · Koltuk: <strong class="text-warning">' + kayit.koltuk + '</strong> · Kapı: <strong class="text-white">' + kayit.kapi + '</strong> · ' + kayit.bagaj + '</div>' +
          '</div>' +
          '<button type="button" class="ozel-buton ozel-buton-altin btn-sm" id="ftCheckInOnayBtn">✅ Online Check-In Tamamla</button>' +
        '</div>';

      const onayBtn = document.getElementById("ftCheckInOnayBtn");
      if (onayBtn) {
        onayBtn.addEventListener("click", function (ev) {
          this.textContent = "✓ Check-In Onaylandı · QR Hazır";
          this.disabled = true;
          if (typeof window.ftAltinKivilcimSac === "function") window.ftAltinKivilcimSac(ev.clientX, ev.clientY);
          if (typeof window.ftMiniToast === "function") window.ftMiniToast("🎫 " + kayit.kod + " için Online Check-In tamamlandı! Dijital biniş kartınız hazır.");
        });
      }
    });
  }

  // Canlı Uçuş & Sefer Durumu Sorgulayıcı
  const durumForm = document.getElementById("ftDurumForm");
  const durumSonuc = document.getElementById("ftDurumSonuc");
  const durumVeri = {
    "FT-101": { rota: "Bakü (GYD) → Dubai (DXB)", kalkis: "09:40", varis: "12:35", kapi: "GYD T1 · B12", arac: "Airbus A320neo “Gökbörü”", durum: "Havada · Zamanında", yuzde: 68, bilgi: "36.000 ft · 845 km/s · Hazar–Körfez Koridoru", simge: "✈" },
    "FT-204": { rota: "Dubai (DXB) → Riyad (RUH)", kalkis: "13:15", varis: "14:00", kapi: "DXB T3 · A08", arac: "Embraer E195-E2 “Körfez Yıldızı”", durum: "Biniş Başladı", yuzde: 14, bilgi: "Son Çağrı · CIP Lounge Öncelikli Biniş", simge: "✈" },
    "FT-308": { rota: "Riyad (RUH) → Kahire (CAI)", kalkis: "16:50", varis: "18:30", kapi: "RUH T2 · K05", arac: "Boeing 737-800 “Nil Şahini”", durum: "Havada · Zamanında", yuzde: 52, bilgi: "38.000 ft · 860 km/s · Kızıldeniz Geçişi", simge: "✈" },
    "FT-412": { rota: "Kahire (CAI) → Bakü (GYD)", kalkis: "20:10", varis: "00:30", kapi: "CAI T3 · C04", arac: "Airbus A320neo “Gökbörü”", durum: "Check-In Açık", yuzde: 8, bilgi: "VIP Terminal Hazır · %100 Zamanında Planlı", simge: "✈" },
    "FT-801": { rota: "Riyad → Dubai 2+1 VIP Konvoy", kalkis: "08:00", varis: "17:45", kapi: "Al Olaya Peron 1", arac: "Mercedes Travego 2+1 VIP", durum: "Yolda · Konvoy", yuzde: 74, bilgi: "Uydu Wi-Fi Aktif · Al Batha Sınır Geçişi Tamam", simge: "🚌" }
  };

  if (durumForm && durumSonuc) {
    durumForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const kod = document.getElementById("ftDurumSeferSec").value;
      const v = durumVeri[kod] || durumVeri["FT-101"];
      durumSonuc.classList.remove("d-none");
      durumSonuc.innerHTML =
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
          '<div><span class="badge bg-warning text-dark me-2">' + kod + '</span><strong class="text-white">' + v.rota + '</strong></div>' +
          '<span class="badge bg-success-subtle text-success border border-success-subtle">' + v.durum + ' · %' + v.yuzde + '</span>' +
        '</div>' +
        '<div class="ft-durum-iz"><div class="ft-durum-dolgu" style="width:' + v.yuzde + '%"></div><span class="ft-durum-ucak-nokta" style="left:' + v.yuzde + '%">' + v.simge + '</span></div>' +
        '<div class="d-flex flex-wrap justify-content-between small text-white-50 gap-2">' +
          '<span>Kalkış: <strong class="text-white">' + v.kalkis + '</strong> (' + v.kapi + ')</span>' +
          '<span class="text-warning fw-semibold">' + v.arac + ' · ' + v.bilgi + '</span>' +
          '<span>Varış: <strong class="text-white">' + v.varis + '</strong></span>' +
        '</div>';
    });
  }

  // 7. Google Haritalar Şube Seçici Etkileşimi (Şubelerimiz & İletişim Sayfaları)
  const haritaKapsayicilari = document.querySelectorAll(".google-harita-kapsayici");

  const subeHaritaVerileri = {
    baku: {
      baslik: "🇦🇿 Bakü Başkent Şubesi & Haydar Aliyev (GYD) Masası",
      adres: "📍 Nizami Küçesi No: 44, Bakü / Azerbaycan — Çalışma Saatleri: 08:30 - 20:00 (Hergün)",
      tel: "+994 12 490 8820",
      telHref: "tel:+994124908820",
      embedUrl: "https://maps.google.com/maps?q=Nizami+Street+Baku+Azerbaijan&t=&z=15&ie=UTF8&iwloc=&output=embed",
      yolTarifiUrl: "https://www.google.com/maps/dir/?api=1&destination=Nizami+Street+Baku+Azerbaijan"
    },
    dubai: {
      baslik: "🇦🇪 Dubai Başkent Şubesi & Dubai Int. (DXB) T3 VIP Masası",
      adres: "📍 Sheikh Zayed Road Tower 3, Kat 12, Dubai / BAE — Çalışma Saatleri: 24 Saat Açık",
      tel: "+971 4 330 9940",
      telHref: "tel:+97143309940",
      embedUrl: "https://maps.google.com/maps?q=Sheikh+Zayed+Road+Dubai&t=&z=15&ie=UTF8&iwloc=&output=embed",
      yolTarifiUrl: "https://www.google.com/maps/dir/?api=1&destination=Sheikh+Zayed+Road+Dubai"
    },
    riyad: {
      baslik: "🇸🇦 Riyad Başkent Şubesi & 80 Araçlık Karayolu Üssü",
      adres: "📍 King Fahd Rd., Al Olaya İş Merkezi, Riyad / KSA — Çalışma Saatleri: 08:00 - 23:00 (Hergün)",
      tel: "+966 11 280 5510",
      telHref: "tel:+966112805510",
      embedUrl: "https://maps.google.com/maps?q=King+Fahd+Road+Al+Olaya+Riyadh&t=&z=15&ie=UTF8&iwloc=&output=embed",
      yolTarifiUrl: "https://www.google.com/maps/dir/?api=1&destination=King+Fahd+Road+Al+Olaya+Riyadh"
    },
    kahire: {
      baslik: "🇪🇬 Kahire Başkent Şubesi & Nil Masası",
      adres: "📍 Tahrir Meydanı, Nil İş Kulesi No: 8, Kahire / Mısır — Çalışma Saatleri: 09:00 - 21:00 (Hergün)",
      tel: "+20 2 2578 4400",
      telHref: "tel:+20225784400",
      embedUrl: "https://maps.google.com/maps?q=Tahrir+Square+Cairo+Egypt&t=&z=15&ie=UTF8&iwloc=&output=embed",
      yolTarifiUrl: "https://www.google.com/maps/dir/?api=1&destination=Tahrir+Square+Cairo+Egypt"
    }
  };

  haritaKapsayicilari.forEach(function (kapsayici) {
    const sekmeler = kapsayici.querySelectorAll(".google-harita-sekme");
    const iframe = kapsayici.querySelector(".google-harita-iframe");
    const baslik = kapsayici.querySelector(".harita-sube-baslik");
    const adres = kapsayici.querySelector(".harita-sube-adres");
    const tel = kapsayici.querySelector(".harita-sube-tel");
    const yolTarifi = kapsayici.querySelector(".harita-yol-tarifi");

    sekmeler.forEach(function (sekme) {
      sekme.addEventListener("click", function () {
        sekmeler.forEach(function (s) { s.classList.remove("aktif"); });
        this.classList.add("aktif");

        const sehirKey = this.getAttribute("data-sehir");
        const veri = subeHaritaVerileri[sehirKey];

        if (veri) {
          if (iframe) iframe.src = veri.embedUrl;
          if (baslik) baslik.textContent = veri.baslik;
          if (adres) adres.textContent = veri.adres;
          if (tel) {
            tel.textContent = "📞 " + veri.tel;
            tel.href = veri.telHref;
          }
          if (yolTarifi) yolTarifi.href = veri.yolTarifiUrl;
        }
      });
    });
  });

  // 8. TAM OPTİMİZE BİRLEŞİK AKILLI SİTE İÇİ ARAMA MOTORU (Navbar + Ctrl+K Senkron)
  const navAramaKutulari = document.querySelectorAll(".nav-arama-kutusu");

  function ftMetinNorm(s) {
    return String(s || "")
      .toLocaleLowerCase("tr-TR")
      .replace(/[ıİ]/g, "i")
      .replace(/[şŞ]/g, "s")
      .replace(/[ğĞ]/g, "g")
      .replace(/[üÜ]/g, "u")
      .replace(/[öÖ]/g, "o")
      .replace(/[çÇ]/g, "c")
      .replace(/[-_·]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function ftYakinMi(kelime, hedef) {
    if (!kelime || kelime.length < 3) return false;
    if (hedef.includes(kelime)) return true;
    const parcalar = hedef.split(" ");
    for (let i = 0; i < parcalar.length; i++) {
      const p = parcalar[i];
      if (Math.abs(p.length - kelime.length) > 1 || p.length < 3) continue;
      // Bitişik harf devrilmesi (Damerau-Levenshtein: örn. "dubia" -> "dubai")
      if (p.length === kelime.length) {
        let farklar = [];
        for (let k = 0; k < p.length; k++) {
          if (p[k] !== kelime[k]) farklar.push(k);
        }
        if (farklar.length === 1) return true;
        if (farklar.length === 2 && farklar[1] === farklar[0] + 1 &&
            p[farklar[0]] === kelime[farklar[1]] && p[farklar[1]] === kelime[farklar[0]]) {
          return true;
        }
      }
      let hata = 0;
      let a = 0;
      let b = 0;
      while (a < kelime.length && b < p.length) {
        if (kelime[a] === p[b]) { a++; b++; }
        else {
          hata++;
          if (hata > 1) break;
          if (kelime.length > p.length) a++;
          else if (p.length > kelime.length) b++;
          else { a++; b++; }
        }
      }
      if (hata + (kelime.length - a) + (p.length - b) <= 1) return true;
    }
    return false;
  }

  function ftVurgula(metin, sorgu) {
    const q = (sorgu || "").trim();
    if (!q || q.length < 2) return metin;
    const trDesen = ftMetinNorm(q)
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/i/g, "[iİıI]")
      .replace(/u/g, "[uüUÜ]")
      .replace(/o/g, "[oöOÖ]")
      .replace(/s/g, "[sşSŞ]")
      .replace(/g/g, "[gğGĞ]")
      .replace(/c/g, "[cçCÇ]");
    try {
      return metin.replace(new RegExp("(" + trDesen + ")", "gi"), "<mark class=\"ft-arama-mark\">$1</mark>");
    } catch (e) {
      return metin;
    }
  }

  const siteAramaIndeksi = [
    // 1. Seferler & Turlar
    { kat: "Seferler & Turlar", baslik: "Bilet Al & Kabin Koltuk Seçimi", alt: "7 günlük takvim, 2+2 uçak / 2+1 otobüs haritası", url: "bilet-detay.html", etiket: "Bilet", ikon: "bilet", anahtarlar: "bilet al rezervasyon koltuk secimi tarife ucus sefer ucak otobus takvim gidis donus" },
    { kat: "Seferler & Turlar", baslik: "Tüm Turlar & Ortadoğu Paketleri", alt: "Bakü, Dubai, Riyad ve Kahire gidiş-dönüş turları", url: "turlar.html", etiket: "Turlar", ikon: "yildiz", anahtarlar: "tur gezi kultur ekspres kombine paket rota kategori fiyat" },
    { kat: "Seferler & Turlar", baslik: "Bakü Ateşgah & Hazar Rüyası", alt: "4 Gün / 3 Gece · Özel Uçak + 5★ Otel", url: "tur-detay.html?tur=baku", etiket: "$380", fiyatUsd: 380, ikon: "ucak", anahtarlar: "baku azerbaycan hazar atesgah icerisehir gyd ucak turu" },
    { kat: "Seferler & Turlar", baslik: "Dubai Lüks Safarisi & Metropol Turu", alt: "5 Gün / 4 Gece · Uçak + 4x4 Çöl Safari", url: "tur-detay.html?tur=dubai", etiket: "$520", fiyatUsd: 520, ikon: "ucak", anahtarlar: "dubai bae burj khalifa col safari dxb korfez lux tur" },
    { kat: "Seferler & Turlar", baslik: "Riyad Diriyah & Krallık Kültür Turu", alt: "3 Gün / 2 Gece · 2+1 VIP Mercedes Travego", url: "tur-detay.html?tur=riyad", etiket: "$310", fiyatUsd: 310, ikon: "otobus", anahtarlar: "riyad suudi arabistan diriyah ruh otobus kara filosu" },
    { kat: "Seferler & Turlar", baslik: "Kahire Piramitler & Nil Seyahati", alt: "4 Gün / 3 Gece · Gize, Sfenks & Nil Teknesi", url: "tur-detay.html?tur=kahire", etiket: "$440", fiyatUsd: 440, ikon: "kurumsal", anahtarlar: "kahire misir piramit nil cai gize medeniyet ucak turu" },
    { kat: "Seferler & Turlar", baslik: "FT-101 · Bakü (GYD) → Dubai (DXB)", alt: "Airbus A320neo “Gökbörü” · 07:45 / 09:40 Direkt", url: "bilet-detay.html?hat=baku-dubai", etiket: "FT-101", ikon: "kalkis", anahtarlar: "ft101 ft 101 baku dubai gyd dxb gokboru a320neo sabah ucusu" },
    { kat: "Seferler & Turlar", baslik: "FT-204 · Dubai (DXB) → Riyad (RUH)", alt: "Embraer E195-E2 “Körfez Yıldızı” · 13:15 Direkt", url: "bilet-detay.html?tur=riyad", etiket: "FT-204", ikon: "kalkis", anahtarlar: "ft204 ft 204 dubai riyad dxb ruh embraer korfez yildizi" },
    { kat: "Seferler & Turlar", baslik: "FT-308 · Riyad (RUH) → Kahire (CAI)", alt: "Boeing 737-800 “Nil Şahini” · 16:50 Direkt", url: "bilet-detay.html?tur=kahire", etiket: "FT-308", ikon: "kalkis", anahtarlar: "ft308 ft 308 riyad kahire ruh cai boeing nil sahini" },
    { kat: "Seferler & Turlar", baslik: "FT-412 · Kahire (CAI) → Bakü (GYD)", alt: "Airbus A320neo “Gökbörü” · 20:10 Direkt", url: "bilet-detay.html?tur=baku", etiket: "FT-412", ikon: "kalkis", anahtarlar: "ft412 ft 412 kahire baku cai gyd aksam seferi" },
    { kat: "Seferler & Turlar", baslik: "FT-801 · Riyad ↔ Dubai 2+1 VIP Konvoy", alt: "80 Araçlık Mercedes Travego · 4K & Uydu Wi-Fi", url: "bilet-detay.html?tur=dubai", etiket: "FT-801", ikon: "otobus", anahtarlar: "ft801 ft 801 riyad dubai otobus karayolu konvoy 2+1 travego" },

    // 2. Hızlı Araçlar & Kuponlar
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "PNR Sorgulama & Online Check-In", alt: "Örnek kodlar: FT2026BK · FT2026DX · FT2026RH", url: "index.html#aramaBolumu", etiket: "Check-In", ikon: "bilet", anahtarlar: "pnr check in checkin biniş kartı qr sorgula ft2026bk ft2026dx ft2026rh" },
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "Canlı Uçuş & Sefer Durumu Takibi", alt: "Anlık irtifa, kapı ve mekanik Split-Flap kalkış panosu", url: "index.html#ftSplitFlapPano", etiket: "Canlı", ikon: "radar", anahtarlar: "ucus durumu split flap kalkis panosu rotar kapi terminal canli takip" },
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "Rüya Rota & Anlık Bütçe Sihirbazı", alt: "Çoklu başkent seç, yolcu & gün belirle, anında fiyatla", url: "index.html#ftSeyahatStudyosu", etiket: "Stüdyo", ikon: "pusula", anahtarlar: "rota sihirbazi butce planlayici paket olustur fiyat hesapla" },
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "3D Holografik Biniş Kartı (+PNG İndir)", alt: "Kişisel biniş kartı tasarla ve yüksek çözünürlüklü indir", url: "index.html#ftSeyahatStudyosu", etiket: "3D Kart", ikon: "indir", anahtarlar: "3d binis karti boarding pass png indir qr kart tasarla" },
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "Anlık Vize, Hava Durumu & Bagaj Asistanı", alt: "Pasaportuna göre vize, 4 başkent iklimi ve bagaj hesabı", url: "index.html#ftSeyahatAsistani", etiket: "Asistan", ikon: "vize", anahtarlar: "vize pasaport e-vize kapida vize hava durumu iklim bagaj kg ucreti" },
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "FERHAT2026 — %15 Online İndirim Kuponu", alt: "Sepette tek tıkla %15 indirim uygula", url: "sepet.html?kupon=FERHAT2026", etiket: "-%15", ikon: "hediye", anahtarlar: "kupon indirim promosyon ferhat2026 kampanya firsat kod" },
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "PUSULA10 & HOSGELDIN10 — %10 İndirim", alt: "Altın Pusula ve VIP Club özel indirim kodları", url: "sepet.html?kupon=PUSULA10", etiket: "-%10", ikon: "hediye", anahtarlar: "pusula10 hosgeldin10 ortadogu15 anket5 mil25 kupon indirim" },
    { kat: "Hızlı Araçlar & Kuponlar", baslik: "Hava Business vs. 2+1 Kara Kabin Kıyaslama", alt: "Sürüklenebilir Before/After VIP kabin perdesi", url: "index.html#ftKabinVeKesif", etiket: "Kıyasla", ikon: "terazi", anahtarlar: "kabin kiyaslama before after business travego karsilastir" },

    // 3. Şubeler & Başkentler
    { kat: "Şubeler & Başkentler", baslik: "Bakü Başkent Şubesi & GYD Masası", alt: "Nizami Küçesi No: 44 · +994 12 490 8820", url: "sube-tanitim.html#baku", etiket: "Bakü", ikon: "konum", anahtarlar: "baku azerbaycan nizami gyd sube ofis telefon harita" },
    { kat: "Şubeler & Başkentler", baslik: "Dubai VIP Şubesi & Terminal 3 Masası", alt: "Sheikh Zayed Rd. Tower 3 · 7/24 Açık", url: "sube-tanitim.html#dubai", etiket: "Dubai", ikon: "konum", anahtarlar: "dubai bae dxb sheikh zayed terminal 3 vip lounge sube" },
    { kat: "Şubeler & Başkentler", baslik: "Riyad Şubesi & 80 Araçlık Filo Üssü", alt: "King Fahd Rd. Al Olaya · +966 11 280 5510", url: "sube-tanitim.html#riyad", etiket: "Riyad", ikon: "konum", anahtarlar: "riyad suudi arabistan ruh kral fahd olaya sube" },
    { kat: "Şubeler & Başkentler", baslik: "Kahire Şubesi & Nil Kültür Masası", alt: "Tahrir Meydanı Nil Kulesi · +20 2 2578 4400", url: "sube-tanitim.html#kahire", etiket: "Kahire", ikon: "konum", anahtarlar: "kahire misir cai tahrir nil sube" },
    { kat: "Şubeler & Başkentler", baslik: "4 Başkent Şehir Tanıtım Rehberi", alt: "İkonik duraklar, gastronomi, iklim ve karşılaştırma", url: "sehirler.html", etiket: "Rehber", ikon: "sehir", anahtarlar: "sehirler rehberi gezi duraklari yemek gastronomi kultur" },

    // 4. Sayfalar & Kurumsal
    { kat: "Sayfalar & Kurumsal", baslik: "Rezervasyon Sepeti & 3D Kartlı Ödeme", alt: "Canlı taksit, IBAN/EFT, Ferhat Miles ve 256-Bit SSL", url: "sepet.html", etiket: "Ödeme", ikon: "sepet", anahtarlar: "sepet odeme kredi karti taksit havale ssl 3d secure satin al" },
    { kat: "Sayfalar & Kurumsal", baslik: "Kullanıcı Profilim, Biletlerim & Ferhat Miles", alt: "Aktif PNR biletler, kayıtlı yolcular ve mil ödülleri", url: "profil.html", etiket: "Profil", ikon: "kullanici", anahtarlar: "profil hesabim biletlerim miller ferhat miles uyelik qr" },
    { kat: "Sayfalar & Kurumsal", baslik: "Üye Girişi & Yeni Kayıt Portalı", alt: "Giriş yapın veya +2.500 Hoş Geldin Mili ile üye olun", url: "giris.html", etiket: "Üyelik", ikon: "kilit", anahtarlar: "giris yap kayit ol uye ol sifre sifirla oturum ac" },
    { kat: "Sayfalar & Kurumsal", baslik: "Hava & Kara Filomuz (3 Uçak · 80 VIP Araç)", alt: "A320neo, Boeing 737-800, Embraer E195-E2 & Travego", url: "filomuz.html", etiket: "Filo", ikon: "ucak", anahtarlar: "filomuz ucak otobus sprinter safari arac teknik ozellik" },
    { kat: "Sayfalar & Kurumsal", baslik: "Canlı Filo Radarı & Karşılıklı Sefer Hatları", alt: "4 başkent haritalı şube konumları ve tarife çizelgesi", url: "subeler-rotalar.html", etiket: "Radar", ikon: "harita", anahtarlar: "radar hatlar rota harita sefer saatleri" },
    { kat: "Sayfalar & Kurumsal", baslik: "Personel Kadrosu & VIP Kabin Hizmetleri", alt: "Kaptan pilotlar, 4 dil bilen ekip ve sıcak gurme menü", url: "ekibimiz-kabin.html", etiket: "Kabin", ikon: "ekip", anahtarlar: "personel ekip kabin pilot hostes ikram gurme yemek" },
    { kat: "Sayfalar & Kurumsal", baslik: "Seyahat Sigortası & Canlı Prim Hesaplayıcı", alt: "50.000€ tıbbi güvence, bagaj kayıp ve iptal koruması", url: "seyahat-sigortasi.html", etiket: "Sigorta", ikon: "kalkan", anahtarlar: "sigorta teminat saglik bagaj kayip iptal police prim" },
    { kat: "Sayfalar & Kurumsal", baslik: "Seyahat Blogu & Editör Günlükleri", alt: "48 saatlik şehir rotaları, vize ve gastronomi yazıları", url: "blog.html", etiket: "Blog", ikon: "blog", anahtarlar: "blog makale yazi haber ipucu rehber" },
    { kat: "Sayfalar & Kurumsal", baslik: "Sıkça Sorulan Sorular (SSS) & Kurallar", alt: "Bagaj hakkı, vize, iptal, helal ikram ve refakat", url: "sss.html", etiket: "Yardım", ikon: "soru", anahtarlar: "sss soru cevap bagaj iptal degisim iade kurallar yardim" },
    { kat: "Sayfalar & Kurumsal", baslik: "Müşteri Memnuniyeti Anketi (%5 Ödül)", alt: "Deneyiminizi puanlayın, ANKET5 kuponunu hemen alın", url: "anket.html", etiket: "Anket", ikon: "anket", anahtarlar: "anket memnuniyet puan yorum nps degerlendirme" },
    { kat: "Sayfalar & Kurumsal", baslik: "Hakkımızda & Kurumsal Vizyonumuz", alt: "Ortadoğu taşımacılık standartları ve tarihçemiz", url: "hakkimizda.html", etiket: "Kurumsal", ikon: "kurumsal", anahtarlar: "hakkimizda vizyon misyon tarihce kalite" },
    { kat: "Sayfalar & Kurumsal", baslik: "Kurumsal Referanslar & Yetki Belgeleri", alt: "TÜRSAB A-14820, IATA, ICAO, ISO 9001 & iş ortakları", url: "referanslar.html", etiket: "Referans", ikon: "odul", anahtarlar: "referans ortak tursab iata iso odul kurumsal" },
    { kat: "Sayfalar & Kurumsal", baslik: "Kariyer & Online İş Başvurusu", alt: "Pilot, kabin memuru, şoför ve operasyon ilanları", url: "kariyer.html", etiket: "Kariyer", ikon: "kariyer", anahtarlar: "kariyer is basvuru ilan cv insan kaynaklari" },
    { kat: "Sayfalar & Kurumsal", baslik: "İletişim & 7/24 Çağrı Merkezi", alt: "+971 4 800 3374 · info@ferhatturizm.com", url: "iletisim.html", etiket: "İletişim", ikon: "telefon", anahtarlar: "iletisim telefon eposta adres cagri merkezi whatsapp" },
    { kat: "Sayfalar & Kurumsal", baslik: "Erişilebilirlik Beyanı & Ayarları", alt: "WCAG 2.2 AA, klavye kısayolları ve erişilebilirlik paneli", url: "erisilebilirlik.html", etiket: "Erişim", ikon: "goz", anahtarlar: "erisilebilirlik engelli ekran okuyucu klavye kontrast yazi boyutu wcag accessibility" },
    { kat: "Sayfalar & Kurumsal", baslik: "KVKK, Gizlilik & Çerez Tercih Portalı", alt: "6698 sayılı kanun aydınlatma ve canlı çerez yönetimi", url: "kvkk.html", etiket: "Yasal", ikon: "belge", anahtarlar: "kvkk gizlilik cerez cookie veri guvenlik yasal" }
  ];

  function ftAkilliAra(hamSorgu) {
    const qNorm = ftMetinNorm(hamSorgu);
    if (!qNorm) return siteAramaIndeksi.slice(0, 8);
    const kelimeler = qNorm.split(" ").filter(Boolean);
    const puanli = [];

    siteAramaIndeksi.forEach(function (oge) {
      const bNorm = ftMetinNorm(oge.baslik);
      const aNorm = ftMetinNorm(oge.alt || "");
      const eNorm = ftMetinNorm(oge.etiket || "");
      const kNorm = ftMetinNorm(oge.anahtarlar || "");
      const tumu = bNorm + " " + aNorm + " " + eNorm + " " + kNorm;

      let skor = 0;
      let hepsiEsles = true;
      for (let i = 0; i < kelimeler.length; i++) {
        const w = kelimeler[i];
        if (bNorm.startsWith(w)) skor += 40;
        else if (bNorm.includes(w)) skor += 28;
        else if (eNorm.includes(w)) skor += 24;
        else if (kNorm.includes(w)) skor += 18;
        else if (aNorm.includes(w)) skor += 12;
        else if (ftYakinMi(w, tumu)) skor += 9;
        else { hepsiEsles = false; break; }
      }
      if (hepsiEsles && skor > 0) {
        if (bNorm.includes(qNorm)) skor += 25;
        puanli.push({ oge: oge, skor: skor });
      }
    });

    puanli.sort(function (x, y) { return y.skor - x.skor; });
    return puanli.map(function (p) { return p.oge; });
  }

  function ftSonAramaEkle(sorgu) {
    const temiz = (sorgu || "").trim();
    if (temiz.length < 2) return;
    try {
      let liste = JSON.parse(localStorage.getItem("ft_son_aramalar") || "[]");
      liste = liste.filter(function (x) { return x.toLowerCase() !== temiz.toLowerCase(); });
      liste.unshift(temiz);
      localStorage.setItem("ft_son_aramalar", JSON.stringify(liste.slice(0, 5)));
    } catch (e) {}
  }

  window.FT_ARAMA_INDEKS = siteAramaIndeksi;
  window.ftAkilliAra = ftAkilliAra;
  window.ftVurgula = ftVurgula;

  navAramaKutulari.forEach(function (kutu) {
    const girdi = kutu.querySelector(".nav-arama-girdi");
    const temizle = kutu.querySelector(".nav-arama-temizle");
    const panel = kutu.querySelector(".nav-arama-sonuc-paneli");
    if (!girdi || !panel) return;

    let aktifIdx = -1;

    function panelKapat() {
      panel.style.display = "none";
      panel.innerHTML = "";
      aktifIdx = -1;
    }

    function hizliOnerilerGoster() {
      let gecmis = [];
      try { gecmis = JSON.parse(localStorage.getItem("ft_son_aramalar") || "[]"); } catch (e) {}
      const populer = ["Dubai", "FT-101", "Vize", "FERHAT2026", "Check-In", "Filomuz"];
      let html = "";
      if (gecmis.length) {
        html += '<div class="nav-arama-sonuc-baslik">Son Aramalarınız</div><div class="nav-arama-cip-satir">' +
          gecmis.map(function (g) { return '<button type="button" class="nav-arama-cip" data-q="' + g + '">' + g + '</button>'; }).join("") +
          '</div>';
      }
      html += '<div class="nav-arama-sonuc-baslik">Hızlı Erişim</div><div class="nav-arama-cip-satir">' +
        populer.map(function (p) { return '<button type="button" class="nav-arama-cip" data-q="' + p + '">' + p + '</button>'; }).join("") +
        '</div>';
      panel.innerHTML = html;
      panel.querySelectorAll(".nav-arama-cip").forEach(function (c) {
        c.addEventListener("click", function () {
          girdi.value = this.getAttribute("data-q") || "";
          sonuclariGoster(girdi.value);
          girdi.focus();
        });
      });
      panel.style.display = "block";
    }

    function sonuclariGoster(sorgu) {
      const q = sorgu.trim();
      aktifIdx = -1;
      if (!q) {
        kutu.classList.remove("dolu");
        if (temizle) temizle.style.display = "none";
        hizliOnerilerGoster();
        return;
      }

      kutu.classList.add("dolu");
      if (temizle) temizle.style.display = "inline-flex";

      const eslesenler = ftAkilliAra(q);
      panel.innerHTML = "";

      if (eslesenler.length === 0) {
        panel.innerHTML = '<p class="nav-arama-bos-mesaj">Eşleşen sonuç bulunamadı: "' + q + '"<br><small style="opacity:.7">İpucu: Bakü, Dubai, FT-101, Vize veya FERHAT2026 yazabilirsiniz.</small></p>';
      } else {
        const gruplar = {};
        eslesenler.slice(0, 7).forEach(function (item) {
          if (!gruplar[item.kat]) gruplar[item.kat] = [];
          gruplar[item.kat].push(item);
        });

        let html = '<div class="nav-arama-sonuc-baslik">Akıllı Sonuçlar (' + eslesenler.length + ')</div>';
        Object.keys(gruplar).forEach(function (kat) {
          html += '<div class="nav-arama-kat-etiket">' + kat + '</div>';
          gruplar[kat].forEach(function (item) {
            const ikonSvg = typeof window.ftIkon === "function" ? window.ftIkon(item.ikon, 15) : "";
            const etiket = item.fiyatUsd && typeof window.ftParaBicimle === "function"
              ? window.ftParaBicimle(item.fiyatUsd, false)
              : item.etiket;
            html += '<a href="' + item.url + '" class="nav-arama-sonuc-oge">' +
              '<span class="nav-arama-sonuc-sol">' +
                '<span class="nav-arama-oge-ikon">' + ikonSvg + '</span>' +
                '<span class="nav-arama-oge-metin"><strong>' + ftVurgula(item.baslik, q) + '</strong><small>' + item.alt + '</small></span>' +
              '</span>' +
              '<span class="nav-arama-sonuc-etiket">' + etiket + '</span>' +
            '</a>';
          });
        });
        panel.innerHTML = html;
        panel.querySelectorAll(".nav-arama-sonuc-oge").forEach(function (link) {
          link.addEventListener("click", function () { ftSonAramaEkle(q); });
        });
      }

      panel.style.display = "block";
    }

    girdi.addEventListener("input", function () { sonuclariGoster(this.value); });
    girdi.addEventListener("focus", function () { sonuclariGoster(this.value); });

    girdi.addEventListener("keydown", function (e) {
      const ogeler = Array.from(panel.querySelectorAll(".nav-arama-sonuc-oge"));
      if (e.key === "ArrowDown" && ogeler.length) {
        e.preventDefault();
        aktifIdx = (aktifIdx + 1) % ogeler.length;
        ogeler.forEach(function (o, i) { o.classList.toggle("klavye-aktif", i === aktifIdx); });
        ogeler[aktifIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp" && ogeler.length) {
        e.preventDefault();
        aktifIdx = (aktifIdx - 1 + ogeler.length) % ogeler.length;
        ogeler.forEach(function (o, i) { o.classList.toggle("klavye-aktif", i === aktifIdx); });
        ogeler[aktifIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        const hedef = ogeler[aktifIdx] || ogeler[0];
        if (hedef) {
          ftSonAramaEkle(this.value);
          window.location.href = hedef.href;
        } else if (this.value.trim().length > 0) {
          ftSonAramaEkle(this.value);
          window.location.href = "turlar.html";
        }
      } else if (e.key === "Escape") {
        panelKapat();
        girdi.blur();
      }
    });

    if (temizle) {
      temizle.addEventListener("click", function () {
        girdi.value = "";
        kutu.classList.remove("dolu");
        temizle.style.display = "none";
        hizliOnerilerGoster();
        girdi.focus();
      });
    }

    document.addEventListener("click", function (e) {
      if (!kutu.contains(e.target)) panelKapat();
    });
  });

  // 9. Başa Dön (Scroll to Top) Düğmesi ve Altbilgi Bağlantısı
  const basaDonButonu = document.getElementById("basaDonButonu");
  const basaDonLinkleri = document.querySelectorAll(".altbilgi-basa-don-link");

  function basaKaydir(e) {
    if (e) e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  if (basaDonButonu) {
    basaDonButonu.addEventListener("click", basaKaydir);
  }

  basaDonLinkleri.forEach(function (link) {
    link.addEventListener("click", basaKaydir);
  });

  // 10. Altbilgi Minimalist Şube Haritası Sekmeleri
  const altbilgiMiniHaritalar = document.querySelectorAll(".altbilgi-mini-harita");
  const miniHaritaUrlleri = {
    baku: "https://maps.google.com/maps?q=Nizami+Street+Baku+Azerbaijan&t=&z=14&ie=UTF8&iwloc=&output=embed",
    dubai: "https://maps.google.com/maps?q=Sheikh+Zayed+Road+Dubai&t=&z=14&ie=UTF8&iwloc=&output=embed",
    riyad: "https://maps.google.com/maps?q=King+Fahd+Road+Al+Olaya+Riyadh&t=&z=14&ie=UTF8&iwloc=&output=embed",
    kahire: "https://maps.google.com/maps?q=Tahrir+Square+Cairo+Egypt&t=&z=14&ie=UTF8&iwloc=&output=embed"
  };

  altbilgiMiniHaritalar.forEach(function (kapsayici) {
    const sekmeler = kapsayici.querySelectorAll(".altbilgi-harita-sekme");
    const iframe = kapsayici.querySelector(".altbilgi-harita-iframe");
    if (!iframe || !sekmeler.length) return;

    sekmeler.forEach(function (sekme) {
      sekme.addEventListener("click", function () {
        sekmeler.forEach(function (s) { s.classList.remove("aktif"); });
        this.classList.add("aktif");
        const sehir = this.getAttribute("data-sehir");
        if (miniHaritaUrlleri[sehir]) {
          iframe.src = miniHaritaUrlleri[sehir];
        }
      });
    });
  });

  // 11. Turlar Sayfası Filtre Motoru v3: ulaşım, süre, şehir, bütçe, arama + aktif çipler & mobil çekmece
  const turIzgara = document.querySelector(".tur-izgara");
  const turKartlari = document.querySelectorAll(".tur-karti");
  const turAramaGirdi = document.getElementById("turAramaGirdi");
  const turFiyatSurgu = document.getElementById("turFiyatSurgu");
  const turFiyatGosterge = document.getElementById("turFiyatGosterge");
  const sehirKutulari = document.querySelectorAll(".tur-filtre-sehir");
  const ulasimHaplari = document.querySelectorAll(".filtre-hap-buton[data-ulasim]");
  const sureHaplari = document.querySelectorAll(".filtre-hap-buton[data-sure-filtre]");
  const turSayacBilgi = document.getElementById("turSayacBilgi");
  const turFiltreSifirla = document.getElementById("turFiltreSifirla");

  if (turKartlari.length && (turAramaGirdi || turFiyatSurgu || sehirKutulari.length || ulasimHaplari.length)) {
    let aktifUlasim = "hepsi";
    let aktifSure = "hepsi";
    const cipKap = document.getElementById("turAktifCipler");
    const filtreSayiEl = document.getElementById("turFiltreSayi");
    const uygulaSayiEl = document.getElementById("turFiltreUygulaSayi");
    const BUTCE_MAX = turFiyatSurgu ? parseInt(turFiyatSurgu.getAttribute("max") || "800", 10) : 800;

    function hapAdi(liste, deger) {
      let ad = "";
      liste.forEach(function (h) { if ((h.getAttribute("data-ulasim") || h.getAttribute("data-sure-filtre")) === deger) ad = h.textContent.trim(); });
      return ad;
    }

    function cipleriCiz() {
      if (!cipKap) return 0;
      const cipler = [];
      if (aktifUlasim !== "hepsi") cipler.push({ tur: "ulasim", ad: hapAdi(ulasimHaplari, aktifUlasim) });
      if (aktifSure !== "hepsi") cipler.push({ tur: "sure", ad: hapAdi(sureHaplari, aktifSure) });
      const secili = [], tum = [];
      sehirKutulari.forEach(function (chk) {
        const ad = (chk.closest("label").querySelector("span") || chk.closest("label")).firstChild.textContent.trim();
        tum.push(ad);
        if (chk.checked) secili.push(ad);
      });
      if (secili.length !== tum.length) cipler.push({ tur: "sehir", ad: secili.length ? secili.join(", ") : cev("Şehir seçilmedi") });
      if (turFiyatSurgu && parseInt(turFiyatSurgu.value, 10) < BUTCE_MAX) cipler.push({ tur: "butce", ad: "≤ $" + turFiyatSurgu.value });
      if (turAramaGirdi && turAramaGirdi.value.trim()) cipler.push({ tur: "arama", ad: "“" + turAramaGirdi.value.trim() + "”" });
      cipKap.innerHTML = cipler.map(function (c) {
        return '<button type="button" class="tsc-cip" data-cip="' + c.tur + '" aria-label="' + cev("Filtreyi kaldır") + ': ' + c.ad.replace(/"/g, "&quot;") + '">' + c.ad + ' <span aria-hidden="true">×</span></button>';
      }).join("");
      return cipler.length;
    }

    function turlariFiltrele() {
      const aramaMetni = turAramaGirdi ? turAramaGirdi.value.trim().toLocaleLowerCase("tr") : "";
      const maxFiyat = turFiyatSurgu ? parseInt(turFiyatSurgu.value, 10) : 1000;
      const seciliSehirler = [];
      sehirKutulari.forEach(function (chk) { if (chk.checked) seciliSehirler.push(chk.value.toLowerCase()); });

      let gorunenAdet = 0;
      turKartlari.forEach(function (kart) {
        const sehir = (kart.getAttribute("data-sehir") || "").toLowerCase();
        const ulasim = (kart.getAttribute("data-ulasim") || "").toLowerCase();
        const fiyat = parseInt(kart.getAttribute("data-fiyat") || "0", 10);
        const sure = parseInt(kart.getAttribute("data-sure") || "0", 10);
        const metin = ((kart.querySelector(".tur-baslik") || {}).textContent + " " + (kart.querySelector(".tur-aciklama") || {}).textContent + " " + sehir).toLocaleLowerCase("tr");

        const sehirUygun = seciliSehirler.some(function (s) { return sehir.includes(s); });
        const ulasimUygun = aktifUlasim === "hepsi" || ulasim.includes(aktifUlasim);
        const sureUygun = aktifSure === "hepsi" || (aktifSure === "kisa" ? sure <= 3 : sure >= 4);
        const fiyatUygun = fiyat <= maxFiyat;
        const aramaUygun = !aramaMetni || metin.includes(aramaMetni);

        const uygun = sehirUygun && ulasimUygun && sureUygun && fiyatUygun && aramaUygun;
        kart.style.display = uygun ? "" : "none";
        if (uygun) gorunenAdet++;
      });

      if (turSayacBilgi) turSayacBilgi.textContent = String(gorunenAdet);
      if (uygulaSayiEl) uygulaSayiEl.textContent = String(gorunenAdet);
      const cipSayi = cipleriCiz();
      if (filtreSayiEl) { filtreSayiEl.textContent = String(cipSayi); filtreSayiEl.hidden = cipSayi === 0; }

      let bos = document.getElementById("turBosMesaj");
      if (gorunenAdet === 0 && turIzgara) {
        if (!bos) {
          bos = document.createElement("div");
          bos.id = "turBosMesaj";
          bos.className = "tur-bos-durum";
          bos.innerHTML = '<div class="tbd-ikon" aria-hidden="true">' + (typeof window.ftIkon === "function" ? window.ftIkon("pusula", 26) : "") + '</div>' +
            '<h3>Bu kriterlere uygun tur bulunamadı</h3>' +
            '<p>Bütçeyi genişletmeyi veya farklı bir şehir seçmeyi deneyin.</p>' +
            '<button type="button" class="ozel-buton ozel-buton-lacivert" id="turBosSifirlaBtn">Filtreleri Sıfırla</button>';
          turIzgara.appendChild(bos);
          bos.querySelector("#turBosSifirlaBtn").addEventListener("click", filtreleriSifirla);
          if (typeof window.ftDilUygula === "function" && typeof window.ftAktifDil === "function" && window.ftAktifDil() !== "tr") window.ftDilUygula(window.ftAktifDil());
        }
        bos.style.display = "";
      } else if (bos) {
        bos.style.display = "none";
      }
    }

    function hapSec(liste, hedef) {
      liste.forEach(function (h) {
        const aktif = h === hedef;
        h.classList.toggle("aktif", aktif);
        h.setAttribute("aria-pressed", aktif ? "true" : "false");
      });
    }

    function gecisle(fn) {
      if (typeof document.startViewTransition === "function" && !document.body.classList.contains("ft-sakin-mod")) document.startViewTransition(fn);
      else fn();
    }

    function filtreleriSifirla(e) {
      if (e) e.preventDefault();
      if (turAramaGirdi) turAramaGirdi.value = "";
      if (turFiyatSurgu) {
        turFiyatSurgu.value = String(BUTCE_MAX);
        if (turFiyatGosterge) turFiyatGosterge.textContent = "$" + BUTCE_MAX;
      }
      sehirKutulari.forEach(function (chk) { chk.checked = true; });
      aktifUlasim = "hepsi";
      aktifSure = "hepsi";
      ulasimHaplari.forEach(function (h) { if (h.getAttribute("data-ulasim") === "hepsi") hapSec(ulasimHaplari, h); });
      sureHaplari.forEach(function (h) { if (h.getAttribute("data-sure-filtre") === "hepsi") hapSec(sureHaplari, h); });
      turlariFiltrele();
    }

    if (turAramaGirdi) turAramaGirdi.addEventListener("input", turlariFiltrele);
    if (turFiyatSurgu) {
      turFiyatSurgu.addEventListener("input", function () {
        if (turFiyatGosterge) turFiyatGosterge.textContent = "$" + this.value;
        turlariFiltrele();
      });
    }
    sehirKutulari.forEach(function (chk) { chk.addEventListener("change", turlariFiltrele); });

    ulasimHaplari.forEach(function (hap) {
      hap.setAttribute("aria-pressed", hap.classList.contains("aktif") ? "true" : "false");
      hap.addEventListener("click", function () {
        hapSec(ulasimHaplari, this);
        aktifUlasim = this.getAttribute("data-ulasim") || "hepsi";
        gecisle(turlariFiltrele);
      });
    });
    sureHaplari.forEach(function (hap) {
      hap.setAttribute("aria-pressed", hap.classList.contains("aktif") ? "true" : "false");
      hap.addEventListener("click", function () {
        hapSec(sureHaplari, this);
        aktifSure = this.getAttribute("data-sure-filtre") || "hepsi";
        gecisle(turlariFiltrele);
      });
    });

    // Aktif filtre çipine tıklayınca o filtre kalkar
    if (cipKap) {
      cipKap.addEventListener("click", function (e) {
        const cip = e.target.closest(".tsc-cip");
        if (!cip) return;
        const tur = cip.getAttribute("data-cip");
        if (tur === "ulasim") ulasimHaplari.forEach(function (h) { if (h.getAttribute("data-ulasim") === "hepsi") h.click(); });
        else if (tur === "sure") sureHaplari.forEach(function (h) { if (h.getAttribute("data-sure-filtre") === "hepsi") h.click(); });
        else {
          if (tur === "sehir") sehirKutulari.forEach(function (chk) { chk.checked = true; });
          if (tur === "butce" && turFiyatSurgu) { turFiyatSurgu.value = String(BUTCE_MAX); if (turFiyatGosterge) turFiyatGosterge.textContent = "$" + BUTCE_MAX; }
          if (tur === "arama" && turAramaGirdi) turAramaGirdi.value = "";
          turlariFiltrele();
        }
      });
    }

    if (turFiltreSifirla) turFiltreSifirla.addEventListener("click", filtreleriSifirla);
    const mobilSifirla = document.getElementById("turFiltreMobilSifirla");
    if (mobilSifirla) mobilSifirla.addEventListener("click", filtreleriSifirla);

    // Mobil alt çekmece (< 992px)
    const filtreAcBtn = document.getElementById("turFiltreAc");
    const filtrePanel = document.getElementById("turFiltrePanel");
    if (filtreAcBtn && filtrePanel) {
      const cekmeceKapat = function () {
        if (!document.body.classList.contains("tf-acik")) return;
        document.body.classList.remove("tf-acik");
        filtreAcBtn.setAttribute("aria-expanded", "false");
        filtreAcBtn.focus({ preventScroll: true });
      };
      filtreAcBtn.addEventListener("click", function () {
        document.body.classList.add("tf-acik");
        filtreAcBtn.setAttribute("aria-expanded", "true");
        setTimeout(function () { const ilk = filtrePanel.querySelector("input, button"); if (ilk) ilk.focus({ preventScroll: true }); }, 60);
      });
      ["turFiltreUygula", "turFiltreKapatUst", "turFiltrePerde"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", cekmeceKapat);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") cekmeceKapat(); });
      window.matchMedia("(min-width: 992px)").addEventListener("change", function (m) { if (m.matches) cekmeceKapat(); });
    }

    window.addEventListener("ft:dilDegisti", function () { cipleriCiz(); });
    turlariFiltrele();
  }

  // 12. Gerçek Çalışan 4 Dilli (TR / EN / AZ / AR + RTL) Seçici & Hafıza
  const dilSecenekleri = document.querySelectorAll(".nav-dil-secenek");
  const dilAktifBayraklar = document.querySelectorAll(".nav-dil-aktif-bayrak");
  const dilAktifKodlar = document.querySelectorAll(".nav-dil-aktif-kod");

  function dilDegistir(dilKod, dilBayrak, dilAd, bildirimGoster) {
    const k = String(dilKod || "TR").toLowerCase();
    const kodBuyuk = k.toUpperCase();
    dilAktifBayraklar.forEach(function (el) {
      if (typeof window.ftIkon === "function") el.innerHTML = window.ftIkon("kure", 14);
    });
    dilAktifKodlar.forEach(function (el) { el.textContent = kodBuyuk; });

    dilSecenekleri.forEach(function (btn) {
      if ((btn.getAttribute("data-kod") || "").toUpperCase() === kodBuyuk) {
        btn.classList.add("aktif");
      } else {
        btn.classList.remove("aktif");
      }
    });

    try {
      localStorage.setItem("ferhat_turizm_secili_dil", JSON.stringify({
        kod: kodBuyuk,
        bayrak: dilBayrak,
        ad: dilAd
      }));
    } catch (e) {}

    if (typeof window.ftDilUygula === "function") {
      window.ftDilUygula(k);
    }

    if (bildirimGoster) {
      dilBildirimiGoster(k, dilAd);
    }
  }

  function dilBildirimiGoster(kod, ad) {
    const mesajlar = {
      tr: "Dil güncellendi: " + ad,
      en: "Language updated: " + ad,
      az: "Dil yeniləndi: " + ad,
      ar: "تم تحديث اللغة: " + ad
    };
    if (typeof window.ftMiniToast === "function") {
      window.ftMiniToast(mesajlar[kod] || mesajlar.tr);
      return;
    }
    let bildirim = document.getElementById("navDilBildirim");
    if (!bildirim) {
      bildirim = document.createElement("div");
      bildirim.id = "navDilBildirim";
      bildirim.className = "nav-dil-bildirim";
      document.body.appendChild(bildirim);
    }
    bildirim.textContent = mesajlar[kod] || mesajlar.tr;
    bildirim.classList.add("gorunur");

    clearTimeout(window.__dilBildirimZamanlayici);
    window.__dilBildirimZamanlayici = setTimeout(function () {
      bildirim.classList.remove("gorunur");
    }, 2400);
  }

  dilSecenekleri.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const kod = this.getAttribute("data-kod") || "TR";
      const bayrak = this.getAttribute("data-bayrak") || "🇹🇷";
      const ad = this.querySelector(".dil-ad") ? this.querySelector(".dil-ad").textContent : kod;
      dilDegistir(kod, bayrak, ad, true);
    });
  });

  // Sayfa yüklendiğinde kayıtlı dili uygula
  try {
    const kayitliDilStr = localStorage.getItem("ferhat_turizm_secili_dil");
    if (kayitliDilStr) {
      const kayitliDil = JSON.parse(kayitliDilStr);
      if (kayitliDil && kayitliDil.kod && kayitliDil.bayrak) {
        dilDegistir(kayitliDil.kod, kayitliDil.bayrak, kayitliDil.ad, false);
      }
    }
  } catch (e) {}

  // =========================================================================
  // 12A. AÇIK / KOYU TEMA GEÇİŞİ (tüm sayfalar · seçim hafızada · varsayılan tema: koyu)
  // İlk tema, sayfa çizilmeden önce <head>'deki satır içi betikle atanır (beyaz parlama olmaz).
  // =========================================================================
  (function () {
    const kok = document.documentElement;
    const ANAHTAR = "ft_tema";
    const metaRenk = document.querySelector('meta[name="theme-color"]');
    const svg = function (ic) { return '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic + "</svg>"; };
    const GUNES = svg('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>');
    const AY = svg('<path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/>');

    function aktifTema() { return kok.getAttribute("data-tema") === "koyu" ? "koyu" : "acik"; }

    function dugmeleriGuncelle() {
      const koyu = aktifTema() === "koyu";
      document.querySelectorAll(".tema-dugme").forEach(function (d) {
        d.setAttribute("aria-pressed", koyu ? "true" : "false");
        const etiket = cev(koyu ? "Açık temaya geç" : "Koyu temaya geç");
        d.setAttribute("aria-label", etiket);
        d.setAttribute("title", etiket);
      });
    }

    function temaUygula(tema, kaydet) {
      if (tema === aktifTema() && !kaydet) return;
      const yumusak = !window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (yumusak) kok.classList.add("tema-gecis");
      kok.setAttribute("data-tema", tema);
      if (tema === "koyu") kok.setAttribute("data-bs-theme", "dark"); else kok.removeAttribute("data-bs-theme");
      if (metaRenk) metaRenk.setAttribute("content", tema === "koyu" ? "#061524" : "#0b2238");
      if (kaydet) { try { localStorage.setItem(ANAHTAR, tema); } catch (e) {} }
      dugmeleriGuncelle();
      window.dispatchEvent(new CustomEvent("ft:temaDegisti", { detail: { tema: tema } }));
      if (yumusak) setTimeout(function () { kok.classList.remove("tema-gecis"); }, 420);
    }

    const dugmeHtml = '<button type="button" class="tema-dugme" aria-pressed="false"><span class="tema-ikon tema-ikon-gunes">' + GUNES + '</span><span class="tema-ikon tema-ikon-ay">' + AY + "</span></button>";
    const sagGrup = document.querySelector(".navigasyon-sag-grup");
    if (sagGrup) {
      const li = document.createElement("li");
      li.className = "nav-item nav-tema-oge";
      li.innerHTML = dugmeHtml;
      const dilOge = sagGrup.querySelector(".nav-dil-oge-kapsayici");
      sagGrup.insertBefore(li, dilOge || sagGrup.firstChild);
    } else {
      // Navigasyonsuz sayfalar (giriş / kayıt): köşede yüzen tek düğme
      const kap = document.createElement("div");
      kap.className = "tema-yuzen";
      kap.innerHTML = dugmeHtml;
      document.body.appendChild(kap);
    }

    document.addEventListener("click", function (e) {
      const d = e.target.closest(".tema-dugme");
      if (d) temaUygula(aktifTema() === "koyu" ? "acik" : "koyu", true);
    });

    // Başka sekmede değişirse eşitle
    window.addEventListener("storage", function (e) {
      if (e.key === ANAHTAR && (e.newValue === "koyu" || e.newValue === "acik")) temaUygula(e.newValue, false);
    });
    window.addEventListener("ft:dilDegisti", dugmeleriGuncelle);
    dugmeleriGuncelle();
  })();

  // =========================================================================
  // 13. GLOBAL 7/24 CANLI DESTEK v2 (TÜM ANA SAYFALARDA OTOMATİK)
  // Sekmeler: Sohbet · SSS · PNR · İletişim. Yanıtlar mesajın yazıldığı dilde (TR/EN/AZ/AR) üretilir,
  // geçmiş tarayıcıda saklanır, temsilci sırası canlandırılır, sohbet puanlanır ve .txt olarak indirilir.
  // Kullanıcı metni hiçbir zaman HTML olarak yazılmaz (yalnız textContent).
  // =========================================================================
  if (document.querySelector(".site-altbilgi") && !document.getElementById("canliDestekKapsayici")) {
    const ikon = function (d, boy) { return '<svg viewBox="0 0 24 24" width="' + (boy || 16) + '" height="' + (boy || 16) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
    const I = {
      tel: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
      menu: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
      gonder: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
      ara: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'
    };
    const cdHtml = `
      <aside id="canliDestekKapsayici" class="canli-destek-kapsayici" aria-label="Canlı destek">
        <span class="canli-destek-etiket" id="cdEtiket">7/24 Canlı Destek</span>
        <button type="button" class="canli-destek-fab" id="cdAcButon" aria-label="7/24 Canlı Destek Ekranını Aç" aria-expanded="false" aria-controls="cdPencere">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            <line x1="8" y1="10" x2="16" y2="10"></line>
            <line x1="8" y1="14" x2="13" y2="14"></line>
          </svg>
          <span class="canli-destek-durum-nokta"></span>
          <span class="canli-destek-rozet" id="cdRozet">1</span>
        </button>

        <div class="canli-destek-pencere" id="cdPencere" role="dialog" aria-modal="false" aria-labelledby="cdBaslikAd">
          <div class="canli-destek-baslik">
            <div class="cd-kimlik">
              <div class="cd-temsilci-avatar">SY</div>
              <div class="cd-kimlik-metin">
                <div class="cd-ad" id="cdBaslikAd">Selin Yılmaz</div>
                <div class="cd-durum" id="cdDurum">VIP Seyahat Danışmanı · Çevrimiçi</div>
              </div>
            </div>
            <div class="cd-baslik-eylem">
              <a href="tel:+97148003374" class="canli-destek-kapat" title="Hemen Ara" aria-label="Hemen Ara">${ikon(I.tel, 15)}</a>
              <button type="button" class="canli-destek-kapat" id="cdMenuBtn" aria-haspopup="menu" aria-expanded="false" aria-controls="cdMenu" title="Sohbet seçenekleri" aria-label="Sohbet seçenekleri">${ikon(I.menu, 16)}</button>
              <button type="button" class="canli-destek-kapat" id="cdKapatButon" aria-label="Kapat">&times;</button>
              <div class="cd-menu" id="cdMenu" role="menu" hidden>
                <button type="button" role="menuitem" data-islem="indir">Sohbeti indir (.txt)</button>
                <button type="button" role="menuitem" data-islem="bitir">Sohbeti bitir ve puanla</button>
                <button type="button" role="menuitem" data-islem="temizle">Geçmişi temizle</button>
              </div>
            </div>
          </div>

          <div class="cd-sekmeler" role="tablist" aria-label="Destek bölümleri">
            <button type="button" role="tab" class="cd-sekme aktif" id="cdSekme-sohbet" data-sekme="sohbet" aria-controls="cdPanel-sohbet" aria-selected="true">Sohbet</button>
            <button type="button" role="tab" class="cd-sekme" id="cdSekme-sss" data-sekme="sss" aria-controls="cdPanel-sss" aria-selected="false" tabindex="-1">SSS</button>
            <button type="button" role="tab" class="cd-sekme" id="cdSekme-pnr" data-sekme="pnr" aria-controls="cdPanel-pnr" aria-selected="false" tabindex="-1">PNR</button>
            <button type="button" role="tab" class="cd-sekme" id="cdSekme-iletisim" data-sekme="iletisim" aria-controls="cdPanel-iletisim" aria-selected="false" tabindex="-1">İletişim</button>
          </div>

          <!-- SOHBET -->
          <div class="cd-panel aktif" id="cdPanel-sohbet" role="tabpanel" aria-labelledby="cdSekme-sohbet">
            <div class="cd-bilgi-serit"><span class="cd-nabiz" aria-hidden="true"></span><span>Ortalama yanıt süresi: 1 dakikadan kısa</span></div>
            <div class="canli-destek-mesajlar" id="cdMesajlar" aria-live="polite">
              <div class="cd-mesaj cd-bot">
                Merhaba! 👋 <strong>Ferhat Turizm 7/24 Canlı Destek</strong> masasına hoş geldiniz. Bakü, Dubai, Riyad ve Kahire seferlerimiz, biletleriniz veya turlarımız hakkında size nasıl yardımcı olabilirim?
                <span class="cd-mesaj-saat">Şimdi</span>
              </div>
            </div>
            <div class="canli-destek-hizli-cipler" role="group" aria-label="Hızlı sorular" tabindex="0">
              <button type="button" class="cd-cip" data-soru="Bilet fiyatları ve sefer saatleri nedir?">✈️ Bilet & Fiyat</button>
              <button type="button" class="cd-cip" data-soru="Tur paketlerinizi önerir misiniz?">🌴 Tur Önerisi</button>
              <button type="button" class="cd-cip" data-soru="Bagaj hakkı ve vize bilgileri nelerdir?">🧳 Bagaj & Vize</button>
              <button type="button" class="cd-cip" data-soru="Şube adresleriniz nerededir?">📍 Şubeler</button>
              <button type="button" class="cd-cip" data-soru="Seyahat sigortası neleri kapsar?">🛡️ Sigorta</button>
              <button type="button" class="cd-cip" data-soru="Aktif kampanya kupon kodu var mı?">🎁 Kupon Kodu</button>
              <button type="button" class="cd-cip cd-cip-temsilci" data-islem="temsilci">🎧 Temsilciye Bağlan</button>
            </div>
            <form class="canli-destek-form" id="cdForm">
              <label class="visually-hidden" for="cdGirdi">Mesajınız</label>
              <input type="text" id="cdGirdi" placeholder="Mesajınızı yazın..." autocomplete="off" maxlength="400" required>
              <button type="submit" class="canli-destek-gonder" aria-label="Gönder">${ikon(I.gonder, 16)}</button>
            </form>
          </div>

          <!-- SSS -->
          <div class="cd-panel" id="cdPanel-sss" role="tabpanel" aria-labelledby="cdSekme-sss" hidden>
            <div class="cd-ara">
              ${ikon(I.ara, 15)}
              <input type="search" id="cdSssAra" placeholder="Sorularda ara..." aria-label="Sorularda ara" autocomplete="off">
            </div>
            <div class="cd-sss-liste" id="cdSssListe"></div>
            <p class="cd-bos" id="cdSssBos" hidden>Aradığınız soruyu bulamadık. Sohbet sekmesinden bize yazabilirsiniz.</p>
          </div>

          <!-- PNR -->
          <div class="cd-panel" id="cdPanel-pnr" role="tabpanel" aria-labelledby="cdSekme-pnr" hidden>
            <form class="cd-pnr-form" id="cdPnrForm" novalidate>
              <div class="cd-alan">
                <label for="cdPnrKod">PNR / Rezervasyon Kodu</label>
                <input type="text" id="cdPnrKod" maxlength="12" autocomplete="off" placeholder="Örn: FT2026BK" required>
              </div>
              <div class="cd-alan">
                <label for="cdPnrSoyad">Yolcu Soyadı</label>
                <input type="text" id="cdPnrSoyad" maxlength="40" autocomplete="family-name" placeholder="Örn: KIRTAY" required>
              </div>
              <button type="submit" class="cd-birincil">Rezervasyonu Sorgula</button>
            </form>
            <div class="cd-ornekler"><span>Hızlı Test PNR:</span>
              <button type="button" class="cd-mini-cip" data-pnr="FT2026BK" data-soyad="KIRTAY">FT2026BK</button>
              <button type="button" class="cd-mini-cip" data-pnr="FT2026DX" data-soyad="YILMAZ">FT2026DX</button>
              <button type="button" class="cd-mini-cip" data-pnr="FT2026RH" data-soyad="RESULZADE">FT2026RH</button>
            </div>
            <div class="cd-pnr-sonuc" id="cdPnrSonuc" aria-live="polite"></div>
          </div>

          <!-- İLETİŞİM -->
          <div class="cd-panel" id="cdPanel-iletisim" role="tabpanel" aria-labelledby="cdSekme-iletisim" hidden>
            <ul class="cd-sube-liste" id="cdSubeListe"></ul>
            <div class="cd-kanal">
              <a class="cd-kanal-btn" href="https://wa.me/97148003374" target="_blank" rel="noopener">WhatsApp</a>
              <a class="cd-kanal-btn" href="mailto:info@ferhatturizm.com">E-posta</a>
              <a class="cd-kanal-btn" href="tel:+97148003374">+971 4 800 3374</a>
            </div>
            <form class="cd-geri-arama" id="cdGeriArama" novalidate>
              <strong class="cd-form-baslik">Sizi arayalım</strong>
              <div class="cd-alan-satir">
                <div class="cd-alan">
                  <label for="cdGaAd">Ad Soyad</label>
                  <input type="text" id="cdGaAd" maxlength="60" autocomplete="name" required>
                </div>
                <div class="cd-alan">
                  <label for="cdGaTel">Telefon</label>
                  <input type="tel" id="cdGaTel" maxlength="20" autocomplete="tel" inputmode="tel" required>
                </div>
              </div>
              <div class="cd-alan">
                <label for="cdGaZaman">Uygun zaman</label>
                <select id="cdGaZaman">
                  <option>Hemen</option>
                  <option>1 saat içinde</option>
                  <option>Bugün akşam</option>
                  <option>Yarın sabah</option>
                </select>
              </div>
              <button type="submit" class="cd-birincil">Geri Arama İste</button>
              <p class="cd-form-sonuc" id="cdGaSonuc" role="status" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </aside>
    `;
    document.body.insertAdjacentHTML("beforeend", cdHtml);

    const $ = function (id) { return document.getElementById(id); };
    const kap = $("canliDestekKapsayici");
    const cdAc = $("cdAcButon");
    const cdPencere = $("cdPencere");
    const cdRozet = $("cdRozet");
    const cdEtiket = $("cdEtiket");
    const cdMesajlar = $("cdMesajlar");
    const cdForm = $("cdForm");
    const cdGirdi = $("cdGirdi");
    const cdMenu = $("cdMenu");
    const cdMenuBtn = $("cdMenuBtn");
    const cdDurum = $("cdDurum");
    const LS = { gecmis: "ft_cd_gecmis", okundu: "ft_cd_okundu", puan: "ft_cd_puan" };

    function saatStr() {
      const d = new Date();
      return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    }
    function siteDili() { const l = (document.documentElement.lang || "tr").slice(0, 2); return /^(tr|en|az|ar)$/.test(l) ? l : "tr"; }
    function lsAl(k, v) { try { const x = JSON.parse(localStorage.getItem(k)); return x === null ? v : x; } catch (e) { return v; } }
    function lsKoy(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

    // ---- Dil algılama: Arap harfi, ə harfi veya sık kullanılan sözcüklerle ----
    function dilAlgila(m) {
      if (/[\u0600-\u06FF]/.test(m)) return "ar";
      const k = m.toLowerCase();
      if (/[əƏ]/.test(m) || /\b(salam|necə|qiymət|təşəkkür|filial|nümayəndə|səfər|bilet almaq|viza)\b/.test(k)) return "az";
      if (/\b(hello|hi|hey|price|prices|ticket|tickets|flight|flights|baggage|luggage|visa|cancel|refund|branch|branches|insurance|discount|coupon|tour|tours|thanks|thank|agent|human|booking|please|what|how|where|when)\b/.test(k)) return "en";
      if (/[çğıöşü]/.test(k) || /\b(merhaba|selam|bilet|fiyat|şube|sube|vize|bagaj|teşekkür|tesekkur|tur|indirim|nasıl|nerede)\b/.test(k)) return "tr";
      return null;
    }

    // ---- Niyet sözlüğü (4 dil) ----
    const NIYETLER = [
      ["temsilci", /temsilci|operat[oö]r|insanla|canlı kişi|yetkili|agent|human|representative|real person|nümayəndə|operator|موظف|ممثل|شخص حقيقي/],
      ["pnr", /\bpnr\b|rezervasyon|check-?in|booking|reservation|bron|حجز|تسجيل الوصول/],
      ["kupon", /kupon|indirim|kampanya|coupon|discount|promo|endirim|خصم|كوبون|عرض/],
      ["sigorta", /sigorta|teminat|insurance|sığorta|تأمين/],
      ["sube", /şube|sube|adres|ofis|branch|office|address|filial|ünvan|فرع|عنوان|مكتب/],
      ["bagaj", /bagaj|valiz|baggage|luggage|baqaj|أمتعة|حقيبة/],
      ["vize", /vize|visa|viza|تأشيرة/],
      ["iptal", /iptal|iade|refund|cancel|ləğv|qaytar|إلغاء|استرداد/],
      ["tur", /\btur\b|turlar|paket|tatil|tour|package|holiday|turlar|جولة|باقة/],
      ["bilet", /bilet|fiyat|sefer|uçuş|ucus|otobüs|otobus|ticket|price|flight|bus|qiymət|uçuş|reys|تذكرة|سعر|رحلة|طيران/],
      ["tesekkur", /teşekkür|tesekkur|sağ ?ol|thanks|thank you|təşəkkür|sağ ol|شكرا|شكراً/],
      ["selam", /^(merhaba|selam|iyi günler|hello|hi|hey|good (morning|evening)|salam|مرحبا|السلام)/]
    ];
    function niyetBul(m) {
      const k = m.toLowerCase();
      for (let i = 0; i < NIYETLER.length; i++) if (NIYETLER[i][1].test(k)) return NIYETLER[i][0];
      return "varsayilan";
    }

    // ---- Yanıtlar: metin + eylem bağlantıları (her dil ayrı) ----
    const Y = {
      tr: {
        kupon: ["Online ödemelerde FERHAT2026 (%15) veya ORTADOGU15 ($15) kodlarını Sepet sayfasında kullanabilirsiniz.", [["Sepete Git", "sepet.html"], ["Kampanyalar", "index.html#anaVitrin"]]],
        sigorta: ["50.000€ teminatlı sağlık, bagaj ve iptal güvencesi kişi başı $15'ten başlar; primi sayfada anında hesaplayabilirsiniz.", [["Prim Hesapla", "seyahat-sigortasi.html"]]],
        sube: ["Bakü, Dubai, Riyad ve Kahire ofislerimiz her gün açık; Dubai masası 7/24 hizmet verir. Canlı açık/kapalı durumunu İletişim sekmesinde görebilirsiniz.", [["Şube Tanıtımı", "sube-tanitim.html"], ["İletişim sekmesi", "#sekme:iletisim"]]],
        bagaj: ["Uçak seferlerinde 30 kg kayıtlı + 8 kg kabin bagajı, 2+1 otobüslerde 2 parça valiz ücretsizdir.", [["Bagaj Kuralları", "sss.html"]]],
        vize: ["Vize danışmanlığını şubelerimiz verir; dört başkentin güncel e-vize koşulları rehberde.", [["Vize Rehberi", "sss.html"], ["Şehir Rehberi", "sehirler.html"]]],
        iptal: ["Kalkıştan 24 saat öncesine kadar ücretsiz iptal ve tam iade yapılır; sonrasında tarife kuralları geçerlidir.", [["İptal & İade", "sss.html"]]],
        bilet: ["Uçak seferleri $210'dan, 2+1 VIP otobüs seferleri $140'dan başlar; dört başkent arasında her gün karşılıklı sefer var.", [["Bilet Al", "bilet-detay.html"], ["Tüm Turlar", "turlar.html"]]],
        tur: ["Dört başkentin öne çıkan paketleri aşağıda; tek dokunuşla sepete ekleyebilirsiniz.", [["Tüm Turlar", "turlar.html"]]],
        pnr: ["Rezervasyonunuzu PNR sekmesinden kod ve soyadınızla hemen sorgulayabilirsiniz.", [["PNR sekmesini aç", "#sekme:pnr"]]],
        selam: ["Merhaba! Bilet, tur, vize veya şubelerimiz hakkında sorunuzu yazabilirsiniz.", []],
        tesekkur: ["Rica ederiz! Görüşmeyi değerlendirmek isterseniz aşağıdan puan verebilirsiniz.", [["Sohbeti puanla", "#islem:bitir"]]],
        varsayilan: ["Mesajınızı aldım. Daha hızlı yardım için bir temsilciye bağlanabilir ya da 7/24 hattımızı arayabilirsiniz.", [["Temsilciye Bağlan", "#islem:temsilci"], ["+971 4 800 3374", "tel:+97148003374"]]],
        sira: "Temsilciye bağlanıyorsunuz · Sıradaki yeriniz: {n}",
        katildi: "Selin Yılmaz sohbete katıldı.",
        temsilciSelam: "Merhaba, ben Selin. Talebinizle şahsen ilgileniyorum; size nasıl yardımcı olabilirim?",
        gorusmede: "VIP Seyahat Danışmanı · Görüşmede",
        dilTeklif: "Siteyi Türkçe görüntüle",
        puanSor: "Görüşmemizi nasıl değerlendirirsiniz?",
        puanTesekkur: "Değerlendirmeniz için teşekkürler ({n}/5). İyi yolculuklar!",
        sepetEkle: "Sepete Ekle",
        incele: "İncele",
        kisiBasi: "kişi başı",
        siz: "Siz"
      },
      en: {
        kupon: ["Use FERHAT2026 (15% off) or ORTADOGU15 ($15 off) on the Cart page for online payments.", [["Go to Cart", "sepet.html"], ["Offers", "index.html#anaVitrin"]]],
        sigorta: ["Health, baggage and cancellation cover up to €50,000 starts at $15 per person; calculate your premium instantly.", [["Calculate Premium", "seyahat-sigortasi.html"]]],
        sube: ["Our Baku, Dubai, Riyadh and Cairo offices open every day; the Dubai desk is 24/7. See live open/closed status in the Contact tab.", [["Branches", "sube-tanitim.html"], ["Contact tab", "#sekme:iletisim"]]],
        bagaj: ["Flights include 30 kg checked + 8 kg cabin baggage; 2+1 coaches include two suitcases free of charge.", [["Baggage Rules", "sss.html"]]],
        vize: ["Our branches provide visa guidance; current e-visa rules for all four capitals are in the guide.", [["Visa Guide", "sss.html"], ["City Guide", "sehirler.html"]]],
        iptal: ["Free cancellation with a full refund up to 24 hours before departure; fare rules apply after that.", [["Cancellation & Refund", "sss.html"]]],
        bilet: ["Flights start from $210 and 2+1 VIP coaches from $140, with daily services between all four capitals.", [["Buy Tickets", "bilet-detay.html"], ["All Tours", "turlar.html"]]],
        tur: ["Here are the featured packages for the four capitals; add one to your cart with a single tap.", [["All Tours", "turlar.html"]]],
        pnr: ["You can check your booking right away in the PNR tab with your code and surname.", [["Open PNR tab", "#sekme:pnr"]]],
        selam: ["Hello! Ask me about tickets, tours, visas or our branches.", []],
        tesekkur: ["You're welcome! If you'd like, you can rate this conversation below.", [["Rate the chat", "#islem:bitir"]]],
        varsayilan: ["I've received your message. For faster help, connect to an agent or call our 24/7 line.", [["Talk to an agent", "#islem:temsilci"], ["+971 4 800 3374", "tel:+97148003374"]]],
        sira: "Connecting you to an agent · Your place in the queue: {n}",
        katildi: "Selin Yılmaz joined the chat.",
        temsilciSelam: "Hello, I'm Selin. I'm personally taking care of your request; how can I help?",
        gorusmede: "VIP Travel Advisor · In conversation",
        dilTeklif: "View the site in English",
        puanSor: "How would you rate our conversation?",
        puanTesekkur: "Thank you for your rating ({n}/5). Have a great trip!",
        sepetEkle: "Add to Cart",
        incele: "View",
        kisiBasi: "per person",
        siz: "You"
      },
      az: {
        kupon: ["Onlayn ödənişlərdə Səbət səhifəsində FERHAT2026 (15%) və ya ORTADOGU15 ($15) kodlarından istifadə edə bilərsiniz.", [["Səbətə keç", "sepet.html"], ["Kampaniyalar", "index.html#anaVitrin"]]],
        sigorta: ["50.000€ təminatlı sağlamlıq, baqaj və ləğv sığortası nəfər başına $15-dan başlayır; haqqı dərhal hesablaya bilərsiniz.", [["Haqqı hesabla", "seyahat-sigortasi.html"]]],
        sube: ["Bakı, Dubay, Ər-Riyad və Qahirə ofislərimiz hər gün açıqdır; Dubay masası 7/24 işləyir. Canlı açıq/bağlı vəziyyəti Əlaqə bölməsində görə bilərsiniz.", [["Filiallar", "sube-tanitim.html"], ["Əlaqə bölməsi", "#sekme:iletisim"]]],
        bagaj: ["Uçuşlarda 30 kq qeydiyyatlı + 8 kq kabin baqajı, 2+1 avtobuslarda 2 çamadan pulsuzdur.", [["Baqaj qaydaları", "sss.html"]]],
        vize: ["Viza məsləhətini filiallarımız verir; dörd paytaxtın güncəl e-viza şərtləri bələdçidədir.", [["Viza bələdçisi", "sss.html"], ["Şəhər bələdçisi", "sehirler.html"]]],
        iptal: ["Uçuşdan 24 saat əvvələdək pulsuz ləğv və tam geri qaytarma edilir; sonra tarif qaydaları tətbiq olunur.", [["Ləğv və qaytarma", "sss.html"]]],
        bilet: ["Uçuşlar $210-dan, 2+1 VIP avtobus reysləri $140-dan başlayır; dörd paytaxt arasında hər gün qarşılıqlı reys var.", [["Bilet al", "bilet-detay.html"], ["Bütün turlar", "turlar.html"]]],
        tur: ["Dörd paytaxtın seçilmiş paketləri aşağıdadır; bir toxunuşla səbətə əlavə edə bilərsiniz.", [["Bütün turlar", "turlar.html"]]],
        pnr: ["Bronunuzu PNR bölməsində kod və soyadınızla dərhal yoxlaya bilərsiniz.", [["PNR bölməsini aç", "#sekme:pnr"]]],
        selam: ["Salam! Bilet, tur, viza və ya filiallarımız barədə sualınızı yaza bilərsiniz.", []],
        tesekkur: ["Dəyməz! İstəsəniz, söhbəti aşağıda qiymətləndirə bilərsiniz.", [["Söhbəti qiymətləndir", "#islem:bitir"]]],
        varsayilan: ["Mesajınızı aldım. Daha sürətli kömək üçün nümayəndəyə qoşula və ya 7/24 xəttimizə zəng edə bilərsiniz.", [["Nümayəndəyə qoşul", "#islem:temsilci"], ["+971 4 800 3374", "tel:+97148003374"]]],
        sira: "Nümayəndəyə qoşulursunuz · Növbədəki yeriniz: {n}",
        katildi: "Selin Yılmaz söhbətə qoşuldu.",
        temsilciSelam: "Salam, mən Selinəm. Sorğunuzla şəxsən maraqlanıram; sizə necə kömək edə bilərəm?",
        gorusmede: "VIP Səyahət Məsləhətçisi · Söhbətdə",
        dilTeklif: "Saytı Azərbaycan dilində göstər",
        puanSor: "Söhbətimizi necə qiymətləndirirsiniz?",
        puanTesekkur: "Qiymətləndirməniz üçün təşəkkürlər ({n}/5). Xoş səfərlər!",
        sepetEkle: "Səbətə əlavə et",
        incele: "Bax",
        kisiBasi: "nəfər başına",
        siz: "Siz"
      },
      ar: {
        kupon: ["استخدم الرمز FERHAT2026 (خصم 15%) أو ORTADOGU15 (خصم 15$) في صفحة السلة عند الدفع الإلكتروني.", [["الانتقال إلى السلة", "sepet.html"], ["العروض", "index.html#anaVitrin"]]],
        sigorta: ["تبدأ تغطية الصحة والأمتعة والإلغاء حتى 50,000 يورو من 15$ للشخص؛ احسب القسط فوراً.", [["احسب القسط", "seyahat-sigortasi.html"]]],
        sube: ["مكاتبنا في باكو ودبي والرياض والقاهرة مفتوحة يومياً، ومكتب دبي يعمل على مدار الساعة. اطّلع على حالة الفتح المباشرة في تبويب التواصل.", [["الفروع", "sube-tanitim.html"], ["تبويب التواصل", "#sekme:iletisim"]]],
        bagaj: ["تشمل الرحلات الجوية 30 كغ أمتعة مسجلة + 8 كغ في المقصورة، وتشمل حافلات 2+1 حقيبتين مجاناً.", [["قواعد الأمتعة", "sss.html"]]],
        vize: ["تقدّم فروعنا الاستشارات الخاصة بالتأشيرات، وتجد شروط التأشيرة الإلكترونية للعواصم الأربع في الدليل.", [["دليل التأشيرات", "sss.html"], ["دليل المدن", "sehirler.html"]]],
        iptal: ["إلغاء مجاني مع استرداد كامل حتى 24 ساعة قبل الإقلاع، وبعدها تطبق قواعد التعرفة.", [["الإلغاء والاسترداد", "sss.html"]]],
        bilet: ["تبدأ الرحلات الجوية من 210$ وحافلات VIP بنظام 2+1 من 140$، مع رحلات يومية بين العواصم الأربع.", [["شراء تذكرة", "bilet-detay.html"], ["كل الجولات", "turlar.html"]]],
        tur: ["إليك الباقات المميزة للعواصم الأربع؛ أضف ما يناسبك إلى السلة بلمسة واحدة.", [["كل الجولات", "turlar.html"]]],
        pnr: ["يمكنك الاستعلام عن حجزك فوراً من تبويب PNR باستخدام الرمز واسم العائلة.", [["فتح تبويب PNR", "#sekme:pnr"]]],
        selam: ["مرحباً! اسألنا عن التذاكر أو الجولات أو التأشيرات أو فروعنا.", []],
        tesekkur: ["على الرحب والسعة! يمكنك تقييم المحادثة أدناه إن رغبت.", [["قيّم المحادثة", "#islem:bitir"]]],
        varsayilan: ["وصلتنا رسالتك. للحصول على مساعدة أسرع، تواصل مع موظف أو اتصل بخطنا المتاح على مدار الساعة.", [["التحدث إلى موظف", "#islem:temsilci"], ["+971 4 800 3374", "tel:+97148003374"]]],
        sira: "جارٍ توصيلك بموظف · ترتيبك في الانتظار: {n}",
        katildi: "انضمت سيلين يلماز إلى المحادثة.",
        temsilciSelam: "مرحباً، أنا سيلين. أتابع طلبك بنفسي؛ كيف يمكنني مساعدتك؟",
        gorusmede: "مستشارة سفر VIP · في محادثة",
        dilTeklif: "عرض الموقع بالعربية",
        puanSor: "كيف تقيّم محادثتنا؟",
        puanTesekkur: "شكراً لتقييمك ({n}/5). رحلة سعيدة!",
        sepetEkle: "أضف إلى السلة",
        incele: "عرض",
        kisiBasi: "للشخص",
        siz: "أنت"
      }
    };

    // Tur önerileri (anasayfa kartlarıyla aynı kimlik: sepette aynı satırda toplanır)
    const TURLAR = [
      { k: "baku", baslik: "Bakü Ateşgah & Hazar Rüyası", bolge: "Azerbaycan · Bakü", img: "assets/img/ft-baku-ozel.webp", fiyatUsd: 380, sure: "4 Gün / 3 Gece" },
      { k: "dubai", baslik: "Dubai Lüks Safarisi & Metropol Turu", bolge: "BAE · Dubai", img: "assets/img/ft-dubai-ozel.webp", fiyatUsd: 520, sure: "5 Gün / 4 Gece" },
      { k: "riyad", baslik: "Riyad Diriyah & Krallık Kültür Turu", bolge: "Suudi Arabistan · Riyad", img: "assets/img/ft-riyad-ozel.webp", fiyatUsd: 310, sure: "3 Gün / 2 Gece" },
      { k: "kahire", baslik: "Kahire Piramitler & Nil Seyahati", bolge: "Mısır · Kahire", img: "assets/img/ft-kahire-ozel.webp", fiyatUsd: 440, sure: "4 Gün / 3 Gece" }
    ];
    TURLAR.forEach(function (t) { t.id = "tur-" + t.baslik.toLowerCase().replace(/[^a-z0-9ğüşıöç]+/gi, "-").slice(0, 32); });

    // ---- Mesaj öğeleri (yalnız DOM API; kullanıcı metni textContent) ----
    let gecmis = lsAl(LS.gecmis, []);
    if (!Array.isArray(gecmis)) gecmis = [];
    function gecmisKaydet(kayit) {
      gecmis.push(kayit);
      if (gecmis.length > 40) gecmis = gecmis.slice(-40);
      lsKoy(LS.gecmis, gecmis);
    }
    function asagiKaydir() { cdMesajlar.scrollTop = cdMesajlar.scrollHeight; }
    function saatEkle(el, s) {
      const sp = document.createElement("span");
      sp.className = "cd-mesaj-saat";
      sp.textContent = s;
      el.appendChild(sp);
    }

    function kullaniciMesaji(metin, s) {
      const d = document.createElement("div");
      d.className = "cd-mesaj cd-kullanici";
      d.textContent = metin;
      saatEkle(d, s);
      cdMesajlar.appendChild(d);
    }

    function eylemCubugu(eylemler) {
      const c = document.createElement("div");
      c.className = "cd-eylemler";
      eylemler.forEach(function (e) {
        const etiket = e[0], hedef = e[1];
        let el;
        if (hedef.indexOf("#sekme:") === 0 || hedef.indexOf("#islem:") === 0) {
          el = document.createElement("button");
          el.type = "button";
          el.dataset.hedef = hedef;
        } else {
          el = document.createElement("a");
          el.href = hedef;
        }
        el.className = "cd-eylem";
        el.textContent = etiket;
        c.appendChild(el);
      });
      return c;
    }

    function turKartlari(dil) {
      const t = Y[dil];
      const sar = document.createElement("div");
      sar.className = "cd-tur-kartlar";
      TURLAR.forEach(function (tur) {
        const k = document.createElement("div");
        k.className = "cd-tur-kart";
        const img = document.createElement("img");
        img.src = tur.img; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
        const g = document.createElement("div");
        g.className = "cd-tur-govde";
        const b = document.createElement("strong"); b.textContent = cev(tur.baslik);
        const a = document.createElement("span"); a.className = "cd-tur-alt"; a.textContent = cev(tur.sure) + " · $" + tur.fiyatUsd + " " + t.kisiBasi;
        const e = document.createElement("div"); e.className = "cd-tur-eylem";
        const inc = document.createElement("a"); inc.href = "tur-detay.html?tur=" + tur.k; inc.className = "cd-eylem"; inc.textContent = t.incele;
        const sep = document.createElement("button"); sep.type = "button"; sep.className = "cd-eylem cd-eylem-altin"; sep.textContent = t.sepetEkle;
        sep.addEventListener("click", function () {
          if (typeof window.ftDinamikSepeteEkle === "function") window.ftDinamikSepeteEkle({ id: tur.id, baslik: tur.baslik, bolge: tur.bolge, img: tur.img, fiyatUsd: tur.fiyatUsd, sure: tur.sure }, sep);
          sep.classList.add("eklendi"); sep.textContent = "✓";
          setTimeout(function () { sep.classList.remove("eklendi"); sep.textContent = t.sepetEkle; }, 1600);
        });
        e.appendChild(inc); e.appendChild(sep);
        g.appendChild(b); g.appendChild(a); g.appendChild(e);
        k.appendChild(img); k.appendChild(g);
        sar.appendChild(k);
      });
      return sar;
    }

    function botMesaji(kayit) {
      const dil = Y[kayit.dil] ? kayit.dil : "tr";
      const t = Y[dil];
      const d = document.createElement("div");
      d.className = "cd-mesaj cd-bot";
      d.setAttribute("data-ozel", "1");
      d.setAttribute("dir", dil === "ar" ? "rtl" : "ltr");
      d.setAttribute("lang", dil);
      if (kayit.tur === "niyet") {
        const y = t[kayit.niyet] || t.varsayilan;
        const p = document.createElement("p"); p.textContent = y[0]; d.appendChild(p);
        if (kayit.niyet === "tur") d.appendChild(turKartlari(dil));
        if (y[1] && y[1].length) d.appendChild(eylemCubugu(y[1]));
      } else if (kayit.tur === "temsilciSelam") {
        const p = document.createElement("p"); p.textContent = t.temsilciSelam; d.appendChild(p);
      } else if (kayit.tur === "dilTeklif") {
        const p = document.createElement("p"); p.textContent = "🌐"; d.appendChild(p);
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "cd-eylem cd-eylem-altin"; btn.dataset.dil = dil; btn.textContent = t.dilTeklif;
        const c = document.createElement("div"); c.className = "cd-eylemler"; c.appendChild(btn); d.appendChild(c);
      } else if (kayit.tur === "puan") {
        const p = document.createElement("p"); p.textContent = kayit.n ? t.puanTesekkur.replace("{n}", kayit.n) : t.puanSor; d.appendChild(p);
        if (!kayit.n) {
          const yildizlar = document.createElement("div");
          yildizlar.className = "cd-yildizlar"; yildizlar.setAttribute("role", "group"); yildizlar.setAttribute("aria-label", t.puanSor);
          for (let i = 1; i <= 5; i++) {
            const y = document.createElement("button");
            y.type = "button"; y.className = "cd-yildiz"; y.dataset.puan = String(i); y.setAttribute("aria-label", i + " / 5"); y.textContent = "★";
            yildizlar.appendChild(y);
          }
          d.appendChild(yildizlar);
        }
      }
      saatEkle(d, kayit.s);
      cdMesajlar.appendChild(d);
      return d;
    }

    function sistemMesaji(metin) {
      const d = document.createElement("div");
      d.className = "cd-sistem";
      d.textContent = metin;
      cdMesajlar.appendChild(d);
      asagiKaydir();
      return d;
    }

    // ---- Okunmamış sayacı ----
    let okunmamis = lsAl(LS.okundu, false) ? 0 : 1;
    function rozetYaz() {
      if (!cdRozet) return;
      cdRozet.textContent = String(okunmamis);
      cdRozet.style.display = okunmamis > 0 ? "" : "none";
    }
    function acikMi() { return cdPencere.classList.contains("acik"); }
    function botGeldi() { if (!acikMi()) { okunmamis++; rozetYaz(); } }

    // ---- Yazıyor göstergesi + bot yanıtı ----
    function yaziyorGoster(ms, sonra) {
      const y = document.createElement("div");
      y.className = "cd-yaziyor";
      y.setAttribute("aria-hidden", "true");
      y.innerHTML = "<span></span><span></span><span></span>";
      cdMesajlar.appendChild(y);
      asagiKaydir();
      setTimeout(function () { y.remove(); sonra(); asagiKaydir(); }, ms);
    }

    const teklifEdildi = {};
    function cdMesajGonder(metin) {
      const temiz = String(metin || "").trim().slice(0, 400);
      if (!temiz) return;
      const s = saatStr();
      kullaniciMesaji(temiz, s);
      gecmisKaydet({ k: "u", t: temiz, s: s });
      asagiKaydir();

      const algilanan = dilAlgila(temiz);
      const dil = algilanan || siteDili();
      const niyet = niyetBul(temiz);
      if (niyet === "temsilci") { temsilciyeBaglan(dil); return; }
      yaziyorGoster(700, function () {
        const kayit = { k: "b", tur: "niyet", niyet: niyet, dil: dil, s: saatStr() };
        botMesaji(kayit); gecmisKaydet(kayit); botGeldi();
        if (niyet === "pnr") sekmeSec("pnr", false);
        // Mesaj başka dilde yazıldıysa siteyi o dilde açmayı öner (bir kez)
        if (algilanan && algilanan !== siteDili() && !teklifEdildi[algilanan] && document.querySelector('.nav-dil-secenek[data-dil="' + algilanan + '"]')) {
          teklifEdildi[algilanan] = true;
          const tk = { k: "b", tur: "dilTeklif", dil: algilanan, s: saatStr() };
          botMesaji(tk);
        }
      });
    }

    // ---- Temsilci sırası canlandırması ----
    let siraAktif = false;
    function temsilciyeBaglan(dil) {
      if (siraAktif) return;
      siraAktif = true;
      const t = Y[dil] || Y.tr;
      let n = 3;
      const satir = sistemMesaji(t.sira.replace("{n}", n));
      satir.classList.add("cd-sira");
      const zamanlayici = setInterval(function () {
        n--;
        if (n > 0) { satir.textContent = t.sira.replace("{n}", n); return; }
        clearInterval(zamanlayici);
        satir.textContent = t.katildi;
        satir.classList.remove("cd-sira");
        cdDurum.textContent = t.gorusmede;
        yaziyorGoster(900, function () {
          const kayit = { k: "b", tur: "temsilciSelam", dil: dil, s: saatStr() };
          botMesaji(kayit); gecmisKaydet(kayit); botGeldi();
          siraAktif = false;
        });
      }, 1300);
    }

    // ---- Puanlama ----
    function puanSor() {
      const kayit = { k: "b", tur: "puan", dil: siteDili(), s: saatStr() };
      botMesaji(kayit);
      asagiKaydir();
      sekmeSec("sohbet", false);
    }
    cdMesajlar.addEventListener("click", function (e) {
      const yildiz = e.target.closest(".cd-yildiz");
      if (yildiz) {
        const n = +yildiz.dataset.puan;
        const mesaj = yildiz.closest(".cd-mesaj");
        const dil = mesaj.getAttribute("lang") || "tr";
        lsKoy(LS.puan, { puan: n, tarih: new Date().toISOString() });
        mesaj.remove();
        const kayit = { k: "b", tur: "puan", n: n, dil: dil, s: saatStr() };
        botMesaji(kayit); gecmisKaydet(kayit); asagiKaydir();
        return;
      }
      const eylem = e.target.closest("button.cd-eylem[data-hedef]");
      if (eylem) {
        const h = eylem.dataset.hedef;
        if (h.indexOf("#sekme:") === 0) sekmeSec(h.slice(7), true);
        else if (h === "#islem:temsilci") temsilciyeBaglan(eylem.closest(".cd-mesaj").getAttribute("lang") || siteDili());
        else if (h === "#islem:bitir") puanSor();
        return;
      }
      const dilBtn = e.target.closest("button[data-dil]");
      if (dilBtn) {
        const secenek = document.querySelector('.nav-dil-secenek[data-dil="' + dilBtn.dataset.dil + '"]');
        if (secenek) secenek.click();
      }
    });

    // ---- Geçmişi geri yükle ----
    gecmis.forEach(function (k) {
      if (k.k === "u") kullaniciMesaji(k.t, k.s);
      else if (k.k === "b") botMesaji(k);
    });

    // ---- Aç / kapat, odak döngüsü, Esc ----
    function odaklanabilirler() {
      return Array.from(cdPencere.querySelectorAll("a[href], button:not([disabled]), input, select, textarea, [tabindex='0']")).filter(function (el) {
        return el.offsetParent !== null && !el.closest("[hidden]");
      });
    }
    function cdAcKapat(zorlaKapat) {
      if (zorlaKapat || acikMi()) {
        cdPencere.classList.remove("acik");
        cdAc.setAttribute("aria-expanded", "false");
        menuKapat();
        if (cdEtiket) cdEtiket.style.opacity = "";
        if (cdPencere.contains(document.activeElement)) cdAc.focus();
      } else {
        cdPencere.classList.add("acik");
        cdAc.setAttribute("aria-expanded", "true");
        okunmamis = 0; rozetYaz(); lsKoy(LS.okundu, true);
        if (cdEtiket) cdEtiket.style.opacity = "0";
        setTimeout(function () { asagiKaydir(); if (cdGirdi && !cdPencere.querySelector(".cd-panel.aktif[hidden]")) cdGirdi.focus(); }, 250);
      }
    }
    cdAc.addEventListener("click", function () { cdAcKapat(false); });
    $("cdKapatButon").addEventListener("click", function () { cdAcKapat(true); });
    cdPencere.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!cdMenu.hidden) { menuKapat(); cdMenuBtn.focus(); } else cdAcKapat(true);
        e.preventDefault();
        return;
      }
      if (e.key !== "Tab") return;
      const f = odaklanabilirler();
      if (!f.length) return;
      const ilk = f[0], son = f[f.length - 1];
      if (e.shiftKey && document.activeElement === ilk) { son.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === son) { ilk.focus(); e.preventDefault(); }
    });

    cdForm.addEventListener("submit", function (e) {
      e.preventDefault();
      cdMesajGonder(cdGirdi.value);
      cdGirdi.value = "";
    });
    kap.querySelectorAll(".cd-cip").forEach(function (cip) {
      cip.addEventListener("click", function () {
        if (this.dataset.islem === "temsilci") { temsilciyeBaglan(siteDili()); return; }
        cdMesajGonder(cev(this.getAttribute("data-soru")) || this.textContent);
      });
    });

    // ---- Menü: indir, bitir, temizle ----
    function menuKapat() { cdMenu.hidden = true; cdMenuBtn.setAttribute("aria-expanded", "false"); }
    cdMenuBtn.addEventListener("click", function () {
      const ac = cdMenu.hidden;
      cdMenu.hidden = !ac;
      cdMenuBtn.setAttribute("aria-expanded", ac ? "true" : "false");
      if (ac) cdMenu.querySelector("button").focus();
    });
    cdMenu.addEventListener("keydown", function (e) {
      const ogeler = Array.from(cdMenu.querySelectorAll("button"));
      const i = ogeler.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { ogeler[(i + 1) % ogeler.length].focus(); e.preventDefault(); }
      if (e.key === "ArrowUp") { ogeler[(i - 1 + ogeler.length) % ogeler.length].focus(); e.preventDefault(); }
    });
    document.addEventListener("click", function (e) { if (!cdMenu.hidden && !e.target.closest("#cdMenu, #cdMenuBtn")) menuKapat(); });
    cdMenu.addEventListener("click", function (e) {
      const b = e.target.closest("button[data-islem]");
      if (!b) return;
      menuKapat();
      const islem = b.dataset.islem;
      if (islem === "indir") sohbetiIndir();
      else if (islem === "bitir") puanSor();
      else if (islem === "temizle") {
        gecmis = []; lsKoy(LS.gecmis, gecmis);
        Array.from(cdMesajlar.children).slice(1).forEach(function (el) { el.remove(); });
        cdDurum.textContent = cev("VIP Seyahat Danışmanı · Çevrimiçi");
      }
    });
    function sohbetiIndir() {
      const t = Y[siteDili()];
      const satirlar = ["Ferhat Turizm · 7/24 " + cev("Canlı Destek"), new Date().toLocaleString(document.documentElement.lang || "tr"), ""];
      cdMesajlar.querySelectorAll(".cd-mesaj, .cd-sistem").forEach(function (m) {
        const saatEl = m.querySelector(".cd-mesaj-saat");
        const saat = saatEl ? saatEl.textContent : "";
        const kopya = m.cloneNode(true);
        kopya.querySelectorAll(".cd-mesaj-saat, .cd-yildizlar, .cd-eylemler, .cd-tur-kartlar, button").forEach(function (x) { x.remove(); });
        const metin = kopya.textContent.replace(/\s+/g, " ").trim();
        if (!metin) return;
        const kim = m.classList.contains("cd-kullanici") ? t.siz : (m.classList.contains("cd-sistem") ? "—" : "Ferhat Turizm");
        satirlar.push((saat ? "[" + saat + "] " : "") + kim + ": " + metin);
        // Önerilen turlar ayrı satırlarda
        m.querySelectorAll(".cd-tur-kart").forEach(function (k) {
          satirlar.push("    • " + k.querySelector("strong").textContent + " — " + k.querySelector(".cd-tur-alt").textContent);
        });
      });
      const blob = new Blob([satirlar.join("\r\n")], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "ferhat-turizm-sohbet-" + new Date().toISOString().slice(0, 10) + ".txt";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }

    // ---- Sekmeler (ok tuşlarıyla gezinme) ----
    const sekmeler = Array.from(kap.querySelectorAll(".cd-sekme"));
    function sekmeSec(ad, odakla) {
      sekmeler.forEach(function (s) {
        const secili = s.dataset.sekme === ad;
        s.classList.toggle("aktif", secili);
        s.setAttribute("aria-selected", secili ? "true" : "false");
        s.tabIndex = secili ? 0 : -1;
        const panel = $("cdPanel-" + s.dataset.sekme);
        panel.hidden = !secili;
        panel.classList.toggle("aktif", secili);
        if (secili && odakla) s.focus();
      });
      if (ad === "iletisim") subeleriCiz();
      if (ad === "sohbet") asagiKaydir();
    }
    sekmeler.forEach(function (s, i) {
      s.addEventListener("click", function () { sekmeSec(s.dataset.sekme, false); });
      s.addEventListener("keydown", function (e) {
        let j = null;
        const ileri = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
        const geri = document.documentElement.dir === "rtl" ? "ArrowRight" : "ArrowLeft";
        if (e.key === ileri) j = (i + 1) % sekmeler.length;
        if (e.key === geri) j = (i - 1 + sekmeler.length) % sekmeler.length;
        if (e.key === "Home") j = 0;
        if (e.key === "End") j = sekmeler.length - 1;
        if (j !== null) { sekmeSec(sekmeler[j].dataset.sekme, true); e.preventDefault(); }
      });
    });

    // ---- SSS (aranabilir) ----
    const SSS = [
      ["Biletimi nasıl iptal ederim?", "Kalkıştan 24 saat öncesine kadar Profilim › Biletlerim bölümünden ücretsiz iptal edebilirsiniz; iade aynı karta yapılır."],
      ["Bagaj hakkım ne kadar?", "Uçak seferlerinde 30 kg kayıtlı ve 8 kg kabin bagajı, 2+1 otobüslerde 2 parça valiz ücretsizdir."],
      ["Vize için şubeniz yardımcı oluyor mu?", "Evet. Dört başkentteki şubelerimiz e-vize başvurusu ve belge kontrolünde ücretsiz danışmanlık verir."],
      ["Online check-in ne zaman açılır?", "Kalkıştan 48 saat önce açılır; PNR sekmesinden kodunuz ve soyadınızla giriş yapabilirsiniz."],
      ["Çocuk ve bebek indirimi var mı?", "2–11 yaş çocuklara %25, 0–2 yaş bebeklere %90 indirim uygulanır."],
      ["Hangi ödeme yöntemlerini kabul ediyorsunuz?", "Kredi/banka kartı (3D Secure), havale/EFT, Ferhat Miles ve kurumsal cari hesap."],
      ["Fiyatlar hangi para biriminde?", "Fiyatları menüden altı para biriminden biriyle görüntüleyebilirsiniz; ödeme seçtiğiniz birimde alınır."],
      ["Havalimanı transferi dahil mi?", "VIP paketlerde dahildir; diğer paketlere Sepet sayfasında VIP Sprinter transferi eklenebilir."]
    ];
    const sssListe = $("cdSssListe");
    SSS.forEach(function (q, i) {
      const det = document.createElement("details");
      det.className = "cd-sss";
      const sum = document.createElement("summary");
      sum.textContent = q[0];
      const p = document.createElement("p");
      p.textContent = q[1];
      det.appendChild(sum); det.appendChild(p);
      sssListe.appendChild(det);
    });
    const sssNormal = function (s) { return s.toLocaleLowerCase(document.documentElement.lang || "tr").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
    $("cdSssAra").addEventListener("input", function () {
      const q = sssNormal(this.value.trim());
      let gorunen = 0;
      sssListe.querySelectorAll(".cd-sss").forEach(function (d) {
        const uygun = !q || sssNormal(d.textContent).indexOf(q) > -1;
        d.hidden = !uygun;
        if (uygun) gorunen++;
        if (q && uygun) d.open = true;
      });
      $("cdSssBos").hidden = gorunen > 0;
    });

    // ---- PNR sorgulama ----
    const pnrForm = $("cdPnrForm");
    const pnrSonucEl = $("cdPnrSonuc");
    function pnrSorgula() {
      const kod = $("cdPnrKod").value.trim().toUpperCase();
      const soyad = $("cdPnrSoyad").value.trim().toLocaleUpperCase("tr");
      pnrSonucEl.textContent = "";
      const veri = window.ftPnrVeri || {};
      const k = veri[kod];
      const kart = document.createElement("div");
      if (!kod || !soyad) {
        kart.className = "cd-uyari"; kart.textContent = cev("PNR kodu ve soyadı girin.");
      } else if (!k || k.yolcu.split(" ").pop() !== soyad) {
        kart.className = "cd-uyari"; kart.textContent = cev("Bu kod ve soyadla eşleşen rezervasyon bulunamadı.");
      } else {
        kart.className = "cd-pnr-kart";
        const ust = document.createElement("div"); ust.className = "cd-pnr-ust";
        const kd = document.createElement("strong"); kd.textContent = k.kod;
        const dr = document.createElement("span"); dr.className = "cd-pnr-durum"; dr.textContent = cev("Onaylandı");
        ust.appendChild(kd); ust.appendChild(dr);
        const rota = document.createElement("div"); rota.className = "cd-pnr-rota"; rota.textContent = k.rota;
        const dl = document.createElement("dl");
        [["Yolcu", k.yolcu], ["Sefer", k.sefer], ["Tarih", k.tarih], ["Koltuk", k.koltuk], ["Kapı", k.kapi], ["Uçak", k.ucak], ["Bagaj", k.bagaj]].forEach(function (s) {
          const dt = document.createElement("dt"); dt.textContent = cev(s[0]);
          const dd = document.createElement("dd"); dd.textContent = s[1];
          dl.appendChild(dt); dl.appendChild(dd);
        });
        const git = document.createElement("a"); git.className = "cd-birincil"; git.href = "index.html#aramaBolumu"; git.textContent = cev("Online Check-In'e Git");
        kart.appendChild(ust); kart.appendChild(rota); kart.appendChild(dl); kart.appendChild(git);
      }
      pnrSonucEl.appendChild(kart);
    }
    pnrForm.addEventListener("submit", function (e) { e.preventDefault(); pnrSorgula(); });
    kap.querySelectorAll(".cd-mini-cip[data-pnr]").forEach(function (b) {
      b.addEventListener("click", function () { $("cdPnrKod").value = b.dataset.pnr; $("cdPnrSoyad").value = b.dataset.soyad; pnrSorgula(); });
    });

    // ---- İletişim: şubelerin canlı yerel saati ve açık/kapalı durumu ----
    const SUBELER = [
      { ad: "Bakü Şubesi", bayrak: "assets/img/bayrak-azerbaycan.svg", tz: "Asia/Baku", ac: "08:30", kapa: "20:00", tel: "+994 12 490 8820" },
      { ad: "Dubai Şubesi", bayrak: "assets/img/bayrak-bae.svg", tz: "Asia/Dubai", ac: "24", tel: "+971 4 330 9940" },
      { ad: "Riyad Şubesi", bayrak: "assets/img/bayrak-suudi.svg", tz: "Asia/Riyadh", ac: "08:00", kapa: "23:00", tel: "+966 11 280 5510" },
      { ad: "Kahire Şubesi", bayrak: "assets/img/bayrak-misir.svg", tz: "Africa/Cairo", ac: "09:00", kapa: "21:00", tel: "+20 2 2578 4400" }
    ];
    const subeListe = $("cdSubeListe");
    const dk = function (m) { const p = String(m).split(":"); return (+p[0]) * 60 + (+(p[1] || 0)); };
    function subeleriCiz() {
      subeListe.textContent = "";
      SUBELER.forEach(function (s) {
        let yerel = "--:--", simdi = 0;
        try {
          const parca = new Intl.DateTimeFormat("en-GB", { timeZone: s.tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
          const sa = parca.find(function (p) { return p.type === "hour"; }).value, da = parca.find(function (p) { return p.type === "minute"; }).value;
          yerel = sa + ":" + da; simdi = (+sa) * 60 + (+da);
        } catch (e) {}
        const tamGun = s.ac === "24";
        const acik = tamGun || (simdi >= dk(s.ac) && simdi < dk(s.kapa));
        const li = document.createElement("li");
        const img = document.createElement("img"); img.src = s.bayrak; img.alt = ""; img.className = "bayrak-simge";
        const ad = document.createElement("div"); ad.className = "cd-sube-ad";
        const b = document.createElement("strong"); b.textContent = cev(s.ad);
        const sm = document.createElement("small"); sm.textContent = cev("yerel") + " " + yerel + " · " + (tamGun ? "7/24" : s.ac + "–" + s.kapa);
        ad.appendChild(b); ad.appendChild(sm);
        const dur = document.createElement("span"); dur.className = "cd-sube-durum " + (acik ? "acik" : "kapali"); dur.textContent = cev(acik ? (tamGun ? "7/24 açık" : "Şu an açık") : "Şu an kapalı");
        const tel = document.createElement("a"); tel.href = "tel:" + s.tel.replace(/\s/g, ""); tel.className = "cd-sube-tel"; tel.textContent = s.tel; tel.setAttribute("dir", "ltr");
        li.appendChild(img); li.appendChild(ad); li.appendChild(dur); li.appendChild(tel);
        subeListe.appendChild(li);
      });
    }
    setInterval(function () { if (acikMi() && !$("cdPanel-iletisim").hidden) subeleriCiz(); }, 30000);

    // ---- Geri arama formu ----
    $("cdGeriArama").addEventListener("submit", function (e) {
      e.preventDefault();
      const ad = $("cdGaAd"), tel = $("cdGaTel"), sonuc = $("cdGaSonuc");
      const telTemiz = tel.value.replace(/[^\d+]/g, "");
      ad.classList.toggle("hatali", ad.value.trim().length < 3);
      tel.classList.toggle("hatali", telTemiz.replace(/\D/g, "").length < 7);
      if (ad.classList.contains("hatali") || tel.classList.contains("hatali")) {
        sonuc.className = "cd-form-sonuc hata";
        sonuc.textContent = cev("Lütfen adınızı ve geçerli bir telefon numarası girin.");
        return;
      }
      const ref = "GA-" + String(Date.now()).slice(-5);
      sonuc.className = "cd-form-sonuc tamam";
      sonuc.textContent = cev("Talebiniz alındı. Referans") + ": " + ref + " · " + cev($("cdGaZaman").value);
      this.reset();
    });

    window.addEventListener("ft:dilDegisti", function () { if (!$("cdPanel-iletisim").hidden) subeleriCiz(); });
    rozetYaz();
  }

  // =========================================================================
  // 14. 3D DÖNEN KREDİ KARTI & MODERN SEPET / ÖDEME MOTORU (SEPET.HTML)
  // =========================================================================
  const kart3DKapsayici = document.getElementById("kart3DKapsayici");
  if (kart3DKapsayici) {
    const kartSahne = document.getElementById("kart3DSahne");
    const kartCevirBtn = document.getElementById("kartCevirButon");
    const inpNo = document.getElementById("kartNoGirdi");
    const inpAd = document.getElementById("kartAdGirdi");
    const inpSkt = document.getElementById("kartSktGirdi");
    const inpCvv = document.getElementById("kartCvvGirdi");

    const gorNo = document.getElementById("kartNoGorunum");
    const gorAd = document.getElementById("kartAdGorunum");
    const gorSkt = document.getElementById("kartSktGorunum");
    const gorCvv = document.getElementById("kartCvvGorunum");
    const gorAg = document.getElementById("kartAgLogosu");

    function kartTemasiGuncelle(rakamlar) {
      kart3DKapsayici.classList.remove("kart-tema-visa", "kart-tema-mastercard", "kart-tema-troy", "kart-tema-amex");
      if (rakamlar.startsWith("4")) {
        kart3DKapsayici.classList.add("kart-tema-visa");
        if (gorAg) gorAg.innerHTML = '<span style="font-style:italic; letter-spacing:2px;">VISA</span>';
      } else if (rakamlar.startsWith("9792")) {
        kart3DKapsayici.classList.add("kart-tema-troy");
        if (gorAg) gorAg.innerHTML = '<span style="letter-spacing:2px; color:#fde68a;">TROY</span>';
      } else if (rakamlar.startsWith("34") || rakamlar.startsWith("37")) {
        kart3DKapsayici.classList.add("kart-tema-amex");
        if (gorAg) gorAg.innerHTML = '<span style="letter-spacing:1.5px;">AMEX</span>';
      } else {
        kart3DKapsayici.classList.add("kart-tema-mastercard");
        if (gorAg) gorAg.innerHTML = '<span style="display:inline-flex;align-items:center;"><span style="width:20px;height:20px;border-radius:50%;background:#eb001b;display:inline-block;"></span><span style="width:20px;height:20px;border-radius:50%;background:#f79e1b;display:inline-block;margin-left:-8px;opacity:0.9;"></span></span>';
      }
    }

    if (inpNo) {
      inpNo.addEventListener("input", function () {
        const sadeceRakam = this.value.replace(/\D/g, "").slice(0, 16);
        const gruplu = sadeceRakam.replace(/(\d{4})(?=\d)/g, "$1 ");
        this.value = gruplu;
        const dolgu = (sadeceRakam + "••••••••••••••••").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
        if (gorNo) gorNo.textContent = dolgu;
        kartTemasiGuncelle(sadeceRakam);
      });
    }

    if (inpAd) {
      inpAd.addEventListener("input", function () {
        if (gorAd) gorAd.textContent = (this.value.trim() || "AD SOYAD").toUpperCase();
      });
    }

    if (inpSkt) {
      inpSkt.addEventListener("input", function () {
        let r = this.value.replace(/\D/g, "").slice(0, 4);
        if (r.length >= 3) r = r.slice(0, 2) + "/" + r.slice(2);
        this.value = r;
        if (gorSkt) gorSkt.textContent = r || "AA/YY";
      });
    }

    if (inpCvv) {
      inpCvv.addEventListener("focus", function () {
        kart3DKapsayici.classList.add("cevrildi");
      });
      inpCvv.addEventListener("blur", function () {
        kart3DKapsayici.classList.remove("cevrildi");
      });
      inpCvv.addEventListener("input", function () {
        const r = this.value.replace(/\D/g, "").slice(0, 4);
        this.value = r;
        if (gorCvv) gorCvv.textContent = r || "***";
      });
    }

    if (kartSahne) {
      kartSahne.addEventListener("click", function () {
        kart3DKapsayici.classList.toggle("cevrildi");
      });
    }
    if (kartCevirBtn) {
      kartCevirBtn.addEventListener("click", function () {
        kart3DKapsayici.classList.toggle("cevrildi");
      });
    }

    // Ödeme Yöntemi Sekmeleri
    const yontemButonlari = document.querySelectorAll(".odeme-yontem-btn");
    const yontemPanelleri = document.querySelectorAll(".odeme-yontem-panel");
    yontemButonlari.forEach(function (btn) {
      btn.addEventListener("click", function () {
        yontemButonlari.forEach(function (b) { b.classList.remove("aktif"); });
        this.classList.add("aktif");
        const hedef = this.getAttribute("data-yontem");
        yontemPanelleri.forEach(function (p) {
          p.style.display = p.id === "panel-" + hedef ? "block" : "none";
        });
      });
    });

    // IBAN Kopyalama
    const ibanBtn = document.getElementById("ibanKopyalaBtn");
    if (ibanBtn) {
      ibanBtn.addEventListener("click", function () {
        const iban = this.getAttribute("data-iban") || "";
        if (navigator.clipboard) navigator.clipboard.writeText(iban).catch(function () {});
        this.textContent = "✓ IBAN Kopyalandı";
        setTimeout(() => { this.textContent = "📋 IBAN Kopyala"; }, 2000);
      });
    }

    // Canlı Sepet Hesaplama, Yolcu Adedi, Ek Hizmetler, Kupon & Taksit Tablosu
    let yolcuSayisi = 1;
    const birimBilet = 120;
    const birimVergi = 25;
    let aktifKupon = "ORTADOGU15";

    const adetGoster = document.getElementById("sepetYolcuAdet");
    const btnAzalt = document.getElementById("sepetAdetAzalt");
    const btnArtir = document.getElementById("sepetAdetArtir");
    const ekstraSigorta = document.getElementById("sepetEkstraSigorta");
    const ekstraTransfer = document.getElementById("sepetEkstraTransfer");
    const kuponGirdi = document.getElementById("sepetKuponGirdi");
    const kuponBtn = document.getElementById("sepetKuponUygula");
    const kuponMesaj = document.getElementById("sepetKuponMesaj");

    function sepetiHesapla() {
      const biletTutar = yolcuSayisi * birimBilet;
      const vergiTutar = yolcuSayisi * birimVergi;
      let dinamikTutar = 0;
      try {
        const dynListe = JSON.parse(localStorage.getItem("ft_dinamik_sepet") || "[]");
        dynListe.forEach(function (item) {
          dinamikTutar += (Number(item.fiyatUsd) || 0) * (Number(item.adet) || 1);
        });
      } catch (e) {}

      let ekstraTutar = 0;
      if (ekstraSigorta && ekstraSigorta.checked) ekstraTutar += yolcuSayisi * 15;
      if (ekstraTransfer && ekstraTransfer.checked) ekstraTutar += 35;

      const araToplam = biletTutar + vergiTutar + ekstraTutar + dinamikTutar;
      let indirim = 0;
      if (aktifKupon === "FERHAT2026") indirim = Math.round(araToplam * 0.15);
      else if (aktifKupon === "ORTADOGU15") indirim = 15;
      else if (aktifKupon === "MIL25") indirim = 25;
      else if (aktifKupon === "PUSULA10" || aktifKupon === "HOSGELDIN10") indirim = Math.round(araToplam * 0.10);
      else if (aktifKupon === "ANKET5") indirim = Math.round(araToplam * 0.05);

      const toplam = Math.max(0, araToplam - indirim);
      const fmt = typeof window.ftParaBicimle === "function"
        ? window.ftParaBicimle
        : function (v, dec) { return "$" + (dec ? Number(v).toFixed(2) : Math.round(v)); };

      if (adetGoster) adetGoster.textContent = yolcuSayisi;
      const elBilet = document.getElementById("ozetBiletTutar");
      const elVergi = document.getElementById("ozetVergiTutar");
      const elEkstra = document.getElementById("ozetEkstraTutar");
      const elIndirim = document.getElementById("ozetIndirimTutar");
      const elToplam = document.getElementById("sepetToplamTutar");
      const elButonTutar = document.getElementById("odemeButonTutar");
      const elKalemFiyat = document.getElementById("sepetKalemFiyat");

      if (elBilet) elBilet.textContent = fmt(biletTutar + dinamikTutar);
      if (elVergi) elVergi.textContent = fmt(vergiTutar);
      if (elEkstra) elEkstra.textContent = fmt(ekstraTutar);
      if (elIndirim) elIndirim.textContent = "-" + fmt(indirim);
      if (elToplam) elToplam.textContent = fmt(toplam);
      if (elButonTutar) elButonTutar.textContent = fmt(toplam);
      if (elKalemFiyat) elKalemFiyat.textContent = fmt(biletTutar + vergiTutar);

      // Taksit tablosunu güncelle
      const taksitGovde = document.getElementById("taksitTabloGovde");
      if (taksitGovde) {
        const oranlar = [
          { ad: "Tek Çekim", ay: 1, vade: 0 },
          { ad: "3 Taksit (Peşin Fiyatına)", ay: 3, vade: 0 },
          { ad: "6 Taksit", ay: 6, vade: 0.04 },
          { ad: "9 Taksit", ay: 9, vade: 0.07 },
          { ad: "12 Taksit", ay: 12, vade: 0.10 }
        ];
        taksitGovde.innerHTML = oranlar.map(function (t, i) {
          const vadeToplam = Math.round(toplam * (1 + t.vade));
          const aylik = vadeToplam / t.ay;
          return `<tr>
            <td><label class="d-flex align-items-center gap-2 m-0 cursor-pointer"><input type="radio" name="taksitSecim" ${i === 0 ? "checked" : ""}> <strong>${t.ad}</strong></label></td>
            <td>${fmt(aylik, true)} / ay</td>
            <td class="text-end fw-bold text-primary">${fmt(vadeToplam)}</td>
          </tr>`;
        }).join("");
      }
    }
    window.ftSepetYenidenHesapla = sepetiHesapla;
    window.addEventListener("ft:kurDegisti", sepetiHesapla);
    window.addEventListener("ft:sepetDegisti", sepetiHesapla);

    if (btnAzalt) btnAzalt.addEventListener("click", function () { if (yolcuSayisi > 1) { yolcuSayisi--; sepetiHesapla(); } });
    if (btnArtir) btnArtir.addEventListener("click", function () { if (yolcuSayisi < 9) { yolcuSayisi++; sepetiHesapla(); } });
    if (ekstraSigorta) ekstraSigorta.addEventListener("change", sepetiHesapla);
    if (ekstraTransfer) ekstraTransfer.addEventListener("change", sepetiHesapla);

    if (kuponBtn && kuponGirdi) {
      kuponBtn.addEventListener("click", function () {
        const kod = kuponGirdi.value.trim().toUpperCase();
        if (kod === "FERHAT2026" || kod === "ORTADOGU15" || kod === "ANKET5" || kod === "PUSULA10" || kod === "HOSGELDIN10" || kod === "MIL25") {
          aktifKupon = kod;
          if (kuponMesaj) {
            kuponMesaj.className = "small text-success d-block mt-1 fw-bold";
            kuponMesaj.textContent = "✓ " + kod + " kupon kodu başarıyla uygulandı!";
          }
        } else {
          aktifKupon = "";
          if (kuponMesaj) {
            kuponMesaj.className = "small text-danger d-block mt-1";
            kuponMesaj.textContent = "Geçersiz kod. Deneyebileceğiniz kodlar: FERHAT2026, ORTADOGU15, PUSULA10, HOSGELDIN10, ANKET5";
          }
        }
        sepetiHesapla();
      });
    }

    // 3D Secure Ödeme Onay Simülasyonu & Gerçek Profil Rezervasyon Kaydı
    const odemeForm = document.getElementById("sepetOdemeForm");
    if (odemeForm) {
      odemeForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const yeniPnr = "FT-2026-" + Math.floor(1000 + Math.random() * 9000);
        const modalEl = document.getElementById("odeme3DSModal");
        const pnrEl = document.getElementById("olusanPnrKodu");
        if (pnrEl) pnrEl.textContent = yeniPnr;

        // Gerçek bilet/paketleri Profil -> Biletlerim listesine kaydet ve Ferhat Miles ekle
        if (window.ftAuth && typeof window.ftAuth.rezervasyonEkle === "function") {
          const dyn = lsOku("ft_dinamik_sepet", []);
          const uye = window.ftAuth.aktifUyeAl();
          const yolcuAd = uye ? uye.adSoyad : "Değerli Misafirimiz";
          if (dyn.length > 0) {
            dyn.forEach(function (item) {
              const parca = (item.baslik || "Bakü → Dubai").split("→");
              window.ftAuth.rezervasyonEkle({
                pnr: yeniPnr,
                sefer: item.seferKod || "FT-VIP",
                kalkis: (parca[0] || item.baslik).trim(),
                varis: (parca[1] || item.bolge || "VIP Rota").trim(),
                tarih: ileriTarihMetni(21, "10:30"),
                arac: item.bolge || "Ferhat Turizm Filosu",
                koltuk: item.koltuk || "VIP Seçili",
                yolcu: yolcuAd,
                tutarUsd: (Number(item.fiyatUsd) || 195) * (Number(item.adet) || 1),
                durum: "Onaylandı",
                aktif: true
              });
            });
            lsYaz("ft_dinamik_sepet", []);
            if (typeof navbarSepetSayaciGuncelle === "function") navbarSepetSayaciGuncelle();
            window.dispatchEvent(new CustomEvent("ft:sepetDegisti"));
          } else {
            window.ftAuth.rezervasyonEkle({
              pnr: yeniPnr,
              sefer: "FT-302",
              kalkis: "Bakü (GYD)",
              varis: "Dubai (DXB)",
              tarih: ileriTarihMetni(21, "10:30"),
              arac: "Airbus A320neo “Gökbörü”",
              koltuk: "4A Business",
              yolcu: yolcuAd,
              tutarUsd: yolcuSayisi * (birimBilet + birimVergi),
              durum: "Onaylandı",
              aktif: true
            });
          }
          navbarAuthSenkronize();
        }

        if (modalEl && window.bootstrap) {
          new window.bootstrap.Modal(modalEl).show();
        }
      });
    }

    sepetiHesapla();
  }

  // =========================================================================
  // 15. BLOG ARAMA, KATEGORİ FİLTRESİ & TAM MAKALE OKUMA MODALI (BLOG.HTML)
  // =========================================================================
  const blogKartlari = document.querySelectorAll(".blog-filtre-oge");
  const blogArama = document.getElementById("blogAramaGirdi");
  const blogHaplari = document.querySelectorAll(".blog-filtre-hap");

  if (blogKartlari.length) {
    let aktifBlogKat = "hepsi";

    function blogFiltrele() {
      const q = blogArama ? blogArama.value.trim().toLowerCase() : "";
      let gorunen = 0;
      blogKartlari.forEach(function (kart) {
        const kat = (kart.getAttribute("data-kategori") || "").toLowerCase();
        const metin = kart.textContent.toLowerCase();
        const katUygun = aktifBlogKat === "hepsi" || kat === aktifBlogKat;
        const araUygun = !q || metin.includes(q);
        kart.style.display = katUygun && araUygun ? "" : "none";
        if (katUygun && araUygun) gorunen++;
      });
      const sayac = document.getElementById("blogSayac");
      if (sayac) sayac.textContent = gorunen + " makale listeleniyor";
    }

    if (blogArama) blogArama.addEventListener("input", blogFiltrele);
    blogHaplari.forEach(function (hap) {
      hap.addEventListener("click", function () {
        blogHaplari.forEach(function (h) { h.classList.remove("aktif"); });
        this.classList.add("aktif");
        aktifBlogKat = this.getAttribute("data-kategori") || "hepsi";
        blogFiltrele();
      });
    });

    // Makale Okuma Modalı
    const blogOkuButonlari = document.querySelectorAll(".blog-oku-btn");
    const modalBaslik = document.getElementById("blogModalBaslik");
    const modalKat = document.getElementById("blogModalKategori");
    const modalMeta = document.getElementById("blogModalMeta");
    const modalGorsel = document.getElementById("blogModalGorsel");
    const modalIcerik = document.getElementById("blogModalIcerik");
    const modalTurLink = document.getElementById("blogModalTurLink");

    blogOkuButonlari.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (modalBaslik) modalBaslik.textContent = this.getAttribute("data-baslik") || "";
        if (modalKat) modalKat.textContent = this.getAttribute("data-kategori") || "Rehber";
        if (modalMeta) modalMeta.textContent = this.getAttribute("data-meta") || "";
        if (modalGorsel) modalGorsel.src = this.getAttribute("data-gorsel") || "assets/img/vitrin-turlar.webp";
        if (modalIcerik) modalIcerik.innerHTML = this.getAttribute("data-icerik") || "";
        if (modalTurLink) modalTurLink.href = this.getAttribute("data-tur-link") || "turlar.html";
      });
    });
  }

  // =========================================================================
  // 16. ŞUBE TANITIM HASH VURGULAMA (SUBE-TANITIM.HTML)
  // =========================================================================
  const subeBolumleri = document.querySelectorAll(".sube-tanitim-bolum");
  if (subeBolumleri.length) {
    function hashSubeVurgula() {
      const h = window.location.hash.replace("#", "").toLowerCase();
      if (!h) return;
      const hedef = document.getElementById(h);
      if (hedef && hedef.classList.contains("sube-tanitim-bolum")) {
        subeBolumleri.forEach(function (b) { b.classList.remove("vurgulu"); });
        hedef.classList.add("vurgulu");
      }
    }
    hashSubeVurgula();
    window.addEventListener("hashchange", hashSubeVurgula);
  }

  // =========================================================================
  // 17. KARİYER FİLTRELEME & İŞ BAŞVURU FORMU (KARIYER.HTML)
  // =========================================================================
  const ilanKartlari = document.querySelectorAll(".ilan-filtre-oge");
  const ilanFiltreBtnler = document.querySelectorAll(".ilan-filtre-btn");
  if (ilanKartlari.length) {
    ilanFiltreBtnler.forEach(function (btn) {
      btn.addEventListener("click", function () {
        ilanFiltreBtnler.forEach(function (b) { b.classList.remove("aktif"); });
        this.classList.add("aktif");
        const dep = this.getAttribute("data-departman") || "hepsi";
        ilanKartlari.forEach(function (k) {
          k.style.display = (dep === "hepsi" || k.getAttribute("data-departman") === dep) ? "" : "none";
        });
      });
    });

    document.querySelectorAll(".ilan-basvur-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pozisyon = this.getAttribute("data-pozisyon") || "";
        const select = document.getElementById("kariyerPozisyonSecim");
        if (select && pozisyon) {
          select.value = pozisyon;
        }
        const formAlani = document.getElementById("basvuruFormAlani");
        if (formAlani) formAlani.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  const cvDosyaGirdi = document.getElementById("cvDosyaGirdi");
  const cvDosyaEtiket = document.getElementById("cvDosyaEtiket");
  if (cvDosyaGirdi && cvDosyaEtiket) {
    cvDosyaGirdi.addEventListener("change", function () {
      if (this.files && this.files[0]) {
        cvDosyaEtiket.innerHTML = "✅ Seçilen Dosya: <strong>" + this.files[0].name + "</strong>";
      }
    });
  }

  const kariyerForm = document.getElementById("kariyerBasvuruForm");
  if (kariyerForm) {
    kariyerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const onayKutusu = document.getElementById("kariyerBasvuruOnay");
      const kodAlani = document.getElementById("kariyerTakipKodu");
      if (kodAlani) kodAlani.textContent = "FT-IK-2026-" + Math.floor(1000 + Math.random() * 9000);
      if (onayKutusu) {
        onayKutusu.style.display = "block";
        onayKutusu.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      kariyerForm.reset();
    });
  }

  // =========================================================================
  // 18. REFERANSLAR SEKTÖR FİLTRESİ (REFERANSLAR.HTML)
  // =========================================================================
  const refKartlari = document.querySelectorAll(".referans-filtre-oge");
  const refBtnler = document.querySelectorAll(".referans-filtre-btn");
  if (refKartlari.length) {
    refBtnler.forEach(function (btn) {
      btn.addEventListener("click", function () {
        refBtnler.forEach(function (b) { b.classList.remove("aktif"); });
        this.classList.add("aktif");
        const sek = this.getAttribute("data-sektor") || "hepsi";
        refKartlari.forEach(function (k) {
          k.style.display = (sek === "hepsi" || k.getAttribute("data-sektor") === sek) ? "" : "none";
        });
      });
    });
  }

  // =========================================================================
  // 19. MÜŞTERİ MEMNUNİYETİ ANKETİ: YILDIZ & NPS (ANKET.HTML)
  // =========================================================================
  const yildizGruplari = document.querySelectorAll(".anket-yildiz-grubu");
  yildizGruplari.forEach(function (grup) {
    const yildizlar = grup.querySelectorAll(".anket-yildiz");
    const puanGosterge = grup.parentElement.querySelector(".anket-puan-etiket");

    function boya(deger) {
      yildizlar.forEach(function (y, i) {
        y.classList.toggle("aktif", i < deger);
      });
      if (puanGosterge) puanGosterge.textContent = deger + " / 5";
    }

    yildizlar.forEach(function (yildiz, idx) {
      yildiz.addEventListener("click", function () {
        const val = idx + 1;
        grup.setAttribute("data-puan", val);
        boya(val);
      });
    });
  });

  const npsBtnler = document.querySelectorAll(".nps-btn");
  const npsDurum = document.getElementById("npsDurumEtiket");
  npsBtnler.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const val = parseInt(this.getAttribute("data-nps"), 10);
      npsBtnler.forEach(function (b) { b.classList.remove("aktif-dusuk", "aktif-orta", "aktif-yuksek"); });
      if (val <= 6) {
        this.classList.add("aktif-dusuk");
        if (npsDurum) npsDurum.textContent = "Puanınız: " + val + "/10 — Geliştirmemiz gereken alanları paylaşın.";
      } else if (val <= 8) {
        this.classList.add("aktif-orta");
        if (npsDurum) npsDurum.textContent = "Puanınız: " + val + "/10 — Memnuniyetiniz bizim için değerli!";
      } else {
        this.classList.add("aktif-yuksek");
        if (npsDurum) npsDurum.textContent = "Puanınız: " + val + "/10 — Harika! Marka elçimiz olduğunuz için teşekkürler.";
      }
    });
  });

  const anketForm = document.getElementById("anketForm");
  if (anketForm) {
    anketForm.addEventListener("submit", function (e) {
      e.preventDefault();
      anketForm.style.display = "none";
      const sonuc = document.getElementById("anketSonucEkrani");
      if (sonuc) {
        sonuc.style.display = "block";
        sonuc.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  // =========================================================================
  // 20. SEYAHAT SİGORTASI CANLI PRİM HESAPLAYICI (SEYAHAT-SIGORTASI.HTML)
  // =========================================================================
  const sigYolcu = document.getElementById("sigortaYolcu");
  const sigGun = document.getElementById("sigortaGun");
  const sigPaket = document.getElementById("sigortaPaket");
  const sigTutar = document.getElementById("sigortaHesapTutar");
  const sigDetay = document.getElementById("sigortaHesapDetay");

  if (sigYolcu && sigGun && sigPaket && sigTutar) {
    const SIG_ADLAR = { "15": "Standart Güvence", "29": "Prestij Plus", "49": "VIP Global Aile" };
    const sigortaHesapla = function () {
      const y = Math.min(10, Math.max(1, parseInt(sigYolcu.value, 10) || 1));
      const g = Math.min(30, Math.max(1, parseInt(sigGun.value, 10) || 1));
      const paketFiyat = parseInt(sigPaket.value, 10) || 29;
      const gunCarpan = g <= 5 ? 1 : (g <= 10 ? 1.35 : 1.75);
      // VIP Global Aile: 4 kişiye kadar tek aile poliçesi → her 4 yolcu için bir poliçe
      const birim = paketFiyat === 49 ? Math.ceil(y / 4) : y;
      const toplam = Math.round(birim * paketFiyat * gunCarpan);
      sigTutar.setAttribute("data-sigorta-usd", String(toplam));
      sigTutar.textContent = typeof window.ftParaBicimle === "function" ? window.ftParaBicimle(toplam, false) : "$" + toplam;
      if (sigDetay) {
        sigDetay.textContent = y + " " + cev("Yolcu") + " · " + g + " " + cev("Gün") + " · " +
          (paketFiyat === 49 ? birim + " " + cev("aile poliçesi") : cev("4 Başkent Tam Kapsam"));
      }
      return { y: y, g: g, paketFiyat: paketFiyat, toplam: toplam };
    };
    window.ftSigortaHesapla = sigortaHesapla;
    window.ftSigortaAdi = function (v) { return SIG_ADLAR[String(v)] || "Prestij Plus"; };
    sigYolcu.addEventListener("input", sigortaHesapla);
    sigGun.addEventListener("input", sigortaHesapla);
    sigPaket.addEventListener("change", sigortaHesapla);
    window.addEventListener("ft:kurDegisti", sigortaHesapla);
    window.addEventListener("ft:dilDegisti", sigortaHesapla);
    sigortaHesapla();
  }

  // =========================================================================
  // 21. KVKK ÇEREZ TERCİH YÖNETİMİ & BAŞVURU FORMU (KVKK.HTML)
  // =========================================================================
  const cerezKaydetBtn = document.getElementById("cerezTercihKaydet");
  const cerezAnalitik = document.getElementById("cerezAnalitik");
  const cerezPazarlama = document.getElementById("cerezPazarlama");
  const cerezMesaj = document.getElementById("cerezKayitMesaj");

  if (cerezKaydetBtn && cerezAnalitik && cerezPazarlama) {
    try {
      const kayitliCerez = JSON.parse(localStorage.getItem("ferhat_turizm_cerez") || "null");
      if (kayitliCerez) {
        cerezAnalitik.checked = !!kayitliCerez.analitik;
        cerezPazarlama.checked = !!kayitliCerez.pazarlama;
      }
    } catch (e) {}

    cerezKaydetBtn.addEventListener("click", function () {
      try {
        localStorage.setItem("ferhat_turizm_cerez", JSON.stringify({
          zorunlu: true,
          analitik: cerezAnalitik.checked,
          pazarlama: cerezPazarlama.checked
        }));
      } catch (e) {}
      if (cerezMesaj) {
        cerezMesaj.style.display = "block";
        setTimeout(function () { cerezMesaj.style.display = "none"; }, 3000);
      }
    });
  }

  const kvkkForm = document.getElementById("kvkkBasvuruForm");
  if (kvkkForm) {
    kvkkForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const onay = document.getElementById("kvkkBasvuruOnay");
      const refNo = document.getElementById("kvkkRefNo");
      if (refNo) refNo.textContent = "KVKK-2026-" + Math.floor(10000 + Math.random() * 90000);
      if (onay) {
        onay.style.display = "block";
        onay.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      kvkkForm.reset();
    });
  }

  // =========================================================================
  // 22. TEK rAF + GPU scaleX KAYDIRMA MOTORU, UÇAN SCROLL JET & SCROLL-REVEAL
  // =========================================================================
  const ustBilgi = document.querySelector(".site-ustbilgi");
  let sayfaBar = document.getElementById("sayfaIlerlemeCubugu");
  let scrollJet = document.getElementById("ftScrollJet");
  if (ustBilgi && !sayfaBar) {
    sayfaBar = document.createElement("div");
    sayfaBar.id = "sayfaIlerlemeCubugu";
    sayfaBar.className = "sayfa-ilerleme-cubugu";
    document.body.prepend(sayfaBar);
  }
  if (sayfaBar && !scrollJet) {
    scrollJet = document.createElement("span");
    scrollJet.id = "ftScrollJet";
    scrollJet.className = "ft-scroll-jet";
    scrollJet.setAttribute("aria-hidden", "true");
    scrollJet.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)"/></svg>';
    document.body.prepend(scrollJet);
  }

  if (ustBilgi || basaDonButonu || sayfaBar) {
    let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let scrollTicking = false;

    function maxScrollGuncelle() {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }

    function kaydirmaCiz() {
      scrollTicking = false;
      const y = window.scrollY || document.documentElement.scrollTop;
      if (ustBilgi) ustBilgi.classList.toggle("kaydirildi", y > 24);
      if (basaDonButonu) basaDonButonu.classList.toggle("gorunur", y > 300);
      if (sayfaBar) {
        const oran = Math.min(1, Math.max(0, y / cachedMaxScroll));
        sayfaBar.style.transform = "scaleX(" + oran.toFixed(4) + ")";
        if (scrollJet) {
          // Uçak çizginin UCUNDA uçar: kuyruğu çizginin bittiği noktaya değer, gövde
          // çizginin önünde kalır (svg kutusunun iç boşluğu ~5px). RTL'de sağdan sola.
          const gw = document.documentElement.clientWidth || window.innerWidth;
          const rtl = document.documentElement.dir === "rtl";
          const ucX = rtl ? gw - oran * gw : oran * gw;
          const xPx = Math.max(0, Math.min(gw - 26, rtl ? ucX - 22 : ucX - 5));
          scrollJet.style.transform = "translate3d(" + xPx.toFixed(1) + "px, 0, 0)";
          scrollJet.classList.toggle("gorunur", oran > 0.015 && oran < 0.995);
        }
      }
    }

    window.addEventListener("resize", maxScrollGuncelle, { passive: true });
    window.addEventListener("load", maxScrollGuncelle, { passive: true });
    window.addEventListener("scroll", function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(kaydirmaCiz);
      }
    }, { passive: true });
    kaydirmaCiz();
  }

  if ("IntersectionObserver" in window) {
    const animElemanlar = document.querySelectorAll(".tur-karti, .filo-karti, .ayricalik-karti, .yorum-karti, .blog-karti, .personel-karti, .kabin-hizmet-kart, .ilan-karti, .referans-logo-kart, .sigorta-paket-kart, .kesif-vitrin-kart, .sehir-yer-karti");
    const gozlemci = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("animasyon-gorunur");
          gozlemci.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

    animElemanlar.forEach(function (el, idx) {
      el.style.setProperty("--stagger-gecikme", ((idx % 4) * 65) + "ms");
      el.classList.add("animasyon-hazir");
      gozlemci.observe(el);
    });
  }

  // =========================================================================
  // 23. TURLAR.HTML CANLI SIRALAMA & ANASAYFA URL PARAMETRE ÖN-FİLTRELEME
  // =========================================================================
  const turSiralamaSecim = document.getElementById("turSiralamaSecim");
  if (turSiralamaSecim && turIzgara && turKartlari.length) {
    turSiralamaSecim.addEventListener("change", function () {
      const mod = this.value;
      const dizi = Array.from(turIzgara.querySelectorAll(".tur-karti"));
      dizi.sort(function (a, b) {
        const fA = parseInt(a.getAttribute("data-fiyat") || "0", 10);
        const fB = parseInt(b.getAttribute("data-fiyat") || "0", 10);
        const pA = parseFloat(a.getAttribute("data-puan") || "4.8");
        const pB = parseFloat(b.getAttribute("data-puan") || "4.8");
        const sA = parseInt(a.getAttribute("data-sure") || "3", 10);
        const sB = parseInt(b.getAttribute("data-sure") || "3", 10);
        if (mod === "fiyat-artan") return fA - fB;
        if (mod === "fiyat-azalan") return fB - fA;
        if (mod === "puan") return pB - pA;
        if (mod === "sure") return sA - sB;
        return 0;
      });
      const siralaDom = function () {
        dizi.forEach(function (kart) { turIzgara.appendChild(kart); });
      };
      if (typeof document.startViewTransition === "function" && !document.body.classList.contains("ft-sakin-mod")) {
        document.startViewTransition(siralaDom);
      } else {
        siralaDom();
      }
    });

    // Anasayfadan gelen URL sorgularını uygula (?kalkis=baku&varis=dubai&ulasim=ucak)
    try {
      const params = new URLSearchParams(window.location.search);
      const varis = (params.get("varis") || "").toLowerCase();
      const ulasim = (params.get("ulasim") || "").toLowerCase();
      if (varis && sehirKutulari.length) {
        let eslesti = false;
        sehirKutulari.forEach(function (chk) {
          if (chk.value.toLowerCase() === varis) eslesti = true;
        });
        if (eslesti) {
          sehirKutulari.forEach(function (chk) {
            chk.checked = (chk.value.toLowerCase() === varis);
            chk.dispatchEvent(new Event("change"));
          });
        }
      }
      if (ulasim && ulasim !== "tumu" && ulasimHaplari.length) {
        const hedefMod = ulasim === "vip" ? "kombine" : ulasim;
        ulasimHaplari.forEach(function (hap) {
          if (hap.getAttribute("data-ulasim") === hedefMod) hap.click();
        });
      }
    } catch (e) {}
  }

  // =========================================================================
  // 25. SSS.HTML CANLI SORU ARAMA & KATEGORİ FİLTRELEME
  // =========================================================================
  const sssArama = document.getElementById("sssAramaGirdi");
  const sssHaplari = document.querySelectorAll(".sss-kategori-hap");
  const sssOgeleri = document.querySelectorAll("#sssAkordeon .accordion-item");
  if (sssOgeleri.length && (sssArama || sssHaplari.length)) {
    let aktifSssKat = "hepsi";
    function sssFiltrele() {
      const q = sssArama ? sssArama.value.trim().toLowerCase() : "";
      let say = 0;
      sssOgeleri.forEach(function (oge) {
        const kat = (oge.getAttribute("data-kategori") || "").toLowerCase();
        const metin = oge.textContent.toLowerCase();
        const uygun = (aktifSssKat === "hepsi" || kat === aktifSssKat) && (!q || metin.includes(q));
        oge.style.display = uygun ? "" : "none";
        if (uygun) say++;
      });
      const bos = document.getElementById("sssBosSonuc");
      if (bos) bos.style.display = say === 0 ? "block" : "none";
    }
    if (sssArama) sssArama.addEventListener("input", sssFiltrele);
    sssHaplari.forEach(function (hap) {
      hap.addEventListener("click", function () {
        sssHaplari.forEach(function (h) { h.classList.remove("aktif"); });
        this.classList.add("aktif");
        aktifSssKat = this.getAttribute("data-kategori") || "hepsi";
        sssFiltrele();
      });
    });
  }

  // =========================================================================
  // 26. PROFİL.HTML CANLI DÜZENLEME & TOAST BİLDİRİMİ (ALERT YOK!)
  // =========================================================================
  const profilToastBtnler = document.querySelectorAll("[data-toast-mesaj]");
  profilToastBtnler.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const msg = this.getAttribute("data-toast-mesaj");
      let t = document.getElementById("navDilBildirim");
      if (!t) {
        t = document.createElement("div");
        t.id = "navDilBildirim";
        t.className = "nav-dil-bildirim";
        document.body.appendChild(t);
      }
      t.innerHTML = "✅ " + msg;
      t.classList.add("gorunur");
      clearTimeout(window.__dilBildirimZamanlayici);
      window.__dilBildirimZamanlayici = setTimeout(function () { t.classList.remove("gorunur"); }, 2800);
    });
  });

  const profilDuzenleForm = document.getElementById("profilDuzenleForm");
  if (profilDuzenleForm) {
    profilDuzenleForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const yeniAd = document.getElementById("duzenleAd").value.trim();
      const yeniPasaport = document.getElementById("duzenlePasaport").value.trim();
      const yeniTel = document.getElementById("duzenleTel").value.trim();
      const elAd = document.getElementById("profilAdGoster");
      const elBaslikAd = document.getElementById("profilBaslikAd");
      const elPasaport = document.getElementById("profilPasaportGoster");
      const elTel = document.getElementById("profilTelGoster");
      if (yeniAd && elAd) elAd.textContent = yeniAd;
      if (yeniAd && elBaslikAd) elBaslikAd.textContent = yeniAd;
      if (yeniPasaport && elPasaport) elPasaport.textContent = yeniPasaport;
      if (yeniTel && elTel) elTel.textContent = yeniTel;
      const modalEl = document.getElementById("profilDuzenleModal");
      if (modalEl && window.bootstrap) {
        const inst = window.bootstrap.Modal.getInstance(modalEl);
        if (inst) inst.hide();
      }
    });
  }

  // =========================================================================
  // 27. ŞİFRE GÖSTER / GİZLE & ŞİFRE SIFIRLAMA (GİRİŞ & KAYIT)
  // =========================================================================
  document.querySelectorAll(".sifre-goster-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const inp = this.parentElement.querySelector("input");
      if (!inp) return;
      const goster = inp.type === "password";
      inp.type = goster ? "text" : "password";
      if (window.ftIkon) {
        this.innerHTML = window.ftIkon(goster ? "gozKapali" : "goz", 18);
      } else {
        this.textContent = goster ? "🙈" : "👁️";
      }
      this.setAttribute("aria-label", goster ? "Şifreyi gizle" : "Şifreyi göster");
    });
  });

  const sifreSifirlaForm = document.getElementById("sifreSifirlaForm");
  if (sifreSifirlaForm) {
    sifreSifirlaForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const msg = document.getElementById("sifreSifirlaOnay");
      if (msg) msg.style.display = "block";
      this.reset();
    });
  }

  // =========================================================================
  // 28. KAMPANYA MODALI CANLI GERİ SAYIM, KUPON KOPYALA & OTOMATİK SEPET KUPONU
  // =========================================================================
  const ksGun = document.getElementById("ksGun");
  const ksSaat = document.getElementById("ksSaat");
  const ksDakika = document.getElementById("ksDakika");
  const ksSaniye = document.getElementById("ksSaniye");
  if (ksGun && ksSaat && ksDakika && ksSaniye) {
    const hedefZaman = Date.now() + ((14 * 86400) + (8 * 3600) + (42 * 60) + 19) * 1000;
    function kampanyaSayacGuncelle() {
      const kalan = Math.max(0, Math.floor((hedefZaman - Date.now()) / 1000));
      const g = Math.floor(kalan / 86400);
      const s = Math.floor((kalan % 86400) / 3600);
      const d = Math.floor((kalan % 3600) / 60);
      const sn = kalan % 60;
      ksGun.textContent = String(g).padStart(2, "0");
      ksSaat.textContent = String(s).padStart(2, "0");
      ksDakika.textContent = String(d).padStart(2, "0");
      ksSaniye.textContent = String(sn).padStart(2, "0");
    }
    kampanyaSayacGuncelle();
    setInterval(kampanyaSayacGuncelle, 1000);
  }

  const kampanyaKopyalaBtn = document.getElementById("kampanyaKuponKopyala");
  if (kampanyaKopyalaBtn) {
    kampanyaKopyalaBtn.addEventListener("click", function () {
      const kod = "FERHAT2026";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(kod).catch(function () {});
      }
      this.classList.add("kopyalandi");
      this.innerHTML = "<span>✓</span><span>Kopyalandı!</span>";
      let t = document.getElementById("navDilBildirim");
      if (!t) {
        t = document.createElement("div");
        t.id = "navDilBildirim";
        t.className = "nav-dil-bildirim";
        document.body.appendChild(t);
      }
      t.innerHTML = "🎉 <strong>FERHAT2026</strong> kodu kopyalandı! Sepette %15 ek indirim kazanabilirsiniz.";
      t.classList.add("gorunur");
      clearTimeout(window.__dilBildirimZamanlayici);
      window.__dilBildirimZamanlayici = setTimeout(function () { t.classList.remove("gorunur"); }, 3000);
      const btnRef = this;
      setTimeout(function () {
        btnRef.classList.remove("kopyalandi");
        btnRef.innerHTML = "<span>📋</span><span>Kopyala</span>";
      }, 2400);
    });
  }

  // Sepet sayfasına ?kupon=FERHAT2026 parametresiyle gelinirse kuponu otomatik uygula
  const urlKuponGirdi = document.getElementById("sepetKuponGirdi");
  const urlKuponBtn = document.getElementById("sepetKuponUygula");
  if (urlKuponGirdi && urlKuponBtn) {
    try {
      const kp = new URLSearchParams(window.location.search).get("kupon");
      if (kp && kp.trim()) {
        urlKuponGirdi.value = kp.trim().toUpperCase();
        urlKuponBtn.click();
      }
    } catch (e) {}
  }

  // =========================================================================
  // 29. ANASAYFA RESMİ TANITIM FİLMİ — GPU HIZLANDIRMALI BUTONSUZ SİNEMA (01:00 · 1080p 120 fps)
  // =========================================================================
  const sinemaModal = document.getElementById("tanitimVideoModal");
  const sinemaVideo = document.getElementById("tanitimVideoEl");
  if (sinemaModal && sinemaVideo) {
    const sinemaPencere = document.getElementById("tanitimSinemaPencere");
    const sahne = document.getElementById("sinemaSahne");
    const ustBar = document.getElementById("sinemaUstBar");
    const kontrolPanel = document.getElementById("sinemaKontrolPanel");
    const idrakIpucu = document.getElementById("sinemaIdrakIpucu");
    const aktifBolumMetin = document.getElementById("sinemaAktifBolumMetin");
    const kapatBtn = document.getElementById("tanitimKapatBtn");
    const tekrarBtn = document.getElementById("tanitimTekrarIzleBtn");
    const oynatBtn = document.getElementById("sinemaOynatBtn");
    const geriBtn = document.getElementById("sinemaGeriBtn");
    const ileriBtn = document.getElementById("sinemaIleriBtn");
    const sesBtn = document.getElementById("sinemaSesBtn");
    const sesSurgu = document.getElementById("sinemaSesSurgu");
    const geriBildirim = document.getElementById("sinemaGeriBildirim");
    const sureMetin = document.getElementById("sinemaSureMetin");
    const hizSecim = document.getElementById("sinemaHizSecim");
    const pipBtn = document.getElementById("sinemaPipBtn");
    const tamEkranBtn = document.getElementById("sinemaTamEkranBtn");
    const ilerlemeAlan = document.getElementById("sinemaIlerlemeAlan");
    const ilerlemeDolgu = document.getElementById("sinemaIlerlemeDolgu");
    const inceDolgu = document.getElementById("sinemaInceDolgu");
    const ilerlemeNokta = document.getElementById("sinemaIlerlemeNokta");
    const tamponBar = document.getElementById("sinemaTamponBar");
    const hoverIpucu = document.getElementById("sinemaHoverIpucu");
    const bolumCipler = Array.from(document.querySelectorAll(".sinema-bolum-cip"));

    const SVG_PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
    const SVG_PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>';
    const SVG_VOL_ON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    const SVG_VOL_LOW = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    const SVG_VOL_MUTE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

    const bolumler = [
      // remotion-tanitim/src/zamanlama.ts ile birebir aynı kesimler (80 BPM ölçü çizgileri)
      { no: "01", sn: 0, ad: "Açılış" },
      { no: "02", sn: 6, ad: "Rota Ağı" },
      { no: "03", sn: 15, ad: "Dört Başkent" },
      { no: "04", sn: 27, ad: "Hava Filosu" },
      { no: "05", sn: 36, ad: "Kara Filosu" },
      { no: "06", sn: 42, ad: "Deneyim" },
      { no: "07", sn: 48, ad: "Rakamlarla" },
      { no: "08", sn: 54, ad: "Final" }
    ];

    let bildirimTimer = null;
    let hudTimer = null;
    let idrakTimer = null;
    let rampaRaf = null;
    let frameRaf = null;
    let surukleniyor = false;
    let hudUzerinde = false;
    let acilisDamgasi = 0;
    let sonBolumSn = -1;
    let sonSureMetni = "";
    let sessizAcmaBekliyor = false;

    function sureBicimle(sn) {
      if (!isFinite(sn) || sn < 0) return "00:00";
      const d = Math.floor(sn / 60);
      const s = Math.floor(sn % 60);
      return String(d).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }

    function bolumBul(sn) {
      let bulunan = bolumler[0];
      for (let i = 0; i < bolumler.length; i++) {
        if (sn >= bolumler[i].sn) bulunan = bolumler[i];
      }
      return bulunan;
    }

    function ortaBildirim(metin) {
      if (!geriBildirim) return;
      geriBildirim.textContent = metin;
      geriBildirim.classList.add("goster");
      clearTimeout(bildirimTimer);
      bildirimTimer = setTimeout(function () {
        geriBildirim.classList.remove("goster");
      }, 720);
    }

    // Yumuşak Ses Rampası (Ani ses patlamasını ve sert kesilmeyi engeller)
    function sesRampa(baslangic, hedef, sureMs, bittiCb) {
      if (rampaRaf) cancelAnimationFrame(rampaRaf);
      const basla = performance.now();
      sinemaVideo.volume = Math.min(1, Math.max(0, baslangic));
      function adim(simdi) {
        const oran = Math.min(1, (simdi - basla) / sureMs);
        const eased = oran < 0.5 ? 2 * oran * oran : 1 - Math.pow(-2 * oran + 2, 2) / 2;
        const val = baslangic + (hedef - baslangic) * eased;
        sinemaVideo.volume = Math.min(1, Math.max(0, val));
        if (sesSurgu && !sinemaVideo.muted) sesSurgu.value = String(sinemaVideo.volume);
        if (oran < 1) {
          rampaRaf = requestAnimationFrame(adim);
        } else {
          rampaRaf = null;
          if (typeof bittiCb === "function") bittiCb();
        }
      }
      rampaRaf = requestAnimationFrame(adim);
    }

    // Tarayıcı soğuk açılışta sesi kıstıysa, ekrana hiçbir buton çıkarmadan ilk doğal hareketle sesi sessizce aç
    function ilkEtkilesimdeSesiAc() {
      if (!sessizAcmaBekliyor) return;
      sessizAcmaBekliyor = false;
      window.removeEventListener("pointerdown", ilkEtkilesimdeSesiAc, true);
      window.removeEventListener("keydown", ilkEtkilesimdeSesiAc, true);
      if (sinemaModal.classList.contains("acik") && sinemaVideo.muted) {
        sinemaVideo.muted = false;
        if (sinemaVideo.paused) sinemaVideo.play().catch(function () {});
        sesRampa(0.06, 0.85, 900);
        sesArayuzuGuncelle();
      }
    }

    function hudGosterVeZamanla(beklemeMs) {
      if (!sinemaPencere) return;
      const sure = typeof beklemeMs === "number" ? beklemeMs : 2800;
      sinemaPencere.classList.remove("hud-gizli");
      clearTimeout(hudTimer);
      if (!sinemaVideo.paused && !hudUzerinde && !surukleniyor) {
        hudTimer = setTimeout(function () {
          if (!sinemaVideo.paused && !hudUzerinde && !surukleniyor && sinemaModal.classList.contains("acik")) {
            sinemaPencere.classList.add("hud-gizli");
          }
        }, sure);
      }
    }

    function gpuIlerlemeGuncelle() {
      const toplam = isFinite(sinemaVideo.duration) && sinemaVideo.duration > 0 ? sinemaVideo.duration : 60;
      const guncel = sinemaVideo.currentTime || 0;
      const oran = Math.min(1, Math.max(0, guncel / toplam));
      const scaleStr = "scaleX(" + oran.toFixed(5) + ")";

      if (ilerlemeDolgu) ilerlemeDolgu.style.transform = scaleStr;
      if (inceDolgu) inceDolgu.style.transform = scaleStr;
      if (ilerlemeNokta) ilerlemeNokta.style.left = (oran * 100).toFixed(3) + "%";

      const sureStr = sureBicimle(guncel) + " / " + sureBicimle(toplam);
      if (sureStr !== sonSureMetni) {
        sonSureMetni = sureStr;
        if (sureMetin) sureMetin.textContent = sureStr;
        if (ilerlemeAlan) {
          ilerlemeAlan.setAttribute("aria-valuemax", Math.round(toplam));
          ilerlemeAlan.setAttribute("aria-valuenow", Math.round(guncel));
        }
      }

      const aktifBolum = bolumBul(guncel);
      if (aktifBolum.sn !== sonBolumSn) {
        sonBolumSn = aktifBolum.sn;
        if (aktifBolumMetin) aktifBolumMetin.textContent = aktifBolum.no + " · " + cev(aktifBolum.ad);
        bolumCipler.forEach(function (cip) {
          const cSn = parseInt(cip.getAttribute("data-saniye") || "0", 10);
          cip.classList.toggle("aktif", cSn === aktifBolum.sn);
        });
      }
    }

    function oynatmaDongusu() {
      gpuIlerlemeGuncelle();
      if (!sinemaVideo.paused && sinemaModal.classList.contains("acik")) {
        frameRaf = requestAnimationFrame(oynatmaDongusu);
      } else {
        frameRaf = null;
      }
    }

    function donguyuBaslat() {
      if (!frameRaf && !sinemaVideo.paused && sinemaModal.classList.contains("acik")) {
        frameRaf = requestAnimationFrame(oynatmaDongusu);
      }
    }

    function arayuzGuncelle() {
      gpuIlerlemeGuncelle();
      if (oynatBtn) oynatBtn.innerHTML = sinemaVideo.paused ? SVG_PLAY : SVG_PAUSE;

      const toplam = isFinite(sinemaVideo.duration) && sinemaVideo.duration > 0 ? sinemaVideo.duration : 60;
      if (sinemaVideo.buffered && sinemaVideo.buffered.length > 0 && tamponBar) {
        const bEnd = sinemaVideo.buffered.end(sinemaVideo.buffered.length - 1);
        tamponBar.style.transform = "scaleX(" + Math.min(1, bEnd / toplam).toFixed(4) + ")";
      }

      if (sinemaVideo.paused && sinemaPencere) {
        sinemaPencere.classList.remove("hud-gizli");
        clearTimeout(hudTimer);
      }
    }

    function sesArayuzuGuncelle() {
      const sessiz = sinemaVideo.muted || sinemaVideo.volume === 0;
      if (sesBtn) sesBtn.innerHTML = sessiz ? SVG_VOL_MUTE : (sinemaVideo.volume < 0.45 ? SVG_VOL_LOW : SVG_VOL_ON);
      if (sesSurgu) sesSurgu.value = sessiz ? "0" : String(sinemaVideo.volume);
    }

    function oynatDuraklat() {
      if (sinemaVideo.paused) {
        sinemaVideo.play().catch(function () {});
        ortaBildirim("Oynatılıyor");
        hudGosterVeZamanla();
      } else {
        sinemaVideo.pause();
        ortaBildirim("Duraklatıldı");
      }
      arayuzGuncelle();
    }

    function saniyeAtla(delta) {
      const toplam = isFinite(sinemaVideo.duration) && sinemaVideo.duration > 0 ? sinemaVideo.duration : 60;
      sinemaVideo.currentTime = Math.min(toplam, Math.max(0, sinemaVideo.currentTime + delta));
      ortaBildirim(delta > 0 ? "+10 sn" : "-10 sn");
      hudGosterVeZamanla();
      arayuzGuncelle();
    }

    function sinemaAc(kullaniciTetikledi) {
      acilisDamgasi = Date.now();
      sinemaModal.classList.add("acik");
      sinemaModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("sinema-acik");
      document.body.style.overflow = "hidden";
      if (sinemaPencere) sinemaPencere.classList.remove("hud-gizli");

      if (idrakIpucu) {
        idrakIpucu.classList.add("gorunur");
        clearTimeout(idrakTimer);
        idrakTimer = setTimeout(function () {
          idrakIpucu.classList.remove("gorunur");
        }, 4000);
      }

      // Doğrudan müzikle (muted = false) ve yumuşak ses rampasıyla başlat
      sinemaVideo.muted = false;
      sinemaVideo.volume = 0.06;
      const p = sinemaVideo.play();
      if (p && typeof p.then === "function") {
        p.then(function () {
          sesRampa(0.06, 0.85, kullaniciTetikledi ? 850 : 1600);
          sesArayuzuGuncelle();
          donguyuBaslat();
        }).catch(function () {
          // Tarayıcı soğuk oturum kuralı engellerse: ekrana buton koymadan 60 FPS başlat, ilk harekette sesi aç
          sinemaVideo.muted = true;
          sinemaVideo.play().then(donguyuBaslat).catch(function () {});
          sessizAcmaBekliyor = true;
          window.addEventListener("pointerdown", ilkEtkilesimdeSesiAc, { capture: true });
          window.addEventListener("keydown", ilkEtkilesimdeSesiAc, { capture: true });
          sesArayuzuGuncelle();
        });
      }
      arayuzGuncelle();
      sesArayuzuGuncelle();
      hudGosterVeZamanla(5500);
    }

    function sinemaKapat() {
      clearTimeout(hudTimer);
      clearTimeout(idrakTimer);
      if (frameRaf) { cancelAnimationFrame(frameRaf); frameRaf = null; }
      if (sessizAcmaBekliyor) {
        sessizAcmaBekliyor = false;
        window.removeEventListener("pointerdown", ilkEtkilesimdeSesiAc, true);
        window.removeEventListener("keydown", ilkEtkilesimdeSesiAc, true);
      }
      if (idrakIpucu) idrakIpucu.classList.remove("gorunur");
      sinemaModal.classList.remove("acik");
      sinemaModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("sinema-acik");
      document.body.style.overflow = "";

      if (!sinemaVideo.paused && !sinemaVideo.muted && sinemaVideo.volume > 0.02) {
        sesRampa(sinemaVideo.volume, 0, 260, function () {
          sinemaVideo.pause();
        });
      } else {
        sinemaVideo.pause();
      }
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    }

    // Anasayfa açılır açılmaz video otomatik başlamaz; sadece Hero "Tanıtım Filmini İzle" butonundan
    // veya açıkça ?tanitim=1 bağlantısıyla istendiğinde anında müzikle açılır.
    try {
      const zorla = new URLSearchParams(window.location.search).get("tanitim") === "1";
      if (zorla) {
        setTimeout(function () { sinemaAc(false); }, 650);
      }
    } catch (e) {}

    if (tekrarBtn) {
      tekrarBtn.addEventListener("click", function () {
        sinemaVideo.currentTime = 0;
        sinemaAc(true);
      });
    }

    if (kapatBtn) {
      kapatBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        sinemaKapat();
      });
    }

    sinemaModal.addEventListener("click", function (e) {
      if (e.target === sinemaModal) sinemaKapat();
    });

    if (sinemaPencere) {
      sinemaPencere.addEventListener("mousemove", function () { hudGosterVeZamanla(); }, { passive: true });
      sinemaPencere.addEventListener("touchstart", function () { hudGosterVeZamanla(); }, { passive: true });
    }
    [ustBar, kontrolPanel].forEach(function (el) {
      if (!el) return;
      el.addEventListener("click", function (e) { e.stopPropagation(); });
      el.addEventListener("mouseenter", function () { hudUzerinde = true; hudGosterVeZamanla(); });
      el.addEventListener("mouseleave", function () { hudUzerinde = false; hudGosterVeZamanla(); });
    });

    if (sahne) {
      sahne.addEventListener("click", function (e) {
        if (e.target.closest("#sinemaUstBar") || e.target.closest("#sinemaKontrolPanel")) return;
        oynatDuraklat();
      });
    }
    if (oynatBtn) oynatBtn.addEventListener("click", oynatDuraklat);
    if (geriBtn) geriBtn.addEventListener("click", function () { saniyeAtla(-10); });
    if (ileriBtn) ileriBtn.addEventListener("click", function () { saniyeAtla(10); });

    if (sesBtn) {
      sesBtn.addEventListener("click", function () {
        sessizAcmaBekliyor = false;
        sinemaVideo.muted = !sinemaVideo.muted;
        if (!sinemaVideo.muted && sinemaVideo.volume < 0.05) sinemaVideo.volume = 0.85;
        sesArayuzuGuncelle();
      });
    }

    if (sesSurgu) {
      sesSurgu.addEventListener("input", function () {
        sessizAcmaBekliyor = false;
        if (rampaRaf) cancelAnimationFrame(rampaRaf);
        const v = parseFloat(this.value);
        sinemaVideo.volume = v;
        sinemaVideo.muted = v === 0;
        sesArayuzuGuncelle();
      });
    }

    if (hizSecim) {
      hizSecim.addEventListener("change", function () {
        sinemaVideo.playbackRate = parseFloat(this.value) || 1;
        ortaBildirim(this.value + "x Hız");
      });
    }

    if (pipBtn) {
      pipBtn.addEventListener("click", function () {
        if (document.pictureInPictureElement) {
          document.exitPictureInPicture().catch(function () {});
        } else if (sinemaVideo.requestPictureInPicture) {
          sinemaVideo.requestPictureInPicture().catch(function () {});
        }
      });
    }

    if (tamEkranBtn) {
      tamEkranBtn.addEventListener("click", function () {
        const hedef = sinemaPencere || sinemaVideo;
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(function () {});
        } else if (hedef.requestFullscreen) {
          hedef.requestFullscreen().catch(function () {});
        }
      });
    }

    function konumaSar(clientX) {
      if (!ilerlemeAlan) return;
      const rect = ilerlemeAlan.getBoundingClientRect();
      const oran = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const toplam = isFinite(sinemaVideo.duration) && sinemaVideo.duration > 0 ? sinemaVideo.duration : 60;
      sinemaVideo.currentTime = oran * toplam;
      arayuzGuncelle();
    }

    if (ilerlemeAlan) {
      ilerlemeAlan.addEventListener("pointerdown", function (e) {
        surukleniyor = true;
        konumaSar(e.clientX);
        hudGosterVeZamanla();
      });
      window.addEventListener("pointermove", function (e) {
        if (surukleniyor) konumaSar(e.clientX);
      }, { passive: true });
      window.addEventListener("pointerup", function () {
        if (surukleniyor) {
          surukleniyor = false;
          hudGosterVeZamanla();
        }
      });

      ilerlemeAlan.addEventListener("mousemove", function (e) {
        if (!hoverIpucu) return;
        const rect = ilerlemeAlan.getBoundingClientRect();
        const oran = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        const toplam = isFinite(sinemaVideo.duration) && sinemaVideo.duration > 0 ? sinemaVideo.duration : 60;
        const hedefSn = oran * toplam;
        const bolum = bolumBul(hedefSn);
        hoverIpucu.style.left = (oran * 100) + "%";
        hoverIpucu.textContent = sureBicimle(hedefSn) + " · " + cev(bolum.ad);
      }, { passive: true });
    }

    bolumCipler.forEach(function (cip) {
      cip.addEventListener("click", function () {
        const hedefSn = parseFloat(this.getAttribute("data-saniye") || "0");
        sinemaVideo.currentTime = hedefSn;
        if (sinemaVideo.paused) sinemaVideo.play().catch(function () {});
        ortaBildirim(this.textContent);
        hudGosterVeZamanla();
        arayuzGuncelle();
      });
    });

    sinemaVideo.addEventListener("loadedmetadata", arayuzGuncelle);
    sinemaVideo.addEventListener("progress", arayuzGuncelle);
    sinemaVideo.addEventListener("seeked", arayuzGuncelle);
    sinemaVideo.addEventListener("play", function () {
      arayuzGuncelle();
      donguyuBaslat();
      hudGosterVeZamanla(Date.now() - acilisDamgasi < 2500 ? 5500 : 2800);
    });
    sinemaVideo.addEventListener("pause", arayuzGuncelle);
    sinemaVideo.addEventListener("volumechange", sesArayuzuGuncelle);

    document.addEventListener("keydown", function (e) {
      if (!sinemaModal.classList.contains("acik")) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "Escape") { e.preventDefault(); sinemaKapat(); }
      else if (e.key === " " || e.key.toLowerCase() === "k") { e.preventDefault(); oynatDuraklat(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); saniyeAtla(-10); }
      else if (e.key === "ArrowRight") { e.preventDefault(); saniyeAtla(10); }
      else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        sessizAcmaBekliyor = false;
        sinemaVideo.muted = !sinemaVideo.muted;
        if (!sinemaVideo.muted && sinemaVideo.volume < 0.05) sinemaVideo.volume = 0.85;
        sesArayuzuGuncelle();
      } else if (e.key.toLowerCase() === "f" && tamEkranBtn) {
        e.preventDefault();
        tamEkranBtn.click();
      }
    });
  }

  // =========================================================================
  // 30. LÜKS HAVACILIK PRELOADER (2.25 SN ANASAYFA · 1.80 SN DİĞER 20 SAYFA)
  // =========================================================================
  const ftPreloader = document.getElementById("ftPreloader");
  if (ftPreloader) {
    const halka = document.getElementById("ftPreloaderHalka");
    const jet = document.getElementById("ftPreloaderJet");
    const dolgu = document.getElementById("ftPreloaderDolgu");
    const yuzdeEl = document.getElementById("ftPreloaderYuzde");
    const duraklar = Array.from(ftPreloader.querySelectorAll(".ft-pr-durak"));
    const cevre = 590.6;
    const sureMs = Math.max(800, parseInt(ftPreloader.getAttribute("data-preloader-sure") || "1800", 10));
    const basla = performance.now();
    let kapandi = false;

    function preloaderKapat() {
      if (kapandi) return;
      kapandi = true;
      ftPreloader.classList.add("kapaniyor");
      document.body.classList.remove("preloader-aktif");
      document.body.classList.add("preloader-tamam");
      setTimeout(function () {
        ftPreloader.classList.add("bitti");
      }, 760);
    }

    // Hareketi azalt / Sakin Mod: açılış perdesi beklenmeden hemen kalkar
    let sakinAcilis = false;
    try {
      const k = localStorage.getItem("ft_sakin_mod");
      sakinAcilis = k === "1" || (k === null && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {}
    if (sakinAcilis) { preloaderKapat(); ftPreloader.classList.add("bitti"); }

    function preloaderAdim(simdi) {
      if (kapandi) return;
      const ham = Math.min(1, (simdi - basla) / sureMs);
      // Soft S-eğrisi (cubic easeInOut)
      const p = ham < 0.5 ? 4 * ham * ham * ham : 1 - Math.pow(-2 * ham + 2, 3) / 2;
      const pct = Math.round(p * 100);

      if (halka) halka.setAttribute("stroke-dashoffset", String((cevre * (1 - p)).toFixed(2)));
      if (jet) jet.setAttribute("transform", "rotate(" + (p * 360).toFixed(2) + " 120 120)");
      if (dolgu) dolgu.style.transform = "scaleX(" + p.toFixed(4) + ")";
      if (yuzdeEl) yuzdeEl.textContent = String(pct).padStart(2, "0") + "%";

      for (let i = 0; i < duraklar.length; i++) {
        const esik = parseInt(duraklar[i].getAttribute("data-esik") || "0", 10);
        if (pct >= esik) duraklar[i].classList.add("aktif");
      }

      if (ham < 1) {
        requestAnimationFrame(preloaderAdim);
      } else {
        setTimeout(preloaderKapat, 120);
      }
    }

    requestAnimationFrame(preloaderAdim);
    // Güvenlik ağı: hiçbir durumda takılı kalmaz
    setTimeout(preloaderKapat, sureMs + 1600);
  }

  // =========================================================================
  // 31. 19 SAYFA HERO ALTIN YILDIZ TOZU + UFUKTA JET + 3D PARALLAX & KAYAN ŞERİT
  // =========================================================================
  const azaltilmisHareket = false;
  try {
    // Sakin Mod: kullanıcının açık seçimi önce gelir; seçim yoksa işletim sistemindeki "hareketi azalt" tercihi uygulanır
    const sakinKayit = localStorage.getItem("ft_sakin_mod");
    if (sakinKayit === "1" || (sakinKayit === null && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      document.body.classList.add("ft-sakin-mod");
    }
  } catch (e) {}

  let heroBolum = document.getElementById("anaVitrin") || document.querySelector(".sayfa-vitrini");
  let heroCanvas = document.getElementById("ftHeroCanvas");

  // 18 iç sayfanın .sayfa-vitrini alanlarına da otomatik canlı yıldız tozu & ufukta jet ekle
  if (heroBolum && !heroCanvas) {
    heroCanvas = document.createElement("canvas");
    heroCanvas.className = "vitrin-yildiz-tuval";
    heroCanvas.id = "ftHeroCanvas";
    heroCanvas.setAttribute("aria-hidden", "true");
    heroBolum.prepend(heroCanvas);

    if (!heroBolum.querySelector(".vitrin-ucan-ucak")) {
      const ucakEl = document.createElement("div");
      ucakEl.className = "vitrin-ucan-ucak";
      ucakEl.setAttribute("aria-hidden", "true");
      ucakEl.innerHTML = '<span class="vitrin-ucak-iz"></span><svg viewBox="0 0 24 24" width="20" height="20" fill="#fde68a"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)"/></svg>';
      heroBolum.insertBefore(ucakEl, heroCanvas.nextSibling);
    }
  }

  if (heroCanvas && heroBolum && !azaltilmisHareket) {
    const ctx = heroCanvas.getContext("2d");
    const heroIcerikEl = heroBolum.querySelector(".vitrin-icerik, .sayfa-vitrin-icerik");
    if (ctx) {
      let w = 0;
      let h = 0;
      let gorunur = true;
      let fareX = -9999;
      let fareY = -9999;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const adet = window.innerWidth < 768 ? 18 : (heroBolum.id === "anaVitrin" ? 42 : 28);
      const taneler = [];

      function tuvalBoyutla() {
        const r = heroBolum.getBoundingClientRect();
        w = Math.max(300, Math.round(r.width));
        h = Math.max(260, Math.round(r.height));
        heroCanvas.width = Math.round(w * dpr);
        heroCanvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      tuvalBoyutla();
      for (let i = 0; i < adet; i++) {
        taneler.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28 + 0.08,
          vy: -(0.12 + Math.random() * 0.24),
          r: 1.1 + Math.random() * 2.1,
          a: 0.22 + Math.random() * 0.45,
          faz: Math.random() * Math.PI * 2
        });
      }

      window.addEventListener("resize", tuvalBoyutla, { passive: true });
      heroBolum.addEventListener("mousemove", function (e) {
        const rect = heroBolum.getBoundingClientRect();
        fareX = e.clientX - rect.left;
        fareY = e.clientY - rect.top;
        if (heroIcerikEl && !document.body.classList.contains("ft-sakin-mod") && window.innerWidth >= 992) {
          const px = (fareX / Math.max(1, rect.width) - 0.5) * -10;
          const py = (fareY / Math.max(1, rect.height) - 0.5) * -7;
          heroIcerikEl.style.transform = "translate3d(" + px.toFixed(1) + "px, " + py.toFixed(1) + "px, 0)";
        }
      }, { passive: true });
      heroBolum.addEventListener("mouseleave", function () {
        fareX = -9999;
        fareY = -9999;
        if (heroIcerikEl) heroIcerikEl.style.transform = "";
      }, { passive: true });

      if ("IntersectionObserver" in window) {
        const heroGoz = new IntersectionObserver(function (entries) {
          gorunur = entries[0] && entries[0].isIntersecting;
        }, { threshold: 0.02 });
        heroGoz.observe(heroBolum);
      }

      let tSay = 0;
      function yildizCiz() {
        requestAnimationFrame(yildizCiz);
        if (!gorunur || document.body.classList.contains("sinema-acik") || document.body.classList.contains("ft-sakin-mod")) return;
        tSay += 0.018;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < taneler.length; i++) {
          const p = taneler[i];
          const dx = p.x - fareX;
          const dy = p.y - fareY;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 16900 && dist2 > 1) {
            const dist = Math.sqrt(dist2);
            const itme = (130 - dist) / 130;
            p.x += (dx / dist) * itme * 1.45;
            p.y += (dy / dist) * itme * 1.45;
          }

          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
          if (p.x > w + 12) p.x = -12;
          if (p.x < -12) p.x = w + 12;

          for (let j = i + 1; j < taneler.length; j++) {
            const q = taneler[j];
            const ddx = p.x - q.x;
            const ddy = p.y - q.y;
            const d2 = ddx * ddx + ddy * ddy;
            if (d2 < 12500) {
              const alpha = (1 - d2 / 12500) * 0.14;
              ctx.strokeStyle = "rgba(253, 230, 138, " + alpha.toFixed(3) + ")";
              ctx.lineWidth = 0.7;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }

          const parilti = p.a * (0.65 + 0.35 * Math.sin(tSay + p.faz));
          ctx.fillStyle = "rgba(253, 230, 138, " + parilti.toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(yildizCiz);
    }
  }

  // Kayan Prestij Şeridi Erişilebilir Duraklat / Oynat Butonu (WCAG 2.2.2)
  const kayanSerit = document.getElementById("ftKayanSerit");
  const kayanDurdurBtn = document.getElementById("ftKayanDurdurBtn");
  if (kayanSerit && kayanDurdurBtn) {
    const ikonDur = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
    const ikonOynat = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
    kayanDurdurBtn.addEventListener("click", function () {
      const durdu = kayanSerit.classList.toggle("duraklatildi");
      this.innerHTML = durdu ? ikonOynat : ikonDur;
      this.setAttribute("aria-label", durdu ? "Kayan şeridi oynat" : "Kayan şeridi duraklat");
    });
  }

  // =========================================================================
  // 31A. ANASAYFA KARUSEL VİTRİN (15 kare · 4 sn'de bir otomatik geçiş · ok, klavye, kaydırma)
  // Geçişi JavaScript saati yönetir (CSS animasyonuna bağlı değildir, Sakin Mod'da da çalışır).
  // İlerleme çubuğu aynı saatten dolar; duraklatınca kalan süre korunur, elle geçişte 4 sn baştan sayar.
  // =========================================================================
  (function () {
    const vitrin = document.querySelector("#anaVitrin.vitrin-karuselli");
    if (!vitrin) return;
    const sahne = vitrin.querySelector(".vk-sahne");
    const kareler = Array.from(vitrin.querySelectorAll(".vk-kare"));
    const noktalar = Array.from(vitrin.querySelectorAll(".vk-nokta"));
    const gruplar = Array.from(vitrin.querySelectorAll(".vk-grup"));
    const bilgi = document.getElementById("vkBilgi");
    const metinKutu = vitrin.querySelector(".vk-metin");
    const el = {
      sira: document.getElementById("vkSira"),
      baslik: document.getElementById("vkBaslik"),
      alt: document.getElementById("vkAlt"),
      git: document.getElementById("vkGit"),
      gitMetin: document.getElementById("vkGitMetin"),
      oynat: document.getElementById("vkOynat")
    };
    const SURE = 4000;
    vitrin.style.setProperty("--vk-sure", SURE + "ms");
    const rtl = function () { return document.documentElement.dir === "rtl"; };
    let aktif = 0;
    let kullaniciDurdurdu = false; // otomatik akış varsayılan açık; yalnız duraklat düğmesi durdurur
    let gecen = 0; // etkin karede geçen süre (ms)
    const gecici = new Set(); // üzerine gelme / odak / gizli sekme gibi geçici duraklatma nedenleri

    function yukle(i) {
      const img = kareler[i] && kareler[i].querySelector("img[data-src]");
      if (img) { img.src = img.getAttribute("data-src"); img.removeAttribute("data-src"); }
    }

    function durumuYaz() {
      const durdu = kullaniciDurdurdu || gecici.size > 0;
      vitrin.classList.toggle("vk-durdu", durdu);
      vitrin.classList.toggle("vk-elle", kullaniciDurdurdu);
      el.oynat.setAttribute("aria-pressed", kullaniciDurdurdu ? "true" : "false");
      el.oynat.setAttribute("aria-label", cev(kullaniciDurdurdu ? "Otomatik geçişi başlat" : "Otomatik geçişi duraklat"));
      // Otomatik akarken ekran okuyucuyu her karede konuşturma
      bilgi.setAttribute("aria-live", durdu ? "polite" : "off");
    }

    function bilgiyiYaz(kare) {
      el.sira.textContent = String(aktif + 1).padStart(2, "0");
      el.baslik.textContent = cev(kare.dataset.baslik);
      el.alt.textContent = cev(kare.dataset.alt);
      el.gitMetin.textContent = cev(kare.dataset.dugme);
      el.git.setAttribute("href", kare.dataset.url);
      el.git.setAttribute("aria-label", cev(kare.dataset.dugme) + " · " + cev(kare.dataset.baslik));
      metinKutu.classList.remove("degisiyor");
      void metinKutu.offsetWidth;
      metinKutu.classList.add("degisiyor");
    }

    function goster(i) {
      const n = kareler.length;
      i = ((i % n) + n) % n;
      if (i === aktif && kareler[i].classList.contains("aktif")) return;
      kareler[aktif].classList.remove("aktif");
      kareler[aktif].setAttribute("aria-hidden", "true");
      // Geçişte kısa, yumuşak bir gölge perdesi
      sahne.classList.remove("vk-gecis");
      void sahne.offsetWidth;
      sahne.classList.add("vk-gecis");
      aktif = i;
      yukle(i);
      yukle((i + 1) % n); // sıradaki kare önceden hazır olsun
      kareler[i].classList.add("aktif");
      kareler[i].removeAttribute("aria-hidden");
      noktalar.forEach(function (d, k) {
        d.classList.toggle("gecti", k < i);
        d.classList.remove("aktif");
        if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
      noktalar[i].classList.add("aktif");
      gecen = 0;
      noktalar.forEach(function (d, k) { d.querySelector(".vk-nokta-dolgu").style.transform = "scaleX(" + (k < i ? 1 : 0) + ")"; });
      const grup = kareler[i].dataset.grup;
      gruplar.forEach(function (g) {
        const secili = g.dataset.grup === grup;
        g.classList.toggle("aktif", secili);
        g.setAttribute("aria-pressed", secili ? "true" : "false");
      });
      bilgiyiYaz(kareler[i]);
    }

    // Saat: duraklatılmadıkça ve açılış perdesi kalktıysa süre işler, 4 sn dolunca sıradaki kare
    let sonZaman = performance.now();
    function saat(t) {
      const dt = Math.min(250, t - sonZaman);
      sonZaman = t;
      const durdu = kullaniciDurdurdu || gecici.size > 0 || !document.body.classList.contains("preloader-tamam");
      if (!durdu) gecen += dt;
      const dolgu = noktalar[aktif].querySelector(".vk-nokta-dolgu");
      dolgu.style.transform = "scaleX(" + Math.min(1, gecen / SURE).toFixed(4) + ")";
      if (gecen >= SURE) goster(aktif + 1);
      requestAnimationFrame(saat);
    }
    requestAnimationFrame(saat);
    noktalar.forEach(function (d) {
      d.addEventListener("click", function () { goster(+d.dataset.index); });
    });
    gruplar.forEach(function (g) {
      g.addEventListener("click", function () {
        const ilk = kareler.findIndex(function (k) { return k.dataset.grup === g.dataset.grup; });
        if (ilk > -1) goster(ilk);
      });
    });
    document.getElementById("vkOnceki").addEventListener("click", function () { goster(aktif - 1); });
    document.getElementById("vkSonraki").addEventListener("click", function () { goster(aktif + 1); });
    el.oynat.addEventListener("click", function () {
      kullaniciDurdurdu = !kullaniciDurdurdu;
      gecici.delete("odak");
      gecici.delete("fare");
      durumuYaz();
    });

    // Klavye: oklar ve şerit odaktayken sağ/sol (RTL'de yön ters)
    vitrin.addEventListener("keydown", function (e) {
      if (!e.target.closest(".vk-serit, .vk-ok")) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const ileri = (e.key === "ArrowRight") !== rtl();
      goster(aktif + (ileri ? 1 : -1));
      e.preventDefault();
    });

    // Şerit ve okların üzerindeyken / odaktayken geçici duraklat
    vitrin.querySelectorAll(".vk-serit, .vk-ok").forEach(function (b) {
      b.addEventListener("mouseenter", function () { gecici.add("fare"); durumuYaz(); });
      b.addEventListener("mouseleave", function () { gecici.delete("fare"); durumuYaz(); });
    });
    // Duraklat/oynat düğmesinin kendisi odakta olunca akış durmaz (oynat'a basan kullanıcı akışı bekler)
    vitrin.addEventListener("focusin", function (e) {
      if (e.target === el.oynat) { gecici.delete("odak"); durumuYaz(); return; }
      // Yalnız klavyeyle gelinen odak duraklatır; fareyle tıklanan ok/sekme akışı durdurmaz
      let klavye = true;
      try { klavye = e.target.matches(":focus-visible"); } catch (x) {}
      if (klavye && e.target.closest(".vk-serit, .vk-ok")) { gecici.add("odak"); durumuYaz(); }
    });
    vitrin.addEventListener("focusout", function (e) { if (!vitrin.contains(e.relatedTarget) || !e.relatedTarget.closest(".vk-serit, .vk-ok")) { gecici.delete("odak"); durumuYaz(); } });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) gecici.add("gizli"); else gecici.delete("gizli");
      durumuYaz();
    });
    // Vitrin ekrandan çıkınca dur (boşuna kare çevirmesin)
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (g) {
        if (g[0].isIntersecting) gecici.delete("ekran-disi"); else gecici.add("ekran-disi");
        durumuYaz();
      }, { threshold: 0.15 }).observe(vitrin);
    }

    // Dokunmatik / fare ile yatay kaydırma
    let basX = null, basY = 0;
    vitrin.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest("a, button, input, select, textarea, label")) return;
      basX = e.clientX; basY = e.clientY;
    });
    vitrin.addEventListener("pointerup", function (e) {
      if (basX === null) return;
      const dx = e.clientX - basX, dy = e.clientY - basY;
      basX = null;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const ileri = (dx < 0) !== rtl();
      goster(aktif + (ileri ? 1 : -1));
    });
    vitrin.addEventListener("pointercancel", function () { basX = null; });

    window.addEventListener("ft:dilDegisti", function () { bilgiyiYaz(kareler[aktif]); durumuYaz(); });

    yukle(1);
    durumuYaz();
    bilgiyiYaz(kareler[0]);
  })();

  // =========================================================================
  // 32. İNTERAKTİF CANLI 4 BAŞKENT GÖK & ROTA SAHNESİ (CANLI YEREL SAAT)
  // =========================================================================
  const rotaSahnesi = document.getElementById("canliRotaSahnesi");
  if (rotaSahnesi) {
    const sehirVeri = {
      baku: {
        kod: "GYD · AZERBAYCAN",
        ad: "Bakü Hazar Merkezi",
        tz: "Asia/Baku",
        ozet: "Haydar Aliyev Havalimanı VIP terminalinden Dubai, Riyad ve Kahire'ye her gün direkt özel uçak seferleri ve Nizami Merkez Şube karşılama hizmeti.",
        ucak: "Airbus A320neo “Gökbörü”",
        sure: "2s 55dk (DXB)",
        frekans: "14 Direkt Uçuş",
        lounge: "7/24 CIP + Sprinter",
        bilet: "bilet-detay.html?tur=baku",
        biletYazi: "Bakü Seferlerini İncele →",
        sube: "sube-tanitim.html#baku"
      },
      dubai: {
        kod: "DXB · BİRLEŞİK ARAP EMİRLİKLERİ",
        ad: "Dubai Körfez Hub",
        tz: "Asia/Dubai",
        ozet: "Sheikh Zayed Tower 3 merkez ofisimiz ve Terminal 3 VIP masamızla Körfez uçuşları, 2+1 Riyad otoyol konvoyları ve çöl safari organizasyonları.",
        ucak: "Embraer E195-E2 “Körfez Yıldızı”",
        sure: "1s 45dk (RUH)",
        frekans: "18 Direkt Uçuş",
        lounge: "Terminal 3 VIP Lounge",
        bilet: "bilet-detay.html?tur=dubai",
        biletYazi: "Dubai Seferlerini İncele →",
        sube: "sube-tanitim.html#dubai"
      },
      riyad: {
        kod: "RUH · SUUDİ ARABİSTAN",
        ad: "Riyad Krallık Filo Üssü",
        tz: "Asia/Riyadh",
        ozet: "80 araçlık 2+1 Mercedes Travego kara filomuzun ana operasyon merkezi; Kral Halid Havalimanı direkt uçuşları ve Al Olaya VIP şube desteği.",
        ucak: "Boeing 737-800 “Nil Şahini”",
        sure: "2s 40dk (CAI)",
        frekans: "Günlük Hava & 2+1 Filo",
        lounge: "Al Olaya VIP + 80 Araç",
        bilet: "bilet-detay.html?tur=riyad",
        biletYazi: "Riyad Seferlerini İncele →",
        sube: "sube-tanitim.html#riyad"
      },
      kahire: {
        kod: "CAI · MISIR · NİL VADİSİ",
        ad: "Kahire Medeniyet Kapısı",
        tz: "Africa/Cairo",
        ozet: "Tahrir Nil İş Kulesi merkezimizden Gize Piramitleri arkeolog rehberli kültür turları, Nil akşam turları ve 3 başkente karşılıklı uçuş ağı.",
        ucak: "Boeing 737-800 “Nil Şahini”",
        sure: "3s 20dk (GYD)",
        frekans: "12 Direkt Uçuş",
        lounge: "CAI VIP Karşılama",
        bilet: "bilet-detay.html?tur=kahire",
        biletYazi: "Kahire Seferlerini İncele →",
        sube: "sube-tanitim.html#kahire"
      }
    };

    const dugumler = Array.from(rotaSahnesi.querySelectorAll(".ft-sehir-dugum"));
    const sekmeler = Array.from(rotaSahnesi.querySelectorAll(".ft-rota-sekme"));
    const yaylar = Array.from(rotaSahnesi.querySelectorAll(".ft-rota-yay"));
    const elKod = document.getElementById("ftTelKod");
    const elAd = document.getElementById("ftTelAd");
    const elSaat = document.getElementById("ftTelSaat");
    const elOzet = document.getElementById("ftTelOzet");
    const elUcak = document.getElementById("ftTelUcak");
    const elSure = document.getElementById("ftTelSure");
    const elFrekans = document.getElementById("ftTelFrekans");
    const elLounge = document.getElementById("ftTelLounge");
    const elBilet = document.getElementById("ftTelBiletLink");
    const elSube = document.getElementById("ftTelSubeLink");

    let aktifSehir = "baku";

    function yerelSaatYaz(tz) {
      if (!elSaat) return;
      try {
        elSaat.textContent = new Intl.DateTimeFormat("tr-TR", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
      } catch (e) {
        elSaat.textContent = "14:30";
      }
    }

    function sehirSec(anahtar) {
      const v = sehirVeri[anahtar];
      if (!v) return;
      aktifSehir = anahtar;

      dugumler.forEach(function (d) {
        d.classList.toggle("aktif", d.getAttribute("data-sehir") === anahtar);
      });
      sekmeler.forEach(function (s) {
        s.classList.toggle("aktif", s.getAttribute("data-sehir") === anahtar);
      });
      yaylar.forEach(function (y) {
        const list = (y.getAttribute("data-sehirler") || "").split(" ");
        y.classList.toggle("vurgulu", list.indexOf(anahtar) !== -1);
      });

      if (elKod) elKod.textContent = v.kod;
      if (elAd) elAd.textContent = v.ad;
      if (elOzet) elOzet.textContent = v.ozet;
      if (elUcak) elUcak.textContent = v.ucak;
      if (elSure) elSure.textContent = v.sure;
      if (elFrekans) elFrekans.textContent = v.frekans;
      if (elLounge) elLounge.textContent = v.lounge;
      if (elBilet) { elBilet.href = v.bilet; elBilet.textContent = v.biletYazi; }
      if (elSube) elSube.href = v.sube;
      yerelSaatYaz(v.tz);
    }

    dugumler.forEach(function (d) {
      const key = d.getAttribute("data-sehir");
      d.addEventListener("click", function () { sehirSec(key); });
      d.addEventListener("mouseenter", function () { sehirSec(key); });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sehirSec(key); }
      });
    });

    sekmeler.forEach(function (s) {
      s.addEventListener("click", function () { sehirSec(this.getAttribute("data-sehir")); });
    });

    sehirSec("baku");
    setInterval(function () {
      if (sehirVeri[aktifSehir]) yerelSaatYaz(sehirVeri[aktifSehir].tz);
    }, 1000);
  }

  // =========================================================================
  // 33. 3D KART EĞİMİ + ALTIN SPOT IŞIĞI, MANYETİK İMLEÇ, CANLI SAYAÇ & KIVILCIM
  // =========================================================================
  const inceFare = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // A. Canlı Yükselen İstatistik Sayaçları (0 -> Hedef)
  const sayaclar = document.querySelectorAll(".sayac-sayi, [data-sayac]");
  if (sayaclar.length && "IntersectionObserver" in window && !azaltilmisHareket) {
    const sayacGoz = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        sayacGoz.unobserve(el);
        const ham = el.textContent.trim();
        // Bitişte Türkçe kaynak yazılır; çeviri motoru onu etkin dile çevirir (dil sonradan değişse de geri alınabilir kalır)
        const tekDugum = el.childNodes.length === 1 && el.firstChild.nodeType === 3 ? el.firstChild : null;
        const kaynak = tekDugum && tekDugum._ftOrigTr !== undefined ? tekDugum._ftOrigTr : ham;
        const m = ham.match(/^([^\d]*)(\d+(?:[.,]\d+)?)(.*)$/);
        if (!m) return;
        const onek = m[1] || "";
        const hedef = parseFloat(m[2].replace(",", "."));
        const sonek = m[3] || "";
        const ondalik = m[2].includes(".") || m[2].includes(",") ? 1 : 0;
        const sure = 1350;
        const bas = performance.now();

        function sayAdim(simdi) {
          const oran = Math.min(1, (simdi - bas) / sure);
          const eased = 1 - Math.pow(1 - oran, 3);
          const deger = hedef * eased;
          el.textContent = onek + (ondalik ? deger.toFixed(1) : Math.round(deger)) + sonek;
          if (oran < 1) {
            requestAnimationFrame(sayAdim);
          } else {
            el.textContent = kaynak;
          }
        }
        requestAnimationFrame(sayAdim);
      });
    }, { threshold: 0.35 });

    sayaclar.forEach(function (s) { sayacGoz.observe(s); });
  }

  // B. 3D Perspektif Kart Eğimi + Fare Takip Eden Altın Spot Işığı (Masaüstü · Genişletilmiş Kapsam)
  if (inceFare && !azaltilmisHareket) {
    const tiltKartlar = document.querySelectorAll(".tur-karti, .filo-karti, .ayricalik-karti, .kesif-vitrin-kart, .yorum-karti, .kurumsal-vitrin-kart, .sayac-karti, .sigorta-paket-kart, .blog-karti, .sube-vitrin-kart, .personel-karti, .kabin-hizmet-kart, .ilan-karti, .referans-logo-kart, .sehir-yer-karti");
    tiltKartlar.forEach(function (kart) {
      kart.classList.add("ft-tilt-kart");
      let tiltRaf = null;
      kart.addEventListener("mousemove", function (e) {
        if (document.body.classList.contains("ft-sakin-mod") || tiltRaf) return;
        const cx = e.clientX;
        const cy = e.clientY;
        tiltRaf = requestAnimationFrame(function () {
          tiltRaf = null;
          const r = kart.getBoundingClientRect();
          const px = (cx - r.left) / r.width;
          const py = (cy - r.top) / r.height;
          const rx = (0.5 - py) * 7.5;
          const ry = (px - 0.5) * 7.5;
          kart.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          kart.style.setProperty("--my", (py * 100).toFixed(1) + "%");
          kart.classList.add("ft-tilt-aktif");
          kart.style.transform = "perspective(950px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translate3d(0, -5px, 0)";
        });
      }, { passive: true });

      kart.addEventListener("mouseleave", function () {
        kart.classList.remove("ft-tilt-aktif");
        kart.style.transform = "";
      }, { passive: true });
    });

    // C. Soft Manyetik Altın İmleç Halkası
    const halka = document.createElement("div");
    halka.className = "ft-imlec-halka";
    halka.setAttribute("aria-hidden", "true");
    document.body.appendChild(halka);

    let hedefX = -100;
    let hedefY = -100;
    let mevcutX = -100;
    let mevcutY = -100;
    let imlecAktif = false;

    function imlecDongu() {
      mevcutX += (hedefX - mevcutX) * 0.18;
      mevcutY += (hedefY - mevcutY) * 0.18;
      halka.style.transform = "translate3d(" + mevcutX.toFixed(1) + "px, " + mevcutY.toFixed(1) + "px, 0)";
      if (imlecAktif) requestAnimationFrame(imlecDongu);
    }

    window.addEventListener("mousemove", function (e) {
      hedefX = e.clientX;
      hedefY = e.clientY;
      if (!imlecAktif) {
        mevcutX = hedefX;
        mevcutY = hedefY;
        imlecAktif = true;
        halka.classList.add("gorunur");
        requestAnimationFrame(imlecDongu);
      }
      const hedef = e.target && e.target.closest("a, button, input, select, .ft-sehir-dugum, .bd-koltuk");
      halka.classList.toggle("etkilesim", Boolean(hedef));
    }, { passive: true });

    window.addEventListener("mousedown", function () { halka.classList.add("basili"); }, { passive: true });
    window.addEventListener("mouseup", function () { halka.classList.remove("basili"); }, { passive: true });
    document.addEventListener("mouseleave", function () {
      imlecAktif = false;
      halka.classList.remove("gorunur");
    });

    // D. Manyetik CTA Buton Çekimi (Yumuşak 4-6px Yaylanma)
    const manyetikler = document.querySelectorAll(".ozel-buton, .vitrin-sube-link, .navigasyon-buton");
    manyetikler.forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 9;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 7;
        btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
      }, { passive: true });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      }, { passive: true });
    });
  }

  // E. Altın Tıklama Dalgası (Ripple) & Kutlama Kıvılcımı (Micro-Sparkle)
  function altinKivilcimSac(x, y) {
    if (azaltilmisHareket) return;
    const adet = 14;
    for (let i = 0; i < adet; i++) {
      const p = document.createElement("span");
      p.className = "ft-kivilcim";
      p.style.left = x + "px";
      p.style.top = y + "px";
      document.body.appendChild(p);
      const aci = (Math.PI * 2 * i) / adet + (Math.random() - 0.5) * 0.35;
      const mesafe = 38 + Math.random() * 54;
      const tx = Math.cos(aci) * mesafe;
      const ty = Math.sin(aci) * mesafe - 18;
      requestAnimationFrame(function () {
        p.style.transform = "translate3d(" + tx.toFixed(1) + "px, " + ty.toFixed(1) + "px, 0) scale(0.15)";
        p.style.opacity = "0";
      });
      setTimeout(function () { p.remove(); }, 760);
    }
  }

  document.addEventListener("click", function (e) {
    const btn = e.target && e.target.closest(".ozel-buton");
    if (btn && !azaltilmisHareket) {
      const r = btn.getBoundingClientRect();
      const cap = Math.max(r.width, r.height) * 0.7;
      const dalga = document.createElement("span");
      dalga.className = "ft-ripple";
      dalga.style.width = cap + "px";
      dalga.style.height = cap + "px";
      dalga.style.left = (e.clientX - r.left - cap / 2) + "px";
      dalga.style.top = (e.clientY - r.top - cap / 2) + "px";
      btn.appendChild(dalga);
      setTimeout(function () { dalga.remove(); }, 650);
    }

    const kutlamaTetik = e.target && e.target.closest("#kampanyaKuponKopyala, #sepetKuponUygula, #kuponUygulaButon");
    if (kutlamaTetik) {
      altinKivilcimSac(e.clientX, e.clientY);
    }
  });

  window.ftAltinKivilcimSac = altinKivilcimSac;

  // =========================================================================
  // 34. ALTIN UÇUŞ İZİ & ŞOK HALKASI TUVALİ, PARABOLİK SEPET, VIEW TRANSITIONS,
  //     CTRL+K KOMUT PALETİ & CANLI HAREKETLİLİK BİLDİRİMİ (21 SAYFA GENELİ)
  // =========================================================================

  // 34A. Parabolik Uçan Sepet Animasyonu (Global Yardımcı)
  window.ftSepeteUcur = function (kaynakEl, simge) {
    const sepetLink = document.querySelector(".navigasyon-sepet-link");
    if (!kaynakEl || !sepetLink || document.body.classList.contains("ft-sakin-mod")) {
      if (sepetLink) {
        sepetLink.classList.remove("ft-sepet-zipla");
        void sepetLink.offsetWidth;
        sepetLink.classList.add("ft-sepet-zipla");
      }
      return;
    }
    const bas = kaynakEl.getBoundingClientRect();
    const son = sepetLink.getBoundingClientRect();
    const x0 = bas.left + bas.width / 2;
    const y0 = bas.top + bas.height / 2;
    const x2 = son.left + son.width / 2;
    const y2 = son.top + son.height / 2;
    const x1 = (x0 + x2) / 2;
    const y1 = Math.min(y0, y2) - 115;

    const kure = document.createElement("span");
    kure.className = "ft-ucan-sepet-kure";
    kure.textContent = simge || "✈";
    document.body.appendChild(kure);

    const sure = 640;
    const basZaman = performance.now();
    function ucurAdim(simdi) {
      const t = Math.min(1, (simdi - basZaman) / sure);
      const e = 1 - Math.pow(1 - t, 3);
      const u = 1 - e;
      const x = u * u * x0 + 2 * u * e * x1 + e * e * x2;
      const y = u * u * y0 + 2 * u * e * y1 + e * e * y2;
      const sc = 1 - 0.52 * e;
      kure.style.transform = "translate3d(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px, 0) scale(" + sc.toFixed(3) + ") rotate(" + (e * 340).toFixed(0) + "deg)";
      kure.style.opacity = String(1 - Math.max(0, (t - 0.78) / 0.22));
      if (t < 1) {
        requestAnimationFrame(ucurAdim);
      } else {
        kure.remove();
        sepetLink.classList.remove("ft-sepet-zipla");
        void sepetLink.offsetWidth;
        sepetLink.classList.add("ft-sepet-zipla");
        altinKivilcimSac(x2, y2);
      }
    }
    requestAnimationFrame(ucurAdim);
  };

  // 34B. View Transitions Kart Kimlikleri (turlar.html & blog.html)
  document.querySelectorAll(".tur-karti").forEach(function (k, idx) {
    k.classList.add("ft-vt-kart");
    k.style.viewTransitionName = "ft-tur-" + (idx + 1);
  });
  document.querySelectorAll(".blog-karti").forEach(function (k, idx) {
    k.classList.add("ft-vt-kart");
    k.style.viewTransitionName = "ft-blog-" + (idx + 1);
  });

  // 34C. Altın İmleç Uçuş İzi (Contrail) & Tıklama Şok Halkası Tuvali (Boşta 0% CPU)
  if (inceFare) {
    const izTuval = document.createElement("canvas");
    izTuval.id = "ftUcusIziTuval";
    izTuval.className = "ft-ucus-izi-tuval";
    izTuval.setAttribute("aria-hidden", "true");
    document.body.appendChild(izTuval);

    const ictx = izTuval.getContext("2d");
    if (ictx) {
      let tw = window.innerWidth;
      let th = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const izParcalar = [];
      const halkalar = [];
      let izCalisiyor = false;
      let sonX = -999;
      let sonY = -999;

      function izBoyutla() {
        tw = window.innerWidth;
        th = window.innerHeight;
        izTuval.width = Math.round(tw * dpr);
        izTuval.height = Math.round(th * dpr);
        ictx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      izBoyutla();
      window.addEventListener("resize", izBoyutla, { passive: true });

      function izDongusu() {
        ictx.clearRect(0, 0, tw, th);
        if (document.body.classList.contains("ft-sakin-mod") || document.body.classList.contains("sinema-acik") || document.body.classList.contains("preloader-aktif")) {
          izParcalar.length = 0;
          halkalar.length = 0;
          izCalisiyor = false;
          return;
        }

        // Uçuş izi parçacıkları
        for (let i = izParcalar.length - 1; i >= 0; i--) {
          const p = izParcalar[i];
          p.x += p.vx;
          p.y += p.vy;
          p.omur -= 0.032;
          if (p.omur <= 0) {
            izParcalar.splice(i, 1);
            continue;
          }
          ictx.fillStyle = "rgba(253, 230, 138, " + (p.omur * 0.65).toFixed(3) + ")";
          ictx.beginPath();
          ictx.arc(p.x, p.y, p.r * p.omur, 0, Math.PI * 2);
          ictx.fill();
        }

        // Tıklama şok halkaları
        for (let j = halkalar.length - 1; j >= 0; j--) {
          const h = halkalar[j];
          h.r += 2.6;
          h.a -= 0.036;
          if (h.a <= 0) {
            halkalar.splice(j, 1);
            continue;
          }
          ictx.strokeStyle = "rgba(212, 175, 55, " + h.a.toFixed(3) + ")";
          ictx.lineWidth = 1.6;
          ictx.beginPath();
          ictx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
          ictx.stroke();
        }

        if (izParcalar.length > 0 || halkalar.length > 0) {
          requestAnimationFrame(izDongusu);
        } else {
          izCalisiyor = false;
        }
      }

      function izTetikle() {
        if (!izCalisiyor) {
          izCalisiyor = true;
          requestAnimationFrame(izDongusu);
        }
      }

      window.addEventListener("mousemove", function (e) {
        if (document.body.classList.contains("ft-sakin-mod") || document.body.classList.contains("sinema-acik") || document.body.classList.contains("preloader-aktif")) return;
        const dx = e.clientX - sonX;
        const dy = e.clientY - sonY;
        if (dx * dx + dy * dy < 38) return;
        sonX = e.clientX;
        sonY = e.clientY;
        if (izParcalar.length < 48) {
          izParcalar.push({
            x: e.clientX + (Math.random() - 0.5) * 4,
            y: e.clientY + (Math.random() - 0.5) * 4,
            vx: -dx * 0.035 + (Math.random() - 0.5) * 0.45,
            vy: -dy * 0.035 - 0.25 + (Math.random() - 0.5) * 0.45,
            r: 1.6 + Math.random() * 1.9,
            omur: 1
          });
        }
        izTetikle();
      }, { passive: true });

      window.addEventListener("pointerdown", function (e) {
        if (document.body.classList.contains("ft-sakin-mod") || document.body.classList.contains("sinema-acik") || document.body.classList.contains("preloader-aktif")) return;
        halkalar.push({ x: e.clientX, y: e.clientY, r: 6, a: 0.72 });
        for (let k = 0; k < 6; k++) {
          const aci = (Math.PI * 2 * k) / 6 + Math.random() * 0.4;
          izParcalar.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(aci) * (1.2 + Math.random() * 1.5),
            vy: Math.sin(aci) * (1.2 + Math.random() * 1.5),
            r: 2.3,
            omur: 1
          });
        }
        izTetikle();
      }, { passive: true });
    }
  }

  // 34D. Klavye Hızlı Komut Paleti (Ctrl+K veya / · Tüm 21 Sayfada)
  const komutVeri = [
    { ad: "Anasayfa & Canlı 4 Başkent Sahnesi", alt: "Vitrin, PNR, Split-Flap pano ve Seyahat Stüdyosu", etiket: "Sayfa", ikon: "🏛️", url: "index.html" },
    { ad: "Tüm Turlar & Destinasyonlar", alt: "Bakü, Dubai, Riyad ve Kahire seçkin paketleri", etiket: "Keşfet", ikon: "🌟", url: "turlar.html" },
    { ad: "Bilet Al & Kabin Koltuk Seçimi", alt: "Tarifeli seferler, Business koltuk ve kupon", etiket: "Rezervasyon", ikon: "✈️", url: "bilet-detay.html" },
    { ad: "Tur Detayı: Program, Otel & Rezervasyon", alt: "Gün gün program, vize bilgisi ve canlı fiyat hesaplama", etiket: "Tur", ikon: "🧭", url: "tur-detay.html?tur=dubai" },
    { ad: "3D Kredi Kartlı Sepet & Ödeme", alt: "Canlı taksit, IBAN ve FERHAT2026 indirimi", etiket: "Ödeme", ikon: "🛒", url: "sepet.html" },
    { ad: "Hava & Kara Filomuz (3 Uçak · 80 Araç)", alt: "A320neo Gökbörü, B737 Nil Şahini, E195-E2 & Travego", etiket: "Filo", ikon: "🚌", url: "filomuz.html" },
    { ad: "Canlı Radar & Karşılıklı Hatlar", alt: "4 başkent arası sefer saatleri ve şube haritaları", etiket: "Radar", ikon: "🗺️", url: "subeler-rotalar.html" },
    { ad: "4 Başkent Şehir Rehberi", alt: "Bakü, Dubai, Riyad ve Kahire gezi ve iklim rehberi", etiket: "Rehber", ikon: "🏙️", url: "sehirler.html" },
    { ad: "Şube Tanıtımları & VIP CIP Lounge", alt: "4 merkez ofis, müdür profilleri ve bekleme salonları", etiket: "VIP", ikon: "🏢", url: "sube-tanitim.html" },
    { ad: "Personel Kadrosu & Kabin Hizmetleri", alt: "Kaptan pilotlar ve gurme ikram standartları", etiket: "Hizmet", ikon: "👨‍✈️", url: "ekibimiz-kabin.html" },
    { ad: "Seyahat Sigortası & Prim Hesaplayıcı", alt: "50.000€ sağlık ve bagaj teminatı", etiket: "Güvence", ikon: "🛡️", url: "seyahat-sigortasi.html" },
    { ad: "Seyahat Blogu & Editör Günlükleri", alt: "Vize ipuçları, gastronomi ve çöl safarisi notları", etiket: "Blog", ikon: "📰", url: "blog.html" },
    { ad: "Yolcu Memnuniyet Anketi (%5 Ödül)", alt: "ANKET5 indirim kodu ve 4.9/5 memnuniyet karnesi", etiket: "Ödül", ikon: "📊", url: "anket.html" },
    { ad: "Sıkça Sorulan Sorular (SSS)", alt: "Bagaj hakları, vize, ödeme ve iptal kuralları", etiket: "Destek", ikon: "❓", url: "sss.html" },
    { ad: "İletişim & 7/24 Çağrı Merkezi", alt: "Tüm başkent şubeleri ve sosyal medya kanalları", etiket: "İletişim", ikon: "📞", url: "iletisim.html" },
    { ad: "Hakkımızda & Kurumsal Referanslar", alt: "Tarihçemiz, ödüller ve uluslararası sertifikalar", etiket: "Kurumsal", ikon: "🏆", url: "hakkimizda.html" },
    { ad: "Kariyer & Online CV Başvurusu", alt: "Açık havacılık ve turizm pozisyonları", etiket: "Kariyer", ikon: "💼", url: "kariyer.html" },
    { ad: "KVKK & Çerez Tercih Yönetimi", alt: "6698 sayılı kanun aydınlatma ve gizlilik portalı", etiket: "Yasal", ikon: "📜", url: "kvkk.html" },
    { ad: "Yolcu Profilim & Dijital QR Biniş Kartı", alt: "14.500 Ferhat Miles puanı ve geçmiş seferler", etiket: "Üyelik", ikon: "👤", url: "profil.html" },
    { ad: "PNR & Online Check-In Sorgula", alt: "Örnek kodlar: FT2026BK · FT2026DX", etiket: "Hızlı İşlem", ikon: "🎫", url: "index.html#aramaBolumu" },
    { ad: "3D Biniş Kartı & Rota Sihirbazı Stüdyosu", alt: "Kendi rotanı kur veya PNG biniş kartı indir", etiket: "Stüdyo", ikon: "🧭", url: "index.html#ftSeyahatStudyosu" }
  ];

  const komutKatman = document.createElement("div");
  komutKatman.id = "ftKomutPalet";
  komutKatman.className = "ft-komut-katman";
  komutKatman.setAttribute("role", "dialog");
  komutKatman.setAttribute("aria-modal", "true");
  komutKatman.setAttribute("aria-label", "Hızlı Komut ve Gezinme Paleti");
  komutKatman.innerHTML =
    '<div class="ft-komut-kutu">' +
      '<div class="ft-komut-ust">' +
        '<span aria-hidden="true" style="font-size:1.1rem;">✦</span>' +
        '<input type="text" class="ft-komut-girdi" id="ftKomutGirdi" placeholder="Sayfa, başkent, PNR, filo veya araç ara..." autocomplete="off">' +
        '<button type="button" class="ft-komut-kapat" id="ftKomutKapat">ESC</button>' +
      '</div>' +
      '<div class="ft-komut-liste" id="ftKomutListe"></div>' +
      '<div class="ft-komut-altbar">' +
        '<span><kbd>↑</kbd> <kbd>↓</kbd> Gezin &nbsp; <kbd>Enter</kbd> Git &nbsp; <kbd>Esc</kbd> Kapat</span>' +
        '<span>Ferhat Turizm Hızlı Erişim · <kbd>Ctrl</kbd>+<kbd>K</kbd></span>' +
      '</div>' +
    '</div>';
  document.body.appendChild(komutKatman);

  const komutGirdi = document.getElementById("ftKomutGirdi");
  const komutListe = document.getElementById("ftKomutListe");
  const komutKapatBtn = document.getElementById("ftKomutKapat");
  let komutSecili = 0;
  let komutEslesen = komutVeri.slice();

  function komutListele(q) {
    komutEslesen = ftAkilliAra(q).slice(0, 12);
    komutSecili = 0;
    if (!komutListe) return;
    if (komutEslesen.length === 0) {
      komutListe.innerHTML = '<div class="text-center py-4 text-white-50 small">Eşleşen sonuç bulunamadı. Bakü, Dubai, FT-101, Vize veya FERHAT2026 yazmayı deneyin.</div>';
      return;
    }
    komutListe.innerHTML = komutEslesen.map(function (k, idx) {
      const ikonSvg = typeof window.ftIkon === "function" ? window.ftIkon(k.ikon || "parilti", 16) : "";
      const etiket = k.fiyatUsd && typeof window.ftParaBicimle === "function"
        ? window.ftParaBicimle(k.fiyatUsd, false)
        : k.etiket;
      return '<button type="button" class="ft-komut-oge' + (idx === 0 ? ' aktif' : '') + '" data-idx="' + idx + '">' +
        '<span class="ft-komut-sol"><span class="ft-komut-ikon">' + ikonSvg + '</span><span><span class="ft-komut-baslik">' + ftVurgula(k.baslik, q) + '</span><span class="ft-komut-alt">' + (k.alt || "") + '</span></span></span>' +
        '<span class="ft-komut-etiket">' + etiket + '</span>' +
      '</button>';
    }).join("");

    komutListe.querySelectorAll(".ft-komut-oge").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = parseInt(this.getAttribute("data-idx") || "0", 10);
        if (komutEslesen[i]) {
          ftSonAramaEkle(q);
          window.location.href = komutEslesen[i].url;
        }
      });
    });
  }

  function komutPaletAc() {
    komutKatman.classList.add("acik");
    if (komutGirdi) {
      komutGirdi.value = "";
      komutListele("");
      setTimeout(function () { komutGirdi.focus(); }, 40);
    }
  }
  function komutPaletKapat() {
    komutKatman.classList.remove("acik");
  }
  window.ftKomutPaletAc = komutPaletAc;
  // Sayfa içindeki her [data-komut-paleti] tetikleyicisi paleti açar (ör. 404 sayfası)
  document.querySelectorAll("[data-komut-paleti]").forEach(function (b) { b.addEventListener("click", komutPaletAc); });

  if (komutKapatBtn) komutKapatBtn.addEventListener("click", komutPaletKapat);
  komutKatman.addEventListener("click", function (e) {
    if (e.target === komutKatman) komutPaletKapat();
  });
  if (komutGirdi) {
    komutGirdi.addEventListener("input", function () { komutListele(this.value); });
    komutGirdi.addEventListener("keydown", function (e) {
      const butonlar = komutListe ? Array.from(komutListe.querySelectorAll(".ft-komut-oge")) : [];
      if (e.key === "ArrowDown" && butonlar.length) {
        e.preventDefault();
        komutSecili = (komutSecili + 1) % butonlar.length;
      } else if (e.key === "ArrowUp" && butonlar.length) {
        e.preventDefault();
        komutSecili = (komutSecili - 1 + butonlar.length) % butonlar.length;
      } else if (e.key === "Enter" && komutEslesen[komutSecili]) {
        e.preventDefault();
        window.location.href = komutEslesen[komutSecili].url;
        return;
      } else if (e.key === "Escape") {
        e.preventDefault();
        komutPaletKapat();
        return;
      } else {
        return;
      }
      butonlar.forEach(function (b, i) { b.classList.toggle("aktif", i === komutSecili); });
      if (butonlar[komutSecili]) butonlar[komutSecili].scrollIntoView({ block: "nearest" });
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (komutKatman.classList.contains("acik")) komutPaletKapat();
      else komutPaletAc();
    } else if (e.key === "Escape" && komutKatman.classList.contains("acik")) {
      komutPaletKapat();
    }
  });

  // 34E. Soft Huzur Kuralı: Rahatsız eden otomatik sosyal kanıt pop-up bildirimleri kaldırıldı.

  // =========================================================================
  // 35. GLOBAL 6 PARA BİRİMİ DÖNÜŞTÜRÜCÜ, FAVORİLER ÇEKMECESİ, 3'LÜ KARŞILAŞTIRMA
  //     VE DİNAMİK LOCALSTORAGE SEPET SENKRONİZASYONU (19 ANA SAYFADA)
  // =========================================================================
  const KURLAR = {
    USD: { kod: "USD", simge: "$", oran: 1, once: true },
    TRY: { kod: "TRY", simge: "₺", oran: 38.5, once: true },
    EUR: { kod: "EUR", simge: "€", oran: 0.92, once: true },
    AZN: { kod: "AZN", simge: "₼", oran: 1.70, once: true },
    AED: { kod: "AED", simge: "AED", oran: 3.67, once: false },
    SAR: { kod: "SAR", simge: "SAR", oran: 3.75, once: false }
  };

  let aktifKurKod = "USD";
  try {
    const kayitliKur = localStorage.getItem("ft_aktif_kur");
    if (kayitliKur && KURLAR[kayitliKur]) aktifKurKod = kayitliKur;
  } catch (e) {}

  // Sayılar seçili dilin yazımıyla biçimlenir (TR/AZ "1.200,50" · EN/AR "1,200.50"); biçimleyiciler önbelleklenir
  const SAYI_YERELI = { tr: "tr-TR", en: "en-US", az: "az-Latn-AZ", ar: "en-US" };
  const sayiBicimleyiciler = {};
  function paraBicimle(usdDeger, ondalikli) {
    const kur = KURLAR[aktifKurKod] || KURLAR.USD;
    const tutar = (Number(usdDeger) || 0) * kur.oran;
    const yerel = SAYI_YERELI[typeof window.ftAktifDil === "function" ? window.ftAktifDil() : "tr"] || "tr-TR";
    const anahtar = yerel + (ondalikli ? "2" : "0");
    const bicim = sayiBicimleyiciler[anahtar] || (sayiBicimleyiciler[anahtar] = new Intl.NumberFormat(yerel, { minimumFractionDigits: ondalikli ? 2 : 0, maximumFractionDigits: ondalikli ? 2 : 0 }));
    const sayiMetin = bicim.format(ondalikli ? tutar : Math.round(tutar));
    return kur.once ? (kur.simge + sayiMetin) : (sayiMetin + " " + kur.simge);
  }
  window.ftParaBicimle = paraBicimle;
  window.ftAktifKurAl = function () { return KURLAR[aktifKurKod] || KURLAR.USD; };

  function fiyatlariYaz() {
    document.querySelectorAll(".tur-fiyat-deger, .sigorta-fiyat, [data-usd]").forEach(function (el) {
      if (el.children.length > 0) return;
      let baz = el.getAttribute("data-usd");
      if (!baz) {
        const m = el.textContent.replace(",", ".").match(/(\d+(?:\.\d+)?)/);
        if (m) {
          baz = m[1];
          el.setAttribute("data-usd", baz);
        }
      }
      if (baz) el.textContent = paraBicimle(parseFloat(baz), false);
    });

    const turFiyatGoster = document.getElementById("turFiyatGosterge");
    const turSurgu = document.getElementById("turFiyatSurgu");
    if (turFiyatGoster && turSurgu) {
      turFiyatGoster.textContent = paraBicimle(parseFloat(turSurgu.value || "800"), false);
    }

    document.querySelectorAll(".nav-kur-aktif").forEach(function (el) {
      el.textContent = (KURLAR[aktifKurKod] || KURLAR.USD).simge;
    });
    document.querySelectorAll(".nav-kur-secenek").forEach(function (b) {
      b.classList.toggle("aktif", b.getAttribute("data-kur") === aktifKurKod);
    });
  }

  function tumFiyatlariGuncelle() {
    fiyatlariYaz();
    window.dispatchEvent(new CustomEvent("ft:kurDegisti", { detail: aktifKurKod }));
  }
  // Dil değişince sayı yazımı da değişir: tüm fiyatlar ve fiyat çizen bileşenler yeniden yazılır
  window.addEventListener("ft:dilDegisti", tumFiyatlariGuncelle);
  window.ftTumFiyatlariGuncelle = tumFiyatlariGuncelle;

  function miniToastGoster(mesaj) {
    let t = document.getElementById("ftGlobalToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "ftGlobalToast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      t.setAttribute("aria-atomic", "true");
      t.style.cssText = "position:fixed;top:98px;right:20px;z-index:2120;background:rgba(11,34,56,0.96);color:#fff;border:1px solid rgba(212,175,55,0.55);border-radius:12px;padding:10px 16px;font-size:var(--fs-xs);font-weight:600;box-shadow:0 12px 30px rgba(0,0,0,0.35);transition:opacity 0.25s ease,transform 0.25s ease;opacity:0;transform:translateY(-8px);pointer-events:none;";
      document.body.appendChild(t);
    }
    t.textContent = mesaj;
    t.style.opacity = "1";
    t.style.transform = "translateY(0)";
    clearTimeout(t._zaman);
    t._zaman = setTimeout(function () {
      t.style.opacity = "0";
      t.style.transform = "translateY(-8px)";
    }, 2600);
  }
  window.ftMiniToast = miniToastGoster;

  // 35A. 19 Ana Sayfanın Navbar Dil Menüsüne 6 Canlı Para Birimi Seçicisi Enjekte Et
  document.querySelectorAll(".nav-dil-tetikleyici").forEach(function (tetik) {
    if (!tetik.querySelector(".nav-kur-aktif")) {
      const ayir = document.createElement("span");
      ayir.className = "nav-kur-ayirici";
      ayir.textContent = "·";
      const kurEl = document.createElement("span");
      kurEl.className = "nav-kur-aktif";
      kurEl.textContent = (KURLAR[aktifKurKod] || KURLAR.USD).simge;
      tetik.appendChild(ayir);
      tetik.appendChild(kurEl);
    }
  });

  document.querySelectorAll(".nav-dil-menu").forEach(function (menu) {
    if (!menu.querySelector(".nav-kur-bolum")) {
      const li = document.createElement("li");
      li.className = "nav-kur-bolum";
      li.innerHTML =
        '<div class="nav-kur-baslik">💱 Para Birimi (Canlı Kur)</div>' +
        '<div class="nav-kur-izgara">' +
          Object.keys(KURLAR).map(function (k) {
            const c = KURLAR[k];
            return '<button type="button" class="nav-kur-secenek' + (k === aktifKurKod ? ' aktif' : '') + '" data-kur="' + k + '"><span>' + c.simge + '</span>' + k + '</button>';
          }).join("") +
        '</div>';
      menu.appendChild(li);

      li.querySelectorAll(".nav-kur-secenek").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          aktifKurKod = this.getAttribute("data-kur") || "USD";
          try { localStorage.setItem("ft_aktif_kur", aktifKurKod); } catch (err) {}
          tumFiyatlariGuncelle();
          const kurMesaj = {
            tr: "💱 Tüm fiyatlar {k} ({s}) cinsinden güncellendi",
            en: "💱 All prices updated to {k} ({s})",
            az: "💱 Bütün qiymətlər {k} ({s}) ilə yeniləndi",
            ar: "💱 تم تحديث جميع الأسعار إلى {k} ({s})"
          }[typeof window.ftAktifDil === "function" ? window.ftAktifDil() : "tr"] || "";
          miniToastGoster(kurMesaj.replace("{k}", aktifKurKod).replace("{s}", KURLAR[aktifKurKod].simge));
        });
      });
    }
  });

  // 35B. Dinamik Favoriler, Karşılaştırma, Son Gezilenler ve Sepet Veri Yardımcıları
  function lsOku(anahtar, varsayilan) {
    try {
      const v = localStorage.getItem(anahtar);
      return v ? JSON.parse(v) : varsayilan;
    } catch (e) {
      return varsayilan;
    }
  }
  function lsYaz(anahtar, deger) {
    try { localStorage.setItem(anahtar, JSON.stringify(deger)); } catch (e) {}
  }

  let favoriler = lsOku("ft_favori_turlar", []);
  let kiyasListesi = lsOku("ft_kiyas_turlar", []);
  let dinamikSepet = lsOku("ft_dinamik_sepet", []);

  // Son gezilen sayfaları kaydet (max 6)
  (function gecmisKaydet() {
    const dosya = (window.location.pathname.split("/").pop() || "index.html");
    if (dosya === "giris.html" || dosya === "kayit.html") return;
    const baslik = (document.title || dosya).split("—")[0].split("|")[0].trim();
    let gecmis = lsOku("ft_son_gezilenler", []);
    gecmis = gecmis.filter(function (g) { return g.url !== dosya; });
    gecmis.unshift({ url: dosya, ad: baslik });
    lsYaz("ft_son_gezilenler", gecmis.slice(0, 6));
  })();

  function navbarSepetSayaciGuncelle() {
    dinamikSepet = lsOku("ft_dinamik_sepet", []);
    const ekstraAdet = dinamikSepet.reduce(function (t, item) { return t + (Number(item.adet) || 1); }, 0);
    const toplamAdet = 1 + ekstraAdet;
    document.querySelectorAll(".navigasyon-sepet-link .badge").forEach(function (b) {
      b.textContent = String(toplamAdet);
    });
  }

  function dinamikSepeteEkle(urun, kaynakEl) {
    dinamikSepet = lsOku("ft_dinamik_sepet", []);
    const mevcut = dinamikSepet.find(function (u) { return u.id === urun.id; });
    if (mevcut) {
      mevcut.adet = (Number(mevcut.adet) || 1) + 1;
    } else {
      dinamikSepet.push({
        id: urun.id,
        baslik: urun.baslik,
        bolge: urun.bolge || "Ferhat Turizm",
        img: urun.img || "assets/img/ft-dubai-ozel.webp",
        fiyatUsd: Number(urun.fiyatUsd) || 350,
        sure: urun.sure || "Özel Paket",
        adet: 1
      });
    }
    lsYaz("ft_dinamik_sepet", dinamikSepet);
    navbarSepetSayaciGuncelle();
    if (typeof window.ftSepeteUcur === "function") window.ftSepeteUcur(kaynakEl, "✈");
    miniToastGoster("🛒 “" + urun.baslik + "” sepete eklendi!");
    window.dispatchEvent(new CustomEvent("ft:sepetDegisti"));
  }
  window.ftDinamikSepeteEkle = dinamikSepeteEkle;

  // sepet.html dinamik kalemlerini çiz
  const sepetDinamikAlan = document.getElementById("sepetDinamikKalemler");
  function sepetDinamikCiz() {
    if (!sepetDinamikAlan) return;
    dinamikSepet = lsOku("ft_dinamik_sepet", []);
    if (!dinamikSepet.length) {
      sepetDinamikAlan.innerHTML = "";
      return;
    }
    sepetDinamikAlan.innerHTML = dinamikSepet.map(function (u, idx) {
      const satirUsd = (Number(u.fiyatUsd) || 0) * (Number(u.adet) || 1);
      return '<div class="sepet-dinamik-kalem">' +
        '<div class="sepet-dinamik-sol">' +
          '<img src="' + u.img + '" alt="' + u.baslik + '" decoding="async">' +
          '<div>' +
            '<span class="badge bg-warning text-dark mb-1">🌟 Eklenen Paket</span>' +
            '<h4 class="h6 fw-bold text-primary m-0">' + u.baslik + '</h4>' +
            '<small class="text-muted">' + u.bolge + ' · ' + u.sure + '</small>' +
          '</div>' +
        '</div>' +
        '<div class="d-flex align-items-center gap-3">' +
          '<div class="sepet-adet-kontrol">' +
            '<button type="button" class="ft-dyn-azalt" data-idx="' + idx + '">&minus;</button>' +
            '<span>' + u.adet + '</span>' +
            '<button type="button" class="ft-dyn-artir" data-idx="' + idx + '">+</button>' +
          '</div>' +
          '<strong class="text-primary">' + paraBicimle(satirUsd, false) + '</strong>' +
          '<button type="button" class="btn btn-sm btn-outline-danger ft-dyn-sil" data-idx="' + idx + '" title="Sepetten Çıkar">&times;</button>' +
        '</div>' +
      '</div>';
    }).join("");

    sepetDinamikAlan.querySelectorAll(".ft-dyn-artir").forEach(function (b) {
      b.addEventListener("click", function () {
        const i = parseInt(this.getAttribute("data-idx") || "0", 10);
        if (dinamikSepet[i]) { dinamikSepet[i].adet++; lsYaz("ft_dinamik_sepet", dinamikSepet); sepetDinamikCiz(); navbarSepetSayaciGuncelle(); window.dispatchEvent(new CustomEvent("ft:sepetDegisti")); }
      });
    });
    sepetDinamikAlan.querySelectorAll(".ft-dyn-azalt").forEach(function (b) {
      b.addEventListener("click", function () {
        const i = parseInt(this.getAttribute("data-idx") || "0", 10);
        if (dinamikSepet[i] && dinamikSepet[i].adet > 1) { dinamikSepet[i].adet--; lsYaz("ft_dinamik_sepet", dinamikSepet); sepetDinamikCiz(); navbarSepetSayaciGuncelle(); window.dispatchEvent(new CustomEvent("ft:sepetDegisti")); }
      });
    });
    sepetDinamikAlan.querySelectorAll(".ft-dyn-sil").forEach(function (b) {
      b.addEventListener("click", function () {
        const i = parseInt(this.getAttribute("data-idx") || "0", 10);
        dinamikSepet.splice(i, 1);
        lsYaz("ft_dinamik_sepet", dinamikSepet);
        sepetDinamikCiz();
        navbarSepetSayaciGuncelle();
        window.dispatchEvent(new CustomEvent("ft:sepetDegisti"));
      });
    });
  }
  window.addEventListener("ft:kurDegisti", sepetDinamikCiz);
  window.addEventListener("ft:sepetDegisti", sepetDinamikCiz);
  sepetDinamikCiz();
  navbarSepetSayaciGuncelle();

  // 35C. turlar.html Şehir Filtre Sayacı Otomatik Senkronizasyonu
  if (sehirKutulari && sehirKutulari.length && turKartlari && turKartlari.length) {
    sehirKutulari.forEach(function (chk) {
      const val = (chk.value || "").toLowerCase();
      let say = 0;
      turKartlari.forEach(function (k) {
        if ((k.getAttribute("data-sehir") || "").toLowerCase().includes(val)) say++;
      });
      const li = chk.closest("li");
      const rozet = li ? li.querySelector(".filtre-sayac-rozet") : null;
      if (rozet) rozet.textContent = String(say);
    });
  }

  // 35D. Tüm Tur Kartlarına Favori (♥), Karşılaştır (⚖) ve Hızlı Sepet (+🛒) Ekle
  function turKartVeriCikar(kart, idx) {
    const baslik = kart.querySelector(".tur-baslik") ? kart.querySelector(".tur-baslik").textContent.trim() : ("Seçkin Tur #" + (idx + 1));
    const bolge = kart.querySelector(".tur-bolge") ? kart.querySelector(".tur-bolge").textContent.trim().replace(/\s+/g, " ") : "Ortadoğu";
    const imgEl = kart.querySelector(".tur-gorsel");
    const img = imgEl ? imgEl.getAttribute("src") : "assets/img/ft-dubai-ozel.webp";
    const fiyatEl = kart.querySelector(".tur-fiyat-deger");
    const fiyatHam = kart.getAttribute("data-fiyat") || (fiyatEl ? fiyatEl.textContent.replace(/[^\d]/g, "") : "380");
    const ozellikler = Array.from(kart.querySelectorAll(".tur-ozellik-oge")).map(function (o) { return o.textContent.trim(); });
    const linkEl = kart.querySelector(".tur-alt-satir a");
    const aciklamaEl = kart.querySelector(".tur-aciklama");
    return {
      id: "tur-" + baslik.toLowerCase().replace(/[^a-z0-9ğüşıöç]+/gi, "-").slice(0, 32),
      baslik: baslik,
      bolge: bolge,
      img: img,
      fiyatUsd: parseInt(fiyatHam, 10) || 380,
      sure: ozellikler[0] || "4 Gün / 3 Gece",
      ulasim: ozellikler[1] || "✈️ Özel Uçak",
      puan: ozellikler[2] || "⭐ 4.9 Puan",
      href: linkEl ? linkEl.getAttribute("href") : "bilet-detay.html",
      aciklama: aciklamaEl ? aciklamaEl.textContent.trim() : ""
    };
  }

  function kartDurumlariniYansit() {
    document.querySelectorAll(".tur-mini-ikon-btn[data-tip='favori']").forEach(function (btn) {
      const id = btn.getAttribute("data-tur-id");
      const varMi = favoriler.some(function (f) { return f.id === id; });
      btn.classList.toggle("favori-aktif", varMi);
      btn.textContent = varMi ? "♥" : "♡";
    });
    document.querySelectorAll(".tur-mini-ikon-btn[data-tip='kiyas']").forEach(function (btn) {
      const id = btn.getAttribute("data-tur-id");
      const varMi = kiyasListesi.some(function (k) { return k.id === id; });
      btn.classList.toggle("kiyas-aktif", varMi);
    });
    const favSayac = document.getElementById("ftKitFavSayac");
    const kiyasSayac = document.getElementById("ftKitKiyasSayac");
    const mikroNokta = document.getElementById("ftKitMikroNokta");
    if (favSayac) favSayac.textContent = String(favoriler.length);
    if (kiyasSayac) kiyasSayac.textContent = kiyasListesi.length + "/3";
    if (mikroNokta) mikroNokta.classList.toggle("var", favoriler.length > 0 || kiyasListesi.length > 0);
  }

  document.querySelectorAll(".tur-karti").forEach(function (kart, idx) {
    const veri = turKartVeriCikar(kart, idx);
    // Özellik çiplerinde metni ayrı öğeye al: dar kartta tek satırda "…" ile kısalabilsin
    kart.querySelectorAll(".tur-ozellik-oge").forEach(function (oz) {
      if (oz.querySelector(".tur-oz-metin")) return;
      const metin = Array.from(oz.childNodes).filter(function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      if (!metin.length) return;
      const sar = document.createElement("span");
      sar.className = "tur-oz-metin";
      metin.forEach(function (n) { sar.appendChild(n); });
      oz.appendChild(sar);
      oz.title = sar.textContent.trim();
    });
    const gorselKap = kart.querySelector(".tur-gorsel-kapsayici");
    if (gorselKap && !gorselKap.querySelector(".tur-kart-mini-aksiyon")) {
      const bar = document.createElement("div");
      bar.className = "tur-kart-mini-aksiyon";
      bar.innerHTML =
        '<button type="button" class="tur-mini-ikon-btn" data-tip="favori" data-tur-id="' + veri.id + '" title="Favorilere Ekle / Çıkar" aria-label="Favorilere Ekle">♡</button>' +
        '<button type="button" class="tur-mini-ikon-btn" data-tip="kiyas" data-tur-id="' + veri.id + '" title="Turları Karşılaştır (En fazla 3)" aria-label="Karşılaştırmaya Ekle">⚖</button>';
      gorselKap.appendChild(bar);

      bar.querySelector("[data-tip='favori']").addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        const i = favoriler.findIndex(function (f) { return f.id === veri.id; });
        if (i >= 0) {
          favoriler.splice(i, 1);
          miniToastGoster("♡ Favorilerden çıkarıldı: " + veri.baslik);
        } else {
          favoriler.push(veri);
          altinKivilcimSac(e.clientX, e.clientY);
          miniToastGoster("♥ Favorilere eklendi: " + veri.baslik);
        }
        lsYaz("ft_favori_turlar", favoriler);
        kartDurumlariniYansit();
        favoriCekmeceCiz();
      });

      bar.querySelector("[data-tip='kiyas']").addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        const i = kiyasListesi.findIndex(function (k) { return k.id === veri.id; });
        if (i >= 0) {
          kiyasListesi.splice(i, 1);
          miniToastGoster("⚖ Karşılaştırmadan çıkarıldı");
        } else {
          if (kiyasListesi.length >= 3) {
            miniToastGoster("⚠️ En fazla 3 turu aynı anda karşılaştırabilirsiniz.");
            return;
          }
          kiyasListesi.push(veri);
          altinKivilcimSac(e.clientX, e.clientY);
          miniToastGoster("⚖ Karşılaştırmaya eklendi (" + kiyasListesi.length + "/3)");
        }
        lsYaz("ft_kiyas_turlar", kiyasListesi);
        kartDurumlariniYansit();
        kiyasModalCiz();
      });
    }

    const altSatir = kart.querySelector(".tur-alt-satir");
    const anaLink = altSatir ? altSatir.querySelector("a") : null;
    if (altSatir && anaLink && !altSatir.querySelector(".tur-hizli-sepet-btn")) {
      const grup = document.createElement("div");
      grup.className = "tur-aksiyon-grup";
      const sepetBtn = document.createElement("button");
      sepetBtn.type = "button";
      sepetBtn.className = "tur-hizli-sepet-btn";
      sepetBtn.title = "Hızlı Sepete Ekle";
      sepetBtn.setAttribute("aria-label", veri.baslik + " sepete ekle");
      // Sepet + artı simgesi; eklenince 1.6 sn onay işaretine döner
      const SEPET_SVG = '<svg class="tur-sepet-ikon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.2 10.2a1.6 1.6 0 0 0 1.6 1.3h7.7a1.6 1.6 0 0 0 1.6-1.2L20 8H6.2"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="16.5" cy="19.5" r="1.3"/><path d="M13 9.2v4M11 11.2h4"/></svg>' +
        '<svg class="tur-sepet-tik" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>';
      sepetBtn.innerHTML = SEPET_SVG;
      sepetBtn.addEventListener("click", function () {
        const btn = this;
        dinamikSepeteEkle(veri, btn);
        btn.classList.add("eklendi");
        clearTimeout(btn._tikZaman);
        btn._tikZaman = setTimeout(function () { btn.classList.remove("eklendi"); }, 1600);
      });
      altSatir.replaceChild(grup, anaLink);
      grup.appendChild(sepetBtn);
      grup.appendChild(anaLink);
    }
  });

  // 35E. Yüzen Seyahat Kiti Hapı, Favoriler Çekmecesi & 3'lü Karşılaştırma Modalı (19 Ana Sayfa)
  let favoriCekmeceCiz = function () {};
  let kiyasModalCiz = function () {};

  if (ustBilgi) {
    // 1. Sol Alt 44×44px Katlanır Cam Seyahat Araçları Kapsülü (Sağ Alt Concierge ile Tam Ayna Simetri)
    const kit = document.createElement("div");
    kit.className = "ft-seyahat-kiti";
    kit.id = "ftSeyahatKiti";
    kit.setAttribute("aria-label", "Hızlı Seyahat Araçları");
    kit.setAttribute("role", "region");
    const sakinBaslangic = document.body.classList.contains("ft-sakin-mod");
    kit.innerHTML =
      '<button type="button" class="ft-kit-tetik" id="ftKitTetikBtn" title="Hızlı Seyahat Araçları" aria-label="Hızlı Seyahat Araçlarını Aç/Kapat">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' +
        '<span class="ft-kit-mikro-nokta" id="ftKitMikroNokta"></span>' +
      '</button>' +
      '<div class="ft-kit-cekmece">' +
        '<button type="button" class="ft-kit-btn" id="ftKitFavBtn" title="Favorilerim & Son Gezilenler"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg><span class="ft-kit-etiket">Favori</span><span class="ft-kit-sayac" id="ftKitFavSayac">0</span></button>' +
        '<button type="button" class="ft-kit-btn" id="ftKitKiyasBtn" title="Yan Yana 3\'lü Tur Karşılaştırma"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M4 8l4 8H0l4-8zm16 0l4 8h-8l4-8zM4 8h16"/></svg><span class="ft-kit-etiket">Kıyasla</span><span class="ft-kit-sayac" id="ftKitKiyasSayac">0/3</span></button>' +
        '<button type="button" class="ft-kit-btn" id="ftKitKomutBtn" title="Hızlı Komut Paleti (Ctrl+K)"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span class="ft-kit-etiket">Ctrl+K</span></button>' +
        '<button type="button" class="ft-kit-btn' + (sakinBaslangic ? '' : ' aktif') + '" id="ftKitEfektBtn" title="Kinetik Efekt Modunu Değiştir"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5"/></svg><span class="ft-kit-etiket">' + (sakinBaslangic ? 'Sakin' : 'Canlı') + '</span></button>' +
      '</div>';
    document.body.appendChild(kit);
    const kitTetikBtn = document.getElementById("ftKitTetikBtn");
    if (kitTetikBtn) {
      kitTetikBtn.addEventListener("click", function () {
        kit.classList.toggle("acik");
      });
    }

    // 2. Favoriler & Son Gezilenler Slide-Over Çekmecesi
    const cekmece = document.createElement("div");
    cekmece.id = "ftFavoriCekmece";
    cekmece.className = "ft-cekmece-katman";
    cekmece.setAttribute("role", "dialog");
    cekmece.setAttribute("aria-modal", "true");
    cekmece.setAttribute("aria-label", "Favorilerim ve Son Gezilenler");
    cekmece.innerHTML =
      '<div class="ft-cekmece-panel">' +
        '<div class="ft-cekmece-ust">' +
          '<div><span class="small text-warning fw-bold d-block">FERHAT TURİZM</span><h3 class="h5 text-white fw-bold m-0">♥ Favorilerim &amp; Geçmiş</h3></div>' +
          '<button type="button" class="ft-komut-kapat" id="ftCekmeceKapat">Kapat &times;</button>' +
        '</div>' +
        '<div class="ft-cekmece-govde" id="ftCekmeceGovde"></div>' +
      '</div>';
    document.body.appendChild(cekmece);

    favoriCekmeceCiz = function () {
      const govde = document.getElementById("ftCekmeceGovde");
      if (!govde) return;
      const gecmis = lsOku("ft_son_gezilenler", []);
      let html = '<div class="mb-4"><h4 class="small text-uppercase fw-bold text-warning mb-3" style="letter-spacing:1px;">Kaydettiğiniz Turlar (' + favoriler.length + ')</h4>';
      if (!favoriler.length) {
        html += '<div class="p-3 rounded-3 text-center small text-white-50" style="background:rgba(255,255,255,0.04);border:1px dashed rgba(212,175,55,0.28);">Henüz favori tur eklemediniz. Herhangi bir tur kartındaki <strong>♡</strong> simgesine dokunarak kaydedebilirsiniz.</div>';
      } else {
        html += favoriler.map(function (f, i) {
          return '<div class="ft-favori-satir">' +
            '<img src="' + f.img + '" alt="' + f.baslik + '" decoding="async">' +
            '<div class="flex-grow-1 min-w-0">' +
              '<div class="fw-bold small text-white text-truncate">' + f.baslik + '</div>' +
              '<div class="text-white-50" style="font-size:var(--fs-2xs);">' + f.bolge + ' · <strong class="text-warning">' + paraBicimle(f.fiyatUsd, false) + '</strong></div>' +
              '<div class="d-flex gap-2 mt-2">' +
                '<a href="' + f.href + '" class="btn btn-sm btn-warning text-dark fw-bold py-0 px-2" style="font-size:var(--fs-2xs);height:26px;">İncele</a>' +
                '<button type="button" class="btn btn-sm btn-outline-light py-0 px-2 ft-fav-sepet" data-i="' + i + '" style="font-size:var(--fs-2xs);height:26px;">+ Sepet</button>' +
                '<button type="button" class="btn btn-sm btn-outline-danger py-0 px-2 ft-fav-sil" data-i="' + i + '" style="font-size:var(--fs-2xs);height:26px;">&times;</button>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join("");
      }
      html += '</div>';

      html += '<div><h4 class="small text-uppercase fw-bold text-warning mb-3" style="letter-spacing:1px;">🕒 Son Gezdiğiniz Sayfalar</h4><div class="d-flex flex-wrap gap-2">';
      html += gecmis.map(function (g) {
        return '<a href="' + g.url + '" class="ft-gecmis-cip">↗ ' + g.ad + '</a>';
      }).join("");
      html += '</div></div>';
      govde.innerHTML = html;

      govde.querySelectorAll(".ft-fav-sil").forEach(function (b) {
        b.addEventListener("click", function () {
          favoriler.splice(parseInt(this.getAttribute("data-i") || "0", 10), 1);
          lsYaz("ft_favori_turlar", favoriler);
          kartDurumlariniYansit();
          favoriCekmeceCiz();
        });
      });
      govde.querySelectorAll(".ft-fav-sepet").forEach(function (b) {
        b.addEventListener("click", function () {
          const item = favoriler[parseInt(this.getAttribute("data-i") || "0", 10)];
          if (item) dinamikSepeteEkle(item, this);
        });
      });
    };

    // 3. 3'lü Yan Yana Simetrik Karşılaştırma Modalı
    const kiyasModal = document.createElement("div");
    kiyasModal.id = "ftKiyaslaModal";
    kiyasModal.className = "ft-kiyas-katman";
    kiyasModal.setAttribute("role", "dialog");
    kiyasModal.setAttribute("aria-modal", "true");
    kiyasModal.setAttribute("aria-label", "Yan Yana Tur Karşılaştırma");
    kiyasModal.innerHTML =
      '<div class="ft-kiyas-pencere">' +
        '<div class="ft-kiyas-ust">' +
          '<div><span class="small text-warning fw-bold d-block">AKILLI KARAR DESTEĞİ</span><h3 class="h5 text-white fw-bold m-0">⚖ Yan Yana Tur Karşılaştırma</h3></div>' +
          '<div class="d-flex align-items-center gap-2">' +
            '<button type="button" class="btn btn-sm btn-outline-light" id="ftKiyasTemizle">Listeyi Temizle</button>' +
            '<button type="button" class="ft-komut-kapat" id="ftKiyasKapat">Kapat &times;</button>' +
          '</div>' +
        '</div>' +
        '<div id="ftKiyasGovde"></div>' +
      '</div>';
    document.body.appendChild(kiyasModal);

    kiyasModalCiz = function () {
      const govde = document.getElementById("ftKiyasGovde");
      if (!govde) return;
      if (!kiyasListesi.length) {
        govde.innerHTML = '<div class="p-5 text-center"><div class="fs-1 mb-2">⚖️</div><h4 class="h5 fw-bold text-primary">Karşılaştırma Listeniz Henüz Boş</h4><p class="small text-muted mb-3">Anasayfa veya Turlar sayfasındaki kartların sağ üstündeki <strong>⚖</strong> ikonuna tıklayarak en fazla 3 turu yan yana fiyat, süre ve ulaşım açısından kıyaslayabilirsiniz.</p><a href="turlar.html" class="ozel-buton ozel-buton-altin btn-sm">Turlara Göz At &rarr;</a></div>';
        return;
      }
      govde.innerHTML = '<div class="ft-kiyas-izgara">' + kiyasListesi.map(function (k, idx) {
        return '<div class="ft-kiyas-sutun">' +
          '<img src="' + k.img + '" alt="' + k.baslik + '" decoding="async">' +
          '<div class="ft-kiyas-govde">' +
            '<div class="d-flex justify-content-between align-items-start gap-2"><h4 class="h6 fw-bold text-primary m-0">' + k.baslik + '</h4><button type="button" class="btn btn-sm btn-outline-danger py-0 px-2 ft-kiyas-cikar" data-i="' + idx + '" style="height:26px;">&times;</button></div>' +
            '<div class="ft-kiyas-satir"><span class="text-muted">Bölge</span><strong>' + k.bolge + '</strong></div>' +
            '<div class="ft-kiyas-satir"><span class="text-muted">Süre</span><strong>' + k.sure + '</strong></div>' +
            '<div class="ft-kiyas-satir"><span class="text-muted">Ulaşım</span><strong>' + k.ulasim + '</strong></div>' +
            '<div class="ft-kiyas-satir"><span class="text-muted">Puan</span><strong>' + k.puan + '</strong></div>' +
            '<div class="ft-kiyas-satir border-0"><span class="text-muted">Kişi Başı</span><strong class="fs-5 text-primary">' + paraBicimle(k.fiyatUsd, false) + '</strong></div>' +
            '<div class="d-flex gap-2 mt-auto pt-2">' +
              '<button type="button" class="btn btn-sm btn-outline-primary flex-grow-1 ft-kiyas-sepet" data-i="' + idx + '">+ Sepet</button>' +
              '<a href="' + k.href + '" class="ozel-buton ozel-buton-altin btn-sm flex-grow-1">Bilet Al</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("") + '</div>';

      govde.querySelectorAll(".ft-kiyas-cikar").forEach(function (b) {
        b.addEventListener("click", function () {
          kiyasListesi.splice(parseInt(this.getAttribute("data-i") || "0", 10), 1);
          lsYaz("ft_kiyas_turlar", kiyasListesi);
          kartDurumlariniYansit();
          kiyasModalCiz();
        });
      });
      govde.querySelectorAll(".ft-kiyas-sepet").forEach(function (b) {
        b.addEventListener("click", function () {
          const item = kiyasListesi[parseInt(this.getAttribute("data-i") || "0", 10)];
          if (item) dinamikSepeteEkle(item, this);
        });
      });
    };

    document.getElementById("ftKitFavBtn").addEventListener("click", function () {
      favoriCekmeceCiz();
      cekmece.classList.add("acik");
    });
    document.getElementById("ftCekmeceKapat").addEventListener("click", function () {
      cekmece.classList.remove("acik");
    });
    cekmece.addEventListener("click", function (e) { if (e.target === cekmece) cekmece.classList.remove("acik"); });

    document.getElementById("ftKitKiyasBtn").addEventListener("click", function () {
      kiyasModalCiz();
      kiyasModal.classList.add("acik");
    });
    document.getElementById("ftKiyasKapat").addEventListener("click", function () {
      kiyasModal.classList.remove("acik");
    });
    document.getElementById("ftKiyasTemizle").addEventListener("click", function () {
      kiyasListesi = [];
      lsYaz("ft_kiyas_turlar", kiyasListesi);
      kartDurumlariniYansit();
      kiyasModalCiz();
    });
    kiyasModal.addEventListener("click", function (e) { if (e.target === kiyasModal) kiyasModal.classList.remove("acik"); });

    document.getElementById("ftKitKomutBtn").addEventListener("click", function () {
      if (typeof window.ftKomutPaletAc === "function") window.ftKomutPaletAc();
    });

    document.getElementById("ftKitEfektBtn").addEventListener("click", function () {
      const sakinOldu = document.body.classList.toggle("ft-sakin-mod");
      this.classList.toggle("aktif", !sakinOldu);
      const etiket = this.querySelector(".ft-kit-etiket");
      if (etiket) etiket.textContent = sakinOldu ? "Sakin" : "Canlı";
      try { localStorage.setItem("ft_sakin_mod", sakinOldu ? "1" : "0"); } catch (e) {}
      miniToastGoster(sakinOldu ? "🌙 Sakin görsel mod etkinleştirildi" : "✨ Tam canlı kinetik efektler açıldı");
    });

    window.addEventListener("ft:kurDegisti", function () {
      favoriCekmeceCiz();
      kiyasModalCiz();
    });
  }

  kartDurumlariniYansit();
  tumFiyatlariGuncelle();

  // =========================================================================
  // 36. HAVALİMANI MEKANİK SPLİT-FLAP (SOLARİ) CANLI KALKIŞ PANOSU (INDEX.HTML)
  // =========================================================================
  const sfGovde = document.getElementById("ftSplitFlapGovde");
  if (sfGovde) {
    const sfVeriler = [
      { kod: "FT-101", rota: "BAKÜ (GYD) → DUBAİ (DXB)", saat: "09:40", kapi: "T1 · B12", filo: "A320neo GÖKBÖRÜ", durum: "BİNİŞTE", tip: "hava", sinif: "durum-binis", link: "bilet-detay.html?tur=dubai" },
      { kod: "FT-204", rota: "DUBAİ (DXB) → RİYAD (RUH)", saat: "13:15", kapi: "T3 · A08", filo: "E195-E2 KÖRFEZ", durum: "ZAMANINDA", tip: "hava", sinif: "durum-zamaninda", link: "bilet-detay.html?tur=riyad" },
      { kod: "FT-308", rota: "RİYAD (RUH) → KAHİRE (CAI)", saat: "16:50", kapi: "T2 · K05", filo: "B737 NİL ŞAHİNİ", durum: "ZAMANINDA", tip: "hava", sinif: "durum-zamaninda", link: "bilet-detay.html?tur=kahire" },
      { kod: "FT-412", rota: "KAHİRE (CAI) → BAKÜ (GYD)", saat: "20:10", kapi: "T3 · C04", filo: "A320neo GÖKBÖRÜ", durum: "CHECK-IN", tip: "vip", sinif: "durum-vip", link: "bilet-detay.html?tur=baku" },
      { kod: "FT-801", rota: "RİYAD → DUBAİ VIP KONVOY", saat: "08:00", kapi: "PERON 01", filo: "2+1 TRAVEGO VIP", durum: "YOLDA", tip: "kara", sinif: "durum-zamaninda", link: "bilet-detay.html?tur=dubai" },
      { kod: "FT-905", rota: "BAKÜ → DUBAİ CHARTER VIP", saat: "22:30", kapi: "CIP LOUNGE", filo: "ÖZEL JET SERVİSİ", durum: "VIP HAZIR", tip: "vip", sinif: "durum-binis", link: "bilet-detay.html?tur=dubai" }
    ];

    let aktifSfFiltre = "hepsi";

    function sfCiz(animasyonlu) {
      const liste = sfVeriler.filter(function (s) {
        return aktifSfFiltre === "hepsi" || s.tip === aktifSfFiltre;
      });
      sfGovde.innerHTML = liste.map(function (s, idx) {
        const gecikme = animasyonlu ? (' style="animation-delay:' + (idx * 55) + 'ms"') : "";
        const flp = animasyonlu ? " ft-sf-flip" : "";
        return '<a href="' + s.link + '" class="ft-sf-satir">' +
          '<span class="ft-sf-plaka kod' + flp + '"' + gecikme + '>' + s.kod + '</span>' +
          '<span class="ft-sf-plaka' + flp + '"' + gecikme + '>' + s.rota + '</span>' +
          '<span class="ft-sf-plaka kod' + flp + '"' + gecikme + '>' + s.saat + '</span>' +
          '<span class="ft-sf-plaka' + flp + '"' + gecikme + '>' + s.kapi + '</span>' +
          '<span class="ft-sf-plaka' + flp + '"' + gecikme + '>' + s.filo + '</span>' +
          '<span class="ft-sf-plaka ' + s.sinif + flp + '"' + gecikme + '>' + s.durum + '</span>' +
        '</a>';
      }).join("");
    }

    document.querySelectorAll(".ft-sf-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".ft-sf-btn").forEach(function (b) { b.classList.remove("aktif"); });
        this.classList.add("aktif");
        aktifSfFiltre = this.getAttribute("data-sf-filtre") || "hepsi";
        sfCiz(true);
      });
    });

    const sfYenileBtn = document.getElementById("ftSfYenileBtn");
    if (sfYenileBtn) {
      sfYenileBtn.addEventListener("click", function () {
        sfCiz(true);
        miniToastGoster("✈️ Mekanik kalkış panosu anlık verilerle yenilendi");
      });
    }

    sfCiz(false);
  }

  // =========================================================================
  // 37. 3 SEKMELİ İNTERAKTİF SEYAHAT STÜDYOSU (ROTA · 3D BİNİŞ +PNG · PUSULA)
  // =========================================================================
  const studyoBolum = document.getElementById("ftSeyahatStudyosu");
  if (studyoBolum) {
    // Sekme Geçişleri
    const stSekmeler = studyoBolum.querySelectorAll(".ft-studyo-sekme");
    const stPaneller = {
      rota: document.getElementById("ftTabRota"),
      binis: document.getElementById("ftTabBinis"),
      pusula: document.getElementById("ftTabPusula")
    };
    stSekmeler.forEach(function (s) {
      s.addEventListener("click", function () {
        const hedef = this.getAttribute("data-studyo");
        stSekmeler.forEach(function (x) {
          const aktifMi = x === s;
          x.classList.toggle("aktif", aktifMi);
          x.setAttribute("aria-selected", aktifMi ? "true" : "false");
        });
        Object.keys(stPaneller).forEach(function (k) {
          if (stPaneller[k]) stPaneller[k].classList.toggle("d-none", k !== hedef);
        });
      });
    });

    // 37A. Rüya Rota & Bütçe Sihirbazı
    const wizSehirBtnler = studyoBolum.querySelectorAll(".ft-wiz-sehir");
    const wizKonforBtnler = studyoBolum.querySelectorAll(".ft-wiz-konfor");
    const wizYolcuEl = document.getElementById("ftWizYolcu");
    const wizGunEl = document.getElementById("ftWizGun");
    let wizKonforCarpan = 1.0;
    let wizKonforAd = "Özel Uçak + 5★ Otel";
    let wizSonVeri = { id: "wiz-baku-dubai", baslik: "Bakü & Dubai Özel Rotası", bolge: "Çoklu Başkent", img: "assets/img/ft-dubai-ozel.webp", fiyatUsd: 1540, sure: "4 Gün / 3 Gece" };

    function wizHesapla() {
      const secili = Array.from(wizSehirBtnler).filter(function (b) { return b.classList.contains("aktif"); });
      const aktifler = secili.length ? secili : [wizSehirBtnler[1]];
      if (!secili.length && wizSehirBtnler[1]) wizSehirBtnler[1].classList.add("aktif");

      const yolcu = parseInt(wizYolcuEl ? wizYolcuEl.value : "2", 10);
      const gun = parseInt(wizGunEl ? wizGunEl.value : "4", 10);
      const bazKisiUsd = aktifler.reduce(function (t, b) { return t + parseInt(b.getAttribute("data-baz-usd") || "350", 10); }, 0);
      const gunCarpan = 1 + (gun - 3) * 0.14;
      const cokluIndirim = aktifler.length >= 2 ? 0.90 : 1.0;
      const kisiBasiUsd = Math.round(bazKisiUsd * wizKonforCarpan * gunCarpan * cokluIndirim);
      const toplamUsd = kisiBasiUsd * yolcu;
      const adlar = aktifler.map(function (b) { return b.getAttribute("data-ad"); });
      const ilkKod = aktifler[0].getAttribute("data-kod") || "dubai";
      const ilkImg = aktifler[0].getAttribute("data-img") || "assets/img/ft-dubai-ozel.webp";

      const elYolcuD = document.getElementById("ftWizYolcuDeger");
      const elGunD = document.getElementById("ftWizGunDeger");
      const elBaslik = document.getElementById("ftWizBaslik");
      const elAlt = document.getElementById("ftWizAltBilgi");
      const elToplam = document.getElementById("ftWizToplamFiyat");
      const elKisi = document.getElementById("ftWizKisiBasi");
      const elMil = document.getElementById("ftWizMil");
      const elBilet = document.getElementById("ftWizBiletLink");

      if (elYolcuD) elYolcuD.textContent = yolcu + " Yolcu";
      if (elGunD) elGunD.textContent = gun + " Gün / " + (gun - 1) + " Gece";
      if (elBaslik) elBaslik.textContent = adlar.join(" & ") + " Özel Rotası";
      if (elAlt) elAlt.textContent = wizKonforAd + " · " + yolcu + " Yolcu · " + gun + " Gün · 7/24 CIP Lounge";
      if (elToplam) elToplam.textContent = paraBicimle(toplamUsd, false);
      if (elKisi) elKisi.textContent = paraBicimle(kisiBasiUsd, false);
      if (elMil) elMil.textContent = "+" + (toplamUsd * 3).toLocaleString("tr-TR") + " Ferhat Miles";
      if (elBilet) elBilet.href = "bilet-detay.html?tur=" + ilkKod;

      wizSonVeri = {
        id: "wiz-" + adlar.join("-").toLowerCase() + "-" + gun + "g-" + yolcu + "y",
        baslik: adlar.join(" & ") + " Özel Paketi (" + yolcu + " Kişi)",
        bolge: wizKonforAd,
        img: ilkImg,
        fiyatUsd: toplamUsd,
        sure: gun + " Gün / " + (gun - 1) + " Gece"
      };
    }

    wizSehirBtnler.forEach(function (b) {
      b.addEventListener("click", function () {
        this.classList.toggle("aktif");
        wizHesapla();
      });
    });
    wizKonforBtnler.forEach(function (b) {
      b.addEventListener("click", function () {
        wizKonforBtnler.forEach(function (x) { x.classList.remove("aktif"); });
        this.classList.add("aktif");
        wizKonforCarpan = parseFloat(this.getAttribute("data-carpan") || "1");
        wizKonforAd = this.getAttribute("data-ad") || "Özel Uçak";
        wizHesapla();
      });
    });
    if (wizYolcuEl) wizYolcuEl.addEventListener("input", wizHesapla);
    if (wizGunEl) wizGunEl.addEventListener("input", wizHesapla);
    window.addEventListener("ft:kurDegisti", wizHesapla);
    wizHesapla();

    const wizSepetBtn = document.getElementById("ftWizSepeteEkleBtn");
    if (wizSepetBtn) {
      wizSepetBtn.addEventListener("click", function () {
        dinamikSepeteEkle(wizSonVeri, this);
      });
    }

    // 37B. 3D Holografik Kişisel Biniş Kartı + Gerçek Canvas PNG İndirme
    const bpAd = document.getElementById("ftBpAd");
    const bpKalkis = document.getElementById("ftBpKalkis");
    const bpVaris = document.getElementById("ftBpVaris");
    const bpSinif = document.getElementById("ftBpSinif");
    const bpKoltuk = document.getElementById("ftBpKoltuk");
    const bpKart = document.getElementById("ftBpKart3d");
    const bpPersp = document.getElementById("ftBpPerspektif");

    function bpGuncelle() {
      const ad = (bpAd && bpAd.value.trim() ? bpAd.value.trim().toUpperCase() : "VIP MİSAFİR");
      const kParca = (bpKalkis ? bpKalkis.value : "GYD|BAKÜ").split("|");
      const vParca = (bpVaris ? bpVaris.value : "DXB|DUBAİ").split("|");
      const sinif = bpSinif ? bpSinif.value : "BUSINESS SUITE";
      const koltuk = bpKoltuk ? bpKoltuk.value : "4A";

      const setT = function (id, val) { const el = document.getElementById(id); if (el) el.textContent = val; };
      setT("ftBpAdGoster", ad);
      setT("ftBpArkaAd", ad);
      setT("ftBpKalkisKod", kParca[0]);
      setT("ftBpKalkisAd", kParca[1]);
      setT("ftBpVarisKod", vParca[0]);
      setT("ftBpVarisAd", vParca[1]);
      setT("ftBpSinifGoster", sinif);
      setT("ftBpKoltukGoster", koltuk);
    }

    [bpAd, bpKalkis, bpVaris, bpSinif, bpKoltuk].forEach(function (el) {
      if (el) el.addEventListener("input", bpGuncelle);
      if (el) el.addEventListener("change", bpGuncelle);
    });
    bpGuncelle();

    const bpCevirBtn = document.getElementById("ftBpCevirBtn");
    if (bpCevirBtn && bpKart) {
      bpCevirBtn.addEventListener("click", function () { bpKart.classList.toggle("ters"); });
    }
    if (bpPersp && bpKart) {
      bpPersp.addEventListener("click", function () { bpKart.classList.toggle("ters"); });
      bpPersp.addEventListener("mousemove", function (e) {
        if (bpKart.classList.contains("ters") || document.body.classList.contains("ft-sakin-mod")) return;
        const r = bpPersp.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        bpKart.style.setProperty("--bpx", (px * 100).toFixed(1) + "%");
        bpKart.style.setProperty("--bpy", (py * 100).toFixed(1) + "%");
        bpKart.style.transform = "rotateX(" + ((0.5 - py) * 10).toFixed(1) + "deg) rotateY(" + ((px - 0.5) * 12).toFixed(1) + "deg)";
      }, { passive: true });
      bpPersp.addEventListener("mouseleave", function () {
        if (!bpKart.classList.contains("ters")) bpKart.style.transform = "";
      }, { passive: true });
    }

    const bpIndirBtn = document.getElementById("ftBpIndirBtn");
    if (bpIndirBtn) {
      bpIndirBtn.addEventListener("click", function (ev) {
        const c = document.createElement("canvas");
        c.width = 1080;
        c.height = 480;
        const g = c.getContext("2d");
        if (!g) return;
        const grad = g.createLinearGradient(0, 0, 1080, 480);
        grad.addColorStop(0, "#0b2238");
        grad.addColorStop(0.6, "#061524");
        grad.addColorStop(1, "#16334d");
        g.fillStyle = grad;
        g.fillRect(0, 0, 1080, 480);
        g.strokeStyle = "#d4af37";
        g.lineWidth = 6;
        g.strokeRect(18, 18, 1044, 444);

        const kParca = (bpKalkis ? bpKalkis.value : "GYD|BAKÜ").split("|");
        const vParca = (bpVaris ? bpVaris.value : "DXB|DUBAİ").split("|");
        const ad = (bpAd && bpAd.value.trim() ? bpAd.value.trim().toUpperCase() : "VIP MİSAFİR");
        const sinif = bpSinif ? bpSinif.value : "BUSINESS SUITE";
        const koltuk = bpKoltuk ? bpKoltuk.value : "4A";

        g.fillStyle = "#fde68a";
        g.font = "bold 28px Segoe UI, sans-serif";
        g.fillText("FERHAT TURİZM  ·  VIP BOARDING PASS", 56, 78);
        g.fillStyle = "#d4af37";
        g.fillRect(790, 46, 230, 42);
        g.fillStyle = "#061524";
        g.font = "bold 20px Segoe UI, sans-serif";
        g.fillText(sinif, 812, 74);

        g.fillStyle = "#fde68a";
        g.font = "900 84px Segoe UI, sans-serif";
        g.fillText(kParca[0], 56, 220);
        g.fillText(vParca[0], 540, 220);
        g.fillStyle = "rgba(255,255,255,0.72)";
        g.font = "bold 22px Segoe UI, sans-serif";
        g.fillText(kParca[1], 60, 256);
        g.fillText(vParca[1], 544, 256);
        g.fillText("────  ✈  FT-101  ────", 275, 208);

        g.fillStyle = "rgba(255,255,255,0.55)";
        g.font = "bold 16px Segoe UI, sans-serif";
        g.fillText("YOLCU", 56, 336);
        g.fillText("KOLTUK", 450, 336);
        g.fillText("KAPI / CIP", 610, 336);
        g.fillText("TARİH", 820, 336);

        g.fillStyle = "#ffffff";
        g.font = "bold 26px Segoe UI, sans-serif";
        g.fillText(ad, 56, 374);
        g.fillStyle = "#fde68a";
        g.fillText(koltuk, 450, 374);
        g.fillStyle = "#ffffff";
        g.fillText("B12 · LOUNGE", 610, 374);
        g.fillText("25 KAS 2026", 820, 374);

        g.fillStyle = "rgba(255,255,255,0.45)";
        g.font = "16px monospace";
        g.fillText("PNR: FT2026VIP  |  IATA · TÜRSAB A-14820  |  30 KG BAGAJ + GURME İKRAM DAHİL", 56, 434);

        const link = document.createElement("a");
        link.download = "ferhat-turizm-binis-karti-" + kParca[0] + "-" + vParca[0] + ".png";
        link.href = c.toDataURL("image/png");
        link.click();
        altinKivilcimSac(ev.clientX, ev.clientY);
        miniToastGoster("⬇️ 3D Biniş Kartınız PNG olarak indirildi!");
      });
    }

    // 37C. Altın Pusula "Beni Şaşırt" Destinasyon Çarkı
    const pusulaBtn = document.getElementById("ftPusulaCevirBtn");
    const pusulaIgne = document.getElementById("ftPusulaIgne");
    const pusulaVeriler = [
      { aci: 0, kod: "baku", rozet: "🧭 KUZEY · BAKÜ (GYD)", baslik: "Bakü Ateşgah & Hazar Rüyası", usd: 380, img: "assets/img/ft-baku-ozel.webp", metin: "1. Gün: İçerişehir & Kız Kalesi VIP rehberlik · 2. Gün: Haydar Aliyev Merkezi & Hazar Bulvarı akşam yemeği · 3. Gün: Ateşgah & Alev Kuleleri panoramik şehir turu." },
      { aci: 90, kod: "dubai", rozet: "🧭 DOĞU · DUBAİ (DXB)", baslik: "Dubai Lüks Safarisi & Körfez Rüyası", usd: 520, img: "assets/img/ft-dubai-ozel.webp", metin: "1. Gün: Burj Khalifa & Dubai Marina VIP yat · 2. Gün: 4x4 Altın Çöl Safarisi & yıldız altında gurme akşamı · 3. Gün: Palm Jumeirah & Terminal 3 CIP dönüş." },
      { aci: 180, kod: "riyad", rozet: "🧭 GÜNEY · RİYAD (RUH)", baslik: "Riyad Diriyah & Krallık Kültür Turu", usd: 310, img: "assets/img/ft-riyad-ozel.webp", metin: "1. Gün: UNESCO Tarihi Diriyah & Masmak Kalesi · 2. Gün: Kingdom Tower Sky Bridge & Al Olaya VIP gastronomi · 3. Gün: 2+1 Mercedes Travego özel çöl panoraması." },
      { aci: 270, kod: "kahire", rozet: "🧭 BATI · KAHİRE (CAI)", baslik: "Kahire Piramitler & Nil Medeniyet Turu", usd: 440, img: "assets/img/ft-kahire-ozel.webp", metin: "1. Gün: Gize Piramitleri & Sfenks arkeolog eşliğinde · 2. Gün: Büyük Mısır Müzesi & gün batımı Nil tekne gezisi · 3. Gün: Han el-Halili & Kahire VIP şube uğurlama." }
    ];
    let pusulaToplamAci = 90;
    let pusulaSonIdx = 1;

    if (pusulaBtn && pusulaIgne) {
      pusulaBtn.addEventListener("click", function (ev) {
        pusulaBtn.disabled = true;
        let yeniIdx = Math.floor(Math.random() * pusulaVeriler.length);
        if (yeniIdx === pusulaSonIdx) yeniIdx = (yeniIdx + 1) % pusulaVeriler.length;
        pusulaSonIdx = yeniIdx;
        const hedef = pusulaVeriler[yeniIdx];
        const tur = 1080 + ((hedef.aci - (pusulaToplamAci % 360) + 360) % 360);
        pusulaToplamAci += tur;
        pusulaIgne.style.transform = "rotate(" + pusulaToplamAci + "deg)";

        setTimeout(function () {
          const elR = document.getElementById("ftPusulaRozet");
          const elF = document.getElementById("ftPusulaFiyat");
          const elI = document.getElementById("ftPusulaImg");
          const elB = document.getElementById("ftPusulaBaslik");
          const elM = document.getElementById("ftPusulaMetin");
          if (elR) elR.textContent = hedef.rozet;
          if (elF) { elF.setAttribute("data-usd", String(hedef.usd)); elF.textContent = paraBicimle(hedef.usd, false); }
          if (elI) elI.src = hedef.img;
          if (elB) elB.textContent = hedef.baslik;
          if (elM) elM.textContent = hedef.metin;
          pusulaBtn.disabled = false;
          altinKivilcimSac(ev.clientX || window.innerWidth / 2, ev.clientY || window.innerHeight / 2);
          miniToastGoster("🧭 Pusula seçti: " + hedef.baslik + " · PUSULA10 (%10) kuponunuz aktif!");
        }, 2650);
      });
    }

    const pusulaKopya = document.getElementById("ftPusulaKopyalaBtn");
    if (pusulaKopya) {
      pusulaKopya.addEventListener("click", function (ev) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("PUSULA10").catch(function () {});
        }
        altinKivilcimSac(ev.clientX, ev.clientY);
        miniToastGoster("📋 PUSULA10 (%10 indirim) kodu kopyalandı!");
      });
    }
  }

  // =========================================================================
  // 38. SÜRÜKLENEBİLİR HAVA/KARA KABİN KIYASLAMA, AKILLI SEYAHAT ASİSTANI &
  //     VIP CLUB E-BÜLTEN (INDEX.HTML & FILOMUZ.HTML)
  // =========================================================================

  // 38A. Sürüklenebilir Before/After Kabin Kıyaslama Perdesi
  document.querySelectorAll(".ft-kabin-kiyasla").forEach(function (kapsayici) {
    const surgu = kapsayici.querySelector(".ft-kk-surgu");
    if (!surgu) return;
    function guncellePos() {
      kapsayici.style.setProperty("--pos", surgu.value + "%");
    }
    surgu.addEventListener("input", guncellePos);
    guncellePos();
  });

  // 38B. Akıllı Seyahat Asistanı (Hava · Vize · Bagaj)
  const asistanBolum = document.getElementById("ftSeyahatAsistani");
  if (asistanBolum) {
    const asSekmeler = asistanBolum.querySelectorAll("[data-asistan]");
    const asPaneller = {
      hava: document.getElementById("ftAsistanHava"),
      vize: document.getElementById("ftAsistanVize"),
      bagaj: document.getElementById("ftAsistanBagaj")
    };
    asSekmeler.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const hedef = this.getAttribute("data-asistan");
        asSekmeler.forEach(function (x) {
          const aktifMi = x === btn;
          x.classList.toggle("aktif", aktifMi);
          x.setAttribute("aria-selected", aktifMi ? "true" : "false");
        });
        Object.keys(asPaneller).forEach(function (k) {
          if (asPaneller[k]) asPaneller[k].classList.toggle("d-none", k !== hedef);
        });
      });
    });

    // 4 Başkent Canlı Hava Saatleri
    const havaSaatler = asistanBolum.querySelectorAll(".ft-hava-saat[data-tz]");
    function havaSaatleriGuncelle() {
      const simdi = new Date();
      havaSaatler.forEach(function (el) {
        try {
          el.textContent = new Intl.DateTimeFormat("tr-TR", {
            timeZone: el.getAttribute("data-tz"),
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
          }).format(simdi);
        } catch (e) {}
      });
    }
    havaSaatleriGuncelle();
    setInterval(havaSaatleriGuncelle, 30000);

    // Anlık Vize & Pasaport Matrisi
    const vizeUyruk = document.getElementById("ftVizeUyruk");
    const vizeHedef = document.getElementById("ftVizeHedef");
    const vizeAdlar = {
      "tr-bordo": "Türkiye (Bordo)",
      "tr-yesil": "Türkiye (Yeşil)",
      az: "Azerbaycan",
      gcc: "BAE / Suudi Arabistan",
      eu: "AB / ABD / BK",
      baku: "Bakü (Azerbaycan)",
      dubai: "Dubai (BAE)",
      riyad: "Riyad (Suudi Arabistan)",
      kahire: "Kahire (Mısır)"
    };
    const vizeKurallar = {
      "tr-bordo:baku": { rozet: "✓ VİZESİZ · KİMLİKLE GİRİŞ", kalis: "90 Gün", sure: "Anında Geçiş", aciklama: "T.C. vatandaşları yeni tip çipli kimlik kartı veya pasaportla Bakü'ye vizesiz seyahat edebilir.", evrak: "Yeni tip T.C. Kimlik Kartı veya en az 6 ay geçerli pasaport." },
      "tr-bordo:dubai": { rozet: "⚡ HIZLI E-VİZE · 24 SAAT", kalis: "30 Gün", sure: "12 – 24 Saat Online", aciklama: "BAE turistik e-Vizesi Ferhat Turizm vize masası üzerinden konsolosluğa gitmeden PDF olarak çıkarılır.", evrak: "Pasaport kopyası, biyometrik fotoğraf ve gidiş-dönüş rezervasyonu." },
      "tr-bordo:riyad": { rozet: "⚡ ANLIK E-VİZE / KAPIDA", kalis: "90 Gün (Çoklu)", sure: "15 Dakika Online", aciklama: "Suudi Arabistan 1 yıllık çok girişli turistik e-Vizesi dakikalar içinde onaylanır.", evrak: "Pasaport, dijital fotoğraf ve Ferhat Turizm konaklama belgesi." },
      "tr-bordo:kahire": { rozet: "🛂 KAPIDA VİZE ($25)", kalis: "30 Gün", sure: "Kahire Havalimanında Anında", aciklama: "T.C. Bordo pasaport sahipleri Kahire Havalimanı'nda Ferhat Turizm VIP karşılama eşliğinde kapıda vize alabilir.", evrak: "En az 6 ay geçerli pasaport, dönüş bileti ve otel rezervasyonu." },
      "tr-yesil:baku": { rozet: "✓ VİZESİZ SERBEST GİRİŞ", kalis: "90 Gün", sure: "Anında Geçiş", aciklama: "Yeşil pasaportla Azerbaycan'a tamamen vizesiz giriş yapabilirsiniz.", evrak: "Geçerli Hususi (Yeşil) Pasaport." },
      "tr-yesil:dubai": { rozet: "✓ VİZESİZ SERBEST GİRİŞ", kalis: "90 Gün", sure: "Anında Geçiş", aciklama: "T.C. Yeşil pasaport sahipleri 180 gün içinde 90 güne kadar Dubai'ye vizesiz seyahat edebilir.", evrak: "En az 6 ay geçerli Yeşil Pasaport ve dönüş bileti." },
      "tr-yesil:riyad": { rozet: "⚡ HIZLI E-VİZE · 15 DK", kalis: "90 Gün", sure: "15 Dakika Online", aciklama: "Suudi Arabistan e-Vizesi online başvuruda dakikalar içinde düzenlenir.", evrak: "Yeşil Pasaport ve dijital fotoğraf." },
      "tr-yesil:kahire": { rozet: "✓ VİZESİZ SERBEST GİRİŞ", kalis: "90 Gün", sure: "Anında Geçiş", aciklama: "T.C. Yeşil pasaport sahipleri Mısır'a vizesiz giriş yapabilir.", evrak: "Geçerli Yeşil Pasaport." }
    };

    function vizeGuncelle() {
      if (!vizeUyruk || !vizeHedef) return;
      const u = vizeUyruk.value;
      const h = vizeHedef.value;
      let veri = vizeKurallar[u + ":" + h];
      if (!veri) {
        if ((u === "az" && h === "baku") || (u === "gcc" && (h === "dubai" || h === "riyad"))) {
          veri = { rozet: "✓ SERBEST GİRİŞ · EV SAHİBİ", kalis: "Sınırsız", sure: "Anında Geçiş", aciklama: "Seçili pasaport ile hedef başkent arasında tam serbest dolaşım hakkı bulunmaktadır.", evrak: "Kimlik veya geçerli pasaport." };
        } else if (u === "eu" || u === "gcc") {
          veri = { rozet: "✓ VİZESİZ / ANLIK E-VİZE", kalis: "30 – 90 Gün", sure: "Havalimanında Anında", aciklama: "Pasaportunuz hedef başkentte vizesiz veya kapıda anında elektronik giriş hakkına sahiptir.", evrak: "En az 6 ay geçerli pasaport ve Ferhat Turizm uçuş onayı." };
        } else {
          veri = { rozet: "⚡ FERHAT VIP E-VİZE DESTEĞİ", kalis: "30 Gün", sure: "24 Saat Online", aciklama: "Azerbaycan vatandaşları için hedef başkent e-Vizesi Ferhat Turizm Bakü şubesi tarafından 24 saatte hazırlanır.", evrak: "Pasaport, vesikalık ve tur rezervasyon belgesi." };
        }
      }
      const set = function (id, txt) { const e = document.getElementById(id); if (e) e.textContent = txt; };
      set("ftVizeDurumRozet", veri.rozet);
      set("ftVizeKalis", "Maks. Kalış: " + veri.kalis);
      set("ftVizeBaslik", (vizeAdlar[u] || u) + " → " + (vizeAdlar[h] || h));
      set("ftVizeAciklama", veri.aciklama);
      set("ftVizeSure", veri.sure);
      const evEl = document.getElementById("ftVizeEvrak");
      if (evEl) evEl.innerHTML = '<strong class="text-warning">Gerekli Belgeler:</strong> ' + veri.evrak;
    }

    if (vizeUyruk) vizeUyruk.addEventListener("change", vizeGuncelle);
    if (vizeHedef) vizeHedef.addEventListener("change", vizeGuncelle);
    vizeGuncelle();

    // İnteraktif Bagaj & Kabin Hesaplayıcı
    const bagajBtnler = asistanBolum.querySelectorAll("#ftBagajSiniflar .ft-wiz-sehir");
    const bagajKgEl = document.getElementById("ftBagajKg");
    let bagajHak = 30;
    let bagajKabin = 8;

    function bagajHesapla() {
      const kg = parseInt(bagajKgEl ? bagajKgEl.value : "24", 10);
      const asimKg = Math.max(0, kg - bagajHak);
      const ekUsd = asimKg * 8;
      const oran = Math.min(100, Math.round((kg / bagajHak) * 100));

      const kgG = document.getElementById("ftBagajKgGoster");
      const basG = document.getElementById("ftBagajDurumBaslik");
      const barG = document.getElementById("ftBagajDolgu");
      const hakG = document.getElementById("ftBagajHakMetin");
      const kabG = document.getElementById("ftBagajKabinMetin");
      const ucrG = document.getElementById("ftBagajEkUcret");

      if (kgG) kgG.textContent = kg + " kg";
      if (hakG) hakG.textContent = bagajHak + " kg Uçak Altı";
      if (kabG) kabG.textContent = "55×40×23 cm · " + bagajKabin + " kg";
      if (barG) {
        barG.style.width = oran + "%";
        barG.classList.toggle("asim", asimKg > 0);
      }
      if (basG) {
        basG.textContent = asimKg > 0
          ? ("⚠️ +" + asimKg + " kg Ek Bagaj Gerekiyor")
          : ("✓ Ücretsiz Hakkınız İçinde (" + (bagajHak - kg) + " kg Boşluk)");
      }
      if (ucrG) {
        ucrG.textContent = asimKg > 0 ? (paraBicimle(ekUsd, false) + " (" + asimKg + " kg)") : (paraBicimle(0, false) + " (Ücretsiz)");
      }
    }

    bagajBtnler.forEach(function (b) {
      b.addEventListener("click", function () {
        bagajBtnler.forEach(function (x) { x.classList.remove("aktif"); });
        this.classList.add("aktif");
        bagajHak = parseInt(this.getAttribute("data-hak") || "30", 10);
        bagajKabin = parseInt(this.getAttribute("data-kabin") || "8", 10);
        bagajHesapla();
      });
    });
    if (bagajKgEl) bagajKgEl.addEventListener("input", bagajHesapla);
    window.addEventListener("ft:kurDegisti", bagajHesapla);
    bagajHesapla();
  }

  // 38C. Ferhat VIP Club E-Bülten Aboneliği (HOSGELDIN10)
  const vipBultenForm = document.getElementById("ftVipBultenForm");
  const vipBultenSonuc = document.getElementById("ftVipBultenSonuc");
  if (vipBultenForm && vipBultenSonuc) {
    vipBultenForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("ftVipBultenEmail");
      vipBultenSonuc.classList.remove("d-none");
      vipBultenSonuc.innerHTML = '🎉 Ferhat VIP Club üyeliğiniz aktif! <a href="sepet.html?kupon=HOSGELDIN10" class="text-white text-decoration-underline">HOSGELDIN10 (%10) kodunu sepette kullanın &rarr;</a>';
      const rect = vipBultenForm.getBoundingClientRect();
      altinKivilcimSac(rect.left + rect.width * 0.75, rect.top + 10);
      miniToastGoster("VIP Club kaydınız tamamlandı · Kuponunuz: HOSGELDIN10");
      if (email) email.value = "";
    });
  }

  // =========================================================================
  // 39. GERÇEK KAYIT OL / GİRİŞ YAP / 19 SAYFA NAVBAR OTURUM & 5 SEKMELİ PROFİL
  // =========================================================================
  const DEMO_UYE = {
    uyeNo: "FM-2026-8841",
    adSoyad: "Hüseyin Orhan Kırtay",
    eposta: "orhan@ferhatturizm.com",
    telefon: "+90 555 123 4567",
    pasaport: "U12345678",
    sifre: "Ferhat2026!",
    mil: 14500,
    koltukTercih: "Cam Kenarı",
    yemekTercih: "Helal Gurme"
  };

  function uyeleriGetir() {
    let uyeler = lsOku("ft_uyeler", []);
    if (!Array.isArray(uyeler) || !uyeler.some(function (u) { return u.eposta === DEMO_UYE.eposta; })) {
      uyeler = Array.isArray(uyeler) ? uyeler : [];
      uyeler.unshift(Object.assign({}, DEMO_UYE));
      lsYaz("ft_uyeler", uyeler);
    }
    return uyeler;
  }

  function aktifUyeEpostaAl() {
    try {
      return localStorage.getItem("ft_aktif_uye") || sessionStorage.getItem("ft_aktif_uye") || "";
    } catch (e) { return ""; }
  }

  function aktifUyeAl() {
    const ep = aktifUyeEpostaAl();
    if (!ep) return null;
    const uyeler = uyeleriGetir();
    return uyeler.find(function (u) { return u.eposta.toLowerCase() === ep.toLowerCase(); }) || null;
  }

  function uyeGuncelle(yeniVeri) {
    const uyeler = uyeleriGetir();
    const idx = uyeler.findIndex(function (u) { return u.eposta.toLowerCase() === yeniVeri.eposta.toLowerCase(); });
    if (idx >= 0) uyeler[idx] = yeniVeri;
    else uyeler.push(yeniVeri);
    lsYaz("ft_uyeler", uyeler);
  }

  function oturumAc(eposta, hatirla) {
    try {
      if (hatirla !== false) {
        localStorage.setItem("ft_aktif_uye", eposta);
        sessionStorage.removeItem("ft_aktif_uye");
      } else {
        sessionStorage.setItem("ft_aktif_uye", eposta);
        localStorage.removeItem("ft_aktif_uye");
      }
    } catch (e) {}
  }

  function oturumKapat() {
    try {
      localStorage.removeItem("ft_aktif_uye");
      sessionStorage.removeItem("ft_aktif_uye");
    } catch (e) {}
  }

  function basHarf(ad) {
    const p = String(ad || "FT").trim().split(/\s+/);
    return ((p[0] ? p[0][0] : "F") + (p[p.length - 1] && p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
  }

  // Ferhat Miles seviyeleri: Silver < 10.000 ≤ Gold < 20.000 ≤ Platinum
  function uyeSeviyesi(mil) {
    const m = Number(mil) || 0;
    if (m >= 20000) return { kod: "platinum", ad: "Platinum", yuzde: 100, hedef: 20000, sonraki: "En üst seviye" };
    if (m >= 10000) return { kod: "gold", ad: "Gold", yuzde: Math.round(((m - 10000) / 10000) * 100), hedef: 20000, sonraki: "Platinum'a " + (20000 - m).toLocaleString("tr-TR") + " mil" };
    return { kod: "silver", ad: "Silver", yuzde: Math.round((m / 10000) * 100), hedef: 10000, sonraki: "Gold'a " + (10000 - m).toLocaleString("tr-TR") + " mil" };
  }

  // Demo biletin tarihi her zaman ileride kalsın (bugün + 21 gün, Türkçe biçim)
  // Sayfadaki [data-ileri-tarih="21"] alanları her zaman bugünden ileri bir tarih gösterir
  function ileriTarihleriDoldur() {
    const dil = typeof window.ftAktifDil === "function" ? window.ftAktifDil() : "tr";
    const yerel = { tr: "tr-TR", en: "en-GB", az: "az-Latn-AZ", ar: "ar-EG" }[dil] || "tr-TR";
    document.querySelectorAll("[data-ileri-tarih]").forEach(function (el) {
      const gun = Number(el.getAttribute("data-ileri-tarih")) || 0;
      const saat = el.getAttribute("data-saat");
      const d = new Date(Date.now() + gun * 864e5);
      let metin;
      try { metin = d.toLocaleDateString(yerel, { day: "2-digit", month: "long", year: "numeric" }); }
      catch (e) { metin = ileriTarihMetni(gun); }
      el.textContent = metin + (saat ? ", " + saat : "");
    });
  }
  ileriTarihleriDoldur();
  window.addEventListener("ft:dilDegisti", ileriTarihleriDoldur);

  function ileriTarihMetni(gun, saat) {
    const d = new Date(Date.now() + gun * 864e5);
    const aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    return String(d.getDate()).padStart(2, "0") + " " + aylar[d.getMonth()] + " " + d.getFullYear() + (saat ? " · " + saat : "");
  }

  function rezervasyonlariGetir() {
    let rez = lsOku("ft_rezervasyonlar", null);
    if (!Array.isArray(rez)) {
      rez = [
        { pnr: "FT-89421B", sefer: "FT-302", kalkis: "Bakü (GYD)", varis: "Dubai (DXB)", tarih: ileriTarihMetni(21, "10:30"), arac: "Airbus A320neo “Gökbörü”", koltuk: "4A Business", yolcu: "Hüseyin Orhan Kırtay", tutarUsd: 195, durum: "Onaylandı", aktif: true },
        { pnr: "FT-77102C", sefer: "FT-801", kalkis: "Riyad (RUH)", varis: "Dubai (DXB)", tarih: "14 Ekim 2026", arac: "2+1 Mercedes Travego VIP", koltuk: "2A Tekli", yolcu: "Hüseyin Orhan Kırtay", tutarUsd: 140, durum: "Tamamlandı", aktif: false },
        { pnr: "FT-65490A", sefer: "FT-412", kalkis: "Kahire (CAI)", varis: "Bakü (GYD)", tarih: "02 Eylül 2026", arac: "Boeing 737-800 “Nil Şahini”", koltuk: "3C", yolcu: "Hüseyin Orhan Kırtay", tutarUsd: 440, durum: "Tamamlandı", aktif: false }
      ];
      lsYaz("ft_rezervasyonlar", rez);
    }
    return rez;
  }

  function kayitliYolculariGetir() {
    let liste = lsOku("ft_kayitli_yolcular", null);
    if (!Array.isArray(liste)) {
      liste = [
        { ad: "Mehmet Kırtay", pasaport: "U84521093", uyruk: "tr", dogum: "1998-03-21" }
      ];
      lsYaz("ft_kayitli_yolcular", liste);
    }
    return liste;
  }

  window.ftAuth = {
    aktifUyeAl: aktifUyeAl,
    kayitliYolculariGetir: kayitliYolculariGetir,
    uyeGuncelle: uyeGuncelle,
    rezervasyonlariGetir: rezervasyonlariGetir,
    rezervasyonEkle: function (kayit) {
      const rez = rezervasyonlariGetir();
      rez.unshift(kayit);
      lsYaz("ft_rezervasyonlar", rez);
      const u = aktifUyeAl();
      if (u) {
        u.mil = (Number(u.mil) || 0) + Math.round((Number(kayit.tutarUsd) || 150) * 3);
        uyeGuncelle(u);
      }
    },
    kayitliYolculariGetir: kayitliYolculariGetir,
    uyeSeviyesi: uyeSeviyesi
  };

  // 39A. 19 Sayfanın Navbarında Canlı Oturum Durumu (Giriş Yap / Kayıt Ol ↔ Avatar Profilim Menüsü)
  function navbarAuthSenkronize() {
    const uye = aktifUyeAl();
    const sagGruplar = document.querySelectorAll(".navigasyon-sag-grup");
    sagGruplar.forEach(function (grup) {
      const kayitLi = grup.querySelector(".navigasyon-link-kayit") ? grup.querySelector(".navigasyon-link-kayit").closest("li") : null;
      const girisLi = grup.querySelector(".navigasyon-buton") ? grup.querySelector(".navigasyon-buton").closest("li") : null;
      const mevcutUyeLi = grup.querySelector(".nav-uye-dropdown");

      if (uye) {
        if (kayitLi) kayitLi.classList.add("d-none");
        if (girisLi) girisLi.classList.add("d-none");
        const kisaAd = uye.adSoyad.split(" ")[0];
        if (mevcutUyeLi) mevcutUyeLi.remove();

        const li = document.createElement("li");
        li.className = "nav-item dropdown nav-acilir-oge nav-uye-dropdown";
        const milN = Number(uye.mil || 0);
        const sev = uyeSeviyesi(milN);
        const ik = function (ad) { return typeof window.ftIkon === "function" ? window.ftIkon(ad, 17) : ""; };
        const oge = function (href, ikon, metin) {
          return '<li><a class="dropdown-item nav-acilir-item" href="' + href + '"><span class="nav-acilir-simge">' + ik(ikon) + '</span><span>' + metin + '</span></a></li>';
        };
        li.innerHTML =
          '<a class="nav-link dropdown-toggle nav-uye-tetikleyici" href="profil.html" role="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Hesabım: ' + uye.adSoyad + '">' +
            '<span class="nav-uye-avatar">' + basHarf(uye.adSoyad) + '</span>' +
            '<span>' + kisaAd + '</span>' +
          '</a>' +
          '<ul class="dropdown-menu dropdown-menu-end nav-acilir-menu nav-uye-menu">' +
            '<li class="nav-uye-kart">' +
              '<span class="nav-uye-avatar">' + basHarf(uye.adSoyad) + '</span>' +
              '<div class="flex-grow-1 min-w-0">' +
                '<div class="nav-uye-kart-ad">' + uye.adSoyad + '</div>' +
                '<div class="nav-uye-kart-alt"><span class="nav-uye-seviye">' + sev.ad + '</span><span>' + milN.toLocaleString("tr-TR") + ' Mil</span></div>' +
                '<div class="nav-uye-ilerleme" title="' + sev.sonraki + '"><span style="width:' + sev.yuzde + '%"></span></div>' +
              '</div>' +
            '</li>' +
            oge("profil.html", "kullanici", "Profilim &amp; Genel Bakış") +
            oge("profil.html#biletler", "bilet", "Biletlerim &amp; PNR") +
            oge("profil.html#favoriler", "kalp", "Favorilerim") +
            oge("profil.html#miller", "tac", "Ferhat Miles") +
            oge("profil.html#yolcular", "ekip", "Kayıtlı Yolcular") +
            oge("profil.html#tercihler", "kalem", "Hesap &amp; Tercihler") +
            '<li class="nav-uye-ayrac" role="separator"></li>' +
            '<li><button type="button" class="dropdown-item nav-acilir-item ft-nav-cikis-btn"><span class="nav-acilir-simge">' + ik("kilit") + '</span><span>Çıkış Yap</span></button></li>' +
          '</ul>';
        grup.appendChild(li);

        li.querySelector(".ft-nav-cikis-btn").addEventListener("click", function () {
          oturumKapat();
          navbarAuthSenkronize();
          if (typeof window.ftProfilCiz === "function") window.ftProfilCiz();
          miniToastGoster("Oturumunuz güvenle kapatıldı.");
        });
      } else {
        if (mevcutUyeLi) mevcutUyeLi.remove();
        if (kayitLi) kayitLi.classList.remove("d-none");
        if (girisLi) {
          girisLi.classList.remove("d-none");
          const a = girisLi.querySelector("a");
          if (a && a.getAttribute("href") === "profil.html") {
            a.setAttribute("href", "giris.html");
            a.textContent = "Giriş Yap";
          }
        }
      }
    });
  }
  navbarAuthSenkronize();

  // 39A-2. Mega menülerin altına kısa CTA şeridi (23 sayfada aynı, HTML'e dokunmadan)
  const MEGA_ALT = {
    seferlerMenu: { ikon: "telefon", metin: "<strong>7/24 Rezervasyon</strong> +971 4 800 3374", link: "turlar.html", etiket: "Tüm Turları Gör" },
    kurumsalMenu: { ikon: "sohbet", metin: "<strong>Canlı Destek</strong> · ortalama 2 dk yanıt", link: "iletisim.html", etiket: "İletişime Geç" }
  };
  document.querySelectorAll(".site-ustbilgi .nav-mega-menu").forEach(function (menu) {
    const veri = MEGA_ALT[menu.getAttribute("aria-labelledby")];
    if (!veri || menu.querySelector(".nav-mega-alt")) return;
    const alt = document.createElement("div");
    alt.className = "nav-mega-alt";
    alt.innerHTML =
      '<span class="nav-mega-alt-metin">' + (typeof window.ftIkon === "function" ? window.ftIkon(veri.ikon, 18) : "") + '<span>' + veri.metin + '</span></span>' +
      '<a class="nav-mega-alt-link" href="' + veri.link + '">' + veri.etiket + ' <span aria-hidden="true">→</span></a>';
    menu.appendChild(alt);
  });

  // 39B. KAYIT.HTML — Gerçek Hesap Oluşturma & Canlı Şifre Gücü
  const kayitForm = document.getElementById("ftKayitForm");
  const kayitSifreInp = document.getElementById("kayitSifre");
  if (kayitSifreInp) {
    kayitSifreInp.addEventListener("input", function () {
      const v = this.value || "";
      let puan = 0;
      if (v.length >= 6) puan++;
      if (v.length >= 9) puan++;
      if (/[A-Z]/.test(v) && /[0-9]/.test(v)) puan++;
      if (/[^A-Za-z0-9]/.test(v)) puan++;
      const bar = document.getElementById("ftSifreGucBar");
      const metin = document.getElementById("ftSifreGucMetin");
      const renkler = ["#e5dfd1", "#ef4444", "#f59e0b", "#10b981", "#0b2238"];
      const etiketler = ["Şifre gücü", "Zayıf", "Orta", "Güçlü", "Çok Güçlü"];
      if (bar) { bar.style.width = (puan * 25) + "%"; bar.style.backgroundColor = renkler[puan]; }
      if (metin) metin.textContent = etiketler[puan];
    });
  }

  if (kayitForm) {
    kayitForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const hataEl = document.getElementById("ftKayitHata");
      const ad = (document.getElementById("kayitAdSoyad").value || "").trim();
      const eposta = (document.getElementById("kayitEposta").value || "").trim().toLowerCase();
      const tel = (document.getElementById("kayitTelefon").value || "").trim();
      const pasaport = (document.getElementById("kayitPasaport").value || "").trim() || "U" + Math.floor(10000000 + Math.random() * 89999999);
      const sifre = document.getElementById("kayitSifre").value || "";
      const kvkk = document.getElementById("kvkkOnay") ? document.getElementById("kvkkOnay").checked : true;

      const hataGoster = function (m) {
        if (hataEl) { hataEl.textContent = m; hataEl.classList.remove("d-none"); }
      };

      if (ad.length < 3) return hataGoster("Lütfen geçerli bir ad ve soyad giriniz.");
      if (!eposta.includes("@")) return hataGoster("Lütfen geçerli bir e-posta adresi giriniz.");
      if (sifre.length < 6) return hataGoster("Şifreniz en az 6 karakter olmalıdır.");
      if (!kvkk) return hataGoster("Devam etmek için KVKK aydınlatma metnini onaylayınız.");

      const uyeler = uyeleriGetir();
      if (uyeler.some(function (u) { return u.eposta.toLowerCase() === eposta; })) {
        return hataGoster("Bu e-posta adresi zaten kayıtlı. Giriş Yap sayfasından oturum açabilirsiniz.");
      }

      const yeniUye = {
        uyeNo: "FM-2026-" + Math.floor(1000 + Math.random() * 9000),
        adSoyad: ad,
        eposta: eposta,
        telefon: tel || "+90 555 000 0000",
        pasaport: pasaport,
        sifre: sifre,
        mil: 2500,
        koltukTercih: "Cam Kenarı",
        yemekTercih: "Helal Gurme"
      };
      uyeler.push(yeniUye);
      lsYaz("ft_uyeler", uyeler);
      oturumAc(eposta, true);
      window.location.href = "profil.html";
    });
  }

  // 39C. GIRIS.HTML — Gerçek Kimlik Doğrulama & Demo Giriş
  const girisForm = document.getElementById("ftGirisForm");
  if (girisForm) {
    const demoBtn = document.getElementById("ftDemoGirisBtn");
    if (demoBtn) {
      demoBtn.addEventListener("click", function () {
        uyeleriGetir();
        oturumAc(DEMO_UYE.eposta, true);
        window.location.href = "profil.html";
      });
    }

    girisForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const hataEl = document.getElementById("ftGirisHata");
      const eposta = (document.getElementById("girisEposta").value || "").trim().toLowerCase();
      const sifre = document.getElementById("girisSifre").value || "";
      const hatirla = document.getElementById("beniHatirla") ? document.getElementById("beniHatirla").checked : true;

      const uyeler = uyeleriGetir();
      const bulunan = uyeler.find(function (u) {
        return u.eposta.toLowerCase() === eposta && u.sifre === sifre;
      });
      if (!bulunan) {
        if (hataEl) {
          hataEl.textContent = "E-posta veya şifre hatalı. Demo hesap: orhan@ferhatturizm.com / Ferhat2026!";
          hataEl.classList.remove("d-none");
        }
        return;
      }
      oturumAc(bulunan.eposta, hatirla);
      window.location.href = "profil.html";
    });
  }

  // 39D. PROFIL.HTML — Panel kontrolcüsü js/profil.js dosyasına taşındı.
  // Profilin ihtiyaç duyduğu ortak yardımcılar burada tek noktadan açılır.
  Object.assign(window.ftAuth, {
    oturumAc: oturumAc,
    oturumKapat: oturumKapat,
    demoGiris: function () {
      uyeleriGetir();
      oturumAc(DEMO_UYE.eposta, true);
      navbarAuthSenkronize();
      return DEMO_UYE;
    },
    navbarSenkronize: navbarAuthSenkronize,
    basHarf: basHarf,
    lsOku: lsOku,
    lsYaz: lsYaz,
    favorileriGetir: function () { return favoriler; },
    favoriSil: function (i) {
      favoriler.splice(i, 1);
      lsYaz("ft_favori_turlar", favoriler);
      kartDurumlariniYansit();
    },
    rezervasyonIptal: function (pnr) {
      const tum = rezervasyonlariGetir();
      const hedef = tum.find(function (x) { return x.pnr === pnr; });
      if (!hedef) return false;
      hedef.aktif = false;
      hedef.durum = "İptal Edildi";
      lsYaz("ft_rezervasyonlar", tum);
      return true;
    },
    yolculariKaydet: function (liste) { lsYaz("ft_kayitli_yolcular", liste); }
  });

  // 41. Şube "Şu An Açık / Kapalı" Rozeti (yerel saat dilimine göre, dakikada bir güncellenir)
  const subeDurumlari = document.querySelectorAll("[data-sube-saat]");
  if (subeDurumlari.length) {
    const ACILIS = 9, KAPANIS = 19;
    const subeDurumGuncelle = function () {
      subeDurumlari.forEach(function (el) {
        let saat, dakika;
        try {
          const parcalar = new Intl.DateTimeFormat("en-GB", { timeZone: el.dataset.subeSaat, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
          saat = +parcalar.find(function (p) { return p.type === "hour"; }).value;
          dakika = parcalar.find(function (p) { return p.type === "minute"; }).value;
        } catch (e) { return; }
        // data-sube-acilis="08:30" data-sube-kapanis="20:00" (yoksa 09:00–19:00); "24" → kesintisiz açık
        const dk = function (m) { const p = String(m).split(":"); return (+p[0]) * 60 + (+(p[1] || 0)); };
        const tamGun = el.dataset.subeAcilis === "24";
        const acilisDk = tamGun ? 0 : dk(el.dataset.subeAcilis || ACILIS + ":00");
        const kapanisDk = tamGun ? 1440 : dk(el.dataset.subeKapanis || KAPANIS + ":00");
        const simdiDk = saat * 60 + (+dakika);
        const acik = tamGun || (simdiDk >= acilisDk && simdiDk < kapanisDk);
        el.classList.toggle("acik", acik);
        el.classList.toggle("kapali", !acik);
        const acilisMetni = el.dataset.subeAcilis || "09:00";
        el.textContent = cev(acik ? (tamGun ? "7/24 açık" : "Şu an açık") : "Şu an kapalı") + " · " + cev("yerel") + " " + String(saat).padStart(2, "0") + ":" + dakika +
          (acik ? "" : " · " + (acilisMetni === "09:00" ? cev("09:00'da açılır") : cev("açılış") + " " + acilisMetni));
      });
    };
    subeDurumGuncelle();
    setInterval(subeDurumGuncelle, 60000);
    window.addEventListener("ft:dilDegisti", subeDurumGuncelle);
  }


  // 41B. ŞEHİRLER v3: canlı yerel saat + yapışkan gezinti çubuğunda scroll-spy & ilerleme
  const sehirSaatleri = document.querySelectorAll("[data-sehir-saat]");
  if (sehirSaatleri.length) {
    const saatYaz = function () {
      sehirSaatleri.forEach(function (el) {
        try {
          el.textContent = new Intl.DateTimeFormat("tr-TR", { timeZone: el.dataset.sehirSaat, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
        } catch (e) {}
      });
    };
    saatYaz();
    setInterval(saatYaz, 30000);
  }

  const sacLinkler = document.querySelectorAll(".sac-link[data-sac]");
  if (sacLinkler.length) {
    const sacBolumler = Array.from(sacLinkler).map(function (l) { return document.getElementById(l.dataset.sac); }).filter(Boolean);
    const sacIlerleme = document.getElementById("sacIlerleme");
    let sacKare = 0;
    const sacGuncelle = function () {
      sacKare = 0;
      const esik = window.innerHeight * 0.35;
      let aktif = null;
      sacBolumler.forEach(function (b) { if (b.getBoundingClientRect().top <= esik) aktif = b.id; });
      sacLinkler.forEach(function (l) {
        const evet = l.dataset.sac === aktif;
        l.classList.toggle("aktif", evet);
        if (evet) l.setAttribute("aria-current", "location"); else l.removeAttribute("aria-current");
      });
      if (sacIlerleme && sacBolumler.length) {
        const ilk = sacBolumler[0].getBoundingClientRect().top + window.scrollY - esik;
        const son = sacBolumler[sacBolumler.length - 1].getBoundingClientRect().top + window.scrollY - esik;
        const oran = Math.min(1, Math.max(0, (window.scrollY - ilk) / Math.max(1, son - ilk)));
        sacIlerleme.style.width = (oran * 100).toFixed(1) + "%";
      }
      // Mobilde etkin hapı görünür alana kaydır
      const aktifLink = document.querySelector(".sac-link.aktif");
      const kap = aktifLink && aktifLink.parentElement;
      if (kap && kap.scrollWidth > kap.clientWidth) {
        const hedef = aktifLink.offsetLeft - (kap.clientWidth - aktifLink.offsetWidth) / 2;
        if (Math.abs(kap.scrollLeft - hedef) > 8) kap.scrollTo({ left: hedef, behavior: "smooth" });
      }
    };
    window.addEventListener("scroll", function () { if (!sacKare) sacKare = requestAnimationFrame(sacGuncelle); }, { passive: true });
    window.addEventListener("resize", sacGuncelle, { passive: true });
    sacGuncelle();
  }


  // 42. Mobilde Yüzen Butonlar: aşağı kaydırırken içerikten çekilir, yukarı kaydırınca geri gelir
  const mobilSorgu = window.matchMedia("(max-width: 767.98px)");
  let sonKaydirma = window.scrollY;
  let yuzenKareIstegi = 0;
  window.addEventListener("scroll", function () {
    if (yuzenKareIstegi) return;
    yuzenKareIstegi = requestAnimationFrame(function () {
      yuzenKareIstegi = 0;
      const y = window.scrollY;
      const asagi = y > sonKaydirma + 4;
      const yukari = y < sonKaydirma - 4;
      if (!mobilSorgu.matches || y < 240 || yukari) document.body.classList.remove("ft-yuzen-cekil");
      else if (asagi) document.body.classList.add("ft-yuzen-cekil");
      sonKaydirma = y;
    });
  }, { passive: true });


  // =========================================================================
  // 43. ORTAK UÇAK SİMGESİ (sayfa geçişleri perdesiz; yalnızca açılış preloader'ı)
  // =========================================================================
  const UCAK_YOLU = "M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z";

  // =========================================================================
  // 44. HAREKET KATMANI v2: UÇUŞ ROTASI AYIRICILARI, HERO BULUTLARI,
  //     BAŞLIK ÇİZGİLERİ, KART PARILTISI & ALTBİLGİ JETİ
  // =========================================================================

  // 44A. Uçuş rotası ayırıcısı: kaydırdıkça altın rota çizilir, uçak rotada ilerler
  const rotaAyiricilar = Array.from(document.querySelectorAll(".ft-rota-ayirici"));
  rotaAyiricilar.forEach(function (el) {
    const k = el.getAttribute("data-kalkis") || "GYD";
    const v = el.getAttribute("data-varis") || "DXB";
    const yol = "M60 104 C 330 4, 870 4, 1140 104";
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", k + " – " + v + " uçuş rotası");
    el.innerHTML =
      '<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<path class="ftr-iz" d="' + yol + '"/>' +
      '<path class="ftr-cizgi" d="' + yol + '" pathLength="1000"/>' +
      '<circle class="ftr-nokta" cx="60" cy="104" r="7"/><circle class="ftr-nokta ftr-nokta-varis" cx="1140" cy="104" r="7"/>' +
      '<circle class="ftr-hale" cx="1140" cy="104" r="7"/>' +
      '<text class="ftr-kod" x="60" y="134" text-anchor="middle">' + k + '</text>' +
      '<text class="ftr-kod" x="1140" y="134" text-anchor="middle">' + v + '</text>' +
      '<g class="ftr-ucak"><path d="' + UCAK_YOLU + '" transform="translate(-15 -15) scale(1.25)"/></g>' +
      "</svg>";
    el._yol = el.querySelector(".ftr-cizgi");
    el._ucak = el.querySelector(".ftr-ucak");
    el._uzunluk = el._yol.getTotalLength();
  });

  // Ölçümler (olcumler) yazmalardan önce toplu alınır; böylece kare başına tek yerleşim hesabı yapılır
  function rotaAyiriciCiz(olcumler, vh) {
    const sakin = document.body.classList.contains("ft-sakin-mod");
    rotaAyiricilar.forEach(function (el, i) {
      const r = olcumler[i];
      if (r.bottom < -50 || r.top > vh + 50) return;
      // Ayırıcının merkezi ekranın %88'inden %30'una gelene kadar rota tamamlanır
      const merkez = r.top + r.height / 2;
      let p = sakin ? 1 : (vh * 0.88 - merkez) / (vh * 0.58);
      p = Math.max(0, Math.min(1, p));
      if (el._p === p) return; // ilerleme değişmediyse DOM'a dokunma
      el._p = p;
      el._yol.style.strokeDashoffset = String(1000 * (1 - p));
      const L = el._uzunluk;
      const n1 = el._yol.getPointAtLength(L * Math.min(p, 0.995));
      const n2 = el._yol.getPointAtLength(L * Math.min(p + 0.005, 1));
      const aci = Math.atan2(n2.y - n1.y, n2.x - n1.x) * 180 / Math.PI + 90;
      el._ucak.setAttribute("transform", "translate(" + n1.x.toFixed(1) + " " + n1.y.toFixed(1) + ") rotate(" + aci.toFixed(1) + ")");
      el.classList.toggle("vardi", p >= 0.995);
    });
  }

  // 44B. Hero bulut katmanları + kaydırma parallaxı (ana vitrin ve tüm iç sayfa vitrinleri)
  const BULUT = '<svg viewBox="0 0 220 80"><path fill="currentColor" d="M30 70h150a30 30 0 0 0 2-60 42 42 0 0 0-78-6A32 32 0 0 0 52 30a22 22 0 0 0-22 40z"/></svg>';
  const vitrinler = Array.from(document.querySelectorAll("#anaVitrin, .sayfa-vitrini"));
  vitrinler.forEach(function (v) {
    ["ft-bulut-1", "ft-bulut-2", "ft-bulut-3"].forEach(function (s) {
      const b = document.createElement("span");
      b.className = "ft-bulut " + s;
      b.setAttribute("aria-hidden", "true");
      b.innerHTML = BULUT;
      v.appendChild(b);
    });
  });

  let hareketKare = 0;
  function hareketKatmaniCiz() {
    hareketKare = 0;
    const y = window.scrollY;
    const vh = window.innerHeight;
    // 1) okuma
    const vitrinOlcu = vitrinler.map(function (v) { return [v.offsetTop, v.offsetHeight]; });
    const rotaOlcu = rotaAyiricilar.map(function (el) { return el.getBoundingClientRect(); });
    // 2) yazma
    vitrinler.forEach(function (v, i) {
      if (y < vitrinOlcu[i][0] + vitrinOlcu[i][1]) v.style.setProperty("--vitrin-kaydir", (y - vitrinOlcu[i][0]).toFixed(1));
    });
    rotaAyiriciCiz(rotaOlcu, vh);
  }
  window.addEventListener("scroll", function () {
    if (!hareketKare) hareketKare = requestAnimationFrame(hareketKatmaniCiz);
  }, { passive: true });
  window.addEventListener("resize", hareketKatmaniCiz, { passive: true });
  hareketKatmaniCiz();

  // 44C. Bölüm başlıkları görünür olunca: rozet kayar, altın çizgi çizilir
  // 44D. Ek kart/öğe tipleri için kademeli giriş (Bölüm 22 motorunu genişletir)
  if ("IntersectionObserver" in window) {
    const baslikGoz = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("baslik-gorunur"); baslikGoz.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll(".bolum-baslik, .bolum-baslik-alani").forEach(function (b) {
      b.classList.add("baslik-hazir");
      baslikGoz.observe(b);
    });

    const ekGoz = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("animasyon-gorunur"); ekGoz.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    const ekGruplar = [".ft-guven-serit > li", ".kayip-kisayollar > li", ".td-zaman-cizelgesi > li", ".td-ozet-serit > li",
      ".sehir-bilgi-kutu", ".ft-nasil-adim", ".altbilgi-sube-kart", ".sss-akordeon .accordion-item"];
    ekGruplar.forEach(function (sec) {
      document.querySelectorAll(sec).forEach(function (el, i) {
        if (el.classList.contains("animasyon-hazir")) return;
        el.style.setProperty("--stagger-gecikme", ((i % 6) * 70) + "ms");
        el.classList.add("animasyon-hazir");
        ekGoz.observe(el);
      });
    });
  }

  // 44E. Kartlarda altın parıltı süpürmesi (hover'da çapraz ışık geçer)
  document.querySelectorAll(".tur-karti, .filo-karti, .blog-karti, .personel-karti, .ilan-karti, .sigorta-paket-kart, .sehir-yer-karti, .kabin-hizmet-kart, .td-benzer-kart, .ayricalik-karti").forEach(function (k) {
    if (getComputedStyle(k).position === "static") k.style.position = "relative";
    const p = document.createElement("span");
    p.className = "ft-parilti";
    p.setAttribute("aria-hidden", "true");
    k.appendChild(p);
  });

  // 44F. Altbilgi üst çizgisinde tur atan küçük jet
  const altbilgi = document.querySelector(".site-altbilgi");
  if (altbilgi) {
    const aj = document.createElement("span");
    aj.className = "ft-altbilgi-jet";
    aj.setAttribute("aria-hidden", "true");
    aj.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="' + UCAK_YOLU + '" transform="rotate(90 12 12)"/></svg>';
    altbilgi.appendChild(aj);
  }

});
