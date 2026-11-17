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

});
