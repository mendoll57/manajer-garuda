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
  MG.CLUBS_L4 = [];
  MG.INDONESIA_TIER_IMPORT_STATUS = {
    season:'2026-27',
    tier3:{ expected:24, imported:MG.CLUBS_L3.length, source:'Regulasi Liga Nusantara 2026/27 Pasal 6', complete:true },
    tier4:{ expected:null, imported:0, source:null, complete:false, note:'Peserta Liga 4 ditetapkan per Asprov/provinsi dan belum tersedia satu daftar nasional tervalidasi untuk musim ini.' }
  };
})(typeof window !== 'undefined' ? window : globalThis);
