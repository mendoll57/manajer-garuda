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

  // ---- V3.2 aturan registrasi skuad per liga (37 liga katalog) --------
  // maxForeign/maxNonHomegrown/maxForeignMatchday/maxForeignXI = null
  // berarti tidak ada batas terpisah yang dimodelkan. Angka yang tidak
  // terverifikasi resmi dilabeli "adaptasi" di note, bukan diklaim eksak.
  // u21Exempt: pemain usia <=21 tidak dihitung ke maxSquad senior &
  // batas non-homegrown (pola Premier League/UEFA List B, disederhanakan).
  function SR(maxSquad, maxForeign, maxNonHomegrown, matchday, xi,
      minLocal, minHomegrown, u21Exempt, source, note) {
    return { maxSquad: maxSquad, maxForeign: maxForeign,
      maxNonHomegrown: maxNonHomegrown, maxForeignMatchday: matchday,
      maxForeignXI: xi, minLocal: minLocal, minHomegrown: minHomegrown,
      u21Exempt: !!u21Exempt, source: source, note: note };
  }
  var UEFA_NOTE = 'Adaptasi UEFA: List A 25 senior, maks 17 non-homegrown ' +
    '(min 8 homegrown), U21 bebas List B; homegrown dibaca dari flag ' +
    'homegrown pemain, kuota non-UE terpisah tidak dimodelkan.';
  var UEFA_SRC = 'Aturan registrasi UEFA (List A/B) + liga domestik';
  function uefa() { return SR(25, null, 17, null, null, null, 8, true, UEFA_SRC, UEFA_NOTE); }
  MG.SQUAD_RULES = {
    'id-super': SR(35, 11, null, 9, 7, 24, null, false,
      'Regulasi Super League Indonesia (kuota asing 11/9/7)',
      'Skuad maks 35, asing terdaftar 11, skuad laga 9, XI 7; min lokal 24 tersirat dari 35-11.'),
    'id-championship': SR(30, 3, null, 3, 3, 27, null, false,
      'Adaptasi Championship Indonesia',
      'Adaptasi: kuota asing kecil divisi 2 (belum terverifikasi resmi), skuad 30.'),
    'id-nusantara': SR(30, 0, null, 0, 0, 30, null, false,
      'Adaptasi Liga Nusantara',
      'Adaptasi: tanpa pemain asing di tier 3, skuad 30 lokal.'),
    'id-liga4': SR(30, 0, null, 0, 0, 30, null, false,
      'Adaptasi Liga 4',
      'Adaptasi: tanpa pemain asing di Liga 4, skuad 30 lokal.'),
    'my-super': SR(35, 12, null, 10, 7, 23, null, false,
      'Adaptasi MFL Malaysia Super League',
      'Adaptasi kuota asing Malaysia (angka disederhanakan, bukan klaim resmi).'),
    'th-thai1': SR(35, 9, null, 7, 5, 26, null, false,
      'Adaptasi Thai League 1',
      'Adaptasi: asing+Asia+ASEAN digabung maks 9 terdaftar, 7 skuad laga, 5 XI.'),
    'vn-vleague': SR(30, 3, null, 3, 3, 27, null, false,
      'V.League 1 Vietnam (3 asing)',
      'Maks 3 pemain asing; naturalisasi tidak dimodelkan terpisah.'),
    'sg-spl': SR(35, 9, null, 9, 7, 26, null, false,
      'Adaptasi Singapore Premier League',
      'Adaptasi kuota asing SPL (disederhanakan).'),
    'ph-pfl': SR(35, 15, null, 11, 8, 20, null, false,
      'Adaptasi Philippines Football League',
      'Adaptasi longgar: PFL historis minim kuota; batas game agar skuad tetap campuran lokal.'),
    'jp-j1': SR(40, null, null, null, null, null, 2, false,
      'J1 League (tanpa kuota asing sejak 2019)',
      'Tanpa batas asing; cap skuad game 40 + min 2 homegrown (pola JFA disederhanakan).'),
    'kr-k1': SR(35, 6, null, 6, 5, 29, null, false,
      'Adaptasi K League 1',
      'Adaptasi: 6 asing terdaftar (termasuk slot Asia digabung), 5 di XI.'),
    'sa-spl': SR(35, 10, null, 8, 8, 25, null, false,
      'Saudi Pro League (10 asing)',
      '10 asing terdaftar (termasuk 2 U21 di real life, digabung), maks 8 skuad laga/XI.'),
    'us-mls': SR(30, 8, null, null, null, null, null, false,
      'MLS roster rules (international slots)',
      'Adaptasi: roster senior 30, 8 slot internasional (real life bisa diperdagangkan antar klub).'),
    'au-aleague': SR(26, 5, null, 5, 5, 21, null, false,
      'A-League (5 visa players)',
      'Maks 5 pemain visa/asing; skuad senior+scholarship disederhanakan maks 26.'),
    'en-premier': SR(25, null, 17, null, null, null, 8, true,
      'Premier League squad rules',
      '25 senior, maks 17 non-homegrown (min 8 homegrown), U21 bebas; homegrown dari flag pemain (adaptasi definisi asosiasi).'),
    'es-laliga': uefa(), 'it-seriea': uefa(), 'de-bundesliga': uefa(),
    'fr-ligue1': uefa(), 'nl-eredivisie': uefa(), 'pt-primeira': uefa(),
    'be-proleague': uefa(),
    'en-championship': SR(25, null, 17, null, null, null, 8, true,
      'EFL Championship squad rules (adaptasi)',
      'Disamakan pola Premier League: 25 senior, 17 non-homegrown, U21 bebas.'),
    'es-segunda': uefa(), 'it-serieb': uefa(), 'de-2bundesliga': uefa(),
    'fr-ligue2': uefa(), 'nl-eerste': uefa(), 'pt-liga2': uefa(),
    'be-challenger': uefa(),
    'br-seriea': SR(40, null, null, 9, 9, null, null, false,
      'CBF Brasil (9 asing di match sheet)',
      'Tanpa cap asing terdaftar; maks 9 asing di daftar pertandingan/XI, cap skuad game 40.'),
    'br-serieb': SR(40, null, null, 9, 9, null, null, false,
      'CBF Brasil (9 asing di match sheet)',
      'Sama Serie A: maks 9 asing skuad laga/XI, cap skuad game 40.'),
    'ar-primera': SR(35, 6, null, 5, 5, 29, null, false,
      'Adaptasi AFA Argentina',
      'Adaptasi: 6 asing terdaftar, 5 skuad laga/XI.'),
    'ar-nacional': SR(35, 4, null, 4, 4, 31, null, false,
      'Adaptasi Primera Nacional Argentina',
      'Adaptasi kuota asing divisi 2 Argentina (disederhanakan).'),
    'uy-primera': SR(35, 6, null, 6, 5, 29, null, false,
      'Adaptasi Liga AUF Uruguay',
      'Adaptasi: 6 asing terdaftar, 5 di XI.'),
    'cl-primera': SR(35, 6, null, 5, 5, 29, null, false,
      'Adaptasi ANFP Chile',
      'Adaptasi: 6 asing terdaftar, 5 skuad laga/XI.'),
    'co-primera': SR(35, 4, null, 4, 3, 31, null, false,
      'Adaptasi Dimayor Kolombia',
      'Adaptasi: 4 asing terdaftar, 3 di XI.')
  };
  var HOME_NAT = { ID:'IDN', US:'USA', MY:'MAS', TH:'THA', VN:'VIE',
    SG:'SIN', PH:'PHI', JP:'JPN', KR:'KOR', SA:'KSA', AU:'AUS', EN:'ENG',
    ES:'ESP', IT:'ITA', DE:'GER', FR:'FRA', NL:'NED', PT:'POR', BE:'BEL',
    BR:'BRA', AR:'ARG', UY:'URU', CL:'CHI', CO:'COL' };
  function homeNatOf(countryId) {
    return MG.homeNatFor ? MG.homeNatFor(countryId)
      : (HOME_NAT[countryId] || countryId || 'IDN');
  }
  function clubOfId(clubId) {
    return clubId && MG.clubData ? MG.clubData(clubId) : null;
  }
  // Terima: leagueId string | objek klub | (state, clubId) | state saja.
  MG.squadRuleFor = function (a, b) {
    var leagueId = null, clubId = null, countryId = null;
    if (typeof a === 'string') {
      if (MG.SQUAD_RULES[a]) leagueId = a; else clubId = a;
    } else if (a && typeof a === 'object') {
      if (a.leagueId && !a.clubs) { leagueId = a.leagueId; countryId = a.country; }
      else {
        clubId = b || a.userClubId;
        leagueId = a.leagueId; countryId = a.countryId;
      }
    }
    if (typeof b === 'string' && MG.SQUAD_RULES[b]) leagueId = b;
    var club = clubOfId(clubId);
    if (club) { leagueId = club.leagueId || leagueId; countryId = club.country || countryId; }
    var rule = leagueId ? MG.SQUAD_RULES[leagueId] : null;
    if (!rule) {
      // Fallback aman untuk liga di luar katalog: pola UEFA-ish.
      rule = SR(30, null, null, null, null, null, null, false,
        'Adaptasi default', 'Liga di luar katalog 37: cap skuad game 30.');
      leagueId = leagueId || null;
    }
    var league = leagueId && MG.leagueById ? MG.leagueById(leagueId) : null;
    if (league) countryId = league.country || countryId;
    return Object.assign({}, rule, { leagueId: leagueId,
      countryId: countryId || null, homeNat: homeNatOf(countryId),
      clubId: clubId || null });
  };
  MG.isForeignPlayer = function (player, ruleOrCountry) {
    if (!player || !player.nat) return false;
    var countryId = typeof ruleOrCountry === 'string'
      ? ruleOrCountry : ruleOrCountry && ruleOrCountry.countryId;
    var home = ruleOrCountry && ruleOrCountry.homeNat
      ? ruleOrCountry.homeNat : homeNatOf(countryId);
    if (countryId === 'EN' &&
        ['ENG','SCO','WAL','NIR','GBR'].indexOf(player.nat) >= 0) return false;
    // Pemain generated lama ber-nat kode negara 2 huruf (EN/ID/dll).
    if (player.nat === countryId) return false;
    return player.nat !== home;
  };
  function isHomegrown(player, rule) {
    if (typeof player.homegrown === 'boolean') return player.homegrown;
    return !MG.isForeignPlayer(player, rule);
  }
  MG.isHomegrownPlayer = isHomegrown;
  function countSquad(squad, rule) {
    var counts = { total: squad.length, senior: 0, u21: 0, foreign: 0,
      local: 0, homegrown: 0, nonHomegrown: 0 };
    squad.forEach(function (p) {
      var u21 = (p.age || 99) <= 21;
      if (u21) counts.u21++; else counts.senior++;
      var foreign = MG.isForeignPlayer(p, rule);
      if (foreign) counts.foreign++; else counts.local++;
      if (isHomegrown(p, rule)) counts.homegrown++;
      else if (!(rule.u21Exempt && u21)) counts.nonHomegrown++;
    });
    counts.registered = rule.u21Exempt ? counts.senior : counts.total;
    return counts;
  }
  function ruleWarnings(rule, counts) {
    var warnings = [], violations = [];
    function check(label, value, max) {
      if (max == null) return;
      if (value > max) violations.push(label + ' ' + value + '/' + max + ' (melebihi batas)');
      else if (value === max) warnings.push(label + ' sudah penuh ' + value + '/' + max);
      else if (max - value === 1) warnings.push(label + ' tersisa 1 slot (' + value + '/' + max + ')');
    }
    check('Skuad terdaftar', counts.registered, rule.maxSquad);
    check('Pemain asing', counts.foreign, rule.maxForeign);
    check('Non-homegrown', counts.nonHomegrown, rule.maxNonHomegrown);
    if (rule.minLocal != null && counts.local < rule.minLocal &&
        (rule.maxSquad == null || counts.registered >= rule.maxSquad - 2))
      warnings.push('Pemain lokal ' + counts.local + '/' + rule.minLocal + ' (di bawah minimum bila skuad penuh)');
    if (rule.minHomegrown != null && counts.homegrown < rule.minHomegrown && (rule.maxSquad == null || counts.registered >= rule.maxSquad - 2))
      warnings.push('Homegrown ' + counts.homegrown + '/' + rule.minHomegrown + ' (di bawah minimum)');
    return { warnings: warnings, violations: violations };
  }
  MG.squadRuleStatus = function (state, clubId, extraPlayer) {
    var cid = clubId || (state && state.userClubId);
    var rule = MG.squadRuleFor(state, cid);
    var squad = ((state && state.clubs && state.clubs[cid]) || {}).squad || [];
    var list = squad.slice();
    if (extraPlayer && !list.some(function (p) { return p.id === extraPlayer.id; }))
      list.push(extraPlayer);
    var counts = countSquad(list, rule);
    var w = ruleWarnings(rule, counts);
    return { ok: w.violations.length === 0, clubId: cid, rule: rule,
      counts: counts, warnings: w.warnings, violations: w.violations,
      msg: w.violations.length ? 'Melanggar aturan skuad: ' + w.violations.join('; ') + '.'
        : w.warnings.length ? 'Aturan skuad: ' + w.warnings.join('; ') + '.'
        : 'Skuad sesuai aturan registrasi liga.' };
  };
  // Boleh mendaftarkan pemain ini ke klub itu? (transfer/pinjam/bebas/
  // promosi akademi). Minimum lokal/homegrown hanya memblokir bila
  // penambahan membuat minimum mustahil dicapai dalam sisa slot.
  MG.canRegisterPlayer = function (state, clubId, player) {
    if (player == null && clubId && typeof clubId === 'object') {
      player = clubId; clubId = state && state.userClubId;
    }
    if (!player) return { ok: false, msg: 'Pemain tidak ditemukan.', counts: null, warnings: [] };
    var cid = clubId || (state && state.userClubId);
    var status = MG.squadRuleStatus(state, cid, player);
    var rule = status.rule, counts = status.counts;
    var violations = status.violations.slice();
    var remaining = rule.maxSquad == null ? 99
      : Math.max(0, rule.maxSquad - counts.registered);
    if (rule.minLocal != null && counts.local + remaining < rule.minLocal)
      violations.push('Pemain lokal tidak akan mencapai minimum ' + rule.minLocal);
    if (rule.minHomegrown != null && counts.homegrown + remaining < rule.minHomegrown)
      violations.push('Homegrown tidak akan mencapai minimum ' + rule.minHomegrown);
    var ok = violations.length === 0;
    return { ok: ok, clubId: cid, rule: rule, counts: counts,
      warnings: status.warnings, violations: violations,
      msg: ok ? player.name + ' bisa didaftarkan (' + counts.registered + '/' +
          (rule.maxSquad == null ? '∞' : rule.maxSquad) + ' skuad' +
          (rule.maxForeign != null ? ', asing ' + counts.foreign + '/' + rule.maxForeign : '') +
          (rule.maxNonHomegrown != null ? ', non-homegrown ' + counts.nonHomegrown + '/' + rule.maxNonHomegrown : '') + ').'
        : player.name + ' tidak bisa didaftarkan: ' + violations.join('; ') +
          '. Lepas/pinjamkan pemain lain dulu, bos.' };
  };
  // Validasi XI + matchday (XI+bench) terhadap kuota asing.
  MG.lineupRuleStatus = function (state, clubId, xi, bench) {
    if (Array.isArray(clubId)) { bench = xi; xi = clubId; clubId = state && state.userClubId; }
    var rule = MG.squadRuleFor(state, clubId);
    var players = (xi || []).map(function (e) { return e && e.player ? e.player : e; }).filter(Boolean);
    var benchPlayers = (bench || []).map(function (e) { return e && e.player ? e.player : e; }).filter(Boolean);
    var foreignXI = players.filter(function (p) { return MG.isForeignPlayer(p, rule); }).length;
    var foreignMatchday = foreignXI + benchPlayers
      .filter(function (p) { return MG.isForeignPlayer(p, rule); }).length;
    var violations = [], warnings = [];
    if (rule.maxForeignXI != null && foreignXI > rule.maxForeignXI)
      violations.push('Asing di XI ' + foreignXI + '/' + rule.maxForeignXI);
    if (rule.maxForeignMatchday != null && foreignMatchday > rule.maxForeignMatchday)
      violations.push('Asing di skuad laga ' + foreignMatchday + '/' + rule.maxForeignMatchday);
    if (rule.maxForeignXI != null && foreignXI === rule.maxForeignXI)
      warnings.push('Kuota asing XI penuh ' + foreignXI + '/' + rule.maxForeignXI);
    return { ok: violations.length === 0, rule: rule,
      counts: { foreignXI: foreignXI, foreignMatchday: foreignMatchday,
        xi: players.length, bench: benchPlayers.length },
      warnings: warnings, violations: violations,
      msg: violations.length ? 'Lineup melanggar kuota: ' + violations.join('; ') + '.'
        : 'Lineup sesuai kuota asing liga.' };
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
