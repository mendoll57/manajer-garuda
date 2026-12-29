# CREDITS-DATA — sumber data asli Manajer Garuda

Diambil **26 Desember 2026** dari Wikipedia (EN, kecuali logo Sulut United dari Wikipedia ID) lewat MediaWiki API (`action=query`, wikitext infobox + bagian skuat, `imageinfo` untuk file logo). Tidak ada unduhan dari luar wikipedia.org/wikimedia.org. PSSI (pssi.org) tidak dipakai karena data yang dibutuhkan tersedia lengkap di Wikipedia.

## Lisensi — baca ini dulu

- **Logo klub: 43 dari 44 berstatus non-free / fair use** di Wikipedia (hak cipta/merek milik klub masing-masing). Memakai logo asli di game yang dipublikasikan/dikomersialkan berisiko tuntutan merek; aman untuk pemakaian pribadi/non-komersial, atau ganti monogram bila game dirilis publik. Satu pengecualian: logo PSBS Biak di Wikimedia Commons berlisensi CC0 dari pengunggahnya (logo tetap merek klub).
- **Nama klub/pemain, posisi, nomor, kewarganegaraan, tanggal lahir**: fakta dari Wikipedia, teks Wikipedia berlisensi CC BY-SA 4.0 — atribusi: "Data skuat dari Wikipedia (en.wikipedia.org), diambil 26 Desember 2026".
- Logo diunduh sebagai thumbnail Wikimedia lalu disimpan PNG lebar maks 256px (transparansi dipertahankan bila sumbernya punya). Logo fallback monogram: **tidak ada** — semua 44 klub dapat logo asli dari infobox Wikipedia.

## Metode skuat

- Skuat = template `Fs player`/`Football squad player` pada bagian *Current squad* / *First-team squad* halaman klub (bukan Out on loan / akademi / other players). Jumlah mengikuti daftar Wikipedia apa adanya (banyak klub >25 pemain; tidak dipotong).
- `age` dihitung per 26 Desember 2026 dari `birth_date` infobox halaman pemain Wikipedia; bila halaman pemain tidak ada/tidak memuat tanggal lahir, `age: null` (tidak dikarang). Bila hanya tahun lahir yang tersedia (termasuk dari judul halaman "born YYYY"), umur = 2026 − tahun lahir (perkiraan ±1 tahun).
- `nat` = kode FIFA 3 huruf dari kolom nat Wikipedia (Indonesia→IDN dst.; SER dinormalisasi SRB, INA→IDN, SGP→SIN, KOS→KVX).
- Tanggal "updated" skuat per klub dicatat di tabel (dari template `{{updated}}` Wikipedia); beberapa skuat L2/ASEAN lebih lama dari musim berjalan — lihat kolomnya.

## Liga 1 di game (MG.CLUBS_L1)

| id | Halaman Wikipedia | Logo (file sumber) | Lisensi logo | Skuat: jumlah (umur diketahui) | Skuat updated di Wikipedia |
|---|---|---|---|---|---|
| persija | [Persija Jakarta](https://en.wikipedia.org/wiki/Persija_Jakarta) | [Persija Jakarta Football Logo.png](https://en.wikipedia.org/wiki/File:Persija_Jakarta_Football_Logo.png) → `assets/logos/persija.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 31 (26) | 1 October 2026 |
| persib | [Persib Bandung](https://en.wikipedia.org/wiki/Persib_Bandung) | [Persib Bandung Crest.svg](https://en.wikipedia.org/wiki/File:Persib_Bandung_Crest.svg) → `assets/logos/persib.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 23 (23) | 8 August 2026 |
| persebaya | [Persebaya Surabaya](https://en.wikipedia.org/wiki/Persebaya_Surabaya) | [Persebaya logo.svg](https://en.wikipedia.org/wiki/File:Persebaya_logo.svg) → `assets/logos/persebaya.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 30 (21) | 06 Desember 2026 |
| arema | [Arema F.C.](https://en.wikipedia.org/wiki/Arema_F.C.) | [Arema FC 2017 logo.svg](https://en.wikipedia.org/wiki/File:Arema_FC_2017_logo.svg) → `assets/logos/arema.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 29 (27) | 10 December 2026 |
| baliutd | [Bali United F.C.](https://en.wikipedia.org/wiki/Bali_United_F.C.) | [Bali United logo.svg](https://en.wikipedia.org/wiki/File:Bali_United_logo.svg) → `assets/logos/baliutd.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 28 (23) | 22 September 2026 |
| borneo | [Borneo F.C. Samarinda](https://en.wikipedia.org/wiki/Borneo_F.C._Samarinda) | [Borneo FC logo (2021).svg](https://en.wikipedia.org/wiki/File:Borneo_FC_logo_(2021).svg) → `assets/logos/borneo.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 42 (24) | 25 September 2026 |
| psm | [PSM Makassar](https://en.wikipedia.org/wiki/PSM_Makassar) | [PSM Makassar logo.svg](https://en.wikipedia.org/wiki/File:PSM_Makassar_logo.svg) → `assets/logos/psm.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 27 (25) | September 2026 |
| persis | [Persis Solo](https://en.wikipedia.org/wiki/Persis_Solo) | [Persis Solo logo.svg](https://en.wikipedia.org/wiki/File:Persis_Solo_logo.svg) → `assets/logos/persis.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 35 (23) | September 2026 |
| psis | [PSIS Semarang](https://en.wikipedia.org/wiki/PSIS_Semarang) | [PSIS Logo with 1 star.svg](https://en.wikipedia.org/wiki/File:PSIS_Logo_with_1_star.svg) → `assets/logos/psis.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 33 (22) | 23 September 2026 |
| dewa | [Dewa United Banten F.C.](https://en.wikipedia.org/wiki/Dewa_United_Banten_F.C.) | [Dewa United F.C. logo.svg](https://en.wikipedia.org/wiki/File:Dewa_United_F.C._logo.svg) → `assets/logos/dewa.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 32 (23) | September 2026 |
| persik | [Persik Kediri](https://en.wikipedia.org/wiki/Persik_Kediri) | [Persik Kediri logo.svg](https://en.wikipedia.org/wiki/File:Persik_Kediri_logo.svg) → `assets/logos/persik.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 29 (22) | September 2026 |
| madura | [Madura United F.C.](https://en.wikipedia.org/wiki/Madura_United_F.C.) | [Madura United F.C. logo.png](https://en.wikipedia.org/wiki/File:Madura_United_F.C._logo.png) → `assets/logos/madura.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 32 (26) | September 2026 |
| pss | [PSS Sleman](https://en.wikipedia.org/wiki/PSS_Sleman) | [PSS Sleman logo.svg](https://en.wikipedia.org/wiki/File:PSS_Sleman_logo.svg) → `assets/logos/pss.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 32 (20) | August 2026 |
| psbs | [PSBS Biak](https://en.wikipedia.org/wiki/PSBS_Biak) | [PSBS Biak crest.jpg](https://commons.wikimedia.org/wiki/File:PSBS_Biak_crest.jpg) → `assets/logos/psbs.png` | CC0 (dedikasi domain publik oleh pengunggah di Wikimedia Commons; logo tetap merek klub) | 23 (2) | 16 September 2026 |
| semen | [Semen Padang F.C.](https://en.wikipedia.org/wiki/Semen_Padang_F.C.) | [Semen Padang FC logo.svg](https://en.wikipedia.org/wiki/File:Semen_Padang_FC_logo.svg) → `assets/logos/semen.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 36 (26) | September 2026 |
| malut | [Java United F.C.](https://en.wikipedia.org/wiki/Java_United_F.C.) | [Java United FC.png](https://en.wikipedia.org/wiki/File:Java_United_FC.png) → `assets/logos/malut.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 30 (24) | 8 October 2026 |
| persita | [Persita Tangerang](https://en.wikipedia.org/wiki/Persita_Tangerang) | [Persita logo (2020).svg](https://en.wikipedia.org/wiki/File:Persita_logo_(2020).svg) → `assets/logos/persita.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 30 (22) | October 2026 |
| barito | [PS Barito Putera](https://en.wikipedia.org/wiki/PS_Barito_Putera) | [Barito Putera logo-en.svg](https://en.wikipedia.org/wiki/File:Barito_Putera_logo-en.svg) → `assets/logos/barito.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 32 (19) | August 2026 |

## Liga 2 di game (MG.CLUBS_L2)

| id | Halaman Wikipedia | Logo (file sumber) | Lisensi logo | Skuat: jumlah (umur diketahui) | Skuat updated di Wikipedia |
|---|---|---|---|---|---|
| psms | [PSMS Medan](https://en.wikipedia.org/wiki/PSMS_Medan) | [PSMS.png](https://en.wikipedia.org/wiki/File:PSMS.png) → `assets/logos/psms.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 31 (16) | September 2026 |
| persiraja | [Persiraja Banda Aceh](https://en.wikipedia.org/wiki/Persiraja_Banda_Aceh) | [Persiraja logo.svg](https://en.wikipedia.org/wiki/File:Persiraja_logo.svg) → `assets/logos/persiraja.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 32 (10) | 7 September 2026 |
| sriwijaya | [Sriwijaya F.C.](https://en.wikipedia.org/wiki/Sriwijaya_F.C.) | [Sriwijaya FC logo.svg](https://en.wikipedia.org/wiki/File:Sriwijaya_FC_logo.svg) → `assets/logos/sriwijaya.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 0 (0) | - |
| persela | [Persela Lamongan](https://en.wikipedia.org/wiki/Persela_Lamongan) | [Persela logo.svg](https://en.wikipedia.org/wiki/File:Persela_logo.svg) → `assets/logos/persela.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 26 (10) | September 2026 |
| gresik | [Gresik United F.C.](https://en.wikipedia.org/wiki/Gresik_United_F.C.) | [Gresik United logo.png](https://en.wikipedia.org/wiki/File:Gresik_United_logo.png) → `assets/logos/gresik.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 30 (4) | - |
| deltras | [Deltras F.C.](https://en.wikipedia.org/wiki/Deltras_F.C.) | [Deltras FC logo.png](https://en.wikipedia.org/wiki/File:Deltras_FC_logo.png) → `assets/logos/deltras.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 33 (11) | September 2026 |
| persijap | [Persijap Jepara](https://en.wikipedia.org/wiki/Persijap_Jepara) | [Persijap.png](https://en.wikipedia.org/wiki/File:Persijap.png) → `assets/logos/persijap.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 33 (19) | October 2026 |
| psim | [PSIM Yogyakarta](https://en.wikipedia.org/wiki/PSIM_Yogyakarta) | [PSIM Yogyakarta logo.png](https://en.wikipedia.org/wiki/File:PSIM_Yogyakarta_logo.png) → `assets/logos/psim.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 26 (19) | August 2026 |
| persipura | [Persipura Jayapura](https://en.wikipedia.org/wiki/Persipura_Jayapura) | [Persipura logo.svg](https://en.wikipedia.org/wiki/File:Persipura_logo.svg) → `assets/logos/persipura.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 34 (19) | August 2026 |
| persiwa | [Persewar Waropen](https://en.wikipedia.org/wiki/Persewar_Waropen) | [Persewar Waropen.jpeg](https://en.wikipedia.org/wiki/File:Persewar_Waropen.jpeg) → `assets/logos/persiwa.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 28 (3) | 14 January 2025 |
| kalteng | [Kalteng Putra F.C.](https://en.wikipedia.org/wiki/Kalteng_Putra_F.C.) | [Kalteng Putra logo.svg](https://en.wikipedia.org/wiki/File:Kalteng_Putra_logo.svg) → `assets/logos/kalteng.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 0 (0) | - |
| persiba | [Persiba Balikpapan](https://en.wikipedia.org/wiki/Persiba_Balikpapan) | [Persiba logo.svg](https://en.wikipedia.org/wiki/File:Persiba_logo.svg) → `assets/logos/persiba.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 29 (10) | September 2026 |
| sulut | [Sulut United F.C.](https://id.wikipedia.org/wiki/Sulut_United_F.C.) | [Berkas:Sulut United logo.png](https://id.wikipedia.org/wiki/Berkas:Sulut_United_logo.png) → `assets/logos/sulut.png` | Non-free / penggunaan wajar (logo klub, hak cipta pemilik klub) | 0 (0) | - |
| persipal | [Donggala United F.C.](https://en.wikipedia.org/wiki/Donggala_United_F.C.) | [Donggala United F.C. logo.png](https://en.wikipedia.org/wiki/File:Donggala_United_F.C._logo.png) → `assets/logos/persipal.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 26 (2) | - |
| persekat | [Persekat Tegal](https://en.wikipedia.org/wiki/Persekat_Tegal) | [Persekat tegal.jpeg](https://en.wikipedia.org/wiki/File:Persekat_tegal.jpeg) → `assets/logos/persekat.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 29 (2) | November 2026 |
| pskc | [Garudayaksa F.C.](https://en.wikipedia.org/wiki/Garudayaksa_F.C.) | [Garudayaksa logo.png](https://en.wikipedia.org/wiki/File:Garudayaksa_logo.png) → `assets/logos/pskc.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 30 (25) | 19 September 2026 |
| bekasi | [Adhyaksa F.C. Bekasi](https://en.wikipedia.org/wiki/Adhyaksa_F.C._Bekasi) | [Adhyaksa F.C. Bekasi logo.png](https://en.wikipedia.org/wiki/File:Adhyaksa_F.C._Bekasi_logo.png) → `assets/logos/bekasi.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 33 (13) | September 2026 |
| adhyaksa | [Isenmulang Kalteng F.C.](https://en.wikipedia.org/wiki/Isenmulang_Kalteng_F.C.) | [Isen Mulang FC.png](https://en.wikipedia.org/wiki/File:Isen_Mulang_FC.png) → `assets/logos/adhyaksa.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 30 (16) | September 2026 |

## ASEAN (MG.CLUBS_ASEAN)

| id | Halaman Wikipedia | Logo (file sumber) | Lisensi logo | Skuat: jumlah (umur diketahui) | Skuat updated di Wikipedia |
|---|---|---|---|---|---|
| buriram | [Buriram United F.C.](https://en.wikipedia.org/wiki/Buriram_United_F.C.) | [Buriram United logo.svg](https://en.wikipedia.org/wiki/File:Buriram_United_logo.svg) → `assets/logos/buriram.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 36 (34) | 31 Octorber 2026 |
| bangkok | [Bangkok United F.C.](https://en.wikipedia.org/wiki/Bangkok_United_F.C.) | [Bangkok United, 2018.png](https://en.wikipedia.org/wiki/File:Bangkok_United,_2018.png) → `assets/logos/bangkok.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 34 (21) | - |
| jdt | [Johor Darul Ta'zim F.C.](https://en.wikipedia.org/wiki/Johor_Darul_Ta%27zim_F.C.) | [Johor Darul Ta'zim F.C..svg](https://en.wikipedia.org/wiki/File:Johor_Darul_Ta%27zim_F.C..svg) → `assets/logos/jdt.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 39 (39) | 31 August 2026 |
| selangor | [Selangor F.C.](https://en.wikipedia.org/wiki/Selangor_F.C.) | [Selangor FC logo.svg](https://en.wikipedia.org/wiki/File:Selangor_FC_logo.svg) → `assets/logos/selangor.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 27 (27) | 19 September 2026 |
| lion | [Lion City Sailors FC](https://en.wikipedia.org/wiki/Lion_City_Sailors_FC) | [Lion City Sailors FC logo.svg](https://en.wikipedia.org/wiki/File:Lion_City_Sailors_FC_logo.svg) → `assets/logos/lion.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 28 (27) | 3 August 2026 |
| hanoi | [Hanoi FC](https://en.wikipedia.org/wiki/Hanoi_FC) | [HN FC Logo.svg](https://en.wikipedia.org/wiki/File:HN_FC_Logo.svg) → `assets/logos/hanoi.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 30 (27) | 2 October 2026 |
| kaya | [Kaya F.C.–Iloilo](https://en.wikipedia.org/wiki/Kaya_F.C.%E2%80%93Iloilo) | [Kaya Iloilo crest.png](https://en.wikipedia.org/wiki/File:Kaya_Iloilo_crest.png) → `assets/logos/kaya.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 23 (12) | - |
| shandong | [Port F.C.](https://en.wikipedia.org/wiki/Port_F.C.) | [Port FC logo.svg](https://en.wikipedia.org/wiki/File:Port_FC_logo.svg) → `assets/logos/shandong.png` | Non-free / fair use (logo klub, hak cipta pemilik klub) | 31 (29) | - |

## Skuat kosong / kegagalan

- **sriwijaya**: bagian *First-team squad* di Wikipedia EN kosong → `REAL_SQUADS.sriwijaya = []` (generate fiktif). Logo tetap asli.
- **sulut**: Wikipedia EN tidak memuat daftar skuat; Wikipedia ID hanya skuat per 25 Agustus 2022 (usang, klub sudah turun ke Liga 4) → dikosongkan. Logo diambil dari Wikipedia ID ([Sulut United FC](https://id.wikipedia.org/wiki/Sulut_United_FC), file Sulut United logo.png, penggunaan wajar).
- **kalteng**: Wikipedia EN hanya "Players (2024)" berisi 12 pemain (usang/tidak lengkap, klub kini Liga 4) → dikosongkan. Logo tetap asli.
- Selain tiga itu tidak ada kegagalan: 44/44 logo asli, 41/44 klub berskuat asli (L1 18/18, L2 15/18, ASEAN 8/8).
- Umur tidak diketahui (`age: null`) terutama pemain tanpa halaman Wikipedia sendiri; terbanyak di psbs (hanya 2/23 umur diketahui), persipal (2/26), persekat (2/29), persiwa (3/28), gresik (4/30).

## Perbedaan nama liga/klub musim terbaru vs data-clubs.js (belum diubah, untuk keputusan bos)

Tanggal pengambilan 26 Desember 2026 berarti musim berjalan adalah **2026–27**, bukan 2025–26. Daftar klub di game pada dasarnya komposisi Liga 1/Liga 2 musim 2024–25.

- **Nama liga**: Liga 1 → **BRI Super League** sejak 2025–26; Liga 2 → **Championship** (Pegadaian Championship) sejak 2025–26. Sumber: [2025–26 Super League (Indonesia)](https://en.wikipedia.org/wiki/2025%E2%80%9326_Super_League_(Indonesia)), [2026–27 Super League (Indonesia)](https://en.wikipedia.org/wiki/2026%E2%80%9327_Super_League_(Indonesia)), [2026–27 Championship (Indonesia)](https://en.wikipedia.org/wiki/2026%E2%80%9327_Championship_(Indonesia)).
- **2025–26 Super League**: promosi PSIM Yogyakarta, Bhayangkara Presisi Lampung, Persijap Jepara; degradasi PSS Sleman, Barito Putera, PSIS Semarang. Jadi L1 di game memuat PSS/Barito/PSIS (musim itu di Championship) dan belum memuat Bhayangkara (tidak ada di game sama sekali); PSIM/Persijap di game masih di L2.
- **2026–27 Super League (18 klub, musim berjalan)**: Arema, Bali United, Bhayangkara Lampung, Borneo Samarinda, Dewa United Banten, Garudayaksa, Isenmulang Kalteng, Java United, Madura United, Persebaya, Persib, Persija, Persijap, Persik, Persita, PSIM, PSM, PSS. Promosi dari Championship: Garudayaksa (= pskc di game), PSS, Isenmulang Kalteng (= adhyaksa di game, dulu Adhyaksa Banten); degradasi: PSBS Biak, Semen Padang, Persis Solo.
- **Ganti nama/pindah kandang** (logo & skuat di data ini mengikuti identitas terbaru): malut → **Java United F.C.** (pindah ke Semarang/Jatidiri, disahkan Kongres PSSI 2026); dewa → **Dewa United Banten F.C.**; pskc (PSKC Cimahi) → **Garudayaksa F.C.**; bekasi (FC Bekasi City) → **Adhyaksa F.C. Bekasi** (2026–27); adhyaksa → **Isenmulang Kalteng F.C.** (pindah Palangka Raya); persipal → **Donggala United F.C.** (kini Liga Nusantara).
- **2026–27 Championship (20 klub)**: Adhyaksa Bekasi, Barito Putera, De Red, Deltras, Kendal Tornado, Persela, Persiba Balikpapan, Persikad Depok, Persiku Kudus, Persipura, Persiraja, Persis Solo, PSBS Biak, PSGC Ciamis, PSIS Semarang, PSMS Medan, PSPS Pekanbaru, RANS Nusantara, Semen Padang, Sumsel United. Terdegradasi ke Liga Nusantara akhir 2025–26: Sriwijaya, Persipal/Donggala United, Persekat.
- Klub L2 di game yang kini di bawah Championship: gresik (Liga Nusantara), persekat (Liga Nusantara), persipal/Donggala (Liga Nusantara), sriwijaya (Liga Nusantara), persiwa/Persewar (Liga 4), kalteng (Liga 4), sulut (Liga 4, sempat mundur).
- ASEAN: id `shandong` di game memang berisi Port FC (Thailand) — logo/skuat mengikuti Port F.C. sesuai nama di data-clubs.js.

## File hasil

- `assets/logos/<id>.png` — 44 logo asli, PNG lebar ≤256px.
- `js/data-real.js` — `MG.REAL_SQUADS` (44 kunci; 3 kosong), `MG.CLUB_META_REAL` (wikiTitle, wikiUrl, logo, logoSource, logoFileUrl, logoLicense, logoFallback, squadSource, squadUpdated, squadCount), `MG.REAL_DATA_TAKEN = "2026-12-26"`.


## Tambahan koordinator: Bhayangkara Lampung

- Logo: https://en.wikipedia.org/wiki/File:Bhayangkara_FC_logo.svg — Non-free / fair use (logo klub).
- Skuat: https://en.wikipedia.org/wiki/Bhayangkara_Lampung_F.C.#Current_squad — 36 pemain, diambil 26 Des 2026, umur tidak diambil (age:null).
- Total akhir: 45 logo asli Wikipedia, 1.288 pemain asli, 42/45 klub berskuat asli.

## V2.2 — katalog dunia, badge prosedural, status data

- **Nama klub/liga asing** (`js/data-world.js`): snapshot semi-real musim
  2025/26 untuk divisi teratas Malaysia, Thailand, Vietnam, Singapura,
  Filipina, Jepang, Korea Selatan, Arab Saudi, Australia, Inggris, Spanyol,
  Italia, Jerman, Prancis, Belanda, Portugal, dan Belgia (271 entri klub
  asing; total katalog 18 negara / 20 liga / 331 klub termasuk Indonesia).
  Nama/kota/stadion/warna/tahun berdiri adalah fakta publik yang dirujuk dari
  pengetahuan umum/Wikipedia; komposisi liga dapat berubah dan belum
  diverifikasi satu per satu terhadap sumber resmi musim berjalan.
- **Logo asing & Liga Nusantara**: logo klub pada umumnya non-free, jadi
  TIDAK diunduh. Seluruh klub asing dan Liga Nusantara memakai badge perisai
  SVG prosedural buatan game (warna klub, inisial, tahun berdiri bila
  diketahui) dengan `logoType: 'procedural'`. Tidak ada scraping Google
  Images dan tidak ada scraping database proprietary FIFA/PSSI.
- **Logo Indonesia tier 1/2 + sebagian ASEAN**: file existing di
  `assets/logos/` dipertahankan apa adanya dengan catatan fair-use di atas;
  bila file gagal dimuat, UI jatuh ke badge prosedural.
- **Pemain liga asing**: generated oleh generator nama per negara
  (`MG.NAME_POOLS`), diberi label data generated — bukan pemain asli dan
  tidak diklaim sebagai database FIFA. Pemain asli hanya pada data existing
  yang memang bersumber untuk klubnya.
- **Status data per klub**: `real` (tier 1/2 Indonesia existing),
  `semi-real` (nama klub asing & Liga Nusantara, meta dikurasi/diturunkan),
  ditampilkan jujur di pemilih klub menggantikan label "Belum diverifikasi".

## V2.3 — logo asli, bendera, divisi kedua Eropa, pemain asli (28 Des 2026)

Diambil **28 Desember 2026** dari Wikipedia (EN, fallback ID untuk klub
Indonesia) lewat MediaWiki API. Tidak ada scraping Google Images, FIFA,
atau PSSI.

- **Logo klub asli: 485/488 klub katalog** dari field `image`/`logo` infobox
  halaman klub Wikipedia, thumbnail Wikimedia maks 128px, PNG terkuantisasi
  (`assets/logos/<id>.png`, total ±2,2 MB). Lisensi per file tercatat di
  manifest pengambilan: mayoritas **fair use / non-free** (390), public
  domain/PD (82), CC BY-SA 4.0 (6), CC0 (3), penggunaan wajar (3). Logo
  tetap merek dagang klub masing-masing; pemakaian di sini resolusi rendah
  untuk identifikasi dalam game non-komersial. **Takedown**: bila pemegang
  hak keberatan, file logo klub terkait akan dihapus dan diganti badge
  prosedural. Tiga klub tanpa logo di Wikipedia (Pasuruan United,
  Persikutim Patriot United, Putra Sang Fajar FC) memakai badge prosedural.
  Tim B/Jong memakai logo klub induknya bila tidak punya logo sendiri.
- **Bendera negara**: `assets/flags/*.png` (18 negara, total 6,7 KB) dari
  flagcdn (karya bendera domain publik); Inggris memakai bendera England
  (`gb-eng` disimpan sebagai `en.png`).
- **Divisi kedua Eropa**: komposisi 2025/26 dari halaman musim Wikipedia
  (Championship, Segunda, Serie B, 2. Bundesliga, Ligue 2, Eerste Divisie,
  Liga Portugal 2, Challenger Pro League; 157 klub). Stadion/kapasitas/
  tahun berdiri dari infobox klub yang sama (stadion 481/488, kapasitas
  480/488, berdiri 485/488). Kekuatan & skala finansial kalibrasi game.
- **Pemain asli: 482/488 klub** (441 klub ter-fetch V2.3 + 41 existing),
  12.382 pemain, dari template `Fs player`/`football squad player` bagian
  *Current squad*/*First-team squad* halaman klub, dedupe global (221
  duplikat pinjaman/registrasi ganda dibuang, pemain tinggal di klub
  tier tertinggi). Umur dari `birth_date` halaman pemain (diketahui 70,6%;
  Eropa tier-1+2 79,4%, Indonesia ter-fetch 10,4% karena kebanyakan pemain
  Liga Nusantara tidak punya artikel — `age: null`, tidak dikarang).
  Enam klub tanpa skuad Wikipedia (Kalteng Putra, Pasuruan United, PS Ngada,
  Perak FC, Quang Nam FC, duplikat Sriwijaya tier-3) memakai pemain
  generated berlabel generated. **Rating/atribut pemain adalah model game**
  (kekuatan klub + posisi + umur), bukan data resmi. Teks Wikipedia
  CC BY-SA 4.0 — atribusi: "Data klub, logo, dan skuad dari Wikipedia
  (en.wikipedia.org / id.wikipedia.org), diambil 28 Desember 2026".

## V2.4/V2.4.1 — Liga 4 Indonesia (28 Des 2026)

- **Komposisi (V2.4.1)**: seluruh pool fase nasional Liga 4 2024-25
  (Wikipedia, 66 peserta ter-parse; 59 klub setelah mengeluarkan 7 klub
  yang sudah di Liga Nusantara: Pekanbaru, Batavia, Persitara, Pesik
  Kuningan, Persika Karanganyar, Persinga Ngawi, Perseden Denpasar).
  Empat grup regional: A Sumatra & Banten 16, B Jawa 17 (termasuk PS
  Mojokerto Putra), C Kalimantan & Sulawesi 14, D Bali/Nusa Tenggara,
  Papua & Maluku 12 (Siwalima mewakili Maluku). Klub tanpa logo/skuad
  asli tetap dimasukkan dengan dummy berlabel atas keputusan user.
  Berlabel `semi-real`, bukan daftar resmi peserta musim berjalan.
- **Logo asli: 51/59 klub** dari Wikipedia (39 infobox en/id + 12 berkas
  logo id-Wikipedia ditambah V2.7: KMP Bumara, Harin, Persic Cilegon,
  Mitra Surabaya, Persipu, Cimahi United, Perslutim, Sylva Kalteng,
  Kartanegara, Putra Plaosan Martapura, Perseftim, Siwalima), maks
  128px, model lisensi sama seperti V2.3 (umumnya non-free/fair-use
  milik klub, takedown -> badge prosedural). 8 klub tanpa berkas logo
  di Wikipedia/Wikimedia memakai badge prosedural/dummy berlabel.
- **Pemain asli: 17/59 klub, 417 pemain** dari template skuad Wikipedia
  (V2.7 menambah Persebi Boyolali 25, PS Mojokerto Putra 17, Mangiwang
  24, PS Kwarta Deli Serdang 14 dengan fill generated untuk kekurangan
  posisi; ambang skuad asli kini >=12 pemain). Umur diketahui hanya
  8/417. Skuad PS Palembang berasal dari seksi "Players (2021)" —
  snapshot lama. Kandidat Celebest (2021, tanpa posisi) dan redirect
  PS Bangka/Mitra Surabaya ke klub lain sengaja tidak dipakai.
  42 klub lain generated berlabel generated. Rating/atribut tetap
  model game, bukan data resmi.

## V2.4.2 — Ekonomi, komersial, dan penyimpanan (28 Des 2026)

- Brand sponsor/apparel/stadion/akademi di slot komersial adalah nama
  fiktif buatan game (sebagian memakai katalog sponsor fiktif yang sudah
  ada); tidak ada afiliasi dengan perusahaan nyata.
- Nilai kontrak, gaji, hak siar, hadiah, dan harga tiket adalah kalibrasi
  game yang diskalakan dari `financeScale` liga, bukan data keuangan
  klub nyata.
- Save kini disimpan di IndexedDB perangkat; save lama dari
  localStorage dimigrasi otomatis. Tidak ada data yang dikirim ke server.

## V2.5.0 — Akademi U19/U23 dan latihan per atribut (28 Des 2026)

- Pemain intake akademi adalah pemain **generated** dengan nama lokal
  dari pool nama negara klub yang sudah ada di game; bukan data pemain
  asli dan tidak memakai sumber data eksternal baru.
- Pemain existing (asli maupun generated berlabel) yang dipetakan ke
  U19/U23 tetap memakai data asalnya; status akademi, statistik muda,
  mentoring, dan progres latihan adalah model game.
- Rating, potensial, gaji muda, dan hasil kompetisi muda adalah
  kalibrasi game yang diskalakan dari kekuatan klub, fasilitas, staf,
  dan `financeScale` liga, bukan data akademi klub nyata.

## V2.5.1 — Transfer lanjutan: agen, loyalitas, klausul (28 Des 2026)

- Nama agen pemain adalah nama **fiktif** yang disemai deterministik
  dari ID/nama pemain di dalam game; bukan agen nyata dan tidak ada
  afiliasi dengan perwakilan pemain mana pun.
- Gaya agen (kooperatif/keras/serakah), loyalitas, ketidakbahagiaan,
  permintaan dijual, harga minta, anggaran transfer AI, dan klausul
  sell-on/buy-back/cicilan/bonus adalah model game. Nilai fee, gaji,
  dan fee agen adalah kalibrasi game, bukan data transfer nyata.
- Tidak ada sumber data eksternal baru pada fase ini.

## V2.5.2 — Liga Amerika Selatan (28 Des 2026)

- Sumber: **en.wikipedia.org saja** (API), diambil 2026-12-28. Daftar
  klub dari halaman musim 2026 tiap liga (Campeonato Brasileiro
  Série A/B, AFA Liga Profesional de Fútbol, Primera Nacional,
  Primera División Uruguay, Liga de Primera Chile, Categoría
  Primera A Kolombia). Logo dari field image/logo infobox artikel
  klub (fair-use seperti fase sebelumnya, maks 128px), bendera dari
  Wikimedia (Flag of Brazil/Argentina/Uruguay/Chile/Colombia.svg).
- Skuat dari template `{{Fs player}}` bagian skuad utama artikel klub
  (termasuk transklusi template skuad; Out on loan/Youth/Reserves
  dikecualikan), umur dari `birth_date` artikel pemain per
  2026-12-28. Cakupan: 157/158 logo asli, 156/158 skuad asli,
  4.381 pemain. Defensor Sporting tidak punya gambar infobox di
  en.wiki (badge prosedural berlabel); Chaco For Ever dan O'Higgins
  skuadnya tidak terparse (pemain generated berlabel). Sebagian umur/
  nomor kosong bila artikel Wikipedia tidak mencantumkannya.
- Kekuatan klub, `financeScale`, rating/potensial pemain (termasuk
  bonus potensial muda Amerika Selatan), gaji, dan nilai pasar adalah
  kalibrasi game, bukan data nyata. Urutan kekuatan Argentina/
  Uruguay/Chile/Kolombia dikurasi dari statur klub karena tabel zona
  tidak mencerminkan kekuatan.
- Aset fase ini dikemas di `v252-assets.zip` dan diekstrak workflow
  saat validate/deploy, sama seperti pola v23/v24.

## V2.5.3 — Timnas Indonesia (28 Des 2026)

- Tidak ada sumber data eksternal baru. Pool pemanggilan Garuda
  diambil dari pemain berkewarganegaraan Indonesia yang sudah ada di
  database game (skuad asli Wikipedia berlabel apa adanya, pemain
  generated berlabel generated, termasuk pemain Indonesia di klub
  luar negeri yang terinstansiasi). Tidak ada nama diaspora/
  naturalisasi yang dikarang di luar data tersebut.
- Kekuatan/ranking awal timnas Asia, poin ala FIFA, target dan
  kepercayaan federasi, format siklus turnamen yang disederhanakan,
  dan skuad lawan (nama kombinasi acak berlabel generated, bukan
  pemain asli) adalah model/kalibrasi game, bukan data resmi
  FIFA/AFC/AFF/PSSI.

## V2.5.4 — Media & lingkungan (28 Des 2026)

- Tidak ada sumber data eksternal baru. Cuaca per laga adalah model
  game deterministik berbasis iklim kota/negara tuan rumah dan fase
  musim (bukan data cuaca resmi), jarak perjalanan adalah model
  antar kota/pulau/negara (bukan data geografis resmi), kondisi
  lapangan diturunkan dari fasilitas/statur klub dan keausan jadwal,
  dan pertanyaan/jawaban konferensi pers adalah template fiktif.
  Semua besaran efek adalah kalibrasi game dan ditampilkan ke pemain.

## V2.5.5 — Polish penutup 2.5 (28 Des 2026)

- Tidak ada sumber data eksternal baru dan tidak ada file audio
  eksternal: bunyi gol/peluit/klik dibuat prosedural dengan WebAudio
  (osilator) di perangkat pemain, getaran memakai navigator.vibrate.
  Drag-and-drop/tap-to-swap pitch hanya mengubah susunan pemain yang
  sudah ada di save pemain.

## V2.6.0 — Copa Libertadores & Sudamericana (28 Des 2026)

- Tidak ada sumber data eksternal baru: peserta adalah klub Amerika
  Selatan yang sudah ada di database (logo/skuad Wikipedia V2.5.2).
  Format turnamen adalah adaptasi game: jatah per negara disesuaikan
  ke 5 negara playable (Brasil, Argentina, Uruguay, Chile, Kolombia),
  bukan jatah CONMEBOL asli untuk 10 negara; hadiah uang, undian, dan
  kalender tengah pekan adalah kalibrasi game, bukan data resmi
  CONMEBOL. Nama turnamen dipakai sebagai label kompetisi.

## V2.6.2 — Piala Dunia & Apertura/Clausura (28 Des 2026)

- Timnas dunia Piala Dunia (UEFA/CONMEBOL/CAF/CONCACAF/OFC) adalah
  kalibrasi kekuatan/ranking game dengan skuad pemain generated
  berlabel; tidak ada nama pemain timnas asli yang dikarang dan tidak
  ada data resmi FIFA yang disalin. Format 32 tim dan jatah
  konfederasi adalah adaptasi game, bukan format resmi Piala Dunia
  2026 (48 tim).
- Format Apertura/Clausura Argentina/Uruguay/Kolombia adalah adaptasi
  paruh musim game; data klub/logo/skuad tetap dari sumber V2.5.2 di
  atas, tidak ada aset atau data eksternal baru di fase ini.

## V2.9.3 — MLS Amerika Serikat (29 Des 2026)

- 30 klub Major League Soccer: nama klub/kota/stadion/kapasitas/warna/
  tahun berdiri adalah fakta publik. Logo klub asli TIDAK dipakai —
  badge prosedural berlabel (`logoFile: false`).
- 110 pemain asli MLS (bintang & inti tiap klub, Inter Miami skuad inti
  16) di `data/players/us-mls.js` dari pengetahuan publik skuad
  2025-26; sisa skuad generated dan dilabeli `semi-real` di UI.
  Rating/potensi/nilai semua pemain adalah model game, bukan data resmi.
- Bendera Amerika Serikat digambar prosedural (`v293-assets.zip`).
- Rating megabintang dunia (Mbappe, Haaland, Messi, Ronaldo, dll)
  adalah kalibrasi game deterministik, bukan rating resmi.

## V3.2.2 — Avatar pelatih Open Peeps (30 Des 2026)

- Avatar pelatih memakai aset ilustrasi **Open Peeps** karya
  **Pablo Stanley** (https://www.openpeeps.com/), lisensi
  **CC0 1.0** (https://creativecommons.org/publicdomain/zero/1.0/),
  remix melalui **DiceBear** style `@dicebear/open-peeps` 9.4.3 dan
  `@dicebear/core` 9.4.3 (kode MIT, Florian Körner,
  https://www.dicebear.com/). Keduanya di-vendored lokal sebagai
  `js/avatar-openpeeps.js`; tidak ada CDN dan tidak ada gambar stok
  berwatermark yang disalin. Preset/customise game dipetakan ke
  komponen Open Peeps (rambut/hijab/topi, wajah, kulit, warna pakaian,
  kacamata).

## V3.2.2 — Foto aset (Wikimedia Commons, 30 Des 2026)

Foto realistis katalog aset di `assets/aset/` (640x360, terkompres),
dari Wikimedia Commons: motor "Motorcycle-1698615" oleh paulbr75
(CC0); mobil "2022 Toyota Avanza (PH)" oleh Ethan Llamas (CC BY-SA 4.0);
sawah "Rice Terrace in Ubud" oleh Rarioj (public domain); kost
"Campbell Apartment Building 01" oleh Patricia Duncan (public domain);
ruko "Shophouse, Smith Street, Singapore, 2025 (01)" oleh Bahnfrend
(CC BY-SA 4.0); akademi "Youth training at a football field 01" oleh
Alameen khalid200 (CC BY-SA 4.0); klub "Aerial view of Westmoor High
School and football stadium in Daly City" (CC0). Lisensi CC BY-SA
berlaku untuk foto tersebut; crop/resize/kompresi untuk PWA.
