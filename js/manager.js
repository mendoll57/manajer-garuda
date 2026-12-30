// manager.js — mode karier (Sandbox/Normal/Story), rating manajer, bab Story,
// dan tawaran kerja berbasis rating. Rating 0-100 memengaruhi kualitas tawaran.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  MG.GAME_MODES = {
    sandbox: { id:'sandbox', label:'Sandbox', desc:'Bebas bereksperimen: tidak bisa dipecat, dana awal besar dan bisa ditambah, Editor Data tanpa batas. Rating tetap dicatat, tawaran klub hanya opsional.', short:'Tanpa pemecatan • dana besar • editor bebas' },
    normal: { id:'normal', label:'Normal', desc:'Karier standar: tekanan dewan dan pemecatan berlaku. Rating manajer naik-turun mengikuti hasil dan menentukan kualitas tawaran klub.', short:'Tekanan dewan • bisa dipecat • rating dari hasil' },
    story: { id:'story', label:'Story', desc:'Karier dengan bab tujuan berurutan (bertahan, promosi/kualifikasi, piala, dinasti), event media/dewan, reward milestone, dan ayunan rating lebih besar.', short:'Bab tujuan • drama media/dewan • mulai Lisensi D' }
  };

  MG.managerGrade = function (rating) {
    if (rating >= 90) return 'Legenda';
    if (rating >= 82) return 'Elite Dunia';
    if (rating >= 74) return 'Top';
    if (rating >= 66) return 'Profesional';
    if (rating >= 58) return 'Berkembang';
    if (rating >= 48) return 'Pemula';
    return 'Terancam';
  };

  // ---- V3.0 Identitas Pelatih -------------------------------------------
  MG.LICENSE_TIERS = [
    { id:'grassroots', label:'Lisensi D (Grassroots)', short:'D', startRating:45,
      maxStrength:72, minDivision:3, salaryMult:0.55, courseCost:2.5e8,
      courseWeeks:4, needRating:50, needHonours:0,
      auto:{ rating:52, honours:1, wins:15, seasons:1 } },
    { id:'c', label:'Lisensi C', short:'C', startRating:55,
      maxStrength:79, minDivision:2, salaryMult:0.8, courseCost:7.5e8,
      courseWeeks:6, needRating:58, needHonours:0,
      auto:{ rating:62, honours:2, wins:40, seasons:3 } },
    { id:'b', label:'Lisensi B', short:'B', startRating:62,
      maxStrength:84, minDivision:1, salaryMult:1, courseCost:1.5e9,
      courseWeeks:8, needRating:66, needHonours:1,
      auto:{ rating:72, honours:4, wins:90, seasons:6 } },
    { id:'a', label:'Lisensi A', short:'A', startRating:70,
      maxStrength:89, minDivision:1, salaryMult:1.35, courseCost:3e9,
      courseWeeks:10, needRating:74, needHonours:2,
      auto:{ rating:82, honours:7, wins:160, seasons:10 } },
    { id:'pro', label:'Lisensi Pro', short:'PRO', startRating:78,
      maxStrength:99, minDivision:1, salaryMult:1.8, courseCost:5e9,
      courseWeeks:12, needRating:82, needHonours:4,
      auto:null }
  ];
  MG.licenseTier = function (id) {
    return MG.LICENSE_TIERS.find(function (x) { return x.id === id; }) ||
      MG.LICENSE_TIERS[1];
  };
  // V3.9 lisensi awal tidak lagi gratis sampai Pro: Story mulai D,
  // Normal maks B (cukup untuk divisi teratas domestik; A/Pro diraih
  // lewat kursus/prestasi agar kursus bermakna), Sandbox bebas.
  MG.startLicenseCap = function (gameMode) {
    return gameMode === 'story' ? 'grassroots'
      : gameMode === 'sandbox' ? 'pro' : 'b';
  };
  MG.clampStartLicense = function (gameMode, licenseId) {
    var cap = MG.LICENSE_TIERS.findIndex(function (x) {
      return x.id === MG.startLicenseCap(gameMode);
    });
    var idx = MG.LICENSE_TIERS.findIndex(function (x) {
      return x.id === licenseId;
    });
    if (idx < 0) idx = cap;
    return MG.LICENSE_TIERS[Math.min(idx, cap)].id;
  };
  MG.AVATAR_PRESETS = [
    { id:'klasik', label:'Klasik', face:'oval', hair:'pendek', skin:'#c68863',
      outfit:'jas', color:'#14532d', accessory:'tanpa' },
    { id:'muda', label:'Muda', face:'bulat', hair:'spike', skin:'#e0ac82',
      outfit:'tracksuit', color:'#1d4ed8', accessory:'tanpa' },
    { id:'veteran', label:'Veteran', face:'kotak', hair:'botak', skin:'#8d5524',
      outfit:'jas', color:'#111827', accessory:'kacamata' },
    { id:'elegan', label:'Elegan', face:'oval', hair:'panjang', skin:'#f1c6a5',
      outfit:'blazer', color:'#7c2d12', accessory:'anting' },
    { id:'sporty', label:'Sporty', face:'bulat', hair:'keriting', skin:'#6f4428',
      outfit:'tracksuit', color:'#b91c1c', accessory:'topi' },
    { id:'hijab', label:'Hijab', face:'oval', hair:'hijab', skin:'#d99a6c',
      outfit:'blazer', color:'#0f766e', accessory:'tanpa' }
  ];
  MG.AVATAR_OPTIONS = {
    face: [['oval','Oval'],['bulat','Bulat'],['kotak','Kotak']],
    hair: [['pendek','Pendek'],['spike','Spike'],['keriting','Keriting'],
      ['panjang','Panjang'],['botak','Botak'],['hijab','Hijab']],
    skin: [['#f1c6a5','Terang'],['#e0ac82','Sawo muda'],['#c68863','Sawo'],
      ['#8d5524','Cokelat'],['#6f4428','Gelap']],
    outfit: [['jas','Jas'],['blazer','Blazer'],['tracksuit','Tracksuit'],
      ['kemeja','Kemeja']],
    color: [['#14532d','Hijau'],['#1d4ed8','Biru'],['#b91c1c','Merah'],
      ['#111827','Hitam'],['#7c2d12','Cokelat'],['#6d28d9','Ungu'],
      ['#ca8a04','Emas']],
    accessory: [['tanpa','Tanpa'],['kacamata','Kacamata'],['topi','Topi'],
      ['anting','Anting']]
  };
  function validAvatarOption(kind, value, fallback) {
    return (MG.AVATAR_OPTIONS[kind] || []).some(function (x) {
      return x[0] === value;
    }) ? value : fallback;
  }
  MG.normalizeAvatar = function (avatar) {
    var preset = MG.AVATAR_PRESETS.find(function (x) {
      return avatar && x.id === avatar.preset;
    }) || MG.AVATAR_PRESETS[0];
    var a = Object.assign({}, preset, avatar || {});
    return {
      preset: preset.id,
      face: validAvatarOption('face', a.face, preset.face),
      hair: validAvatarOption('hair', a.hair, preset.hair),
      skin: validAvatarOption('skin', a.skin, preset.skin),
      outfit: validAvatarOption('outfit', a.outfit, preset.outfit),
      color: validAvatarOption('color', a.color, preset.color),
      accessory: validAvatarOption('accessory', a.accessory, preset.accessory)
    };
  };
  MG.fifaCountryOptions = function () {
    return (MG.FIFA_TEAMS_RAW || []).map(function (row) {
      var p = String(row).split('|');
      return { code:p[0], name:p[1], points:Number(p[2]) || 0,
        confederation:p[3], iso2:p[4] };
    }).sort(function (a, b) { return a.name.localeCompare(b.name); });
  };
  MG.nationalityInfo = function (code) {
    var all = MG.fifaCountryOptions();
    return all.find(function (x) { return x.code === code; }) ||
      all.find(function (x) { return x.code === 'IDN'; }) ||
      { code:'IDN', name:'Indonesia', iso2:'ID', confederation:'AFC' };
  };
  // Negara katalog playable untuk negara awal Story. Inggris memakai
  // kode katalog EN, sisanya ISO2 FIFA sama dengan katalog.
  MG.catalogCountryForNationality = function (code) {
    var info = MG.nationalityInfo(code);
    var id = info.code === 'ENG' ? 'EN' : info.iso2;
    return (MG.COUNTRIES || []).some(function (c) { return c.id === id; })
      ? id : null;
  };
  MG.defaultManagerIdentity = function (state, input) {
    input = input || {};
    var club = state && MG.clubData ? MG.clubData(state.userClubId) : null;
    var fallbackCode = club && club.country === 'EN' ? 'ENG'
      : club && club.country ? (MG.fifaCountryOptions().find(function (x) {
          return x.iso2 === club.country;
        }) || {}).code : 'IDN';
    var nat = MG.nationalityInfo(input.nationalityCode || fallbackCode || 'IDN');
    var license = MG.licenseTier(input.licenseTier || 'c');
    return {
      avatar: MG.normalizeAvatar(input.avatar),
      age: Math.max(21, Math.min(75, Math.round(input.age) || 35)),
      ageSeason: input.ageSeason || (state && state.season) || 2026,
      nationalityCode: nat.code, nationalityName: nat.name,
      nationalityIso2: nat.iso2, confederation: nat.confederation,
      licenseTier: license.id, licenseCourse: input.licenseCourse || null,
      fameBonus: Number(input.fameBonus) || 0,
      contract: input.contract || null,
      identityV30: true
    };
  };
  MG.ensureManagerIdentity = function (state, input) {
    if (!state) return null;
    var existed = !!state.managerIdentity;
    state.managerIdentity = MG.defaultManagerIdentity(state,
      Object.assign({}, state.managerIdentity || {}, input || {}));
    var idn = state.managerIdentity;
    if (!idn.contract) {
      var club = MG.clubData ? MG.clubData(state.userClubId) : null;
      idn.contract = {
        clubId: state.userClubId,
        clubName: club ? club.name : state.userClubId,
        salary: MG.managerSalaryFor ? MG.managerSalaryFor(state, club) : 0,
        seasons: 2, signedSeason: state.season || 2026,
        untilSeason: (state.season || 2026) + 1, renewals: 0
      };
    }
    if (!state.cutsceneQueue) state.cutsceneQueue = [];
    if (!state.storyDrama) state.storyDrama = { pending:null, log:[], lastMd:-99, seq:0 };
    state.storyDrama.log = state.storyDrama.log || [];
    if (!existed && !state.identityV30News && MG.addNews && state.userClubId &&
        state.matchdayIndex > 0) {
      state.identityV30News = true;
      MG.addNews(state, { cat:'story', importance:'penting',
        clubId: state.userClubId, title:'Kartu pelatih V3.0 aktif',
        body:'Avatar, kewarganegaraan, lisensi, dan kartu pelatih bisa diatur ' +
          'di Karier/Pengaturan tanpa reset save.' });
    }
    return idn;
  };
  MG.managerFame = function (state) {
    var p = state.managerProfile || {};
    var idn = state.managerIdentity || {};
    return clamp(Math.round((p.rating || 55) * 0.55 +
      (p.reputation || 50) * 0.3 + Math.min(15, (p.trophies || 0) * 3) +
      (idn.fameBonus || 0)), 0, 100);
  };
  MG.managerSalaryFor = function (state, club, offerSalary) {
    var p = state.managerProfile || { rating:55 };
    var idn = state.managerIdentity || {};
    var lic = MG.licenseTier(idn.licenseTier);
    var league = club && MG.leagueById ? MG.leagueById(club.leagueId) : null;
    var scale = league ? league.financeScale : (state.financeScale || 1);
    // V3.1 gaji kini benar-benar dibayar kas klub tiap bulan, jadi
    // skala liga harus terasa: Liga 4 (scale 0,08) gaji puluhan juta,
    // bukan ratusan juta yang menghabiskan kas klub kecil.
    var base = offerSalary || (120e6 + Math.pow(p.rating || 55, 2) * 90000) *
      Math.max(0.06, Math.min(2.2, Math.pow(Math.max(0.02, scale), 0.7) * 0.6));
    return Math.round(base * lic.salaryMult / 1e6) * 1e6;
  };
  MG.canManageClub = function (state, club) {
    if (!club) return { ok:false, reason:'Klub tidak ditemukan.' };
    if (state && state.gameMode === 'sandbox') return { ok:true, reason:'' };
    var lic = MG.licenseTier(state && state.managerIdentity
      ? state.managerIdentity.licenseTier : 'c');
    var tier = club.tier || 1;
    if ((club.strength || 0) > lic.maxStrength || tier < lic.minDivision) {
      return { ok:false, license:lic,
        reason: lic.label + ' belum cukup untuk ' + club.name +
          ' (kekuatan ' + club.strength + ', tier ' + tier +
          '). Naikkan lisensi dulu.' };
    }
    return { ok:true, license:lic, reason:'' };
  };
  MG.nextLicense = function (state) {
    var idn = MG.ensureManagerIdentity(state);
    var idx = MG.LICENSE_TIERS.findIndex(function (x) {
      return x.id === idn.licenseTier;
    });
    return MG.LICENSE_TIERS[idx + 1] || null;
  };
  MG.licenseEligible = function (state) {
    var next = MG.nextLicense(state);
    if (!next) return { ok:false, next:null, reason:'Sudah Lisensi Pro.' };
    var p = state.managerProfile || {};
    var honours = (p.trophies || 0) + (p.promotions || 0);
    var rating = Math.round(p.rating || 0);
    var ok = rating >= next.needRating || honours >= next.needHonours;
    // Kursus selalu bisa diambil; rating/trofi hanya syarat diskon 50%,
    // jadi teksnya jangan terdengar seperti syarat wajib naik lisensi.
    return { ok:ok, next:next, honours:honours,
      reason: ok
        ? 'Syarat diskon kursus 50% terpenuhi (rating ' + rating +
          ', trofi/promosi ' + honours + ').'
        : 'Kursus bisa diambil kapan saja; diskon 50% kalau rating ≥ ' +
          next.needRating + ' atau trofi/promosi ≥ ' + next.needHonours +
          ' (sekarang rating ' + rating + ', trofi/promosi ' + honours + ').' };
  };
  MG.licenseCourseCost = function (state) {
    var elig = MG.licenseEligible(state);
    if (!elig.next) return 0;
    return Math.round(elig.next.courseCost * (elig.ok ? 0.5 : 1) *
      Math.max(0.35, Math.min(2, state.financeScale || 1)));
  };
  MG.enrollLicenseCourse = function (state) {
    var idn = MG.ensureManagerIdentity(state);
    var elig = MG.licenseEligible(state);
    if (!elig.next) return { ok:false, msg:elig.reason };
    if (idn.licenseCourse) return { ok:false, msg:'Kursus lisensi sedang berjalan.' };
    // Kursus adalah jalur mandiri; prestasi memberi diskon biaya 50%.
    var cost = MG.licenseCourseCost(state);
    if ((state.balance || 0) < cost)
      return { ok:false, msg:'Dana klub tidak cukup untuk kursus ' +
        elig.next.label + ' (' + MG.fmtRp(cost) + ').' };
    state.balance -= cost;
    if (MG.logFinance) MG.logFinance(state, 'Kursus ' + elig.next.label, -cost);
    idn = MG.ensureManagerIdentity(state);
    idn.licenseCourse = { target:elig.next.id, weeksLeft:elig.next.courseWeeks,
      totalWeeks:elig.next.courseWeeks, cost:cost,
      startedSeason:state.season, startedMd:state.matchdayIndex };
    if (MG.addNews) MG.addNews(state, { cat:'story', importance:'penting',
      clubId:state.userClubId, title:'Kursus ' + elig.next.label + ' dimulai',
      body:'Biaya ' + MG.fmtRp(cost) + ', selesai dalam ' +
        elig.next.courseWeeks + ' pekan pertandingan.' });
    return { ok:true, msg:'Kursus ' + elig.next.label + ' dimulai (' +
      elig.next.courseWeeks + ' pekan).' };
  };
  MG.licenseTick = function (state) {
    var idn = state.managerIdentity;
    if (!idn || !idn.licenseCourse) return null;
    idn.licenseCourse.weeksLeft--;
    if (idn.licenseCourse.weeksLeft > 0) return null;
    var target = MG.licenseTier(idn.licenseCourse.target);
    idn.licenseTier = target.id;
    idn.licenseCourse = null;
    if (state.managerProfile)
      state.managerProfile.rating = clamp(Math.max(state.managerProfile.rating,
        target.startRating - 4), 0, 100);
    if (MG.addNews) MG.addNews(state, { cat:'story', importance:'penting',
      clubId:state.userClubId, title:target.label + ' resmi diraih',
      body:'Lisensi baru membuka klub yang lebih besar dan gaji tawaran lebih tinggi.' });
    return target;
  };
  // V3.0.1 lisensi naik sendiri seiring karier: trofi/promosi, rating,
  // kemenangan, atau musim selesai — salah satu cukup. Kursus berbayar
  // tetap jalur mempercepat. Dicek akhir musim + pindah klub, maks
  // satu tier per cek agar tidak melompat berantai.
  MG.licenseAutoProgress = function (state) {
    var next = MG.nextLicense(state);
    if (!next || !next.auto) return null;
    var cur = MG.licenseTier(state.managerIdentity.licenseTier);
    var need = cur.auto;
    var p = state.managerProfile || {};
    var honours = (p.trophies || 0) + (p.promotions || 0);
    var seasons = (p.history || []).length;
    var rating = Math.round(p.rating || 0);
    var wins = p.wins || 0;
    var met = rating >= need.rating ? 'rating ' + rating
      : honours >= need.honours ? honours + ' trofi/promosi'
      : wins >= need.wins ? wins + ' kemenangan'
      : seasons >= need.seasons ? seasons + ' musim selesai' : null;
    return { next:next, need:need, rating:rating, honours:honours,
      wins:wins, seasons:seasons, met:met,
      text:'Naik otomatis ke ' + next.label + ' bila rating ≥ ' + need.rating +
        ', trofi/promosi ≥ ' + need.honours + ', menang ≥ ' + need.wins +
        ', atau ' + need.seasons + ' musim selesai (sekarang rating ' + rating +
        ', trofi/promosi ' + honours + ', menang ' + wins + ', musim ' +
        seasons + '). Kursus berbayar mempercepat.' };
  };
  MG.licenseAutoCheck = function (state, context) {
    if (!state || !state.managerIdentity) return null;
    if (state.managerIdentity.licenseCourse) return null;
    var prog = MG.licenseAutoProgress(state);
    if (!prog || !prog.met) return null;
    var target = prog.next;
    state.managerIdentity.licenseTier = target.id;
    if (state.managerProfile)
      state.managerProfile.rating = clamp(
        Math.max(state.managerProfile.rating, target.startRating - 4), 0, 100);
    if (MG.addNews) MG.addNews(state, { cat:'story', importance:'penting',
      clubId: state.userClubId,
      title: target.label + ' diraih otomatis',
      body: 'Federasi menaikkan lisensi ' + state.manager + ' ke ' +
        target.label + ' berkat ' + prog.met + ' (' +
        (context || 'prestasi karier') + '). Klub yang lebih besar dan ' +
        'gaji tawaran lebih tinggi kini terbuka.' });
    if (MG.queueCutscene) MG.queueCutscene(state, { type:'license',
      key:'license-auto-' + target.id + '-' + state.season,
      clubId: state.userClubId, licenseLabel: target.label,
      reason: prog.met });
    return target;
  };
  // V3.0.1 avatar gaya flat people-icon (bust man/woman) prosedural
  // sendiri: lingkaran pastel, bahu lebar, leher, telinga, rambut flat,
  // wajah sederhana. Terinspirasi gaya umum ikon orang, BUKAN salinan
  // gambar stok mana pun; semua path digambar di sini.
  MG.avatarSVG = function (identity, size) {
    var a = MG.normalizeAvatar(identity && identity.avatar ? identity.avatar : identity);
    var s = size || 96;
    // V3.2.2 avatar dari aset berlisensi bebas vendored lokal:
    // DiceBear Core (MIT) + Open Peeps by Pablo Stanley (CC0 1.0).
    // Preset/customise lama dipetakan ke komponen Open Peeps.
    var OP = (typeof window !== 'undefined' ? window : globalThis).MGOpenPeeps;
    if (OP && OP.createAvatar) {
      var headMap = { pendek:'short1', spike:'mohawk', keriting:'afro',
        panjang:'long', botak:'noHair1', hijab:'hijab' };
      var faceMap = { oval:'smile', bulat:'smileBig', kotak:'serious' };
      var head = a.accessory === 'topi' && a.hair !== 'hijab'
        ? 'hatHip' : (headMap[a.hair] || 'short1');
      var bgMap = { jas:'dcefe2', blazer:'fde8d7', tracksuit:'dbeafe',
        kemeja:'fef3c7' };
      try {
        return OP.createAvatar(OP.style, {
          seed: a.preset + '-' + a.hair + '-' + a.face,
          size: s, radius: 50, scale: 128, translateY: 12,
          head: [head], face: [faceMap[a.face] || 'smile'],
          skinColor: [a.skin.replace('#', '')],
          clothingColor: [a.color.replace('#', '')],
          backgroundColor: [bgMap[a.outfit] || 'dcefe2'],
          accessories: a.accessory === 'kacamata' ? ['glasses']
            : a.accessory === 'anting' ? ['glasses2'] : ['glasses'],
          accessoriesProbability: (a.accessory === 'kacamata' ||
            a.accessory === 'anting') ? 100 : 0,
          facialHairProbability: 0, maskProbability: 0
        }).toString().replace('<svg ', '<svg class="coach-avatar-svg" role="img" aria-label="Avatar pelatih" ');
      } catch (e) { /* fallback prosedural lama di bawah */ }
    }
    var skinShade = { '#f1c6a5':'#dfa87e', '#e0ac82':'#c98d5f',
      '#c68863':'#a96f4c', '#8d5524':'#71431c', '#6f4428':'#57331d' }[a.skin] || '#a96f4c';
    var hairColor = a.hair === 'hijab' ? a.color : '#2b211b';
    // Rambut belakang (panjang/hijab) di belakang bahu.
    var backHair = '';
    if (a.hair === 'panjang')
      backHair = '<path d="M26 104V46c0-20 12-32 26-32s26 12 26 32v58z" fill="#3a2418"/>';
    else if (a.hair === 'hijab')
      backHair = '<path d="M20 104c0-44 10-90 32-90s32 46 32 90z" fill="' + a.color + '"/>';
    // Pakaian flat bust: bahu lebar memenuhi dasar lingkaran.
    var outfit;
    if (a.outfit === 'tracksuit')
      outfit = '<path d="M8 104c4-20 20-30 44-30s40 10 44 30z" fill="' + a.color + '"/>' +
        '<path d="M52 76v28" stroke="#fff" stroke-width="5"/>' +
        '<path d="M34 82l-10 22M70 82l10 22" stroke="#fff" stroke-width="5" fill="none"/>';
    else if (a.outfit === 'kemeja')
      outfit = '<path d="M8 104c4-20 20-30 44-30s40 10 44 30z" fill="#f8fafc"/>' +
        '<path d="M38 75l14 14 14-14 4 29H34z" fill="' + a.color + '"/>';
    else if (a.outfit === 'blazer')
      outfit = '<path d="M8 104c4-20 20-30 44-30s40 10 44 30z" fill="' + a.color + '"/>' +
        '<path d="M40 74l12 16 12-16-3 30H43z" fill="#fdf2e9"/>';
    else // jas
      outfit = '<path d="M8 104c4-20 20-30 44-30s40 10 44 30z" fill="' + a.color + '"/>' +
        '<path d="M39 74l13 17 13-17-4 30H43z" fill="#f8fafc"/>' +
        '<path d="M52 89l-4 15h8z" fill="#111827"/>';
    var faceRx = a.face === 'bulat' ? 24 : a.face === 'kotak' ? 21 : 20;
    var faceRy = a.face === 'bulat' ? 23 : 27;
    var ears = a.hair === 'hijab' ? '' :
      '<circle cx="' + (52 - faceRx) + '" cy="52" r="5" fill="' + a.skin + '"/>' +
      '<circle cx="' + (52 + faceRx) + '" cy="52" r="5" fill="' + a.skin + '"/>';
    var hair = '';
    if (a.hair === 'pendek')
      hair = '<path d="M30 44c0-16 10-26 22-26s22 10 22 26c-7-9-14-12-22-12s-15 3-22 12z" fill="' + hairColor + '"/>';
    else if (a.hair === 'spike')
      hair = '<path d="M30 46l4-24 8 12 7-17 7 15 8-12 6 26c-12-10-28-10-40 0z" fill="' + hairColor + '"/>';
    else if (a.hair === 'keriting')
      hair = '<g fill="#1c1410"><circle cx="34" cy="32" r="10"/><circle cx="47" cy="24" r="11"/><circle cx="61" cy="25" r="10"/><circle cx="71" cy="36" r="8"/><circle cx="30" cy="42" r="8"/></g>';
    else if (a.hair === 'panjang')
      hair = '<path d="M28 50c0-20 11-32 24-32s24 12 24 32c-6-11-14-16-24-16s-18 5-24 16z" fill="#3a2418"/>';
    else if (a.hair === 'hijab')
      hair = '<path d="M28 88c-2-30 6-64 24-64s26 34 24 64H68c-1-24-5-42-16-42S37 64 36 88z" fill="' + a.color + '"/>';
    var accessory = a.accessory === 'kacamata'
      ? '<g fill="none" stroke="#111827" stroke-width="3"><circle cx="43" cy="52" r="8"/><circle cx="61" cy="52" r="8"/><path d="M51 52h2"/></g>'
      : a.accessory === 'topi'
        ? '<path d="M26 38c6-14 46-14 52 0l12 6H14z" fill="' + a.color + '"/>'
        : a.accessory === 'anting'
          ? '<circle cx="' + (52 - faceRx) + '" cy="60" r="3.2" fill="#facc15"/><circle cx="' + (52 + faceRx) + '" cy="60" r="3.2" fill="#facc15"/>' : '';
    return '<svg class="coach-avatar-svg" width="' + s + '" height="' + s +
      '" viewBox="0 0 104 104" role="img" aria-label="Avatar pelatih" ' +
      'xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="52" cy="52" r="52" fill="#dcefe2"/>' +
      backHair + outfit +
      '<rect x="44" y="66" width="16" height="14" rx="6" fill="' + skinShade + '"/>' +
      ears +
      '<ellipse cx="52" cy="50" rx="' + faceRx + '" ry="' + faceRy +
      '" fill="' + a.skin + '"/>' + hair +
      '<circle cx="44" cy="52" r="2.6" fill="#1f2937"/><circle cx="60" cy="52" r="2.6" fill="#1f2937"/>' +
      '<path d="M52 55v5" stroke="' + skinShade + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M44 66c5 5 11 5 16 0" fill="none" stroke="#7c3f2c" stroke-width="3" stroke-linecap="round"/>' +
      accessory + '</svg>';
  };
  MG.queueCutscene = function (state, scene) {
    MG.ensureManagerIdentity(state);
    state.cutsceneQueue = state.cutsceneQueue || [];
    var key = scene.type + '|' + (scene.clubId || state.userClubId) + '|' +
      state.season + '|' + (scene.key || '');
    if (state.cutsceneQueue.some(function (x) { return x.key === key; })) return null;
    var item = Object.assign({ key:key, season:state.season,
      clubId:state.userClubId }, scene);
    state.cutsceneQueue.push(item);
    return item;
  };
  MG.welcomeCrowd = function (state) {
    var p = state.managerProfile || {};
    var licIdx = MG.LICENSE_TIERS.findIndex(function (x) {
      return x.id === (state.managerIdentity || {}).licenseTier;
    });
    var score = (p.rating || 55) * 0.55 + MG.managerFame(state) * 0.3 +
      Math.max(0, licIdx) * 5;
    var level = score >= 78 ? 5 : score >= 66 ? 4 : score >= 54 ? 3 :
      score >= 42 ? 2 : 1;
    return { score:Math.round(score), level:level,
      board:level + 1, supporters:level * 6,
      label:['Sepi','Tenang','Hangat','Ramai','Meriah','Lautan suporter'][level] };
  };
  MG.signManagerContract = function (state, opts) {
    opts = opts || {};
    var idn = MG.ensureManagerIdentity(state);
    var club = MG.clubData ? MG.clubData(state.userClubId) : null;
    var seasons = Math.max(1, Math.min(5, opts.seasons || 2));
    idn.contract = {
      clubId: state.userClubId,
      clubName: club ? club.name : state.userClubId,
      salary: MG.managerSalaryFor(state, club, opts.salary),
      seasons: seasons, signedSeason: state.season,
      untilSeason: state.season + seasons - 1,
      renewals: (idn.contract && opts.renewal
        ? (idn.contract.renewals || 0) + 1 : 0)
    };
    MG.queueCutscene(state, { type:'signing', key:opts.key || ('sign-' + Date.now()),
      clubId:state.userClubId, salary:idn.contract.salary,
      untilSeason:idn.contract.untilSeason, renewal:!!opts.renewal });
    return idn.contract;
  };
  // V3.2.2 perpanjangan kontrak pelatih urusan dewan: user tidak bisa
  // memperpanjang semau sendiri. Dewan menilai kepercayaan + capaian
  // vs target; cocok -> tawaran kontrak baru (cutscene klausul).
  MG.boardContractAssessment = function (state) {
    var idn = MG.ensureManagerIdentity(state);
    var contract = idn.contract || {};
    var conf = Math.round(state.confidence || 0);
    var target = state.board && state.board.targetPos;
    var pos = null;
    if (MG.computeTable && state.leagueIds && state.results) {
      var table = MG.computeTable(state.leagueIds,
        state.results.filter(function (r) { return r.type === 'liga'; }),
        state.leagueId);
      var idx = table.findIndex(function (r) {
        return (r.clubId || r.id) === state.userClubId; });
      if (idx >= 0 && table[idx].p > 0) pos = idx + 1;
    }
    var expiring = (contract.untilSeason || state.season) <= state.season + 1;
    var onTarget = pos == null || target == null || pos <= target + 2;
    var cocok = state.gameMode === 'sandbox' || (conf >= 65 && onTarget);
    return { confidence:conf, position:pos, targetPos:target,
      expiring:expiring, onTarget:onTarget, cocok:cocok,
      untilSeason:contract.untilSeason };
  };
  MG.ensureBoardContractOffer = function (state) {
    var a = MG.boardContractAssessment(state);
    if (state.boardContractOffer &&
        state.boardContractOffer.clubId !== state.userClubId)
      state.boardContractOffer = null;
    if (!state.boardContractOffer && a.expiring && a.cocok &&
        !(state.boardContractCooldownUntil > state.season)) {
      var club = MG.clubData ? MG.clubData(state.userClubId) : null;
      var idn = MG.ensureManagerIdentity(state);
      var oldSalary = idn.contract ? idn.contract.salary : 0;
      state.boardContractOffer = {
        clubId: state.userClubId, season: state.season,
        seasons: 3,
        salary: Math.max(Math.round(oldSalary * 1.12),
          MG.managerSalaryFor(state, club)),
        reason: 'Kepercayaan dewan ' + a.confidence + '%' +
          (a.position ? ', posisi ' + a.position +
            ' (target ' + a.targetPos + ')' : '') +
          ' — penilaian dewan cocok.'
      };
      if (MG.addNews) MG.addNews(state, { cat:'dewan',
        importance:'penting', clubId:state.userClubId,
        title:'Dewan menawarkan kontrak baru',
        body:'Penilaian dewan cocok. ' + state.boardContractOffer.reason +
          ' Tawaran kontrak 3 musim gaji ' +
          MG.fmtRp(state.boardContractOffer.salary) +
          '/bulan menunggu keputusan di menu Karier.' });
    }
    return state.boardContractOffer || null;
  };
  MG.rejectBoardContractOffer = function (state) {
    if (!state.boardContractOffer)
      return { ok:false, msg:'Tidak ada tawaran kontrak dari dewan.' };
    state.boardContractOffer = null;
    state.boardContractCooldownUntil = state.season + 1;
    if (MG.applyConfidence)
      MG.applyConfidence(state, -3, 'Menolak tawaran kontrak dewan');
    return { ok:true, msg:'Tawaran kontrak dewan ditolak.' };
  };
  MG.renewManagerContract = function (state) {
    var offer = MG.ensureBoardContractOffer(state);
    if (!offer)
      return { ok:false, msg:'Dewan belum menawarkan kontrak baru. ' +
        'Perpanjangan adalah keputusan dewan setelah penilaian ' +
        'kepercayaan dan capaian target.' };
    state.boardContractOffer = null;
    var contract = MG.signManagerContract(state, {
      seasons:offer.seasons, renewal:true,
      key:'renew-' + state.season + '-' + state.matchdayIndex,
      salary: offer.salary
    });
    if (MG.applyConfidence) MG.applyConfidence(state, 2, 'Kontrak pelatih diperpanjang');
    if (MG.addNews) MG.addNews(state, { cat:'dewan', importance:'penting',
      clubId:state.userClubId, title:'Kontrak pelatih diperpanjang',
      body:state.manager + ' menandatangani kontrak sampai musim ' +
        contract.untilSeason + ' dengan gaji ' + MG.fmtRp(contract.salary) + '/bulan.' });
    return { ok:true, contract:contract,
      msg:'Kontrak diperpanjang sampai musim ' + contract.untilSeason + '.' };
  };
  MG.coachInitials = function (name) {
    return String(name || 'Bos').trim().split(/\s+/).slice(0, 3)
      .map(function (w) { return w.charAt(0).toUpperCase(); }).join('') || 'B';
  };
  // Nomor ID pelatih ala NIK: deterministik dari nama+klub+musim mulai,
  // stabil selama karier yang sama.
  MG.coachIdNumber = function (state) {
    var idn = state.managerIdentity || {};
    var seedStr = String(state.manager || '') + '|' +
      (idn.contract && idn.contract.signedSeason || state.season || 2026) +
      '|' + (idn.nationalityCode || 'IDN');
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) {
      h = Math.imul(h ^ seedStr.charCodeAt(i), 16777619) >>> 0;
    }
    var digits = String(h).padStart(10, '0').slice(0, 10);
    var nat = (idn.nationalityCode || 'IDN').slice(0, 3);
    return nat + '-' + digits.slice(0, 4) + '-' + digits.slice(4, 8) +
      '-' + digits.slice(8, 10);
  };
  MG.coachCardData = function (state) {
    var idn = MG.ensureManagerIdentity(state);
    var p = state.managerProfile || {};
    var club = MG.clubData ? MG.clubData(state.userClubId) : null;
    var cab = MG.careerCabinet ? MG.careerCabinet(state) : null;
    var achievements = cab ? cab.trophies.slice(0, 5).map(function (x) {
      return x.name + ' ' + x.season;
    }) : [];
    if (!achievements.length && cab && cab.runnerUps.length)
      achievements = cab.runnerUps.slice(0, 3).map(function (x) {
        return 'Runner-up ' + x.name + ' ' + x.season;
      });
    return {
      name: state.manager, avatar:idn.avatar,
      age: (idn.age || 35) + Math.max(0,
        (state.season || 2026) - (idn.ageSeason || state.season || 2026)),
      idNumber: MG.coachIdNumber(state),
      initials: MG.coachInitials(state.manager),
      nationalityCode:idn.nationalityCode, nationalityName:idn.nationalityName,
      nationalityIso2:idn.nationalityIso2,
      license:MG.licenseTier(idn.licenseTier), rating:Math.round(p.rating || 55),
      grade:MG.managerGrade(p.rating || 55), fame:MG.managerFame(state),
      clubId:state.userClubId, clubName:club ? club.name : state.userClubId,
      clubColor:club && club.color ? club.color : '#14532d',
      clubColor2:club && club.color2 ? club.color2 : '#facc15',
      contract:idn.contract, trophies:cab ? cab.stats.trophies : (p.trophies || 0),
      matches:p.matches || 0, wins:p.wins || 0,
      winPct:p.matches ? Math.round((p.wins || 0) / p.matches * 100) : 0,
      achievements:achievements,
      history:cab ? cab.timeline.slice(0, 4).map(function (x) {
        return x.season + ' ' + x.clubName +
          (x.position ? ' #' + x.position : '');
      }) : []
    };
  };

  // ---- V3.1 Keuangan pribadi + aset manajer ---------------------------
  // Saldo pribadi TERPISAH dari kas klub. Gaji kontrak masuk tiap bulan
  // (4 matchday), bonus trofi akhir musim, aset memberi pemasukan pasif
  // dikurangi perawatan. Harga mengikuti skala Indonesia real-life:
  // motor puluhan juta, kost/ruko miliaran, akademi belasan miliar,
  // mendirikan klub puluhan miliar — gaji awal tidak bisa langsung
  // membeli klub. Nilai aset bergerak deterministik per musim.
  MG.ASSET_CATALOG = [
    { id:'motor', img:'assets/aset/motor.jpg', label:'Motor', icon:'bike', price:28e6, incomeMonthly:0,
      upkeepMonthly:350e3, growth:-0.08, fame:1, max:3,
      desc:'Motor harian. Nyaman, tapi nilai turun tiap musim.' },
    { id:'mobil', img:'assets/aset/mobil.jpg', label:'Mobil', icon:'car', price:380e6, incomeMonthly:0,
      upkeepMonthly:3.5e6, growth:-0.10, fame:3, max:3,
      desc:'Mobil keluarga. Pamor naik, perawatan jalan terus.' },
    { id:'sawah', img:'assets/aset/sawah.jpg', label:'Sawah / Tanah', icon:'sprout', price:650e6,
      incomeMonthly:4.5e6, upkeepMonthly:600e3, growth:0.04, fame:1, max:5,
      desc:'Sawah produktif: panen berkala, harga tanah naik pelan.' },
    { id:'kost', img:'assets/aset/kost.jpg', label:'Rumah Kost', icon:'home', price:2.6e9,
      incomeMonthly:19e6, upkeepMonthly:2.5e6, growth:0.05, fame:4, max:4,
      desc:'Kost dekat kampus/stadion. Sewa bulanan stabil.' },
    { id:'ruko', img:'assets/aset/ruko.jpg', label:'Ruko', icon:'store', price:4.2e9,
      incomeMonthly:30e6, upkeepMonthly:3.5e6, growth:0.05, fame:5, max:4,
      desc:'Ruko disewakan ke retail. Arus kas lebih besar dari kost.' },
    { id:'akademi', img:'assets/aset/akademi.jpg', label:'Akademi Sepak Bola', icon:'academy', price:16e9,
      incomeMonthly:105e6, upkeepMonthly:38e6, growth:0.06, fame:9, max:2,
      desc:'Akademi sendiri: SPP + sponsor lokal, afiliasi pembinaan.' },
    { id:'saham', label:'Saham Klub', icon:'chart', price:0,
      incomeMonthly:0, upkeepMonthly:0, growth:0, fame:6, max:10,
      desc:'Persen kepemilikan klub pilihan. Dividen + nilai ikut performa.' },
    { id:'klub', img:'assets/aset/klub.jpg', label:'Dirikan Klub Sendiri', icon:'shield', price:85e9,
      incomeMonthly:320e6, upkeepMonthly:240e6, growth:0.07, fame:16, max:1,
      desc:'Klub tier bawah milik sendiri: nama + warna pilihan, bisa dilatih nanti.' }
  ];
  MG.assetCatalogItem = function (id) {
    return MG.ASSET_CATALOG.find(function (x) { return x.id === id; }) || null;
  };
  function personalLog(state, label, amount) {
    var pf = state.personalFinance;
    pf.log.unshift({ label:label, amount:Math.round(amount),
      season:state.season, md:state.matchdayIndex });
    pf.log = pf.log.slice(0, 60);
  }
  MG.personalLog = personalLog;
  MG.ensurePersonalFinance = function (state) {
    if (!state) return null;
    if (!state.personalFinance) {
      var idn = MG.ensureManagerIdentity(state);
      // Kontrak save lama diskalakan ulang sekali agar gaji klub
      // kecil tidak menghabiskan kas (formula V3.1).
      if (idn.contract && MG.managerSalaryFor) {
        var club0 = MG.clubData ? MG.clubData(state.userClubId) : null;
        idn.contract.salary = MG.managerSalaryFor(state, club0);
      }
      var salary = idn.contract ? idn.contract.salary : 0;
      // Migrasi/awal: tabungan 3 bulan gaji (bukan dari kas klub),
      // cukup untuk motor/mobil awal, jauh dari harga klub.
      var start = Math.round(salary * 3 / 1e6) * 1e6;
      state.personalFinance = { balance:start, assets:[], log:[],
        totalSalary:0, totalBonus:0, totalPassive:0, seq:0,
        lastSalaryKey:null, version:31 };
      if (start > 0) personalLog(state,
        'Tabungan awal (3 bulan gaji)', start);
      if (MG.addNews && state.userClubId && state.matchdayIndex > 0 &&
          !state.personalFinanceNews) {
        state.personalFinanceNews = true;
        MG.addNews(state, { cat:'story', importance:'penting',
          clubId:state.userClubId,
          title:'Keuangan pribadi & aset manajer aktif',
          body:'Gaji pelatih kini masuk ke saldo pribadi terpisah dari kas ' +
            'klub. Beli motor, sawah, kost, akademi, saham klub, sampai ' +
            'mendirikan klub sendiri di menu Karier bagian Aset.' });
      }
    }
    var pf = state.personalFinance;
    pf.assets = pf.assets || []; pf.log = pf.log || [];
    if (pf.balance == null) pf.balance = 0;
    return pf;
  };
  MG.clubValuation = function (state, clubId) {
    var club = MG.clubData ? MG.clubData(clubId) : null;
    if (!club) return 0;
    var strength = club.strength || 70;
    var fan = club.fan || 50;
    // Valuasi model: klub kecil puluhan miliar, elite ratusan miliar+.
    return Math.round((Math.pow(Math.max(0, strength - 45), 2) * 55e6 +
      fan * 220e6) * Math.max(0.35, Math.min(2.5, state.financeScale || 1)));
  };
  MG.shareTicker = function (clubId) {
    var club = MG.clubData ? MG.clubData(clubId) : null;
    var base = (club && (club.short || club.name)) || clubId || 'MG';
    return String(base).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) +
      '.MG';
  };
  // Harga saham per 1% + riwayat deterministik (seed klub+musim),
  // titik terakhir = harga kini dari valuasi klub.
  MG.sharePriceHistory = function (state, clubId) {
    var price = Math.max(1, Math.round(MG.clubValuation(state, clubId) / 100));
    var seedStr = clubId + '|' + state.season;
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619);
    }
    var pts = [], v = price;
    for (var k = 23; k >= 0; k--) {
      pts.unshift({ label:'P' + (24 - k), value:Math.round(v) });
      h = Math.imul(h ^ (h >>> 13), 16777619);
      var drift = ((h >>> 0) % 1000) / 1000 - 0.48;
      v = v / (1 + drift * 0.06);
    }
    pts[pts.length - 1].value = price;
    return pts;
  };
  MG.assetPrice = function (state, catalogId, opts) {
    opts = opts || {};
    var item = MG.assetCatalogItem(catalogId);
    if (!item) return 0;
    if (catalogId === 'saham') {
      var pct = [1, 5, 10, 25].indexOf(Number(opts.sharePct)) >= 0
        ? Number(opts.sharePct) : 5;
      return Math.round(MG.clubValuation(state,
        opts.clubId || state.userClubId) * pct / 100);
    }
    return item.price;
  };
  MG.personalNetWorth = function (state) {
    var pf = MG.ensurePersonalFinance(state);
    return pf.balance + pf.assets.reduce(function (a, x) {
      return a + (x.value || 0);
    }, 0);
  };
  MG.personalMonthlyNet = function (state) {
    var pf = MG.ensurePersonalFinance(state);
    return pf.assets.reduce(function (a, x) {
      var item = MG.assetCatalogItem(x.catalogId);
      if (!item) return a;
      if (x.catalogId === 'saham') {
        // Dividen tahunan ~4% valuasi porsi, dibayar bulanan.
        return a + Math.round((x.value || 0) * 0.04 / 12);
      }
      return a + item.incomeMonthly - item.upkeepMonthly;
    }, 0);
  };
  MG.buyPersonalAsset = function (state, catalogId, opts) {
    opts = opts || {};
    var pf = MG.ensurePersonalFinance(state);
    var item = MG.assetCatalogItem(catalogId);
    if (!item) return { ok:false, msg:'Aset tidak ditemukan.' };
    var owned = pf.assets.filter(function (x) {
      return x.catalogId === catalogId;
    }).length;
    if (owned >= item.max)
      return { ok:false, msg:'Batas kepemilikan ' + item.label +
        ' tercapai (' + item.max + ').' };
    var clubId = opts.clubId || state.userClubId;
    if (catalogId === 'saham' && !MG.clubData(clubId))
      return { ok:false, msg:'Klub saham tidak ditemukan.' };
    var pct = [1, 5, 10, 25].indexOf(Number(opts.sharePct)) >= 0
      ? Number(opts.sharePct) : 5;
    if (catalogId === 'saham') {
      var held = pf.assets.filter(function (x) {
        return x.catalogId === 'saham' && x.clubId === clubId;
      }).reduce(function (a, x) { return a + (x.sharePct || 0); }, 0);
      if (held + pct > 49)
        return { ok:false, msg:'Kepemilikan saham satu klub maks 49%.' };
    }
    var price = MG.assetPrice(state, catalogId,
      { clubId:clubId, sharePct:pct });
    if (pf.balance < price)
      return { ok:false, msg:'Saldo pribadi tidak cukup untuk ' +
        item.label + ' (' + MG.fmtRp(price) + ', saldo ' +
        MG.fmtRp(pf.balance) + ').' };
    pf.balance -= price;
    pf.seq = (pf.seq || 0) + 1;
    var club = MG.clubData(clubId);
    var name = catalogId === 'saham'
      ? 'Saham ' + (club ? club.name : clubId) + ' ' + pct + '%'
      : catalogId === 'klub'
        ? String(opts.name || 'Garuda Muda FC').trim().slice(0, 40) ||
          'Garuda Muda FC'
        : item.label;
    var asset = { id:'aset-' + pf.seq, catalogId:catalogId, name:name,
      value:price, paid:price, seasonBought:state.season,
      clubId:catalogId === 'saham' ? clubId : null,
      sharePct:catalogId === 'saham' ? pct : null,
      color:catalogId === 'klub'
        ? (opts.color || '#14532d') : null,
      color2:catalogId === 'klub' ? (opts.color2 || '#facc15') : null,
      tier:catalogId === 'klub' ? 'Tier bawah (Liga 4 adaptasi)' : null };
    pf.assets.push(asset);
    personalLog(state, 'Beli ' + name, -price);
    if (item.fame && state.managerIdentity)
      state.managerIdentity.fameBonus =
        Math.min(20, (state.managerIdentity.fameBonus || 0) +
          Math.round(item.fame / 4));
    if (MG.addNews) MG.addNews(state, { cat:'story', importance:'penting',
      clubId:state.userClubId,
      title:catalogId === 'klub'
        ? name + ' resmi didirikan'
        : state.manager + ' membeli ' + name,
      body:catalogId === 'klub'
        ? 'Klub tier bawah milik ' + state.manager + ' berdiri dengan ' +
          'warna pilihan sendiri. Akademi afiliasi dan peluang melatih ' +
          'klub sendiri terbuka di masa depan.'
        : 'Investasi pribadi senilai ' + MG.fmtRp(price) +
          ' dari gaji pelatih, terpisah dari kas klub.' });
    return { ok:true, asset:asset, price:price,
      msg:name + ' dibeli seharga ' + MG.fmtRp(price) + '.' };
  };
  MG.sellPersonalAsset = function (state, assetId) {
    var pf = MG.ensurePersonalFinance(state);
    var idx = pf.assets.findIndex(function (x) { return x.id === assetId; });
    if (idx < 0) return { ok:false, msg:'Aset tidak ditemukan.' };
    var asset = pf.assets[idx];
    // Biaya transaksi 3% agar beli-jual berulang tidak jadi mesin uang.
    var proceeds = Math.round((asset.value || 0) * 0.97);
    pf.assets.splice(idx, 1);
    pf.balance += proceeds;
    personalLog(state, 'Jual ' + asset.name, proceeds);
    return { ok:true, proceeds:proceeds,
      msg:asset.name + ' dijual ' + MG.fmtRp(proceeds) +
        ' (setelah biaya transaksi 3%).' };
  };
  // Dipanggil tiap bulan (4 matchday) dari weeklyProcess: gaji pelatih
  // dari kas klub ke saldo pribadi + arus pasif aset. Idempoten per
  // kunci musim/md agar reload tidak menggandakan.
  MG.personalMonthlyTick = function (state) {
    var pf = MG.ensurePersonalFinance(state);
    var key = state.season + ':' + state.matchdayIndex;
    if (pf.lastSalaryKey === key) return null;
    pf.lastSalaryKey = key;
    var idn = MG.ensureManagerIdentity(state);
    var salary = idn.contract ? idn.contract.salary : 0;
    if (salary > 0) {
      state.balance -= salary;
      if (MG.logFinance) MG.logFinance(state,
        'Gaji pelatih ' + state.manager, -salary);
      pf.balance += salary;
      pf.totalSalary = (pf.totalSalary || 0) + salary;
      personalLog(state, 'Gaji pelatih ' +
        (idn.contract.clubName || ''), salary);
    }
    var passive = MG.personalMonthlyNet(state);
    if (passive !== 0) {
      // Arus pasif tidak boleh membuat saldo pribadi minus tanpa batas:
      // perawatan dipotong maksimal sampai saldo nol.
      var applied = passive < 0 ? Math.max(passive, -pf.balance) : passive;
      pf.balance += applied;
      pf.totalPassive = (pf.totalPassive || 0) + applied;
      personalLog(state, applied >= 0
        ? 'Pemasukan pasif aset' : 'Perawatan aset', applied);
    }
    return { salary:salary, passive:passive };
  };
  // Akhir musim: bonus trofi ke pribadi + nilai aset bergerak.
  // Saham ikut performa klubnya (posisi/trofi bila klub user, kekuatan
  // katalog + variasi deterministik bila klub lain).
  MG.personalSeasonEnd = function (state, summary) {
    var pf = MG.ensurePersonalFinance(state);
    var honours = summary && Array.isArray(summary.honours)
      ? summary.honours.length : 0;
    var idn = MG.ensureManagerIdentity(state);
    var salary = idn.contract ? idn.contract.salary : 0;
    var bonus = honours > 0
      ? Math.round(salary * Math.min(6, 2 * honours)) : 0;
    if (bonus > 0) {
      pf.balance += bonus;
      pf.totalBonus = (pf.totalBonus || 0) + bonus;
      personalLog(state, 'Bonus trofi (' + honours + ' gelar)', bonus);
      if (MG.addNews) MG.addNews(state, { cat:'story',
        importance:'penting', clubId:state.userClubId,
        title:'Bonus trofi masuk saldo pribadi',
        body:state.manager + ' menerima bonus ' + MG.fmtRp(bonus) +
          ' untuk ' + honours + ' gelar musim ini.' });
    }
    pf.assets.forEach(function (asset, i) {
      var item = MG.assetCatalogItem(asset.catalogId);
      if (!item) return;
      var growth = item.growth;
      if (asset.catalogId === 'saham') {
        var club = MG.clubData(asset.clubId);
        var perf = 0;
        if (summary && asset.clubId === state.userClubId) {
          perf = summary.position === 1 ? 0.18
            : summary.position <= 4 ? 0.08
            : summary.position >= 15 ? -0.10 : 0.02;
          perf += honours * 0.04;
        } else {
          // Deterministik per klub/musim: -6%..+10%.
          var h = 0, str = asset.clubId + ':' + state.season;
          for (var j = 0; j < str.length; j++)
            h = (h * 31 + str.charCodeAt(j)) >>> 0;
          perf = ((h % 17) - 6) / 100;
          if (club && club.strength >= 85) perf += 0.02;
        }
        growth = Math.max(-0.25, Math.min(0.35, perf));
        asset.value = Math.round(MG.clubValuation(state, asset.clubId) *
          (asset.sharePct || 0) / 100 * (1 + growth * 0.35));
      } else {
        asset.value = Math.max(Math.round(asset.paid * 0.25),
          Math.round(asset.value * (1 + growth)));
      }
      void i;
    });
    return { bonus:bonus };
  };


  MG.STORY_CHAPTERS = [
    { id:'bertahan', title:'Bab 1 — Bertahan', desc:'Selesaikan musim pertama tanpa finis di zona degradasi / 3 terbawah.', reward: 5e8 },
    { id:'naik-kelas', title:'Bab 2 — Naik Kelas', desc:'Promosi (Indonesia) atau finis 4 besar / lolos kompetisi kontinental (liga lain).', reward: 1.5e9 },
    { id:'piala', title:'Bab 3 — Pemburu Piala', desc:'Menjuarai piala domestik atau kompetisi kontinental/ASEAN.', reward: 2.5e9 },
    { id:'juara', title:'Bab 4 — Juara Liga', desc:'Menjuarai liga.', reward: 4e9 },
    { id:'dinasti', title:'Bab 5 — Dinasti', desc:'Juara liga dua musim beruntun atau rating manajer mencapai 85.', reward: 8e9 }
  ];

  function seedRatingFromHistory(state) {
    var r = 55, hist = state.history || [];
    hist.slice(0, 5).forEach(function (h) {
      if (h.targetMet) r += 4; else r -= 3;
      if (h.position === 1) r += 6;
      if (h.cupWinner && h.cupWinner === state.userClubId) r += 3;
    });
    return clamp(Math.round(r), 30, 85);
  }

  MG.ensureManager = function (state) {
    if (!state.gameMode || !MG.GAME_MODES[state.gameMode]) state.gameMode = 'normal';
    if (!state.managerProfile) {
      var identityInput = state.identityInput || {};
      var startLicense = MG.licenseTier(identityInput.licenseTier || 'c');
      var seeded = seedRatingFromHistory(state);
      state.managerProfile = {
        rating: (state.history || []).length ? seeded : startLicense.startRating,
        reputation: Math.round(((state.history || []).length ? seeded
          : startLicense.startRating) * 0.9),
        matches: 0, wins: 0, draws: 0, losses: 0, points: 0,
        trophies: 0, promotions: 0, relegations: 0, sackings: 0,
        youthMinutesTotal: state.youthMinutes || 0, financeScore: 60,
        history: [], ratingLog: []
      };
    }
    var p = state.managerProfile;
    ['matches','wins','draws','losses','points','trophies','promotions','relegations','sackings'].forEach(function (k) {
      if (p[k] == null) p[k] = 0;
    });
    p.history = p.history || []; p.ratingLog = p.ratingLog || [];
    if (p.rating == null) p.rating = 55;
    if (p.reputation == null) p.reputation = Math.round(p.rating * 0.9);
    if (state.gameMode === 'story' && !state.story) {
      state.story = { chapter: 0, completed: [], lastEventMd: -1 };
    }
    if (!state.jobOffers) state.jobOffers = state.jobOffer ? [state.jobOffer] : [];
    MG.ensureManagerIdentity(state, state.identityInput);
    if (MG.ensurePersonalFinance) MG.ensurePersonalFinance(state);
    if (state.identityInput) delete state.identityInput;
    return p;
  };

  MG.modeRules = function (state) {
    var mode = state.gameMode || 'normal';
    return {
      canBeSacked: mode !== 'sandbox',
      ratingSwing: mode === 'story' ? 1.4 : mode === 'sandbox' ? 0.6 : 1,
      offersMatter: mode !== 'sandbox',
      editorUnrestricted: mode === 'sandbox',
      budgetBoost: mode === 'sandbox' ? 3 : 1
    };
  };

  function pushRating(state, delta, reason) {
    var p = MG.ensureManager(state);
    var before = p.rating;
    p.rating = clamp(Math.round((p.rating + delta) * 10) / 10, 0, 100);
    p.reputation = clamp(Math.round(p.reputation + delta * 0.7), 0, 100);
    if (Math.abs(delta) >= 0.05) {
      p.ratingLog.unshift({ season: state.season, md: state.matchdayIndex, delta: Math.round(delta * 10) / 10,
        rating: p.rating, reason: reason });
      p.ratingLog = p.ratingLog.slice(0, 40);
    }
    return p.rating - before;
  }
  MG.adjustManagerRating = pushRating;

  // Dipanggil setelah laga user: hasil vs ekspektasi Elo klub.
  MG.managerAfterMatch = function (state, res, eloBefore) {
    var p = MG.ensureManager(state);
    var isHome = res.homeId === state.userClubId;
    var gf = isHome ? res.homeGoals : res.awayGoals;
    var ga = isHome ? res.awayGoals : res.homeGoals;
    var oppId = isHome ? res.awayId : res.homeId;
    p.matches++;
    if (gf > ga) { p.wins++; p.points += 3; } else if (gf === ga) { p.draws++; p.points += 1; } else p.losses++;
    var eloDiff = ((eloBefore && eloBefore.user) || 1500) - ((eloBefore && eloBefore.opp) || 1500);
    var expected = 1 / (1 + Math.pow(10, -eloDiff / 400)); // 0..1
    var actual = gf > ga ? 1 : gf === ga ? 0.5 : 0;
    var delta = (actual - expected) * 0.9 + (gf - ga) * 0.05;
    delta *= MG.modeRules(state).ratingSwing;
    pushRating(state, delta, (gf > ga ? 'Menang' : gf === ga ? 'Imbang' : 'Kalah') + ' ' + gf + '-' + ga +
      ' vs ' + (MG.clubData(oppId) ? MG.clubData(oppId).name : oppId));
    MG.licenseTick(state);
    if (state.gameMode === 'story') MG.storyTick(state);
    return delta;
  };

  MG.managerSeasonEnd = function (state, summary) {
    var p = MG.ensureManager(state);
    var swing = MG.modeRules(state).ratingSwing;
    var delta = 0, reasons = [];
    if (summary.position === 1) { delta += 6; reasons.push('juara liga'); }
    else if (summary.targetMet) { delta += 2.5; reasons.push('target dewan tercapai'); }
    else { delta -= 3; reasons.push('target dewan gagal'); }
    var cupWon = summary.cupWinner === state.userClubId || summary.aseanWinner === state.userClubId;
    if (cupWon) { delta += 3.5; reasons.push('juara piala'); }
    if (summary.libWinner === state.userClubId) { delta += 6; reasons.push('juara Copa Libertadores'); }
    if (summary.sudaWinner === state.userClubId) { delta += 4; reasons.push('juara Copa Sudamericana'); }
    // V2.9.10: hitung SEMUA trofi tercatat (liga/piala/ASEAN/super cup/
    // semua kontinental), bukan hanya sebagian seperti sebelumnya.
    if (Array.isArray(summary.honours)) p.trophies += summary.honours.length;
    else {
      if (summary.position === 1) p.trophies++;
      if (summary.cupWinner === state.userClubId) p.trophies++;
      if (summary.aseanWinner === state.userClubId) p.trophies++;
      if (summary.libWinner === state.userClubId) p.trophies++;
      if (summary.sudaWinner === state.userClubId) p.trophies++;
    }
    var promoted = (summary.promoted || []).indexOf(state.userClubId) >= 0;
    var relegated = (summary.relegated || []).indexOf(state.userClubId) >= 0;
    if (promoted) { delta += 4; p.promotions++; reasons.push('promosi'); }
    if (relegated) { delta -= 4.5; p.relegations++; reasons.push('degradasi'); }
    if (summary.youthOk) { delta += 0.8; reasons.push('target menit U-21 tercapai'); }
    if (summary.wageOk) { delta += 0.5; p.financeScore = clamp(p.financeScore + 4, 0, 100); }
    else { delta -= 0.8; p.financeScore = clamp(p.financeScore - 5, 0, 100); }
    if (state.balance < 0) { delta -= 1.5; reasons.push('saldo negatif'); }
    pushRating(state, delta * swing, 'Akhir musim ' + summary.season + ': ' + reasons.join(', '));
    p.history.unshift({
      season: summary.season, clubId: state.userClubId,
      clubName: MG.clubData(state.userClubId) ? MG.clubData(state.userClubId).name : state.userClubId,
      leagueId: state.leagueId || null, position: summary.position,
      targetPos: summary.targetPos, targetMet: !!summary.targetMet,
      champion: summary.position === 1, cupWon: cupWon,
      libWon: summary.libWinner === state.userClubId, sudaWon: summary.sudaWinner === state.userClubId,
      promoted: promoted, relegated: relegated, ratingAfter: p.rating,
      leagueName: summary.leagueName || (MG.leagueNameOf ? MG.leagueNameOf(state) : null),
      honours: summary.honours || [], runnerUps: summary.runnerUps || [],
      individualAwards: summary.individualAwards || []
    });
    p.history = p.history.slice(0, 30);
    if (MG.personalSeasonEnd) MG.personalSeasonEnd(state, summary);
    if (state.gameMode === 'story') MG.storySeasonCheck(state, summary);
    MG.licenseAutoCheck(state, 'akhir musim');
    return delta;
  };

  // ---- V2.9.10 lemari trofi + riwayat karier visual ------------------
  // Semua diturunkan dari data yang benar-benar tercatat: summary musim
  // (state.history), riwayat manajer, arsip penghargaan, final musim
  // berjalan, dan riwayat timnas. Runner-up lama yang tidak tercatat
  // TIDAK dikarang; musim baru mencatatnya terstruktur di summary.
  MG.AWARD_LABELS = {
    club_champion: 'Juara Liga', golden_boot: 'Sepatu Emas (Top Skor)',
    player_of_season: 'Pemain Terbaik Musim',
    young_player: 'Pemain Muda Terbaik'
  };
  function cabinetClubName(id) {
    var c = id && MG.clubData ? MG.clubData(id) : null;
    return c ? c.name : (id || '-');
  }
  function honourItem(key, name, season, clubId, kind, icon) {
    return { key: key, name: name, season: season, clubId: clubId || null,
      clubName: clubId ? cabinetClubName(clubId) : null,
      kind: kind || 'klub', icon: icon || 'trophy' };
  }
  function continentalName(key) {
    return (MG.CONTINENTAL_NAMES && MG.CONTINENTAL_NAMES[key]) || key;
  }
  // Trofi + runner-up satu summary musim (dipakai endSeason agar
  // tercatat terstruktur, dan cabinet untuk summary lama).
  MG.seasonHonours = function (state, summary) {
    var clubId = summary.userClubId || state.userClubId;
    var season = summary.season, out = [], seen = {};
    function add(key, name, icon) {
      var k = season + '|' + key + '|' + clubId;
      if (seen[k]) return; seen[k] = true;
      out.push(honourItem(key, name, season, clubId, 'klub', icon));
    }
    if (summary.champion === clubId || summary.position === 1)
      add('liga', summary.leagueName || 'Liga', 'trophy');
    if (summary.aperturaChampion === clubId) add('apertura', 'Apertura', 'trophy');
    if (summary.clausuraChampion === clubId) add('clausura', 'Clausura', 'trophy');
    if (summary.cupWinner === clubId)
      add('piala', summary.cupName || 'Piala Domestik', 'trophy');
    if (summary.aseanWinner === clubId) add('asean', 'ASEAN Cup', 'globe');
    if (summary.superCupWinner === clubId)
      add('supercup', summary.superCupName || 'Super Cup', 'medal');
    var winners = summary.continentalWinners || {};
    Object.keys(winners).forEach(function (k) {
      if (winners[k] === clubId) add('cont-' + k, continentalName(k), 'globe');
    });
    if (summary.libWinner === clubId) add('cont-lib', continentalName('lib'), 'globe');
    if (summary.sudaWinner === clubId) add('cont-suda', continentalName('suda'), 'globe');
    return out;
  };
  MG.seasonRunnerUps = function (state, summary) {
    var clubId = summary.userClubId || state.userClubId;
    var season = summary.season, out = [], seen = {};
    function add(key, name, icon) {
      var k = season + '|' + key + '|' + clubId;
      if (seen[k]) return; seen[k] = true;
      out.push(honourItem(key, name, season, clubId, 'klub', icon || 'medal'));
    }
    if (Array.isArray(summary.runnerUps)) {
      summary.runnerUps.forEach(function (r) {
        if (r && r.key) add(r.key, r.name || r.key, r.icon);
      });
      if (out.length) return out;
    }
    if (summary.position === 2 && summary.champion !== clubId)
      add('liga', summary.leagueName || 'Liga', 'trophy');
    // Final tercatat lewat evaluasi target: capai Final tapi bukan juara.
    (summary.compTargets || []).forEach(function (ct) {
      if (ct.reached !== 'Final') return;
      var isCup = summary.cupName && ct.name === summary.cupName;
      if (isCup && summary.cupWinner !== clubId) add('piala', ct.name);
      else if (!isCup) {
        var won = Object.keys(summary.continentalWinners || {}).some(function (k) {
          return summary.continentalWinners[k] === clubId &&
            continentalName(k) === ct.name;
        });
        if (!won) add('cont-' + ct.name, ct.name, 'globe');
      }
    });
    return out;
  };
  function currentSeasonHonours(state) {
    var out = [], runners = [], clubId = state.userClubId, season = state.season;
    function add(list, key, name, icon) {
      if (list.some(function (x) { return x.key === key; })) return;
      list.push(honourItem(key, name, season, clubId, 'klub', icon));
    }
    if (state.cup && state.cup.winner === clubId)
      add(out, 'piala', state.cup.name || 'Piala Domestik', 'trophy');
    if (state.asean && state.asean.winner === clubId)
      add(out, 'asean', 'ASEAN Cup', 'globe');
    var cont = state.continental && state.continental.comps;
    if (cont) Object.keys(cont).forEach(function (k) {
      var comp = cont[k];
      if (!comp) return;
      if (comp.winner === clubId) add(out, 'cont-' + k, continentalName(k), 'globe');
      var fin = (comp.ties || []).find(function (t) {
        return t.stage === 'Final' && t.winner;
      });
      if (fin && fin.winner !== clubId &&
          (fin.teamA === clubId || fin.teamB === clubId))
        add(runners, 'cont-' + k, continentalName(k), 'globe');
    });
    var wc = state.worldComp && state.worldComp.superCups
      ? state.worldComp.superCups[state.countryId] : null;
    if (wc && wc.played && wc.winner) {
      if (wc.winner === clubId) add(out, 'supercup', wc.name || 'Super Cup', 'medal');
      else if (wc.homeId === clubId || wc.awayId === clubId)
        add(runners, 'supercup', wc.name || 'Super Cup', 'medal');
    }
    if (state.splitSeason) {
      if (state.splitSeason.aperturaChampion === clubId)
        add(out, 'apertura', 'Apertura', 'trophy');
      if (state.splitSeason.clausuraChampion === clubId)
        add(out, 'clausura', 'Clausura', 'trophy');
    }
    [['piala', state.cup], ['asean', state.asean]].forEach(function (pair) {
      var comp = pair[1];
      if (!comp || !comp.winner || comp.winner === clubId) return;
      var last = (comp.results || [])[comp.results.length - 1];
      if (last && (last.homeId === clubId || last.awayId === clubId))
        add(runners, pair[0], comp.name || pair[0], 'trophy');
    });
    return { trophies: out, runnerUps: runners };
  }
  MG.careerCabinet = function (state) {
    var profile = MG.ensureManager ? MG.ensureManager(state) : (state.managerProfile || {});
    var trophies = [], runnerUps = [], individual = [], seen = {};
    function push(list, item) {
      var k = item.season + '|' + item.key + '|' + (item.clubId || item.teamId || '') +
        '|' + (item.winnerName || '');
      if (seen[k]) return; seen[k] = true; list.push(item);
    }
    var managerBySeason = {};
    (profile.history || []).forEach(function (h) { managerBySeason[h.season] = h; });
    var seasonClub = {};
    (state.history || []).forEach(function (summary) {
      var mh = managerBySeason[summary.season];
      var clubId = summary.userClubId || (mh && mh.clubId) || state.userClubId;
      seasonClub[summary.season] = clubId;
      var enriched = Object.assign({}, summary, { userClubId: clubId });
      MG.seasonHonours(state, enriched).forEach(function (x) { push(trophies, x); });
      MG.seasonRunnerUps(state, enriched).forEach(function (x) { push(runnerUps, x); });
      (summary.awards || []).forEach(function (a) {
        if (a.id !== 'club_champion' && a.clubId === clubId)
          push(individual, { key: 'award-' + a.id,
            name: MG.AWARD_LABELS[a.id] || a.id, season: summary.season,
            clubId: clubId, clubName: cabinetClubName(clubId),
            winnerName: a.winnerName, value: a.value || null,
            kind: 'individu', icon: 'award' });
      });
    });
    // Musim yang hanya ada di riwayat manajer (summary hilang/lama).
    (profile.history || []).forEach(function (h) {
      if ((state.history || []).some(function (x) { return x.season === h.season; })) return;
      seasonClub[h.season] = h.clubId;
      if (h.champion) push(trophies, honourItem('liga', h.leagueName || 'Liga', h.season, h.clubId, 'klub', 'trophy'));
      if (h.cupWon) push(trophies, honourItem('piala', 'Piala Domestik', h.season, h.clubId, 'klub', 'trophy'));
      if (h.libWon) push(trophies, honourItem('cont-lib', continentalName('lib'), h.season, h.clubId, 'klub', 'globe'));
      if (h.sudaWon) push(trophies, honourItem('cont-suda', continentalName('suda'), h.season, h.clubId, 'klub', 'globe'));
      (h.honours || []).forEach(function (x) { push(trophies, x); });
      (h.runnerUps || []).forEach(function (x) { push(runnerUps, x); });
    });
    // Arsip penghargaan lintas musim (termasuk musim berjalan).
    (state.awards || []).forEach(function (a) {
      var clubId = seasonClub[a.season] ||
        (a.season === state.season ? state.userClubId : null);
      if (a.id === 'club_champion' || !clubId || a.clubId !== clubId) return;
      push(individual, { key: 'award-' + a.id,
        name: MG.AWARD_LABELS[a.id] || a.id, season: a.season,
        clubId: clubId, clubName: cabinetClubName(clubId),
        winnerName: a.winnerName, value: a.value || null,
        kind: 'individu', icon: 'award' });
    });
    // Trofi musim berjalan yang sudah dimenangkan sebelum akhir musim.
    var current = currentSeasonHonours(state);
    current.trophies.forEach(function (x) { push(trophies, x); });
    current.runnerUps.forEach(function (x) { push(runnerUps, x); });
    // Timnas: juara/runner-up hanya bila tercatat di riwayat.
    var nationalHistory = ((state.national && state.national.history) || [])
      .map(function (h) {
        var teamId = h.teamId || (state.national && state.national.teamId) || 'IDN';
        var team = MG.nationalTeam ? MG.nationalTeam(teamId) : null;
        var label = h.compLabel || h.summary || h.comp;
        var isChampion = h.champion === teamId ||
          /(^|\b)JUARA\b/.test(String(h.summary || ''));
        var isRunner = h.runnerUp === teamId ||
          /runner-up/i.test(String(h.summary || ''));
        var entry = { season: h.season, comp: h.comp, label: label,
          summary: h.summary, teamId: teamId,
          teamName: team ? team.name : teamId,
          champion: !!isChampion, runnerUp: !!isRunner };
        if (isChampion) push(trophies, { key: 'nat-' + h.comp,
          name: label, season: h.season, teamId: teamId,
          clubName: entry.teamName, kind: 'timnas', icon: 'flag' });
        else if (isRunner) push(runnerUps, { key: 'nat-' + h.comp,
          name: label, season: h.season, teamId: teamId,
          clubName: entry.teamName, kind: 'timnas', icon: 'flag' });
        return entry;
      });
    var bySeasonDesc = function (a, b) {
      return b.season - a.season || String(a.name).localeCompare(String(b.name));
    };
    trophies.sort(bySeasonDesc); runnerUps.sort(bySeasonDesc);
    individual.sort(bySeasonDesc);
    // Linimasa per musim: gabungan summary + riwayat manajer + musim ini.
    var timelineMap = {};
    (state.history || []).forEach(function (summary) {
      var mh = managerBySeason[summary.season] || {};
      timelineMap[summary.season] = {
        season: summary.season, clubId: seasonClub[summary.season],
        clubName: cabinetClubName(seasonClub[summary.season]),
        leagueName: summary.leagueName || mh.leagueName || null,
        position: summary.position, targetPos: summary.targetPos,
        targetMet: !!summary.targetMet,
        promoted: (summary.promoted || []).indexOf(seasonClub[summary.season]) >= 0,
        relegated: (summary.relegated || []).indexOf(seasonClub[summary.season]) >= 0,
        ratingAfter: mh.ratingAfter != null ? mh.ratingAfter : null,
        current: false
      };
    });
    (profile.history || []).forEach(function (h) {
      if (timelineMap[h.season]) return;
      timelineMap[h.season] = { season: h.season, clubId: h.clubId,
        clubName: h.clubName || cabinetClubName(h.clubId),
        leagueName: h.leagueName || null, position: h.position,
        targetPos: h.targetPos, targetMet: !!h.targetMet,
        promoted: !!h.promoted, relegated: !!h.relegated,
        ratingAfter: h.ratingAfter, current: false };
    });
    if (!timelineMap[state.season] || !state.seasonOver) {
      var cur = timelineMap[state.season] || {};
      timelineMap[state.season] = Object.assign({}, cur, {
        season: state.season, clubId: state.userClubId,
        clubName: cabinetClubName(state.userClubId),
        leagueName: MG.leagueNameOf ? MG.leagueNameOf(state) : cur.leagueName,
        position: cur.position || null,
        targetPos: state.board ? state.board.targetPos : cur.targetPos,
        current: !state.seasonOver
      });
    }
    var timeline = Object.keys(timelineMap).map(function (season) {
      var row = timelineMap[season];
      row.trophies = trophies.filter(function (x) {
        return x.season === row.season && x.kind === 'klub';
      });
      row.runnerUps = runnerUps.filter(function (x) {
        return x.season === row.season && x.kind === 'klub';
      });
      row.individual = individual.filter(function (x) {
        return x.season === row.season;
      });
      row.national = nationalHistory.filter(function (x) {
        return x.season === row.season;
      });
      return row;
    }).sort(function (a, b) { return b.season - a.season; });
    var clubsMap = {};
    timeline.forEach(function (row) {
      if (!row.clubId) return;
      if (!clubsMap[row.clubId]) clubsMap[row.clubId] = {
        clubId: row.clubId, clubName: row.clubName, seasons: 0,
        firstSeason: row.season, lastSeason: row.season, trophies: 0
      };
      var c = clubsMap[row.clubId];
      c.seasons++; c.firstSeason = Math.min(c.firstSeason, row.season);
      c.lastSeason = Math.max(c.lastSeason, row.season);
    });
    trophies.forEach(function (x) {
      if (x.clubId && clubsMap[x.clubId]) clubsMap[x.clubId].trophies++;
    });
    var clubs = Object.keys(clubsMap).map(function (k) { return clubsMap[k]; })
      .sort(function (a, b) { return b.lastSeason - a.lastSeason; });
    var nationalTeams = {};
    nationalHistory.forEach(function (x) { nationalTeams[x.teamId] = x.teamName; });
    if (state.national && state.national.coach) {
      var tid = state.national.teamId || 'IDN';
      var tt = MG.nationalTeam ? MG.nationalTeam(tid) : null;
      nationalTeams[tid] = tt ? tt.name : tid;
    }
    var matches = profile.matches || 0;
    return {
      trophies: trophies, runnerUps: runnerUps, individual: individual,
      timeline: timeline, clubs: clubs, nationalHistory: nationalHistory,
      stats: {
        rating: profile.rating, reputation: profile.reputation,
        matches: matches, wins: profile.wins || 0, draws: profile.draws || 0,
        losses: profile.losses || 0, points: profile.points || 0,
        winPct: matches ? Math.round((profile.wins || 0) / matches * 100) : 0,
        ppg: matches ? Math.round((profile.points || 0) / matches * 100) / 100 : 0,
        trophies: trophies.length, runnerUps: runnerUps.length,
        individual: individual.length,
        promotions: profile.promotions || 0,
        relegations: profile.relegations || 0,
        sackings: profile.sackings || 0,
        financeScore: profile.financeScore,
        seasons: timeline.length, clubs: clubs.length,
        nationalTeams: Object.keys(nationalTeams).length
      }
    };
  };

  // ---- Story ----
  MG.storyChapter = function (state) {
    if (state.gameMode !== 'story') return null;
    MG.ensureManager(state);
    return MG.STORY_CHAPTERS[state.story.chapter] || null;
  };
  function completeChapter(state, chapter) {
    var reward = Math.round(chapter.reward * (state.financeScale || 1));
    state.story.completed.push({ id: chapter.id, season: state.season });
    state.story.chapter++;
    state.balance += reward;
    if (MG.logFinance) MG.logFinance(state, 'Reward Story: ' + chapter.title, reward);
    pushRating(state, 3, 'Bab Story selesai: ' + chapter.title);
    MG.addNews(state, { cat:'story', kind:'good', importance:'penting', clubId: state.userClubId,
      title:'Bab selesai — ' + chapter.title,
      body:'Media menyorot perjalanan Anda; dewan memberi bonus ' + MG.fmtRp(reward) + '.' });
    var next = MG.storyChapter(state);
    if (next) MG.addNews(state, { cat:'story', clubId: state.userClubId,
      title:'Bab berikutnya: ' + next.title, body: next.desc });
  }
  MG.storySeasonCheck = function (state, summary) {
    if (state.gameMode !== 'story') return;
    MG.ensureManager(state);
    var ch = MG.storyChapter(state);
    if (!ch) return;
    var leagueSize = state.leagueIds.length;
    var cupWon = summary.cupWinner === state.userClubId || summary.aseanWinner === state.userClubId;
    var ok = false;
    if (ch.id === 'bertahan') ok = summary.position <= leagueSize - 3;
    else if (ch.id === 'naik-kelas') ok = (summary.promoted || []).indexOf(state.userClubId) >= 0 || summary.position <= 4;
    else if (ch.id === 'piala') ok = cupWon;
    else if (ch.id === 'juara') ok = summary.position === 1;
    else if (ch.id === 'dinasti') {
      var hist = state.managerProfile.history;
      ok = state.managerProfile.rating >= 85 ||
        (hist[0] && hist[1] && hist[0].champion && hist[1].champion);
    }
    if (ok) completeChapter(state, ch);
    else MG.addNews(state, 'Bab Story belum tuntas: ' + ch.title + '. ' + ch.desc, 'warn');
  };
  // V3.0 drama Story: keputusan berkala dengan efek nyata dan tercatat.
  MG.STORY_DRAMA_TYPES = ['dewan','supporter','bintang','media','rival',
    'ultimatum','tawaran'];
  MG.createStoryDrama = function (state, forcedType) {
    if (state.gameMode !== 'story') return null;
    MG.ensureManager(state);
    var drama = state.storyDrama;
    if (drama.pending) return drama.pending;
    var squad = ((state.clubs[state.userClubId] || {}).squad || [])
      .slice().sort(function (a, b) { return b.rating - a.rating; });
    var star = squad[0] || { name:'Kapten tim', rating:70, morale:60 };
    var rivals = (state.leagueIds || []).filter(function (id) {
      return id !== state.userClubId;
    }).map(function (id) { return MG.clubData(id); }).filter(Boolean)
      .sort(function (a, b) { return b.strength - a.strength; });
    var rival = rivals[0] || { name:'Klub rival' };
    var type = forcedType || MG.STORY_DRAMA_TYPES[
      Math.abs((state.seed || 1) + state.season * 7 + state.matchdayIndex * 3) %
      MG.STORY_DRAMA_TYPES.length];
    var templates = {
      dewan: { title:'Dewan Minta Kepastian',
        body:'Dewan meminta rencana jelas untuk lima laga berikutnya.',
        choices:[
          { id:'janji', label:'Janji Hasil', effect:'Kepercayaan +5, tekanan naik',
            confidence:5, rating:0.4, fame:1 },
          { id:'proses', label:'Bela Proses', effect:'Kepercayaan -3, moral skuad +3',
            confidence:-3, morale:3, rating:0.2 }] },
      supporter: { title:'Suporter Bergerak',
        body:'Kelompok suporter meminta sesi terbuka dan harga tiket bersahabat.',
        choices:[
          { id:'temui', label:'Temui Suporter', effect:'Pamor +4, kas -Rp250 jt',
            fame:4, balance:-2.5e8, confidence:2 },
          { id:'fokus', label:'Fokus Laga', effect:'Pamor -3, moral skuad +2',
            fame:-3, morale:2 }] },
      bintang: { title:star.name + ' Minta Peran',
        body:star.name + ' merasa perannya harus lebih sentral di tim.',
        choices:[
          { id:'pusat', label:'Jadikan Pusat', effect:'Moral bintang +10, skuad -2',
            starMorale:10, morale:-2, fame:2 },
          { id:'tim', label:'Utamakan Tim', effect:'Moral bintang -8, skuad +3',
            starMorale:-8, morale:3, confidence:2 }] },
      media: { title:'Media Memancing',
        body:'Wartawan menekan Anda soal masa depan dan target musim ini.',
        choices:[
          { id:'berani', label:'Jawab Berani', effect:'Pamor +5, media +5',
            fame:5, media:5, rating:0.3 },
          { id:'tenang', label:'Jawab Tenang', effect:'Media +2, kepercayaan +2',
            media:2, confidence:2 }] },
      rival: { title:'Rival Memanaskan',
        body:'Pelatih ' + rival.name + ' meremehkan tim Anda di konferensi pers.',
        choices:[
          { id:'balas', label:'Balas Pedas', effect:'Pamor +4, moral +4, media -3',
            fame:4, morale:4, media:-3 },
          { id:'diam', label:'Tetap Diam', effect:'Kepercayaan +2, pamor -1',
            confidence:2, fame:-1 }] },
      ultimatum: { title:'Ultimatum Dewan',
        body:'Dewan memberi target poin ketat pada tiga laga berikutnya.',
        choices:[
          { id:'sanggup', label:'Sanggup', effect:'Kepercayaan +4, rating berisiko',
            confidence:4, rating:0.8, fame:2 },
          { id:'nego', label:'Minta Waktu', effect:'Kepercayaan -5, moral +2',
            confidence:-5, morale:2 }] },
      tawaran: { title:'Rumor Klub Lain',
        body:'Nama Anda dikaitkan dengan klub yang lebih besar. Dewan menunggu sikap.',
        choices:[
          { id:'setia', label:'Nyatakan Setia', effect:'Kepercayaan +6, pamor +2',
            confidence:6, fame:2 },
          { id:'terbuka', label:'Buka Peluang', effect:'Tawaran kerja dicari, kepercayaan -5',
            confidence:-5, fame:3, jobOffers:true }] }
    };
    var t = templates[type] || templates.media;
    drama.seq = (drama.seq || 0) + 1;
    drama.pending = { id:'drama-' + state.season + '-' + state.matchdayIndex +
        '-' + drama.seq, type:type, title:t.title, body:t.body,
      choices:t.choices, starId:star.id || null, starName:star.name,
      rivalName:rival.name, season:state.season, md:state.matchdayIndex };
    drama.lastMd = state.matchdayIndex;
    if (MG.addNews) MG.addNews(state, { cat:'story', importance:'penting',
      clubId:state.userClubId, title:t.title, body:t.body +
        ' Keputusan menunggu di Beranda/Karier.' });
    return drama.pending;
  };
  MG.resolveStoryDrama = function (state, choiceId) {
    MG.ensureManager(state);
    var drama = state.storyDrama;
    var pending = drama && drama.pending;
    if (!pending) return { ok:false, msg:'Tidak ada drama Story menunggu.' };
    var choice = pending.choices.find(function (c) { return c.id === choiceId; });
    if (!choice) return { ok:false, msg:'Pilihan drama tidak ditemukan.' };
    var squad = ((state.clubs[state.userClubId] || {}).squad || []);
    if (choice.confidence && MG.applyConfidence)
      MG.applyConfidence(state, choice.confidence, 'Drama Story: ' + pending.title);
    if (choice.morale) squad.forEach(function (p) {
      p.morale = clamp((p.morale || 60) + choice.morale, 5, 99);
    });
    if (choice.starMorale) {
      var star = squad.find(function (p) { return p.id === pending.starId; }) ||
        squad.slice().sort(function (a, b) { return b.rating - a.rating; })[0];
      if (star) star.morale = clamp((star.morale || 60) + choice.starMorale, 5, 99);
    }
    if (choice.balance) {
      state.balance += choice.balance;
      if (MG.logFinance) MG.logFinance(state, 'Drama Story: ' + pending.title,
        choice.balance);
    }
    if (choice.media && MG.ensureMedia) {
      var media = MG.ensureMedia(state);
      media.relation = clamp((media.relation || 50) + choice.media, 0, 100);
    }
    if (choice.fame) state.managerIdentity.fameBonus =
      clamp((state.managerIdentity.fameBonus || 0) + choice.fame, -20, 30);
    if (choice.rating) pushRating(state, choice.rating,
      'Drama Story: ' + pending.title);
    if (choice.jobOffers && MG.refreshJobOffers)
      MG.refreshJobOffers(state, null, true);
    var record = { id:pending.id, type:pending.type, title:pending.title,
      choiceId:choice.id, choiceLabel:choice.label, effect:choice.effect,
      season:state.season, md:state.matchdayIndex };
    drama.log.unshift(record);
    drama.log = drama.log.slice(0, 40);
    drama.pending = null;
    if (MG.addNews) MG.addNews(state, { cat:'story', importance:'penting',
      clubId:state.userClubId, title:'Keputusan: ' + choice.label,
      body:pending.title + ' — ' + choice.effect + '.' });
    return { ok:true, record:record,
      msg:choice.label + ': ' + choice.effect + '.' };
  };
  MG.storyTick = function (state) {
    if (state.gameMode !== 'story' || !state.story) return;
    var md = state.matchdayIndex;
    if (md === state.story.lastEventMd || md < 2 || md % 4 !== 2) return;
    state.story.lastEventMd = md;
    MG.createStoryDrama(state);
  };

  // ---- Tawaran kerja berbasis rating ----
  // Kualitas klub tujuan naik bersama rating: rating rendah -> klub kecil/tidak
  // ada tawaran; rating tinggi -> klub besar liga top + gaji/budget besar.
  MG.generateJobOffers = function (state, rng, count) {
    MG.ensureManager(state);
    rng = rng || MG.rng(state);
    var rating = state.managerProfile.rating;
    var rules = MG.modeRules(state);
    if (!rules.offersMatter && state.gameMode === 'sandbox' && rng.chance(0.5)) return [];
    // Ambang: di bawah 45 hampir tidak ada yang melirik (kecuali Story bab awal).
    if (rating < 45 && rng.chance(0.8)) return [];
    var targetStrength = clamp(52 + rating * 0.42, 58, 90); // 55->75, 75->83.5, 90->89.8
    var pool = MG.catalogClubs().filter(function (c) {
      return c.id !== state.userClubId && Math.abs(c.strength - targetStrength) <= 7 &&
        MG.canManageClub(state, c).ok;
    });
    if (!pool.length) pool = MG.catalogClubs().filter(function (c) {
      return c.id !== state.userClubId && MG.canManageClub(state, c).ok;
    });
    pool.sort(function (a, b) {
      return Math.abs(a.strength - targetStrength) - Math.abs(b.strength - targetStrength);
    });
    var offers = [], usedLeague = {};
    var shuffledTop = pool.slice(0, 40);
    for (var i = shuffledTop.length - 1; i > 0; i--) {
      var j = Math.floor(rng.next() * (i + 1)); var t = shuffledTop[i]; shuffledTop[i] = shuffledTop[j]; shuffledTop[j] = t;
    }
    shuffledTop.forEach(function (club) {
      if (offers.length >= (count || 3)) return;
      if (usedLeague[club.leagueId] && offers.length < 2) return; // variasi liga
      usedLeague[club.leagueId] = 1;
      var league = MG.leagueById(club.leagueId);
      var scale = (league ? league.financeScale : 1);
      var salary = MG.managerSalaryFor(state, club);
      var budget = Math.round((6 + club.fan * 2 + (club.strength - 64) * 0.9) * 1e9 * scale);
      var clubsInLeague = MG.clubsInLeague(club.leagueId).slice().sort(function (a, b) { return b.strength - a.strength; });
      var expected = clubsInLeague.findIndex(function (c) { return c.id === club.id; }) + 1;
      offers.push({
        id: 'job-' + state.season + '-' + state.matchdayIndex + '-' + club.id,
        clubId: club.id, clubName: club.name, leagueId: club.leagueId,
        leagueName: league ? league.name : '', country: club.country,
        salary: salary, budget: budget,
        targetPos: clamp(expected, 1, Math.max(1, clubsInLeague.length - 1)),
        deadlineMd: state.matchdayIndex + 6, strength: club.strength,
        coef: league ? league.coef : 0.6
      });
    });
    offers.sort(function (a, b) { return b.strength - a.strength; });
    return offers;
  };

  MG.refreshJobOffers = function (state, rng, force) {
    MG.ensureManager(state);
    state.jobOffers = (state.jobOffers || []).filter(function (o) {
      return o.deadlineMd == null || o.deadlineMd >= state.matchdayIndex;
    });
    if (!force && state.jobOffers.length) return state.jobOffers;
    var fresh = MG.generateJobOffers(state, rng, 3);
    if (fresh.length) {
      state.jobOffers = fresh;
      state.jobOffer = fresh[0];
      MG.addNews(state, { cat:'transfer', kind:'offer', importance:'penting', clubId: fresh[0].clubId,
        title: fresh.length + ' tawaran kerja masuk',
        body: 'Berdasarkan rating manajer Anda (' + Math.round(state.managerProfile.rating) +
          '). Terbesar: ' + fresh[0].clubName + ' (' + fresh[0].leagueName + ').',
        action: { screen:'karier', label:'Lihat Tawaran' } });
    }
    return state.jobOffers;
  };

  // Terima tawaran: tengah musim pindah langsung (musim yang sama,
  // kalender dibangun ulang). Akhir musim (seasonOver) WAJIB lewat
  // MG.nextSeason agar rollover umur/kontrak/promosi-degradasi jalan
  // sekali sebelum pindah — jalur lama mengulang musim yang sama.
  MG.acceptJobOffer = function (state, offerId) {
    MG.ensureManager(state);
    MG.licenseAutoCheck(state, 'evaluasi pindah klub');
    var offer = (state.jobOffers || []).find(function (o) { return o.id === offerId; }) ||
      (state.jobOffer && state.jobOffer.id === offerId ? state.jobOffer : null);
    if (!offer) return { ok: false, msg: 'Tawaran tidak ditemukan atau sudah kedaluwarsa.' };
    if (!MG.switchClub) return { ok: false, msg: 'Fungsi pindah klub belum tersedia.' };
    var gate = MG.canManageClub(state, MG.clubData(offer.clubId));
    if (!gate.ok) return { ok:false, msg:gate.reason };
    var seasonBefore = state.season;
    var res;
    if (state.seasonOver && MG.nextSeason) {
      MG.nextSeason(state, offer);
      res = state.userClubId === offer.clubId && state.season === seasonBefore + 1
        ? { ok: true, msg: 'Resmi menjadi manajer ' + offer.clubName +
            ' untuk musim ' + state.season + '!' }
        : { ok: false, msg: 'Pindah klub akhir musim gagal diproses.' };
    } else {
      res = MG.switchClub(state, offer);
    }
    if (res.ok) {
      state.jobOffers = []; state.jobOffer = null;
      MG.signManagerContract(state, { seasons:3, salary:offer.salary,
        key:'job-' + offer.id });
      MG.queueCutscene(state, { type:'welcome', key:'job-welcome-' + offer.id,
        clubId:state.userClubId });
      pushRating(state, 1, 'Menerima tawaran ' + offer.clubName);
    }
    return res;
  };
  MG.declineJobOffer = function (state, offerId) {
    state.jobOffers = (state.jobOffers || []).filter(function (o) { return o.id !== offerId; });
    if (state.jobOffer && state.jobOffer.id === offerId) state.jobOffer = state.jobOffers[0] || null;
    return { ok: true, msg: 'Tawaran ditolak. Fokus tetap di klub sekarang, bos.' };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
