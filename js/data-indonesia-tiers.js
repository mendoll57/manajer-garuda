// data-indonesia-tiers.js — peserta resmi Liga Nusantara 2026/27.
// Sumber: Regulasi Liga Nusantara 2026/27, Pasal 6 (I.League/PSSI), 24 klub.
// https://assets.ileague.id/uploads/files/regulasi-liga-nusantara-2026-27-20261218133156-0fiamd.pdf
// Data klub tingkat 3 ini season-scoped. Lokasi/stadion/logo yang belum tervalidasi
// sengaja memakai fallback; jangan menebak identitas visual atau stadion.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var names = [
    'Batavia FC','Donggala United FC','Gresik United','Persikotas Nusantara',
    'Pasuruan United','Pekanbaru FC','Perseden Denpasar','Persekabpas',
    'Persekat','Persiba Bantul','Persibangga Purbalingga','Persibo Bojonegoro',
    'Persika Karanganyar','Persikota Kota Tangerang','Persikutim Patriot United',
    'Persinab FC','Persinga Ngawi','Persipa','Persipani Paniai',
    'Persitara Jakarta Utara','Pesik Kuningan','PS Ngada',
    'Putra Sang Fajar FC','Sriwijaya FC'
  ];
  MG.CLUBS_L3 = names.map(function (name, i) {
    var id = name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    return {
      id:'idn-l3-' + id, name:name, short:name.split(/\s+/).map(function (x){return x.charAt(0);}).join('').slice(0,3).toUpperCase(),
      country:'IDN', tier:3, season:'2026-27', city:'Indonesia', stadium:'Belum diverifikasi',
      cap:5000, strength:58 + (i % 5), fan:2, ticket:20000, island:'Indonesia',
      color:'#1e3a8a', logo:null, source:'I.League/PSSI — Regulasi Liga Nusantara 2026/27 Pasal 6',
      sourceUrl:'https://assets.ileague.id/uploads/files/regulasi-liga-nusantara-2026-27-20261218133156-0fiamd.pdf',
      verificationStatus:'official-participant-list'
    };
  });

  // Snapshot historis Liga 4 2025/26 dari Asprov PSSI Jawa Timur dan Jawa Tengah.
  // Bukan daftar nasional; musim dan region wajib dipertahankan.
  var l4Regions = [
    { region:'JATIM', source:'https://suryakabar.com/2025/11/26/liga-4-kapal-api-piala-gubernur-jatim-2025-2026-diikuti-69-klub-ini-daftar-klub-pesertanya/', names:["HW Ponorogo","Arek Simo Putra","Suryanaga Connection FC","HW FC","PSBK Kota Blitar","Persinga Ngawi","Kediri United","FC Pare","Persem Mojokerto","ASIFA FC","Persebo 1964 Bondowoso","Inter Pemuda Kediri","Assyabaab Bangil","Persikoba Kota Batu","Mitra Bola Utama","Persebo Muda Bondowoso","Blayu FC","Mojosari Putra","Arek Surabaya","PS Kota Pahlawan","Bajul Ijo","Surabaya Muda","Persedikab Kediri","Mojokerto FC","Perssu Sumenep","Gen B Mojokerto","Malang United FC","Triple’s Kediri","Persewangi Banyuwangi","Bumi Wali FC","Pasuruan United","PSPK Kota Pasuruan","Kresna Unesa FC","Perseba Bangkalan","PSIL Lumajang","Persenga Nganjuk","Bojonegoro FC","Persegres Putra","Persida Sidoarjo","Persid Jember","Perseta Tulungagung","Persatu Tuban","Lamongan FC","Persepam Pamekasan","PSBI Blitar","PS Mojokerto Putra","Sinar Harapan","AC Majapahit","Persemag Magetan","Perseta 1970","PSID Jombang","Blitar Poetra","Persekap Pasuruan","Persepon Ponorogo","Persekam","Madiun Putra","Akor FC","Nganjuk Ladang","PSSS Situbondo","Mitra Surabaya","Persekama Kabupaten Madiun","PSM Madiun","Perspa Pacitan","Madura FC","Persema Malang","Banyuwangi Putra","Sinar Mas Kabupaten Malang","Putra Mars Surabaya","Putra Jaya Kabupaten Pasuruan"] },
    { region:'JATENG', source:'https://pssijateng.com/wp-content/uploads/2025/12/REGULASI_LIGA-4-JATENG-2025-2026.pdf', names:["Persibara Banjarnegara","Wijaya Kusuma FC Cilacap","PSIR Rembang","Persik Kendal","Slawi United FC","Persiharjo Sukoharjo","Persak Kebumen","Persibat Batang","Persikaba Blora","Persebi Boyolali","PSD Demak","Persibas Banyumas","ISP Purworejo","Safin Pati FC","Persibangga Purbalingga","Persikama Kabupaten Magelang","Revo Football Club Semarang","Persipur Purwodadi","Persitema Temanggung","PPSM Sakti Magelang","PSIK Klaten","PSIW Wonosobo","PSIP Pemalang","Bhayangkara Muda FC","Wisesa FC Semarang","Mahesa Jenar Muda Semarang"] }
  ];
  MG.CLUBS_L4 = [];
  l4Regions.forEach(function (region) {
    region.names.forEach(function (name, i) {
      var slug = name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      MG.CLUBS_L4.push({
        id:'idn-l4-' + region.region.toLowerCase() + '-' + slug,
        name:name, short:name.split(' ').map(function (x){return x.charAt(0);}).join('').slice(0,3).toUpperCase(),
        country:'IDN', tier:4, season:'2025-26', region:region.region,
        city:region.region === 'JATIM' ? 'Jawa Timur' : 'Jawa Tengah',
        stadium:'Belum diverifikasi', cap:3000, strength:50 + (i % 6), fan:1, ticket:15000,
        island:'Jawa', color:'#1e3a8a', logo:null,
        source:'Asprov PSSI ' + region.region + ' — peserta Liga 4 2025/26',
        sourceUrl:region.source, verificationStatus:'regional-participant-list'
      });
    });
  });

  // Liga 4 disimpan sebagai arsip peserta per musim dan wilayah. Jangan gabungkan
  // kedua wilayah menjadi satu liga atau gunakan snapshot ini sebagai peserta 2026/27.
  MG.INDONESIA_L4_GROUPS = ['JATIM','JATENG'].map(function (region) {
    var clubs = MG.CLUBS_L4.filter(function (club) { return club.region === region && club.season === '2025-26'; });
    return {
      id:'idn-l4-2025-26-' + region.toLowerCase(), season:'2025-26', tier:4,
      region:region, name:region === 'JATIM' ? 'Liga 4 Jawa Timur' : 'Liga 4 Jawa Tengah',
      clubIds:clubs.map(function (club) { return club.id; }),
      source:clubs[0] ? clubs[0].source : null,
      sourceUrl:clubs[0] ? clubs[0].sourceUrl : null,
      verificationStatus:'historical-regional-snapshot'
    };
  });

  MG.INDONESIA_TIER_IMPORT_STATUS = {
    season:'2026-27',
    tier3:{ expected:24, imported:MG.CLUBS_L3.length, source:'Regulasi Liga Nusantara 2026/27 Pasal 6', complete:true },
    tier4:{ expected:95, imported:MG.CLUBS_L4.length, source:'Asprov PSSI Jawa Timur dan Jawa Tengah 2025/26', complete:false,
      regions:{ JATIM:{expected:69, imported:MG.INDONESIA_L4_GROUPS[0].clubIds.length}, JATENG:{expected:26, imported:MG.INDONESIA_L4_GROUPS[1].clubIds.length} },
      note:'Arsip historis dua provinsi untuk musim 2025/26; bukan daftar nasional dan bukan peserta musim 2026/27.' }
  };
})(typeof window !== 'undefined' ? window : globalThis);
