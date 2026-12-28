# Manajer Garuda — Simulasi Manajer Klub Indonesia, ASEAN & Top Eropa

Game simulasi manajemen klub sepak bola berbasis web (HTML/CSS/JS statis).
Live: https://mendoll57.github.io/manajer-garuda/

## Cara main

Buka link di atas (HP portrait nyaman, desktop juga). Tanpa akun/instalasi.
Save otomatis di `localStorage` perangkat (save v2; save versi lama tidak bisa
dimigrasi karena struktur dunia berubah, game akan menawarkannya dihapus).

Alur awal 3 langkah: **pilih negara → liga/jenjang → klub → sponsor**.
Di dalam game 7 menu: Beranda, Skuat, Taktik, Kompetisi (Klasemen / Piala &
Kontinental / Jadwal / Regulasi / Trofi), Transfer, Klub (Staff / Keuangan /
Fasilitas), Berita. Tekan **Main Laga** untuk matchday berikutnya.

## Dunia game (upgrade 26 Des 2026 malam)

- **11 negara, 14 liga, 250 klub nyata, 6.284 pemain nyata, 238 logo asli**
  dari Wikipedia (diambil 26 Des 2026; 12 klub Liga 3/4 tanpa logo Wikipedia
  memakai monogram singkatan).
- **Indonesia 4 jenjang**: Super League (18), Championship (18),
  Liga Nusantara (24), Liga 4 (32 peserta nyata pilihan).
  Promosi-degradasi antar jenjang bekerja tiap musim.
- **ASEAN**: Malaysia Super League, Thai League 1, V.League 1,
  Singapore Premier League, Philippines Football League.
- **Top Eropa**: Premier League, La Liga, Serie A, Bundesliga, Ligue 1.
- Semua liga dunia disimulasikan tiap pekan (liga user simulasi penuh,
  liga lain simulasi cepat Poisson dari kekuatan klub), jadi klasemen,
  juara, dan slot kontinental musim depan selalu dinamis.

## Kompetisi & regulasi

- **Asia**: AFC Champions League Elite (16 tim Timur: Thailand 3, Malaysia 1,
  Jepang 4, Korea 3, China 3, Australia 1, Vietnam 1), AFC Champions League
  Two (Indonesia 1 = juara Super League, Singapura 2, Thailand/Vietnam/
  Malaysia/Filipina + juara piala), ASEAN Club Championship/Shopee Cup
  (Indonesia 2 = juara + runner-up). Format grup + knockout, hadiah juara
  USD 10 jt / 2,5 jt / ±500 rb.
- **Eropa**: UEFA Champions League 32 tim (Inggris/Spanyol 5, Italia/Jerman/
  Prancis 4 + juara piala + berikutnya), Europa League 16, Conference
  League 16. Format grup + knockout.
- **Piala domestik** tiap negara: I.League Cup (Piala Indonesia tidak digelar
  sejak 2018-19), Piala FA Malaysia, Thai FA Cup, Piala Vietnam,
  Singapore Cup, Copa Paulino Alcantara, FA Cup, Copa del Rey,
  Coppa Italia, DFB-Pokal, Coupe de France.
- **Regulasi per liga ditegakkan engine** dan ditampilkan di menu
  Kompetisi → Regulasi: jumlah tim, tiebreaker klasemen (head-to-head untuk
  Indonesia/Spanyol/Italia, selisih gol untuk Inggris/Jerman/Prancis/dll),
  slot asing terdaftar & di lapangan (Super League 11-9-7, Championship 3,
  Liga 3/4 tanpa asing, Spanyol 3 non-EU, dst), aturan pemain muda U-23/U-21,
  batas skuad, jendela transfer per liga, promosi/degradasi/playoff,
  pool hadiah & hak siar, slot kontinental.
- **Kalender dinamis**: liga mingguan Agu–Mei, piala & kontinental tengah
  pekan, jeda internasional Sep/Okt/Nov/Mar, tanpa bentrok tanggal.
- **Trofi & penghargaan**: kabinet trofi manajer, riwayat juara semua
  kompetisi, top skor, Pemain Terbaik, Manajer Terbaik, pencapaian.

## Sistem klub (semua liga)

Staff 10 peran (Direktur Komersial, Kepala Pelatih, Asisten, Pelatih Kiper,
Pelatih Fisik, Kepala Medis, Kepala Pemandu Bakat, Direktur Akademi,
Analis Data, Manajer Operasional) dengan efek nyata; taktik 8 formasi +
instruksi trade-off; XI manual; transfer negosiasi/klausul lepas/pinjaman/
bebas transfer/tawaran masuk dengan cek slot asing & batas skuad; kontrak;
cedera/moral/form/kelelahan/skorsing; akademi 3 prospek/musim; fasilitas
1–5; dewan dengan target posisi/gaji/menit U-21; ekonomi rupiah dengan
faktor skala per liga (Premier League jauh di atas Super League, Liga 4
jauh di bawah): hak siar & sponsor per termin, tiket kapasitas×okupansi×harga,
gaji beban terbesar, arus kas tercatat + grafik.
Simulasi laga xG Poisson + Elo, laporan momen, pergantian maks 5 dalam
3 jendela, penjelasan hasil.

## Kalibrasi & uji

- Rating: Eropa top maks 95, ASEAN 58–82, Super League inti 62–80,
  Liga 3/4 lebih rendah. Gaji mengikuti rating × faktor ekonomi liga.
- `node tests/sim-world.js`: simulasi Persija 3 musim (juara musim ke-3,
  lolos ASEAN Cup lalu ACL Two+ASEAN), Liga Nusantara 2 musim, Thailand
  2 musim, Arsenal 2 musim (UCL). Gol/laga 2,7–3,2, klasemen lengkap,
  0 bentrok tanggal, tiebreaker gd vs h2h terbukti beda hasil,
  save 1,0–1,8 MB, tanpa crash.
- Render headless portrait: layar pilih negara/liga dan dashboard rapi,
  console bersih, emoji UI 0 (ikon SVG saja).

## Penyederhanaan jujur

- Championship nyata 20 tim 2 grup triple round-robin + playoff; di game
  liga penuh 18 tim. Liga Nusantara nyata 24 tim 4 grup Nov–Feb; di game
  liga penuh. Liga 4 nyata berjenjang provinsi; di game 32 peserta nyata
  pilihan liga penuh.
- ACL Elite nyata 2026-27: 32 tim Barat+Timur fase liga; di game 16 tim
  Timur format grup. ACL Two nyata 32 tim; di game 16 Timur.
  Shopee Cup nyata 16 tim; di game 12. UCL/UEL/UECL nyata fase liga 36 tim;
  di game format grup 32/16/16.
- Wakil Asia Timur (Jepang/Korea/China/Australia) klub nyata tanpa skuat
  Wikipedia (pemain generate terkalibrasi, tanpa logo).
- Pemain Liga 3/4 dan sebagian klub ASEAN tanpa data skuat Wikipedia
  memakai pemain generate; yang nyata ditandai dari data.
- Klub AI tidak transfer antar-mereka; mata uang tampil rupiah semua
  (kurs tetap tercatat di data negara); staff fiktif.
- Logo hampir semua non-free/fair use milik klub: aman preview pribadi,
  berisiko merek bila dirilis publik/komersial. Lihat `CREDITS-DATA.md`.
  Riset regulasi lengkap: `REGULASI-RISET.md`.

## Struktur file

- `index.html`, `css/style.css`
- `js/data-clubs.js` + `js/data-real.js` — Indonesia Super League/Championship + skuat nyata
- `js/data-asean.js` — ASEAN + Liga Nusantara/Liga 4
- `js/data-europe.js` — 5 liga top Eropa
- `js/world.js` — registri negara/liga/regulasi/kontinental/ekonomi
- `js/generate.js`, `js/engine.js`, `js/state.js`, `js/ui.js`, `js/icons.js`, `js/utils.js`
- `assets/logos/` — logo klub Wikipedia (maks 160px, terkompresi)
- `tests/sim-world.js` — uji multi-negara; `tests/shots/` screenshot uji
- `tools/bundle.py` — bundle satu file (tidak dipakai untuk Pages)

Referensi algoritma (ide saja, kode ditulis sendiri): OpenFootManager
(GPLv3, tanpa kode diambil), The Open Model & football-match-prediction
(Elo→xG→Poisson, MIT), tournament-js/roundrobin (Berger, MIT).
