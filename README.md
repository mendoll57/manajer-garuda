# Manajer Garuda — Simulasi Manajer Klub Indonesia/ASEAN

Game simulasi manajemen klub sepak bola berbasis web (HTML/CSS/JS statis),
dibangun dari analisis Soccer Manager 2027 (itch.io) + masukan perbaikan:
kalibrasi realistis, staff seperti klub asli, ekonomi masuk akal, taktik berdampak.

## Cara main

Buka `index.html` langsung di browser (HP portrait nyaman, desktop juga).
Tidak perlu internet, akun, atau instalasi. Save otomatis di `localStorage`
perangkat; ada tombol ekspor save JSON di Beranda.

Alur: buat karier (nama manajer, kesulitan, pilih klub Super League) → kelola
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

## Sistem yang jalan

- **Piramida karier Indonesia (branch ekspansi)**: karier dapat dimulai dari 18 klub Super League, 18 Championship, atau 24 peserta Liga Nusantara 2026/27. Tiap tier punya kalender dan skuad AI. Tiga klub promosi/degradasi saat musim berganti; untuk divisi tetangga yang tidak sedang dimainkan, slot pergerakan ditentukan dari kekuatan klub. Liga 4 masih berupa snapshot historis Jatim/Jateng 2025/26 dan belum playable.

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
- `tests/sim-season.js` — uji logika 2 musim (`node tests/sim-season.js`)
- `tests/shots/` — screenshot uji portrait & desktop

## Keterbatasan jujur

- Nama pemain & logo klub asli dari Wikipedia; 44/45 logo non-free/fair use milik klub (PSBS Biak CC0) — aman preview pribadi, berisiko merek bila dirilis publik/komersial. Staff fiktif. Skuat 3 klub Championship (Sriwijaya, Sulut, Kalteng) generate karena Wikipedia tidak punya skuat terkini
  (hanya inisial + warna).
- Klub AI tidak melakukan transfer antar-mereka secara aktif; pasar bergerak
  lewat tawaran ke/dari pemain.
- Save `localStorage` sekitar 2 MB; ekspor JSON disarankan untuk cadangan.
- Belum ada: latihan per atribut detail, konferensi pers, timnas, mode
  multiplayer, dan suara.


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
