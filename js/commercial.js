// commercial.js — sistem komersial multi-slot + ekonomi V2.4.2.
// V2.9.7: katalog 313 brand parodi (17 industri), penawaran masuk
// berkala mengikuti reputasi/prestasi, perpanjang/nego naik/ganti
// sponsor, dan review nilai akhir musim (naik bila prestasi bagus,
// turun/batal bila anjlok).
//
// Slot: sponsor utama (depan jersey), lengan, punggung/kit latihan,
// apparel/kit manufacturer, naming rights stadion, sponsor akademi.
// Masing-masing punya penawaran brand dari katalog V2.9.7 (313 brand
// plesetan lokal/nasional/regional/global), negosiasi tombol persen +
// dropdown paket (tanpa form angka manual, maks 130% penawaran awal),
// durasi, bonus target, dan pembayaran 4 termin/musim.
// Nilai diskalakan financeScale (sublinear, pow 0,9), fanbase, dan
// rating Direktur Komersial — klub Liga 4 dapat penawaran kecil yang
// realistis, klub Eropa besar tidak meledak tak terbatas.
//
// Juga di sini: harga tiket per kompetisi, tiket musiman, strategi
// harga merchandise, hadiah kompetisi per babak, proyeksi keuangan
// bulanan, dan pinjaman dewan sekali semusim sebagai pemulihan.
//
// Kompatibilitas save lama: state.sponsor lama menjadi slot utama,
// state.apparel lama menjadi slot apparel, state.ticketPrice lama
// menjadi harga tiket liga. state.sponsor/state.apparel/state.ticketPrice
// tetap disinkronkan untuk UI/test lama.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // Skala sublinear: rating pemain sudah mencerminkan kekuatan liga,
  // jadi gaji/nilai tidak boleh dikali financeScale penuh (Arsenal dulu
  // gaji Rp520 M/bln). Liga kecil justru naik relatif agar realistis.
  MG.wageScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.55); };
  // V2.7: eksponen nilai dilandaikan 0,65 → 0,35 agar nilai bintang
  // liga elite tidak meledak dan pemain liga kecil tidak jadi receh.
  MG.valueScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.35); };
  MG.incomeScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.9); };
  MG.opsScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.85); };


  // ---- V3.1 logo sponsor vektor prosedural ---------------------------
  // Setiap brand parodi mendapat logo SVG deterministik: bentuk badge,
  // simbol industri, palet warna, dan wordmark nama lengkap — bukan
  // teks inisial. Hash nama memilih varian agar 313 brand berbeda
  // tetapi stabil antar save/musim. Semua digambar sendiri di sini.
  var SPONSOR_PALETTES = [
    ['#14532d','#facc15','#ffffff'], ['#1d4ed8','#93c5fd','#ffffff'],
    ['#b91c1c','#fecaca','#ffffff'], ['#111827','#f59e0b','#ffffff'],
    ['#6d28d9','#ddd6fe','#ffffff'], ['#0f766e','#99f6e4','#ffffff'],
    ['#be185d','#fbcfe8','#ffffff'], ['#0369a1','#bae6fd','#ffffff'],
    ['#a16207','#fef08a','#1c1917'], ['#374151','#e5e7eb','#ffffff'],
    ['#9a3412','#fed7aa','#ffffff'], ['#166534','#bbf7d0','#ffffff']
  ];
  var SPONSOR_CATEGORY_PALETTE = {
    apparel:0, minuman:2, otomotif:3, 'bank/fintech':1,
    telekomunikasi:7, maskapai:7, 'e-commerce':8, energi:3,
    makanan:10, 'game/tech':4, kosmetik:6, ritel:8, asuransi:1,
    kesehatan:5, logistik:10, properti:11, media:4
  };
  function sponsorHash(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++)
      h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
    return h;
  }
  function sponsorSymbol(category, accent, ink) {
    // Simbol industri sederhana dalam kotak 36x36 di (8,14).
    var a = accent, w = ink;
    switch (category) {
      case 'apparel': return '<path d="M17 18l9-5 9 5 6 8-7 3v13H18V29l-7-3z" fill="' + a + '"/>';
      case 'minuman': return '<path d="M18 14h16l-2 28H20z" fill="' + a + '"/><path d="M19 24h14" stroke="' + w + '" stroke-width="3"/>';
      case 'otomotif': return '<path d="M10 34l5-12h22l5 12v6H10z" fill="' + a + '"/><circle cx="18" cy="40" r="4" fill="' + w + '"/><circle cx="34" cy="40" r="4" fill="' + w + '"/>';
      case 'bank/fintech': return '<path d="M26 12l16 10H10z" fill="' + a + '"/><path d="M14 26v12M22 26v12M30 26v12M38 26v12M10 42h32" stroke="' + a + '" stroke-width="4"/>';
      case 'telekomunikasi': return '<circle cx="26" cy="36" r="4" fill="' + a + '"/><path d="M15 28a16 16 0 0122 0M10 20a24 24 0 0132 0" fill="none" stroke="' + a + '" stroke-width="4" stroke-linecap="round"/>';
      case 'maskapai': return '<path d="M8 38L44 14l-8 26-8-9-12 7 3-10z" fill="' + a + '"/>';
      case 'e-commerce': return '<path d="M12 18h26l-3 18H16z" fill="' + a + '"/><circle cx="19" cy="42" r="3.5" fill="' + a + '"/><circle cx="34" cy="42" r="3.5" fill="' + a + '"/>';
      case 'energi': return '<path d="M29 10L14 34h10l-3 12 17-26H27z" fill="' + a + '"/>';
      case 'makanan': return '<path d="M12 30a14 10 0 0128 0z" fill="' + a + '"/><path d="M10 36h32M14 42h24" stroke="' + a + '" stroke-width="4" stroke-linecap="round"/>';
      case 'game/tech': return '<rect x="10" y="18" width="32" height="22" rx="6" fill="' + a + '"/><path d="M19 25v8M15 29h8" stroke="' + w + '" stroke-width="3"/><circle cx="34" cy="27" r="2.4" fill="' + w + '"/><circle cx="38" cy="32" r="2.4" fill="' + w + '"/>';
      case 'kosmetik': return '<circle cx="26" cy="24" r="9" fill="' + a + '"/><path d="M20 34h12l2 10H18z" fill="' + a + '"/>';
      case 'ritel': return '<path d="M12 22l4-9h20l4 9a7 7 0 01-14 0 7 7 0 01-14 0z" fill="' + a + '"/><path d="M15 32h22v12H15z" fill="' + a + '"/>';
      case 'asuransi': return '<path d="M26 10l16 6v12c0 10-7 15-16 18-9-3-16-8-16-18V16z" fill="' + a + '"/><path d="M18 27l6 6 11-12" fill="none" stroke="' + w + '" stroke-width="4"/>';
      case 'kesehatan': return '<path d="M21 12h10v9h9v10h-9v11H21V31h-9V21h9z" fill="' + a + '"/>';
      case 'logistik': return '<path d="M8 20h24v18H8zM32 27h7l5 6v5H32z" fill="' + a + '"/><circle cx="17" cy="41" r="4" fill="' + w + '"/><circle cx="37" cy="41" r="4" fill="' + w + '"/>';
      case 'properti': return '<path d="M10 30L26 14l16 16v14H31V32H21v12H10z" fill="' + a + '"/>';
      case 'media': return '<rect x="10" y="16" width="32" height="24" rx="5" fill="' + a + '"/><path d="M22 22l13 6-13 6z" fill="' + w + '"/>';
      default: return '<circle cx="26" cy="28" r="15" fill="' + a + '"/><path d="M26 16l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="' + w + '"/>';
    }
  }
  MG.sponsorLogoSignature = function (brand) {
    var name = typeof brand === 'string' ? brand : (brand && brand.name) || '';
    var category = typeof brand === 'object' && brand ? brand.category : null;
    if (!category) {
      var found = MG.SPONSOR_BRANDS.find(function (b) { return b.name === name; });
      category = found ? found.category : 'media';
    }
    var h = sponsorHash(name + '|' + category);
    var base = SPONSOR_CATEGORY_PALETTE[category] || 0;
    return { name:name, category:category, hash:h,
      palette:(base + (h % 5)) % SPONSOR_PALETTES.length,
      shape:h % 4, stripe:(h >> 3) % 3, font:(h >> 5) % 3 };
  };
  MG.sponsorLogoSVG = function (brand, category, width) {
    var name = typeof brand === 'string' ? brand : (brand && brand.name) || 'Sponsor';
    var cat = category || (typeof brand === 'object' && brand
      ? brand.category : null);
    var sig = MG.sponsorLogoSignature({ name:name, category:cat });
    var pal = SPONSOR_PALETTES[sig.palette];
    var bg = pal[0], accent = pal[1], ink = pal[2];
    var w = width || 132;
    var escXml = String(name).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    var words = String(name).split(/\s+/);
    var line1 = words.slice(0, Math.ceil(words.length / 2)).join(' ');
    var line2 = words.slice(Math.ceil(words.length / 2)).join(' ');
    if (words.length === 1) { line1 = name; line2 = ''; }
    var fontSize = Math.max(10, Math.min(17,
      Math.floor(118 / Math.max(line1.length, line2.length, 6))));
    var family = sig.font === 0 ? 'Arial, sans-serif'
      : sig.font === 1 ? 'Georgia, serif' : 'Verdana, sans-serif';
    var weight = sig.font === 1 ? 700 : 900;
    var badge = sig.shape === 0
      ? '<rect x="2" y="2" width="156" height="60" rx="14" fill="' + bg + '"/>'
      : sig.shape === 1
        ? '<rect x="2" y="2" width="156" height="60" rx="30" fill="' + bg + '"/>'
        : sig.shape === 2
          ? '<path d="M16 2h128l14 30-14 30H16L2 32z" fill="' + bg + '"/>'
          : '<rect x="2" y="2" width="156" height="60" rx="8" fill="' + bg + '"/>' +
            '<path d="M2 48h156v6a8 8 0 01-8 8H10a8 8 0 01-8-8z" fill="' + accent + '"/>';
    var stripe = sig.stripe === 0
      ? '<path d="M52 59c28-5 62-5 100 0" fill="none" stroke="' + accent + '" stroke-width="4" stroke-linecap="round"/>'
      : sig.stripe === 1
        ? '<circle cx="146" cy="14" r="7" fill="' + accent + '"/>'
        : '<path d="M132 8l18 18M140 8l18 18" stroke="' + accent + '" stroke-width="4"/>';
    return '<svg class="sponsor-logo-svg" width="' + w + '" height="' +
      Math.round(w * 64 / 160) + '" viewBox="0 0 160 64" role="img" ' +
      'aria-label="Logo ' + escXml + '" xmlns="http://www.w3.org/2000/svg">' +
      badge + stripe + sponsorSymbol(sig.category, accent, bg) +
      '<text x="52" y="' + (line2 ? 30 : 39) + '" font-family="' + family +
      '" font-size="' + fontSize + '" font-weight="' + weight +
      '" fill="' + ink + '">' +
      String(line1).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>' +
      (line2 ? '<text x="52" y="48" font-family="' + family +
        '" font-size="' + Math.max(9, fontSize - 2) + '" font-weight="' +
        weight + '" fill="' + accent + '">' +
        String(line2).replace(/&/g, '&amp;').replace(/</g, '&lt;') +
        '</text>' : '') + '</svg>';
  };

  MG.COMMERCIAL_SLOTS = [
    { key: 'main', label: 'Sponsor Utama (Depan Jersey)', factor: 1,
      desc: 'Logo terbesar di depan jersey. Pemasukan komersial terbesar klub.' },
    { key: 'sleeve', label: 'Sponsor Lengan', factor: 0.22,
      desc: 'Logo di lengan jersey, terlihat di siaran dan foto laga.' },
    { key: 'back', label: 'Sponsor Punggung / Kit Latihan', factor: 0.18,
      desc: 'Logo punggung jersey dan kit latihan harian.' },
    { key: 'apparel', label: 'Apparel / Kit Manufacturer', factor: 0.35,
      desc: 'Produsen kit resmi. Selain nilai kontrak, menaikkan penjualan merchandise jersey.' },
    { key: 'stadium', label: 'Naming Rights Stadion', factor: 0.3,
      desc: 'Nama brand melekat di stadion kandang selama kontrak berjalan.' },
    { key: 'academy', label: 'Sponsor Akademi / Partner Resmi', factor: 0.12,
      desc: 'Slot kecil untuk akademi dan partner resmi. Cocok untuk klub divisi bawah.' }
  ];
  // ---- Katalog brand sponsor V2.8.0 ----
  // Nama brand besar DIPLESSETKAN (parodi jelas, bukan nama asli persis)
  // dicampur brand fiktif lokal per negara. tier: lokal/nasional
  // (originCode = negara klub), regional (region), global (lintas
  // negara). Kategori menentukan slot yang cocok: slot apparel hanya
  // brand apparel; brand apparel tidak mengisi slot jersey lain.
  function B(name, cat, tier, origin, originCode, region, mult, years) {
    return { name: name, category: cat, tier: tier, origin: origin,
      originCode: originCode || null, region: region || null,
      mult: mult, years: years || 2 };
  }
  MG.SPONSOR_BRANDS = [
    // Global — plesetan brand dunia.
    B('Nikee','apparel','global','Global',null,null,1.38,3),
    B('Adidaz','apparel','global','Global',null,null,1.36,3),
    B('Pumah','apparel','global','Global',null,null,1.22,2),
    B('New Balanz','apparel','global','Global',null,null,1.18,2),
    B('Umbroh','apparel','global','Global',null,null,1.05,2),
    B('Kappah','apparel','global','Global',null,null,1.02,2),
    B('Mizunoh','apparel','global','Global',null,null,1.08,2),
    B('Asiks','apparel','global','Global',null,null,1.10,2),
    B('Coca-Kola','minuman','global','Global',null,null,1.35,3),
    B('Pepsih','minuman','global','Global',null,null,1.30,2),
    B('Red Bul','minuman','global','Global',null,null,1.28,2),
    B('Monsta Energy','minuman','global','Global',null,null,1.15,2),
    B('Toyotah','otomotif','global','Global',null,null,1.30,3),
    B('Hondah','otomotif','global','Global',null,null,1.22,2),
    B('Hyundae','otomotif','global','Global',null,null,1.20,2),
    B('Volkswaggen','otomotif','global','Global',null,null,1.18,2),
    B('BeEmWe','otomotif','global','Global',null,null,1.25,2),
    B('Mercedez','otomotif','global','Global',null,null,1.27,3),
    B('Visah','bank/fintech','global','Global',null,null,1.32,3),
    B('Masterkard','bank/fintech','global','Global',null,null,1.30,3),
    B('PayPall','bank/fintech','global','Global',null,null,1.15,2),
    B('Vodafon','telekomunikasi','global','Global',null,null,1.22,2),
    B('TeMobile','telekomunikasi','global','Global',null,null,1.18,2),
    B('Emiratesque','maskapai','global','Global',null,null,1.40,3),
    B('Qataria Air','maskapai','global','Global',null,null,1.36,3),
    B('Etihat Airways','maskapai','global','Global',null,null,1.30,3),
    B('Turkis Air','maskapai','global','Global',null,null,1.24,2),
    B('Amazoon','e-commerce','global','Global',null,null,1.34,3),
    B('AliBabaa','e-commerce','global','Global',null,null,1.25,2),
    B('eBaay','e-commerce','global','Global',null,null,1.10,2),
    B('Syel Energi','energi','global','Global',null,null,1.25,3),
    B('Ekson Mobil','energi','global','Global',null,null,1.22,2),
    B('TotalEnergi','energi','global','Global',null,null,1.18,2),
    B('McDonnald','makanan','global','Global',null,null,1.28,2),
    B('KeEfCi','makanan','global','Global',null,null,1.18,2),
    B('BurgerKink','makanan','global','Global',null,null,1.12,2),
    B('Nestleh','makanan','global','Global',null,null,1.20,3),
    B('Samsul','game/tech','global','Global',null,null,1.30,2),
    B('Spotifai','game/tech','global','Global',null,null,1.22,2),
    B('Netflik','game/tech','global','Global',null,null,1.20,2),
    B('Goggle','game/tech','global','Global',null,null,1.35,3),
    B('Microsof','game/tech','global','Global',null,null,1.28,2),
    B('Sonih','game/tech','global','Global',null,null,1.18,2),
    B('EASportz','game/tech','global','Global',null,null,1.15,2),
    // Regional ASEAN.
    B('Graab','e-commerce','regional','ASEAN',null,'ASEAN',1.16,2),
    B('Shopeeh','e-commerce','regional','ASEAN',null,'ASEAN',1.18,2),
    B('AirAsiaa','maskapai','regional','ASEAN',null,'ASEAN',1.14,2),
    B('Maybankk','bank/fintech','regional','ASEAN',null,'ASEAN',1.12,3),
    B('Miloo','minuman','regional','ASEAN',null,'ASEAN',1.05,2),
    B('Petronass','energi','regional','ASEAN',null,'ASEAN',1.16,3),
    B('Jollibe','makanan','regional','ASEAN',null,'ASEAN',1.08,2),
    B('ChangBier','minuman','regional','ASEAN',null,'ASEAN',1.04,2),
    // Regional Asia.
    B('Rakutenn','e-commerce','regional','Asia',null,'Asia',1.18,2),
    B('SofBank','telekomunikasi','regional','Asia',null,'Asia',1.16,2),
    B('Kiah Motors','otomotif','regional','Asia',null,'Asia',1.14,2),
    B('ElJi Elektronik','game/tech','regional','Asia',null,'Asia',1.14,2),
    B('Aramkoh Energi','energi','regional','Asia',null,'Asia',1.30,3),
    B('Qantass Air','maskapai','regional','Asia',null,'Asia',1.16,2),
    B('Katay Pasifik Air','maskapai','regional','Asia',null,'Asia',1.14,2),
    B('Tatah Motors','otomotif','regional','Asia',null,'Asia',1.06,2),
    // Regional Eropa.
    B('Allianzz','bank/fintech','regional','Eropa',null,'Eropa',1.20,3),
    B('BeBeVA','bank/fintech','regional','Eropa',null,'Eropa',1.18,3),
    B('IyEnJi Bank','bank/fintech','regional','Eropa',null,'Eropa',1.14,2),
    B('Barklays Bank','bank/fintech','regional','Eropa',null,'Eropa',1.20,3),
    B('LuftHanzah Air','maskapai','regional','Eropa',null,'Eropa',1.16,2),
    B('ErFrans Air','maskapai','regional','Eropa',null,'Eropa',1.14,2),
    B('Fiyatt','otomotif','regional','Eropa',null,'Eropa',1.10,2),
    B('Filips','game/tech','regional','Eropa',null,'Eropa',1.12,2),
    B('Ikeya','e-commerce','regional','Eropa',null,'Eropa',1.12,2),
    B('Zalandoh','e-commerce','regional','Eropa',null,'Eropa',1.10,2),
    B('Heinekan','minuman','regional','Eropa',null,'Eropa',1.18,2),
    B('Oranje Telecom','telekomunikasi','regional','Eropa',null,'Eropa',1.10,2),
    // Regional Amerika Selatan.
    B('Petrobraz','energi','regional','Amerika Selatan',null,'Amerika Selatan',1.22,3),
    B('Itauu Bank','bank/fintech','regional','Amerika Selatan',null,'Amerika Selatan',1.18,3),
    B('Bradeskoh Bank','bank/fintech','regional','Amerika Selatan',null,'Amerika Selatan',1.14,2),
    B('MercadoLibreh','e-commerce','regional','Amerika Selatan',null,'Amerika Selatan',1.18,2),
    B('Klaro Telecom','telekomunikasi','regional','Amerika Selatan',null,'Amerika Selatan',1.12,2),
    B('Movistarr','telekomunikasi','regional','Amerika Selatan',null,'Amerika Selatan',1.10,2),
    B('Latamm Air','maskapai','regional','Amerika Selatan',null,'Amerika Selatan',1.14,2),
    B('Brahmah','minuman','regional','Amerika Selatan',null,'Amerika Selatan',1.10,2),
    B('Quilmess','minuman','regional','Amerika Selatan',null,'Amerika Selatan',1.06,2),
    B('Falabellah','e-commerce','regional','Amerika Selatan',null,'Amerika Selatan',1.08,2),
    B('YePeEf Energi','energi','regional','Amerika Selatan',null,'Amerika Selatan',1.12,2),
    B('Ekopetrol','energi','regional','Amerika Selatan',null,'Amerika Selatan',1.14,3),
    // Nasional/lokal Indonesia (termasuk nama fiktif lama agar kontinu).
    B('Gojeg','e-commerce','nasional','Indonesia','ID','ASEAN',1.14,2),
    B('Tokopedih','e-commerce','nasional','Indonesia','ID','ASEAN',1.12,2),
    B('TelkomSelalu','telekomunikasi','nasional','Indonesia','ID','ASEAN',1.14,3),
    B('Mandirih Bank','bank/fintech','nasional','Indonesia','ID','ASEAN',1.16,3),
    B('BeCeA Bank','bank/fintech','nasional','Indonesia','ID','ASEAN',1.18,3),
    B('Indomih','makanan','nasional','Indonesia','ID','ASEAN',1.10,2),
    B('Pertaminah','energi','nasional','Indonesia','ID','ASEAN',1.16,3),
    B('Nusantara Air','maskapai','nasional','Indonesia','ID','ASEAN',1.08,2),
    B('Kopi Nusantara','minuman','lokal','Indonesia','ID','ASEAN',0.98,2),
    B('Bank Artha','bank/fintech','lokal','Indonesia','ID','ASEAN',1.05,1),
    B('Mie SedapRasa','makanan','lokal','Indonesia','ID','ASEAN',0.90,2),
    B('OjekKu','e-commerce','lokal','Indonesia','ID','ASEAN',0.95,3),
    B('TokoOnlineID','e-commerce','lokal','Indonesia','ID','ASEAN',1.00,2),
    B('Aquah','minuman','lokal','Indonesia','ID','ASEAN',0.92,2),
    B('SinyalCepat','telekomunikasi','lokal','Indonesia','ID','ASEAN',0.95,2),
    B('MotorNusa','otomotif','lokal','Indonesia','ID','ASEAN',0.94,3),
    B('GarudaSport','apparel','nasional','Indonesia','ID','ASEAN',1.02,2),
    B('NusantaraKit','apparel','lokal','Indonesia','ID','ASEAN',0.90,2),
    B('EliteWear','apparel','nasional','Indonesia','ID','ASEAN',1.08,2),
    // Nasional/lokal negara lain (23 negara terwakili).
    B('Selkom Digi','telekomunikasi','nasional','Malaysia','MY','ASEAN',1.05,2),
    B('Protonn Motors','otomotif','nasional','Malaysia','MY','ASEAN',1.00,2),
    B('Mamih Makanan','makanan','lokal','Malaysia','MY','ASEAN',0.92,2),
    B('Truu Telecom','telekomunikasi','nasional','Thailand','TH','ASEAN',1.05,2),
    B('Singhah Bir','minuman','nasional','Thailand','TH','ASEAN',1.02,2),
    B('PeTeTe Energi','energi','nasional','Thailand','TH','ASEAN',1.10,3),
    B('Vietell Telecom','telekomunikasi','nasional','Vietnam','VN','ASEAN',1.06,3),
    B('VinFastt Motors','otomotif','nasional','Vietnam','VN','ASEAN',1.02,2),
    B('Sabekoh Bir','minuman','lokal','Vietnam','VN','ASEAN',0.94,2),
    B('DeBeEs Bank','bank/fintech','nasional','Singapura','SG','ASEAN',1.14,3),
    B('Singtell','telekomunikasi','nasional','Singapura','SG','ASEAN',1.08,2),
    B('Taiger Bir','minuman','lokal','Singapura','SG','ASEAN',0.96,2),
    B('Globeh Telecom','telekomunikasi','nasional','Filipina','PH','ASEAN',1.02,2),
    B('SanMigel Bir','minuman','nasional','Filipina','PH','ASEAN',1.04,2),
    B('BeDeO Bank','bank/fintech','nasional','Filipina','PH','ASEAN',1.06,3),
    B('Dokomo Telecom','telekomunikasi','nasional','Jepang','JP','Asia',1.12,3),
    B('Asahih Bir','minuman','nasional','Jepang','JP','Asia',1.06,2),
    B('Mitsubishih Motors','otomotif','nasional','Jepang','JP','Asia',1.12,2),
    B('Uniklo','apparel','nasional','Jepang','JP','Asia',1.10,2),
    B('Kakaoh Tech','game/tech','nasional','Korea Selatan','KR','Asia',1.12,2),
    B('KeBe Bank','bank/fintech','nasional','Korea Selatan','KR','Asia',1.10,3),
    B('Kass Bir','minuman','lokal','Korea Selatan','KR','Asia',0.96,2),
    B('Filla','apparel','nasional','Korea Selatan','KR','Asia',1.04,2),
    B('AlRajih Bank','bank/fintech','nasional','Arab Saudi','SA','Asia',1.16,3),
    B('EsTeCe Telecom','telekomunikasi','nasional','Arab Saudi','SA','Asia',1.12,2),
    B('Saudiah Air','maskapai','nasional','Arab Saudi','SA','Asia',1.14,3),
    B('Telstrah','telekomunikasi','nasional','Australia','AU','Asia',1.08,2),
    B('KomBank','bank/fintech','nasional','Australia','AU','Asia',1.12,3),
    B('Viktoria Biter','minuman','lokal','Australia','AU','Asia',0.94,2),
    B('Tesko Ritel','e-commerce','nasional','Inggris','EN','Eropa',1.10,2),
    B('Britania Air','maskapai','nasional','Inggris','EN','Eropa',1.14,3),
    B('Voksholl Motors','otomotif','lokal','Inggris','EN','Eropa',0.98,2),
    B('Kastor','apparel','nasional','Inggris','EN','Eropa',1.00,2),
    B('Kaixa Bank','bank/fintech','nasional','Spanyol','ES','Eropa',1.12,3),
    B('Iberiah Air','maskapai','nasional','Spanyol','ES','Eropa',1.10,2),
    B('Seatt Motors','otomotif','nasional','Spanyol','ES','Eropa',1.02,2),
    B('Jomah','apparel','nasional','Spanyol','ES','Eropa',0.98,2),
    B('Enih Energi','energi','nasional','Italia','IT','Eropa',1.14,3),
    B('Ita Air Italia','maskapai','nasional','Italia','IT','Eropa',1.06,2),
    B('Peronih Bir','minuman','lokal','Italia','IT','Eropa',0.98,2),
    B('Makron','apparel','nasional','Italia','IT','Eropa',1.00,2),
    B('Doiche Telekom','telekomunikasi','nasional','Jerman','DE','Eropa',1.14,3),
    B('Hariboh','makanan','lokal','Jerman','DE','Eropa',0.98,2),
    B('BeEnPe Bank','bank/fintech','nasional','Prancis','FR','Eropa',1.14,3),
    B('Renolt Motors','otomotif','nasional','Prancis','FR','Eropa',1.06,2),
    B('Pusyo Motors','otomotif','nasional','Prancis','FR','Eropa',1.04,2),
    B('LeKok Sportif','apparel','nasional','Prancis','FR','Eropa',1.00,2),
    B('KaElEm Air','maskapai','nasional','Belanda','NL','Eropa',1.10,2),
    B('Raboh Bank','bank/fintech','nasional','Belanda','NL','Eropa',1.08,3),
    B('Kruyff','apparel','lokal','Belanda','NL','Eropa',0.94,2),
    B('Galpp Energi','energi','nasional','Portugal','PT','Eropa',1.08,3),
    B('TeAPe Air Portugal','maskapai','nasional','Portugal','PT','Eropa',1.06,2),
    B('SuperBok Bir','minuman','lokal','Portugal','PT','Eropa',0.96,2),
    B('Noz Telecom','telekomunikasi','nasional','Portugal','PT','Eropa',1.02,2),
    B('Proksimus Telecom','telekomunikasi','nasional','Belgia','BE','Eropa',1.04,2),
    B('Jupilerh Bir','minuman','lokal','Belgia','BE','Eropa',0.98,2),
    B('KaBeCe Bank','bank/fintech','nasional','Belgia','BE','Eropa',1.10,3),
    B('Naturah Kosmetik','makanan','nasional','Brasil','BR','Amerika Selatan',1.00,2),
    B('Ambevv Minuman','minuman','nasional','Brasil','BR','Amerika Selatan',1.08,2),
    B('Goll Air','maskapai','nasional','Brasil','BR','Amerika Selatan',1.04,2),
    B('Olimpikus','apparel','nasional','Brasil','BR','Amerika Selatan',1.00,2),
    B('Aerolinia Air','maskapai','nasional','Argentina','AR','Amerika Selatan',1.04,2),
    B('Banko Nasion','bank/fintech','nasional','Argentina','AR','Amerika Selatan',1.06,3),
    B('Toper','apparel','lokal','Argentina','AR','Amerika Selatan',0.92,2),
    B('Antell Telecom','telekomunikasi','nasional','Uruguay','UY','Amerika Selatan',1.02,2),
    B('Banko Republika','bank/fintech','nasional','Uruguay','UY','Amerika Selatan',1.04,3),
    B('Patrisia Bir','minuman','lokal','Uruguay','UY','Amerika Selatan',0.92,2),
    B('Banko Chile','bank/fintech','nasional','Chile','CL','Amerika Selatan',1.08,3),
    B('Kristal Bir','minuman','lokal','Chile','CL','Amerika Selatan',0.94,2),
    B('Entell Telecom','telekomunikasi','nasional','Chile','CL','Amerika Selatan',1.04,2),
    B('Bankolombia','bank/fintech','nasional','Kolombia','CO','Amerika Selatan',1.10,3),
    B('Aguilah Bir','minuman','lokal','Kolombia','CO','Amerika Selatan',0.96,2),
    B('Aviancah Air','maskapai','nasional','Kolombia','CO','Amerika Selatan',1.06,2),
    // V2.9.3 Amerika Serikat (MLS).
    B('JeePee Morgan Bank','bank/fintech','nasional','Amerika Serikat','US','Amerika Utara',1.22,3),
    B('Verizonn Telecom','telekomunikasi','nasional','Amerika Serikat','US','Amerika Utara',1.18,2),
    B('Deltaa Air','maskapai','nasional','Amerika Serikat','US','Amerika Utara',1.16,2),
    B('Walmarrt','e-commerce','nasional','Amerika Serikat','US','Amerika Utara',1.20,2),
    B('Budwiser Bir','minuman','lokal','Amerika Serikat','US','Amerika Utara',1.02,2),
    B('Fanatikk Apparel','apparel','nasional','Amerika Serikat','US','Amerika Utara',1.08,2),
    // ---- V2.9.7 perluasan katalog: industri baru + pool lebih dalam ----
    // Global tambahan (plesetan).
    B('Castrolh Oli','energi','global','Global',null,null,1.12,2),
    B('Michelinn Ban','otomotif','global','Global',null,null,1.16,2),
    B('Bridgeston Ban','otomotif','global','Global',null,null,1.14,2),
    B('Boschh Teknik','game/tech','global','Global',null,null,1.18,3),
    B('Siemenss','game/tech','global','Global',null,null,1.22,3),
    B('IBeEm','game/tech','global','Global',null,null,1.20,2),
    B('Delll Komputer','game/tech','global','Global',null,null,1.14,2),
    B('Lenovoh','game/tech','global','Global',null,null,1.16,2),
    B('Huaweih','telekomunikasi','global','Global',null,null,1.20,2),
    B('Siaomih','telekomunikasi','global','Global',null,null,1.14,2),
    B('Oppooh','telekomunikasi','global','Global',null,null,1.10,2),
    B('StarBuks Kopi','minuman','global','Global',null,null,1.24,2),
    B('SubWey','makanan','global','Global',null,null,1.10,2),
    B('Dominoz Pizza','makanan','global','Global',null,null,1.12,2),
    B('PizzaHatt','makanan','global','Global',null,null,1.10,2),
    B('Danonneh','makanan','global','Global',null,null,1.16,3),
    B('Unileper','kosmetik','global','Global',null,null,1.24,3),
    B('ProcterGambel','kosmetik','global','Global',null,null,1.26,3),
    B('Loreal Pariska','kosmetik','global','Global',null,null,1.20,2),
    B('Niveah','kosmetik','global','Global',null,null,1.08,2),
    B('Rolekk Jam','ritel','global','Global',null,null,1.32,3),
    B('Ikeya Living','ritel','global','Global',null,null,1.12,2),
    B('HaeNem Fesyen','ritel','global','Global',null,null,1.12,2),
    B('Zarah Fesyen','ritel','global','Global',null,null,1.16,2),
    B('Aksaa Asuransi','asuransi','global','Global',null,null,1.18,3),
    B('Alianz Proteksi','asuransi','global','Global',null,null,1.20,3),
    B('Prudensial','asuransi','global','Global',null,null,1.16,3),
    B('Pfizerr Farma','kesehatan','global','Global',null,null,1.24,3),
    B('Bayerh Farma','kesehatan','global','Global',null,null,1.18,2),
    B('Rocheh Farma','kesehatan','global','Global',null,null,1.22,3),
    B('DeHaEl Logistik','logistik','global','Global',null,null,1.18,2),
    B('FedEkk Logistik','logistik','global','Global',null,null,1.16,2),
    B('Uberr Mobilitas','logistik','global','Global',null,null,1.20,2),
    B('AirBeEnBe','properti','global','Global',null,null,1.22,2),
    B('Bookin Travel','properti','global','Global',null,null,1.20,2),
    B('Disneh Media','media','global','Global',null,null,1.30,3),
    B('WarnerBross','media','global','Global',null,null,1.18,2),
    B('EASportz FC','media','global','Global',null,null,1.16,2),
    B('Konamih Games','media','global','Global',null,null,1.12,2),
    B('Hummell','apparel','global','Global',null,null,1.00,2),
    B('Reebokk','apparel','global','Global',null,null,1.10,2),
    B('UnderArmurr','apparel','global','Global',null,null,1.18,2),
    B('Skecherz','apparel','global','Global',null,null,1.08,2),
    // Regional tambahan.
    B('Lazadah','e-commerce','regional','ASEAN',null,'ASEAN',1.12,2),
    B('SeaBankk','bank/fintech','regional','ASEAN',null,'ASEAN',1.10,2),
    B('CimbNiagah','bank/fintech','regional','ASEAN',null,'ASEAN',1.08,2),
    B('SingTel Asia','telekomunikasi','regional','ASEAN',null,'ASEAN',1.12,2),
    B('KopiKenanganNusa','minuman','regional','ASEAN',null,'ASEAN',0.98,2),
    B('YamahaMotor Asia','otomotif','regional','Asia',null,'Asia',1.14,2),
    B('Suzukih Motors','otomotif','regional','Asia',null,'Asia',1.10,2),
    B('Panasonikk','game/tech','regional','Asia',null,'Asia',1.14,2),
    B('Hitachih','game/tech','regional','Asia',null,'Asia',1.12,3),
    B('EmiratesNBD Asia','bank/fintech','regional','Asia',null,'Asia',1.20,3),
    B('AIA Proteksi Asia','asuransi','regional','Asia',null,'Asia',1.16,3),
    B('NestleAsia','makanan','regional','Asia',null,'Asia',1.12,2),
    B('Santanderr Bank','bank/fintech','regional','Eropa',null,'Eropa',1.22,3),
    B('DeutscheBankk','bank/fintech','regional','Eropa',null,'Eropa',1.20,3),
    B('Orangee Telecom','telekomunikasi','regional','Eropa',null,'Eropa',1.16,2),
    B('Telefonikah','telekomunikasi','regional','Eropa',null,'Eropa',1.14,2),
    B('RiyanAir','maskapai','regional','Eropa',null,'Eropa',1.08,2),
    B('Audih Motors','otomotif','regional','Eropa',null,'Eropa',1.22,2),
    B('Porsheh Motors','otomotif','regional','Eropa',null,'Eropa',1.26,2),
    B('AdidasOriginalz','apparel','regional','Eropa',null,'Eropa',1.24,3),
    B('Decatlon','ritel','regional','Eropa',null,'Eropa',1.10,2),
    B('Carrefurr','ritel','regional','Eropa',null,'Eropa',1.12,2),
    B('BancoDoBrasilka','bank/fintech','regional','Amerika Selatan',null,'Amerika Selatan',1.16,3),
    B('CaixaBankka','bank/fintech','regional','Amerika Selatan',null,'Amerika Selatan',1.12,2),
    B('GloboMedia','media','regional','Amerika Selatan',null,'Amerika Selatan',1.14,2),
    B('Rappih','e-commerce','regional','Amerika Selatan',null,'Amerika Selatan',1.10,2),
    B('Nubankk','bank/fintech','regional','Amerika Selatan',null,'Amerika Selatan',1.14,2),
    B('Cemexx Semen','properti','regional','Amerika Selatan',null,'Amerika Selatan',1.06,2),
    B('ATnT Telecom','telekomunikasi','regional','Amerika Utara',null,'Amerika Utara',1.22,3),
    B('TeeMobile US','telekomunikasi','regional','Amerika Utara',null,'Amerika Utara',1.18,2),
    B('Targett Ritel','ritel','regional','Amerika Utara',null,'Amerika Utara',1.16,2),
    B('HomeDepott','ritel','regional','Amerika Utara',null,'Amerika Utara',1.14,2),
    // Nasional tambahan per negara (2 per negara + Indonesia ekstra).
    B('BeReI Bank','bank/fintech','nasional','Indonesia','ID','ASEAN',1.14,3),
    B('BeEnI Bank','bank/fintech','nasional','Indonesia','ID','ASEAN',1.12,3),
    B('Indosatt','telekomunikasi','nasional','Indonesia','ID','ASEAN',1.10,2),
    B('EksEl Telecom','telekomunikasi','nasional','Indonesia','ID','ASEAN',1.08,2),
    B('Djarumm','minuman','nasional','Indonesia','ID','ASEAN',1.02,2),
    B('SidoMunculh','kesehatan','nasional','Indonesia','ID','ASEAN',1.00,2),
    B('Kalbeh Farma','kesehatan','nasional','Indonesia','ID','ASEAN',1.06,2),
    B('Indofoodd','makanan','nasional','Indonesia','ID','ASEAN',1.12,3),
    B('Mayoraa','makanan','nasional','Indonesia','ID','ASEAN',1.04,2),
    B('SemenIndonesiah','properti','nasional','Indonesia','ID','ASEAN',1.04,3),
    B('PubliBank MY','bank/fintech','nasional','Malaysia','MY','ASEAN',1.08,3),
    B('Maxiss Telecom','telekomunikasi','nasional','Malaysia','MY','ASEAN',1.04,2),
    B('Kasikornn Bank','bank/fintech','nasional','Thailand','TH','ASEAN',1.08,3),
    B('CPFoodz','makanan','nasional','Thailand','TH','ASEAN',1.06,2),
    B('VinMilkk','makanan','nasional','Vietnam','VN','ASEAN',1.04,2),
    B('FPTech','game/tech','nasional','Vietnam','VN','ASEAN',1.06,2),
    B('OCBCBankka','bank/fintech','nasional','Singapura','SG','ASEAN',1.12,3),
    B('GrabSingapura','logistik','nasional','Singapura','SG','ASEAN',1.08,2),
    B('JollibePH','makanan','nasional','Filipina','PH','ASEAN',1.06,2),
    B('Ayalah Properti','properti','nasional','Filipina','PH','ASEAN',1.08,3),
    B('Toyotah JP','otomotif','nasional','Jepang','JP','Asia',1.20,3),
    B('SoftBankk JP','telekomunikasi','nasional','Jepang','JP','Asia',1.14,2),
    B('Samsul KR','game/tech','nasional','Korea Selatan','KR','Asia',1.20,3),
    B('Hyundae KR','otomotif','nasional','Korea Selatan','KR','Asia',1.16,2),
    B('Aramkoh SA','energi','nasional','Arab Saudi','SA','Asia',1.30,3),
    B('AlHilalBankka','bank/fintech','nasional','Arab Saudi','SA','Asia',1.12,2),
    B('Qantass AU','maskapai','nasional','Australia','AU','Asia',1.12,2),
    B('Woolworthz AU','ritel','nasional','Australia','AU','Asia',1.08,2),
    B('Barclays EN','bank/fintech','nasional','Inggris','EN','Eropa',1.20,3),
    B('Vodafon EN','telekomunikasi','nasional','Inggris','EN','Eropa',1.16,2),
    B('Santander ES','bank/fintech','nasional','Spanyol','ES','Eropa',1.20,3),
    B('Telefonika ES','telekomunikasi','nasional','Spanyol','ES','Eropa',1.16,2),
    B('Ferrarih IT','otomotif','nasional','Italia','IT','Eropa',1.28,3),
    B('IntesaBankka','bank/fintech','nasional','Italia','IT','Eropa',1.14,3),
    B('BeEmWe DE','otomotif','nasional','Jerman','DE','Eropa',1.24,3),
    B('Allianzz DE','asuransi','nasional','Jerman','DE','Eropa',1.20,3),
    B('Loreal FR','kosmetik','nasional','Prancis','FR','Eropa',1.18,2),
    B('TotalEnergi FR','energi','nasional','Prancis','FR','Eropa',1.18,3),
    B('Heinekan NL','minuman','nasional','Belanda','NL','Eropa',1.16,2),
    B('Philips NL','game/tech','nasional','Belanda','NL','Eropa',1.12,2),
    B('Galpp PT','energi','nasional','Portugal','PT','Eropa',1.10,3),
    B('MillenniumBankka','bank/fintech','nasional','Portugal','PT','Eropa',1.08,2),
    B('ABInBevv','minuman','nasional','Belgia','BE','Eropa',1.14,2),
    B('Solvayh Kimia','kesehatan','nasional','Belgia','BE','Eropa',1.08,2),
    B('Petrobraz BR','energi','nasional','Brasil','BR','Amerika Selatan',1.22,3),
    B('Itauu BR','bank/fintech','nasional','Brasil','BR','Amerika Selatan',1.18,3),
    B('MercadoLibre AR','e-commerce','nasional','Argentina','AR','Amerika Selatan',1.16,2),
    B('YPFEnergi AR','energi','nasional','Argentina','AR','Amerika Selatan',1.10,2),
    B('AncapEnergi','energi','nasional','Uruguay','UY','Amerika Selatan',1.04,2),
    B('Conaproleh','makanan','nasional','Uruguay','UY','Amerika Selatan',0.98,2),
    B('Codelcoh','energi','nasional','Chile','CL','Amerika Selatan',1.12,3),
    B('Latamm CL','maskapai','nasional','Chile','CL','Amerika Selatan',1.12,2),
    B('Ecopetrol CO','energi','nasional','Kolombia','CO','Amerika Selatan',1.12,3),
    B('Bancolombia CO','bank/fintech','nasional','Kolombia','CO','Amerika Selatan',1.12,3),
    B('Appleh Tech','game/tech','nasional','Amerika Serikat','US','Amerika Utara',1.34,3),
    B('Amazoon US','e-commerce','nasional','Amerika Serikat','US','Amerika Utara',1.30,3)
  ];
  var TARGETS = ['Finis 10 besar', 'Lolos ke kompetisi kontinental',
    'Rata-rata kehadiran stadion meningkat', 'Promosi / finis zona promosi'];
  // V3.2 FIX gap target sponsor: klub divisi teratas tidak bisa promosi,
  // jadi target promosi diganti 'Finis 4 besar' (penawaran baru, kontrak
  // lama/save lama, dan klub yang baru promosi ke divisi 1).
  MG.commercialTargetsFor = function (state) {
    return (state && state.division === 1)
      ? TARGETS.map(function (t) {
          return t === 'Promosi / finis zona promosi' ? 'Finis 4 besar' : t;
        })
      : TARGETS.slice();
  };
  MG.sanitizeCommercialTarget = function (state, target) {
    if (state && state.division === 1 &&
        target === 'Promosi / finis zona promosi') return 'Finis 4 besar';
    return target;
  };

  function slotDef(key) {
    return MG.COMMERCIAL_SLOTS.find(function (s) { return s.key === key; }) || MG.COMMERCIAL_SLOTS[0];
  }
  MG.commercialSlotDef = slotDef;

  function hash01(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return ((h >>> 0) % 100000) / 100000;
  }

  // Profil klub untuk pool sponsor: negara/region + kelas klub.
  MG.commercialClubProfile = function (state) {
    var club = MG.clubData ? MG.clubData(state.userClubId) : null;
    var countryId = state.countryId || (club && club.country) || 'ID';
    var country = MG.countryById ? MG.countryById(countryId) : null;
    var fs = state.financeScale || (club && club.financeScale) || 1;
    var fan = club ? (club.fan || 5) : 5;
    var division = state.division || 1;
    var continental = !!(state.continental && state.continental.comps &&
      MG.CONTINENTAL_KEYS && MG.CONTINENTAL_KEYS.some(function (k) {
        var comp = state.continental.comps[k];
        return comp && comp.participants.indexOf(state.userClubId) >= 0;
      }));
    var kelas = (fs >= 4 || (fan >= 9 && fs >= 2)) ? 'elite'
      : (division >= 3 || fs < 0.5) ? 'kecil'
      : (fs >= 1.4 || division === 1) ? 'besar' : 'menengah';
    if (continental && kelas === 'menengah') kelas = 'besar';
    return { countryId: countryId, countryName: country ? country.name : countryId,
      region: country ? country.region : null, financeScale: fs, fan: fan,
      division: division, continental: continental, kelas: kelas };
  };

  function brandFitsSlot(brand, key) {
    if (key === 'apparel') return brand.category === 'apparel';
    if (brand.category === 'apparel') return key === 'academy';
    if (key === 'stadium') return ['bank/fintech','telekomunikasi','e-commerce',
      'otomotif','energi','maskapai','minuman','game/tech','asuransi',
      'properti','ritel','media','logistik'].indexOf(brand.category) >= 0;
    if (key === 'academy') return ['makanan','minuman','bank/fintech','game/tech',
      'e-commerce','telekomunikasi','kesehatan','pendidikan','media',
      'kosmetik'].indexOf(brand.category) >= 0;
    return true;
  }

  function brandWeight(brand, profile, key) {
    var w = 1, kelas = profile.kelas;
    if (brand.tier === 'lokal') {
      if (brand.originCode !== profile.countryId) return 0;
      w = kelas === 'kecil' ? 6 : kelas === 'menengah' ? 3.5 : kelas === 'besar' ? 2 : 0.8;
    } else if (brand.tier === 'nasional') {
      if (brand.originCode !== profile.countryId) return 0;
      w = kelas === 'kecil' ? 3.5 : kelas === 'menengah' ? 4.5 : kelas === 'besar' ? 4 : 2.2;
    } else if (brand.tier === 'regional') {
      var same = brand.region === profile.region;
      w = same ? (kelas === 'kecil' ? 0.9 : kelas === 'menengah' ? 2.5 : kelas === 'besar' ? 3.5 : 4)
               : 0.12;
    } else { // global lintas negara
      w = kelas === 'kecil' ? 0.22 : kelas === 'menengah' ? 1.2 : kelas === 'besar' ? 2.8 : 5;
    }
    if (key === 'academy' && (brand.tier === 'lokal' || brand.tier === 'nasional')) w *= 1.6;
    if (key === 'stadium' && brand.tier === 'lokal') w *= 0.7;
    if (key === 'main' && brand.tier === 'global' && kelas === 'elite') w *= 1.3;
    return w * (0.85 + brand.mult * 0.25);
  }

  // Pilih brand tawaran: deterministik per klub/musim/slot (tidak
  // mengonsumsi RNG karier), kategori dibuat beragam.
  function pickBrands(state, key, count) {
    var profile = MG.commercialClubProfile(state);
    var scored = MG.SPONSOR_BRANDS.filter(function (b) { return brandFitsSlot(b, key); })
      .map(function (b) {
        var w = brandWeight(b, profile, key);
        var jitter = 0.3 + hash01((state.seed || 1) + '|' + state.userClubId + '|' +
          state.season + '|' + key + '|' + b.name);
        return { brand: b, score: w * jitter };
      }).filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return b.score - a.score; });
    var picked = [], usedCat = {};
    function take(pred, max) {
      var taken = 0;
      scored.forEach(function (x) {
        if (picked.length >= count || taken >= max) return;
        if (picked.indexOf(x.brand) >= 0 || !pred(x.brand)) return;
        if (usedCat[x.brand.category] && picked.length < count - 1) return;
        picked.push(x.brand); usedCat[x.brand.category] = 1; taken++;
      });
    }
    var isHome = function (b) { return b.tier === 'lokal' || b.tier === 'nasional'; };
    var isCross = function (b) { return b.tier === 'regional' || b.tier === 'global'; };
    // Kuota campuran: klub kecil dominan lokal/nasional (maks 1 lintas
    // negara), klub besar/elite tetap dapat jangkar negara/region di
    // tengah brand global, bukan monoton satu tier.
    if (profile.kelas === 'kecil') {
      take(isHome, count - 1); take(isCross, 1); take(isHome, count);
    } else if (profile.kelas === 'elite') {
      take(function (b) { return b.tier === 'nasional' || b.tier === 'regional'; }, 1);
      take(isCross, count); take(isHome, count);
    } else {
      take(isHome, 1); take(isCross, 1); take(function () { return true; }, count);
    }
    scored.forEach(function (x) {
      if (picked.length < count && picked.indexOf(x.brand) < 0) picked.push(x.brand);
    });
    return picked;
  }

  // Nilai dasar slot utama per musim sebelum faktor brand.
  MG.commercialBaseValue = function (state) {
    var club = MG.clubData(state.userClubId);
    var commercial = MG.staffEffects ? MG.staffEffects(state).commercial : 60;
    var exposure = (state.asean && state.asean.qualified) ? 1.12 : 1;
    return 7.4e9 * MG.incomeScaleFor(state.financeScale || 1) *
      (0.5 + (club ? club.fan : 5) * 0.055) * (0.82 + commercial / 260) * exposure;
  };

  function makeOffers(state, key, rng) {
    var def = slotDef(key);
    var base = MG.commercialBaseValue(state) * def.factor;
    var count = key === 'main' ? 5 : 4;
    return pickBrands(state, key, count).map(function (brand, i) {
      var value = Math.max(10e6, Math.round(base * brand.mult / 1e6) * 1e6);
      var bonus = Math.round(value * (0.08 + (i % 3) * 0.04));
      return {
        id: 'com-' + key + '-' + state.season + '-' + state.matchdayIndex + '-' + i,
        slot: key, name: brand.name, years: brand.years,
        category: brand.category, tier: brand.tier, origin: brand.origin,
        originCode: brand.originCode, region: brand.region,
        baseValue: value, currentValue: value,
        bonus: bonus, bonusBase: bonus,
        target: MG.commercialTargetsFor(state)[
          (i + MG.COMMERCIAL_SLOTS.indexOf(def)) % TARGETS.length],
        negoRound: 0, lastMsg: '', status: 'offered'
      };
    });
  }

  function syncLegacy(state) {
    var c = state.commercial;
    state.sponsor = c.slots.main || null;
    state.apparel = c.slots.apparel || null;
    state.ticketPrice = c.ticketPrices.liga;
    // sponsorOffers lama = penawaran slot utama (kompatibilitas UI/test).
    state.sponsorOffers = (c.offers.main || []).slice();
  }

  // Pastikan struktur komersial ada; migrasi save lama tanpa kehilangan
  // kontrak aktif. Aman dipanggil berkali-kali (render, sim, migrasi).
  MG.ensureCommercial = function (state) {
    if (!state || typeof state !== 'object') return null;
    if (!state.commercial || typeof state.commercial !== 'object') state.commercial = {};
    var c = state.commercial;
    c.slots = c.slots || {};
    c.offers = c.offers || {};
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      if (!(def.key in c.slots)) c.slots[def.key] = null;
      if (!Array.isArray(c.offers[def.key])) c.offers[def.key] = [];
    });
    // Migrasi kontrak lama (sekali saja; slot yang sengaja dikosongkan
    // sesudahnya tidak boleh hidup lagi dari field legacy).
    if (!c.legacyMigrated) {
      if (!c.slots.main && state.sponsor && state.sponsor.status === 'active') {
        c.slots.main = state.sponsor;
      }
      if (!c.slots.apparel && state.apparel && state.apparel.status === 'active') {
        c.slots.apparel = state.apparel;
      }
      c.legacyMigrated = true;
    }
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var contract = c.slots[def.key];
      if (contract) {
        contract.slot = def.key;
        if (!contract.status) contract.status = 'active';
        if (contract.paidThisSeason == null) contract.paidThisSeason = 0;
        if (contract.years == null) contract.years = 1;
        contract.target = MG.sanitizeCommercialTarget(state, contract.target);
      }
      (c.offers[def.key] || []).forEach(function (o) {
        o.target = MG.sanitizeCommercialTarget(state, o.target);
      });
    });
    // Harga tiket per kompetisi; harga lama menjadi harga liga.
    var club = MG.clubData ? MG.clubData(state.userClubId) : null;
    var baseTicket = state.ticketPrice || (club ? club.ticket : 40000) || 40000;
    c.ticketPrices = c.ticketPrices || {};
    if (!c.ticketPrices.liga) c.ticketPrices.liga = baseTicket;
    if (!c.ticketPrices.piala) c.ticketPrices.piala = Math.round(c.ticketPrices.liga * 0.9);
    if (!c.ticketPrices.kontinental) c.ticketPrices.kontinental = Math.round(c.ticketPrices.liga * 1.35);
    if (!c.merchStrategy) c.merchStrategy = 'standar';
    if (c.terminPaid == null) c.terminPaid = 0;
    if (c.tvTerminPaid == null) c.tvTerminPaid = 0;
    if (!c.seasonTicket) c.seasonTicket = null;
    // V2.9.7: penanda refresh penawaran berkala (save lama aman,
    // kontrak aktif tidak disentuh).
    if (c.lastOfferRefreshMd == null) c.lastOfferRefreshMd = -99;
    if (c.lastOfferRefreshSeason == null) c.lastOfferRefreshSeason = state.season || 0;
    // Penawaran untuk slot kosong yang belum punya penawaran.
    // V2.8.0: tawaran format lama (tanpa tier/kategori brand) diganti
    // katalog baru; kontrak aktif tidak disentuh sama sekali.
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var active = c.slots[def.key] && c.slots[def.key].status === 'active';
      c.offers[def.key].forEach(function (o) {
        if (o.currentValue == null) o.currentValue = o.baseValue;
        if (o.bonusBase == null) o.bonusBase = o.bonus || 0;
        if (o.negoRound == null) o.negoRound = 0;
      });
      var hasOffers = c.offers[def.key].some(function (o) {
        return o.status === 'offered' && o.tier && o.category;
      });
      // V2.9.7 slot aktif juga punya penawaran pengganti agar button
      // Ganti selalu berfungsi, bukan halaman kosong.
      if (!hasOffers && state.clubs && state.clubs[state.userClubId]) {
        c.offers[def.key] = makeOffers(state, def.key, null);
      }
    });
    syncLegacy(state);
    return c;
  };

  MG.createCommercialOffers = function (state, rng) {
    var c = MG.ensureCommercial(state);
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      c.offers[def.key] = makeOffers(state, def.key, rng || null);
    });
    syncLegacy(state);
    return c.offers;
  };

  // API lama: penawaran sponsor utama.
  MG.createSponsorOffers = function (state, rng) {
    MG.createCommercialOffers(state, rng);
    return state.sponsorOffers;
  };

  // ---- Negosiasi sponsor V2.8.0: tombol persen + dropdown paket ----
  // Tidak ada form angka manual. User memilih paket kontrak dari
  // dropdown, menekan Nego +10/+20/+30% (risiko ditampilkan jujur:
  // diterima penuh / counter-offer / sponsor pergi), Terima, atau
  // Tolak. Maksimal 3 ronde nego per tawaran; nilai akhir dibatasi
  // 130% penawaran awal seperti aturan lama.
  MG.COMMERCIAL_NEGO_MAX_ROUNDS = 3;
  MG.commercialNegoOdds = function (state, offer, pct) {
    var base = pct <= 10 ? [55, 40, 5] : pct <= 20 ? [35, 50, 15] : [18, 47, 35];
    var director = MG.staffEffects ? MG.staffEffects(state).commercial : 60;
    var accept = base[0] + clamp((director - 60) / 5, -6, 6);
    var walk = base[2];
    if (offer.tier === 'global') { accept -= 5; walk += 3; }
    if (offer.tier === 'lokal') { accept += 5; walk -= 3; }
    accept -= (offer.negoRound || 0) * 4;
    walk += (offer.negoRound || 0) * 3;
    accept = clamp(Math.round(accept), 3, 90);
    walk = clamp(Math.round(walk), 1, 80);
    var counter = Math.max(0, 100 - accept - walk);
    return { accept: accept, counter: counter, walk: walk };
  };

  function findOffer(state, slotKey, offerId) {
    var c = MG.ensureCommercial(state);
    var def = slotDef(slotKey);
    var offer = (c.offers[def.key] || []).find(function (x) {
      return x.id === offerId && x.status === 'offered';
    });
    return { c: c, def: def, offer: offer || null };
  }

  MG.negotiateCommercialOffer = function (state, slotKey, offerId, pct) {
    pct = [10, 20, 30].indexOf(Number(pct)) >= 0 ? Number(pct) : 10;
    var found = findOffer(state, slotKey, offerId);
    var offer = found.offer;
    if (!offer) return { ok: false, msg: 'Penawaran tidak ditemukan atau sudah kedaluwarsa.' };
    if ((offer.negoRound || 0) >= MG.COMMERCIAL_NEGO_MAX_ROUNDS) {
      return { ok: false, msg: offer.name + ' sudah mentok negosiasi (' +
        MG.COMMERCIAL_NEGO_MAX_ROUNDS + ' ronde). Terima paketnya atau tolak.' };
    }
    var cap = Math.round(offer.baseValue * 1.3);
    var current = offer.currentValue || offer.baseValue;
    if (current >= cap) {
      return { ok: false, msg: offer.name + ' sudah di batas maksimum 130% penawaran awal.' };
    }
    var asking = Math.min(cap, Math.round(current * (1 + pct / 100) / 1e6) * 1e6);
    var odds = MG.commercialNegoOdds(state, offer, pct);
    var roll = hash01((state.seed || 1) + '|nego|' + offer.id + '|' +
      (offer.negoRound || 0) + '|' + pct + '|' + current) * 100;
    offer.negoRound = (offer.negoRound || 0) + 1;
    function applyValue(v) {
      offer.currentValue = v;
      offer.bonus = Math.round((offer.bonusBase || offer.bonus || 0) * v / offer.baseValue);
    }
    if (roll < odds.accept) {
      applyValue(asking);
      offer.lastMsg = offer.name + ' menerima nego +' + pct + '%: ' +
        MG.fmtRp(asking) + '/musim. Tinggal pilih paket lalu Terima.';
      return { ok: true, outcome: 'accepted', value: asking, odds: odds, msg: offer.lastMsg };
    }
    if (roll < odds.accept + odds.counter) {
      var frac = 0.45 + hash01(offer.id + '|counter|' + offer.negoRound) * 0.3;
      var counter = Math.round((current + (asking - current) * frac) / 1e6) * 1e6;
      counter = Math.max(current + 1e6, Math.min(asking - 1e6, counter));
      if (counter <= current) counter = current;
      applyValue(counter);
      offer.lastMsg = offer.name + ' counter-offer di ' + MG.fmtRp(counter) +
        '/musim (kamu minta ' + MG.fmtRp(asking) + '). Terima, nego lagi, atau tolak.';
      return { ok: true, outcome: 'counter', value: counter, odds: odds, msg: offer.lastMsg };
    }
    offer.status = 'rejected';
    offer.lastMsg = offer.name + ' tersinggung nego +' + pct + '% dan menarik tawarannya.';
    if (MG.addNews) MG.addNews(state, offer.lastMsg + ' Slot ' + found.def.label +
      ' masih kosong; tawaran lain tetap tersedia.', 'warn');
    syncLegacy(state);
    return { ok: true, outcome: 'walked', value: current, odds: odds, msg: offer.lastMsg };
  };

  MG.rejectCommercialOffer = function (state, slotKey, offerId) {
    var found = findOffer(state, slotKey, offerId);
    if (!found.offer) return { ok: false, msg: 'Penawaran tidak ditemukan atau sudah kedaluwarsa.' };
    found.offer.status = 'declined';
    found.offer.lastMsg = 'Tawaran ' + found.offer.name + ' kamu tolak.';
    syncLegacy(state);
    return { ok: true, msg: found.offer.lastMsg };
  };

  // Paket kontrak siap pilih (dropdown): nilai/durasi/bonus.
  MG.commercialPackages = function (state, slotKey, offer) {
    var current = offer.currentValue || offer.baseValue;
    var cap = Math.round(offer.baseValue * 1.3);
    var bonus = offer.bonus || 0;
    function pkg(key, label, valueMult, years, bonusMult) {
      var value = Math.min(cap, Math.max(10e6, Math.round(current * valueMult / 1e6) * 1e6));
      return { key: key, label: label, perSeason: value, years: Math.max(1, years),
        bonus: Math.round(bonus * bonusMult) };
    }
    return [
      pkg('standar', 'Standar', 1, offer.years, 1),
      pkg('panjang', 'Jangka Panjang', 0.95, offer.years + 1, 1.2),
      pkg('pendek', 'Jangka Pendek', 1.08, offer.years - 1, 0.8),
      pkg('bonus', 'Fokus Bonus Target', 0.97, offer.years, 2)
    ];
  };

  MG.signCommercialOffer = function (state, slotKey, offerId, negotiatedValue, packageKey) {
    var c = MG.ensureCommercial(state);
    var def = slotDef(slotKey);
    if (c.slots[def.key] && c.slots[def.key].status === 'active') {
      return { ok: false, msg: 'Kontrak ' + def.label + ' masih aktif.' };
    }
    var offer = (c.offers[def.key] || []).find(function (x) {
      return x.id === offerId && x.status === 'offered';
    });
    if (!offer) return { ok: false, msg: 'Penawaran tidak ditemukan atau sudah kedaluwarsa.' };
    var years = offer.years, bonus = offer.bonus, value;
    if (packageKey) {
      var pack = MG.commercialPackages(state, def.key, offer)
        .find(function (p) { return p.key === packageKey; }) ||
        MG.commercialPackages(state, def.key, offer)[0];
      value = pack.perSeason; years = pack.years; bonus = pack.bonus;
    } else {
      value = Math.round(Number(negotiatedValue) || offer.currentValue || offer.baseValue);
    }
    var min = Math.round(offer.baseValue * 0.75), max = Math.round(offer.baseValue * 1.3);
    if (value < min || value > max) {
      return { ok: false, msg: 'Nilai kontrak di luar rentang yang diterima ' + offer.name +
        ' (' + MG.fmtRp(min) + '–' + MG.fmtRp(max) + '/musim).' };
    }
    offer.status = 'accepted';
    c.slots[def.key] = {
      slot: def.key, name: offer.name, years: years, perSeason: value,
      bonus: bonus, target: offer.target, paidThisSeason: 0, status: 'active',
      category: offer.category || null, tier: offer.tier || null,
      origin: offer.origin || null
    };
    c.offers[def.key].forEach(function (x) { if (x.id !== offerId) x.status = 'declined'; });
    syncLegacy(state);
    if (MG.addNews) MG.addNews(state, 'Kontrak ' + def.label + ' dengan ' + offer.name +
      ' disepakati senilai ' + MG.fmtRp(value) + '/musim selama ' + years +
      ' musim. Target: ' + offer.target + '.', 'good');
    return { ok: true, msg: 'Kontrak ' + def.label + ' berhasil ditandatangani.' };
  };

  // API lama: tanda tangan sponsor utama.
  MG.signSponsorOffer = function (state, offerId, negotiatedValue) {
    return MG.signCommercialOffer(state, 'main', offerId, negotiatedValue);
  };

  // Bantu simulasi/test: isi semua slot kosong dengan penawaran terbaik.
  MG.signAllCommercialSlots = function (state) {
    var c = MG.ensureCommercial(state);
    var total = 0;
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var active = c.slots[def.key] && c.slots[def.key].status === 'active';
      if (active) { total += c.slots[def.key].perSeason; return; }
      var best = (c.offers[def.key] || []).filter(function (o) { return o.status === 'offered'; })
        .sort(function (a, b) { return b.baseValue - a.baseValue; })[0];
      if (best && MG.signCommercialOffer(state, def.key, best.id, best.baseValue).ok) total += best.baseValue;
    });
    return total;
  };

  MG.commercialPerSeason = function (state) {
    var c = MG.ensureCommercial(state);
    return MG.COMMERCIAL_SLOTS.reduce(function (sum, def) {
      var contract = c.slots[def.key];
      return sum + (contract && contract.status === 'active' ? contract.perSeason : 0);
    }, 0);
  };
  MG.emptyCommercialSlots = function (state) {
    var c = MG.ensureCommercial(state);
    return MG.COMMERCIAL_SLOTS.filter(function (def) {
      return !(c.slots[def.key] && c.slots[def.key].status === 'active');
    });
  };

  // Akhir musim: bonus target + review prestasi V2.9.7. Finis 3 besar
  // nilai musim depan naik 8%; finis zona bawah nilai turun 10% dan
  // sponsor berdurasi panjang bisa membatalkan sisa kontrak.
  MG.commercialSeasonEnd = function (state, pos) {
    var c = MG.ensureCommercial(state);
    var leagueSize = (state.leagueIds || []).length || 18;
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var contract = c.slots[def.key];
      if (!contract || contract.status !== 'active') return;
      if (pos <= 3) {
        contract.perSeason = Math.round(contract.perSeason * 1.08 / 1e6) * 1e6;
        contract.performanceReview = 'naik';
        if (MG.addNews) MG.addNews(state, contract.name + ' menaikkan nilai ' +
          def.label + ' jadi ' + MG.fmtRp(contract.perSeason) +
          '/musim berkat finis peringkat ' + pos + '.', 'good');
      } else if (pos >= leagueSize - 2) {
        var cancelRoll = hash01((state.seed || 1) + '|cancel|' + def.key + '|' +
          state.season + '|' + contract.name);
        if ((contract.years || 1) > 1 && cancelRoll < 0.35) {
          if (MG.addNews) MG.addNews(state, contract.name + ' membatalkan sisa ' +
            'kontrak ' + def.label + ' setelah finis peringkat ' + pos +
            '. Slot kosong, penawaran baru masuk di Keuangan.', 'warn');
          contract.status = 'cancelled';
          c.slots[def.key] = null;
          return;
        }
        contract.perSeason = Math.max(10e6,
          Math.round(contract.perSeason * 0.9 / 1e6) * 1e6);
        contract.performanceReview = 'turun';
        if (MG.addNews) MG.addNews(state, contract.name + ' menurunkan nilai ' +
          def.label + ' jadi ' + MG.fmtRp(contract.perSeason) +
          '/musim setelah finis peringkat ' + pos + '.', 'warn');
      } else {
        contract.performanceReview = 'stabil';
      }
      contract.target = MG.sanitizeCommercialTarget(state, contract.target);
      var promoteSpots = (MG.leagueRule && state.leagueId &&
        MG.leagueRule(state.leagueId))
        ? MG.leagueRule(state.leagueId).promote : 3;
      var targetMet = contract.target === 'Finis 10 besar' ? pos <= 10
        : contract.target === 'Finis 4 besar' ? pos <= 4
        : contract.target === 'Lolos ke kompetisi kontinental' ? pos <= 3
        : contract.target === 'Promosi / finis zona promosi'
          ? pos <= Math.max(1, promoteSpots || 3) : true;
      if (targetMet && contract.bonus > 0) {
        state.balance += contract.bonus;
        if (MG.logFinance) MG.logFinance(state, 'Bonus performa ' + def.label + ' (' + contract.name + ')', contract.bonus);
      }
    });
  };
  MG.commercialNextSeason = function (state, rng) {
    var c = MG.ensureCommercial(state);
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var contract = c.slots[def.key];
      if (!contract || contract.status !== 'active') return;
      contract.years--;
      contract.paidThisSeason = 0;
      if (contract.years <= 0) {
        contract.status = 'expired';
        if (MG.addNews) MG.addNews(state, 'Kontrak ' + def.label + ' dengan ' + contract.name +
          ' berakhir. Negosiasikan kontrak baru di menu Keuangan/Komersial.', 'warn');
        c.slots[def.key] = null;
      }
    });
    c.terminPaid = 0;
    c.tvTerminPaid = 0;
    c.seasonTicket = null;
    MG.createCommercialOffers(state, rng || null);
    syncLegacy(state);
  };


  // ---- V2.9.7 reputasi, penawaran berkala, perpanjang/ganti ----
  // Reputasi komersial 0-100 dari posisi liga saat ini, kepercayaan
  // dewan, fanbase, divisi, dan partisipasi kontinental. Dipakai
  // untuk nilai penawaran masuk berkala dan review kontrak.
  MG.commercialReputation = function (state) {
    var profile = MG.commercialClubProfile(state);
    var score = 42 + profile.fan * 2.2;
    if (profile.division === 1) score += 10;
    else if (profile.division === 2) score += 2;
    else if (profile.division >= 4) score -= 12;
    else score -= 6;
    if (profile.continental) score += 10;
    score += clamp(((state.confidence == null ? 70 : state.confidence) - 70) * 0.18, -9, 6);
    if (MG.computeTable && state.leagueIds && state.results) {
      var table = MG.computeTable(state.leagueIds,
        state.results.filter(function (r) { return r.type === 'liga'; }));
      var idx = table.findIndex(function (t) { return t.id === state.userClubId; });
      var played = idx >= 0 ? table[idx].p : 0;
      if (idx >= 0 && played >= 3 && table.length > 1) {
        score += (0.5 - idx / (table.length - 1)) * 22;
      }
    }
    return Math.round(clamp(score, 5, 98));
  };
  MG.commercialReputationLabel = function (score) {
    return score >= 80 ? 'Elite' : score >= 65 ? 'Kuat' : score >= 50 ? 'Stabil'
      : score >= 35 ? 'Berkembang' : 'Kecil';
  };
  MG.commercialSummary = function (state) {
    var c = MG.ensureCommercial(state);
    var active = 0, offers = 0;
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      if (c.slots[def.key] && c.slots[def.key].status === 'active') active++;
      offers += (c.offers[def.key] || []).filter(function (o) {
        return o.status === 'offered';
      }).length;
    });
    var rep = MG.commercialReputation(state);
    return { totalPerSeason: MG.commercialPerSeason(state), activeSlots: active,
      emptySlots: MG.COMMERCIAL_SLOTS.length - active,
      totalSlots: MG.COMMERCIAL_SLOTS.length, incomingOffers: offers,
      reputation: rep, reputationLabel: MG.commercialReputationLabel(rep) };
  };
  // Penawaran masuk berkala (tiap 6 matchday dari weeklyProcess):
  // slot kosong dapat tawaran segar bernilai mengikuti reputasi saat
  // ini; slot aktif yang sisa kontraknya <=1 musim dapat tawaran
  // perpanjang dari sponsor yang sama. Deterministik, tanpa RNG karier.
  MG.refreshCommercialOffers = function (state, opts) {
    opts = opts || {};
    var c = MG.ensureCommercial(state);
    if (!state.clubs || !state.clubs[state.userClubId]) return { ok: false, refreshed: 0 };
    var rep = MG.commercialReputation(state);
    var repMult = 0.82 + rep / 220; // rep 5 -> 0.84, rep 98 -> 1.27
    var refreshed = 0, renewals = 0;
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var contract = c.slots[def.key];
      var active = contract && contract.status === 'active';
      if (true) {
        var fresh = makeOffers(state, def.key, null);
        fresh.forEach(function (o, i) {
          o.id = 'com-' + def.key + '-' + state.season + '-md' +
            (state.matchdayIndex || 0) + '-' + i;
          o.baseValue = Math.max(10e6, Math.round(o.baseValue * repMult / 1e6) * 1e6);
          o.currentValue = o.baseValue;
          o.bonus = Math.round(o.bonus * repMult); o.bonusBase = o.bonus;
          o.incoming = true; o.reputation = rep;
        });
        c.offers[def.key] = fresh;
        if (!active) refreshed++;
      }
      if (active && (contract.years || 1) <= 1 && !contract.renewalOfferedSeason) {
        contract.renewalOfferedSeason = state.season;
        renewals++;
        if (MG.addNews) MG.addNews(state, contract.name + ' membuka negosiasi ' +
          'perpanjang ' + def.label + ' (sisa kontrak 1 musim). Atur di ' +
          'Keuangan > Slot Komersial & Sponsor.', 'info');
      }
    });
    if ((refreshed || renewals) && !opts.silent && MG.addNews) {
      MG.addNews(state, 'Penawaran sponsor masuk diperbarui mengikuti reputasi ' +
        'klub (' + rep + ' - ' + MG.commercialReputationLabel(rep) + '): ' +
        refreshed + ' slot kosong dapat tawaran segar' +
        (renewals ? ', ' + renewals + ' sponsor membuka perpanjang' : '') +
        '. Klik Lihat Penawaran di Keuangan untuk membuka popup tawaran.', 'info');
    }
    c.lastOfferRefreshMd = state.matchdayIndex || 0;
    c.lastOfferRefreshSeason = state.season;
    syncLegacy(state);
    return { ok: true, refreshed: refreshed, renewals: renewals, reputation: rep };
  };
  // Perpanjang aman (tanpa nego): +2 musim, nilai disesuaikan reputasi
  // (-5%..+15%). Nego naik: minta +10/+20%, odds jujur deterministik;
  // diterima = +2 musim nilai penuh, counter = +1 musim nilai tengah,
  // ditolak = kontrak berjalan tetap, sponsor enggan perpanjang musim ini.
  MG.renewCommercialContract = function (state, slotKey, pct) {
    var c = MG.ensureCommercial(state);
    var def = slotDef(slotKey);
    var contract = c.slots[def.key];
    if (!contract || contract.status !== 'active') {
      return { ok: false, msg: 'Tidak ada kontrak aktif di slot ' + def.label + '.' };
    }
    // V2.9.11.1 anti-eksploitasi: perpanjang/nego hanya saat sisa
    // kontrak <=1 musim dan sekali per musim. Klik Perpanjang
    // berulang tidak lagi menaikkan nilai/durasi majemuk.
    if ((contract.years || 1) > 1) {
      return { ok: false, msg: 'Kontrak ' + contract.name + ' masih ' +
        contract.years + ' musim. Perpanjang dibuka saat sisa 1 musim.' };
    }
    if (contract.renewedSeason === state.season) {
      return { ok: false, msg: contract.name + ' sudah diperpanjang musim ini.' };
    }
    var rep = MG.commercialReputation(state);
    pct = Number(pct) || 0;
    if (pct <= 0) {
      var adj = clamp((rep - 55) / 300, -0.05, 0.15);
      contract.perSeason = Math.max(10e6,
        Math.round(contract.perSeason * (1 + adj) / 1e6) * 1e6);
      contract.years = (contract.years || 1) + 2;
      contract.renewalOfferedSeason = null;
      contract.renewedSeason = state.season;
      syncLegacy(state);
      var msg0 = contract.name + ' memperpanjang ' + def.label + ' 2 musim, ' +
        'nilai ' + MG.fmtRp(contract.perSeason) + '/musim (reputasi ' + rep + ').';
      if (MG.addNews) MG.addNews(state, msg0, 'good');
      return { ok: true, outcome: 'extended', value: contract.perSeason,
        years: contract.years, msg: msg0 };
    }
    pct = [10, 20].indexOf(pct) >= 0 ? pct : 10;
    if (contract.renewalRefusedSeason === state.season) {
      return { ok: false, msg: contract.name + ' sudah menolak nego perpanjang ' +
        'musim ini. Perpanjang aman atau ganti sponsor.' };
    }
    var asking = Math.round(contract.perSeason * (1 + pct / 100) / 1e6) * 1e6;
    var accept = clamp(38 + (rep - 55) * 0.7 - (pct - 10) * 1.6, 5, 85);
    var walk = clamp(30 - (rep - 55) * 0.4 + (pct - 10) * 1.2, 5, 70);
    var roll = hash01((state.seed || 1) + '|renew|' + def.key + '|' + state.season +
      '|' + pct + '|' + contract.perSeason) * 100;
    if (roll < accept) {
      contract.perSeason = asking;
      contract.years = (contract.years || 1) + 2;
      contract.renewalOfferedSeason = null;
      contract.renewedSeason = state.season;
      syncLegacy(state);
      var msg1 = contract.name + ' menerima nego perpanjang +' + pct + '%: ' +
        MG.fmtRp(asking) + '/musim, kontrak +2 musim.';
      if (MG.addNews) MG.addNews(state, msg1, 'good');
      return { ok: true, outcome: 'accepted', value: asking, years: contract.years, msg: msg1 };
    }
    if (roll < accept + (100 - accept - walk)) {
      var counter = Math.round(contract.perSeason * (1 + pct / 200) / 1e6) * 1e6;
      contract.perSeason = counter;
      contract.years = (contract.years || 1) + 1;
      contract.renewalOfferedSeason = null;
      contract.renewedSeason = state.season;
      syncLegacy(state);
      var msg2 = contract.name + ' counter perpanjang di ' + MG.fmtRp(counter) +
        '/musim, kontrak +1 musim.';
      if (MG.addNews) MG.addNews(state, msg2, 'info');
      return { ok: true, outcome: 'counter', value: counter, years: contract.years, msg: msg2 };
    }
    contract.renewalRefusedSeason = state.season;
    var msg3 = contract.name + ' menolak nego perpanjang +' + pct +
      '%. Kontrak berjalan tetap sampai habis; perpanjang aman atau cari pengganti.';
    if (MG.addNews) MG.addNews(state, msg3, 'warn');
    return { ok: true, outcome: 'refused', value: contract.perSeason,
      years: contract.years, msg: msg3 };
  };
  // Ganti sponsor aktif dengan penawaran masuk: sponsor lama dibayar
  // kompensasi putus kontrak 15% nilai semusim bila sisa >1 musim.
  MG.replaceCommercialContract = function (state, slotKey, offerId, packageKey) {
    var c = MG.ensureCommercial(state);
    var def = slotDef(slotKey);
    var old = c.slots[def.key];
    if (!old || old.status !== 'active') {
      return MG.signCommercialOffer(state, def.key, offerId, null, packageKey);
    }
    var fee = (old.years || 1) > 1 ? Math.round(old.perSeason * 0.15) : 0;
    if (fee > 0 && state.balance < fee) {
      return { ok: false, msg: 'Saldo tidak cukup untuk kompensasi putus kontrak ' +
        old.name + ' (' + MG.fmtRp(fee) + ').' };
    }
    var oldName = old.name;
    c.slots[def.key] = null;
    var res = MG.signCommercialOffer(state, def.key, offerId, null, packageKey);
    if (!res.ok) { c.slots[def.key] = old; syncLegacy(state); return res; }
    if (fee > 0) {
      state.balance -= fee;
      if (MG.logFinance) MG.logFinance(state,
        'Kompensasi putus kontrak ' + def.label + ' (' + oldName + ')', -fee);
    }
    var msg = 'Sponsor ' + def.label + ' diganti dari ' + oldName + ' ke ' +
      c.slots[def.key].name + (fee ? ' (kompensasi ' + MG.fmtRp(fee) + ')' : '') + '.';
    if (MG.addNews) MG.addNews(state, msg, 'info');
    return { ok: true, msg: msg, fee: fee };
  };

  // ---- Tiket per kompetisi + tiket musiman ----
  MG.ticketPriceFor = function (state, compType) {
    var c = MG.ensureCommercial(state);
    if (compType === 'piala') return c.ticketPrices.piala;
    if (compType === 'asean' || compType === 'kontinental') return c.ticketPrices.kontinental;
    return c.ticketPrices.liga;
  };
  MG.setTicketPrices = function (state, prices) {
    var c = MG.ensureCommercial(state);
    var club = MG.clubData(state.userClubId);
    var reference = club ? club.ticket : c.ticketPrices.liga;
    ['liga', 'piala', 'kontinental'].forEach(function (key) {
      var v = Math.round(Number(prices && prices[key]) || 0);
      if (v > 0) c.ticketPrices[key] = clamp(v, 5000, Math.max(50000, reference * 4));
    });
    syncLegacy(state);
    return c.ticketPrices;
  };
  MG.seasonTicketEstimate = function (state) {
    var c = MG.ensureCommercial(state);
    var club = MG.clubData(state.userClubId);
    var homeLeague = Math.max(6, Math.floor((state.leagueIds || []).length / 1) - 1);
    var demand = clamp(0.10 + (club ? club.fan : 5) * 0.018 +
      (state.facilities ? state.facilities.stadium * 0.01 : 0), 0.08, 0.42);
    var seats = Math.round((club ? club.cap : 10000) * demand);
    var price = Math.round(c.ticketPrices.liga * homeLeague * 0.75);
    return { seats: seats, pricePerSeat: price, total: seats * price, homeLeagueMatches: homeLeague };
  };
  MG.sellSeasonTickets = function (state) {
    var c = MG.ensureCommercial(state);
    if (c.seasonTicket && c.seasonTicket.season === state.season) {
      return { ok: false, msg: 'Tiket musiman musim ini sudah dijual.' };
    }
    if (state.matchdayIndex > 8) {
      return { ok: false, msg: 'Penjualan tiket musiman hanya di awal musim (sebelum pekan 9).' };
    }
    var est = MG.seasonTicketEstimate(state);
    c.seasonTicket = { season: state.season, sold: est.seats, amount: est.total, pricePerSeat: est.pricePerSeat };
    state.balance += est.total;
    if (MG.logFinance) MG.logFinance(state, 'Penjualan tiket musiman (' + MG.fmtNum(est.seats) + ' kursi, diskon 25%)', est.total);
    if (MG.addNews) MG.addNews(state, 'Tiket musiman terjual ' + MG.fmtNum(est.seats) +
      ' kursi, pemasukan di muka ' + MG.fmtRp(est.total) + '.', 'good');
    return { ok: true, msg: 'Tiket musiman terjual: ' + MG.fmtRp(est.total) + ' masuk kas.' };
  };

  // ---- Merchandise ----
  MG.MERCH_STRATEGIES = {
    terjangkau: { label: 'Terjangkau', priceMult: 0.75, volumeMult: 1.45,
      desc: 'Harga murah, volume penjualan tinggi, margin tipis.' },
    standar: { label: 'Standar', priceMult: 1, volumeMult: 1,
      desc: 'Seimbang antara harga dan volume.' },
    premium: { label: 'Premium', priceMult: 1.5, volumeMult: 0.62,
      desc: 'Harga mahal, volume turun, margin per unit tinggi.' }
  };
  MG.merchMultiplier = function (state) {
    var c = MG.ensureCommercial(state);
    var strategy = MG.MERCH_STRATEGIES[c.merchStrategy] || MG.MERCH_STRATEGIES.standar;
    var apparelBoost = c.slots.apparel && c.slots.apparel.status === 'active' ? 1.3 : 1;
    var star = 1;
    var squad = state.clubs && state.clubs[state.userClubId] ? state.clubs[state.userClubId].squad : [];
    var best = squad.reduce(function (m, p) { return Math.max(m, p.rating || 0); }, 0);
    if (best >= 82) star = 1.18; else if (best >= 78) star = 1.1;
    return strategy.priceMult * strategy.volumeMult * apparelBoost * star;
  };
  MG.setMerchStrategy = function (state, key) {
    var c = MG.ensureCommercial(state);
    if (!MG.MERCH_STRATEGIES[key]) return { ok: false, msg: 'Strategi merchandise tidak dikenal.' };
    c.merchStrategy = key;
    return { ok: true, msg: 'Strategi merchandise: ' + MG.MERCH_STRATEGIES[key].label + '.' };
  };

  // ---- Hak siar, operasional, hadiah kompetisi ----
  MG.tvIncomePerSeason = function (state) {
    var club = MG.clubData(state.userClubId);
    var fan = club ? club.fan : 5;
    if (MG.isIndonesia && MG.isIndonesia(state)) {
      if (state.division === 1) return (10 + fan * 0.6) * 1e9;
      if (state.division === 2) return 4.5e9;
      if (state.division === 3) return 2.6e9;
      return 0.9e9; // Liga 4: hak siar kecil tapi nyata
    }
    return (10 + fan * 0.6) * 1e9 * MG.incomeScaleFor(state.financeScale || 1);
  };
  MG.monthlyOpsCost = function (state) {
    var fx = MG.staffEffects ? MG.staffEffects(state) : { opsCostMult: 1 };
    var fac = state.facilities || { training: 2, academy: 2 };
    return Math.round((500e6 + fac.training * 50e6 + fac.academy * 35e6) *
      MG.opsScaleFor(state.financeScale || 1) * fx.opsCostMult);
  };
  // Hadiah partisipasi per babak + bonus juara, diskalakan financeScale.
  MG.competitionPrize = function (state, compType, round, isWinner) {
    var scale = MG.incomeScaleFor(state.financeScale || 1);
    var roundFactor = [1, 1.6, 2.6, 4.2, 6][clamp((round || 1) - 1, 0, 4)];
    if (compType === 'asean' || compType === 'kontinental') {
      return Math.round((isWinner ? 4e9 : 0.6e9 * roundFactor) * scale);
    }
    return Math.round((isWinner ? 2.5e9 : 0.35e9 * roundFactor) * scale);
  };

  // ---- Proyeksi keuangan bulanan (transparansi UI) ----
  MG.financeProjection = function (state) {
    var c = MG.ensureCommercial(state);
    var wages = MG.monthlyWageBill ? MG.monthlyWageBill(state, state.userClubId) : 0;
    var ops = MG.monthlyOpsCost(state);
    var academy = MG.academyMonthlyCost ? MG.academyMonthlyCost(state) : { total: 0, wages: 0, ops: 0, sponsorCover: 0 };
    var fx = MG.staffEffects ? MG.staffEffects(state) : { merchMult: 1 };
    var club = MG.clubData(state.userClubId);
    var merchMonthly = Math.round((club ? club.fan : 5) * 40e6 *
      MG.opsScaleFor(state.financeScale || 1) * fx.merchMult *
      (0.7 + (state.facilities ? state.facilities.commercial : 2) * 0.12) * MG.merchMultiplier(state));
    var commercialMonthly = Math.round(MG.commercialPerSeason(state) / 10);
    var tvMonthly = Math.round(MG.tvIncomePerSeason(state) / 10);
    // Estimasi tiket: ~2 laga kandang/bulan, okupansi kasar 35%.
    var ticketMonthly = Math.round((club ? club.cap : 10000) * 0.35 * c.ticketPrices.liga * 2);
    var transferFin = MG.transferFinanceSummary ? MG.transferFinanceSummary(state)
      : { obligationsDueNextSeason: 0, receivablesDueNextSeason: 0, bonusPotential: 0, monthlyReserve: 0 };
    var income = merchMonthly + commercialMonthly + tvMonthly + ticketMonthly;
    var expense = wages + ops + academy.total + transferFin.monthlyReserve;
    var empty = MG.emptyCommercialSlots(state);
    var suggestions = [];
    if (empty.length) suggestions.push('Isi ' + empty.length + ' slot komersial kosong (' +
      empty.map(function (s) { return s.label; }).join(', ') + ') di menu Keuangan.');
    if (!c.seasonTicket && state.matchdayIndex <= 8) suggestions.push('Jual tiket musiman untuk pemasukan di muka.');
    if (income < expense) suggestions.push('Proyeksi minus: pertimbangkan jual pemain bergaji besar, ' +
      'naikkan harga tiket secara wajar, atau strategi merchandise premium.');
    if (state.balance < 0) suggestions.push('Saldo minus: pinjaman dewan tersedia sekali semusim di menu Keuangan.');
    if (transferFin.obligationsDueNextSeason > 0) suggestions.push('Cicilan transfer ' +
      MG.fmtRp(transferFin.obligationsDueNextSeason) + ' jatuh tempo musim depan; cadangan ' +
      MG.fmtRp(transferFin.monthlyReserve) + '/bulan sudah masuk proyeksi.');
    if (transferFin.receivablesDueNextSeason > 0) suggestions.push('Piutang cicilan transfer ' +
      MG.fmtRp(transferFin.receivablesDueNextSeason) + ' masuk musim depan.');
    return {
      wages: wages, staffWages: MG.staffWageTotal ? MG.staffWageTotal(state) : 0,
      ops: ops, academyMonthly: academy.total,
      academyWages: academy.wages, academyOps: academy.ops,
      academySponsorCover: academy.sponsorCover, merchMonthly: merchMonthly,
      commercialMonthly: commercialMonthly, tvMonthly: tvMonthly,
      ticketMonthly: ticketMonthly, incomeMonthly: income,
      expenseMonthly: expense, netMonthly: income - expense,
      transferObligationsDue: transferFin.obligationsDueNextSeason,
      transferReceivablesDue: transferFin.receivablesDueNextSeason,
      transferBonusPotential: transferFin.bonusPotential,
      transferMonthlyReserve: transferFin.monthlyReserve,
      emptySlots: empty.map(function (s) { return s.key; }),
      suggestions: suggestions
    };
  };

  // ---- Pinjaman dewan (pemulihan, sekali semusim) ----
  MG.boardLoanStatus = function (state) {
    var used = state.loanUsedSeason === state.season;
    var wages = MG.monthlyWageBill ? MG.monthlyWageBill(state, state.userClubId) : 0;
    var cap = Math.round(Math.max(3 * wages, 2 * MG.monthlyOpsCost(state)));
    return { available: !used && state.balance < 0, used: used, cap: cap,
             outstanding: state.boardLoan ? state.boardLoan.amount : 0 };
  };
  MG.requestBoardLoan = function (state) {
    var status = MG.boardLoanStatus(state);
    if (status.used) return { ok: false, msg: 'Pinjaman dewan sudah dipakai musim ini.' };
    if (state.balance >= 0) return { ok: false, msg: 'Pinjaman dewan hanya saat saldo minus.' };
    var amount = Math.min(status.cap, Math.round(Math.abs(state.balance) * 1.2));
    state.balance += amount;
    state.loanUsedSeason = state.season;
    state.boardLoan = { amount: amount, repay: Math.round(amount * 1.1), season: state.season };
    state.confidence = clamp((state.confidence == null ? 70 : state.confidence) - 12, 0, 100);
    if (MG.logFinance) MG.logFinance(state, 'Pinjaman dewan (dibayar 110% musim depan)', amount);
    if (MG.addNews) MG.addNews(state, 'Dewan menyuntikkan pinjaman ' + MG.fmtRp(amount) +
      ' agar klub tetap beroperasi. Kepercayaan dewan turun; pinjaman dibayar 110% musim depan.', 'warn');
    return { ok: true, msg: 'Pinjaman dewan ' + MG.fmtRp(amount) + ' masuk kas.' };
  };
  MG.repayBoardLoan = function (state) {
    if (!state.boardLoan) return 0;
    var repay = state.boardLoan.repay || state.boardLoan.amount;
    state.balance -= repay;
    if (MG.logFinance) MG.logFinance(state, 'Pembayaran pinjaman dewan (110%)', -repay);
    if (MG.addNews) MG.addNews(state, 'Pinjaman dewan dibayar ' + MG.fmtRp(repay) + '.', 'info');
    state.boardLoan = null;
    return repay;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
