// i18n.js — V2.9.12 Bahasa Inggris opsional.
// Bahasa tersimpan global (localStorage) + per save (state.language).
// UI utama diterjemahkan lewat kamus frasa + pola template dinamis;
// nama klub/pemain/kompetisi resmi tidak diubah. String yang belum
// ada di kamus fallback Bahasa Indonesia apa adanya.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var KEY = 'manajer-garuda-language';
  MG.LANGUAGES = [
    { id: 'id', label: 'Bahasa Indonesia', short: 'ID' },
    { id: 'en', label: 'English', short: 'EN' }
  ];
  function valid(lang) { return lang === 'en' ? 'en' : 'id'; }
  MG.language = 'id';
  try {
    if (root.localStorage) MG.language = valid(root.localStorage.getItem(KEY));
  } catch (e) { /* localStorage opsional */ }
  MG.getLanguage = function (state) {
    if (state && state.language) return valid(state.language);
    return valid(MG.language);
  };
  MG.setLanguage = function (lang, state) {
    MG.language = valid(lang);
    if (state) state.language = MG.language;
    try { if (root.localStorage) root.localStorage.setItem(KEY, MG.language); } catch (e) {}
    if (root.document && root.document.documentElement)
      root.document.documentElement.lang = MG.language;
    return MG.language;
  };
  MG.ensureLanguage = function (state) {
    if (!state) return MG.language;
    if (!state.language) state.language = MG.language;
    state.language = valid(state.language);
    MG.language = state.language;
    if (root.document && root.document.documentElement)
      root.document.documentElement.lang = MG.language;
    return MG.language;
  };
  MG.locale = function () { return MG.language === 'en' ? 'en-GB' : 'id-ID'; };
  MG.fmtDateLocale = function (iso) {
    if (!iso) return '-';
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return String(iso);
    var days = MG.language === 'en'
      ? ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
      : ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    var months = MG.language === 'en'
      ? ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
      : ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    return days[d.getDay()] + ', ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  };

  // Kamus frasa UI utama (menu, button, label, kartu, tutorial, berita).
  var PHRASES = [
    ['Simulasi Manajer Sepak Bola', 'Football Manager Simulation'],
    ['Versi 3.0.1', 'Version 3.0.1'],
    ['Versi 3.1', 'Version 3.1'],
    ['Versi 3.2', 'Version 3.2'],
    ['Versi 3.14', 'Version 3.14'],
    ['Regression blueprint final (V3.14)', 'Final blueprint regression (V3.14)'],
    ['Versi 3.13', 'Version 3.13'],
    ['Versi 3.12', 'Version 3.12'],
    ['Cari Pemain satu halaman (V3.13)', 'Player Search in one page (V3.13)'],
    ['Komentar Pertandingan', 'Match Commentary'],
    ['Rating Tertinggi', 'Highest Rating'],
    ['Komentar', 'Commentary'], ['Perjalanan:', 'Travel:'],
    ['Versi 3.11', 'Version 3.11'],
    ['Versi 3.10', 'Version 3.10'],
    ['Versi 3.7', 'Version 3.7'],
    ['Versi 3.5', 'Version 3.5'],
    ['Versi 3.2.2', 'Version 3.2.2'],
    ['Versi 3.2.1', 'Version 3.2.1'],
    ['Tidak Dijual', 'Not for Sale'], ['Regulasi Skuat', 'Squad Regulations'],
    ['Juara Kompetisi', 'Competition Champions'], ['Hasil Kamu', 'Your Result'],
    ['Evaluasi Musim', 'Season Evaluation'], ['Top Skor', 'Top Scorer'],
    ['Perpanjang Kontrak', 'Extend Contract'], ['Ajukan Tawaran', 'Submit Offer'],
    ['Terima Counter', 'Accept Counter'], ['Dasar Reset XI', 'Reset XI Basis'],
    ['Delta latihan terakhir', 'Last training delta'],
    ['Atribut pemain', 'Player attributes'], ['Nilai Pasar', 'Market Value'],
    ['Kartu pelatih V3.0 aktif', 'Coach card V3.0 is active'],
    ['Perbaikan bug kritis: pinjaman, kiper & regenerasi AI (V3.8)', 'Critical fixes: loans, goalkeepers & AI regeneration (V3.8)'],
    ['Avatar, kewarganegaraan, lisensi, dan kartu pelatih bisa diatur di Karier/Pengaturan tanpa reset save.', 'Avatar, nationality, licence, and coach card can be edited in Career/Settings without resetting your save.'],
    ['Keuangan Pribadi & Aset', 'Personal Finance & Assets'],
    ['Keuangan Pribadi &amp; Aset', 'Personal Finance &amp; Assets'],
    ['Keuangan pribadi & aset manajer aktif', 'Personal finance & manager assets are active'],
    ['Saldo Pribadi', 'Personal Balance'],
    ['Kekayaan Bersih', 'Net Worth'],
    ['Gaji Pelatih', 'Coach Salary'],
    ['Arus Pasif', 'Passive Income'],
    ['Aset Dimiliki', 'Owned Assets'],
    ['Katalog Aset', 'Asset Catalogue'],
    ['Katalog & Kepemilikan', 'Catalogue & Ownership'],
    ['Katalog &amp; Kepemilikan', 'Catalogue &amp; Ownership'],
    ['Pasar Saham Klub', 'Club Share Market'],
    ['Saldo & Kepemilikan', 'Balance & Ownership'],
    ['Saldo &amp; Kepemilikan', 'Balance &amp; Ownership'],
    ['Statistik Live', 'Live Statistics'],
    ['Harga 1% per pekan', 'Price per 1% by week'],
    ['Riwayat Pribadi', 'Personal History'],
    ['Motor', 'Motorcycle'], ['Mobil', 'Car'],
    ['Sawah / Tanah', 'Rice Field / Land'],
    ['Rumah Kost', 'Boarding House'], ['Ruko', 'Shophouse'],
    ['Akademi Sepak Bola', 'Football Academy'],
    ['Saham Klub', 'Club Shares'],
    ['Dirikan Klub Sendiri', 'Found Your Own Club'],
    ['Klub saham', 'Share club'], ['Porsi saham', 'Share portion'],
    ['Nama klub sendiri', 'Your club name'],
    ['Warna klub', 'Club colour'],
    ['Logo di Jersey', 'Logo on the Jersey'],
    ['Belum punya aset', 'No assets yet'],
    ['Saldo pribadi belum cukup / batas tercapai.', 'Personal balance insufficient / limit reached.'],
    ['Jual Aset', 'Sell Asset'],
    ['Kembali ke layar judul', 'Back to title screen'],
    ['Anda belum melatih timnas. Kursi pelatih timnas hanya datang lewat undangan federasi selama karier, mengikuti rating manajer & peringkat FIFA.', 'You do not coach a national team yet. A national team job only comes via a federation invitation during your career, based on manager rating & FIFA ranking.'],
    ['Anda belum melatih timnas', 'You do not coach a national team yet'],
    ['Simulasi manajer klub Indonesia, ASEAN, Asia, Eropa & Amerika Selatan.', 'Football club manager simulation across Indonesia, ASEAN, Asia, Europe & South America.'],
    ['Pilih mode, negara, liga, lalu klub Anda.', 'Choose a mode, country, league, then your club.'],
    ['Karier tersimpan (3 slot)', 'Saved careers (3 slots)'],
    ['Buat Karier Baru', 'Create New Career'],
    ['Nama manajer', 'Manager name'],
    ['Mode karier', 'Career mode'],
    ['Tingkat kesulitan', 'Difficulty'],
    ['Opsi lanjutan', 'Advanced options'],
    ['Kode dunia', 'World code'],
    ['Simpan ke slot', 'Save to slot'],
    ['Ringkasan Karier', 'Career Summary'],
    ['Target Awal', 'Initial Target'],
    ['Slot Save', 'Save Slot'],
    ['Kursi pelatih Timnas Indonesia', 'Indonesia National Team job'],
    ['Undangan timnas datang selama karier mengikuti rating manajer & peringkat FIFA. Pantau di menu Timnas.', 'National team invitations arrive during your career based on manager rating & FIFA ranking. Watch the National Team menu.'],
    ['Mitra komersial tidak dipilih sekarang — negosiasinya hanya di dalam game setelah karier dimulai.', 'Commercial partners are not chosen now — negotiate them in-game after the career starts.'],
    ['Impor Save', 'Import Save'],
    ['Punya file ekspor JSON? Impor ke slot aktif', 'Have an exported JSON file? Import it to the active slot'],
    ['migrasi versi lama otomatis', 'old versions migrate automatically'],
    ['Gratis, tanpa akun, tersimpan otomatis di perangkat ini. Bisa dipasang sebagai PWA dan dimainkan offline.', 'Free, no account, autosaved on this device. Installable as a PWA and playable offline.'],
    ['Langkah', 'Step'],
    ['dari', 'of'],
    ['Ringkasan', 'Summary'],
    ['Identitas Pelatih', 'Coach Identity'],
    ['Preset Avatar', 'Avatar Preset'],
    ['Preview langsung. Tersimpan di save.', 'Live preview. Saved in your save.'],
    ['Wajah', 'Face'], ['Rambut', 'Hair'], ['Kulit', 'Skin'],
    ['Pakaian', 'Outfit'], ['Warna', 'Colour'], ['Aksesori', 'Accessory'],
    ['Kewarganegaraan', 'Nationality'],
    ['Tier Lisensi', 'Licence Tier'],
    ['Lisensi Grassroots', 'Grassroots Licence'],
    ['Lisensi C', 'C Licence'], ['Lisensi B', 'B Licence'],
    ['Lisensi A', 'A Licence'], ['Lisensi Pro', 'Pro Licence'],
    ['KARTU PELATIH', 'COACH CARD'],
    ['Unduh PNG', 'Download PNG'],
    ['Kursus Lisensi', 'Licence Course'],
    ['Perpanjang Kontrak', 'Extend Contract'],
    ['Ubah Avatar', 'Edit Avatar'],
    ['Selamat Datang', 'Welcome'],
    ['Tanda Tangan Kontrak', 'Contract Signing'],
    ['Kontrak Diperpanjang', 'Contract Extended'],
    ['Penyambutan Dewan & Suporter', 'Board & Supporter Welcome'],
    ['Momen Resmi', 'Official Moment'],
    ['Lewati', 'Skip'],
    ['Pamor', 'Fame'],
    ['Riwayat', 'History'],
    ['Belum ada trofi tercatat', 'No trophies recorded yet'],
    ['Musim pertama', 'First season'],
    ['Negara', 'Country'],
    ['Liga di', 'Leagues in'],
    ['Pilih Klub', 'Choose Club'],
    ['Cari klub / kota...', 'Search club / city...'],
    ['Klub terpilih', 'Selected club'],
    ['Lanjut ke ringkasan sebelum mulai.', 'Continue to the summary before starting.'],
    ['Tidak ada klub cocok', 'No matching clubs'],
    ['Coba kata kunci klub/kota lain, atau kosongkan pencarian.', 'Try another club/city keyword, or clear the search.'],
    ['Logo klub asli dari Wikipedia; pemain asli Wikipedia bila tersedia (rating dimodelkan). Status data ditampilkan apa adanya.', 'Real club crests from Wikipedia; real players from Wikipedia where available (ratings modelled). Data status is shown honestly.'],
    ['Target wajar', 'Fair target'],
    ['2 besar grup (promosi)', 'Top 2 in group (promotion)'],
    ['zona promosi', 'promotion zone'],
    ['papan atas', 'upper table'],
    ['Kapasitas', 'Capacity'],
    ['Kekuatan', 'Strength'],
    ['kapasitas', 'capacity'],
    ['kekuatan', 'strength'],
    ['koefisien liga', 'league coefficient'],
    ['promosi/degradasi antardivisi', 'promotion/relegation between divisions'],
    ['juara + kualifikasi kontinental', 'champion + continental qualification'],
    ['Status data', 'Data status'],
    ['Target resmi ditetapkan dewan', 'Official target set by the board'],
    ['Kesulitan', 'Difficulty'],
    ['Seed acak', 'Random seed'],
    ['Mulai Karier di', 'Start Career at'],
    ['Mulai', 'Start'],
    ['Klub Terpilih', 'Selected Club'],
    ['Bebas bereksperimen: tidak bisa dipecat, dana awal besar dan bisa ditambah, Editor Data tanpa batas. Rating tetap dicatat, tawaran klub hanya opsional.', 'Free experimentation: cannot be sacked, large top-up-able funds, unlimited Data Editor. Rating is still tracked, job offers are optional.'],
    ['Karier standar: tekanan dewan dan pemecatan berlaku. Rating manajer naik-turun mengikuti hasil dan menentukan kualitas tawaran klub.', 'Standard career: board pressure and sackings apply. Manager rating follows results and drives job offer quality.'],
    ['Karier dengan bab tujuan berurutan (bertahan, promosi/kualifikasi, piala, dinasti), event media/dewan, reward milestone, dan ayunan rating lebih besar.', 'Career with sequential objective chapters (survive, promotion/qualification, cup, dynasty), media/board events, milestone rewards, and bigger rating swings.'],
    ['Mudah', 'Easy'], ['Sulit', 'Hard'],
    // Navigasi & kerangka
    ['Beranda', 'Home'], ['Skuat', 'Squad'], ['Akademi', 'Academy'],
    ['Taktik', 'Tactics'], ['Keuangan', 'Finances'], ['Kompetisi', 'Competitions'],
    ['Jadwal', 'Fixtures'], ['Fasilitas', 'Facilities'], ['Berita', 'News'],
    ['Timnas', 'National Team'], ['Karier', 'Career'], ['Target Dewan', 'Board Targets'],
    ['Pengaturan', 'Settings'], ['Lainnya', 'More'], ['Menu Lainnya', 'More Menu'],
    ['Navigasi utama', 'Main navigation'], ['Main Laga', 'Play Match'],
    ['Karier Berakhir', 'Career Over'], ['Musim Selesai', 'Season Finished'],
    ['Cari pemain, klub, negara, kompetisi', 'Search players, clubs, countries, competitions'],
    ['Pencarian global', 'Global search'], ['Tutup', 'Close'],
    ['berita belum dibaca', 'unread news'],
    ['Save otomatis slot', 'Autosave slot'],
    ['Ekspor/impor ada di Pengaturan.', 'Export/import is in Settings.'],
    ['Tim', 'Team'], ['Klub', 'Club'], ['Sistem', 'System'],
    // Beranda
    ['Laga Berikutnya', 'Next Match'], ['Perlu Perhatian', 'Needs Attention'],
    ['Dana', 'Funds'], ['Posisi', 'Position'], ['Dewan', 'Board'],
    ['Gaji / Bulan', 'Wages / Month'], ['Belum main', 'Not played yet'],
    ['belum main', 'not played yet'],
    ['Sim 1 Pekan', 'Sim 1 Week'], ['Sim 4 Pekan', 'Sim 4 Weeks'],
    ['Berita Terbaru', 'Latest News'], ['Belum ada berita.', 'No news yet.'],
    ['Semua berita', 'All news'], ['Anda Dipecat', 'You Were Sacked'],
    ['Dewan mengakhiri karier Anda di', 'The board ended your career at'],
    ['Karier Baru', 'New Career'],
    ['Tim Anda tidak main di babak ini.', 'Your team does not play in this round.'],
    ['Semua beres, bos.', 'All clear, boss.'],
    ['Tidak ada yang perlu perhatian khusus. Fokus ke laga berikutnya.', 'Nothing needs special attention. Focus on the next match.'],
    ['tawaran kerja menunggu', 'job offers waiting'],
    ['negosiasi transfer menunggu keputusan', 'transfer negotiations awaiting a decision'],
    ['pemain meminta dijual', 'players asking to be sold'],
    ['pemain cedera/skorsing', 'players injured/suspended'],
    ['kontrak habis musim ini', 'contracts expiring this season'],
    ['slot sponsor kosong', 'empty sponsor slots'],
    ['Belum ada sponsor utama', 'No main sponsor yet'],
    ['Intake akademi baru', 'New academy intake'],
    ['prospek masuk U19', 'prospects joined the U19s'],
    ['pemain akademi siap promosi', 'academy players ready for promotion'],
    ['kontrak akademi akan habis', 'academy contracts expiring'],
    ['Undangan melatih timnas', 'National team invitation'],
    ['FIFA matchday dekat', 'FIFA matchday approaching'],
    ['belum valid untuk vs', 'not valid yet for vs'],
    ['Laga kontinental dekat', 'Continental match approaching'],
    ['Konferensi pers menunggu — Hadiri', 'Press conference waiting — Attend'],
    ['Saldo minus', 'Negative balance'],
    ['cek proyeksi & pinjaman dewan', 'check projections & board loan'],
    ['Kepercayaan dewan rendah', 'Low board confidence'],
    ['lainnya', 'more'],
    // Pengaturan & save
    ['Suara & Getaran', 'Sound & Vibration'],
    ['Bunyi gol, peluit akhir, dan getaran (bila perangkat mendukung).', 'Goal sounds, final whistle, and vibration (if supported).'],
    ['Suara', 'Sound'], ['Getaran', 'Vibration'], ['Nyala', 'On'], ['Mati', 'Off'],
    ['Autosave slot', 'Autosave slot'], ['setiap aksi', 'after every action'],
    ['Seed dunia', 'World seed'], ['Ekspor', 'Export'], ['Impor', 'Import'],
    ['Slot aktif', 'Active slot'], ['Bahasa', 'Language'],
    ['Tersimpan', 'Saved'], ['Menyimpan…', 'Saving…'], ['Gagal menyimpan', 'Save failed'],
    ['Tutorial 1 Menit', '1-Minute Tutorial'], ['Tutorial', 'Tutorial'],
    ['Lewati', 'Skip'], ['Kembali', 'Back'], ['Lanjut', 'Next'], ['Selesai', 'Done'],
    ['Kemajuan tutorial', 'Tutorial progress'],
    ['bisa dilewati dan dibuka lagi dari menu Lainnya.', 'can be skipped and reopened from the More menu.'],
    ['1. Pilih mode & klub', '1. Choose mode & club'],
    ['Normal untuk karier seimbang, Story untuk drama dan target bertahap, Sandbox untuk bebas bereksperimen. Lalu pilih negara, liga, dan klub yang mau Anda latih.', 'Normal for a balanced career, Story for drama and staged targets, Sandbox for free experimentation. Then choose the country, league, and club you want to manage.'],
    ['Lihat Karier', 'View Career'],
    ['2. Atur lineup', '2. Set your lineup'],
    ['Di Taktik, klik atau swipe kartu pemain di pitch untuk mengganti pemain dan posisi slot. Skema Tim A/B/C bisa beda per kompetisi supaya stamina dan moral terjaga.', 'In Tactics, tap or swipe a player card on the pitch to change the player and slot position. Team A/B/C schemes can differ per competition to protect stamina and morale.'],
    ['Buka Taktik', 'Open Tactics'],
    ['3. Mainkan pekan', '3. Play the week'],
    ['Tekan Main Laga untuk satu pekan, atau Sim 1/4 Pekan di Beranda untuk maju cepat. Sim cepat berhenti bila ada tawaran, undangan timnas, atau kontrak kritis yang perlu keputusan.', 'Press Play Match for one week, or Sim 1/4 Weeks on Home to move fast. Fast sim stops for offers, national invitations, or critical contracts needing a decision.'],
    ['Ke Beranda', 'Go Home'],
    ['4. Cari Pemain', '4. Player Search'],
    ['Satu halaman Cari Pemain: tab Jelajah, Prospek, Pasar, Negosiasi, dan Shortlist. Bid membuka negosiasi; harga dan gaji bergerak mengikuti menit bermain dan statistik.', 'One Player Search page: Explore, Prospects, Market, Negotiations, and Shortlist tabs. A bid opens negotiation; price and wages move with minutes and stats.'],
    ['Buka Cari Pemain', 'Open Player Search'],
    ['5. Jaga klub tetap sehat', '5. Keep the club healthy'],
    ['Pantau target dewan, keuangan, sponsor, dan kontrak yang akan habis. Autosave berjalan otomatis; status dan waktu simpan terakhir tampil di topbar.', 'Watch board targets, finances, sponsors, and expiring contracts. Autosave runs automatically; status and last save time show in the top bar.'],
    ['Cek Keuangan', 'Check Finances'],
    // Umum button/label
    ['Terima', 'Accept'], ['Tolak', 'Reject'], ['Batal', 'Cancel'],
    ['Ya, Lanjut', 'Yes, Continue'], ['Detail', 'Details'], ['Cari', 'Search'],
    ['Filter', 'Filter'], ['Muat lagi', 'Load more'], ['Semua', 'All'],
    ['Simpan', 'Save'], ['Hapus', 'Delete'], ['Lanjutkan', 'Continue'],
    ['kosong', 'empty'], ['rusak', 'corrupted'], ['dipecat', 'sacked'],
    ['Musim', 'Season'], ['musim', 'seasons'], ['Pekan', 'Week'], ['pekan', 'weeks'],
    ['Rating', 'Rating'], ['Posisi', 'Position'], ['Umur', 'Age'],
    ['Nilai', 'Value'], ['Gaji', 'Wage'], ['Kontrak', 'Contract'],
    ['Bugar', 'Fitness'], ['Prima', 'Prime'], ['Fit', 'Fit'],
    ['Cedera', 'Injured'], ['Skorsing', 'Suspended'], ['Lelah', 'Tired'],
    ['Moral rendah', 'Low morale'], ['Kelelahan', 'Exhausted'], ['Form bagus', 'Good form'],
    ['Dijual', 'Listed'], ['Minta Dijual', 'Wants Out'], ['Pinjaman', 'Loan'],
    ['Bintang', 'Star'], ['Wonderkid', 'Wonderkid'],
    ['th', 'yrs'],
    // Klasemen & kompetisi
    ['Klasemen', 'Standings'], ['Main', 'Played'], ['Poin', 'Points'],
    ['Menang', 'Won'], ['Seri', 'Drawn'], ['Kalah', 'Lost'],
    ['Gol', 'Goals'], ['Top Skor', 'Top Scorers'], ['Top Assist', 'Top Assists'],
    ['Fase Grup', 'Group Stage'], ['16 Besar', 'Round of 16'],
    ['Perempat Final', 'Quarter-finals'], ['Semifinal', 'Semi-finals'],
    ['Final', 'Final'], ['Juara', 'Champion'], ['Runner-up', 'Runner-up'],
    ['akan diundi', 'to be drawn'], ['Belum diundi', 'Not drawn yet'],
    ['Jelajah Negara', 'Explore Countries'], ['Kompetisi Saya', 'My Competitions'],
    ['Ranking Liga Dunia', 'World League Rankings'],
    ['Ranking Timnas FIFA', 'FIFA National Team Rankings'],
    ['Peringkat FIFA', 'FIFA Ranking'], ['Koefisien & Slot', 'Coefficients & Slots'],
    ['Piala Dunia', 'World Cup'], ['Liga Negara Lain', 'Other Leagues'],
    ['Grup', 'Group'], ['Babak', 'Round'], ['Hasil', 'Results'],
    ['Laga', 'Match'], ['Kandang', 'Home'], ['Tandang', 'Away'],
    ['Netral', 'Neutral'], ['Agregat', 'Aggregate'], ['Penalti', 'Penalties'],
    // Keuangan & sponsor
    ['Ringkasan', 'Summary'], ['Sponsor', 'Sponsors'], ['Riwayat', 'History'],
    ['Total Masuk', 'Total Income'], ['Total Keluar', 'Total Expenses'],
    ['Selisih', 'Difference'], ['Saldo', 'Balance'],
    ['Lihat Penawaran', 'View Offers'], ['Penawaran Masuk', 'Incoming Offers'],
    ['Perpanjang', 'Extend'], ['Ganti', 'Replace'], ['Nego', 'Negotiate'],
    ['Slot Komersial & Sponsor', 'Commercial & Sponsor Slots'],
    ['Sponsor Utama', 'Main Sponsor'], ['Kosong', 'Empty'],
    ['Nilai/musim', 'Value/season'], ['Sisa kontrak', 'Contract remaining'],
    ['Reputasi Klub', 'Club Reputation'], ['Slot Aktif', 'Active Slots'],
    ['Slot Kosong', 'Empty Slots'], ['Total Komersial', 'Total Commercial'],
    // Cari Pemain (V3.13 gabungan transfer/scouting/marketplace)
    ['Cari Pemain', 'Player Search'], ['Jelajah', 'Explore'],
    ['Prospek', 'Prospects'], ['Pasar', 'Market'],
    ['Cari Prospek', 'Find Prospects'], ['Pemain Tersedia', 'Available Players'],
    ['Ringkasan cari pemain', 'Player search summary'],
    ['Belum di-scout', 'Not scouted yet'],
    ['Potensial belum terungkap', 'Potential not revealed yet'],
    ['Jelajahi Negara', 'Explore Countries'], ['Negosiasi', 'Negotiations'],
    ['Pemain', 'Player'], ['Pemain Muda', 'Youth Players'],
    ['Shortlist', 'Shortlist'], ['Pinjam', 'Loan'], ['Bid', 'Bid'],
    ['Rekrut', 'Sign'], ['Jual', 'Sell'], ['Beli', 'Buy'],
    ['Harga', 'Price'], ['Tawaran', 'Offer'], ['Klub asal', 'Current club'],
    ['Bebas transfer', 'Free agent'], ['Jendela transfer', 'Transfer window'],
    ['terbuka', 'open'], ['tertutup', 'closed'],
    // Taktik/staff/akademi/fasilitas
    ['Formasi', 'Formation'], ['Mentalitas', 'Mentality'], ['Tempo', 'Tempo'],
    ['Pressing', 'Pressing'], ['Lebar', 'Width'], ['Garis', 'Line'],
    ['Bangku Cadangan', 'Bench'], ['Starting XI', 'Starting XI'],
    ['Ganti Pemain', 'Change Player'], ['Skema Tim', 'Team Scheme'],
    ['Staff Saya', 'My Staff'], ['Marketplace Staff', 'Staff Marketplace'],
    ['Latihan', 'Training'], ['Medis', 'Medical'], ['Stadion', 'Stadium'],
    ['Komersial', 'Commercial'], ['Level', 'Level'], ['Biaya', 'Cost'],
    ['Upgrade', 'Upgrade'], ['Pembangunan', 'Construction'],
    // Karier/dewan/berita
    ['Lemari Trofi', 'Trophy Cabinet'], ['Riwayat Karier', 'Career History'],
    ['Penghargaan', 'Awards'], ['Kepercayaan dewan', 'Board confidence'],
    ['Target', 'Target'], ['Progres', 'Progress'],
    ['Ringkasan Mingguan', 'Weekly Summary'], ['Berita Dunia', 'World News'],
    ['Rumor Transfer', 'Transfer Rumour'], ['Konferensi Pers', 'Press Conference'],
    ['Hadiri', 'Attend'], ['Pertanyaan', 'Question'], ['Dijawab', 'Answered'],
    ['Hubungan media', 'Media relations'],
    ['Laporan Pertandingan', 'Match Report'], ['Ringkasan Sim Cepat', 'Fast Sim Summary'],
    ['Tangani Sekarang', 'Handle Now'],
    ['Sim Berhenti: Keputusan Penting', 'Sim Stopped: Important Decision'],
    ['Selesaikan dulu, lalu sim bisa dilanjutkan.', 'Resolve it first, then the sim can continue.'],
    // Toast umum
    ['Tutorial dilewati. Bisa dibuka lagi dari menu Lainnya.', 'Tutorial skipped. Reopen it from the More menu.'],
    ['Tutorial selesai. Semangat, bos!', 'Tutorial done. Good luck, boss!'],
    ['Isi nama manajer dulu, bos.', 'Enter a manager name first, boss.'],
    ['Pilih klub dulu, bos.', 'Choose a club first, boss.'],
    ['Pemain tidak ditemukan.', 'Player not found.'],
    ['Semangat, bos!', 'Good luck, boss!'],
    ['dimulai di', 'started at'],
    ['Memuat data pemain asli', 'Loading real player data'],
    ['tidak bisa dimuat.', 'could not be loaded.'],
    ['Hapus save slot', 'Delete save slot'],
    ['Kembali ke menu utama? Karier tetap tersimpan di slot', 'Return to the main menu? Your career stays saved in slot'],
    ['Karier sekarang tersimpan di slot', 'Career now saved in slot'],
    ['File save tidak valid atau klub pengguna tidak ditemukan.', 'Invalid save file or user club not found.'],
    ['Save berhasil diimpor ke slot', 'Save imported to slot'],
    ['dan dimigrasi ke versi', 'and migrated to version'],
    ['Impor gagal', 'Import failed'],
    ['Penyimpanan gagal. Coba ekspor save dari Beranda sebagai cadangan, lalu periksa ruang penyimpanan perangkat.', 'Saving failed. Export your save from Home as a backup, then check device storage.'],
    // Frasa tambahan dari audit screenshot EN
    ['Penjaga Gawang', 'Goalkeeper'], ['Bek', 'Defenders'],
    ['Gelandang', 'Midfielders'], ['Penyerang', 'Forwards'],
    ['Kontrak habis', 'Contract expiring'], ['habis', 'expiring'],
    ['Notifikasi', 'Notifications'], ['Tandai Dibaca', 'Mark Read'],
    ['belum dibaca', 'unread'], ['Kategori', 'Category'], ['baru', 'new'],
    ['kabar rutin pekan ini masuk ringkasan mingguan setelah pekan selesai. Berita penting tetap langsung.', 'routine items this week go into the weekly summary after the week ends. Important news stays immediate.'],
    ['Selamat datang di', 'Welcome to'], ['Bos', 'Boss'],
    ['Target dewan musim ini', 'Board target this season'],
    ['musim ini', 'this season'], ['pekan ini', 'this week'],
    ['Pilih kompetisi', 'Choose competition'],
    ['Panas Terik', 'Scorching'], ['Peluang', 'Chance'],
    ['Mode Laga', 'Match Mode'], ['Mode Match', 'Match Mode'],
    ['Rating manajer awal', 'Initial manager rating'],
    ['hasil bagus menaikkan rating dan kualitas tawaran klub', 'good results raise your rating and job offer quality'],
    ['Pemula', 'Beginner'], ['Berkembang', 'Developing'],
    ['Profesional', 'Professional'], ['Legenda', 'Legend'],
    ['Elite Dunia', 'World Elite'], ['Terancam', 'At Risk'],
    ['Finis peringkat', 'Finish rank'], ['Finis', 'Finish'],
    ['kontrak habis musim ini', 'expiring contracts this season'],
    ['Semua Kompetisi', 'All Competitions'],
    ['Pilih', 'Choose'], ['Tampilkan', 'Show'], ['Sembunyikan', 'Hide'],
    ['Urutkan', 'Sort'], ['Terbaru', 'Latest'], ['Terlama', 'Oldest'],
    ['Belum ada', 'None yet'], ['Tidak ada', 'None'],
    ['Kembali ke', 'Back to'], ['Buka', 'Open'], ['Lihat', 'View'],
    ['Selengkapnya', 'Read more'], ['Baca', 'Read'],
    ['Bahasa Indonesia', 'Bahasa Indonesia'],
    ['1. Pilih mode & klub', '1. Choose mode & club'],
    ['klub yang mau Anda latih', 'club you want to manage'],
    ['Simulasi manajer klub Indonesia, ASEAN, Asia, Eropa &amp; Amerika Selatan.', 'Football club manager simulation across Indonesia, ASEAN, Asia, Europe &amp; South America.'],
    ['mis. Bos Sarah', 'e.g. Boss Sarah'], ['mis. garuda-2026', 'e.g. garuda-2026'],
    ['Cerah', 'Clear'], ['Berawan', 'Cloudy'], ['Hujan Deras', 'Heavy Rain'],
    ['Hujan', 'Rain'], ['Dingin', 'Cold'], ['Berangin Kencang', 'Strong Wind'],
    ['Kondisi ideal, tidak ada efek negatif.', 'Ideal conditions, no negative effects.'],
    ['Cuaca bersahabat, efek netral.', 'Friendly weather, neutral effect.'],
    ['Kondisi Laga', 'Match Conditions'], ['Kondisi laga berikutnya', 'Next match conditions'],
    ['Kondisi: Prima', 'Condition: Prime'], ['Kondisi: Fit', 'Condition: Fit'],
    ['Kondisi: Cedera', 'Condition: Injured'], ['Kondisi: Skorsing', 'Condition: Suspended'],
    ['Kondisi: Lelah', 'Condition: Tired'], ['Kondisi: Moral rendah', 'Condition: Low morale'],
    ['Kondisi: Kelelahan', 'Condition: Exhausted'], ['Kondisi: Form bagus', 'Condition: Good form'],
    ['Kondisi:', 'Condition:'], ['bugar', 'fitness'], ['moral', 'morale'], ['form', 'form'],
    ['Tutorial 1 menit', '1-Minute Tutorial'],
    ['Bahasa Inggris opsional', 'Optional English language'],
    ['Ekspor save JSON', 'Export save JSON'], ['Impor save JSON', 'Import save JSON'],
    ['Binaan akademi', 'Academy graduate'],
    ['Nomor Punggung', 'Shirt Number'], ['Nomor punggung', 'Shirt number'],
    ['Ubah nomor punggung', 'Change shirt number'],
    ['Nomor harus unik dalam skuat. Nomor yang sudah dipakai pemain lain tidak bisa dipilih.', 'Numbers must be unique within the squad. Numbers already used by another player cannot be selected.'],
    ['Stamina', 'Stamina'], ['Cedera', 'Injury'],
  ];
  // Urutkan frasa terpanjang dulu agar frasa spesifik menang.
  var SORTED = PHRASES.slice().sort(function (a, b) { return b[0].length - a[0].length; });
  MG.I18N_PHRASES = PHRASES;

  // Pola template dinamis (berita, label berangka, satuan).
  var PATTERNS = [
    [/Sisa kontrak ≤1 musim/g, 'Contract remaining ≤1 season'],
    [/\b1 pemain cedera\/skorsing\b/g, '1 player injured/suspended'],
    [/\b1 pemain\b/g, '1 player'],
    [/\b1 musim\b/g, '1 season'],
    [/\b1 pekan\b/g, '1 week'],
    [/Cedera (\d+) pkn\b/g, 'Injured $1 wks'],
    [/(\d+) pkn\b/g, '$1 wks'],
    [/Langkah (\d+) dari (\d+)/g, 'Step $1 of $2'],
    [/Musim (\d{4})/g, 'Season $1'],
    [/Pekan (\d+)/g, 'Week $1'],
    [/matchday (\d+)/gi, 'week $1'],
    [/(\d+) kontrak habis/g, '$1 expiring contracts'],
    [/(\d+) pemain/g, '$1 players'],
    [/(\d+) klub/g, '$1 clubs'],
    [/(\d+) liga/g, '$1 leagues'],
    [/(\d+) tawaran/g, '$1 offers'],
    [/(\d+) berita/g, '$1 news items'],
    [/(\d+) musim/g, '$1 seasons'],
    [/(\d+) pekan/g, '$1 weeks'],
    [/(\d+) th\b/g, '$1 yrs'],
    [/\/bln\b/g, '/mo'],
    [/\/bulan\b/g, '/month'],
    [/per musim/g, 'per season'],
    [/juara (\S+(?: \S+)?) musim/g, '$1 champion this season'],
    [/menang (\d+)-(\d+)/g, 'won $1-$2'],
    [/kalah (\d+)-(\d+)/g, 'lost $1-$2'],
    [/seri (\d+)-(\d+)/g, 'drew $1-$2'],
    [/gol ke-(\d+)/g, 'goal number $1'],
    [/menit (\d+)/g, 'minute $1'],
    [/peringkat (\d+)/g, 'rank $1'],
    [/posisi (\d+)/g, 'position $1'],
    [/target peringkat (\d+)/g, 'target rank $1'],
    [/kekuatan (\d+)/g, 'strength $1'],
    [/kapasitas ([\d.,]+)/g, 'capacity $1'],
    [/Sisa kontrak ≤1 musim/g, 'Contract remaining ≤1 season'],
    [/\+2 musim/g, '+2 seasons']
  ];
  MG.I18N_PATTERNS = PATTERNS;

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  MG.translateText = function (text) {
    if (MG.language !== 'en' || text == null) return text;
    var out = String(text);
    // Hasil penggantian dilindungi placeholder agar tidak diterjemahkan
    // ulang (mis. "Main navigation" tidak menjadi "Played navigation").
    var held = [];
    function hold(replacement) {
      held.push(replacement);
      return '\uE000' + (held.length - 1) + '\uE001';
    }
    PATTERNS.forEach(function (p) {
      out = out.replace(p[0], function () {
        var args = arguments;
        var rep = p[1].replace(/\$(\d)/g, function (m, n) {
          return args[Number(n)] || '';
        });
        return hold(rep);
      });
    });
    SORTED.forEach(function (pair) {
      if (out.indexOf(pair[0]) < 0) return;
      // Frasa satu kata memakai batas kata agar tidak merusak nama
      // klub/pemain yang mengandung potongan kata yang sama.
      if (/^[\wÀ-ÿ-]+$/.test(pair[0])) {
        out = out.replace(new RegExp('\\b' + escapeRe(pair[0]) + '\\b', 'g'),
          function () { return hold(pair[1]); });
      } else {
        out = out.split(pair[0]).join(hold(pair[1]));
      }
    });
    return out.replace(/\uE000(\d+)\uE001/g, function (m, n) {
      return held[Number(n)] || '';
    });
  };
  MG.t = function (text) { return MG.translateText(text); };

  // Terjemahkan teks di antara tag + atribut aria-label/title/placeholder.
  // Nilai atribut lain (data-*, value, href, class) tidak disentuh agar
  // logika game dan nama resmi tetap utuh.
  MG.translateHtml = function (html) {
    if (MG.language !== 'en' || !html) return html;
    var out = String(html).replace(
      /(aria-label|title|placeholder|alt)="([^"]*)"/g,
      function (m, attr, val) { return attr + '="' + MG.translateText(val) + '"'; });
    out = out.split(/(<[^>]+>)/g).map(function (part) {
      if (!part || part.charAt(0) === '<') return part;
      return MG.translateText(part);
    }).join('');
    return out;
  };

  // Audit cakupan: hitung kata penanda Bahasa Indonesia yang tersisa
  // pada sampel teks UI sesudah terjemahan (makin kecil makin lengkap).
  var ID_MARKERS = ['yang','dan','untuk','dengan','tidak','dari','pada','atau',
    'musim','pekan','pemain','klub','berita','target','dewan','kontrak',
    'gaji','nilai','posisi','umur','negara','liga','juara','menang','kalah'];
  MG.i18nCoverage = function (samples) {
    var total = 0, remaining = 0;
    (samples || []).forEach(function (s) {
      var words = String(s).toLowerCase().match(/[a-z]+/g) || [];
      total += words.length;
      var translated = MG.translateText(s).toLowerCase();
      ID_MARKERS.forEach(function (w) {
        var hits = translated.match(new RegExp('\\b' + escapeRe(w) + '\\b', 'g'));
        if (hits) remaining += hits.length;
      });
    });
    return { phrases: PHRASES.length, patterns: PATTERNS.length,
      sampleWords: total, remainingIdMarkers: remaining,
      coveragePct: total ? Math.round(1000 * (1 - remaining / total)) / 10 : 100 };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
