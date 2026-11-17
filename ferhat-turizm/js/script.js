// Ferhat Turizm — Temel Ön-Yüz İşlemleri
// Samsun Üniversitesi İleri CSS Dersi Uygulaması

document.addEventListener("DOMContentLoaded", function () {
  // 1. Arama Formu Sekme Değişimi
  const sekmeButonlari = document.querySelectorAll(".arama-sekme-buton");
  sekmeButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
      sekmeButonlari.forEach(function (b) { b.classList.remove("aktif"); });
      this.classList.add("aktif");
    });
  });

  // 2. Koltuk ve Tarife Hesaplama (Bilet Detay Sayfası)
  const koltuklar = document.querySelectorAll(".koltuk-ogesi:not(.dolu)");
  const seciliKoltukSayisiEl = document.getElementById("seciliKoltukSayisi");
  const toplamTutarEl = document.getElementById("toplamTutarGostergesi");
  const secilenKoltukNoEl = document.getElementById("secilenKoltukNumarasi");
  const tarifeKartlari = document.querySelectorAll(".tarife-karti");
  const ekstraKutulari = document.querySelectorAll(".ekstra-karti input[type='checkbox']");

  let secilenKoltuklar = ["4A"];
  let seciliTarifeFiyati = 120; // Avantaj Plus
  const harcBedeli = 25;

  function tutarGuncelle() {
    if (!toplamTutarEl) return;
    let ekstralar = 0;
    ekstraKutulari.forEach(function (chk) {
      if (chk.checked) {
        if (chk.name === "ekstra_transfer") ekstralar += 35;
        if (chk.name === "ekstra_bagaj") ekstralar += 20;
        if (chk.name === "ekstra_sigorta") ekstralar += 15;
        if (chk.name === "ekstra_yemek") ekstralar += 10;
      }
    });

    const koltukSayisi = Math.max(1, secilenKoltuklar.length);
    const toplam = (koltukSayisi * seciliTarifeFiyati) + harcBedeli + ekstralar;
    toplamTutarEl.textContent = "$" + toplam;
  }

  tarifeKartlari.forEach(function (kart) {
    kart.addEventListener("click", function () {
      tarifeKartlari.forEach(function (k) { k.classList.remove("aktif"); });
      this.classList.add("aktif");
      const fiyatMetin = this.querySelector(".tarife-fiyat");
      if (fiyatMetin) {
        seciliTarifeFiyati = parseInt(fiyatMetin.textContent.replace("$", "").trim()) || 120;
      }
      tutarGuncelle();
    });
  });

  ekstraKutulari.forEach(function (chk) {
    chk.addEventListener("change", tutarGuncelle);
  });

  koltuklar.forEach(function (koltuk) {
    koltuk.addEventListener("click", function () {
      const koltukNo = this.getAttribute("data-koltuk-no");

      if (this.classList.contains("secili")) {
        this.classList.remove("secili");
        secilenKoltuklar = secilenKoltuklar.filter(function (k) { return k !== koltukNo; });
      } else {
        this.classList.add("secili");
        secilenKoltuklar.push(koltukNo);
      }

      if (seciliKoltukSayisiEl) {
        seciliKoltukSayisiEl.textContent = secilenKoltuklar.length;
      }
      if (secilenKoltukNoEl) {
        secilenKoltukNoEl.textContent = secilenKoltuklar.length > 0 ? secilenKoltuklar.join(", ") : "-";
      }
      tutarGuncelle();
    });
  });

  // 3. Google Haritalar Şube Seçici Etkileşimi (İletişim Sayfası)
  const googleHaritaSekmeleri = document.querySelectorAll(".google-harita-sekme");
  const googleHaritaIframe = document.getElementById("googleHaritaIframe");
  const haritaSubeBaslik = document.getElementById("haritaSubeBaslik");
  const haritaSubeAdres = document.getElementById("haritaSubeAdres");
  const haritaSubeTel = document.getElementById("haritaSubeTel");
  const haritaYolTarifi = document.getElementById("haritaYolTarifi");

  const subeVerileri = {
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

  if (googleHaritaSekmeleri.length > 0 && googleHaritaIframe) {
    googleHaritaSekmeleri.forEach(function (sekme) {
      sekme.addEventListener("click", function () {
        googleHaritaSekmeleri.forEach(function (s) { s.classList.remove("aktif"); });
        this.classList.add("aktif");

        const sehirKey = this.getAttribute("data-sehir");
        const veri = subeVerileri[sehirKey];

        if (veri) {
          googleHaritaIframe.src = veri.embedUrl;
          if (haritaSubeBaslik) haritaSubeBaslik.textContent = veri.baslik;
          if (haritaSubeAdres) haritaSubeAdres.textContent = veri.adres;
          if (haritaSubeTel) {
            haritaSubeTel.textContent = "📞 " + veri.tel;
            haritaSubeTel.href = veri.telHref;
          }
          if (haritaYolTarifi) haritaYolTarifi.href = veri.yolTarifiUrl;
        }
      });
    });
  }
});
