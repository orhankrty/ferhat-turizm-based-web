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
});
