// Ferhat Turizm — Tek Tip İnce Çizgili Monokrom Vektör İkon Sistemi (1.65px stroke)
// 21 sayfada renkli sistem emojilerinin oluşturduğu görsel karmaşayı tek lüks dile dönüştürür.

(function () {
  "use strict";

  const PATHS = {
    ucak: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    kalkis: '<path d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z"/>',
    otobus: '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    yildiz: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    parilti: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
    harita: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
    sehir: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    sube: '<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/>',
    blog: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8M10 10h8M10 14h4"/>',
    kalkan: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    kurumsal: '<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    ekip: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    odul: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    kariyer: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    telefon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    anket: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    soru: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    belge: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    arama: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    sepet: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    bilet: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    pusula: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    hava: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    bulut: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    vize: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2M7 16h10"/>',
    valiz: '<rect x="6" y="7" width="12" height="14" rx="2"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',
    hediye: '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    saat: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    konum: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    kilit: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    kart: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
    eposta: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    kopyala: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    indir: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    yenile: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/>',
    goz: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    kalem: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    kalp: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    terazi: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    kure: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
    tac: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
    koltuk: '<path d="M6 19v2M18 19v2M4 11V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4"/><path d="M2 14a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3Z"/>',
    uyari: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    tik: '<polyline points="20 6 9 17 4 12"/>',
    kullanici: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    yemek: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    radar: '<path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/>',
    kur: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9A2 2 0 0 0 13 8h-2a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-1.8-1"/><path d="M12 6v2m0 8v2"/>',
    hiz: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    okCapraz: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
    kahve: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>',
    araba: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.7-3.6A2 2 0 0 0 13.7 6H7.3a2 2 0 0 0-1.6.8L3 10.5 1.6 11A2 2 0 0 0 1 12.4V16c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6"/>',
    sohbet: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    ekran: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    ampul: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
    saglik: '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/><path d="M12 10v5M9.5 12.5h5"/>',
    tekne: '<path d="M2 21c1.3 0 1.3-1 2.7-1s1.3 1 2.6 1 1.4-1 2.7-1 1.3 1 2.7 1 1.3-1 2.6-1 1.4 1 2.7 1 1.3-1 2.7-1"/><path d="M4 17 3 14h18l-2 3"/><path d="M12 2v12"/><path d="M12 3l6 9h-6"/>',
    kep: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    cerez: '<circle cx="12" cy="12" r="10"/><circle cx="8.5" cy="9" r="1"/><circle cx="15" cy="10" r="1"/><circle cx="10" cy="15" r="1"/><circle cx="15.5" cy="15" r="1"/>',
    piramit: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 3l3 17"/>',
    zil: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    hesap: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
    gozKapali: '<path d="M9.9 4.2A10.4 10.4 0 0 1 12 4c7 0 10 8 10 8a17.6 17.6 0 0 1-3.2 4.3"/><path d="M6.6 6.6A17.4 17.4 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><line x1="2" y1="2" x2="22" y2="22"/>'
  };

  function ftIkon(ad, boyut) {
    const p = PATHS[ad] || PATHS.parilti;
    const s = boyut || 16;
    return '<svg class="ft-svg-ikon" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  window.FT_IKONLAR = PATHS;
  window.ftIkon = ftIkon;

  // Renkli sistem emojilerini zarif monokrom SVG ikonlara eşleyen harita
  const EMOJI_ESLE = {
    "✈️": "ucak", "✈": "ucak", "🛫": "kalkis", "🚌": "otobus", "🚐": "otobus",
    "🌟": "yildiz", "⭐": "yildiz", "✨": "parilti", "🗺️": "harita", "🗺": "harita",
    "🏙️": "sehir", "🏙": "sehir", "🏢": "sube", "📰": "blog", "🛡️": "kalkan", "🛡": "kalkan",
    "🏛️": "kurumsal", "🏛": "kurumsal", "👨‍✈️": "ekip", "🤝": "ekip", "🏆": "odul",
    "💼": "kariyer", "📞": "telefon", "📲": "telefon", "📱": "telefon", "📊": "anket",
    "❓": "soru", "📜": "belge", "📄": "belge", "🔍": "arama", "🛒": "sepet",
    "🎫": "bilet", "🎟️": "bilet", "🎟": "bilet", "🧭": "pusula", "🎯": "pusula",
    "🌤️": "hava", "🌤": "hava", "☀️": "hava", "☀": "hava", "⛅": "bulut",
    "🛂": "vize", "🧳": "valiz", "🎉": "hediye", "🎁": "hediye", "⏱️": "saat",
    "⏱": "saat", "🕒": "saat", "⏳": "saat", "📍": "konum", "🔒": "kilit",
    "🔐": "kilit", "🔑": "kilit", "💳": "kart", "🏦": "kurumsal", "✉️": "eposta",
    "✉": "eposta", "📋": "kopyala", "⬇️": "indir", "⬇": "indir", "🔄": "yenile",
    "👁️": "goz", "👁": "goz", "✏️": "kalem", "✏": "kalem", "⚖️": "terazi",
    "⚖": "terazi", "🌐": "kure", "📶": "wifi", "👑": "tac", "💺": "koltuk",
    "⚠️": "uyari", "⚠": "uyari", "✅": "tik", "👤": "kullanici", "🍽️": "yemek",
    "🍽": "yemek", "📡": "radar", "💱": "kur", "⚡": "hiz", "🔥": "hiz",
    "🌴": "pusula", "👋": "parilti", "🌙": "bulut", "↗️": "okCapraz", "↗": "okCapraz",
    "☕": "kahve", "🚙": "araba", "🚗": "araba", "🚘": "araba", "💬": "sohbet", "🗣️": "sohbet", "🗣": "sohbet", "💻": "laptop", "📺": "ekran", "💡": "ampul", "🩺": "saglik", "🏥": "saglik", "🏨": "sube", "⛵": "tekne", "🛰️": "radar", "🛰": "radar", "🌍": "kure", "🎓": "kep", "🪪": "vize", "🍪": "cerez", "🏰": "kurumsal", "🕌": "kurumsal", "🔺": "piramit", "🌉": "sehir", "🏜️": "hava", "🏜": "hava", "🧾": "belge", "🧮": "hesap", "🛋️": "koltuk", "🛋": "koltuk", "🥂": "yemek", "🙈": "gozKapali"
  };

  const EMOJI_KEYS = Object.keys(EMOJI_ESLE).sort(function (a, b) { return b.length - a.length; });
  const EMOJI_REGEX = new RegExp(
    EMOJI_KEYS.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|"),
    "g"
  );

  // Bayrak emojilerini (seçenekler dışında) temiz ülke rozetine veya gizli tutarlı biçime al
  const BAYRAK_KOD = {
    "🇹🇷": "TR", "🇦🇿": "AZ", "🇦🇪": "AE", "🇸🇦": "SA", "🇪🇬": "EG", "🇬🇧": "EN", "🇪🇺": "EU"
  };
  const BAYRAK_REGEX = /🇹🇷|🇦🇿|🇦🇪|🇸🇦|🇪🇬|🇬🇧|🇪🇺/g;

  const ATLA_ETIKET = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, CODE: 1, PRE: 1, SVG: 1, TITLE: 1 };

  function emojileriVektorle(kok) {
    const hedef = kok || document.body;
    if (!hedef || !document.createTreeWalker) return;

    const dugumler = [];
    const walker = document.createTreeWalker(hedef, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || ATLA_ETIKET[parent.tagName]) continue;
      if (parent.closest && parent.closest("svg, select, option, script, style, .nav-dil-aktif-bayrak")) continue;
      const val = node.nodeValue;
      if (!val || val.trim() === "") continue;
      EMOJI_REGEX.lastIndex = 0;
      BAYRAK_REGEX.lastIndex = 0;
      if (EMOJI_REGEX.test(val) || BAYRAK_REGEX.test(val)) {
        dugumler.push(node);
      }
    }

    dugumler.forEach(function (textNode) {
      const parent = textNode.parentNode;
      if (!parent) return;
      const raw = textNode.nodeValue;
      const frag = document.createDocumentFragment();
      const birlesik = new RegExp("(" + EMOJI_REGEX.source + "|" + BAYRAK_REGEX.source + ")", "g");
      let son = 0;
      let m;
      while ((m = birlesik.exec(raw)) !== null) {
        if (m.index > son) {
          frag.appendChild(document.createTextNode(raw.slice(son, m.index)));
        }
        const tok = m[0];
        if (EMOJI_ESLE[tok]) {
          const span = document.createElement("span");
          span.className = "ft-ikon-sarici";
          span.innerHTML = ftIkon(EMOJI_ESLE[tok], 16);
          frag.appendChild(span);
        } else if (BAYRAK_KOD[tok]) {
          const kod = document.createElement("span");
          kod.className = "ft-ulke-kod-rozet";
          kod.textContent = BAYRAK_KOD[tok];
          frag.appendChild(kod);
        }
        son = m.index + tok.length;
      }
      if (son < raw.length) {
        frag.appendChild(document.createTextNode(raw.slice(son)));
      }
      parent.replaceChild(frag, textNode);
    });
  }

  window.ftEmojileriVektorle = emojileriVektorle;

  // Dil seçicisi tetikleyicisindeki bayrağı temiz TR/EN/AZ/AR küre ikonuyla zarifleştir
  function navDilIkonuDuzenle() {
    document.querySelectorAll(".nav-dil-aktif-bayrak").forEach(function (el) {
      el.innerHTML = ftIkon("kure", 14);
      el.classList.add("ft-dil-kure-ikon");
    });
  }

  let moTimer = null;
  function baslat() {
    navDilIkonuDuzenle();
    emojileriVektorle(document.body);

    // Dinamik eklenen bileşenlerde (modal, sepet, canlı destek, toast) otomatik monokrom SVG uygula
    if ("MutationObserver" in window) {
      const obs = new MutationObserver(function () {
        if (moTimer) return;
        moTimer = setTimeout(function () {
          moTimer = null;
          emojileriVektorle(document.body);
          navDilIkonuDuzenle();
        }, 60);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();
