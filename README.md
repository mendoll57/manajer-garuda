# Manajer Garuda — Simulasi Manajer Klub Indonesia, ASEAN, Asia, Eropa, Amerika Selatan

Game simulasi manajemen klub sepak bola berbasis web (HTML/CSS/JS statis),
dibangun dari analisis Soccer Manager 2027 (itch.io) + masukan perbaikan:
kalibrasi realistis, staff seperti klub asli, ekonomi masuk akal, taktik berdampak.

## Cara main

Buka `index.html` langsung di browser (HP portrait nyaman, desktop juga).
Tidak perlu internet, akun, atau instalasi. Save otomatis di IndexedDB
perangkat (save lama dari localStorage dimigrasi otomatis); ada tombol ekspor save JSON di Beranda.

Alur: buat karier bertahap (mode → negara → liga → klub, plus nama manajer,
kesulitan, seed, slot) → kelola
skuat, taktik, staff, transfer, keuangan → negosiasikan sponsor di dalam game → tekan
**Main Laga** untuk simulasi matchday berikutnya → baca laporan pertandingan
(momen menit-per-menit, xG, penjelasan hasil, keuangan laga) → kejar target
dewan sampai akhir musim → musim berikutnya (promosi/degradasi, akademi,
kontrak, penawaran sponsor yang dinegosiasikan manajer, tawaran klub lain).

Mode pratinjau: `index.html?demo=1` langsung membuat karier contoh Persija.

## Revisi 26 Des 2026 (arahan bos)

- UI redesign anti-slop: tanpa emoji, ikon SVG satu bobot stroke, satu aksen
  hijau lapangan, tokens konkret di `DESIGN-SYSTEM.md`.
- Logo dan data nama klub/pemain dikurasi dari sumber publik; sumber dan lisensi
  perlu diperiksa per aset. Logo yang hanya tersedia dengan fair-use/non-free
  tidak otomatis bebas digunakan ulang. Data pemain/rating adalah snapshot
  historis dan rating game dikalibrasi, bukan rating resmi.
- Eksplorasi baru: form 5 laga + head-to-head, laporan pemandu bakat per
  pemain, bandingkan pemain, grafik arus kas, pratinjau jersey sponsor,
  riwayat transfer, pencapaian manajer.

## Manajer Garuda V2 (rilis inti playable)

Peningkatan terintegrasi di atas sistem existing (tanpa rewrite, data & fitur
lama dipertahankan):

- **PWA penuh**: `manifest.webmanifest`, service worker offline cache + toast
  pembaruan (`sw.js`, `js/pwa.js`), meta iOS (`apple-mobile-web-app-capable`,
  status bar, judul), `viewport-fit=cover`, safe-area, `100dvh`, target sentuh
  ≥44px, ikon SVG prosedural. Workflow deploy menyalin aset PWA ke Pages.
- **Responsif semua ukuran**: HP (bottom nav), tablet, dan desktop (nav atas
  melebar, grid 2-3 kolom, lebar konten bertahap 1020/1180/1280px).
- **CRUD eksplisit** (`js/crud.js`): create/read/update/delete tervalidasi
  untuk pemain, staff, metadata klub (override tersimpan di save), dan koleksi
  generik (berita/arus kas/riwayat transfer/penghargaan), lengkap dengan
  safeguard (skuat utama ≥14, staff inti tidak bisa dihapus tanpa pengganti,
  klub liga tidak bisa dihapus). Terlihat sebagai menu **Editor** di game.
- **Save multi-slot**: 3 slot (slot 1 memakai key lama), ekspor/impor JSON,
  migrasi save versi lama otomatis ke versi 3 (`MG.migrateSaveData`).
- **Seed deterministik**: seed dunia bisa diisi saat buat karier; simulasi
  reproduksibel per seed (termasuk rekomendasi scout, tidak lagi `Math.random`).
- **Sponsor hanya in-game**: tidak ada sponsor/apparel di onboarding;
  negosiasi tetap di menu Keuangan setelah karier berjalan.
- **Dunia latar** (`js/world.js`): klub AI bertransfer antar-mereka selama
  jendela (kebijakan klub kuat vs klub kecil berbeda), rumor transfer,
  pergantian pelatih AI, takeover/kesulitan finansial, dan 17 liga/kompetisi
  dunia (ASEAN, Asia, Eropa, UCL, ACL, Timnas) sebagai koefisien + pemimpin
  yang bergerak tiap pekan di menu Berita.
- **Scouting fog-of-war**: rating/potensi pemain lawan samar (`??` / rentang)
  sampai di-scout; penugasan scout per klub target di menu Transfer
  mengungkap atribut bertahap mengikuti kualitas Kepala Pemandu Bakat,
  termasuk deteksi wonderkid.
- **Laporan laga**: statistik xG/tembakan/penguasaan/pelanggaran/kartu,
  grafik momentum per 5 menit, momen menit-per-menit, penjelasan hasil.

### Menjalankan & menguji

```bash
python3 -m http.server 8000   # lalu buka http://localhost:8000
node tests/competition-smoke.js
node tests/crud-world.js
node tests/sim-season.js
node tests/live-match.js
node tests/manager-modes.js
```

Deploy: push ke `main` memicu GitHub Actions → GitHub Pages (aset PWA ikut
tersalin). Service worker butuh HTTPS atau localhost.

## Manajer Garuda V2.1 (live match)

- **Mode pertandingan** dipilih di Beranda sebelum menekan Main Laga dan
  tersimpan di save: **Instant Result**, **Key Highlights** (gol, penalti,
  peluang besar, kartu, cedera, pergantian), **Extended Highlights**
  (+ tembakan, penyelamatan, pelanggaran, bola mati), **Full Match**
  (+ denyut momentum tiap 5 menit).
- **Layar live menit-per-menit** (`js/live.js`): jam, skor, komentar,
  statistik live (penguasaan bola, tembakan, tepat sasaran, xG, pelanggaran,
  kartu), dan bar momentum. Kontrol **play/pause, kecepatan 1x/2x/4x,
  lewati ke akhir**, plus penyesuaian mentalitas yang berlaku mulai laga
  berikutnya. Timer dibersihkan saat pindah layar/selesai, dan
  `prefers-reduced-motion` membuat tayangan mulai dalam keadaan pause.
- **Deterministik & anti dobel**: matchday diproses tepat sekali lewat jalur
  yang sama dengan Instant Result, lalu hasilnya diungkap bertahap — hasil
  live identik dengan instant untuk seed/state yang sama (teruji).
- **Rating pemain per laga** kedua tim (4,0–10,0, satu desimal) dari gol,
  assist, kartu, clean sheet, dan kontribusi peluang, dengan **MOTM**
  ditandai; tampil sementara saat live dan lengkap di laporan akhir.
- **Heatmap** tim dan pemain terbaik (grid 4×5) diturunkan deterministik
  dari posisi, momentum, dan lokasi peluang, lengkap dengan ringkasan teks
  aksesibel.
- **Editor eksekutor bola mati** di menu Taktik: penalti, tendangan bebas,
  dan sepak pojok (default skill terbaik, persisten di save, migrasi save
  lama otomatis). Eksekutor terpilih benar-benar menendang/mengirim bola
  mati di engine dan skill-nya menggeser xG peluang tersebut; assist kini
  tercatat ke statistik musim pemain.

## Manajer Garuda V2.2 (data dunia, mode & rating manajer)

- **Onboarding bertahap**: Mode → Negara → Liga → Klub (grid hanya klub liga
  terpilih, ada pencarian klub/kota dan navigasi kembali). Sponsor tetap
  tidak muncul di onboarding.
- **Katalog 18 negara / 20 liga / 331 klub** (`js/data-world.js`): Indonesia
  (Super League, Championship, Liga Nusantara), Malaysia, Thailand, Vietnam,
  Singapura, Filipina, Jepang, Korea Selatan, Arab Saudi, Australia, Inggris,
  Spanyol, Italia, Jerman, Prancis, Belanda, Portugal, Belgia. Nama klub
  asing adalah snapshot semi-real musim 2025/26 dari pengetahuan publik
  (Wikipedia/Wikidata sebagai rujukan nama); pemain liga asing **generated**
  dengan generator nama per negara, bukan pemain asli.
- **Karier liga asing playable**: musim satu liga penuh (fixture, tabel, piala
  domestik generik, finansial diskalakan koefisien liga, transfer dalam liga
  + free agent, target dewan, transisi musim, label kualifikasi kontinental
  empat besar). Promosi/degradasi hanya di piramida Indonesia; divisi bawah
  liga asing belum playable. Hanya liga tujuan yang diinstansiasi agar save
  tetap ramping (liga lain dibuat saat pindah klub).
- **Badge prosedural**: klub tanpa logo berlisensi bebas (seluruh Liga
  Nusantara + klub asing) memakai badge perisai SVG buatan game — warna klub,
  inisial, tahun berdiri — bukan kotak inisial polos. Label "Belum
  diverifikasi" diganti status data jujur (real/semi-real/generated).
  Tidak ada scraping Google Images atau database proprietary FIFA/PSSI;
  rincian lisensi per kelompok logo ada di `CREDITS-DATA.md`.
- **Rating manajer** (`js/manager.js`): profil persisten 0-100 + grade,
  reputasi, rekor, win%, poin per laga, trofi, menit pemain muda, disiplin
  finansial, kepercayaan dewan, riwayat per musim dan log pergerakan rating.
  Rating berubah tiap laga (hasil vs ekspektasi Elo) dan akhir musim (posisi
  vs target, trofi, promosi/degradasi, pemecatan). Tampil di Beranda dan menu
  **Karier** baru.
- **Tiga mode permainan**: **Sandbox** (tidak bisa dipecat, dana awal 3x dan
  bisa ditambah bebas, Editor Data tanpa batas), **Normal** (tekanan dewan &
  pemecatan standar), **Story** (5 bab objektif — Bertahan, Naik Kelas,
  Pemburu Piala, Juara Liga, Dinasti — dengan event naratif, reward
  milestone, dan ayunan rating 1,4x). Mode tersimpan di save; save lama
  dimigrasi ke Normal dengan rating disemai dari riwayat.
- **Tawaran kerja berbasis rating**: muncul tengah musim dan akhir musim;
  rating tinggi membuka klub/liga lebih besar dengan gaji & budget transfer
  lebih baik, rating rendah hanya klub kecil atau tidak ada tawaran.
  Menerima tawaran benar-benar memindahkan karier (skuat, kalender, dewan,
  finansial liga tujuan) sambil membawa rating dan riwayat.
- **Perbaikan bug modal**: tombol "Lanjut"/tutup (X) pada modal laporan
  pertandingan tidak bisa diklik karena inline `stopPropagation` memblokir
  handler klik terdelegasi; sudah dihapus dan dikunci regression test.

## Manajer Garuda V2.3 (logo, bendera, divisi Eropa & pemain asli)

- **Logo klub asli, bukan dummy**: 485 dari 488 klub katalog memakai logo
  asli dari infobox Wikipedia (`assets/logos/<id>.png`, maks 128px,
  lazy-load, rata-rata ±4,4 KB). Badge prosedural hanya fallback bila logo
  gagal dimuat. Tiga klub Liga Nusantara tanpa logo di Wikipedia
  (Pasuruan United, Persikutim Patriot United, Putra Sang Fajar FC) tetap
  memakai badge prosedural. Logo umumnya non-free/fair-use milik klub —
  lihat catatan lisensi & takedown di `CREDITS-DATA.md`. Tidak ada scraping
  Google Images/FIFA/PSSI.
- **Bendera negara**: picker negara menampilkan gambar bendera asli
  (`assets/flags/`, 18 negara, Inggris memakai bendera England), bukan kode
  teks saja; bendera juga tampil di header liga/klub dan topbar.
- **Divisi kedua Eropa playable**: EFL Championship (24), Segunda División
  (22), Serie B (20), 2. Bundesliga (18), Ligue 2 (18), Eerste Divisie (20),
  Liga Portugal 2 (18), Challenger Pro League (17) — 157 klub asli snapshot
  2025/26. Total katalog 18 negara / 28 liga / 488 klub. Karier di 8 negara
  Eropa menginstansiasi piramida tier-1 + tier-2 dengan promosi/degradasi
  nyata di akhir musim (tier lain disimulasi latar); tim B/Jong/reserve
  (Real Sociedad B, Jong Ajax/PSV/AZ/Utrecht, Porto B, Benfica B, Sporting
  CP B, Jong Genk/Gent, RSCA Futures, Club NXT) tidak bisa promosi. User
  terdegradasi lanjut main di tier-2, user promosi naik ke tier-1.
- **Pemain asli, bukan dummy**: skuad asli Wikipedia untuk 482 dari 488 klub
  (12.382 pemain ter-fetch V2.3 + skuat existing Indonesia/ASEAN), disimpan
  per liga di `data/players/<leagueId>.js` dan di-lazy-load saat karier
  dibuat/pindah klub, jadi beban awal tetap ringan. Nama/posisi/
  kewarganegaraan/nomor asli; umur asli bila ada di Wikipedia (70,6%).
  Rating & atribut pemain dimodelkan dari kekuatan klub + umur — bukan
  rating resmi. Enam klub tanpa skuad di Wikipedia memakai pemain generated
  berlabel generated. Snapshot 28 Desember 2026; transfer setelah tanggal
  itu belum tercermin.
- **Fix update PWA**: service worker kini `skipWaiting` + `clients.claim`
  dan network-first untuk `index.html`, jadi pengguna lama tidak nyangkut di
  UI versi lama; offline tetap jalan dari cache.

## Manajer Garuda V2.4 (Liga 4, UI/UX, Berita inbox, scouting region)

- **Liga 4 Indonesia playable (V2.4.1: pool penuh)**: seluruh 59 klub
  fase nasional 2024-25 (66 ter-parse dikurangi 7 yang kini di Liga
  Nusantara), dibagi 4 grup regional: A Sumatra & Banten (16), B Jawa
  (17, termasuk PS Mojokerto Putra), C Kalimantan & Sulawesi (14),
  D Bali/Nusa Tenggara, Papua & Maluku (12). Piramida Indonesia 4 tier:
  juara tiap grup promosi ke Liga Nusantara (4 spot) dan 4 degradasi
  sebaliknya; karier bisa dimulai di klub Liga 4 mana pun dengan
  finansial skala kecil (target dewan 2 besar grup). Klub tanpa logo/
  skuad asli tetap dimasukkan dengan badge dummy/pemain generated
  berlabel (keputusan user). Onboarding Indonesia menampilkan 4 liga.
  Katalog total 18 negara / 29 liga / 547 klub. Ini **bukan** daftar resmi
  peserta musim berjalan (Liga 4 formatnya fase provinsi Asprov lalu fase
  nasional, pesertanya berubah tiap musim) — label data `semi-real`.
  Arsip regional Jatim/Jateng 2025/26 tetap ada sebagai data historis,
  bukan karier playable.
- **Logo & skuad Liga 4**: logo asli Wikipedia 39/59 klub; 20 klub tanpa
  gambar infobox memakai badge prosedural/dummy. Skuad asli Wikipedia
  13/59 klub (337 pemain, umur hanya 8/337 diketahui); 46 klub lain
  pemain generated berlabel generated.
  Skuad PS Palembang dari seksi "Players (2021)" Wikipedia — snapshot
  lama, dicatat apa adanya di `CREDITS-DATA.md`.
- **UI/UX dirapikan**: design tokens spacing/radius/type scale, nav HP
  5 tab (Beranda, Skuat, Taktik, Kompetisi, Berita + badge belum dibaca)
  + sheet "Lainnya", nav desktop tergrup per kategori, Beranda dengan
  strip "Perlu Perhatian" yang bisa diklik (cedera, dewan, tawaran,
  kontrak habis, berita belum dibaca) + hero laga berikutnya dengan CTA,
  kartu/list/chip/empty-state seragam, tabel HP menyembunyikan kolom
  sekunder (bukan scroll horizontal), onboarding 5 langkah dengan kartu
  klub berisi kekuatan/target/tiket + halaman Ringkasan sebelum mulai.
- **Berita jadi inbox**: kategori Hasil/Transfer/Dewan/Media/Dunia/Story/
  Klub/Scout, judul + isi, logo klub, musim/matchday, penting, sudah/
  belum dibaca, filter chip dengan hitungan, detail modal dengan tombol
  aksi ke layar terkait, "tandai semua dibaca", badge unread di nav.
  Save lama termigrasi otomatis (kategori ditebak dari teks, dianggap
  sudah dibaca). Generator berita lama (hasil, dewan, transfer AI, rumor,
  story, tawaran kerja, scout) kini terkategori.
- **Scouting tidak hanya klub**: penugasan per klub / liga / negara /
  region (ASEAN, Asia Timur, Asia Barat, Oseania, Eropa Barat/Selatan/
  Tengah, Dunia; Amerika Selatan jujur kosong karena belum ada di
  katalog) / seluruh dunia, dengan filter posisi, umur maks, potensi
  min, status kontrak. Biaya & durasi naik sesuai cakupan (2-8 pekan).
  Fog-of-war terungkap bertahap, laporan selesai masuk Berita kategori
  Scout dengan logo klub, pemain terbaik masuk Shortlist di menu
  Transfer. Penugasan scout save lama termigrasi ke scope klub.
- **Paket aset**: aset Liga 4 (39 logo + data skuad) dikemas di
  `v24-assets.zip`; workflow validate/deploy mengekstrak `v23-assets.zip`
  lalu `v24-assets.zip`. Cache-bust `20261228-10`, cache SW
  `manajer-garuda-v3-7`.

## Manajer Garuda V2.4.2 (Fase A: UI 16px, save IndexedDB, ekonomi & komersial, dewan adil)

- **Teks minimum 16px + anti-offside**: semua teks terbaca (body, label,
  badge, chip, nav, tabel, tombol, input, modal, pitch, heatmap, inisial
  badge prosedural) minimum 16px; nav HP menjadi grid 3×2 berlabel agar
  muat di 320px, tabel wrap/kolom sekunder sembunyi di HP, pitch pemain
  wrap 3 per baris. Diaudit headless di 320/360/390/768/1024/1440px
  (overflow + computed font-size) di semua layar utama.
- **Save pindah ke IndexedDB** (`js/storage.js`): akar masalah toast
  "Penyimpanan gagal" adalah save 2–3,5 MB di localStorage berkuota
  ~5 MB. Save lama dimigrasi otomatis dan terverifikasi sebelum key lama
  dibersihkan; localStorage hanya fallback. Save di-debounce, status
  "Tersimpan/Menyimpan…" di topbar, toast error tidak spam. Atribut
  pemain/skill staff dikompaksi saat simpan (save ~42% lebih kecil:
  Persija 2,04→1,19 MB, Arsenal 1,21→0,71 MB, PSMP 3,53→2,04 MB);
  ekspor JSON tetap format penuh, save lama tetap terbaca.
- **Rebalance ekonomi**: gaji/nilai/staff diskalakan sublinear terhadap
  financeScale (gaji Arsenal tidak lagi ratusan miliar/bulan), lantai
  operasional `Math.max(0.5, …)` dihapus, perjalanan tandang & hadiah
  diskalakan divisi, hak siar per divisi (Liga 4 dapat bagian kecil
  nyata), saldo awal menutup ±4 bulan gaji+ops. Simulasi musim pasif
  slot terisi untuk 12 klub representatif (ID1 besar/kecil, ID2, ID3,
  Liga 4, Arsenal, divisi 2 Eropa, ASEAN, Jepang) tidak berakhir minus
  dalam. Save lama: gaji diskalakan ulang sekali, saldo minus dalam
  direstrukturisasi dewan sekali agar bisa pulih.
- **Slot komersial multi-slot** (`js/commercial.js`): sponsor utama,
  lengan, punggung/kit latihan, apparel/kit manufacturer, naming rights
  stadion, sponsor akademi — masing-masing penawaran brand fiktif,
  negosiasi 75–130%, durasi, bonus target, 4 termin/musim proporsional
  panjang musim, berita tanda tangan/kedaluwarsa, pengingat slot kosong
  di strip perhatian. Sponsor/apparel/tiket lama termigrasi ke struktur
  baru tanpa kehilangan kontrak aktif.
- **Merchandise aktif + tiket per kompetisi**: strategi harga merch
  terjangkau/standar/premium, deal apparel menaikkan penjualan, pemain
  bintang berpengaruh; harga tiket liga/piala/Asia-Kontinental terpisah
  dengan okupansi elastis; tiket musiman dijual di awal musim sebagai
  pemasukan di muka. Hadiah piala/ASEAN per babak + bonus juara
  diskalakan financeScale.
- **Transparansi keuangan**: proyeksi bulanan pemasukan vs pengeluaran,
  peringatan proyeksi minus + saran konkret, panduan singkat pertama
  kali masuk Keuangan, pinjaman dewan sekali semusim (kepercayaan -12,
  dibayar 110% musim depan) sebagai pemulihan saldo minus.
- **Kepercayaan dewan adil**: hasil laga dinilai terhadap ekspektasi
  lawan (Elo + kandang/tandang), posisi vs target dievaluasi berkala
  tiap 4 pekan + tren 5 laga, keuangan komponen terpisah, target dewan
  realistis per kekuatan klub di semua divisi, boardPatience benar arah
  (mudah = sabar), peringatan reset saat pulih, pemecatan hanya setelah
  tekanan berkelanjutan. Rincian perubahan confidence tampil di Karier.
  Save lama: target dihitung ulang + lantai pemulihan confidence.
- **Quick wins**: tombol Beli/Pinjam langsung dari shortlist scout,
  region scout kosong (Amerika Selatan) disembunyikan sampai katalognya
  ada, panduan keuangan pertama kali.
- Cache-bust `20261228-11`, cache SW `manajer-garuda-v3-8`, test baru
  `tests/v242.js` (font guard, storage/migrasi, kompaksi, slot
  komersial, tiket/merch, balance ekonomi, confidence).

## Manajer Garuda V2.4.3 (Fase A.1: hotfix kontrak + UI anti-overlap)

- **Kontrak Akan Habis**: seksi khusus di Skuat berisi hanya pemain
  kontrak ≤1 musim, dengan tombol Perpanjang + Detail. Sekali
  diperpanjang (+2 musim, gaji +15%) pemain langsung hilang dari daftar
  dan hitungan strip perhatian Beranda ikut turun; namanya baru muncul
  lagi saat kontraknya kembali ≤1 musim. Di modal pemain tombol berubah
  status jelas "Sudah diperpanjang — kontrak X musim" dan perpanjangan
  ditolak bila kontrak masih aman (>2 musim), jadi tidak bisa klik
  berulang. Badge "Kontrak habis" di tabel skuat, berita + toast
  konfirmasi menyebut durasi kontrak baru.
- **UI anti-overlap**: badge angka Berita kini inline di samping label
  (tidak lagi melayang menimpa ikon/label nav, termasuk di desktop),
  toast menjadi bar ramping di tepi bawah di atas nav HP dengan
  `pointer-events:none` (tidak menutupi KPI/tabel di tengah layar),
  header modal sticky dengan tombol Tutup selalu terlihat dan isi modal
  scroll internal, tombol Lanjut laporan laga sticky di dasar modal,
  topbar tidak lagi sticky agar tidak menutupi konten saat scroll
  (nav desktop sticky di atas), kolom pertama tabel tidak sticky agar
  tidak menimpa kolom lain, padding bawah konten aman di atas nav HP.
- Diaudit dengan audit overlap baru (badge vs label, titik tengah
  kontrol/teks tertutup elemen lain, modal, konten terakhir vs nav
  bawah, toast) + screenshot semua layar utama di 320/360/390/1280px,
  ditambah audit DOM overflow/font lama agar tidak regresi.
- Cache-bust `20261228-12`, cache SW `manajer-garuda-v3-9`, test baru
  `tests/v243.js` (kontrak expiring/extend/muncul lagi, guard CSS
  anti-overlap).

## Manajer Garuda V2.5.0 (Fase B: Akademi U19/U23 + latihan per atribut)

- **Akademi nyata** (menu Akademi): skuad U19 dan U23 terpisah dari tim
  utama. Pemain muda existing dipetakan masuk, intake tahunan usia
  15-18 tahun dengan nama lokal negara klub; kualitas intake dipengaruhi
  level fasilitas akademi, rating Direktur Akademi, dan sponsor akademi.
  Potensial terungkap bertahap (rentang sampai cukup dikenal). Promosi ke
  tim utama, turunkan kembali (usia <=23), lepas ke bebas transfer,
  pinjamkan keluar semusim, dan perpanjang kontrak akademi langsung dari
  daftar/modal. Gaji muda diskalakan divisi dan jauh di bawah wage bill
  tim utama; biaya akademi tampil di proyeksi Keuangan dan arus kas.
- **Kompetisi muda**: U19 dan U23 main tiap pekan melawan akademi klub
  lain di liga yang sama (simulasi latar deterministik), lengkap dengan
  klasemen, hasil terakhir, top scorer muda, dan statistik per pemain
  (main/gol/assist/menit/rating). Menit muda mempercepat perkembangan;
  berita hasil besar/hattrick masuk kategori Berita "Akademi".
- **Mentoring**: pemain senior (26+ tahun atau rating 76+, maks 2 mentee)
  membimbing pemain akademi/muda dari modal Detail Pemain; mentor bahagia
  mempercepat latihan dan menjaga moral, mentor tidak bahagia/dijual
  menghilangkan bonusnya.
- **Latihan per atribut**: fokus individu (seimbang, finishing, passing,
  bertahan, fisik, teknik, mental, kiper) + intensitas ringan/normal/berat
  untuk tim utama dan akademi, dengan progres terlihat per pemain dan
  berita saat atribut naik. Intensitas berat lebih cepat tetapi menguras
  kebugaran dan menaikkan risiko cedera latihan. Cap potensial tetap
  keras; simulasi semusim membuktikan laju wajar (rata-rata pemain muda
  naik sekitar 1-2,5 rating tergantung intensitas).
- **Transisi musim**: pemain akademi menua, lulus U19->U23, lulusan U23
  yang layak naik tim utama dan yang tidak jadi bebas transfer (dengan
  berita), pinjaman akademi kembali, intake baru masuk. Save lama
  disemai akademi dari pemain muda existing + intake awal tanpa
  menghilangkan pemain siapa pun.
- **Integrasi**: strip perhatian Beranda untuk intake baru, pemain siap
  promosi, dan kontrak akademi akan habis; sponsor akademi aktif memberi
  bonus kualitas intake, latihan akademi lebih cepat, dan subsidi 50%
  biaya operasional akademi secara transparan.
- Cache-bust `20261228-13`, cache SW `manajer-garuda-v3-10`, modul baru
  `js/academy.js`, test baru `tests/v250.js` (intake, promosi/turun/
  lepas/pinjam keluar, kompetisi muda semusim, mentoring, latihan +
  risiko intensitas, transisi musim, migrasi save lama, ekonomi
  representatif, guard UI/cache).

## Manajer Garuda V2.5.1 (Fase C: Transfer lanjutan)

- **Counter-offer dua arah** (menu Transfer): menawar pemain klub lain
  tidak lagi instan. Klub penjual menerima, menolak, atau membalas
  harga (maks 3 putaran) berdasarkan nilai pasar, kontrak tersisa,
  status daftar jual/minta dijual, kebutuhan posisi, pemain kunci,
  kekuatan klub pembeli, dan deadline day. Negosiasi tersimpan sebagai
  thread dengan riwayat tawaran, status, dan batas kedaluwarsa jendela;
  user bisa menerima counter, membalas, atau mundur. Tawaran masuk
  untuk pemain user juga bisa di-counter harga, lalu klub penawar
  membalas. Setelah fee sepakat, pemain+agen tetap bisa menolak karena
  gaji, loyalitas, atau level klub, dengan alasan jelas.
- **Klausul nyata**: sell-on % dibayar ke klub berhak saat pemain
  dijual lagi; buy-back (harga + masa berlaku) bisa dieksekusi dari
  kartu Klausul & Kewajiban Transfer; cicilan fee ditagih musim depan
  dan masuk cadangan proyeksi Keuangan; bonus penampilan/gol dibayar
  sekali saat target tercapai. Sell-on/buy-back/bonus menurunkan fee
  tunai yang diminta, cicilan meringankan tunai sekarang. Semua arus
  uang tercatat di log keuangan dan Berita kategori Transfer; fee
  pembeli benar-benar masuk anggaran klub penjual (termasuk AI).
- **Agen & loyalitas**: tiap pemain punya agen (nama + gaya
  kooperatif/keras/serakah) dan loyalitas 5-98, tampil di modal Detail
  Pemain. Agen meminta fee saat transfer dan perpanjangan kontrak,
  serta menaikkan tuntutan gaji sesuai gayanya. Pemain loyal menolak
  klub setara; pemain jarang main/moral rendah bisa tidak bahagia lalu
  meminta dijual (berita, moral turun, masuk daftar jual, tawaran
  masuk lebih sering, strip perhatian Beranda).
- **Deadline day**: kalender jendela terbaca di Beranda/Transfer
  (Awal Musim matchday 0-6, Paruh Musim matchday 19-24). Pekan
  terakhir ditandai DEADLINE DAY dengan banner hitung mundur, tawaran
  AI lebih sering, harga pemain incaran bisa naik, dan negosiasi belum
  selesai kedaluwarsa saat jendela tutup dengan berita ringkasan.
- **AI memakai mekanisme sama**: transfer AI antar klub memilih posisi
  kebutuhan, memeriksa anggaran transfer dan beban gaji, memakai
  harga minta + klausul wajar (sell-on/cicilan/buy-back), tidak
  menduplikasi pemain, dan tidak mengosongkan posisi kunci penjual.
  Deal AI masuk Berita + riwayat transfer dengan fee/klausulnya.
- Save lama termigrasi: `pendingOffer` lama menjadi thread tawaran
  masuk, agen/loyalitas disemai deterministik, anggaran AI dibuat.
- Cache-bust `20261228-14`, cache SW `manajer-garuda-v3-11`, modul baru
  `js/transfer.js`, test baru `tests/v251.js` (counter dua arah,
  sell-on/buy-back/cicilan/bonus, agen/loyalitas, deadline day,
  transfer AI, migrasi save lama, ekonomi representatif, guard UI).

## Manajer Garuda V2.5.2 (Fase D: Liga Amerika Selatan)

- **5 negara playable baru**: Brasil (Série A 20 + Série B 20, piramida
  promosi/degradasi 4 klub), Argentina (Liga Profesional 30 + Primera
  Nacional 36, piramida 2 klub), Uruguay (Primera División 16), Chile
  (Liga de Primera 16), Kolombia (Categoría Primera A 20). Snapshot
  musim 2026 dari Wikipedia; katalog total kini **23 negara / 36 liga /
  705 klub**. Onboarding menampilkan region Amerika Selatan dengan
  bendera asli; karier di kelima negara bisa dimainkan semusim penuh
  (jadwal, klasemen, piala domestik pola existing, akademi, komersial).
- **Data asli**: 157/158 logo klub asli dari infobox Wikipedia,
  156/158 skuad asli (4.381 pemain; nama/posisi/kewarganegaraan/umur/
  nomor dari Wikipedia, rating dimodelkan). Pengecualian jujur berlabel:
  Defensor Sporting tanpa logo asli (badge prosedural), Chaco For Ever
  dan O'Higgins tanpa skuad asli (pemain generated berlabel).
- **Format Argentina** disederhanakan jadi satu putaran (30 klub =
  29 pekan, 36 klub = 35 pekan) agar kalender musim masuk akal; format
  zona Apertura/Clausura + playoff asli belum dimodelkan. Uruguay/
  Chile/Kolombia satu divisi (degradasi/promosi belum ada, sama seperti
  liga satu divisi existing). Copa Libertadores/Sudamericana belum
  playable; baru tampil sebagai liga dunia latar + label kualifikasi
  kontinental finis 4 besar.
- **Kalibrasi**: Brasil top (Flamengo/Palmeiras) di bawah elite Eropa
  dan di atas liga Asia, Argentina di bawah Brasil; klub kecil tetap
  hidup semusim dengan slot komersial terisi (simulasi representatif
  di `tests/v252.js`). Talenta muda Amerika Selatan mendapat bonus
  potensial transparan (+2, cap 90) sehingga region ini jadi kolam
  scout murah berpotensi tinggi.
- **Scout region Amerika Selatan terisi beneran**: pilihan region yang
  disembunyikan sejak V2.4.2 muncul kembali dan menemukan pemain dari
  158 klub Brasil/Argentina/Uruguay/Chile/Kolombia. Pool nama lokal
  Portugis/Spanyol untuk intake akademi dan free agent.
- Aset dikemas `v252-assets.zip` (157 logo, 5 bendera, 7 file data
  pemain) dan diekstrak workflow validate/deploy, pola v23/v24.
  Save lama termigrasi: katalog bertambah, klub Amerika Selatan masuk
  pool scout/transfer tanpa merusak karier berjalan.
- Cache-bust `20261228-15`, cache SW `manajer-garuda-v3-12`, modul baru
  `js/data-southamerica.js`, test baru `tests/v252.js` (katalog,
  logo/skuad asli vs generated, kalibrasi, karier Brasil/Argentina/
  Uruguay/Chile/Kolombia semusim, scout region, ekonomi, migrasi).

## Manajer Garuda V2.5.3 (Fase E: Timnas Indonesia)

- **Rangkap jabatan pelatih Garuda**: dipilih saat karier baru
  (toggle di ringkasan onboarding) atau lewat tawaran federasi
  berbasis rating manajer (≥62, atau ≥58 dengan target/trofi) yang
  muncul di karier berjalan, termasuk save lama. Mundur/dipecat dari
  timnas tidak menghilangkan pekerjaan klub, dan sebaliknya.
- **Menu Timnas**: ringkasan (ranking FIFA, poin, kepercayaan
  federasi, target), skuad panggilan, jadwal & hasil, klasemen
  grup turnamen, riwayat caps/gol. Berita kategori **Timnas** dan
  strip perhatian untuk tawaran/jendela internasional/skuad belum
  valid.
- **Pemanggilan 23-26 pemain** dari pool Indonesia di database game
  (liga Indonesia + pemain Indonesia di klub luar negeri yang
  terinstansiasi + akademi klub Anda), filter posisi/pencarian,
  auto-pick terbaik, pemain cedera tidak bisa dipanggil, moral
  sangat rendah bisa menolak panggilan. Caps/gol/assist tercatat
  permanen; pemain klub Anda yang dipanggil/dicoret diberitakan.
- **FIFA matchday**: 8 jendela per musim di sela kalender klub
  (jadwal klub tidak digeser), memakai mesin live match yang sama
  (taktik/formasi Garuda sendiri, komentar, statistik, rating,
  heatmap). Laga bisa dimainkan manual dari menu Timnas atau
  berjalan otomatis saat jendela tiba. Pemain kembali ke klub
  dengan kebugaran menurun dan risiko cedera transparan; pemain
  asing klub Anda juga kembali lelah dari timnasnya.
- **Siklus kompetisi 4 musim**: Kualifikasi Piala Dunia AFC
  Putaran 2 (grup 4 kandang-tandang, 2 besar lolos) -> Piala Asia
  AFC (grup + perempat final/semifinal/final; ranking jatuh harus
  lewat Kualifikasi Piala Asia) -> Piala AFF (grup 5 ASEAN +
  semifinal/final) bersamaan Kualifikasi Putaran 3 (grup 6) ->
  penentuan Putaran 3 + playoff antarkonfederasi. Klasemen grup
  nyata termasuk laga antar lawan. Lawan Asia berkekuatan
  terkalibrasi (Jepang/Korea/Iran/Australia elite; Vietnam/Thailand/
  Malaysia selevel ASEAN) dengan skuad generated berlabel.
- **Ranking & federasi**: poin ala FIFA berubah tiap hasil dan
  menentukan ranking/target; kepercayaan federasi dan tekanan
  menentukan peringatan/pemecatan; rating manajer naik/turun dari
  hasil Garuda. Lolos Piala Dunia/juara turnamen memberi lonjakan
  rating dan berita besar.
- Cache-bust `20261228-16`, cache SW `manajer-garuda-v3-13`, modul
  baru `js/national.js`, test baru `tests/v253.js` (tawaran,
  pemanggilan, laga + caps + ranking, semusim klub dengan FIFA
  matchday, knockout Piala Asia/AFF, pemecatan federasi, migrasi
  save lama, siklus 4 musim, guard UI). Gap jujur: turnamen Piala
  Dunia itu sendiri belum dimainkan (baru kualifikasi + label lolos),
  format disederhanakan (Piala Asia tanpa 16 besar, Putaran 3 satu
  putaran), skuad lawan generated, ranking/poin kalibrasi game.

## Manajer Garuda V2.5.4 (Fase F: Media & Lingkungan)

- **Konferensi pers** sebelum laga penting (derby, lawan papan
  atas/peringkat 4 besar, knockout piala/ASEAN, laga penentu target,
  FIFA matchday Garuda bila melatih timnas) dan sesudah laga besar
  (menang/kalah 3+ gol, derby, hattrick, kontroversi kartu
  merah/penalti yang menentukan). Maks 8 pra-laga + 6 pasca-laga per
  musim dengan jeda antar konferensi, jadi tidak membanjiri.
- **2-3 pertanyaan, pilihan jawaban bergaya** (tenang, percaya diri,
  provokatif/psywar, membela pemain, kritik wasit) dengan efek yang
  ditampilkan sebelum memilih: moral skuad/bintang, hubungan media
  (meter 0-100), kepercayaan dewan/federasi, motivasi lawan
  (psywar membuat lawan terpacu +serangan, transparan), dan risiko
  denda federasi ±35% bila mengkritik wasit. Bisa dilewati dengan
  konsekuensi jelas (hubungan media −3, atau −1 bila sebagian sudah
  dijawab). Hasilnya masuk Berita kategori **Media** dan strip
  perhatian Beranda.
- **Cuaca per laga** deterministik dari seed/musim/matchday/klub dan
  iklim kota tuan rumah + fase musim (hujan tropis Indonesia/ASEAN
  Nov-Mar, dingin Eropa Nov-Feb, panas Arab Saudi, musim dingin
  belahan selatan, dll): cerah, berawan, hujan, hujan deras, panas,
  dingin, berangin — lengkap suhu. Efek transparan dan terukur:
  hujan deras peluang kedua tim −13%, risiko cedera +35%, kartu
  +30%, penonton −18% (pendapatan tiket ikut turun); panas
  menguras fitness +4 poin; angin mengganggu kiper/bola jauh
  (peluang +3%). Cuaca yang sama tampil di pratinjau Beranda/Taktik,
  live match, dan laporan pertandingan.
- **Kondisi lapangan** stadion tuan rumah (kualitas 25-97/100 dari
  fasilitas Stadion/statur klub, dikurangi keausan jadwal dan hujan):
  pitch buruk menghukum tim teknik/possession (sampai −9% peluang)
  dan menguntungkan tim fisik/direct, pitch mulus membantu tim
  teknik (+3%). Lapangan aus tiap laga kandang (lebih parah saat
  hujan), pulih perlahan tiap pekan, bisa dirawat berbayar di menu
  Fasilitas (maks sekali/pekan) atau ditingkatkan permanen lewat
  fasilitas Stadion.
- **Travel fatigue** dari jarak model antar kota/pulau/negara:
  tandang jauh (mis. Jawa-Papua ±3.300 km) mengurangi peluang tim
  tamu sampai −4,5% dan fitness ekstra, ditampilkan di pratinjau.
  Persiapan perjalanan bisa dipilih: berangkat lebih awal
  (kelelahan −55%, biaya +60%), normal, atau hemat (biaya −30%,
  kelelahan +30%); biaya perjalanan diskalakan jarak dan tercatat
  di log keuangan. Berlaku juga untuk laga timnas tandang.
- Cache-bust `20261228-17`, cache SW `manajer-garuda-v3-14`, modul
  baru `js/media.js`, test baru `tests/v254.js` 11/11 (konferensi +
  skip + risiko wasit, cuaca deterministik/iklim, efek mesin,
  lapangan/perawatan, travel, attendance, semusim tidak banjir,
  migrasi save lama, guard UI). Gap jujur: cuaca/jarak adalah model
  game deterministik (bukan data cuaca/geografis resmi), konferensi
  pers berbasis template pertanyaan, dan efek lingkungan sengaja
  dibatasi agar tidak mengubah hasil secara absurd.

## Manajer Garuda V2.5.5 (Fase G: Polish Penutup 2.5)

- **Drag-and-drop pitch taktik**: seret pemain antar posisi Starting
  XI untuk menukar posisi (pointer events, jalan di mouse dan sentuh),
  dengan ghost nama pemain mengikuti jari/kursor dan posisi tujuan
  menyala; melepas di luar pitch membatalkan tanpa mengubah susunan.
  Pemain **bangku cadangan** juga bisa diseret masuk ke satu slot XI.
- **Tap-to-swap** sebagai alternatif aksesibel/layar kecil: ketuk
  pemain (atau chip bangku cadangan), lalu ketuk posisi tujuan; ketuk
  lagi untuk batal. Pilihan terpilih ditandai jelas dan diumumkan.
  Aturan kiper dijaga: slot GK hanya untuk pemain berposisi GK dan
  kiper tidak bisa dipindah ke outfield lewat seret/ketuk; pemain
  cedera/skorsing tidak bisa masuk XI. Dropdown per posisi lama tetap
  tersedia.
- **Suara prosedural WebAudio** (tanpa file eksternal): bunyi gol saat
  tim Anda mencetak gol di tayangan live, bunyi kebobolan yang lebih
  pelan, peluit akhir laga, dan klik halus saat swap berhasil.
  AudioContext hanya dibuka setelah gestur pertama pemain (kebijakan
  autoplay browser), volume wajar.
- **Getaran (haptic)** `navigator.vibrate` saat gol tim Anda, peluit
  akhir, dan swap berhasil, di perangkat yang mendukung.
- **Toggle mute suara dan getaran** di kartu Suara & Getaran Beranda
  (plus tombol mute cepat di layar live), tersimpan di save dan
  bertahan setelah save/load. `prefers-reduced-motion` mematikan
  getaran dan animasi.
- **Audit UI menyeluruh penutup**: semua layar (onboarding termasuk
  Amerika Selatan, Beranda + kondisi laga + suara/getaran, Skuat +
  modal pemain, Akademi 3 tab, Taktik + pitch + bangku, Staff,
  Transfer, Keuangan, Kompetisi, Penghargaan, Jadwal, Fasilitas,
  Berita, Timnas 5 tab, Karier, Editor, live + laporan) di
  320/360/390/768/1024/1280/1440px — overflow, font <16px, teks
  terpotong, dan kontrol/teks tertutup. Hasil dan screenshot sampel
  di laporan fase; target 0 temuan.
- Cache-bust `20261228-18`, cache SW `manajer-garuda-v3-15`, modul
  baru `js/feedback.js`, test baru `tests/v255.js` 9/9 (swap dua slot,
  aturan kiper, bangku masuk XI, indeks invalid, toggle tersimpan,
  cue mute/reduced-motion, migrasi save lama, semusim tanpa regresi,
  guard UI). Ini menutup rangkaian fase sampai tahap 2.5.

## Sistem yang jalan

- **Piramida karier Indonesia (branch ekspansi)**: karier dapat dimulai dari 18 klub Super League, 18 Championship, atau 24 peserta Liga Nusantara 2026/27. Tiap tier punya kalender dan skuad AI. Tiga klub promosi/degradasi saat musim berganti; untuk divisi tetangga yang tidak sedang dimainkan, slot pergerakan ditentukan dari kekuatan klub. Sejak V2.4.1 Liga 4 playable pool penuh (59 klub, 4 grup regional); snapshot historis Jatim/Jateng 2025/26 tetap disimpan sebagai arsip.

- **Super League (18 klub, komposisi 2026-27) / Championship**: 34 pekan double round-robin (metode
  lingkaran/Berger), promosi-degradasi 3 tim, kalender Agustus–Mei dengan
  jeda internasional & akhir tahun, hari/jam kick-off bervariasi.
- **Piala Indonesia**: knockout 16 besar → final, adu penalti bila imbang.
- **ASEAN Cup**: knockout 8 tim vs klub Thailand/Malaysia/Singapura/Vietnam/
  Filipina; lolos bila finis 4 besar (musim pertama klub kuat langsung lolos).
- **Staff 10 peran** (menu Staff): Direktur Komersial (sponsor/tiket/merch),
  Kepala Pelatih & Asisten (latihan/moral), Pelatih Kiper, Pelatih Fisik
  (stamina), Kepala Medis/Fisioterapis (risiko & pemulihan cedera), Kepala
  Pemandu Bakat (rekomendasi + akurasi penilaian), Direktur Akademi (prospek),
  Analis Data (laporan lawan + bonus), Manajer Operasional (biaya & perjalanan).
  Semua punya nama, umur, rating, gaji, kontrak; bisa direkrut dari pasar
  staff (pesangon 3 bulan gaji staff lama). Efeknya nyata dan ditampilkan.
- **Taktik**: 8 formasi, mentalitas, pressing, tempo, garis pertahanan, lebar
  — semuanya trade-off (pressing tinggi = peluang naik, stamina & kartu naik;
  garis tinggi rentan serangan balik). Starting XI bisa diganti manual per
  posisi; pemain di luar posisi alami kena penalti rating efektif.
- **Simulasi laga**: xG Poisson dari kekuatan serang/bertahan XI + taktik +
  keunggulan kandang + kelelahan perjalanan antarpulau + derby; Elo klub
  diperbarui tiap laga. Laporan berisi momen penting, statistik, pergantian
  maks 5 pemain dalam 3 jendela dengan logika skor, kartu, cedera, dan
  penjelasan kenapa hasilnya begitu.
- **Kondisi pemain hidup**: cedera + durasi pulih, kelelahan, moral dari
  menit bermain & hasil, form, akumulasi 5 kartu kuning = skorsing, kartu merah.
- **Latihan & perkembangan**: pemain muda naik lewat menit bermain + kualitas
  pelatih/fasilitas; pemain tua menurun; akademi meluluskan 3 prospek/musim.
- **Transfer**: jendela buka-tutup mengikuti kalender, negosiasi biaya
  (klausul lepas = otomatis diterima klub) lalu gaji & durasi kontrak,
  pinjaman dengan opsi beli, bebas transfer, daftar jual, tawaran masuk dari
  klub AI, rekomendasi pemandu bakat.
- **Ekonomi satu satuan rupiah** (format Rp x,xx Miliar/Juta konsisten):
  hak siar dan sponsor cair bertahap setelah kontrak sponsor ditandatangani,
  tiket = kapasitas ×
  okupansi × harga (okupansi dari performa, harga, derby, Direktur Komersial),
  merchandise, gaji pemain+staff bulanan sebagai beban terbesar, operasional,
  perjalanan tandang, hadiah posisi & piala, arus kas tercatat.
- **Dewan & tekanan**: target posisi + anggaran gaji + menit U-21, meter
  kepercayaan, peringatan bertahap sebelum pemecatan, gagal target 2 musim
  beruntun = dipecat, tawaran klub lebih besar bila overperform.
- **Fasilitas** level 1–5: latihan, akademi, medis, stadion, komersial;
  upgrade berbiaya dan butuh 6 pekan pembangunan.
- **Suporter**: okupansi ikut performa & harga tiket; derby berdampak ke
  okupansi, moral, dan tekanan dewan.

## Kalibrasi

- Rating pemain Super League: inti skuat 62–82, bintang ASEAN 80–86, 90+ praktis
  tidak ada (uji: 1.100 pemain, maks 86, rata-rata 67,7).
- Gaji: rating 65 ≈ Rp35 jt/bln, 72 ≈ Rp112 jt, 78 ≈ Rp300 jt, 82 ≈ Rp585 jt.
- Data stadion klub utama memakai kapasitas umum yang dikenal
  (mis. Persija–JIS 82.000, Persib–GBLA 38.000, Persebaya–GBT 46.000);
  sebagian kapasitas klub kecil adalah perkiraan.
- Uji simulasi 2 musim (seed tetap): gol/laga liga 2,4–2,8, semua klub main
  34 laga, piala & ASEAN ada juara, saldo klub besar bergerak wajar
  (Rp38 Miliar → Rp51 Miliar setelah finis peringkat 2), tanpa crash.

## Referensi GitHub (ide/algoritma, kode ditulis sendiri)

Tidak ada kode yang disalin; algoritma umum diimplementasikan ulang.

- OpenFootManager — https://github.com/openfootmanager/openfootmanager
  (GPLv3): inspirasi struktur game manajer open-source & simulasi teks
  berbasis event. Karena GPLv3, tidak ada kode yang diambil.
- The Open Model — https://github.com/Hicruben/theopenmodel (MIT):
  pola Elo → expected goals → Poisson untuk model pertandingan.
- World Cup 2026 Predictor — https://github.com/cnemri/world-cup-2026-predictor
  (MIT): Elo + Poisson dan simulasi turnamen Monte Carlo (ide kalibrasi).
- football-match-prediction — https://github.com/Reymes/football-match-prediction
  (MIT): Dixon–Coles/Poisson/Elo sebagai pembanding pendekatan xG.
- tournament-js/roundrobin — https://github.com/tournament-js/roundrobin
  (MIT): penjadwalan round-robin metode lingkaran/Berger.
- seanjohn85/football-manager — https://github.com/seanjohn85/football-manager:
  contoh lama lambda Poisson untuk gol di game manajer web.

## Struktur file

- `index.html` — pintu masuk
- `css/style.css` — UI dashboard gelap, mobile-first
- `js/data-clubs.js` — klub/stadion Super League & Championship 2026-27, formasi, peran staff, sponsor
- `js/data-real.js` + `assets/logos/` — skuat & logo asli dari Wikipedia (26 Des 2026), sumber/lisensi di `CREDITS-DATA.md`
- `js/icons.js` + `DESIGN-SYSTEM.md` — ikon SVG dan tokens UI anti-slop (skill GitHub: ui-ux-pro-max, taste-skill, anti-slop-design; semua MIT, prinsip saja)
- `manajer-garuda.html` — bundle satu file self-contained untuk link playable (`tools/bundle.py`)
- `js/generate.js` — generator pemain & staff terkalibrasi
- `js/engine.js` — jadwal round-robin, simulasi laga xG/Elo, klasemen
- `js/state.js` — karier, kalender, ekonomi, staff, transfer, dewan, musim
- `js/ui.js` — seluruh tampilan Bahasa Indonesia
- `js/utils.js` — RNG ber-seed, format rupiah, Poisson, Elo
- `tests/sim-season.js` — uji musim penuh + transisi musim (`node tests/sim-season.js`)
- `js/crud.js` — lapisan CRUD tervalidasi + override metadata klub
- `js/world.js` — dunia latar, transfer AI, scouting fog-of-war, migrasi save
- `js/pwa.js` + `sw.js` + `manifest.webmanifest` + `icon.svg` — PWA/offline
- `tests/crud-world.js` — uji CRUD/dunia/migrasi/PWA (`node tests/crud-world.js`)
- `tests/shots/` — screenshot uji portrait & desktop


## Manajer Garuda V2.6.0 (Copa Libertadores & Sudamericana Playable)

Bagian pertama V2.6 pilihan user; Piala Dunia dimainkan +
Apertura/Clausura menyusul di V2.6.2 (setelah V2.6.1 UX mobile).

- **Copa Libertadores playable**: 32 klub Amerika Selatan (jatah
  Brasil 8, Argentina 8, Kolombia 6, Uruguay 5, Chile 5 — disesuaikan
  jujur ke 5 negara playable, bukan 10 negara CONMEBOL asli), 8 grup
  isi 4 kandang-tandang, undian pot kekuatan menghindari sesama negara,
  2 besar lolos ke 16 besar. Knockout kandang-tandang perempat +
  semifinal, final satu laga di tempat netral. Tanpa gol tandang:
  agregat imbang ditentukan adu penalti.
- **Copa Sudamericana playable**: 32 klub tier kedua (Brasil 7,
  Argentina 7, Kolombia 6, Uruguay 6, Chile 6), format grup yang sama,
  peringkat 3 grup Libertadores turun ke **playoff** melawan runner-up
  grup Sudamericana untuk tiket 16 besar.
- **Kualifikasi nyata**: dari posisi akhir liga tier-1 musim
  sebelumnya, juara bertahan Libertadores/Sudamericana dapat jatah
  Libertadores musim depan. Musim pertama/save lama tanpa data musim
  lalu memakai peringkat kekuatan klub dan dilabeli apa adanya; save
  lama di tengah musim mulai musim berikutnya (berita migrasi).
- **Kalender & ekonomi**: 14 ronde tengah pekan tersisip di sela jadwal
  liga tanpa menggandakan gaji/termin/akademi; kelelahan/cedera nyata,
  hadiah partisipasi/kemenangan grup/lolos babak/juara diskalakan
  ekonomi (Libertadores jauh lebih besar dari Sudamericana), tiket
  memakai harga tiket kontinental existing, final netral memberi bagian
  tiket finalis. Lawan adalah klub asli database dengan logo/skuad
  yang sudah ada.
- **UI**: menu Kompetisi menampilkan grup (grup user penuh + hasil),
  bracket knockout dengan agregat, juara, dan sumber kualifikasi;
  klasemen liga Amerika Selatan menandai zona Libertadores (hijau) dan
  Sudamericana (biru); strip perhatian laga kontinental dekat; trofi
  tercatat di ringkasan musim, sejarah, pencapaian, rating manajer,
  dan kepercayaan dewan. Klub di luar Amerika Selatan / tidak lolos:
  turnamen berjalan sebagai dunia latar dengan berita juara ringkas.
- Perbaikan terkait: karier di luar Indonesia tidak lagi macet di FIFA
  matchday latar bila pool pemain Indonesia di database kosong (Garuda
  memakai skuad generated berlabel).
- Cache-bust `20261228-19`, cache SW `manajer-garuda-v3-16`, modul
  baru `js/continental.js`, test baru `tests/v260.js` 9/9 (kualifikasi,
  undian, Sudamericana, dunia latar + playoff, juara bertahan, migrasi,
  semusim Brasil + kontinental + ekonomi, hadiah, guard UI).

## Manajer Garuda V2.6.1 (UX Mobile & Anti-Zoom Safari)

Paket penuh atas keluhan user di iPhone Safari (bukan hotfix
tempelan): halaman tidak lagi zoom sendiri saat klik, pindah tab,
dan mengisi kolom; nav bawah mobile dirampingkan. Piala Dunia
dimainkan bergeser menjadi V2.6.2 setelah fase ini.

- **Anti-zoom Safari menyeluruh**: skala viewport dikunci
  (`maximum-scale=1, user-scalable=no`) atas permintaan eksplisit
  user — konsekuensinya pinch-zoom
  manual ikut terkunci seperti game pada umumnya.
  `touch-action: manipulation` di html/body/semua kontrol mematikan
  double-tap-zoom dan delay tap tanpa mematikan scroll (handle drag
  pitch tetap `touch-action: none`), `-webkit-text-size-adjust:
  100%`, dan semua kolom form (input/select/textarea, termasuk di
  modal, dropdown pitch, pencarian, negosiasi, editor) terbukti
  computed font-size 16px lewat audit DOM per kontrol di semua
  layar, sehingga Safari tidak auto-zoom saat fokus mengisi kolom.
  Berlaku juga di PWA standalone (Add to Home Screen).
- **Nav bawah mobile ramping**: dari grid 3x2 setinggi 136px
  (makan ~seperempat layar di screenshot user) menjadi ~102px —
  ikon 19px, badge 21px, tombol 46px sehingga tap target tetap
  >=44px, label tetap 16px, badge Berita inline tidak menimpa
  label, safe-area iPhone dihormati, konten bawah tidak tertutup.
  Satu baris tidak dipakai karena 6 label 16px (termasuk
  "Kompetisi") tidak muat jujur di 320px. Nav desktop tidak
  berubah.
- **Sapu bersih UX mobile**: padding kartu/KPI/tombol/topbar di HP
  dirapatkan secukupnya tanpa mengecilkan teks di bawah 16px;
  overscroll modal tidak menjalar ke halaman.
- Cache-bust `20261228-20`, cache SW `manajer-garuda-v3-17`, test
  baru `tests/v261.js` (guard viewport, touch-action, font kolom,
  metrik nav, PWA standalone) + audit DOM
  `v261-audit/audit-v261.mjs` di 320/360/390/1280px. Jujur:
  perilaku zoom Safari asli tidak bisa diuji headless; yang
  terverifikasi adalah meta/CSS/computed style penyebabnya.

## Manajer Garuda V2.6.2 (Piala Dunia Dimainkan + Apertura/Clausura)

Pilihan user "Lanjut V2.6: Libertadores + Piala Dunia dimainkan"
diselesaikan di fase ini (setelah V2.6.1 UX mobile).

- **Piala Dunia benar-benar dimainkan**: bila Indonesia lolos (2 besar
  grup Putaran 3 atau menang playoff antarkonfederasi — lawan playoff
  kini dari CONCACAF/OFC/CONMEBOL, bukan sesama Asia), turnamen
  berjalan di jendela khusus akhir musim penentuan: undian grup,
  3 laga grup, lalu 16 besar/perempat final/semifinal/final satu laga
  tempat netral, semua memakai mesin live match yang sama dan bisa
  dimainkan manual dari menu Timnas (atau otomatis saat matchday klub
  melewatinya, dan selalu selesai sebelum ringkasan akhir musim).
  Caps/gol/ranking/federasi/rating manajer berlanjut; bonus federasi
  per tahap masuk kas klub; juara tercatat di riwayat, ringkasan
  musim, dan pencapaian manajer.
- **Adaptasi format berlabel jujur**: 32 tim (bukan 48 seperti Piala
  Dunia 2026 asli) dengan jatah UEFA 13, CONMEBOL 6, CAF 5, AFC 5,
  CONCACAF 3; 8 grup isi 4, 2 besar lolos. Lawan dunia terkalibrasi
  (Argentina/Spanyol/Prancis/Inggris/Brasil elite; Asia/Afrika/
  CONCACAF berjenjang) dengan skuad generated berlabel — bukan nama
  pemain asli di timnas yang salah.
- **Tidak lolos / tidak melatih Garuda**: Piala Dunia tetap berjalan
  sebagai dunia latar sampai juara, dengan berita ringkasan dan
  grup/bracket yang bisa dilihat di menu Timnas (tab Turnamen) dan
  Kompetisi. Save lama di tengah siklus bermigrasi aman tanpa
  mengulang kualifikasi yang sudah lewat.
- **Apertura/Clausura Argentina, Uruguay, Kolombia** (adaptasi
  berlabel): musim tier-1 dibagi dua turnamen — Apertura paruh
  pertama pekan liga, Clausura paruh kedua — juara tiap turnamen
  bertemu di Final Liga satu laga (kandang juara Apertura); klub yang
  sama menjuarai keduanya menjadi juara musim langsung. Hadiah juara
  turnamen, berita, dan kepercayaan dewan nyata. Klasemen Kompetisi
  menampilkan Tabel Tahunan + tabel Apertura + tabel Clausura.
- **Koherensi format**: tabel tahunan menentukan target dewan dan
  degradasi Argentina (2 terbawah); antrean kualifikasi
  Libertadores/Sudamericana = juara Apertura, juara Clausura, lalu
  tabel tahunan (zona di klasemen mengikuti antrean ini). Brasil dan
  Chile tetap format liga biasa. Save lama: musim berjalan tidak
  dirombak retroaktif, format baru mulai musim berikutnya.
- Cache-bust `20261228-21`, cache SW `manajer-garuda-v3-18`, test baru
  `tests/v262.js` 8/8 (jatah konfederasi + undian, turnamen playable
  sampai juara, dunia latar, playoff antarkonfederasi, migrasi save
  lama, semusim penuh Argentina/Uruguay/Kolombia + ekonomi slot
  terisi tetap positif, Brasil/Chile tidak berubah, guard UI/font).
  Gap jujur: format 32 tim dan pembagian paruh musim adalah adaptasi
  game (bukan format zona/playoff asli Argentina, bukan 48 tim Piala
  Dunia 2026), skuad timnas dunia generated, hadiah federasi adalah
  model game.


## Manajer Garuda V2.6.3 (Redesign Total Hybrid + Perbaikan Scroll)

Permintaan user 2026-12-28: "redesign total laagi bro yang
cocok/sesuai intinya ga berat atau bisa hybrid mode landscape maupun
potrait", perbaiki error klik tombol setelah scroll ke bawah yang
auto kembali ke atas, dan "teks ga harus 16px gapapa yang peting ga
auto zoom".

- **Perbaikan scroll-jump**: akar masalahnya `render()` selalu
  `window.scrollTo(0,0)`. Sekarang posisi scroll dipertahankan pada
  aksi di layar yang sama — dijangkar ke elemen/kartu yang diklik
  agar tidak melompat bila tinggi konten berubah — termasuk
  buka/tutup modal/sheet dan scroll di dalam modal. Reset ke atas
  hanya saat benar-benar pindah menu, ganti langkah onboarding, atau
  mulai karier/laga.
- **Aturan teks baru**: aturan min 16px dicabut user. Teks pendukung,
  label, badge, dan tabel kini 11–15px yang tetap terbaca (isi 15px,
  pendukung 13px, tabel 13.5px, label nav 11px) ala game manajer
  padat. Syarat yang tidak berubah: **tidak auto-zoom** — kunci
  viewport + `touch-action:manipulation` V2.6.1 tetap berlaku dan
  semua kolom isian input/select/textarea tetap 16px (pemicu zoom
  fokus Safari), diaudit per kontrol.
- **Hybrid portrait/landscape, ringan**: portrait HP nav bawah
  **satu baris ramping** 6 tab (sebelumnya grid 3×2 ~103px, kini
  ~60px + safe-area) dengan badge Berita di ikon; landscape HP
  berubah jadi rel ikon samping 66px + konten dua kolom dan pitch
  taktik memanfaatkan lebar; desktop/tablet lebar rel navigasi
  samping penuh 206px tergrup + konten dua kolom (kartu pitch/live
  membentang penuh). Tanpa aset gambar/font baru, tanpa blur/animasi
  berat; transisi orientasi tidak mengubah state/posisi.
- Semua layar ikut lapisan redesign: onboarding, Beranda, Skuat,
  Taktik/pitch, Transfer, Keuangan, Kompetisi (termasuk
  Apertura/Clausura/Libertadores), Berita, Akademi, Timnas, Karier,
  Editor, modal/sheet, live match, laporan laga. Gameplay dan save
  lama tidak berubah.
- Cache-bust `20261228-22`, cache SW `manajer-garuda-v3-19`, test
  baru `tests/v263.js` (guard scroll/anti-zoom/nav portrait/rel
  landscape+desktop/tipografi) + audit DOM portrait 320/360/390 dan
  landscape 844×390/1024×768/1280 (overflow/overlap/teks terpotong,
  font form ≥16px, bukti scroll dipertahankan vs reset pindah menu).
  Guard font lama dilonggarkan ke lantai keterbacaan 10px sesuai
  aturan baru user. Gap jujur: perilaku zoom Safari asli tetap tidak
  bisa diuji headless; yang terverifikasi meta/CSS/computed style
  penyebabnya, dan pinch-zoom manual tetap terkunci seperti V2.6.1.

## Manajer Garuda V2.7 (Data Liga 4 + Kalibrasi Nilai Pasar)

- **Logo Liga 4 asli 39→51/59**: 12 logo ditemukan sebagai berkas di
  Wikipedia bahasa Indonesia (KMP Bumara, Harin, Persic Cilegon, Mitra
  Surabaya, Persipu, Cimahi United, Perslutim, Sylva Kalteng,
  Kartanegara, Putra Plaosan Martapura, Perseftim, Siwalima),
  diverifikasi visual satu per satu, dikemas `v27-assets.zip`.
  8 klub tetap badge dummy berlabel (Tri Brata Rafflesia, PS Bangka,
  Wahana, PS HW UMY, PS Kab. Tapin, UHO MZF, Kreasindo Rajawali
  Sultan, Garuda Muda) karena tidak ada berkas logo di
  Wikipedia/Wikimedia; logo "PS Bangka Tengah" sengaja tidak dipakai
  karena klub berbeda.
- **Skuad Liga 4 asli 13→17/59, 337→417 pemain**: Persebi Boyolali
  (25, skuad Liga 4 2025-26), PS Mojokerto Putra (17), Mangiwang
  (24), PS Kwarta Deli Serdang (14, sisanya fill generated) dari
  template skuad Wikipedia id/en. Kandidat yang ditolak jujur:
  Celebest (skuad 2021 tanpa posisi), PS Bangka/Mitra Surabaya
  (halaman redirect ke klub lain). 42 klub tetap generated berlabel.
  Data baru berlaku untuk karier baru/klub belum terinstansiasi;
  save berjalan tidak dirusak.
- **Kalibrasi nilai pasar**: kurva lama `1,5^(rating-60)` membuat
  bintang rating 90 bernilai ~Rp48 triliun (tidak terjangkau siapa
  pun). Kurva baru landai `2,6M × e^(0,16×(rating-70))` × faktor
  umur/potensial/kontrak × skala liga yang dilandaikan (eksponen
  0,65→0,35): bintang 90 umur 25 di klub elite ≈ Rp260 miliar
  (terjangkau saldo klub elite ~Rp1,2 triliun, budget AI elite
  ~Rp196 miliar), rating 75 Indonesia ≈ Rp7,5 miliar, rating 62
  Liga 4 ≈ Rp400 juta. Harga minta, tawaran AI, klausul/cicilan/
  bonus V2.5.1 mengikuti nilai baru. Save lama: nilai + klausul
  rilis dihitung ulang sekali saat migrasi (`valueV27`), saldo dan
  gaji tidak disentuh.
- Cache-bust `20261228-23`, cache SW `manajer-garuda-v3-20`, test
  baru `tests/v27.js` 8/8 + audit UI onboarding Liga 4/Beranda/
  Skuat/Transfer/Kompetisi portrait 390, landscape 844×390, desktop
  1280 = 0 masalah. Gap jujur: 8 logo dummy + 42 skuad generated
  berlabel tetap ada karena sumber publiknya memang tidak ada;
  nilai pasar tetap model game, bukan data Transfermarkt.

## Manajer Garuda V2.8.0 (Sponsor Variatif + Negosiasi Tombol/Dropdown)

- **Katalog 176 brand sponsor**: nama brand besar dipelesetkan
  (Nikee, Adidaz, Coca-Kola, Pepsih, Samsul, Toyotah, Emiratesque,
  dan kawan-kawan — parodi, bukan nama asli persis) dicampur brand
  fiktif lokal/nasional untuk semua 23 negara, dalam 10 kategori
  industri (apparel, minuman, otomotif, bank/fintech, telekomunikasi,
  maskapai, e-commerce, energi, makanan, game/tech) dan 4 tier
  (lokal/nasional/regional/global). Slot apparel hanya diisi brand
  apparel; tiap slot menampilkan 4–5 tawaran beda brand/kategori
  dengan label tier + asal sponsor.
- **Sponsor menyesuaikan negara atau lintas negara**: pool tawaran
  mengikuti kelas klub — klub kecil/Liga 4 dominan brand lokal dan
  nasional negaranya (maks 1 lintas negara per slot), klub besar
  campuran negara sendiri + regional/global, klub elite dominan
  regional/global dengan jangkar nasional/regional. Nilai tetap
  diskalakan financeScale/fanbase/divisi agar ekonomi tidak rusak.
- **Negosiasi tanpa form angka manual**: form nilai kontrak manual
  dihapus. User memilih **paket kontrak dari dropdown** (Standar /
  Jangka Panjang / Jangka Pendek / Fokus Bonus Target — nilai,
  durasi, bonus siap pilih), lalu **Terima Paket**, **Nego
  +10%/+20%/+30%**, atau **Tolak**. Risiko nego ditampilkan jujur
  (peluang diterima/counter-offer/sponsor pergi, dipengaruhi
  Direktur Komersial dan tier brand), sponsor bisa counter-offer,
  maksimal 3 ronde, nilai akhir dibatasi 130% penawaran awal.
  Sponsor aktif dari save lama tidak hilang; tawaran format lama
  diganti katalog baru.
- Cache-bust `20261228-24`, cache SW `manajer-garuda-v3-21`, test
  baru `tests/v280.js` + audit UI Keuangan portrait/landscape.

## Manajer Garuda V2.8.1 (Kompetisi Detail, Tab Kompetisi Lain, Jadwal Redesign)

- **Klasemen detail lengkap** di semua tabel (liga, Apertura/Clausura/
  tabel tahunan, grup kontinental, grup timnas/Piala Dunia, kompetisi
  muda akademi): Pos, Klub berlogo, Main, Menang, Seri, Kalah, **GF,
  GA, GD**, Poin, dan form 5 laga terakhir. Portrait sempit menyembunyikan
  Mn/S/K/Form bertingkat agar tidak overflow; GF/GA/GD tetap tampil,
  landscape/desktop lengkap.
- **Marker rectangle berwarna di pinggir nomor posisi** + legenda
  berwarna dengan nama kompetisi dan range peringkat: Eropa
  UCL/UEL/UECL sesuai jatah negara, Asia ACL Elite/ACL Two, ASEAN Club
  Championship, Indonesia zona ASEAN Cup 4 besar, Amerika Selatan
  Libertadores/Sudamericana, promosi, dan degradasi. Jatah mengikuti
  model yang benar-benar berjalan: ASEAN Cup dan
  Libertadores/Sudamericana dimainkan; UCL/UEL/UECL/ACL/ASEAN Club
  Championship belum dimainkan sebagai turnamen user sehingga
  zonanya dilabel jujur **dunia latar**. Playoff promosi tidak
  dimodelkan, jadi tidak ditandai.
- **Tab Kompetisi Lain** sendiri di menu Kompetisi: tab utama
  (Kompetisi Saya) hanya berisi liga/turnamen yang user mainkan;
  semua info kompetisi non-user pindah ke Kompetisi Lain dengan
  **kartu rectangle berheader berwarna + badge status** (kontinental
  Amerika Selatan bila user bukan peserta, ASEAN Cup bila tidak
  lolos, Piala Dunia latar, kartu UCL/UEL/UECL/ACL/ASEAN Club
  Championship, dan kartu katalog liga negara lain yang jujur
  berlabel latar — bukan klasemen karangan).
- **Jadwal redesign**: kartu rectangle per pekan dengan header
  kompetisi + label pekan + badge status (Berikutnya/Selesai/
  Terjadwal), baris laga berlogo kedua klub, skor atau jam kick-off,
  penanda garis aksen untuk laga user, dan filter kompetisi
  (Semua/Liga/Piala/Kontinental/ASEAN/Final Liga). Hasil piala/
  kontinental memakai baris laga yang sama.
- Cache-bust `20261228-25`, cache SW `manajer-garuda-v3-22`, test
  baru `tests/v281.js` + audit UI Kompetisi/Kompetisi Lain/Jadwal
  portrait/landscape/desktop.

## Manajer Garuda V2.8.4 (Jelajahi Negara > Klub > Pemain + Marketplace Pemain)

- Menu Transfer kini tiga tab: **Jelajahi Negara**, **Marketplace Pemain**,
  dan **Negosiasi & Scout** (isi lama: negosiasi berjalan, klausul, penugasan
  scout cakupan klub/liga/negara/region/dunia, shortlist, rekomendasi, bebas
  transfer, pasar liga, riwayat).
- Jelajahi Negara: 23 negara berkartu bendera asli (jumlah liga/klub) →
  klub dikelompokkan per liga/divisi dengan logo asli dan kekuatan → klik
  klub untuk melihat skuadnya (nama, posisi, umur, kebangsaan, rating/
  potensi fog-of-war scout, nilai, gaji, kontrak, badge Dijual/Minta
  Dijual/Pinjaman/Pemain Muda) dan langsung **Bid** (dialog negosiasi
  counter-offer/klausul V2.5.1), **Pinjam**, atau **Shortlist**. Breadcrumb
  Negara › negara › klub dan pencarian negara/klub/pemain tersedia.
- Instansiasi tertunda: skuad klub yang belum aktif di save hanya pratinjau
  deterministik di memori (data pemain asli per liga di-lazy-load; klub tanpa
  data asli berlabel generated), jadi save tidak menggelembung hanya karena
  membuka-buka klub. Klub baru masuk save saat user Bid/Pinjam/Shortlist
  pemainnya, dan skuad hasil instansiasi identik dengan pratinjau.
- Marketplace Pemain: filter pencarian nama/klub, posisi, status
  (Dijual/Minta Dijual, Pinjaman = muda ≤23 atau daftar jual, Bebas
  Transfer, Kontrak ≤1 musim), negara asal klub, liga asal, rentang usia,
  rating/potensi minimum, nilai maksimum; sortir rating/potensi/termuda/
  termurah/termahal; paginasi 30 pemain per halaman. Pool-nya pemain klub
  yang sudah aktif di save (liga/piramida/ASEAN/kontinental/klub yang pernah
  diaktifkan lewat Jelajahi Negara) + bebas transfer — 705 klub katalog
  tidak digenerate massal. Pemain klub sendiri tidak pernah jadi target.
- Klub AI aktif melepas sebagian pemain pelapis ke daftar jual secara
  deterministik sekali per musim, sehingga filter Dijual hidup sejak awal.
  Fog-of-war, jendela transfer, klausul, dan counter-offer tetap berlaku;
  save lama aman tanpa migrasi paksa.

## Manajer Garuda V2.9.0 (Aturan UI global + Beranda + Berita)

- **Tidak ada form angka mentah di mana pun**: tawaran transfer, gaji,
  buy-back, bonus, counter negosiasi, harga tiket, dana sandbox, dan
  field angka Editor kini dipilih lewat **rectangle nilai terformat**
  (mis. Rp 25,00 Miliar) + button stepper −25%/−10%/−5%/+5%/+10%/+25%
  atau preset. Harga tiket = button pilihan harga per kompetisi.
  Umur marketplace = dropdown. Pencarian teks nama tetap ada.
- **Semua button aksi satu ukuran**: token global `--btn-h: 48px`,
  padding dan font sama untuk `.btn`, `.btn.small`, chip/tab aksi, dan
  stepper. Pengecualian: navigasi, badge label, baris konten yang bisa
  diklik (berita/kartu negara/perhatian), dan chip pemain di pitch.
- **Dropdown terdesain**: rectangle berbatas + chevron, tinggi sama
  dengan button, font 16px (Safari tidak auto-zoom).
- **Beranda lebih simple**: hero klub ringkas, 4 aksi cepat
  (Taktik/Skuat/Transfer/Keuangan), panduan "Langkah berikutnya",
  laga berikutnya menonjol, berita terbaru maks 2.
- **Berita & notifikasi**: deretan button filter diganti **satu
  dropdown kategori** (dengan jumlah + yang belum dibaca).
- Teks panjang dipangkas di banyak halaman tanpa menghilangkan efek
  angka penting. Ekonomi, save lama, scroll preservation, dan
  anti-zoom tidak berubah.
- Cache-bust `20261229-29`, cache SW `manajer-garuda-v3-26`, test
  baru `tests/v290.js`.

## Manajer Garuda V2.9.1 (Scouting & Marketplace halaman sendiri)

- **Menu Scouting sendiri** (bukan tab Transfer), fokus pemain muda:
  prospek klub aktif di save + bebas transfer terurut potensi, filter
  umur maks (≤19/21/23/25), posisi, potensi min, negara, wilayah, liga,
  dan klub — semua dropdown, tanpa form angka. Sortir potensi / ruang
  tumbuh / rating / termuda, paginasi 30 per halaman, fog-of-war scout %
  tetap, aksi Shortlist/Bid/Pinjam per pemain. Penugasan scout
  (klub/liga/negara/region/dunia), shortlist, dan rekomendasi pemandu
  bakat pindah ke halaman ini.
- **Menu Marketplace Pemain sendiri**: seluruh filter V2.8.4 utuh
  (posisi, status Dijual/Minta Dijual/Pinjaman/Bebas/Kontrak ≤1, negara,
  liga, umur, rating/potensi min, nilai maks), sortir, paginasi
  30/halaman, Bid/Rekrut/Pinjam/Shortlist, plus info jendela transfer.
- **Menu Transfer** kini hanya Jelajahi Negara + Negosiasi, dengan
  tombol pintas ke Scouting/Marketplace; daftar bebas transfer dan
  pasar liga yang duplikat dihapus dari Transfer. Bid dari halaman
  mana pun mendarat di tab Negosiasi.
- Navigasi: Scouting & Marketplace masuk grup Klub di rel
  landscape/desktop dan sheet "Lainnya" di portrait; bottom nav tetap
  satu baris ramping. Aturan V2.9.0 berlaku (button 48px seragam,
  dropdown chevron 16px, nol form angka, anti-zoom, scroll aman).
  Pool tidak mass-generate 705 klub; save lama aman, ekonomi tetap.
- Cache-bust `20261229-30`, cache SW `manajer-garuda-v3-27`, test
  baru `tests/v291.js`.

## Manajer Garuda V2.9.2 (Heatmap visual, gol per posisi, taktik dropdown)

- **Heatmap jadi peta panas sungguhan**: gradasi warna halus
  (kuning → oranye → merah) di atas lapangan dengan garis lapangan dan
  legenda Sedikit → Banyak. Angka per kotak dihapus.
- **Pencetak gol realistis per posisi**: akar bug-nya bobot gol lama
  memeriksa slot generik FW/MF/DF padahal slot formasi spesifik
  (ST/CMF/LCB), jadi semua pemain termasuk kiper berbobot sama.
  Sekarang bobot per posisi slot: penyerang tertinggi, gelandang
  menengah, bek rendah (naik saat sepak pojok untuk sundulan), kiper
  nyaris nol dan tidak pernah jadi eksekutor penalti/tendangan bebas
  atau pemain pengganti outfield. Gol berulang bek/kiper dalam satu
  laga makin langka. Bukti simulasi 1.980 laga / 5.372 gol:
  FW 66,0%, MF 25,2%, DF 8,8%, GK 0; hattrick hanya penyerang (48).
  Akademi memakai bobot yang sama.
- **Taktik tanpa drag-and-drop**: kartu pemain di pitch statis, pemain
  dipilih lewat dropdown per posisi yang **hanya berisi pemain yang
  memang bermain di posisi itu** (utama/sekunder). Bila tidak ada yang
  cocok dan fit, opsi darurat tampil terpisah agar tidak soft-lock.
- **Posisi slot formasi bisa diubah** per slot lewat dropdown pilihan
  area yang masuk akal, mis. RW → SS atau DMF → CMF, **kecuali kiper
  terkunci GK**. Chip pitch pindah ke koordinat posisi baru, dropdown
  pemain mengikuti posisi baru, pilihan tersimpan per formasi di save,
  dan save lama aman dengan posisi bawaan.
- Cache-bust `20261229-31`, cache SW `manajer-garuda-v3-28`, test
  baru `tests/v292.js`.

## Manajer Garuda V2.9.3 (Database dunia, negosiasi, harga bintang, label, agen)

- **Database diperbanyak + pencarian seluruh dunia**: katalog naik
  23 negara/36 liga/705 klub → **24/37/735** dengan Amerika Serikat /
  Major League Soccer (30 klub asli, bendera AS asli, badge prosedural
  berlabel karena logo asli belum tersedia). 110 pemain asli MLS
  (bintang & inti tiap klub, Inter Miami skuad inti asli 16 termasuk
  **Lionel Messi**); sisa skuad generated berlabel jujur. Pencarian nama
  di Marketplace & Scouting kini menyisir database **seluruh liga**,
  jadi **Cristiano Ronaldo (Al Nassr)** dan **Messi (Inter Miami)**
  ketemu dari karier mana pun, termasuk halaman Scouting (pencarian
  nama eksplisit mengabaikan batas umur muda). Klub hasil pencarian
  hanya pratinjau; masuk save saat Bid/Pinjam/Shortlist. Region scout
  Amerika Utara ditambah; save lama aman.
- **Bug negosiasi bertumpuk diperbaiki di akar**: cermin `pendingOffer`
  dari thread teratas sebelumnya dikonversi ulang jadi thread duplikat
  setiap render/klik, sehingga tawaran menumpuk berlapis dan hanya
  yang paling bawah bisa diproses. Sekarang semua tawaran bisa
  diterima/ditolak/counter satu-satu, yang hilang tepat yang diklik,
  dan duplikat lama di save dibersihkan otomatis.
- **Harga pemain bintang mengikuti pasar nyata**: kurva nilai elite
  (rating >85) dipercuram mulus + rating megabintang dunia
  diselaraskan deterministik (tidak lagi acak dari kekuatan klub).
  Bintang tidak dipaksakan triliunan: elite umumnya ratusan miliar,
  hanya yang paling elite menyentuh triliunan. Contoh: Mbappe
  ±Rp0,97 triliun, Yamal ±Rp0,99 triliun, Bellingham ±Rp0,79 triliun,
  Haaland ±Rp1,15 triliun, Ronaldo ±Rp43 miliar (umur 41, pamor
  komersial), Messi ±Rp99 miliar — tidak ada lagi sekelas Mbappe
  cuma Rp20 miliar.
  Pemain biasa/liga kecil tidak berubah; anggaran AI klub kaya
  diskalakan sepadan. Save lama nilai/klausul dihitung ulang sekali
  + berita penjelasan, saldo tidak diubah.
- **Label ikon bintang & wonderkid** konsisten di skuad, scouting,
  marketplace, browse klub, detail pemain, akademi, timnas, shortlist,
  dan berita transfer. Bintang = rating 85+ atau megabintang dunia;
  wonderkid = umur ≤21 + potensi 86+ (ikon sparkles).
- **Nama agen sesuai negara/liga**: pemain Premier League/Eropa
  beragen nama Eropa/internasional, MLS Amerika, Asia nama Asia,
  Amerika Selatan nama Latin; pemain Indonesia boleh beragen
  Indonesia, di liga Indonesia pemain asing beragen internasional.
  Berlaku juga save lama (nama diganti deterministik, gaya/fee/
  loyalitas tidak berubah).
- Cache-bust `20261229-32`, cache SW `manajer-garuda-v3-29`, test
  baru `tests/v293.js`, aset `v293-assets.zip` (bendera AS).

## Manajer Garuda V2.9.3.1 (Hotfix Messi save lama)

- **Lionel Messi ketemu lagi di save lama**: di production V2.9.3,
  pencarian "Messi"/"Lionel" di Marketplace & Scouting save lama
  kosong dan skuad Inter Miami tampil generated, padahal Cristiano
  Ronaldo ketemu. Akar masalahnya bukan save: workflow deploy tidak
  menyalin folder `data/` ke situs production — data pemain hanya
  datang dari zip aset lama, jadi file liga baru
  `data/players/us-mls.js` tidak pernah sampai production (404)
  sementara tes lokal memuat file itu langsung dari repo. Deploy
  sekarang menyalin `data/` (zip lama tetap menimpa bila lebih baru)
  dan gagal bila ada file data pemain repo yang hilang di situs,
  supaya liga/negara baru berikutnya tidak hilang diam-diam lagi.
- Loader data pemain kini ber-cache-bust versi dan kegagalan muat
  tidak lagi mengunci sesi (pencarian berikutnya mencoba lagi);
  pratinjau klub berskuad-asli-parsial (bintang MLS) tidak lagi
  memakai cache generated basi dan dilabeli jujur "sebagian pemain
  asli (bintang) + generated".
- Cache-bust `20261229-33`, cache SW `manajer-garuda-v3-30`, test
  baru `tests/v2931.js` (simulasi build situs production dari
  workflow deploy + save lama cari Messi/Ronaldo + browse AS 30 klub).

## Manajer Garuda V2.9.4 (Kompetisi kontinental penuh + koefisien + audit promosi/degradasi)

- **Semua kompetisi kontinental katalog kini benar-benar dimainkan**,
  bukan dunia latar: Liga Champions (UCL) 24 klub 6 grup, Liga Europa
  (UEL) 16 klub 4 grup, Liga Konferensi (UECL) 8 klub 2 grup,
  ACL Elite 16, ACL Two 16, ASEAN Club Championship (ACC) 12
  (8 slot koefisien + 4 undangan AFF berlabel adaptasi), Copa
  Libertadores 32, Copa Sudamericana 32 (peringkat 3 Libertadores
  turun ke playoff Sudamericana), Concacaf Champions Cup 16
  (adaptasi katalog: hanya MLS), dan Piala Dunia Antarklub (CWC)
  8 juara kontinental musim sebelumnya, knockout satu leg tempat
  netral di awal musim. Grup kandang-tandang, knockout dua leg,
  final netral, 14 ronde tengah pekan masuk kalender klub user;
  laga user dimainkan live/sim seperti liga, laga lain hasil latar
  dengan statistik pencetak gol/assist/kartu/clean sheet. Hadiah
  partisipasi/menang/naik babak/juara per tier kompetisi.
- **Kualifikasi dari posisi klasemen musim sebelumnya** (+ juara
  bertahan, juara tier bawah naik tier, juara piala domestik negara
  user ke tier terendah wilayahnya): finis zona UCL berarti musim
  depan benar-benar ada jadwal UCL. Save lama di tengah musim
  di-seed musim berjalan dari klasemen/standing saat ini, sisa ronde
  disisipkan ke jadwal, diumumkan berita, turnamen
  Libertadores/Sudamericana lama dipertahankan.
- **Halaman Kompetisi satu dropdown** untuk memilih Kompetisi Saya,
  tiap kompetisi kontinental, Koefisien & Slot, Piala Dunia, atau
  Liga Negara Lain. Tiap kompetisi halaman sendiri: klasemen grup,
  bracket knockout, jadwal/hasil, top skor, top assist, kartu
  kuning, clean sheet kiper.
- **Koefisien liga/negara dinamis** pola UEFA/AFC (adaptasi game,
  bukan tabel resmi): poin menang 2/imbang 1 berbobot tier + bonus
  babak, dirata-rata per peserta, digulirkan ke koefisien negara.
  Peringkat koefisien menentukan template slot musim berikutnya —
  makin bagus slot bertambah/naik tier, makin jelek berkurang,
  total peserta tiap kompetisi tetap. Slot awal: Inggris/Spanyol/
  Italia/Jerman UCL 4/UEL 2/UECL 1, Prancis 3/2/1, Belanda/Portugal
  2/2/1, Belgia 1/2/1; Arab Saudi ACL Elite 4/Two 1, Jepang/Korea
  3/2, Australia 2/1, Thailand/Indonesia/Malaysia/Vietnam
  Elite 1/Two 2/ACC 1, Singapura/Filipina Two 1/ACC 2;
  Brasil/Argentina Libertadores 8/Sudamericana 7, Kolombia 6/6,
  Uruguay/Chile 5/6; AS Concacaf 16. Zona warna klasemen mengikuti
  slot koefisien aktual; perubahan diumumkan berita akhir musim.
- **Audit promosi/degradasi semua piramida katalog**: Indonesia
  semua batas bertukar tiap musim (Liga 1↔2: 3, 2↔3: 3, 3↔4: 4
  juara grup Liga 4 — sebelumnya hanya batas tier user), Eropa
  8 negara tier 1↔2: 3, Brasil 4, Argentina 2; tim B/Jong/reserve
  tidak promosi ke divisi induk; negara satu liga di katalog
  dilabeli tanpa promosi/degradasi (divisi bawahnya belum ada di
  katalog, tidak dikarang). Ukuran pool terbukti invariant dan
  tanpa klub dobel/hilang di simulasi multi-musim.
- Adaptasi jujur: format bukan format resmi (jumlah peserta dari
  negara katalog), nama pencetak gol latar bisa generated bila data
  skuad asli klub itu belum termuat, juara piala negara lain tidak
  disimulasikan, klasemen penuh liga negara lain tetap kartu katalog.
- Cache-bust `20261229-34`, cache SW `manajer-garuda-v3-31`, test
  baru `tests/v294.js`.

## Manajer Garuda V2.9.5 (Sistem dinamis)

- **Nilai pasar & gaji dinamis**: faktor performa dari menit bermain,
  gol/assist per 90, clean sheet (GK/DF), rating rata-rata per laga,
  umur/potensi (wonderkid yang benar-benar main naik ekstra, veteran
  kehilangan menit turun ekstra). Nilai semua klub terinstansiasi
  diperbarui tiap 4 matchday menuju target dinamis maks ±14% sekali
  update, panah tren di Skuat, berita bila bintang klub user berubah
  ≥10%. Tuntutan gaji perpanjangan/negosiasi mengikuti faktor yang
  sama: inti produktif minta naik, pemain jarang main lebih mau
  menerima gaji lebih kecil/pindah. Performa musim lalu terbawa
  sebagian ke nilai/gaji awal musim baru.
- **Target dewan dinamis per kompetisi**: liga, piala domestik, dan
  tiap kompetisi kontinental yang diikuti punya target babak/posisi
  sendiri, dihitung dari capaian musim lalu + kekuatan/dana klub +
  kompetisi yang diikuti (finis 1 dari target 7 → target juara lagi
  + UCL perempat/semifinal; anjlok/kas minus → target realistis
  turun). Ditampilkan di menu Karier, diumumkan berita awal musim,
  kepercayaan dewan menilai hasil + babak yang dicapai terhadapnya.
- **Skema Tim A/B/C per kompetisi**: tiap skema susunan XI sendiri
  dari dropdown posisi (aturan V2.9.2 tetap), pemetaan kompetisi →
  skema bisa diatur (default Liga/Kontinental Tim A, Piala Tim B;
  kompetisi kontinental spesifik bisa dipetakan sendiri), otomatis
  dipakai saat laga kompetisi itu. AI juga merotasi di piala.
  Rotasi menjaga stamina/moral dan menyebar menit bermain.
- **Kondisi pemain dinamis**: menit aktual dari menit pergantian,
  workload menumpuk, kebugaran/moral/form bergerak dari beban main,
  hasil, peran (bintang dicadangkan moral turun lebih dalam), dan
  kontribusi; istirahat memulihkan. Ikon status di Skuat/bangku
  cadangan (Prima/Form bagus/Lelah/Moral rendah/Kelelahan/Cedera).
  Pemain kelelahan rating efektifnya turun tajam dan risiko cedera
  naik (korban cedera berbobot kondisi).
- **Substitusi dinamis**: engine memilih pergantian dari skor, menit,
  kondisi, kartu kuning, dan kebutuhan taktik (kalah tambah
  penyerang, unggul akhir laga tambah gelandang bertahan/lindungi
  bintang & eksekutor bola mati, unggul besar beri menit pemain
  muda), lengkap dengan alasan di komentar; AI lawan logika sama.
  Saat live match ada kartu Rekomendasi Asisten dengan button
  Terima/Abaikan — jujur soal arsitektur seed: Terima berarti
  pemain itu diistirahatkan di laga berikutnya (efek nyata ke XI).
- **Fix gap Jadwal V2.9.4**: fixture grup kontinental klub user kini
  tampil di Jadwal & Hasil sebelum ronde dimainkan (pratinjau
  deterministik dari grup; sebelumnya semua ronde tampil "Pasangan
  belum diundi" sampai dimainkan). Knockout yang belum diundi tetap
  dilabeli jujur. Timeout workflow Validate dinaikkan 5 → 10 menit
  karena suite membesar (final V2.9.4 timeout di 5 menit).
- Migrasi save lama idempoten: lineup lama jadi Tim A, target liga
  musim berjalan tidak diubah diam-diam, field kondisi/statistik
  dilengkapi. Cache-bust `20261229-35`, cache SW
  `manajer-garuda-v3-32`, test baru `tests/v295.js`.

## Manajer Garuda V2.9.6 (Staff per negara, timnas banyak negara, taktik klik/swipe)

- **Staff nama sesuai negara klub**: tim staff klub luar mayoritas
  negara klub itu plus beberapa asing sewilayah/dunia — bukan nama
  Indonesia lagi, kecuali Anda sengaja merekrut orang Indonesia.
  Klub liga Indonesia mayoritas lokal dan boleh campuran asing.
  Marketplace Staff campuran kewarganegaraan (lokal, asing, dan
  kandidat Indonesia di klub luar) dengan bendera + negara asal di
  kartu dan modal rekrut; nama selalu dari pool negara asalnya.
  Save lama: staff klub luar yang bernama/berasal Indonesia diganti
  deterministik jadi staff negara klub tanpa mengubah
  rating/gaji/peran, berita migrasi sekali.
- **Undangan melatih timnas banyak negara**: bukan hanya Indonesia.
  Syarat rating mengikuti peringkat FIFA (elite ranking ≤10 butuh
  rating 82+, ranking ≤25: 78, ≤50: 72, ≤80: 66, ≤120: 60, negara
  kecil 55; Garuda tetap 62 atau 58+trofi/target). Maks 4 undangan
  sekaligus (Indonesia bila layak, negara terkuat terjangkau, pilihan
  sewilayah), bisa terima/tolak satu per satu. Timnas yang diterima
  dimainkan penuh: 8 jendela FIFA, kualifikasi Piala Dunia, piala
  benua sesuai konfederasi (Euro/Copa América/Piala Asia/Gold Cup
  dll), kualifikasi piala benua, dan Piala Dunia 32 tim bila lolos.
  Pool pemain dari katalog negara itu (klub terinstansiasi + katalog
  klub terkuat berlabel asli/generated); negara tanpa katalog klub
  poolnya terbatas dan dilabeli jujur, sisanya generated berlabel.
- **Taktik klik + swipe di pitch** (permintaan screenshot user):
  dropdown "Pilih Pemain per Posisi" di bawah pitch dihapus. Klik
  card pemain di lapangan membuka panel slot: ganti pemain (hanya
  yang memang fit posisi itu, darurat berlabel) dan ganti posisi
  slot (RW→SS, DMF→CMF, kiper terkunci). Geser/swipe card kiri/
  kanan siklus pemain fit berikutnya/sebelumnya tanpa mengganggu
  scroll vertikal dan tanpa auto-zoom. Berlaku skema Tim A/B/C.
  Header Starting XI dirapikan agar judul tidak ketumpuk teks lain.
- Cache-bust `20261229-36`, cache SW `manajer-garuda-v3-33`, test
  baru `tests/v296.js`.

## Manajer Garuda V2.9.7 (Sponsor berkartu & penawaran berkala)

- **Slot komersil berkartu berbatas jelas**: halaman Keuangan kini
  ringkasan di atas (total komersial/musim, slot aktif/kosong,
  penawaran masuk, reputasi klub), lalu tiap slot kartu sendiri
  berisi logo teks parodi, nama sponsor, tier/asal/industri, nilai/
  musim, sisa kontrak, bonus target, termin terbayar, dan button
  seragam 48px **Perpanjang / Nego +10% / Nego +20% / Ganti** untuk
  slot aktif atau **Lihat Penawaran** untuk slot kosong. Tidak ada
  lagi teks sponsor menumpuk tanpa batas/button.
- **Penawaran Masuk terpisah jelas** per slot yang dipilih: kartu
  tawaran sendiri-sendiri dengan dropdown paket kontrak dan button
  Terima Paket / Nego +10/+20/+30% / Tolak, risiko nego ditampilkan
  jujur, tanpa form angka mentah.
- **Sponsor diperbanyak 182 → 313 brand parodi** (brand besar
  diplesetkan), industri 10 → 17 (baru: kesehatan, asuransi,
  properti, ritel, media, logistik, kosmetik), pool lokal/nasional
  tiap 24 negara diperdalam, regional/global lintas negara ditambah.
- **Penawaran masuk berkala** tiap 6 pekan mengikuti reputasi/
  prestasi klub (posisi liga, kepercayaan dewan, fanbase, divisi,
  kontinental): slot kosong dapat tawaran segar, sponsor sisa
  kontrak 1 musim membuka negosiasi perpanjang, ada berita.
- **Perpanjang/nego/ganti**: perpanjang aman +2 musim nilai
  menyesuaikan reputasi; nego naik +10/+20% odds jujur (diterima
  +2 musim, counter +1 musim, ditolak kontrak berjalan tetap);
  ganti sponsor aktif dari penawaran masuk dengan kompensasi putus
  kontrak 15% nilai semusim bila sisa kontrak >1 musim.
- **Review prestasi akhir musim**: finis 3 besar nilai sponsor naik
  8%; finis zona bawah nilai turun 10% dan sponsor berdurasi
  panjang bisa membatalkan sisa kontrak.
- Migrasi save lama: sponsor aktif tidak hilang/berubah, berita
  V2.9.7 sekali. Cache-bust `20261229-37`, cache SW
  `manajer-garuda-v3-34`, test baru `tests/v297.js`.

## Manajer Garuda V2.9.8 (Jelajah kompetisi semua negara & bracket)

- **Jelajah Negara** di menu Kompetisi: pilih negara (bendera) lalu
  kompetisinya — liga tiap divisi katalog, piala domestik, piala liga
  (Inggris/Portugal/Jepang/Malaysia/Thailand, sesuai format nyata),
  dan super cup. Tiap liga: klasemen lengkap (zona berwarna, form),
  hasil pekan terakhir, jadwal pekan berikutnya, top skor/assist.
  Liga 4 tampil per grup wilayah. Liga user sendiri memakai tabel
  nyata, bukan simulasi.
- **Negara lain benar-benar bergerak**: klasemen/cup/super cup negara
  lain disimulasikan latar secara ringan mengikuti progres pekan liga
  user (hasil dari kekuatan klub katalog, berlabel "simulasi latar"),
  tanpa instansiasi skuad dan save tetap ringkas (worldComp semusim
  ±150KB). Juara liga/cup latar konsisten: peringkat latar menentukan
  kualifikasi kontinental musim depan, juara piala semua negara
  mendapat tiket tier kontinental terendah wilayahnya, dan
  promosi/degradasi piramida negara lain bertukar pool musim
  berikutnya (tim B/reserve tidak promosi).
- **Super cup negara user dimainkan** sebagai fixture pembuka musim
  bila klub user peserta (juara liga vs juara piala musim lalu;
  musim pertama adaptasi dua klub terkuat, berlabel), lengkap hadiah
  dan berita juara. Super cup negara lain hasil latar awal musim.
- **Bracket per babak di semua kompetisi**: UCL/UEL/UECL/ACL
  Elite/ACL Two/ASEAN/Libertadores/Sudamericana/Concacaf/CWC, Piala
  Dunia, dan piala domestik kini punya tab babak (Playoff/32/16
  besar/perempat final/semifinal/final sesuai format) yang bisa
  dilihat **sebelum** fase grup selesai — pasangan belum diundi
  tampil sebagai slot "Belum diundi" jujur, lalu terisi agregat dua
  leg, penalti, dan pemenang setelah dimainkan.
- Format cup/super cup negara lain adalah adaptasi game berlabel:
  peserta 16 terkuat tier-1 (+tier-2 bila kurang), satu leg, penalti
  bila imbang; nama kompetisi mengikuti nama nyata tiap negara.
  Migrasi save lama: klasemen latar diisi sampai progres pekan saat
  ini, berita sekali, idempoten. Cache-bust `20261229-38`, cache SW
  `manajer-garuda-v3-35`, test baru `tests/v298.js`.

## Manajer Garuda V2.9.9 (Tutorial, pencarian global, autosave, sim cepat)

- **Tutorial awal 1 menit** untuk karier baru: 5 langkah singkat
  (mode/pilih klub, lineup klik/swipe, main pekan, transfer/scouting,
  kesehatan klub), bisa dilewati, tiap langkah punya button menuju
  halaman terkait, dan bisa dibuka lagi dari menu Lainnya atau kartu
  Save & Bantuan di Beranda. Save lama tidak dipaksa melihatnya.
- **Pencarian global satu kotak** di topbar: pemain, klub, negara,
  dan kompetisi dalam hasil berkelompok. Pemain memakai pool aktif +
  bebas transfer + katalog lazy-load yang sama dengan Marketplace,
  jadi bintang dunia seperti Messi/Ronaldo ketemu dari karier mana
  pun; klik pemain membuka detail (klub sendiri) atau negosiasi Bid,
  klub/negara membuka Jelajahi Negara, kompetisi membuka halaman
  Kompetisi/Jelajah Negara yang tepat.
- **Indikator autosave jelas**: pill status di topbar dan Beranda
  menampilkan Menyimpan… / Tersimpan + jam simpan terakhir / Gagal
  menyimpan, tanpa toast spam (toast hanya sekali per kegagalan
  beruntun, seperti sebelumnya).
- **Sim cepat 1 pekan / 4 pekan** di Beranda memakai mesin matchday
  yang sama dengan Main Laga, lalu menampilkan ringkasan hasil laga,
  berita penting, cedera baru, dan perubahan saldo. Sim berhenti
  sebelum pekan berikutnya bila muncul keputusan penting: negosiasi/
  tawaran transfer, undangan timnas, tawaran kerja, kontrak pemain
  inti kritis, musim selesai, atau karier berakhir — dengan button
  menuju halaman penanganannya. Cache-bust `20261229-39`, cache SW
  `manajer-garuda-v3-36`, test baru `tests/v299.js`.

## Manajer Garuda V2.9.10 (Lemari trofi, ikon kondisi, berita ringkasan)

- **Lemari trofi + riwayat karier visual di menu Karier**: trofi juara
  per kompetisi/musim dengan ikon (liga, piala, super cup, ASEAN,
  semua kontinental, timnas), runner-up yang benar-benar tercatat
  (peringkat 2 liga / kalah final; runner-up lama tanpa bukti final
  tidak dikarang), penghargaan individu pemain klubmu, klub yang
  pernah dilatih, riwayat timnas, linimasa per musim, dan statistik
  karier manajer (rekor, % menang, poin/laga, promosi/degradasi,
  pemecatan). Musim baru mencatat trofi/runner-up terstruktur di
  summary akhir musim, termasuk final piala/kontinental/super cup.
- **Penghargaan digabung ke Karier**: menu dan halaman Penghargaan
  terpisah dihapus, arsip penghargaan liga pindah ke Karier, tautan
  lama ke Penghargaan mendarat di Karier. Pencapaian/Sejarah yang
  duplikat di menu Kompetisi juga dihapus.
- **Ikon cedera/kebugaran/kondisi konsisten** di semua daftar pemain
  lewat jalur badge tunggal: Skuat, kontrak habis, modal pemain,
  Akademi, Taktik, Timnas, Transfer, Jelajahi Negara, Scouting,
  Marketplace, shortlist, pencarian global. Pemain pratinjau katalog
  yang belum aktif di save tidak diberi kondisi karangan. Badge
  cedera/skorsing manual yang duplikat dihapus.
- **Berita rutin jadi ringkasan mingguan**: kabar rutin (akademi,
  scout, dunia, fasilitas, nilai pasar, dll) diterbitkan sebagai satu
  Ringkasan Mingguan berkelompok per kategori di akhir pekan liga,
  isi lengkapnya bisa dibuka dari detail berita. Berita penting
  (tawaran, juara, promosi/degradasi, peringatan/pemecatan dewan,
  undangan timnas, konferensi menunggu, penghargaan akhir musim)
  tetap langsung. Tengah pekan kontinental tidak menerbitkan
  ringkasan dobel. Arsip berita save lama tidak dihapus.
- **Pilihan berefek nol dihapus**: fokus tugas staff "Seimbang" di
  semua peran dan fokus latihan tim "Seimbang" dihapus; fokus
  "Taktik Tim" kini berefek nyata (serangan+pertahanan laga naik,
  perkembangan sedikit turun). Save lama dipindah otomatis ke fokus
  berefek. Teks penjelasan berulang di beberapa halaman dipangkas.
  Cache-bust `20261229-40`, cache SW `manajer-garuda-v3-37`, test
  baru `tests/v2910.js`.

## Manajer Garuda V2.9.11 (Sponsor popup, chip pemain, ranking dunia, Target Dewan)

- **Sponsor redesign total — popup penawaran**: tombol **Lihat
  Penawaran**/**Ganti** kini membuka popup/modal berisi daftar
  tawaran slot itu langsung di depan mata (scroll internal, tombol
  Tutup jelas), bukan lagi list tersembunyi di bawah halaman yang
  kliknya terasa tidak ter-acc. Tawaran terpilih ter-highlight
  (tombol Pilih), paket kontrak tetap dropdown, dan hasil
  **Terima/Nego/Tolak** tampil jelas sebagai banner di popup + toast;
  slot langsung terisi/berubah. List penawaran di bawah halaman
  dihapus total.
- **Badge bintang/wonderkid ikon saja** di semua halaman (tanpa teks
  "Bintang"/"Wonderkid" di samping ikon; makna tetap di
  title/aria-label). Badge pemain muda juga ikon saja.
- **Keterangan pemain jadi grid chip berlabel** (rating, posisi,
  potensial, scout %, umur, negara + bendera, klub + logo, nilai,
  gaji, kontrak) di Scouting, Marketplace, Transfer/Jelajahi Negara,
  shortlist, pencarian global, Skuat (termasuk statistik/kondisi/
  gaji-nilai), Akademi, modal pemain, dan modal negosiasi — tidak ada
  lagi teks polos "a • b • c" yang menumpuk untuk data itu.
- **Berita berjarak konsisten**: kartu berita berbatas dengan padding
  dan jarak antar kartu yang sama, tidak lagi menempel.
- **Pill autosave = tombol Cari**: ukuran, bentuk, dan padding sama
  persis dari satu token CSS yang sama.
- **Teks panjang di rectangle/button diganti ikon simple + label
  pendek** (mis. Perpanjang +2, Konferensi Pers, Tandai Dibaca,
  Ekspor/Impor, Cari, Tutorial) dengan aria-label tetap lengkap.
- **Preview klasemen liga negara lain bisa diklik** di mana pun
  (Liga Negara Lain, koefisien, Berita Dunia, ranking liga) menuju
  tabel penuh Jelajah Negara kompetisi itu — tidak ada preview mati.
- **Ranking Liga Dunia** di menu Kompetisi: 24 liga katalog dari
  koefisien liga, kekuatan klub teratas, dan prestasi kontinental
  negara (koefisien bergerak tiap akhir musim, gerakan naik/turun
  vs musim lalu), barisnya bisa diklik ke klasemen penuh.
- **Ranking Timnas FIFA** di menu Kompetisi: 89 timnas termasuk
  semua negara katalog liga, poin bergerak dari hasil timnasmu dan
  laga latar antar timnas lain, bendera untuk negara katalog,
  gerakan vs awal musim.
- **Target Dewan halaman sendiri** (menu Target Dewan): target per
  kompetisi (liga, piala, kontinental, anggaran gaji, menit U-21)
  dengan capaian berjalan, status tercapai/di jalur/terancam/gagal,
  progres, kepercayaan dewan, riwayat target musim lalu, dan log
  perubahan kepercayaan. Beranda dan Karier menampilkan ringkasan
  status + tombol ke halaman itu.
- **Perapihan UI (panduan bos)**: satu layar satu tombol hijau solid
  (Main Laga di header 1 baris bersama nama klub, ikon cari, ikon
  simpan kecil), spacing kelipatan 4 (tepi 12, padding kartu 16,
  jarak kartu 12, radius kartu 16/tombol 12, tombol min 48px boleh
  2 baris), teks judul halaman 20/judul kartu 16/isi 14/label min
  12, label tombol maks 2 kata, penjelasan panjang di balik Info,
  aksi uang (perpanjang kontrak, upgrade, tebus opsi, rawat
  lapangan, pinjaman dewan) wajib konfirmasi. Beranda diringkas:
  laga berikutnya, Perlu perhatian maks 3 baris, 4 angka, Sim,
  berita terbaru — tanpa duplikasi Main Laga/nav/konferensi/nama
  klub/suara-save. Halaman **Pengaturan** baru (suara, getaran,
  slot, ekspor, impor, tutorial). Skuat 1 baris "N kontrak habis"
  + daftar 2 baris/pemain; Taktik susunan di atas + cuaca chip
  angka (Peluang/Stamina/Cedera) + pengaturan 2 kolom; Jadwal
  pekan ini + Sebelum/Sesudah; Scouting/Pasar tombol Filter +
  10 hasil + Muat lagi; Keuangan tab Ringkasan/Sponsor/Riwayat
  dengan total masuk/keluar/selisih + rincian expand; Transfer
  status jendela 1 baris lalu tab; Staff nama/rating/gaji/kontrak
  dengan detail saat tap; Klasemen Pos/Klub/Main/GD/Poin nama
  klub tidak terpotong; buat karier "Langkah x dari 5", nama
  manajer di atas, mode 1 kolom, Kode dunia di Opsi lanjutan;
  live match 1x/2x/4x segmented control, hanya Pause hijau solid;
  posisi sebelum laga pertama "Belum main". **Pinch-zoom dibuka**
  (maximum-scale/user-scalable dihapus), input tetap 16px agar
  Safari tidak auto-zoom saat fokus.
- **Kontinental benar-benar diundi & dimainkan sampai juara**:
  babak berikutnya diundi segera setelah babak sebelumnya selesai
  (bracket tidak lagi statis "akan diundi"), CWC terundi sejak awal
  musim dan berjalan latar walau kamu lolos kompetisi lain, dan
  semua kompetisi selesai sampai juara di sim biasa maupun fast
  sim, lolos maupun tidak. Format babak mengikuti kompetisi nyata
  (tidak dipaksa 16 besar):

  | Kompetisi | Format nyata | Adaptasi katalog game |
  |---|---|---|
  | UCL/UEL | 36 klub fase liga 1 tabel, 8 laga, top 8 ke 16 besar, 9–24 playoff KO 2 leg, 16/QF/SF 2 leg, final 1 laga netral | Peserta katalog grup, babak KO sama (16/QF/SF 2 leg, final netral) |
  | UECL | Sama seperti UCL, fase liga 6 laga | Peserta katalog, babak KO sesuai peserta |
  | ACL Elite | 24 klub 2 wilayah × 12, fase liga 8 laga, top 8/wilayah ke 16 besar, QF/SF/final 1 leg terpusat Jeddah | Grup katalog, QF/SF/final 1 leg netral |
  | ACL Two | 32 klub 8 grup × 4, top 2 ke 16 besar, 16/QF/SF 2 leg per wilayah, final 1 leg | Grup katalog, babak KO sama |
  | ASEAN/Shopee Cup | 2025-26: 14 klub 2 grup × 7 single round-robin, top 2 langsung semifinal 2 leg, final 2 leg | 12 klub 2 grup × 6, top 2 langsung semifinal 2 leg, final 2 leg |
  | Libertadores | 32 klub 8 grup × 4, top 2 ke 16 besar, peringkat 3 turun Sudamericana, 16/QF/SF 2 leg, final 1 laga netral | Grup katalog, babak KO sama |
  | Sudamericana | 32 klub 8 grup × 4, juara grup ke 16 besar, runner-up playoff 2 leg vs peringkat 3 Libertadores, 16/QF/SF 2 leg, final netral | Playoff 2 leg, babak KO sama |
  | Concacaf Champions Cup | 27 klub KO murni Round One/16/QF/SF/Final | Katalog MLS saja (berlabel), babak KO sesuai peserta |
  | CWC FIFA | 32 klub 8 grup × 4, top 2 ke 16 besar 1 leg sampai final, 4 tahunan | 8 juara kontinental tahunan (berlabel): QF/SF/Final 1 leg |

  Sumber format: uefa.com, the-afc.com, aseanutdfc.com,
  concacaf.com, fifa.com, Wikipedia edisi 2025-26.
- **Semua dinamis, bukan statis/dummy**: ranking liga dunia,
  ranking FIFA, bracket/undian/hasil kontinental, klasemen negara
  lain, target dewan, dan tawaran sponsor bergerak dari hasil
  simulasi nyata di save dan berbeda antar seed (dibuktikan test
  V2.9.11). Pengecualian dummy hanya yang diizinkan dan berlabel:
  Liga 4 tanpa logo/pemain asli dan badge prosedural MLS.
- **Minta dijual tidak otomatis dijual**: permintaan pemain hanya
  berita + badge Minta Dijual; manajer memutuskan **Setujui**
  (baru masuk daftar transfer) atau **Tolak** (moral/loyalitas
  turun, ada cooldown agar tidak spam).
- **Moral starter adil**: menit bermain nyata menahan/menaikkan
  moral (starter tidak runtuh hanya karena hasil tim), cadangan
  tanpa menit turun; modal pemain menampilkan chip alasan moral
  (menit, peran, hasil tim, kontrak, status).
- Migrasi save lama aman: kontrak sponsor aktif dan poin timnas
  tidak hilang, ranking di-seed dari progres save, berita migrasi
  sekali. Cache-bust `20261229-41`, cache SW `manajer-garuda-v3-38`,
  test baru `tests/v2911.js`.

## Manajer Garuda V3.14 (Regression Blueprint Final)

- Regression audit Playwright menyeluruh (splash + 19 layar +
  tab Sponsor + modal pemain/search/tutorial/sponsor + Menu
  Lainnya + live match & tab Statistik) di lebar
  320/360/375/390/430/768/1024/1440, 222 screenshot dilihat
  manual: overflow horizontal, elemen keluar viewport, overlap
  antar kontrol se-layer, clipping, touch target >=44px, kontras
  teks utama, input >=16px (anti auto-zoom Safari), hit-test
  tombol tutup modal, pageerror. Sebelum: overflow/offender/
  input/pageerror nol di semua lebar; temuan kecil = avatar
  header 40px (mobile), nav desktop 42px, summary lipatan 40px,
  tombol bahasa 40x36 + kontras ID aktif 2,25:1, kartu pitch
  41px di <=380 dan 40px lebar + GK tumpuk LCB/RCB + ringkasan
  cuaca ellipsis di Taktik 1024 (kolom pitch terlalu sempit).
  Sesudah perbaikan CSS (target 44, teks bahasa gelap di aksen,
  Taktik satu kolom 1024-1279): semua label nol di 8 lebar,
  tanpa pengecualian inline kecil.
- Bulk karier multi-musim (`tests/v314.js` 9/9): Persib 6 musim
  (pinjaman dua arah pulang, AI tier-1 U-23 116→160 dan 34+
  35→45, grup Liga 4 stabil 16/17/14/12), Arsenal pindah klub
  akhir musim lanjut 2027 tanpa riwayat dobel, PS Mojokerto Putra
  Liga 4 satu musim, mentalitas live 500 laga/mentalitas, save/
  load + export/import (file rusak ditolak) + migrasi save lama
  + precache PWA lengkap. Regression menemukan laga XI 10 pemain
  (total 11 berisi 2 kiper); `ensureMatchSquad` kini menjamin
  pemain lapangan >=10 + komposisi DF/MF/FW minimum.
- Berita pengumuman V3.14 sekali untuk save lama (`uxV314`) +
  karier baru. Entry v63, SW v3-60, cache-bust 20261230-63, test
  `tests/v314.js`.

## Manajer Garuda V3.13 (Cari Pemain Gabungan & Menu Tergrup)

- Transfer, Scouting, dan Marketplace gabung jadi satu halaman
  **Cari Pemain** dengan tab **Jelajah** (negara → liga/klub →
  pemain, breadcrumb + cari negara/klub/pemain), **Prospek**
  (filter pemain muda umur/posisi/potensi/negara/wilayah/liga/klub
  + tugaskan scout klub/liga/negara/region/dunia), **Pasar**
  (filter marketplace nama/posisi/status dijual/pinjaman/bebas
  transfer/kontrak/negara/liga/umur/rating/potensi/nilai + sortir),
  **Negosiasi** (thread tawaran masuk/keluar, klausul & kewajiban,
  pemain minta dijual Setujui/Tolak, riwayat transfer), dan
  **Shortlist** (daftar pantauan + rekomendasi pemandu bakat).
  Bid/Pinjam/Shortlist tetap dari modal detail tiap tab; jual dan
  pinjamkan pemain sendiri tetap dari modal Skuat; bebas transfer
  dari filter status tab Pasar. Satu header + satu strip ringkasan
  (Dana/Pekan/Shortlist) + satu kartu jendela, tidak dobel per
  halaman lama.
- Baris pemain ringkas tanpa `??` dan tanpa `Scout N%` berulang:
  rating/potensi yang belum ter-scout disembunyikan sampai
  terungkap (rentang fog rating tetap tampil, potensi tampil
  setelah scout level 60+); modal detail menulis "Belum di-scout" /
  "Potensial belum terungkap" secara jujur.
- Route lama tidak rusak: tautan/berita/tutorial/perhatian/save
  lama ke `transfer`/`scouting`/`marketplace` mendarat di Cari
  Pemain tab Jelajah/Prospek/Pasar (`resolveScreen`); tautan
  internal bertab memakai `caripemain:<tab>` (negosiasi, shortlist).
- Menu Lainnya tergrup **Klub** (Keuangan, Fasilitas, Staff),
  **Pemain** (Cari Pemain, Akademi), **Kompetisi** (Kompetisi,
  Jadwal, Timnas, Berita), **Karier** (Target Dewan, Karier,
  Keuangan Pribadi, Toko Aset, Saham), **Sistem** (Editor,
  Pengaturan) = 16 tujuan + Cari global + Tutorial = 18 aksi,
  tanpa dobel; nav desktop memakai grup yang sama (19 tujuan
  layar total, dari 21 sebelum gabung; Beranda/Skuat/Taktik tetap
  nav bawah mobile).
- Gap V3.12: Rating Tertinggi tab Statistik tidak kosong di awal
  musim/save lama. `MG.leagueLeaders` fallback berurutan rating
  musim ini (apps>=3, lalu >=1) → `ratingAvg` tersimpan → rating
  musim lalu (`prevRatingAvg`, dicatat saat transisi musim sebelum
  statistik di-reset) → OVR pemain terinstansiasi, satu tier saja
  agar skala tidak tercampur, dilabeli jujur ("musim lalu"/"OVR").
  `leagueIds` kosong (save sangat lama) memakai klub
  terinstansiasi.
- Berita pengumuman V3.13 sekali untuk save lama (`uxV313`) +
  karier baru. Entry v62, SW v3-59, cache-bust 20261230-62, test
  `tests/v313.js`.
- Antrean berikutnya: regression blueprint menyeluruh.

## Manajer Garuda V3.12 (Lapangan Taktik & Live)

- Scope laporan UI 390px lanjutan + gap V3.11 (gabung cari pemain
  dan kelompok Menu Lainnya sengaja fase berikutnya). Kartu pemain
  di pitch Taktik ramping 2 baris: rating + role (posisi asli
  digabung, mis. `RB·DF`) dan nama belakang saja yang utuh
  (`nowrap`, tanpa ellipsis, tidak patah di tengah kata; nama
  lengkap di title/aria-label), kelas ukuran font menurut panjang
  nama, badge **Dijual** overlay absolut, hint swipe dihapus.
- `MG.deoverlapPitchCoords` memastikan kartu tidak saling tumpuk
  di semua 10 formasi, termasuk setelah ganti posisi slot satu per
  satu (rect kartu 20,5% × 13,5%, repulsion deterministik berjangkar
  posisi asal, GK bawah FW atas). Lebar kartu proporsional
  `min(76px,20.5%)`, pitch mobile lebih tinggi (rasio 4/5.2).
  Klik kartu dan swipe siklus pemain tetap jalan.
- Cuaca/perjalanan di kartu Starting XI jadi satu baris lipatan
  (ikon + label cuaca + suhu, rencana perjalanan aktif bila tandang
  jauh); isi lipatan chips lengkap + tombol rencana perjalanan yang
  sama, pitch langsung di bawah ringkasan. Beranda tidak berubah.
- Live match: urutan hero skor, kontrol, mentalitas + rekomendasi
  substitusi, lalu tab **Komentar** (default, terbaru di atas) /
  **Statistik** (momentum + statistik live) / **Rating** (rating
  pemain + heatmap); pilihan tab awet melewati rerender per menit.
- Gap statistik kompetisi: `MG.leagueLeaders` hanya menghitung
  klub liga user; tab Statistik menampilkan Top Skor Liga, Top
  Assist Liga, dan Rating Tertinggi (rata-rata 1 desimal + jumlah
  main, syarat 3 penampilan dengan fallback 1).
- Gap urutan berita: digest mingguan kini ber-`seq`, dan item lama
  tanpa `seq` mempertahankan urutan array asal (terbaru di depan)
  alih-alih tenggelam; berita terbaru benar-benar pertama.
- Berita pengumuman V3.12 sekali untuk save lama (`uxV312`) +
  karier baru. Entry v61, SW v3-58, cache-bust 20261230-61, test
  `tests/v312.js`.
- Antrean berikutnya: gabung halaman cari pemain, kelompokkan
  Menu Lainnya, regression blueprint.

## Manajer Garuda V3.11 (Dedup Info & Header)

- Scope UI 390px laporan 2026-12-30 (taktik pitch, gabung cari
  pemain, dan kelompok menu sengaja fase berikutnya). Angka ringkasan
  Staff, Fasilitas, Akademi, Keuangan, dan Target Dewan kini satu
  baris saja; lapisan kartu lama yang mengulang angka yang sama
  dihapus, info uniknya dipertahankan.
- Berita satu judul (Garuda Football Daily), hitungan belum dibaca
  sekali di halaman, filter + daftar langsung; berita terbaru selalu
  urutan pertama (musim, pekan, urutan masuk). Kompetisi tab
  Klasemen / Piala / Statistik, daftar peserta piala tampil sekali.
- Skuat dua baris per pemain, label kondisi hanya bila bermasalah
  (Fit/Prima tidak dilabeli). Fasilitas level satu baris per kartu
  (badge + pip), tanpa chip level berulang.
- Karier: kontrak dewan dan tawaran kerja di atas; kartu pelatih dan
  editor avatar (pindah dari Pengaturan) dalam lipatan. Pengaturan:
  Save paling atas, bahasa ID/EN dan status save pindah dari header
  ke Pengaturan agar nama klub utuh di header.
- Editor memakai input angka dengan tombol kurang/tambah, bukan
  tombol -5/-1/+1/+5. Berita pengumuman V3.11 sekali untuk save lama
  (`uxV311`) + karier baru. Entry v60, SW v3-57, cache-bust 20261230-60, test `tests/v311.js`.
- Tinggi 390px sebelum -> sesudah (demo Persija): Staff 2,85 -> 2,69
  layar, Fasilitas 2,56 -> 1,89, Akademi 3,90 -> 3,73, Keuangan
  1,31 -> 1,16, Target Dewan 2,35 -> 2,21, Berita 2,14 -> 1,94,
  Kompetisi 4,87 -> 1,63, Skuat 4,90 -> 3,48, Karier 4,07 -> 2,64,
  Pengaturan 2,81 -> 1,01, Editor 4,65 -> 4,06.
- Antrean berikutnya: lapangan Taktik, gabung halaman cari pemain,
  kelompokkan Menu Lainnya, komentar live di atas statistik,
  regression blueprint.

## Manajer Garuda V3.10 (Fatal Lanjutan)

- Scope laporan playtest 2026-12-30 lanjutan (dedup UI tetap V3.11).
  (1) Pindah klub akhir musim tidak mengulang musim: menerima tawaran
  sebelum lanjut musim menjalankan rollover penuh dulu (pinjaman pulang,
  promosi/degradasi, umur +1, kontrak -1, akademi/staff/komersial),
  baru pindah untuk musim berikutnya. Riwayat musim lalu tetap klub
  lama; jalur `acceptJobOffer`, `nextSeason(true/id/objek)` semua sama,
  tengah musim tetap pindah di musim yang sama.
- (2) Live match nyata, bukan predetermined: laga diproses di salinan
  trial dari snapshot pra-laga dan pekan utama belum maju sampai laga
  selesai/commit. Mentalitas menyerang/bertahan menghitung ulang lambda
  sisa laga (menyerang membuka peluang dua arah + stamina/possession),
  substitusi instruksi benar-benar mengganti pemain untuk sisa laga;
  event menit yang sudah ditonton tidak ditulis ulang, skor/statistik/
  rating akhir konsisten dari satu hasil final. Pindah menu saat live
  memunculkan banner **Balik Nonton Live**, aksi pengubah state ditahan
  sampai commit agar tidak tertimpa.
- (3) Juara Copa Libertadores/Sudamericana tampil sekali di ringkasan
  musim (sumber `continentalWinners`; fallback summary lama saja).
  (4) Sim 4 Pekan tidak berhenti mati karena tawaran transfer: pilihan
  jelas **Tangani Tawaran** atau **Abaikan & Lanjut Sim**; tawaran tetap
  menunggu dan dilaporkan, tidak dihapus diam-diam.
- (5) `data/players/id-super.js` tidak lagi diminta (404): skuad Super
  League memang bundled di `js/data-real.js` 18/18, liga bundled
  ditandai eksplisit. Pasuruan United, Tri Brata Rafflesia, dan 9 klub
  prosedural lain memakai badge prosedural berlabel langsung
  (`logoFile:false`) tanpa request PNG hilang; logo asli lain tetap.
- (6) Batas Editor sama persis lantai Skuat: total 16, GK 2, DF 4,
  MF 4, FW 2 untuk hapus, pindah klub/bebas transfer, dan ganti grup
  posisi lewat Editor. (7) Karier baru default ke slot kosong pertama,
  opsi slot berlabel kosong/terisi-akan-ditimpa, ringkasan menampilkan
  status slot, dan menimpa slot terisi wajib konfirmasi. Label
  MD/matchday kalender menjadi **Pekan** 1-based (jendela Pekan 1-7 &
  20-25); istilah resmi FIFA matchday tetap.
- Berita pengumuman V3.10 sekali untuk save lama (`uxV310`) + karier
  baru. Entry v59, SW v3-56, cache-bust 20261230-59, test `tests/v310.js`.
- Antrean berikutnya: V3.11 dedup UI/header sesuai daftar 390px user,
  lalu taktik pitch, gabung cari pemain, regression blueprint.

## Manajer Garuda V3.9 (Alur & Keseimbangan)

- Scope laporan playtest 2026-12-30 (saldo/lisensi/Liga 4/difficulty/
  pekan). (1) Saldo minus Normal/Story berakibat bertahap diskala gaji
  bulanan: L1 peringatan + embargo transfer masuk berbayar (beli/pinjam),
  L2 ultimatum dewan deadline + kepercayaan/moral turun + pemain bergaji
  terbesar didaftarkan jual, deadline lewat/utang ekstrem/akhir musim
  krisis dalam = dipecat. Sandbox bebas. Minus Rp5T kini dipecat tengah
  musim, bukan selesai utuh.
- (2) Lisensi onboarding tidak membingungkan: Normal mulai maks Lisensi B
  (default B, Super League terbuka, klub terpilih tidak terkunci),
  A/Pro diraih lewat kursus berbayar (Pro 12 pekan) atau prestasi;
  Story tetap D, Sandbox bebas Pro. Kartu lisensi menampilkan batas
  kekuatan + tier, alasan kunci klub terlihat di kartu (bukan tooltip),
  pilihan liga/klub otomatis klub eligible terkuat.
- (3) Grup Liga 4 tidak menyusut: klub degradasi mengisi defisit target
  regional A16/B17/C14/D12 dan pool save lama timpang diseimbangkan
  ulang (migrasi + tiap musim). Terverifikasi 4 musim ukuran persis
  target, pool tetap 59.
- (4) Sulit benar sulit: aiBonus 1,2 -> 2,6. Bulk sim tanpa ngatur:
  Real Madrid juara 1/6 (sebelumnya 3/3), Persib 0/6 juara (pos
  2,9,2,4 + 2x dipecat dewan), Arsenal 2/4. Manajemen aktif tetap bisa
  juara; tanpa ngatur tidak lagi otomatis 3 besar.
- (5) Nomor pekan cocok laga: header Beranda/Berita/Jadwal menampilkan
  label fixture berikutnya (mis. "Super League Pekan 1" setelah supercup
  pembuka), progres kalender campuran dilabeli "Kalender X/N", akhir
  musim "Super League Pekan 34" bukan "Pekan 55".
- Berita pengumuman V3.9 sekali untuk save lama (`uxV39`) + karier
  baru. Entry v58, SW v3-55, cache-bust 20261230-58, test `tests/v39.js`.
- Antrean berikutnya saat itu (fatal lanjutan) dikerjakan di V3.10;
  dedup UI masuk V3.11.

## Manajer Garuda V3.8 (Bug Kritis: Pinjaman, Kiper, Regenerasi AI)

- Scope dialihkan dari regression blueprint ke 3 bug kritis laporan
  playtest multi-karier. (1) Pemain pinjaman kembali ke klub asal di
  akhir musim (loan-in user, loan-out ke AI, klub asal belum
  terinstansiasi, pindah klub); pinjaman kedaluwarsa save lama yang
  datanya masih ada dipulihkan saat migrasi. Pemain yang sudah
  terhapus permanen di save lama tidak bisa direkonstruksi.
- (2) Lantai skuad minimum total 16/GK 2/DF 4/MF 4/FW 2 untuk
  lepas/jual/terima tawaran/pinjamkan/demosi/editor/transfer AI;
  peringatan kontrak kiper di Perlu Perhatian; sebelum laga klub di
  bawah 11 pemain/kiper memanggil promosi akademi, bebas transfer,
  atau prospek darurat (user + AI, tanpa soft-lock); slot GK XI
  hanya kiper asli.
- (3) Regenerasi AI tahunan: intake youth 16-20 th nama/negara klub,
  kontrak AI tua/lemah tidak diperpanjang semua, surplus skuad >30
  dilepas ke bebas transfer, kedalaman GK/DF/MF/FW dijaga. Bulk sim
  6 musim liga Indonesia: U-23 AI 114 -> 160, usia 34+ 35 -> 46
  (sebelumnya runtuh 114 -> 6 dan 35 -> 143).
- Berita pengumuman V3.8 sekali untuk save lama (`uxV38`) + karier
  baru. Entry v57, SW v3-54, cache-bust 20261230-57, test `tests/v38.js`.
- Antrean berikutnya (belum dikerjakan): saldo minus tanpa konsekuensi,
  lisensi onboarding, Liga 4 menyusut, difficulty terlalu mudah,
  nomor pekan, duplikat juara ringkasan, Sim 4 Pekan berhenti,
  live match pindah menu, file/logo hilang, regression blueprint.

## Manajer Garuda V3.7 (Blueprint Modal & Live Match)

- Fase 7 blueprint redesign disetujui (adaptive dark minimal):
  modal/bottom sheet/drawer/dialog satu pola — mobile bottom sheet
  (handle, header + footer sticky, safe-area), desktop dialog tengah
  per jenis (detail pemain/staff, negosiasi, sponsor, laporan lebih
  lebar; konfirmasi ringkas), Menu Lainnya jadi drawer kanan di
  desktop. Detail pemain/staff, negosiasi transfer/kontrak, modal
  sponsor, pencarian global, dan tutorial dirapikan (hero detail,
  aksi grid, target sentuh >=44px, input 16px anti-zoom).
- Live match + laporan pertandingan redesign: hero skor, kontrol
  play/pause/kecepatan segmented, panel momentum + statistik live
  berdampingan di desktop, feed komentar/momen berbingkai, rating
  pemain per tim. Data-act, engine, dan skema save tidak berubah.
- Gap V3.6 ditutup: hero berita tidak lagi menyisakan kolom teks
  kosong; tombol Beli Saham nonaktif bila saldo pribadi kurang untuk
  porsi terpilih (berubah mengikuti pilihan porsi) + label sumbu
  chart saham (harga 1% Rp dan pekan); baris akademi memakai avatar
  placeholder inisial, bukan kotak nomor kosong; Karier desktop
  masonry dua kolom tanpa kolom kosong; duplikasi heading Toko Aset
  (judul kartu kini "Katalog & Kepemilikan").
  Entry v56, SW v3-53, cache-bust 20261230-56, test baru `tests/v37.js`.

## Manajer Garuda V3.6 (Blueprint Halaman Lainnya)

- Fase 6 blueprint redesign disetujui (adaptive): Akademi, Staff,
  Fasilitas, Jadwal, Berita, Timnas, Karier, Target Dewan, Editor,
  Pengaturan, Saham, dan Toko Aset pola UI baru dark minimal
  mobile-first. Kepala halaman + ringkasan tampil dulu; riwayat,
  lemari trofi, pencapaian, dunia latar, lapangan kandang, suara/getaran,
  dan detail sekunder lain dilipat. Aksi, tab, filter, dan data tetap.
- Gap V3.5 ditutup: kartu ringkasan Transfer di desktop tidak lagi
  melebar penuh, duduk di kolom pertama sejajar kartu jendela transfer.
  Engine, data, dan skema save tidak berubah.
  Entry v55, SW v3-52, cache-bust 20261230-55, test baru `tests/v36.js`.

## Manajer Garuda V3.5 (Blueprint Transfer & Keuangan)

- Fase 5 blueprint redesign disetujui (adaptive): Transfer, Scouting,
  Marketplace, Keuangan, dan Sponsor pola UI baru dark minimal
  mobile-first. Kepala halaman + ringkasan angka tampil dulu; filter,
  penugasan scout, shortlist/rekomendasi, klausul/riwayat transfer,
  tiket/merch, dan risiko nego sponsor dilipat sebagai detail.
- Gap V3.4 ditutup: nama pemain pitch tampil utuh membungkus (tidak
  surname/truncate), biaya stamina bersatuan poin/laga, bracket Piala
  Indonesia menampilkan peserta tersisa dan pasangan fixture yang
  sudah terbentuk, pill alur jelajah aktif mengikuti tier/kompetisi/
  langkah klub, dan simulasi latar tier bawah bergerak sejak pekan
  pertama (target progres dibulatkan ke atas) dengan label pekan.
  Engine, data, dan skema save tidak berubah.
  Entry v54, SW v3-51, cache-bust 20261230-54, test baru `tests/v35.js`.

## Manajer Garuda V3.4 (Blueprint Taktik & Kompetisi)

- Fase 4 blueprint redesign disetujui (adaptive): Taktik dan Kompetisi
  pola UI baru dark minimal mobile-first, kepadatan 3-4/10. Taktik:
  kepala halaman, ringkasan serang/bertahan/stamina, pitch Starting XI
  sebagai fokus (klik/swipe card tetap), bangku cadangan dilipat,
  pengaturan formasi/instruksi, skema Tim A/B/C, eksekutor bola mati,
  dan fokus latihan dilipat sebagai detail.
- Kompetisi: kepala halaman + pemilih kompetisi, klasemen liga utama
  tampil dulu, top skor dilipat. Jelajah mengikuti alur benar
  negara > tier > liga/kompetisi > klub: tier memfilter liga, daftar
  klub hanya dari liga terpilih dan dilipat, tombol Lihat Pemain tetap.
- Gap V3.3 ditutup: sortir Skuat non-posisi termasuk rating kini global
  lintas grup GK/DF/MF/FW dengan nomor urut; "+N lainnya" Perlu
  Perhatian menjadi button yang membuka/menutup semua item.
  Engine, data, dan skema save tidak berubah.
  Entry v53, SW v3-50, cache-bust 20261230-53, test baru `tests/v34.js`.

## Manajer Garuda V3.3 (Blueprint Beranda & Skuat)

- Fase 3 blueprint redesign disetujui: Beranda dan Skuat pola UI baru
  dark minimal mobile-first, kepadatan visual 3-4/10. Beranda: kepala
  halaman ringkas, laga berikutnya sebagai fokus, detail laga dilipat,
  ringkasan 4 angka, perhatian maks 3, berita terbaru satu.
- Skuat: ringkasan rating/siap main/kontrak, pencarian nama-posisi-nomor,
  filter grup/status/U21, sortir posisi/rating/umur/kontrak/kebugaran,
  regulasi dilipat, daftar pemain per posisi tanpa card, detail dan aksi
  tetap dari baris pemain. Engine, data, dan skema save tidak berubah.
  Entry v52, SW v3-49, cache-bust 20261230-52, test baru `tests/v33.js`.

## Manajer Garuda V3.2.2 (Onboarding Compact)

- Kartu mode Sandbox/Normal/Story jadi baris ringkas (judul + deskripsi
  pendek maks 2 baris), semua langkah onboarding dipadatkan: identitas
  avatar 72px + preset/options kecil + kewarganegaraan/umur sejajar +
  lisensi satu baris, negara/klub tile 3 kolom, liga baris ringkas,
  ringkasan padat, impor save dilipat. Target satu langkah muat satu
  layar mobile 360x740. Entry v51, SW v3-48, cache-bust 20261230-52,
  test baru `tests/v322.js`. Avatar pelatih kini aset
  Open Peeps (Pablo Stanley, CC0) via DiceBear (MIT) vendored lokal
  `js/avatar-openpeeps.js`, preset/customise dipetakan ke komponennya. Halaman Karier
  dipecah: Saham (chart harga, ticker, logo klub), Toko Aset, dan
  Keuangan Pribadi ringkas halaman sendiri. Button Perpanjang Kontrak
  pelatih dihapus — perpanjangan tawaran dewan setelah penilaian cocok. Blueprint redesign disetujui diterapkan fondasinya:
  token dark charcoal/pitch green, spacing 4-32, mobile bottom nav
  4 item (Beranda/Skuat/Taktik/Lainnya), desktop sidebar permanen
  232px. Foto aset realistis Wikimedia Commons terkompres + tanda
  tangan kursif beranimasi goresan di cutscene kontrak.

## Manajer Garuda V3.2.1 (Hotfix Update PWA + Kontrak Akademi)

- **Hotfix service worker anti-nyangkut**: returning user tidak lagi
  tertahan versi lama. Akar masalah: precache `cache.addAll()` atomik
  + HTTP cache bisa menggagalkan install/meracuni cache baru, dan
  fetch cache-first `ignoreSearch` memasangkan index baru dengan JS
  lama. Sekarang precache per aset `cache:'reload'` (satu aset gagal
  tidak memblokir), `skipWaiting` selalu, app shell network-first
  dengan query versi persis, precache memuat semua script index
  (termasuk `data-fifa`/`data-league-rules`), cleanup cache lama +
  `clients.claim` + broadcast `SW_UPDATED`. Registrasi segera (bukan
  menunggu load), worker waiting/`updatefound` diaktifkan otomatis,
  `controllerchange` reload sekali dengan penjaga anti-loop, cek
  update saat tab kembali terlihat.
- **Kontrak akademi 1-5 musim** dengan negosiasi yang sama seperti
  senior: accept/counter/reject maks 3 putaran, tanpa fee agen, gaji
  dibulatkan 500rb, premi potensi tinggi; jalur lama +2 musim tetap.
- Entry v50, SW v3-47, cache-bust 20261230-50, test baru
  `tests/v321.js` (simulasi SW lama v3-46 -> baru v3-47).

## Manajer Garuda V3.2 (Atribut, Regulasi & Hadiah)

- **Atribut berwarna** hijau (tinggi) / kuning (tengah) / merah
  (rendah) konsisten semua halaman + legenda. Latihan per atribut
  menampilkan preview atribut naik (+) dan turun/terbebani (-)
  sebelum diterapkan dan delta latihan terakhir sesudahnya.
- **Perpanjang kontrak 1-5 musim** dengan negosiasi gaji: pemain
  bisa menerima, counter, atau menolak sampai deal/gagal (maks 3
  putaran), tanpa form angka mentah.
- **Regulasi skuad per liga (37 liga)**: batas pemain per klub,
  pemain asing/lokal, homegrown, kuota matchday/XI ditegakkan di
  transfer, pinjaman, promosi akademi, dan lineup, dengan panel
  status + peringatan di Skuat. Sumber: regulasi PSSI/I-League
  (Super League asing 11, matchday 9, XI 7; Wikipedia musim
  2025-26), Premier League Handbook (25 senior, maks 17
  non-homegrown, U21 exempt), UEFA List A 25 + 8 locally trained
  (uefa.com), AFC untuk hadiah ACL Elite (partisipasi, babak,
  finalis, juara terpisah). Kuota liga lain yang belum terverifikasi
  regulasi resmi terbaru dilabeli **adaptasi** di data
  (`js/data-league-rules.js`), bukan klaim eksak; kuota non-UE
  Eropa digabung pola UEFA 25/17.
- **Chart pemain**: diagram SVG nilai pasar, rating, dan gaji dari
  riwayat snapshot dinamis (detail untuk klub user agar save
  ramping; fallback awal perkiraan berlabel). Fitur bandingkan
  dengan rekan tim dihapus.
- **Daftar pemain ringkas seperti Skuat** di Akademi, skuad klub
  lain, Scouting, Marketplace, dan Minta Dijual (nama vertikal
  diperbaiki); ketuk pemain membuka detail statistik + tombol ikon
  Bid/Pinjam/Shortlist. Pemain inti berstatus **Tidak Dijual**
  dengan alasan; bid di bawah premium ditolak.
- **Reset Tim XI A/B/C** pilihan dasar rating, menit kurang, moral
  turun, stamina/rotasi, pemain muda akademi, atau campuran.
- **Musim Selesai redesign**: baris juara tiap kompetisi berlogo,
  hasil user, top skor, evaluasi, dan kartu tawaran kerja.
- **Hadiah lengkap** liga/kontinental/cup: uang partisipasi,
  bonus lolos tiap babak knockout, hadiah peringkat liga,
  finalis dan juara terpisah, penghargaan top skor/assist/clean
  sheet/pemain muda terbaik/pemain terbaik beruang ke kas +
  riwayat keuangan + berita, semua idempoten anti dobel.
- Gap V3.1 ditutup: target sponsor promosi tidak lagi untuk klub
  divisi atas, teks BosNormal, klik Lanjutkan saat splash fade.
- Entry v49, SW v3-46, cache-bust 20261229-49, test baru
  `tests/v32.js`.

## Manajer Garuda V3.1 (Keuangan Pribadi + Logo Sponsor)

- **Keuangan pribadi manajer terpisah dari kas klub** (menu Karier
  bagian Keuangan Pribadi & Aset): saldo pribadi, kekayaan bersih,
  gaji pelatih masuk tiap bulan dari kas klub, bonus trofi akhir
  musim, riwayat pribadi. Save lama bermigrasi dengan tabungan awal
  3 bulan gaji tanpa reset.
- **Katalog aset bertingkat harga real-life**: Motor Rp28 juta,
  Mobil Rp380 juta, Sawah/Tanah Rp650 juta, Rumah Kost Rp2,6 M,
  Ruko Rp4,2 M, Akademi Sepak Bola Rp16 M, Saham Klub (pilih klub +
  porsi 1/5/10/25%, maks 49% per klub, dividen ~4%/tahun, nilai
  ikut performa klub), dan **Dirikan Klub Sendiri** Rp85 M (nama +
  warna pilihan, tier bawah, afiliasi akademi). Beli/jual dengan
  konfirmasi uang dan biaya transaksi jual 3%, pemasukan pasif
  bulanan dikurangi perawatan, depresiasi kendaraan, apresiasi
  properti/akademi/klub, efek pamor. Sim 10 musim membuktikan
  kekayaan tumbuh dari gaji+pasif tetapi belum bisa mendirikan klub
  dan tidak ada infinite money.
- **Logo sponsor vektor prosedural untuk 313 brand**: bentuk badge,
  simbol 17 industri, palet warna, dan wordmark nama lengkap yang
  deterministik unik per brand — bukan teks inisial lagi. Tampil di
  slot sponsor aktif, popup penawaran, dan preview logo di jersey
  sponsor utama.
- Gap V3.0.1 ditutup: tombol Lanjutkan splash menampilkan slot,
  nama manajer, dan nama klub penuh; berita "Kartu pelatih V3.0
  aktif" diterjemahkan Inggris.
- Entry v48, SW v3-45, cache-bust 20261229-48, test baru
  `tests/v31.js`.

## Manajer Garuda V3.0.1 (Redesign onboarding + splashscreen)

- **Splashscreen awal terpisah** sebelum onboarding: judul besar
  Manajer Garuda, badge **Versi 3.0.1**, tagline, visual garuda/bola
  prosedural, tombol **Mulai** (atau **Lanjutkan** per slot tersimpan
  + Karier Baru), animasi halus yang menghormati
  `prefers-reduced-motion`.
- **Onboarding 6 langkah lebih bersih**: header brand + versi,
  progress segmen per langkah (Mode/Identitas/Negara/Liga/Klub/
  Ringkasan), satu tujuan per layar, preview avatar lebih besar.
- **Bahasa jadi button ID/EN compact** di header splash, header
  onboarding, dan topbar game (segmented, status aktif jelas);
  kartu toggle besar di onboarding/Pengaturan dihapus. Pilihan tetap
  tersimpan per save + global perangkat.
- **Timnas tidak lagi default di awal**: kartu "Kursi pelatih Timnas
  Indonesia" di ringkasan onboarding dihapus dan halaman Timnas
  netral ("Anda belum melatih timnas") sampai undangan federasi
  diterima — tidak ada timnas yang ditampilkan sebagai tim Anda
  sebelum itu. Save lama yang sudah melatih timnas tidak diubah.
- **Lisensi Story berangkat dari Lisensi D (Grassroots)** (terkunci di onboarding
  dan pembuatan karier; mode lain tetap bebas pilih tier awal).
  Lisensi **naik sendiri** seiring karier — trofi/promosi, rating,
  kemenangan, atau musim selesai, salah satu cukup — dicek akhir
  musim dan saat pindah klub, dengan berita + cutscene kecil.
  Kursus berbayar tetap opsional untuk mempercepat.
- **Avatar gaya flat people-icon** (bust man/woman): lingkaran
  pastel, bahu lebar, leher/telinga, rambut flat, variasi
  wajah/rambut/kulit/pakaian/warna/aksesori tetap. Semua SVG
  prosedural digambar sendiri; tidak memakai/menyalin gambar stok
  berwatermark.
- **Button onboarding seragam** semua halaman langkah: rectangle
  sama lebar/tinggi (grid 2 kolom), label pendek/ikon saja
  (Mulai Karier, Kembali, Pilih Klub, cari klub ikon).
- **ID card pelatih redesign ala KTP/SIM**: nomor ID pelatih
  deterministik paling atas, foto/avatar, nama, umur (dipilih di
  onboarding), kewarganegaraan, lisensi, klub, rating/pamor,
  achievement, tanda tangan di bawah; PNG unduhan mengikuti format.
- **Cutscene kontrak dua fase**: baca klausul pakta kontrak dulu
  (durasi, gaji, lisensi, target dewan, evaluasi), tekan
  **Setuju & Tanda Tangan**, inisial nama tertulis beranimasi di
  dokumen bermaterai, baru karier dimulai.
- Entry v47, SW v3-44, cache-bust 20261229-47, test baru
  `tests/v301.js`.

## Manajer Garuda V3.0 (Identitas Pelatih)

- Onboarding kini 6 langkah: Mode → Identitas → Negara → Liga →
  Klub → Ringkasan. Avatar pelatih SVG prosedural punya 6 preset
  dan customise wajah, rambut, kulit, pakaian, warna, aksesori
  dengan preview langsung; tersimpan di save dan tampil di header,
  Karier, kartu, dan cutscene.
- Kewarganegaraan dipilih dari 211 negara FIFA dengan bendera.
  Story Mode mulai melatih di negara kewarganegaraan yang punya
  liga playable di katalog (24 negara); mode lain bebas. Negara
  non-katalog dijelaskan jujur di onboarding Story, tidak dipetakan
  diam-diam ke negara lain.
- Tier lisensi Grassroots/C/B/A/Pro berefek nyata: rating awal,
  kekuatan/divisi klub yang bisa dipilih dan dilamar, gaji tawaran,
  serta kursus berbayar berwaktu untuk naik tier (prestasi memberi
  diskon biaya). Sandbox bebas batas lisensi.
- Drama Story diperbanyak: dewan, supporter, pemain bintang,
  media, rival, ultimatum, dan rumor tawaran klub. Pilihan berefek
  nyata ke kepercayaan, moral, pamor, media, kas, rating, atau
  tawaran kerja, tercatat di log dan menghentikan sim cepat sampai
  diputuskan.
- Semua mode karier baru mendapat cutscene sambutan dewan/suporter
  lalu tanda tangan kontrak; keramaian diskalakan rating, lisensi,
  dan pamor. Pindah klub dan perpanjang kontrak juga memicu
  cutscene tanda tangan. Bisa dilewati dan menghormati
  `prefers-reduced-motion`.
- Kartu pelatih seperti KTP menggabungkan avatar, nama,
  kewarganegaraan, lisensi, rating, pamor, klub, kontrak,
  achievement, trofi, dan riwayat dengan gradasi identitas klub.
  Bisa diunduh sebagai PNG dan dibagikan lewat Web Share API;
  browser tanpa share file otomatis fallback unduh PNG.
- Save lama dimigrasi aman: identitas default dari nama/klub,
  bisa diubah di Karier/Pengaturan tanpa reset. String baru masuk
  kamus Inggris sebisa pola terjemahan yang ada.
- Entry v46, SW v3-43, cache-bust 20261229-46, test baru
  `tests/v30.js`. Berikutnya **V3.1+** data liga/divisi playable
  yang lebih lengkap dan database Liga 4 nasional.

## Manajer Garuda V2.9.12.1 (Skuat tanpa card, nomor editable)

- Halaman **Skuat tanpa card per pemain**: header grup GK/DF/MF/FW
  gradasi warna identitas klub tetap, di bawahnya baris polos
  terpisah garis berisi nomor punggung, nama, atribut ringkas
  (posisi, umur, potensi, bugar, kontrak), dan rating. Detail
  pemain tetap dibuka dari baris nama.
- **Nomor punggung bisa diedit** dengan menekan nomornya: pilihan
  1-99 lewat dropdown, nomor yang sudah dipakai pemain lain
  nonaktif dan edit bentrok ditolak dengan pesan pemilik nomor.
  Nomor kosong/duplikat dari save lama dinormalisasi unik saat
  migrasi dan pilihan user tersimpan di save.
- Gap terjemahan Inggris dari production ditutup: tagline awal,
  placeholder nama, cuaca (Cerah dll), singular "1 player
  injured/suspended", tooltip Kondisi Laga dan kondisi/bugar/
  moral, aria Tutorial 1 menit, Export save JSON, "Injured …
  wks", alt binaan akademi, judul berita bahasa, dan plural
  "1 season" (bukan "1 seasons").
- Entry v45, SW v3-42, cache-bust 20261229-45, test baru
  `tests/v29121.js`. Berikutnya **V3.0 Identitas Pelatih**.

## Manajer Garuda V2.9.12 (Bahasa Inggris opsional)

- Toggle **Bahasa Indonesia / English** di layar awal (onboarding)
  dan menu **Pengaturan**; pilihan tersimpan per save
  (`state.language`) dan global di perangkat, save lama mewarisi
  bahasa global tanpa kehilangan progres.
- UI utama, menu, button, label, tutorial, toast/konfirmasi, dan
  template berita diterjemahkan lewat kamus frasa + pola dinamis
  `js/i18n.js` (300+ frasa). Nama klub, pemain, dan kompetisi
  resmi tidak diubah; string yang belum ada di kamus fallback
  Bahasa Indonesia apa adanya.
- Format mengikuti locale: uang `Rp 1,50 Miliar` (ID) vs
  `Rp 1.50 billion` (EN), pemisah ribuan, dan nama hari/bulan.
- Entry v44, SW v3-41, cache-bust 20261229-44, test baru
  `tests/v2912.js`. Berikutnya **V3.0 Identitas Pelatih**.

## Manajer Garuda V2.9.11.2 (hotfix Validate, Berita koran, FIFA)

- Guard shard CI diperbaiki: migrasi FIFA resmi dan redaksi berita juara kontinental.
- Berita gaya koran: masthead, headline utama, kolom, detail serif + animasi.
- Header Timnas konsisten data-fifa: Indonesia peringkat 116, 1167 poin.
- Entry v43, SW v3-40, cache-bust 20261229-43.

## Manajer Garuda V2.9.11.1 (Validate CI paralel, menu mobile)

- **Validate tidak timeout lagi**: 38+ suite tes yang sebelumnya
  sekuensial dalam satu job (menembus timeout 10 menit) kini dibagi
  **4 shard paralel** oleh `tests/ci-run.js` (pembagian greedy
  menurut ukuran file agar seimbang); semua suite tetap dijalankan,
  timeout per shard tetap 10 menit, run lama pada ref sama
  dibatalkan otomatis.
- **Target Dewan di menu Lainnya mobile** paling atas, langsung
  terlihat tanpa scroll sheet (sebelumnya di urutan bawah).
- **Statistik pemain satu kontainer bergaris** di semua kartu pemain
  (Skuat, Akademi, Marketplace, Scouting, Transfer, pencarian,
  modal, negosiasi, timnas): tiap informasi baris sendiri, label
  kiri nilai kanan, garis bawah tiap baris kecuali terakhir,
  menggantikan chip-chip terpisah. Header mobile tidak overlap:
  nama klub satu baris ellipsis, tombol tidak menekan teks.
- **Eksploitasi sponsor ditutup**: Perpanjang/Nego hanya saat sisa
  kontrak 1 musim dan sekali per musim (klik berulang tidak lagi
  menaikkan nilai/durasi majemuk; tombol disabled selain itu).
  Memilih sponsor lalu **Terima** mengunci pilihan: popup langsung
  tertutup kembali ke daftar slot sponsor, ganti hanya lewat alur
  Ganti resmi berkompensasi.
- **Fasilitas redesign**: ringkasan level total/dana/pembangunan,
  kartu per fasilitas dengan pip level 1-5, kontainer statistik
  bergaris (biaya/waktu), pitch kandang berkartu.
- **Pencarian global halus**: hasil langsung saat mengetik
  (debounce 250ms), fokus + kursor dipertahankan, Enter mencari,
  Escape menutup.
- **FIFA lengkap 211 tim** (`js/data-fifa.js`): ranking resmi
  **25 November 2026** (Spanyol 2004 poin peringkat 1, Indonesia
  peringkat 116 dengan 1167 poin, San Marino 211), bendera semua
  negara dari kode ISO, poin bergerak dengan **rumus SUM resmi
  FIFA** P = Pbefore + I*(W-We) (bobot I per jenis laga: friendly
  10, kualifikasi 25, turnamen konfederasi 35/40, Piala Dunia
  50/60; menang adu penalti W=0,75, kalah adu penalti W=0,5;
  kalah knockout turnamen final tidak mengurangi poin). Contoh
  hitungan resmi FIFA (1300 menang atas 1500, I=25 -> 1317)
  terverifikasi di test.
- **Prioritas kualifikasi kontinental diperkeras**: juara liga
  top Eropa, juara UEL/ACL Two/Sudamericana, dan juara bertahan
  tidak bisa tertimpa slot liga lebih rendah (MU juara liga atau
  juara UEL posisi 8 tetap UCL musim depan, tanpa duplikasi).
- **Aturan per liga konkret** (`js/data-league-rules.js`, 37 liga
  katalog): format, tiebreaker klasemen real life (La Liga/Serie
  A/Portugal/Saudi/Indonesia head-to-head dulu; Premier League/
  Bundesliga/Ligue 1/Eredivisie selisih gol dulu; Brasil jumlah
  kemenangan dulu), zona kontinental, promosi/degradasi, slot
  piala. Tiebreaker diterapkan di perhitungan tabel.
- **Kelengkapan zona kontinental** didokumentasikan per kompetisi
  (ACL Elite/Two zona Barat-Timur, UEFA 55 asosiasi, CONMEBOL 10
  negara, Concacaf, AFF, CWC 6 konfederasi) dengan adaptasi
  katalog berlabel jujur: katalog 24 negara, jadi peserta
  kompetisi dibatasi negara katalog (UCL 24 klub bukan 36,
  Libertadores/Sudamericana 5 dari 10 negara CONMEBOL, Concacaf
  MLS saja, ACC 6 negara ASEAN katalog + undangan AFF).
- **Skuat grup posisi seperti klasemen**: GK paling atas lalu
  DF/MF/FW, header rectangle gradasi warna identitas klub,
  baris nomor punggung + nama + rating terpisah garis, detail
  statistik kontainer bergaris tetap di tiap baris.
- **Berita dunia gaya koran**: headline besar berita penting,
  label kategori (kicker), logo klub, transisi halus saat klik
  (hormati prefers-reduced-motion). Berita besar dunia langsung
  dari simulasi save: juara + final kontinental (siapa lawan
  siapa dan agregatnya), transfer AI besar/bintang, rumor
  transfer bintang bernilai besar (dilabeli rumor). Kabar rutin
  tetap ringkasan mingguan.
- Cache-bust `20261229-42`, cache SW `manajer-garuda-v3-39`, test
  baru `tests/v29111.js`.

## Keterbatasan jujur

- Nama pemain & logo klub asli dari Wikipedia; 44/45 logo non-free/fair use milik klub (PSBS Biak CC0) — aman preview pribadi, berisiko merek bila dirilis publik/komersial. Staff fiktif. Skuat 3 klub Championship (Sriwijaya, Sulut, Kalteng) generate karena Wikipedia tidak punya skuat terkini
  (hanya inisial + warna).
- ~~Klub AI tidak transfer antar-mereka~~ — selesai di V2 (lihat di atas).
- Save `localStorage` sekitar 2 MB; ekspor JSON disarankan untuk cadangan.
- Sisa gap jujur setelah V2.7: Piala Dunia format adaptasi 32 tim
  (bukan 48) dan Apertura/Clausura adaptasi paruh musim (bukan format
  zona/playoff asli), Liga 4 masih 8 logo dummy dan 42 skuad
  generated berlabel (sumber publik tidak ada), nilai pasar model
  game yang sudah dikalibrasi landai. Belum ada mode multiplayer.


## Ekspansi real-world (branch pengembangan)

Dokumen rancangan dan status implementasi:
- [Spesifikasi ekspansi kompetisi, klub, pemain, staff, sponsor, awards, dan CRUD](docs/REAL-WORLD-EXPANSION-SPEC.md)
- [Status implementasi, data yang sudah diimpor, dan pekerjaan yang belum selesai](docs/IMPLEMENTATION-STATUS.md)

Fondasi data baru:
- Struktur piramida liga Indonesia, Inggris, Italia, Spanyol, dan Jerman.
- 24 peserta Liga Nusantara 2026/27 dari regulasi I.League/PSSI.
- Snapshot 95 peserta Liga 4 Jawa Timur + Jawa Tengah musim 2025/26; ini bukan daftar nasional.
- Posisi taktik lebih rinci, atribut pemain, skill/reputasi staff, pensiun probabilistik, penghargaan dan piala SVG generik.
- Sponsor tidak lagi dipilih saat onboarding; negosiasi dilakukan di menu Keuangan/Komersial dalam karier.

**Catatan:** ekspansi ini masih bertahap. Database klub Liga 4 seluruh provinsi, peserta Eropa per musim, logo berlisensi, tim A/B/C, integrasi semua divisi ke kalender/promosi-degradasi, dan lineup pitch drag/drop belum selesai. Jangan anggap data yang sudah masuk sebagai database dunia sepak bola yang lengkap.

## Roadmap menuju master spec penuh (estimasi jujur)

Estimasi di bawah adalah jam kerja pengembangan fokus (satu developer/agent),
bukan janji tanggal. Rilis V2 + V2.1 di atas adalah inti playable end-to-end;
master spec penuh (semua liga dunia playable, timnas penuh, dll.) adalah
pekerjaan bertahap:

| Fase | Isi | Estimasi |
|---|---|---|
| V2 inti (rilis ini) | PWA, CRUD+Editor, multi-slot/migrasi, dunia latar, transfer AI, fog-of-war, responsif | selesai |
| V2.1 | Live match menit-per-menit (play/pause/speed), highlight modes, heatmap & rating pemain per laga, set-piece taker editor | selesai |
| V2.2 | Katalog negara/liga/klub, onboarding bertahap, badge prosedural, mode Sandbox/Normal/Story, rating manajer & tawaran kerja | selesai |
| V2.3 | Logo asli Wikipedia semua klub katalog, bendera negara, divisi kedua Eropa playable (promosi/degradasi, tim B/Jong tidak bisa promosi), pemain asli Wikipedia per liga, fix update service worker | selesai |
| V2.4 | Liga 4 Indonesia playable, UI/UX redesign (nav 5 tab, perhatian, tokens), Berita inbox berkategori, scouting klub/liga/negara/region/dunia | selesai |
| V2.4.2 (Fase A) | UI min 16px/anti-overflow, IndexedDB save, rebalance ekonomi, slot komersial multi-slot, dewan adil | selesai |
| V2.4.3 (Fase A.1) | Hotfix kontrak akan habis + UI anti-overlap (badge inline, toast tepi, modal sticky) | selesai |
| V2.5.0 (Fase B) | Akademi U19/U23 + kompetisi muda, mentoring, latihan per atribut | selesai |
| V2.5.1 (Fase C) | Transfer lanjutan: counter-offer, sell-on/buy-back, cicilan, agen, deadline day | selesai |
| V2.5.2 (Fase D) | Liga Amerika Selatan playable: Brasil A/B, Argentina Primera/Nacional, Uruguay, Chile, Kolombia; region scout terisi | selesai |
| V2.5.3 (Fase E) | Timnas Indonesia playable: pemanggilan, kualifikasi Piala Dunia bertahap, Piala Asia, Piala AFF, ranking/federasi | selesai |
| V2.5.4 (Fase F) | Konferensi pers/media, cuaca/lapangan/travel fatigue transparan | selesai |
| V2.5.5 (Fase G) | Drag-and-drop + tap-to-swap pitch, bangku cadangan seret masuk, suara WebAudio + getaran dengan toggle mute, audit UI menyeluruh 7 lebar, polish penutup 2.5 | selesai |
| V2.6.0 | Copa Libertadores + Sudamericana playable (grup, playoff peringkat 3, knockout dua leg, final netral, kualifikasi posisi liga) | selesai |
| V2.6.1 | UX mobile & anti-zoom Safari: viewport dikunci, touch-action manipulation, kolom form 16px, nav bawah ramping 136px→~102px | selesai |
| V2.6.2 | Piala Dunia dimainkan (32 tim adaptasi, grup + knockout, dunia latar bila tidak lolos), Apertura/Clausura Argentina/Uruguay/Kolombia + Final Liga | selesai |
| V2.6.3 | Redesign total hybrid landscape/portrait (nav portrait satu baris, rel samping landscape/desktop, dua kolom, tipografi padat 11–15px, form tetap 16px anti-zoom) + perbaikan scroll-jump | selesai |
| V2.7 | Lengkapi data Liga 4 (logo asli 51/59, skuad asli 17/59), kalibrasi ulang nilai pasar bintang top | selesai |
| V2.8.0 | Sponsor variatif 176 brand plesetan lokal/nasional/regional/global, negosiasi tombol persen + dropdown paket tanpa form manual | selesai |
| V2.8.1 | Klasemen detail GF/GA/GD + marker zona berwarna per negara, tab Kompetisi Lain berkartu, Jadwal berkartu + filter | selesai |
| V2.8.2 | Preview taktik ringkas berkoordinat formasi asli (chip kecil, dropdown per posisi di bawah pitch), ikon Penghargaan/Karier, tawaran pelatih timnas hanya selama karier berbasis rating (tidak di awal), badge Dijual/Minta Dijual/Pinjaman, spacing Berita & semua halaman dirapikan | selesai |
| V2.8.3 | Staff redesign total (kartu peran berikon, efek transparan, fokus tugas trade-off nyata) + marketplace staff sendiri (filter peran/cari/sortir, kandidat berkonteks level klub, pesangon+kompensasi, penolakan elite ke klub kecil) | selesai |
| V2.8.4 | Transfer scout Jelajahi Negara > Klub > Pemain dengan Bid/Pinjam/Shortlist langsung (instansiasi tertunda, pratinjau skuad tanpa menggelembungkan save) + Marketplace Pemain berfilter usia/posisi/status/negara/liga/nilai dengan paginasi | selesai |
| V2.9.0 | Aturan UI global: tanpa form angka mentah (rectangle nilai + button), button seragam, dropdown terdesain, Beranda simple, filter Berita satu dropdown, teks dipangkas | selesai |
| V2.9.1 | Halaman Scouting sendiri (terutama pemain muda) + halaman Marketplace Pemain sendiri | selesai |
| V2.9.2 | Perbaikan bug: heatmap peta panas visual tanpa angka kotak, pencetak gol realistis per posisi (FW>>MF>>DF>GK~0), taktik tanpa drag-and-drop dengan dropdown pemain sesuai posisi + posisi slot formasi bisa diubah kecuali GK | selesai |
| V2.9.3 | Database dunia (MLS/Messi, pencarian Ronaldo/Messi seluruh katalog) + fix negosiasi bertumpuk + harga bintang realistis + label bintang/wonderkid + nama agen sesuai liga | selesai |
| V2.9.3.1 | Hotfix Messi save lama: deploy menyalin data/ ke production (us-mls.js 404), loader data retry + cache-bust, label skuad parsial jujur | selesai |
| V2.9.4 | Kompetisi kontinental penuh dimainkan (UCL/UEL/UECL/ACL Elite/Two/ACC/Libertadores/Sudamericana/Concacaf/CWC: jadwal, grup/bracket, klasemen, top skor/assist/kartu/clean sheet, halaman sendiri + dropdown kompetisi lain) + audit promosi-degradasi semua wilayah + koefisien liga dinamis memengaruhi slot | selesai |
| V2.9.5 | Sistem dinamis: nilai pasar & gaji dari menit bermain/statistik, target dewan dinamis per kompetisi mengikuti capaian/kekuatan/dana klub, skema Tim A/B/C per kompetisi (moral/stamina/menit), kondisi pemain berikon status & substitusi dinamis + rekomendasi live, fix pratinjau jadwal kontinental | selesai |
| V2.9.6 | Nama staff sesuai negara klub + marketplace campuran berbendera, undangan melatih timnas banyak negara sesuai rating & peringkat FIFA (pool katalog berlabel), taktik klik/swipe card pitch + panel slot (dropdown bawah dihapus) | selesai |
| V2.9.7 | Sponsor redesign: slot komersial berkartu berbatas jelas + button Perpanjang/Nego/Ganti/Lihat Penawaran, katalog 313 brand parodi 17 industri, penawaran masuk berkala mengikuti reputasi, review prestasi naik/turun/batal | selesai |
| V2.9.8 | Jelajah kompetisi semua negara (klasemen liga/cup/piala liga/super cup simulasi latar bergerak) + bracket knockout per babak semua kompetisi termasuk slot belum diundi | selesai |
| V2.9.9 | Tutorial awal karier, pencarian global, indikator autosave jelas, simulasi cepat seminggu/sebulan | selesai |
| V2.9.10 | Lemari trofi & riwayat karier visual, ikon cedera/kebugaran konsisten semua halaman pemain, gabung Penghargaan ke Karier, berita rutin jadi ringkasan mingguan, hapus pilihan efek nol | selesai |
| V2.9.11 | Sponsor popup, badge ikon saja, chip keterangan pemain, jarak berita, pill=Cari, label pendek berikon, preview klasemen klik, ranking liga dunia + FIFA, halaman Target Dewan | selesai |
| V2.9.11.1 | Validate CI 4 shard paralel, Target Dewan menu Lainnya, statistik bergaris, tutup eksploitasi sponsor, Fasilitas redesign, pencarian halus, FIFA 211 + SUM resmi, prioritas kualifikasi, aturan liga + zona kontinental | selesai |
| V2.9.12 | Bahasa Inggris opsional (toggle onboarding/Pengaturan, tersimpan per save + global, format locale) | selesai |
| V2.9.12.1 | Skuat tanpa card, nomor punggung editable unik, tutup gap terjemahan production | selesai |
| V3.0.1 | Redesign onboarding: splashscreen judul+versi, toggle ID/EN header, timnas tidak default di awal, Story Lisensi D/Grassroots + lisensi auto-naik, avatar flat people-icon prosedural | selesai |
| V3.0 | Identitas pelatih: avatar bisa dipilih & di-customise, kewarganegaraan, tier lisensi pelatih, Story Mode mulai di negara pilihan, drama story diperbanyak, cutscene penyambutan dewan/suporter sesuai rating/lisensi/pamor, cutscene tanda tangan kontrak, kartu pelatih share sosmed seperti KTP + lisensi + riwayat achievement | selesai |
| V3.1 | Keuangan pribadi + aset manajer (motor/mobil/sawah/kost/ruko/akademi/saham klub/klub sendiri) + logo sponsor vektor prosedural 313 brand | selesai |
| V3.2 | Atribut berwarna + latihan +/-, kontrak 1-5 musim nego, regulasi skuad/asing 37 liga, chart nilai/rating/gaji, list pemain ringkas + tidak dijual, reset XI berbasis kebutuhan, Musim Selesai redesign, hadiah partisipasi/babak/peringkat/penghargaan | selesai |
| V3.2.1 | Hotfix update PWA anti-nyangkut (precache reload per aset, shell network-first seversi, update otomatis reload sekali) + kontrak akademi 1-5 musim nego seperti senior | selesai |
| V3.2.2 | Onboarding compact semua langkah, kartu mode ringkas 2 baris, muat satu layar mobile | selesai |
| V3.3 | Blueprint fase 3: redesign Beranda & Skuat dark minimal mobile-first, pencarian/filter/sortir skuat | selesai |
| V3.4 | Blueprint fase 4: redesign Taktik & Kompetisi, alur negara-tier-liga-klub, sortir rating global, Perlu Perhatian bisa dibuka | selesai |
| V3.5 | Blueprint fase 5: redesign Transfer, Scouting, Marketplace, Keuangan, Sponsor + gap V3.4 | selesai |
| V3.6 | Blueprint fase 6: redesign Akademi, Staff, Fasilitas, Jadwal, Berita, Timnas, Karier, Target Dewan, Editor, Pengaturan, Saham, Toko Aset + gap ringkasan Transfer desktop | selesai |
| V3.7 | Blueprint fase 7: modal/bottom sheet/drawer/dialog, detail pemain/staff, negosiasi, sponsor, pencarian global, tutorial, laporan laga, live match + gap V3.6 | selesai |
| V3.8 | Bug kritis: pinjaman kembali ke klub asal, lantai skuad/kiper + emergency squad, regenerasi youth AI tahunan | selesai |
| V3.9 | Alur & keseimbangan: krisis keuangan bertahap + embargo/ultimatum/pecat, lisensi awal Normal maks B, grup Liga 4 stabil, Sulit aiBonus 2,6, label pekan cocok laga | selesai |
| V3.10 | Fatal lanjutan: pindah klub akhir musim tidak mengulang musim, mentalitas/substitusi live nyata + balik nonton, juara Lib/Suda sekali, Sim 4 abaikan tawaran, anti-404 data/logo, lantai Editor=Skuat, slot kosong default, label Pekan | selesai |
| V3.11 | Dedup info/header 390px: satu baris ringkasan, Berita satu judul + terbaru pertama, tab Kompetisi, Skuat 2 baris, Karier kontrak di atas + kartu/avatar lipatan, Save/bahasa di Pengaturan, Editor input angka -/+ | selesai |
| V3.12 | Lapangan Taktik & Live: kartu pitch ramping nama belakang utuh tidak tumpuk semua formasi, cuaca/perjalanan lipatan satu baris, tab live Komentar/Statistik/Rating, statistik liga user + rating tertinggi, urutan berita digest/no-seq | selesai |
| V3.13 | Gabung Cari Pemain (tab Jelajah/Prospek/Pasar/Negosiasi/Shortlist, route lama redirect, baris tanpa ??/Scout%), Menu Lainnya tergrup Klub/Pemain/Kompetisi/Karier/Sistem, Rating Tertinggi fallback awal musim | selesai |
| V3.14 | Regression blueprint final: audit semua halaman/modal/live match 320–1440px (overflow, overlap/clipping, touch target >=44, kontras, input >=16) + perbaikan kecil CSS/UI | selesai |

Catatan data: nama klub/stadion nyata (snapshot), sebagian skuat asli dari
Wikipedia dengan rating kalibrasi game; status `real/semi-real/generated`
dan lisensi logo dibahas di `CREDITS-DATA.md`. Jangan menganggap representasi
liga dunia latar sebagai database lengkap.
