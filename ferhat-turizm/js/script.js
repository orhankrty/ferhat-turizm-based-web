// Ferhat Turizm — Temel Ön-Yüz İşlemleri
// Samsun Üniversitesi İleri CSS Dersi Uygulaması

document.addEventListener("DOMContentLoaded", function () {
  // 1. Arama Formu Sekme Değişimi (Anasayfa)
  const sekmeButonlari = document.querySelectorAll(".arama-sekme-buton");
  sekmeButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
      sekmeButonlari.forEach(function (b) { b.classList.remove("aktif"); });
      this.classList.add("aktif");
    });
  });

  // 2. Seyahat Türü Sekmeleri (Bilet Detay Sayfası)
  const seferTipSekmeleri = document.querySelectorAll(".sefer-tip-sekme");
  seferTipSekmeleri.forEach(function (sekme) {
    sekme.addEventListener("click", function () {
      seferTipSekmeleri.forEach(function (s) { s.classList.remove("aktif"); });
      this.classList.add("aktif");
    });
  });

  // 3. Gün İçi Alternatif Sefer Kartı Seçimi (Bilet Detay)
  const seferSecenekKartlari = document.querySelectorAll(".sefer-secenek-karti");
  const aktifSeferKoduEl = document.getElementById("aktifSeferKoduGosterge");
  const aktifKalkisSaatiEl = document.getElementById("aktifKalkisSaatiGosterge");
  const aktifVarisSaatiEl = document.getElementById("aktifVarisSaatiGosterge");
  const ozetSeferKodEl = document.getElementById("ozetSeferKodGosterge");
  const ozetBazFiyatEl = document.getElementById("ozetBazFiyat");

  let seciliBazFiyat = 120; // FT-302 Başlangıç Baz Fiyatı

  seferSecenekKartlari.forEach(function (kart) {
    kart.addEventListener("click", function () {
      seferSecenekKartlari.forEach(function (k) { k.classList.remove("aktif"); });
      this.classList.add("aktif");

      const seferKodu = this.getAttribute("data-sefer-kod");
      const fiyat = parseInt(this.getAttribute("data-fiyat")) || 120;
      const kalkis = this.getAttribute("data-kalkis");
      const varis = this.getAttribute("data-varis");

      seciliBazFiyat = fiyat;

      if (aktifSeferKoduEl) aktifSeferKoduEl.textContent = seferKodu;
      if (aktifKalkisSaatiEl) aktifKalkisSaatiEl.textContent = kalkis;
      if (aktifVarisSaatiEl) aktifVarisSaatiEl.textContent = varis;
      if (ozetSeferKodEl) ozetSeferKodEl.textContent = seferKodu + " (" + kalkis + ")";
      if (ozetBazFiyatEl) ozetBazFiyatEl.textContent = "$" + seciliBazFiyat;

      tutarGuncelle();
    });
  });

  // 4. Koltuk, Tarife ve Ekstra Hesaplama (Bilet Detay Sayfası)
  const koltuklar = document.querySelectorAll(".koltuk-ogesi:not(.dolu)");
  const seciliKoltukSayisiEl = document.getElementById("seciliKoltukSayisi");
  const toplamTutarEl = document.getElementById("toplamTutarGostergesi");
  const secilenKoltukNoEl = document.getElementById("secilenKoltukNumarasi");
  const tarifeKartlari = document.querySelectorAll(".tarife-karti");
  const ekstraKutulari = document.querySelectorAll(".ekstra-karti input[type='checkbox']");
  const ozetEkstraFiyatEl = document.getElementById("ozetEkstraFiyat");

  // Kupon Elementleri
  const kuponInput = document.getElementById("kuponInput");
  const kuponUygulaButon = document.getElementById("kuponUygulaButon");
  const kuponSatiri = document.getElementById("kuponSatiri");
  const kuponMesaj = document.getElementById("kuponMesaj");

  let secilenKoltuklar = ["4A"];
  let tarifeFarki = 0;
  let kuponIndirimi = 0;
  const harcBedeli = 25;

  function tutarGuncelle() {
    if (!toplamTutarEl) return;

    let ekstralar = 0;
    ekstraKutulari.forEach(function (chk) {
      if (chk.checked) {
        const ucret = parseInt(chk.getAttribute("data-ucret")) || 0;
        ekstralar += ucret;
      }
    });

    if (ozetEkstraFiyatEl) {
      ozetEkstraFiyatEl.textContent = "$" + ekstralar;
    }

    const koltukSayisi = Math.max(1, secilenKoltuklar.length);
    const birimBilet = seciliBazFiyat + tarifeFarki;

    if (ozetBazFiyatEl) {
      ozetBazFiyatEl.textContent = "$" + birimBilet;
    }

    let toplam = (koltukSayisi * birimBilet) + harcBedeli + ekstralar - kuponIndirimi;
    if (toplam < 0) toplam = 0;

    toplamTutarEl.textContent = "$" + toplam;
  }

  // Tarife Kartı Etkileşimi
  tarifeKartlari.forEach(function (kart) {
    kart.addEventListener("click", function () {
      tarifeKartlari.forEach(function (k) { k.classList.remove("aktif"); });
      this.classList.add("aktif");

      const fark = parseInt(this.getAttribute("data-tarife-fark")) || 0;
      tarifeFarki = fark;
      tutarGuncelle();
    });
  });

  // Ekstra Checkbox Değişimi
  ekstraKutulari.forEach(function (chk) {
    chk.addEventListener("change", tutarGuncelle);
  });

  // Koltuk Seçim Etkileşimi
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

  // 5. Promosyon Kuponu Uygulama Mantığı
  if (kuponUygulaButon && kuponInput) {
    kuponUygulaButon.addEventListener("click", function () {
      const kod = kuponInput.value.trim().toUpperCase();

      if (kod === "FERHAT2026") {
        kuponIndirimi = 20;
        if (kuponSatiri) kuponSatiri.classList.remove("d-none");
        if (kuponMesaj) {
          kuponMesaj.innerHTML = "🎉 <strong>Tebrikler!</strong> FERHAT2026 kuponuyla $20 indirim uygulandı.";
          kuponMesaj.className = "small mt-1 text-success fw-bold";
        }
        tutarGuncelle();
      } else if (kod === "") {
        if (kuponMesaj) {
          kuponMesaj.textContent = "Lütfen bir kupon kodu giriniz.";
          kuponMesaj.className = "small mt-1 text-danger";
        }
      } else {
        if (kuponMesaj) {
          kuponMesaj.textContent = "Geçersiz veya süresi dolmuş kupon kodu. İpucu: FERHAT2026";
          kuponMesaj.className = "small mt-1 text-danger";
        }
      }
    });
  }

  // 6. Sefer Yenile Butonu (Arama Formu Simülasyonu)
  const seferGuncelleBtn = document.getElementById("seferGuncelleButon");
  if (seferGuncelleBtn) {
    seferGuncelleBtn.addEventListener("click", function () {
      const orjinalMetin = this.innerHTML;
      this.innerHTML = "⏳ Seferler Güncelleniyor...";
      this.disabled = true;

      setTimeout(function () {
        if (seferGuncelleBtn) {
          seferGuncelleBtn.innerHTML = "✓ Seferler Güncellendi!";
          seferGuncelleBtn.className = "btn btn-success w-100 fw-bold py-2";

          setTimeout(function () {
            seferGuncelleBtn.innerHTML = orjinalMetin;
            seferGuncelleBtn.className = "btn btn-warning w-100 fw-bold text-dark py-2";
            seferGuncelleBtn.disabled = false;
          }, 1500);
        }
      }, 600);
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

  // 8. Minimal Navbar Site İçi Hızlı Arama Etkileşimi
  const navAramaKutulari = document.querySelectorAll(".nav-arama-kutusu");

  const siteAramaIndeksi = [
    { baslik: "Bakü Seferleri & Başkent Şubesi", url: "subeler-rotalar.html", etiket: "Başkent", simge: "🇦🇿", anahtarlar: "baku azerbaycan nizami sehir rota ucus" },
    { baslik: "Dubai VIP Seferleri & T3 Masası", url: "subeler-rotalar.html", etiket: "Başkent", simge: "🇦🇪", anahtarlar: "dubai bae körfez dxb kule sheikh zayed" },
    { baslik: "Riyad Karayolu & Hava Üssü", url: "subeler-rotalar.html", etiket: "Başkent", simge: "🇸🇦", anahtarlar: "riyad riyadh suudi arabistan kral fahd" },
    { baslik: "Kahire Seferleri & Nil Masası", url: "subeler-rotalar.html", etiket: "Başkent", simge: "🇪🇬", anahtarlar: "kahire cairo misir nil tahrir" },
    { baslik: "Bilet Al & Rezervasyon Motoru", url: "bilet-detay.html", etiket: "Bilet", simge: "✈️", anahtarlar: "bilet al rezervasyon koltuk secimi tarife ucus sefer kupon promosyon" },
    { baslik: "Turlar & Seyahat Kategorileri", url: "turlar.html", etiket: "Turlar", simge: "🌟", anahtarlar: "tur gezi kultur ekspres kombine paket rota kategori" },
    { baslik: "Filomuz (3 Uçak & 80 VIP Araç)", url: "filomuz.html", etiket: "Filo", simge: "🚌", anahtarlar: "filo ucak travego otobus mercedes tourismo vip a320neo cabin" },
    { baslik: "Bölgesel Şubelerimiz & Google Harita", url: "subeler-rotalar.html", etiket: "Şubeler", simge: "📍", anahtarlar: "sube subelerimiz harita adres telefon iletisim mudurluk" },
    { baslik: "Hakkımızda & Kurumsal Vizyon", url: "hakkimizda.html", etiket: "Kurumsal", simge: "🏛️", anahtarlar: "hakkimizda tarihce vizyon misyon degerler kalite" },
    { baslik: "Sıkça Sorulan Sorular & Bagaj", url: "sss.html", etiket: "Yardım", simge: "❓", anahtarlar: "sss soru cevap bagaj vize iptal kurallar yardim checkin" },
    { baslik: "İletişim Masası & 7/24 Çağrı", url: "iletisim.html", etiket: "İletişim", simge: "📞", anahtarlar: "iletisim destek telefon form eposta cagri merkez ulasim" },
    { baslik: "Rezervasyon Sepeti", url: "sepet.html", etiket: "Sepet", simge: "🛒", anahtarlar: "sepet odeme bilet siparis satin al" },
    { baslik: "Kullanıcı Paneli & Miller", url: "profil.html", etiket: "Profil", simge: "👤", anahtarlar: "giris profil uyelik miller ferhat miles hesabim gecmis" }
  ];

  navAramaKutulari.forEach(function (kutu) {
    const girdi = kutu.querySelector(".nav-arama-girdi");
    const temizle = kutu.querySelector(".nav-arama-temizle");
    const panel = kutu.querySelector(".nav-arama-sonuc-paneli");

    if (!girdi || !panel) return;

    function panelKapat() {
      panel.style.display = "none";
      panel.innerHTML = "";
    }

    function sonuclariGoster(sorgu) {
      const q = sorgu.trim().toLowerCase();
      if (!q) {
        panelKapat();
        kutu.classList.remove("dolu");
        if (temizle) temizle.style.display = "none";
        return;
      }

      kutu.classList.add("dolu");
      if (temizle) temizle.style.display = "inline-flex";

      const eslesenler = siteAramaIndeksi.filter(function (oge) {
        return oge.baslik.toLowerCase().indexOf(q) !== -1 ||
               oge.etiket.toLowerCase().indexOf(q) !== -1 ||
               oge.anahtarlar.toLowerCase().indexOf(q) !== -1;
      });

      panel.innerHTML = "";

      if (eslesenler.length === 0) {
        const bosP = document.createElement("p");
        bosP.className = "nav-arama-bos-mesaj";
        bosP.textContent = "Eşleşen sonuç bulunamadı: \"" + sorgu + "\"";
        panel.appendChild(bosP);
      } else {
        const baslikDiv = document.createElement("div");
        baslikDiv.className = "nav-arama-sonuc-baslik";
        baslikDiv.textContent = "Önerilen Sonuçlar (" + eslesenler.length + ")";
        panel.appendChild(baslikDiv);

        eslesenler.slice(0, 5).forEach(function (item) {
          const a = document.createElement("a");
          a.href = item.url;
          a.className = "nav-arama-sonuc-oge";
          a.innerHTML = "<span class=\"nav-arama-sonuc-sol\"><span>" + item.simge + "</span><span>" + item.baslik + "</span></span><span class=\"nav-arama-sonuc-etiket\">" + item.etiket + "</span>";
          panel.appendChild(a);
        });
      }

      panel.style.display = "block";
    }

    girdi.addEventListener("input", function () {
      sonuclariGoster(this.value);
    });

    girdi.addEventListener("focus", function () {
      if (this.value.trim().length > 0) {
        sonuclariGoster(this.value);
      }
    });

    girdi.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        const ilkSonuc = panel.querySelector(".nav-arama-sonuc-oge");
        if (ilkSonuc) {
          window.location.href = ilkSonuc.href;
        } else if (this.value.trim().length > 0) {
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
        panelKapat();
        kutu.classList.remove("dolu");
        temizle.style.display = "none";
        girdi.focus();
      });
    }

    document.addEventListener("click", function (e) {
      if (!kutu.contains(e.target)) {
        panelKapat();
      }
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
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        basaDonButonu.classList.add("gorunur");
      } else {
        basaDonButonu.classList.remove("gorunur");
      }
    }, { passive: true });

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

  // 11. Turlar Sayfası Dinamik ve Efektif Filtreleme Motoru
  const turIzgara = document.querySelector(".tur-izgara");
  const turKartlari = document.querySelectorAll(".tur-karti");
  const turAramaGirdi = document.getElementById("turAramaGirdi");
  const turFiyatSurgu = document.getElementById("turFiyatSurgu");
  const turFiyatGosterge = document.getElementById("turFiyatGosterge");
  const sehirKutulari = document.querySelectorAll(".tur-filtre-sehir");
  const ulasimHaplari = document.querySelectorAll(".filtre-hap-buton");
  const turSayacBilgi = document.getElementById("turSayacBilgi");
  const turFiltreSifirla = document.getElementById("turFiltreSifirla");

  if (turKartlari.length && (turAramaGirdi || turFiyatSurgu || sehirKutulari.length || ulasimHaplari.length)) {
    let aktifUlasim = "hepsi";

    function turlariFiltrele() {
      const aramaMetni = turAramaGirdi ? turAramaGirdi.value.trim().toLowerCase() : "";
      const maxFiyat = turFiyatSurgu ? parseInt(turFiyatSurgu.value, 10) : 1000;

      // Seçili şehirler
      const seciliSehirler = [];
      sehirKutulari.forEach(function (chk) {
        if (chk.checked) seciliSehirler.push(chk.value.toLowerCase());
      });

      let gorunenAdet = 0;

      turKartlari.forEach(function (kart) {
        const sehir = (kart.getAttribute("data-sehir") || "").toLowerCase();
        const ulasim = (kart.getAttribute("data-ulasim") || "").toLowerCase();
        const fiyat = parseInt(kart.getAttribute("data-fiyat") || "0", 10);
        const baslik = (kart.querySelector(".tur-baslik") ? kart.querySelector(".tur-baslik").textContent : "").toLowerCase();
        const aciklama = (kart.querySelector(".tur-aciklama") ? kart.querySelector(".tur-aciklama").textContent : "").toLowerCase();

        // 1. Şehir kontrolü: Seçili şehirlerden en az birisi kartın şehirlerinde geçiyor mu?
        let sehirUygun = false;
        if (seciliSehirler.length === 0) {
          sehirUygun = false;
        } else {
          sehirUygun = seciliSehirler.some(function (s) {
            return sehir.includes(s);
          });
        }

        // 2. Ulaşım kontrolü
        let ulasimUygun = true;
        if (aktifUlasim !== "hepsi") {
          ulasimUygun = ulasim.includes(aktifUlasim);
        }

        // 3. Fiyat kontrolü
        const fiyatUygun = fiyat <= maxFiyat;

        // 4. Arama metni kontrolü
        let aramaUygun = true;
        if (aramaMetni) {
          aramaUygun = baslik.includes(aramaMetni) || aciklama.includes(aramaMetni) || sehir.includes(aramaMetni);
        }

        if (sehirUygun && ulasimUygun && fiyatUygun && aramaUygun) {
          kart.style.display = "";
          gorunenAdet++;
        } else {
          kart.style.display = "none";
        }
      });

      // Sayaç metnini güncelle
      if (turSayacBilgi) {
        turSayacBilgi.textContent = "Toplam " + gorunenAdet + " Seçkin Tur & Sefer";
      }

      // Eğer hiç sonuç yoksa uyarı kutusu göster/gizle
      let bosMesaj = document.getElementById("turBosMesaj");
      if (gorunenAdet === 0) {
        if (!bosMesaj && turIzgara) {
          bosMesaj = document.createElement("div");
          bosMesaj.id = "turBosMesaj";
          bosMesaj.className = "alert alert-warning text-center w-100 py-4";
          bosMesaj.innerHTML = "<strong>Filtreleme kriterlerinize uygun tur bulunamadı.</strong><br><small class='text-muted'>Lütfen fiyat aralığını genişletin veya şehir seçimlerini kontrol edin.</small><br><button type='button' class='btn btn-sm btn-outline-dark mt-3' id='turBosSifirlaBtn'>Filtreleri Sıfırla</button>";
          turIzgara.parentNode.insertBefore(bosMesaj, turIzgara.nextSibling);

          const bosSifirlaBtn = document.getElementById("turBosSifirlaBtn");
          if (bosSifirlaBtn) {
            bosSifirlaBtn.addEventListener("click", filtreleriSifirla);
          }
        } else if (bosMesaj) {
          bosMesaj.style.display = "block";
        }
      } else if (bosMesaj) {
        bosMesaj.style.display = "none";
      }
    }

    function filtreleriSifirla(e) {
      if (e) e.preventDefault();
      if (turAramaGirdi) turAramaGirdi.value = "";
      if (turFiyatSurgu) {
        turFiyatSurgu.value = "800";
        if (turFiyatGosterge) turFiyatGosterge.textContent = "$800";
      }
      sehirKutulari.forEach(function (chk) { chk.checked = true; });
      ulasimHaplari.forEach(function (hap) {
        hap.classList.remove("aktif");
        if (hap.getAttribute("data-ulasim") === "hepsi") hap.classList.add("aktif");
      });
      aktifUlasim = "hepsi";
      turlariFiltrele();
    }

    if (turAramaGirdi) {
      turAramaGirdi.addEventListener("input", turlariFiltrele);
    }

    if (turFiyatSurgu) {
      turFiyatSurgu.addEventListener("input", function () {
        if (turFiyatGosterge) turFiyatGosterge.textContent = "$" + this.value;
        turlariFiltrele();
      });
    }

    sehirKutulari.forEach(function (chk) {
      chk.addEventListener("change", turlariFiltrele);
    });

    ulasimHaplari.forEach(function (hap) {
      hap.addEventListener("click", function () {
        ulasimHaplari.forEach(function (h) { h.classList.remove("aktif"); });
        this.classList.add("aktif");
        aktifUlasim = this.getAttribute("data-ulasim") || "hepsi";
        turlariFiltrele();
      });
    });

    if (turFiltreSifirla) {
      turFiltreSifirla.addEventListener("click", filtreleriSifirla);
    }
  }

  // 12. Frontend Dil Seçici Etkileşimi ve Hafıza (localStorage)
  const dilSecenekleri = document.querySelectorAll(".nav-dil-secenek");
  const dilAktifBayraklar = document.querySelectorAll(".nav-dil-aktif-bayrak");
  const dilAktifKodlar = document.querySelectorAll(".nav-dil-aktif-kod");

  function dilDegistir(dilKod, dilBayrak, dilAd, bildirimGoster) {
    dilAktifBayraklar.forEach(function (el) { el.textContent = dilBayrak; });
    dilAktifKodlar.forEach(function (el) { el.textContent = dilKod; });

    dilSecenekleri.forEach(function (btn) {
      if ((btn.getAttribute("data-kod") || "").toUpperCase() === dilKod.toUpperCase()) {
        btn.classList.add("aktif");
      } else {
        btn.classList.remove("aktif");
      }
    });

    try {
      localStorage.setItem("ferhat_turizm_secili_dil", JSON.stringify({
        kod: dilKod,
        bayrak: dilBayrak,
        ad: dilAd
      }));
    } catch (e) {}

    if (bildirimGoster) {
      dilBildirimiGoster(dilBayrak, dilAd);
    }
  }

  function dilBildirimiGoster(bayrak, ad) {
    let bildirim = document.getElementById("navDilBildirim");
    if (!bildirim) {
      bildirim = document.createElement("div");
      bildirim.id = "navDilBildirim";
      bildirim.className = "nav-dil-bildirim";
      document.body.appendChild(bildirim);
    }
    bildirim.innerHTML = `<span>${bayrak}</span> Dil seçimi güncellendi: <strong>${ad}</strong> <small style="color:var(--vurgu-renk);">(Frontend)</small>`;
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
});
