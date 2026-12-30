// ui.js — seluruh tampilan Manajer Garuda (Bahasa Indonesia, mobile-first).
(function () {
  'use strict';
  var MG = window.MG;
  var app = document.getElementById('app');
  // Multi-slot save: slot 1 memakai key lama agar save pemain lama tetap terbaca.
  var SLOT_KEYS = { 1: 'manajer-garuda-save-v1', 2: 'manajer-garuda-save-slot2', 3: 'manajer-garuda-save-slot3' };
  var SAVE_KEY = SLOT_KEYS[1];
  var activeSlot = 1;
  try { activeSlot = [1, 2, 3].indexOf(Number(localStorage.getItem('manajer-garuda-active-slot'))) >= 0
    ? Number(localStorage.getItem('manajer-garuda-active-slot')) : 1; } catch (e) { activeSlot = 1; }
  var state = null;
  var screen = 'beranda';
  var splashDone = false; // V3.0.1 splashscreen terpisah sebelum onboarding
  var signingKey = null; // V3.0.1 fase tanda tangan cutscene kontrak
  var draft = { step: 1, manager: '', difficulty: 'normal', gameMode: 'normal', countryId: 'ID', leagueId: 'id-super', clubId: 'persija', clubQ: '', slot: activeSlot, seed: '', language: MG.getLanguage ? MG.getLanguage() : 'id',
    identity: { avatar: { preset:'klasik' }, nationalityCode:'IDN', licenseTier:'b' } };
  var editorColl = 'players';
  var editorId = null;
  var editorQ = '';
  var modal = null; // {title, html}
  var live = null; // {report, mode, minute, playing, speed, timer, finished}
  var liveTab = 'komentar'; // V3.12 tab live: komentar|statistik|rating, awet antar-rerender per menit
  var reducedMotion = false;
  try { reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var newsFilter = 'semua';
  var scoutScope = 'club';
  var academyTab = 'u19';
  var nationalTab = 'ringkasan';
  // V2.9.4: dropdown kompetisi (kompetisiView di viewKompetisi).
  // V2.8.3: tab Staff + filter marketplace staff.
  var staffTab = 'saya';
  var staffMarketRole = 'semua';
  var staffMarketQ = '';
  var staffMarketSort = 'rating';
  // V3.13: satu halaman Cari Pemain, tab Jelajah/Prospek/Pasar/
  // Negosiasi(utama)/Shortlist. Breadcrumb browse negara>klub dan
  // filter prospek/pasar tetap seperti halaman lama masing-masing.
  var transferTab = 'jelajah';
  var browseCountryId = null;
  var browseClubId = null;
  var browseQ = '';
  var browsePlayerQ = '';
  var marketFilters = { q: '', pos: 'semua', status: 'semua', countryId: 'semua',
    leagueId: 'semua', ageMin: '', ageMax: '', minRating: '', minPotential: '',
    maxValue: '', sort: 'rating', page: 1 };
  // V2.9.1: filter halaman Scouting sendiri (fokus pemain muda).
  var scoutFilters = { q: '', pos: 'semua', ageMax: '23', minPotential: '',
    countryId: 'semua', region: 'semua', leagueId: 'semua', clubId: 'semua',
    sort: 'potensi', page: 1 };
  var jadwalFilter = 'semua';
  var schemeEdit = 'A'; // V2.9.5 skema Tim A/B/C yang sedang diedit
  var sponsorSelected = {}; // V2.9.11 tawaran terpilih per slot di popup sponsor
  var sharePctSel = {}; // V3.7 porsi saham terpilih per klub (validasi saldo)
  // V2.9.11 panduan UI: tab keuangan, pekan jadwal, expand kontrak/staff,
  // konfirmasi uang, muat-lagi scouting/pasar (10 hasil).
  var keuanganTab = 'ringkasan';
  var jadwalIdx = null;
  var skuatExpiringOpen = false;
  var skuatQ = '', skuatFilter = 'semua', skuatSort = 'posisi'; // V3.3
  var attentionOpen = false; // V3.4: +N lainnya Perlu Perhatian bisa dibuka
  var staffOpen = {};
  var pendingMoney = null;
  var scoutShow = 10, marketShow = 10;
  // V3.2: draft latihan/kontrak, basis reset XI, cache pemain eksternal
  // untuk modal detail dari baris ringkas (scouting/marketplace/dll).
  var trainDraft = null; // {id, focus, intensity}
  var extDraft = null; // {id, academy, years, wageOffer, round, feedback, counter, done}
  var resetBasis = 'rating';
  var extPlayerCache = {};
  var nationalPos = '';
  var nationalQ = '';
  // V2.9.9: tutorial, pencarian global, ringkasan sim cepat.
  var tutorialStep = 0;
  var globalQ = '';
  var globalResults = null;
  var fastSimSummary = null;
  // V2.9.2: taktik tanpa drag-and-drop/tap-swap; pemain dipilih lewat
  // dropdown sesuai posisi, posisi slot bisa diubah (GK terkunci).
  // V2.6.3: perbaikan scroll-jump. Dulu render() selalu window.scrollTo(0,0)
  // sehingga klik tombol setelah scroll ke bawah melempar user ke atas.
  // Sekarang: posisi dipertahankan pada aksi di layar yang sama (dijangkar
  // ke elemen/kartu yang diklik), reset hanya saat pindah menu/layar utama,
  // ganti langkah onboarding, atau mulai karier/laga (screen berubah).
  var lastRenderedKey = null; // 'screen:<id>' | 'draft:<step>'
  var pendingAnchor = null; // {act,id,occurrence,top,cardIndex,cardTop,scrollY,at}
  // V2.9.6 swipe card pitch: geser horizontal >=36px pada card siklus
  // pemain fit; gerakan vertikal tetap scroll halaman (touch-action
  // pan-y di CSS), klik biasa membuka panel slot. Swipe yang baru
  // terjadi menelan klik berikutnya agar panel tidak ikut terbuka.
  var pitchSwipe = null, pitchSwipeAt = 0;
  function swipeJustHappened() { return Date.now() - pitchSwipeAt < 450; }
  document.addEventListener('pointerdown', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-swipe-slot]') : null;
    pitchSwipe = el ? { idx: el.getAttribute('data-swipe-slot'),
      x: ev.clientX, y: ev.clientY, id: ev.pointerId } : null;
  }, true);
  document.addEventListener('pointerup', function (ev) {
    if (!pitchSwipe || ev.pointerId !== pitchSwipe.id) { pitchSwipe = null; return; }
    var dx = ev.clientX - pitchSwipe.x, dy = ev.clientY - pitchSwipe.y;
    var idx = pitchSwipe.idx;
    pitchSwipe = null;
    if (!state || screen !== 'taktik') return;
    if (live && !live.committed) { toast('Live match belum selesai — balik nonton dulu, bos.', true); render(); return; }
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    pitchSwipeAt = Date.now();
    var res = MG.cycleLineupPlayer(state, idx, dx < 0 ? 1 : -1, schemeEdit);
    if (res.ok) save();
    render(); toast(res.msg, !res.ok);
  }, true);
  document.addEventListener('pointercancel', function () { pitchSwipe = null; }, true);
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el || el.closest('.nav-mobile,.nav-desktop')) { pendingAnchor = null; return; }
    var act = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    var same = Array.prototype.slice.call(document.querySelectorAll('[data-act="' + act + '"]'))
      .filter(function (x) { return x.getAttribute('data-id') === id; });
    var card = el.closest('.card');
    var cards = Array.prototype.slice.call(document.querySelectorAll('.wrap .card'));
    pendingAnchor = {
      act: act, id: id, occurrence: Math.max(0, same.indexOf(el)),
      top: el.getBoundingClientRect().top,
      cardIndex: card ? cards.indexOf(card) : -1,
      cardTop: card ? card.getBoundingClientRect().top : 0,
      scrollY: window.scrollY || window.pageYOffset || 0, at: Date.now()
    };
  }, true);
  // Dipanggil sebelum innerHTML diganti; mengembalikan fungsi pemulih.
  function captureScroll(key) {
    var sameScreen = lastRenderedKey === key;
    var y = window.scrollY || window.pageYOffset || 0;
    var mb = document.querySelector('.modal-body');
    var modalY = mb ? mb.scrollTop : 0;
    var anchor = (sameScreen && pendingAnchor && Date.now() - pendingAnchor.at < 3000)
      ? pendingAnchor : null;
    pendingAnchor = null;
    lastRenderedKey = key;
    return function restoreScroll() {
      var nmb = document.querySelector('.modal-body');
      if (nmb && modalY) nmb.scrollTop = modalY;
      if (!sameScreen) { window.scrollTo(0, 0); return; }
      var target = y;
      if (anchor) {
        var cands = Array.prototype.slice.call(
          document.querySelectorAll('[data-act="' + anchor.act + '"]'))
          .filter(function (x) { return x.getAttribute('data-id') === anchor.id; });
        var el = cands[anchor.occurrence] || cands[0];
        if (el) target = y + (el.getBoundingClientRect().top - anchor.top);
        else if (anchor.cardIndex >= 0) {
          var cards = document.querySelectorAll('.wrap .card');
          var card = cards[Math.min(anchor.cardIndex, cards.length - 1)];
          if (card) target = y + (card.getBoundingClientRect().top - anchor.cardTop);
        }
      }
      window.scrollTo(0, Math.max(0, target));
    };
  }
  var audioCtx = null;
  var audioUnlocked = false;
  function unlockAudio() {
    if (audioUnlocked) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      audioUnlocked = true;
    } catch (e) { /* suara opsional, jangan ganggu game */ }
  }
  // AudioContext hanya dibuat/dibuka setelah gestur user (autoplay policy).
  document.addEventListener('pointerdown', unlockAudio);
  document.addEventListener('keydown', unlockAudio);
  function tone(freq, startIn, dur, type, gain) {
    if (!audioCtx) return;
    var t0 = audioCtx.currentTime + startIn;
    var osc = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  function playCue(kind) {
    if (!MG.feedbackCue) return;
    var settings = state && MG.ensureFeedbackSettings ? MG.ensureFeedbackSettings(state) : null;
    var cue = MG.feedbackCue(kind, settings, { reducedMotion: reducedMotion });
    if (cue.sound && audioCtx) {
      if (cue.sound === 'goal') { tone(523, 0, 0.16, 'triangle', 0.14); tone(659, 0.12, 0.16, 'triangle', 0.14); tone(784, 0.24, 0.34, 'triangle', 0.16); }
      else if (cue.sound === 'concede') { tone(392, 0, 0.18, 'sine', 0.08); tone(311, 0.16, 0.3, 'sine', 0.08); }
      else if (cue.sound === 'whistle') { tone(2200, 0, 0.14, 'square', 0.045); tone(2200, 0.2, 0.14, 'square', 0.045); tone(2200, 0.4, 0.42, 'square', 0.05); }
      else if (cue.sound === 'click') { tone(660, 0, 0.06, 'sine', 0.05); }
    }
    if (cue.vibrate && navigator.vibrate) {
      try { navigator.vibrate(cue.vibrate); } catch (e) {}
    }
  }
  function feedbackSettingsHtml() {
    var s = MG.ensureFeedbackSettings ? MG.ensureFeedbackSettings(state) : { sound: true, vibration: true };
    return '<div class="card feedback-card"><h2>' + ic('settings',20) + ' Suara &amp; Getaran</h2>' +
      '<p class="small muted mb">Bunyi gol, peluit akhir, dan getaran (bila perangkat mendukung).</p>' +
      '<div class="flex">' +
      '<button class="btn secondary" data-act="toggle-sound" aria-pressed="' + s.sound + '">Suara: ' + (s.sound ? 'Nyala' : 'Mute') + '</button>' +
      '<button class="btn secondary" data-act="toggle-vibration" aria-pressed="' + s.vibration + '">Getaran: ' + (s.vibration ? 'Nyala' : 'Mati') + '</button>' +
      '</div></div>';
  }

  function esc(s) {
    // V3.2: pisahkan teks gabungan tanpa spasi (mis. "BosNormal")
    // di semua tempat tampil, termasuk string hasil generate backend.
    return String(s == null ? '' : s)
      .replace(/\b(Bos)(Normal|Sandbox|Story|Mudah|Sulit)\b/g, '$1 $2')
      .replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
          "'": '&#39;' }[c];
      });
  }
  // V2.9.12: bahasa aktif dari save (fallback global perangkat).
  function lang() { return MG.getLanguage ? MG.getLanguage(state) : 'id'; }
  function trHtml(html) { return MG.translateHtml ? MG.translateHtml(html) : html; }
  function trText(text) { return MG.translateText ? MG.translateText(text) : text; }
  function confirmT(msg) { return confirm(trText(msg)); }
  // V3.0.1: bahasa = button compact ID/EN di header/navbar saja
  // (splash, onboarding, topbar game), bukan kartu toggle besar.
  function languageToggleHtml() {
    var cur = state ? lang() : (draft.language || lang());
    return '<div class="lang-toggle" role="group" aria-label="Bahasa / Language">' +
      ic('globe', 16) +
      [['id', 'ID'], ['en', 'EN']].map(function (l) {
        return '<button type="button" class="lang-btn' +
          (cur === l[0] ? ' active' : '') + '" data-act="set-language" data-id="' +
          l[0] + '" aria-pressed="' + (cur === l[0]) + '" aria-label="' +
          (l[0] === 'id' ? 'Bahasa Indonesia' : 'English') + '">' + l[1] + '</button>';
      }).join('') + '</div>';
  }
  // V2.9.0: TIDAK ada form angka mentah. Semua nilai angka dipilih lewat
  // rectangle nilai terformat + button stepper persen / preset. Nilai
  // disimpan di input hidden (tidak pernah diketik user).
  var valMeta = {};
  function valFmt(v, format) {
    return format === 'rp' ? MG.fmtRp(v) : format === 'num' ? MG.fmtNum(v) : String(Math.round(v));
  }
  function valBox(id, label, value, opts) {
    opts = opts || {};
    var format = opts.format || 'rp';
    value = Number(value) || 0;
    valMeta[id] = { min: opts.min != null ? opts.min : 0,
      max: opts.max != null ? opts.max : Infinity,
      round: opts.round || (format === 'rp' ? 1000000 : 1), format: format,
      base: opts.base || value || (format === 'rp' ? 1000000000 : 1) };
    var steps = opts.numberInput ? []
      : opts.steps != null ? opts.steps
      : (format === 'rp' ? [-25, -10, -5, 5, 10, 25] : [-5, -1, 1, 5]);
    var stepBtns = steps.map(function (st) {
      var lbl = format === 'rp' ? (st > 0 ? '+' : '') + st + '%'
        : (st > 0 ? '+' : '') + (Math.abs(st) >= 1000 ? MG.fmtNum(st) : st);
      return '<button type="button" class="btn secondary val-step-btn" data-act="val-step" data-id="' +
        id + '" data-step="' + st + '">' + lbl + '</button>';
    }).join('');
    var presetBtns = (opts.presets || []).map(function (pr) {
      return '<button type="button" class="btn secondary val-preset-btn' +
        (Number(pr[0]) === value ? ' active' : '') + '" data-act="val-preset" data-id="' + id +
        '" data-val="' + pr[0] + '">' + esc(pr[1]) + '</button>';
    }).join('');
    if (opts.numberInput) {
      var unit = opts.unit || valMeta[id].round || 1;
      return '<div class="valfield editor-number-field"><label for="' + id + '">' + label + '</label>' +
        '<div class="editor-number-row">' +
        '<button type="button" class="btn secondary editor-step" data-act="val-step" data-id="' + id +
        '" data-step="' + (format === 'rp' ? -10 : -unit) + '" aria-label="Kurangi ' + label + '">−</button>' +
        '<input type="number" inputmode="numeric" id="' + id + '" value="' + value +
        '" min="' + valMeta[id].min + '" max="' + (isFinite(valMeta[id].max) ? valMeta[id].max : '') +
        '" step="' + unit + '">' +
        '<button type="button" class="btn secondary editor-step" data-act="val-step" data-id="' + id +
        '" data-step="' + (format === 'rp' ? 10 : unit) + '" aria-label="Tambah ' + label + '">+</button></div>' +
        (format === 'rp' ? '<span class="small muted" id="valdisp-' + id + '">' + valFmt(value, format) + '</span>' : '') +
        '</div>';
    }
    return '<div class="valfield"><label>' + label + '</label>' +
      '<div class="valrect"><b id="valdisp-' + id + '">' + valFmt(value, format) + '</b>' +
      (opts.hint ? '<span class="small muted">' + opts.hint + '</span>' : '') + '</div>' +
      '<input type="hidden" id="' + id + '" value="' + value + '">' +
      (stepBtns ? '<div class="valsteps">' + stepBtns + '</div>' : '') +
      (presetBtns ? '<div class="valsteps valpresets">' + presetBtns + '</div>' : '') + '</div>';
  }
  function ticketBox(id, label, price) {
    var tiers = [0.5, 0.75, 1, 1.25, 1.5, 2].map(function (m) {
      return Math.max(5000, Math.round(price * m / 5000) * 5000);
    }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return valBox(id, label, price, { steps: [], round: 5000, min: 5000,
      presets: tiers.map(function (v) { return [v, MG.fmtRp(v)]; }) });
  }
  function club(id) { return MG.clubData(id); }
  function ic(name, size) { return MG.icon ? MG.icon(name, size || 20) : ''; }
  function badge(id, size) {
    var c = club(id); var s = size || 38;
    if (!c && String(id || '').indexOf('nat-') === 0) {
      var code = String(id).slice(4);
      if (code === 'IDN') return '<span class="club-badge" style="width:' + s + 'px;height:' + s + 'px" title="Indonesia">' + MG.flagImg('ID', s) + '</span>';
      var nt = MG.nationalTeam ? MG.nationalTeam(code) : null;
      return '<span class="club-badge procedural" style="width:' + s + 'px;height:' + s + 'px" title="' +
        esc(nt ? nt.name : code) + '">' + ic('shield', Math.max(18, s - 14)) + '</span>';
    }
    if (!c) return '<span class="club-badge" style="width:' + s + 'px;height:' + s + 'px">?</span>';
    // V2.3: logo asli Wikipedia untuk semua klub katalog, lazy-load.
    // Badge SVG prosedural hanya fallback onerror (fair-use: CREDITS-DATA).
    if (MG.hasRealLogo && MG.hasRealLogo(c)) {
      var src = (MG.LOGO_DATA && MG.LOGO_DATA[id]) || ('assets/logos/' + id + '.png');
      return '<span class="club-badge" style="width:' + s + 'px;height:' + s + 'px" title="' + esc(c.name) + '">' +
        '<img src="' + src + '" alt="Logo ' + esc(c.name) + '" width="' + s + '" height="' + s + '" loading="lazy" ' +
        'onerror="var p=this.parentNode;this.remove();if(p){var f=p.querySelector(\'.badge-fb\');if(f)f.style.display=\'block\'}">' +
        '<span class="badge-fb" style="display:none">' + MG.badgeSVG(c, s) + '</span></span>';
    }
    return '<span class="club-badge procedural" style="width:' + s + 'px;height:' + s + 'px" title="' + esc(c.name) + ' (badge prosedural)">' +
      MG.badgeSVG(c, s) + '</span>';
  }
  function formChips(clubId) {
    var res = state.results.filter(function (r) { return r.homeId === clubId || r.awayId === clubId; }).slice(-5);
    if (!res.length) return '<span class="small muted">belum main</span>';
    return res.map(function (r) {
      var gf = r.homeId === clubId ? r.homeGoals : r.awayGoals, ga = r.homeId === clubId ? r.awayGoals : r.homeGoals;
      var k = gf > ga ? 'w' : gf === ga ? 'd' : 'l';
      return '<span class="formchip ' + k + '">' + (k === 'w' ? 'M' : k === 'd' ? 'S' : 'K') + '</span>';
    }).join(' ');
  }
  // Panduan UI: aksi uang wajib konfirmasi (satu hijau solid di modal).
  function moneyConfirm(title, bodyHtml, fn) {
    pendingMoney = fn;
    modal = { kind: 'confirm', title: title, html: bodyHtml,
      footer: '<button class="btn secondary" data-act="close-modal">Batal</button>' +
        '<button class="btn primary" data-act="confirm-money">Ya, Lanjut</button>' };
    render();
  }
  function toast(msg, err) {
    var t = document.createElement('div');
    t.className = 'toast' + (err ? ' err' : ''); t.textContent = trText(fixSpacing(msg));
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3400);
  }
  // ---- Penyimpanan save V2.4.2: IndexedDB utama (js/storage.js),
  // localStorage hanya fallback + sumber migrasi save lama. Save
  // di-debounce/di-coalesce; toast error hanya sekali per kegagalan
  // beruntun, status simpan tampil tenang di topbar.
  var saveStore = MG.createSaveStore ? MG.createSaveStore({
    indexedDB: window.indexedDB || null,
    localStorage: window.localStorage || null
  }) : null;
  var slotsCache = null;
  var saveStatusText = 'Tersimpan';
  var saveStatusKind = 'saved'; // saved | saving | error
  var saveStatusAt = null;
  function saveTimeText(at) {
    if (!at) return '';
    var d = new Date(at);
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    return pad(d.getHours()) + '.' + pad(d.getMinutes());
  }
  function saveStatusHtml(withId, iconOnly) {
    var icon = saveStatusKind === 'error' ? 'alert'
      : saveStatusKind === 'saving' ? 'clock' : 'check';
    var label = saveStatusText + (saveStatusAt ? ' • ' + saveTimeText(saveStatusAt) : '') +
      ' (autosave slot ' + activeSlot + ')';
    if (iconOnly) {
      return '<span class="autosave-pill autosave-icon ' + saveStatusKind + '"' +
        (withId ? ' id="save-status"' : '') +
        ' role="status" aria-live="polite" aria-label="' + esc(label) +
        '" title="' + esc(label) + '">' + ic('save', 18) + '</span>';
    }
    return '<span class="autosave-pill ' + saveStatusKind + '"' + (withId ? ' id="save-status"' : '') + ' ' +
      'role="status" aria-live="polite" title="Autosave slot ' + activeSlot + '">' +
      ic(icon, 15) + '<span>' + esc(saveStatusText) +
      (saveStatusAt ? ' • ' + saveTimeText(saveStatusAt) : '') + '</span></span>';
  }
  var pendingSave = null; // {slot, raw}
  var saveTimer = null;
  var saveWriting = false;
  var saveErrorShown = false;
  function setSaveStatus(text, kind) {
    saveStatusText = text;
    saveStatusKind = kind || (/gagal/i.test(text) ? 'error'
      : /menyimpan/i.test(text) ? 'saving' : 'saved');
    if (saveStatusKind === 'saved' || saveStatusKind === 'error')
      saveStatusAt = Date.now();
    var el = document.getElementById('save-status');
    if (el) {
      var tmp = document.createElement('div');
      tmp.innerHTML = trHtml(saveStatusHtml(true, el.classList.contains('autosave-icon')));
      el.replaceWith(tmp.firstChild);
    }
  }
  function refreshSlotsCache() {
    if (!saveStore) return Promise.resolve();
    return saveStore.list().then(function (list) { slotsCache = list; }).catch(function () {});
  }
  function flushSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (!pendingSave || saveWriting || !saveStore) return;
    var job = pendingSave; pendingSave = null; saveWriting = true;
    saveStore.saveRaw(job.slot, job.raw).then(function () {
      saveWriting = false; saveErrorShown = false;
      setSaveStatus('Tersimpan');
      refreshSlotsCache();
      if (pendingSave) flushSave();
    }).catch(function (e) {
      saveWriting = false;
      console.error('Manajer Garuda save failed:', e);
      setSaveStatus('Gagal menyimpan');
      if (!saveErrorShown) {
        saveErrorShown = true;
        toast('Penyimpanan gagal. Coba ekspor save dari Beranda sebagai cadangan, lalu periksa ruang penyimpanan perangkat.', true);
      }
      if (pendingSave) flushSave();
    });
  }
  function save() {
    if (!state) return;
    try { localStorage.setItem('manajer-garuda-active-slot', String(activeSlot)); } catch (e) {}
    var raw;
    try {
      raw = JSON.stringify(MG.compactStateForSave ? MG.compactStateForSave(state) : state);
    } catch (e) { console.error('Manajer Garuda save serialize failed:', e); return; }
    pendingSave = { slot: activeSlot, raw: raw };
    setSaveStatus('Menyimpan…');
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 350);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') flushSave();
  });
  window.addEventListener('pagehide', flushSave);
  function listSlots() {
    return slotsCache || [1, 2, 3].map(function (slot) { return { slot: slot, empty: true }; });
  }
  // V3.10: karier baru default ke slot kosong pertama, bukan menimpa
  // Slot 1 diam-diam. Slot terisi tetap bisa dipilih, tapi berlabel
  // jelas dan wajib konfirmasi timpa saat mulai.
  function slotInfo(n) {
    return listSlots().find(function (x) { return x.slot === n; }) ||
      { slot: n, empty: true };
  }
  function firstEmptySlot() {
    var empty = listSlots().find(function (x) { return x.empty; });
    return empty ? empty.slot : null;
  }
  function slotOptionLabel(n) {
    var x = slotInfo(n);
    if (x.empty) return 'Slot ' + n + ' — kosong';
    if (x.corrupted) return 'Slot ' + n + ' — rusak (akan ditimpa)';
    return 'Slot ' + n + ' — terisi: ' + displayName(x.manager || 'Manajer') +
      ' • ' + (club(x.clubId) ? club(x.clubId).name : x.clubId) +
      ' (akan ditimpa)';
  }
  function slotSummaryText(n) {
    var x = slotInfo(n);
    if (x.empty) return 'kosong, aman dipakai';
    if (x.corrupted) return 'rusak — akan ditimpa';
    return 'TERISI ' + displayName(x.manager || 'Manajer') + ' • ' +
      (club(x.clubId) ? club(x.clubId).name : x.clubId) + ' — akan ditimpa';
  }
  function migrateSave(data) {
    if (MG.expandStateFromSave) data = MG.expandStateFromSave(data);
    if (MG.migrateSaveData) return MG.migrateSaveData(data);
    if (!data || typeof data !== 'object') return null;
    data.version = Math.max(2, data.version || 1);
    data.awards = data.awards || [];
    data.retiredPlayers = data.retiredPlayers || [];
    data.sponsorOffers = data.sponsorOffers || [];
    if (data.sponsor && !data.sponsor.status) data.sponsor.status = 'active';
    if (!data.sponsor) data.sponsor = null;
    Object.keys(data.clubs || {}).forEach(function (clubId) {
      (data.clubs[clubId].squad || []).forEach(function (p) {
        if (p.naturalFitness == null) p.naturalFitness = 65;
        if (!p.attributes) p.attributes = {};
        if (!p.positionFamiliarity) p.positionFamiliarity = {};
        if (p.injuryHistory == null) p.injuryHistory = 0;
      });
    });
    Object.keys(data.staff || {}).forEach(function (key) {
      var st = data.staff[key];
      if (!st.reputation) st.reputation = st.rating || 50;
      if (!st.experience) st.experience = 5;
      if (!st.skills) {
        st.skills = {};
        (MG.STAFF_SKILL_CATALOG || []).forEach(function (skill) { st.skills[skill] = st.rating || 50; });
      }
    });
    return data;
  }
  function loadAsync(slot) {
    if (!saveStore) return Promise.resolve(null);
    return saveStore.loadRaw(slot || activeSlot).then(function (raw) {
      if (!raw) return null;
      try { return migrateSave(JSON.parse(raw)); } catch (e) { return null; }
    }).catch(function () { return null; });
  }
  function importSaveFile(file) {
    if (!file) return;
    file.text().then(function (text) {
      try {
        var data = migrateSave(JSON.parse(text));
        if (!data) { toast('File save tidak valid atau klub pengguna tidak ditemukan.', true); return; }
        state = data; if (MG.ensureLanguage) MG.ensureLanguage(state); screen = 'beranda'; modal = null; save(); render();
        toast('Save berhasil diimpor ke slot ' + activeSlot + ' dan dimigrasi ke versi ' + data.version + '.');
      } catch (e) { toast('Impor gagal: ' + e.message, true); }
    });
  }
  function fmtDate(iso) {
    if (MG.fmtDateLocale) return MG.fmtDateLocale(iso);
    return iso || '-';
  }
  // V3.2: warna angka atribut/rating di semua tempat — hijau tinggi,
  // kuning sedang, merah rendah. Kontras dijaga di CSS (.attr-*).
  function attrClass(v) {
    var n = Number(v);
    if (!isFinite(n)) return 'attr-none';
    return n >= 75 ? 'attr-high' : n >= 60 ? 'attr-mid' : 'attr-low';
  }
  function attrNum(v, suffix) {
    if (v == null || v === '' || v === '??' || v === '—')
      return '<b class="attr-num attr-none">' + esc(v == null ? '—' : v) + '</b>';
    return '<b class="attr-num ' + attrClass(v) + '">' + esc(v) +
      (suffix || '') + '</b>';
  }
  function attrLegendHtml() {
    return '<p class="attr-legend" aria-label="Legenda warna atribut">' +
      '<span><b class="attr-num attr-high">75+</b> tinggi</span>' +
      '<span><b class="attr-num attr-mid">60–74</b> sedang</span>' +
      '<span><b class="attr-num attr-low">&lt;60</b> rendah</span></p>';
  }
  function ratingBadge(r) {
    return '<span class="badge rating-badge ' + attrClass(r) + '">' +
      esc(r) + '</span>';
  }
  // V3.2 gap: teks gabungan tanpa spasi (mis. "BosNormal" dari nama
  // manajer + label mode/kesulitan) dipisah saat ditampilkan.
  function displayName(name) {
    return String(name == null ? '' : name)
      .replace(/\b(Bos)(Normal|Sandbox|Story|Mudah|Sulit)\b/g, '$1 $2')
      .replace(/([a-z])(Normal|Sandbox|Story)$/g, '$1 $2');
  }
  function fixSpacing(text) {
    return String(text == null ? '' : text)
      .replace(/\b(Bos)(Normal|Sandbox|Story|Mudah|Sulit)\b/g, '$1 $2');
  }
  function notForSaleHtml(p) {
    if (!p || !p.notForSale) return '';
    return '<p class="not-for-sale-note">' + ic('ban', 16) +
      ' <b>Tidak dijual.</b>' +
      (p.notForSaleReason ? ' ' + esc(p.notForSaleReason) : '') + '</p>';
  }
  // Atribut pemain berwarna + legenda (modal sendiri & eksternal).
  function attributesHtml(p) {
    if (!p || !p.attributes || !Object.keys(p.attributes).length) return '';
    return '<details class="card mt attr-details" open><summary><b>Atribut pemain</b></summary>' +
      attrLegendHtml() +
      Object.keys(MG.PLAYER_ATTRIBUTE_GROUPS || {}).map(function (group) {
        return '<h4 class="attr-group-title">' + esc(group) + '</h4>' +
          '<div class="grid grid2 attr-grid">' +
          MG.PLAYER_ATTRIBUTE_GROUPS[group].map(function (key) {
            var value = p.attributes[key] != null ? p.attributes[key] : '—';
            return '<div class="attr-row"><span class="grow">' +
              esc(MG.attrLabel ? MG.attrLabel(key) : key) + '</span>' +
              attrNum(value) + '</div>';
          }).join('') + '</div>';
      }).join('') + '</details>';
  }
  // V3.2 grafik SVG riwayat nilai/rating/gaji dari player.history
  // {label,value,rating,wage}; fallback titik sekarang + titik awal
  // perkiraan yang dilabeli jujur sebagai perkiraan.
  function historySeries(p, key) {
    var hist = Array.isArray(p.history) ? p.history : [];
    var pts = hist.filter(function (h) {
      return h && h[key] != null && isFinite(Number(h[key]));
    }).map(function (h) {
      return { label: h.season != null ? 'M' + h.season + '·P' + ((h.md || 0) + 1) : String(h.label || ''), value: Number(h[key]) };
    });
    var current = key === 'value' ? p.value : key === 'rating' ? p.rating : p.wage;
    if (current != null && isFinite(Number(current))) {
      current = Number(current);
      if (!pts.length || pts[pts.length - 1].value !== current)
        pts.push({ label: 'Sekarang', value: current });
    }
    if (pts.length === 1) {
      var prior = pts[0].value;
      if (key === 'value' && p.valueTrendPct)
        prior = Math.round(prior / (1 + p.valueTrendPct / 100));
      pts.unshift({ label: 'Awal (perkiraan)', value: prior, derived: true });
    }
    return pts;
  }
  function historyChartHtml(p, key, title, fmt) {
    var pts = historySeries(p, key);
    if (pts.length < 2) return '';
    var W = 320, H = 132, L = 52, R = 10, T = 12, B = 26;
    var vals = pts.map(function (x) { return x.value; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    if (min === max) { min -= Math.abs(min) * 0.05 || 1; max += Math.abs(max) * 0.05 || 1; }
    var pad = (max - min) * 0.12; min -= pad; max += pad;
    function X(i) { return L + (W - L - R) * (pts.length === 1 ? 0.5 : i / (pts.length - 1)); }
    function Y(v) { return T + (H - T - B) * (1 - (v - min) / (max - min)); }
    var line = pts.map(function (x, i) {
      return X(i).toFixed(1) + ',' + Y(x.value).toFixed(1);
    }).join(' ');
    var derived = pts.some(function (x) { return x.derived; });
    return '<figure class="history-chart"><figcaption><b>' + esc(title) +
      '</b> <span class="muted">' + fmt(pts[pts.length - 1].value) + '</span>' +
      (derived ? ' <span class="badge gold">awal perkiraan</span>' : '') +
      '</figcaption><svg viewBox="0 0 ' + W + ' ' + H +
      '" role="img" aria-label="Grafik ' + esc(title) + ' dari ' +
      esc(pts[0].label) + ' sampai ' + esc(pts[pts.length - 1].label) + '">' +
      '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) +
      '" class="chart-axis"/><line x1="' + L + '" y1="' + (H - B) +
      '" x2="' + (W - R) + '" y2="' + (H - B) + '" class="chart-axis"/>' +
      '<text x="' + (L - 6) + '" y="' + (Y(max - pad) + 4) +
      '" text-anchor="end" class="chart-label">' + esc(fmt(max - pad)) + '</text>' +
      '<text x="' + (L - 6) + '" y="' + (Y(min + pad) + 4) +
      '" text-anchor="end" class="chart-label">' + esc(fmt(min + pad)) + '</text>' +
      '<polyline points="' + line + '" class="chart-line"/>' +
      pts.map(function (x, i) {
        return '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(x.value).toFixed(1) +
          '" r="3.5" class="chart-dot"><title>' + esc(x.label) + ': ' +
          esc(fmt(x.value)) + '</title></circle>';
      }).join('') +
      '<text x="' + L + '" y="' + (H - 8) + '" class="chart-label">' +
      esc(pts[0].label) + '</text>' +
      '<text x="' + (W - R) + '" y="' + (H - 8) +
      '" text-anchor="end" class="chart-label">' +
      esc(pts[pts.length - 1].label) + '</text></svg></figure>';
  }
  function playerChartsHtml(p) {
    if (!p) return '';
    var html = historyChartHtml(p, 'value', 'Nilai Pasar', function (v) {
        return MG.fmtRp(Math.round(v)); }) +
      historyChartHtml(p, 'rating', 'Rating', function (v) {
        return String(Math.round(v)); }) +
      historyChartHtml(p, 'wage', 'Gaji / bulan', function (v) {
        return MG.fmtRp(Math.round(v)); });
    return html ? '<div class="history-charts mt">' + html + '</div>' : '';
  }
  // V3.2 baris pemain ringkas seperti Skuat (nomor/logo, nama, atribut
  // ringkas, rating) untuk akademi/klub lain/scouting/marketplace/
  // shortlist/global. Ketuk baris = modal detail.
  function compactPlayerRow(p, opts) {
    opts = opts || {};
    var clubId = opts.clubId || state.userClubId;
    var own = clubId === state.userClubId && !opts.external;
    var key = clubId + '|' + (p.id || '') + '|' + (p.name || '');
    if (!own) extPlayerCache[key] = { player: p, clubId: clubId,
      clubName: opts.clubName || null, shownRating: opts.shownRating,
      pot: opts.pot, preview: !!opts.preview };
    var shown = opts.shownRating != null ? opts.shownRating : p.rating;
    var pot = opts.pot != null ? opts.pot : p.potential;
    var initials = String(p.name || '?').trim().split(/\s+/)
      .slice(0, 2).map(function (w) { return w.charAt(0); }).join('')
      .toUpperCase() || '?';
    var left = opts.academyAvatar
      ? '<span class="academy-avatar" aria-hidden="true">' +
        esc(initials) + '</span>'
      : (!own && clubId !== 'free')
      ? badge(clubId, 40)
      : '<span class="skuat-no compact-no" aria-hidden="true">' +
        esc(p.number || initials) + '</span>';
    var line2 = [esc(p.pos || '-'),
      (p.age != null ? esc(p.age) + ' th' : null),
      // V3.13: potensi belum ter-scout tidak ditampilkan sebagai
      // '??' berulang di tiap baris; cukup hilang sampai terungkap.
      (pot != null && pot !== '' && pot !== '??'
        ? 'Pot ' + attrNum(pot) : null),
      (opts.clubName ? esc(opts.clubName)
        : clubId === 'free' ? 'Bebas transfer' : null),
      (p.value != null ? MG.fmtRp(p.value) : null),
      (p.contract != null ? 'Kontrak ' + esc(p.contract) + ' musim' : null)
    ].filter(Boolean).join(' · ');
    return '<div class="skuat-row compact-player-row">' + left +
      '<button type="button" class="skuat-main skuat-detail" data-act="' +
      (own ? 'player' : 'ext-player') + '" data-id="' + esc(p.id || '') +
      '" data-club="' + esc(clubId) + '" data-name="' + esc(p.name || '') +
      '" aria-label="Detail ' + esc(p.name || 'pemain') + '">' +
      '<span class="player-line1"><b class="player-name">' + esc(p.name) +
      '</b>' + saleBadges(p, { preview: !!opts.preview }) + '</span>' +
      '<span class="skuat-attrs">' + line2 + '</span>' +
      (opts.extraLine ? '<span class="skuat-attrs">' + opts.extraLine +
        '</span>' : '') +
      // V3.13: rating belum ter-scout ('??') badge-nya hilang,
      // bukan '??' di tiap baris; rentang fog tetap tampil.
      '</button>' + (shown == null || shown === '??'
        ? '' : ratingBadge(shown)) + '</div>';
  }
  function externalPlayerModal(entry) {
    var p = entry.player, clubId = entry.clubId;
    var attrs = ' data-club="' + esc(clubId) + '" data-id="' + esc(p.id || '') +
      '" data-name="' + esc(p.name || '') + '"';
    var shown = entry.shownRating != null ? entry.shownRating : p.rating;
    var html = '<div class="bp-detail-hero"><p><b class="player-name">' + esc(p.name) + '</b>' +
      saleBadges(p, { preview: entry.preview }) + '</p></div>' +
      notForSaleHtml(p) +
      playerFactsHtml(p, { rating: shown === '??' ? null : shown,
        pot: entry.pot === '??' ? null : entry.pot, clubId: clubId,
        clubName: entry.clubName }) +
      '<div class="mt">' + kpi([
        ['Rating', shown === '??' ? 'Belum di-scout' : attrNum(shown),
          // pot null eksplisit = belum terungkap; undefined
          // (shortlist/global) = potensi pemain memang diketahui.
          entry.pot === null || entry.pot === '??'
            ? 'Potensial belum terungkap'
            : 'Potensial ' + (entry.pot != null ? entry.pot : p.potential)],
        ['Statistik', (p.apps || 0) + ' main', (p.goals || 0) + ' gol • ' +
          (p.assists || 0) + ' assist • ' + (p.minutes || 0) + ' menit'],
        ['Nilai Pasar', p.value != null ? MG.fmtRp(p.value) : '-',
          p.releaseClause ? 'Klausul lepas ' + MG.fmtRp(p.releaseClause) : ''],
        ['Gaji', p.wage != null ? MG.fmtRp(p.wage) + '/bln' : '-',
          'Kontrak ' + (p.contract != null ? p.contract + ' musim' : '-')]
      ]) + '</div>' + playerChartsHtml(p) + attributesHtml(p) +
      '<div class="grid grid3 mt player-modal-actions">' +
      '<button class="btn" data-act="browse-buy"' + attrs +
      (p.notForSale ? ' disabled aria-disabled="true" title="' +
        esc(p.notForSaleReason || 'Tidak dijual') + '"' : '') + '>' +
      ic('tag', 16) + ' ' + (clubId === 'free' ? 'Rekrut' : 'Bid') + '</button>' +
      (clubId !== 'free'
        ? '<button class="btn secondary" data-act="browse-loan"' + attrs +
          (p.notForSale ? ' disabled aria-disabled="true"' : '') + '>' +
          ic('transfer', 16) + ' Pinjam</button>' : '') +
      '<button class="btn secondary" data-act="browse-shortlist"' + attrs + '>' +
      ic('target', 16) + ' Shortlist</button></div>' +
      (p.notForSale ? '<p class="small muted mt">Bid dan pinjaman dinonaktifkan: ' +
        esc(p.notForSaleReason || 'klubnya tidak menjual pemain ini.') + '</p>' : '');
    modal = { kind: 'player', title: 'Detail Pemain', html: html };
  }
  function nextFixture() { return state.fixtures[state.matchdayIndex] || null; }
  function userMatchIn(md) {
    if (!md) return null;
    return md.matches.find(function (m) { return m.homeId === state.userClubId || m.awayId === state.userClubId; }) || null;
  }
  function leagueTable() {
    return MG.computeTable(state.leagueIds, state.results.filter(function (r) { return r.type === 'liga'; }), state.leagueId);
  }
  function userPos() {
    var t = leagueTable();
    var i = t.findIndex(function (x) { return x.id === state.userClubId; });
    return i >= 0 && t[i].p > 0 ? i + 1 : 'Belum main';
  }

  // ---- V3.0 Identitas Pelatih UI ----
  function identityFlagHtml(identity, size) {
    var iso = identity && identity.nationalityIso2;
    if (iso && MG.COUNTRIES.some(function (c) { return c.id === iso; }))
      return MG.flagImg(iso, size || 32);
    var code = iso || 'ID';
    var regional = code.split('').map(function (ch) {
      return String.fromCodePoint(127397 + ch.charCodeAt(0));
    }).join('');
    return '<span class="identity-flag" role="img" aria-label="Bendera ' +
      esc(identity ? identity.nationalityName : '') + '">' + regional + '</span>';
  }
  function avatarHtml(identity, size) {
    return '<span class="coach-avatar" style="width:' + (size || 72) +
      'px;height:' + (size || 72) + 'px">' +
      MG.avatarSVG(identity, size || 72) + '</span>';
  }
  function identityEditorHtml(identity, context) {
    identity = MG.defaultManagerIdentity(state || { userClubId:draft.clubId,
      season:2026 }, identity);
    var a = identity.avatar;
    function optionRow(kind, label) {
      return '<div class="identity-field"><span>' + label + '</span>' +
        '<div class="identity-options">' + MG.AVATAR_OPTIONS[kind].map(function (o) {
          var swatch = (kind === 'skin' || kind === 'color')
            ? '<i class="identity-swatch" style="background:' + o[0] + '"></i>' : '';
          return '<button type="button" class="btn secondary identity-option' +
            (a[kind] === o[0] ? ' active-outline' : '') +
            '" data-act="identity-avatar" data-id="' + context + ':' + kind +
            ':' + o[0] + '" aria-pressed="' + (a[kind] === o[0]) + '">' +
            swatch + esc(o[1]) + '</button>';
        }).join('') + '</div></div>';
    }
    var nations = MG.fifaCountryOptions();
    return '<div class="identity-editor"><div class="identity-preview">' +
      avatarHtml(identity, 112) + '<div class="grow"><b>' +
      esc(displayName(state ? state.manager : (draft.manager || 'Nama Pelatih'))) + '</b>' +
      '<div class="small muted">' + identityFlagHtml(identity, 28) + ' ' +
      esc(identity.nationalityName) + ' • ' +
      esc(MG.licenseTier(identity.licenseTier).label) + '</div>' +
      '<div class="small muted">Preview langsung. Tersimpan di save.</div></div></div>' +
      '<div class="identity-field"><span>Preset Avatar</span><div class="identity-presets">' +
      MG.AVATAR_PRESETS.map(function (p) {
        return '<button type="button" class="identity-preset' +
          (a.preset === p.id ? ' selected' : '') +
          '" data-act="identity-preset" data-id="' + context + ':' + p.id +
          '" aria-pressed="' + (a.preset === p.id) + '">' +
          MG.avatarSVG({ avatar:p }, 56) + '<span>' + esc(p.label) +
          '</span></button>';
      }).join('') + '</div></div>' +
      '<details class="identity-customise"' + (context === 'state' ? ' open' : '') + '><summary>Sesuaikan Avatar</summary>' +
      optionRow('face', 'Wajah') + optionRow('hair', 'Rambut') +
      optionRow('skin', 'Kulit') + optionRow('outfit', 'Pakaian') +
      optionRow('color', 'Warna') + optionRow('accessory', 'Aksesori') + '</details>' +
      '<div class="identity-nation-age"><div><label>Kewarganegaraan</label><select id="identity-nationality-' + context +
      '" class="identity-select" data-identity-context="' + context + '">' +
      nations.map(function (n) {
        return '<option value="' + n.code + '"' +
          (identity.nationalityCode === n.code ? ' selected' : '') + '>' +
          esc(n.name) + ' (' + n.code + ')</option>';
      }).join('') + '</select></div><div><label>Umur</label><select id="identity-age-' + context +
      '" class="identity-age-select" data-identity-context="' + context + '">' +
      Array.from({ length:55 }, function (_, i) { return 21 + i; })
        .map(function (age) {
          return '<option value="' + age + '"' +
            (identity.age === age ? ' selected' : '') + '>' + age +
            ' tahun</option>';
        }).join('') + '</select></div></div>' +
      '<label>Tier Lisensi</label><div class="identity-licenses">' +
      MG.LICENSE_TIERS.map(function (lic) {
        var capIdx = MG.LICENSE_TIERS.findIndex(function (x) {
          return x.id === MG.startLicenseCap(draft.gameMode);
        });
        var licIdx = MG.LICENSE_TIERS.indexOf(lic);
        var startLocked = context === 'draft' && licIdx > capIdx;
        var locked = (context === 'state' && lic.id !== identity.licenseTier) ||
          startLocked;
        return '<button type="button" class="btn secondary identity-license' +
          (identity.licenseTier === lic.id ? ' active-outline' : '') +
          '" data-act="identity-license" data-id="' + context + ':' + lic.id +
          '" aria-pressed="' + (identity.licenseTier === lic.id) + '"' +
          (locked ? ' disabled title="' +
            'Lisensi ini diraih lewat kursus/prestasi, tidak bisa dipilih di awal' + '"' : '') +
          '><b>' + esc(lic.label) + (startLocked ? ' 🔒' : '') + '</b><span>Rating ' +
          lic.startRating + ' • maks kekuatan ' + lic.maxStrength +
          ' • tier ' + lic.minDivision + ' ke bawah' +
          (startLocked ? ' • lewat kursus/prestasi' : '') +
          '</span></button>';
      }).join('') + '</div>' +
      (context === 'draft' && draft.gameMode === 'normal'
        ? '<p class="small muted">Normal mulai maks <b>Lisensi B</b> ' +
          '(cukup untuk divisi teratas). Lisensi A/Pro diraih lewat ' +
          'kursus berbayar atau prestasi karier.</p>' : '') +
      (context === 'draft' && draft.gameMode === 'sandbox'
        ? '<p class="small muted">Sandbox bebas memilih lisensi apa pun.</p>' : '') +
      (context === 'draft' && draft.gameMode === 'story'
        ? '<p class="small muted">Story berangkat dari <b>Lisensi D (Grassroots)</b> ' +
          'di negara kewarganegaraanmu. Lisensi naik sendiri dari trofi, ' +
          'promosi, rating, kemenangan, dan musim selesai — atau lebih ' +
          'cepat lewat kursus berbayar.</p>' : '') +
      '</div>';
  }
  function coachCardHtml() {
    var d = MG.coachCardData(state);
    var identity = state.managerIdentity;
    function field(label, value) {
      return '<div class="idcard-field"><span>' + label + '</span><b>' +
        value + '</b></div>';
    }
    return '<div class="coach-card idcard" id="coach-card" style="--club:' +
      esc(d.clubColor) + ';--club2:' + esc(d.clubColor2) + '">' +
      '<div class="idcard-head"><span>MANAJER GARUDA</span>' +
      '<span>KARTU PELATIH</span></div>' +
      '<div class="idcard-number"><span>NO. ID PELATIH</span><b>' +
      esc(d.idNumber) + '</b></div>' +
      '<div class="idcard-body">' +
      '<div class="idcard-photo">' + avatarHtml(identity, 104) +
      '<span>' + esc(d.license.short) + '</span></div>' +
      '<div class="idcard-fields">' +
      field('Nama', esc(d.name)) +
      field('Umur', d.age + ' tahun') +
      field('Kewarganegaraan', identityFlagHtml(identity, 22) + ' ' +
        esc(d.nationalityName) + ' (' + esc(d.nationalityCode) + ')') +
      field('Lisensi', esc(d.license.label)) +
      field('Klub', badge(d.clubId, 22) + ' ' + esc(d.clubName)) +
      field('Rating / Pamor', d.rating + ' / ' + d.fame) +
      '</div></div>' +
      '<div class="idcard-achieve"><span>Achievement</span><b>' +
      esc(d.achievements.length ? d.achievements.join(' • ')
        : 'Belum ada trofi tercatat') + '</b>' +
      '<span class="idcard-achieve-sub">Trofi ' + d.trophies +
      ' • Menang ' + d.winPct + '% • Kontrak s.d. ' +
      d.contract.untilSeason + ' • ' + MG.fmtRp(d.contract.salary) +
      '/bln</span></div>' +
      '<div class="idcard-sign"><div class="idcard-sign-box">' +
      '<span class="idcard-signature">' + esc(d.name) + '</span>' +
      '<i></i><span>Tanda tangan pelatih</span></div>' +
      '<div class="idcard-seal" aria-hidden="true">MG</div></div>' +
      '</div>' +
      '<div class="draft-actions mt">' +
      '<button class="btn secondary" data-act="coach-card-download">' +
      ic('save', 18) + ' Unduh PNG</button>' +
      '<button class="btn secondary" data-act="coach-card-share">' +
      ic('globe', 18) + ' Share</button></div>';
  }
  function identityCardHtml() {
    var idn = MG.ensureManagerIdentity(state);
    var lic = MG.licenseTier(idn.licenseTier);
    var elig = MG.licenseEligible(state);
    var course = idn.licenseCourse;
    return '<div class="card identity-card"><h2>' + ic('award',20) +
      ' Identitas Pelatih</h2>' + coachCardHtml() +
      '<div class="identity-license-status"><b>' + esc(lic.label) + '</b>' +
      '<span class="small muted">Klub maks kekuatan ' + lic.maxStrength +
      ' • gaji tawaran ×' + lic.salaryMult + '</span>' +
      (course ? '<span class="badge gold">Kursus ' +
        esc(MG.licenseTier(course.target).label) + ': ' + course.weeksLeft +
        ' pekan lagi</span>'
        : elig.next ? '<span class="small muted">Berikutnya ' +
          esc(elig.next.label) + ': ' + esc(elig.reason) + '</span>' : '') +
      (MG.licenseAutoProgress && MG.licenseAutoProgress(state)
        ? '<span class="small muted">' +
          esc(MG.licenseAutoProgress(state).text) + '</span>' : '') +
      '</div>' +
      '<div class="flex mt">' +
      (!course && elig.next ? '<button class="btn secondary" data-act="license-course">' +
        ic('scroll',18) + ' Kursus Lisensi</button>' : '') +
      '<button class="btn secondary" data-act="identity-edit">' +
      ic('settings',18) + ' Ubah Avatar</button></div></div>';
  }
  function storyDramaHtml() {
    if (!state.storyDrama || !state.storyDrama.pending) return '';
    var d = state.storyDrama.pending;
    return '<div class="card story-drama"><h2>' + ic('alert',20) + ' ' +
      esc(d.title) + '</h2><p>' + esc(d.body) + '</p>' +
      '<div class="story-drama-choices">' + d.choices.map(function (c) {
        return '<button class="btn secondary story-choice" data-act="story-drama" data-id="' +
          esc(c.id) + '"><b>' + esc(c.label) + '</b><span>' +
          esc(c.effect) + '</span></button>';
      }).join('') + '</div></div>';
  }
  // V3.0.1 dokumen kontrak: klausul dibaca dulu, setelah setuju
  // inisial nama tertulis beranimasi di atas materai.
  // Tanda tangan kursif beranimasi: goresan menulis inisial + nama,
  // pena bergerak mengikuti, garis flourish ditarik di bawahnya.
  function signatureSvgHtml(name, initials) {
    return '<span class="sign-anim" role="img" aria-label="Tanda tangan ' +
      esc(name) + '"><span class="sign-ink"><span class="sign-initials">' +
      esc(initials) + '</span><span class="sign-name">' + esc(name) +
      '</span></span><span class="sign-pen" aria-hidden="true">' +
      ic('scroll', 18) + '</span><svg class="sign-flourish" ' +
      'viewBox="0 0 220 24" aria-hidden="true"><path d="M4 16 C60 4 140 26 216 8" ' +
      'fill="none" stroke="#14532d" stroke-width="2.5" ' +
      'stroke-linecap="round"/></svg></span>';
  }
  function contractDocHtml(scene, c, idn) {
    var signed = signingKey === scene.key;
    var salary = scene.salary || idn.contract.salary;
    var until = scene.untilSeason || idn.contract.untilSeason;
    var clauses = [
      ['Klub', c.name],
      ['Durasi', 'Sampai musim ' + until],
      ['Gaji pelatih', MG.fmtRp(salary) + '/bulan'],
      ['Lisensi', MG.licenseTier(idn.licenseTier).label],
      ['Target dewan', MG.boardTargetsText ? MG.boardTargetsText(state)
        : 'Sesuai target musim berjalan'],
      ['Evaluasi', 'Kepercayaan dewan dinilai dari hasil, keuangan, ' +
        'dan target; kegagalan beruntun dapat berujung pemecatan ' +
        '(kecuali Sandbox).'],
      ['Kesepakatan', 'Kedua pihak menyetujui pakta kontrak ini ' +
        'di atas materai.']
    ];
    return '<div class="contract-doc' + (signed ? ' signed' : '') + '">' +
      '<div class="contract-doc-head"><b>PAKTA KONTRAK PELATIH</b>' +
      '<span>' + esc(c.name) + ' • Musim ' + state.season + '</span></div>' +
      '<ol class="contract-clauses">' + clauses.map(function (cl) {
        return '<li><b>' + cl[0] + ':</b> ' + esc(cl[1]) + '</li>';
      }).join('') + '</ol>' +
      '<div class="contract-sign-row">' +
      '<div class="contract-sign-box">' +
      (signed
        ? signatureSvgHtml(displayName(state.manager),
            MG.coachInitials(state.manager))
        : '<span class="contract-sign-hint">Baca klausul di atas, ' +
          'lalu setuju untuk menandatangani.</span>') +
      '<i></i><span>' + esc(displayName(state.manager)) + ' — Pelatih</span></div>' +
      '<div class="materai' + (signed ? ' stamped' : '') + '" aria-label="Materai">' +
      '<b>MATERAI</b><span>MANAJER<br>GARUDA</span></div>' +
      '<div class="contract-sign-box"><span class="contract-signature">' +
      esc('Dewan ' + c.name) + '</span><i></i><span>Dewan klub</span></div>' +
      '</div></div>';
  }
  function cutsceneHtml() {
    if (!state || !state.cutsceneQueue || !state.cutsceneQueue.length) return '';
    var scene = state.cutsceneQueue[0];
    var c = club(scene.clubId || state.userClubId) || club(state.userClubId);
    var idn = MG.ensureManagerIdentity(state);
    var crowd = MG.welcomeCrowd(state);
    var people = scene.type === 'welcome'
      ? Array.from({ length:crowd.supporters }, function (_, i) {
          return '<span class="cutscene-person" style="--i:' + i + '"></span>';
        }).join('')
      : '';
    var title = scene.type === 'welcome' ? 'Selamat Datang, ' + state.manager
      : scene.type === 'license' ? 'Naik Lisensi: ' + (scene.licenseLabel || '')
      : scene.renewal ? 'Kontrak Diperpanjang' : 'Tanda Tangan Kontrak';
    var body = scene.type === 'welcome'
      ? crowd.label + ' menyambut di ' + c.name + '. Dewan dan suporter ' +
        'menilai rating ' + Math.round(state.managerProfile.rating) + ', ' +
        MG.licenseTier(idn.licenseTier).label + ', pamor ' +
        MG.managerFame(state) + '.'
      : scene.type === 'license'
        ? 'Federasi menaikkan lisensi ' + state.manager + ' ke ' +
          (scene.licenseLabel || MG.licenseTier(idn.licenseTier).label) +
          ' berkat ' + (scene.reason || 'prestasi karier') +
          '. Klub lebih besar kini terbuka.'
      : signingKey === scene.key
        ? 'Kontrak resmi ditandatangani di atas materai. Karier di ' +
          c.name + ' dimulai, bos!'
        : 'Baca klausul kontrak ' + c.name + ' di bawah. Bila setuju, ' +
          'tanda tangani untuk memulai karier.';
    return '<div class="cutscene-bg" role="dialog" aria-modal="true" aria-label="' +
      esc(title) + '"><section class="cutscene cutscene-' + scene.type +
      '" style="--club:' + esc(c.color || '#14532d') + ';--club2:' +
      esc(c.color2 || '#facc15') + '">' +
      '<div class="cutscene-stage">' + badge(c.id, 72) +
      avatarHtml(idn, 128) + '<div class="cutscene-crowd" aria-hidden="true">' +
      people + '</div></div>' +
      '<p class="news-kicker">' + (scene.type === 'welcome'
        ? 'Penyambutan Dewan & Suporter'
        : scene.type === 'license' ? 'Lisensi Pelatih' : 'Momen Resmi') + '</p>' +
      '<h2>' + esc(title) + '</h2><p>' + esc(body) + '</p>' +
      '<div class="coach-card-badges"><span>' + identityFlagHtml(idn, 24) +
      ' ' + esc(idn.nationalityName) + '</span><span>' +
      esc(MG.licenseTier(idn.licenseTier).label) + '</span><span>Rating ' +
      Math.round(state.managerProfile.rating) + '</span></div>' +
      (scene.type === 'signing' ? contractDocHtml(scene, c, idn) : '') +
      (scene.type === 'signing' && signingKey !== scene.key
        ? '<div class="draft-actions mt">' +
          '<button class="btn secondary" data-act="cutscene-skip">Lewati</button>' +
          '<button class="btn primary" data-act="cutscene-sign">' +
          ic('scroll', 18) + ' Setuju &amp; Tanda Tangan</button></div>'
        : '<div class="draft-actions mt">' +
          '<button class="btn secondary" data-act="cutscene-skip">Lewati</button>' +
          '<button class="btn primary" data-act="cutscene-next">Lanjut</button></div>') +
      '</section></div>';
  }

  // ---------- Layar awal: onboarding Mode -> Negara -> Liga -> Klub ----------
  function draftStepsHtml() {
    var steps = ['Mode', 'Identitas', 'Negara', 'Liga', 'Klub', 'Ringkasan'];
    return '<div class="draft-progress" aria-label="Langkah ' + draft.step +
      ' dari 6 — ' + steps[draft.step - 1] + '">' +
      steps.map(function (s, i) {
        return '<span class="draft-seg' + (i < draft.step ? ' done' : '') +
          (i === draft.step - 1 ? ' current' : '') + '"><i></i><em>' + s +
          '</em></span>';
      }).join('') + '</div>' +
      '<p class="small muted draft-step-label">Langkah ' + draft.step +
      ' dari 6 — ' + steps[draft.step - 1] + '</p>';
  }
  // V3.0.1 splashscreen: judul, versi, tagline, visual garuda/bola
  // prosedural, tombol Mulai/Lanjutkan. Terpisah dari onboarding.
  function splashArtHtml() {
    return '<svg class="splash-art" viewBox="0 0 320 190" role="img" ' +
      'aria-label="Garuda dan bola" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="160" cy="92" r="74" fill="rgba(255,255,255,.14)"/>' +
      '<path d="M160 34c-14 20-38 30-72 30 12 8 18 18 20 32-12-4-24-4-36 2 20 22 48 34 88 34s68-12 88-34c-12-6-24-6-36-2 2-14 8-24 20-32-34 0-58-10-72-30z" fill="#facc15"/>' +
      '<path d="M160 58c10 14 10 34 0 52-10-18-10-38 0-52z" fill="#b45309"/>' +
      '<circle cx="160" cy="140" r="34" fill="#fff"/>' +
      '<path d="M160 122l16 12-6 19h-20l-6-19z" fill="#14532d"/>' +
      '<path d="M160 106v16M190 124l-14 10M176 166l-6-13M144 166l6-13M130 124l14 10" stroke="#14532d" stroke-width="4" fill="none"/>' +
      '</svg>';
  }
  function renderSplash(slots) {
    var saved = slots.filter(function (x) { return !x.empty && !x.corrupted && !x.sacked; });
    var html = '<div class="splash"><header class="splash-head">' +
      '<span class="splash-brand">' + ic('shield', 20) + ' Manajer Garuda</span>' +
      languageToggleHtml() + '</header>' +
      '<main class="splash-main">' + splashArtHtml() +
      '<p class="splash-kicker">Simulasi Manajer Sepak Bola</p>' +
      '<h1 class="splash-title">Manajer<br>Garuda</h1>' +
      '<p class="splash-version">Versi 3.13</p>' +
      '<p class="splash-tagline">Simulasi manajer klub Indonesia, ASEAN, Asia, Eropa &amp; Amerika Selatan.</p>' +
      '<div class="splash-actions">' +
      (saved.length
        ? saved.map(function (x, i) {
            return '<button class="btn ' + (i === 0 ? 'primary' : 'secondary') +
              ' splash-btn" data-act="continue" data-id="' + x.slot + '">' +
              ic('play', 18) + ' Lanjutkan Slot ' + x.slot + ' — ' +
              esc(displayName(x.manager || 'Manajer')) + ' • ' +
              esc(club(x.clubId) ? club(x.clubId).name : x.clubId) +
              '</button>';
          }).join('') +
          '<button class="btn secondary splash-btn" data-act="splash-start">' +
          ic('plus', 18) + ' Karier Baru</button>'
        : '<button class="btn primary splash-btn" data-act="splash-start">' +
          ic('play', 18) + ' Mulai</button>') +
      '</div>' +
      '<p class="splash-foot">Gratis, tanpa akun, tersimpan otomatis di perangkat ini. Bisa dipasang sebagai PWA dan dimainkan offline.</p>' +
      '</main></div>';
    var restore = captureScroll('splash');
    app.className = '';
    app.innerHTML = trHtml(html);
    restore();
  }
  function emptyState(icon, title, body, actionHtml) {
    return '<div class="empty-state">' + ic(icon || 'info', 28) + '<b>' + esc(title) + '</b>' +
      '<p class="small muted">' + esc(body) + '</p>' + (actionHtml || '') + '</div>';
  }
  function draftPickEligibleClub(leagueId) {
    var clubs = MG.clubsInLeague(leagueId).slice()
      .sort(function (a, b) { return b.strength - a.strength; });
    var ok = clubs.filter(function (c) {
      return MG.canManageClub({ gameMode:draft.gameMode,
        managerIdentity:draft.identity }, c).ok;
    });
    return (ok[0] || clubs[0] || {}).id || draft.clubId;
  }
  function draftPickEligibleLeague(countryId) {
    var leagues = MG.leaguesInCountry(countryId);
    for (var i = 0; i < leagues.length; i++) {
      var clubs = MG.clubsInLeague(leagues[i].id);
      if (clubs.some(function (c) {
        return MG.canManageClub({ gameMode:draft.gameMode,
          managerIdentity:draft.identity }, c).ok;
      })) return leagues[i].id;
    }
    return leagues.length ? leagues[0].id : null;
  }
  function renderStart() {
    var slots = listSlots();
    if (!splashDone) { renderSplash(slots); return; }
    var saved = slots.some(function (x) { return !x.empty && !x.sacked; });
    var html = '<div class="wrap onboarding-wrap"><header class="onboarding-head">' +
      '<button type="button" class="btn secondary onboarding-brand" data-act="splash-back" aria-label="Kembali ke layar judul">' +
      ic('shield', 18) + ' Manajer Garuda <span class="onboarding-ver">V3.10</span></button>' +
      languageToggleHtml() + '</header>';
    if (saved && draft.step === 1) {
      html += '<div class="card saved-card"><h2>Karier tersimpan</h2>' + slots.map(function (x) {
        if (x.empty) return '<p class="small muted">Slot ' + x.slot + ' — kosong</p>';
        if (x.corrupted) return '<p class="small bad">Slot ' + x.slot + ' — rusak</p>';
        return '<div class="flex" style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="grow"><b>Slot ' + x.slot + ': ' +
          esc(displayName(x.manager)) + '</b><div class="small muted">' + esc(club(x.clubId) ? club(x.clubId).name : x.clubId) +
          ', musim ' + x.season + (x.sacked ? ' (dipecat)' : '') + '</div></div>' +
          '<button class="btn small" data-act="continue" data-id="' + x.slot + '">Lanjutkan</button>' +
          '<button class="btn secondary small" data-act="delete-save" data-id="' + x.slot + '">Hapus</button></div>';
      }).join('') + '</div>';
    }
    html += '<div class="card"><h2>Buat Karier Baru</h2>' + draftStepsHtml();
    if (draft.step === 1) {
      html += '<label>Nama manajer</label><input id="in-manager" placeholder="mis. Bos Sarah" value="' + esc(draft.manager) + '">' +
        '<label>Mode karier</label><div class="grid mode-list">' +
        Object.keys(MG.GAME_MODES).map(function (k) {
          var m = MG.GAME_MODES[k];
          return '<button class="clubpick modepick' + (draft.gameMode === k ? ' selected' : '') + '" data-act="pick-mode" data-id="' + k + '" aria-pressed="' + (draft.gameMode === k) + '" title="' + esc(m.desc) + '">' +
            '<span class="modepick-title">' + esc(m.label) + '</span><span class="modepick-desc">' + esc(m.short || m.desc) + '</span></button>';
        }).join('') + '</div>' +
        '<div class="draft-row2"><div><label>Tingkat kesulitan</label><select id="in-diff">' +
        Object.keys(MG.DIFFICULTY).map(function (k) { return '<option value="' + k + '"' + (draft.difficulty === k ? ' selected' : '') + '>' + MG.DIFFICULTY[k].label + '</option>'; }).join('') +
        '</select></div><details class="info-details draft-advanced"><summary>Opsi lanjutan</summary>' +
        '<label>Kode dunia</label><input id="in-seed" placeholder="mis. garuda-2026" value="' + esc(draft.seed) + '">' +
        '<label>Simpan ke slot</label><select id="in-slot">' +
        [1, 2, 3].map(function (n) { return '<option value="' + n + '"' + (draft.slot === n ? ' selected' : '') + '>' + esc(slotOptionLabel(n)) + '</option>'; }).join('') +
        '</select></details></div><div class="draft-actions mt"><button class="btn primary" data-act="draft-next">Lanjut</button></div>';
    } else if (draft.step === 2) {
      if (draft.gameMode === 'story') draft.identity.licenseTier = 'grassroots';
      var draftIdentity = MG.defaultManagerIdentity(
        { userClubId:draft.clubId, season:2026 }, draft.identity);
      draft.identity = draftIdentity;
      var storyCountry = MG.catalogCountryForNationality(
        draftIdentity.nationalityCode);
      html += '<h3>Identitas Pelatih</h3>' +
        identityEditorHtml(draftIdentity, 'draft') +
        (draft.gameMode === 'story' && !storyCountry
          ? '<p class="small bad mt">Story mulai di negara kewarganegaraan. ' +
            'Negara ini belum punya liga playable di katalog; pilih negara ' +
            'katalog untuk Story, atau mode lain bebas 211 negara FIFA.</p>'
          : '') +
        '<div class="draft-actions mt"><button class="btn secondary" data-act="draft-back" aria-label="Kembali ke mode">Kembali</button>' +
        '<button class="btn primary" data-act="draft-next">Pilih Klub</button></div>';
    } else if (draft.step === 3) {
      if (draft.gameMode === 'story') {
        var lockedCountry = MG.catalogCountryForNationality(
          draft.identity.nationalityCode);
        if (lockedCountry) draft.countryId = lockedCountry;
        html += '<p class="small muted">Story Mode: negara awal terkunci ' +
          'ke kewarganegaraanmu.</p>';
      }
      ['ASEAN', 'Asia', 'Eropa', 'Amerika Selatan'].forEach(function (region) {
        html += '<h3 class="draft-region">' + region + '</h3><div class="clubgrid country-grid">' +
          MG.COUNTRIES.filter(function (c) { return c.region === region; }).map(function (c) {
            var leagues = MG.leaguesInCountry(c.id);
            var clubCount = leagues.reduce(function (n, l) { return n + MG.clubsInLeague(l.id).length; }, 0);
            var locked = draft.gameMode === 'story' && draft.countryId !== c.id;
            return '<button class="clubpick' + (draft.countryId === c.id ? ' selected' : '') + '" data-act="pick-country" data-id="' + c.id + '"' +
              (locked ? ' disabled aria-disabled="true"' : '') + '>' +
              MG.flagImg(c.id, 30) + '<span class="pick-name">' + esc(c.name) + '</span>' +
              '<span class="pick-meta">' + leagues.length + ' liga • ' + clubCount + ' klub' +
              (locked ? ' • Terkunci' : '') + '</span></button>';
          }).join('') + '</div>';
      });
      html += '<div class="draft-actions mt"><button class="btn secondary" data-act="draft-back" aria-label="Kembali ke identitas">Kembali</button></div>';
    } else if (draft.step === 4) {
      var country = MG.countryById(draft.countryId);
      html += '<h3 class="flex">' + MG.flagImg(draft.countryId, 40) + ' Liga di ' + esc(country ? country.name : draft.countryId) + '</h3><div class="grid">' +
        MG.leaguesInCountry(draft.countryId).map(function (l) {
          var clubs = MG.clubsInLeague(l.id);
          var top = clubs.slice().sort(function (a, b) { return b.strength - a.strength; })[0];
          var anyOk = clubs.some(function (c) { return MG.canManageClub({ gameMode:draft.gameMode, managerIdentity:draft.identity }, c).ok; });
          return '<button class="clubpick leaguepick' + (draft.leagueId === l.id ? ' selected' : '') + '" data-act="pick-league" data-id="' + l.id + '">' +
            '<div class="flex">' + (top ? badge(top.id, 32) : '') + '<div class="grow"><div style="font-weight:800">' + esc(l.name) + '</div>' +
            '<div class="small muted pick-meta">Tier ' + l.tier + ' • ' + clubs.length + ' klub • koef ' + l.coef.toFixed(2) +
            (l.pyramid ? ' • promosi/degradasi' : ' • kualifikasi kontinental') +
            (anyOk ? '' : ' • <b>lisensi kurang untuk semua klub</b>') + '</div></div></div></button>';
        }).join('') + '</div>' +
        '<div class="draft-actions mt"><button class="btn secondary" data-act="draft-back" aria-label="Kembali ke negara">Kembali</button></div>';
    } else if (draft.step === 5) {
      var selGate = MG.canManageClub({ gameMode:draft.gameMode,
        managerIdentity:draft.identity }, club(draft.clubId));
      if (!selGate.ok) draft.clubId = draftPickEligibleClub(draft.leagueId);
      var league = MG.leagueById(draft.leagueId);
      var clubs = MG.clubsInLeague(draft.leagueId)
        .filter(function (c) { return !draft.clubQ || c.name.toLowerCase().indexOf(draft.clubQ.toLowerCase()) >= 0 || (c.city || '').toLowerCase().indexOf(draft.clubQ.toLowerCase()) >= 0; })
        .sort(function (a, b) { return b.strength - a.strength; });
      html += '<h3 class="flex">' + (league ? MG.flagImg(league.country, 40) : '') + ' Pilih Klub — ' + esc(league ? league.name : '') + '</h3>' +
        '<div class="flex"><input id="in-clubq" class="grow" placeholder="Cari klub / kota..." value="' + esc(draft.clubQ) + '">' +
        '<button class="btn secondary club-search-btn" data-act="club-search" aria-label="Cari klub">' + ic('search', 18) + '</button></div>' +
        '' +
        '<div class="clubgrid club-grid-compact mt">' + clubs.map(function (c) {
          var gate = MG.canManageClub({ gameMode:draft.gameMode,
            managerIdentity:draft.identity }, c);
          return '<button class="clubpick' + (draft.clubId === c.id ? ' selected' : '') + '" data-act="pick-club" data-id="' + c.id + '"' +
            (gate.ok ? '' : ' disabled aria-disabled="true" title="' + esc(gate.reason) + '"') + '>' +
            badge(c.id, 28) + '<span class="pick-name">' + esc(c.name) + '</span>' +
            '<span class="pick-meta">Kekuatan <b>' + c.strength + '</b>' +
            (gate.ok ? '' : ' • <b>Lisensi kurang</b> (butuh maks ' +
              MG.licenseTier(draft.identity.licenseTier).maxStrength +
              '/tier ' + MG.licenseTier(draft.identity.licenseTier).minDivision +
              ' ke bawah)') + '</span></button>';
        }).join('') + '</div>' +
        (clubs.length ? '<p class="small muted mt">Klub terpilih: <b>' + esc(club(draft.clubId) ? club(draft.clubId).name : '-') + '</b>. Lanjut ke ringkasan sebelum mulai.</p>'
          : emptyState('search', 'Tidak ada klub cocok', 'Coba kata kunci klub/kota lain, atau kosongkan pencarian.')) +
        '<div class="draft-actions mt"><button class="btn secondary" data-act="draft-back" aria-label="Kembali ke liga">Kembali</button>' +
        '<button class="btn primary" data-act="draft-next">Ringkasan</button></div>';
    } else {
      var sc = club(draft.clubId), sl = MG.leagueById(draft.leagueId), sco = MG.countryById(draft.countryId);
      html += '<h3>Ringkasan Karier</h3>' +
        (sc ? '<div class="summary-hero">' + badge(sc.id, 72) + '<div class="grow"><b class="summary-club">' + esc(sc.name) + '</b>' +
          '<div class="small muted">' + MG.flagImg(draft.countryId, 24) + ' ' + esc(sco ? sco.name : '') + ' • ' +
          esc(sl ? sl.name : '') + (sc.group ? ' • ' + esc(MG.liga4GroupName ? MG.liga4GroupName(sc.group) : sc.group) : '') +
          '<br>' + esc(sc.stadium) + ' • kapasitas ' + MG.fmtNum(sc.cap) + ' • kekuatan ' + sc.strength +
          '<br>' + esc(MG.dataStatusLabel(sc)) + '</div></div></div>' : '') +
        '<div class="identity-summary mt">' +
        avatarHtml(draft.identity, 72) + '<div class="grow"><b>' +
        esc(draft.manager || '-') + '</b><div class="small muted">' +
        identityFlagHtml(draft.identity, 26) + ' ' +
        esc(draft.identity.nationalityName) + ' • ' +
        esc(MG.licenseTier(draft.identity.licenseTier).label) +
        ' • rating awal ' +
        MG.licenseTier(draft.identity.licenseTier).startRating +
        '</div></div></div>' +
        '<div class="mt">' + kpi([
          ['Mode', MG.GAME_MODES[draft.gameMode].label, MG.GAME_MODES[draft.gameMode].short || ''],
          ['Manajer', draft.manager || '-', 'Kesulitan ' + MG.DIFFICULTY[draft.difficulty].label],
          ['Target Awal', sc && sc.tier >= 4 ? '2 besar grup' : sc && sc.tier > 1 ? 'Zona promosi' : 'Papan atas', 'Target resmi ditetapkan dewan'],
          ['Slot Save', 'Slot ' + draft.slot, slotSummaryText(draft.slot) +
            (draft.seed ? ' • Seed ' + draft.seed : ' • Seed acak')]
        ]) + '</div>' +
        '' +
        '<div class="draft-actions mt"><button class="btn secondary" data-act="draft-back" aria-label="Kembali ke klub">Kembali</button>' +
        '<button class="btn primary" data-act="start-career" aria-label="Mulai karier di ' + esc(sc ? sc.name : 'klub terpilih') + '">' + ic('play', 18) + ' Mulai Karier</button></div>';
    }
    html += '</div>';
    if (draft.step === 1) html += '<details class="card import-details"><summary>Impor Save</summary><p class="small muted mb">File ekspor JSON ke slot aktif (' + activeSlot + '), migrasi otomatis.</p>' +
      '<label class="btn secondary" style="cursor:pointer">Impor Save<input type="file" accept="application/json,.json" class="import-file" hidden></label></details>';
    html += '<p class="small muted" style="text-align:center">Gratis, tanpa akun, tersimpan otomatis di perangkat ini. Bisa dipasang sebagai PWA dan dimainkan offline.</p></div>';
    var restore = captureScroll('draft:' + draft.step);
    app.className = '';
    app.innerHTML = trHtml(html);
    restore();
  }

  // ---------- Kerangka utama ----------
  // V3.13: Transfer/Scouting/Marketplace gabung jadi satu tujuan
  // Cari Pemain (19 tujuan layar, dari 21). Menu Lainnya mobile =
  // 16 tujuan di bawah + Cari global + Tutorial = 18 aksi, tergrup
  // Klub/Pemain/Kompetisi/Karier/Sistem tanpa dobel. NAV_GROUPS
  // sumber tunggal untuk nav desktop & sheet Lainnya (sheet
  // membuang 3 item primary yang sudah ada di nav bawah).
  var NAV = [
    ['beranda', 'home', 'Beranda'], ['skuat', 'users', 'Skuat'], ['akademi', 'sprout', 'Akademi'], ['taktik', 'tactics', 'Taktik'],
    ['staff', 'briefcase', 'Staff'], ['caripemain', 'search', 'Cari Pemain'],
    ['keuangan', 'wallet', 'Keuangan'],
    ['kompetisi', 'trophy', 'Kompetisi'], ['jadwal', 'calendar', 'Jadwal'], ['fasilitas', 'building', 'Fasilitas'],
    ['berita', 'news', 'Berita'], ['timnas', 'flag', 'Timnas'], ['karier', 'career', 'Karier'],
    ['keupribadi', 'wallet', 'Keuangan Pribadi'], ['tokoaset', 'tag', 'Toko Aset'], ['saham', 'chart', 'Saham'],
    ['dewan', 'target', 'Target Dewan'], ['editor', 'settings', 'Editor'],
    ['pengaturan', 'settings', 'Pengaturan']
  ];
  var NAV_PRIMARY = ['beranda', 'skuat', 'taktik']; // blueprint: mobile 4 item (+Lainnya)
  var NAV_GROUPS = [
    ['Klub', ['beranda', 'keuangan', 'fasilitas', 'staff']],
    ['Pemain', ['skuat', 'taktik', 'caripemain', 'akademi']],
    ['Kompetisi', ['kompetisi', 'jadwal', 'timnas', 'berita']],
    ['Karier', ['dewan', 'karier', 'keupribadi', 'tokoaset', 'saham']],
    ['Sistem', ['editor', 'pengaturan']]
  ];
  // V3.13: tautan lama (berita/tutorial/perhatian/save lama) ke
  // Transfer/Scouting/Marketplace mendarat di Cari Pemain tab yang
  // sesuai; 'caripemain:<tab>' untuk tautan internal bertab spesifik.
  var CARI_TABS = ['jelajah', 'prospek', 'pasar', 'utama', 'shortlist'];
  function resolveScreen(id) {
    var legacy = { transfer: 'jelajah', scouting: 'prospek',
      marketplace: 'pasar' };
    if (legacy[id]) { transferTab = legacy[id]; return 'caripemain'; }
    if (typeof id === 'string' && id.indexOf('caripemain:') === 0) {
      var tab = id.slice('caripemain:'.length);
      if (CARI_TABS.indexOf(tab) >= 0) transferTab = tab;
      return 'caripemain';
    }
    return id;
  }
  function navButton(n) {
    var unread = n[0] === 'berita' && MG.newsUnreadCount ? MG.newsUnreadCount(state) : 0;
    return '<button data-act="nav" data-id="' + n[0] + '" class="' + (screen === n[0] ? 'active' : '') +
      '" aria-label="' + n[2] + (unread ? ', ' + unread + ' berita belum dibaca' : '') + '">' +
      '<span class="ico">' + ic(n[1], 22) + '</span><span class="nav-label">' + n[2] + '</span>' +
      (unread ? '<span class="nav-badge" aria-hidden="true">' + Math.min(99, unread) + '</span>' : '') + '</button>';
  }
  function renderShell(content) {
    var c = club(state.userClubId);
    var playLabel = state.sacked ? 'Karier Berakhir' : state.seasonOver ? 'Musim Selesai' : 'Main Laga';
    var byId = {}; NAV.forEach(function (n) { byId[n[0]] = n; });
    var html = '<div class="topbar"><div class="topbar-in">' + badge(c.id, 32) +
      '<button class="header-avatar" data-act="nav" data-id="karier" ' +
      'aria-label="Identitas pelatih ' + esc(displayName(state.manager)) + '" title="' +
      esc(displayName(state.manager)) + '">' +
      avatarHtml(MG.ensureManagerIdentity(state), 34) + '</button>' +
      '<div class="grow clubname">' + esc(c.name) + '</div>' +
      '<button class="btn secondary topbar-search" data-act="global-search-open" ' +
      'aria-label="Cari pemain, klub, negara, kompetisi" title="Cari">' +
      ic('search', 18) + '</button>' +
      '<button class="btn primary playbtn" data-act="play" ' + (state.sacked || screen === 'live' || livePending() ? 'disabled' : '') + '>' + ic('play', 18) + ' ' + playLabel + '</button>' +
      '</div></div>' +
      '<nav class="nav nav-desktop" aria-label="Navigasi utama">' + NAV_GROUPS.map(function (g) {
        return '<span class="nav-group"><span class="nav-group-label">' + g[0] + '</span>' +
          g[1].map(function (id) { return navButton(byId[id]); }).join('') + '</span>';
      }).join('') + '</nav>' +
      '<div class="wrap">' + liveReturnBannerHtml() + content + '</div>' +
      '<nav class="nav nav-mobile" aria-label="Navigasi utama">' +
        NAV_PRIMARY.map(function (id) { return navButton(byId[id]); }).join('') +
        '<button data-act="nav-more" class="' + (NAV_PRIMARY.indexOf(screen) < 0 ? 'active' : '') + '" aria-label="Lainnya">' +
        '<span class="ico">' + ic('settings', 22) + '</span><span class="nav-label">Lainnya</span></button></nav>';
    if (modal) {
      var modalKind = modal.kind || 'dialog';
      html += '<div class="modal-bg bp-sheet-bg bp-sheet-' + modalKind + '" data-act="close-modal-bg"><div class="modal bp-sheet bp-sheet-panel-' + modalKind + '" role="dialog" aria-modal="true" aria-label="' + esc(modal.title) + '">' +
        '<div class="modal-head"><div class="modal-handle"></div>' +
        '<div class="flex modal-head-row"><h2 class="grow modal-title">' + esc(modal.title) + '</h2>' +
        '<button class="btn secondary small modal-close" data-act="close-modal" aria-label="Tutup">' + ic('close', 18) + '<span>Tutup</span></button></div></div>' +
        '<div class="modal-body">' + modal.html + '</div>' +
        (modal.footer ? '<div class="modal-footer">' + modal.footer + '</div>' : '') + '</div></div>';
    }
    html += cutsceneHtml();
    var restore = captureScroll('screen:' + screen);
    app.className = 'has-shell';
    app.innerHTML = trHtml(html);
    restore();
  }
  function moreSheetHtml() {
    // V3.13: Menu Lainnya tergrup Klub/Pemain/Kompetisi/Karier/
    // Sistem dari NAV_GROUPS (tanpa 3 primary nav bawah): 16 tujuan
    // + Cari + Tutorial = 18 aksi, tidak ada yang dobel.
    var byId = {}; NAV.forEach(function (n) { byId[n[0]] = n; });
    return '<div class="sheet-tools">' +
      '<button class="btn secondary" data-act="global-search-open" aria-label="Pencarian global">' + ic('search', 18) +
      ' Cari</button>' +
      '<button class="btn secondary" data-act="tutorial-open" aria-label="Tutorial 1 menit">' + ic('info', 18) +
      ' Tutorial</button></div>' +
      NAV_GROUPS.map(function (g) {
        var items = g[1].filter(function (id) {
          return NAV_PRIMARY.indexOf(id) < 0;
        }).map(function (id) { return byId[id]; }).filter(Boolean);
        if (!items.length) return '';
        return '<section class="sheet-group" aria-label="Menu ' + g[0] +
          '"><h3 class="sheet-group-title">' + g[0] + '</h3>' +
          '<div class="sheet-grid">' + items.map(function (n) {
            return '<button class="sheet-item' +
              (screen === n[0] ? ' active' : '') +
              '" data-act="nav" data-id="' + n[0] + '">' +
              ic(n[1], 24) + '<span>' + n[2] + '</span></button>';
          }).join('') + '</div></section>';
      }).join('') +
      '<p class="small muted mt">Save otomatis slot ' + activeSlot + '. Ekspor/impor ada di Pengaturan.</p>';
  }

  function kpi(items) {
    return '<div class="kpi">' + items.map(function (i) {
      return '<div class="box"><div class="k">' + i[0] + '</div><div class="v">' + i[1] + '</div>' + (i[2] ? '<div class="small muted">' + i[2] + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  }


  // ---------- Media & lingkungan (V2.5.4) ----------
  function envChipsHtml(opts) {
    opts = opts || {};
    if (!MG.nextMatchEnvironment) return '';
    var env = MG.nextMatchEnvironment(state);
    if (!env) return '';
    var w = env.weather, pitch = env.pitch, travel = env.travelAway;
    var peluang = Math.round((w.chanceMult - 1) * 100);
    var cedera = Math.round((w.injuryMult * (pitch.injuryMult || 1) - 1) * 100);
    function chip(label, val) {
      return '<span class="env-chip"><span>' + label + '</span><b>' + val + '</b></span>';
    }
    var html = '<div class="env-chips" aria-label="Kondisi laga berikutnya">' +
      chip(ic(w.icon, 14) + ' ' + esc(w.label), w.temp + '°C') +
      '<span class="env-chip"><b>Peluang ' +
      (peluang > 0 ? '+' : peluang < 0 ? '−' : '') + Math.abs(peluang) +
      '% · Stamina −' + (w.staminaExtra || 0) + ' · Cedera ' +
      (cedera > 0 ? '+' : '') + cedera + '%</b></span></div>';
    if (opts.info) {
      html += '<details class="info-details"><summary>Info</summary>' +
        env.lines.map(function (line) {
          return '<p class="small muted">' + esc(line) + '</p>';
        }).join('') + '</details>';
    }
    if (opts.travel && env.userAway && travel.km >= 300) {
      html += '<div class="flex mt">' +
        Object.keys(MG.TRAVEL_PLANS).map(function (key) {
          var plan = MG.TRAVEL_PLANS[key];
          return '<button class="btn small ' + (travel.plan === key ? 'active-outline' : 'secondary') +
            '" data-act="travel-plan" data-id="' + key + '">' + esc(plan.label) + '</button>';
        }).join('') + '</div>';
    }
    // V3.12: di kartu Starting XI cuaca/perjalanan tidak boleh
    // mendorong pitch ke bawah. Satu baris ringkas yang bisa dilipat;
    // isi lipatan chips lengkap + tombol travel-plan yang sama.
    // Pemanggil lain (Beranda) tanpa opts.fold tidak berubah.
    if (opts.fold) {
      var farAway = opts.travel && env.userAway && travel.km >= 300;
      var planLabel = farAway && MG.TRAVEL_PLANS[travel.plan]
        ? MG.TRAVEL_PLANS[travel.plan].label : '';
      var planShort = { awal: 'Awal', normal: 'Normal', hemat: 'Hemat' }[travel.plan] || planLabel;
      return '<details class="env-fold"><summary>' + ic(w.icon, 14) +
        ' ' + esc(w.label) + ' ' + w.temp + '°C' +
        (farAway ? ' · ' + ic('plane', 14) + ' ' + esc(planShort) : '') +
        '</summary>' + html + '</details>';
    }
    return html;
  }
  function envCardHtml() {
    var chips = envChipsHtml();
    if (!chips) return '';
    return '<div class="card env-card"><h2>' + ic('cloud', 20) +
      ' Kondisi Laga</h2>' + chips + '</div>';
  }
  function pressCardHtml() {
    if (!MG.ensureMedia) return '';
    var m = MG.ensureMedia(state);
    if (!m.pending) return '';
    var press = m.pending;
    var answered = Object.keys(press.answers).length;
    return '<div class="card attention press-card"><h2>' + ic('mic', 20) +
      ' Konferensi Pers</h2><p class="small"><b>' + esc(press.title) + '</b>' +
      (press.reason ? ' — ' + esc(press.reason) : '') + '. ' +
      press.questions.length + ' pertanyaan wartawan (' + answered + ' terjawab). ' +
      'Jawaban berpengaruh ke moral skuad, hubungan media (' + Math.round(m.relation) +
      '/100, ' + MG.mediaRelationLabel(state) + '), dan ' +
      (press.national ? 'kepercayaan federasi.' : 'kepercayaan dewan.') +
      ' Melewatkannya: hubungan media ' + (answered ? '−1' : '−3') + '.</p>' +
      '<div class="flex mt"><button class="btn" data-act="press-open" aria-label="Hadiri konferensi pers">' + ic('mic', 18) +
      ' Hadiri</button>' +
      '<button class="btn secondary" data-act="press-skip">Lewati</button></div></div>';
  }
  function pressModal() {
    var m = MG.ensureMedia(state);
    var press = m.pending;
    if (!press) { modal = null; return; }
    var html = '<p class="small muted">' + esc(press.label || '') +
      (press.reason ? ' • ' + esc(press.reason) : '') +
      '<br>Hubungan media: <b>' + Math.round(m.relation) + '/100 (' +
      MG.mediaRelationLabel(state) + ')</b>. Efek tiap jawaban ditampilkan sebelum Anda memilih.</p>' +
      '<div class="meter mt"><i class="' + (m.relation < 35 ? 'low' : m.relation < 55 ? 'mid' : '') +
      '" style="width:' + Math.round(m.relation) + '%"></i></div>';
    press.questions.forEach(function (q, qi) {
      var ans = press.answers[qi];
      html += '<div class="card mt press-q"><h3>Pertanyaan ' + (qi + 1) + '</h3>' +
        '<p><b>“' + esc(q.q) + '”</b></p>';
      if (ans) {
        html += '<p class="small good mt">' + ic('check', 18) + ' Dijawab gaya <b>' +
          esc(ans.style) + '</b>: ' + esc(ans.notes.join('; ')) + '.</p>';
      } else {
        html += q.options.map(function (o) {
          return '<button class="btn secondary press-option" data-act="press-answer" data-id="' +
            qi + ':' + o.id + '"><span><b>' + esc(o.style) + '</b> — ' + esc(o.label) +
            '<br><span class="small muted">' + esc(o.effectText) + '</span></span></button>';
        }).join('');
      }
      html += '</div>';
    });
    modal = { kind: 'dialog', title: 'Konferensi Pers — ' + press.title, html: html,
      footer: '<button class="btn secondary" data-act="press-skip" aria-label="Lewati sisa konferensi">' + ic('close', 16) + ' Lewati</button>' };
  }

  function attentionHtml() {
    var items = [];
    // V3.8: peringatan kiper/skuat minimum paling atas.
    var gkSquad = state.clubs[state.userClubId].squad;
    var gkList = gkSquad.filter(function (pl) { return pl.pos === 'GK'; });
    var gkExpiring = gkList.filter(function (pl) { return pl.contract <= 1; });
    if (!gkList.length) items.push(['alert', 'TIDAK ADA KIPER di skuad — datangkan kiper sekarang', 'skuat']);
    else if (gkList.length < 2) items.push(['alert', 'Kiper tinggal 1 (' + gkList[0].name + ') — siapkan cadangan', 'skuat']);
    if (gkExpiring.length) items.push(['scroll', 'Kontrak kiper habis musim ini: ' +
      gkExpiring.map(function (pl) { return pl.name; }).join(', ') + ' — perpanjang sekarang', 'skuat']);
    if (MG.squadCounts && MG.squadCounts(gkSquad).total < MG.SQUAD_MIN.total)
      items.push(['alert', 'Skuad di bawah minimum ' + MG.SQUAD_MIN.total + ' pemain', 'skuat']);
    var offers = state.jobOffers || [];
    if (offers.length) items.push(['briefcase', offers.length + ' tawaran kerja menunggu', 'karier']);
    if (MG.ensureTransferState) {
      MG.ensureTransferState(state);
      var negAtt = MG.activeNegotiations(state);
      if (negAtt.length) items.push(['transfer', negAtt.length + ' negosiasi transfer menunggu keputusan (' +
        negAtt[0].playerName + ')', 'caripemain:utama']);
      var winAtt = MG.transferWindowInfo(state);
      if (winAtt.isDeadlineDay) items.push(['alert', 'DEADLINE DAY jendela transfer — selesaikan negosiasi hari ini', 'caripemain:utama']);
      else if (winAtt.nearDeadline) items.push(['transfer', 'Deadline day ' + winAtt.weeksLeft + ' pekan lagi (' + MG.pekanLabel(winAtt.toMd) + ')', 'caripemain:utama']);
      var unhappyAtt = state.clubs[state.userClubId].squad.filter(function (pl) { return pl.transferRequest; });
      if (unhappyAtt.length) items.push(['alert', unhappyAtt.length + ' pemain meminta dijual (' + unhappyAtt[0].name + ')', 'caripemain:utama']);
    } else if (state.pendingOffer) items.push(['transfer', 'Tawaran masuk untuk ' + state.pendingOffer.playerName, 'caripemain:utama']);
    var injured = state.clubs[state.userClubId].squad.filter(function (pl) { return pl.injury > 0 || pl.suspension > 0; });
    if (injured.length) items.push(['medical', injured.length + ' pemain cedera/skorsing', 'skuat']);
    var expiring = MG.expiringContracts ? MG.expiringContracts(state)
      : state.clubs[state.userClubId].squad.filter(function (pl) { return pl.contract <= 1; });
    if (expiring.length) items.push(['scroll', expiring.length + ' kontrak habis musim ini', 'skuat']);
    if (MG.emptyCommercialSlots) {
      var emptySlots = MG.emptyCommercialSlots(state);
      if (emptySlots.length) items.push(['wallet', emptySlots.length + ' slot sponsor kosong', 'keuangan', 'nav-keuangan-sponsor']);
    } else if (!state.sponsor || state.sponsor.status !== 'active') items.push(['wallet', 'Belum ada sponsor utama', 'keuangan', 'nav-keuangan-sponsor']);
    if (MG.ensureAcademy) {
      var acAtt = MG.ensureAcademy(state);
      if (acAtt && acAtt.intakeSeen === false && acAtt.lastIntake && acAtt.lastIntake.length)
        items.push(['sprout', 'Intake akademi baru: ' + acAtt.lastIntake.length + ' prospek masuk U19', 'akademi']);
      var readyAtt = MG.academyReadyList ? MG.academyReadyList(state) : [];
      if (readyAtt.length) items.push(['sprout', readyAtt.length + ' pemain akademi siap promosi (' + readyAtt[0].name + ')', 'akademi']);
      var acExp = MG.academyExpiring ? MG.academyExpiring(state) : [];
      if (acExp.length) items.push(['scroll', acExp.length + ' kontrak akademi akan habis', 'akademi']);
    }
    if (MG.ensureNational) {
      var natAtt = MG.ensureNational(state);
      if (natAtt.offers && natAtt.offers.length) items.push(['flag',
        'Undangan melatih timnas: ' + natAtt.offers.map(function (o) {
          return MG.nationalTeam(o.teamId).name; }).join(', '), 'timnas']);
      var nextNat = MG.nextNationalFixture ? MG.nextNationalFixture(state) : null;
      if (natAtt.coach && nextNat && nextNat.dueMd - state.matchdayIndex <= 3) {
        var natValid = MG.nationalSquadValid(state);
        items.push(['flag', natValid.ok
          ? 'FIFA matchday dekat: ' + MG.nationalTeamName(state) + ' vs ' + nextNat.opponentName + ' (' + nextNat.label + ')'
          : 'Skuad ' + MG.nationalTeamName(state) + ' belum valid untuk vs ' + nextNat.opponentName + ' — ' + natValid.problems[0], 'timnas']);
      }
    }
    if (MG.nextContinentalFixture) {
      var contAtt = MG.nextContinentalFixture(state);
      if (contAtt && contAtt.weeksLeft <= 2) {
        var contOpp = contAtt.match
          ? club(contAtt.match.homeId === state.userClubId ? contAtt.match.awayId : contAtt.match.homeId)
          : null;
        items.push(['globe', 'Laga kontinental dekat: ' + contAtt.md.label +
          (contOpp ? ' vs ' + contOpp.name : ''), 'kompetisi']);
      }
    }
    if (MG.ensureMedia && MG.ensureMedia(state).pending) {
      items.push(['mic', 'Konferensi pers menunggu — Hadiri', 'beranda', 'press-open']);
    }
    if (state.balance < 0) {
      var fcAtt = MG.financeCrisisOf ? MG.financeCrisisOf(state) : { level:0 };
      items.unshift(['alert', fcAtt.level >= 2
        ? 'Krisis keuangan: ultimatum dewan, embargo transfer — perbaiki saldo sebelum ' + MG.pekanLabel(fcAtt.deadlineMd) + ' atau dipecat'
        : fcAtt.level === 1
          ? 'Saldo minus ' + MG.fmtRp(state.balance) + ' — embargo transfer berlaku sampai saldo positif'
          : 'Saldo minus ' + MG.fmtRp(state.balance) + ' — cek proyeksi & pinjaman dewan', 'keuangan']);
    }
    if (state.confidence < 35) items.push(['alert', 'Kepercayaan dewan rendah (' + Math.round(state.confidence) + '%)', 'karier']);
    if (!items.length) return '<div class="card attention ok">' + ic('check', 20) +
      ' <b>Semua beres, bos.</b> <span class="muted small">Tidak ada yang perlu perhatian khusus. Fokus ke laga berikutnya.</span></div>';
    var shownItems = attentionOpen ? items : items.slice(0, 3);
    return '<div class="card attention"><h2>' + ic('alert', 20) + ' Perlu Perhatian</h2><div class="attention-list">' +
      shownItems.map(function (it) {
        return '<button class="attention-item" data-act="' + (it[3] || 'nav') + '" data-id="' + it[2] + '">' + ic(it[0], 18) +
          '<span class="grow">' + esc(it[1]) + '</span>' + ic('arrow', 16) + '</button>';
      }).join('') +
      (items.length > 3 ? '<button type="button" class="attention-item attention-more" data-act="attention-toggle" aria-expanded="' + attentionOpen + '"><span class="grow">' + (attentionOpen ? 'Tampilkan lebih sedikit' : '+' + (items.length - 3) + ' lainnya') + '</span>' + ic('arrow', 16) + '</button>' : '') +
      '</div></div>';
  }

  // ---------- Beranda ----------
  // Panduan UI: laga berikutnya, Perlu perhatian (3 baris), 4 angka, Sim.
  // Main Laga hanya di header; nama klub hanya di header; berita kartu+badge.
  function viewBeranda() {
    var c = club(state.userClubId);
    var md = nextFixture();
    var m = userMatchIn(md);
    var html = '<main class="bp-page bp-home"><header class="bp-page-head"><div><p class="bp-eyebrow">Musim ' + esc(state.season) + ' · ' + esc(MG.nextFixtureLabel(state)) + '</p><h1>Beranda</h1></div><span class="bp-head-badge">' + esc(c.short || c.name) + '</span></header>';
    if (state.sacked) {
      html += '<div class="card"><h2>' + ic('ban',20) + ' Anda Dipecat</h2><p class="muted mb">Dewan mengakhiri karier Anda di ' + esc(c.name) + '.</p>' +
        '<button class="btn secondary" data-act="new-game">Karier Baru</button></div>';
    }
    if (state.seasonOver && state.seasonSummary) html += seasonSummaryHtml();
    html += storyDramaHtml();
    if (md) {
      html += '<section class="card bp-next"><div class="bp-section-head"><h2>Laga Berikutnya</h2><span class="bp-chip">Utama</span></div>' +
        '<p class="small muted">' + esc(String(md.label).split(' (')[0]) + '</p>';
      if (m) {
        var oppId = m.homeId === state.userClubId ? m.awayId : m.homeId;
        var derby = c.rival === oppId || club(oppId).rival === state.userClubId;
        html += '<div class="match-hero bp-match"><div class="bp-teams">' + badge(m.homeId, 56) +
          '<div class="grow" style="text-align:center"><b>' + esc(club(m.homeId).name) +
          '</b> vs <b>' + esc(club(m.awayId).name) + '</b>' +
          '<div class="small muted">' + fmtDate(m.date || md.date) + ' • ' +
          esc(m.time || '19:00') + ' WIB' + (derby ? ' • DERBY' : '') + '</div></div>' +
          badge(m.awayId, 56) + '</div></div>' +
          '<div class="formrow"><span>' + esc(club(m.homeId).short) + ' ' + formChips(m.homeId) +
          '</span><span>' + formChips(m.awayId) + ' ' + esc(club(m.awayId).short) + '</span></div>' +
          '<details class="bp-details"><summary>Detail laga</summary>' + envChipsHtml() + matchModeHtml() + '</details>';
      } else {
        html += '<p class="muted mt">Tim Anda tidak main di babak ini.</p>';
      }
      html += '</section>';
    }
    html += attentionHtml();
    html += '<section class="card bp-summary"><div class="bp-section-head"><h2>' + ic('chart',20) + ' Ringkasan</h2></div>' + kpi([
        ['Dana', MG.fmtRp(state.balance)],
        ['Posisi', userPos() === 'Belum main' ? 'Belum main'
          : userPos() + ' / ' + state.leagueIds.length],
        ['Dewan', Math.round(state.confidence) + '%'],
        ['Gaji / Bulan', MG.fmtRp(MG.monthlyWageBill(state, state.userClubId))]
      ]) +
      '<div class="fast-sim-actions">' +
      '<button class="btn secondary" data-act="fast-sim" data-id="1" ' +
      (state.sacked || state.seasonOver ? 'disabled' : '') + '>' + ic('play', 18) +
      ' Sim 1 Pekan</button>' +
      '<button class="btn secondary" data-act="fast-sim" data-id="4" ' +
      (state.sacked || state.seasonOver ? 'disabled' : '') + '>' + ic('play', 18) +
      ' Sim 4 Pekan</button></div></section>';
    var latest = MG.filterNews(state, 'semua').slice(0, 1);
    html += '<section class="card bp-news"><div class="bp-section-head"><h2>' + ic('news',20) + ' Berita Terbaru</h2></div>' +
      (latest.length ? latest.map(function (n) { return newsHtml(n, true); }).join('')
        : '<p class="small muted">Belum ada berita.</p>') +
      '<button class="btn secondary mt" data-act="nav" data-id="berita" aria-label="Semua berita">' +
      ic('news', 16) + ' Berita</button></section></main>';
    return html;
  }
  // V3.6 blueprint fase 6: kepala halaman + lipatan detail bersama.
  function bpHead(eyebrow, title, badge) {
    return '<header class="bp-page-head"><div><p class="bp-eyebrow">' + esc(eyebrow) + '</p><h1>' + esc(title) + '</h1></div>' + (badge ? '<span class="bp-head-badge">' + esc(badge) + '</span>' : '') + '</header>';
  }
  function bpFold(title, html, open) {
    return '<details class="bp-fold-card"' + (open ? ' open' : '') + '><summary>' + esc(title) + '</summary>' + html + '</details>';
  }
  function bpStats(label, items) {
    return '<section class="bp-stat-strip" aria-label="' + esc(label) + '">' + items.map(function (x) { return '<div><span>' + esc(x[0]) + '</span><b>' + x[1] + '</b></div>'; }).join('') + '</section>';
  }
  // ---------- Pengaturan (baru) ----------
  function viewPengaturan() {
    // V3.11: Save paling atas; ID/EN + status save pindah dari header
    // ke sini agar nama klub utuh. Editor avatar pindah ke Karier.
    var html = '<main class="bp-page bp-settings">' + bpHead('Sistem', 'Pengaturan', 'Slot ' + activeSlot);
    html += '<div class="card bp-focus"><h2>' + ic('save',20) + ' Save</h2>' +
      '<p class="small muted mb">Autosave slot ' + activeSlot + ' setiap aksi. Seed dunia: ' +
      esc(state.seed) + '.</p>' +
      '<div class="save-help-row">' + saveStatusHtml(true) +
      '<button class="btn secondary" data-act="tutorial-open" aria-label="Tutorial 1 menit">' +
      ic('info', 18) + ' Tutorial</button></div>' +
      '<div class="flex"><button class="btn secondary" data-act="export" aria-label="Ekspor save JSON">' +
      ic('save', 16) + ' Ekspor</button>' +
      '<label class="btn secondary" style="cursor:pointer" aria-label="Impor save JSON">' +
      ic('scroll', 16) + ' Impor<input type="file" accept="application/json,.json" class="import-file" hidden></label></div>' +
      '<label>Slot aktif</label><div class="flex">' +
      [1, 2, 3].map(function (n) {
        return '<button class="btn ' + (n === activeSlot ? 'active-outline' : 'secondary') +
          '" data-act="switch-slot" data-id="' + n + '"' +
          (n === activeSlot ? ' disabled' : '') + '>Slot ' + n + '</button>';
      }).join('') + '</div>' +
      '<button class="btn secondary mt" data-act="new-game">' + ic('plus', 16) +
      ' Karier Baru</button></div>';
    html += '<div class="card"><h2>' + ic('globe',20) + ' Bahasa</h2>' +
      '<p class="small muted mb">Bahasa antarmuka (ID/EN).</p>' +
      languageToggleHtml() + '</div>';
    html += bpFold('Suara & Getaran', feedbackSettingsHtml());
    return html + '</main>';
  }
  function managerCardHtml() {
    if (MG.ensureManager) MG.ensureManager(state);
    var p = state.managerProfile || { rating: 55, matches: 0, wins: 0, draws: 0, losses: 0, trophies: 0 };
    var mode = MG.GAME_MODES[state.gameMode || 'normal'];
    var ch = MG.storyChapter ? MG.storyChapter(state) : null;
    var offers = state.jobOffers || [];
    return '<div class="card manager-card"><div class="flex"><div class="grow"><h2 style="margin:0">' + ic('award',20) +
      ' ' + esc(displayName(state.manager)) + ' <span class="badge gold">' + esc(mode.label) + '</span></h2>' +
      '<div class="small muted">Rating manajer <b>' + Math.round(p.rating) + '/100</b> (' + MG.managerGrade(p.rating) + ') • ' +
      p.matches + ' laga • ' + p.wins + 'M ' + p.draws + 'S ' + p.losses + 'K • ' + (MG.careerCabinet ? MG.careerCabinet(state).stats.trophies : p.trophies) + ' trofi</div>' +
      (ch ? '<div class="small mt"><b>' + esc(ch.title) + '</b> — ' + esc(ch.desc) + '</div>' : '') +
      (offers.length ? '<div class="small mt"><b class="good">' + offers.length + ' tawaran kerja</b> menunggu di menu Karier. Terbesar: ' + esc(offers[0].clubName) + '.</div>' : '') +
      (MG.continentalUserStatus
        ? '<div class="small mt">' + ic('globe', 16) + ' Kontinental: <b>' +
          esc(MG.continentalUserStatus(state)) + '</b></div>' : '') +
      (MG.ensureMedia ? '<div class="small mt">' + ic('mic', 16) + ' Hubungan media <b>' +
        Math.round(MG.ensureMedia(state).relation) + '/100</b> (' + MG.mediaRelationLabel(state) +
        ') — dijaga lewat konferensi pers laga penting.</div>' : '') +
      '</div><div class="rating-ring" style="--pct:' + Math.round(p.rating) + '">' + Math.round(p.rating) + '</div></div>' +
      '<div class="meter mt"><i style="width:' + Math.round(p.rating) + '%"></i></div>' +
      '<button class="btn secondary small mt" data-act="nav" data-id="karier" aria-label="Profil, rating, dan tawaran">' + ic('career', 16) + ' Profil</button></div>';
  }
  function offersHtml() {
    var offers = state.jobOffers || [];
    if (!offers.length) return '<p class="muted small">Belum ada tawaran. Rating yang lebih tinggi menarik klub yang lebih besar; rating rendah membuat klub ragu. Tawaran baru datang di paruh musim dan akhir musim.</p>';
    return offers.map(function (o) {
      return '<div class="offer-row"><div class="flex">' + badge(o.clubId, 48) +
        '<div class="grow"><b>' + esc(o.clubName) + '</b><div class="small muted">' + esc(o.leagueName) + ' • kekuatan ' + o.strength +
        ' • target peringkat ' + o.targetPos + '<br>Gaji manajer ' + MG.fmtRp(o.salary) + '/bulan • dana klub ' + MG.fmtRp(o.budget) +
        (o.deadlineMd != null ? ' • tenggat ' + MG.pekanLabel(o.deadlineMd) : '') + '</div></div></div>' +
        '<div class="flex mt"><button class="btn gold small" data-act="accept-job" data-id="' + esc(o.id) + '">Terima &amp; Pindah</button>' +
        '<button class="btn secondary small" data-act="decline-job" data-id="' + esc(o.id) + '">Tolak</button></div></div>';
    }).join('');
  }

  // V2.9.10: lemari trofi + riwayat karier visual (Penghargaan
  // digabung ke Karier, tidak ada halaman/menu duplikat).
  function trophyShelfHtml(items, emptyText, silver) {
    if (!items.length) return '<p class="muted small">' + esc(emptyText) + '</p>';
    return '<div class="trophy-shelf">' + items.map(function (x) {
      return '<div class="trophy-item' + (silver ? ' silver' : '') + '">' +
        '<span class="trophy-ico">' + ic(x.icon || 'trophy', 30) + '</span>' +
        '<b>' + esc(x.name) + '</b>' +
        '<span class="small muted">Musim ' + x.season + ' • ' +
        esc(x.clubName || '-') + '</span></div>';
    }).join('') + '</div>';
  }
  function cabinetHtml() {
    if (!MG.careerCabinet) return '';
    var cab = MG.careerCabinet(state), st = cab.stats;
    var html = '<div class="card cabinet-card"><div class="flex">' +
      '<img src="assets/trophies/generic-cup.svg" width="56" height="66" alt="Piala">' +
      '<div class="grow"><h2 style="margin:0">' + ic('trophy', 20) +
      ' Lemari Trofi</h2><div class="small muted">' + st.trophies +
      ' trofi • ' + st.runnerUps + ' runner-up • ' + st.individual +
      ' penghargaan individu pemainmu</div></div></div>' +
      '<div class="mt">' + kpi([
        ['Trofi', st.trophies, st.seasons + ' musim • ' + st.clubs + ' klub'],
        ['Runner-up', st.runnerUps, 'final/peringkat 2 tercatat'],
        ['Rekor Karier', st.wins + 'M ' + st.draws + 'S ' + st.losses + 'K',
          st.matches + ' laga • ' + st.winPct + '% menang • ' + st.ppg + ' poin/laga'],
        ['Promosi / Degradasi', st.promotions + ' / ' + st.relegations,
          st.sackings + ' pemecatan • ' + st.nationalTeams + ' timnas dilatih']
      ]) + '</div>' +
      '<h3>Trofi Juara</h3>' +
      trophyShelfHtml(cab.trophies, 'Belum ada trofi. Musim ini kesempatan pertamamu, bos.', false) +
      '<h3>Runner-up</h3>' +
      trophyShelfHtml(cab.runnerUps, 'Belum ada runner-up tercatat.', true) +
      '<h3>Penghargaan Individu Pemainmu</h3>' +
      (cab.individual.length ? cab.individual.map(function (x) {
        return '<div class="listrow"><span class="news-icon">' + ic('award', 20) +
          '</span><div class="grow"><b>' + esc(x.winnerName) + '</b> — ' +
          esc(x.name) + '<div class="small muted">Musim ' + x.season +
          ' • ' + esc(x.clubName) + (x.value ? ' • ' + esc(x.value) : '') +
          '</div></div></div>';
      }).join('') : '<p class="muted small">Belum ada pemainmu yang memenangi penghargaan individu.</p>') +
      '</div>';
    html += '<div class="card"><h2>' + ic('scroll', 20) +
      ' Riwayat Karier Visual</h2>' +
      (cab.clubs.length ? '<h3>Klub yang Dilatih</h3>' + cab.clubs.map(function (c) {
        return '<div class="listrow">' + badge(c.clubId, 38) +
          '<div class="grow"><b>' + esc(c.clubName) + '</b>' +
          '<div class="small muted">' + c.seasons + ' musim (' +
          c.firstSeason + (c.lastSeason !== c.firstSeason ? '–' + c.lastSeason : '') +
          ') • ' + c.trophies + ' trofi</div></div></div>';
      }).join('') : '') +
      (cab.nationalHistory.length ? '<h3>Riwayat Timnas</h3>' +
        cab.nationalHistory.slice(0, 12).map(function (x) {
          return '<div class="listrow"><span class="news-icon">' + ic('flag', 20) +
            '</span><div class="grow"><b>' + esc(x.teamName) + '</b> — ' +
            esc(x.label) + (x.champion ? ' <span class="badge gold">Juara</span>'
              : x.runnerUp ? ' <span class="badge">Runner-up</span>' : '') +
            '<div class="small muted">Musim ' + x.season + ' • ' +
            esc(x.summary || '') + '</div></div></div>';
        }).join('') : '') +
      '<h3>Linimasa per Musim</h3>' +
      (cab.timeline.length ? '<div class="career-timeline">' +
        cab.timeline.map(function (row) {
          var marks = row.trophies.map(function (x) {
            return '<span class="badge gold">' + ic(x.icon || 'trophy', 12) +
              ' ' + esc(x.name) + '</span>';
          }).concat(row.runnerUps.map(function (x) {
            return '<span class="badge">' + ic('medal', 12) + ' Runner-up ' +
              esc(x.name) + '</span>';
          })).concat(row.individual.map(function (x) {
            return '<span class="badge green">' + ic('award', 12) + ' ' +
              esc(x.winnerName) + '</span>';
          })).join(' ');
          return '<div class="timeline-row">' + badge(row.clubId, 40) +
            '<div class="grow"><b>Musim ' + row.season + ' — ' +
            esc(row.clubName) + '</b>' +
            (row.current ? ' <span class="badge gold">Berjalan</span>' : '') +
            '<div class="small muted">' + esc(row.leagueName || '') +
            (row.position ? ' • finis peringkat ' + row.position : '') +
            (row.targetPos ? ' (target ' + row.targetPos + ')' : '') +
            (row.promoted ? ' • promosi' : '') +
            (row.relegated ? ' • degradasi' : '') +
            (row.ratingAfter != null ? ' • rating ' + Math.round(row.ratingAfter) : '') +
            '</div>' + (marks ? '<div class="timeline-marks">' + marks + '</div>' : '') +
            (row.national.length ? '<div class="small muted">' +
              row.national.map(function (x) {
                return ic('flag', 13) + ' ' + esc(x.teamName) + ': ' + esc(x.label);
              }).join(' • ') + '</div>' : '') +
            '</div></div>';
        }).join('') + '</div>'
        : '<p class="muted small">Belum ada musim tercatat.</p>') + '</div>';
    var awards = state.awards || [];
    html += '<div class="card"><h2>' + ic('award', 20) +
      ' Arsip Penghargaan Liga</h2>' +
      (awards.length ? awards.slice(0, 24).map(function (a) {
        return '<div class="listrow"><div class="grow"><b>' +
          esc((MG.AWARD_LABELS && MG.AWARD_LABELS[a.id]) || String(a.id || '').replace(/_/g, ' ')) +
          '</b><div class="small muted">' + esc(a.winnerName) +
          (a.value ? ' • ' + esc(a.value) : '') + '</div></div>' +
          '<span class="badge">Musim ' + a.season + '</span></div>';
      }).join('') : '<p class="muted small">Penghargaan diumumkan setelah musim berakhir.</p>') +
      '</div>';
    return html;
  }
  // V2.9.11 halaman Target Dewan sendiri. Beranda/Karier hanya
  // ringkasan status + button ke halaman ini.
  var BOARD_STATUS = { tercapai: ['Tercapai', 'green', 'check'],
    jalur: ['Di jalur', 'green', 'trend'],
    terancam: ['Terancam', 'gold', 'alert'],
    gagal: ['Gagal', 'red', 'ban'],
    belum: ['Belum dinilai', '', 'clock'] };
  function boardStatusBadge(status) {
    var m = BOARD_STATUS[status] || BOARD_STATUS.belum;
    return '<span class="badge ' + m[1] + '">' + ic(m[2], 12) + ' ' + m[0] + '</span>';
  }
  function boardSummaryHtml() {
    if (!MG.boardProgress) return '';
    var bp = MG.boardProgress(state);
    return '<div class="board-summary">' + bp.rows.map(function (row) {
      return '<div class="board-summary-row">' + ic(row.icon, 16) +
        '<span class="grow"><b>' + esc(row.name) + '</b>' +
        '<span class="small muted board-summary-sub">' + esc(row.current) +
        '</span></span>' + boardStatusBadge(row.status) + '</div>';
    }).join('') + '</div>';
  }
  function viewDewan() {
    var bp = MG.boardProgress(state);
    var html = '<main class="bp-page bp-board">' + bpHead('Karier', 'Target Dewan', 'Musim ' + state.season) + bpStats('Ringkasan target dewan', [['Kepercayaan', bp.confidence + '%'], ['Posisi liga', userPos() + ' / ' + state.leagueIds.length], ['Target', 'Peringkat ' + state.board.targetPos]]) + '<div class="card bp-focus"><h2>' + ic('target', 20) +
      ' Target Dewan — Musim ' + state.season + '</h2>' +
      '<p class="small muted">Target per kompetisi bergerak tiap musim ' +
      'mengikuti capaian, kekuatan, dan dana klub. Kepercayaan dinilai ' +
      'terhadap target ini.</p><p class="small muted">' +
      esc(club(state.userClubId).name) + ' • ' + esc(MG.leagueNameOf(state)) +
      (bp.warnings ? ' • Peringatan level ' + bp.warnings : ' • Tanpa peringatan') + '</p>' +
      '<div class="meter mt" aria-label="Kepercayaan dewan ' + bp.confidence +
      ' persen"><i class="' + (bp.confidence < 30 ? 'low' : bp.confidence < 55 ? 'mid' : '') +
      '" style="width:' + bp.confidence + '%"></i></div></div>';
    html += '<div class="card"><h2>' + ic('scroll', 20) +
      ' Target per Kompetisi</h2><div class="board-target-list">' +
      bp.rows.map(function (row) {
        return '<section class="board-target-card">' +
          '<div class="board-target-head">' + ic(row.icon, 20) +
          '<h3 class="grow">' + esc(row.name) + '</h3>' +
          boardStatusBadge(row.status) + '</div>' +
          '<div class="sponsor-facts">' +
          '<div><span>Target</span><b>' + esc(row.target) + '</b></div>' +
          '<div><span>Capaian</span><b>' + esc(row.current) + '</b></div>' +
          '</div>' +
          '<div class="meter" aria-label="Progres ' + esc(row.name) + ' ' +
          row.pct + ' persen"><i class="' +
          (row.status === 'gagal' || row.status === 'terancam' ? 'low' : '') +
          '" style="width:' + row.pct + '%"></i></div>' +
          '<p class="small muted">' + esc(row.note) + ' • progres ' +
          row.pct + '%</p></section>';
      }).join('') + '</div></div>';
    html += bpFold('Riwayat Target Musim Lalu', '<div class="card">' +
      (bp.history.length ? bp.history.map(function (h) {
        return '<div class="listrow"><div class="grow"><b>Musim ' + h.season +
          (h.clubName ? ' — ' + esc(h.clubName) : '') + '</b>' +
          '<div class="small muted">' + esc(h.leagueName || 'Liga') +
          ': finis peringkat ' + h.position + ' (target ' + h.targetPos + ')' +
          (h.youthMinutes != null ? ' • menit U-21 ' + h.youthMinutes : '') +
          '</div>' +
          (h.compTargets.length
            ? '<div class="timeline-marks">' + h.compTargets.map(function (ct) {
                return '<span class="badge ' + (ct.met ? 'green' : 'red') + '">' +
                  esc(ct.name) + ': ' + esc(ct.reached) + ' / target ' +
                  esc(ct.target) + '</span>';
              }).join('') + '</div>' : '') +
          '</div>' + boardStatusBadge(h.targetMet ? 'tercapai' : 'gagal') +
          '</div>';
      }).join('')
        : '<p class="small muted">Belum ada musim selesai. Riwayat target ' +
          'muncul setelah musim pertama berakhir.</p>') + '</div>');
    html += bpFold('Perubahan Kepercayaan Terakhir', '<div class="card">' +
      (bp.confidenceLog.length ? bp.confidenceLog.map(function (entry) {
        return '<div class="listrow"><div class="grow">' + esc(entry.reason) +
          '<div class="small muted">Musim ' + entry.season + ' • pekan ' +
          entry.md + ' • total ' + entry.total + '%</div></div>' +
          '<b class="' + (entry.delta >= 0 ? 'good' : 'bad') + '">' +
          (entry.delta >= 0 ? '+' : '') + entry.delta + '</b></div>';
      }).join('')
        : '<p class="small muted">Belum ada perubahan tercatat. Mainkan laga pertama, bos.</p>') +
      '</div>');
    return html + '</main>';
  }

  // V3.1 Keuangan pribadi + aset: saldo terpisah kas klub, katalog
  // bertingkat, saham klub (klub+persen pilihan), dirikan klub
  // (nama+warna pilihan). Semua aksi uang lewat moneyConfirm,
  // button seragam, tanpa form angka mentah.
  function personalAssetsHtml(mode) {
    mode = mode || 'ringkas';
    if (!MG.ensurePersonalFinance) return '';
    var pf = MG.ensurePersonalFinance(state);
    var idn = MG.ensureManagerIdentity(state);
    var salary = idn.contract ? idn.contract.salary : 0;
    var passive = MG.personalMonthlyNet(state);
    var titles = { ringkas:'Keuangan Pribadi', toko:'Toko Aset',
      saham:'Saham Klub' };
    var pageClass = mode === 'saham' ? 'bp-shares' : mode === 'toko' ? 'bp-asset-shop' : 'bp-personal-finance';
    var html = '<main class="bp-page ' + pageClass + '">' +
      bpHead(mode === 'saham' ? 'Investasi pribadi' : mode === 'toko' ? 'Belanja aset' : 'Uang pribadi', titles[mode], MG.fmtRp(pf.balance)) +
      bpStats('Ringkasan ' + titles[mode], [['Saldo', '<span class="bp-money">' + MG.fmtRp(pf.balance) + '</span>'], ['Kekayaan', '<span class="bp-money">' + MG.fmtRp(MG.personalNetWorth(state)) + '</span>'], ['Arus pasif', (passive >= 0 ? '+' : '') + MG.fmtRp(passive) + '/bln']]) +
      '<div class="card asset-card bp-focus"><h2>' + ic('wallet',20) +
      ' ' + (mode === 'toko' ? 'Katalog &amp; Kepemilikan'
        : mode === 'saham' ? 'Pasar Saham Klub' : 'Saldo &amp; Kepemilikan') + '</h2>' +
      (mode === 'ringkas' ? '<p class="small muted">Saldo pribadi ' +
      'terpisah dari kas klub. Gaji masuk tiap bulan, bonus trofi ' +
      'akhir musim.</p>' : '<p class="small muted">Saldo pribadi: <b>' +
      MG.fmtRp(pf.balance) + '</b></p>') + (mode === 'ringkas' ? kpi([
        ['Saldo Pribadi', MG.fmtRp(pf.balance)],
        ['Kekayaan Bersih', MG.fmtRp(MG.personalNetWorth(state))],
        ['Gaji Pelatih', MG.fmtRp(salary) + '/bln'],
        ['Arus Pasif', (passive >= 0 ? '+' : '') + MG.fmtRp(passive) + '/bln']
      ]) : '');
    var ownedList = pf.assets.filter(function (a) {
      return mode === 'ringkas' || (mode === 'saham') === (a.catalogId === 'saham');
    });
    if (ownedList.length) {
      html += '<h3>' + (mode === 'saham' ? 'Saham Dimiliki' : 'Aset Dimiliki') + '</h3><div class="asset-owned">' +
        ownedList.map(function (a) {
          var item = MG.assetCatalogItem(a.catalogId);
          return '<div class="asset-row">' +
            (item && item.img ? '<img class="asset-thumb" src="' + item.img + '" alt="" loading="lazy">'
              : '<span class="asset-icon" aria-hidden="true">' +
                ic(item ? item.icon : 'wallet', 22) + '</span>') +
            '<div class="grow"><b>' + esc(a.name) + '</b>' +
            '<div class="small muted">Nilai ' + MG.fmtRp(a.value) +
            ' • beli ' + MG.fmtRp(a.paid) + ' musim ' + a.seasonBought +
            (a.tier ? ' • ' + esc(a.tier) : '') + '</div></div>' +
            '<button class="btn secondary small" data-act="asset-sell" ' +
            'data-id="' + esc(a.id) + '">Jual</button></div>';
        }).join('') + '</div>';
    } else if (mode !== 'saham') {
      html += '<p class="small muted mt">Belum punya aset. Mulai dari ' +
        'motor/sawah, naik ke kost, akademi, sampai klub sendiri.</p>';
    }
    var shareClubs = [state.userClubId].concat((state.leagueIds || [])
      .filter(function (id) { return id !== state.userClubId; }).slice(0, 11));
    if (mode === 'saham') html += shareMarketHtml(pf, shareClubs);
    if (mode === 'toko') html += '<h3>Katalog Aset</h3><div class="asset-grid">' +
      MG.ASSET_CATALOG.filter(function (item) {
        return item.id !== 'saham'; }).map(function (item) {
        var price = MG.assetPrice(state, item.id,
          { clubId:state.userClubId, sharePct:5 });
        var owned = pf.assets.filter(function (x) {
          return x.catalogId === item.id;
        }).length;
        var afford = pf.balance >= price && owned < item.max;
        var extra = '';
        if (item.id === 'saham') {
          extra = '<label>Klub saham</label><select id="asset-share-club">' +
            shareClubs.map(function (id) {
              var c = club(id);
              return '<option value="' + esc(id) + '">' +
                esc(c ? c.name : id) + ' — valuasi ' +
                MG.fmtRp(MG.clubValuation(state, id)) + '</option>';
            }).join('') + '</select>' +
            '<label>Porsi saham</label><select id="asset-share-pct">' +
            [1,5,10,25].map(function (pct) {
              return '<option value="' + pct + '"' +
                (pct === 5 ? ' selected' : '') + '>' + pct + '% — ' +
                MG.fmtRp(MG.assetPrice(state, 'saham',
                  { clubId:state.userClubId, sharePct:pct })) +
                ' (klub Anda)</option>';
            }).join('') + '</select>';
        } else if (item.id === 'klub') {
          extra = '<label>Nama klub sendiri</label>' +
            '<input id="asset-club-name" maxlength="40" ' +
            'placeholder="mis. Garuda Muda FC" value="Garuda Muda FC">' +
            '<label>Warna klub</label><select id="asset-club-color">' +
            [['#14532d','Hijau'],['#1d4ed8','Biru'],['#b91c1c','Merah'],
             ['#111827','Hitam'],['#6d28d9','Ungu'],['#ca8a04','Emas']]
            .map(function (c) {
              return '<option value="' + c[0] + '">' + c[1] + '</option>';
            }).join('') + '</select>';
        }
        return '<section class="asset-item">' + (item.img ? '<img class="asset-photo" src="' + item.img + '" alt="Foto ' + esc(item.label) + '" loading="lazy">' : '') + '<div class="asset-head">' +
          '<span class="asset-icon" aria-hidden="true">' +
          ic(item.icon, 22) + '</span><div class="grow"><b>' +
          esc(item.label) + '</b><div class="small muted">' +
          esc(item.desc) + '</div></div></div>' +
          '<div class="sponsor-facts">' +
          '<div><span>Harga</span><b>' +
          (item.id === 'saham' ? 'mulai ' : '') + MG.fmtRp(price) +
          (item.id === 'saham' ? ' (5%)' : '') + '</b></div>' +
          '<div><span>Arus / bln</span><b>' +
          (item.id === 'saham' ? 'dividen ~4%/thn'
            : (item.incomeMonthly - item.upkeepMonthly >= 0 ? '+' : '') +
              MG.fmtRp(item.incomeMonthly - item.upkeepMonthly)) +
          '</b></div>' +
          '<div><span>Nilai / musim</span><b>' +
          (item.id === 'saham' ? 'ikut performa klub'
            : (item.growth >= 0 ? '+' : '') +
              Math.round(item.growth * 100) + '%') + '</b></div>' +
          '<div><span>Dimiliki</span><b>' + owned + '/' + item.max +
          '</b></div></div>' + extra +
          '<button class="btn asset-buy" data-act="asset-buy" data-id="' +
          item.id + '"' + (afford ? '' : ' disabled') + '>' +
          ic('wallet',16) + ' Beli ' + esc(item.label) + '</button>' +
          (afford ? '' : '<p class="small muted">Saldo pribadi belum ' +
            'cukup / batas tercapai.</p>') + '</section>';
      }).join('') + '</div>';
    if (mode === 'ringkas' && pf.log.length) {
      html += '<details class="info-details"><summary>Riwayat Pribadi</summary>' +
        pf.log.slice(0, 12).map(function (f) {
          return '<div class="flex" style="padding:7px 0;border-bottom:1px solid var(--line)">' +
            '<div class="grow small">' + esc(f.label) +
            ' <span class="muted">musim ' + f.season + '</span></div>' +
            '<b class="' + (f.amount >= 0 ? 'good' : 'bad') + '">' +
            (f.amount >= 0 ? '+' : '') + MG.fmtRp(f.amount) +
            '</b></div>';
        }).join('') + '</details>';
    }
    return html + '</div></main>';
  }
  function shareChartHtml(clubId) {
    var pts = MG.sharePriceHistory(state, clubId);
    var W = 320, H = 112, L = 76, R = 10, T = 18, B = 26;
    var vals = pts.map(function (x) { return x.value; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    if (min === max) { min *= 0.95; max *= 1.05; }
    function X(i) { return L + (W - L - R) * i / Math.max(pts.length - 1, 1); }
    function Y(v) { return T + (H - T - B) * (1 - (v - min) / (max - min)); }
    var line = pts.map(function (x, i) {
      return X(i).toFixed(1) + ',' + Y(x.value).toFixed(1);
    }).join(' ');
    var up = vals[vals.length - 1] >= vals[0];
    // V3.7 label sumbu: Y = harga 1% (maks/min), X = pekan awal/akhir.
    return '<figure class="share-chart-wrap"><figcaption class="share-chart-cap">' +
      '<span>Harga 1% per pekan</span><b class="' + (up ? 'good' : 'bad') + '">' +
      MG.fmtRp(vals[vals.length - 1]) + '</b></figcaption>' +
      '<svg class="share-chart" viewBox="0 0 ' + W + ' ' + H +
      '" role="img" aria-label="Chart harga saham ' +
      esc(MG.shareTicker(clubId)) + ', harga 1 persen dari ' +
      MG.fmtRp(vals[0]) + ' pada ' + esc(pts[0].label) + ' menjadi ' +
      MG.fmtRp(vals[vals.length - 1]) + ' pada ' +
      esc(pts[pts.length - 1].label) + '">' +
      '<text x="' + L + '" y="12" class="share-axis-title">Harga 1% (Rp)</text>' +
      '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) +
      '" class="share-axis"/><line x1="' + L + '" y1="' + (H - B) +
      '" x2="' + (W - R) + '" y2="' + (H - B) + '" class="share-axis"/>' +
      '<text x="' + (L - 6) + '" y="' + (Y(max) + 4) +
      '" text-anchor="end" class="share-axis-label">' + MG.fmtRp(Math.round(max)) + '</text>' +
      '<text x="' + (L - 6) + '" y="' + (Y(min) + 4) +
      '" text-anchor="end" class="share-axis-label">' + MG.fmtRp(Math.round(min)) + '</text>' +
      '<polyline points="' + line + '" fill="none" stroke="' +
      (up ? '#35C477' : '#E5484D') + '" stroke-width="2.5"/>' +
      '<text x="' + L + '" y="' + (H - 8) + '" class="share-axis-label">' +
      esc(pts[0].label) + '</text>' +
      '<text x="' + (W - R) + '" y="' + (H - 8) +
      '" text-anchor="end" class="share-axis-label">' +
      esc(pts[pts.length - 1].label) + ' (pekan)</text></svg></figure>';
  }
  function shareMarketHtml(pf, shareClubs) {
    return '<div class="asset-grid">' + shareClubs.map(function (id) {
      var c = club(id);
      var price1 = MG.assetPrice(state, 'saham', { clubId:id, sharePct:1 });
      var held = pf.assets.filter(function (x) {
        return x.catalogId === 'saham' && x.clubId === id;
      }).reduce(function (a, x) { return a + (x.sharePct || 0); }, 0);
      var selPct = [1, 5, 10, 25].indexOf(sharePctSel[id]) >= 0
        ? sharePctSel[id] : 5;
      var selPrice = MG.assetPrice(state, 'saham',
        { clubId:id, sharePct:selPct });
      var canBuy = pf.balance >= selPrice;
      return '<section class="asset-item share-item"><div class="asset-head">' +
        badge(id, 40) + '<div class="grow"><b>' +
        esc(MG.shareTicker(id)) + '</b> <span class="small muted">' +
        esc(c ? c.name : id) + '</span><div class="small muted">' +
        'Harga 1%: <b>' + MG.fmtRp(price1) + '</b> • valuasi ' +
        MG.fmtRp(MG.clubValuation(state, id)) +
        (held ? ' • dimiliki ' + held + '%' : '') + '</div></div></div>' +
        shareChartHtml(id) +
        '<label>Porsi beli</label><select id="share-pct-' + esc(id) + '">' +
        [1,5,10,25].map(function (pct) {
          return '<option value="' + pct + '"' +
            (pct === selPct ? ' selected' : '') + '>' + pct + '% — ' +
            MG.fmtRp(MG.assetPrice(state, 'saham',
              { clubId:id, sharePct:pct })) + '</option>';
        }).join('') + '</select>' +
        '<button class="btn asset-buy" data-act="share-buy" data-id="' +
        esc(id) + '"' + (canBuy ? '' : ' disabled aria-disabled="true"') +
        '>' + ic('chart',16) + ' Beli Saham</button>' +
        (canBuy ? '' : '<p class="small muted share-cant">Saldo pribadi ' +
          MG.fmtRp(pf.balance) + ' belum cukup untuk porsi ' + selPct +
          '% (' + MG.fmtRp(selPrice) + '). Pilih porsi lebih kecil.</p>') +
        '</section>';
    }).join('') + '</div>';
  }
  function boardContractOfferHtml() {
    var offer = MG.ensureBoardContractOffer
      ? MG.ensureBoardContractOffer(state) : null;
    var a = MG.boardContractAssessment
      ? MG.boardContractAssessment(state) : null;
    if (!offer) return '<div class="card"><h2>' + ic('briefcase',20) +
      ' Kontrak Pelatih</h2><p class="small muted">Kontrak sampai musim ' +
      (a ? a.untilSeason : '-') + '. Perpanjangan adalah keputusan ' +
      'dewan: bila penilaian kepercayaan (' + (a ? a.confidence : 0) +
      '%) dan capaian target cocok, dewan menawarkan kontrak baru.</p></div>';
    return '<div class="card board-offer"><h2>' + ic('briefcase',20) +
      ' Tawaran Kontrak Dewan</h2><p>' + esc(offer.reason) + '</p>' + kpi([
        ['Durasi', offer.seasons + ' musim'],
        ['Gaji', MG.fmtRp(offer.salary) + '/bln']
      ]) + '<div class="draft-actions mt">' +
      '<button class="btn secondary" data-act="board-contract-reject">Tolak</button>' +
      '<button class="btn primary" data-act="board-contract-accept">' +
      ic('scroll',16) + ' Terima &amp; Tanda Tangan</button></div></div>';
  }
  function viewKeuPribadi() { return personalAssetsHtml('ringkas'); }
  function viewTokoAset() { return personalAssetsHtml('toko'); }
  function viewSaham() { return personalAssetsHtml('saham'); }
  function viewKarier() {
    if (MG.ensureManager) MG.ensureManager(state);
    var p = state.managerProfile;
    var mode = MG.GAME_MODES[state.gameMode || 'normal'];
    var ppg = p.matches ? (p.points / p.matches).toFixed(2) : '0.00';
    var winPct = p.matches ? Math.round(p.wins / p.matches * 100) : 0;
    var confLog = (state.confidenceLog || []).slice(0, 8);
    var boardHtml = '<div class="card"><h2>' + ic('target',20) + ' Kepercayaan Dewan</h2>' + kpi([
      ['Kepercayaan', Math.round(state.confidence) + '%', state.warnings ? 'Peringatan level ' + state.warnings : 'Tanpa peringatan'],
      ['Target Dewan', 'Peringkat ' + state.board.targetPos, 'Posisi sekarang ' + userPos() + ' / ' + state.leagueIds.length],
      ['Anggaran Gaji', MG.fmtRp(state.board.wageBudget) + '/bln', 'Sekarang ' + MG.fmtRp(MG.monthlyWageBill(state, state.userClubId)) + '/bln']
    ]) + '<div class="meter mt"><i class="' + (state.confidence < 30 ? 'low' : state.confidence < 55 ? 'mid' : '') +
      '" style="width:' + Math.round(state.confidence) + '%"></i></div>' +
      boardSummaryHtml() +
      '<button class="btn secondary mt" data-act="nav" data-id="dewan">' +
      ic('target', 16) + ' Buka Target Dewan</button></div>';
    // V3.11: kontrak + tawaran kerja paling atas; kartu pelatih dan
    // editor avatar (pindah dari Pengaturan) dalam lipatan.
    var offersCard = '<div class="card"><h2>' + ic('briefcase',20) + ' Tawaran Kerja</h2>' +
      offersHtml() + '</div>';
    var html = '<main class="bp-page bp-career">' + bpHead('Profil pelatih', 'Karier', '') + bpStats('Ringkasan karier', [['Rating', Math.round(p.rating) + '/100'], ['Rekor', p.wins + 'M ' + p.draws + 'S ' + p.losses + 'K'], ['Trofi', MG.careerCabinet ? MG.careerCabinet(state).stats.trophies : p.trophies]]) + storyDramaHtml() +
      boardContractOfferHtml() + offersCard +
      '<div class="card"><h2>' + ic('wallet',20) + ' Uang Pribadi</h2>' +
      '<div class="draft-actions">' +
      '<button class="btn secondary" data-act="nav" data-id="keupribadi">Keuangan Pribadi</button>' +
      '<button class="btn secondary" data-act="nav" data-id="tokoaset">Toko Aset</button>' +
      '<button class="btn secondary" data-act="nav" data-id="saham">Saham</button>' +
      '</div></div>' + boardHtml +
      '<div class="card"><h2>' + ic('award',20) + ' Profil Manajer</h2>' +
      '<div class="flex"><div class="rating-ring big" style="--pct:' + Math.round(p.rating) + '">' + Math.round(p.rating) + '</div>' +
      '<div class="grow"><b style="font-size:18px">' + esc(displayName(state.manager)) + '</b> <span class="badge gold">' + esc(mode.label) + '</span>' +
      '<div class="small muted">' + MG.managerGrade(p.rating) + ' • reputasi ' + Math.round(p.reputation) + '/100 • ' +
      esc(club(state.userClubId).name) + ' (' + esc(MG.leagueNameOf(state)) + ')</div>' +
      '<div class="small muted mt">' + ic('flag', 14) + ' ' +
      (state.national && state.national.coach
        ? 'Melatih Timnas ' + MG.nationalTeamName(state) + '.'
        : 'Undangan timnas mengikuti rating & peringkat FIFA; cek menu Timnas.') +
      '</div></div></div>' +
      '<p class="small muted mt">' + winPct + '% menang • ' + ppg + ' poin/laga • ' +
      p.promotions + ' promosi • ' + p.relegations + ' degradasi • disiplin finansial ' +
      Math.round(p.financeScore) + '/100</p>' +
      (state.gameMode === 'sandbox'
        ? '<h3>Mode Sandbox</h3><p class="small muted">Tidak bisa dipecat, Editor Data bebas, dana bisa ditambah kapan saja.</p>' +
          valBox('sandbox-amount', 'Jumlah dana tambahan', 50000000000, { steps: [],
            presets: [1e10, 2.5e10, 5e10, 1e11, 2.5e11, 5e11].map(function (v) {
              return [v, MG.fmtRp(v)]; }) }) +
          '<button class="btn gold mt" data-act="sandbox-funds">Tambah Dana</button>'
        : '') +
      '</div>';
    html += bpFold('Kartu Pelatih & Avatar', identityCardHtml() +
      '<div class="card"><h2>' + ic('award',20) + ' Avatar & Identitas</h2>' +
      identityEditorHtml(MG.ensureManagerIdentity(state), 'state') +
      '<p class="small muted mt">Lisensi naik lewat kursus/prestasi.</p></div>');
    html += bpFold('Lemari Trofi & Riwayat Karier', cabinetHtml());
    if (state.gameMode === 'story') {
      var ch = MG.storyChapter(state);
      html += bpFold('Mode Story', '<div class="card"><h2>Mode Story</h2>' + MG.STORY_CHAPTERS.map(function (c, i) {
        var done = (state.story.completed || []).some(function (x) { return x.id === c.id; });
        var current = ch && ch.id === c.id;
        return '<div class="offer-row"><b>' + (done ? '✓ ' : current ? '▶ ' : '') + esc(c.title) + '</b>' +
          '<div class="small muted">' + esc(c.desc) + ' Reward ' + MG.fmtRp(Math.round(c.reward * (state.financeScale || 1))) + '.</div></div>';
      }).join('') + (ch ? '' : '<p class="good mt">Semua bab selesai. Anda legenda hidup, bos.</p>') + '</div>');
    }
    html += bpFold('Pencapaian Manajer', achievementsHtml());
    html += bpFold('Pergerakan Rating Terakhir', '<div class="card"><h2>Pergerakan Rating Terakhir</h2>' +
      (p.ratingLog.length ? p.ratingLog.slice(0, 12).map(function (r) {
        return '<div class="newsitem"><span class="' + (r.delta >= 0 ? 'good' : 'bad') + '"><b>' + (r.delta >= 0 ? '+' : '') + r.delta + '</b></span> ' +
          esc(r.reason) + ' <span class="muted small">(rating ' + Math.round(r.rating) + ')</span></div>';
      }).join('') : '<p class="muted small">Mainkan laga pertama untuk mulai menggerakkan rating.</p>') + '</div>');
    return html + '</main>';
  }
  function h2hHtml(oppId) {
    var past = state.results.filter(function (r) {
      return (r.homeId === state.userClubId && r.awayId === oppId) || (r.homeId === oppId && r.awayId === state.userClubId);
    });
    if (!past.length) return '<p class="small muted mt">Belum bertemu musim ini.</p>';
    return '<p class="small muted mt">Head-to-head musim ini: ' + past.map(function (r) {
      return esc(club(r.homeId).short) + ' ' + r.homeGoals + '-' + r.awayGoals + ' ' + esc(club(r.awayId).short);
    }).join(' &middot; ') + '</p>';
  }
  var NEWS_FILTERS = [['semua','Semua'],['penting','Penting'],['belum','Belum Dibaca'],
    ['ringkasan','Ringkasan Mingguan'],
    ['hasil','Hasil'],['transfer','Transfer'],['dewan','Dewan'],['media','Media'],
    ['dunia','Dunia'],['story','Story'],['klub','Klub'],['scout','Scout'],['akademi','Akademi'],['timnas','Timnas']];
  function newsMeta(n) {
    return 'Musim ' + n.season + ' • ' + (n.md == null ? 'Pekan -' : MG.pekanLabel(n.md));
  }
  function newsHtml(n, compact, lead) {
    n = MG.normalizeNewsItem(state, n, 0);
    var iconName = { hasil:'trophy', transfer:'transfer', dewan:'briefcase', media:'news',
      dunia:'globe', story:'award', klub:'shield', scout:'search', akademi:'sprout', timnas:'flag', ringkasan:'scroll' }[n.cat] || 'info';
    var left = n.clubId && club(n.clubId) ? badge(n.clubId, 36)
      : '<span class="news-icon">' + ic(iconName, 20) + '</span>';
    // V2.9.3: berita transfer pemain bintang/wonderkid diberi ikon label.
    var tierIcon = '';
    if (n.cat === 'transfer' && MG.starInfoFor) {
      var starName = Object.keys(MG.STAR_RATINGS || {}).find(function (nm) {
        return String(n.title).indexOf(nm) >= 0 || String(n.body).indexOf(nm) >= 0;
      });
      if (starName) {
        var sinfo = MG.STAR_RATINGS[starName];
        tierIcon = ' <span class="badge star-badge tier-icon" role="img" aria-label="Pemain bintang" title="Pemain bintang">' + ic('star', 14) + '</span>';
        void sinfo;
      }
    }
    return '<button class="newsitem-v2 news-paper' + (lead ? ' news-lead' : '') + (n.read ? '' : ' unread') +
      (n.importance === 'penting' ? ' important' : '') + '" data-act="news-open" data-id="' + esc(n.id) + '">' +
      left + '<span class="grow"><span class="news-kicker">' + esc(MG.NEWS_CATS[n.cat] || n.cat) + '</span><span class="news-title">' + esc(n.title) + tierIcon + '</span>' +
      (compact ? '' : '<span class="news-body">' + esc(n.body) + '</span>') +
      '<span class="news-meta">' + esc(newsMeta(n)) + '</span></span>' +
      (n.read ? '' : '<span class="unread-dot" aria-label="belum dibaca"></span>') + '</button>';
  }
  function newsDetailModal(n) {
    n = MG.normalizeNewsItem(state, n, 0);
    modal = { kind: 'news', title: MG.NEWS_CATS[n.cat] || 'Berita',
      html: '<div class="news-detail-paper"><div class="news-kicker">' + esc(MG.NEWS_CATS[n.cat] || n.cat) + '</div><div class="flex">' + (n.clubId && club(n.clubId) ? badge(n.clubId, 52) : '') +
        '<div class="grow"><b class="news-detail-title">' + esc(n.title) + '</b>' +
        '<div class="small muted news-byline">' + esc(newsMeta(n)) + (n.importance === 'penting' ? ' • Penting' : '') + '</div></div></div>' +
        (n.cat === 'ringkasan' && n.digestItems
          ? '<div class="digest-groups mt">' +
            (n.digestCats || []).map(function (cat) {
              var rows = n.digestItems.filter(function (x) { return x.cat === cat; });
              return '<h3>' + esc(MG.NEWS_CATS[cat] || cat) + ' (' + rows.length + ')</h3>' +
                rows.map(function (x) {
                  return '<div class="digest-item"><b>' + esc(x.title) + '</b>' +
                    (x.body && x.body !== x.title
                      ? '<div class="small muted">' + esc(x.body) + '</div>' : '') +
                    '</div>';
                }).join('');
            }).join('') + '</div></div>'
          : '<p class="mt news-detail-body">' + esc(n.body) + '</p></div>') +
        (n.action ? '<button class="btn mt" data-act="news-action" data-id="' + esc(n.action.screen) + '">' +
          esc(n.action.label || 'Lihat') + '</button>' : '') +
        '<button class="btn secondary mt" data-act="close-modal">Tutup</button>' };
  }
  function seasonSummaryHtml() {
    var s = state.seasonSummary;
    function champRow(label, clubId, icon) {
      if (!clubId) return '';
      var c = club(clubId);
      return '<div class="season-row">' + badge(clubId, 40) +
        '<div class="grow"><span class="season-label">' + esc(label) +
        '</span><b class="player-name">' + esc(c ? c.name : clubId) +
        '</b></div>' + ic(icon || 'trophy', 20) + '</div>';
    }
    var champs = champRow(s.leagueName || 'Liga', s.champion) +
      champRow(s.cupName || 'Piala Domestik', s.cupWinner) +
      champRow('Apertura', s.aperturaChampion) +
      champRow('Clausura', s.clausuraChampion) +
      champRow('ASEAN', s.aseanWinner) +
      // V3.10: Libertadores/Sudamericana hanya dari continentalWinners
      // (jalur lama menambahkannya dua kali). Fallback summary lama
      // tanpa continentalWinners tetap menampilkan lib/suda sekali.
      (s.continentalWinners ? '' :
        champRow('Copa Libertadores', s.libWinner) +
        champRow('Copa Sudamericana', s.sudaWinner));
    if (s.continentalWinners && MG.CONTINENTAL_KEYS) {
      champs += MG.CONTINENTAL_KEYS.filter(function (k) {
        return s.continentalWinners[k];
      }).map(function (k) {
        var def = (MG.CONTINENTAL_DEFS || {})[k] || {};
        return champRow(def.short || (MG.CONTINENTAL_NAMES || {})[k] || k,
          s.continentalWinners[k]);
      }).join('');
    }
    if (s.worldCupChampion && MG.nationalTeam &&
        MG.nationalTeam(s.worldCupChampion)) {
      champs += '<div class="season-row">' +
        '<span class="club-badge procedural">' + ic('flag', 20) + '</span>' +
        '<div class="grow"><span class="season-label">Piala Dunia</span>' +
        '<b class="player-name">' +
        esc(MG.nationalTeam(s.worldCupChampion).name) + '</b></div>' +
        ic('trophy', 20) + '</div>';
    }
    var userClub = club(state.userClubId);
    var rating = Math.round((state.managerProfile || {}).rating || 55);
    function evalRow(label, value, ok) {
      return '<div class="season-row eval-row"><div class="grow">' +
        '<span class="season-label">' + esc(label) + '</span><b>' +
        esc(value) + '</b></div>' +
        '<span class="badge ' + (ok ? 'green' : 'red') + '">' +
        (ok ? 'Tercapai' : 'Kurang') + '</span></div>';
    }
    var html = '<div class="card season-finished"><h2>' + ic('flag',20) +
      ' Musim ' + s.season + ' Selesai</h2>' +
      '<div class="season-row user-result">' +
      badge(state.userClubId, 44) +
      '<div class="grow"><span class="season-label">Hasil Kamu</span>' +
      '<b class="player-name">' +
      esc(userClub ? userClub.name : state.userClubId) + '</b>' +
      '<span class="small muted">Finis peringkat ' + s.position +
      ' · target ' + s.targetPos + '</span></div>' +
      '<span class="badge ' + (s.targetMet ? 'green' : 'red') + '">' +
      (s.targetMet ? 'Target tercapai' : 'Target gagal') + '</span></div>' +
      (champs ? '<h3>Juara Kompetisi</h3><div class="season-rows">' +
        champs + '</div>' : '') +
      (s.topScorer
        ? '<h3>Top Skor</h3><div class="season-row">' +
          '<span class="club-badge procedural">' + ic('ball', 20) + '</span>' +
          '<div class="grow"><span class="season-label">Top skor liga</span>' +
          '<b class="player-name">' + esc(s.topScorer.name) + '</b>' +
          '<span class="small muted">' + esc(s.topScorer.club || '') +
          '</span></div><span class="badge gold">' + s.topScorer.goals +
          ' gol</span></div>' : '') +
      '<h3>Evaluasi Musim</h3><div class="season-rows">' +
      evalRow('Target peringkat', 'Peringkat ' + s.position + ' / target ' +
        s.targetPos, !!s.targetMet) +
      evalRow('Anggaran gaji', s.wageOk ? 'Terjaga' : 'Jebol', !!s.wageOk) +
      evalRow('Menit pemain U-21', String(s.youthMinutes || 0) + ' menit',
        !!s.youthOk) +
      '<div class="season-row eval-row"><div class="grow">' +
      '<span class="season-label">Rating manajer</span><b>' + rating +
      '/100 · ' + esc(MG.managerGrade(rating)) + '</b></div>' +
      ratingBadge(rating) + '</div>' +
      (s.continentalNextComps && s.continentalNextComps.length
        ? '<div class="season-row eval-row"><div class="grow">' +
          '<span class="season-label">Musim depan</span><b>Lolos ' +
          esc(s.continentalNextComps.map(function (k) {
            return (MG.CONTINENTAL_NAMES || {})[k] || k;
          }).join(' + ')) + '</b></div>' + ic('globe', 20) + '</div>'
        : '') +
      '</div>';
    if (state.jobOffers && state.jobOffers.length) {
      html += '<h3>Tawaran Kerja Musim Depan</h3>' +
        '<div class="season-offers">' + offersHtml() + '</div>' +
        '<button class="btn secondary mt" data-act="next-season">Tetap di Sini — Mulai Musim ' +
        (state.season + 1) + '</button>';
    } else {
      html += '<button class="btn mt" data-act="next-season">Mulai Musim ' +
        (state.season + 1) + '</button>';
    }
    return html + '</div>';
  }

  // ---------- Timnas Indonesia (V2.5.3) ----------
  function nationalFixtureRow(f) {
    var me = MG.nationalTeamName(state);
    var homeName = f.homeId === MG.nationalTeamId(state) ? me : f.opponentName;
    var awayName = f.awayId === MG.nationalTeamId(state) ? me : f.opponentName;
    return '<div class="listrow"><div class="grow"><b>' + esc(homeName) + ' vs ' + esc(awayName) + '</b>' +
      '<div class="small muted">' + esc(f.label) + ' • musim ' + f.season +
      (f.played ? '' : ' • FIFA matchday setelah ' + MG.pekanLabel(f.dueMd) + ' klub') + '</div></div>' +
      (f.played && f.result
        ? '<span class="badge">' + f.result.homeGoals + '-' + f.result.awayGoals +
          (f.result.penalties ? ' (pen. ' + f.result.penalties + ')' : '') + '</span>'
        : '<span class="badge gold">belum main</span>') + '</div>';
  }

  // Kartu Piala Dunia (V2.6.2): grup, bracket, juara; dunia latar bila
  // Indonesia tidak lolos. Dipakai tab Turnamen Timnas & Kompetisi.
  function worldCupHtml() {
    var nat = MG.ensureNational(state);
    var wc = nat.worldCup;
    var html = '<h3>' + ic('globe', 20) + ' Piala Dunia FIFA' +
      (wc ? ' ' + wc.season : '') + '</h3>';
    if (!wc) {
      return html + '<p class="small muted">Piala Dunia dimainkan di akhir siklus 4 musim ' +
        'bila ' + MG.nationalTeamName(state) + ' lolos kualifikasi (2 besar grup penentuan) ' +
        'Format adaptasi game: 32 tim, 8 grup, knockout satu laga. ' +
        'Bila tim Anda tidak lolos, turnamen tetap berjalan sebagai dunia latar.</p>';
    }
    html += '<p class="small muted">Format adaptasi game: 32 tim (UEFA 13, CONMEBOL 6, ' +
      'CAF 5, AFC 5, CONCACAF 3), 8 grup isi 4, 2 besar ke 16 besar, knockout satu laga ' +
      'tempat netral. Skuad lawan pemain generated berlabel. Tahap: <b>' +
      esc(wc.finished ? 'Selesai' : wc.stage) + '</b>' +
      (wc.indonesiaQualified
        ? ' • ' + esc(MG.nationalTeamName(state)) + ': <b>' + esc(wc.indonesiaStage) + '</b>'
        : ' • ' + esc(MG.nationalTeamName(state)) + ' tidak lolos (dunia latar)') + '.</p>';
    if (wc.champion) html += '<p>Juara Piala Dunia: <b>' +
      esc(MG.nationalTeam(wc.champion).name) + '</b>' +
      (wc.champion === MG.nationalTeamId(state) ? ' — TIM ANDA JUARA DUNIA, bos!' : '') + '</p>';
    var wcTabs = ['Grup', '16 Besar', 'Perempat Final', 'Semifinal', 'Final'];
    var wcFallback = wc.champion ? 'Final'
      : wc.ties.length ? wc.ties[wc.ties.length - 1].stage : 'Grup';
    var wcActive = bracketActiveTab('wc', wcTabs, wcFallback);
    html += bracketTabsHtml('wc', wcTabs, wcActive);
    if (wcActive === 'Grup') wc.groups.forEach(function (group, gi) {
      var table = MG.worldCupGroupTable(state, gi);
      var idnGroup = group.teams.indexOf(MG.nationalTeamId(state)) >= 0;
      if (idnGroup) {
        html += '<h3 class="mt">' + esc(group.name) + ' (grup ' + esc(MG.nationalTeamName(state)) + ')</h3>' +
          standingsTableHtml(table, { meId: MG.nationalTeamId(state),
            badgeHtml: function () { return ''; },
            name: function (t) { var team = MG.nationalTeam(t.id);
              return (team ? team.name : t.id) + (team ? ' (' + team.confed + ')' : ''); },
            legend: [{ color: '#22c55e', label: 'Lolos 16 besar', range: 'peringkat 1–2' }],
            zoneFor: function (i) { return i < 2 ? { color: '#22c55e', label: 'Lolos 16 besar' } : null; } });
      } else {
        html += '<p class="small"><b>' + esc(group.name) + ':</b> ' + table.map(function (t, i) {
          var team = MG.nationalTeam(t.id);
          return (i + 1) + '. ' + esc(team ? team.name : t.id) + ' (' + t.pts + ')';
        }).join(' • ') + '</p>';
      }
    });
    if (wcActive !== 'Grup') {
      var wcTies = wc.ties.filter(function (t) { return t.stage === wcActive; });
      var wcExpected = { '16 Besar': 8, 'Perempat Final': 4,
        'Semifinal': 2, 'Final': 1 }[wcActive] || wcTies.length;
      html += '<h3 class="mt">' + wcActive + ' Piala Dunia</h3>' +
        wcTies.map(function (t) {
          var mine = t.homeId === MG.nationalTeamId(state) ||
            t.awayId === MG.nationalTeamId(state);
          return '<div class="match-row' + (mine ? ' mine' : '') + '">' +
            '<span class="match-team home"><span>' +
            esc(MG.nationalTeam(t.homeId).name) + '</span></span>' +
            '<span class="match-score">' +
            (t.played ? '<b>' + t.homeGoals + '-' + t.awayGoals + '</b>' : 'vs') +
            '</span><span class="match-team away"><span>' +
            esc(MG.nationalTeam(t.awayId).name) + '</span></span>' +
            ((t.penalties || t.winner)
              ? '<span class="match-note small muted">' +
                esc([t.penalties ? 'pen. ' + t.penalties : '',
                  t.winner ? 'lolos: ' + MG.nationalTeam(t.winner).name : '']
                  .filter(Boolean).join(' • ')) + '</span>' : '') +
            '</div>';
        }).join('');
      for (var wcTbd = wcTies.length; wcTbd < wcExpected; wcTbd++)
        html += tbdRowHtml(wcActive);
    }
    return html;
  }
  function nationalFlagHtml(teamId, size) {
    var cid = MG.nationalCountryId ? MG.nationalCountryId(teamId) : null;
    return cid ? MG.flagImg(cid, size) : '';
  }
  var nationalDataRequested = {};
  function viewTimnas() {
    var nat = MG.ensureNational(state);
    // V2.9.6 pool timnas negara lain memakai pemain asli katalog:
    // muat data skuad liga negara itu sekali, lalu render ulang.
    var natCountry = MG.nationalCountryId(MG.nationalTeamId(state));
    if (natCountry && MG.loadSquadData && MG.leaguesInCountry &&
        !nationalDataRequested[natCountry]) {
      nationalDataRequested[natCountry] = true;
      MG.loadSquadData(MG.leaguesInCountry(natCountry).map(function (l) {
        return l.id;
      }), function () { if (screen === 'timnas') render(); });
    }
    var next = MG.nextNationalFixture(state);
    var valid = MG.nationalSquadValid(state);
    var meTeam = MG.nationalTeam(MG.nationalTeamId(state));
    // V3.0.1: belum ada undangan diterima = halaman netral. Tidak ada
    // timnas default (termasuk Indonesia) yang ditampilkan sebagai
    // tim Anda; identitas tim hanya muncul setelah undangan diterima.
    // Save lama yang sudah melatih timnas tidak diubah.
    var html = '<main class="bp-page bp-national">' + bpHead('Sepak bola internasional', 'Timnas', nat.coach ? 'Ranking ' + nat.ranking : 'Belum melatih') + (nat.coach
      ? '<div class="card bp-focus"><div class="flex">' +
        nationalFlagHtml(meTeam.id, 64) +
        '<div class="grow"><h2 style="margin:0">Timnas ' + esc(meTeam.name) + '</h2>' +
        '<div class="small muted">Pelatih: <b>' + esc(displayName(state.manager)) +
        '</b> (sejak musim ' + nat.sinceSeason +
        ', rangkap jabatan dengan klub) • ' + esc(meTeam.confed) +
        ' • Siklus musim ini: ' +
        esc(MG.nationalCycleLabel(state.season, state)) + '</div></div></div>' +
        '<div class="mt">' + kpi([
          ['Ranking FIFA', nat.ranking, Math.round(nat.points) + ' poin'],
          ['Federasi', Math.round(nat.federationConfidence) + '%', nat.pressure ? 'Tekanan: ' + nat.pressure : 'Aman'],
          ['Target', nat.target, ''],
          ['Skuad', valid.size + ' pemain', valid.ok ? 'Valid 23-26' : valid.problems[0] || '']
        ]) + '</div>' +
        '<div class="meter"><i class="' + (nat.federationConfidence < 30 ? 'low' : nat.federationConfidence < 55 ? 'mid' : '') +
        '" style="width:' + Math.round(nat.federationConfidence) + '%"></i></div></div>'
      : '<div class="card"><div class="flex">' + ic('flag', 40) +
        '<div class="grow"><h2 style="margin:0">Timnas</h2>' +
        '<div class="small muted">Anda belum melatih timnas. Kursi pelatih ' +
        'timnas hanya datang lewat undangan federasi selama karier, ' +
        'mengikuti rating manajer &amp; peringkat FIFA.</div></div></div></div>');

    if (nat.offers && nat.offers.length && !nat.coach) {
      html += '<div class="card attention"><h2>' + ic('flag', 20) +
        ' Undangan Melatih Timnas</h2>' +
        '<p class="small muted">Federasi menilai rating manajer + peringkat FIFA: ' +
        'negara kuat hanya mengundang pelatih berating tinggi. Pilih satu, ' +
        'peran berjalan bersamaan dengan karier klub.</p>' +
        nat.offers.map(function (o) {
          var t = MG.nationalTeam(o.teamId);
          return '<div class="listrow"><div class="grow">' +
            '<span class="staff-nat">' + nationalFlagHtml(o.teamId, 22) +
            '<b>Timnas ' + esc(t.name) + '</b></span>' +
            '<div class="small muted">Ranking FIFA ' + t.rank + ' • kekuatan ' +
            t.strength + ' • ' + esc(t.confed) + ' • syarat rating ' +
            (o.requiredRating || MG.nationalRequiredRating(t)) + ' • ' +
            esc(o.reason) + ' • target: <b>' + esc(o.target) + '</b></div></div>' +
            '<div class="flex"><button class="btn gold" data-act="national-accept" data-id="' +
            esc(o.teamId) + '">Terima</button>' +
            '<button class="btn secondary" data-act="national-decline" data-id="' +
            esc(o.teamId) + '">Tolak</button></div></div>';
        }).join('') + '</div>';
    } else if (!nat.coach) {
      var elig = MG.nationalOfferEligible(state);
      var invites = MG.nationalInvitations ? MG.nationalInvitations(state) : [];
      html += '<div class="card"><h2>' + ic('flag', 20) + ' Kursi Pelatih Timnas</h2>' +
        '<p class="small muted">Status Anda: ' + esc(elig.reason) + '. ' +
        (invites.length
          ? 'Negara yang bisa mengundang Anda sekarang: ' +
            invites.map(function (i) { return esc(i.teamName); }).join(', ') +
            '. Undangan resmi datang pada evaluasi federasi musim ini.'
          : 'Belum ada negara yang syarat ratingnya Anda penuhi; negara kecil ' +
            'syaratnya lebih rendah, negara kuat butuh rating tinggi. ' +
            'Naikkan rating lewat hasil klub.') +
        ' Jadwal dan hasil timnas tetap berjalan di bawah pelatih federasi.</p></div>';
    }

    if (!nat.coach) return html + '</main>';
    var tabs = [['ringkasan', 'Ringkasan'], ['skuad', 'Skuad Panggilan'],
      ['jadwal', 'Jadwal & Hasil'], ['turnamen', 'Turnamen'], ['caps', 'Caps & Gol']];
    html += '<div class="card"><div class="flex">' + tabs.map(function (t) {
      return '<button class="btn small' + (nationalTab === t[0] ? '' : ' secondary') +
        '" data-act="national-tab" data-id="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';

    if (nationalTab === 'ringkasan') {
      html += '<h3>Laga Berikutnya</h3>' + (next ? nationalFixtureRow(next) +
        '<p class="small muted mt">Kekuatan lawan ' + (MG.nationalTeam(next.opponentId) || {}).strength +
        ' (ranking ' + (MG.nationalTeam(next.opponentId) || {}).rank + '). Skuad lawan adalah pemain generated berlabel; ' +
        'skuad ' + esc(meTeam.name) + ' diambil dari database game.</p>' +
        (nat.coach
          ? '<button class="btn mt" data-act="national-play">' + ic('play', 18) +
            ' Main Laga Timnas Sekarang</button>' +
            '<p class="small muted mt">Boleh dimainkan sekarang, atau biarkan berjalan otomatis saat FIFA matchday tiba ' +
            '(setelah ' + MG.pekanLabel(next.dueMd) + ' klub). Pemain kembali ke klub dengan risiko lelah/cedera yang transparan.</p>'
          : '<p class="small muted mt">Laga dimainkan otomatis oleh pelatih federasi pada FIFA matchday.</p>')
        : '<p class="muted small">Tidak ada laga timnas tersisa musim ini.</p>');
      if (nat.coach) {
        html += '<h3>Taktik ' + esc(meTeam.name) + '</h3><div class="grid grid2">' +
          '<div><label>Formasi</label><select id="nat-formation">' +
          Object.keys(MG.FORMATIONS).map(function (f) {
            return '<option value="' + f + '"' + (nat.tactics.formation === f ? ' selected' : '') + '>' + f + '</option>';
          }).join('') + '</select></div>' +
          '<div><label>Mentalitas</label><select id="nat-mentality">' +
          [['bertahan', 'Bertahan'], ['seimbang', 'Seimbang'], ['menyerang', 'Menyerang']].map(function (o) {
            return '<option value="' + o[0] + '"' + (nat.tactics.mentality === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
          }).join('') + '</select></div></div>' +
          '<div class="flex mt"><button class="btn secondary" data-act="national-tactics">Simpan Taktik Timnas</button>' +
          '<button class="btn secondary" data-act="national-resign">Mundur dari Timnas</button></div>';
      }
      html += '<h3>Hasil Terakhir</h3>' + (nat.results.length
        ? nat.results.slice(0, 5).map(function (r) {
            return '<div class="listrow"><div class="grow"><b>' + esc(meTeam.name) + ' ' +
              (r.homeId === meTeam.id ? r.homeGoals + '-' + r.awayGoals : r.awayGoals + '-' + r.homeGoals) +
              ' ' + esc(r.opponentName) + '</b><div class="small muted">' + esc(r.label) +
              (r.scorers && r.scorers.length ? ' • Gol: ' + esc(r.scorers.join(', ')) : '') +
              ' • ranking ' + r.rankingAfter + '</div></div></div>';
          }).join('')
        : '<p class="muted small">Belum ada hasil timnas.</p>');
      if (nat.history.length) {
        html += '<h3>Riwayat Turnamen</h3>' + nat.history.slice(0, 6).map(function (h) {
          return '<p class="small">• Musim ' + h.season + ' — ' + esc(h.summary) + '</p>';
        }).join('');
      }
    } else if (nationalTab === 'skuad') {
      var entries = MG.nationalSquadEntries(state);
      html += '<h3>Skuad Panggilan (' + entries.length + '/23-26)</h3>' +
        '<p class="small ' + (valid.ok ? 'good' : 'warn') + '">' + (valid.ok
          ? 'Skuad valid: GK ' + valid.counts.GK + ', DF ' + valid.counts.DF + ', MF ' + valid.counts.MF + ', FW ' + valid.counts.FW + '.'
          : 'Belum valid: ' + esc(valid.problems.join('; ')) + '.') + '</p>' +
        (nat.coach ? '<button class="btn secondary small mt" data-act="national-autopick">Auto-Pick Skuad Terbaik</button>' : '') +
        (entries.length ? '<div class="tablewrap mt"><table><tr><th>Pemain</th><th>Pos</th><th>Rating</th><th>Klub</th><th>Caps</th>' +
          (nat.coach ? '<th></th>' : '') + '</tr>' +
          entries.slice().sort(function (a, b) {
            return (MG.POS_ORDER[a.player.pos] || 9) - (MG.POS_ORDER[b.player.pos] || 9) || b.player.rating - a.player.rating;
          }).map(function (e) {
            var cap = nat.caps[e.player.id];
            return '<tr><td><b>' + esc(e.player.name) + '</b>' + saleBadges(e.player) + '<br><span class="small muted">' +
              e.player.age + ' th • ' + esc(e.label) + '</span></td>' +
              '<td>' + e.player.pos + '</td><td>' + ratingBadge(e.player.rating) + '</td>' +
              '<td>' + esc(e.clubName) + '</td><td>' + (cap ? cap.caps + ' / ' + cap.goals + ' gol' : '0') + '</td>' +
              (nat.coach ? '<td><button class="btn secondary small" data-act="national-toggle" data-id="' +
                esc(e.player.id) + '">Coret</button></td>' : '') + '</tr>';
          }).join('') + '</table></div>'
          : '<p class="muted small mt">Belum ada pemain dipanggil. Pakai Auto-Pick atau panggil manual dari pool di bawah.</p>');
      if (nat.coach) {
        var pool = MG.nationalPool(state, { pos: nationalPos || null, q: nationalQ || null })
          .filter(function (e) { return nat.squad.indexOf(e.player.id) < 0; }).slice(0, 60);
        var poolInfo = MG.nationalPoolInfo(state);
        html += '<h3>Pool Pemain ' + esc(meTeam.name) + '</h3>' +
          '<p class="small muted">' + esc(poolInfo.label) + ' ' +
          'Pemain cedera tidak bisa dipanggil; moral sangat rendah bisa menolak panggilan.</p>' +
          '<div class="flex mt"><select id="nat-pos" class="grow">' +
          [['', 'Semua posisi'], ['GK', 'Kiper'], ['DF', 'Bek'], ['MF', 'Gelandang'], ['FW', 'Penyerang']].map(function (o) {
            return '<option value="' + o[0] + '"' + (nationalPos === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
          }).join('') + '</select>' +
          '<input id="nat-q" class="grow" placeholder="Cari pemain / klub..." value="' + esc(nationalQ) + '">' +
          '<button class="btn secondary" style="width:auto" data-act="national-filter">Filter</button></div>' +
          '<div class="tablewrap mt"><table><tr><th>Pemain</th><th>Pos</th><th>Rating</th><th>Form</th><th>Klub</th><th></th></tr>' +
          pool.map(function (e) {
            return '<tr><td><b>' + esc(e.player.name) + '</b>' + saleBadges(e.player) + '<br><span class="small muted">' + e.player.age +
              ' th • potensial ' + attrNum(e.player.potential) + ' • ' + esc(e.label) + '</span></td>' +
              '<td>' + e.player.pos + '</td><td>' + ratingBadge(e.player.rating) + '</td>' +
              '<td>' + attrNum(Math.round(e.player.form || 65)) + '</td><td>' + esc(e.clubName) + '</td>' +
              '<td><button class="btn small" data-act="national-toggle" data-id="' + esc(e.player.id) + '"' +
              (e.player.injury > 0 ? ' disabled' : '') + '>' +
              (e.player.injury > 0 ? 'Cedera' : 'Panggil') + '</button></td></tr>';
          }).join('') + '</table></div>' +
          (pool.length >= 60 ? '<p class="small muted mt">Menampilkan 60 teratas; pakai filter untuk mempersempit.</p>' : '');
      }
      if (nat.declined.length) {
        html += '<h3>Menolak Panggilan</h3>' + nat.declined.slice(0, 5).map(function (d) {
          return '<p class="small">• ' + esc(d.name) + ' (musim ' + d.season + ') — ' + esc(d.reason) + '</p>';
        }).join('');
      }
    } else if (nationalTab === 'jadwal') {
      var seasonFixtures = nat.fixtures.filter(function (f) { return f.season === state.season; })
        .sort(function (a, b) { return a.slot - b.slot; });
      html += '<h3>Jadwal Musim ' + state.season + '</h3>' +
        '<p class="small muted">8 jendela FIFA matchday di sela kalender klub; jadwal klub tidak digeser.</p>' +
        seasonFixtures.map(nationalFixtureRow).join('') +
        '<h3>Hasil</h3>' + (nat.results.length ? nat.results.slice(0, 15).map(function (r) {
          return '<div class="listrow"><div class="grow"><b>' + esc(meTeam.name) + ' ' +
            (r.homeId === meTeam.id ? r.homeGoals + '-' + r.awayGoals : r.awayGoals + '-' + r.homeGoals) +
            ' ' + esc(r.opponentName) + '</b><div class="small muted">' + esc(r.label) + ' • musim ' + r.season +
            (r.scorers && r.scorers.length ? ' • Gol: ' + esc(r.scorers.join(', ')) : '') + '</div></div>' +
            '<span class="badge">ranking ' + r.rankingAfter + '</span></div>';
        }).join('') : '<p class="muted small">Belum ada hasil.</p>');
    } else if (nationalTab === 'turnamen') {
      var compKeys = Object.keys(nat.comps).filter(function (k) { return nat.comps[k].group; });
      html += compKeys.length ? compKeys.map(function (k) {
        var comp = nat.comps[k];
        var table = MG.nationalGroupTable(state, k);
        return '<h3>' + esc(comp.label || MG.NATIONAL_COMP_LABEL[k] || k) + ' — ' + esc(comp.stage) +
          (comp.finished ? ' (selesai)' : '') + '</h3>' +
          standingsTableHtml(table, { meId: meTeam.id,
            badgeHtml: function () { return ''; },
            name: function (t) { var team = MG.nationalTeam(t.id); return team ? team.name : t.id; },
            zoneFor: function (i) { return i < 2 ? { color: '#22c55e', label: 'Zona lolos' } : null; },
            legend: [{ color: '#22c55e', label: 'Zona lolos', range: 'peringkat 1–2' }] }) +
          (['asian', 'aff', 'continental'].indexOf(k) >= 0
            ? nationalBracketHtml(k) : '');
      }).join('') : '<p class="muted small">Belum ada grup turnamen aktif.</p>';
      html += worldCupHtml();
      html += '<p class="small muted mt">Siklus 4 musim ' + esc(meTeam.name) + ': ' +
        [0, 1, 2, 3].map(function (i) {
          return esc(MG.nationalCycleLabel(2026 + i, state));
        }).join(', ') + ', lalu turnamen Piala Dunia. Undian grup mengikuti ' +
        'kekuatan dan ranking; target federasi berubah per turnamen.</p>' +
        (nat.worldCupQualified ? '<p class="good"><b>' + esc(meTeam.name) +
          ' lolos Piala Dunia siklus ini.</b></p>' : '') +
        (nat.history.length ? '<h3>Riwayat</h3>' + nat.history.map(function (h) {
          return '<p class="small">• Musim ' + h.season + ' — ' + esc(h.summary) + '</p>';
        }).join('') : '');
    } else {
      var caps = Object.keys(nat.caps).map(function (id) { return nat.caps[id]; })
        .sort(function (a, b) { return b.caps - a.caps || b.goals - a.goals; });
      html += '<h3>Caps & Gol Timnas</h3>' + (caps.length
        ? '<div class="tablewrap"><table><tr><th>Pemain</th><th>Caps</th><th>Gol</th><th>Assist</th><th>Terakhir</th></tr>' +
          caps.slice(0, 40).map(function (c) {
            return '<tr><td><b>' + esc(c.name) + '</b></td><td>' + c.caps + '</td><td>' + c.goals +
              '</td><td>' + c.assists + '</td><td>' + (c.lastSeason || '-') + '</td></tr>';
          }).join('') + '</table></div>'
        : '<p class="muted small">Belum ada pemain yang mencatat caps di karier ini.</p>');
    }
    html += '</div>';
    return html + '</main>';
  }

  // ---------- Skuat ----------
  // V2.8.2: badge kecil status jual/pinjaman, konsisten di semua daftar.
  // V2.9.3 label ikon: bintang (star) & wonderkid (sparkles), definisi
  // tunggal MG.playerTier. Dipakai semua halaman lewat saleBadges +
  // akademi/timnas/shortlist/berita transfer.
  function tierBadges(p) {
    if (!p || !MG.playerTier) return '';
    var t = MG.playerTier(p), out = '';
    // V2.9.11: ikon saja, tanpa teks Bintang/Wonderkid di sampingnya;
    // makna tetap di title + aria-label untuk aksesibilitas.
    if (t.star) out += ' <span class="badge star-badge tier-icon" role="img" aria-label="Pemain bintang" title="Pemain bintang: rating 85+ atau megabintang dunia">' + ic('star', 14) + '</span>';
    if (t.wonderkid) out += ' <span class="badge wonder-badge tier-icon" role="img" aria-label="Wonderkid" title="Wonderkid: umur 21 ke bawah, potensi 86+">' + ic('sparkles', 14) + '</span>';
    return out;
  }
  function saleBadges(p, opts) {
    var out = tierBadges(p);
    // V2.9.10: ikon kondisi konsisten di SEMUA daftar pemain lewat
    // jalur tunggal ini. Pemain pratinjau katalog (belum aktif di
    // save) tidak diberi kondisi karangan.
    if (p && !(opts && opts.preview) && p.fitness != null) out += conditionBadge(p);
    if (p.notForSale) out += ' <span class="badge sale-badge not-for-sale-badge" title="' +
      esc(p.notForSaleReason || 'Tidak dijual') + '">' + ic('ban', 12) +
      ' Tidak Dijual</span>';
    else if (p.listed) out += ' <span class="badge sale-badge">' + ic('tag', 12) + ' Dijual</span>';
    else if (p.transferRequest) out += ' <span class="badge sale-badge warn-badge">' + ic('tag', 12) + ' Minta Dijual</span>';
    if (p.loanFrom) out += ' <span class="badge gold">' + ic('transfer', 12) + ' Pinjaman</span>';
    if (p.loanOutClubId) out += ' <span class="badge gold">' + ic('transfer', 12) + ' Dipinjamkan</span>';
    return out;
  }
  // V2.9.11 kartu keterangan pemain: grid chip/kotak kecil berlabel,
  // menggantikan teks polos "a • b • c" yang menumpuk. Satu helper
  // untuk scouting/marketplace/transfer/pencarian global/skuad/modal.
  var NAT_TO_COUNTRY = { IDN:'ID', MAS:'MY', THA:'TH', VIE:'VN', VNM:'VN',
    SIN:'SG', SGP:'SG', PHI:'PH', PHL:'PH', JPN:'JP', KOR:'KR', KSA:'SA',
    SAU:'SA', AUS:'AU', ENG:'EN', ESP:'ES', ITA:'IT', GER:'DE', DEU:'DE',
    FRA:'FR', NED:'NL', NLD:'NL', POR:'PT', PRT:'PT', BEL:'BE', BRA:'BR',
    ARG:'AR', URU:'UY', URY:'UY', CHI:'CL', CHL:'CL', COL:'CO', USA:'US' };
  function factChip(icon, label, valueHtml) {
    return '<span class="fact-chip">' + (icon ? ic(icon, 13) : '') +
      '<span class="fact-label">' + esc(label) + '</span>' +
      '<b class="fact-value">' + valueHtml + '</b></span>';
  }
  function playerFactsHtml(p, opts) {
    if (!p) return '';
    opts = opts || {};
    var chips = [];
    if (opts.rating != null) chips.push(factChip('chart', 'Rating', attrNum(opts.rating)));
    if (p.pos) chips.push(factChip('tactics', 'Posisi',
      esc(p.pos) + (p.number ? ' #' + p.number : '')));
    // V3.13: pot null eksplisit = belum terungkap, jangan fallback
    // ke p.potential (bocor di modal pemain belum di-scout).
    var pot = 'pot' in opts ? opts.pot : p.potential;
    if (pot != null && pot !== '' && pot !== '??')
      chips.push(factChip('trend', 'Pot', attrNum(pot)));
    if (opts.scoutLevel != null)
      chips.push(factChip('search', 'Scout', esc(opts.scoutLevel) + '%'));
    if (p.age != null) chips.push(factChip('calendar', 'Umur', esc(p.age) + ' th'));
    if (p.nat) {
      var cid = NAT_TO_COUNTRY[String(p.nat).toUpperCase()] ||
        (MG.countryById && MG.countryById(p.nat) ? p.nat : null);
      var country = cid && MG.countryById ? MG.countryById(cid) : null;
      chips.push(factChip(null, 'Negara',
        (country ? MG.flagImg(cid, 18) + ' ' : '') +
        esc(country ? country.name : p.nat)));
    }
    if (opts.clubId === 'free') {
      chips.push(factChip('tag', 'Klub', 'Bebas transfer'));
    } else if (opts.clubId || opts.clubName) {
      var cname = opts.clubName ||
        (opts.clubId && club(opts.clubId) ? club(opts.clubId).name : opts.clubId);
      chips.push(factChip(null, 'Klub',
        (opts.clubId && club(opts.clubId) ? badge(opts.clubId, 18) + ' ' : '') +
        esc(cname)));
    }
    if (p.value != null) chips.push(factChip('coins', 'Nilai', MG.fmtRp(p.value)));
    if (p.wage != null) chips.push(factChip('wallet', 'Gaji', MG.fmtRp(p.wage) + '/bln'));
    if (p.contract != null)
      chips.push(factChip('scroll', 'Kontrak', esc(p.contract) + ' musim'));
    if (opts.extra) chips = chips.concat(opts.extra);
    if (!chips.length) return '';
    return '<span class="player-facts' + (opts.compact ? ' compact' : '') +
      '">' + chips.join('') + '</span>';
  }
  // V2.9.5 ikon status kondisi dinamis (kelelahan/prima/moral dll).
  function conditionBadge(p) {
    if (!MG.playerCondition) return '';
    var c = MG.playerCondition(p);
    // V3.11: label kondisi hanya bila bermasalah; Fit/Prima diam saja.
    if (['fit', 'prima'].indexOf(c.key) >= 0) return '';
    var cls = c.key === 'kelelahan' || c.key === 'cedera' || c.key === 'skorsing'
      ? 'badge red' : c.key === 'lelah' || c.key === 'moral-rendah'
      ? 'badge gold' : 'badge green';
    return ' <span class="' + cls + ' cond-badge" title="Kondisi: ' + esc(c.label) +
      ' (bugar ' + Math.round(p.fitness == null ? 90 : p.fitness) + '%, moral ' +
      Math.round(p.morale || 65) + ', form ' + Math.round(p.form || 65) + ')">' +
      ic(c.icon, 12) + ' ' + esc(c.label) + '</span>';
  }
  function valueTrendHtml(p) {
    if (!p.valueTrendPct) return '';
    var up = p.valueTrendPct > 0;
    return ' <span class="' + (up ? 'good' : 'bad') + '">' +
      (up ? '▲' : '▼') + Math.abs(p.valueTrendPct) + '%</span>';
  }
  function squadNumberModal(p) {
    var squad = MG.ensureSquadNumbers ? MG.ensureSquadNumbers(state)
      : state.clubs[state.userClubId].squad;
    var used = {};
    squad.forEach(function (x) { if (x.id !== p.id) used[x.number] = x.name; });
    var options = '';
    for (var n = 1; n <= 99; n++) {
      options += '<option value="' + n + '"' + (p.number === n ? ' selected' : '') +
        (used[n] ? ' disabled' : '') + '>' + n +
        (used[n] ? ' — ' + esc(used[n]) : '') + '</option>';
    }
    modal = { kind: 'dialog', title: 'Nomor Punggung',
      html: '<p><b>' + esc(p.name) + '</b></p>' +
        '<label>Nomor punggung<select id="squad-number" aria-label="Nomor punggung">' +
        options + '</select></label>' +
        '<p class="small muted mt">Nomor harus unik dalam skuat. Nomor yang sudah dipakai pemain lain tidak bisa dipilih.</p>',
      footer: '<button class="btn secondary" data-act="close-modal">Batal</button>' +
        '<button class="btn" data-act="squad-number-save" data-id="' + p.id + '">Simpan</button>' };
  }
  // V3.2 status regulasi skuat: asing/lokal/maksimum + peringatan.
  // Backend MG.squadRuleStatus dipakai bila ada (bentuk dinormalisasi
  // defensif); fallback hitung dari kewarganegaraan vs negara klub.
  function squadRuleHtml(squad) {
    var st = null;
    if (MG.squadRuleStatus) {
      try { st = MG.squadRuleStatus(state, state.userClubId); } catch (e) { st = null; }
      if (!st || typeof st !== 'object') {
        try { st = MG.squadRuleStatus(state); } catch (e2) { st = null; }
      }
    }
    st = st || {};
    var counts = st.counts || {}, rule = st.rule || {};
    function pick() {
      for (var i = 0; i < arguments.length; i++) {
        if (counts[arguments[i]] != null) return counts[arguments[i]];
        if (rule[arguments[i]] != null) return rule[arguments[i]];
        if (st[arguments[i]] != null) return st[arguments[i]];
      }
      return null;
    }
    var myClub = club(state.userClubId);
    var homeCountry = myClub ? myClub.country : state.countryId;
    var local = 0, foreign = 0;
    squad.forEach(function (pl) {
      var cid = NAT_TO_COUNTRY[String(pl.nat || '').toUpperCase()] || pl.nat;
      if (cid === homeCountry || pl.homegrown && !pl.nat) local++;
      else foreign++;
    });
    var total = pick('registered', 'total', 'squadSize', 'count', 'size');
    if (total == null) total = squad.length;
    var foreignN = pick('foreign', 'foreignCount', 'foreigners', 'asing');
    if (foreignN == null) foreignN = foreign;
    var localN = pick('local', 'localCount', 'locals', 'lokal', 'homegrown');
    if (localN == null) localN = local;
    var maxForeign = pick('maxForeign', 'foreignLimit', 'maxAsing', 'foreignMax');
    var maxSquad = pick('maxSquad', 'squadLimit', 'maxTotal', 'max', 'limit');
    var minLocal = pick('minLocal', 'localMin', 'minHomegrown');
    var warnings = [];
    if (Array.isArray(st.violations)) warnings = st.violations.slice();
    if (Array.isArray(st.warnings)) warnings = warnings.concat(st.warnings);
    if (st.warning) warnings.push(st.warning);
    if (st.message && (st.ok === false || st.compliant === false))
      warnings.push(st.message);
    if (maxForeign != null && foreignN > maxForeign)
      warnings.push('Pemain asing ' + foreignN + ' melebihi batas ' + maxForeign + '.');
    if (maxSquad != null && total > maxSquad)
      warnings.push('Skuat ' + total + ' melebihi maksimum ' + maxSquad + ' pemain.');
    if (minLocal != null && localN < minLocal)
      warnings.push('Pemain lokal ' + localN + ' di bawah minimum ' + minLocal + '.');
    warnings = warnings.filter(function (w, i) {
      return w && warnings.indexOf(w) === i;
    });
    function cell(label, value, bad) {
      return '<div class="rule-cell' + (bad ? ' rule-bad' : '') +
        '"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>';
    }
    return '<section class="squad-rules' + (warnings.length ? ' has-warning' : '') +
      '" aria-label="Status regulasi skuat"><h3>' + ic('shield', 18) +
      ' Regulasi Skuat</h3><div class="rule-grid">' +
      cell('Total', total + (maxSquad != null ? ' / maks ' + maxSquad : ''),
        maxSquad != null && total > maxSquad) +
      cell('Asing', foreignN + (maxForeign != null ? ' / maks ' + maxForeign : ''),
        maxForeign != null && foreignN > maxForeign) +
      cell('Lokal', localN + (minLocal != null ? ' / min ' + minLocal : ''),
        minLocal != null && localN < minLocal) +
      cell('Status', warnings.length ? 'Peringatan' : 'Aman', !!warnings.length) +
      '</div>' +
      (warnings.length
        ? warnings.map(function (w) {
            return '<p class="rule-warning">' + ic('alert', 15) + ' ' +
              esc(typeof w === 'string' ? w : (w.label || w.message || w)) + '</p>';
          }).join('')
        : '<p class="small muted">Sesuai regulasi liga saat ini.</p>') +
      '</section>';
  }
  function viewSkuat() {
    if (MG.ensureSquadNumbers) MG.ensureSquadNumbers(state);
    var squad = state.clubs[state.userClubId].squad.slice().sort(function (a, b) {
      return MG.POS_ORDER[a.pos] - MG.POS_ORDER[b.pos] || b.rating - a.rating;
    });
    var expiring = MG.expiringContracts ? MG.expiringContracts(state) : [];
    var allSquad = squad;
    var q = skuatQ.trim().toLowerCase();
    squad = squad.filter(function (p) {
      var group = MG.positionGroup(p.pos);
      var statusOk = skuatFilter === 'semua' || group === skuatFilter ||
        (skuatFilter === 'cedera' && (p.injury > 0 || p.suspension > 0)) ||
        (skuatFilter === 'kontrak' && p.contract <= 1) ||
        (skuatFilter === 'muda' && p.age <= 21);
      return statusOk && (!q || p.name.toLowerCase().indexOf(q) >= 0 ||
        String(p.pos).toLowerCase().indexOf(q) >= 0 ||
        String(p.number) === q);
    });
    if (skuatSort === 'rating') squad.sort(function(a,b){return b.rating-a.rating;});
    else if (skuatSort === 'umur') squad.sort(function(a,b){return a.age-b.age || b.rating-a.rating;});
    else if (skuatSort === 'kontrak') squad.sort(function(a,b){return a.contract-b.contract || b.rating-a.rating;});
    else if (skuatSort === 'bugar') squad.sort(function(a,b){return b.fitness-a.fitness;});
    var avgRating = allSquad.length ? Math.round(allSquad.reduce(function(a,p){return a+p.rating;},0)/allSquad.length) : 0;
    var fitCount = allSquad.filter(function(p){return !(p.injury>0||p.suspension>0);}).length;
    function opt(v,label,cur){return '<option value="'+v+'"'+(cur===v?' selected':'')+'>'+label+'</option>';}
    var html = '<main class="bp-page bp-squad"><header class="bp-page-head"><div><p class="bp-eyebrow">Tim utama</p><h1>Skuat</h1></div><span class="bp-head-badge">'+allSquad.length+' pemain</span></header>' +
      '<section class="bp-stat-strip" aria-label="Ringkasan skuat">' +
      '<div><span>Rating rata-rata</span><b>'+avgRating+'</b></div><div><span>Siap main</span><b>'+fitCount+'</b></div>' +
      '<div><span>Kontrak habis</span><b>'+expiring.length+'</b></div></section>' +
      '<section class="card bp-tools" aria-label="Cari dan saring pemain"><label class="bp-search"><span>Cari pemain</span>' +
      '<input id="skuat-q" type="search" value="'+esc(skuatQ)+'" placeholder="Nama, posisi, nomor" autocomplete="off"></label>' +
      '<div class="bp-tool-grid"><label><span>Filter</span><select id="skuat-filter">' +
      opt('semua','Semua',skuatFilter)+opt('GK','Kiper',skuatFilter)+opt('DF','Bek',skuatFilter)+opt('MF','Gelandang',skuatFilter)+opt('FW','Penyerang',skuatFilter)+opt('cedera','Cedera/skorsing',skuatFilter)+opt('kontrak','Kontrak habis',skuatFilter)+opt('muda','U21',skuatFilter) +
      '</select></label><label><span>Urutkan</span><select id="skuat-sort">' +
      opt('posisi','Posisi',skuatSort)+opt('rating','Rating',skuatSort)+opt('umur','Umur termuda',skuatSort)+opt('kontrak','Kontrak tersingkat',skuatSort)+opt('bugar','Kebugaran',skuatSort) +
      '</select></label></div><p class="bp-result" role="status">Menampilkan '+squad.length+' dari '+allSquad.length+' pemain</p></section>' +
      '<details class="bp-details bp-rules"><summary>Regulasi skuat</summary>' + squadRuleHtml(allSquad) + attrLegendHtml() + '</details>';
    if (expiring.length) {
      html += '<section class="skuat-plain-section">' +
        '<button class="attention-item" data-act="skuat-expiring" aria-expanded="' +
        skuatExpiringOpen + '">' + ic('scroll', 18) +
        '<span class="grow"><b>' + expiring.length + ' kontrak habis</b>' +
        '<span class="small muted contract-sub">Sisa kontrak ≤1 musim</span></span>' +
        ic('arrow', 16) + '</button>';
      if (skuatExpiringOpen) {
        html += '<div class="skuat-table">' + expiring.map(function (p) {
          return '<div class="skuat-row"><button class="skuat-no" data-act="squad-number" data-id="' + p.id +
            '" aria-label="Ubah nomor punggung ' + esc(p.name) + '" title="Ubah nomor punggung">' + p.number + '</button>' +
            '<button class="skuat-main skuat-detail" data-act="player" data-id="' + p.id +
            '" aria-label="Detail ' + esc(p.name) + '"><span class="player-line1"><b>' + esc(p.name) +
            '</b>' + saleBadges(p) + '</span><span class="skuat-attrs">' +
            esc(p.pos) + ' · ' + esc(p.age) + ' th · Pot ' + attrNum(p.potential) +
            ' · ' + esc(Math.round(p.fitness)) + '% · kontrak ' + esc(p.contract) +
            (p.contract <= 1 ? ' <b class="bad">habis</b>' : '') + '</span></button>' + ratingBadge(p.rating) +
            '<button class="btn secondary small" data-act="extend" data-id="' + p.id +
            '" aria-label="Negosiasi perpanjangan kontrak">' + ic('scroll', 16) + ' Perpanjang</button></div>';
        }).join('') + '</div>';
      }
      html += '</section>';
    }
    // V2.9.12.1: tanpa card per pemain. Hanya header grup gradasi
    // identitas klub, lalu baris polos bernomor punggung (bisa
    // diedit), nama, atribut ringkas, dan rating, terpisah garis.
    var myClub = club(state.userClubId);
    var clubColor = (myClub && myClub.color) || '#14532d';
    var groups = [['GK', 'Penjaga Gawang'], ['DF', 'Bek'],
      ['MF', 'Gelandang'], ['FW', 'Penyerang']];
    html += '<section class="skuat-plain-section bp-player-list"><div class="bp-section-head"><h2>' + ic('users', 20) + ' Pemain</h2></div>';
    if (!squad.length) html += '<div class="bp-empty"><b>Tidak ada pemain cocok.</b><p>Ubah pencarian atau filter.</p><button class="btn secondary" data-act="skuat-reset">Reset filter</button></div>';
    if (skuatSort !== 'posisi' && squad.length) {
      // V3.4: sortir non-posisi (termasuk rating) GLOBAL lintas grup,
      // bukan hanya di dalam GK/DF/MF/FW.
      html += '<div class="skuat-group-head bp-group-head"><b>Semua</b><span>Urut ' +
        esc(skuatSort) + ' · ' + squad.length + ' pemain</span></div>' +
        '<div class="skuat-table bp-global-sort">' + squad.map(function (p, idx) {
          return '<div class="skuat-row"><span class="bp-rank">' + (idx + 1) + '</span>' +
            '<button class="skuat-no" data-act="squad-number" data-id="' + p.id +
            '" aria-label="Ubah nomor punggung ' + esc(p.name) + '">' + p.number + '</button>' +
            '<button class="skuat-main skuat-detail" data-act="player" data-id="' + p.id +
            '" aria-label="Detail ' + esc(p.name) + '"><span class="player-line1"><b>' +
            esc(p.name) + '</b>' + saleBadges(p) + '</span><span class="skuat-attrs">' +
            esc(p.pos) + ' · ' + esc(p.age) + ' th · Pot ' + attrNum(p.potential) +
            ' · ' + esc(Math.round(p.fitness)) + '% · kontrak ' + esc(p.contract) +
            (p.contract <= 1 ? ' <b class="bad">habis</b>' : '') + '</span></button>' + ratingBadge(p.rating) + '</div>';
        }).join('') + '</div>';
    } else groups.forEach(function (g) {
      var members = squad.filter(function (p) {
        return MG.positionGroup(p.pos) === g[0];
      });
      if (!members.length) return;
      html += '<div class="skuat-group-head bp-group-head"><b>' + g[0] + '</b><span>' + g[1] +
        ' · ' + members.length + ' pemain</span></div>' +
        '<div class="skuat-table">' + members.map(function (p) {
          return '<div class="skuat-row">' +
            '<button class="skuat-no" data-act="squad-number" data-id="' + p.id +
            '" aria-label="Ubah nomor punggung ' + esc(p.name) +
            '" title="Ubah nomor punggung">' + p.number + '</button>' +
            '<button class="skuat-main skuat-detail" data-act="player" data-id="' + p.id +
            '" aria-label="Detail ' + esc(p.name) + '">' +
            '<span class="player-line1"><b>' + esc(p.name) + '</b>' + saleBadges(p) +
            (p.homegrown ? ' <span class="tier-icon" role="img" aria-label="Binaan akademi" title="Binaan akademi">' + ic('sprout', 14) + '</span>' : '') +
            '</span><span class="skuat-attrs">' + esc(p.pos) + ' · ' + esc(p.age) +
            ' th · Pot ' + attrNum(p.potential) + ' · ' +
            esc(Math.round(p.fitness)) + '% · kontrak ' + esc(p.contract) +
            (p.contract <= 1 ? ' <b class="bad">habis</b>' : '') + '</span></button>' + ratingBadge(p.rating) + '</div>';
        }).join('') + '</div>';
    });
    html += '</section></main>';
    return html;
  }
  function playerModal(p) {
    var found = MG.findOwnPlayer ? MG.findOwnPlayer(state, p.id) : null;
    var where = found ? found.where : 'utama';
    var inAcademy = where !== 'utama';
    var ys = p.youthStats || { apps: 0, goals: 0, assists: 0, minutes: 0, ratingSum: 0 };
    var html = '<div class="bp-detail-hero"><p><b>' + esc(p.name) + '</b>' + saleBadges(p) +
      (p.homegrown ? ' <span class="tier-icon" role="img" aria-label="Binaan akademi" title="Binaan akademi">' + ic('sprout',14) + '</span>' : '') +
      ' <span class="badge">' + (inAcademy ? 'Akademi ' + MG.ACADEMY_LABEL[where] : 'Tim utama') + '</span></p></div>' +
      playerFactsHtml(p, { rating: p.rating, clubId: state.userClubId }) +
      (MG.moraleReasons ? '<div class="env-chips" aria-label="Alasan moral">' +
        MG.moraleReasons(state, p).map(function (r) {
          return '<span class="env-chip"><span>' + esc(r.label) + '</span><b>' +
            esc(r.value) + '</b></span>';
        }).join('') + '</div>' : '') +
      '<div class="mt">' + kpi([
        ['Rating', attrNum(p.rating), 'Potensial ' + (inAcademy && MG.academyPotentialLabel
          ? MG.academyPotentialLabel(p) : p.potential)],
        ['Kondisi', MG.playerCondition ? MG.playerCondition(p).label : '-',
          'Moral ' + Math.round(p.morale) + ' • Form ' + Math.round(p.form || 65) +
          ' • Bugar ' + Math.round(p.fitness) + '%'],
        ['Gaji', MG.fmtRp(p.wage) + '/bln', 'Kontrak ' + p.contract + ' musim'],
        ['Nilai Pasar', MG.fmtRp(p.value) + (p.valueTrendPct
          ? ' (' + (p.valueTrendPct > 0 ? '+' : '') + p.valueTrendPct + '%)' : ''),
          'Klausul lepas ' + MG.fmtRp(p.releaseClause) + ' • ' + (p.minutes || 0) +
          ' menit, ' + (p.goals || 0) + ' gol, ' + (p.assists || 0) + ' assist' +
          ((p.cleanSheets || 0) ? ', ' + p.cleanSheets + ' clean sheet' : '')]
      ]) + '</div>' +
      agentLoyaltyHtml(p) +
      (inAcademy ? '<p class="small mt">Kompetisi ' + MG.ACADEMY_LABEL[where] + ' musim ini: ' +
        ys.apps + ' main, ' + ys.goals + ' gol, ' + ys.assists + ' assist, ' + ys.minutes +
        ' menit, rating rata-rata ' + (ys.apps ? (ys.ratingSum / ys.apps).toFixed(1) : '-') + '.' +
        (p.loanOutClubId ? ' Sedang dipinjamkan ke ' + esc(club(p.loanOutClubId).name) + ' sampai akhir musim.' : '') +
        (MG.academyReady && MG.academyReady(state, p) ? ' <b class="good">Siap promosi ke tim utama.</b>' : '') + '</p>' : '') +
      playerChartsHtml(p) + attributesHtml(p) +
      '<p class="small muted mt">Kebugaran alami ' + (p.naturalFitness || '—') + '/100 • Posisi utama ' + esc(p.pos) + '.</p>' +
      (inAcademy ? '' : scoutReportHtml(p)) +
      '<p class="small muted mt">' + (p.apps || 0) + ' penampilan tim utama, ' + (p.goals || 0) + ' gol, ' + (p.minutes || 0) + ' menit musim ini.' +
      (p.injury > 0 ? ' Cedera ±' + p.injury + ' pekan.' : '') +
      (p.loanFrom ? ' Pinjaman dari ' + esc(club(p.loanFrom).name) + ', opsi beli ' + MG.fmtRp(p.loanOption) + '.' : '') + '</p>' +
      trainingHtml(p) + mentorHtml(p) +
      '<div class="grid mt bp-detail-actions">';
    if (inAcademy) {
      html += (p.loanOutClubId
        ? '<button class="btn secondary" disabled aria-disabled="true">' + ic('transfer', 16) + ' Dipinjamkan</button>'
        : '<button class="btn" data-act="academy-promote" data-id="' + p.id + '" aria-label="Promosi ke tim utama">' + ic('trend', 16) + ' Promosi</button>' +
          '<button class="btn secondary" data-act="academy-loan" data-id="' + p.id + '" aria-label="Pinjamkan keluar semusim">' + ic('transfer', 16) + ' Pinjamkan</button>') +
        (p.contract <= 2
          ? '<button class="btn secondary" data-act="academy-extend" data-id="' + p.id + '" aria-label="Negosiasi perpanjangan kontrak akademi">' + ic('scroll', 16) + ' Perpanjang Kontrak</button>'
          : '<button class="btn secondary" disabled aria-disabled="true">' +
            (p.contractRenewedSeason === state.season ? 'Sudah diperpanjang' : 'Kontrak aman') +
            ' — kontrak ' + p.contract + ' musim</button>') +
        '<button class="btn danger" data-act="academy-release" data-id="' + p.id + '" aria-label="Lepas dari akademi">' + ic('close', 16) + ' Lepas</button>';
    } else {
      html += (p.contract <= 2
        ? '<button class="btn" data-act="extend" data-id="' + p.id + '" aria-label="Negosiasi perpanjangan kontrak">' + ic('scroll', 16) + ' Perpanjang Kontrak</button>'
        : '<button class="btn secondary" disabled aria-disabled="true">' +
          (p.contractRenewedSeason === state.season ? 'Sudah diperpanjang' : 'Kontrak aman') +
          ' — kontrak ' + p.contract + ' musim</button>') +
        (p.age <= 23 && !p.loanFrom
          ? '<button class="btn secondary" data-act="academy-demote" data-id="' + p.id + '" aria-label="Turunkan ke akademi untuk menit bermain">' + ic('sprout', 16) + ' Akademi ' +
            (p.age <= 19 ? 'U19' : 'U23') + '</button>' : '') +
        (p.loanFrom ? '<button class="btn gold" data-act="buy-loan" data-id="' + p.id + '">Tebus Opsi Beli ' + MG.fmtRp(p.loanOption) + '</button>' : '') +
        '<button class="btn secondary" data-act="list-player" data-id="' + p.id + '">' + ic('tag', 16) + ' ' + (p.listed ? 'Batal Jual' : 'Daftar Jual') + '</button>' +
        '<button class="btn danger" data-act="release" data-id="' + p.id + '" aria-label="Lepas gratis, pesangon 3 bulan gaji">' + ic('close', 16) + ' Lepas Gratis</button>';
    }
    html += '</div>';
    modal = { kind: 'player', title: inAcademy ? 'Detail Pemain Akademi ' + MG.ACADEMY_LABEL[where] : 'Detail Pemain', html: html };
  }

  function scoutReportHtml(p) {
    var fx = MG.staffEffects(state);
    var verdict = p.potential - p.rating >= 8 ? 'prospek jangka panjang, jaga menit bermainnya'
      : p.rating >= 78 ? 'pemain kunci, pertahankan dengan kontrak aman'
      : p.age >= 33 ? 'veteran, pikirkan regenerasi posisinya'
      : p.morale < 45 ? 'moral rendah, beri menit atau peran lebih besar'
      : 'kontributor skuat yang stabil';
    return '<p class="small mt">' + ic('target', 16) + ' <b>Laporan pemandu bakat</b> (rating ' + fx.scout + '): ' + verdict +
      '. Kewarganegaraan ' + esc(p.nat || 'IDN') + (p.number ? ', nomor punggung ' + p.number : '') + '.</p>';
  }


  // ---------- Akademi U19/U23 (V2.5.0) ----------
  // V3.2 latihan: pilihan fokus/intensitas menampilkan atribut
  // naik (+) dan turun/terbebani (-) SEBELUM diterapkan, plus delta
  // latihan terakhir. Backend MG.trainingEffectPreview dipakai bila
  // ada; fallback diturunkan dari definisi fokus (dilabeli perkiraan).
  function deltaItems(v, sign) {
    if (!v) return [];
    if (typeof v === 'string') return [{ label: v, delta: sign }];
    if (!Array.isArray(v)) {
      return Object.keys(v).map(function (k) {
        return { label: MG.attrLabel ? MG.attrLabel(k) : k,
          delta: Number(v[k]) || sign };
      });
    }
    return v.map(function (x) {
      if (typeof x === 'string')
        return { label: MG.attrLabel ? MG.attrLabel(x) : x, delta: sign };
      var key = x.attr || x.key || x.name || x.label || '';
      return { label: x.label || (MG.attrLabel ? MG.attrLabel(key) : key),
        current: x.current,
        delta: x.delta != null ? Number(x.delta)
          : x.amount != null ? Number(x.amount)
          : x.sign === '-' ? -1 : x.sign === '+' ? 1 : sign };
    }).filter(function (x) { return x.label; });
  }
  function trainingPreview(p, focus, intensity) {
    var raw = null;
    if (MG.trainingEffectPreview) {
      try { raw = MG.trainingEffectPreview(p, focus, intensity); }
      catch (e) { raw = null; }
    }
    if (raw && typeof raw === 'object') {
      var plus = deltaItems(raw.plus || raw.gains || raw.up ||
        raw.positive || raw.increases, 1);
      var minus = deltaItems(raw.minus || raw.losses || raw.down ||
        raw.negative || raw.decreases, -1);
      if (Array.isArray(raw.effects)) {
        raw.effects.forEach(function (x) {
          var d = Number(x && (x.delta != null ? x.delta : x.amount)) || 0;
          (d >= 0 ? plus : minus).push.apply(d >= 0 ? plus : minus,
            deltaItems([x], d >= 0 ? 1 : -1));
        });
      }
      if (raw.fitnessDelta != null && Number(raw.fitnessDelta) !== 0)
        (Number(raw.fitnessDelta) > 0 ? plus : minus).push(
          { label: 'kebugaran', delta: Number(raw.fitnessDelta) });
      if (plus.length || minus.length)
        return { plus: plus, minus: minus,
          note: raw.note || ((raw.progressPerWeek != null
            ? 'Progres ±' + raw.progressPerWeek + '%/pekan. ' : '') +
            (raw.injuryRiskMult != null
              ? 'Risiko cedera ×' + raw.injuryRiskMult + '.' : '')) };
    }
    var def = (MG.TRAINING_FOCUSES || {})[focus] || {};
    var attrs = def.attrs || (p.pos === 'GK'
      ? ['reflexes', 'handling', 'positioning']
      : ['technique', 'decisions', 'stamina']);
    var plus2 = attrs.map(function (k) {
      return { label: MG.attrLabel ? MG.attrLabel(k) : k, delta: 1 };
    });
    var minus2 = intensity === 'berat'
      ? [{ label: 'kebugaran', delta: -1 }, { label: 'risiko cedera', delta: -1 }]
      : intensity === 'ringan'
        ? [{ label: 'kecepatan progres', delta: -1 }]
        : [{ label: 'kebugaran', delta: -1 }];
    if (intensity === 'ringan') plus2.push({ label: 'pemulihan kebugaran', delta: 1 });
    return { plus: plus2, minus: minus2, note: 'Perkiraan dari fokus terpilih.' };
  }
  function deltaChips(items, cls, signLabel) {
    if (!items.length) return '<span class="small muted">—</span>';
    return items.map(function (x) {
      var d = Number(x.delta);
      var txt = isFinite(d) && d !== 0
        ? (d > 0 ? '+' : '') + (Math.round(d * 10) / 10) : signLabel;
      return '<span class="delta-chip ' + cls + '">' + esc(txt) + ' ' +
        esc(x.label) + (x.current != null
          ? ' (' + attrNum(x.current) + ')' : '') + '</span>';
    }).join(' ');
  }
  function lastTrainingDeltaHtml(p, t) {
    var raw = p.lastTrainingDelta;
    if (raw == null && t && t.lastGain) raw = t.lastGain;
    if (raw == null || raw === '') return '';
    var body;
    if (typeof raw === 'string') body = esc(raw);
    else if (Array.isArray(raw))
      body = deltaChips(deltaItems(raw, 1), 'delta-plus', '+');
    else {
      var plus = deltaItems(raw.plus || raw.gains || raw.up ||
        raw.attrGains, 1);
      var minus = deltaItems(raw.minus || raw.losses || raw.down ||
        raw.attrLosses, -1);
      var bits = [];
      if (raw.progressDelta) bits.push('progres ' +
        (raw.progressDelta > 0 ? '+' : '') + raw.progressDelta + '%');
      if (raw.fitnessDelta) bits.push('kebugaran ' +
        (raw.fitnessDelta > 0 ? '+' : '') + raw.fitnessDelta);
      if (raw.ratingDelta) bits.push('rating ' +
        (raw.ratingDelta > 0 ? '+' : '') + raw.ratingDelta);
      if (raw.injured) bits.push('cedera saat latihan');
      body = (raw.msg || raw.label ? esc(raw.msg || raw.label) + ' ' : '') +
        deltaChips(plus, 'delta-plus', '+') + ' ' +
        deltaChips(minus, 'delta-minus', '−') +
        (bits.length ? ' <span class="muted">(' + esc(bits.join(' · ')) +
          ')</span>' : '');
    }
    return '<p class="small training-last">' + ic('trend', 15) +
      ' <b>Delta latihan terakhir:</b> ' + body + '</p>';
  }
  function trainingHtml(p) {
    var t = MG.ensurePlayerTraining ? MG.ensurePlayerTraining(p)
      : { focus: 'seimbang', intensity: 'normal', progress: 0, gains: 0 };
    if (!trainDraft || trainDraft.id !== p.id)
      trainDraft = { id: p.id, focus: t.focus, intensity: t.intensity };
    var focus = trainDraft.focus, intensity = trainDraft.intensity;
    var preview = trainingPreview(p, focus, intensity);
    function chips(map, current, act) {
      return '<div class="chiprow choice-row" role="group">' +
        Object.keys(map || {}).map(function (key) {
          return '<button type="button" class="chip' +
            (current === key ? ' active' : '') + '" data-act="' + act +
            '" data-id="' + esc(p.id) + ':' + key + '" aria-pressed="' +
            (current === key) + '">' + esc(map[key].label) + '</button>';
        }).join('') + '</div>';
    }
    return '<div class="card mt training-card"><h3>' + ic('dumbbell',20) +
      ' Latihan Per Atribut</h3>' +
      '<p class="small muted">Aktif: <b>' +
      esc((MG.TRAINING_FOCUSES[t.focus] || {}).label || t.focus) +
      '</b> • <b>' +
      esc((MG.TRAINING_INTENSITIES[t.intensity] || {}).label || t.intensity) +
      '</b>. Progres penuh = satu atribut fokus naik +1. Total kenaikan: ' +
      (t.gains || 0) + '.</p>' +
      '<div class="meter" aria-label="Progres latihan ' +
      Math.round(t.progress || 0) + ' persen"><i style="width:' +
      Math.min(100, Math.round(t.progress || 0)) + '%"></i></div>' +
      '<p class="small muted mt">Progres ' + Math.round(t.progress || 0) +
      '% menuju kenaikan berikutnya.</p>' +
      lastTrainingDeltaHtml(p, t) +
      '<label>Fokus latihan</label>' +
      chips(MG.TRAINING_FOCUSES, focus, 'train-focus') +
      '<label>Intensitas</label>' +
      chips(MG.TRAINING_INTENSITIES, intensity, 'train-intensity') +
      '<div class="training-preview" aria-live="polite">' +
      '<p class="small"><b class="good">Naik (+):</b> ' +
      deltaChips(preview.plus, 'delta-plus', '+') + '</p>' +
      '<p class="small"><b class="bad">Turun / terbebani (−):</b> ' +
      deltaChips(preview.minus, 'delta-minus', '−') + '</p>' +
      (preview.note ? '<p class="small muted">' + esc(preview.note) +
        '</p>' : '') + '</div>' +
      '<button class="btn secondary small mt" data-act="save-player-training" data-id="' +
      p.id + '" aria-label="Terapkan latihan ' + esc(p.name) + '">' +
      ic('dumbbell', 16) + ' Terapkan Latihan</button></div>';
  }
  function mentorHtml(p) {
    if (p.age > 23) return '';
    var candidates = MG.mentorCandidates ? MG.mentorCandidates(state) : [];
    var mentor = p.mentorId ? state.clubs[state.userClubId].squad.find(function (x) { return x.id === p.mentorId; }) : null;
    var opts = '<option value="">Tanpa mentor</option>' + candidates.map(function (m) {
      var count = MG.menteesOf ? MG.menteesOf(state, m.id).length : 0;
      return '<option value="' + m.id + '"' + (p.mentorId === m.id ? ' selected' : '') + '>' +
        esc(m.name) + ' (' + m.pos + ', ' + m.age + ' th, rating ' + m.rating + ', membimbing ' + count + '/2)</option>';
    }).join('');
    return '<div class="card mt mentor-card"><h3>' + ic('users',20) + ' Mentoring</h3>' +
      '<p class="small muted">' + (mentor
        ? 'Mentor sekarang: <b>' + esc(mentor.name) + '</b>. Moral dan perkembangan atribut mental/teknik terbantu selama mentor bertahan dan bahagia.'
        : 'Belum ada mentor. Pemain senior (26+ tahun atau rating 76+) bisa membimbing maksimal 2 pemain muda.') + '</p>' +
      '<label>Pilih mentor senior</label><select id="mentor-sel">' + opts + '</select>' +
      '<button class="btn secondary small mt" data-act="save-mentor" data-id="' + p.id + '">Simpan Mentor</button></div>';
  }
  // V3.2 modal negosiasi perpanjangan kontrak: pilihan 1-5 musim +
  // stepper gaji (tanpa form angka mentah), putaran/counter/tolak.
  // Backend MG.negotiateContractExtension(state,id,{years,wageOffer,
  // round}) dipakai bila ada; fallback jujur ke jalur lama +2 musim.
  function findContractPlayer(id) {
    var found = MG.findOwnPlayer ? MG.findOwnPlayer(state, id) : null;
    if (found) return found.player;
    return state.clubs[state.userClubId].squad.find(function (x) {
      return x.id === id;
    }) || null;
  }
  function wageUnit(p) { return (p.wage || 0) < 5000000 ? 500000 : 1000000; }
  function openContractModal(p, academy) {
    var unit = wageUnit(p);
    extDraft = { id: p.id, academy: !!academy, years: 2,
      wageOffer: Math.max(unit, Math.round((p.wage || 0) * 1.15 / unit) * unit),
      round: 1, feedback: '', feedbackKind: '', counter: null, done: false };
    renderContractModal();
  }
  function renderContractModal() {
    var p = extDraft && findContractPlayer(extDraft.id);
    if (!p) { modal = null; return; }
    var d = extDraft;
    var mults = [0.95, 1, 1.05, 1.1, 1.15, 1.25, 1.4];
    var unit = wageUnit(p);
    var wageChips = mults.map(function (m) {
      var v = Math.max(unit, Math.round((p.wage || 0) * m / unit) * unit);
      return '<button type="button" class="chip' +
        (d.wageOffer === v ? ' active' : '') +
        '" data-act="ext-wage" data-id="' + v + '" aria-pressed="' +
        (d.wageOffer === v) + '">' + MG.fmtRp(v) + '</button>';
    }).join('');
    var yearChips = [1, 2, 3, 4, 5].map(function (y) {
      return '<button type="button" class="chip' +
        (d.years === y ? ' active' : '') + '" data-act="ext-years" data-id="' +
        y + '" aria-pressed="' + (d.years === y) + '">' + y + ' musim</button>';
    }).join('');
    modal = { kind: 'negotiation', title: 'Perpanjang Kontrak — ' + p.name,
      html: '<p><b class="player-name">' + esc(p.name) + '</b>' +
        saleBadges(p) + '</p>' +
        playerFactsHtml(p, { rating: p.rating, clubId: state.userClubId }) +
        (d.feedback ? '<p class="contract-feedback ' + d.feedbackKind +
          '" role="status">' + esc(d.feedback) + '</p>' : '') +
        '<p class="small muted mt">Putaran negosiasi <b>' + d.round +
        '</b> dari 3. Kontrak sekarang ' + p.contract +
        ' musim, gaji ' + MG.fmtRp(p.wage) + '/bln.</p>' +
        '<label>Durasi perpanjangan</label>' +
        '<div class="chiprow choice-row" role="group" aria-label="Durasi perpanjangan">' +
        yearChips + '</div>' +
        '<label>Tawaran gaji / bulan</label>' +
        '<div class="valrect"><b>' + MG.fmtRp(d.wageOffer) + '</b>' +
        '<span class="small muted">sekarang ' + MG.fmtRp(p.wage) + '</span></div>' +
        '<div class="chiprow choice-row" role="group" aria-label="Pilihan gaji">' +
        wageChips + '</div>' +
        '<div class="flex mt">' +
        '<button type="button" class="btn secondary" data-act="ext-wage-step" data-id="-5">−5%</button>' +
        '<button type="button" class="btn secondary" data-act="ext-wage-step" data-id="5">+5%</button></div>' +
        (d.counter ? '<div class="contract-counter"><p class="small">' +
          ic('scroll', 15) + ' <b>Counter pemain/agen:</b> ' +
          (d.counter.years ? d.counter.years + ' musim • ' : '') +
          MG.fmtRp(d.counter.wageOffer) + '/bln</p>' +
          '<button class="btn gold" data-act="ext-accept-counter">' +
          ic('check', 16) + ' Terima Counter</button></div>' : '') +
        '<div class="flex mt">' +
        '<button class="btn secondary" data-act="player" data-id="' + p.id +
        '">Kembali</button>' +
        '<button class="btn" data-act="ext-submit"' +
        (d.done ? ' disabled aria-disabled="true"' : '') + '>' +
        ic('scroll', 16) + ' Ajukan Tawaran</button></div>' };
  }
  function submitContractNegotiation(acceptCounter) {
    var p = extDraft && findContractPlayer(extDraft.id);
    if (!p) return;
    var d = extDraft;
    if (acceptCounter && d.counter) {
      d.wageOffer = d.counter.wageOffer;
      if (d.counter.years) d.years = d.counter.years;
      d.counter = null;
    }
    var res = null;
    if (MG.negotiateContractExtension) {
      try {
        res = MG.negotiateContractExtension(state, d.id,
          { years: d.years, wageOffer: d.wageOffer, round: d.round });
      } catch (e) { res = { ok: false, msg: 'Negosiasi gagal: ' + e.message }; }
    }
    if (!res) {
      // Fallback bila backend negosiasi tidak termuat.
      res = { ok: false, rejected: true,
        msg: 'Negosiasi kontrak tidak tersedia saat ini.' };
    }
    res = res || {};
    var status = String(res.status || res.result || res.state || '').toLowerCase();
    var counterWage = res.counterWage || res.counterOfferWage ||
      res.demandWage || res.askingWage ||
      (res.counter && (res.counter.wageOffer || res.counter.wage)) ||
      (res.counterOffer && (res.counterOffer.wageOffer || res.counterOffer.wage));
    var counterYears = res.counterYears ||
      (res.counter && res.counter.years) ||
      (res.counterOffer && res.counterOffer.years);
    var accepted = res.ok === true || res.accepted === true ||
      status === 'accepted' || status === 'accept' || status === 'agreed';
    if (accepted) {
      d.done = true; d.counter = null;
      d.feedbackKind = 'good';
      d.feedback = res.msg || ('Sepakat! Kontrak ' + p.name +
        ' diperpanjang ' + d.years + ' musim, gaji ' +
        MG.fmtRp(d.wageOffer) + '/bln.');
      save(); renderContractModal(); render(); toast(d.feedback);
      return;
    }
    if (counterWage || status === 'counter' || res.counter) {
      d.counter = { wageOffer: Number(counterWage) || d.wageOffer,
        years: counterYears ? Number(counterYears) : null };
      d.round = res.round ? Number(res.round) : d.round + 1;
      d.feedbackKind = 'warn';
      d.feedback = res.msg || ('Counter: pemain/agen minta ' +
        MG.fmtRp(d.counter.wageOffer) + '/bln' +
        (d.counter.years ? ' untuk ' + d.counter.years + ' musim' : '') + '.');
      if (d.round > 3) d.done = true;
      save(); renderContractModal(); render(); toast(d.feedback);
      return;
    }
    d.counter = null;
    d.round = res.round ? Number(res.round) : d.round + 1;
    d.feedbackKind = 'bad';
    d.feedback = res.msg || 'Tawaran ditolak. Naikkan gaji atau ubah durasi, lalu ajukan lagi.';
    if (d.round > 3) {
      d.done = true;
      d.feedback += ' Negosiasi berakhir setelah 3 putaran.';
    }
    save(); renderContractModal(); render(); toast(d.feedback, true);
  }
  function academyRow(p, level) {
    var ys = p.youthStats || { apps: 0, goals: 0, assists: 0, minutes: 0, ratingSum: 0 };
    var avg = ys.apps ? (ys.ratingSum / ys.apps).toFixed(1) : '-';
    var t = MG.ensurePlayerTraining ? MG.ensurePlayerTraining(p) : { focus: 'seimbang', progress: 0 };
    var extra = MG.ACADEMY_LABEL[level] + ' · ' + ys.apps + ' main · ' +
      ys.goals + ' gol · ' + ys.assists + ' assist · ' + ys.minutes +
      ' menit · rata-rata ' + avg + ' · latihan ' +
      esc((MG.TRAINING_FOCUSES[t.focus] || {}).label || t.focus) + ' ' +
      Math.round(t.progress || 0) + '%' +
      (MG.academyReady && MG.academyReady(state, p) ? ' · <b class="good">Siap promosi</b>' : '') +
      (p.contract <= 1 ? ' · <b class="bad">Kontrak habis</b>' : '');
    return compactPlayerRow(p, { clubId: state.userClubId, academyAvatar: true,
      pot: MG.academyPotentialLabel ? MG.academyPotentialLabel(p) : p.potential,
      extraLine: extra });
  }
  function youthTableHtml(level) {
    var table = MG.youthTable ? MG.youthTable(state, level) : [];
    var ac = MG.ensureAcademy(state);
    var recent = ac.competitions[level].results
      .filter(function (r) { return r.homeId === state.userClubId || r.awayId === state.userClubId; })
      .slice(-5).reverse();
    return '<div class="card"><h2>' + ic('trophy',20) + ' Kompetisi Akademi ' + MG.ACADEMY_LABEL[level] + '</h2>' +
      '<p class="small muted mb">Menit bermain di sini mempercepat perkembangan.</p>' +
      standingsTableHtml(table, { championId: table.length ? table[0].id : null,
        name: function (t) { return club(t.id) ? club(t.id).name : t.id; } }) +
      (recent.length ? '<h3>Hasil Terakhir ' + MG.ACADEMY_LABEL[level] + '</h3>' + recent.map(function (r) {
        return '<div class="listrow"><div class="grow">' + esc(club(r.homeId) ? club(r.homeId).name : r.homeId) +
          ' vs ' + esc(club(r.awayId) ? club(r.awayId).name : r.awayId) + '</div><b>' +
          r.homeGoals + '-' + r.awayGoals + '</b></div>';
      }).join('') : '<p class="small muted mt">Belum ada hasil, mainkan laga berikutnya.</p>') + '</div>';
  }
  function viewAkademi() {
    var ac = MG.ensureAcademy(state);
    if (ac && ac.intakeSeen === false) ac.intakeSeen = true;
    var cost = MG.academyMonthlyCost ? MG.academyMonthlyCost(state) : { total: 0, wages: 0, ops: 0, sponsorCover: 0 };
    var ready = MG.academyReadyList ? MG.academyReadyList(state) : [];
    var fx = MG.staffEffects(state);
    var html = '<main class="bp-page bp-academy">' + bpHead('Pengembangan pemain muda', 'Akademi', '') + '<div class="card bp-focus">' +
      '<p class="small muted mb">U19/U23 terpisah, kompetisi muda tiap pekan, mentoring + latihan per atribut.</p>' + kpi([
        ['Skuad U19', ac.u19.length + ' pemain', 'Intake terakhir musim ' + (ac.intakeSeason || state.season)],
        ['Skuad U23', ac.u23.length + ' pemain', ready.length + ' siap promosi'],
        ['Biaya Akademi', MG.fmtRp(cost.total) + '/bln',
          'Gaji muda ' + MG.fmtRp(cost.wages) + ' + operasional ' + MG.fmtRp(cost.ops) +
          (cost.sponsorCover ? ' − subsidi sponsor ' + MG.fmtRp(cost.sponsorCover) : '')],
        ['Fasilitas Akademi', 'Level ' + state.facilities.academy + '/5',
          'Direktur Akademi ' + state.staff.academy.name + ' rating ' + state.staff.academy.rating +
          ' • kualitas prospek ±' + Math.round(fx.academyQuality) +
          (MG.academySponsorActive && MG.academySponsorActive(state)
            ? ' • sponsor akademi aktif: intake + kualitas, operasional disubsidi'
            : ' • sponsor akademi belum aktif (isi di Keuangan)')]
      ]) +
      '<div class="flex mt academy-tabs">' +
      [['u19', 'Skuad U19'], ['u23', 'Skuad U23'], ['kompetisi', 'Kompetisi Muda']].map(function (tab) {
        return '<button class="btn small' + (academyTab === tab[0] ? '' : ' secondary') +
          '" data-act="academy-tab" data-id="' + tab[0] + '">' + tab[1] + '</button>';
      }).join('') + '</div></div>';
    if (academyTab === 'kompetisi') {
      html += youthTableHtml('u19') + youthTableHtml('u23');
      var top = ac.u19.concat(ac.u23).slice()
        .sort(function (a, b) { return (b.youthStats.goals - a.youthStats.goals) || (b.youthStats.assists - a.youthStats.assists); })
        .slice(0, 8);
      html += bpFold('Pemain Muda Menonjol', '<div class="card">' + top.map(function (p) {
        return compactPlayerRow(p, { clubId: state.userClubId, academyAvatar: true,
          extraLine: MG.ACADEMY_LABEL[p.academyLevel] + ' · ' +
            p.youthStats.goals + ' gol · ' + p.youthStats.assists +
            ' assist · ' + p.youthStats.apps + ' main' });
      }).join('') + '</div>');
      return html + '</main>';
    }
    var level = academyTab === 'u23' ? 'u23' : 'u19';
    var list = ac[level].slice().sort(function (a, b) {
      return (MG.POS_ORDER[a.pos] - MG.POS_ORDER[b.pos]) || b.rating - a.rating;
    });
    html += '<div class="card"><h2>Skuad Akademi ' + MG.ACADEMY_LABEL[level] + '</h2>' +
      '<p class="small muted mb">Detail: latihan, mentoring, pinjam keluar, lepas.</p>' +
      (list.length ? list.map(function (p) { return academyRow(p, level); }).join('')
        : '<p class="small muted">Belum ada pemain di level ini.</p>') + '</div>';
    return html + '</main>';
  }

  // ---------- Taktik ----------
  // V2.9.6 panel slot: dibuka dari klik card pitch. Ganti pemain (hanya
  // yang fit posisi slot; darurat berlabel) + ganti posisi slot.
  function pitchSlotModal(idx) {
    var t = state.tactics;
    var squad = state.clubs[state.userClubId].squad;
    if (MG.ensureTeamSchemes) MG.ensureTeamSchemes(state);
    var picked = MG.applyLineupOverride(state,
      MG.pickXI(squad, t.formation, t.slotPositions), t.formation,
      MG.schemeLineup ? MG.schemeLineup(state, schemeEdit) : null);
    var e = picked.xi[idx];
    if (!e) return;
    var baseSlots = MG.FORMATIONS[t.formation];
    var fit = MG.playersForSlot(squad, e.slot);
    function row(pl, emergency) {
      var inXi = picked.xi.some(function (x) { return x.player.id === pl.id; });
      return '<div class="listrow"><div class="grow"><b>' + esc(pl.name) + '</b>' +
        saleBadges(pl) +
        '<div class="small muted">' + esc(pl.pos) + ' • rating ' + attrNum(pl.rating) +
        ' • bugar ' + Math.round(pl.fitness == null ? 90 : pl.fitness) + '%' +
        (pl.id === e.player.id ? ' • penghuni slot sekarang'
          : inXi ? ' • sedang di XI (ditukar bila cocok)' : ' • bangku cadangan') +
        (emergency ? ' • darurat' : '') + '</div></div>' +
        '<button class="btn small' + (pl.id === e.player.id ? ' secondary' : '') +
        '" data-act="pitch-pick" data-id="' + idx + ':' + esc(pl.id) + '"' +
        (pl.id === e.player.id ? ' disabled' : '') + '>Pilih</button></div>';
    }
    var listHtml;
    if (fit.length) {
      listHtml = fit.map(function (pl) { return row(pl, false); }).join('') +
        (fit.some(function (pl) { return pl.id === e.player.id; }) ? ''
          : '<p class="small lineup-note">Penghuni slot sekarang darurat, pilih pemain ' +
            esc(e.slot) + ' asli di atas.</p>');
    } else {
      var emergency = squad.filter(function (pl) {
        return pl.injury <= 0 && pl.suspension <= 0 &&
          (e.slot === 'GK') === (pl.pos === 'GK');
      }).sort(function (a, b) { return b.rating - a.rating; });
      listHtml = '<p class="small lineup-note">Darurat: tidak ada pemain ' +
        esc(e.slot) + ' yang fit, pilihan di bawah darurat segroup.</p>' +
        emergency.map(function (pl) { return row(pl, true); }).join('');
    }
    var posHtml = baseSlots[idx] === 'GK'
      ? '<p class="small muted">Posisi kiper terkunci, tidak bisa diubah.</p>'
      : '<label for="slotpos-modal">Posisi slot (asal ' + esc(baseSlots[idx]) +
        ')</label><select id="slotpos-modal" data-slot-pos="' + idx + '">' +
        MG.slotPositionOptions(baseSlots[idx]).map(function (pos) {
          return '<option value="' + pos + '"' + (pos === e.slot ? ' selected' : '') +
            '>' + pos + '</option>';
        }).join('') + '</select>';
    modal = { kind: 'sheet', title: 'Slot ' + e.slot + ' — Tim ' + schemeEdit, html:
      '<p class="small muted">Sekarang: <b>' + esc(e.player.name) + '</b> (' +
      esc(e.player.pos) + ', rating ' + e.player.rating + '). Hanya pemain ' +
      'yang memang bermain di posisi ' + esc(e.slot) + ' yang bisa dipilih.</p>' +
      posHtml + '<h3 class="mt">Ganti Pemain</h3>' + listHtml +
      '<div class="flex mt"><button class="btn secondary" data-act="pitch-cycle" data-id="' +
      idx + ':-1">‹ Pemain Sebelumnya</button>' +
      '<button class="btn secondary" data-act="pitch-cycle" data-id="' + idx +
      ':1">Pemain Berikutnya ›</button></div>' };
  }
  function viewTaktik() {
    var t = state.tactics;
    var squad = state.clubs[state.userClubId].squad;
    // V2.9.5 skema Tim A/B/C: XI yang diedit = skema terpilih.
    if (MG.ensureTeamSchemes) MG.ensureTeamSchemes(state);
    if (['A', 'B', 'C'].indexOf(schemeEdit) < 0) schemeEdit = 'A';
    var picked = MG.applyLineupOverride(state,
      MG.pickXI(squad, t.formation, t.slotPositions), t.formation,
      MG.schemeLineup ? MG.schemeLineup(state, schemeEdit) : null);
    var power = MG.teamPower(picked.xi, t);
    var baseSlots = MG.FORMATIONS[t.formation];
    var slots = MG.effectiveFormationSlots(t.formation, t.slotPositions);
    // V2.8.2: preview ringkas berkoordinat formasi asli (chip kecil di
    // posisi sebenarnya); dropdown per posisi pindah ke grid di bawah
    // pitch agar card pemain tidak besar dan garis formasi tidak pecah.
    var layout = MG.formationLayout ? MG.formationLayout(t.formation) : [];
    // V3.12: nama di kartu pitch = nama belakang saja (token
    // terakhir; nama satu kata utuh), tidak pernah patah di tengah
    // kata dan tanpa ellipsis. Nama lengkap tetap di title +
    // aria-label. Kelas ukuran font menurut panjang nama belakang
    // agar muat tanpa clip di kartu sempit 390px.
    function shortName(name) {
      var parts = String(name || '').trim().split(/\s+/);
      return parts.length > 1 ? parts[parts.length - 1] : parts[0];
    }
    function pitchNameClass(last) {
      return last.length <= 8 ? 'pitch-name-normal'
        : last.length <= 11 ? 'pitch-name-mid'
        : last.length <= 13 ? 'pitch-name-long' : 'pitch-name-xlong';
    }
    // V2.9.6: card pemain di pitch bisa DIKLIK (panel ganti pemain +
    // ganti posisi slot) dan di-SWIPE kiri/kanan (siklus pemain fit).
    // V3.12: kartu ramping 2 baris (rating+role, nama); Dijual jadi
    // badge overlay absolut, posisi asli digabung ke role
    // (mis. RB·DF), hint swipe dihapus. Koordinat semua slot
    // dilewatkan MG.deoverlapPitchCoords agar tidak saling tumpuk.
    var rawCoords = picked.xi.map(function (e, i) {
      return MG.positionCoord ? MG.positionCoord(e.slot, baseSlots[i], layout[i]) : (layout[i] || [50, 50]);
    });
    var pitchCoords = MG.deoverlapPitchCoords
      ? MG.deoverlapPitchCoords(rawCoords) : rawCoords;
    var chipsHtml = picked.xi.map(function (e, i) {
      var player = e.player;
      var xy = pitchCoords[i] || [50, 50];
      var last = shortName(player.name);
      // Posisi asli hanya bila spesifik dan beda grup slot; label grup
      // (ST·FW, RB·DF) redundan dan memenuhi kartu.
      var role = player.pos !== e.slot &&
        (!MG.positionGroup || MG.positionGroup(e.slot) !== player.pos)
        ? e.slot + '·' + player.pos : e.slot;
      return '<div class="pitch-player" data-slot-idx="' + i +
        '" style="left:' + xy[0] + '%;top:' + xy[1] + '%">' +
        '<button type="button" class="pitch-card pitch-card-btn" data-act="pitch-slot" data-id="' + i +
        '" data-swipe-slot="' + i + '" title="' + esc(player.name) +
        (player.pos !== e.slot ? ' — posisi asli ' + esc(player.pos) : '') +
        '" aria-label="Slot ' + esc(e.slot) + ': ' + esc(player.name) +
        (player.pos !== e.slot ? ', posisi asli ' + esc(player.pos) : '') +
        '. Klik untuk ganti pemain atau posisi, geser untuk siklus pemain">' +
        (player.listed ? '<span class="pitch-sale">Dijual</span>' : '') +
        '<span class="pitch-chip-top"><span class="pitch-rating ' + attrClass(Math.round(MG.effRating(player, e.slot))) + '">' + Math.round(MG.effRating(player, e.slot)) +
        '</span><span class="pitch-role">' + esc(role) + '</span></span>' +
        '<span class="pitch-player-name ' + pitchNameClass(last) +
        '" title="' + esc(player.name) + '">' + esc(last) + '</span>' +
        '</button></div>';
    }).join('');
    function sel(id, label, options, val) {
      return '<div><label>' + label + '</label><select id="' + id + '">' + options.map(function (o) {
        return '<option value="' + o[0] + '"' + (val === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></div>';
    }
    var compRows = [['liga', MG.leagueNameOf(state) + ' (Liga)'],
      ['piala', state.cup ? state.cup.name : 'Piala Domestik'],
      ['kontinental', 'Kontinental (UCL/ACL/dll)'],
      ['final-liga', 'Final Liga']];
    (MG.continentalUserComps ? MG.continentalUserComps(state) : [])
      .forEach(function (k) {
        compRows.push([k, MG.CONTINENTAL_NAMES[k] + ' (khusus)']);
      });
    var schemeCard = '<div class="card"><h2>' + ic('users',20) +
      ' Skema Tim</h2>' +
      '<details class="info-details"><summary>Info</summary><p class="small muted">Atur Tim A/B/C untuk tiap kompetisi, mis. Liga &amp; UCL Tim A, Piala Tim B. Skema otomatis dipakai saat laga kompetisi itu.</p></details>' +
      '<div class="chiprow" role="group" aria-label="Pilih skema yang diedit">' +
      ['A', 'B', 'C'].map(function (k) {
        return '<button class="chip' + (schemeEdit === k ? ' active' : '') +
          '" data-act="scheme-edit" data-id="' + k + '">Edit Tim ' + k + '</button>';
      }).join('') + '</div>' +
      '<div class="grid grid2">' + compRows.map(function (row) {
        var cur = state.schemeByComp[row[0]] ||
          (row[0] === 'piala' ? 'B' : 'A');
        return '<div><label for="scheme-comp-' + row[0] + '">' + esc(row[1]) +
          '</label><select id="scheme-comp-' + row[0] +
          '" data-scheme-comp="' + row[0] + '">' +
          ['A', 'B', 'C'].map(function (k) {
            return '<option value="' + k + '"' + (cur === k ? ' selected' : '') +
              '>Tim ' + k + '</option>';
          }).join('') + '</select></div>';
      }).join('') + '</div>' +
      '<p class="small muted mt">XI di bawah adalah <b>Tim ' + schemeEdit +
      '</b>. Ganti tab Edit Tim untuk menyusun skema lain.</p></div>';
    var settingsCard = '<div class="card"><h2>' + ic('tactics',20) + ' Pengaturan</h2>' +
      '<div class="grid grid2">' +
      sel('t-formation', 'Formasi', Object.keys(MG.FORMATIONS).map(function (f) { return [f, f]; }), t.formation) +
      sel('t-mentality', 'Mentalitas', [['bertahan','Bertahan'],['seimbang','Seimbang'],['menyerang','Menyerang']], t.mentality) +
      sel('t-pressing', 'Pressing', [['rendah','Rendah'],['sedang','Sedang'],['tinggi','Tinggi']], t.pressing) +
      sel('t-tempo', 'Tempo', [['lambat','Lambat'],['sedang','Sedang'],['cepat','Cepat']], t.tempo) +
      sel('t-line', 'Garis Pertahanan', [['rendah','Rendah'],['sedang','Sedang'],['tinggi','Tinggi']], t.line) +
      sel('t-width', 'Lebar Permainan', [['sempit','Sempit'],['sedang','Sedang'],['lebar','Lebar']], t.width) +
      '</div>' +
      '<div class="mt">' + kpi([
        ['Kekuatan Serang', power.attack.toFixed(1)],
        ['Kekuatan Bertahan', power.defense.toFixed(1)],
        ['Biaya Stamina/Laga', Math.round(power.staminaCost) + ' poin']
      ]) + '</div>' +
      '<button class="btn secondary mt" data-act="save-tactics">Simpan</button></div>';
    var pitchCard = '<section class="card card-wide bp-pitch-card"><div class="lineup-head"><div class="grow"><h2>Starting XI — Tim ' + schemeEdit + '</h2></div><span class="badge">' + picked.xi.length + '/11</span></div>' +
      envChipsHtml({ info: true, travel: true, fold: true }) +
      '<div class="pitch pitch-editor" aria-label="Visual lapangan formasi ' + esc(t.formation) + '">' +
      '<div class="pitch-mark pitch-halfway"></div><div class="pitch-mark pitch-center"></div>' +
      '<div class="pitch-box pitch-box-top"></div><div class="pitch-box pitch-box-bottom"></div>' + chipsHtml + '</div>' +
      '<details class="bp-details bp-fold"><summary>Bangku Cadangan (' + picked.bench.length + ')</summary><div class="bench-strip">' +
      (picked.bench.length ? picked.bench.map(function (p) {
        return '<div class="bench-chip"><b>' + esc(p.name) + '</b>' + saleBadges(p) +
          ' <span>' + esc(p.pos) + ' · ' + attrNum(p.rating) + '</span></div>';
      }).join('') : '<p class="small muted">Tidak ada pemain cadangan yang fit.</p>') + '</div></details>' +
      '<p class="small muted mt">Pemain cedera/skorsing tidak bisa dipilih. Pemain cadangan masuk XI lewat klik card slot yang cocok dengan posisinya.</p>' +
      '<label>Dasar Reset XI Tim ' + schemeEdit + '</label>' +
      '<div class="chiprow choice-row" role="group" aria-label="Dasar reset XI">' +
      [['rating', 'Rating'], ['minutes', 'Menit Main'], ['morale', 'Moral'],
       ['stamina', 'Stamina'], ['youth', 'Pemuda'], ['mixed', 'Campuran']]
        .map(function (o) {
          return '<button type="button" class="chip' +
            (resetBasis === o[0] ? ' active' : '') +
            '" data-act="reset-basis" data-id="' + o[0] + '" aria-pressed="' +
            (resetBasis === o[0]) + '">' + o[1] + '</button>';
        }).join('') + '</div>' +
      '<button class="btn secondary mt" data-act="auto-xi">Reset XI Tim ' +
      schemeEdit + '</button></section>';
    return '<main class="bp-page bp-tactics"><header class="bp-page-head"><div><p class="bp-eyebrow">Tim ' + schemeEdit + ' · ' + esc(t.formation) + '</p><h1>Taktik</h1></div><span class="bp-head-badge">' + esc(t.mentality) + '</span></header>' +
      '<section class="bp-stat-strip" aria-label="Ringkasan taktik"><div><span>Serang</span><b>' + power.attack.toFixed(1) + '</b></div><div><span>Bertahan</span><b>' + power.defense.toFixed(1) + '</b></div><div><span>Biaya stamina</span><b>' + Math.round(power.staminaCost) + ' poin/laga</b></div></section>' +
      pitchCard +
      '<details class="bp-fold-card"><summary>Pengaturan Formasi & Instruksi</summary>' + settingsCard + '</details>' +
      '<details class="bp-fold-card"><summary>Skema Tim A/B/C</summary>' + schemeCard + '</details>' +
      '<details class="bp-fold-card"><summary>Eksekutor Bola Mati</summary>' + setPieceHtml() + '</details>' +
      '<details class="bp-fold-card"><summary>Fokus Latihan</summary><div class="card"><h2>' + ic('dumbbell',20) + ' Fokus Latihan</h2><select id="training-focus">' +
      [['pemuda','Pengembangan Pemuda'],['fisik','Fisik & Pemulihan'],['taktik','Taktik Tim']].map(function (o) {
        return '<option value="' + o[0] + '"' + ((MG.trainingFocusOf ? MG.trainingFocusOf(state) : state.trainingFocus) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select><button class="btn mt" data-act="save-training">Simpan Fokus Latihan</button>' +
      '<div class="training-preview"><p class="small"><b class="good">Naik (+):</b> ' +
      'Pemuda = perkembangan U-21 · Fisik = latihan fisik &amp; pemulihan · ' +
      'Taktik = serangan + pertahanan laga</p>' +
      '<p class="small"><b class="bad">Turun (−):</b> ' +
      'fokus lain berjalan lebih lambat; Taktik sedikit menurunkan perkembangan individu</p></div>' +
      '<button class="btn secondary small mt" data-act="nav" data-id="akademi">Akademi</button></div></details></main>';
  }

  // ---------- Staff (V2.8.3 redesign total + marketplace) ----------
  var STAFF_ROLE_ICON = {
    commercial: 'bag', headcoach: 'whistle', assistant: 'users', gkcoach: 'shield',
    fitness: 'dumbbell', physio: 'medical', scout: 'search', academy: 'sprout',
    analyst: 'chart', ops: 'settings'
  };
  var STAFF_ROLE_SKILLS = {
    commercial: [['sponsorshipSales', 'Penjualan Sponsor'], ['marketing', 'Pemasaran'], ['fanEngagement', 'Engagement Fans'], ['negotiation', 'Negosiasi']],
    headcoach: [['technicalCoaching', 'Latihan Teknik'], ['tacticalCoaching', 'Latihan Taktik'], ['youthDevelopment', 'Pengembangan Muda'], ['manManagement', 'Manajemen Pemain']],
    assistant: [['technicalCoaching', 'Latihan Teknik'], ['motivation', 'Motivasi'], ['manManagement', 'Manajemen Pemain'], ['adaptability', 'Adaptasi']],
    gkcoach: [['goalkeepingCoaching', 'Latihan Kiper'], ['technicalCoaching', 'Latihan Teknik'], ['mentalCoaching', 'Latihan Mental'], ['motivation', 'Motivasi']],
    fitness: [['fitnessCoaching', 'Latihan Fisik'], ['sportsScience', 'Sport Science'], ['injuryPrevention', 'Pencegahan Cedera'], ['motivation', 'Motivasi']],
    physio: [['physiotherapy', 'Fisioterapi'], ['injuryPrevention', 'Pencegahan Cedera'], ['sportsScience', 'Sport Science'], ['adaptability', 'Adaptasi']],
    scout: [['playerAbilityJudgement', 'Penilaian Kemampuan'], ['potentialJudgement', 'Penilaian Potensi'], ['dataAnalysis', 'Analisis Data'], ['negotiation', 'Negosiasi']],
    academy: [['youthDevelopment', 'Pengembangan Muda'], ['potentialJudgement', 'Penilaian Potensi'], ['technicalCoaching', 'Latihan Teknik'], ['leadership', 'Kepemimpinan']],
    analyst: [['dataAnalysis', 'Analisis Data'], ['tacticalCoaching', 'Latihan Taktik'], ['playerAbilityJudgement', 'Penilaian Kemampuan'], ['adaptability', 'Adaptasi']],
    ops: [['leadership', 'Kepemimpinan'], ['negotiation', 'Negosiasi'], ['adaptability', 'Adaptasi'], ['manManagement', 'Manajemen Orang']]
  };
  function staffEffectText(fx) {
    return {
      commercial: 'Nilai sponsor ×' + fx.sponsorMult.toFixed(2) + ' • merchandise ×' + fx.merchMult.toFixed(2) +
        ' • okupansi ' + (fx.occupancyBonus >= 0 ? '+' : '') + Math.round(fx.occupancyBonus * 100) + '%',
      headcoach: 'Perkembangan pemain ×' + fx.devMult.toFixed(2) + ' • bonus taktik laga dari rating ' + fx.coach,
      assistant: 'Membantu latihan (termasuk di ×' + fx.devMult.toFixed(2) + ') • rating ' + fx.assistant,
      gkcoach: 'Perkembangan kiper ×' + fx.gkDevMult.toFixed(2) + ' • bonus pertahanan kiper rating ' + fx.gk,
      fitness: 'Pemulihan stamina +' + fx.staminaRecovery.toFixed(1) + '/pekan',
      physio: 'Risiko cedera ×' + fx.injuryRisk.toFixed(2) + (fx.recoveryBonus ? ' • pulih 1 pekan lebih cepat' : ''),
      scout: fx.scoutError === 0 ? 'Penilaian pemain akurat' : 'Penilaian pemain meleset ±' + fx.scoutError + ' rating',
      academy: 'Kualitas prospek akademi ±' + Math.round(fx.academyQuality),
      analyst: 'Bonus analisis lawan: serangan ' + (fx.analystBonus >= 0 ? '+' : '') + fx.analystBonus.toFixed(2) +
        (fx.analystDefBonus ? ' • bertahan +' + fx.analystDefBonus.toFixed(2) : ''),
      ops: 'Biaya operasional ×' + fx.opsCostMult.toFixed(2) + ' • kelelahan perjalanan ×' + fx.travelMult.toFixed(2)
    };
  }
  function staffSkillBars(st, roleKey) {
    return '<div class="staff-skills">' + (STAFF_ROLE_SKILLS[roleKey] || []).map(function (pair) {
      var v = (st.skills && st.skills[pair[0]]) || st.rating;
      return '<div class="staff-skill"><span>' + esc(pair[1]) + '</span>' +
        '<span class="staff-bar"><i class="' + attrClass(v) + '" style="width:' + Math.max(4, Math.min(100, v)) + '%"></i></span>' + attrNum(v) + '</div>';
    }).join('') + '</div>';
  }
  function staffTabsHtml() {
    return '<div class="chiprow" role="tablist" aria-label="Staff">' +
      [['saya', 'Staff Saya'], ['market', 'Marketplace Staff']].map(function (t) {
        return '<button class="chip' + (staffTab === t[0] ? ' active' : '') + '" data-act="staff-tab" data-id="' + t[0] +
          '" role="tab" aria-selected="' + (staffTab === t[0]) + '">' + t[1] + '</button>';
      }).join('') + '</div>';
  }
  function staffNatHtml(person) {
    var cid = person.natId || (MG.staffCountryIdByName
      ? MG.staffCountryIdByName(person.nat) : null);
    var name = person.nat || (cid ? MG.staffCountryName(cid) : 'Indonesia');
    return '<span class="staff-nat">' + (cid ? MG.flagImg(cid, 18) : '') +
      esc(name) + '</span>';
  }
  function viewStaffMine(fx) {
    var effectText = staffEffectText(fx);
    var totalWage = MG.staffWageTotal(state);
    var html = ''; void totalWage;
    html += '<div class="card"><div class="player-list">' + MG.STAFF_ROLES.map(function (role) {
      var st = state.staff[role.key];
      var focus = MG.staffFocusOf(state, role.key);
      var focusOpt = MG.STAFF_FOCUS[role.key].find(function (o) { return o.key === focus; });
      var open = !!staffOpen[role.key];
      var row = '<button class="player-row2" data-act="staff-toggle" data-id="' + role.key +
        '" aria-expanded="' + open + '">' +
        '<span class="player-line1"><span class="staff-ico">' + ic(STAFF_ROLE_ICON[role.key], 20) +
        '</span><b>' + esc(st.name) + '</b><span class="grow"></span>' + ratingBadge(st.rating) + '</span>' +
        '<span class="player-facts compact">' +
        factChip('briefcase', 'Peran', esc(role.name)) +
        factChip('coins', 'Gaji', MG.fmtRp(st.wage) + '/bln') +
        factChip('scroll', 'Kontrak', st.contract + ' musim') + '</span></button>';
      if (!open) return row;
      return row + '<div class="staff-detail bp-staff-detail">' +
        '<p class="small muted">' + esc(role.desc) + ' ' + st.age + ' thn • ' +
        staffNatHtml(st) + ' • reputasi ' + (st.reputation || st.rating) +
        ' • pengalaman ' + (st.experience || 0) + ' thn</p>' +
        staffSkillBars(st, role.key) +
        '<p class="staff-effect">' + ic('trend', 15) + ' Efek: <b>' +
        esc(effectText[role.key]) + '</b></p>' +
        '<div class="staff-focus"><span class="small muted">Fokus tugas:</span><div class="chiprow">' +
        MG.STAFF_FOCUS[role.key].map(function (o) {
          return '<button class="chip small-chip' + (focus === o.key ? ' active' : '') +
            '" data-act="staff-focus" data-id="' + role.key + ':' + o.key +
            '" aria-pressed="' + (focus === o.key) + '">' + esc(o.label) + '</button>';
        }).join('') + '</div><p class="small muted">' + esc(focusOpt.desc) + '</p></div>' +
        '<button class="btn secondary small" data-act="staff-market-role" data-id="' + role.key + '">' +
        ic('search', 15) + ' Cari Pengganti</button></div>';
    }).join('') + '</div></div>';
    return html;
  }
  function viewStaffMarket() {
    var roleFilter = staffMarketRole;
    var q = staffMarketQ.trim().toLowerCase();
    var list = (state.staffMarket || []).filter(function (cand) {
      if (roleFilter !== 'semua' && cand.role !== roleFilter) return false;
      if (q && (cand.name + ' ' + (cand.nat || '') + ' ' + (cand.fromClub || '')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var sorters = {
      rating: function (a, b) { return b.rating - a.rating; },
      gaji: function (a, b) { return a.wage - b.wage; },
      nilai: function (a, b) { return (b.rating / Math.max(1, b.wage)) - (a.rating / Math.max(1, a.wage)); },
      umur: function (a, b) { return a.age - b.age; }
    };
    list.sort(sorters[staffMarketSort] || sorters.rating);
    var html = '<div class="card staff-hero">' +
      '<p class="small muted">Kandidat menyesuaikan level klub Anda dan berputar tiap fase musim ' +
      '(awal/tengah/paruh/akhir). Staff jauh di atas level klub bisa menolak. ' +
      'Biaya awal = pesangon staff lama (3 bulan gaji) + kompensasi klub asal bila ada.</p>' +
      '<div class="staff-filters">' +
      '<label>Peran<select id="staff-market-role"><option value="semua"' + (roleFilter === 'semua' ? ' selected' : '') + '>Semua peran</option>' +
      MG.STAFF_ROLES.map(function (r) {
        return '<option value="' + r.key + '"' + (roleFilter === r.key ? ' selected' : '') + '>' + esc(r.name) + '</option>';
      }).join('') + '</select></label>' +
      '<label>Urutkan<select id="staff-market-sort">' +
      [['rating', 'Rating tertinggi'], ['gaji', 'Gaji termurah'], ['nilai', 'Nilai terbaik (rating/gaji)'], ['umur', 'Termuda']].map(function (o) {
        return '<option value="' + o[0] + '"' + (staffMarketSort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></label>' +
      '<label class="grow">Cari nama / negara / klub asal<span class="flex"><input id="staff-market-q" class="grow" placeholder="cth. Belanda, bebas..." value="' + esc(staffMarketQ) + '">' +
      '<button class="btn secondary small" data-act="staff-market-search">Cari</button></span></label>' +
      '</div><p class="small muted">' + list.length + ' kandidat tampil dari ' + (state.staffMarket || []).length +
      ' di marketplace fase ini. Saldo: <b>' + MG.fmtRp(state.balance) + '</b></p></div>';
    if (!list.length) {
      return html + '<div class="card"><p class="muted">Tidak ada kandidat cocok dengan filter. Longgarkan pencarian atau pilih peran lain.</p></div>';
    }
    html += '<div class="staff-grid">' + list.map(function (cand) {
      var role = MG.STAFF_ROLES.find(function (r) { return r.key === cand.role; });
      var quote = MG.staffHireQuote(state, cand);
      var cur = state.staff[cand.role];
      var delta = cand.rating - cur.rating;
      return '<article class="card staff-card bp-staff-card">' +
        '<div class="staff-card-head"><span class="staff-ico">' + ic(STAFF_ROLE_ICON[cand.role], 22) + '</span>' +
        '<div class="grow"><h3>' + esc(cand.name) + '</h3><p class="small muted">' + esc(role.name) + ' • ' +
        cand.age + ' thn • ' + staffNatHtml(cand) + '</p></div>' + ratingBadge(cand.rating) + '</div>' +
        '<div class="staff-meta"><span>' + (cand.fromClub ? ic('building', 15) + ' ' + esc(cand.fromClub) : ic('tag', 15) + ' Bebas (tanpa klub)') + '</span>' +
        '<span>reputasi ' + (cand.reputation || cand.rating) + ' • pengalaman ' + (cand.experience || 0) + ' thn</span></div>' +
        staffSkillBars(cand, cand.role) +
        '<p class="small">Menggantikan <b>' + esc(cur.name) + '</b> (rating ' + cur.rating + ') ' +
        '<span class="' + (delta > 0 ? 'good' : delta < 0 ? 'bad' : 'muted') + '">(' + (delta > 0 ? '+' : '') + delta + ' rating)</span></p>' +
        '<div class="staff-cost"><span>Gaji minta<b>' + MG.fmtRp(cand.wage) + '/bln</b></span>' +
        '<span>Pesangon lama<b>' + MG.fmtRp(quote.severance) + '</b></span>' +
        '<span>Kompensasi<b>' + (quote.compFee ? MG.fmtRp(quote.compFee) : '—') + '</b></span>' +
        '<span>Total awal<b>' + MG.fmtRp(quote.total) + '</b></span></div>' +
        (!quote.willAccept
          ? '<p class="small bad">' + ic('ban', 15) + ' Kemungkinan menolak: level klub terlalu jauh di bawah ratingnya.</p>'
          : !quote.affordable
            ? '<p class="small bad">' + ic('alert', 15) + ' Saldo tidak cukup untuk biaya awal.</p>'
            : '<p class="small good">' + ic('check', 15) + ' Bersedia bergabung. Kontrak ' + cand.contract + ' musim.</p>') +
        '<button class="btn small" data-act="hire-staff-confirm" data-id="' + cand.id + '">Rekrut ' + esc(cand.name.split(' ')[0]) + '</button>' +
        '</article>';
    }).join('') + '</div>';
    return html;
  }
  function viewStaff() {
    if (MG.ensureStaffMarket) MG.ensureStaffMarket(state);
    var fx = MG.staffEffects(state);
    return '<main class="bp-page bp-staff">' + bpHead('Manajemen klub', 'Staff', MG.STAFF_ROLES.length + ' peran') +
      bpStats('Ringkasan staff', [['Total gaji', '<span class="bp-money">' + MG.fmtRp(MG.staffWageTotal(state)) + '/bln</span>'], ['Rata-rata', Math.round(MG.STAFF_ROLES.reduce(function (a, r) { return a + state.staff[r.key].rating; }, 0) / MG.STAFF_ROLES.length) + '/100'], ['Kandidat', (state.staffMarket || []).length + ' orang']]) +
      staffTabsHtml() + (staffTab === 'market' ? viewStaffMarket() : viewStaffMine(fx)) + '</main>';
  }
  function hireStaffModal(candId) {
    var cand = (state.staffMarket || []).find(function (s) { return s.id === candId; });
    if (!cand) { toast('Kandidat tidak ditemukan.', true); return; }
    var role = MG.STAFF_ROLES.find(function (r) { return r.key === cand.role; });
    var q = MG.staffHireQuote(state, cand);
    modal = { kind: 'staff',
      title: 'Rekrut ' + cand.name + '?',
      html: '<p><b>' + esc(cand.name) + '</b> (rating ' + cand.rating + ', ' + cand.age + ' thn, ' +
        staffNatHtml(cand) + ') menjadi <b>' + esc(role.name) + '</b> menggantikan <b>' +
        esc(q.old ? q.old.name : '-') + '</b> (rating ' + (q.old ? q.old.rating : '-') + ').</p>' +
        '<div class="staff-cost"><span>Gaji baru<b>' + MG.fmtRp(cand.wage) + '/bln</b></span>' +
        '<span>Selisih gaji<b>' + (q.wageDelta >= 0 ? '+' : '') + MG.fmtRp(q.wageDelta) + '/bln</b></span>' +
        '<span>Pesangon ' + esc(q.old ? q.old.name : 'staff lama') + '<b>' + MG.fmtRp(q.severance) + '</b></span>' +
        '<span>Kompensasi' + (cand.fromClub ? ' ke ' + esc(cand.fromClub) : '') + '<b>' +
        (q.compFee ? MG.fmtRp(q.compFee) : '— (bebas)') + '</b></span>' +
        '<span>Total dibayar sekarang<b>' + MG.fmtRp(q.total) + '</b></span>' +
        '<span>Saldo sesudahnya<b>' + MG.fmtRp(state.balance - q.total) + '</b></span></div>' +
        '<p class="small muted">Kontrak ' + cand.contract + ' musim. Efek staff baru langsung berlaku ' +
        'ke latihan/scout/komersial/akademi sesuai perannya, dan gajinya masuk proyeksi Keuangan.</p>' +
        (!q.willAccept ? '<p class="small bad">' + esc(q.reason) + '</p>' : '') +
        (!q.affordable ? '<p class="small bad">Saldo tidak cukup untuk total biaya awal.</p>' : ''),
      footer: '<button class="btn secondary" data-act="close-modal">Batal</button>' +
        '<button class="btn" data-act="hire-staff" data-id="' + cand.id + '">Ya, Rekrut</button>'
    };
  }

  // ---------- Transfer lanjutan V2.5.1 ----------
  function transferWindowBannerHtml() {
    if (!MG.transferWindowInfo) return '';
    var info = MG.transferWindowInfo(state);
    if (!info.open && !info.nearDeadline) return '';
    return '<div class="card transfer-window' + (info.isDeadlineDay ? ' deadline' : '') + '">' +
      '<h2>' + ic('transfer',20) + ' ' + (info.isDeadlineDay ? 'Deadline Day!' : 'Jendela Transfer') + '</h2>' +
      '<p class="small">' + esc(info.text) + ' Awal Musim Pekan 1–7 • Paruh Musim Pekan 20–25.</p>' +
      '<button class="btn secondary small mt" data-act="nav" data-id="caripemain">Buka Cari Pemain</button></div>';
  }
  function agentLoyaltyHtml(p) {
    if (!MG.ensurePlayerAgent) return '';
    MG.ensurePlayerAgent(p, state.userClubId);
    var style = MG.AGENT_STYLES[p.agent.style];
    var clauses = MG.activeClauses ? MG.activeClauses(state).filter(function (c) {
      return c.playerId === p.id;
    }) : [];
    return '<div class="card mt agent-card"><h3>' + ic('briefcase',20) + ' Agen &amp; Loyalitas</h3>' +
      '<p class="small">Agen: <b>' + esc(p.agent.name) + '</b> (' + esc(style.label) +
      ', fee agen ' + Math.round(style.feeRate * 100) + '% dari fee transfer). ' +
      'Loyalitas ke klub: <b>' + p.loyalty + '/100</b>' +
      (p.transferRequest ? ' — <b class="bad">meminta dijual</b>' : p.unhappy ? ' — <b class="warn">tidak bahagia</b>' : '') +
      '. Pemain loyal bisa menolak klub setara; agen keras/serakah menaikkan tuntutan gaji dan fee.</p>' +
      '<div class="meter"><i class="' + (p.loyalty < 35 ? 'low' : p.loyalty < 60 ? 'mid' : '') +
      '" style="width:' + p.loyalty + '%"></i></div>' +
      (clauses.length ? '<p class="small mt">Klausul aktif: ' + clauses.map(function (c) {
        return c.type === 'sell-on'
          ? 'sell-on ' + c.pct + '% untuk ' + esc(club(c.beneficiaryClubId).name)
          : 'buy-back ' + MG.fmtRp(c.fee) + ' oleh ' + esc(club(c.beneficiaryClubId).name) +
            ' sampai musim ' + c.expiresSeason;
      }).join('; ') + '.</p>' : '') + '</div>';
  }
  function clauseSummaryText(offer) {
    var parts = [];
    if (offer.sellOnPct) parts.push('sell-on ' + offer.sellOnPct + '%');
    if (offer.buyBackFee) parts.push('buy-back ' + MG.fmtRp(offer.buyBackFee) +
      ' (' + (offer.buyBackSeasons || 2) + ' musim)');
    if (offer.installmentPct) parts.push('cicilan ' + offer.installmentPct + '% musim depan');
    if (offer.bonusAmount) parts.push('bonus ' + MG.fmtRp(offer.bonusAmount) +
      ' bila ' + (offer.bonusApps ? offer.bonusApps + ' main' : '') +
      (offer.bonusApps && offer.bonusGoals ? ' + ' : '') +
      (offer.bonusGoals ? offer.bonusGoals + ' gol' : ''));
    return parts.length ? parts.join(', ') : 'tanpa klausul tambahan';
  }
  function negotiationHtml(thread) {
    var incoming = thread.direction === 'in';
    var otherId = incoming ? thread.toClubId : thread.fromClubId;
    var statusLabel = {
      'awaiting-user': 'Menunggu keputusan Anda', counter: 'Counter-offer menunggu',
      'fee-agreed': 'Fee sepakat — selesaikan syarat pribadi'
    }[thread.status] || thread.status;
    var currentFee = thread.status === 'counter' && thread.counterFee != null
      ? thread.counterFee : thread.offer.fee;
    var html = '<div class="card negotiation-card bp-negotiation"><div class="flex"><div class="grow">' +
      '<h3>' + ic('transfer',20) + ' ' + (incoming ? 'Tawaran Masuk: ' : 'Negosiasi Beli: ') +
      esc(thread.playerName) + '</h3>' +
      '<p class="small muted">' + esc(club(thread.fromClubId).name) + ' → ' +
      esc(club(thread.toClubId).name) + ' • ' + esc(statusLabel) + ' • putaran ' +
      thread.round + '/' + thread.maxRounds +
      (thread.expiresMd != null ? ' • kedaluwarsa setelah ' + MG.pekanLabel(thread.expiresMd) : '') + '</p></div>' +
      badge(otherId === 'free' ? state.userClubId : otherId, 44) + '</div>' +
      '<p class="small">Fee saat ini: <b>' + MG.fmtRp(currentFee) + '</b> • gaji tawaran ' +
      MG.fmtRp(thread.offer.wage) + '/bulan • kontrak ' + thread.offer.years + ' musim<br>' +
      'Klausul: ' + esc(clauseSummaryText(thread.offer)) + '</p>' +
      (thread.reason ? '<p class="small mt">' + esc(thread.reason) + '</p>' : '') +
      '<details class="mt"><summary>Riwayat negosiasi</summary>' +
      thread.history.map(function (h) {
        return '<div class="listrow"><div class="grow small">' + esc(h.label) +
          '<div class="small muted">Musim ' + h.season + ' • ' + MG.pekanLabel(h.md) + '</div></div>' +
          '<b>' + MG.fmtRp(h.fee) + '</b></div>';
      }).join('') + '</details>';
    if (incoming) {
      html += '<div class="negotiation-actions mt">' +
        '<button class="btn" data-act="accept-incoming" data-id="' + esc(thread.id) + '">Terima ' +
        MG.fmtRp(currentFee) + '</button>' +
        '<button class="btn secondary" data-act="reject-incoming" data-id="' + esc(thread.id) + '">Tolak</button></div>' +
        valBox('counter-' + thread.id, 'Harga minta Anda untuk counter',
          Math.round(currentFee * 1.15), { base: currentFee }) +
        '<button class="btn secondary mt" data-act="counter-incoming" data-id="' + esc(thread.id) + '">Counter Harga</button>';
    } else {
      if (thread.status === 'fee-agreed') {
        html += '<div class="negotiation-actions mt"><button class="btn" data-act="accept-buy-counter" data-id="' +
          esc(thread.id) + '">Selesaikan Transfer</button>' +
          '<button class="btn secondary" data-act="withdraw-negotiation" data-id="' + esc(thread.id) + '">Mundur</button></div>';
      } else {
        html += '<div class="negotiation-actions mt"><button class="btn" data-act="accept-buy-counter" data-id="' +
          esc(thread.id) + '">Terima Counter ' + MG.fmtRp(currentFee) + '</button>' +
          '<button class="btn secondary" data-act="withdraw-negotiation" data-id="' + esc(thread.id) + '">Mundur</button></div>' +
          valBox('counter-' + thread.id, 'Tawaran balasan Anda',
            Math.round(currentFee * 0.97), { base: currentFee }) +
          '<button class="btn secondary mt" data-act="counter-buy" data-id="' + esc(thread.id) + '">Balas Tawaran</button>';
      }
    }
    return html + '</div>';
  }
  function clausesHtml() {
    if (!MG.ensureTransferState) return '';
    MG.ensureTransferState(state);
    var clauses = MG.activeClauses(state);
    var obligations = MG.transferObligations(state, true);
    var bonuses = state.transferMarket.bonuses.filter(function (b) { return b.status === 'pending'; });
    if (!clauses.length && !obligations.length && !bonuses.length) return '';
    var html = '<div class="card"><h2>' + ic('scroll',20) + ' Klausul &amp; Kewajiban Transfer</h2>';
    clauses.forEach(function (c) {
      html += '<div class="listrow clause-row"><div class="grow"><b>' + esc(c.playerName) + '</b> — ' +
        (c.type === 'sell-on'
          ? 'sell-on ' + c.pct + '% untuk ' + esc(club(c.beneficiaryClubId).name) +
            ' bila dijual lagi dari ' + esc(club(c.currentClubId).name)
          : 'buy-back ' + MG.fmtRp(c.fee) + ' oleh ' + esc(club(c.beneficiaryClubId).name) +
            ', berlaku sampai musim ' + c.expiresSeason) + '</div>' +
        (c.type === 'buy-back' && c.beneficiaryClubId === state.userClubId
          ? '<button class="btn small" data-act="execute-buyback" data-id="' + esc(c.id) + '">Eksekusi Buy-Back</button>' : '') +
        '</div>';
    });
    obligations.forEach(function (o) {
      var payer = o.payerClubId === state.userClubId;
      html += '<div class="listrow clause-row"><div class="grow"><b>Cicilan ' + esc(o.playerName) + '</b> — ' +
        esc(club(o.payerClubId).name) + ' membayar ' + esc(club(o.payeeClubId).name) +
        ' pada musim ' + o.dueSeason + '</div><b class="' + (payer ? 'bad' : 'good') + '">' +
        (payer ? '-' : '+') + MG.fmtRp(o.amount) + '</b></div>';
    });
    bonuses.forEach(function (b) {
      html += '<div class="listrow clause-row"><div class="grow"><b>Bonus ' + esc(b.playerName) + '</b> — ' +
        MG.fmtRp(b.amount) + ' bila ' + (b.appsTarget ? b.appsTarget + ' main' : '') +
        (b.appsTarget && b.goalsTarget ? ' + ' : '') + (b.goalsTarget ? b.goalsTarget + ' gol' : '') +
        ' (progres ' + b.progressApps + ' main, ' + b.progressGoals + ' gol)</div></div>';
    });
    return html + '</div>';
  }


  // ---------- Cari Pemain (V3.13 gabungan Transfer/Scouting/
  // Marketplace) ---------- Tab Jelajah (negara>liga/klub>pemain),
  // Prospek (filter muda + tugaskan scout + rekomendasi), Pasar
  // (filter marketplace incl. dijual/pinjaman/bebas transfer),
  // Negosiasi (thread, klausul, minta dijual, riwayat), Shortlist.
  // Semua aksi lama dipertahankan di tab terkait; jual/pinjamkan
  // pemain sendiri tetap dari modal Skuat, bebas transfer dari
  // filter status Pasar. Route lama diarahkan resolveScreen().
  function transferTabsHtml() {
    var negCount = 0;
    if (MG.activeNegotiations) {
      negCount = MG.activeNegotiations(state).filter(function (t) {
        return ['awaiting-user', 'counter', 'fee-agreed'].indexOf(t.status) >= 0;
      }).length;
    }
    var shortCount = (state.shortlist || []).length;
    return '<div class="chiprow cari-tabs" role="tablist" aria-label="Cari Pemain">' +
      [['jelajah', 'Jelajah'],
       ['prospek', 'Prospek'],
       ['pasar', 'Pasar'],
       ['utama', 'Negosiasi' + (negCount ? ' (' + negCount + ')' : '')],
       ['shortlist', 'Shortlist' + (shortCount ? ' (' + shortCount + ')' : '')]
      ].map(function (t) {
        return '<button class="chip' + (transferTab === t[0] ? ' active' : '') +
          '" data-act="transfer-tab" data-id="' + t[0] + '" role="tab" aria-selected="' +
          (transferTab === t[0]) + '">' + t[1] + '</button>';
      }).join('') + '</div>';
  }
  function viewCariPemain() {
    var open = MG.transferWindowOpen(state);
    var fx = MG.staffEffects(state);
    if (MG.ensureTransferState) MG.ensureTransferState(state);
    if (MG.ensureMarketListings) MG.ensureMarketListings(state);
    if (CARI_TABS.indexOf(transferTab) < 0) transferTab = 'jelajah';
    var winInfo = MG.transferWindowInfo ? MG.transferWindowInfo(state) : null;
    var html = '<main class="bp-page bp-transfer bp-cari-pemain"><header class="bp-page-head"><div><p class="bp-eyebrow">Jendela transfer</p><h1>Cari Pemain</h1></div><span class="bp-head-badge">' + (open ? 'Terbuka' : 'Tutup') + '</span></header>' +
      '<section class="bp-stat-strip" aria-label="Ringkasan cari pemain"><div><span>Dana</span><b class="bp-money">' + MG.fmtRp(state.balance) + '</b></div><div><span>Pekan</span><b>' + (state.matchdayIndex + 1) + '</b></div><div><span>Shortlist</span><b>' + (state.shortlist || []).length + '</b></div></section>' +
      '<div class="card bp-focus transfer-window' + (winInfo && winInfo.isDeadlineDay ? ' deadline' : '') +
      '"><p class="window-line"><b>' +
      (winInfo ? esc(winInfo.text) : 'Jendela ' + (open ? 'terbuka' : 'tutup')) +
      '</b></p>' +
      '<details class="info-details"><summary>Info</summary>' +
      '<p class="small muted">Jendela: Pekan 1–7 &amp; 20–25 • sekarang pekan ' +
      (state.matchdayIndex + 1) + '. Bebas transfer tetap bisa direkrut ' +
      '(tab Pasar, status Bebas Transfer). Rating lawan samar sampai ' +
      'di-scout (tab Prospek). Scout rating ' +
      fx.scout + (fx.scoutError ? ' (meleset ±' + fx.scoutError + ')' : ' (akurat)') +
      '.</p></details></div>';
    html += transferTabsHtml();
    if (transferTab === 'utama') html += viewTransferUtama(open, fx);
    else if (transferTab === 'prospek') html += viewProspek(fx);
    else if (transferTab === 'pasar') html += viewMarketplace();
    else if (transferTab === 'shortlist') html += shortlistHtml() +
      rekomendasiHtml();
    else html += viewBrowse();
    return html + '</main>';
  }
  // Baris pemain bersama untuk Jelajahi Negara & Marketplace: logo klub,
  // badge Dijual/Pinjaman/Muda, rating fog-of-war, Bid/Pinjam/Shortlist.
  function marketPlayerRow(x) {
    var p = x.player, clubId = x.clubId;
    var isPreview = !!(x.catalog || x.preview ||
      (clubId !== 'free' && !(state.clubs || {})[clubId]));
    var level = clubId === 'free' ? 100 : MG.scoutedLevel(state, p, clubId);
    var shown = clubId === 'free' ? p.rating : MG.fogRating(state, p, clubId);
    // V3.13: baris ringkas tanpa '??' dan tanpa 'Scout N%' berulang;
    // potensi hanya tampil bila sudah terungkap (level >= 60),
    // rating fog '??' disembunyikan compactPlayerRow.
    var pot = level >= 60 ? p.potential : null;
    return compactPlayerRow(p, { clubId: clubId, clubName: x.clubName,
      shownRating: shown, pot: pot, preview: isPreview,
      external: clubId !== state.userClubId });
  }
  function browseCrumbHtml() {
    var country = browseCountryId ? MG.countryById(browseCountryId) : null;
    var cd = browseClubId ? club(browseClubId) : null;
    var html = '<div class="chiprow browse-crumb" aria-label="Jalur jelajah">' +
      '<button class="chip small-chip' + (!country ? ' active' : '') +
      '" data-act="browse-home">' + ic('globe', 14) + ' Negara</button>';
    if (country) {
      html += '<span class="crumb-sep">›</span><button class="chip small-chip' +
        (!cd ? ' active' : '') + '" data-act="browse-country" data-id="' + country.id + '">' +
        MG.flagImg(country.id, 22) + ' ' + esc(country.name) + '</button>';
    }
    if (cd) {
      html += '<span class="crumb-sep">›</span><span class="chip small-chip active">' +
        esc(cd.name) + '</span>';
    }
    return html + '</div>';
  }
  function viewBrowse() {
    if (browseClubId) return viewBrowseSquad();
    if (browseCountryId) return viewBrowseClubs();
    var q = browseQ.trim().toLowerCase();
    var countries = MG.browseCountries(state).filter(function (c) {
      return !q || (c.name + ' ' + c.region).toLowerCase().indexOf(q) >= 0;
    });
    var html = '<div class="card bp-focus"><h2>' + ic('globe', 20) + ' Jelajahi Negara</h2>' +
      '<p class="small muted mb">Negara → klub → pemain, lalu <b>Bid</b>/<b>Pinjam</b>. Rating lawan samar sampai di-scout; skuad pratinjau tidak menggelembungkan save.</p>' +
      '<label class="grow">Cari negara<span class="flex"><input id="browse-q" class="grow" ' +
      'placeholder="cth. Inggris, ASEAN, Brasil..." value="' + esc(browseQ) + '">' +
      '<button class="btn secondary small" data-act="browse-search">Cari</button></span></label></div>';
    if (!countries.length) {
      return html + '<div class="card">' +
        emptyState('search', 'Negara tidak ditemukan', 'Coba kata kunci lain, bos.') + '</div>';
    }
    html += '<div class="browse-grid bp-country-grid">' + countries.map(function (c) {
      return '<button class="card country-card" data-act="browse-country" data-id="' + c.id + '">' +
        MG.flagImg(c.id, 44) + '<span class="grow"><b>' + esc(c.name) + '</b>' +
        (c.isUserCountry ? ' <span class="badge gold">Negara kamu</span>' : '') +
        '<span class="small muted country-meta">' + esc(c.region) + ' • ' + c.leagueCount +
        ' liga • ' + c.clubCount + ' klub</span></span>' + ic('arrow', 18) + '</button>';
    }).join('') + '</div>';
    return html;
  }
  function viewBrowseClubs() {
    var country = MG.countryById(browseCountryId);
    if (!country) { browseCountryId = null; return viewBrowse(); }
    var q = browseQ.trim().toLowerCase();
    var groups = MG.browseCountryClubs(state, browseCountryId).map(function (g) {
      return { league: g.league, clubs: g.clubs.filter(function (x) {
        return !q || (x.club.name + ' ' + (x.club.city || '')).toLowerCase().indexOf(q) >= 0;
      }) };
    }).filter(function (g) { return g.clubs.length; });
    var html = browseCrumbHtml() +
      '<div class="card"><h2>' + MG.flagImg(country.id, 34) + ' Klub di ' + esc(country.name) + '</h2>' +
      '<label class="grow">Cari klub<span class="flex"><input id="browse-q" class="grow" ' +
      'placeholder="cth. Arsenal, Mojokerto..." value="' + esc(browseQ) + '">' +
      '<button class="btn secondary small" data-act="browse-search">Cari</button></span></label></div>';
    if (!groups.length) {
      return html + '<div class="card">' +
        emptyState('search', 'Klub tidak ditemukan', 'Coba kata kunci lain, bos.') + '</div>';
    }
    groups.forEach(function (g) {
      html += '<details class="bp-fold-card" open><summary>' + esc(g.league.name) + ' · tier ' + g.league.tier + '</summary><div class="card"><h3>' + ic('trophy', 18) + ' ' + esc(g.league.name) +
        ' <span class="small muted">tier ' + g.league.tier + ' • ' + g.clubs.length + ' klub</span></h3>' +
        g.clubs.map(function (x) {
          var c = x.club;
          return '<div class="listrow">' + badge(c.id, 40) +
            '<div class="grow"><b>' + esc(c.name) + '</b>' +
            (x.isUserClub ? ' <span class="badge gold">Klub kamu</span>' : '') +
            (x.instantiated && !x.isUserClub ? ' <span class="badge">Aktif di save</span>' : '') +
            '<div class="small muted">' + esc(c.city || country.name) + ' • kekuatan ' + c.strength +
            ' • ' + esc(MG.dataStatusLabel(c)) + '</div></div>' +
            '<button class="btn secondary small" data-act="browse-club" data-id="' + c.id +
            '">Lihat Pemain</button></div>';
        }).join('') + '</div></details>';
    });
    return html;
  }
  function viewBrowseSquad() {
    var info = MG.previewClubSquad(state, browseClubId);
    if (!info) { browseClubId = null; return viewBrowse(); }
    var cd = info.club;
    var league = MG.leagueById(cd.leagueId);
    var country = MG.countryById(cd.country);
    var q = browsePlayerQ.trim().toLowerCase();
    var players = info.players.slice().sort(function (a, b) {
      return (MG.POS_ORDER[a.pos] || 9) - (MG.POS_ORDER[b.pos] || 9) || b.rating - a.rating;
    }).filter(function (p) {
      return !q || (p.name + ' ' + p.pos).toLowerCase().indexOf(q) >= 0;
    });
    var html = browseCrumbHtml() +
      '<div class="card"><div class="flex browse-club-head">' + badge(cd.id, 52) +
      '<div class="grow"><h2>' + esc(cd.name) + '</h2>' +
      '<p class="small muted">' + (country ? MG.flagImg(country.id, 22) + ' ' + esc(country.name) + ' • ' : '') +
      esc(league ? league.name : '') + ' • kekuatan ' + cd.strength + ' • ' +
      esc(MG.dataStatusLabel(cd)) + '</p></div></div>' +
      (info.preview
        ? '<p class="small muted mt">' + ic('info', 14) + ' Skuad pratinjau (' +
          (info.realData ? 'data asli' : info.partialData
            ? 'sebagian pemain asli (bintang) + generated berlabel'
            : 'generated berlabel') +
          '), rating samar sampai di-scout. Klub masuk save saat Bid/Pinjam/Shortlist.</p>'
        : '<p class="small muted mt">' + ic('check', 14) + ' Klub aktif di save kamu.</p>') +
      '<label class="grow">Cari pemain<span class="flex"><input id="browse-player-q" class="grow" ' +
      'placeholder="nama atau posisi (GK/DF/MF/FW)..." value="' + esc(browsePlayerQ) + '">' +
      '<button class="btn secondary small" data-act="browse-player-search">Cari</button></span></label></div>';
    html += '<div class="card bp-player-list"><h3>' + ic('users', 18) + ' Skuad ' + esc(cd.name) +
      ' <span class="small muted">(' + players.length + ' pemain)</span></h3>' +
      (players.length ? players.map(function (p) {
        return marketPlayerRow({ player: p, clubId: cd.id, clubName: cd.name });
      }).join('') : emptyState('search', 'Pemain tidak ditemukan', 'Coba kata kunci lain, bos.')) +
      '</div>';
    return html;
  }
  function marketSelect(id, label, options, current) {
    return '<label>' + label + '<select id="' + id + '">' + options.map(function (o) {
      return '<option value="' + o[0] + '"' + (String(current) === String(o[0]) ? ' selected' : '') +
        '>' + esc(o[1]) + '</option>';
    }).join('') + '</select></label>';
  }
  function viewMarketplace() {
    var f = marketFilters;
    f.page = 1; f.pageSize = marketShow;
    var res = MG.marketplacePlayers(state, f);
    f.page = res.page;
    var countryOpts = [['semua', 'Semua negara']].concat(
      MG.browseCountries(state).map(function (c) { return [c.id, c.name]; }));
    var leagueOpts = [['semua', 'Semua liga']].concat(MG.LEAGUES.map(function (l) {
      var c = MG.countryById(l.country);
      return [l.id, l.name + ' — ' + (c ? c.name : l.country)];
    }));
    var valueOpts = [['', 'Bebas']].concat([1e9, 5e9, 1e10, 2.5e10, 5e10, 1e11, 2.5e11].map(function (v) {
      return [v, '≤ ' + MG.fmtRp(v)];
    }));
    var html = '<div class="card bp-tools-card"><div class="bp-section-head"><h2>Pemain Tersedia</h2><span class="bp-chip">' + res.total + ' pemain</span></div><details class="filter-details"><summary class="btn secondary filter-btn">' + ic('search', 18) + ' Filter</summary>' +
      '<div class="staff-filters market-filters">' +
      '<label class="grow">Cari nama pemain / klub<span class="flex">' +
      '<input id="market-q" class="grow" placeholder="cth. Beckham, Persib..." value="' + esc(f.q) + '">' +
      '<button class="btn secondary small" data-act="market-search">Cari</button></span></label>' +
      marketSelect('market-pos', 'Posisi',
        [['semua', 'Semua posisi'], ['GK', 'GK'], ['DF', 'DF'], ['MF', 'MF'], ['FW', 'FW']], f.pos) +
      marketSelect('market-status', 'Status',
        [['semua', 'Semua status'], ['dijual', 'Dijual / Minta Dijual'], ['pinjaman', 'Pinjaman'],
         ['bebas', 'Bebas Transfer'], ['kontrak', 'Kontrak ≤1 musim']], f.status) +
      marketSelect('market-country', 'Negara asal klub', countryOpts, f.countryId) +
      marketSelect('market-league', 'Liga asal', leagueOpts, f.leagueId) +
      marketSelect('market-age-min', 'Umur min',
        [['', 'Bebas']].concat([15, 17, 19, 21, 23, 25, 28, 30].map(function (a) {
          return [a, a + ' th']; })), f.ageMin) +
      marketSelect('market-age-max', 'Umur maks',
        [['', 'Bebas']].concat([19, 21, 23, 25, 28, 30, 33, 45].map(function (a) {
          return [a, a + ' th']; })), f.ageMax) +
      marketSelect('market-min-rating', 'Rating min',
        [['', 'Bebas'], [65, '65+'], [70, '70+'], [75, '75+'], [80, '80+'], [85, '85+']], f.minRating) +
      marketSelect('market-min-potential', 'Potensi min',
        [['', 'Bebas'], [70, '70+'], [75, '75+'], [80, '80+'], [85, '85+'], [88, '88+']], f.minPotential) +
      marketSelect('market-max-value', 'Nilai maks', valueOpts, f.maxValue) +
      marketSelect('market-sort', 'Urutkan',
        [['rating', 'Rating tertinggi'], ['potensi', 'Potensi tertinggi'], ['muda', 'Termuda'],
         ['murah', 'Nilai termurah'], ['mahal', 'Nilai termahal']], f.sort) +
      '<button class="btn secondary small" data-act="market-reset">Reset</button>' +
      '</div></details><p class="small muted mt">' + res.items.length + ' dari ' +
      res.total + ' pemain</p></div>';
    if (!res.items.length) {
      return html + '<div class="card">' + emptyState('search', 'Tidak ada pemain cocok',
        'Longgarkan filter usia/posisi/status, atau jelajahi negara lain untuk mengaktifkan klub baru.') + '</div>';
    }
    html += '<div class="card bp-player-list">' + res.items.map(marketPlayerRow).join('') + '</div>';
    if (res.items.length < res.total) {
      html += '<button class="btn secondary" data-act="market-more">Muat lagi</button>';
    }
    return html;
  }
  function readMarketFilterInputs() {
    var get = function (id) { var el = document.getElementById(id); return el ? el.value : ''; };
    marketShow = 10; marketFilters = { q: get('market-q').trim(), pos: get('market-pos') || 'semua',
      status: get('market-status') || 'semua', countryId: get('market-country') || 'semua',
      leagueId: get('market-league') || 'semua', ageMin: get('market-age-min'),
      ageMax: get('market-age-max'), minRating: get('market-min-rating'),
      minPotential: get('market-min-potential'), maxValue: get('market-max-value'),
      sort: get('market-sort') || 'rating', page: 1 };
  }
  // Penugasan scout di tab Prospek; shortlist & rekomendasi di
  // tab Shortlist (V3.13, dulu halaman Scouting).
  function scoutAssignHtml(fx) {
    var html = '';
    // Scouting V2.4: scope klub/liga/negara/region/dunia + filter.
    if (MG.initWorld) MG.initWorld(state);
    var scoutTasks = (state.scouting || []).slice(-6).reverse();
    var scopeOpts = [['club','Klub'],['league','Liga'],['country','Negara'],['region','Region'],['world','Seluruh Dunia']]
      .map(function (o) { return '<option value="' + o[0] + '"' + (scoutScope === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('');
    var targetOpts = '';
    if (scoutScope === 'club') {
      targetOpts = MG.catalogClubs().filter(function (c) { return c.id !== state.userClubId; })
        .sort(function (a, b) { return a.name.localeCompare(b.name); })
        .map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + ' (' + esc(MG.leagueById(c.leagueId).name) + ')</option>'; }).join('');
    } else if (scoutScope === 'league') {
      targetOpts = MG.LEAGUES.map(function (l) {
        return '<option value="' + l.id + '">' + esc(l.name) + ' — ' + esc(MG.countryById(l.country).name) + '</option>';
      }).join('');
    } else if (scoutScope === 'country') {
      targetOpts = MG.COUNTRIES.map(function (c) {
        return '<option value="' + c.id + '">' + esc(c.name) + '</option>';
      }).join('');
    } else if (scoutScope === 'region') {
      targetOpts = Object.keys(MG.SCOUT_REGIONS)
        .filter(function (k) { var r = MG.SCOUT_REGIONS[k]; return !r.countries || r.countries.length; })
        .map(function (k) {
          return '<option value="' + k + '">' + esc(MG.SCOUT_REGIONS[k].label) + '</option>';
        }).join('');
    } else {
      targetOpts = '<option value="world">Semua klub katalog</option>';
    }
    var scopeInfo = MG.SCOUT_SCOPES[scoutScope];
    var scoutCost = Math.round(scopeInfo.cost * Math.max(0.08, Math.min(3, state.financeScale || 1)));
    html += '<details class="bp-fold-card"><summary>Tugaskan Scout</summary><div class="card"><h2>' + ic('search',20) + ' Scouting (Klub / Liga / Negara / Region)</h2>' +
      '<p class="small muted mb">Cakupan lebih luas = biaya &amp; durasi lebih besar. Laporan masuk Berita, terbaik masuk shortlist.</p>' +
      '<div class="grid grid2"><div><label>Cakupan</label><select id="scout-scope">' + scopeOpts + '</select></div>' +
      '<div><label>Target</label><select id="scout-target">' + targetOpts + '</select></div></div>' +
      '<div class="grid grid3"><div><label>Posisi</label><select id="scout-pos">' +
      ['semua','GK','DF','MF','FW'].map(function (x) { return '<option value="' + x + '">' + (x === 'semua' ? 'Semua' : x) + '</option>'; }).join('') +
      '</select></div><div><label>Umur maks</label><select id="scout-age">' +
      '<option value="">Bebas</option><option value="19">≤19 (wonderkid)</option><option value="21">≤21</option><option value="24">≤24</option><option value="28">≤28</option></select></div>' +
      '<div><label>Potensi min</label><select id="scout-pot">' +
      '<option value="">Bebas</option><option value="75">75+</option><option value="80">80+</option><option value="85">85+</option></select></div></div>' +
      '<label>Status kontrak</label><select id="scout-contract">' +
      '<option value="any">Semua</option><option value="expiring">Kontrak habis musim ini (≤1 musim)</option></select>' +
      '<p class="small muted mt">Estimasi: ±' + scopeInfo.weeks + ' pekan • biaya ' + MG.fmtRp(scoutCost) +
      ' • kualitas Kepala Pemandu Bakat rating ' + fx.scout + ' mempercepat pengungkapan.</p>' +
      '<button class="btn mt" data-act="scout-assign">Tugaskan Scout</button>' +
      (scoutTasks.length ? scoutTasks.map(function (t) {
        return '<div class="listrow"><div class="grow"><b>' + esc(t.label || MG.scoutScopeLabel(t.scope || 'club', t.target || t.clubId)) + '</b>' +
          '<div class="small muted">' + (t.status === 'done'
            ? 'laporan selesai' + (t.report && t.report.length ? ' • teratas ' + esc(t.report[0].name) + ' (pot. ' + t.report[0].potential + ')' : '')
            : 'proses ' + Math.round(t.progress) + '%') + '</div>' +
          (t.status !== 'done' ? '<div class="meter"><i style="width:' + t.progress + '%"></i></div>' : '') +
          '</div></div>';
      }).join('') : emptyState('search', 'Belum ada penugasan scout', 'Tugaskan scout ke klub, liga, negara, atau region untuk menemukan pemain.')) +
      '</div></details>';
    return html;
  }
  // V3.13 tab Shortlist: daftar pantauan (sumber scout/manual).
  function shortlistHtml() {
    if (MG.initWorld) MG.initWorld(state);
    var shortlist = state.shortlist || [];
    var html = '<details class="bp-fold-card" open><summary>Shortlist Scout (' + shortlist.length + ')</summary><div class="card bp-player-list"><h2>' + ic('target',20) + ' Shortlist Scout</h2>' +
      (shortlist.length ? shortlist.slice(0, 15).map(function (r) {
        var actual = r.clubId === 'free'
          ? (state.freeAgents || []).find(function (x) { return x.id === r.playerId || x.name === r.name; })
          : ((state.clubs[r.clubId] || {}).squad || []).find(function (x) {
              return x.id === r.playerId || x.name === r.name; });
        var p = actual || { id: r.playerId || '', name: r.name, pos: r.pos,
          age: r.age, rating: r.rating, potential: r.potential, nat: r.nat,
          value: r.value, wage: r.wage, contract: r.contract,
          notForSale: r.notForSale, notForSaleReason: r.notForSaleReason };
        return compactPlayerRow(p, { clubId: r.clubId, clubName: r.clubName,
          shownRating: r.rating, external: true,
          extraLine: 'Sumber: ' + esc(r.source || 'scout') });
      }).join('') : emptyState('target', 'Shortlist kosong', 'Selesaikan penugasan scout; pemain terbaik otomatis masuk shortlist di sini.')) +
      '</div></details>';
    return html;
  }
  function rekomendasiHtml() {
    if (!MG.scoutRecommendations) return '';
    var recs = MG.scoutRecommendations(state);
    return '<details class="bp-fold-card"><summary>Rekomendasi Pemandu Bakat</summary><div class="card bp-player-list"><h2>' + ic('target',20) + ' Rekomendasi Pemandu Bakat</h2>' + recs.map(function (r) {
      var p = state.clubs[r.clubId].squad.find(function (x) { return x.id === r.playerId; });
      if (!p) return '';
      return transferRow(p, r.clubId, r.shownRating);
    }).join('') + '</div></details>';
  }

  // ---------- V3.13 tab Prospek (dulu halaman Scouting) ----------
  function readScoutFilterInputs() {
    var get = function (id) { var el = document.getElementById(id); return el ? el.value : ''; };
    scoutFilters = { q: get('scoutf-q').trim(), pos: get('scoutf-pos') || 'semua',
      ageMax: get('scoutf-age') || '23', minPotential: get('scoutf-pot'),
      countryId: get('scoutf-country') || 'semua', region: get('scoutf-region') || 'semua',
      leagueId: get('scoutf-league') || 'semua', clubId: get('scoutf-club') || 'semua',
      sort: get('scoutf-sort') || 'potensi', page: 1 };
  }
  function viewProspek(fx) {
    if (MG.initWorld) MG.initWorld(state);
    var f = scoutFilters;
    f.page = 1; f.pageSize = scoutShow;
    var res = MG.youthProspects(state, f);
    f.page = res.page;
    var countryOpts = [['semua', 'Semua negara']].concat(
      MG.browseCountries(state).map(function (c) { return [c.id, c.name]; }));
    var regionOpts = [['semua', 'Semua wilayah']].concat(
      Object.keys(MG.SCOUT_REGIONS).filter(function (k) {
        return MG.SCOUT_REGIONS[k].countries && MG.SCOUT_REGIONS[k].countries.length;
      }).map(function (k) { return [k, MG.SCOUT_REGIONS[k].label]; }));
    var leagueOpts = [['semua', 'Semua liga']].concat(MG.LEAGUES.map(function (l) {
      var c = MG.countryById(l.country);
      return [l.id, l.name + ' — ' + (c ? c.name : l.country)];
    }));
    var clubOpts = [['semua', 'Semua klub aktif'], ['free', 'Bebas Transfer']].concat(
      Object.keys(state.clubs).filter(function (id) { return id !== state.userClubId; })
        .map(function (id) { var cd = MG.clubData(id); return [id, cd ? cd.name : id]; })
        .sort(function (a, b) { return a[1].localeCompare(b[1]); }));
    var html = '<div class="card bp-tools-card"><h2>' + ic('search', 20) + ' Cari Prospek</h2>' +
      '<details class="filter-details"><summary class="btn secondary filter-btn">' +
      ic('search', 18) + ' Filter</summary>' +
      '<div class="staff-filters market-filters">' +
      '<label class="grow">Cari nama pemain / klub<span class="flex">' +
      '<input id="scoutf-q" class="grow" placeholder="cth. wonderkid, Persib..." value="' + esc(f.q) + '">' +
      '<button class="btn secondary small" data-act="scout-search">Cari</button></span></label>' +
      marketSelect('scoutf-age', 'Umur maks',
        [['19', '≤19 th (wonderkid)'], ['21', '≤21 th'], ['23', '≤23 th'], ['25', '≤25 th']], f.ageMax) +
      marketSelect('scoutf-pos', 'Posisi',
        [['semua', 'Semua posisi'], ['GK', 'GK'], ['DF', 'DF'], ['MF', 'MF'], ['FW', 'FW']], f.pos) +
      marketSelect('scoutf-pot', 'Potensi min',
        [['', 'Bebas'], ['75', '75+'], ['80', '80+'], ['85', '85+'], ['88', '88+']], f.minPotential) +
      marketSelect('scoutf-country', 'Negara asal klub', countryOpts, f.countryId) +
      marketSelect('scoutf-region', 'Wilayah', regionOpts, f.region) +
      marketSelect('scoutf-league', 'Liga asal', leagueOpts, f.leagueId) +
      marketSelect('scoutf-club', 'Klub asal', clubOpts, f.clubId) +
      marketSelect('scoutf-sort', 'Urutkan',
        [['potensi', 'Potensi tertinggi'], ['pertumbuhan', 'Ruang tumbuh terbesar'],
         ['rating', 'Rating tertinggi'], ['muda', 'Termuda']], f.sort) +
      '<button class="btn secondary small" data-act="scout-reset">Reset</button>' +
      '</div></details><p class="small muted mt">' + res.items.length + ' dari ' +
      res.total + ' prospek</p></div>';
    if (!res.items.length) {
      html += '<div class="card">' + emptyState('search', 'Tidak ada prospek cocok',
        'Longgarkan umur/potensi, atau tugaskan scout ke wilayah lain di bawah.') + '</div>';
    } else {
      html += '<div class="card bp-player-list scout-prospects">' +
        res.items.map(marketPlayerRow).join('') + '</div>';
    }
    if (res.items.length < res.total) {
      html += '<button class="btn secondary" data-act="scout-more">Muat lagi</button>';
    }
    html += scoutAssignHtml(fx);
    return html;
  }
  function viewTransferUtama(open, fx) {
    var html = '';
    if (MG.activeNegotiations) {
      var threads = MG.activeNegotiations(state);
      html += threads.length ? threads.map(negotiationHtml).join('')
        : '<div class="card"><h2>' + ic('briefcase',20) + ' Negosiasi Berjalan</h2>' +
          '<p class="small muted">Belum ada negosiasi. Klik Bid di tab Jelajah, Prospek, atau Pasar; ' +
          'klub penjual bisa menerima, menolak, atau counter-offer sampai 3 putaran.</p></div>';
      var clauses = clausesHtml();
      if (clauses) html += '<details class="bp-fold-card"><summary>Klausul & Kewajiban</summary>' + clauses + '</details>';
      var unhappyList = state.clubs[state.userClubId].squad.filter(function (pl) {
        return pl.transferRequest || pl.unhappy;
      });
      if (unhappyList.length) {
        html += '<div class="card"><h2>' + ic('alert',20) + ' Minta Dijual</h2>' +
          unhappyList.map(function (pl) {
            return compactPlayerRow(pl, { clubId: state.userClubId,
              extraLine: (pl.transferRequest ? 'Minta dijual' : 'Tidak bahagia') +
                ' · Loyalitas ' + esc(pl.loyalty) + '/100 · Moral ' +
                attrNum(Math.round(pl.morale)) + ' · Agen ' +
                esc(pl.agent ? pl.agent.name : '-') }) +
              (pl.transferRequest && !pl.listed
                ? '<div class="flex row-actions">' +
                  '<button class="btn secondary small" data-act="transfer-request-decide" data-id="' + pl.id + ':1">Setujui</button>' +
                  '<button class="btn danger small" data-act="transfer-request-decide" data-id="' + pl.id + ':0">Tolak</button></div>'
                : '');
          }).join('') + '</div>';
      }
    } else if (state.pendingOffer) {
      html += '<div class="card"><h3>Tawaran Masuk</h3><p>' + esc(state.pendingOffer.buyerName) +
        ' menawar <b>' + esc(state.pendingOffer.playerName) + '</b> sebesar <b>' +
        MG.fmtRp(state.pendingOffer.fee) + '</b>.</p>' +
        '<div class="flex mt"><button class="btn" data-act="accept-offer">Terima</button>' +
        '<button class="btn secondary" data-act="reject-offer">Tolak</button></div></div>';
    }
    if (state.transferLog && state.transferLog.length) {
      html += '<details class="bp-fold-card"><summary>Riwayat Transfer</summary><div class="card"><h2>' + ic('scroll',20) + ' Riwayat Transfer</h2>' + state.transferLog.slice(0, 15).map(function (t) {
        return '<p class="small">' + ic(t.dir === 'in' ? 'check' : 'arrow', 14) + ' <b>' + esc(t.name) + '</b> ' + esc(t.note) + ' — ' + MG.fmtRp(t.fee) + ' <span class="muted">(musim ' + t.season + ')</span></p>';
      }).join('') + '</div></details>';
    }
    return html;
  }
  function transferRow(p, clubId, shownRating) {
    var level = clubId === 'free' ? 100 : (MG.scoutedLevel ? MG.scoutedLevel(state, p, clubId) : 100);
    var pot = level >= 60 ? p.potential : null;
    return compactPlayerRow(p, { clubId: clubId, shownRating: shownRating,
      pot: pot, external: clubId !== state.userClubId });
  }
  function buyModal(clubId, playerId) {
    var p = clubId === 'free' ? state.freeAgents.find(function (x) { return x.id === playerId; })
      : state.clubs[clubId].squad.find(function (x) { return x.id === playerId; });
    if (!p) return;
    if (p.notForSale) {
      modal = { kind: 'negotiation', title: 'Tidak Dijual', html: '<p><b class="player-name">' +
        esc(p.name) + '</b>' + saleBadges(p) + '</p>' + notForSaleHtml(p) +
        '<p class="small muted mt">Bid ditolak klubnya. Pemain ini bisa ' +
        'masuk shortlist untuk dipantau.</p>' +
        '<button class="btn secondary mt" data-act="browse-shortlist" data-club="' +
        esc(clubId) + '" data-id="' + esc(p.id) + '" data-name="' +
        esc(p.name) + '">' + ic('target', 16) + ' Shortlist</button>' };
      return;
    }
    if (MG.ensurePlayerAgent) MG.ensurePlayerAgent(p, clubId);
    var suggestedFee = clubId === 'free' ? 0 : p.value;
    var demand = MG.wageDemandFor ? MG.wageDemandFor(state, p, state.userClubId)
      : Math.round(p.wage * 1.15 / 1e6) * 1e6;
    var asking = MG.transferAskingPrice
      ? MG.transferAskingPrice(state, clubId, p, state.userClubId, {}) : p.value;
    var agentFee = MG.agentFeeFor ? MG.agentFeeFor(p, suggestedFee, demand) : 0;
    modal = { kind: 'negotiation',
      title: 'Negosiasi: ' + p.name,
      html: '<p><b>' + esc(p.name) + '</b>' + saleBadges(p) + '</p>' +
        playerFactsHtml(p, { rating: p.rating, clubId: clubId,
          extra: [factChip('tag', 'Harga minta', MG.fmtRp(asking)),
            factChip('scroll', 'Klausul lepas', MG.fmtRp(p.releaseClause)),
            factChip('wallet', 'Tuntutan gaji', '±' + MG.fmtRp(demand) + '/bln'),
            factChip('briefcase', 'Agen', esc(p.agent.name) + ' (' +
              esc(MG.AGENT_STYLES[p.agent.style].label) + ')'),
            factChip('coins', 'Fee agen', '±' + MG.fmtRp(agentFee)),
            factChip('shield', 'Loyalitas', esc(p.loyalty) + '/100')] }) +
        valBox('buy-fee', 'Biaya transfer', suggestedFee, { base: asking || suggestedFee || 1e9,
          hint: 'harga minta ±' + MG.fmtRp(asking) }) +
        valBox('buy-wage', 'Tawaran gaji / bulan', demand, { base: demand,
          hint: 'tuntutan ±' + MG.fmtRp(demand) }) +
        '<label>Durasi kontrak (musim)</label><select id="buy-years"><option>2</option><option selected>3</option><option>4</option><option>5</option></select>' +
        '<h3>Klausul untuk Menurunkan Fee Tunai</h3>' +
        '<div class="grid grid2">' +
        '<div><label>Sell-on untuk klub penjual (%)</label><select id="buy-sellon">' +
        '<option value="0">Tanpa sell-on</option><option value="10">10%</option><option value="15">15%</option><option value="20">20%</option><option value="25">25%</option></select></div>' +
        '<div><label>Cicilan musim depan (%)</label><select id="buy-installment">' +
        '<option value="0">Bayar tunai semua</option><option value="30">30% cicilan</option><option value="50">50% cicilan</option><option value="70">70% cicilan</option></select></div>' +
        '<div>' + valBox('buy-buyback', 'Harga buy-back penjual', 0,
          { base: suggestedFee || asking || 1e9, hint: 'Rp 0 = tanpa buy-back' }) + '</div>' +
        '<div><label>Masa buy-back (musim)</label><select id="buy-buyback-years">' +
        '<option value="2">2 musim</option><option value="3">3 musim</option><option value="4">4 musim</option></select></div>' +
        '<div>' + valBox('buy-bonus-apps', 'Bonus: target main', 0,
          { format: 'int', max: 60, hint: '0 = tanpa bonus' }) + '</div>' +
        '<div>' + valBox('buy-bonus-goals', 'Bonus: target gol', 0,
          { format: 'int', max: 40, hint: '0 = tanpa bonus' }) + '</div>' +
        '</div>' + valBox('buy-bonus-amount', 'Nominal bonus performa', 0,
          { base: suggestedFee || asking || 1e9 }) +
        '<p class="small muted mt">Klub bisa terima, tolak, atau counter (maks 3 putaran). ' +
        'Klausul menurunkan fee tunai; cicilan ditagih musim depan. Bayar klausul lepas = wajib dilepas.</p>' +
        '<button class="btn mt" data-act="confirm-buy" data-club="' + clubId + '" data-id="' + p.id + '">Ajukan Tawaran</button>'
    };
  }

  // ---------- Keuangan ----------
  // V2.9.11 sponsor redesign total: Lihat Penawaran/Ganti membuka
  // POPUP/modal berisi daftar tawaran (scroll internal modal-body),
  // bukan lagi list tersembunyi di bawah halaman yang kliknya terasa
  // tidak ter-acc. Tawaran terpilih ter-highlight; Terima/Nego/Tolak
  // menampilkan hasil jelas di banner popup + toast, slot langsung
  // terisi/berubah di halaman belakang popup.
  // V3.1 logo sponsor vektor prosedural (bentuk+simbol industri+
  // wordmark), bukan teks inisial.
  function sponsorLogoHtml(name, category) {
    return MG.sponsorLogoSVG
      ? MG.sponsorLogoSVG(name, category, 132)
      : '<span class="sponsor-logo" aria-hidden="true">?</span>';
  }
  function sponsorOfferCardHtml(def, o, selected) {
    var current = o.currentValue || o.baseValue;
    var roundsLeft = Math.max(0,
      (MG.COMMERCIAL_NEGO_MAX_ROUNDS || 3) - (o.negoRound || 0));
    var odds10 = MG.commercialNegoOdds ? MG.commercialNegoOdds(state, o, 10) : null;
    var odds30 = MG.commercialNegoOdds ? MG.commercialNegoOdds(state, o, 30) : null;
    var packs = MG.commercialPackages ? MG.commercialPackages(state, def.key, o) : [];
    return '<section class="sponsor-incoming-card' + (selected ? ' selected' : '') +
      '" aria-label="Penawaran ' + esc(o.name) + '">' +
      '<div class="sponsor-brand">' + sponsorLogoHtml(o.name, o.category) +
      '<div class="grow"><b>' + esc(o.name) + '</b>' +
      (selected ? ' <span class="badge green">' + ic('check', 12) + ' Dipilih</span>' : '') +
      '<div class="small muted">' + esc(o.tier || 'nasional') + ' • ' +
      esc(o.origin || '') + ' • ' + esc(o.category || '') + '</div></div></div>' +
      '<div class="sponsor-facts">' +
      '<div><span>Penawaran</span><b>' + MG.fmtRp(current) + '/musim</b></div>' +
      '<div><span>Durasi</span><b>' + o.years + ' musim</b></div>' +
      '<div><span>Bonus</span><b>' + MG.fmtRp(o.bonus) + '</b></div>' +
      '<div><span>Awal</span><b>' + MG.fmtRp(o.baseValue) + '/musim</b></div>' +
      '</div>' +
      '<p class="small muted">Target: ' + esc(o.target) +
      (o.lastMsg ? '<br>' + esc(o.lastMsg) : '') + '</p>' +
      '<label class="small" for="com-pack-' + esc(o.id) + '">Paket kontrak</label>' +
      '<select id="com-pack-' + esc(o.id) + '">' + packs.map(function (pk) {
        return '<option value="' + pk.key + '">' + esc(pk.label) + ' — ' +
          MG.fmtRp(pk.perSeason) + '/musim, ' + pk.years + ' musim, bonus ' +
          MG.fmtRp(pk.bonus) + '</option>';
      }).join('') + '</select>' +
      '<div class="sponsor-actions mt">' +
      '<button class="btn secondary small" data-act="sponsor-select" data-slot="' +
        def.key + '" data-id="' + esc(o.id) + '" aria-pressed="' + !!selected + '">' +
        ic(selected ? 'check' : 'target', 16) + (selected ? ' Terpilih' : ' Pilih') + '</button>' +
      '<button class="btn small" data-act="sign-commercial" data-slot="' + def.key +
        '" data-id="' + esc(o.id) + '">' + ic('check', 16) + ' Terima</button>' +
      (roundsLeft > 0
        ? [10, 20, 30].map(function (pct) {
            return '<button class="btn secondary small" data-act="nego-commercial" data-slot="' +
              def.key + '" data-id="' + esc(o.id) + '" data-pct="' + pct + '">Nego +' + pct + '%</button>';
          }).join('')
        : '<span class="small muted">Nego mentok, terima atau tolak.</span>') +
      '<button class="btn danger small" data-act="reject-commercial" data-slot="' + def.key +
        '" data-id="' + esc(o.id) + '">' + ic('close', 16) + ' Tolak</button></div>' +
      (odds10 && roundsLeft > 0
        ? '<details class="bp-details"><summary>Risiko nego</summary><p class="small muted">Risiko nego jujur: +10% diterima ~' + odds10.accept +
          '%, counter ~' + odds10.counter + '%, sponsor pergi ~' + odds10.walk +
          '%. +30% diterima ~' + odds30.accept + '%, counter ~' + odds30.counter +
          '%, sponsor pergi ~' + odds30.walk + '%. Sisa ronde nego: ' + roundsLeft + '.</p></details>'
        : '') +
      '</section>';
  }
  function sponsorOffersModal(slotKey, notice) {
    var com = MG.ensureCommercial ? MG.ensureCommercial(state) : null;
    var def = (MG.COMMERCIAL_SLOTS || []).find(function (d) {
      return d.key === slotKey;
    }) || (MG.COMMERCIAL_SLOTS || [])[0];
    if (!com || !def) { modal = null; return; }
    var contract = com.slots[def.key];
    var active = contract && contract.status === 'active';
    var offers = (com.offers[def.key] || [])
      .filter(function (o) { return o.status === 'offered'; });
    if (!offers.some(function (o) { return o.id === sponsorSelected[def.key]; }))
      sponsorSelected[def.key] = offers.length ? offers[0].id : null;
    var html = '';
    if (notice && notice.text)
      html += '<div class="sponsor-notice ' + (notice.ok ? 'ok' : 'err') +
        '" role="status">' + ic(notice.ok ? 'check' : 'alert', 18) +
        '<span>' + esc(notice.text) + '</span></div>';
    html += '<p class="small muted">' + esc(def.desc) + '</p>';
    if (active) {
      html += '<div class="sponsor-current">' +
        sponsorLogoHtml(contract.name, contract.category) +
        '<div class="grow"><b>' +
        esc(contract.name) + '</b> <span class="badge green">Aktif</span>' +
        '<div class="small muted">' + MG.fmtRp(contract.perSeason) +
        '/musim • sisa ' + contract.years + ' musim • bonus ' +
        MG.fmtRp(contract.bonus || 0) + '</div></div></div>' +
        '<p class="small muted">Menerima tawaran di bawah mengganti sponsor ' +
        '(kompensasi 15% nilai semusim bila sisa kontrak &gt;1 musim).</p>';
    } else {
      html += '<p class="small"><b>Slot kosong.</b> <span class="muted">' +
        offers.length + ' penawaran masuk — pilih satu, lalu Terima, ' +
        'Nego, atau Tolak.</span></p>';
    }
    html += offers.length
      ? '<div class="sponsor-incoming-grid sponsor-popup-list">' +
        offers.map(function (o) {
          return sponsorOfferCardHtml(def, o, o.id === sponsorSelected[def.key]);
        }).join('') + '</div>'
      : emptyState('wallet', 'Belum ada penawaran',
          'Penawaran baru masuk tiap 6 pekan mengikuti reputasi klub.');
    modal = { kind: 'sponsor', title: 'Penawaran Sponsor — ' + def.label, html: html,
      footer: '<button class="btn secondary" data-act="close-modal">' +
        ic('close', 16) + ' Tutup</button>' };
  }
  function viewKeuangan() {
    var c = club(state.userClubId);
    var wages = MG.monthlyWageBill(state, state.userClubId);
    var fx = MG.staffEffects(state);
    var com = MG.ensureCommercial ? MG.ensureCommercial(state) : null;
    var proj = MG.financeProjection ? MG.financeProjection(state) : null;
    var html = '<main class="bp-page bp-finance"><header class="bp-page-head"><div><p class="bp-eyebrow">Kas klub</p><h1>Keuangan</h1></div></header>' +
      '<section class="bp-stat-strip" aria-label="Ringkasan keuangan"><div><span>Saldo</span><b class="bp-money">' + MG.fmtRp(state.balance) + '</b></div><div><span>Gaji/bulan</span><b class="bp-money">' + MG.fmtRp(wages) + '</b></div><div><span>Komersial/musim</span><b class="bp-money">' + MG.fmtRp(MG.commercialPerSeason ? MG.commercialPerSeason(state) : 0) + '</b></div></section>' +
      '<div class="chiprow tab-row bp-tabs" role="tablist" aria-label="Tab keuangan">' +
      [['ringkasan', 'Ringkasan'], ['sponsor', 'Sponsor'], ['riwayat', 'Riwayat']]
        .map(function (t) {
          return '<button class="chip tab-chip' + (keuanganTab === t[0] ? ' active' : '') +
            '" data-act="keuangan-tab" data-id="' + t[0] + '" aria-pressed="' +
            (keuanganTab === t[0]) + '">' + t[1] + '</button>';
        }).join('') + '</div>';
    if (keuanganTab === 'ringkasan' && !state.financeGuideSeen) {
      html += '<div class="card attention"><h2>' + ic('wallet',20) + ' Panduan Keuangan Singkat</h2>' +
        '<p class="small">Masuk: <b>sponsor, hak siar, tiket, merch</b>. Keluar terbesar: <b>gaji bulanan</b>. ' +
        'Isi semua slot komersial agar tidak minus.</p>' +
        '<button class="btn secondary small mt" data-act="finance-guide-seen">Paham, tutup panduan</button></div>';
    }
    if (keuanganTab === 'ringkasan') {
    html += '<div class="card bp-focus"><h2>' + ic('wallet',20) + ' Arus Bulanan</h2>';
    if (proj) {
      html += kpi([
        ['Total Masuk', '+' + MG.fmtRp(proj.incomeMonthly) + '/bln'],
        ['Total Keluar', '-' + MG.fmtRp(proj.expenseMonthly) + '/bln'],
        ['Selisih', (proj.netMonthly >= 0 ? '+' : '') + MG.fmtRp(proj.netMonthly) + '/bln']
      ]);
    }
    if (proj) {
      html += '<details class="info-details"><summary>Rincian</summary>' +
        '<div class="listrow"><div class="grow">Pemasukan estimasi (komersial ' + MG.fmtRp(proj.commercialMonthly) +
        ' + hak siar ' + MG.fmtRp(proj.tvMonthly) + ' + tiket ' + MG.fmtRp(proj.ticketMonthly) +
        ' + merch ' + MG.fmtRp(proj.merchMonthly) + ')</div><b class="good">+' + MG.fmtRp(proj.incomeMonthly) + '</b></div>' +
        '<div class="listrow"><div class="grow">Pengeluaran (gaji pemain+staff ' + MG.fmtRp(proj.wages) +
        (proj.staffWages ? ' termasuk staff ' + MG.fmtRp(proj.staffWages) : '') +
        ' + operasional ' + MG.fmtRp(proj.ops) +
        (proj.academyMonthly ? ' + akademi U19/U23 ' + MG.fmtRp(proj.academyMonthly) : '') +
        (proj.transferMonthlyReserve ? ' + cadangan cicilan/bonus transfer ' + MG.fmtRp(proj.transferMonthlyReserve) : '') + ')</div>' +
        '<b class="bad">-' + MG.fmtRp(proj.expenseMonthly) + '</b></div>' +
        '<div class="listrow"><div class="grow"><b>Net proyeksi / bulan</b></div><b class="' + (proj.netMonthly >= 0 ? 'good' : 'bad') + '">' +
        (proj.netMonthly >= 0 ? '+' : '') + MG.fmtRp(proj.netMonthly) + '</b></div>' +
        (proj.netMonthly < 0 ? '<p class="small bad mt">Peringatan: proyeksi bulanan minus. ' + esc(proj.suggestions.join(' ')) + '</p>'
          : (proj.suggestions.length ? '<p class="small muted mt">' + esc(proj.suggestions.join(' ')) + '</p>' : '')) +
        '</details>';
    }
    if (proj && (proj.transferObligationsDue || proj.transferReceivablesDue || proj.transferBonusPotential)) {
      html += '<p class="small mt">Kewajiban transfer: cicilan jatuh tempo musim depan <b>' +
        MG.fmtRp(proj.transferObligationsDue || 0) + '</b>' +
        (proj.transferBonusPotential ? ', bonus performa potensial ' + MG.fmtRp(proj.transferBonusPotential) : '') +
        (proj.transferReceivablesDue ? ', piutang cicilan masuk ' + MG.fmtRp(proj.transferReceivablesDue) : '') +
        '. Rincian klausul ada di Cari Pemain tab Negosiasi.</p>';
    }
    var loan = MG.boardLoanStatus ? MG.boardLoanStatus(state) : null;
    if (loan && (loan.available || loan.outstanding)) {
      html += '<p class="small mt">' + (loan.outstanding
        ? 'Pinjaman dewan berjalan: ' + MG.fmtRp(loan.outstanding) + ' (dibayar 110% musim depan).'
        : 'Saldo minus. Pinjaman dewan sekali semusim tersedia sampai ' + MG.fmtRp(loan.cap) +
          ' (kepercayaan dewan -12, dibayar 110% musim depan).') + '</p>' +
        (loan.available ? '<button class="btn gold small mt" data-act="board-loan">Ambil Pinjaman Dewan</button>' : '');
    }
    html += '</div>';
    } // akhir tab Ringkasan

    // V2.9.11 Slot komersial: ringkasan + kartu slot berbatas jelas.
    // Penawaran TIDAK lagi ditampilkan di bawah halaman; Lihat
    // Penawaran/Ganti membuka popup sponsorOffersModal.
    var sum = MG.commercialSummary ? MG.commercialSummary(state) : null;
    if (keuanganTab === 'sponsor') {
    html += '<div class="card bp-focus bp-sponsor"><h2>' + ic('shirt',20) + ' Sponsor</h2>' +
      '<details class="info-details"><summary>Info</summary>' +
      '<p class="small muted">Dir. Komersial rating ' + fx.commercial +
      ' • dibayar 4 termin/musim • nego maks 130% • penawaran masuk ' +
      'diperbarui tiap 6 pekan mengikuti reputasi.</p></details>';
    if (sum) {
      html += '<div class="sponsor-summary">' +
        '<div class="sponsor-sum-box"><span>Slot Aktif</span><b>' +
          sum.activeSlots + '/' + sum.totalSlots + '</b></div>' +
        '<div class="sponsor-sum-box"><span>Penawaran Masuk</span><b>' +
          sum.incomingOffers + '</b></div>' +
        '<div class="sponsor-sum-box"><span>Reputasi Klub</span><b>' +
          sum.reputation + ' • ' + esc(sum.reputationLabel) + '</b></div>' +
        '</div>';
    }
    if (com && com.slots.main && com.slots.main.status === 'active') {
      var mainSponsor = com.slots.main;
      html += '<div class="jersey-preview" aria-label="Preview jersey sponsor utama">' +
        '<span class="jersey-shirt" style="--club:' +
        esc(c.color || '#14532d') + ';--club2:' + esc(c.color2 || '#facc15') +
        '">' + sponsorLogoHtml(mainSponsor.name, mainSponsor.category) +
        '</span><div class="grow"><b>Logo di Jersey</b>' +
        '<div class="small muted">Sponsor utama ' + esc(mainSponsor.name) +
        ' tampil di depan jersey dan papan iklan stadion.</div></div></div>';
    }
    if (com && MG.COMMERCIAL_SLOTS) {
      html += '<div class="sponsor-grid">';
      MG.COMMERCIAL_SLOTS.forEach(function (def) {
        var contract = com.slots[def.key];
        var active = contract && contract.status === 'active';
        var offerCount = (com.offers[def.key] || [])
          .filter(function (o) { return o.status === 'offered'; }).length;
        html += '<section class="sponsor-slot-card' +
          (active ? '' : ' empty') + '">' +
          '<div class="sponsor-slot-head"><h3>' + esc(def.label) + '</h3>' +
          '<span class="badge ' + (active ? 'green' : 'red') + '">' +
          (active ? 'Aktif' : 'Kosong') + '</span></div>' +
          '<p class="small muted sponsor-slot-desc">' + esc(def.desc) + '</p>';
        if (active) {
          html += '<div class="sponsor-brand">' +
            sponsorLogoHtml(contract.name, contract.category) +
            '<div class="grow"><b>' +
            esc(contract.name) + '</b><div class="small muted">' +
            esc(contract.tier || 'nasional') + ' • ' + esc(contract.origin || '') +
            (contract.category ? ' • ' + esc(contract.category) : '') +
            '</div></div></div>' +
            '<div class="sponsor-facts">' +
            '<div><span>Nilai</span><b>' + MG.fmtRp(contract.perSeason) + '/musim</b></div>' +
            '<div><span>Sisa kontrak</span><b>' + contract.years + ' musim</b></div>' +
            '<div><span>Bonus target</span><b>' + MG.fmtRp(contract.bonus || 0) + '</b></div>' +
            '<div><span>Termin terbayar</span><b>' + MG.fmtRp(contract.paidThisSeason || 0) + '</b></div>' +
            '</div>' +
            '<p class="small muted">Target: ' + esc(contract.target || '-') +
            (contract.performanceReview ? ' • Review prestasi: ' +
              esc(contract.performanceReview) : '') + '</p>' +
            '<div class="sponsor-actions">' +
            '<button class="btn small" data-act="renew-commercial" data-slot="' + def.key +
              '" data-id="' + def.key + '" data-pct="0"' +
              (contract.years > 1 ? ' disabled title="Perpanjang dibuka saat sisa 1 musim"' : '') +
              '>Perpanjang</button>' +
            '<button class="btn secondary small" data-act="renew-commercial" data-slot="' + def.key +
              '" data-id="' + def.key + '" data-pct="10"' +
              (contract.years > 1 ? ' disabled' : '') + '>Nego +10%</button>' +
            '<button class="btn secondary small" data-act="renew-commercial" data-slot="' + def.key +
              '" data-id="' + def.key + '" data-pct="20"' +
              (contract.years > 1 ? ' disabled' : '') + '>Nego +20%</button>' +
            '<button class="btn secondary small" data-act="sponsor-offers" data-slot="' + def.key +
              '" data-id="' + def.key + '">' + ic('transfer', 16) +
              ' Ganti (' + offerCount + ')</button>' +
            '</div>';
        } else {
          html += '<div class="sponsor-brand"><span class="sponsor-logo empty" ' +
            'aria-hidden="true">?</span><div class="grow"><b>Belum ada sponsor</b>' +
            '<div class="small muted">Penawaran masuk menunggu keputusan</div></div></div>' +
            '<div class="sponsor-actions">' +
            '<button class="btn small" data-act="sponsor-offers" data-slot="' + def.key +
              '" data-id="' + def.key + '">' + ic('wallet', 16) +
              ' Lihat Penawaran (' + offerCount + ')</button>' +
            '</div>';
        }
        html += '</section>';
      });
      html += '</div>';
    }
    html += '</div>';

    } // akhir tab Sponsor
    if (keuanganTab === 'ringkasan') {
    // Tiket per kompetisi + tiket musiman + merch.
    var prices = com ? com.ticketPrices : { liga: state.ticketPrice, piala: state.ticketPrice, kontinental: state.ticketPrice };
    var seasonEst = MG.seasonTicketEstimate ? MG.seasonTicketEstimate(state) : null;
    html += '<details class="bp-fold-card"><summary>Tiket & Merchandise</summary><div class="card"><h2>' + ic('ticket',20) + ' Tiket &amp; Merchandise</h2>' +
      '<p class="small muted">' + esc(c.stadium) + ' • kapasitas ' + MG.fmtNum(c.cap) +
      '. Terlalu mahal = okupansi turun.</p>' +
      '<div class="ticket-grid">' +
      ticketBox('ticket-liga', 'Tiket Liga', prices.liga) +
      ticketBox('ticket-piala', 'Tiket Piala', prices.piala) +
      ticketBox('ticket-kontinental', 'Tiket Kontinental', prices.kontinental) + '</div>' +
      '<button class="btn mt" data-act="set-tickets">Simpan Harga Tiket</button>' +
      (com && com.seasonTicket && com.seasonTicket.season === state.season
        ? '<p class="small mt">Tiket musiman musim ini terjual ' + MG.fmtNum(com.seasonTicket.sold) + ' kursi (' + MG.fmtRp(com.seasonTicket.amount) + ').</p>'
        : seasonEst ? '<p class="small mt">Tiket musiman: estimasi ' + MG.fmtNum(seasonEst.seats) + ' kursi × ' +
            MG.fmtRp(seasonEst.pricePerSeat) + ' = <b>' + MG.fmtRp(seasonEst.total) + '</b> di muka (diskon 25%, kursi itu tidak dijual reguler lagi).</p>' +
            '<button class="btn secondary small mt" data-act="sell-season-tickets">Jual Tiket Musiman</button>' : '') +
      '<label>Strategi harga merchandise</label><select id="merch-strategy">' +
      Object.keys(MG.MERCH_STRATEGIES || {}).map(function (key) {
        return '<option value="' + key + '"' + (com && com.merchStrategy === key ? ' selected' : '') + '>' +
          MG.MERCH_STRATEGIES[key].label + ' — ' + MG.MERCH_STRATEGIES[key].desc + '</option>';
      }).join('') + '</select>' +
      '<button class="btn secondary small mt" data-act="set-merch-strategy">Terapkan Strategi Merch</button></div></details>';

    } // akhir tiket Ringkasan
    if (keuanganTab === 'riwayat') {
    html += financeChartHtml();
    html += '<div class="card bp-player-list"><h2>Arus Kas</h2>' +
      (state.financeLog.length ? state.financeLog.slice(0, 30).map(function (f) {
        return '<div class="flex" style="padding:7px 0;border-bottom:1px solid var(--line)"><div class="grow small">' + esc(f.label) + '</div>' +
          '<b class="' + (f.amount >= 0 ? 'good' : 'bad') + '">' + (f.amount >= 0 ? '+' : '') + MG.fmtRp(f.amount) + '</b></div>';
      }).join('') : '<p class="muted">Belum ada transaksi.</p>') + '</div>';
    } // akhir tab Riwayat
    return html + '</main>';
  }

  function financeChartHtml() {
    var log = state.financeLog.slice(0, 14).reverse();
    if (log.length < 2) return '';
    var max = Math.max.apply(null, log.map(function (f) { return Math.abs(f.amount); })) || 1;
    var bars = log.map(function (f) {
      var h = Math.max(4, Math.round(Math.abs(f.amount) / max * 72));
      return '<div class="barwrap" title="' + esc(f.label) + ': ' + MG.fmtRp(f.amount) + '">' +
        '<div class="bar ' + (f.amount >= 0 ? 'pos' : 'neg') + '" style="height:' + h + 'px"></div></div>';
    }).join('');
    var net = log.reduce(function (s, f) { return s + f.amount; }, 0);
    return '<div class="card bp-focus"><h2>' + ic('chart',20) + ' Grafik Arus Kas</h2>' +
      '<div class="chart">' + bars + '</div>' +
      '<p class="small muted mt">' + log.length + ' transaksi terakhir, bersih <b class="' + (net >= 0 ? 'good' : 'bad') + '">' + MG.fmtRp(net) + '</b>. Hijau masuk, merah keluar.</p></div>';
  }

  // ---------- Kompetisi ----------
  // V2.8.1: klasemen detail seragam (Pos, Klub, Main, Mn, S, K, GF, GA,
  // GD, Poin, Form) dengan marker rectangle berwarna di pinggir nomor
  // posisi. Portrait sempit: Mn/S/K/Form disembunyikan bertingkat
  // (col-secondary), GF/GA/GD tetap tampil. opts: {name(t), badgeHtml(t),
  // zoneFor(i,t)->{color,label}|null, legend:[{color,label,range}],
  // championId, meId, form:bool}
  function zoneMark(zone) {
    return zone ? '<span class="zone-mark" style="background:' + zone.color +
      '" title="' + esc(zone.label) + '" aria-label="' + esc(zone.label) + '"></span>' : '';
  }
  function zoneLegendHtml(legend, extra) {
    if (!legend || !legend.length) return extra || '';
    return '<div class="zone-legend">' + legend.map(function (z) {
      return '<span class="zone-legend-item"><span class="zone-mark" style="background:' +
        z.color + '"></span>' + esc(z.label) + ' <span class="muted">(' + esc(z.range) + ')</span></span>';
    }).join('') + (extra || '') + '</div>';
  }
  function standingsTableHtml(table, opts) {
    opts = opts || {};
    var gd = function (t) { var v = t.gf - t.ga; return (v > 0 ? '+' : '') + v; };
    return '<div class="tablewrap"><table class="standings"><thead><tr>' +
      '<th>Pos</th><th>Klub</th><th>Main</th><th>GD</th><th>Poin</th>' +
      '</tr></thead><tbody>' +
      table.map(function (t, i) {
        var zone = opts.zoneFor ? opts.zoneFor(i, t) : null;
        var champ = opts.championId && t.id === opts.championId;
        return '<tr class="' + (t.id === (opts.meId || state.userClubId) ? 'me' : '') + '">' +
          '<td class="pos-cell">' + zoneMark(zone) + '<span class="pos-num">' + (i + 1) + '</span>' +
          (champ ? ' <span class="champ-star" title="Juara" aria-label="Juara">★</span>' : '') + '</td>' +
          '<td><div class="flex club-cell">' + (opts.badgeHtml ? opts.badgeHtml(t) : badge(t.id, 32)) +
          '<span>' + esc(opts.name ? opts.name(t) : club(t.id).name) + '</span></div></td>' +
          '<td>' + t.p + '</td><td>' + gd(t) + '</td>' +
          '<td><b>' + t.pts + '</b></td></tr>';
      }).join('') + '</tbody></table></div>' +
      zoneLegendHtml(opts.legend, opts.legendExtra);
  }
  function tableHtml(table) {
    var z = MG.standingsZones(state.countryId, state.division, table.length, state);
    // Apertura/Clausura: zona kontinental mengikuti antrean juara
    // turnamen + tabel tahunan (provisional selama musim berjalan),
    // degradasi tetap dari posisi tabel tahunan.
    var splitRanking = MG.splitSeasonActive && MG.splitSeasonActive(state)
      ? MG.splitSeasonRanking(state) : null;
    var legend = z.legend.map(function (l) {
      return splitRanking && (l.key === 'lib' || l.key === 'suda')
        ? { key: l.key, color: l.color, label: l.label,
            range: 'antrean ' + l.range.replace('peringkat ', '') +
              ' juara Apertura/Clausura + tabel tahunan' }
        : l;
    });
    return standingsTableHtml(table, {
      form: true,
      championId: table.length ? table[0].id : null,
      legend: legend,
      legendExtra: '<span class="zone-legend-item"><span class="champ-star">★</span>pemuncak/juara</span>',
      zoneFor: function (i, t) {
        if (splitRanking) {
          var rank = splitRanking.indexOf(t.id);
          var cont = rank >= 0 ? z.zones[rank] : null;
          if (cont && (cont.key === 'lib' || cont.key === 'suda')) return cont;
          var here = z.zones[i];
          return here && here.key === 'degradasi' ? here : null;
        }
        return z.zones[i];
      }
    });
  }
  // Kartu Copa Libertadores / Sudamericana (V2.6.0): grup, bracket, juara.
  // V2.8.1: kartu kompetisi rectangle (header berwarna + badge status),
  // dipakai tab Kompetisi Lain & kartu kontinental — bukan teks flat.
  function compCardHtml(o) {
    return '<div class="card comp-card' + (o.wide ? ' card-wide' : '') + '">' +
      '<div class="comp-head" style="--comp-color:' + (o.color || '#22c55e') + '">' +
      '<span class="comp-ico">' + ic(o.icon || 'trophy', 20) + '</span>' +
      '<span class="comp-title">' + esc(o.title) + '</span>' +
      (o.status ? '<span class="comp-status">' + esc(o.status) + '</span>' : '') + '</div>' +
      '<div class="comp-body">' + (o.meta ? '<p class="small muted comp-meta">' + o.meta + '</p>' : '') +
      (o.body || '') + '</div></div>';
  }
  function matchRowHtml(homeId, awayId, scoreHtml, opts) {
    opts = opts || {};
    var mine = homeId === state.userClubId || awayId === state.userClubId;
    return '<div class="match-row' + (mine ? ' mine' : '') + (opts.next ? ' next' : '') + '">' +
      '<span class="match-team home">' + badge(homeId, 28) + '<span>' + esc(club(homeId).name) + '</span></span>' +
      '<span class="match-score">' + scoreHtml + '</span>' +
      '<span class="match-team away"><span>' + esc(club(awayId).name) + '</span>' + badge(awayId, 28) + '</span>' +
      (opts.note ? '<span class="match-note small muted">' + opts.note + '</span>' : '') + '</div>';
  }
  // V2.9.4: halaman sendiri tiap kompetisi kontinental — klasemen
  // grup, bracket knockout, jadwal/hasil, top skor/assist/kartu/
  // clean sheet. Semua kompetisi dimainkan (user atau latar).
  function compLeadersHtml(comp) {
    var blocks = [['goals', 'Top Skor', 'gol'], ['assists', 'Top Assist', 'assist'],
      ['yellow', 'Kartu Kuning', 'kartu'], ['cleanSheets', 'Clean Sheet Kiper', 'clean sheet']];
    return '<div class="comp-stats">' + blocks.map(function (b) {
      var leaders = MG.continentalLeaders(comp, b[0], 5);
      return '<div class="comp-stat-block"><h3>' + b[1] + '</h3>' +
        (leaders.length ? leaders.map(function (x, i) {
          return '<div class="group-mini-row"><span class="pos-num">' + (i + 1) + '</span>' +
            badge(x.clubId, 24) + '<span class="grow"><b>' + esc(x.name) + '</b>' +
            '<span class="small muted comp-stat-club">' + esc(club(x.clubId).name) +
            '</span></span>' +
            '<b>' + x[b[0]] + '</b></div>';
        }).join('') : '<p class="small muted">Belum ada data.</p>') + '</div>';
    }).join('') + '</div>';
  }
  function continentalCompHtml(compKey) {
    var cont = MG.ensureContinental(state);
    var def = MG.CONTINENTAL_DEFS[compKey];
    var comp = cont.comps[compKey];
    var isUserComp = cont.userComps.indexOf(compKey) >= 0;
    var body = '';
    if (comp.winner) body += '<p>Juara: <b>' + esc(club(comp.winner).name) + '</b>' +
      (comp.winner === state.userClubId ? ' — trofi untuk Anda, bos!' : '') + '</p>';
    else if (isUserComp) body += '<p class="small">Status Anda: <b>' +
      esc(comp.userStage || comp.stage) + '</b>. Hadiah juara ' +
      MG.fmtRp(MG.continentalPrize(state, compKey, 'juara')) +
      '; tiket memakai harga tiket kontinental.</p>';
    else body += '<p class="small muted">Klub Anda tidak lolos kompetisi ini musim ini; ' +
      'turnamen tetap berjalan dan hasilnya tercatat di sini.</p>';
    var bracket = MG.continentalBracket(state, compKey);
    var bracketTabs = (comp.groups.length ? ['Grup'] : [])
      .concat(bracket.map(function (b) { return b.stage; }));
    var bracketFallback = comp.winner ? 'Final'
      : bracket.some(function (b) { return b.ties.length; })
        ? bracket.filter(function (b) { return b.ties.length; })
            .slice(-1)[0].stage
        : bracketTabs[0];
    var bracketActive = bracketActiveTab('comp:' + compKey, bracketTabs,
      bracketFallback);
    body += bracketTabsHtml('comp:' + compKey, bracketTabs, bracketActive);
    if (bracketActive === 'Grup') comp.groups.forEach(function (group, gi) {
      var table = MG.continentalGroupTable(comp, gi);
      var userGroup = group.clubs.indexOf(state.userClubId) >= 0;
      var zoneFor = function (i) {
        if (compKey === 'suda') return i === 0 ? { color: '#22c55e', label: 'Lolos 16 besar' }
          : i === 1 ? { color: '#38bdf8', label: 'Playoff Sudamericana' } : null;
        if (i < 2) return { color: '#22c55e', label: 'Lolos knockout' };
        if (i === 2 && (compKey === 'ucl' || compKey === 'acc'))
          return { color: '#e8a33d', label: 'Peluang peringkat 3 terbaik' };
        if (i === 2 && compKey === 'lib')
          return { color: '#38bdf8', label: 'Playoff Sudamericana' };
        return null;
      };
      if (userGroup) {
        body += '<h3 class="mt">' + esc(group.name) + ' (grup Anda)</h3>' +
          standingsTableHtml(table, { zoneFor: zoneFor }) +
          group.results.map(function (r) {
            return matchRowHtml(r.homeId, r.awayId,
              '<b>' + r.homeGoals + '-' + r.awayGoals + '</b>');
          }).join('');
      } else {
        body += '<div class="group-mini"><div class="group-mini-head">' + esc(group.name) + '</div>' +
          table.map(function (t, i) {
            return '<div class="group-mini-row">' + zoneMark(zoneFor(i)) +
              '<span class="pos-num">' + (i + 1) + '</span>' + badge(t.id, 24) +
              '<span class="grow">' + esc(club(t.id).name) + '</span>' +
              '<span class="small muted">GF ' + t.gf + ' GA ' + t.ga + '</span><b>' + t.pts + '</b></div>';
          }).join('') + '</div>';
      }
    });
    if (bracketActive !== 'Grup') {
      var stageData = bracket.find(function (b) {
        return b.stage === bracketActive;
      }) || { ties: [], tbd: 0 };
      body += '<h3 class="mt">Bracket ' + bracketActive +
        (bracketActive === 'Final' || compKey === 'cwc'
          ? ' (tempat netral)' : '') + '</h3>';
      body += stageData.ties.map(function (t) {
        var score = t.aggA != null ? '<b>agg ' + t.aggA + '-' + t.aggB + '</b>'
          : t.leg1 ? '<b>' + (t.leg1.homeId === t.teamA ? t.leg1.homeGoals : t.leg1.awayGoals) +
            '-' + (t.leg1.homeId === t.teamB ? t.leg1.homeGoals : t.leg1.awayGoals) + '</b>' : 'vs';
        var legs = t.leg1 && t.leg2
          ? 'leg 1 ' + t.leg1.homeGoals + '-' + t.leg1.awayGoals +
            ', leg 2 ' + t.leg2.homeGoals + '-' + t.leg2.awayGoals
          : '';
        var note = [legs, t.penalties ? 'pen. ' + t.penalties : '',
          t.winner ? 'lolos: ' + club(t.winner).name : '']
          .filter(Boolean).join(' • ');
        return matchRowHtml(t.teamA, t.teamB, score, { note: esc(note) });
      }).join('');
      for (var tbdI = 0; tbdI < stageData.tbd; tbdI++)
        body += tbdRowHtml(bracketActive);
    }
    body += '<h3 class="mt">Statistik Pemain</h3>' + compLeadersHtml(comp);
    return compCardHtml({ title: def.name, icon: 'globe', color: def.color, wide: true,
      status: comp.winner ? 'Selesai' : comp.stage,
      meta: 'Musim ' + cont.season + ' • ' + esc(def.format) +
        ' (adaptasi game). Kualifikasi: ' + esc(cont.source || '-'),
      body: body });
  }
  function splitSeasonHtml() {
    if (!MG.splitSeasonActive || !MG.splitSeasonActive(state)) return '';
    var tables = MG.splitSeasonTables(state);
    var split = state.splitSeason || {};
    function phaseCard(title, table, champion) {
      return '<div class="card"><h2>' + ic('trophy', 20) + ' ' + title + '</h2>' +
        (champion ? '<p>Juara: <b>' + esc(club(champion).name) + '</b></p>' : '') +
        standingsTableHtml(table, { form: false, championId: champion }) + '</div>';
    }
    return phaseCard('Apertura ' + state.season, tables.apertura, split.aperturaChampion) +
      phaseCard('Clausura ' + state.season, tables.clausura, split.clausuraChampion) +
      '<div class="card"><h2>' + ic('globe', 20) + ' Antrean Kontinental</h2>' +
      '<p class="small">Juara Apertura/Clausura masuk antrean teratas, sisanya dari ' +
      'tabel tahunan. Zona berwarna di tabel tahunan mengikuti antrean ini.</p>' +
      MG.splitSeasonRanking(state).slice(0, 15).map(function (id, i) {
        var zone = MG.continentalZone(state.countryId, i + 1, state);
        return '<div class="group-mini-row"><span class="pos-num">' + (i + 1) + '</span>' +
          badge(id, 26) + '<span class="grow">' + esc(club(id).name) + '</span>' +
          (zone ? '<span class="badge">' + MG.CONTINENTAL_DEFS[zone].short + '</span>' : '') +
          '</div>';
      }).join('') + '</div>';
  }
  function cupCardHtml(title, comp, color, notQualifiedText) {
    var status = comp.winner ? 'Selesai' : notQualifiedText ? 'Tidak lolos' : 'Berjalan';
    var body = comp.winner
      ? '<p>Juara: <b>' + esc(club(comp.winner).name) + '</b></p>'
      : notQualifiedText ? '<p class="small">' + notQualifiedText + '</p>'
      : comp.alive && comp.alive.length
        ? '<p class="small">Masih berjalan' + (comp.stage ? ' — ' + esc(comp.stage) : '') + '</p>'
        : '<p class="small">Tahap berikutnya: <b>' +
          esc(comp.stage || 'knockout') + '</b>.</p>';
    return compCardHtml({ title: title, icon: 'medal', color: color, status: status,
      body: body + (comp === state.cup ? userCupBracketHtml()
        : cupResultsHtml(comp.results)) });
  }
  // ---- V2.9.8: tab bracket + jelajah kompetisi semua negara ----------
  var bracketTab = {};
  var jelajahCountry = null;
  var jelajahComp = null;
  var jelajahGroup = null;
  var jelajahTier = 'semua'; // V3.4 alur negara > tier > liga > klub
  function bracketTabsHtml(key, tabs, active) {
    return '<div class="bracket-tabs" role="tablist" aria-label="Babak bracket">' +
      tabs.map(function (t) {
        return '<button class="btn small' + (t === active ? '' : ' secondary') +
          '" data-act="bracket-tab" data-id="' + esc(key + '|' + t) +
          '" aria-selected="' + (t === active) + '">' + esc(t) + '</button>';
      }).join('') + '</div>';
  }
  function bracketActiveTab(key, tabs, fallback) {
    var cur = bracketTab[key];
    return tabs.indexOf(cur) >= 0 ? cur : fallback;
  }
  function tbdRowHtml(label) {
    return '<div class="match-row tbd-row"><span class="match-team home">' +
      '<span class="muted">Belum diundi</span></span>' +
      '<span class="match-score match-vs">vs</span>' +
      '<span class="match-team away"><span class="muted">Belum diundi</span></span>' +
      '<span class="match-note small muted">' + esc(label) +
      ' — pasangan terisi setelah babak sebelumnya selesai.</span></div>';
  }
  function bgTieRowHtml(t) {
    // t: [teamA, teamB, hg, ag, pens, winner]
    var note = [t[4] ? 'pen. ' + t[4] : '',
      t[5] ? 'lolos: ' + club(t[5]).name : ''].filter(Boolean).join(' • ');
    return matchRowHtml(t[0], t[1], '<b>' + t[2] + '-' + t[3] + '</b>',
      { note: esc(note) });
  }
  function bgCupBracketHtml(cup, key) {
    if (!cup) return '<p class="small muted">Kompetisi belum tersedia.</p>';
    var tabs = cup.stages.map(function (s) { return s.stage; });
    var fallback = cup.winner ? 'Final'
      : tabs[Math.min(cup.playedStages, tabs.length - 1)] || tabs[0];
    var active = bracketActiveTab(key, tabs, fallback);
    var stage = cup.stages.find(function (s) { return s.stage === active; });
    var expected = cup.participants.length /
      Math.pow(2, tabs.indexOf(active) + 1);
    var html = (cup.winner ? '<p>Juara: <b>' + esc(club(cup.winner).name) +
      '</b></p>' : '') + bracketTabsHtml(key, tabs, active);
    html += stage.ties.map(bgTieRowHtml).join('');
    for (var i = stage.ties.length; i < expected; i++)
      html += tbdRowHtml(active);
    return html;
  }
  function worldScorersHtml(entry) {
    var scorers = (entry && entry.scorers ? entry.scorers.slice() : [])
      .sort(function (a, b) { return b[2] - a[2] || b[3] - a[3]; });
    var assists = (entry && entry.scorers ? entry.scorers.slice() : [])
      .sort(function (a, b) { return b[3] - a[3] || b[2] - a[2]; });
    function block(title, rows, idx, unit) {
      return '<div class="comp-stat-block"><h3>' + title + '</h3>' +
        (rows.length && rows[0][idx] > 0 ? rows.slice(0, 5).map(function (x, i) {
          return '<div class="group-mini-row"><span class="pos-num">' + (i + 1) +
            '</span>' + badge(x[1], 24) + '<span class="grow"><b>' + esc(x[0]) +
            '</b><span class="small muted comp-stat-club">' +
            esc(club(x[1]).name) + '</span></span><b>' + x[idx] + ' ' +
            unit + '</b></div>';
        }).join('') : '<p class="small muted">Belum ada data.</p>') + '</div>';
    }
    return '<h3 class="mt">Statistik Pemain (simulasi latar)</h3>' +
      '<div class="comp-stats">' + block('Top Skor', scorers, 2, 'gol') +
      block('Top Assist', assists, 3, 'assist') + '</div>';
  }
  function jelajahHtml() {
    var wc = MG.ensureWorldComp(state);
    if (MG.advanceWorldComp) MG.advanceWorldComp(state, null);
    if (!jelajahCountry || !MG.countryById(jelajahCountry))
      jelajahCountry = state.countryId;
    var allComps = MG.worldCountryComps(state, jelajahCountry);
    var tiers = [];
    allComps.forEach(function (c) { if (c.league && tiers.indexOf(c.league.tier) < 0) tiers.push(c.league.tier); });
    tiers.sort(function (a,b){return a-b;});
    if (jelajahTier !== 'semua' && tiers.indexOf(Number(jelajahTier)) < 0) jelajahTier = 'semua';
    var comps = allComps.filter(function (c) {
      return jelajahTier === 'semua' || (c.league && c.league.tier === Number(jelajahTier));
    });
    if (!comps.length) comps = allComps;
    if (!jelajahComp || !comps.some(function (c) { return c.key === jelajahComp; }))
      jelajahComp = comps[0].key;
    var comp = comps.find(function (c) { return c.key === jelajahComp; });
    var country = MG.countryById(jelajahCountry);
    var html = '<div class="card card-wide comp-select-card">' +
      '<h2>' + ic('globe', 20) + ' Jelajah Kompetisi Negara</h2>' +
      '<p class="small muted">Klasemen liga tiap divisi, piala domestik, ' +
      'piala liga, dan super cup semua negara katalog. Negara lain ' +
      'bergerak sebagai <b>simulasi latar</b> mengikuti progres musim ' +
      'Anda; liga Anda sendiri memakai tabel nyata.</p>' +
      '<ol class="bp-flow" aria-label="Alur jelajah kompetisi">' +
      [['1 Negara', true], ['2 Tier', jelajahTier !== 'semua'],
       ['3 Liga/Kompetisi', !!jelajahComp], ['4 Klub', comp.kind === 'league']]
        .map(function (s) { return '<li class="' + (s[1] ? 'active' : '') +
          '" aria-current="' + (s[1] ? 'step' : 'false') + '">' + s[0] + '</li>'; }).join('') +
      '</ol>' +
      '<div class="jelajah-selects bp-jelajah-selects">' +
      '<div><label class="small muted" for="jelajah-country">1 · Negara</label>' +
      '<select id="jelajah-country" aria-label="Pilih negara">' +
      MG.COUNTRIES.map(function (c) {
        return '<option value="' + c.id + '"' +
          (c.id === jelajahCountry ? ' selected' : '') + '>' +
          esc(c.name) + ' (' + c.id + ')</option>';
      }).join('') + '</select></div>' +
      '<div><label class="small muted" for="jelajah-tier">2 · Tier</label>' +
      '<select id="jelajah-tier" aria-label="Pilih tier liga"><option value="semua"' +
      (jelajahTier === 'semua' ? ' selected' : '') + '>Semua tier</option>' +
      tiers.map(function (t) { return '<option value="' + t + '"' +
        (String(t) === String(jelajahTier) ? ' selected' : '') + '>Tier ' + t + '</option>'; }).join('') +
      '</select></div>' +
      '<div><label class="small muted" for="jelajah-comp">3 · Liga/Kompetisi</label>' +
      '<select id="jelajah-comp" aria-label="Pilih kompetisi negara">' +
      comps.map(function (c) {
        return '<option value="' + esc(c.key) + '"' +
          (c.key === jelajahComp ? ' selected' : '') + '>' +
          esc(c.name) + '</option>';
      }).join('') + '</select></div></div></div>';
    var head = '<span class="staff-nat">' + MG.flagImg(jelajahCountry, 24) +
      '<b>' + esc(country.name) + '</b></span> • Musim ' + state.season;
    if (comp.kind === 'league') {
      var league = comp.league;
      var isUserLeague = league.id === state.leagueId;
      var entry = wc.leagues[league.id];
      var body = '';
      if (isUserLeague) {
        body = '<p class="small">Ini liga Anda — tabel nyata dari hasil ' +
          'yang dimainkan.</p>' + tableHtml(leagueTable());
      } else if (entry && entry.groups) {
        var groupKeys = Object.keys(entry.groups).sort();
        if (!jelajahGroup || groupKeys.indexOf(jelajahGroup) < 0)
          jelajahGroup = groupKeys[0];
        body = '<div class="bracket-tabs">' + groupKeys.map(function (g) {
          return '<button class="btn small' +
            (g === jelajahGroup ? '' : ' secondary') +
            '" data-act="jelajah-group" data-id="' + g + '">Grup ' +
            g.toUpperCase() + '</button>';
        }).join('') + '</div>';
        var gEntry = entry.groups[jelajahGroup];
        var gTable = MG.worldLeagueTable(state, league.id, jelajahGroup);
        body += standingsTableHtml(gTable, {
          form: true,
          championId: gEntry.played >= gEntry.total && gTable.length
            ? gTable[0].id : null,
          legend: [{ color: '#22c55e', label: 'Juara grup promosi', range: 'peringkat 1' }],
          zoneFor: function (i) {
            return i === 0 ? { color: '#22c55e', label: 'Juara grup promosi' } : null;
          }
        });
        body = '<p class="small muted">Simulasi latar tier bawah: pekan ' +
          gEntry.played + ' dari ' + gEntry.total + '.</p>' + body;
        body += jelajahResultsHtml(gEntry, league, jelajahGroup);
        body += worldScorersHtml(gEntry);
      } else if (entry) {
        var table = MG.worldLeagueTable(state, league.id);
        var zones = MG.standingsZones(jelajahCountry, league.tier,
          table.length, state);
        body = '<p class="small muted">Simulasi latar: pekan ' +
          entry.played + ' dari ' + entry.total + '.</p>' +
          standingsTableHtml(table, {
            form: true, legend: zones.legend,
            championId: entry.played >= entry.total && table.length
              ? table[0].id : null,
            zoneFor: function (i) { return zones.zones[i]; }
          });
        body += jelajahResultsHtml(entry, league);
        body += worldScorersHtml(entry);
      } else {
        body = '<p class="small muted">Data liga belum tersedia.</p>';
      }
      var leagueClubs = MG.clubsInLeague ? MG.clubsInLeague(league.id).slice().sort(function(a,b){return b.strength-a.strength;}) : [];
      body += '<details class="bp-details bp-fold"><summary>4 · Klub di liga ini (' + leagueClubs.length + ')</summary><div class="bp-club-list">' +
        leagueClubs.map(function (c) {
          return '<div class="listrow">' + badge(c.id, 36) + '<div class="grow"><b>' + esc(c.name) +
            '</b><div class="small muted">Tier ' + league.tier + ' · kekuatan ' + c.strength + '</div></div>' +
            '<button class="btn secondary small" data-act="browse-club" data-id="' + c.id + '">Lihat Pemain</button></div>';
        }).join('') + '</div></details>';
      return html + compCardHtml({ title: comp.name, icon: 'trophy',
        color: '#22c55e', wide: true,
        status: isUserLeague ? 'Liga Anda' : 'Simulasi latar',
        meta: head, body: body });
    }
    if (comp.kind === 'cup' || comp.kind === 'leaguecup') {
      var cupBody;
      if (comp.kind === 'cup' && jelajahCountry === state.countryId) {
        cupBody = '<p class="small">Piala domestik negara Anda, dimainkan ' +
          'di kalender Anda.</p>' + userCupBracketHtml();
      } else {
        var cup = comp.kind === 'cup' ? wc.cups[jelajahCountry]
          : wc.leagueCups[jelajahCountry];
        cupBody = '<p class="small muted">Simulasi latar, adaptasi game: ' +
          (cup ? cup.participants.length : 0) + ' peserta terkuat, satu ' +
          'leg, penalti bila imbang.</p>' +
          bgCupBracketHtml(cup, 'jelajah:' + jelajahCountry + ':' + comp.kind);
      }
      return html + compCardHtml({ title: comp.name, icon: 'medal',
        color: '#e8a33d', wide: true, status: 'Bracket', meta: head,
        body: cupBody });
    }
    // Super cup
    var sup = wc.superCups[jelajahCountry];
    var supBody = '<p class="small muted">' + esc(sup ? sup.source : '') +
      '. Dimainkan awal musim' +
      (jelajahCountry === state.countryId
        ? ' sebagai fixture Anda bila klub Anda peserta.' : ' (latar).') +
      '</p>';
    if (sup && sup.homeId && sup.awayId) {
      supBody += matchRowHtml(sup.homeId, sup.awayId,
        sup.played ? '<b>' + sup.hg + '-' + sup.ag + '</b>'
          : '<span class="match-vs">vs</span>',
        { note: esc([sup.pens ? 'pen. ' + sup.pens : '',
            sup.winner ? 'juara: ' + club(sup.winner).name : 'belum dimainkan']
            .filter(Boolean).join(' • ')) });
    } else {
      supBody += '<p class="small muted">Peserta belum ditentukan.</p>';
    }
    return html + compCardHtml({ title: comp.name, icon: 'medal',
      color: '#f97316', wide: true,
      status: sup && sup.played ? 'Selesai' : 'Awal musim',
      meta: head, body: supBody });
  }
  function jelajahResultsHtml(entry, league, groupKey) {
    var html = '';
    if (entry.last && entry.last.length) {
      html += '<h3 class="mt">Hasil Pekan ' + entry.played + '</h3>' +
        entry.last.map(function (r) {
          return matchRowHtml(r[0], r[1], '<b>' + r[2] + '-' + r[3] + '</b>');
        }).join('');
    }
    if (entry.played < entry.total) {
      var rounds = MG.roundRobin(entry.ids, entry.legs);
      var next = rounds[entry.played] || [];
      if (next.length) {
        html += '<h3 class="mt">Jadwal Pekan ' + (entry.played + 1) + '</h3>' +
          next.map(function (m) {
            return matchRowHtml(m[0], m[1],
              '<span class="match-vs">vs</span>');
          }).join('');
      }
    } else {
      html += '<p class="small mt">Musim selesai. Juara: <b>' +
        esc(club(MG.worldLeagueTable(state, league.id, groupKey)[0].id).name) +
        '</b>.</p>';
    }
    return html;
  }
  function userCupBracketHtml() {
    var bracket = MG.userCupBracket(state);
    var tabs = bracket.map(function (s) { return s.stage; });
    var fallback = state.cup.winner ? 'Final'
      : tabs.find(function (t, i) { return bracket[i].tbd > 0; }) || tabs[0];
    var active = bracketActiveTab('usercup', tabs, fallback);
    var stage = bracket.find(function (s) { return s.stage === active; });
    var participants = (state.cup.alive || []).slice();
    var nextFixture = (state.fixtures || []).find(function (f) {
      return f.type === 'piala' && f.label.indexOf(active) >= 0 &&
        f.matches && f.matches.length &&
        f.matches.some(function (m) { return !m.played; });
    });
    var html = (state.cup.winner ? '<p>Juara: <b>' +
      esc(club(state.cup.winner).name) + '</b></p>' : '') +
      '<div class="bp-cup-meta"><b>' + participants.length +
      ' peserta tersisa</b><span>' + participants.map(function (id) {
        return esc(club(id).name); }).join(' · ') + '</span></div>' +
      bracketTabsHtml('usercup', tabs, active);
    if (nextFixture && !stage.ties.length) {
      html += '<h3 class="mt">Pasangan ' + esc(active) + '</h3>' +
        nextFixture.matches.map(function (m) {
          return matchRowHtml(m.homeId, m.awayId,
            '<span class="match-vs">vs</span>',
            { note: 'belum dimainkan' });
        }).join('');
    }
    html += stage.ties.map(function (t) {
      var note = [t.pens ? 'pen. ' + t.pens : '',
        t.winner ? 'lolos: ' + club(t.winner).name : '']
        .filter(Boolean).join(' • ');
      return matchRowHtml(t.teamA, t.teamB,
        '<b>' + t.hg + '-' + t.ag + '</b>', { note: esc(note) });
    }).join('');
    if (!nextFixture || stage.ties.length)
      for (var i = 0; i < stage.tbd; i++) html += tbdRowHtml(active);
    return html;
  }

  // V2.9.8: bracket piala benua timnas per babak. Hanya jalur tim
  // user yang disimulasikan detail; tie lain tampil sebagai slot
  // belum diundi jujur.
  function nationalBracketHtml(compKey) {
    var nat = state.national;
    var comp = nat && nat.comps ? nat.comps[compKey] : null;
    if (!comp) return '';
    var stages = compKey === 'aff' ? ['Semifinal', 'Final']
      : ['Perempat Final', 'Semifinal', 'Final'];
    var counts = { 'Perempat Final': 4, 'Semifinal': 2, 'Final': 1 };
    var active = bracketActiveTab('nat-' + compKey, stages,
      stages.indexOf(comp.stage) >= 0 ? comp.stage : stages[0]);
    var html = '<h4 class="mt">Bracket ' +
      esc(comp.label || MG.NATIONAL_COMP_LABEL[compKey] || compKey) + '</h4>' +
      bracketTabsHtml('nat-' + compKey, stages, active);
    var res = (nat.results || []).find(function (r) {
      return r.comp === compKey && r.stage === active &&
        r.season === comp.season;
    });
    var fix = (nat.fixtures || []).find(function (f) {
      return f.comp === compKey && f.stage === active && !f.played;
    });
    var FIFA_ISO = { IDN: 'ID', MYS: 'MY', THA: 'TH', VNM: 'VN', SGP: 'SG',
      PHL: 'PH', JPN: 'JP', KOR: 'KR', SAU: 'SA', AUS: 'AU', ENG: 'EN',
      ESP: 'ES', ITA: 'IT', DEU: 'DE', FRA: 'FR', NLD: 'NL', PRT: 'PT',
      BEL: 'BE', BRA: 'BR', ARG: 'AR', URY: 'UY', CHL: 'CL', COL: 'CO',
      USA: 'US' };
    function teamCell(id, home) {
      var t = MG.nationalTeam(id);
      var flag = FIFA_ISO[id] ? MG.flagImg(FIFA_ISO[id], 20) : '';
      return '<span class="match-team ' + (home ? 'home' : 'away') + '">' +
        (home ? '' : flag) +
        '<span>' + esc(t ? t.name : id) + '</span>' +
        (home ? flag : '') + '</span>';
    }
    var shown = 0;
    if (res) {
      shown++;
      html += '<div class="match-row mine">' + teamCell(res.homeId, true) +
        '<span class="match-score"><b>' + res.homeGoals + '-' +
        res.awayGoals + '</b></span>' + teamCell(res.awayId, false) +
        (res.penalties ? '<span class="match-note small muted">pen. ' +
          esc(res.penalties) + '</span>' : '') + '</div>';
    } else if (fix) {
      shown++;
      html += '<div class="match-row mine">' + teamCell(fix.homeId, true) +
        '<span class="match-score match-vs">vs</span>' +
        teamCell(fix.awayId, false) +
        '<span class="match-note small muted">Jadwal tim Anda di babak ' +
        esc(active) + '.</span></div>';
    }
    for (var i = shown; i < counts[active]; i++)
      html += tbdRowHtml(active);
    html += '<p class="small muted">Tie selain jalur tim Anda tidak ' +
      'disimulasikan detail (adaptasi game).</p>';
    return html;
  }
  function otherLeaguesHtml() {
    var cards = MG.COUNTRIES.filter(function (c) { return c.id !== state.countryId; })
      .map(function (c) {
        var leagues = MG.countryLeagues(c.id).filter(function (l) { return l.tier === 1; });
        if (!leagues.length) return '';
        var league = leagues[0];
        var clubs = MG.clubsInLeague(league.id).slice()
          .sort(function (a, b) { return b.strength - a.strength; });
        var bgTable = MG.worldLeagueTable ? MG.worldLeagueTable(state, league.id) : [];
        var top = bgTable.length ? MG.clubData(bgTable[0].id) : clubs[0];
        var topPts = bgTable.length ? bgTable[0].pts : null;
        var pyramid = MG.pyramidAudit(c.id);
        var slots = MG.continentalSlotsForCountry(state, c.id);
        var slotText = Object.keys(slots).filter(function (k) { return slots[k] > 0; })
          .map(function (k) { return MG.CONTINENTAL_DEFS[k].short + ' ' + slots[k]; }).join(', ');
        return compCardHtml({ title: league.name, icon: 'trophy', color: '#64748b',
          status: c.region,
          meta: MG.flagImg(c.id, 18) + ' ' + esc(c.name) + ' • ' + clubs.length + ' klub',
          body: (top ? '<button class="group-mini-row league-preview" ' +
            'data-act="open-league-table" data-country="' + c.id +
            '" data-comp="league:' + esc(league.id) +
            '" aria-label="Lihat klasemen penuh ' + esc(league.name) + '">' +
            badge(top.id, 28) +
            '<span class="grow">Pemimpin klasemen latar: ' + esc(top.name) + '</span>' +
            '<span class="badge">' + (topPts != null ? topPts + ' poin' : 'kekuatan ' + top.strength) + '</span>' +
            ic('arrow', 16) + '</button>' : '') +
            '<p class="small muted">Slot kontinental: ' + esc(slotText || 'tidak ada') +
            '. ' + (pyramid.length
              ? 'Promosi/degradasi berjalan (' + pyramid.map(function (x) {
                  return 'divisi ' + x.from + '↔' + x.to + ' ' + x.spots + ' klub';
                }).join(', ') + ').'
              : 'Satu liga di katalog: tanpa promosi/degradasi.') + '</p>' +
            leagueTableButton(c.id, league.id, 'Klasemen Penuh') });
      }).join('');
    return '<div class="card card-wide"><h2>' + ic('globe', 20) + ' Liga Negara Lain</h2>' +
      '<p class="small muted">Kartu katalog liga tier-1 negara lain beserta slot ' +
      'kontinental dan status promosi/degradasi.</p></div>' + cards;
  }
  function coefficientHtml() {
    var html = '<div class="card card-wide"><h2>' + ic('chart', 20) +
      ' Koefisien Liga &amp; Slot Kontinental</h2>' +
      '<p class="small muted">Poin dari hasil klub tiap negara di kompetisi ' +
      'kontinental (menang 2, imbang 1, bonus babak, dibagi jumlah peserta). ' +
      'Peringkat koefisien menentukan slot musim berikutnya: naik = slot ' +
      'bertambah/naik tier, turun = berkurang.</p></div>';
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      var rows = MG.coefficientTable(state, region);
      html += '<div class="card card-wide"><h2>' +
        esc(MG.CONTINENTAL_REGIONS[region].label) + '</h2>' +
        rows.map(function (row) {
          var country = MG.countryById(row.country);
          var slotText = Object.keys(row.slots).filter(function (k) { return row.slots[k] > 0; })
            .map(function (k) { return MG.CONTINENTAL_DEFS[k].short + ' ' + row.slots[k]; })
            .join(', ') || '—';
          var tier1 = MG.tier1LeagueOf ? MG.tier1LeagueOf(row.country) : null;
          return '<button class="group-mini-row coef-row league-preview' +
            (row.country === state.countryId ? ' me' : '') +
            '" data-act="open-league-table" data-country="' + row.country +
            '" data-comp="league:' + esc(tier1 ? tier1.id : '') +
            '" aria-label="Lihat klasemen penuh ' +
            esc(tier1 ? tier1.name : (country ? country.name : row.country)) + '">' +
            '<span class="pos-num">' + row.rank + '</span>' +
            MG.flagImg(row.country, 22) +
            '<span class="grow"><b>' + esc(country ? country.name : row.country) + '</b>' +
            '<span class="small muted comp-stat-club">Slot: ' + esc(slotText) + '</span></span>' +
            '<span class="coef-val"><b>' + String(row.coef).replace('.', ',') +
            '</b><span class="small muted comp-stat-club">koefisien</span></span>' +
            ic('arrow', 16) + '</button>';
        }).join('') + '</div>';
    });
    return html;
  }
  // V2.9.11 ranking liga dunia + ranking timnas FIFA di Kompetisi.
  // Baris ranking liga adalah preview yang bisa diklik ke tabel penuh
  // Jelajah Negara kompetisi itu (tidak ada preview mati).
  function movementHtml(movement) {
    if (!movement) return '<span class="badge move-badge" title="Tetap dari musim lalu">—</span>';
    var up = movement > 0;
    return '<span class="badge move-badge ' + (up ? 'green' : 'red') +
      '" title="' + (up ? 'Naik ' : 'Turun ') + Math.abs(movement) +
      ' dari musim lalu">' + (up ? '▲' : '▼') + Math.abs(movement) + '</span>';
  }
  function leagueTableButton(countryId, leagueId, label, cls) {
    return '<button class="' + (cls || 'btn secondary small') +
      '" data-act="open-league-table" data-country="' + esc(countryId) +
      '" data-comp="league:' + esc(leagueId) + '">' + ic('trophy', 16) +
      ' ' + esc(label || 'Klasemen Penuh') + '</button>';
  }
  function rankingLigaHtml() {
    if (MG.ensureLeagueRanking) MG.ensureLeagueRanking(state);
    var rows = MG.leagueWorldRanking(state);
    var html = '<div class="card card-wide"><h2>' + ic('globe', 20) +
      ' Ranking Liga Dunia</h2>' +
      '<p class="small muted">Poin dari koefisien liga, kekuatan klub ' +
      'teratas, dan prestasi kontinental negara (koefisien bergerak ' +
      'tiap akhir musim). Klik baris liga untuk klasemen penuhnya di ' +
      'Jelajah Negara.</p></div>';
    html += '<div class="card card-wide ranking-card"><div class="ranking-list">' +
      rows.map(function (row) {
        var slotText = Object.keys(row.slots).filter(function (k) {
          return row.slots[k] > 0;
        }).map(function (k) {
          return MG.CONTINENTAL_DEFS[k].short + ' ' + row.slots[k];
        }).join(', ') || '—';
        return '<button class="ranking-row league-preview' +
          (row.countryId === state.countryId ? ' me' : '') +
          '" data-act="open-league-table" data-country="' + row.countryId +
          '" data-comp="league:' + esc(row.leagueId) +
          '" aria-label="Lihat klasemen penuh ' + esc(row.leagueName) + '">' +
          '<span class="pos-num">' + row.rank + '</span>' +
          MG.flagImg(row.countryId, 26) +
          '<span class="grow"><b>' + esc(row.leagueName) + '</b>' +
          '<span class="small muted comp-stat-club">' + esc(row.countryName) +
          ' • ' + esc(row.regionLabel) + ' • slot ' + esc(slotText) + '</span></span>' +
          movementHtml(row.movement) +
          '<span class="coef-val"><b>' + String(row.points).replace('.', ',') +
          '</b><span class="small muted comp-stat-club">poin • koef ' +
          String(row.coef).replace('.', ',') + '</span></span>' +
          ic('arrow', 16) + '</button>';
      }).join('') + '</div></div>';
    return html;
  }
  function flagEmoji(iso) {
    if (!iso) return '🌐';
    var sub = { 'GB-ENG': '🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}',
      'GB-SCT': '🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}',
      'GB-WLS': '🏴\u{E0067}\u{E0062}\u{E0077}\u{E006C}\u{E0073}\u{E007F}',
      'GB-NIR': '🇬🇧', 'XK': '🇽🇰' };
    if (sub[iso]) return sub[iso];
    return iso.split('').map(function (ch) {
      return String.fromCodePoint(0x1F1E6 + ch.charCodeAt(0) - 65);
    }).join('');
  }
  function rankingFifaHtml() {
    if (MG.ensureFifaRanking) MG.ensureFifaRanking(state);
    var rows = MG.fifaWorldRanking(state);
    var mine = rows.find(function (r) { return r.isUserTeam; });
    var html = '<div class="card card-wide"><h2>' + ic('flag', 20) +
      ' Ranking Timnas FIFA</h2>' +
      '<p class="small muted">Poin bergerak dari hasil timnas Anda dan ' +
      'laga latar antar timnas lain (rumus SUM resmi FIFA). Awal: ' +
      'ranking resmi ' + (MG.FIFA_RANKING_DATE || '') + '. ' +
      rows.length + ' timnas, termasuk semua negara katalog liga.' +
      (mine ? ' Tim Anda <b>' + esc(mine.name) + '</b> peringkat <b>' +
        mine.rank + '</b> (' + Math.round(mine.points) + ' poin).' : '') +
      '</p></div>';
    html += '<div class="card card-wide ranking-card"><div class="ranking-list">' +
      rows.map(function (row) {
        return '<div class="ranking-row' + (row.isUserTeam ? ' me' : '') + '">' +
          '<span class="pos-num">' + row.rank + '</span>' +
          '<span class="ranking-flag" aria-hidden="true">' +
          flagEmoji(row.flagIso) + '</span>' +
          '<span class="grow"><b>' + esc(row.name) + '</b>' +
          (row.isUserTeam ? ' <span class="badge gold">Tim Anda</span>' : '') +
          '<span class="small muted comp-stat-club">' + esc(row.confed) +
          ' • kekuatan ' + row.strength + '</span></span>' +
          movementHtml(row.movement) +
          '<span class="coef-val"><b>' + Math.round(row.points) +
          '</b><span class="small muted comp-stat-club">poin</span></span></div>';
      }).join('') + '</div></div>';
    return html;
  }
  // V2.9.4: satu dropdown untuk memilih kompetisi yang dicek.
  var kompetisiView = 'saya';
  var kompetisiTab = 'klasemen'; // V3.11 tab Klasemen/Piala/Statistik
  function kompetisiDropdownHtml() {
    var cont = MG.ensureContinental(state);
    var options = [['saya', 'Kompetisi Saya (' + MG.leagueNameOf(state) + ')']];
    MG.CONTINENTAL_KEYS.forEach(function (key) {
      options.push(['comp:' + key, MG.CONTINENTAL_NAMES[key] +
        (cont.userComps.indexOf(key) >= 0 ? ' — klub Anda' : '')]);
    });
    options.push(['ranking-liga', 'Ranking Liga Dunia']);
    options.push(['ranking-fifa', 'Ranking Timnas FIFA']);
    options.push(['koefisien', 'Koefisien Liga & Slot']);
    options.push(['piala-dunia', 'Piala Dunia FIFA']);
    options.push(['jelajah', 'Jelajah Negara (Klasemen, Cup, Super Cup)']);
    options.push(['liga-lain', 'Liga Negara Lain']);
    return '<div class="card card-wide comp-select-card"><label class="small muted" ' +
      'for="kompetisi-sel">Pilih kompetisi</label>' +
      '<select id="kompetisi-sel" class="comp-select" aria-label="Pilih kompetisi">' +
      options.map(function (o) {
        return '<option value="' + esc(o[0]) + '"' +
          (kompetisiView === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select></div>';
  }
  function viewKompetisi() {
    var head = '<main class="bp-page bp-competition"><header class="bp-page-head"><div><p class="bp-eyebrow">Musim ' + esc(state.season) + '</p><h1>Kompetisi</h1></div><span class="bp-head-badge">' + esc(MG.leagueNameOf(state)) + '</span></header>';
    var html = head + kompetisiDropdownHtml();
    var cont = MG.ensureContinental(state);
    if (kompetisiView.indexOf('comp:') === 0) {
      return html + continentalCompHtml(kompetisiView.slice(5)) + '</main>';
    }
    if (kompetisiView === 'ranking-liga') return html + rankingLigaHtml() + '</main>';
    if (kompetisiView === 'ranking-fifa') return html + rankingFifaHtml() + '</main>';
    if (kompetisiView === 'koefisien') return html + coefficientHtml() + '</main>';
    if (kompetisiView === 'jelajah') return html + jelajahHtml() + '</main>';
    if (kompetisiView === 'liga-lain') return html + otherLeaguesHtml() + '</main>';
    if (kompetisiView === 'piala-dunia') {
      return html + '<div class="card comp-card card-wide"><div class="comp-head" ' +
        'style="--comp-color:#e8a33d"><span class="comp-ico">' + ic('globe', 20) +
        '</span><span class="comp-title">Piala Dunia FIFA</span></div>' +
        '<div class="comp-body">' + worldCupHtml() + '</div></div></main>';
    }
    // V3.11: tab Klasemen / Piala / Statistik, daftar piala sekali.
    html += '<div class="chiprow tab-row bp-tabs" role="tablist" aria-label="Tab kompetisi">' +
      [['klasemen', 'Klasemen'], ['piala', 'Piala'], ['statistik', 'Statistik']]
        .map(function (t) {
          return '<button class="chip tab-chip' + (kompetisiTab === t[0] ? ' active' : '') +
            '" data-act="kompetisi-tab" data-id="' + t[0] + '" role="tab" aria-selected="' +
            (kompetisiTab === t[0]) + '">' + t[1] + '</button>';
        }).join('') + '</div>';
    if (kompetisiTab === 'klasemen') {
      html += '<div class="card card-wide"><h2>' + ic('trophy',20) + ' Klasemen ' +
        (MG.splitSeasonActive && MG.splitSeasonActive(state) ? 'Tabel Tahunan ' : '') +
        MG.leagueNameOf(state) + ' ' + state.season + '</h2>' + tableHtml(leagueTable()) +
        '<p class="small muted mt">Zona berwarna = slot kontinental musim depan ' +
        'sesuai koefisien negara Anda. Cek tiap kompetisi lewat dropdown di atas.</p></div>';
      html += splitSeasonHtml();
    } else if (kompetisiTab === 'piala') {
      html += cupCardHtml(state.cup.name, state.cup, '#e8a33d', null);
      cont.userComps.forEach(function (key) { html += continentalCompHtml(key); });
      if (!cont.userComps.length) {
        html += '<div class="card"><h2>' + ic('globe', 20) + ' Kontinental</h2>' +
          '<p class="small">' + esc(MG.continentalUserStatus(state)) + '</p></div>';
      }
    } else {
      // V3.12: hanya klub liga user (MG.leagueLeaders), bukan semua
      // klub terinstansiasi; tambah Rating Tertinggi.
      var leaders = MG.leagueLeaders
        ? MG.leagueLeaders(state)
        : { scorers: [], assisters: [], rated: [] };
      function statBlock(title, rows, key, unit) {
        return '<div class="card"><h2>' + ic('ball',20) + ' ' + title + '</h2>' +
          (rows.length ? rows.slice(0, 10).map(function (sc, i) {
            // V3.13: label jujur asal rating fallback awal musim.
            var value = key === 'ratingAvg'
              ? (sc.ratingSource === 'ovr'
                  ? 'OVR ' + Math.round(sc.ratingAvg)
                  : sc.ratingSource === 'musim-lalu' ||
                    sc.ratingSource === 'tersimpan'
                    ? sc.ratingAvg.toFixed(1) + ' · musim lalu'
                    : sc.ratingAvg.toFixed(1) + ' · ' + sc.apps + ' main')
              : sc[key] + ' ' + unit;
            return '<div class="group-mini-row"><span class="pos-num">' + (i + 1) + '</span>' +
              badge(sc.clubId, 26) + '<span class="grow"><b>' + esc(sc.name) + '</b> ' +
              '<span class="small muted">' + esc(club(sc.clubId).name) + '</span></span>' +
              '<b>' + value + '</b></div>';
          }).join('') : '<p class="muted">Belum ada data.</p>') + '</div>';
      }
      html += statBlock('Top Skor Liga', leaders.scorers, 'goals', 'gol') +
        statBlock('Top Assist Liga', leaders.assisters, 'assists', 'assist') +
        statBlock('Rating Tertinggi', leaders.rated, 'ratingAvg', '');
    }
    return html + '</main>';
  }
  function achievementsHtml() {
    var hist = state.history || [];
    var list = [
      ['Juara liga', hist.some(function (h) { return h.position === 1; })],
      ['Finis 4 besar', hist.some(function (h) { return h.position <= 4; }) || userPos() <= 4],
      ['Juara piala domestik', hist.some(function (h) { return h.cupWinner === state.userClubId; })],
      ['Juara kompetisi kontinental', hist.some(function (h) {
        return h.continentalWinners && MG.CONTINENTAL_KEYS.some(function (k) {
          return h.continentalWinners[k] === state.userClubId;
        });
      })],
      ['Juara Piala Dunia Antarklub', hist.some(function (h) {
        return h.continentalWinners && h.continentalWinners.cwc === state.userClubId;
      })],
      ['Lolos Piala Dunia bersama Garuda', !!(state.national && state.national.worldCupQualified)],
      ['Juara Piala Dunia bersama Garuda', !!(state.national && state.national.worldCup &&
        state.national.worldCup.champion === 'IDN')],
      ['Juara Apertura/Clausura', hist.some(function (h) {
        return h.aperturaChampion === state.userClubId || h.clausuraChampion === state.userClubId;
      })],
      ['Keuangan sehat', state.balance > 30e9],
      ['Dewan percaya penuh', state.confidence >= 90],
      ['Target pemuda tercapai', state.youthMinutes >= state.board.youthTarget]
    ];
    return '<div class="card"><h2>' + ic('medal',20) + ' Pencapaian Manajer</h2>' + list.map(function (a) {
      return '<p class="small">' + ic(a[1] ? 'check' : 'clock', 16) + ' <span class="' + (a[1] ? '' : 'muted') + '">' + a[0] + (a[1] ? '' : ' — belum') + '</span></p>';
    }).join('') + '</div>';
  }
  function cupResultsHtml(results) {
    if (!results || !results.length) return '';
    return '<div class="mt">' + results.map(function (r) {
      return matchRowHtml(r.homeId, r.awayId,
        '<b>' + r.homeGoals + '-' + r.awayGoals + '</b>',
        { note: r.penalties ? 'pen. ' + esc(r.penalties) : '' });
    }).join('') + '</div>';
  }

  // ---------- Jadwal ----------
  // V2.8.1: kartu per pekan (rectangle), logo kedua klub, label
  // kompetisi + pekan, skor/jam, status, penanda laga user, filter.
  var JADWAL_FILTERS = [['semua', 'Semua'], ['liga', 'Liga'], ['piala', 'Piala'],
    ['supercup', 'Super Cup'], ['kontinental', 'Kontinental'],
    ['final-liga', 'Final Liga']];
  function jadwalTypeLabel(md) {
    return { liga: MG.leagueNameOf(state), piala: state.cup.name,
      supercup: 'Super Cup', kontinental: 'Kontinental',
      'final-liga': 'Final Liga' }[md.type] || md.type;
  }
  function viewJadwal() {
    var idx = jadwalIdx == null ? state.matchdayIndex : jadwalIdx;
    idx = Math.max(0, Math.min(state.fixtures.length - 1, idx));
    var md = state.fixtures[idx];
    var html = '<main class="bp-page bp-schedule">' + bpHead('Kalender musim ' + state.season + ' · ' + MG.nextFixtureLabel(state), 'Jadwal', 'Kalender ' + (idx + 1) + ' / ' + state.fixtures.length) + '<div class="card bp-focus"><h2>' + ic('calendar',20) + ' Jadwal</h2>' +
      '<div class="flex jadwal-nav">' +
      '<button class="btn secondary" data-act="jadwal-nav" data-id="-1"' +
      (idx <= 0 ? ' disabled' : '') + '>‹ Sebelum</button>' +
      '<span class="grow small muted" style="text-align:center">' +
      (idx === state.matchdayIndex ? 'Berikutnya' : 'Kalender ' + (idx + 1)) + '</span>' +
      '<button class="btn secondary" data-act="jadwal-nav" data-id="1"' +
      (idx >= state.fixtures.length - 1 ? ' disabled' : '') + '>Sesudah ›</button>' +
      '</div></div>';
    if (!md) return html + '</main>';
    var isNext = idx === state.matchdayIndex;
    var allPlayed = md.matches.length && md.matches.every(function (m) { return m.played; });
    var status = isNext ? 'Berikutnya' : allPlayed ? 'Selesai' : 'Terjadwal';
    html += '<div class="card schedule-card' + (isNext ? ' schedule-next' : '') + '">' +
      '<div class="schedule-head"><span class="schedule-comp">' + esc(jadwalTypeLabel(md)) + '</span>' +
      '<span class="schedule-label">' + esc(md.label) + '</span>' +
      '<span class="badge' + (isNext ? ' gold' : '') + '">' + status + '</span></div>' +
      '<p class="small muted schedule-date">' + fmtDate(md.date) + '</p>';
    if (!md.matches.length) {
      var preview = MG.continentalSchedulePreview
        ? MG.continentalSchedulePreview(state, md) : null;
      if (preview && preview.matches.length) {
        html += preview.matches.map(function (m) {
          return matchRowHtml(m.homeId, m.awayId, '<span class="match-vs">vs</span>',
            { note: fmtDate(md.date) + ' • ' +
              esc(MG.CONTINENTAL_NAMES[m.comp] || 'Kontinental') + ' ' +
              esc(m.stage || ''), next: isNext });
        }).join('');
      } else {
        html += '<p class="small muted">' + esc(preview && preview.note
          ? preview.note : 'Pasangan belum diundi.') + '</p>';
      }
      return html + '</div></main>';
    }
    html += md.matches.map(function (m) {
      var score = m.played
        ? '<b>' + m.result.homeGoals + '-' + m.result.awayGoals + '</b>'
        : '<span class="match-vs">vs</span>';
      var note = fmtDate(m.date || md.date) + (m.time ? ' • ' + esc(m.time) : '') +
        (m.played && m.result && m.result.penalties ? ' • pen. ' + esc(m.result.penalties) : '');
      return matchRowHtml(m.homeId, m.awayId, score, { note: note, next: isNext });
    }).join('') + '</div>';
    return html + '</main>';
  }

  // ---------- Fasilitas ----------
  function viewFasilitas() {
    // V2.9.11.1 redesign Fasilitas: ringkasan atas, kartu per fasilitas
    // dengan pip level, kontainer statistik bergaris, satu aksi jelas.
    var defs = [
      ['training', 'dumbbell', 'Latihan', 'Perkembangan pemain lebih cepat'],
      ['academy', 'sprout', 'Akademi', 'Prospek muda lebih bagus'],
      ['medical', 'medical', 'Medis', 'Risiko cedera lebih rendah'],
      ['stadium', 'building', 'Stadion', 'Okupansi dan pitch lebih baik'],
      ['commercial', 'bag', 'Komersial', 'Penjualan merchandise naik']
    ];
    var totalLevel = defs.reduce(function (a, d) {
      return a + (state.facilities[d[0]] || 1); }, 0);
    var building = state.facilityQueue.length;
    var html = '<main class="bp-page bp-facilities">' + bpHead('Infrastruktur klub', 'Fasilitas', '') + bpStats('Ringkasan fasilitas', [['Level total', totalLevel + ' / 25'], ['Dana', '<span class="bp-money">' + MG.fmtRp(state.balance) + '</span>'], ['Pembangunan', building ? building + ' berjalan' : 'Tidak ada']]) +
      '<p class="small muted">Upgrade naik 1 level, dibangun 6 pekan.</p>';
    html += '<div class="fasilitas-grid">';
    defs.forEach(function (d) {
      var key = d[0], level = state.facilities[key] || 1;
      var queued = state.facilityQueue.find(function (q) { return q.key === key; });
      var cost = level * 4e9;
      var pips = [1,2,3,4,5].map(function (i) {
        return '<span class="level-pip' + (i <= level ? ' on' : '') + '"></span>';
      }).join('');
      html += '<section class="card fasilitas-card">' +
        '<div class="fasilitas-top"><span class="fasilitas-ico">' + ic(d[1], 24) +
        '</span><div class="grow"><h3>' + d[2] + '</h3>' +
        '<p class="small muted">' + d[3] + '</p></div>' +
        '<span class="fasilitas-level"><span class="badge ' + (level >= 5 ? 'green' : 'gold') + '">Lv ' +
        level + '/5</span><span class="level-pips" aria-hidden="true">' + pips + '</span></span></div>' +
        '<div class="player-facts">' +
        (queued
          ? factChip('clock', 'Selesai', queued.weeks + ' pekan lagi')
          : level >= 5 ? ''
            : factChip('coins', 'Biaya upgrade', MG.fmtRp(cost))) +
        '</div>' +
        (queued ? '<button class="btn secondary" disabled>Dibangun…</button>'
          : level >= 5 ? '<button class="btn secondary" disabled>Maksimum</button>'
          : '<button class="btn" data-act="upgrade" data-id="' + key +
            '" aria-label="Upgrade ' + d[2] + ' ke level ' + (level + 1) + '">' +
            ic('arrow', 16) + ' Upgrade ke Lv ' + (level + 1) + '</button>') +
        '</section>';
    });
    html += '</div>';
    if (MG.pitchFor) {
      var pitchNow = MG.pitchFor(state, club(state.userClubId), null);
      var maintainCost = MG.pitchMaintenanceCost(state);
      html += bpFold('Lapangan Kandang', '<div class="card fasilitas-pitch">' +
        '<div class="player-facts">' +
        factChip('chart', 'Kualitas pitch', pitchNow.quality + '/100 (' + pitchNow.label + ')') +
        factChip('alert', 'Keausan jadwal', (pitchNow.wear || 0) + ' poin') +
        factChip('coins', 'Biaya rawat', MG.fmtRp(maintainCost)) +
        '</div><p class="small muted">' + esc(pitchNow.effect) + '</p>' +
        '<div class="meter"><i class="' + (pitchNow.quality < 50 ? 'low' : pitchNow.quality < 65 ? 'mid' : '') +
        '" style="width:' + pitchNow.quality + '%"></i></div>' +
        '<button class="btn secondary" data-act="pitch-maintain">' +
        ic('shield', 16) + ' Rawat Lapangan</button></div>');
    }
    return html + '</main>';
  }

  // ---------- Editor Data ----------
  var EDITOR_FIELDS = {
    players: [['name', 'Nama pemain', 'text'], ['pos', 'Posisi (GK/DF/MF/FW/dll)', 'text'],
      ['age', 'Usia 14-45', 'number'], ['rating', 'Rating 30-99', 'number'],
      ['potential', 'Potensi 30-99', 'number'], ['wage', 'Gaji per bulan', 'number'],
      ['value', 'Nilai pasar', 'number'], ['contract', 'Kontrak (musim)', 'number']],
    staff: [['name', 'Nama staff', 'text'], ['role', 'Peran (commercial/headcoach/assistant/gkcoach/fitness/physio/scout/academy/analyst/ops)', 'text'],
      ['rating', 'Rating 30-99', 'number'], ['age', 'Usia 20-75', 'number'],
      ['wage', 'Gaji per bulan', 'number']],
    clubs: [['name', 'Nama klub', 'text'], ['short', 'Singkatan maks 5', 'text'],
      ['city', 'Kota', 'text'], ['stadium', 'Stadion', 'text'],
      ['cap', 'Kapasitas 1000-150000', 'number'], ['strength', 'Kekuatan 40-99', 'number'],
      ['fan', 'Basis suporter 1-10', 'number']]
  };
  function editorRows() {
    var rows = MG.crud.query(state, editorColl);
    if (editorColl === 'players' && !editorQ) {
      rows = rows.filter(function (p) { return p._clubId === state.userClubId; });
    }
    if (editorQ) {
      var q = editorQ.toLowerCase();
      rows = rows.filter(function (r) { return String(r.name || '').toLowerCase().indexOf(q) >= 0; });
    }
    return rows.slice(0, 60);
  }
  function viewEditor() {
    var editing = editorId ? MG.crud.read(state, editorColl, editorId) : null;
    var ED_DEFAULTS = { age: 20, rating: 70, potential: 75, wage: 100000000,
      value: 5000000000, contract: 3, cap: 20000, strength: 65, fan: 5 };
    var fields = EDITOR_FIELDS[editorColl].map(function (f) {
      var val = editing ? editing[f[0]] : '';
      if (f[2] !== 'number')
        return '<label>' + f[1] + '</label><input id="ed-' + f[0] + '" value="' + esc(val == null ? '' : val) + '">';
      var num = val === '' || val == null ? (ED_DEFAULTS[f[0]] || 0) : Number(val);
      var money = f[0] === 'wage' || f[0] === 'value';
      var opts = money ? { base: num || 1e9, numberInput: true, min: 0, round: 1000000 }
        : f[0] === 'cap' ? { format: 'num', min: 1000, max: 150000, numberInput: true, unit: 1000, round: 1000 }
        : f[0] === 'fan' ? { format: 'int', min: 1, max: 10, numberInput: true, unit: 1 }
        : f[0] === 'contract' ? { format: 'int', min: 0, max: 6, numberInput: true, unit: 1 }
        : { format: 'int', min: 14, max: 99, numberInput: true, unit: 1 };
      return valBox('ed-' + f[0], f[1], num, opts);
    }).join('');
    var clubSelect = '';
    if (!editing && editorColl === 'players') {
      clubSelect = '<label>Klub tujuan</label><select id="ed-clubId">' +
        state.leagueIds.map(function (id) {
          return '<option value="' + id + '"' + (id === state.userClubId ? ' selected' : '') + '>' + esc(club(id).name) + '</option>';
        }).join('') + '<option value="">Agen bebas</option></select>';
    }
    var rows = editorRows().map(function (r) {
      var sub = editorColl === 'players'
        ? r.pos + ' • rating ' + r.rating + ' • ' + (r._clubId ? esc(club(r._clubId).short) : 'agen bebas')
        : editorColl === 'staff'
          ? esc(r.role) + ' • rating ' + r.rating + ' • ' + (r._where === 'user' ? 'staff Anda' : 'pasar')
          : esc(r.city) + ' • kekuatan ' + r.strength;
      return '<div class="flex" style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="grow"><b>' +
        esc(r.name) + '</b> <span class="small muted">' + sub + '</span></div>' +
        '<button class="btn secondary small" data-act="editor-edit" data-id="' + r.id + '">Edit</button></div>';
    }).join('');
    return '<main class="bp-page bp-editor">' + bpHead('Sistem', 'Editor Data', editorColl) + '<div class="card bp-focus"><h2>' + ic('settings',20) + ' Editor Data</h2>' +
      '<p class="small muted mb">Ubah data dengan validasi. Skuat min. ' + MG.SQUAD_MIN.total + ' pemain (GK ' + MG.SQUAD_MIN.GK + ', DF ' + MG.SQUAD_MIN.DF + ', MF ' + MG.SQUAD_MIN.MF + ', FW ' + MG.SQUAD_MIN.FW + '), sama dengan lantai Skuat; klub liga tidak bisa dihapus.</p>' +
      '<div class="flex">' + [['players', 'Pemain'], ['staff', 'Staff'], ['clubs', 'Klub']].map(function (c) {
        return '<button class="btn small ' + (editorColl === c[0] ? '' : 'secondary') + '" data-act="editor-coll" data-id="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="grid grid2"><div class="card"><h2>' + (editing ? 'Edit (Update)' : 'Buat Baru (Create)') + ' — ' + editorColl + '</h2>' +
      fields + clubSelect +
      '<div class="flex mt"><button class="btn" data-act="editor-save">' + (editing ? 'Simpan Perubahan' : 'Buat Data') + '</button>' +
      (editing ? '<button class="btn secondary" data-act="editor-cancel">Batal</button>' +
        '<button class="btn danger" data-act="editor-delete" data-id="' + editing.id + '">Hapus (Delete)</button>' : '') +
      '</div></div>' +
      '<div class="card"><h2>Data ' + editorColl + ' (Read/Query)</h2>' +
      '<div class="flex"><input id="editor-q" placeholder="Cari nama di semua ' + editorColl + '..." value="' + esc(editorQ) + '">' +
      '<button class="btn secondary" style="width:auto" data-act="editor-search">Cari</button></div>' +
      '<div class="mt">' + (rows || '<p class="muted">Tidak ada data.</p>') + '</div></div></div></main>';
  }

  function viewBerita() {
    if (MG.initWorld) MG.initWorld(state);
    var unread = MG.newsUnreadCount(state);
    var filterSelect = '<label class="news-filter-label">Kategori<select id="news-filter-sel">' +
      NEWS_FILTERS.map(function (f) {
        var count = MG.filterNews(state, f[0]).length;
        var un = MG.filterNews(state, f[0]).filter(function (n) { return !n.read; }).length;
        return '<option value="' + f[0] + '"' + (newsFilter === f[0] ? ' selected' : '') + '>' +
          f[1] + ' (' + count + (un && f[0] !== 'semua' && f[0] !== 'belum' ? ' • ' + un + ' baru' : '') + ')</option>';
      }).join('') + '</select></label>';
    var list = MG.filterNews(state, newsFilter);
    var html = '<main class="bp-page bp-news-page">' + bpHead('Musim ' + state.season + ' • ' + MG.nextFixtureLabel(state), 'Garuda Football Daily', unread ? unread + ' belum dibaca' : '') + '<div class="card news-frontpage bp-focus"><div class="flex">' +
      (unread ? '<button class="btn secondary small" data-act="news-read-all" aria-label="Tandai semua berita dibaca">' + ic('check', 16) + ' Tandai Dibaca</button>' : '') + '</div>' +
      '<div class="news-filter-row">' + filterSelect + '</div>' +
      (MG.pendingDigestNews && MG.pendingDigestNews(state).length
        ? '<p class="small muted">' + ic('scroll', 15) + ' ' +
          MG.pendingDigestNews(state).length +
          ' kabar rutin pekan ini masuk ringkasan mingguan setelah pekan selesai. Berita penting tetap langsung.</p>'
        : '') +
      (list.length ? '<div class="news-columns">' + list.map(function (n, i) { return newsHtml(n, false, i === 0); }).join('') + '</div>'
        : emptyState('news', 'Tidak ada berita di filter ini',
            'Berita hasil, transfer, dewan, scout, dan dunia akan masuk ke sini. Coba filter Semua.')) +
      '</div>';
    if (newsFilter === 'dunia' || newsFilter === 'semua') {
      html += bpFold('Dunia Sepak Bola (Simulasi Latar)', '<div class="card">' +
        '<p class="small muted mb">Pemimpin liga lain (simulasi latar).</p>' +
        state.worldLeagues.map(function (l) {
          var country = MG.COUNTRIES.find(function (c) {
            return c.name === l.country;
          });
          var league = country && MG.tier1LeagueOf
            ? MG.tier1LeagueOf(country.id) : null;
          var bg = league && MG.worldLeagueTable
            ? MG.worldLeagueTable(state, league.id) : [];
          var leader = bg.length && club(bg[0].id)
            ? club(bg[0].id).name : l.leader;
          if (!country || !league)
            return '<div class="listrow"><div class="grow"><b>' + esc(l.name) +
              '</b> <span class="small muted">' + esc(l.country) +
              ' • pemimpin: ' + esc(leader) + '</span></div>' +
              '<span class="badge">Koef. ' + l.coefficient + '</span></div>';
          return '<button class="listrow league-preview" ' +
            'data-act="open-league-table" data-country="' + country.id +
            '" data-comp="league:' + esc(league.id) +
            '" aria-label="Lihat klasemen penuh ' + esc(league.name) + '">' +
            MG.flagImg(country.id, 24) +
            '<span class="grow"><b>' + esc(league.name) + '</b>' +
            '<span class="small muted comp-stat-club">' + esc(l.country) +
            ' • pemimpin: ' + esc(leader) + '</span></span>' +
            '<span class="badge">Koef. ' + l.coefficient + '</span>' +
            ic('arrow', 16) + '</button>';
        }).join('') + '</div>');
    }
    return html + '</main>';
  }

  // ---------- V2.1: mode pertandingan, bola mati, live match ----------
  function matchModeHtml() {
    if (MG.ensureMatchSettings) MG.ensureMatchSettings(state);
    var mode = state.matchMode || 'key';
    return '<label>Mode Laga</label><select id="match-mode-sel">' +
      Object.keys(MG.MATCH_MODES).map(function (key) {
        return '<option value="' + key + '"' + (mode === key ? ' selected' : '') +
          '>' + esc(MG.MATCH_MODES[key].label) + '</option>';
      }).join('') + '</select>';
  }

  function setPieceHtml() {
    if (MG.ensureSetPieceTakers) MG.ensureSetPieceTakers(state);
    var takers = state.setPieceTakers || {};
    var pool = state.clubs[state.userClubId].squad
      .filter(function (pl) { return pl.pos !== 'GK'; })
      .sort(function (a, b) { return b.rating - a.rating; });
    function takerSel(id, label, kind) {
      return '<div><label>' + label + '</label><select id="' + id + '">' + pool.map(function (pl) {
        return '<option value="' + esc(pl.id) + '"' + (takers[kind] === pl.id ? ' selected' : '') + '>' +
          esc(pl.name) + ' · ' + pl.pos + ' · skill ' + MG.setPieceSkill(pl, kind) + '</option>';
      }).join('') + '</select></div>';
    }
    return '<div class="card"><h2>' + ic('target', 20) + ' Eksekutor Bola Mati</h2>' +
      '<p class="small muted mb">Skill eksekutor menggeser peluang gol. Default: skill terbaik.</p>' +
      '<div class="grid grid2">' +
      takerSel('sp-penalty', 'Penalti', 'penalty') +
      takerSel('sp-freekick', 'Tendangan Bebas', 'freekick') +
      takerSel('sp-corner', 'Sepak Pojok', 'corner') +
      '</div><button class="btn mt" data-act="save-setpiece">Simpan Eksekutor</button></div>';
  }

  var heatmapSeq = 0;
  function heatmapHtml(heat, title) {
    if (!heat) return '';
    // V2.9.2: peta panas visual sungguhan — gradasi warna halus di atas
    // lapangan (blob SVG diburamkan), TANPA angka per kotak.
    heatmapSeq++;
    var fid = 'heatblur-' + heatmapSeq;
    function heatColor(v) {
      // hijau lapangan -> kuning -> oranye -> merah
      if (v < 35) return 'rgba(250,204,21,' + (v / 35 * 0.55).toFixed(2) + ')';
      if (v < 70) return 'rgba(249,115,22,' + (0.55 + (v - 35) / 35 * 0.3).toFixed(2) + ')';
      return 'rgba(220,38,38,' + (0.85 + (v - 70) / 30 * 0.15).toFixed(2) + ')';
    }
    var blobs = '';
    heat.grid.forEach(function (row, r) {
      row.forEach(function (v, c) {
        if (v < 4) return;
        var cx = (c + 0.5) * 20, cy = (r + 0.5) * 25;
        var rad = 13 + v * 0.16;
        blobs += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad.toFixed(1) +
          '" fill="' + heatColor(v) + '"/>';
      });
    });
    return '<div class="heatmap-wrap"><h3>' + esc(title) + '</h3>' +
      '<div class="heatmap-pitch" role="img" aria-label="' + esc(heat.summary) + '">' +
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><filter id="' + fid + '" x="-40%" y="-40%" width="180%" height="180%">' +
      '<feGaussianBlur stdDeviation="6"/></filter></defs>' +
      '<g filter="url(#' + fid + ')">' + blobs + '</g></svg>' +
      '<div class="pitch-mark pitch-halfway"></div><div class="pitch-mark pitch-center"></div>' +
      '<div class="pitch-box pitch-box-top"></div><div class="pitch-box pitch-box-bottom"></div>' +
      '<span class="heatmap-dir heatmap-dir-top">Gawang lawan</span>' +
      '<span class="heatmap-dir heatmap-dir-bottom">Gawang sendiri</span></div>' +
      '<div class="heatmap-legend"><span>Sedikit</span><span class="heatmap-scale"></span><span>Banyak</span></div>' +
      '<p class="small muted mt">' + esc(heat.summary) + '</p></div>';
  }

  function reportTeamName(report, id) {
    if (report && report.national) return id === report.match.homeId ? report.homeName : report.awayName;
    var c = club(id);
    if (c) return c.name;
    var nt = MG.nationalTeam && String(id || '').indexOf('nat-') === 0 ? MG.nationalTeam(String(id).slice(4)) : null;
    return nt ? nt.name : id;
  }
  function reportTeamShort(report, id) {
    if (report && report.national) return id === report.match.homeId ? report.homeShort : report.awayShort;
    var c = club(id);
    return c ? c.short : String(id || '').replace('nat-', '');
  }
  function reportUserSide(report) {
    var m = report.match;
    if (report.national) return m.homeId === 'nat-IDN' ? 'H' : 'A';
    return m.homeId === state.userClubId ? 'H' : 'A';
  }
  function reportUserSquad(report) {
    if (report.national) return reportUserSide(report) === 'H' ? report.homeSquad : report.awaySquad;
    return state.clubs[state.userClubId].squad;
  }
  function ratingsHtml(res, minuteCutoff, report) {
    if (!MG.matchRatings) return '';
    var homeSquad = (report && report.homeSquad) || (state.clubs[res.homeId] ? state.clubs[res.homeId].squad : []);
    var awaySquad = (report && report.awaySquad) || (state.clubs[res.awayId] ? state.clubs[res.awayId].squad : []);
    var ratings = MG.matchRatings(res, homeSquad, awaySquad, minuteCutoff);
    function sideTable(side, clubId) {
      var rows = ratings.filter(function (r) { return r.side === side; })
        .sort(function (a, b) { return b.rating - a.rating; })
        .map(function (r) {
          return '<tr' + (r.motm ? ' class="me"' : '') + '><td><b>' + esc(r.name) + '</b>' +
            (r.motm ? ' <span class="badge gold">MOTM</span>' : '') +
            '<br><span class="small muted">' + esc(r.slot || r.pos) + (r.starter ? '' : ' · pengganti') + '</span></td>' +
            '<td>' + (r.goals ? r.goals + ' gol' : '') + (r.assists ? (r.goals ? '<br>' : '') + r.assists + ' assist' : '') + '</td>' +
            '<td><span class="badge ' + (r.rating >= 7.5 ? 'green' : r.rating < 6 ? 'red' : 'gold') + '">' + r.rating.toFixed(1) + '</span></td></tr>';
        }).join('');
      return '<div class="tablewrap"><table><tr><th>' + esc(reportTeamName(report, clubId)) + '</th><th></th><th>Rating</th></tr>' + rows + '</table></div>';
    }
    return '<section class="bp-ratings"><h3>Rating Pemain' + (minuteCutoff != null && minuteCutoff < 90 ? ' (sementara, menit ' + minuteCutoff + ')' : '') + '</h3>' +
      '<div class="grid grid2 bp-ratings-grid">' + sideTable('H', res.homeId) + sideTable('A', res.awayId) + '</div></section>';
  }

  function stopLiveTimer() {
    if (live && live.timer) { clearInterval(live.timer); live.timer = null; }
    if (live) live.playing = false;
  }
  function startLiveTimer() {
    stopLiveTimer();
    if (!live || live.finished) return;
    live.playing = true;
    var interval = Math.round(650 / live.speed);
    live.timer = setInterval(function () {
      if (!live || screen !== 'live') { stopLiveTimer(); return; }
      live.minute = Math.min(90, live.minute + 1);
      // V2.5.5: bunyi/getaran saat gol terungkap di timeline live.
      var userSide = reportUserSide(live.report);
      live.timeline.forEach(function (e) {
        if (e.minute === live.minute && e.type === 'goal')
          playCue(e.side === userSide ? 'goal-user' : 'goal-opp');
      });
      if (live.minute >= 90) { live.finished = true; stopLiveTimer(); commitLive(); playCue('fulltime'); }
      var body = document.getElementById('live-body');
      if (body) body.innerHTML = liveBodyHtml();
      else stopLiveTimer();
    }, interval);
  }
  // V3.10 sesi live nyata: matchday diproses di salinan (trial) dari
  // snapshot pra-laga. State utama/pekan TIDAK maju sampai laga selesai
  // (commit). Instruksi mentalitas/substitusi memproses ulang trial
  // dari snapshot yang sama + instruksi, jadi menit yang sudah lewat
  // identik, sisa laga berubah, dan semua konsekuensi (statistik,
  // rating, keuangan, tabel) konsisten dari satu hasil akhir.
  function cloneGameState(x) { return JSON.parse(JSON.stringify(x)); }
  function processLiveTrial(snapshot, kind, instructions) {
    var trial = cloneGameState(snapshot);
    // Mentalitas awal trial tetap mentalitas pra-laga. Instruksi live
    // hanya berlaku setelah menit instruksi di engine; mengubah taktik
    // trial dari awal akan menulis ulang menit yang sudah ditonton.
    var report = kind === 'national'
      ? MG.playNationalFixture(trial, null, { liveInstructions: instructions || [] })
      : MG.playNextMatchday(trial, { liveInstructions: instructions || [] });
    return { trial: trial, report: report };
  }
  function commitLive() {
    if (!live || live.committed || !live.trialState) return false;
    state = live.trialState;
    // Mentalitas terakhir live menjadi taktik berjalan berikutnya,
    // tanpa memengaruhi menit sebelum instruksi pada laga ini.
    if (live.currentMentality) {
      if (live.kind === 'national') {
        var natCommit = MG.ensureNational(state);
        if (natCommit.tactics) natCommit.tactics.mentality = live.currentMentality;
      } else if (state.tactics) {
        state.tactics.mentality = live.currentMentality;
      }
    }
    live.committed = true;
    save();
    return true;
  }
  function applyLiveInstruction(instr) {
    if (!live || live.finished || live.committed) return false;
    var wasPlaying = live.playing;
    stopLiveTimer();
    var nextInstructions = (live.instructions || []).concat([instr]);
    var processed = processLiveTrial(live.snapshot, live.kind, nextInstructions);
    if (!processed.report) {
      if (wasPlaying && screen === 'live') startLiveTimer();
      return false;
    }
    live.instructions = nextInstructions;
    live.trialState = processed.trial;
    live.report = processed.report;
    live.timeline = MG.buildLiveTimeline(processed.report.res, live.mode);
    if (instr.type === 'mentality') live.currentMentality = instr.mentality;
    var body = document.getElementById('live-body');
    if (body) body.innerHTML = liveBodyHtml();
    if (wasPlaying && screen === 'live') startLiveTimer();
    return true;
  }
  function livePending() { return !!(live && !live.committed); }
  function liveReturnBannerHtml() {
    if (!livePending() || screen === 'live') return '';
    var m = live.report.match;
    return '<div class="card attention live-return-banner" role="status">' +
      '<div class="flex"><div class="grow"><b>Live match belum selesai</b>' +
      '<div class="small muted">' + esc(reportTeamName(live.report, m.homeId)) +
      ' vs ' + esc(reportTeamName(live.report, m.awayId)) + ' • menit ' +
      live.minute + '’ • pekan belum maju sampai laga selesai.</div></div>' +
      '<button class="btn primary" data-act="live-return">Balik Nonton Live</button>' +
      '</div></div>';
  }
  function startLive(report, mode, session) {
    stopLiveTimer();
    liveTab = 'komentar'; // V3.12 laga baru selalu buka Komentar dulu
    session = session || {};
    live = {
      report: report, mode: mode, minute: 0, playing: false,
      speed: state.liveSpeed || 1, timer: null, finished: false,
      timeline: MG.buildLiveTimeline(report.res, mode),
      kind: session.kind || 'club',
      snapshot: session.snapshot || cloneGameState(state),
      trialState: session.trialState || null,
      instructions: session.instructions || [],
      committed: !!session.committed,
      currentMentality: session.currentMentality ||
        (session.kind === 'national'
          ? ((MG.ensureNational(state).tactics || {}).mentality || 'seimbang')
          : (state.tactics.mentality || 'seimbang'))
    };
    screen = 'live'; modal = null; render();
    // Hormati prefers-reduced-motion: mulai dalam keadaan pause.
    if (!reducedMotion) startLiveTimer();
    var body = document.getElementById('live-body');
    if (body) body.innerHTML = liveBodyHtml();
  }
  // Rekomendasi substitusi live: Terima = pergantian NYATA di menit
  // berikutnya laga ini (lewat instruksi live), bukan istirahat laga
  // berikutnya seperti jalur lama.
  function subRecommendationHtml(report, minute, stats) {
    if (!live || live.finished || minute < 40) return '';
    if (live.subRecDone) return '';
    var res = report.res, m = report.match;
    var userSide = reportUserSide(report);
    var upcoming = (res.subs || []).filter(function (sb) {
      return sb.side === userSide && sb.minute > minute;
    })[0];
    var squad = reportUserSquad(report) || [];
    var outP = null, inP = null, reason = '';
    if (upcoming) {
      outP = squad.find(function (x) { return x.id === upcoming.outId; });
      inP = squad.find(function (x) { return x.id === upcoming.inId; });
      reason = upcoming.reason || 'rotasi menjaga stamina';
      live.subRec = { outId: upcoming.outId, outName: upcoming.outName,
        inId: upcoming.inId, inName: upcoming.inName, minute: upcoming.minute };
    } else {
      var startIds = (res.startXi && res.startXi[userSide]) || [];
      var tired = squad.filter(function (x) {
        return startIds.indexOf(x.id) >= 0 && x.pos !== 'GK';
      }).sort(function (a, b) {
        return (a.fitness == null ? 90 : a.fitness) -
          (b.fitness == null ? 90 : b.fitness);
      })[0];
      if (!tired || (tired.fitness == null ? 90 : tired.fitness) >= 72) return '';
      outP = tired;
      reason = 'kondisi menurun (bugar ' +
        Math.round(tired.fitness) + '%), risiko cedera naik';
      live.subRec = { outId: tired.id, outName: tired.name,
        inId: null, inName: null, minute: null };
    }
    var gf = userSide === 'H' ? stats.homeGoals : stats.awayGoals;
    var ga = userSide === 'H' ? stats.awayGoals : stats.homeGoals;
    var scoreNote = gf < ga ? 'Tim sedang tertinggal — tenaga segar untuk mengejar.'
      : gf > ga ? 'Tim unggul — jaga keunggulan, lindungi pemain lelah.'
      : 'Skor imbang — pemain segar bisa jadi pembeda.';
    return '<div class="card mt sub-rec"><h3>' + ic('transfer', 18) +
      ' Rekomendasi Asisten: Pergantian Pemain</h3>' +
      '<p class="small"><b>' + esc(live.subRec.outName) + '</b>' +
      (live.subRec.inName ? ' diganti <b>' + esc(live.subRec.inName) + '</b>' +
        (live.subRec.minute ? ' sekitar menit ' + live.subRec.minute : '') : '') +
      ' — ' + esc(reason) + '. ' + scoreNote + '</p>' +
      '<p class="small muted">Terima = pergantian dilakukan sekarang untuk sisa laga ini.</p>' +
      '<div class="flex mt"><button class="btn" data-act="live-sub-accept">Terima, Ganti Sekarang</button>' +
      '<button class="btn secondary" data-act="live-sub-ignore">Abaikan</button></div></div>';
  }
  function liveBodyHtml() {
    var report = live.report, res = report.res, m = report.match;
    var minute = live.minute;
    var stats = MG.liveStatsAt(res, minute);
    var series = MG.momentumSeries(res);
    var bucket = Math.min(17, Math.floor(Math.max(minute - 1, 0) / 5));
    var momentum = minute === 0 ? 0 : series[bucket];
    var shown = live.timeline.filter(function (e) { return e.minute <= minute; }).slice().reverse();
    var userSide = reportUserSide(report);
    var heat = live.finished && MG.teamHeatmap
      ? MG.teamHeatmap(res, userSide, reportUserSquad(report)) : null;
    function statRow(label, h, a) {
      return '<tr><td><b>' + h + '</b></td><td class="muted" style="text-align:center">' + label + '</td><td style="text-align:right"><b>' + a + '</b></td></tr>';
    }
    return '<section class="bp-live-hero"><p class="small muted bp-live-meta">' + esc(report.label) + ' • ' +
      esc(MG.MATCH_MODES[live.mode].label) + ' • ' + (report.national ? 'FIFA Matchday' : fmtDate(report.date)) + '</p>' +
      (res.env ? '<p class="small muted bp-live-meta">' + ic('cloud', 16) + ' ' +
        esc(res.env.weather.label) + ' ' + res.env.weather.temp + '°C • Lapangan ' +
        res.env.pitch.quality + '/100 (' + esc(res.env.pitch.label) + ')</p>' : '') +
      '<div class="flex bp-score-row">' + badge(m.homeId, 48) + '<div class="grow"><div class="scorebig">' +
      stats.homeGoals + ' - ' + stats.awayGoals + '</div>' +
      '<p style="text-align:center"><b>' + esc(reportTeamName(report, m.homeId)) + '</b> vs <b>' + esc(reportTeamName(report, m.awayId)) + '</b><br>' +
      '<span class="liveclock" aria-live="polite">' + (live.finished ? 'Selesai' : 'Menit ' + minute + '’') + '</span>' +
      (live.finished && res.penalties ? '<br><span class="small muted">Adu penalti ' + res.penalties + '</span>' : '') +
      '</p></div>' + badge(m.awayId, 48) + '</div></section>' +
      '<div class="live-controls bp-live-controls" role="group" aria-label="Kontrol live match">' +
      (live.finished
        ? '<button class="btn primary" data-act="live-report">Lihat Laporan</button>' +
          '<button class="btn secondary" data-act="live-done">Beranda</button>'
        : '<button class="btn primary" data-act="live-toggle" aria-pressed="' + live.playing + '">' +
            (live.playing ? 'Pause' : 'Play') + '</button>' +
          '<span class="segmented" role="group" aria-label="Kecepatan">' +
          [1, 2, 4].map(function (sp) {
            return '<button class="segmented-btn' + (live.speed === sp ? ' active' : '') +
              '" data-act="live-speed" data-id="' + sp + '" aria-pressed="' +
              (live.speed === sp) + '">' + sp + 'x</button>';
          }).join('') + '</span>' +
          '<button class="btn secondary" data-act="live-skip">Lewati</button>') +
      (function () {
        var s = MG.ensureFeedbackSettings ? MG.ensureFeedbackSettings(state) : { sound: true };
        return '<button class="btn small secondary" data-act="toggle-sound" aria-pressed="' + s.sound +
          '">Suara: ' + (s.sound ? 'Nyala' : 'Mute') + '</button>';
      })() +
      '</div>' +
      (reducedMotion && !live.finished && minute === 0
        ? '<p class="small muted mt">Mode gerak dikurangi aktif: tayangan dimulai dalam keadaan pause. Tekan Play untuk menjalankan.</p>' : '') +
      subRecommendationHtml(report, minute, stats) +
      (!live.finished
        ? '<div class="card mt"><h3>Penyesuaian Taktik</h3>' +
          '<label>Mentalitas — berlaku untuk sisa laga ini mulai menit berikutnya</label>' +
          '<div class="flex"><select id="live-mentality">' +
          [['bertahan', 'Bertahan'], ['seimbang', 'Seimbang'], ['menyerang', 'Menyerang']].map(function (o) {
            return '<option value="' + o[0] + '"' + ((live.currentMentality || state.tactics.mentality) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
          }).join('') + '</select>' +
          '<button class="btn secondary" style="width:auto" data-act="live-mentality">Terapkan</button></div></div>'
        : '') +
      // V3.12: komentar di atas statistik. Urutan hero, kontrol,
      // mentalitas + rekomendasi sub, lalu tab Komentar (default) /
      // Statistik (momentum + statistik live) / Rating (rating +
      // heatmap). liveTab variabel modul: awet melewati rerender
      // per menit. Komentar terbaru di atas (shown sudah reverse).
      '<div class="chiprow tab-row bp-tabs bp-live-tabs" role="tablist" aria-label="Tab live match">' +
      [['komentar', 'Komentar'], ['statistik', 'Statistik'], ['rating', 'Rating']]
        .map(function (t) {
          return '<button class="chip tab-chip' + (liveTab === t[0] ? ' active' : '') +
            '" data-act="live-tab" data-id="' + t[0] + '" role="tab" aria-selected="' +
            (liveTab === t[0]) + '">' + t[1] + '</button>';
        }).join('') + '</div>' +
      (liveTab !== 'statistik' && liveTab !== 'rating'
        ? '<section class="bp-live-feed"><h3>Komentar Pertandingan</h3><div class="live-feed" aria-live="polite">' +
      (shown.length ? shown.map(function (e) {
        return '<div class="event ' + e.type + '"><span class="min">' + e.minute + '’</span><span>' + esc(e.text) + '</span></div>';
      }).join('') : '<p class="muted small">Menunggu kick-off…</p>') + '</div></section>'
        : liveTab === 'statistik'
          ? '<div class="bp-live-grid"><section class="bp-live-panel"><h3>Momentum</h3><div class="momentum-live" role="img" aria-label="Momentum ' + momentum + ' (positif tuan rumah, negatif tim tamu)">' +
      '<span class="momentum-center"></span><i class="' + (momentum >= 0 ? 'home' : 'away') + '" style="width:' + Math.abs(momentum) / 2 + '%"></i></div>' +
      '<div class="flex small muted"><span>' + esc(reportTeamShort(report, m.homeId)) + '</span><span class="grow" style="text-align:center">' +
      (momentum > 18 ? 'Tuan rumah menekan' : momentum < -18 ? 'Tim tamu menekan' : 'Seimbang') +
      '</span><span>' + esc(reportTeamShort(report, m.awayId)) + '</span></div></section>' +
      '<section class="bp-live-panel bp-live-stats"><h3>Statistik Live</h3><div class="tablewrap"><table>' +
      statRow('Penguasaan bola', stats.possH + '%', (100 - stats.possH) + '%') +
      statRow('Tembakan', stats.shotsH, stats.shotsA) +
      statRow('Tepat sasaran', stats.onH, stats.onA) +
      statRow('xG', stats.xgH.toFixed(2), stats.xgA.toFixed(2)) +
      statRow('Pelanggaran', stats.foulsH, stats.foulsA) +
      statRow('Kartu kuning / merah', stats.yellowH + ' / ' + stats.redH, stats.yellowA + ' / ' + stats.redA) +
      '</table></div></section></div>'
          : ((minute >= 15 || live.finished)
              ? ratingsHtml(res, minute, report) +
                (heat ? heatmapHtml(heat, 'Heatmap Tim Anda') : '')
              : '<p class="small muted mt">Rating pemain tersedia mulai menit 15.</p>'));

  }
  function viewLive() {
    if (!live) return viewBeranda();
    return '<main class="bp-page bp-live"><div class="card card-wide bp-live-card"><h2>' + ic('play', 20) + ' Live Match</h2><div id="live-body">' + liveBodyHtml() + '</div></div></main>';
  }

  // ---------- Laporan laga ----------
  function showReport(report) {
    if (!report) { toast('Matchday selesai. Tim Anda tidak bermain di babak ini.'); return; }
    var res = report.res, m = report.match;
    var events = res.events.slice().sort(function (a, b) { return a.minute - b.minute; });
    var html = '<div class="bp-report"><section class="bp-live-hero bp-report-hero"><p class="small muted bp-live-meta">' + esc(report.label) + ' • ' + (report.national ? 'FIFA Matchday' : fmtDate(report.date)) + '</p>' +
      '<div class="flex bp-score-row">' + badge(m.homeId, 48) + '<div class="grow"><div class="scorebig">' + res.homeGoals + ' - ' + res.awayGoals + '</div>' +
      '<p style="text-align:center"><b>' + esc(reportTeamName(report, m.homeId)) + '</b> vs <b>' + esc(reportTeamName(report, m.awayId)) + '</b>' +
      (res.penalties ? '<br><span class="small muted">Adu penalti ' + res.penalties + '</span>' : '') + '</p></div>' + badge(m.awayId, 48) + '</div></section>' +
      '<div class="mt bp-report-kpi">' + kpi([
        ['xG', res.stats.xgH.toFixed(1) + ' - ' + res.stats.xgA.toFixed(1)],
        ['Tembakan', res.stats.shotsH + ' - ' + res.stats.shotsA, 'Tepat sasaran ' + res.stats.onH + ' - ' + res.stats.onA],
        ['Penguasaan Bola', res.stats.possH + '% - ' + (100 - res.stats.possH) + '%'],
        ['Pergantian', res.subs.filter(function (s) { return s.clubId === (report.national ? 'nat-IDN' : state.userClubId); }).length + ' pemain', 'Maks 5 dalam 3 jendela'],
        ['Pelanggaran', (res.stats.foulsH || 0) + ' - ' + (res.stats.foulsA || 0)],
        ['Kartu', res.cards.filter(function (cd) { return !cd.red; }).length + ' kuning', res.cards.filter(function (cd) { return cd.red; }).length + ' merah']
      ]) + '</div>' +
      '<h3>Momentum (per 5 menit)</h3><div class="momentum">' +
      Array.from({ length: 18 }, function (_, i) {
        var upto = events.filter(function (e) { return e.minute <= (i + 1) * 5; });
        var goals = upto.filter(function (e) { return e.type === 'goal'; }).length;
        var chances = upto.filter(function (e) { return e.type === 'chance'; }).length;
        var h = Math.min(56, 10 + goals * 14 + chances * 6 + Math.abs(Math.sin(i * 2.1 + res.homeGoals)) * 14);
        return '<i class="' + (goals ? 'hot' : '') + '" style="height:' + h + 'px"></i>';
      }).join('') + '</div>' +
      '<p class="mt"><b>Kenapa hasilnya begitu?</b><br>' + esc(res.explanation) + '</p>';
    if (res.env) {
      html += '<div class="card mt env-card"><h3>' + ic('cloud', 20) + ' Faktor Lingkungan</h3>' +
        res.env.lines.map(function (line) {
          return '<p class="small muted mt">' + esc(line) + '</p>';
        }).join('') + '</div>';
    }
    if (report.finance) {
      var f = report.finance;
      html += '<p class="small mt">' + ic('ticket',20) + ' ' + MG.fmtNum(f.attendance) + ' penonton (okupansi ' + Math.round(f.occupancy * 100) + '%)' +
        (f.derby ? ' — derby penuh!' : '') +
        (f.weatherLabel ? ' Cuaca ' + esc(f.weatherLabel) + ' memengaruhi okupansi (×' +
          Number(f.weatherMult || 1).toFixed(2) + ').' : '') + '<br>Tiket ' + MG.fmtRp(f.ticketIncome) + ' + merchandise ' + MG.fmtRp(f.merch) +
        ' − operasional ' + MG.fmtRp(f.opsCost) + ' = <b class="' + (f.net >= 0 ? 'good' : 'bad') + '">' + MG.fmtRp(f.net) + '</b></p>';
    }
    if (report.travelCost) html += '<p class="small mt">' + ic('plane',20) + ' Biaya perjalanan tandang: ' + MG.fmtRp(report.travelCost) + '</p>';
    html += '<section class="bp-live-feed bp-report-feed"><h3>Momen Penting</h3>' + (events.length ? events.map(function (e) {
      return '<div class="event ' + e.type + '"><span class="min">' + e.minute + '’</span><span>' + esc(e.text) + '</span></div>';
    }).join('') : '<p class="muted small">Laga berjalan tanpa momen besar.</p>') + '</section>';
    html += ratingsHtml(res, null, report);
    if (MG.teamHeatmap) {
      var userSide = reportUserSide(report);
      html += heatmapHtml(MG.teamHeatmap(res, userSide, reportUserSquad(report)), 'Heatmap Tim Anda');
      var motmHomeSquad = report.homeSquad || state.clubs[res.homeId].squad;
      var motmAwaySquad = report.awaySquad || state.clubs[res.awayId].squad;
      var motm = MG.matchRatings(res, motmHomeSquad, motmAwaySquad)[0];
      if (motm) {
        var motmSquad = motm.clubId === res.homeId ? motmHomeSquad : motmAwaySquad;
        var motmPlayer = motmSquad.find(function (pl) { return pl.id === motm.playerId; });
        if (motmPlayer) html += heatmapHtml(MG.playerHeatmap(motmPlayer, motm.slot, res, motm.side),
          'Heatmap MOTM: ' + motm.name + ' (' + motm.rating.toFixed(1) + ')');
      }
    }
    html += '</div>';
    modal = { kind: 'report', title: 'Laporan Pertandingan', html: html,
      footer: '<button class="btn" data-act="close-modal">Lanjut</button>' };
  }


  // ---------- V2.9.9 tutorial / pencarian global / sim cepat ----------
  function tutorialModal(step) {
    var steps = MG.TUTORIAL_STEPS || [];
    tutorialStep = Math.max(0, Math.min(steps.length - 1, Number(step) || 0));
    var st = steps[tutorialStep];
    if (!st) { modal = null; return; }
    var dots = steps.map(function (x, i) {
      return '<button class="tutorial-dot' + (i === tutorialStep ? ' active' : '') +
        '" data-act="tutorial-step" data-id="' + i + '" aria-label="Langkah ' +
        (i + 1) + ': ' + esc(x.title) + '">' + (i + 1) + '</button>';
    }).join('');
    modal = { kind: 'tutorial', title: 'Tutorial 1 Menit',
      html: '<div class="tutorial-card"><div class="tutorial-ico">' +
        ic(st.icon, 34) + '</div><h2>' + esc(st.title) + '</h2>' +
        '<p>' + esc(st.body) + '</p>' +
        '<div class="tutorial-dots" aria-label="Kemajuan tutorial">' + dots +
        '</div><p class="small muted">Langkah ' + (tutorialStep + 1) +
        ' dari ' + steps.length + ' • bisa dilewati dan dibuka lagi dari ' +
        'menu Lainnya.</p></div>',
      footer: '<div class="tutorial-actions">' +
        '<button class="btn secondary" data-act="tutorial-skip">Lewati</button>' +
        (tutorialStep > 0
          ? '<button class="btn secondary" data-act="tutorial-back">Kembali</button>'
          : '') +
        '<button class="btn secondary" data-act="tutorial-go" data-id="' +
          esc(st.screen) + '">' + esc(st.actionLabel) + '</button>' +
        (tutorialStep < steps.length - 1
          ? '<button class="btn" data-act="tutorial-next">Lanjut</button>'
          : '<button class="btn" data-act="tutorial-done">Selesai</button>') +
        '</div>' };
  }
  function globalPlayerRow(x) {
    return compactPlayerRow(x.player, { clubId: x.clubId,
      clubName: x.clubName, preview: !!x.catalog,
      external: !x.isOwn,
      extraLine: x.catalog ? 'Sumber: katalog dunia' : null });
  }
  function globalSearchModal() {
    var res = globalResults;
    var html = '<p class="small muted">Satu kotak untuk pemain, klub, ' +
      'negara, dan kompetisi. Pemain bintang katalog dunia (mis. Messi, ' +
      'Ronaldo) dicari juga setelah data liga dimuat.</p>' +
      '<div class="global-search-row"><input id="global-q" class="grow" ' +
      'placeholder="Cari Messi, Persib, Spanyol, UCL..." value="' +
      esc(globalQ) + '" aria-label="Pencarian global">' +
      '<button class="btn" data-act="global-search-run">' + ic('search', 18) +
      ' Cari</button></div>';
    if (!res) {
      html += '<div class="global-examples">' +
        ['Messi', 'Cristiano Ronaldo', 'Persib', 'Spanyol', 'UCL', 'Piala FA']
          .map(function (q) {
            return '<button class="btn secondary small" data-act="global-example" ' +
              'data-id="' + esc(q) + '">' + esc(q) + '</button>';
          }).join('') + '</div>';
    } else if (!res.total) {
      html += emptyState('search', 'Tidak ditemukan',
        'Tidak ada hasil untuk "' + res.query + '". Coba nama pemain, ' +
        'klub, negara, atau kompetisi lain.');
    } else {
      if (res.players.length) html += '<h3 class="global-group">Pemain</h3>' +
        res.players.map(globalPlayerRow).join('');
      if (res.clubs.length) html += '<h3 class="global-group">Klub</h3>' +
        res.clubs.map(function (x) {
          return '<button class="global-row global-row-btn" data-act="global-club" ' +
            'data-id="' + esc(x.clubId) + '">' + badge(x.clubId, 38) +
            '<span class="grow"><b>' + esc(x.name) + '</b>' +
            '<span class="small muted global-sub">' + esc(x.city) +
            (x.city ? ' • ' : '') + esc(x.leagueName) + ' • ' +
            esc(x.countryName) + ' • kekuatan ' + x.strength +
            (x.isOwn ? ' • klub Anda' : '') + '</span></span>' +
            ic('arrow', 16) + '</button>';
        }).join('');
      if (res.countries.length) html += '<h3 class="global-group">Negara</h3>' +
        res.countries.map(function (x) {
          return '<button class="global-row global-row-btn" data-act="global-country" ' +
            'data-id="' + esc(x.countryId) + '">' + MG.flagImg(x.countryId, 38) +
            '<span class="grow"><b>' + esc(x.name) + '</b>' +
            '<span class="small muted global-sub">' + esc(x.region) + ' • ' +
            x.leagueCount + ' liga • ' + x.clubCount + ' klub</span></span>' +
            ic('arrow', 16) + '</button>';
        }).join('');
      if (res.competitions.length) html += '<h3 class="global-group">Kompetisi</h3>' +
        res.competitions.map(function (x) {
          return '<button class="global-row global-row-btn" data-act="global-comp" ' +
            'data-id="' + esc(x.view) + '" data-country="' +
            esc(x.countryId || '') + '" data-comp="' + esc(x.compKey || '') + '">' +
            '<span class="club-badge procedural">' + ic('trophy', 20) + '</span>' +
            '<span class="grow"><b>' + esc(x.name) + '</b>' +
            '<span class="small muted global-sub">' + esc(x.countryName) +
            ' • ' + esc(x.kind) + '</span></span>' + ic('arrow', 16) +
            '</button>';
        }).join('');
    }
    modal = { kind: 'search', title: 'Pencarian Global', html: html };
  }
  function runGlobalSearch(q) {
    globalQ = String(q || '').trim();
    globalResults = MG.globalSearch(state, globalQ, 6);
    globalSearchModal();
    render();
    if (globalQ.length >= 3 && MG.loadSquadData) {
      MG.loadSquadData(MG.LEAGUES.map(function (l) { return l.id; }),
        function () {
          if (!modal || modal.title !== 'Pencarian Global') return;
          globalResults = MG.globalSearch(state, globalQ, 6);
          globalSearchModal(); render();
          var gq2 = document.getElementById('global-q');
          if (gq2 && document.activeElement !== gq2) {
            gq2.focus();
            try { gq2.setSelectionRange(globalQ.length, globalQ.length); } catch (e) {}
          }
        });
    }
  }
  function fastSimChoiceModal(weeks, blocker) {
    modal = { kind: 'dialog', title: 'Ada Tawaran Transfer',
      html: '<p class="small">' + esc(blocker.label) +
        '. Sim ' + weeks + ' pekan tidak harus berhenti karenanya.</p>' +
        '<p class="small muted">Tangani sekarang, atau abaikan sementara ' +
        'dan lanjut sim — tawaran tetap menunggu di Cari Pemain tab Negosiasi.</p>' +
        '<div class="flex mt"><button class="btn" data-act="fast-sim-go" ' +
        'data-id="caripemain:utama">Tangani Tawaran</button>' +
        '<button class="btn secondary" data-act="fast-sim-ignore" data-id="' +
        weeks + '">Abaikan &amp; Lanjut Sim ' + weeks + ' Pekan</button></div>',
      footer: '<button class="btn secondary" data-act="close-modal">Batal</button>' };
  }
  function fastSimModal(sum) {
    fastSimSummary = sum;
    var html = '<p class="small muted">Simulasi ' + sum.played + ' dari ' +
      sum.requested + ' pekan selesai.</p>';
    html += '<h3>Hasil Laga Anda</h3>' + (sum.results.length
      ? sum.results.map(function (r) {
          return r.bye
            ? '<div class="listrow"><div class="grow"><b>' + esc(r.label) +
              '</b><div class="small muted">Klub Anda tidak bermain.</div></div></div>'
            : '<div class="listrow">' + badge(r.homeId, 30) +
              '<div class="grow"><b>' + esc(r.homeName) + ' ' + r.homeGoals +
              '-' + r.awayGoals + ' ' + esc(r.awayName) + '</b>' +
              '<div class="small muted">' + esc(r.label) +
              (r.penalties ? ' • penalti ' + esc(r.penalties) : '') +
              '</div></div>' + badge(r.awayId, 30) + '</div>';
        }).join('')
      : '<p class="small muted">Belum ada pekan yang disimulasikan.</p>');
    html += '<h3>Keuangan</h3><div class="listrow"><div class="grow">' +
      'Saldo sekarang <b>' + MG.fmtRp(sum.balanceAfter) + '</b>' +
      '<div class="small muted">Perubahan selama sim: ' +
      (sum.balanceDelta >= 0 ? '+' : '') + MG.fmtRp(sum.balanceDelta) +
      '</div></div></div>';
    if (sum.injuries.length) html += '<h3>Cedera Baru</h3>' +
      sum.injuries.map(function (x) {
        return '<div class="listrow"><div class="grow"><b>' + esc(x.name) +
          '</b> (' + esc(x.pos) + ')<div class="small muted">Cedera ±' +
          x.weeks + ' pekan</div></div></div>';
      }).join('');
    if (sum.digestItems) html += '<p class="small muted mt">' + ic('scroll', 15) +
      ' ' + sum.digestItems + ' kabar rutin diringkas dalam ringkasan mingguan di menu Berita.</p>';
    if (sum.news.length) html += '<h3>Berita Penting (' + sum.newsCount +
      ' berita baru)</h3>' + sum.news.map(function (n) {
        return '<div class="listrow"><div class="grow"><b>' + esc(n.title) +
          '</b><div class="small muted">' + esc(n.body) + '</div></div></div>';
      }).join('');
    if (sum.stopped) {
      var stoppedTransfer = sum.stopped.type === 'negotiation' ||
        sum.stopped.type === 'offer';
      var remaining = Math.max(0, sum.requested - sum.played);
      html += '<div class="card attention mt"><h3>' +
        ic('alert', 18) + ' Sim Berhenti: Keputusan Penting</h3><p class="small">' +
        esc(sum.stopped.label) + (stoppedTransfer && remaining
          ? '. Tangani sekarang, atau abaikan sementara dan lanjut sim ' +
            remaining + ' pekan sisanya — tawaran tetap menunggu.'
          : '. Selesaikan dulu, lalu sim bisa dilanjutkan.') + '</p>' +
        '<div class="flex mt"><button class="btn" data-act="fast-sim-go" data-id="' +
        esc(sum.stopped.screen || 'beranda') + '">Tangani Sekarang</button>' +
        (stoppedTransfer && remaining
          ? '<button class="btn secondary" data-act="fast-sim-ignore" data-id="' +
            remaining + '">Abaikan &amp; Lanjut Sim ' + remaining + ' Pekan</button>'
          : '') + '</div></div>';
    } else if (sum.pendingTransfer && sum.pendingTransfer.length) html +=
      '<div class="card attention mt"><p class="small">' +
      esc(sum.pendingTransfer[0].label) +
      ' — masih menunggu keputusan Anda.</p>' +
      '<button class="btn mt" data-act="fast-sim-go" data-id="caripemain:utama">' +
      'Tangani Tawaran</button></div>';
    else if (sum.blockers && sum.blockers.length) html +=
      '<p class="small muted mt">Perhatian: ' + esc(sum.blockers[0].label) + '.</p>';
    modal = { kind: 'report', title: 'Ringkasan Sim Cepat', html: html,
      footer: '<button class="btn" data-act="close-modal">Lanjut</button>' };
  }

  // ---------- Render & aksi ----------
  function render() {
    if (!state) { renderStart(); return; }
    // V2.9.10: tautan lama ke Penghargaan mendarat di Karier.
    if (screen === 'penghargaan') screen = 'karier';
    // V3.13: screen lama Transfer/Scouting/Marketplace (save/tautan
    // lama) mendarat di Cari Pemain tab yang sesuai.
    screen = resolveScreen(screen);
    var views = {
      beranda: viewBeranda, skuat: viewSkuat, akademi: viewAkademi, taktik: viewTaktik, staff: viewStaff,
      caripemain: viewCariPemain,
      keuangan: viewKeuangan, kompetisi: viewKompetisi, penghargaan: viewKarier,
      jadwal: viewJadwal, fasilitas: viewFasilitas, berita: viewBerita, timnas: viewTimnas, karier: viewKarier, keupribadi: viewKeuPribadi, tokoaset: viewTokoAset, saham: viewSaham, dewan: viewDewan, editor: viewEditor, pengaturan: viewPengaturan, live: viewLive
    };
    renderShell((views[screen] || viewBeranda)());
  }

  function coachCardPngBlob() {
    return new Promise(function (resolve, reject) {
      var d = MG.coachCardData(state);
      var canvas = document.createElement('canvas');
      canvas.width = 1200; canvas.height = 760;
      var ctx = canvas.getContext('2d');
      var grad = ctx.createLinearGradient(0, 0, 1200, 760);
      grad.addColorStop(0, d.clubColor); grad.addColorStop(1, d.clubColor2);
      ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 760);
      ctx.fillStyle = 'rgba(0,0,0,.38)'; ctx.fillRect(0, 0, 1200, 760);
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 6;
      ctx.strokeRect(28, 28, 1144, 704);
      ctx.fillStyle = '#fff'; ctx.font = '800 38px system-ui,sans-serif';
      ctx.fillText('KARTU PELATIH', 64, 92);
      ctx.textAlign = 'right'; ctx.fillText('MANAJER GARUDA', 1136, 92);
      ctx.textAlign = 'left';
      function wrap(text, x, y, maxWidth, lineHeight, maxLines) {
        var words = String(text || '').split(/\s+/), line = '', lines = 0;
        words.forEach(function (word) {
          var test = line ? line + ' ' + word : word;
          if (ctx.measureText(test).width > maxWidth && line) {
            if (lines < maxLines) ctx.fillText(line, x, y + lines * lineHeight);
            lines++; line = word;
          } else line = test;
        });
        if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lineHeight);
        return y + Math.min(lines + 1, maxLines) * lineHeight;
      }
      function finish() {
        ctx.fillStyle = '#fde68a'; ctx.font = '800 26px system-ui,sans-serif';
        ctx.fillText('NO. ID PELATIH', 430, 178);
        ctx.fillStyle = '#fff'; ctx.font = '800 44px ui-monospace,monospace';
        ctx.fillText(d.idNumber, 430, 228);
        ctx.font = '900 58px system-ui,sans-serif';
        wrap(d.name, 430, 300, 680, 64, 1);
        ctx.font = '700 34px system-ui,sans-serif';
        ctx.fillText(d.age + ' tahun • ' + d.nationalityName +
          ' (' + d.nationalityCode + ')', 430, 360);
        ctx.fillText(d.clubName, 430, 415);
        ctx.font = '800 34px system-ui,sans-serif';
        ctx.fillText(d.license.label + '  •  Rating ' + d.rating +
          '  •  Pamor ' + d.fame, 430, 475);
        ctx.font = '600 30px system-ui,sans-serif';
        ctx.fillText('Kontrak s.d. ' + d.contract.untilSeason + '  •  ' +
          MG.fmtRp(d.contract.salary) + '/bulan', 430, 530);
        ctx.fillText('Trofi ' + d.trophies + '  •  Menang ' + d.winPct +
          '%  •  ' + d.matches + ' laga', 64, 620);
        ctx.font = '600 27px system-ui,sans-serif';
        wrap('Achievement: ' + (d.achievements.join(' • ') ||
          'Belum ada trofi tercatat'), 64, 650, 700, 34, 2);
        ctx.font = 'italic 700 40px Georgia,serif';
        ctx.fillText(d.name, 820, 668);
        ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(820, 684); ctx.lineTo(1136, 684); ctx.stroke();
        ctx.font = '600 22px system-ui,sans-serif';
        ctx.fillText('Tanda tangan pelatih', 820, 714);
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob); else reject(new Error('PNG gagal dibuat'));
        }, 'image/png');
      }
      var svg = MG.avatarSVG(state.managerIdentity, 320);
      var url = URL.createObjectURL(new Blob([svg],
        { type:'image/svg+xml;charset=utf-8' }));
      var img = new Image();
      img.onload = function () {
        ctx.fillStyle = 'rgba(255,255,255,.92)';
        ctx.beginPath(); ctx.roundRect(64, 150, 320, 320, 36); ctx.fill();
        ctx.drawImage(img, 64, 150, 320, 320);
        URL.revokeObjectURL(url); finish();
      };
      img.onerror = function () { URL.revokeObjectURL(url); finish(); };
      img.src = url;
    });
  }
  function saveCoachCardBlob(blob) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'kartu-pelatih-manajer-garuda.png';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function downloadCoachCard() {
    coachCardPngBlob().then(function (blob) {
      saveCoachCardBlob(blob);
      toast('Kartu pelatih PNG diunduh.');
    }).catch(function () { toast('Kartu PNG gagal dibuat.', true); });
  }
  function shareCoachCard() {
    coachCardPngBlob().then(function (blob) {
      var file = new File([blob], 'kartu-pelatih-manajer-garuda.png',
        { type:'image/png' });
      if (navigator.share && navigator.canShare &&
          navigator.canShare({ files:[file] })) {
        return navigator.share({ title:'Kartu Pelatih Manajer Garuda',
          text:state.manager + ' • ' + club(state.userClubId).name,
          files:[file] });
      }
      saveCoachCardBlob(blob);
      toast('Share file tidak didukung browser ini; PNG diunduh sebagai fallback.');
    }).catch(function (err) {
      if (err && err.name === 'AbortError') return;
      downloadCoachCard();
    });
  }
  function startCareerNow() {
    var seedNum = draft.seed
      ? String(draft.seed).split('').reduce(function (h, ch) { return (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0; }, 2166136261)
      : undefined;
    state = MG.newCareer({ manager: String(draft.manager).trim(), difficulty: draft.difficulty,
      gameMode: draft.gameMode, clubId: draft.clubId, seed: seedNum,
      language: draft.language, identity: draft.identity });
    if (MG.ensureLanguage) MG.ensureLanguage(state);
    screen = 'beranda'; save();
    if (!state.cutsceneQueue.length && MG.tutorialShouldShow(state))
      tutorialModal(0);
    render();
    toast('Karier ' + MG.GAME_MODES[draft.gameMode].label + ' dimulai di ' + club(state.userClubId).name + '. Semangat, bos!');
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    function readDraftInputs() {
      var m = document.getElementById('in-manager');
      if (m) draft.manager = m.value;
      var d = document.getElementById('in-diff');
      if (d) draft.difficulty = d.value;
      var sd = document.getElementById('in-seed');
      if (sd) draft.seed = sd.value;
      var sl = document.getElementById('in-slot');
      if (sl) draft.slot = Number(sl.value || draft.slot);
    }
    // V3.10: selama live belum commit, pindah menu boleh (banner
    // Balik Nonton Live), tapi aksi yang mengubah state ditahan agar
    // tidak tertimpa commit hasil laga. Pekan belum maju.
    var LIVE_READONLY = ['nav','nav-more','nav-keuangan-sponsor','live-return',
      'close-modal','close-modal-bg','global-search-open','global-search-run',
      'global-example','global-club','global-comp','tutorial-open',
      'tutorial-step','tutorial-next','tutorial-back','tutorial-done',
      'tutorial-skip','news-filter','news-open','news-action','player',
      'browse-club','browse-country','browse-home','browse-search',
      'browse-player-search','club-search','open-league-table','bracket-tab',
      'jadwal-filter','jadwal-nav','attention-toggle','skuat-expiring',
      'skuat-reset','academy-tab','staff-tab','staff-toggle','keuangan-tab',
      'transfer-tab','national-tab','national-filter','scheme-edit',
      'pitch-slot','editor-coll','editor-edit','editor-cancel','editor-search',
      'market-more','market-page','market-reset','market-search','scout-more',
      'scout-page','scout-reset','scout-search','staff-market-role',
      'staff-market-search','export','coach-card-download','coach-card-share',
      'identity-edit','press-open','toggle-sound','toggle-vibration',
      'live-toggle','live-speed','live-skip','live-mentality','live-tab',
      'live-sub-accept','live-sub-ignore','live-report','live-done'];
    if (state && livePending() && screen !== 'live' &&
        LIVE_READONLY.indexOf(act) < 0) {
      toast('Live match belum selesai — pekan belum maju. Balik nonton dan selesaikan laga dulu, bos.', true);
      render();
      return;
    }
    if (act === 'splash-start') {
      splashDone = true; draft.step = 1;
      var emptySlot = firstEmptySlot();
      if (emptySlot) draft.slot = emptySlot;
      render();
      // Cache slot bisa belum termuat saat splash pertama: segarkan lalu
      // koreksi default ke slot kosong sebelum user lanjut.
      refreshSlotsCache().then(function () {
        var freshEmpty = firstEmptySlot();
        if (!state && draft.step === 1 && freshEmpty &&
            !slotInfo(draft.slot).empty) {
          draft.slot = freshEmpty; render();
        }
      });
    }
    else if (act === 'splash-back') { splashDone = false; render(); }
    else if (act === 'set-language') {
      draft.language = id === 'en' ? 'en' : 'id';
      if (MG.setLanguage) MG.setLanguage(draft.language, state);
      if (state) save();
      render();
      toast(draft.language === 'en' ? 'Language set to English.' : 'Bahasa diatur ke Bahasa Indonesia.');
    }
    else if (act === 'identity-preset' || act === 'identity-avatar' ||
        act === 'identity-license') {
      var parts = String(id || '').split(':');
      var targetIdentity = parts[0] === 'state' && state
        ? MG.ensureManagerIdentity(state) : draft.identity;
      if (act === 'identity-preset') {
        var preset = MG.AVATAR_PRESETS.find(function (p) {
          return p.id === parts[1];
        });
        if (preset) targetIdentity.avatar = MG.normalizeAvatar(preset);
      } else if (act === 'identity-avatar') {
        targetIdentity.avatar = MG.normalizeAvatar(targetIdentity.avatar);
        targetIdentity.avatar[parts[1]] = parts.slice(2).join(':');
        targetIdentity.avatar.preset = 'custom';
      } else if (parts[0] === 'draft') {
        targetIdentity.licenseTier = MG.clampStartLicense(draft.gameMode,
          MG.licenseTier(parts[1]).id);
      }
      if (parts[0] === 'state' && state) save();
      if (modal && modal.title === 'Ubah Avatar' && state) {
        modal.html = identityEditorHtml(MG.ensureManagerIdentity(state),
          'state') +
          '<button class="btn primary mt" data-act="close-modal">Selesai</button>';
      }
      render();
    }
    else if (act === 'identity-edit') {
      modal = { kind:'dialog', title:'Ubah Avatar', html:identityEditorHtml(
        MG.ensureManagerIdentity(state), 'state') +
        '<button class="btn primary mt" data-act="close-modal">Selesai</button>' };
      render();
    }
    else if (act === 'cutscene-sign') {
      if (state && state.cutsceneQueue && state.cutsceneQueue[0])
        signingKey = state.cutsceneQueue[0].key;
      render();
    }
    else if (act === 'cutscene-next' || act === 'cutscene-skip') {
      signingKey = null;
      if (state && state.cutsceneQueue) state.cutsceneQueue.shift();
      if (state && !state.cutsceneQueue.length &&
          MG.tutorialShouldShow(state)) tutorialModal(0);
      save(); render();
    }
    else if (act === 'story-drama') {
      var dramaRes = MG.resolveStoryDrama(state, id);
      if (dramaRes.ok) save();
      render(); toast(dramaRes.msg, !dramaRes.ok);
    }
    else if (act === 'license-course') {
      var elig = MG.licenseEligible(state);
      if (!elig.next) { toast(elig.reason, true); return; }
      moneyConfirm('Kursus Lisensi', '<p>Ikut kursus ' +
        esc(elig.next.label) + ' selama ' + elig.next.courseWeeks +
        ' pekan dengan biaya <b>' + MG.fmtRp(MG.licenseCourseCost(state)) +
        '</b> dari kas klub?</p><p class="small muted">' +
        esc(elig.reason) + '</p>', function () {
          var res = MG.enrollLicenseCourse(state);
          if (res.ok) save();
          modal = null; render(); toast(res.msg, !res.ok);
        });
    }
    else if (act === 'board-contract-accept') {
      var offerRes = MG.renewManagerContract(state);
      if (offerRes.ok) save();
      render(); toast(offerRes.msg, !offerRes.ok);
    }
    else if (act === 'board-contract-reject') {
      var rejRes = MG.rejectBoardContractOffer(state);
      if (rejRes.ok) save();
      render(); toast(rejRes.msg, !rejRes.ok);
    }
    else if (act === 'share-buy') {
      var pctEl = document.getElementById('share-pct-' + id);
      var shareOpts = { clubId:id,
        sharePct:Number(pctEl ? pctEl.value : 5) };
      var sharePrice = MG.assetPrice(state, 'saham', shareOpts);
      moneyConfirm('Beli Saham ' + MG.shareTicker(id),
        '<p>Beli ' + shareOpts.sharePct + '% saham <b>' +
        esc(club(id) ? club(id).name : id) + '</b> seharga <b>' +
        MG.fmtRp(sharePrice) + '</b> dari saldo pribadi?</p>',
        function () {
          var res = MG.buyPersonalAsset(state, 'saham', shareOpts);
          if (res.ok) save();
          modal = null; render(); toast(res.msg, !res.ok);
        });
    }
    else if (act === 'coach-card-download') { downloadCoachCard(); }
    else if (act === 'coach-card-share') { shareCoachCard(); }
    else if (act === 'asset-buy') {
      var assetItem = MG.assetCatalogItem(id);
      if (!assetItem) return;
      var buyOpts = {};
      if (id === 'saham') {
        buyOpts.clubId = (document.getElementById('asset-share-club') || {}).value || state.userClubId;
        buyOpts.sharePct = Number((document.getElementById('asset-share-pct') || {}).value || 5);
      } else if (id === 'klub') {
        buyOpts.name = (document.getElementById('asset-club-name') || {}).value || 'Garuda Muda FC';
        buyOpts.color = (document.getElementById('asset-club-color') || {}).value || '#14532d';
      }
      var assetPrice = MG.assetPrice(state, id, buyOpts);
      moneyConfirm('Beli ' + assetItem.label,
        '<p>Beli <b>' + esc(assetItem.label) + '</b> seharga <b>' +
        MG.fmtRp(assetPrice) + '</b> dari saldo pribadi?</p>' +
        '<p class="small muted">Saldo pribadi sekarang ' +
        MG.fmtRp(MG.ensurePersonalFinance(state).balance) +
        '. Kas klub tidak disentuh.</p>', function () {
          var res = MG.buyPersonalAsset(state, id, buyOpts);
          if (res.ok) save();
          modal = null; render(); toast(res.msg, !res.ok);
        });
    }
    else if (act === 'asset-sell') {
      var ownedAsset = MG.ensurePersonalFinance(state).assets
        .find(function (x) { return x.id === id; });
      if (!ownedAsset) return;
      moneyConfirm('Jual Aset',
        '<p>Jual <b>' + esc(ownedAsset.name) + '</b> senilai <b>' +
        MG.fmtRp(Math.round(ownedAsset.value * 0.97)) +
        '</b> ke saldo pribadi? Biaya transaksi 3%.</p>', function () {
          var res = MG.sellPersonalAsset(state, id);
          if (res.ok) save();
          modal = null; render(); toast(res.msg, !res.ok);
        });
    }
    else if (act === 'pick-mode') { readDraftInputs(); draft.gameMode = id;
      draft.identity.licenseTier = MG.clampStartLicense(id,
        id === 'story' ? 'grassroots'
          : draft.identity.licenseTier === 'grassroots' && id === 'normal'
            ? 'b' : draft.identity.licenseTier);
      render(); }
    else if (act === 'draft-next') {
      readDraftInputs();
      if (draft.step === 1 && !String(draft.manager || '').trim()) { toast('Isi nama manajer dulu, bos.', true); return; }
      if (draft.step === 2 && draft.gameMode === 'story' &&
          !MG.catalogCountryForNationality(draft.identity.nationalityCode)) {
        toast('Story perlu kewarganegaraan negara katalog agar bisa mulai melatih di negara itu.', true);
        return;
      }
      if (draft.step === 2 && draft.gameMode === 'story') {
        draft.countryId = MG.catalogCountryForNationality(
          draft.identity.nationalityCode);
        draft.leagueId = draftPickEligibleLeague(draft.countryId);
        draft.clubId = draftPickEligibleClub(draft.leagueId);
      }
      if (draft.step === 5) {
        var gate = MG.canManageClub({ gameMode:draft.gameMode,
          managerIdentity:draft.identity }, club(draft.clubId));
        if (!gate.ok) { toast(gate.reason, true); return; }
      }
      draft.step = Math.min(6, draft.step + 1); render();
    }
    else if (act === 'draft-back') { draft.step = Math.max(1, draft.step - 1); render(); }
    else if (act === 'pick-country') {
      draft.countryId = id;
      draft.leagueId = draftPickEligibleLeague(id);
      draft.clubId = draftPickEligibleClub(draft.leagueId);
      draft.step = 4; render();
    }
    else if (act === 'pick-league') {
      draft.leagueId = id;
      draft.clubId = draftPickEligibleClub(id);
      draft.clubQ = '';
      draft.step = 5; render();
    }
    else if (act === 'club-search') {
      draft.clubQ = ((document.getElementById('in-clubq') || {}).value || '').trim();
      render();
    }
    else if (act === 'pick-club') { draft.clubId = id; render(); }
    else if (act === 'start-career') {
      if (!String(draft.manager || '').trim()) { draft.step = 1; render(); toast('Isi nama manajer dulu, bos.', true); return; }
      if (!club(draft.clubId)) { toast('Pilih klub dulu, bos.', true); return; }
      var targetSlot = slotInfo(draft.slot);
      if (!targetSlot.empty && !confirmT('Slot ' + draft.slot +
          ' sudah terisi (' + slotSummaryText(draft.slot) +
          '). Timpa save lama dengan karier baru ini?')) return;
      activeSlot = draft.slot;
      var startClub = club(draft.clubId);
      toast('Memuat data pemain asli ' + startClub.name + '...');
      MG.loadSquadData(MG.squadLeagueIdsForClub(startClub), function () { startCareerNow(); });
      return;
    } else if (act === 'continue') {
      activeSlot = Number(id || activeSlot);
      loadAsync(activeSlot).then(function (loaded) {
        if (!loaded) { toast('Save slot ' + activeSlot + ' tidak bisa dimuat.', true); return; }
        state = loaded; if (MG.ensureLanguage) MG.ensureLanguage(state); screen = 'beranda'; modal = null;
        setSaveStatus('Tersimpan');
        if (MG.tutorialShouldShow(state)) tutorialModal(0);
        render();
      });
    }
    else if (act === 'delete-save') {
      var delSlot = Number(id || activeSlot);
      if (confirmT('Hapus save slot ' + delSlot + '?')) {
        if (pendingSave && pendingSave.slot === delSlot) pendingSave = null;
        var done = function () {
          if (state && delSlot === activeSlot) state = null;
          refreshSlotsCache().then(render);
        };
        if (saveStore) saveStore.remove(delSlot).then(done, done); else done();
      }
    }
    else if (act === 'switch-slot') {
      activeSlot = Number(id); save(); render();
      toast('Karier sekarang tersimpan di slot ' + activeSlot + '.');
    }
    else if (act === 'new-game') {
      if (confirmT('Kembali ke menu utama? Karier tetap tersimpan di slot ' + activeSlot + '.')) {
        stopLiveTimer(); live = null; save(); state = null; modal = null; splashDone = false; render();
      }
    }
    else if (act === 'scout-assign') {
      var sr = MG.assignScoutScope(state, {
        scope: (document.getElementById('scout-scope') || {}).value || scoutScope,
        target: (document.getElementById('scout-target') || {}).value,
        pos: (document.getElementById('scout-pos') || {}).value || 'semua',
        ageMax: (document.getElementById('scout-age') || {}).value || null,
        minPotential: (document.getElementById('scout-pot') || {}).value || null,
        contract: (document.getElementById('scout-contract') || {}).value || 'any'
      });
      if (sr.ok) save();
      render(); toast(sr.msg, !sr.ok);
    }
    else if (act === 'tutorial-open') {
      tutorialModal(MG.ensureTutorial(state, false).step || 0); render();
    }
    else if (act === 'tutorial-step') { tutorialModal(Number(id)); render(); }
    else if (act === 'tutorial-next') { tutorialModal(tutorialStep + 1); render(); }
    else if (act === 'tutorial-back') { tutorialModal(tutorialStep - 1); render(); }
    else if (act === 'tutorial-skip') {
      MG.completeTutorial(state, true); save(); modal = null; render();
      toast('Tutorial dilewati. Bisa dibuka lagi dari menu Lainnya.');
    }
    else if (act === 'tutorial-done') {
      MG.completeTutorial(state, false); save(); modal = null; render();
      toast('Tutorial selesai. Semangat, bos!');
    }
    else if (act === 'tutorial-go') {
      MG.ensureTutorial(state, false).step = tutorialStep;
      save(); modal = null; screen = resolveScreen(id); render();
    }
    else if (act === 'global-search-open') {
      globalResults = null; globalSearchModal(); render();
      var gq = document.getElementById('global-q');
      if (gq) gq.focus();
    }
    else if (act === 'global-search-run') {
      runGlobalSearch((document.getElementById('global-q') || {}).value || '');
    }
    else if (act === 'global-example') { runGlobalSearch(id); }
    else if (act === 'global-player') {
      var gClubId = el.getAttribute('data-club');
      if (gClubId === state.userClubId) {
        var ownP = state.clubs[state.userClubId].squad.find(function (x) {
          return x.id === id;
        });
        if (ownP) { playerModal(ownP); render(); }
      } else {
        var gResolved = MG.resolveBrowsePlayer(state, gClubId, id,
          el.getAttribute('data-name'));
        if (!gResolved) { render(); toast('Pemain tidak ditemukan.', true); }
        else { save(); buyModal(gResolved.clubId, gResolved.player.id); render(); }
      }
    }
    else if (act === 'global-club') {
      var gc = club(id);
      modal = null;
      if (id === state.userClubId) { screen = 'skuat'; render(); }
      else {
        screen = 'caripemain'; transferTab = 'jelajah';
        browseCountryId = gc ? gc.country : null; browseClubId = id;
        browsePlayerQ = '';
        if (gc && !state.clubs[id] && MG.loadSquadData)
          MG.loadSquadData([gc.leagueId], function () { render(); });
        else render();
      }
    }
    else if (act === 'global-country') {
      modal = null; screen = 'caripemain'; transferTab = 'jelajah';
      browseCountryId = id; browseClubId = null; browseQ = ''; render();
    }
    else if (act === 'global-comp') {
      modal = null; screen = 'kompetisi'; kompetisiView = id;
      if (id === 'jelajah') {
        jelajahCountry = el.getAttribute('data-country') || state.countryId;
        jelajahComp = el.getAttribute('data-comp') || null;
        jelajahGroup = null;
      }
      render();
    }
    else if (act === 'open-league-table') {
      modal = null; screen = 'kompetisi'; kompetisiView = 'jelajah';
      jelajahCountry = el.getAttribute('data-country') || state.countryId;
      jelajahComp = el.getAttribute('data-comp') || null;
      jelajahGroup = null;
      render();
    }
    else if (act === 'fast-sim') {
      if (state.sacked || state.seasonOver) {
        toast(state.seasonOver ? 'Musim selesai, mulai musim berikutnya dulu.'
          : 'Karier berakhir.', true);
        return;
      }
      var simWeeks = Number(id) || 1;
      var transferBlocker = MG.fastSimBlockers(state).find(function (b) {
        return b.type === 'negotiation' || b.type === 'offer';
      });
      if (simWeeks > 1 && transferBlocker) {
        fastSimChoiceModal(simWeeks, transferBlocker); render(); return;
      }
      var sum = MG.fastSim(state, simWeeks);
      save(); screen = 'beranda'; fastSimModal(sum); render();
      if (sum.stopped) toast('Sim berhenti: ' + sum.stopped.label, true);
    }
    else if (act === 'fast-sim-ignore') {
      if (state.sacked || state.seasonOver) { modal = null; render(); return; }
      var ignoreSum = MG.fastSim(state, Number(id) || 1,
        { ignoreTransferOffers: true });
      save(); screen = 'beranda'; fastSimModal(ignoreSum); render();
      toast('Sim lanjut ' + ignoreSum.played +
        ' pekan; tawaran transfer tetap menunggu.');
    }
    else if (act === 'fast-sim-go') {
      modal = null; screen = resolveScreen(id || 'beranda'); render();
    }
    else if (act === 'nav-more') { modal = { kind: 'drawer', title: 'Menu Lainnya', html: moreSheetHtml() }; render(); }
    else if (act === 'val-step' || act === 'val-preset') {
      var vInput = document.getElementById(id);
      var vMeta = valMeta[id];
      if (vInput && vMeta) {
        var cur = Number(vInput.value) || 0;
        var next;
        if (act === 'val-preset') next = Number(el.getAttribute('data-val')) || 0;
        else if (vMeta.format === 'rp') {
          var pct = Number(el.getAttribute('data-step')) || 0;
          next = cur > 0 ? cur * (1 + pct / 100)
            : (pct > 0 ? vMeta.base * pct / 100 : 0);
        } else next = cur + (Number(el.getAttribute('data-step')) || 0);
        next = Math.round(next / vMeta.round) * vMeta.round;
        next = Math.max(vMeta.min, Math.min(vMeta.max, next));
        vInput.value = next;
        var disp = document.getElementById('valdisp-' + id);
        if (disp) disp.textContent = valFmt(next, vMeta.format);
        Array.prototype.forEach.call(
          document.querySelectorAll('[data-act="val-preset"][data-id="' + id + '"]'),
          function (b) { b.classList.toggle('active', Number(b.getAttribute('data-val')) === next); });
      }
    }
    else if (act === 'news-filter') { newsFilter = id; render(); }
    else if (act === 'news-read-all') { MG.markAllNewsRead(state); save(); render(); }
    else if (act === 'news-open') {
      var item = (state.news || []).find(function (n) { return n.id === id; });
      if (item) { MG.markNewsRead(state, id); save(); newsDetailModal(item); }
      render();
    }
    else if (act === 'news-action') { modal = null; screen = resolveScreen(id); render(); }
    else if (act === 'editor-coll') { editorColl = id; editorId = null; render(); }
    else if (act === 'editor-edit') { editorId = id; render(); }
    else if (act === 'editor-cancel') { editorId = null; render(); }
    else if (act === 'editor-search') {
      editorQ = ((document.getElementById('editor-q') || {}).value || '').trim(); render();
    }
    else if (act === 'editor-delete') {
      if (!confirmT('Hapus data ini dari save?')) return;
      var dr = MG.crud.remove(state, editorColl, id);
      editorId = null;
      if (dr.ok) save();
      render(); toast(dr.ok ? (dr.note || 'Data dihapus (Delete).') : dr.errors.join('; '), !dr.ok);
    }
    else if (act === 'editor-save') {
      var data = {};
      EDITOR_FIELDS[editorColl].forEach(function (f) {
        var el = document.getElementById('ed-' + f[0]);
        data[f[0]] = f[2] === 'number' ? Number(el ? el.value : 0) : String(el ? el.value : '').trim();
      });
      var result;
      if (editorId) {
        result = MG.crud.update(state, editorColl, editorId, data);
        if (result.ok) editorId = null;
      } else {
        if (editorColl === 'players') data.clubId = (document.getElementById('ed-clubId') || {}).value || null;
        result = MG.crud.create(state, editorColl, data);
      }
      if (result.ok) save();
      render();
      toast(result.ok ? 'Data tersimpan.' : 'Validasi gagal: ' + result.errors.join('; '), !result.ok);
    } else if (act === 'accept-job') {
      if (!confirmT('Terima tawaran ini dan pindah klub sekarang? Kalender musim dibangun ulang di klub tujuan.')) return;
      var offerClub = club(id) || (state.jobOffers || []).map(function (o) { return club(o.clubId); })[0];
      var doAccept = function () {
        var jr = MG.acceptJobOffer(state, id);
        if (jr.ok) { screen = 'beranda'; save(); }
        render(); toast(jr.msg, !jr.ok);
      };
      if (offerClub && MG.loadSquadData) MG.loadSquadData(MG.squadLeagueIdsForClub(offerClub), doAccept);
      else doAccept();
    }
    else if (act === 'decline-job') {
      var dr2 = MG.declineJobOffer(state, id);
      save(); render(); toast(dr2.msg);
    }
    else if (act === 'sandbox-funds') {
      var amt = Number((document.getElementById('sandbox-amount') || {}).value || 0);
      var fr = MG.sandboxAddFunds(state, amt);
      if (fr.ok) save();
      render(); toast(fr.msg, !fr.ok);
    } else if (act === 'press-open') { pressModal(); render(); }
    else if (act === 'press-answer') {
      var parts = String(id || '').split(':');
      var pa = MG.answerPress(state, Number(parts[0]), parts[1]);
      if (pa.ok) save();
      if (pa.finished) modal = null; else if (pa.ok) pressModal();
      render(); toast(pa.msg, !pa.ok);
    }
    else if (act === 'press-skip') {
      var ps = MG.skipPress(state);
      if (ps.ok) save();
      modal = null; render(); toast(ps.msg, !ps.ok);
    }
    else if (act === 'travel-plan') {
      var envNow = MG.nextMatchEnvironment ? MG.nextMatchEnvironment(state) : null;
      if (envNow) {
        var tp = MG.setTravelPlan(state, envNow.key, id);
        if (tp.ok) save();
        render(); toast(tp.msg, !tp.ok);
      }
    }
    else if (act === 'pitch-maintain') {
      moneyConfirm('Rawat Lapangan',
        '<p>Biaya <b>' + MG.fmtRp(MG.pitchMaintenanceCost(state)) + '</b>.</p>',
        function () {
          var pm = MG.maintainPitch(state);
          if (pm.ok) save();
          render(); toast(pm.msg, !pm.ok);
        });
    }
    else if (act === 'nav') {
      // Pindah menu saat live: sesi dipertahankan (pause), banner
      // Balik Nonton Live muncul, pekan belum maju.
      if (livePending()) live.wasPlaying = live.playing;
      stopLiveTimer();
      if (live && live.committed) live = null;
      screen = resolveScreen(id); modal = null; render();
    }
    else if (act === 'live-return') {
      if (!live) { screen = 'beranda'; render(); return; }
      screen = 'live'; modal = null; render();
      if (!live.finished && live.wasPlaying && !reducedMotion) startLiveTimer();
      var lbr = document.getElementById('live-body');
      if (lbr) lbr.innerHTML = liveBodyHtml();
    }
    else if (act === 'close-modal') { modal = null; render(); }
    else if (act === 'close-modal-bg') { if (ev.target === el) { modal = null; render(); } }
    else if (act === 'match-mode') {
      state.matchMode = MG.MATCH_MODES[id] ? id : 'key';
      save(); render();
      toast('Mode pertandingan: ' + MG.MATCH_MODES[state.matchMode].label + '.');
    }
    else if (act === 'live-tab') {
      // V3.12: tab Komentar/Statistik/Rating; pilihan awet di
      // variabel modul liveTab melewati rerender per menit.
      if (['komentar', 'statistik', 'rating'].indexOf(id) >= 0)
        liveTab = id;
      var lbTab = document.getElementById('live-body');
      if (lbTab) lbTab.innerHTML = liveBodyHtml();
    }
    else if (act === 'live-toggle') {
      if (!live || live.finished) return;
      if (live.playing) { stopLiveTimer(); } else { startLiveTimer(); }
      var lb = document.getElementById('live-body');
      if (lb) lb.innerHTML = liveBodyHtml();
    }
    else if (act === 'live-speed') {
      if (!live) return;
      live.speed = [1, 2, 4].indexOf(Number(id)) >= 0 ? Number(id) : 1;
      state.liveSpeed = live.speed; if (live.trialState) live.trialState.liveSpeed = live.speed; save();
      if (live.playing) startLiveTimer();
      var lb2 = document.getElementById('live-body');
      if (lb2) lb2.innerHTML = liveBodyHtml();
    }
    else if (act === 'live-skip') {
      if (!live) return;
      stopLiveTimer(); live.minute = 90; live.finished = true; commitLive(); playCue('fulltime');
      var lb3 = document.getElementById('live-body');
      if (lb3) lb3.innerHTML = liveBodyHtml();
    }
    else if (act === 'scheme-edit') { schemeEdit = id; render(); }
    else if (act === 'pitch-slot') {
      if (swipeJustHappened()) return;
      pitchSlotModal(Number(id)); render();
    }
    else if (act === 'pitch-pick') {
      var pp = String(id).split(':');
      var pickRes = MG.setLineupPlayer(state, pp[0], pp.slice(1).join(':'), schemeEdit);
      if (pickRes.ok) { save(); modal = null; }
      render(); toast(pickRes.msg, !pickRes.ok);
    }
    else if (act === 'pitch-cycle') {
      var pc = String(id).split(':');
      var cycRes = MG.cycleLineupPlayer(state, pc[0], Number(pc[1]), schemeEdit);
      if (cycRes.ok) save();
      if (modal) pitchSlotModal(Number(pc[0]));
      render(); toast(cycRes.msg, !cycRes.ok);
    }
    else if (act === 'live-sub-accept') {
      if (live && live.subRec && !live.finished) {
        var subSide = reportUserSide(live.report);
        var subOk = applyLiveInstruction({ minute: live.minute,
          type: 'sub', side: subSide, outId: live.subRec.outId,
          inId: live.subRec.inId || null });
        live.subRecDone = true;
        var lbSub = document.getElementById('live-body');
        if (lbSub) lbSub.innerHTML = liveBodyHtml();
        toast(subOk ? 'Pergantian dilakukan untuk sisa laga ini, bos.'
          : 'Pergantian gagal diproses.', !subOk);
      }
    }
    else if (act === 'live-sub-ignore') {
      if (live) {
        live.subRecDone = true;
        var lbSub2 = document.getElementById('live-body');
        if (lbSub2) lbSub2.innerHTML = liveBodyHtml();
      }
    }
    else if (act === 'live-mentality') {
      var ment = (document.getElementById('live-mentality') || {}).value;
      if (live && !live.finished &&
          ['bertahan', 'seimbang', 'menyerang'].indexOf(ment) >= 0) {
        if (ment === live.currentMentality) {
          toast('Mentalitas sudah ' + ment + ', bos.');
        } else {
          var mentOk = applyLiveInstruction({ minute: live.minute,
            type: 'mentality', side: reportUserSide(live.report),
            mentality: ment });
          toast(mentOk ? 'Mentalitas ' + ment +
            ' diterapkan untuk sisa laga ini, bos.'
            : 'Mentalitas gagal diterapkan.', !mentOk);
        }
      }
    }
    else if (act === 'live-report') {
      var rep = live && live.report;
      stopLiveTimer(); commitLive(); live = null; screen = 'beranda';
      render(); if (rep) { showReport(rep); render(); }
    }
    else if (act === 'live-done') {
      stopLiveTimer(); commitLive(); live = null; screen = 'beranda'; render();
    }
    else if (act === 'save-setpiece') {
      var results = ['penalty', 'freekick', 'corner'].map(function (kind) {
        var el = document.getElementById('sp-' + kind);
        return MG.setSetPieceTaker(state, kind, el ? el.value : null);
      });
      var failed = results.find(function (r) { return !r.ok; });
      if (!failed) save();
      render();
      toast(failed ? failed.msg : 'Eksekutor bola mati disimpan, bos.', !!failed);
    }
    else if (act === 'play') {
      if (state.seasonOver) { screen = 'beranda'; render(); return; }
      if (screen === 'live' || livePending()) return;
      if (MG.ensureMatchSettings) MG.ensureMatchSettings(state);
      var mode = state.matchMode || 'key';
      if (mode !== 'instant') {
        // Proses di trial dari snapshot; pekan baru maju saat commit
        // di akhir tayangan live.
        var snapshot = cloneGameState(state);
        var processed = processLiveTrial(snapshot, 'club', []);
        if (processed.report) {
          startLive(processed.report, mode, { kind: 'club',
            snapshot: snapshot, trialState: processed.trial,
            instructions: [] });
        } else {
          state = processed.trial; save(); render();
          showReport(processed.report); render();
        }
      } else {
        var report = MG.playNextMatchday(state);
        save(); render(); showReport(report); render();
      }
    } else if (act === 'next-season' || act === 'next-season-job') {
      var nsClub = club(state.userClubId);
      var doNext = function () { MG.nextSeason(state, act === 'next-season-job'); screen = 'beranda'; save(); render(); toast('Musim ' + state.season + ' dimulai!'); };
      if (nsClub && MG.loadSquadData) { MG.loadSquadData(MG.squadLeagueIdsForClub(nsClub), doNext); return; }
      doNext(); return;
    } else if (act === 'player') {
      var foundP = MG.findOwnPlayer ? MG.findOwnPlayer(state, id) : null;
      var p = foundP ? foundP.player
        : state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (p) { playerModal(p); render(); }
    } else if (act === 'extend') {
      var extP = findContractPlayer(id);
      if (extP) { openContractModal(extP, false); render(); }
    } else if (act === 'ext-years') {
      if (extDraft) { extDraft.years = Math.max(1, Math.min(5, Number(id) || 2));
        renderContractModal(); render(); }
    } else if (act === 'ext-wage') {
      if (extDraft) { extDraft.wageOffer = Number(id) || extDraft.wageOffer;
        renderContractModal(); render(); }
    } else if (act === 'ext-wage-step') {
      if (extDraft) {
        var stepUnit = extDraft.wageOffer < 5000000 ? 500000 : 1000000;
        var stepped = Math.max(stepUnit, Math.round(
          extDraft.wageOffer * (1 + (Number(id) || 0) / 100) / stepUnit) * stepUnit);
        if (stepped === extDraft.wageOffer)
          stepped = Math.max(stepUnit,
            extDraft.wageOffer + Math.sign(Number(id) || 1) * stepUnit);
        extDraft.wageOffer = stepped;
        renderContractModal(); render();
      }
    } else if (act === 'ext-submit') {
      submitContractNegotiation(false);
    } else if (act === 'ext-accept-counter') {
      submitContractNegotiation(true);
    } else if (act === 'train-focus' || act === 'train-intensity') {
      var tParts = String(id).split(':');
      var tPlayer = findContractPlayer(tParts[0]);
      if (tPlayer) {
        if (!trainDraft || trainDraft.id !== tPlayer.id) {
          var tCur = MG.ensurePlayerTraining
            ? MG.ensurePlayerTraining(tPlayer) : {};
          trainDraft = { id: tPlayer.id, focus: tCur.focus || 'seimbang',
            intensity: tCur.intensity || 'normal' };
        }
        if (act === 'train-focus') trainDraft.focus = tParts[1];
        else trainDraft.intensity = tParts[1];
        playerModal(tPlayer); render();
      }
    } else if (act === 'ext-player') {
      var extClubId = el.getAttribute('data-club');
      var extKey = extClubId + '|' + (id || '') + '|' +
        (el.getAttribute('data-name') || '');
      var entry = extPlayerCache[extKey];
      if (extClubId === state.userClubId) {
        var ownExt = findContractPlayer(id);
        if (ownExt) { playerModal(ownExt); render(); }
      } else if (entry) {
        // Segarkan objek pemain bila klub sudah aktif di save.
        var fresh = null;
        if (MG.resolveBrowsePlayer) {
          try {
            var resolvedExt = MG.resolveBrowsePlayer(state, extClubId, id,
              el.getAttribute('data-name'));
            if (resolvedExt && resolvedExt.player) fresh = resolvedExt;
          } catch (e) { fresh = null; }
        }
        if (fresh) {
          entry = { player: fresh.player, clubId: fresh.clubId,
            clubName: entry.clubName, shownRating: entry.shownRating,
            pot: entry.pot, preview: false };
          save();
        }
        externalPlayerModal(entry); render();
      } else {
        toast('Detail pemain tidak ditemukan.', true);
      }
    } else if (act === 'reset-basis') {
      if (['rating', 'minutes', 'morale', 'stamina', 'youth', 'mixed']
          .indexOf(id) >= 0) { resetBasis = id; render(); }
    } else if (act === 'national-tab') {
      nationalTab = id; render();
    } else if (act === 'national-accept') {
      var na = MG.acceptNationalJob(state, id || undefined);
      if (na.ok) save();
      render(); toast(na.msg, !na.ok);
    } else if (act === 'national-decline') {
      var nd = MG.declineNationalJob(state, id || undefined);
      save(); render(); toast(nd.msg, !nd.ok);
    } else if (act === 'national-resign') {
      if (confirmT('Mundur dari kursi pelatih Timnas ' + MG.nationalTeamName(state) + '? Pekerjaan klub tetap aman.')) {
        var nr = MG.resignNational(state);
        if (nr.ok) save();
        render(); toast(nr.msg, !nr.ok);
      }
    } else if (act === 'national-autopick') {
      MG.autoPickNationalSquad(state);
      save(); render(); toast('Skuad ' + MG.nationalTeamName(state) + ' terbaik dipilih otomatis, bos. Silakan utak-atik.');
    } else if (act === 'national-toggle') {
      var nt2 = MG.toggleNationalCallup(state, id);
      if (nt2.ok) save();
      render(); toast(nt2.msg, !nt2.ok);
    } else if (act === 'national-filter') {
      nationalPos = (document.getElementById('nat-pos') || {}).value || '';
      nationalQ = (document.getElementById('nat-q') || {}).value || '';
      render();
    } else if (act === 'national-tactics') {
      var natT = MG.ensureNational(state);
      natT.tactics.formation = (document.getElementById('nat-formation') || {}).value || natT.tactics.formation;
      natT.tactics.mentality = (document.getElementById('nat-mentality') || {}).value || natT.tactics.mentality;
      save(); render(); toast('Taktik ' + MG.nationalTeamName(state) + ' disimpan: ' + natT.tactics.formation + ', ' + natT.tactics.mentality + '.');
    } else if (act === 'national-play') {
      if (screen === 'live' || livePending()) return;
      var natMode = state.matchMode || 'key';
      if (natMode !== 'instant') {
        var natSnapshot = cloneGameState(state);
        var natProcessed = processLiveTrial(natSnapshot, 'national', []);
        if (!natProcessed.report) {
          toast('Tidak ada laga timnas tersisa musim ini.', true); return;
        }
        startLive(natProcessed.report, natMode, { kind: 'national',
          snapshot: natSnapshot, trialState: natProcessed.trial,
          instructions: [] });
      } else {
        var natReport = MG.playNationalFixture(state);
        if (!natReport) { toast('Tidak ada laga timnas tersisa musim ini.', true); return; }
        save(); render(); showReport(natReport); render();
      }
    } else if (act === 'confirm-money') {
      var pm = pendingMoney; pendingMoney = null; modal = null;
      if (pm) pm();
    } else if (act === 'skuat-reset') {
      skuatQ=''; skuatFilter='semua'; skuatSort='posisi'; render();
    } else if (act === 'attention-toggle') {
      attentionOpen = !attentionOpen; render();
    } else if (act === 'skuat-expiring') {
      skuatExpiringOpen = !skuatExpiringOpen; render();
    } else if (act === 'squad-number') {
      var numP = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (numP) { squadNumberModal(numP); render(); }
    } else if (act === 'squad-number-save') {
      var numEl = document.getElementById('squad-number');
      var numRes = MG.setSquadNumber ? MG.setSquadNumber(state, id, numEl ? numEl.value : null)
        : { ok: false, msg: 'Nomor punggung tidak bisa diubah.' };
      if (numRes.ok) { save(); modal = null; }
      render(); toast(numRes.msg, !numRes.ok);
    } else if (act === 'nav-keuangan-sponsor') {
      keuanganTab = 'sponsor'; screen = 'keuangan'; modal = null; render();
    } else if (act === 'staff-toggle') {
      staffOpen[id] = !staffOpen[id]; render();
    } else if (act === 'keuangan-tab') {
      keuanganTab = id; render();
    } else if (act === 'kompetisi-tab') {
      kompetisiTab = id; render();
    } else if (act === 'jadwal-nav') {
      var curIdx = jadwalIdx == null ? state.matchdayIndex : jadwalIdx;
      jadwalIdx = Math.max(0, Math.min(state.fixtures.length - 1,
        curIdx + Number(id || 0)));
      render();
    } else if (act === 'jadwal-filter') {
      jadwalFilter = id; render();
    } else if (act === 'bracket-tab') {
      var btParts = String(id).split('|');
      bracketTab[btParts[0]] = btParts.slice(1).join('|');
      render();
    } else if (act === 'jelajah-group') {
      jelajahGroup = id; render();
    } else if (act === 'academy-tab') {
      academyTab = id; render();
    } else if (act === 'academy-promote') {
      var pr = MG.promoteAcademyPlayer(state, id);
      if (pr.ok) { save(); modal = null; screen = 'skuat'; }
      render(); toast(pr.msg, !pr.ok);
    } else if (act === 'academy-demote') {
      var dm = MG.demoteToAcademy(state, id);
      if (dm.ok) { save(); modal = null; screen = 'akademi'; academyTab = dm.player.academyLevel; }
      render(); toast(dm.msg, !dm.ok);
    } else if (act === 'academy-loan') {
      var lo = MG.loanOutAcademyPlayer(state, id);
      if (lo.ok) { save(); if (lo.player) playerModal(lo.player); }
      render(); toast(lo.msg, !lo.ok);
    } else if (act === 'academy-extend') {
      var acExtP = findContractPlayer(id);
      if (acExtP) { openContractModal(acExtP, true); render(); }
    } else if (act === 'academy-release') {
      var relFound = MG.findOwnPlayer ? MG.findOwnPlayer(state, id) : null;
      if (relFound && confirmT('Lepas ' + relFound.player.name + ' dari akademi? Ia jadi bebas transfer.')) {
        var rel = MG.releaseAcademyPlayer(state, id);
        if (rel.ok) { save(); modal = null; }
        render(); toast(rel.msg, !rel.ok);
      }
    } else if (act === 'save-player-training') {
      var tr = MG.setPlayerTraining(state, id,
        trainDraft && trainDraft.id === id ? trainDraft.focus
          : (document.getElementById('train-focus') || {}).value,
        trainDraft && trainDraft.id === id ? trainDraft.intensity
          : (document.getElementById('train-intensity') || {}).value);
      if (tr.ok) { save(); if (tr.player) playerModal(tr.player); }
      render(); toast(tr.msg, !tr.ok);
    } else if (act === 'save-mentor') {
      var mentorId = (document.getElementById('mentor-sel') || {}).value || null;
      var mr = MG.setMentor(state, id, mentorId || null);
      if (mr.ok) { save(); if (mr.player) playerModal(mr.player); }
      render(); toast(mr.msg, !mr.ok);
    } else if (act === 'transfer-request-decide') {
      var decParts = String(id).split(':');
      var dec = MG.decideTransferRequest(state, decParts[0], decParts[1] === '1');
      if (dec.ok) save();
      render(); toast(dec.msg, !dec.ok);
    } else if (act === 'list-player') {
      var p3 = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (p3) { p3.listed = !p3.listed; save(); playerModal(p3); render(); }
    } else if (act === 'release') {
      var p4 = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      var relGuard = p4 && MG.canPlayerLeave
        ? MG.canPlayerLeave(state, state.userClubId, id) : null;
      if (p4 && relGuard && !relGuard.ok) { toast(relGuard.msg, true); }
      else if (p4 && confirm('Lepas ' + p4.name + ' gratis? Pesangon ' + MG.fmtRp(p4.wage * 3) + '.')) {
        var rel = MG.releasePlayer(state, id);
        if (rel.ok) { modal = null; save(); }
        render(); toast(rel.msg, !rel.ok);
      }
    } else if (act === 'buy-loan') {
      var p5 = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (!p5 || p5.loanOption > state.balance) {
        toast('Dana tidak cukup untuk menebus opsi beli.', true);
      } else {
        moneyConfirm('Tebus Opsi Beli',
          '<p><b>' + esc(p5.name) + '</b> jadi permanen.</p>' +
          '<div class="env-chips"><span class="env-chip"><span>Biaya</span><b>' +
          MG.fmtRp(p5.loanOption) + '</b></span>' +
          '<span class="env-chip"><span>Saldo sesudah</span><b>' +
          MG.fmtRp(state.balance - p5.loanOption) + '</b></span></div>',
          function () {
            state.balance -= p5.loanOption;
            MG.logFinance(state, 'Tebus opsi beli ' + p5.name, -p5.loanOption);
            p5.loanFrom = null; p5.loanOption = 0; p5.contract = 3;
            save(); playerModal(p5); render(); toast(p5.name + ' resmi permanen!');
          });
      }
    } else if (act === 'save-tactics') {
      var newFormation = document.getElementById('t-formation').value;
      var formationChanged = newFormation !== state.tactics.formation;
      state.tactics = {
        formation: newFormation,
        mentality: document.getElementById('t-mentality').value,
        pressing: document.getElementById('t-pressing').value,
        tempo: document.getElementById('t-tempo').value,
        line: document.getElementById('t-line').value,
        width: document.getElementById('t-width').value,
        // Posisi custom per slot dipertahankan per formasi.
        slotPositions: state.tactics.slotPositions || {}
      };
      if (formationChanged) {
        state.lineupOverride = {};
        if (MG.ensureTeamSchemes) {
          MG.ensureTeamSchemes(state);
          ['A', 'B', 'C'].forEach(function (k) {
            state.teamSchemes[k].lineup = {};
          });
          state.lineupOverride = state.teamSchemes.A.lineup;
        }
      }
      save(); render(); toast('Taktik disimpan.' + (formationChanged
        ? ' XI semua skema disusun ulang otomatis untuk formasi baru.' : ''));
    } else if (act === 'auto-xi') {
      var resetRes = null;
      if (MG.resetSchemeXI) {
        try { resetRes = MG.resetSchemeXI(state, schemeEdit, resetBasis); }
        catch (e) { resetRes = { ok: false, msg: 'Reset XI gagal: ' + e.message }; }
      }
      if (!resetRes) {
        if (MG.schemeLineup) {
          var schemeMap = MG.schemeLineup(state, schemeEdit);
          Object.keys(schemeMap).forEach(function (k) { delete schemeMap[k]; });
        } else state.lineupOverride = {};
        resetRes = { ok: true,
          msg: 'XI Tim ' + schemeEdit + ' direset (dasar ' + resetBasis + ').' };
      }
      if (resetRes.ok !== false) save();
      render();
      toast(resetRes.msg || ('XI Tim ' + schemeEdit + ' direset.'),
        resetRes.ok === false);
    }
    else if (act === 'toggle-sound' || act === 'toggle-vibration') {
      var key = act === 'toggle-sound' ? 'sound' : 'vibration';
      var cur = MG.ensureFeedbackSettings(state);
      var setRes = MG.setFeedbackSetting(state, key, !cur[key]);
      save();
      if (screen === 'live' && live) {
        var lbMute = document.getElementById('live-body');
        if (lbMute) lbMute.innerHTML = liveBodyHtml();
      } else render();
      toast(setRes.msg);
      if (key === 'sound' && cur.sound) playCue('click');
    }
    else if (act === 'save-training') {
      state.trainingFocus = document.getElementById('training-focus').value;
      save(); render(); toast('Fokus latihan disimpan.');
    } else if (act === 'staff-tab') { staffTab = id; render(); }
    else if (act === 'staff-focus') {
      var parts = String(id).split(':');
      var fr = MG.setStaffFocus(state, parts[0], parts[1]);
      if (fr.ok) save();
      render(); toast(fr.msg, !fr.ok);
    } else if (act === 'staff-market-role') {
      staffTab = 'market'; staffMarketRole = id; staffMarketQ = ''; render();
    } else if (act === 'staff-market-search') {
      staffMarketQ = ((document.getElementById('staff-market-q') || {}).value || '').trim();
      render();
    } else if (act === 'transfer-tab') {
      if (CARI_TABS.indexOf(id) >= 0) transferTab = id;
      render();
    }
    else if (act === 'browse-home') { browseCountryId = null; browseClubId = null; browseQ = ''; render(); }
    else if (act === 'browse-country') {
      browseCountryId = id; browseClubId = null; browseQ = ''; render();
    } else if (act === 'browse-club') {
      browseClubId = id; browsePlayerQ = '';
      var browseCd = club(id);
      if (browseCd) browseCountryId = browseCd.country;
      // Muat data pemain asli liga klub itu dulu agar pratinjau skuad
      // memakai nama asli, bukan generated (callback langsung bila sudah).
      if (browseCd && !state.clubs[id] && MG.loadSquadData) {
        MG.loadSquadData([browseCd.leagueId], function () { render(); });
      } else render();
    } else if (act === 'browse-search') {
      browseQ = ((document.getElementById('browse-q') || {}).value || '').trim();
      render();
    } else if (act === 'browse-player-search') {
      browsePlayerQ = ((document.getElementById('browse-player-q') || {}).value || '').trim();
      render();
    } else if (act === 'browse-buy' || act === 'browse-loan' || act === 'browse-shortlist') {
      var browseClubIdAttr = el.getAttribute('data-club');
      var resolved = MG.resolveBrowsePlayer(state, browseClubIdAttr, id,
        el.getAttribute('data-name'));
      if (!resolved) { render(); toast('Pemain tidak ditemukan di klub itu.', true); }
      else if (resolved.player.notForSale &&
          (act === 'browse-buy' || act === 'browse-loan')) {
        save(); buyModal(resolved.clubId, resolved.player.id); render();
        toast(resolved.player.name + ' tidak dijual' +
          (resolved.player.notForSaleReason
            ? ': ' + resolved.player.notForSaleReason : '.'), true);
      } else if (act === 'browse-buy') {
        save(); buyModal(resolved.clubId, resolved.player.id); render();
      } else if (act === 'browse-loan') {
        if (resolved.clubId === 'free') { render(); toast('Pemain bebas transfer direkrut permanen, bukan dipinjam.', true); return; }
        var browseLoan = MG.loanPlayer(state, resolved.clubId, resolved.player.id);
        save(); render(); toast(browseLoan.msg, !browseLoan.ok);
      } else {
        var browseShort = MG.addToShortlist(state, resolved.clubId, resolved.player,
          transferTab === 'pasar' ? 'Pasar Pemain'
            : transferTab === 'prospek' ? 'Prospek'
            : transferTab === 'shortlist' ? 'Shortlist'
            : 'Jelajahi Negara');
        save(); render(); toast(browseShort.msg, !browseShort.ok);
      }
    } else if (act === 'market-search') {
      readMarketFilterInputs();
      // V2.9.3: pencarian nama menyisir database seluruh liga
      // (Ronaldo/Messi ketemu dari karier mana pun).
      if (marketFilters.q.length >= 3 && MG.loadSquadData)
        MG.loadSquadData(MG.LEAGUES.map(function (l) { return l.id; }), function () { render(); });
      else render();
    }
    else if (act === 'market-reset') {
      marketFilters = { q: '', pos: 'semua', status: 'semua', countryId: 'semua',
        leagueId: 'semua', ageMin: '', ageMax: '', minRating: '', minPotential: '',
        maxValue: '', sort: 'rating', page: 1 };
      render();
    } else if (act === 'market-more') {
      marketShow += 10; render();
    } else if (act === 'scout-more') {
      scoutShow += 10; render();
    } else if (act === 'market-page') {
      marketFilters.page = Math.max(1, (marketFilters.page || 1) + (Number(id) || 0));
      render();
    } else if (act === 'scout-search') {
      readScoutFilterInputs();
      if (scoutFilters.q.length >= 3 && MG.loadSquadData)
        MG.loadSquadData(MG.LEAGUES.map(function (l) { return l.id; }), function () { render(); });
      else render();
    }
    else if (act === 'scout-reset') {
      scoutFilters = { q: '', pos: 'semua', ageMax: '23', minPotential: '',
        countryId: 'semua', region: 'semua', leagueId: 'semua', clubId: 'semua',
        sort: 'potensi', page: 1 };
      render();
    } else if (act === 'scout-page') {
      scoutFilters.page = Math.max(1, (scoutFilters.page || 1) + (Number(id) || 0));
      render();
    } else if (act === 'hire-staff-confirm') { hireStaffModal(id); render(); }
    else if (act === 'hire-staff') {
      var r = MG.hireStaff(state, id);
      if (r.ok) { modal = null; save(); }
      render(); toast(r.msg, !r.ok);
    } else if (act === 'buy') { buyModal(el.getAttribute('data-club'), id); render(); }
    else if (act === 'confirm-buy') {
      var offer = {
        fee: parseFloat(document.getElementById('buy-fee').value) || 0,
        wage: parseFloat(document.getElementById('buy-wage').value) || 0,
        years: parseInt(document.getElementById('buy-years').value, 10),
        sellOnPct: parseInt((document.getElementById('buy-sellon') || {}).value, 10) || 0,
        installmentPct: parseInt((document.getElementById('buy-installment') || {}).value, 10) || 0,
        buyBackFee: parseFloat((document.getElementById('buy-buyback') || {}).value) || 0,
        buyBackSeasons: parseInt((document.getElementById('buy-buyback-years') || {}).value, 10) || 2,
        bonusApps: parseInt((document.getElementById('buy-bonus-apps') || {}).value, 10) || 0,
        bonusGoals: parseInt((document.getElementById('buy-bonus-goals') || {}).value, 10) || 0,
        bonusAmount: parseFloat((document.getElementById('buy-bonus-amount') || {}).value) || 0
      };
      var started = MG.startBuyNegotiation
        ? MG.startBuyNegotiation(state, el.getAttribute('data-club'), id, offer)
        : MG.buyPlayer(state, el.getAttribute('data-club'), id, offer.fee, offer.wage, offer.years);
      modal = null; save(); screen = 'caripemain'; transferTab = 'utama';
      render(); toast(started.msg, started.thread ? started.thread.status === 'rejected' : !started.ok);
    } else if (act === 'counter-buy') {
      var counterInput = document.getElementById('counter-' + id);
      var cb = MG.counterBuyNegotiation(state, id,
        { fee: parseFloat(counterInput && counterInput.value) || 0 });
      save(); render(); toast(cb.msg, !cb.ok);
    } else if (act === 'accept-buy-counter') {
      var abc = MG.acceptBuyCounter(state, id);
      save(); render(); toast(abc.msg, !abc.ok);
    } else if (act === 'withdraw-negotiation') {
      var wn = MG.withdrawNegotiation(state, id);
      save(); render(); toast(wn.msg, !wn.ok);
    } else if (act === 'accept-incoming') {
      var ai = MG.acceptIncomingOffer(state, id);
      save(); render(); toast(ai.msg, !ai.ok);
    } else if (act === 'counter-incoming') {
      var ciInput = document.getElementById('counter-' + id);
      var ci = MG.counterIncomingOffer(state, id,
        parseFloat(ciInput && ciInput.value) || 0);
      save(); render(); toast(ci.msg, !ci.ok);
    } else if (act === 'reject-incoming') {
      var ri = MG.rejectIncomingOffer(state, id);
      save(); render(); toast(ri.msg, !ri.ok);
    } else if (act === 'execute-buyback') {
      var bb = MG.executeBuyBack(state, id);
      save(); render(); toast(bb.msg, !bb.ok);
    } else if (act === 'loan') {
      var lr = MG.loanPlayer(state, el.getAttribute('data-club'), id);
      if (lr.ok) save();
      render(); toast(lr.msg, !lr.ok);
    } else if (act === 'accept-offer') {
      var ar = MG.acceptOffer(state);
      if (ar.ok) save();
      render(); toast(ar.msg, !ar.ok);
    } else if (act === 'reject-offer') {
      if (MG.rejectIncomingOffer) MG.rejectIncomingOffer(state);
      else state.pendingOffer = null;
      save(); render(); toast('Tawaran ditolak.');
    } else if (act === 'sponsor-offers') {
      sponsorOffersModal(el.getAttribute('data-slot') || 'main');
      render();
    } else if (act === 'sponsor-select') {
      var selSlot = el.getAttribute('data-slot') || 'main';
      sponsorSelected[selSlot] = id;
      sponsorOffersModal(selSlot);
      render();
    } else if (act === 'renew-commercial') {
      var renewRes = MG.renewCommercialContract(state,
        el.getAttribute('data-slot') || 'main', Number(el.getAttribute('data-pct')) || 0);
      if (renewRes.ok) save();
      render(); toast(renewRes.msg, !renewRes.ok);
    } else if (act === 'sign-sponsor' || act === 'sign-commercial') {
      var slotKey = el.getAttribute('data-slot') || 'main';
      var packSel = document.getElementById('com-pack-' + id);
      var packKey = packSel ? packSel.value : 'standar';
      var existing = state.commercial && state.commercial.slots[slotKey];
      var result = existing && existing.status === 'active' && MG.replaceCommercialContract
        ? MG.replaceCommercialContract(state, slotKey, id, packKey)
        : MG.signCommercialOffer(state, slotKey, id, null, packKey);
      if (result.ok) {
        save();
        // V2.9.11.1: pilihan terkunci setelah konfirmasi Terima.
        // Popup langsung tertutup, kembali ke daftar slot sponsor;
        // ganti sponsor hanya lewat alur Ganti resmi berkompensasi.
        delete sponsorSelected[slotKey];
        modal = null;
        keuanganTab = 'sponsor';
        screen = 'keuangan';
      } else {
        sponsorOffersModal(slotKey, { ok: false, text: result.msg });
      }
      render(); toast(result.msg, !result.ok);
    } else if (act === 'nego-commercial') {
      var negoSlot = el.getAttribute('data-slot') || 'main';
      sponsorSelected[negoSlot] = id;
      var negoRes = MG.negotiateCommercialOffer(state, negoSlot, id,
        Number(el.getAttribute('data-pct')) || 10);
      save();
      sponsorOffersModal(negoSlot, { ok: negoRes.ok, text: negoRes.msg });
      render(); toast(negoRes.msg, !negoRes.ok);
    } else if (act === 'reject-commercial') {
      var rejSlot = el.getAttribute('data-slot') || 'main';
      var rejRes = MG.rejectCommercialOffer(state, rejSlot, id);
      save();
      sponsorOffersModal(rejSlot, { ok: rejRes.ok, text: rejRes.msg });
      render(); toast(rejRes.msg, !rejRes.ok);
    } else if (act === 'set-ticket' || act === 'set-tickets') {
      var prices = MG.setTicketPrices(state, {
        liga: parseFloat((document.getElementById('ticket-liga') || {}).value) || state.ticketPrice,
        piala: parseFloat((document.getElementById('ticket-piala') || {}).value) || state.ticketPrice,
        kontinental: parseFloat((document.getElementById('ticket-kontinental') || {}).value) || state.ticketPrice
      });
      save(); render();
      toast('Harga tiket disimpan: Liga ' + MG.fmtRp(prices.liga) + ', Piala ' + MG.fmtRp(prices.piala) +
        ', Asia/Kontinental ' + MG.fmtRp(prices.kontinental) + '.');
    } else if (act === 'sell-season-tickets') {
      var stResult = MG.sellSeasonTickets(state);
      toast(stResult.msg, !stResult.ok); if (stResult.ok) { save(); render(); }
    } else if (act === 'set-merch-strategy') {
      var msResult = MG.setMerchStrategy(state, document.getElementById('merch-strategy').value);
      toast(msResult.msg, !msResult.ok); if (msResult.ok) { save(); render(); }
    } else if (act === 'board-loan') {
      moneyConfirm('Pinjaman Dewan',
        '<p>Kepercayaan dewan −12, dibayar 110% musim depan.</p>', function () {
          var loanResult = MG.requestBoardLoan(state);
          toast(loanResult.msg, !loanResult.ok);
          if (loanResult.ok) { save(); render(); } else render();
        });
    } else if (act === 'finance-guide-seen') {
      state.financeGuideSeen = true; save(); render();
    } else if (act === 'upgrade') {
      var upLevel = state.facilities[id] || 1;
      moneyConfirm('Upgrade Fasilitas',
        '<p>Naik ke level ' + (upLevel + 1) + '/5, dibangun 6 pekan.</p>' +
        '<div class="env-chips"><span class="env-chip"><span>Biaya</span><b>' +
        MG.fmtRp(upLevel * 4e9) + '</b></span></div>', function () {
          var ur = MG.upgradeFacility(state, id);
          if (ur.ok) save();
          render(); toast(ur.msg, !ur.ok);
        });
    } else if (act === 'export') {
      var blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'manajer-garuda-save-musim' + state.season + '.json';
      a.click();
      URL.revokeObjectURL(a.href);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.target && ev.target.id === 'global-q' && ev.key === 'Enter') {
      ev.preventDefault();
      runGlobalSearch(ev.target.value || '');
    }
    if (ev.key === 'Escape' && modal && modal.title === 'Pencarian Global') {
      modal = null; render();
    }
  });
  // V2.9.11.1 pencarian global halus: hasil langsung saat mengetik
  // (debounce 250ms), fokus + posisi kursor dipertahankan.
  var globalSearchTimer = null;
  var skuatSearchTimer = null;
  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'skuat-q') {
      skuatQ = ev.target.value || '';
      clearTimeout(skuatSearchTimer);
      skuatSearchTimer = setTimeout(function () {
        if (screen !== 'skuat') return;
        render();
        var el = document.getElementById('skuat-q');
        if (el) { el.focus(); try { el.setSelectionRange(skuatQ.length, skuatQ.length); } catch(e){} }
      }, 180);
      return;
    }
    if (!ev.target || ev.target.id !== 'global-q') return;
    var q = ev.target.value || '';
    clearTimeout(globalSearchTimer);
    globalSearchTimer = setTimeout(function () {
      if (!modal || modal.title !== 'Pencarian Global') return;
      runGlobalSearch(q);
      var gq = document.getElementById('global-q');
      if (gq) {
        gq.focus();
        try { gq.setSelectionRange(q.length, q.length); } catch (e) {}
      }
    }, 250);
  });
  document.addEventListener('change', function (ev) {
    if (ev.target && /^share-pct-/.test(ev.target.id || '')) {
      sharePctSel[ev.target.id.slice('share-pct-'.length)] =
        Number(ev.target.value) || 5;
      render(); return;
    }
    if (ev.target && ev.target.id === 'skuat-filter') { skuatFilter = ev.target.value; render(); return; }
    if (ev.target && ev.target.id === 'skuat-sort') { skuatSort = ev.target.value; render(); return; }
    if (ev.target.classList &&
        ev.target.classList.contains('identity-age-select')) {
      var ageCtx = ev.target.getAttribute('data-identity-context');
      var ageTarget = ageCtx === 'state' && state
        ? MG.ensureManagerIdentity(state) : draft.identity;
      ageTarget.age = Math.max(21, Math.min(75, Number(ev.target.value) || 35));
      ageTarget.ageSeason = state ? state.season : 2026;
      if (ageCtx === 'state' && state) save();
      render();
      return;
    }
    if (ev.target.classList &&
        ev.target.classList.contains('identity-select')) {
      var ctx = ev.target.getAttribute('data-identity-context');
      var nation = MG.nationalityInfo(ev.target.value);
      var target = ctx === 'state' && state
        ? MG.ensureManagerIdentity(state) : draft.identity;
      target.nationalityCode = nation.code;
      target.nationalityName = nation.name;
      target.nationalityIso2 = nation.iso2;
      if (ctx === 'state' && state) save();
      if (modal && modal.title === 'Ubah Avatar' && state) {
        modal.html = identityEditorHtml(MG.ensureManagerIdentity(state),
          'state') +
          '<button class="btn primary mt" data-act="close-modal">Selesai</button>';
      }
      render();
      return;
    }
    if (live && !live.committed && screen !== 'live' &&
        ev.target.classList && ev.target.classList.contains('import-file')) {
      toast('Live match belum selesai — selesaikan laga dulu, bos.', true);
      render(); return;
    }
    if (ev.target.classList && ev.target.classList.contains('import-file')) {
      importSaveFile(ev.target.files && ev.target.files[0]);
      return;
    }
    if (ev.target.id === 'match-mode-sel' && state) {
      state.matchMode = MG.MATCH_MODES[ev.target.value] ? ev.target.value : 'key';
      save(); toast('Mode pertandingan: ' + MG.MATCH_MODES[state.matchMode].label + '.');
      return;
    }
    if (ev.target.id === 'news-filter-sel') { newsFilter = ev.target.value; render(); return; }
    if (ev.target.id === 'kompetisi-sel') { kompetisiView = ev.target.value; render(); return; }
    if (ev.target.id === 'jelajah-country') {
      jelajahCountry = ev.target.value; jelajahComp = null; jelajahGroup = null; jelajahTier = 'semua';
      render(); return;
    }
    if (ev.target.id === 'jelajah-tier') {
      jelajahTier = ev.target.value; jelajahComp = null; jelajahGroup = null; render(); return;
    }
    if (ev.target.id === 'jelajah-comp') {
      jelajahComp = ev.target.value; jelajahGroup = null; render(); return;
    }
    if (ev.target.id === 'scout-scope') { scoutScope = ev.target.value; render(); return; }
    if (/^market-(pos|status|country|league|min-rating|min-potential|max-value|sort|age-min|age-max)$/.test(ev.target.id || '')) {
      readMarketFilterInputs(); render(); return;
    }
    if (/^scoutf-(age|pos|pot|country|region|league|club|sort)$/.test(ev.target.id || '')) {
      readScoutFilterInputs(); render(); return;
    }
    if (ev.target.id === 'staff-market-role') { staffMarketRole = ev.target.value; render(); return; }
    if (ev.target.id === 'staff-market-sort') { staffMarketSort = ev.target.value; render(); return; }
    if (!state) return;
    if (live && !live.committed && screen !== 'live' &&
        ev.target.closest('[data-slot-pos],[data-scheme-comp]')) {
      toast('Live match belum selesai — balik nonton dulu, bos.', true);
      render(); return;
    }
    var posSel = ev.target.closest('[data-slot-pos]');
    if (posSel) {
      var posIdx = posSel.getAttribute('data-slot-pos');
      var posRes = MG.setSlotPosition(state, posIdx, posSel.value);
      if (posRes.ok) save();
      if (modal) pitchSlotModal(Number(posIdx));
      render(); toast(posRes.msg, !posRes.ok);
      return;
    }
    var schemeSel = ev.target.closest('[data-scheme-comp]');
    if (schemeSel) {
      var schemeRes = MG.setSchemeForComp(state,
        schemeSel.getAttribute('data-scheme-comp'), schemeSel.value);
      if (schemeRes.ok) save();
      render(); toast(schemeRes.msg, !schemeRes.ok);
      return;
    }
    // V2.9.6 dropdown pemain di bawah pitch dihapus: ganti pemain lewat
    // klik/swipe card pitch (panel slot).
  });

  // Init penyimpanan dulu (migrasi save lama localStorage -> IndexedDB),
  // baru render, supaya daftar slot onboarding akurat dan tidak balapan.
  app.innerHTML = '<div class="wrap"><div class="hero"><h1>Manajer Garuda</h1>' +
    '<p class="muted">Memuat data simpanan…</p></div></div>';
  var initStore = saveStore ? saveStore.init() : Promise.resolve(null);
  initStore.then(function () { return refreshSlotsCache(); }).then(function () {
    if (/[?&]demo=1/.test(location.search)) {
      return loadAsync(activeSlot).then(function (existing) {
        if (!existing) {
          state = MG.newCareer({ manager: 'Bos', difficulty: 'normal', clubId: 'persija', seed: 20261226 });
          save();
        }
      });
    }
  }).catch(function () {}).then(function () { render(); });
})();
