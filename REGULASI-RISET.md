# Riset Regulasi Nyata — Bahan Engine Manajer Garuda

> Disusun 26 Desember 2026 dari web/Wikipedia/AFC/PSSI-I.League/AFF/UEFA/FIFA.
> Basis utama: musim **2025-26** (selesai) + perubahan **2026-27** (berjalan) bila berbeda.
> **⚠ = tidak pasti / sumber konflik / berubah per musim — jangan hardcode tanpa cek ulang.**
> Angka slot/hadiah berubah tiap siklus ranking; engine sebaiknya membaca tabel slot per musim, bukan konstanta.

---

## 1. Indonesia Super League (kasta 1, ex-Liga 1)

| Aspek | 2025-26 | 2026-27 (perubahan) |
|---|---|---|
| Tim | **18** | 18 |
| Format | Double round-robin kandang-tandang, **34 pekan, 306 laga**, tanpa championship series; juara = peringkat 1 | Sama, 306 laga |
| Tanggal | 8 Agu 2025 – 23 Mei 2026 (jeda SEA Games 1–19 Des 2025) | Mulai **4 Sep 2026** – pertengahan 2027 ⚠ tanggal akhir persis belum pasti |
| Degradasi | **3 tim** (peringkat 16, 17, 18) ke Championship | 3 |
| Pemain asing | Formula **11-9-7**: maks **11 terdaftar**/musim (bebas negara, tanpa kuota Asia/ASEAN), maks **9 di DSP** (daftar susunan pemain), maks **7 starter & 7 di lapangan bersamaan**; langgar = kalah 0-3 | Tetap 11-9-7 |
| Pemain muda | Wajib daftar **min. 5 pemain U-23 WNI** (lahir ≥1 Jan 2003); **min. 1 U-23 starter, main ≥45 menit** tiap laga; diganti sebelum 45' hanya boleh oleh U-23 lain | **Kewajiban starter 45' U-23 DIHAPUS**; tetap wajib daftar min. 5 U-23, diganti insentif finansial menit bermain muda (ambang contoh ±3.000 menit ⚠) |
| Batas skuad | **18–35 pemain** terdaftar | ⚠ diasumsikan sama |
| Jendela transfer | Musim panas **24 Jun – 11 Sep 2025**; musim dingin **2 Jan – 28 Feb 2026** (Wikipedia). ⚠ Sumber lain menyebut periode pendaftaran pemain 8 Jul–30 Agu 2025 & 10 Jan–6 Feb 2026 — kemungkinan beda antara jendela transfer FIFA vs periode pendaftaran I.League; engine pakai rentang Wikipedia, tandai ⚠ | ⚠ belum terverifikasi |

**Tiebreaker klasemen (urutan persis):**
1. Poin
2. Poin head-to-head
3. Selisih gol head-to-head
4. Gol memasukkan head-to-head
5. Selisih gol keseluruhan
6. Gol memasukkan keseluruhan
7. Poin fair-play (kartu)
8. Undian (draw) oleh I.League

**Slot internasional dari posisi akhir 2025-26 (untuk musim AFC/ASEAN 2026-27):**

| Posisi | Kompetisi |
|---|---|
| 1 (juara) | **ACL Two babak preliminary/play-off** (1 slot tidak langsung) + **ASEAN Club Championship fase grup** |
| 2 (runner-up) | **AFC Challenge League (ACGL) fase grup langsung** (1 slot langsung) + **ASEAN Club Championship fase grup** |
| 3+ | Tidak ada slot AFC/ASEAN dari liga |

- Indonesia **tidak punya slot ACL Elite** (di luar zona Elite Timur).
- Total slot AFC Indonesia 2025-26: ACL Two 1 preliminary + ACGL 1 preliminary. 2026-27: ACL Two 1 preliminary + ACGL 1 grup. ⚠ 2027-28 dilaporkan naik jadi ACL Two 2 (1 grup + 1 preliminary), ACGL 0 — belum final untuk engine.
- Slot ASEAN Club Championship Indonesia = **2** (juara + runner-up liga). Catatan: 2025-26 Indonesia sempat dapat 2 undangan tapi **mundur** (Persib & Dewa United menolak karena logistik; usulan pengganti peringkat 3-4 ditolak AFF), jadi tidak ada wakil Indonesia musim itu. 2026-27 Indonesia kembali dengan 2 wakil (Persib juara, Borneo runner-up).

Sumber:
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Super_League_(Indonesia)
- https://en.wikipedia.org/wiki/Template:2025%E2%80%9326_Super_League_(Indonesia)
- https://ileague.id/press/detail/penegasan-regulasi-pemain-asing-kompetisi-bri-super-league-2025-26
- https://assets.ileague.id/uploads/files/player--coach-guidelines---bri-super-league-2025-26.pdf
- https://www.soccerreporters.com/super-league-2026-2027/
- https://media.20fit.id/pemain-asing-super-league/

---

## 2. Championship (kasta 2, ex-Liga 2)

| Aspek | Ketentuan 2025-26 (= 2026-27, format dipertahankan) |
|---|---|
| Tim | **20**, dibagi **2 grup × 10** (geografis: Grup 1 barat / Grup 2 timur) |
| Format grup | **Triple round-robin** (ketemu 3×: 1 kandang 2 tandang atau sebaliknya), **27 laga**/tim |
| Promosi | **3 tim**: juara tiap grup promosi langsung + bertemu di **final**; runner-up tiap grup **play-off promosi** (1 laga) untuk slot ke-3 |
| Degradasi | **3 tim**: peringkat 10 tiap grup degradasi langsung ke Liga Nusantara; peringkat 9 tiap grup **play-off degradasi** untuk 1 slot degradasi tambahan |
| Total laga | **273** (270 grup + final + play-off promosi + play-off degradasi) |
| Tanggal | 12 Sep 2025 – 9 Mei 2026 (jeda SEA Games 1–19 Des 2025); 2026-27 Sep 2026 – Mei 2027, play-off di venue netral |
| Pemain asing | Maks **3 terdaftar, 3 di DSP, 3 main bersamaan** (bebas negara) |
| Pemain muda | Wajib daftar min. **5 pemain U-21 WNI** (lahir ≥1 Jan 2005), skuad maks 35; min. **1 U-21 starter ≥45 menit** + min. 2 U-21 di DSP tiap laga. ⚠ Klaim target individu 1.000 menit/musim & denda Rp50–100 jt dari sumber sekunder, belum terverifikasi di regulasi resmi |
| Lain | VAR penuh pertama kali 2025-26; pelatih kepala wajib WNI ⚠ (pernyataan PSSI 2026) |
| Tiebreaker | Sama persis Super League: poin → poin H2H → SG H2H → gol H2H → SG total → gol total → fair-play → undian |

Sumber:
- https://en.wikipedia.org/wiki/Championship_(Indonesia)
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Championship_(Indonesia)
- https://en.wikipedia.org/wiki/Template:2025%E2%80%9326_Championship_(Indonesia)
- https://olebola.id/blog/regulasi-pemain-asing-liga-indonesia

---

## 3. Liga Nusantara (kasta 3, ex-Liga 3) + Liga 4 (kasta 4)

### Liga Nusantara — semi-profesional, operator I.League

| Aspek | 2025-26 |
|---|---|
| Tim | **24** (realisasi 22 aktif; 2 mundur & otomatis degradasi) |
| Format | Babak reguler: **4 grup × 6**, triple round-robin terpusat (15 laga/tim; grup berisi tim mundur jadi 12 laga). Peringkat 1-2 tiap grup → **knockout** (perempat final, semifinal, final — semua 1 laga). Peringkat 3-4 tetap. Peringkat 5 → play-off degradasi. Peringkat 6 → degradasi langsung |
| Promosi | **3 tim** ke Championship: 2 finalis + pemenang play-off promosi (kalah semifinal) |
| Degradasi | **6 tim** ke Liga 4: 4 peringkat-6 grup + 2 kalah play-off degradasi |
| Tanggal | 29 Nov 2025 – 8 Feb 2026 (160 laga) |
| Tiebreaker grup | Sama: poin → H2H poin → H2H SG → H2H gol → SG → gol → fair-play → undian |
| Skuad/asing | ⚠ Pendaftaran maks ±30 pemain dengan syarat pemain muda WNI (sumber sekunder); kuota asing tidak terverifikasi — jangan asumsikan ada pemain asing |

⚠ 2026-27 dilaporkan 24 klub, 30 Okt 2026 – 6 Feb 2027; detail grup (3 grup geografis?) sumber konflik — pakai format 2025-26 sebagai basis engine.

### Liga 4 — amatir, operator PSSI/asprov

| Aspek | Ketentuan |
|---|---|
| Struktur | Berjenjang: **kabupaten/kota (514 liga, peserta tak terbatas) → provinsi (38 liga) → nasional (64 tim)** |
| Fase nasional (format 2024-25, acuan) | 64 tim: putaran 1 = 16 grup × 4 (juara+runner-up lolos) → putaran 2 = 8 grup × 4 (juara+runner-up lolos) → putaran 3 = 4 grup × 4 (**juara+runner-up = 8 tim promosi** ke Liga Nusantara) → putaran 4 = 2 grup × 4 → final 1 laga |
| Promosi | ⚠ **6 atau 8?** Piramida Wikipedia menulis ↑6, tapi format fase nasional 2024-25 mempromosikan 8 (dan 8 tim memang naik ke Liga Nusantara 2025-26). Untuk konsistensi dengan degradasi Liga Nusantara (6), engine perlu keputusan desain: realistis 2025-26 = promosi 8 menggantikan 6 degradasi + penyesuaian peserta. Tandai ⚠ |
| Tanggal | Fase daerah/provinsi paruh pertama musim; fase nasional sekitar Apr–Mei ⚠ |

Sumber:
- https://en.wikipedia.org/wiki/Liga_Nusantara
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Liga_Nusantara
- https://assets.ileague.id/uploads/files/regulasi-liga-nusantara-25-26.pdf
- https://en.wikipedia.org/wiki/Liga_4_(Indonesia)
- https://en.wikipedia.org/wiki/Liga_Indonesia

---

## 4. Piala Indonesia — status & format terakhir

| Aspek | Fakta |
|---|---|
| Status | **Tidak digelar** sejak edisi **2018-19**; tidak ada edisi 2019-20 s.d. 2025-26. Rencana kebangkitan diumumkan I.League Mei 2026, tapi yang jalan 2026-27 adalah **I.League Cup (Piala Liga)**, bukan Piala Indonesia terbuka |
| Edisi terakhir | 2018-19: **128 tim** (Liga 1 + Liga 2 + Liga 3), juara PSM Makassar (menang agregat 2-1 vs Persija di final 2 leg) |
| Format terakhir | Putaran 1: 128 tim, 16 zona, **1 leg** (tim kasta bawah tuan rumah) → putaran 2: 64 tim, 8 zona, 1 leg → 32 besar: 4 zona, **2 leg** → 16 besar: 2 zona, 2 leg → perempat final, semifinal, final: **2 leg** tanpa zona |
| Pengganti 2026-27: I.League Cup | **38 klub** kasta 1+2 (18 Super League + 20 Championship) ⚠ satu sumber menyebut 36 di fase grup; 3 Nov 2026 – 19 Mei 2027; fase grup 12 grup ⚠ (detail zona konflik) → 12 besar → perempat final (2 wakil AFC masuk di sini ⚠) → semifinal → final; maks **3 pemain asing**/klub; juara dapat slot ASEAN Club Championship 2027-28 ⚠; hadiah belum diumumkan ⚠ |

Saran engine: Piala Indonesia = kompetisi **dormant** (opsional dihidupkan format 128 tim); kompetisi piala aktif Indonesia = I.League Cup 38 tim.

Sumber:
- https://en.wikipedia.org/wiki/2018%E2%80%9319_Piala_Indonesia
- https://en.wikipedia.org/wiki/Piala_Indonesia
- https://www.rsssf.org/tablesi/indocuphist.html
- https://teknowarta.com/piala-indonesia-returns-league-signals-revival-after-7-year-hiatus/

---

## 5. ACL Elite + ACL Two (AFC)

### 5a. ACL Elite (kasta 1 Asia)

| Aspek | 2025-26 | 2026-27 (ekspansi) |
|---|---|---|
| Tim fase liga | **24** (12 Barat + 12 Timur) | **32** (16 Barat + 16 Timur) |
| Format fase liga | 2 tabel regional terpisah; tiap tim main **8 laga** (4 kandang 4 tandang, lawan berbeda, hanya dalam region) | Sama: 8 laga/tim |
| Lolos knockout | **8 besar tiap region** → 16 besar (pairing 1v8, 2v7, 3v6, 4v5 dalam region) | 8 besar tiap region → 16 besar |
| Knockout | 16 besar 2 leg (Barat 2025-26 diubah 1 leg karena situasi regional ⚠ pengecualian); perempat final–final **1 leg terpusat** (Jeddah), Barat vs Timur baru bertemu di perempat final | ⚠ pola sama diasumsikan |
| Tanggal | Kualifikasi 12 Agu 2025; fase liga 15 Sep 2025 – final 25 Apr 2026 | Fase liga 14 Sep 2026 – 16/17 Feb 2027; final ±2 Mei 2027 ⚠ |

**Slot 2026-27 (langsung fase liga + preliminary):**

| Region | Negara: langsung + preliminary |
|---|---|
| Barat | Arab Saudi 3+2 ⚠ (realisasi tabel 4+1 karena juara bertahan), UEA 3+1, Qatar 3+0, Iran 2+0, Uzbekistan 1+1, Irak 1+0, Yordania 0+1 |
| Timur | Jepang 3+2 ⚠ (realisasi 4+1), Korea Selatan 3+1, **Thailand 3+0**, Tiongkok 2+0, Australia 1+1, **Malaysia 1+0**, **Vietnam 0+1** |

ASEAN di ACL Elite 2026-27: Thailand 3 langsung, Malaysia 1 langsung, Vietnam 1 preliminary; Indonesia/Singapura/Filipina **0**.
Pembanding 2025-26 (24 tim): Jepang 3, Korea 3, Arab Saudi 2(+juara bertahan), UEA 2, Qatar 2+1, Iran 1+1, Tiongkok 2+1 ⚠, Thailand 1+1, Malaysia 1, Australia 1, Uzbekistan 1, Irak 1.

**Hadiah ACL Elite (USD, kumulatif per fase):**

| Fase | Hadiah |
|---|---|
| Partisipasi fase liga | 800.000 |
| Menang fase liga | 100.000 / kemenangan (seri 0 ⚠) |
| 16 besar | 200.000 |
| Perempat final | 400.000 |
| Semifinal | 600.000 |
| Runner-up | 4.000.000 |
| **Juara** | **10.000.000** (+ slot FIFA Intercontinental Cup & Club World Cup, + fase liga musim berikut) |

Total pool ±USD 50,5 jt (2025-26).

### 5b. ACL Two (kasta 2 Asia)

| Aspek | Ketentuan |
|---|---|
| Tim | **32 fase grup** (16 Barat + 16 Timur), total ±35 termasuk preliminary |
| Format | **8 grup × 4** (4 grup/region), double round-robin kandang-tandang (6 laga); **2 besar grup** → 16 besar; 16 besar–semifinal **2 leg** (Barat vs Timur baru di final); final **1 leg** |
| Tanggal | Preliminary ±12-13 Agu; grup 15/16 Sep – 24 Des; knockout Feb–Apr; final ±15-16 Mei |
| Juara dapat | Slot preliminary ACL Elite musim berikut |

**Slot ACL Two 2026-27 (langsung grup + preliminary), negara kunci:**

| Negara | Slot | Negara | Slot |
|---|---|---|---|
| Arab Saudi, UEA, Qatar, Iran, Uzbekistan, Irak, Yordania | masing-masing 1+0 | Jepang, Korea, Thailand, Tiongkok, Australia, Malaysia, Vietnam | masing-masing 1+0 |
| Bahrain, Oman | 2+0 | **Singapura** | **2+0** |
| India | 0+2 | Hong Kong, Kamboja | 2+0 |
| Turkmenistan, Kuwait | 0+1 | **Indonesia** | **0+1** (juara Super League) |
| | | **Filipina** | **0+1** |

Pembanding 2025-26 ASEAN: Thailand 2+0, Vietnam 2+0, Singapura 2+0, Malaysia 1+0, Filipina 1+1, Indonesia 0+1.

**Hadiah ACL Two (USD, kumulatif):** partisipasi grup 300.000; menang grup 50.000; 16 besar 80.000; perempat final 160.000; semifinal 240.000; runner-up 1.000.000; **juara 2.500.000**. Pool ±USD 16,62 jt ⚠.

Catatan engine: di bawah ACL Two ada **AFC Challenge League (ACGL)** — Indonesia runner-up liga masuk sini (grup langsung 2026-27). Format ACGL tidak diriset detail di tugas ini ⚠.

Sumber:
- https://en.wikipedia.org/wiki/2025%E2%80%9326_AFC_Champions_League_Elite
- https://en.wikipedia.org/wiki/2026%E2%80%9327_AFC_Champions_League_Elite
- https://assets.the-afc.com/downloads/tournament-regulations/AFC-Club-Competitions-2026-27_Slot-Allocation_24-April-2026.pdf?fbclid=IwRlRTSARYYZJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZAo2NjI4NTY4Mzc5AAEeD8EfoO5dExRgJbVUayg5QZ9JbzN9GvV3vgLtiJn-QuV8JARBC0n4VB3N7vo_aem_wAMrmIN0fHvJmqjnOc-Dlw
- https://en.wikipedia.org/wiki/2025%E2%80%9326_AFC_Champions_League_Two
- https://en.wikipedia.org/wiki/2026%E2%80%9327_AFC_Champions_League_Two
- https://aleagues.com.au/news/a-leagues-clubs-to-learn-paths-to-glory-ahead-of-asian-adventures/
- https://prosport.uz/en/news/38088/how-much-money-can-be-earned-in-the-asian-champions-league-12731-en

---

## 6. ASEAN Club Championship (Shopee Cup, AFF)

| Aspek | 2025-26 | 2026-27 |
|---|---|---|
| Peserta | 12 fase grup (total maks 14 dari 9 asosiasi); **Indonesia mundur** (slot 2 hangus) | **16 total**: 4 play-off kualifikasi (Brunei, Laos, Myanmar, Filipina — 2 leg, 2 lolos) + **14 fase grup** |
| Slot per negara (grup) | Thailand 2 (+1 juara bertahan), Malaysia 2, Vietnam 2, Singapura 2 ⚠, Filipina 1, Kamboja 1, Myanmar 1 ⚠ (realisasi berubah karena Indonesia mundur) | **Indonesia 2, Malaysia 2, Singapura 2, Thailand 2, Vietnam 2**, Kamboja 1, juara bertahan 1, +2 pemenang play-off (Filipina/Myanmar lolos 2026-27) |
| Format grup | 2 grup (awalnya 7, jadi 6 setelah Indonesia mundur), single round-robin | **2 grup × 7**, single round-robin (6 laga/tim, kandang atau tandang) |
| Knockout | **2 besar grup** → semifinal 2 leg → final 2 leg (perempat final dibatalkan karena Indonesia mundur) | **4 besar grup** → perempat final **1 leg** (silang A1-B4, B1-A4, A2-B3, B2-A3) → semifinal **2 leg** → final **2 leg** |
| Tanggal | Kualifikasi 8-15 Agu 2025; utama 20 Agu 2025 – 27 Mei 2026 | Play-off 4 Sep 2026; grup Okt 2026 – 1 Apr 2027; final 30 Jun 2027 |
| Hadiah | ⚠ Konflik: pool USD 3 jt (2024-25), juara menerima ±USD 575 rb; laporan lain juara USD 650 rb | ⚠ Juara dilaporkan USD 450.000 + fee USD 27.000/laga grup (sumber sekunder mengutip regulasi AFF). **Jangan hardcode** |

Slot Indonesia = juara + runner-up Super League (2026-27: Persib + Borneo).

Sumber:
- https://en.wikipedia.org/wiki/2025%E2%80%9326_ASEAN_Club_Championship
- https://www.aseanfootball.org/v3/wp-content/uploads/2026/09/20260624_Attachment-1-ACC-2026-27-Tournament-Regulations.pdf
- https://aseanutdfc.com/asean-club-championship/about
- https://en.wikipedia.org/wiki/2026%E2%80%9327_ASEAN_Club_Championship_group_stage

---

## 7. UCL / UEL / UECL (UEFA)

Format bersama sejak 2024-25: **fase liga 36 tim, 1 tabel**, tanpa grup; tidak ada turun kasta antar-kompetisi setelah fase liga.

| Aspek | UCL | UEL | UECL |
|---|---|---|---|
| Laga fase liga/tim | **8** (4 kandang 4 tandang, 8 lawan beda; 2 lawan dari tiap pot 1-4) | **8** | **6** (3 kandang 3 tandang; 1 lawan dari tiap pot 1-6) |
| Lolos | 1-8 → 16 besar langsung; 9-24 → play-off knockout 2 leg (9-16 unggulan, leg 2 kandang); 25-36 gugur | Sama | Sama |
| Knockout | 16 besar–semifinal 2 leg (pairing/bracket ditentukan peringkat fase liga); final 1 leg netral | Sama | Sama |
| Masuk fase liga | 29 langsung + 7 kualifikasi (5 champions path + 2 league path) | 13 langsung + 12 kualifikasi + 11 transfer dari kualifikasi UCL ⚠ angka 2025-26 | **Semua 36 lewat kualifikasi** |
| Juara dapat | Fase liga UCL musim berikut + Super Cup | Fase liga UCL musim berikut + Super Cup | Fase liga UEL musim berikut |
| Tanggal 2025-26 | Kualifikasi Jul-Agu 2025; fase liga 16 Sep 2025 – 28 Jan 2026; final 30 Mei 2026 (Budapest) | Fase liga 24 Sep 2025 – 29 Jan 2026; final 20 Mei 2026 | Fase liga 2 Okt – 18 Des 2025; final 27 Mei 2026 |

**Tiebreaker fase liga UEFA (urutan):** poin → selisih gol → gol memasukkan → gol tandang → kemenangan → kemenangan tandang → poin kolektif lawan → SG kolektif lawan → gol kolektif lawan → poin disiplin (lebih sedikit lebih baik) → koefisien klub.

**Slot negara top-5 (akses standar per musim, sebelum EPS/juara bertahan):**

| Negara (peringkat asosiasi) | UCL | UEL | UECL | Catatan |
|---|---|---|---|---|
| Inggris (1) | **4** (pos 1-4) | 2 (pos 5 + juara FA Cup) | 1 (juara Carabao Cup / pos berikutnya) | +1 EPS bila 2 asosiasi terbaik musim lalu (2025-26 Inggris & Spanyol dapat EPS → UCL Inggris jadi 5, Spanyol 5); juara UEL Inggris juga masuk UCL (2025-26 total Inggris di UCL = 6) |
| Spanyol (3) ⚠ urutan 2-3 Italia/Spanyol bergeser | **4** (1-4) | 2 (pos 5 + juara Copa del Rey) | 1 (pos 6/7) | EPS 2025-26 → 5 di UCL |
| Italia (2) | **4** (1-4) | 2 (pos 5 + juara Coppa Italia) | 1 (pos 6/7) | |
| Jerman (4) | **4** (1-4) | 2 (pos 5 + juara DFB-Pokal) | 1 (pos 6/7) | |
| Prancis (5) | **3** (1-3) | 2 (pos 4 + juara Coupe de France) | 1 (pos 5/6, lewat kualifikasi) | Pos 4 Prancis masuk kualifikasi UCL ⚠ — sebenarnya peringkat 4 Ligue 1 masuk kualifikasi UCL (league path), bukan UEL; sesuaikan: UCL 3 langsung + 1 kualifikasi, UEL 1 (juara piala) + 1 (pos 5), UECL 1 (pos 6) ⚠ verifikasi access list musim berjalan |

⚠ Aturan geser slot: bila juara piala sudah lolos UCL via liga, slot UEL-nya turun ke peringkat liga berikutnya; slot UECL ikut bergeser. EPS (European Performance Spot) = +1 UCL untuk 2 asosiasi dengan koefisien musim lalu terbaik, diberikan ke tim peringkat tertinggi yang belum lolos. Juara UCL & UEL dijamin fase liga UCL (rebalancing bila sudah lolos via liga).

**Hadiah UEFA 2025-26 (EUR, per klub; pool UCL 2,467 M / UEL 565 jt / UECL 285 jt):**

| Komponen | UCL | UEL | UECL |
|---|---|---|---|
| Starting fee fase liga | 18.620.000 | 4.310.000 | 3.170.000 |
| Menang fase liga | 2.100.000 | 450.000 | 400.000 |
| Seri fase liga | 700.000 | 150.000 | ±133.000 |
| Bonus peringkat fase liga | 275.000 × (37 − peringkat) ⚠ + bonus top-8 2 jt / 9-16 1 jt | top-8 600.000; 9-16 300.000 (+ share peringkat ⚠) | ⚠ top-8/9-16 lebih kecil, belum terverifikasi persis |
| Play-off knockout | 1.000.000 | 300.000 | 200.000 ⚠ |
| 16 besar | 11.000.000 | 1.750.000 | 800.000 ⚠ |
| Perempat final | 12.500.000 | 2.500.000 | 1.300.000 ⚠ |
| Semifinal | 15.000.000 | 4.500.000 | 2.500.000 ⚠ |
| Finalis (runner-up) | 18.500.000 | 7.000.000 | 4.000.000 |
| Bonus juara (di atas finalis) | +6.500.000 (**total final 25.000.000**) | +6.000.000 (**total 13.000.000**) | +3.000.000 (**total 7.000.000**) |
| Value pillar | 35% pool (koefisien + pasar TV) — total juara realistis €100-145 jt | Total juara ±€35-45 jt | Total juara ±€15-20 jt |

Sumber:
- https://www.uefa.com/uefachampionsleague/news/0296-1d21e9bdf7e4-808a7511165c-1000--2025-26-champions-league-format-dates-draws-final/
- https://www.uefa.com/uefachampionsleague/news/0297-1d507af6baee-1bdad04be9b9-1000--2025-26-champions-league-who-is-qualifying-for-the-leagu/
- https://euroranking.net/en/prize-money/
- https://c1s2.ng-sportingnews.com/au/football/news/champions-league-prize-money-breakdown-ucl-winners-uefa/6e9cd9ee671ddd07fc6507ff

---

## 8. Piala domestik

| Piala | Tim (2025-26) | Format ringkas | Slot Eropa/Asia juara |
|---|---|---|---|
| **FA Cup** (Inggris) | **747** total (655 kualifikasi + 124 utama) | 6 putaran kualifikasi (non-league) → 32 lolos; putaran 1 utama: +48 League One/Two (80 tim); putaran 2: 40; putaran 3: +20 Premier League +24 Championship (64 tim); lalu 32, 16, QF, SF, final Wembley. Semua **1 leg, tanpa replay** (perpanjangan + penalti). Hadiah juara £2.120.000 | UEL fase liga |
| **Copa del Rey** (Spanyol) | **126** ⚠ (sumber lain 125) | Preliminary 2 leg (tim kasta 6) → putaran 1-2, 32, 16, QF semua **1 leg** di kandang tim kasta lebih rendah; 4 tim Supercopa masuk di 32 besar; **semifinal 2 leg**; final 1 leg netral (La Cartuja) | UEL fase liga + Supercopa |
| **Coppa Italia** | **44** (20 Serie A + 20 Serie B + 4 Serie C) | Bracket tetap sejak awal. Preliminary: 8 tim terendah; putaran 1: +16 Serie B +12 Serie A (peringkat 9-20); putaran 2: 16 tim; 16 besar: +8 Serie A unggulan 1-8; QF 1 leg; **semifinal 2 leg**; final 1 leg Roma. Selain SF semua 1 leg | UEL fase liga |
| **DFB-Pokal** (Jerman) | **64** (18 Bundesliga + 18 2. Bundesliga + 4 teratas 3. Liga + 24 juara piala regional) | **6 putaran, semua 1 leg** (64→32→16→QF→SF→final Berlin); pot putaran 1: tim regional/kecil tuan rumah vs tim pro | UEL fase liga |
| **Coupe de France** | ±**5.162** di putaran 1 (terbuka semua klub + teritori seberang laut) | Putaran regional 1-6; Ligue 2 masuk putaran 7; **Ligue 1 (18 tim) masuk 64 besar**; lalu 32, 16, QF, SF, final — semua **1 leg** | UEL fase liga |
| **Malaysia FA Cup** | **16** (13 Super League + 3 A1 Semi-Pro) | 16 besar, QF, SF **2 leg**; final **1 leg** Bukit Jalil; unggulan 8 besar Super League musim lalu | ⚠ Tidak ada slot AFC langsung dari FA Cup (slot Malaysia via liga/Malaysia Cup — verifikasi) |
| **Thai FA Cup** | **95** | Kualifikasi (League 2/3, Semi-pro, Amatir) → putaran 1 **64 tim** (16 Thai League 1 masuk) → 32 → 16 → QF → SF & final venue netral; semua **1 leg** | **ACL Elite fase liga** (2026-27) |
| **Vietnam Cup** | **25** (14 V.League 1 + 11 V.League 2; awalnya 26, 1 mundur) | Kualifikasi 20 tim → 10 lolos + 6 tim V.League 1 bye → 16 besar → QF → SF → final; semua **1 leg** | ASEAN Club Championship fase grup |
| **Singapore Cup** | **7** | 2 tim teratas musim lalu langsung semifinal; 5 tim lain grup single round-robin (4 laga), 2 besar → **semifinal 2 leg** → final 1 leg | ⚠ Tidak ada slot AFC langsung |
| **Copa Paulino Alcantara** (Filipina) | ⚠ **Tidak digelar 2024-2026**; edisi terakhir **2023: 17 tim** | Format terakhir: 3 grup (6/6/5) single round-robin; juara+runner-up grup + 2 peringkat-3 terbaik → QF; **semifinal 2 leg**; perebutan tempat 3 + final 1 leg | Dulu slot AFC; ⚠ status sekarang tidak pasti |

Sumber:
- https://en.wikipedia.org/wiki/2025%E2%80%9326_FA_Cup
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Copa_del_Rey
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Coppa_Italia
- https://en.wikipedia.org/wiki/2025%E2%80%9326_DFB-Pokal
- https://en.wikipedia.org/wiki/2025-26_Coupe_de_France
- https://en.wikipedia.org/wiki/2025_Malaysia_FA_Cup
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Thai_FA_Cup
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Vietnamese_Cup
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Singapore_Cup
- https://en.wikipedia.org/wiki/Copa_Paulino_Alcantara
- https://en.wikipedia.org/wiki/2023_Copa_Paulino_Alcantara

---

## 9. Kalender musim & jeda internasional FIFA

### Bulan mulai–akhir liga (acuan 2025-26)

| Liga | Mulai | Akhir |
|---|---|---|
| Super League Indonesia | Agu (2026-27: Sep) | Mei |
| Championship Indonesia | Sep | Mei |
| Liga Nusantara | Nov | Feb |
| Liga 4 (fase nasional) | ±Apr ⚠ | ±Mei ⚠ |
| Malaysia Super League | Agu | Mei |
| Thai League 1 | Agu | Mei |
| V.League 1 | Agu | Jun (awal) |
| Singapore Premier League | Agu | Mei |
| Philippines Football League | ⚠ Sep–Jun (bervariasi) | ⚠ |
| Premier League / La Liga | pertengahan Agu | akhir Mei |
| Serie A | akhir Agu | akhir Mei |
| Bundesliga / Ligue 1 (18 tim, 34 pekan) | Agu | pertengahan Mei |
| Saudi Pro League | akhir Agu | Mei |
| J1 League | **transisi**: 2025 Feb–Des (tahun kalender); mulai 2026-27 **Sep–Mei** | |
| K League 1 | Feb | Nov/Des (tahun kalender) |
| Chinese Super League | Feb/Mar | Nov (tahun kalender) |
| ACL Elite | Sep (fase liga) | Apr/Mei (final) |
| ACL Two | Sep (grup) | Mei (final) |
| ASEAN Club Championship | Sep/Okt (grup) | Mei/Jun (final 2 leg) |
| UCL/UEL | Sep (fase liga) | Mei (final) |
| UECL | Okt (fase liga) | Mei (final) |

### Jeda internasional FIFA (putra)

Pola baru 2026+: **4 jendela/tahun** — Maret (9 hari, 2 laga), Juni (9 hari, 2 laga), **akhir Sep–awal Okt gabungan (16 hari, 4 laga)**, November (9 hari, 2 laga). Tahun 2025 masih pola lama: Sep & Okt terpisah (masing-masing 9 hari, 2 laga).

| Tahun | Jendela |
|---|---|
| 2025 | 1-9 Sep, 6-14 Okt, 10-18 Nov (+17-25 Mar, 2-10 Jun) |
| 2026 | 23-31 Mar, 1-9 Jun, **Piala Dunia 11 Jun – 19 Jul**, 21 Sep – 6 Okt (4 laga), 9-17 Nov |
| 2027 | Piala Asia AFC 7 Jan – 5 Feb ⚠, 22-30 Mar, 7-15 Jun, 20 Sep – 5 Oct (4 laga), 8-16 Nov |

Catatan engine: liga top-5 Eropa & ASEAN (Agu–Mei) berhenti di tiap jendela FIFA; Shopee Cup & sebagian laga AFC dimainkan di luar jendela FIFA (klub tidak wajib melepas pemain ke timnas untuk Shopee Cup ⚠).

Sumber:
- https://digitalhub.fifa.com/m/3123d37097318f7f/original/Men-s-International-Match-Calendar-2023-2030--EN.pdf
- https://en.wikipedia.org/wiki/FIFA_Calendar
- https://sportsbrackets.net/2025/10/29/european-soccer-league-schedules-and-standings-2025-26/
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Malaysia_Super_League
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Thai_League_1
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Singapore_Premier_League
- https://en.wikipedia.org/wiki/2025_J1_League
- https://en.wikipedia.org/wiki/2025%E2%80%9326_Saudi_Pro_League

---

## Ringkasan keputusan untuk engine (yang paling mengikat)

1. **Indonesia**: 18 / 20 (2×10 triple RR) / 24 (4×6) / Liga 4 berjenjang 64 nasional. Promosi-degradasi 3-3-3-6. Tiebreaker H2H dulu, bukan selisih gol.
2. **Asing**: Super League 11-9-7; Championship 3-3-3; I.League Cup 3.
3. **Muda**: Super League 2025-26 U-23 starter 45' — **dihapus 2026-27**; Championship U-21 starter 45'.
4. **Jalur Asia Indonesia**: juara liga → ACL Two preliminary + Shopee Cup; runner-up → ACGL grup + Shopee Cup. Tidak ada ACL Elite.
5. **Asia**: ACL Elite 32 tim 2026-27 (16+16, 8 laga, top-8/region); ACL Two 32 tim grup klasik. Juara USD 10 jt vs 2,5 jt.
6. **ASEAN**: Shopee Cup 14 grup (2×7), top-4 → QF 1 leg, SF/final 2 leg.
7. **Eropa**: fase liga 36 tim 1 tabel (UCL/UEL 8 laga, UECL 6 laga), 1-8 langsung 16 besar, 9-24 play-off. Slot UCL top-4 liga = 4, Prancis 3 (+EPS/juara bertahan bisa menambah).
8. **Piala Indonesia dormant** sejak 2018-19; piala aktif = I.League Cup 38 tim.
9. **Kalender**: mayoritas Agu/Sep–Mei; FIFA windows Mar, Jun, Sep-Okt (gabungan 4 laga sejak 2026), Nov.
