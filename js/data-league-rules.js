// Aturan kompetisi per liga katalog (V2.9.11.1).
// Sumber: aturan resmi liga/konfederasi + Wikipedia musim 2025-26/2026,
// diringkas. tiebreak: 'gd' selisih gol dulu, 'h2h' head-to-head dulu,
// 'wins' jumlah kemenangan dulu (Brasil). zones = zona kontinental/
// promosi/degradasi real life; adaptasi katalog dilabeli di README.
(function (global) {
  'use strict';
  var MG = global.MG = global.MG || {};
  // format, tiebreak, promosi, degradasi, zona, catatan adaptasi
  MG.LEAGUE_RULES = {
    'id-super': ['round-robin 18 tim', 'h2h', 0, 3, 'Juara+peringkat 2: ACL Two/ACC sesuai slot AFC; degradasi 3'],
    'id-championship': ['round-robin 18 tim', 'h2h', 3, 3, 'Promosi 3 (juara+runner-up+playoff), degradasi 3'],
    'id-nusantara': ['grup+knockout 24 tim', 'h2h', 3, 4, 'Promosi 3, degradasi ke Liga 4'],
    'id-liga4': ['grup regional 59 klub katalog', 'gd', 4, 0, 'Juara grup promosi; adaptasi: real 64+ klub putaran nasional'],
    'my-super': ['round-robin 12 tim (real 13)', 'gd', 0, 0, 'Juara: ACL Two; Piala Malaysia: ACC; tanpa degradasi otomatis'],
    'th-thai1': ['round-robin 16 tim', 'h2h', 0, 3, 'Juara+runner-up: ACL Elite/Two; degradasi 3'],
    'vn-vleague': ['round-robin 14 tim', 'gd', 0, 1, 'Juara: ACL Two/ACC; degradasi 1 + playoff'],
    'sg-spl': ['round-robin 8 tim (real 9)', 'gd', 0, 0, 'Juara: ACL Two/ACC; tanpa degradasi'],
    'ph-pfl': ['round-robin 10 tim', 'gd', 0, 0, 'Juara: ACC; tanpa degradasi'],
    'jp-j1': ['round-robin 20 tim', 'gd', 0, 3, 'Top 3: ACL Elite (juara+2), peringkat 4/piala: ACL Two; degradasi 3'],
    'kr-k1': ['split atas/bawah 12 tim', 'gd', 0, 1, 'Juara+runner-up: ACL Elite, piala: ACL Two; degradasi 1+playoff'],
    'sa-spl': ['round-robin 18 tim', 'h2h', 0, 3, 'Top 3: ACL Elite (2 langsung+1 playoff); degradasi 3'],
    'us-mls': ['konferensi Timur/Barat 30 tim + playoff MLS Cup', 'wins', 0, 0, 'Supporters Shield+MLS Cup+US Open Cup: Concacaf Champions Cup; tanpa degradasi'],
    'au-aleague': ['round-robin 13 tim + finals series', 'gd', 0, 0, 'Juara reguler/finals: ACL Elite/Two sesuai AFC; tanpa degradasi'],
    'en-premier': ['round-robin 20 tim', 'gd', 0, 3, 'Top 4 (+EPS bila koefisien 2 besar): UCL, 5-6/piala: UEL, berikutnya UECL; degradasi 3'],
    'es-laliga': ['round-robin 20 tim', 'h2h', 0, 3, 'Top 4 (+EPS): UCL, 5-6: UEL, 7: UECL; degradasi 3'],
    'it-seriea': ['round-robin 20 tim', 'h2h', 0, 3, 'Top 4: UCL, 5-6/piala: UEL, 7: UECL; degradasi 3; juara seri poin: playoff'],
    'de-bundesliga': ['round-robin 18 tim', 'gd', 0, 2, 'Top 4: UCL, 5/piala: UEL, 6: UECL; degradasi 2 + playoff peringkat 16'],
    'fr-ligue1': ['round-robin 18 tim', 'gd', 0, 2, 'Top 3: UCL, 4 kualifikasi UCL, 5/piala: UEL, 6: UECL; degradasi 2 + playoff'],
    'nl-eredivisie': ['round-robin 18 tim', 'gd', 0, 2, 'Top 2: UCL, 3 kualifikasi, piala/peringkat: UEL/UECL playoff; degradasi 2+playoff'],
    'pt-primeira': ['round-robin 18 tim', 'h2h', 0, 2, 'Top 2: UCL, 3/piala: UEL, 4-5: UECL; degradasi 2+playoff'],
    'be-proleague': ['round-robin 16 + playoff juara', 'gd', 0, 2, 'Juara/top playoff: UCL, berikutnya UEL/UECL; adaptasi katalog tanpa fase playoff penuh'],
    'en-championship': ['round-robin 24 tim', 'gd', 2, 3, 'Promosi 2 langsung + playoff 3-6; degradasi 3'],
    'es-segunda': ['round-robin 22 tim', 'h2h', 2, 4, 'Promosi 2 + playoff 3-6; degradasi 4'],
    'it-serieb': ['round-robin 20 tim', 'h2h', 2, 3, 'Promosi 2 + playoff; degradasi 3 + playout'],
    'de-2bundesliga': ['round-robin 18 tim', 'gd', 2, 2, 'Promosi 2 + playoff peringkat 3; degradasi 2+playoff'],
    'fr-ligue2': ['round-robin 18 tim', 'gd', 2, 2, 'Promosi 2 + playoff; degradasi 2'],
    'nl-eerste': ['periode + playoff 20 tim', 'gd', 2, 0, 'Juara+runner-up promosi, periode ke playoff; tanpa degradasi'],
    'pt-liga2': ['round-robin 18 tim', 'h2h', 2, 2, 'Promosi 2 + playoff peringkat 3; degradasi 2'],
    'be-challenger': ['round-robin 17 tim', 'gd', 2, 0, 'Promosi 2; tim B tidak promosi'],
    'br-seriea': ['round-robin 20 tim', 'wins', 0, 4, 'Top 6: Libertadores (4 langsung+2 kualifikasi), 7-12: Sudamericana; degradasi 4'],
    'br-serieb': ['round-robin 20 tim', 'wins', 4, 4, 'Promosi 4; degradasi 4'],
    'ar-primera': ['Apertura/Clausura 30 tim + tabel tahunan', 'gd', 0, 2, 'Juara turnamen+tabel tahunan: Libertadores/Sudamericana; degradasi tabel tahunan+promedios (adaptasi)'],
    'ar-nacional': ['2 zona 36 tim + final/playoff', 'gd', 2, 4, 'Promosi 2 (final+reducido); degradasi 4'],
    'uy-primera': ['Apertura/Clausura/Intermedio 16 tim', 'gd', 0, 3, 'Juara+tabel tahunan: Libertadores/Sudamericana; degradasi promedios (adaptasi)'],
    'cl-primera': ['round-robin 16 tim', 'gd', 0, 2, 'Top 3: Libertadores, 4-7: Sudamericana; degradasi 2'],
    'co-primera': ['Apertura/Clausura 20 tim + cuadrangulares', 'gd', 0, 2, 'Juara+tabel reclasificación: Libertadores/Sudamericana; degradasi promedios (adaptasi)']
  };
  MG.leagueRule = function (leagueId) {
    var r = MG.LEAGUE_RULES[leagueId];
    if (!r) return null;
    return { leagueId: leagueId, format: r[0], tiebreak: r[1],
      promote: r[2], relegate: r[3], zones: r[4], points: '3-1-0' };
  };
  // Struktur zona/region resmi kompetisi kontinental + kelengkapan katalog.
  MG.CONTINENTAL_ZONES = {
    ucl: 'UEFA 55 asosiasi; katalog 8 negara Eropa, slot koefisien adaptasi 24 klub',
    uel: 'UEFA; katalog 8 negara, 16 klub adaptasi',
    uecl: 'UEFA; katalog 8 negara, 8 klub adaptasi',
    'acl-elite': 'AFC zona Barat + Timur; katalog Asia/Australia, 16 klub adaptasi 2 zona',
    'acl-two': 'AFC zona Barat + Timur; katalog, 16 klub adaptasi 2 zona',
    acc: 'AFF 12 negara; katalog ASEAN 6 negara + undangan AFF dilabeli, 12 klub',
    lib: 'CONMEBOL 10 negara; katalog 5 negara (BR/AR/UY/CL/CO), 32 klub adaptasi',
    suda: 'CONMEBOL 10 negara; katalog 5 negara, 32 klub adaptasi',
    concacaf: 'Concacaf 41 asosiasi; katalog MLS saja, 16 klub adaptasi dilabeli',
    cwc: '6 konfederasi FIFA; 8 juara kontinental katalog adaptasi (real 32 klub)'
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
