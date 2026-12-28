// ui.js — seluruh tampilan Manajer Garuda (Bahasa Indonesia, mobile-first).
(function () {
  'use strict';
  var MG = window.MG;
  var app = document.getElementById('app');
  var SAVE_KEY = 'manajer-garuda-save-v2';
  var OLD_SAVE_KEY = 'manajer-garuda-save-v1';
  var state = null;
  var screen = 'beranda';
  var draft = { manager: '', difficulty: 'normal', countryId: 'idn', leagueId: 'idn1', clubId: 'persija', sponsorIdx: 0, apparelIdx: 0, step: 1 };
  var compTab = 'klasemen', klubTab = 'staff', leagueSel = null;
  var modal = null; // {title, html}
  var transferFilter = 'semua';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function club(id) { return MG.clubData(id); }
  function ic(name, size) { return MG.icon ? MG.icon(name, size || 20) : ''; }
  function badge(id, size) {
    var c = club(id); var s = size || 38;
    var src = c.logo || ('assets/logos/' + id + '.png');
    if (!src) return '<span class="club-badge fallback" style="width:' + s + 'px;height:' + s + 'px" title="' + esc(c.name) + '">' + esc(c.short) + '</span>';
    return '<span class="club-badge" style="width:' + s + 'px;height:' + s + 'px" title="' + esc(c.name) + '">' +
      '<img src="' + src + '" alt="Logo ' + esc(c.name) + '" width="' + s + '" height="' + s + '" loading="lazy" ' +
      'onerror="this.parentNode.classList.add(\'fallback\');this.parentNode.textContent=\'' + esc(c.short) + '\'"></span>';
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
  function toast(msg, err) {
    var t = document.createElement('div');
    t.className = 'toast' + (err ? ' err' : ''); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3400);
  }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { toast('Gagal menyimpan. Ekspor save sebagai cadangan.', true); } }
  function load() {
    try { var raw = localStorage.getItem(SAVE_KEY); var s = raw ? MG.parseSave(raw) : null; if (s) MG.syncLeagues(s); return s; } catch (e) { return null; }
  }
  function fmtDate(iso) {
    if (!iso) return '-';
    var d = new Date(iso + 'T00:00:00');
    var days = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    var months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    return days[d.getDay()] + ', ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }
  function ratingBadge(r) {
    var cls = r >= 78 ? 'green' : r >= 70 ? 'gold' : '';
    return '<span class="badge ' + cls + '">' + r + '</span>';
  }
  function nextFixture() { return state.fixtures[state.matchdayIndex] || null; }
  function userMatchIn(md) {
    if (!md) return null;
    return md.matches.find(function (m) { return m.homeId === state.userClubId || m.awayId === state.userClubId; }) || null;
  }
  function leagueTable(lid) { return MG.leagueTable(state, lid || state.leagueId); }
  function userPos() {
    var t = leagueTable();
    var i = t.findIndex(function (x) { return x.id === state.userClubId; });
    return i >= 0 && t[i].p > 0 ? i + 1 : '-';
  }

  // ---------- Layar awal: negara -> liga -> klub -> sponsor ----------
  function renderStart() {
    var saved = load();
    var oldSave = null;
    try { oldSave = localStorage.getItem(OLD_SAVE_KEY); } catch (e) {}
    var html = '<div class="wrap"><div class="hero"><div class="logo">' + ic('shield',44) + ic('ball',44) + '</div>' +
      '<h1>Manajer Garuda</h1><p class="muted">Simulasi manajer klub Indonesia, ASEAN, dan top Eropa.<br>Pilih negara, liga, dan klub. Staff komersial, regulasi nyata, ACL sampai Champions League.</p></div>';
    if (saved && !saved.sacked && club(saved.userClubId)) {
      html += '<div class="card"><h2>Karier tersimpan</h2><p class="muted mb">' + esc(saved.manager) + ' — ' + esc(club(saved.userClubId).name) + ', musim ' + saved.season + '.</p>' +
        '<button class="btn" data-act="continue">Lanjutkan Karier</button>' +
        '<button class="btn secondary mt" data-act="delete-save">Hapus Save &amp; Mulai Baru</button></div>';
    } else if (oldSave) {
      html += '<div class="card"><h2>Save versi lama</h2><p class="muted mb">Save lama (versi Indonesia saja) tidak bisa dimigrasi ke struktur dunia baru. Mulai karier baru untuk memilih negara dan liga.</p>' +
        '<button class="btn secondary" data-act="delete-old-save">Hapus Save Lama</button></div>';
    }
    var steps = ['Negara & Liga', 'Klub'];
    html += '<div class="card"><div class="flex" style="gap:6px">' + steps.map(function (label, i) {
      return '<span class="badge ' + (draft.step === i + 1 ? 'green' : '') + '" style="flex:1;text-align:center;padding:8px 4px">' + (i + 1) + '. ' + label + '</span>';
    }).join('') + '</div>';
    if (draft.step === 1) {
      html += '<h2 class="mt">Pilih Negara</h2><div class="clubgrid">' +
        MG.COUNTRIES.map(function (ct) {
          var top = ct.leagues[0];
          return '<button class="clubpick' + (draft.countryId === ct.id ? ' selected' : '') + '" data-act="pick-country" data-id="' + ct.id + '">' +
            '<div style="font-weight:800">' + esc(ct.name) + '</div>' +
            '<div class="small muted">' + esc(top.name) + ' • ' + top.clubIds.length + ' klub' +
            (ct.leagues.length > 1 ? '<br>' + ct.leagues.length + ' jenjang liga' : '') +
            '<br>' + (ct.region === 'asia' ? 'Jalur ACL & ASEAN Cup' : 'Jalur Champions League') + '</div></button>';
        }).join('') + '</div>';
      var country = MG.COUNTRY_REG[draft.countryId];
      if (country.leagues.length > 1) {
        html += '<h3>Pilih Jenjang Liga ' + esc(country.name) + '</h3><div class="clubgrid">' +
          country.leagues.map(function (l) {
            return '<button class="clubpick' + (draft.leagueId === l.id ? ' selected' : '') + '" data-act="pick-league" data-id="' + l.id + '">' +
              '<div style="font-weight:800">' + esc(l.name) + '</div>' +
              '<div class="small muted">Kasta ' + l.tier + ' • ' + l.clubIds.length + ' klub' +
              (l.reg.promo ? '<br>' + l.reg.promo + ' promosi' : '') +
              (l.reg.releg ? ' • ' + l.reg.releg + ' degradasi' : '') + '</div></button>';
          }).join('') + '</div>';
      }
      html += '<label>Nama manajer</label><input id="in-manager" placeholder="mis. Bos Sarah" value="' + esc(draft.manager) + '">' +
        '<label>Tingkat kesulitan</label><select id="in-diff">' +
        Object.keys(MG.DIFFICULTY).map(function (k) { return '<option value="' + k + '"' + (draft.difficulty === k ? ' selected' : '') + '>' + MG.DIFFICULTY[k].label + '</option>'; }).join('') +
        '</select><button class="btn mt" data-act="to-club">Lanjut: Pilih Klub</button>';
    } else if (draft.step === 2) {
      var league = MG.LEAGUE_REG[draft.leagueId];
      html += '<h2 class="mt">Pilih Klub ' + esc(league.name) + '</h2>' +
        '<p class="small muted mb">' + league.clubIds.length + ' klub nyata. Kekuatan = reputasi skuat, menentukan target dewan dan slot kontinental musim pertama.</p>' +
        '<div class="clubgrid">' +
        league.clubIds.map(function (id) { return club(id); })
          .sort(function (a, b) { return b.strength - a.strength; })
          .map(function (c) {
            return '<button class="clubpick' + (draft.clubId === c.id ? ' selected' : '') + '" data-act="pick-club" data-id="' + c.id + '">' +
              badge(c.id) + '<div style="font-weight:800;margin-top:8px">' + esc(c.name) + '</div>' +
              '<div class="small muted">' + esc(c.stadium || c.city) + '<br>Kapasitas ' + MG.fmtNum(c.cap || 0) + ' • Kekuatan ' + c.strength + '</div></button>';
          }).join('') + '</div>' +
        '<button class="btn mt" data-act="start-career">Mulai Karier</button>' +
        '<button class="btn secondary mt" data-act="back-step">Ganti Negara/Liga</button>';
    }
    html += '<button class="btn secondary mt" data-act="import">Impor Save (JSON)</button>';
    html += '</div><p class="small muted" style="text-align:center">Gratis, tanpa akun, tersimpan otomatis di perangkat ini. Klub, logo, dan pemain nyata dari Wikipedia (26 Des 2026); rating kalibrasi game. Staff fiktif.</p></div>';
    app.innerHTML = html;
  }

  // ---------- Kerangka utama ----------
  var NAV = [
    ['beranda', 'home', 'Beranda'], ['skuat', 'users', 'Skuat'], ['taktik', 'tactics', 'Taktik'],
    ['kompetisi', 'trophy', 'Kompetisi'], ['transfer', 'transfer', 'Transfer'],
    ['klub', 'briefcase', 'Klub'], ['berita', 'news', 'Berita']
  ];
  function renderShell(content) {
    var c = club(state.userClubId);
    var md = nextFixture();
    var playLabel = state.sacked ? 'Karier Berakhir' : state.seasonOver ? 'Musim Selesai' : 'Main Laga';
    var html = '<div class="topbar"><div class="topbar-in">' + badge(c.id) +
      '<div class="grow"><div class="clubname">' + esc(c.name) + '</div>' +
      '<div class="small muted">Musim ' + state.season + ' • ' + MG.userLeague(state).name +
      ' • Posisi ' + userPos() + ' • ' + MG.fmtRp(state.balance) + '</div></div>' +
      '<button class="btn playbtn" data-act="play" ' + (state.sacked ? 'disabled' : '') + '>' + ic('play', 18) + ' ' + playLabel + '</button></div></div>' +
      '<nav class="nav">' + NAV.map(function (n) {
        return '<button data-act="nav" data-id="' + n[0] + '" class="' + (screen === n[0] ? 'active' : '') + '"><span class="ico">' + ic(n[1], 22) + '</span>' + n[2] + '</button>';
      }).join('') + '</nav>' +
      '<div class="wrap">' + content + '</div>';
    if (modal) {
      html += '<div class="modal-bg" data-act="close-modal-bg"><div class="modal">' +
        '<div class="flex"><h2 class="grow" style="margin:0">' + esc(modal.title) + '</h2>' +
        '<button class="btn secondary small" data-act="close-modal" aria-label="Tutup">' + ic('close', 18) + '</button></div><div class="mt">' + modal.html + '</div></div></div>';
    }
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  function kpi(items) {
    return '<div class="kpi">' + items.map(function (i) {
      return '<div class="box"><div class="k">' + i[0] + '</div><div class="v">' + i[1] + '</div>' + (i[2] ? '<div class="small muted">' + i[2] + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  }

  // ---------- Beranda ----------
  function viewBeranda() {
    var c = club(state.userClubId);
    var md = nextFixture();
    var m = userMatchIn(md);
    var fx = MG.staffEffects(state);
    var html = '';
    if (state.sacked) {
      html += '<div class="card"><h2>' + ic('ban',20) + ' Anda Dipecat</h2><p class="muted mb">Dewan mengakhiri karier Anda di ' + esc(c.name) + '.</p>' +
        '<button class="btn" data-act="new-game">Mulai Karier Baru</button></div>';
    }
    if (state.seasonOver && state.seasonSummary) html += seasonSummaryHtml();
    html += '<div class="card"><div class="flex">' + badge(c.id, 52) + '<div class="grow"><h2 style="margin:0">' + esc(c.name) + '</h2>' +
      '<div class="small muted">' + esc(c.stadium) + ' • ' + MG.fmtNum(c.cap) + ' • Manajer: ' + esc(state.manager) + '</div></div></div>' +
      '<div class="mt">' + kpi([
        ['Dana', MG.fmtRp(state.balance)],
        ['Posisi Liga', userPos() + ' / ' + state.leagueIds.length, 'Target dewan: ' + state.board.targetPos],
        ['Kepercayaan Dewan', Math.round(state.confidence) + '%', state.warnings ? 'Peringatan ke-' + state.warnings : 'Aman'],
        ['Gaji / Bulan', MG.fmtRp(MG.monthlyWageBill(state, state.userClubId)), 'Anggaran ' + MG.fmtRp(state.board.wageBudget)]
      ]) + '</div>' +
      '<div class="meter"><i class="' + (state.confidence < 30 ? 'low' : state.confidence < 55 ? 'mid' : '') + '" style="width:' + state.confidence + '%"></i></div></div>';

    if (md) {
      html += '<div class="card"><h2>Laga Berikutnya</h2><p><b>' + esc(md.label) + '</b></p>';
      if (m) {
        var oppId = m.homeId === state.userClubId ? m.awayId : m.homeId;
        var opp = club(oppId);
        var derby = c.rival === oppId || opp.rival === state.userClubId;
        html += '<div class="flex mt">' + badge(m.homeId, 44) + '<div class="grow" style="text-align:center"><b>' + esc(club(m.homeId).name) + '</b> vs <b>' + esc(club(m.awayId).name) + '</b>' +
          '<div class="small muted">' + fmtDate(m.date || md.date) + ' • ' + esc(m.time || '19:00') + ' WIB • ' + esc(club(m.homeId).stadium) + (derby ? ' • ' + ic('flame',20) + ' DERBY' : '') + '</div></div>' + badge(m.awayId, 44) + '</div>' +
          '<div class="formrow"><span>' + esc(club(m.homeId).short) + ' ' + formChips(m.homeId) + '</span><span>' + formChips(m.awayId) + ' ' + esc(club(m.awayId).short) + '</span></div>' +
          h2hHtml(oppId) +
          '<p class="small muted mt">Analis Data (rating ' + fx.analyst + '): lawan berkekuatan ' + opp.strength + ', Elo ' + Math.round(state.clubs[oppId].elo) +
          (opp.countryId !== c.countryId ? ', perjalanan internasional akan menguras stamina tim tamu.' : opp.island !== c.island ? ', perjalanan antarpulau akan menguras stamina tim tamu.' : '.') +
          ' Jendela transfer ' + (MG.transferWindowOpen(state) ? '<b class="good">TERBUKA</b>' : '<b class="warn">tutup</b>') + '.</p>';
      } else {
        html += '<p class="muted mt">Tim Anda tidak bermain di babak ini (sudah gugur / belum lolos). Tekan Main Laga untuk melanjutkan kalender.</p>';
      }
      html += '</div>';
    }

    var injured = state.clubs[state.userClubId].squad.filter(function (p) { return p.injury > 0 || p.suspension > 0; });
    html += '<div class="grid grid2"><div class="card"><h2>' + ic('medical',20) + ' Ruang Medis</h2>' +
      (injured.length ? injured.map(function (p) {
        return '<p class="small">• <b>' + esc(p.name) + '</b> (' + p.pos + ') — ' + (p.injury > 0 ? 'cedera ±' + p.injury + ' pekan' : 'skorsing ' + p.suspension + ' laga') + '</p>';
      }).join('') : '<p class="muted small">Semua pemain fit. Kepala Medis rating ' + fx.physio + ' menjaga risiko cedera rendah.</p>') +
      '</div><div class="card"><h2>' + ic('target',20) + ' Target Dewan</h2>' +
      '<p class="small">• Finis peringkat <b>' + state.board.targetPos + '</b> atau lebih baik (sekarang ' + userPos() + ')<br>' +
      '• Gaji ≤ ' + MG.fmtRp(state.board.wageBudget) + '/bulan (sekarang ' + MG.fmtRp(MG.monthlyWageBill(state, state.userClubId)) + ')<br>' +
      '• Menit pemain U-21: <b>' + state.youthMinutes + ' / ' + state.board.youthTarget + '</b> menit</p></div></div>';

    html += '<div class="card"><h2>' + ic('news',20) + ' Berita Terbaru</h2>' +
      state.news.slice(0, 5).map(newsHtml).join('') +
      '<button class="btn secondary small mt" data-act="nav" data-id="berita">Semua berita</button></div>';
    html += '<div class="card"><h2>' + ic('save',20) + ' Save</h2><p class="small muted mb">Otomatis tersimpan di perangkat ini setiap aksi.</p>' +
      '<div class="flex"><button class="btn secondary" data-act="export">Ekspor Save (JSON)</button>' +
      '<button class="btn secondary" data-act="new-game">Karier Baru</button></div></div>';
    return html;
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
  function newsHtml(n) {
    var icon = ic(n.kind === 'good' ? 'check' : n.kind === 'warn' ? 'alert' : n.kind === 'bad' ? 'ban' : n.kind === 'offer' ? 'briefcase' : 'info', 16);
    return '<div class="newsitem">' + icon + ' ' + esc(n.text) + '</div>';
  }
  function seasonSummaryHtml() {
    var s = state.seasonSummary;
    return '<div class="card" style="border-color:var(--accent2)"><h2>' + ic('flag',20) + ' Musim ' + s.season + ' Selesai</h2>' +
      '<p>Finis peringkat <b>' + s.position + '</b> (target ' + s.targetPos + ') — ' + (s.targetMet ? '<b class="good">target tercapai</b>' : '<b class="bad">target gagal</b>') + '<br>' +
      'Juara ' + esc(s.leagueName || 'liga') + ': <b>' + esc(s.champion ? club(s.champion).name : '-') + '</b>' +
      (s.cupWinner ? ' • Juara ' + esc(s.cupName || 'Piala') + ': <b>' + esc(club(s.cupWinner).name) + '</b>' : '') + '<br>' +
      ((s.continentalWinners || []).map(function (w) { return esc(w.name) + ': <b>' + esc(w.winner ? club(w.winner).name : '-') + '</b>'; }).join(' • ') + '<br>') +
      (s.bestPlayer ? 'Pemain Terbaik: <b>' + esc(s.bestPlayer.name) + '</b> (' + esc(s.bestPlayer.club) + ')<br>' : '') +
      (s.managerAward ? '<b class="good">Anda Manajer Terbaik Musim Ini.</b><br>' : '') +
      (s.topScorer ? 'Top skor: <b>' + esc(s.topScorer.name) + '</b> (' + esc(s.topScorer.club) + ', ' + s.topScorer.goals + ' gol)<br>' : '') +
      'Anggaran gaji: ' + (s.wageOk ? '<span class="good">terjaga</span>' : '<span class="bad">jebol</span>') +
      ' • Menit U-21: ' + s.youthMinutes + ' (' + (s.youthOk ? '<span class="good">tercapai</span>' : '<span class="bad">kurang</span>') + ')</p>' +
      (state.jobOffer ? '<p class="mt">' + ic('briefcase',20) + ' <b>' + esc(state.jobOffer.clubName) + '</b> menawarkan kursi manajer musim depan.</p>' +
        '<div class="flex mt"><button class="btn gold" data-act="next-season-job">Terima Tawaran &amp; Pindah</button>' +
        '<button class="btn secondary" data-act="next-season">Tetap di Sini</button></div>'
        : '<button class="btn mt" data-act="next-season">Mulai Musim ' + (state.season + 1) + '</button>') + '</div>';
  }

  // ---------- Skuat ----------
  function viewSkuat() {
    var squad = state.clubs[state.userClubId].squad.slice().sort(function (a, b) {
      return MG.POS_ORDER[a.pos] - MG.POS_ORDER[b.pos] || b.rating - a.rating;
    });
    var rows = squad.map(function (p) {
      var status = p.injury > 0 ? '<span class="badge red">Cedera ' + p.injury + ' pkn</span>'
        : p.suspension > 0 ? '<span class="badge red">Skorsing</span>'
        : p.loanFrom ? '<span class="badge gold">Pinjaman</span>' : '';
      return '<tr><td><b>' + esc(p.name) + '</b>' + (p.homegrown ? ' ' + ic('sprout',16) + '' : '') + '<br><span class="small muted">' + MG.dpos(p) + (p.number ? ' #' + p.number : '') + ' • ' + p.age + ' th • ' + esc(p.nat || 'IDN') + ' • kontrak ' + p.contract + ' musim</span></td>' +
        '<td>' + ratingBadge(p.rating) + '<br><span class="small muted">pot ' + p.potential + '</span></td>' +
        '<td>' + p.apps + ' main<br>' + p.goals + ' gol</td>' +
        '<td>Moral ' + Math.round(p.morale) + '<br>Bugar ' + Math.round(p.fitness) + '%</td>' +
        '<td>' + MG.fmtRp(p.wage) + '/bln<br><span class="small muted">nilai ' + MG.fmtRp(p.value) + '</span></td>' +
        '<td>' + status + '<br><button class="btn secondary small" data-act="player" data-id="' + p.id + '">Detail</button></td></tr>';
    }).join('');
    return '<div class="card"><h2>' + ic('users',20) + ' Skuat (' + squad.length + ' pemain)</h2>' +
      '<p class="small muted mb">Binaan akademi ditandai ikon tunas.  Rating terkalibrasi per liga: Eropa top sampai 95, ASEAN 58–82, kasta bawah Indonesia lebih rendah. Klik Detail untuk perpanjang kontrak, jual, atau lepas.</p>' +
      '<div class="tablewrap"><table><tr><th>Pemain</th><th>Rating</th><th>Statistik</th><th>Kondisi</th><th>Gaji/Nilai</th><th></th></tr>' + rows + '</table></div></div>';
  }
  function playerModal(p) {
    var html = '<p><b>' + esc(p.name) + '</b> • ' + p.pos + ' • ' + p.age + ' tahun' + (p.homegrown ? ' • binaan akademi ' + ic('sprout',16) + '' : '') + '</p>' +
      '<div class="mt">' + kpi([
        ['Rating', p.rating, 'Potensial ' + p.potential],
        ['Moral / Bugar', Math.round(p.morale) + ' / ' + Math.round(p.fitness) + '%'],
        ['Gaji', MG.fmtRp(p.wage) + '/bln', 'Kontrak ' + p.contract + ' musim'],
        ['Nilai Pasar', MG.fmtRp(p.value), 'Klausul lepas ' + MG.fmtRp(p.releaseClause)]
      ]) + '</div>' +
      '<h3>Atribut</h3>' + Object.keys(MG.ATTRS).map(function (k) { var v = MG.attrs(p)[k]; return '<div class="flex small"><span style="width:90px">' + MG.ATTRS[k] + '</span><div class="meter grow" style="margin:0"><i style="width:' + v + '%"></i></div><b style="width:28px;text-align:right">' + v + '</b></div>'; }).join('') +
      '<p class="small mt">Posisi ' + MG.dpos(p) + ' • Skill: ' + (p.skills && p.skills.length ? esc(p.skills.join(', ')) : 'belum ada') + '</p>' +
      scoutReportHtml(p) +
      '<p class="small muted mt">' + p.apps + ' penampilan, ' + p.goals + ' gol, ' + p.minutes + ' menit musim ini.' +
      (p.injury > 0 ? ' Cedera ±' + p.injury + ' pekan.' : '') + (p.loanFrom ? ' Pinjaman dari ' + esc(club(p.loanFrom).name) + ', opsi beli ' + MG.fmtRp(p.loanOption) + '.' : '') + '</p>' +
      '<div class="grid mt">' +
      '<button class="btn" data-act="extend" data-id="' + p.id + '">Perpanjang Kontrak +2 Musim (gaji +15%)</button>' +
      (p.loanFrom ? '<button class="btn gold" data-act="buy-loan" data-id="' + p.id + '">Tebus Opsi Beli ' + MG.fmtRp(p.loanOption) + '</button>' : '') +
      '<button class="btn secondary" data-act="list-player" data-id="' + p.id + '">' + (p.listed ? 'Batalkan Daftar Jual' : 'Masukkan Daftar Jual') + '</button>' +
      '<button class="btn danger" data-act="release" data-id="' + p.id + '">Lepas Gratis (pesangon 3 bulan gaji)</button></div>';
    modal = { title: 'Detail Pemain', html: html };
  }

  function scoutReportHtml(p) {
    var fx = MG.staffEffects(state);
    var verdict = p.potential - p.rating >= 8 ? 'prospek jangka panjang, jaga menit bermainnya'
      : p.rating >= 78 ? 'pemain kunci, pertahankan dengan kontrak aman'
      : p.age >= 33 ? 'veteran, pikirkan regenerasi posisinya'
      : p.morale < 45 ? 'moral rendah, beri menit atau peran lebih besar'
      : 'kontributor skuat yang stabil';
    return '<p class="small mt">' + ic('target', 16) + ' <b>Laporan pemandu bakat</b> (rating ' + fx.scout + '): ' + verdict +
      '. Kewarganegaraan ' + esc(p.nat || 'IDN') + (p.number ? ', nomor punggung ' + p.number : '') + '.</p>' +
      '<label>Bandingkan dengan rekan setim</label><div class="flex"><select id="compare-sel">' +
      state.clubs[state.userClubId].squad.filter(function (x) { return x.id !== p.id; })
        .sort(function (a, b) { return b.rating - a.rating; })
        .map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + ' (' + x.pos + ' ' + x.rating + ')</option>'; }).join('') +
      '</select><button class="btn secondary" style="width:auto" data-act="compare" data-id="' + p.id + '">Bandingkan</button></div>';
  }
  function compareModal(a, b) {
    function row(label, va, vb) {
      return '<tr><td class="muted">' + label + '</td><td><b>' + va + '</b></td><td><b>' + vb + '</b></td></tr>';
    }
    modal = { title: 'Perbandingan Pemain', html:
      '<div class="tablewrap"><table><tr><th></th><th>' + esc(a.name) + '</th><th>' + esc(b.name) + '</th></tr>' +
      row('Posisi / umur', a.pos + ' / ' + a.age, b.pos + ' / ' + b.age) +
      row('Rating', a.rating, b.rating) + row('Potensial', a.potential, b.potential) +
      row('Moral / bugar', Math.round(a.morale) + ' / ' + Math.round(a.fitness) + '%', Math.round(b.morale) + ' / ' + Math.round(b.fitness) + '%') +
      row('Main / gol', a.apps + ' / ' + a.goals, b.apps + ' / ' + b.goals) +
      row('Gaji / bulan', MG.fmtRp(a.wage), MG.fmtRp(b.wage)) +
      row('Nilai pasar', MG.fmtRp(a.value), MG.fmtRp(b.value)) +
      row('Kontrak', a.contract + ' musim', b.contract + ' musim') +
      '</table></div><button class="btn secondary mt" data-act="player" data-id="' + a.id + '">Kembali ke detail</button>' };
  }

  // ---------- Taktik ----------
  function viewTaktik() {
    var t = state.tactics;
    var picked = MG.applyLineupOverride(state, MG.pickXI(state.clubs[state.userClubId].squad, t.formation), t.formation);
    var power = MG.teamPower(picked.xi, t);
    var slots = MG.FORMATIONS[t.formation];
    var shape = MG.SHAPES[t.formation];
    var rowsHtml = picked.xi.map(function (e, i) {
      var sh = shape[i], p = e.player, off = MG.dpos(p) !== sh[0];
      return '<div class="pslot" style="left:' + sh[1] + '%;top:' + sh[2] + '%"><span class="shirt' + (off ? ' off' : '') + '">' + Math.round(MG.effRating(p, e.slot, sh[0])) + '</span>' +
        '<b>' + esc(p.name.split(' ').slice(-1)[0]) + '</b><small>' + sh[0] + '</small></div>';
    }).join('');
    function sel(id, label, options, val) {
      return '<div><label>' + label + '</label><select id="' + id + '">' + options.map(function (o) {
        return '<option value="' + o[0] + '"' + (val === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></div>';
    }
    var xiRows = picked.xi.map(function (e, i) {
      var benchOptions = state.clubs[state.userClubId].squad
        .filter(function (p) { return p.injury <= 0 && p.suspension <= 0; })
        .sort(function (a, b) { return b.rating - a.rating; })
        .map(function (p) { return '<option value="' + p.id + '"' + (p.id === e.player.id ? ' selected' : '') + '>' + esc(p.name) + ' (' + MG.dpos(p) + ' ' + p.rating + ')</option>'; }).join('');
      return '<tr><td><b>' + shape[i][0] + '</b></td><td><select data-lineup="' + i + '">' + benchOptions + '</select></td>' +
        '<td>' + Math.round(MG.effRating(e.player, e.slot, shape[i][0])) + '</td></tr>';
    }).join('');
    return '<div class="card"><h2>' + ic('tactics',20) + ' Taktik</h2>' +
      '<div class="grid grid2">' +
      sel('t-formation', 'Formasi', Object.keys(MG.FORMATIONS).map(function (f) { return [f, f]; }), t.formation) +
      sel('t-mentality', 'Mentalitas', [['bertahan','Bertahan'],['seimbang','Seimbang'],['menyerang','Menyerang']], t.mentality) +
      sel('t-pressing', 'Pressing (tinggi = peluang naik, stamina & kartu naik)', [['rendah','Rendah'],['sedang','Sedang'],['tinggi','Tinggi']], t.pressing) +
      sel('t-tempo', 'Tempo', [['lambat','Lambat'],['sedang','Sedang'],['cepat','Cepat']], t.tempo) +
      sel('t-line', 'Garis Pertahanan (tinggi = rentan serangan balik)', [['rendah','Rendah'],['sedang','Sedang'],['tinggi','Tinggi']], t.line) +
      sel('t-width', 'Lebar Permainan', [['sempit','Sempit'],['sedang','Sedang'],['lebar','Lebar']], t.width) +
      '</div>' +
      '<div class="mt">' + kpi([
        ['Kekuatan Serang', power.attack.toFixed(1)],
        ['Kekuatan Bertahan', power.defense.toFixed(1)],
        ['Biaya Stamina/Laga', Math.round(power.staminaCost) + ' poin']
      ]) + '</div>' +
      '<button class="btn mt" data-act="save-tactics">Simpan Taktik</button></div>' +
      '<div class="card"><h2>Tim per Kompetisi</h2>' + Object.keys(MG.COMP_NAMES).map(function (c) {
        return '<label>' + MG.COMP_NAMES[c] + '</label><select data-comp="' + c + '">' + Object.keys(MG.TEAM_NAMES).map(function (k) {
          return '<option value="' + k + '"' + (MG.teamFor(state, c) === k ? ' selected' : '') + '>' + MG.TEAM_NAMES[k] + '</option>';
        }).join('') + '</select>';
      }).join('') + '<p class="small muted mt">Tim B dan C disusun otomatis saat laga. Pilihan manual di bawah berlaku untuk Tim A.</p></div>' +
      '<div class="card"><h2>Starting XI Tim A</h2><div class="pitch2">' + rowsHtml + '</div>' +
      '<p class="small muted mt">Ganti pemain per posisi lewat daftar di bawah. Pemain di luar posisi alaminya kena penalti rating efektif.</p>' +
      '<div class="tablewrap"><table><tr><th>Posisi</th><th>Pemain</th><th>Rating Efektif</th></tr>' + xiRows + '</table></div>' +
      '<button class="btn secondary mt" data-act="auto-xi">Reset XI Otomatis Terbaik</button></div>' +
      '<div class="card"><h2>' + ic('dumbbell',20) + ' Fokus Latihan</h2><select id="training-focus">' +
      [['seimbang','Seimbang'],['pemuda','Pengembangan Pemuda'],['fisik','Fisik & Pemulihan'],['taktik','Taktik Tim']].map(function (o) {
        return '<option value="' + o[0] + '"' + (state.trainingFocus === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select><button class="btn mt" data-act="save-training">Simpan Fokus Latihan</button>' +
      '<p class="small muted mt">Kepala Pelatih rating ' + state.staff.headcoach.rating + ' memimpin latihan. Fokus pemuda mempercepat perkembangan U-21.</p></div>';
  }

  // ---------- Staff ----------
  function viewStaff() {
    var fx = MG.staffEffects(state);
    var effectText = {
      commercial: 'Nilai sponsor ×' + fx.sponsorMult.toFixed(2) + ', merchandise ×' + fx.merchMult.toFixed(2) + ', bonus okupansi ' + (fx.occupancyBonus >= 0 ? '+' : '') + Math.round(fx.occupancyBonus * 100) + '%',
      headcoach: 'Kecepatan perkembangan pemain ×' + fx.devMult.toFixed(2),
      assistant: 'Membantu latihan & moral skuat',
      gkcoach: 'Perkembangan kiper ×' + fx.gkDevMult.toFixed(2),
      fitness: 'Pemulihan stamina +' + Math.round(fx.staminaRecovery) + '/pekan',
      physio: 'Risiko cedera ×' + fx.injuryRisk.toFixed(2) + (fx.recoveryBonus ? ', pulih 1 pekan lebih cepat' : ''),
      scout: fx.scoutError === 0 ? 'Penilaian pemain akurat' : 'Penilaian pemain meleset ±' + fx.scoutError + ' rating',
      academy: 'Kualitas prospek akademi ±' + Math.round(fx.academyQuality),
      analyst: 'Bonus analisis lawan ' + (fx.analystBonus >= 0 ? '+' : '') + fx.analystBonus.toFixed(2) + ' serangan',
      ops: 'Biaya operasional ×' + fx.opsCostMult.toFixed(2) + ', kelelahan perjalanan ×' + fx.travelMult.toFixed(2)
    };
    var html = '<div class="card"><h2>' + ic('briefcase',20) + ' Staff Klub</h2><p class="small muted">Seperti klub asli: komersial diurus Direktur Komersial, latihan oleh Kepala Pelatih, cedera oleh tim medis, dan seterusnya. Efeknya nyata ke sistem game.</p></div>';
    MG.STAFF_ROLES.forEach(function (role) {
      var st = state.staff[role.key];
      var candidates = state.staffMarket.filter(function (s) { return s.role === role.key; })
        .sort(function (a, b) { return b.rating - a.rating; });
      html += '<div class="card"><div class="flex"><div class="grow"><h3 style="margin:0">' + esc(role.name) + '</h3>' +
        '<p class="small muted">' + esc(role.desc) + '</p></div>' + ratingBadge(st.rating) + '</div>' +
        '<p class="small">Reputasi ' + MG.staffInfo(st).rep + '/5' + (MG.staffInfo(st).skill ? ' • Skill: ' + esc(MG.staffInfo(st).skill) : '') + '</p>' +
        '<p class="mt"><b>' + esc(st.name) + '</b>, ' + st.age + ' tahun • gaji ' + MG.fmtRp(st.wage) + '/bulan • kontrak ' + st.contract + ' musim</p>' +
        '<p class="small good">Efek saat ini: ' + esc(effectText[role.key]) + '</p>' +
        '<details><summary>Ganti staff (pesangon 3 bulan gaji: ' + MG.fmtRp(st.wage * 3) + ')</summary>' +
        candidates.map(function (cand) {
          return '<div class="flex" style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="grow"><b>' + esc(cand.name) + '</b> ' + ratingBadge(cand.rating) +
            '<div class="small muted">Reputasi ' + MG.staffInfo(cand).rep + '/5' + (MG.staffInfo(cand).skill ? ' • ' + esc(MG.staffInfo(cand).skill) : '') + ' • ' + cand.age + ' tahun • gaji ' + MG.fmtRp(cand.wage) + '/bulan • kontrak ' + cand.contract + ' musim</div></div>' +
            '<button class="btn small" data-act="hire-staff" data-id="' + cand.id + '">Rekrut</button></div>';
        }).join('') + '</details></div>';
    });
    return html;
  }

  // ---------- Transfer ----------
  function viewTransfer() {
    var open = MG.transferWindowOpen(state);
    var fx = MG.staffEffects(state);
    var html = '<div class="card"><h2>' + ic('transfer',20) + ' Transfer</h2>' +
      '<p>Jendela transfer: ' + (open ? '<b class="good">TERBUKA</b>' : '<b class="warn">TUTUP</b> (pemain bebas transfer tetap bisa direkrut)') +
      '<br><span class="small muted">Dana: ' + MG.fmtRp(state.balance) + ' • Kepala Pemandu Bakat rating ' + fx.scout +
      (fx.scoutError ? ' (penilaian meleset ±' + fx.scoutError + ')' : ' (penilaian akurat)') + '</span></p>';
    if (state.pendingOffer) {
      html += '<div class="card" style="border-color:var(--accent2)"><h3>' + ic('briefcase',20) + ' Tawaran Masuk</h3><p>' + esc(state.pendingOffer.buyerName) +
        ' menawar <b>' + esc(state.pendingOffer.playerName) + '</b> sebesar <b>' + MG.fmtRp(state.pendingOffer.fee) + '</b>.</p>' +
        '<div class="flex mt"><button class="btn" data-act="accept-offer">Terima</button>' +
        '<button class="btn secondary" data-act="reject-offer">Tolak</button></div></div>';
    }
    html += '<label>Filter posisi</label><select id="transfer-filter">' +
      ['semua','GK','DF','MF','FW'].map(function (f) { return '<option value="' + f + '"' + (transferFilter === f ? ' selected' : '') + '>' + (f === 'semua' ? 'Semua posisi' : f) + '</option>'; }).join('') +
      '</select></div>';

    var recs = MG.scoutRecommendations(state);
    html += '<div class="card"><h2>' + ic('target',20) + ' Rekomendasi Pemandu Bakat</h2>' + recs.map(function (r) {
      var p = state.clubs[r.clubId].squad.find(function (x) { return x.id === r.playerId; });
      if (!p) return '';
      return transferRow(p, r.clubId, r.shownRating);
    }).join('') + '</div>';

    html += '<div class="card"><h2>' + ic('tag',20) + ' Pemain Bebas Transfer</h2>' +
      state.freeAgents.filter(function (p) { return transferFilter === 'semua' || p.pos === transferFilter; })
        .sort(function (a, b) { return b.rating - a.rating; })
        .map(function (p) { return transferRow(p, 'free', p.rating); }).join('') + '</div>';

    var market = [];
    state.leagueIds.forEach(function (clubId) {
      if (clubId === state.userClubId) return;
      state.clubs[clubId].squad.forEach(function (p) {
        if (transferFilter === 'semua' || p.pos === transferFilter) market.push({ p: p, clubId: clubId });
      });
    });
    market.sort(function (a, b) { return b.p.rating - a.p.rating; });
    if (state.transferLog && state.transferLog.length) {
      html += '<div class="card"><h2>' + ic('scroll',20) + ' Riwayat Transfer</h2>' + state.transferLog.slice(0, 15).map(function (t) {
        return '<p class="small">' + ic(t.dir === 'in' ? 'check' : 'arrow', 14) + ' <b>' + esc(t.name) + '</b> ' + esc(t.note) + ' — ' + MG.fmtRp(t.fee) + ' <span class="muted">(musim ' + t.season + ')</span></p>';
      }).join('') + '</div>';
    }
    html += '<div class="card"><h2>Pasar Pemain Liga</h2>' +
      market.slice(0, 40).map(function (x) { return transferRow(x.p, x.clubId, x.p.rating); }).join('') + '</div>';
    return html;
  }
  function transferRow(p, clubId, shownRating) {
    return '<div class="flex" style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="grow">' +
      '<b>' + esc(p.name) + '</b> ' + ratingBadge(shownRating) + ' <span class="small muted">pot ' + p.potential + '</span>' +
      '<div class="small muted">' + p.pos + ' • ' + p.age + ' th • ' + (clubId === 'free' ? 'Bebas transfer' : esc(club(clubId).name)) +
      ' • nilai ' + MG.fmtRp(p.value) + ' • gaji ' + MG.fmtRp(p.wage) + '/bln • kontrak ' + p.contract + ' musim</div></div>' +
      '<div style="display:grid;gap:6px"><button class="btn small" data-act="buy" data-club="' + clubId + '" data-id="' + p.id + '">Beli</button>' +
      (clubId !== 'free' ? '<button class="btn secondary small" data-act="loan" data-club="' + clubId + '" data-id="' + p.id + '">Pinjam</button>' : '') +
      '</div></div>';
  }
  function buyModal(clubId, playerId) {
    var p = clubId === 'free' ? state.freeAgents.find(function (x) { return x.id === playerId; })
      : state.clubs[clubId].squad.find(function (x) { return x.id === playerId; });
    if (!p) return;
    var suggestedFee = clubId === 'free' ? 0 : p.value;
    var suggestedWage = Math.round(p.wage * 1.15 / 1e6) * 1e6;
    modal = {
      title: 'Negosiasi: ' + p.name,
      html: '<p class="small muted">' + p.pos + ' • ' + p.age + ' th • rating ' + p.rating + ' (potensial ' + p.potential + ') • ' +
        (clubId === 'free' ? 'bebas transfer' : esc(club(clubId).name)) + '<br>Nilai pasar ' + MG.fmtRp(p.value) +
        ' • klausul lepas ' + MG.fmtRp(p.releaseClause) + ' • gaji sekarang ' + MG.fmtRp(p.wage) + '/bulan</p>' +
        '<label>Biaya transfer (Rp)</label><input id="buy-fee" type="number" value="' + suggestedFee + '" step="50000000" min="0">' +
        '<label>Tawaran gaji per bulan (Rp)</label><input id="buy-wage" type="number" value="' + suggestedWage + '" step="5000000" min="0">' +
        '<label>Durasi kontrak (musim)</label><select id="buy-years"><option>2</option><option selected>3</option><option>4</option><option>5</option></select>' +
        '<p class="small muted mt">Tawaran di bawah nilai pasar bisa ditolak klub. Membayar klausul lepas = otomatis diterima klub, tinggal sepakat gaji dengan pemain.</p>' +
        '<button class="btn mt" data-act="confirm-buy" data-club="' + clubId + '" data-id="' + p.id + '">Ajukan Tawaran</button>'
    };
  }

  // ---------- Keuangan ----------
  function viewKeuangan() {
    var c = club(state.userClubId);
    var wages = MG.monthlyWageBill(state, state.userClubId);
    var fx = MG.staffEffects(state);
    var html = '<div class="card"><h2>' + ic('wallet',20) + ' Keuangan</h2>' + kpi([
      ['Saldo', MG.fmtRp(state.balance)],
      ['Gaji Pemain+Staff', MG.fmtRp(wages) + '/bln', 'Beban terbesar klub'],
      ['Sponsor', state.sponsor ? MG.fmtRp(state.sponsor.perSeason) + '/musim' : 'Belum ada', state.sponsor ? state.sponsor.name + ', ' + state.sponsor.years + ' musim tersisa' : 'Pilih di tab Sponsor'],
      ['Apparel', state.apparel ? MG.fmtRp(state.apparel.perSeason) + '/musim' : 'Belum ada', state.apparel ? state.apparel.name : 'Pilih di tab Sponsor']
    ]) +
      '<p class="small muted mt">Hak siar liga cair 4 termin semusim. Sponsor &amp; apparel juga per termin. Tiket = kapasitas × okupansi × harga; okupansi dipengaruhi performa, harga, derby, dan Direktur Komersial (rating ' + fx.commercial + ').</p>' +
      '<label>Harga tiket kandang (Rp) — sekarang ' + MG.fmtRp(state.ticketPrice) + '</label>' +
      '<div class="flex"><input id="ticket-price" type="number" value="' + state.ticketPrice + '" step="5000" min="10000">' +
      '<button class="btn" style="width:auto" data-act="set-ticket">Simpan</button></div>' +
      '<p class="small muted">Harga terlalu tinggi menurunkan okupansi. Stadion ' + esc(c.stadium) + ' kapasitas ' + MG.fmtNum(c.cap) + '.</p></div>';
    html += '<div class="card"><h2>' + ic('shirt',20) + ' Jersey &amp; Sponsor</h2>' +
      '<div class="jersey" style="--club:' + c.color + '"><span class="jersey-club">' + esc(c.short) + '</span>' +
      '<span class="jersey-sponsor">' + esc(state.sponsor ? state.sponsor.name : 'TANPA SPONSOR') + '</span>' +
      '<span class="jersey-apparel">' + esc(state.apparel ? state.apparel.name : '-') + '</span></div>' +
      '<p class="small muted mt">Pratinjau sederhana: warna klub, sponsor utama di dada, apparel di bawah. Direktur Komersial rating ' + fx.commercial + ' memengaruhi nilai berikutnya.</p></div>';
    html += financeChartHtml();
    html += '<div class="card"><h2>Arus Kas Terakhir</h2>' +
      (state.financeLog.length ? state.financeLog.slice(0, 30).map(function (f) {
        return '<div class="flex" style="padding:7px 0;border-bottom:1px solid var(--line)"><div class="grow small">' + esc(f.label) + '</div>' +
          '<b class="' + (f.amount >= 0 ? 'good' : 'bad') + '">' + (f.amount >= 0 ? '+' : '') + MG.fmtRp(f.amount) + '</b></div>';
      }).join('') : '<p class="muted">Belum ada transaksi.</p>') + '</div>';
    return html;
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
    return '<div class="card"><h2>' + ic('chart',20) + ' Grafik Arus Kas</h2>' +
      '<div class="chart">' + bars + '</div>' +
      '<p class="small muted mt">' + log.length + ' transaksi terakhir, bersih <b class="' + (net >= 0 ? 'good' : 'bad') + '">' + MG.fmtRp(net) + '</b>. Hijau masuk, merah keluar.</p></div>';
  }

  // ---------- Kompetisi: klasemen, kontinental, jadwal, regulasi, trofi ----------
  function tabsHtml(tabs, current, act) {
    return '<div class="flex" style="gap:6px;overflow-x:auto;padding-bottom:4px">' + tabs.map(function (t) {
      return '<button class="badge ' + (current === t[0] ? 'green' : '') + '" data-act="' + act + '" data-id="' + t[0] +
        '" style="flex:1 0 auto;text-align:center;padding:10px 8px;min-height:44px">' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function tableHtml(table, league) {
    var reg = league ? league.reg : {};
    return '<div class="tablewrap"><table><tr><th>#</th><th>Klub</th><th>M</th><th>Mn</th><th>S</th><th>K</th><th>SG</th><th>Poin</th><th>Form</th></tr>' +
      table.map(function (t, i) {
        var zone = i === 0 ? '<span class="dot gold"></span>'
          : reg.promo && i < reg.promo ? '<span class="dot green"></span>'
          : reg.releg && i >= table.length - reg.releg ? '<span class="dot red"></span>'
          : i < 4 && league && league.tier === 1 ? '<span class="dot green"></span>' : '';
        return '<tr class="' + (t.id === state.userClubId ? 'me' : '') + '"><td>' + (i + 1) + ' ' + zone + '</td>' +
          '<td><div class="flex">' + badge(t.id, 26) + '<span>' + esc(club(t.id).name) + '</span></div></td>' +
          '<td>' + t.p + '</td><td>' + t.w + '</td><td>' + t.d + '</td><td>' + t.l + '</td>' +
          '<td>' + (t.gf - t.ga > 0 ? '+' : '') + (t.gf - t.ga) + '</td><td><b>' + t.pts + '</b></td>' +
          '<td class="small">' + t.form.slice(-5).join(' ') + '</td></tr>';
      }).join('') + '</table></div>' +
      '<p class="small muted mt"><span class="dot gold"></span> juara' +
      (reg.promo ? ' &nbsp;<span class="dot green"></span> zona promosi (' + reg.promo + ')' : ' &nbsp;<span class="dot green"></span> zona kontinental') +
      (reg.releg ? ' &nbsp;<span class="dot red"></span> zona degradasi (' + reg.releg + ' terbawah)' : '') + '</p>';
  }
  function viewKompetisi() {
    var html = '<div class="card"><h2>' + ic('trophy',20) + ' Kompetisi</h2>' +
      tabsHtml([['klasemen','Klasemen'],['kontinental','Piala & Kontinental'],['jadwal','Jadwal'],['regulasi','Regulasi'],['trofi','Trofi']], compTab, 'comp-tab') + '</div>';
    if (compTab === 'klasemen') {
      var sel = leagueSel || state.leagueId;
      var league = MG.LEAGUE_REG[sel];
      html += '<div class="card"><label>Lihat liga</label><select id="league-sel">' +
        MG.COUNTRIES.map(function (ct) {
          return ct.leagues.map(function (l) {
            return '<option value="' + l.id + '"' + (sel === l.id ? ' selected' : '') + '>' + esc(ct.name) + ' — ' + esc(l.name) + '</option>';
          }).join('');
        }).join('') + '</select>' +
        '<h2 class="mt">' + esc(league.name) + ' ' + state.season + '</h2>' +
        tableHtml(leagueTable(sel), league) + '</div>';
      var scorers = [];
      state.leagueIds.forEach(function (id) {
        if (!state.clubs[id]) return;
        state.clubs[id].squad.forEach(function (p) { if (p.goals > 0) scorers.push({ name: p.name, clubId: id, goals: p.goals }); });
      });
      scorers.sort(function (a, b) { return b.goals - a.goals; });
      html += '<div class="card"><h2>' + ic('ball',20) + ' Top Skor ' + esc(MG.userLeague(state).name) + '</h2>' +
        (scorers.length ? scorers.slice(0, 10).map(function (sc, i) {
          return '<p class="small">' + (i + 1) + '. <b>' + esc(sc.name) + '</b> (' + esc(club(sc.clubId).name) + ') — ' + sc.goals + ' gol</p>';
        }).join('') : '<p class="muted">Belum ada gol.</p>') + '</div>';
    } else if (compTab === 'kontinental') {
      html += '<div class="card"><h2>' + ic('medal',20) + ' ' + esc(state.cup.name) + '</h2>' +
        (state.cup.winner ? '<p>Juara: <b>' + esc(club(state.cup.winner).name) + '</b></p>'
          : !state.cup.qualified ? '<p class="muted">Tim Anda di kasta bawah tidak ikut piala ini musim ini.</p>'
          : '<p class="muted">Masih berjalan. Tim tersisa: ' + state.cup.alive.map(function (id) { return esc(club(id).name); }).join(', ') + '</p>') +
        cupResultsHtml(state.cup.results.slice(-8)) + '</div>';
      Object.keys(state.continental).forEach(function (cid) {
        var comp = state.continental[cid];
        html += '<div class="card"><h2>' + ic('globe',20) + ' ' + esc(comp.name) + '</h2>';
        if (comp.winner) html += '<p>Juara: <b>' + esc(club(comp.winner).name) + '</b></p>';
        else if (!comp.qualified) html += '<p class="muted">Tim Anda tidak lolos musim ini. Peserta: ' +
          comp.participants.map(function (id) { return esc(club(id).name); }).join(', ') + '.</p>';
        else if (comp.groups.length && !comp.alive.length) {
          html += '<p class="small muted mb">Fase grup. 2 teratas tiap grup lolos' + (comp.groups.length === 3 ? ' (juara grup + runner-up terbaik ke semifinal)' : '') + '.</p>';
          MG.groupTables(comp).forEach(function (t, gi) {
            html += '<h3>Grup ' + String.fromCharCode(65 + gi) + '</h3>' + tableHtml(t, null);
          });
        } else {
          html += '<p class="muted">Babak knockout. Tim tersisa: ' + comp.alive.map(function (id) { return esc(club(id).name); }).join(', ') + '</p>';
        }
        html += cupResultsHtml(comp.results.slice(-8)) + '</div>';
      });
    } else if (compTab === 'jadwal') {
      html += viewJadwal();
    } else if (compTab === 'regulasi') {
      html += viewRegulasi();
    } else if (compTab === 'trofi') {
      html += viewTrofi();
    }
    return html;
  }
  function viewRegulasi() {
    var league = MG.userLeague(state);
    var country = MG.userCountry(state);
    var reg = league.reg;
    function row(k, v) { return '<div class="flex" style="padding:7px 0;border-bottom:1px solid var(--line)"><div class="grow small muted">' + k + '</div><b class="small" style="text-align:right">' + v + '</b></div>'; }
    var html = '<div class="card"><h2>' + ic('scroll',20) + ' Regulasi ' + esc(league.name) + '</h2>' +
      row('Negara / kasta', esc(country.name) + ' / ' + league.tier) +
      row('Jumlah tim', state.leaguesState[league.id].clubIds.length + ' tim, double round-robin') +
      row('Poin', 'Menang 3, seri 1, kalah 0') +
      row('Tiebreaker klasemen', reg.tiebreak === 'h2h'
        ? 'Poin, head-to-head, selisih gol, gol memasukkan, kemenangan'
        : 'Poin, selisih gol, gol memasukkan, kemenangan') +
      row('Slot asing terdaftar', reg.foreignSlot >= 99 ? 'Tanpa batas khusus' : reg.foreignSlot + ' pemain') +
      row('Slot asing di lapangan', reg.foreignPlay >= 99 ? 'Tanpa batas khusus' : 'Maks ' + reg.foreignPlay + ' di starting XI') +
      (reg.u23Rule ? row('Pemain muda', esc(reg.u23Rule)) : '') +
      row('Batas skuad terdaftar', reg.squadLimit + ' pemain') +
      row('Jendela transfer', reg.transferWindows.map(function (w) {
        var bln = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
        return w[1] + ' ' + bln[w[0] - 1] + ' – ' + w[3] + ' ' + bln[w[2] - 1];
      }).join(' dan ')) +
      (reg.promo ? row('Promosi', reg.promo + ' tim teratas' + (reg.playoff ? ' (nyata: juara grup + playoff)' : '')) : '') +
      (reg.releg ? row('Degradasi', reg.releg + ' tim terbawah') : '') +
      row('Hadiah posisi', 'Pool ' + MG.fmtRp(reg.prizePool) + ' dibagi menurut peringkat') +
      row('Hak siar', 'Pool ' + MG.fmtRp(reg.tvPool) + '/musim, cair 4 termin') +
      (reg.continentalNote ? '<p class="small mt">' + esc(reg.continentalNote) + '</p>' : '') +
      '</div>';
    html += '<div class="card"><h2>' + ic('medal',20) + ' ' + esc(country.cup.name) + '</h2>' +
      '<p class="small">' + esc(country.cup.note) + '<br>Hadiah juara: <b>' + MG.fmtRp(country.cup.prize) + '</b></p></div>';
    Object.keys(state.continental).forEach(function (cid) {
      var def = MG.CONTINENTAL[cid];
      html += '<div class="card"><h2>' + ic('globe',20) + ' ' + esc(def.name) + '</h2>' +
        '<p class="small">' + esc(def.note) + '<br>Hadiah juara: <b>' + MG.fmtRp(def.prize) + '</b>' +
        (state.continental[cid].qualified ? '<br><b class="good">Tim Anda lolos musim ini.</b>' : '<br><span class="muted">Tim Anda tidak lolos musim ini.</span>') + '</p></div>';
    });
    html += '<div class="card"><h2>' + ic('calendar',20) + ' Kalender</h2>' +
      '<p class="small">Liga mingguan Agustus–Mei, piala dan kontinental tengah pekan, jeda internasional September, Oktober, November, Maret. Tidak ada laga liga dan kontinental di hari yang sama.</p></div>';
    return html;
  }
  function viewTrofi() {
    var html = '<div class="card"><h2>' + ic('trophy',20) + ' Kabinet Trofi</h2>';
    if (state.trophies.length) {
      html += state.trophies.map(function (t) {
        return '<p class="small">' + MG.trophySvg('cup', 28) + ' <b>' + esc(t.comp) + '</b> — musim ' + t.season + ' bersama ' + esc(club(t.clubId).name) + '</p>';
      }).join('');
    } else html += '<p class="muted small">Belum ada trofi. Juara liga, piala, atau kontinental akan tercatat di sini.</p>';
    html += '</div><div class="card"><h2>Penghargaan</h2>' + ((state.awards || []).length ? state.awards.slice(0, 30).map(function (a) {
      return '<div class="flex" style="padding:8px 0;border-bottom:1px solid var(--line)">' + MG.trophySvg(a.type, 36) + '<div class="grow small"><b>' + esc(a.title) + '</b> ' + a.season + '<br>' + esc(a.winner) + ' <span class="muted">• ' + esc(club(a.clubId).name) + '</span></div></div>';
    }).join('') : '<p class="muted small">Dibagikan di akhir musim.</p>') + '</div>' + achievementsHtml();
    if (state.championsLog.length) {
      html += '<div class="card"><h2>' + ic('scroll',20) + ' Riwayat Juara</h2>' +
        state.championsLog.slice(0, 40).map(function (h) {
          return '<p class="small">Musim ' + h.season + ' — ' + esc(h.comp) + ': <b>' + esc(club(h.winnerId) ? club(h.winnerId).name : h.winnerId) + '</b></p>';
        }).join('') + '</div>';
    }
    if (state.history.length) {
      html += '<div class="card"><h2>' + ic('flag',20) + ' Karier Anda</h2>' + state.history.map(function (h) {
        return '<p class="small">Musim ' + h.season + ': peringkat ' + h.position + ' ' + esc(h.leagueName || '') +
          (h.topScorer ? ', top skor ' + esc(h.topScorer.name) + ' (' + h.topScorer.goals + ' gol)' : '') +
          (h.managerAward ? ', Manajer Terbaik' : '') + '.</p>';
      }).join('') + '</div>';
    }
    return html;
  }
  function achievementsHtml() {
    var hist = state.history || [];
    var list = [
      ['Juara liga', state.trophies.some(function (t) { return t.comp === MG.userLeague(state).name; })],
      ['Finis 4 besar', hist.some(function (h) { return h.position <= 4; }) || userPos() <= 4],
      ['Juara piala / kontinental', state.trophies.length > 0],
      ['Promosi', hist.some(function (h) { return (h.promoted || []).indexOf(state.userClubId) >= 0; })],
      ['Keuangan sehat', state.balance > 30e9 * club(state.userClubId).econ],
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
      return '<p class="small">' + esc(club(r.homeId).name) + ' <b>' + r.homeGoals + '-' + r.awayGoals + '</b> ' + esc(club(r.awayId).name) +
        (r.penalties ? ' (pen. ' + r.penalties + ')' : '') + '</p>';
    }).join('') + '</div>';
  }
  function viewSponsor() {
    var com = state.staff.commercial, info = MG.staffInfo(com);
    var html = '<div class="card"><h2>' + ic('briefcase',20) + ' Manajer Sponsor</h2><p class="small">' + esc(com.name) + ' • rating ' + com.rating + ' • reputasi ' + info.rep + '/5' +
      (info.skill ? ' • ' + esc(info.skill) : '') + '</p><p class="small muted">Makin tinggi rating dan reputasinya, makin besar tawaran yang masuk.</p></div>';
    [['sponsor','Sponsor Utama'],['apparel','Apparel']].forEach(function (k) {
      var c = state[k[0]];
      html += '<div class="card"><h2>' + k[1] + '</h2>';
      if (c) html += '<p><b>' + esc(c.name) + '</b><br><span class="small muted">' + MG.fmtRp(c.perSeason) + '/musim • sisa ' + c.years + ' musim' +
        (c.bonus ? ' • bonus ' + MG.fmtRp(c.bonus) + ' bila finis ' + c.targetPos + ' besar' : '') + '</span></p>';
      else html += MG.sponsorOffers(state, k[0]).map(function (o) {
        return '<div class="flex" style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="grow"><b>' + esc(o.name) + '</b><div class="small muted">' +
          MG.fmtRp(o.perSeason) + '/musim • ' + o.years + ' musim • bonus ' + MG.fmtRp(o.bonus) + ' bila finis ' + o.targetPos + ' besar</div></div>' +
          '<button class="btn small" data-act="sign" data-club="' + k[0] + '" data-id="' + o.idx + '">Teken</button></div>';
      }).join('');
      html += '</div>';
    });
    return html;
  }
  function viewKlub() {
    var html = '<div class="card"><h2>' + ic('briefcase',20) + ' Klub</h2>' +
      tabsHtml([['staff','Staff'],['sponsor','Sponsor'],['keuangan','Keuangan'],['fasilitas','Fasilitas']], klubTab, 'klub-tab') + '</div>';
    if (klubTab === 'staff') html += viewStaff();
    else if (klubTab === 'sponsor') html += viewSponsor();
    else if (klubTab === 'keuangan') html += viewKeuangan();
    else html += viewFasilitas();
    return html;
  }

  // ---------- Jadwal ----------
  function viewJadwal() {
    var html = '<div class="card"><h2>' + ic('calendar',20) + ' Jadwal &amp; Hasil</h2><p class="small muted mb">Liga mingguan, piala dan kontinental tengah pekan, jeda internasional. Perjalanan tandang jauh menguras stamina.</p>';
    state.fixtures.forEach(function (md, idx) {
      var isNext = idx === state.matchdayIndex;
      html += '<h3>' + (isNext ? ic('play',14) + ' ' : '') + esc(md.label) + ' <span class="small muted">' + fmtDate(md.date) + '</span></h3>';
      if (!md.matches.length) { html += '<p class="small muted">Pasangan belum diundi.</p>'; return; }
      md.matches.forEach(function (m) {
        var mine = m.homeId === state.userClubId || m.awayId === state.userClubId;
        html += '<p class="small" style="' + (mine ? 'font-weight:700' : '') + '">' +
          esc(club(m.homeId).name) + ' ' + (m.played ? '<b>' + m.result.homeGoals + '-' + m.result.awayGoals + '</b>' : 'vs') + ' ' + esc(club(m.awayId).name) +
          ' <span class="muted">' + fmtDate(m.date || md.date) + ' ' + esc(m.time || '') + '</span></p>';
      });
    });
    return html + '</div>';
  }

  // ---------- Fasilitas ----------
  function viewFasilitas() {
    var names = {
      training: ['' + ic('dumbbell',20) + ' Fasilitas Latihan', 'Mempercepat perkembangan pemain.'],
      academy: ['' + ic('sprout',20) + ' Akademi', 'Prospek muda lebih bagus tiap musim, bersama Direktur Akademi.'],
      medical: ['' + ic('medical',20) + ' Fasilitas Medis', 'Menurunkan risiko cedera, bersama Kepala Medis.'],
      stadium: ['' + ic('building',20) + ' Stadion', 'Menaikkan okupansi dan kenyamanan suporter.'],
      commercial: ['' + ic('bag',20) + ' Area Komersial', 'Menaikkan penjualan merchandise, bersama Direktur Komersial.']
    };
    var html = '<div class="card"><h2>' + ic('building',20) + ' Fasilitas Klub</h2><p class="small muted">Level 1–5. Peningkatan butuh biaya dan 6 pekan pembangunan.</p></div>';
    Object.keys(names).forEach(function (key) {
      var level = state.facilities[key];
      var queued = state.facilityQueue.find(function (q) { return q.key === key; });
      html += '<div class="card"><div class="flex"><div class="grow"><h3 style="margin:0">' + names[key][0] + ' — Level ' + level + '/5</h3>' +
        '<p class="small muted">' + names[key][1] + '</p>' +
        '<div class="meter"><i style="width:' + level * 20 + '%"></i></div></div>' +
        (queued ? '<span class="badge gold">Dibangun, ' + queued.weeks + ' pekan lagi</span>'
          : level >= 5 ? '<span class="badge green">Maksimum</span>'
          : '<button class="btn small" data-act="upgrade" data-id="' + key + '">Upgrade ' + MG.fmtRp(level * 4e9 * club(state.userClubId).econ) + '</button>') +
        '</div></div>';
    });
    return html;
  }

  function viewBerita() {
    return '<div class="card"><h2>' + ic('news',20) + ' Berita &amp; Notifikasi</h2>' +
      (state.news.length ? state.news.map(newsHtml).join('') : '<p class="muted">Belum ada berita.</p>') + '</div>';
  }

  // ---------- Laporan laga ----------
  function showReport(report) {
    if (!report) { toast('Matchday selesai. Tim Anda tidak bermain di babak ini.'); return; }
    var res = report.res, m = report.match;
    var events = res.events.slice().sort(function (a, b) { return a.minute - b.minute; });
    var html = '<p class="small muted" style="text-align:center">' + esc(report.label) + ' • ' + fmtDate(report.date) + '</p>' +
      '<div class="flex mt">' + badge(m.homeId, 48) + '<div class="grow"><div class="scorebig">' + res.homeGoals + ' - ' + res.awayGoals + '</div>' +
      '<p style="text-align:center"><b>' + esc(club(m.homeId).name) + '</b> vs <b>' + esc(club(m.awayId).name) + '</b>' +
      (res.penalties ? '<br><span class="small muted">Adu penalti ' + res.penalties + '</span>' : '') + '</p></div>' + badge(m.awayId, 48) + '</div>' +
      '<div class="mt">' + kpi([
        ['xG', res.stats.xgH.toFixed(1) + ' - ' + res.stats.xgA.toFixed(1)],
        ['Tembakan', res.stats.shotsH + ' - ' + res.stats.shotsA, 'Tepat sasaran ' + res.stats.onH + ' - ' + res.stats.onA],
        ['Penguasaan Bola', res.stats.possH + '% - ' + (100 - res.stats.possH) + '%'],
        ['Pergantian', res.subs.filter(function (s) { return s.clubId === state.userClubId; }).length + ' pemain', 'Maks 5 dalam 3 jendela']
      ]) + '</div>' +
      '<p class="mt"><b>Kenapa hasilnya begitu?</b><br>' + esc(res.explanation) + '</p>';
    if (report.finance) {
      var f = report.finance;
      html += '<p class="small mt">' + ic('ticket',20) + ' ' + MG.fmtNum(f.attendance) + ' penonton (okupansi ' + Math.round(f.occupancy * 100) + '%)' +
        (f.derby ? ' — derby penuh!' : '') + '<br>Tiket ' + MG.fmtRp(f.ticketIncome) + ' + merchandise ' + MG.fmtRp(f.merch) +
        ' − operasional ' + MG.fmtRp(f.opsCost) + ' = <b class="' + (f.net >= 0 ? 'good' : 'bad') + '">' + MG.fmtRp(f.net) + '</b></p>';
    }
    if (report.travelCost) html += '<p class="small mt">' + ic('plane',20) + ' Biaya perjalanan tandang: ' + MG.fmtRp(report.travelCost) + '</p>';
    html += '<h3>Momen Penting</h3>' + (events.length ? events.map(function (e) {
      return '<div class="event ' + e.type + '"><span class="min">' + e.minute + '’</span><span>' + esc(e.text) + '</span></div>';
    }).join('') : '<p class="muted small">Laga berjalan tanpa momen besar.</p>');
    html += '<button class="btn mt" data-act="close-modal">Lanjut</button>';
    modal = { title: 'Laporan Pertandingan', html: html };
  }

  // ---------- Render & aksi ----------
  function render() {
    if (!state) { renderStart(); return; }
    var views = {
      beranda: viewBeranda, skuat: viewSkuat, taktik: viewTaktik,
      transfer: viewTransfer, kompetisi: viewKompetisi, klub: viewKlub, berita: viewBerita
    };
    renderShell((views[screen] || viewBeranda)());
    var tf = document.getElementById('transfer-filter');
    if (tf) tf.addEventListener('change', function () { transferFilter = tf.value; render(); });
    var ls = document.getElementById('league-sel');
    if (ls) ls.addEventListener('change', function () { leagueSel = ls.value; render(); });
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    if (act === 'pick-country') {
      draft.countryId = id;
      draft.leagueId = MG.COUNTRY_REG[id].leagues[0].id;
      draft.clubId = MG.LEAGUE_REG[draft.leagueId].clubIds[0];
      render();
    } else if (act === 'pick-league') {
      draft.leagueId = id;
      draft.clubId = MG.LEAGUE_REG[id].clubIds[0];
      render();
    } else if (act === 'pick-club') {
      draft.clubId = id; render();
    } else if (act === 'to-club') {
      draft.manager = (document.getElementById('in-manager') || {}).value.trim();
      draft.difficulty = (document.getElementById('in-diff') || {}).value;
      if (!draft.manager) { toast('Isi nama manajer dulu, bos.', true); return; }
      if (MG.LEAGUE_REG[draft.leagueId].clubIds.indexOf(draft.clubId) < 0) {
        draft.clubId = MG.LEAGUE_REG[draft.leagueId].clubIds[0];
      }
      draft.step = 2; render();
    } else if (act === 'to-sponsor') { draft.step = 3; render(); }
    else if (act === 'back-step') { draft.step = Math.max(1, draft.step - 1); render(); }
    else if (act === 'sign') { var sg = MG.signSponsor(state, el.getAttribute('data-club'), parseInt(id, 10)); if (sg.ok) save(); render(); toast(sg.msg, !sg.ok); }
    else if (act === 'comp-tab') { compTab = id; render(); }
    else if (act === 'klub-tab') { klubTab = id; render(); }
    else if (act === 'delete-old-save') { localStorage.removeItem(OLD_SAVE_KEY); render(); }
    else if (act === 'start-career') {
      state = MG.newCareer({ manager: draft.manager, difficulty: draft.difficulty, clubId: draft.clubId });
      screen = 'beranda'; save(); render();
      toast('Karier dimulai di ' + club(state.userClubId).name + '. Semangat, bos!');
    } else if (act === 'continue') { state = load(); screen = 'beranda'; render(); }
    else if (act === 'delete-save') { if (confirm('Hapus save? Tidak bisa dikembalikan.')) { localStorage.removeItem(SAVE_KEY); state = null; draft.step = 1; render(); } }
    else if (act === 'import') {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = function () {
        var rd = new FileReader();
        rd.onload = function () {
          var loaded = MG.parseSave(rd.result);
          if (!loaded) { toast('File save tidak valid.', true); return; }
          if (load() && !confirm('Timpa save yang sekarang?')) return;
          state = loaded; MG.syncLeagues(state); screen = 'beranda'; modal = null; save(); render(); toast('Save dimuat.');
        };
        if (inp.files[0]) rd.readAsText(inp.files[0]);
      };
      inp.click();
    }
    else if (act === 'new-game') {
      if (confirm('Mulai karier baru? Save sekarang akan dihapus.')) { localStorage.removeItem(SAVE_KEY); state = null; draft.step = 1; modal = null; render(); }
    } else if (act === 'nav') { screen = id; modal = null; render(); }
    else if (act === 'close-modal') { modal = null; render(); }
    else if (act === 'close-modal-bg') { if (ev.target === el) { modal = null; render(); } }
    else if (act === 'play') {
      if (state.seasonOver) { screen = 'beranda'; render(); return; }
      var report = MG.playNextMatchday(state);
      save(); render(); showReport(report); render();
    } else if (act === 'next-season' || act === 'next-season-job') {
      MG.nextSeason(state, act === 'next-season-job');
      screen = 'beranda'; save(); render();
      toast('Musim ' + state.season + ' dimulai!');
    } else if (act === 'player') {
      var p = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (p) { playerModal(p); render(); }
    } else if (act === 'compare') {
      var pa = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      var pb = state.clubs[state.userClubId].squad.find(function (x) { return x.id === document.getElementById('compare-sel').value; });
      if (pa && pb) { compareModal(pa, pb); render(); }
    } else if (act === 'extend') {
      var ex = MG.extendContract(state, id);
      if (ex.ok) { save(); playerModal(state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; })); }
      render(); toast(ex.msg, !ex.ok);
    } else if (act === 'list-player') {
      var p3 = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (p3) { p3.listed = !p3.listed; save(); playerModal(p3); render(); }
    } else if (act === 'release') {
      var p4 = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (p4 && confirm('Lepas ' + p4.name + ' gratis? Pesangon ' + MG.fmtRp(p4.wage * 3) + '.')) {
        var rl = MG.releasePlayer(state, id);
        if (rl.ok) { modal = null; save(); }
        render(); toast(rl.msg, !rl.ok);
      }
    } else if (act === 'buy-loan') {
      var p5 = state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; });
      if (p5 && p5.loanOption <= state.balance) {
        state.balance -= p5.loanOption;
        MG.logFinance(state, 'Tebus opsi beli ' + p5.name, -p5.loanOption);
        p5.loanFrom = null; p5.loanOption = 0; p5.contract = 3;
        save(); playerModal(p5); render(); toast(p5.name + ' resmi permanen!');
      } else toast('Dana tidak cukup untuk menebus opsi beli.', true);
    } else if (act === 'save-tactics') {
      state.tactics = {
        formation: document.getElementById('t-formation').value,
        mentality: document.getElementById('t-mentality').value,
        pressing: document.getElementById('t-pressing').value,
        tempo: document.getElementById('t-tempo').value,
        line: document.getElementById('t-line').value,
        width: document.getElementById('t-width').value
      };
      state.lineupOverride = {};
      save(); render(); toast('Taktik disimpan. XI disusun ulang otomatis, bisa diganti manual di bawah.');
    } else if (act === 'auto-xi') { state.lineupOverride = {}; save(); render(); }
    else if (act === 'save-training') {
      state.trainingFocus = document.getElementById('training-focus').value;
      save(); render(); toast('Fokus latihan disimpan.');
    } else if (act === 'hire-staff') {
      var r = MG.hireStaff(state, id);
      if (r.ok) save();
      render(); toast(r.msg, !r.ok);
    } else if (act === 'buy') { buyModal(el.getAttribute('data-club'), id); render(); }
    else if (act === 'confirm-buy') {
      var fee = parseFloat(document.getElementById('buy-fee').value) || 0;
      var wage = parseFloat(document.getElementById('buy-wage').value) || 0;
      var years = parseInt(document.getElementById('buy-years').value, 10);
      var res = MG.buyPlayer(state, el.getAttribute('data-club'), id, fee, wage, years);
      if (res.ok) { modal = null; save(); }
      render(); toast(res.msg, !res.ok);
    } else if (act === 'loan') {
      var lr = MG.loanPlayer(state, el.getAttribute('data-club'), id);
      if (lr.ok) save();
      render(); toast(lr.msg, !lr.ok);
    } else if (act === 'accept-offer') {
      var ar = MG.acceptOffer(state);
      if (ar.ok) save();
      render(); toast(ar.msg, !ar.ok);
    } else if (act === 'reject-offer') {
      state.pendingOffer = null; save(); render(); toast('Tawaran ditolak.');
    } else if (act === 'set-ticket') {
      var price = parseFloat(document.getElementById('ticket-price').value) || state.ticketPrice;
      MG.setTicketPrice(state, price);
      save(); render(); toast('Harga tiket kandang: ' + MG.fmtRp(state.ticketPrice) + '.');
    } else if (act === 'upgrade') {
      var ur = MG.upgradeFacility(state, id);
      if (ur.ok) save();
      render(); toast(ur.msg, !ur.ok);
    } else if (act === 'export') {
      var blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'manajer-garuda-save-musim' + state.season + '.json';
      a.click();
      URL.revokeObjectURL(a.href);
    }
  });

  document.addEventListener('change', function (ev) {
    var cmp = ev.target.closest('[data-comp]');
    if (cmp && state) { state.compTeam = state.compTeam || {}; state.compTeam[cmp.getAttribute('data-comp')] = cmp.value; save(); return; }
    var sel = ev.target.closest('[data-lineup]');
    if (!sel || !state) return;
    state.lineupOverride[sel.getAttribute('data-lineup')] = sel.value;
    save(); render();
  });

  // Mode demo untuk pratinjau/uji: ?demo=1 langsung membuat karier contoh.
  if (/[?&]demo=1/.test(location.search) && !load()) {
    state = MG.newCareer({ manager: 'Bos', difficulty: 'normal', clubId: 'persija', seed: 20261226, sponsor: MG.SPONSORS[0], apparel: MG.APPAREL[0] });
    save();
  }
  render();
})();
