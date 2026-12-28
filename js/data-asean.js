// data-asean.js — data nyata ASEAN (luar Indonesia) + jenjang bawah Indonesia.
// Diambil 26 Desember 2026 dari Wikipedia EN (logo sebagian Liga 4 dari Wikipedia ID)
// lewat MediaWiki API. Peserta = musim 2025-26: Malaysia Super League (13, termasuk
// DPMM Brunei), Thai League 1 (16), V.League 1 (14), Singapore Premier League (8),
// Philippines Football League (11), Liga Nusantara (24, termasuk Persewar & Persikabo
// yang mundur/terdegradasi), Liga 4 = 32 juara provinsi yang lolos fase nasional
// 2025-26 (dari 64 tim fase nasional; struktur provinsi/grup disederhanakan jadi
// satu daftar 32 klub).
// Skuat ASEAN = bagian Current/First-team squad halaman klub pada revisi terakhir
// sebelum 1 Juni 2026 (akhir musim 2025-26), kecuali klub yang skuat revisi itu
// <15 pemain memakai skuat terkini (Tuloy). Philippine Army tidak punya daftar
// skuat di Wikipedia -> players:[] (tidak dikarang). Beberapa skuat Wikipedia
// usang (Sabah Jan 2025, Kaya & Manila Digger Feb 2025) dipakai apa adanya.
// Skuat Liga 3 = skuat terkini halaman klub (diambil 26 Des 2026, semua >=27);
// Liga 4 hanya 6 klub berskuat >=15 yang tidak usang (757 Kepri Jaya, ASIOP,
// Persibangga, Persipani, Persiker, Golden), sisanya players:[].
// age dihitung per 26 Desember 2026 dari tanggal lahir halaman pemain Wikipedia;
// age:null bila tidak ditemukan. nat = kode FIFA dari template skuat Wikipedia.
// Logo: infobox halaman klub Wikipedia -> assets/logos/<negara>-<id>.png (PNG
// maks 256px). Hampir semua logo non-free/fair use milik klub masing-masing
// (risiko merek bila game dirilis publik/komersial). Albirex Niigata (S) memakai
// logo terkini FC Jurong (nama baru 2026) karena file logo lama sudah dihapus.
// colors dari kit infobox Wikipedia; bila tidak ada, warna dominan logo; bila
// logo juga tidak ada, abu netral. rep = kalibrasi manual reputasi (JDT/Buriram
// 80, ASEAN lain 58-74, Liga 3 48-60, Liga 4 40-52).
// Regulasi (Wikipedia musim 2025-26 + alokasi slot AFC 2026-27):
// - foreignSlot: Malaysia 9 = 6 asing di lapangan + 3 cadangan (kuota registrasi
//   sebenarnya 15); Thailand 7 asing + ASEAN tak terbatas (laga: 5+2 ASEAN);
//   Vietnam 4 terdaftar (maks 3 di lapangan; klub kontinental boleh 7);
//   Singapura 7 = maks asing di lapangan sejak 2025-26 (skuad gabungan SPL+SPL2
//   36-50, min 25 lokal); Filipina 99 = tidak ditemukan batas asing formal.
// - continental = total slot 2026-27 termasuk play-off/preliminary: Thailand
//   ACL Elite 3 + ACL Two 1 + ASEAN 2; Malaysia 1/1/2; Vietnam ACL Elite 1
//   (preliminary) + ACL Two 1 + ASEAN 2; Singapura ACL Two 2 (1 grup + 1
//   play-off) + ASEAN 2; Filipina ACL Two 1 (play-off) + ASEAN 1 (play-off;
//   slot AFC Challenge League tidak ada di skema ini).
// - transferWindows Singapura terverifikasi FIFA calendar 2025-26; liga lain
//   pendekatan kalender musim (Jun-Agu & Jan), squadLimit sebagian pendekatan.
// - rate = kurs pendekatan IDR per 1 unit mata uang (VND <1).
// Atribusi teks: data dari Wikipedia (CC BY-SA 4.0), diambil 26 Desember 2026.
window.MG_ASEAN = {
 "countries": [
  {
   "id": "mys",
   "name": "Malaysia",
   "currency": "MYR",
   "rate": 3800,
   "league": {
    "id": "mys1",
    "name": "Malaysia Super League",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 9,
    "u21Rule": "",
    "transferWindows": [
     [
      6,
      1,
      8,
      31
     ],
     [
      1,
      1,
      1,
      31
     ]
    ],
    "squadLimit": 30,
    "promo": 0,
    "releg": 2,
    "continental": {
     "aclElite": 1,
     "aclTwo": 1,
     "asean": 2
    }
   },
   "clubs": [
    {
     "id": "dpmm",
     "name": "DPMM",
     "short": "DPMM",
     "city": "Bandar Seri Begawan",
     "stadium": "Hassanal Bolkiah National Stadium",
     "cap": 28000,
     "logo": "assets/logos/mys-dpmm.png",
     "rep": 62,
     "colors": [
      "#4E4935",
      "#C6B585"
     ],
     "players": [
      {
       "n": "Syafiq Safiuddin",
       "pos": "DF",
       "age": 24,
       "nat": "",
       "num": 2
      },
      {
       "n": "Tommy Mawat Bada",
       "pos": "DF",
       "age": 31,
       "nat": "",
       "num": 3
      },
      {
       "n": "Hanif Farhan Azman",
       "pos": "MF",
       "age": 26,
       "nat": "",
       "num": 4
      },
      {
       "n": "Amani Aguinaldo",
       "pos": "DF",
       "age": 31,
       "nat": "",
       "num": 5
      },
      {
       "n": "Azwan Ali Rahman",
       "pos": "MF",
       "age": 34,
       "nat": "",
       "num": 7
      },
      {
       "n": "Faturrahman Embran",
       "pos": "MF",
       "age": 27,
       "nat": "",
       "num": 8
      },
      {
       "n": "Miguel Oliveira",
       "pos": "FW",
       "age": 31,
       "nat": "",
       "num": 10
      },
      {
       "n": "Haimie Abdullah Nyaring",
       "pos": "GK",
       "age": 28,
       "nat": "",
       "num": 12
      },
      {
       "n": "Hanif Hamir",
       "pos": "DF",
       "age": 29,
       "nat": "",
       "num": 13
      },
      {
       "n": "Martin Haddy Khallidden",
       "pos": "DF",
       "age": 28,
       "nat": "",
       "num": 14
      },
      {
       "n": "Hariz Danial Khallidden",
       "pos": "FW",
       "age": 30,
       "nat": "",
       "num": 15
      },
      {
       "n": "Abdul Hariz Herman",
       "pos": "MF",
       "age": 26,
       "nat": "",
       "num": 16
      },
      {
       "n": "Hakeme Yazid Said",
       "pos": "FW",
       "age": 23,
       "nat": "",
       "num": 17
      },
      {
       "n": "Nur Ikhwan Othman",
       "pos": "DF",
       "age": 33,
       "nat": "",
       "num": 19
      },
      {
       "n": "Prosper Boakye Owusu",
       "pos": "MF",
       "age": 24,
       "nat": "",
       "num": 20
      },
      {
       "n": "Nazry Aiman Azaman",
       "pos": "DF",
       "age": 22,
       "nat": "",
       "num": 21
      },
      {
       "n": "Nazirrudin Ismail",
       "pos": "FW",
       "age": 27,
       "nat": "",
       "num": 22
      },
      {
       "n": "Yura Indera Putera",
       "pos": "DF",
       "age": 30,
       "nat": "",
       "num": 23
      },
      {
       "n": "Ishyra Asmin Jabidi",
       "pos": "GK",
       "age": 28,
       "nat": "",
       "num": 25
      },
      {
       "n": "Jordan Murray",
       "pos": "FW",
       "age": 31,
       "nat": "",
       "num": 27
      }
     ]
    },
    {
     "id": "immigration",
     "name": "Immigration",
     "short": "IMM",
     "city": "Kangar",
     "stadium": "Tuanku Syed Putra Stadium",
     "cap": 20000,
     "logo": "assets/logos/mys-immigration.png",
     "rep": 59,
     "colors": [
      "#228B22",
      "#FFFF00"
     ],
     "players": [
      {
       "n": "Zarif Irfan Hashimuddin",
       "pos": "GK",
       "age": 31,
       "nat": "MAS",
       "num": 1
      },
      {
       "n": "Vinicius Milani",
       "pos": "DF",
       "age": 25,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Amirali Chegini",
       "pos": "DF",
       "age": null,
       "nat": "IRN",
       "num": 4
      },
      {
       "n": "Pedro Santos",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Azfar Fikri",
       "pos": "MF",
       "age": 26,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Elvis Kamsoba",
       "pos": "FW",
       "age": 30,
       "nat": "BDI",
       "num": 7
      },
      {
       "n": "Nik Sharif Haseefy",
       "pos": "MF",
       "age": 29,
       "nat": "MAS",
       "num": 8
      },
      {
       "n": "João Pedro",
       "pos": "FW",
       "age": 26,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Eduardo Sosa",
       "pos": "MF",
       "age": 30,
       "nat": "VEN",
       "num": 10
      },
      {
       "n": "Al-Hafiz Harun",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 11
      },
      {
       "n": "Aiman Yusni",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 12
      },
      {
       "n": "Loqman Hakim",
       "pos": "DF",
       "age": 28,
       "nat": "MAS",
       "num": 13
      },
      {
       "n": "Rizal Ghazali",
       "pos": "DF",
       "age": 34,
       "nat": "MAS",
       "num": 15
      },
      {
       "n": "Thiha Zaw",
       "pos": "FW",
       "age": 32,
       "nat": "MYA",
       "num": 17
      },
      {
       "n": "Abdul Halim Saari",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 18
      },
      {
       "n": "Mior Dani",
       "pos": "MF",
       "age": 27,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Fadzrul Danel",
       "pos": "MF",
       "age": 28,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Fayadh Zulkifli",
       "pos": "MF",
       "age": 28,
       "nat": "MAS",
       "num": 21
      },
      {
       "n": "Hanafie Tokyo",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 22
      },
      {
       "n": "Zulfahmi Arifin",
       "pos": "MF",
       "age": 35,
       "nat": "SIN",
       "num": 23
      },
      {
       "n": "Rafael Holstein",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 25
      },
      {
       "n": "Syahmi Shamsudin",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 27
      },
      {
       "n": "Heshamudin Ahmad",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 30
      },
      {
       "n": "Nik Akif",
       "pos": "MF",
       "age": 27,
       "nat": "MAS",
       "num": 33
      },
      {
       "n": "Shaiful Wazizi Mohammad",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 35
      },
      {
       "n": "Azmeer Aris",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 37
      },
      {
       "n": "Farhan Abdul Majid",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 43
      },
      {
       "n": "Farid Nezal",
       "pos": "DF",
       "age": 29,
       "nat": "MAS",
       "num": 47
      },
      {
       "n": "Keron Ornchaiyaphum",
       "pos": "DF",
       "age": 27,
       "nat": "THA",
       "num": 77
      },
      {
       "n": "Wilmar Jordán Gil",
       "pos": "FW",
       "age": 36,
       "nat": "COL",
       "num": 90
      }
     ]
    },
    {
     "id": "jdt",
     "name": "Johor Darul Ta'zim",
     "short": "JDT",
     "city": "Iskandar Puteri",
     "stadium": "Sultan Ibrahim Stadium",
     "cap": 40000,
     "logo": "assets/logos/mys-jdt.png",
     "rep": 80,
     "colors": [
      "#293090",
      "#A7A1C8"
     ],
     "players": [
      {
       "n": "Christian Abad",
       "pos": "GK",
       "age": 20,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Matthew Davies",
       "pos": "DF",
       "age": 31,
       "nat": "MAS",
       "num": 2
      },
      {
       "n": "Shahrul Saad",
       "pos": "DF",
       "age": 33,
       "nat": "MAS",
       "num": 3
      },
      {
       "n": "Afiq Fazail",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 4
      },
      {
       "n": "Antonio Glauder",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Hong Wan",
       "pos": "MF",
       "age": 26,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Enzo Lombardo",
       "pos": "MF",
       "age": 29,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Hector Hevel",
       "pos": "MF",
       "age": 30,
       "nat": "NED",
       "num": 8
      },
      {
       "n": "Bérgson",
       "pos": "FW",
       "age": 35,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Jairo",
       "pos": "FW",
       "age": 34,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Stuart Wilkin",
       "pos": "MF",
       "age": 28,
       "nat": "MAS",
       "num": 12
      },
      {
       "n": "Park Jun-heong",
       "pos": "DF",
       "age": 33,
       "nat": "KOR",
       "num": 13
      },
      {
       "n": "Shane Lowry",
       "pos": "DF",
       "age": 37,
       "nat": "AUS",
       "num": 14
      },
      {
       "n": "Feroz Baharudin",
       "pos": "DF",
       "age": 26,
       "nat": "MAS",
       "num": 15
      },
      {
       "n": "Syihan Hazmi",
       "pos": "GK",
       "age": 30,
       "nat": "MAS",
       "num": 16
      },
      {
       "n": "Jon Irazábal",
       "pos": "DF",
       "age": 30,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Nené",
       "pos": "MF",
       "age": 31,
       "nat": "POR",
       "num": 18
      },
      {
       "n": "Romel Morales",
       "pos": "FW",
       "age": 29,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Teto Martín",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Nazmi Faiz",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 21
      },
      {
       "n": "La'Vere Corbin-Ong",
       "pos": "DF",
       "age": 35,
       "nat": "MAS",
       "num": 22
      },
      {
       "n": "Eddy Israfilov",
       "pos": "DF",
       "age": 34,
       "nat": "AZE",
       "num": 23
      },
      {
       "n": "Óscar Arribas",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "João Figueiredo",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 25
      },
      {
       "n": "Mohamadou Sumareh",
       "pos": "FW",
       "age": 32,
       "nat": "MAS",
       "num": 26
      },
      {
       "n": "Ibrahim Manusi",
       "pos": "DF",
       "age": 25,
       "nat": "MAS",
       "num": 27
      },
      {
       "n": "Nacho Méndez",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 28
      },
      {
       "n": "Ajdin Mujagić",
       "pos": "FW",
       "age": 28,
       "nat": "BIH",
       "num": 29
      },
      {
       "n": "Natxo Insa",
       "pos": "MF",
       "age": 40,
       "nat": "MAS",
       "num": 30
      },
      {
       "n": "Jonathan Silva",
       "pos": "DF",
       "age": 32,
       "nat": "ARG",
       "num": 33
      },
      {
       "n": "Raúl Parra",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 36
      },
      {
       "n": "Heberty",
       "pos": "FW",
       "age": 38,
       "nat": "BRA",
       "num": 37
      },
      {
       "n": "Syamer Kutty",
       "pos": "MF",
       "age": 29,
       "nat": "MAS",
       "num": 41
      },
      {
       "n": "Arif Aiman",
       "pos": "MF",
       "age": 24,
       "nat": "MAS",
       "num": 42
      },
      {
       "n": "Miquel Cuesta",
       "pos": "DF",
       "age": null,
       "nat": "ESP",
       "num": 44
      },
      {
       "n": "Ager Aketxe",
       "pos": "MF",
       "age": 32,
       "nat": "ESP",
       "num": 47
      },
      {
       "n": "Junior Eldstål",
       "pos": "DF",
       "age": 35,
       "nat": "MAS",
       "num": 50
      },
      {
       "n": "Andoni Zubiaurre",
       "pos": "GK",
       "age": 30,
       "nat": "ESP",
       "num": 58
      },
      {
       "n": "Franco Casquete",
       "pos": "FW",
       "age": null,
       "nat": "COL",
       "num": 67
      },
      {
       "n": "Celso Bermejo",
       "pos": "FW",
       "age": null,
       "nat": "ESP",
       "num": 77
      },
      {
       "n": "Manuel Hidalgo",
       "pos": "MF",
       "age": 27,
       "nat": "ARG",
       "num": 88
      },
      {
       "n": "Syahmi Safari",
       "pos": "DF",
       "age": 28,
       "nat": "MAS",
       "num": 91
      },
      {
       "n": "Marcos Guilherme",
       "pos": "FW",
       "age": 31,
       "nat": "BRA",
       "num": 95
      },
      {
       "n": "Yago",
       "pos": "FW",
       "age": 29,
       "nat": "BRA",
       "num": 97
      }
     ]
    },
    {
     "id": "kelantantrw",
     "name": "Kelantan The Real Warriors",
     "short": "KTRW",
     "city": "Kota Bharu",
     "stadium": "Sultan Muhammad IV Stadium",
     "cap": 30000,
     "logo": "assets/logos/mys-kelantantrw.png",
     "rep": 60,
     "colors": [
      "#7A2224",
      "#8E663E"
     ],
     "players": [
      {
       "n": "Sebastian Avanzini",
       "pos": "MF",
       "age": 31,
       "nat": "ITA",
       "num": 4
      },
      {
       "n": "Alexandre Yeoulé",
       "pos": "DF",
       "age": null,
       "nat": "CIV",
       "num": 5
      },
      {
       "n": "Prince Aggreh",
       "pos": "FW",
       "age": 30,
       "nat": "NGA",
       "num": 7
      },
      {
       "n": "Albert Kang",
       "pos": "MF",
       "age": 25,
       "nat": "CAN",
       "num": 8
      },
      {
       "n": "Habib Haroon",
       "pos": "MF",
       "age": 26,
       "nat": "BHR",
       "num": 10
      },
      {
       "n": "Wan Amirul Afiq",
       "pos": "DF",
       "age": 34,
       "nat": "MAS",
       "num": 11
      },
      {
       "n": "Ifedayo Olusegun",
       "pos": "FW",
       "age": 35,
       "nat": "NGA",
       "num": 12
      },
      {
       "n": "Damyan Damyanov",
       "pos": "GK",
       "age": 26,
       "nat": "BUL",
       "num": 13
      },
      {
       "n": "Azam Azih",
       "pos": "MF",
       "age": 31,
       "nat": "MAS",
       "num": 14
      },
      {
       "n": "Nik Umar",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 15
      },
      {
       "n": "Syafik Ismail",
       "pos": "MF",
       "age": 26,
       "nat": "MAS",
       "num": 17
      },
      {
       "n": "Azfar Arif",
       "pos": "GK",
       "age": 27,
       "nat": "MAS",
       "num": 18
      },
      {
       "n": "Syaahir Saiful",
       "pos": "MF",
       "age": 23,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Danial Haqim",
       "pos": "MF",
       "age": 28,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Khairul Izuan",
       "pos": "MF",
       "age": 35,
       "nat": "MAS",
       "num": 21
      },
      {
       "n": "Azwan Aripin",
       "pos": "DF",
       "age": 30,
       "nat": "MAS",
       "num": 23
      },
      {
       "n": "Abdul Sesay",
       "pos": "FW",
       "age": 22,
       "nat": "SLE",
       "num": 24
      },
      {
       "n": "Syahir Rashid",
       "pos": "MF",
       "age": 25,
       "nat": "MAS",
       "num": 25
      },
      {
       "n": "T. Saravanan",
       "pos": "FW",
       "age": 25,
       "nat": "MAS",
       "num": 26
      },
      {
       "n": "Saifu Izamander",
       "pos": "MF",
       "age": null,
       "nat": "SWE",
       "num": 27
      },
      {
       "n": "Farris Izdiham",
       "pos": "MF",
       "age": 25,
       "nat": "MAS",
       "num": 29
      },
      {
       "n": "Hein Htet Aung",
       "pos": "MF",
       "age": 25,
       "nat": "MYA",
       "num": 30
      },
      {
       "n": "Fikri Che Soh",
       "pos": "GK",
       "age": 28,
       "nat": "MAS",
       "num": 33
      },
      {
       "n": "Noel Mbo",
       "pos": "FW",
       "age": 27,
       "nat": "ENG",
       "num": 36
      },
      {
       "n": "Faris Shah",
       "pos": "DF",
       "age": 31,
       "nat": "MAS",
       "num": 45
      },
      {
       "n": "Rakesh Munusamy",
       "pos": "DF",
       "age": 25,
       "nat": "MAS",
       "num": 50
      },
      {
       "n": "Yohanes Kandaimu",
       "pos": "DF",
       "age": 31,
       "nat": "IDN",
       "num": 55
      },
      {
       "n": "Yusuf Sesay",
       "pos": "DF",
       "age": 24,
       "nat": "SLE",
       "num": 66
      },
      {
       "n": "Sean Selvaraj",
       "pos": "FW",
       "age": 30,
       "nat": "MAS",
       "num": 70
      },
      {
       "n": "Asraff Aliffuddin",
       "pos": "MF",
       "age": 27,
       "nat": "MAS",
       "num": 88
      }
     ]
    },
    {
     "id": "klcity",
     "name": "Kuala Lumpur City",
     "short": "KLC",
     "city": "Cheras",
     "stadium": "Kuala Lumpur Stadium",
     "cap": 18000,
     "logo": "assets/logos/mys-klcity.png",
     "rep": 66,
     "colors": [
      "#FFFFFF",
      "#111827"
     ],
     "players": [
      {
       "n": "Quincy Kammeraad",
       "pos": "GK",
       "age": 25,
       "nat": "PHI",
       "num": 1
      },
      {
       "n": "Adam Nor Azlin",
       "pos": "DF",
       "age": 30,
       "nat": "MAS",
       "num": 3
      },
      {
       "n": "Kamal Azizi",
       "pos": "DF",
       "age": 33,
       "nat": "MAS",
       "num": 4
      },
      {
       "n": "Madger Gomes",
       "pos": "MF",
       "age": 29,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Ryan Lambert",
       "pos": "MF",
       "age": 28,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Enzo Cora",
       "pos": "MF",
       "age": null,
       "nat": "ARG",
       "num": 7
      },
      {
       "n": "Zhafri Yahya",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 8
      },
      {
       "n": "Giancarlo Gallifuoco",
       "pos": "DF",
       "age": 32,
       "nat": "AUS",
       "num": 9
      },
      {
       "n": "Kpah Sherman",
       "pos": "FW",
       "age": 34,
       "nat": "LBR",
       "num": 10
      },
      {
       "n": "Safawi Rasid",
       "pos": "FW",
       "age": 29,
       "nat": "MAS",
       "num": 11
      },
      {
       "n": "Declan Lambert",
       "pos": "DF",
       "age": 28,
       "nat": "MAS",
       "num": 12
      },
      {
       "n": "Syamer Kutty Abba",
       "pos": "MF",
       "age": 29,
       "nat": "MAS",
       "num": 14
      },
      {
       "n": "Fazrul Amir",
       "pos": "FW",
       "age": 26,
       "nat": "MAS",
       "num": 17
      },
      {
       "n": "Azrif Nasrulhaq",
       "pos": "DF",
       "age": 35,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Kenny Pallraj",
       "pos": "MF",
       "age": 33,
       "nat": "MAS",
       "num": 21
      },
      {
       "n": "Hafizul Hakim",
       "pos": "GK",
       "age": 33,
       "nat": "MAS",
       "num": 22
      },
      {
       "n": "Syazwan Andik",
       "pos": "DF",
       "age": 30,
       "nat": "MAS",
       "num": 23
      },
      {
       "n": "Gorka Larrucea",
       "pos": "MF",
       "age": 33,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Paulo Josué",
       "pos": "FW",
       "age": 37,
       "nat": "MAS",
       "num": 28
      },
      {
       "n": "Asyraaf Omar",
       "pos": "GK",
       "age": 32,
       "nat": "MAS",
       "num": 30
      },
      {
       "n": "Amirul Aiman",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 34
      },
      {
       "n": "Haqimi Azim",
       "pos": "FW",
       "age": 23,
       "nat": "MAS",
       "num": 37
      },
      {
       "n": "Nicolao Dumitru",
       "pos": "MF",
       "age": 35,
       "nat": "ITA",
       "num": 48
      },
      {
       "n": "Sharvin Selvakumaran",
       "pos": "FW",
       "age": null,
       "nat": "MAS",
       "num": 62
      },
      {
       "n": "Víctor Ruiz",
       "pos": "FW",
       "age": 33,
       "nat": "ESP",
       "num": 77
      },
      {
       "n": "Dmytro Lytvyn",
       "pos": "DF",
       "age": 30,
       "nat": "UKR",
       "num": 96
      }
     ]
    },
    {
     "id": "kuchingcity",
     "name": "Kuching City",
     "short": "KUC",
     "city": "Kuching",
     "stadium": "Taha Ariffin Stadium",
     "cap": 26000,
     "logo": "assets/logos/mys-kuchingcity.png",
     "rep": 66,
     "colors": [
      "#317146",
      "#643F2D"
     ],
     "players": [
      {
       "n": "Syafie Mursalim",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 1
      },
      {
       "n": "Jimmy Raymond",
       "pos": "DF",
       "age": 30,
       "nat": "MAS",
       "num": 2
      },
      {
       "n": "Rodney Celvin",
       "pos": "DF",
       "age": 30,
       "nat": "MAS",
       "num": 3
      },
      {
       "n": "Scott Woods",
       "pos": "DF",
       "age": 26,
       "nat": "PHI",
       "num": 5
      },
      {
       "n": "Arif Fadzilah",
       "pos": "DF",
       "age": 30,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Ramadhan Saifullah",
       "pos": "FW",
       "age": 26,
       "nat": "MAS",
       "num": 7
      },
      {
       "n": "Hazwan Bakri",
       "pos": "FW",
       "age": 35,
       "nat": "MAS",
       "num": 8
      },
      {
       "n": "Petrus Shitembi",
       "pos": "MF",
       "age": 34,
       "nat": "NAM",
       "num": 10
      },
      {
       "n": "Jerome Mpacko Etame",
       "pos": "FW",
       "age": null,
       "nat": "CMR",
       "num": 11
      },
      {
       "n": "Amir Amri",
       "pos": "FW",
       "age": null,
       "nat": "MAS",
       "num": 14
      },
      {
       "n": "Danial Asri",
       "pos": "FW",
       "age": 26,
       "nat": "MAS",
       "num": 17
      },
      {
       "n": "Ronald Ngah",
       "pos": "FW",
       "age": 35,
       "nat": "CMR",
       "num": 18
      },
      {
       "n": "Gabriel Nistelrooy",
       "pos": "FW",
       "age": 26,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Haziq Nadzli",
       "pos": "GK",
       "age": 28,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Danial Amier",
       "pos": "MF",
       "age": 29,
       "nat": "MAS",
       "num": 21
      },
      {
       "n": "João Pedro",
       "pos": "MF",
       "age": 28,
       "nat": "TLS",
       "num": 22
      },
      {
       "n": "Ariff Farhan Isa",
       "pos": "DF",
       "age": 30,
       "nat": "MAS",
       "num": 23
      },
      {
       "n": "Moses Atede",
       "pos": "MF",
       "age": 29,
       "nat": "BHR",
       "num": 25
      },
      {
       "n": "Filemon Anyie",
       "pos": "DF",
       "age": 29,
       "nat": "MAS",
       "num": 27
      },
      {
       "n": "Zharmein Ashraf",
       "pos": "FW",
       "age": 24,
       "nat": "MAS",
       "num": 29
      },
      {
       "n": "Gabriel Palmero",
       "pos": "DF",
       "age": 24,
       "nat": "MAS",
       "num": 33
      },
      {
       "n": "James Okwuosa",
       "pos": "DF",
       "age": 36,
       "nat": "NGR",
       "num": 35
      },
      {
       "n": "Wan Azraie",
       "pos": "GK",
       "age": 40,
       "nat": "MAS",
       "num": 39
      },
      {
       "n": "Alif Hassan",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 44
      },
      {
       "n": "Diego Baggio",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 50
      },
      {
       "n": "Shahril Saa'ri",
       "pos": "GK",
       "age": 36,
       "nat": "MAS",
       "num": 55
      },
      {
       "n": "Yohanis Daniel",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 60
      },
      {
       "n": "Badrul Hisham",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 64
      },
      {
       "n": "Yuki Tanigawa",
       "pos": "DF",
       "age": 29,
       "nat": "MAS",
       "num": 77
      },
      {
       "n": "Wesley Azcang Milkias",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 80
      },
      {
       "n": "Zahrul Nizwan",
       "pos": "FW",
       "age": null,
       "nat": "MAS",
       "num": 88
      },
      {
       "n": "Ahmad Israiwah",
       "pos": "MF",
       "age": 32,
       "nat": "JOR",
       "num": 99
      },
      {
       "n": "Takumi Sasaki",
       "pos": "MF",
       "age": 28,
       "nat": "JPN",
       "num": null
      },
      {
       "n": "Mariano Peralta",
       "pos": "MF",
       "age": 28,
       "nat": "ARG",
       "num": null
      },
      {
       "n": "Park Jun-heong",
       "pos": "DF",
       "age": 33,
       "nat": "KOR",
       "num": null
      },
      {
       "n": "Ikhsan Fandi",
       "pos": "FW",
       "age": 27,
       "nat": "SIN",
       "num": null
      }
     ]
    },
    {
     "id": "melaka",
     "name": "Melaka",
     "short": "MEL",
     "city": "Krubong",
     "stadium": "Hang Jebat Stadium",
     "cap": 40000,
     "logo": "assets/logos/mys-melaka.png",
     "rep": 61,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Samuel Somerville",
       "pos": "GK",
       "age": 32,
       "nat": "MAS",
       "num": 1
      },
      {
       "n": "Che Rashid",
       "pos": "DF",
       "age": 32,
       "nat": "MAS",
       "num": 2
      },
      {
       "n": "Simen Lyngbø",
       "pos": "DF",
       "age": 28,
       "nat": "PHI",
       "num": 3
      },
      {
       "n": "Nasir Basharudin",
       "pos": "MF",
       "age": 36,
       "nat": "MAS",
       "num": 4
      },
      {
       "n": "Faiz Mazlan",
       "pos": "MF",
       "age": 29,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Aiman Danish",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 7
      },
      {
       "n": "Shahrel Fikri",
       "pos": "FW",
       "age": 32,
       "nat": "MAS",
       "num": 10
      },
      {
       "n": "Azim Rahim",
       "pos": "FW",
       "age": 29,
       "nat": "MAS",
       "num": 12
      },
      {
       "n": "Michael Onyekachi Ozor",
       "pos": "MF",
       "age": null,
       "nat": "NGR",
       "num": 16
      },
      {
       "n": "Irfan Zakaria",
       "pos": "DF",
       "age": 31,
       "nat": "MAS",
       "num": 17
      },
      {
       "n": "Aroon Kumar",
       "pos": "DF",
       "age": 32,
       "nat": "MAS",
       "num": 18
      },
      {
       "n": "G. Durrkeswaran",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Dino Kalesic",
       "pos": "MF",
       "age": null,
       "nat": "BIH",
       "num": 20
      },
      {
       "n": "Haziq Aiman",
       "pos": "GK",
       "age": 21,
       "nat": "MAS",
       "num": 23
      },
      {
       "n": "Argzim Redžović",
       "pos": "DF",
       "age": 34,
       "nat": "MNE",
       "num": 24
      },
      {
       "n": "Khairul Anwar Shahrudin",
       "pos": "DF",
       "age": 36,
       "nat": "MAS",
       "num": 25
      },
      {
       "n": "Umar Hakeem",
       "pos": "MF",
       "age": 24,
       "nat": "MAS",
       "num": 26
      },
      {
       "n": "Hafiz Mohd Johar",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 27
      },
      {
       "n": "Fahmi Faizal",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 28
      },
      {
       "n": "Afeeq Iqmal",
       "pos": "FW",
       "age": 27,
       "nat": "MAS",
       "num": 29
      },
      {
       "n": "Firdaus Irman",
       "pos": "GK",
       "age": 25,
       "nat": "MAS",
       "num": 31
      },
      {
       "n": "Noel Agbre",
       "pos": "DF",
       "age": null,
       "nat": "CIV",
       "num": 33
      },
      {
       "n": "Gu Dae-yeob",
       "pos": "DF",
       "age": 34,
       "nat": "KOR",
       "num": 37
      },
      {
       "n": "Zulkhairi Zulkeply",
       "pos": "DF",
       "age": 31,
       "nat": "MAS",
       "num": 42
      },
      {
       "n": "V. Ruventhiran",
       "pos": "MF",
       "age": 25,
       "nat": "MAS",
       "num": 68
      },
      {
       "n": "Nizaruddin Jazi",
       "pos": "MF",
       "age": 26,
       "nat": "MAS",
       "num": 80
      },
      {
       "n": "Do Dong-hyun",
       "pos": "MF",
       "age": 33,
       "nat": "KOR",
       "num": 88
      },
      {
       "n": "Mahalli Jasuli",
       "pos": "DF",
       "age": 37,
       "nat": "MAS",
       "num": 89
      },
      {
       "n": "Park Kwang-il",
       "pos": "MF",
       "age": 35,
       "nat": "KOR",
       "num": 91
      },
      {
       "n": "Ahmed Shamsaldin",
       "pos": "FW",
       "age": 33,
       "nat": "EGY",
       "num": 99
      }
     ]
    },
    {
     "id": "negerisembilan",
     "name": "Negeri Sembilan",
     "short": "NEG",
     "city": "Seremban",
     "stadium": "Tuanku Abdul Rahman Stadium",
     "cap": 25550,
     "logo": "assets/logos/mys-negerisembilan.png",
     "rep": 63,
     "colors": [
      "#FFF900",
      "#272220"
     ],
     "players": [
      {
       "n": "Syahmi Adib Haikal",
       "pos": "GK",
       "age": 23,
       "nat": "MAS",
       "num": 1
      },
      {
       "n": "Kei Oshiro",
       "pos": "DF",
       "age": 26,
       "nat": "JPN",
       "num": 2
      },
      {
       "n": "Azrin Afiq",
       "pos": "DF",
       "age": 24,
       "nat": "MAS",
       "num": 3
      },
      {
       "n": "Harith Samsuri",
       "pos": "DF",
       "age": 26,
       "nat": "MAS",
       "num": 4
      },
      {
       "n": "Luis Enrique Nsue",
       "pos": "DF",
       "age": 28,
       "nat": "EQG",
       "num": 5
      },
      {
       "n": "Zahril Azri",
       "pos": "MF",
       "age": 27,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Wai Linn Aung",
       "pos": "MF",
       "age": null,
       "nat": "MYA",
       "num": 8
      },
      {
       "n": "Jovan Motika",
       "pos": "FW",
       "age": 28,
       "nat": "BIH",
       "num": 9
      },
      {
       "n": "Luqman Hakim",
       "pos": "FW",
       "age": 24,
       "nat": "MAS",
       "num": 10
      },
      {
       "n": "Joseph Esso",
       "pos": "FW",
       "age": 30,
       "nat": "GHA",
       "num": 11
      },
      {
       "n": "Afiq Fitri",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 12
      },
      {
       "n": "Zainal Abidin Jamil",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 13
      },
      {
       "n": "An Sang-su",
       "pos": "MF",
       "age": null,
       "nat": "KOR",
       "num": 14
      },
      {
       "n": "Amirul Adli",
       "pos": "DF",
       "age": 30,
       "nat": "SIN",
       "num": 15
      },
      {
       "n": "A. Selvan",
       "pos": "MF",
       "age": 26,
       "nat": "MAS",
       "num": 16
      },
      {
       "n": "Hakimi Abdullah",
       "pos": "FW",
       "age": 27,
       "nat": "MAS",
       "num": 17
      },
      {
       "n": "Khuzaimi Piee",
       "pos": "DF",
       "age": 33,
       "nat": "MAS",
       "num": 18
      },
      {
       "n": "N. Javabilaarivin",
       "pos": "FW",
       "age": null,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Mio Tsuneyasu",
       "pos": "MF",
       "age": 25,
       "nat": "JPN",
       "num": 20
      },
      {
       "n": "Oday Kharoub",
       "pos": "MF",
       "age": 33,
       "nat": "PLE",
       "num": 21
      },
      {
       "n": "Aqil Razak",
       "pos": "GK",
       "age": 29,
       "nat": "MAS",
       "num": 22
      },
      {
       "n": "Filip Andersen",
       "pos": "DF",
       "age": 23,
       "nat": "MNG",
       "num": 23
      },
      {
       "n": "Yuichi Hirano",
       "pos": "MF",
       "age": 30,
       "nat": "JPN",
       "num": 24
      },
      {
       "n": "Anwar Ibrahim",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 25
      },
      {
       "n": "Syed Zaris Irfan",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 26
      },
      {
       "n": "Hadin Azman",
       "pos": "FW",
       "age": 32,
       "nat": "MAS",
       "num": 27
      },
      {
       "n": "Ariff Ar-Rasyid",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 28
      },
      {
       "n": "Anuar Ceesay",
       "pos": "MF",
       "age": 24,
       "nat": "WAL",
       "num": 29
      },
      {
       "n": "Azri Ghani",
       "pos": "GK",
       "age": 27,
       "nat": "MAS",
       "num": 30
      },
      {
       "n": "Wan Kuzri",
       "pos": "MF",
       "age": 24,
       "nat": "MAS",
       "num": 32
      },
      {
       "n": "Haiqal Danish",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 35
      },
      {
       "n": "Haiqal Haqeemi",
       "pos": "MF",
       "age": 23,
       "nat": "MAS",
       "num": 71
      }
     ]
    },
    {
     "id": "pdrm",
     "name": "PDRM",
     "short": "PDRM",
     "city": "Selayang",
     "stadium": "Selayang Stadium",
     "cap": 30000,
     "logo": "assets/logos/mys-pdrm.png",
     "rep": 58,
     "colors": [
      "#000080",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Irfan Fazail",
       "pos": "MF",
       "age": 35,
       "nat": "MAS",
       "num": 7
      },
      {
       "n": "Elisha Kashim",
       "pos": "FW",
       "age": 21,
       "nat": "NGA",
       "num": 8
      },
      {
       "n": "Bernard Doumbia",
       "pos": "FW",
       "age": 34,
       "nat": "CIV",
       "num": 11
      },
      {
       "n": "Badrul Afendy Fadzli",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 13
      },
      {
       "n": "Park Tae-soo",
       "pos": "MF",
       "age": 37,
       "nat": "KOR",
       "num": 15
      },
      {
       "n": "Syafiq Azmi",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 16
      },
      {
       "n": "Amirul Wa'ie",
       "pos": "FW",
       "age": null,
       "nat": "MAS",
       "num": 17
      },
      {
       "n": "Adam Farhan Mustaffa",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 18
      },
      {
       "n": "Amir Saiful Badeli",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Asri Muhamad",
       "pos": "GK",
       "age": 28,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Zazrir Naim",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 21
      },
      {
       "n": "Afiq Saluddin",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 22
      },
      {
       "n": "Noel Agbre",
       "pos": "DF",
       "age": null,
       "nat": "CIV",
       "num": 23
      },
      {
       "n": "Hafiz A.Aziz",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 24
      },
      {
       "n": "Alif Naquiddin",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 26
      },
      {
       "n": "Imran Samso",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 27
      },
      {
       "n": "Fahmi Ikhwan",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 28
      },
      {
       "n": "Aiman Sufi",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 29
      },
      {
       "n": "Ifwat Akmal",
       "pos": "GK",
       "age": 30,
       "nat": "MAS",
       "num": 30
      },
      {
       "n": "Safiee Ahmad",
       "pos": "MF",
       "age": 29,
       "nat": "MAS",
       "num": 32
      },
      {
       "n": "Eizrul Ashraf",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 34
      },
      {
       "n": "Hakeem Hamidun",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 46
      },
      {
       "n": "Dick Chenny Waili",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 47
      },
      {
       "n": "Fakhrullah Yusoff",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 66
      },
      {
       "n": "Fadi Awad",
       "pos": "MF",
       "age": 33,
       "nat": "JOR",
       "num": 77
      },
      {
       "n": "Fakhrul Azim",
       "pos": "MF",
       "age": 27,
       "nat": "MAS",
       "num": 89
      }
     ]
    },
    {
     "id": "penang",
     "name": "Penang",
     "short": "PEN",
     "city": "George Town",
     "stadium": "City Stadium, Penang",
     "cap": 20000,
     "logo": "assets/logos/mys-penang.png",
     "rep": 64,
     "colors": [
      "#030302",
      "#000000"
     ],
     "players": [
      {
       "n": "Khairulazhan Khalid",
       "pos": "GK",
       "age": 37,
       "nat": "MAS",
       "num": 1
      },
      {
       "n": "Akmal Zahir",
       "pos": "DF",
       "age": 32,
       "nat": "MAS",
       "num": 3
      },
      {
       "n": "Kamil Amirul",
       "pos": "DF",
       "age": 22,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Erick Brendon",
       "pos": "MF",
       "age": 31,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Khairul Akmal",
       "pos": "DF",
       "age": 28,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Dylan Wenzel-Halls",
       "pos": "FW",
       "age": 29,
       "nat": "AUS",
       "num": 7
      },
      {
       "n": "OJ Porteria",
       "pos": "MF",
       "age": 32,
       "nat": "PHI",
       "num": 8
      },
      {
       "n": "Bruno Suzuki",
       "pos": "FW",
       "age": 36,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Firdaus Saiyadi",
       "pos": "MF",
       "age": 30,
       "nat": "MAS",
       "num": 14
      },
      {
       "n": "Stefano Brundo",
       "pos": "DF",
       "age": 33,
       "nat": "ARG",
       "num": 15
      },
      {
       "n": "Ahmad Irfan",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 16
      },
      {
       "n": "Omid Musawi",
       "pos": "FW",
       "age": 25,
       "nat": "AFG",
       "num": 17
      },
      {
       "n": "Chia Ruo Han",
       "pos": "MF",
       "age": 25,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Ramadhan Hamid",
       "pos": "GK",
       "age": 32,
       "nat": "MAS",
       "num": 22
      },
      {
       "n": "Kipré Tchétché",
       "pos": "FW",
       "age": 39,
       "nat": "CIV",
       "num": 23
      },
      {
       "n": "Akid Zamri",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 28
      },
      {
       "n": "Arif Shaqirin",
       "pos": "MF",
       "age": 26,
       "nat": "MAS",
       "num": 29
      },
      {
       "n": "Douglas Coutinho",
       "pos": "FW",
       "age": 32,
       "nat": "BRA",
       "num": 32
      },
      {
       "n": "Hasbullah Abu Bakar",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 35
      },
      {
       "n": "Ashriq Izzat Mazlan",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 36
      },
      {
       "n": "Adib Raop",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 46
      },
      {
       "n": "Faith Friday Obilor",
       "pos": "DF",
       "age": 35,
       "nat": "NGA",
       "num": 55
      },
      {
       "n": "Aidil Wafiy",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 61
      },
      {
       "n": "Syakirin Fadzli",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 62
      },
      {
       "n": "Shamie Iszuan",
       "pos": "MF",
       "age": 31,
       "nat": "MAS",
       "num": 67
      },
      {
       "n": "Haziq Kutty Abba",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 71
      },
      {
       "n": "Amirul Hisyam Kechik",
       "pos": "DF",
       "age": 31,
       "nat": "MAS",
       "num": 77
      },
      {
       "n": "Izzat Zikri",
       "pos": "MF",
       "age": 25,
       "nat": "MAS",
       "num": 80
      },
      {
       "n": "Khatul Anuar",
       "pos": "GK",
       "age": 29,
       "nat": "MAS",
       "num": 97
      },
      {
       "n": "Alif Ikmalrizal",
       "pos": "FW",
       "age": 24,
       "nat": "MAS",
       "num": 99
      }
     ]
    },
    {
     "id": "sabah",
     "name": "Sabah",
     "short": "SAB",
     "city": "Kota Kinabalu",
     "stadium": "Likas Stadium",
     "cap": 35000,
     "logo": "assets/logos/mys-sabah.png",
     "rep": 68,
     "colors": [
      "#002A81",
      "#6EACD9"
     ],
     "players": [
      {
       "n": "Ramzi Mustakim",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 1
      },
      {
       "n": "Rawilson Batuil",
       "pos": "DF",
       "age": 32,
       "nat": "MAS",
       "num": 3
      },
      {
       "n": "Gabriel Peres",
       "pos": "DF",
       "age": 29,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Farhan Roslan",
       "pos": "MF",
       "age": 30,
       "nat": "MAS",
       "num": 8
      },
      {
       "n": "Kervens Belfort",
       "pos": "FW",
       "age": 34,
       "nat": "",
       "num": 9
      },
      {
       "n": "Cifu",
       "pos": "MF",
       "age": 36,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Jafri Firdaus Chew",
       "pos": "FW",
       "age": 29,
       "nat": "MAS",
       "num": 11
      },
      {
       "n": "Kumaahran Sathasivam",
       "pos": "FW",
       "age": 30,
       "nat": "MAS",
       "num": 12
      },
      {
       "n": "Dinesh Rajasingam",
       "pos": "DF",
       "age": 28,
       "nat": "MAS",
       "num": 13
      },
      {
       "n": "Dean Pelekanos",
       "pos": "MF",
       "age": 25,
       "nat": "AUS",
       "num": 14
      },
      {
       "n": "Fergus Tierney",
       "pos": "FW",
       "age": 23,
       "nat": "MAS",
       "num": 15
      },
      {
       "n": "Khairul Fahmi",
       "pos": "GK",
       "age": 37,
       "nat": "MAS",
       "num": 19
      },
      {
       "n": "Gary Steven Robbat",
       "pos": "MF",
       "age": 34,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Duje Ljubic",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 22
      },
      {
       "n": "Dane Ingham",
       "pos": "DF",
       "age": 27,
       "nat": "NZL",
       "num": 23
      },
      {
       "n": "Azlizan Azlan",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 25
      },
      {
       "n": "Maxsius Musa",
       "pos": "FW",
       "age": 33,
       "nat": "MAS",
       "num": 27
      },
      {
       "n": "Darren Lok",
       "pos": "FW",
       "age": 36,
       "nat": "MAS",
       "num": 28
      },
      {
       "n": "Shahrol Nizam",
       "pos": "FW",
       "age": null,
       "nat": "MAS",
       "num": 30
      },
      {
       "n": "Damien Lim",
       "pos": "GK",
       "age": 29,
       "nat": "MAS",
       "num": 31
      },
      {
       "n": "Dominic Tan",
       "pos": "DF",
       "age": 29,
       "nat": "MAS",
       "num": 33
      },
      {
       "n": "Ritchie Svenson",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 34
      },
      {
       "n": "Azhad Harraz",
       "pos": "FW",
       "age": 23,
       "nat": "MAS",
       "num": 50
      },
      {
       "n": "Fakrul Iman",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 70
      },
      {
       "n": "Harith Naem",
       "pos": "DF",
       "age": 24,
       "nat": "MAS",
       "num": 72
      },
      {
       "n": "Rozacklye Yanam",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 76
      },
      {
       "n": "Rusdi Roslan",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 88
      },
      {
       "n": "Ernesto Amantegui Phumipha",
       "pos": "DF",
       "age": 36,
       "nat": "THA",
       "num": 90
      }
     ]
    },
    {
     "id": "selangor",
     "name": "Selangor",
     "short": "SEL",
     "city": "Petaling Jaya",
     "stadium": "MBPJ Stadium",
     "cap": 10661,
     "logo": "assets/logos/mys-selangor.png",
     "rep": 72,
     "colors": [
      "#D40000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Quentin Cheng",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 2
      },
      {
       "n": "Mohammad Abualnadi",
       "pos": "DF",
       "age": 25,
       "nat": "JOR",
       "num": 3
      },
      {
       "n": "Richmond Ankrah",
       "pos": "DF",
       "age": 26,
       "nat": "GHA",
       "num": 4
      },
      {
       "n": "Nooa Laine",
       "pos": "MF",
       "age": 24,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Faisal Halim",
       "pos": "FW",
       "age": 28,
       "nat": "MAS",
       "num": 7
      },
      {
       "n": "Noor Al-Rawabdeh",
       "pos": "MF",
       "age": 29,
       "nat": "JOR",
       "num": 8
      },
      {
       "n": "Hugo Boumous",
       "pos": "MF",
       "age": 31,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Mukhairi Ajmal",
       "pos": "MF",
       "age": 25,
       "nat": "MAS",
       "num": 10
      },
      {
       "n": "Alvin Fortes",
       "pos": "FW",
       "age": 32,
       "nat": "CPV",
       "num": 11
      },
      {
       "n": "Zikri Khalili",
       "pos": "DF",
       "age": 24,
       "nat": "MAS",
       "num": 14
      },
      {
       "n": "Kim Ji-ho",
       "pos": "FW",
       "age": 23,
       "nat": "KOR",
       "num": 17
      },
      {
       "n": "Jeon Seung-min",
       "pos": "MF",
       "age": 26,
       "nat": "KOR",
       "num": 19
      },
      {
       "n": "Azim Al-Amin",
       "pos": "GK",
       "age": 25,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Safuwan Baharudin",
       "pos": "DF",
       "age": 35,
       "nat": "SIN",
       "num": 21
      },
      {
       "n": "Alex Agyarkwa",
       "pos": "MF",
       "age": 26,
       "nat": "GHA",
       "num": 24
      },
      {
       "n": "Sikh Izhan Nazrel",
       "pos": "GK",
       "age": 24,
       "nat": "MAS",
       "num": 31
      },
      {
       "n": "Kalamullah Al-Hafiz",
       "pos": "GK",
       "age": 31,
       "nat": "MAS",
       "num": 33
      },
      {
       "n": "Syahir Bashah",
       "pos": "MF",
       "age": 25,
       "nat": "MAS",
       "num": 43
      },
      {
       "n": "Sharul Nazeem",
       "pos": "DF",
       "age": 27,
       "nat": "MAS",
       "num": 44
      },
      {
       "n": "Harith Haiqal",
       "pos": "DF",
       "age": 24,
       "nat": "MAS",
       "num": 55
      },
      {
       "n": "Mamadou Diarra",
       "pos": "DF",
       "age": 29,
       "nat": "SEN",
       "num": 66
      },
      {
       "n": "Aliff Izwan",
       "pos": "MF",
       "age": 22,
       "nat": "MAS",
       "num": 76
      },
      {
       "n": "Aliff Haiqal",
       "pos": "MF",
       "age": 26,
       "nat": "MAS",
       "num": 77
      },
      {
       "n": "Chrigor",
       "pos": "FW",
       "age": 26,
       "nat": "BRA",
       "num": 91
      },
      {
       "n": "Fazly Mazlan",
       "pos": "DF",
       "age": 33,
       "nat": "MAS",
       "num": 93
      },
      {
       "n": "Mahamé Siby",
       "pos": "MF",
       "age": 30,
       "nat": "FRA",
       "num": 96
      },
      {
       "n": "Vitor Pernambuco",
       "pos": "FW",
       "age": 28,
       "nat": "BRA",
       "num": 98
      }
     ]
    },
    {
     "id": "terengganu",
     "name": "Terengganu",
     "short": "TER",
     "city": "Kuala Nerus",
     "stadium": "Sultan Mizan Zainal Abidin Stadium",
     "cap": 50000,
     "logo": "assets/logos/mys-terengganu.png",
     "rep": 67,
     "colors": [
      "#020203",
      "#9D9781"
     ],
     "players": [
      {
       "n": "Rahadiazli Rahalim",
       "pos": "GK",
       "age": 25,
       "nat": "MAS",
       "num": 1
      },
      {
       "n": "Ubaidullah Shamsul",
       "pos": "DF",
       "age": 23,
       "nat": "MAS",
       "num": 3
      },
      {
       "n": "Diego Landis",
       "pos": "DF",
       "age": 28,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Shahrul Nizam",
       "pos": "DF",
       "age": 28,
       "nat": "MAS",
       "num": 5
      },
      {
       "n": "Azam Azmi",
       "pos": "DF",
       "age": 25,
       "nat": "MAS",
       "num": 6
      },
      {
       "n": "Akhyar Rashid",
       "pos": "FW",
       "age": 27,
       "nat": "MAS",
       "num": 7
      },
      {
       "n": "Gervane Kastaneer",
       "pos": "FW",
       "age": 30,
       "nat": "CUW",
       "num": 9
      },
      {
       "n": "Ehson Panjshanbe",
       "pos": "MF",
       "age": 27,
       "nat": "TJK",
       "num": 10
      },
      {
       "n": "Yann Mabella",
       "pos": "FW",
       "age": 30,
       "nat": "CGO",
       "num": 11
      },
      {
       "n": "Khalai'f Naskam",
       "pos": "MF",
       "age": 24,
       "nat": "MAS",
       "num": 13
      },
      {
       "n": "Akram Mahinan",
       "pos": "MF",
       "age": 33,
       "nat": "MAS",
       "num": 14
      },
      {
       "n": "Faris Rifqi",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 15
      },
      {
       "n": "Engku Shakir",
       "pos": "FW",
       "age": 28,
       "nat": "MAS",
       "num": 17
      },
      {
       "n": "Junior Sam",
       "pos": "FW",
       "age": 28,
       "nat": "CMR",
       "num": 19
      },
      {
       "n": "Syafiq Danial",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 21
      },
      {
       "n": "Hairiey Hakim",
       "pos": "DF",
       "age": 26,
       "nat": "MAS",
       "num": 22
      },
      {
       "n": "Kyaw Min Oo",
       "pos": "DF",
       "age": 30,
       "nat": "MYA",
       "num": 23
      },
      {
       "n": "Safwan Mazlan",
       "pos": "DF",
       "age": 24,
       "nat": "MAS",
       "num": 24
      },
      {
       "n": "Alif Zakaria",
       "pos": "DF",
       "age": 28,
       "nat": "MAS",
       "num": 25
      },
      {
       "n": "Careca",
       "pos": "MF",
       "age": 31,
       "nat": "BRA",
       "num": 26
      },
      {
       "n": "Nazul Izamil",
       "pos": "GK",
       "age": null,
       "nat": "MAS",
       "num": 28
      },
      {
       "n": "Syed Nasrulhaq",
       "pos": "GK",
       "age": 27,
       "nat": "MAS",
       "num": 29
      },
      {
       "n": "Saiful Jamaluddin",
       "pos": "MF",
       "age": 24,
       "nat": "MAS",
       "num": 33
      },
      {
       "n": "Haqimi Azim",
       "pos": "FW",
       "age": 23,
       "nat": "MAS",
       "num": 37
      },
      {
       "n": "Suhaimi Husin",
       "pos": "GK",
       "age": 32,
       "nat": "MAS",
       "num": 38
      },
      {
       "n": "Ikhwan Hafizo",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 44
      },
      {
       "n": "Syahmi Zamri",
       "pos": "FW",
       "age": 26,
       "nat": "MAS",
       "num": 46
      },
      {
       "n": "Zachary Zahidadil",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 55
      },
      {
       "n": "Danial Mohd Nor",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 66
      },
      {
       "n": "Azziq Zahazani",
       "pos": "MF",
       "age": null,
       "nat": "MAS",
       "num": 69
      },
      {
       "n": "Baqiuddin Shamsudin",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 77
      },
      {
       "n": "Shervoni Mabatshoyev",
       "pos": "FW",
       "age": 26,
       "nat": "TJK",
       "num": 88
      }
     ]
    }
   ]
  },
  {
   "id": "tha",
   "name": "Thailand",
   "currency": "THB",
   "rate": 480,
   "league": {
    "id": "tha1",
    "name": "Thai League 1",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 7,
    "u21Rule": "",
    "transferWindows": [
     [
      6,
      1,
      8,
      31
     ],
     [
      1,
      1,
      1,
      31
     ]
    ],
    "squadLimit": 35,
    "promo": 0,
    "releg": 3,
    "continental": {
     "aclElite": 3,
     "aclTwo": 1,
     "asean": 2
    }
   },
   "clubs": [
    {
     "id": "ayutthayaunited",
     "name": "Ayutthaya United",
     "short": "AYU",
     "city": "Ayutthaya",
     "stadium": "Ayutthaya Province Stadium",
     "cap": 5000,
     "logo": "assets/logos/tha-ayutthayaunited.png",
     "rep": 64,
     "colors": [
      "#031F47",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Warut Mekmusik",
       "pos": "GK",
       "age": 34,
       "nat": "THA",
       "num": 1
      },
      {
       "n": "Hwang Hyun-soo",
       "pos": "DF",
       "age": 31,
       "nat": "KOR",
       "num": 2
      },
      {
       "n": "Noah Leddel",
       "pos": "DF",
       "age": 23,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Atsadawut Changthong",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "Wellington Priori",
       "pos": "MF",
       "age": 36,
       "nat": "BRA",
       "num": 6
      },
      {
       "n": "Kitphom Bunsan",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 7
      },
      {
       "n": "Nattapon Worasut",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Paulo Conrado",
       "pos": "FW",
       "age": 35,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Diego Carioca",
       "pos": "FW",
       "age": 28,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Kritsana Kasemkulvilai",
       "pos": "FW",
       "age": 36,
       "nat": "",
       "num": 11
      },
      {
       "n": "Anucha Sakaekum",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 13
      },
      {
       "n": "Bhumchanok Kamkla",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 16
      },
      {
       "n": "Chakkit Laptrakul",
       "pos": "MF",
       "age": 32,
       "nat": "THA",
       "num": 17
      },
      {
       "n": "Yodsak Chaowana",
       "pos": "FW",
       "age": 30,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Verot Pombuppha",
       "pos": "FW",
       "age": 34,
       "nat": "THA",
       "num": 22
      },
      {
       "n": "Pasakorn Biawtungnoi",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Worawut Namvech",
       "pos": "DF",
       "age": 31,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Narongsak Naengwongsa",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 25
      },
      {
       "n": "Worawut Sataporn",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 26
      },
      {
       "n": "Teerath Nakchamnarn",
       "pos": "GK",
       "age": 40,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Natcha Promsomboon",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 28
      },
      {
       "n": "Sanrawat Dechmitr",
       "pos": "MF",
       "age": 37,
       "nat": "THA",
       "num": 29
      },
      {
       "n": "Anuwat Noichuenphan",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 31
      },
      {
       "n": "Veeraphong Aon-pean",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 34
      },
      {
       "n": "Yashir Islame",
       "pos": "FW",
       "age": 35,
       "nat": "PLE",
       "num": 36
      },
      {
       "n": "Suthipong Pisansub",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Chanon Tamma",
       "pos": "DF",
       "age": 22,
       "nat": "THA",
       "num": 47
      },
      {
       "n": "Chatnipat Janpong",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 50
      },
      {
       "n": "Chiraphong Raksongkham",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 53
      },
      {
       "n": "Thanet Suknate",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 55
      },
      {
       "n": "Caíque Lemes",
       "pos": "FW",
       "age": 33,
       "nat": "BRA",
       "num": 77
      },
      {
       "n": "Baek Sung-dong",
       "pos": "MF",
       "age": 35,
       "nat": "KOR",
       "num": 88
      }
     ]
    },
    {
     "id": "bangkokutd",
     "name": "Bangkok United",
     "short": "BKU",
     "city": "Thanyaburi",
     "stadium": "True BG Stadium",
     "cap": 15114,
     "logo": "assets/logos/tha-bangkokutd.png",
     "rep": 74,
     "colors": [
      "#EF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Patiwat Khammai",
       "pos": "GK",
       "age": 32,
       "nat": "THA",
       "num": 1
      },
      {
       "n": "Everton",
       "pos": "DF",
       "age": 36,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Philipe Maia",
       "pos": "DF",
       "age": null,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Rivaldinho",
       "pos": "FW",
       "age": 31,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Wisarut Imura",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Teerasil Dangda",
       "pos": "FW",
       "age": 38,
       "nat": "THA",
       "num": 10
      },
      {
       "n": "Muhsen Al-Ghassani",
       "pos": "FW",
       "age": 29,
       "nat": "OMA",
       "num": 16
      },
      {
       "n": "Thitiphan Puangchan",
       "pos": "MF",
       "age": 33,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Chayawat Srinawong",
       "pos": "FW",
       "age": 33,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Guntapon Keereeleang",
       "pos": "FW",
       "age": 25,
       "nat": "THA",
       "num": 20
      },
      {
       "n": "Pratama Arhan",
       "pos": "DF",
       "age": 25,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Lee Ki-je",
       "pos": "DF",
       "age": 35,
       "nat": "KOR",
       "num": 23
      },
      {
       "n": "Wanchai Jarunongkran",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Suphan Thongsong",
       "pos": "DF",
       "age": 32,
       "nat": "THA",
       "num": 26
      },
      {
       "n": "Weerathep Pomphan",
       "pos": "MF",
       "age": 30,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Phuwadol Pholsongkram",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 29
      },
      {
       "n": "Narakorn Kangkratok",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 32
      },
      {
       "n": "Nebojša Kosović",
       "pos": "MF",
       "age": 31,
       "nat": "MNE",
       "num": 33
      },
      {
       "n": "Jakkapan Praisuwan",
       "pos": "DF",
       "age": 32,
       "nat": "THA",
       "num": 36
      },
      {
       "n": "Picha Autra",
       "pos": "MF",
       "age": 30,
       "nat": "THA",
       "num": 37
      },
      {
       "n": "Chinnapong Raksri",
       "pos": "GK",
       "age": 31,
       "nat": "THA",
       "num": 38
      },
      {
       "n": "Pokklaw Anan",
       "pos": "MF",
       "age": 35,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Surachai Booncharee",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 43
      },
      {
       "n": "Wichan Inaram",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 52
      },
      {
       "n": "Nontapat Polymee",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 53
      },
      {
       "n": "Achita Nawathit",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 54
      },
      {
       "n": "Thanawat Deelert",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 55
      },
      {
       "n": "Krit Klangpan",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 56
      },
      {
       "n": "Aekkarat Sansuwan",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 57
      },
      {
       "n": "Pachara Wangsawat",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 58
      },
      {
       "n": "Arthur Moura",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 70
      },
      {
       "n": "Supanut Sudathip",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 88
      },
      {
       "n": "Boontawee Theppawong",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 96
      },
      {
       "n": "Ilias Alhaft",
       "pos": "FW",
       "age": 29,
       "nat": "NED",
       "num": 97
      },
      {
       "n": "Pichaya Kongsri",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 99
      },
      {
       "n": "James Beresford",
       "pos": "DF",
       "age": 24,
       "nat": "THA",
       "num": null
      },
      {
       "n": "John-Patrick Strauß",
       "pos": "MF",
       "age": 30,
       "nat": "",
       "num": null
      }
     ]
    },
    {
     "id": "bgpathum",
     "name": "BG Pathum United",
     "short": "BGP",
     "city": "Thanyaburi",
     "stadium": "True BG Stadium",
     "cap": 15114,
     "logo": "assets/logos/tha-bgpathum.png",
     "rep": 73,
     "colors": [
      "#00CD5A",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Sanchai Nontasila",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Takaki Ose",
       "pos": "DF",
       "age": 31,
       "nat": "CAM",
       "num": 3
      },
      {
       "n": "Chatmongkol Thongkiri",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Kritsada Kaman",
       "pos": "MF",
       "age": 27,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "Sarach Yooyen",
       "pos": "MF",
       "age": 34,
       "nat": "THA",
       "num": 6
      },
      {
       "n": "Raniel",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Ekanit Panya",
       "pos": "MF",
       "age": 27,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Surachat Sareepim",
       "pos": "FW",
       "age": 40,
       "nat": "THA",
       "num": 9
      },
      {
       "n": "Patrik Gustavsson",
       "pos": "FW",
       "age": 25,
       "nat": "THA",
       "num": 11
      },
      {
       "n": "Tomoyuki Doi",
       "pos": "FW",
       "age": 29,
       "nat": "JPN",
       "num": 14
      },
      {
       "n": "Riku Matsuda",
       "pos": "DF",
       "age": 35,
       "nat": "JPN",
       "num": 15
      },
      {
       "n": "Nika Sandokhadze",
       "pos": "DF",
       "age": 32,
       "nat": "GEO",
       "num": 16
      },
      {
       "n": "Gakuto Notsuda",
       "pos": "MF",
       "age": 32,
       "nat": "JPN",
       "num": 17
      },
      {
       "n": "Chanathip Songkrasin",
       "pos": "MF",
       "age": 33,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Pichaya Chaiwarangkun",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Nathan James",
       "pos": "DF",
       "age": 22,
       "nat": "THA",
       "num": 22
      },
      {
       "n": "Thanawat Pimyotha",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 24
      },
      {
       "n": "Pongrawit Jantawong",
       "pos": "MF",
       "age": 26,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Saranon Anuin",
       "pos": "GK",
       "age": 32,
       "nat": "THA",
       "num": 28
      },
      {
       "n": "Warinthon Jamnongwat",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 29
      },
      {
       "n": "Itthimon Tippanet",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Yoshiaki Takagi",
       "pos": "MF",
       "age": 34,
       "nat": "JPN",
       "num": 31
      },
      {
       "n": "Phoutthavong Sangvilay",
       "pos": "DF",
       "age": null,
       "nat": "LAO",
       "num": 33
      },
      {
       "n": "Elias Dolah",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 44
      },
      {
       "n": "Nuttawut Wongsawang",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 47
      },
      {
       "n": "Nalawich Intacharoen",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 49
      },
      {
       "n": "Chanasorn Kaewyos",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 66
      },
      {
       "n": "Siwakorn Ponsan",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 77
      },
      {
       "n": "Waris Choolthong",
       "pos": "DF",
       "age": 22,
       "nat": "THA",
       "num": 81
      },
      {
       "n": "Chanapach Buaphan",
       "pos": "DF",
       "age": 22,
       "nat": "THA",
       "num": 89
      },
      {
       "n": "Pisan Dorkmaikaew",
       "pos": "GK",
       "age": 42,
       "nat": "THA",
       "num": 93
      },
      {
       "n": "Matheus Fornazari",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 95
      },
      {
       "n": "Witthawat Phraothaisong",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 97
      },
      {
       "n": "Ikhsan Fandi",
       "pos": "FW",
       "age": 27,
       "nat": "SIN",
       "num": 99
      },
      {
       "n": "Lucas Andersen",
       "pos": "MF",
       "age": 32,
       "nat": "DEN",
       "num": null
      }
     ]
    },
    {
     "id": "buriram",
     "name": "Buriram United",
     "short": "BUR",
     "city": "Buriram",
     "stadium": "Chang Arena",
     "cap": 32600,
     "logo": "assets/logos/tha-buriram.png",
     "rep": 80,
     "colors": [
      "#072A69",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Sasalak Haiprakhon",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Pansa Hemviboon",
       "pos": "DF",
       "age": 36,
       "nat": "THA",
       "num": 3
      },
      {
       "n": "Theerathon Bunmathan",
       "pos": "DF",
       "age": 36,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "Curtis Good",
       "pos": "DF",
       "age": 33,
       "nat": "AUS",
       "num": 6
      },
      {
       "n": "Guilherme Bissoli",
       "pos": "FW",
       "age": 28,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Ratthanakorn Maikami",
       "pos": "MF",
       "age": 28,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Supachai Chaided",
       "pos": "FW",
       "age": 28,
       "nat": "THA",
       "num": 9
      },
      {
       "n": "Suphanat Mueanta",
       "pos": "FW",
       "age": 24,
       "nat": "THA",
       "num": 10
      },
      {
       "n": "Pathompol Charoenrattanapirom",
       "pos": "MF",
       "age": 32,
       "nat": "THA",
       "num": 11
      },
      {
       "n": "Neil Etheridge",
       "pos": "GK",
       "age": 36,
       "nat": "PHI",
       "num": 13
      },
      {
       "n": "Sandy Walsh",
       "pos": "DF",
       "age": 31,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Narubadin Weerawatnodom",
       "pos": "DF",
       "age": 32,
       "nat": "THA",
       "num": 15
      },
      {
       "n": "Kenny Dougall",
       "pos": "MF",
       "age": 33,
       "nat": "AUS",
       "num": 16
      },
      {
       "n": "Ilhan Fandi",
       "pos": "FW",
       "age": 24,
       "nat": "SIN",
       "num": 17
      },
      {
       "n": "Kingsley Schindler",
       "pos": "MF",
       "age": 33,
       "nat": "GHA",
       "num": 19
      },
      {
       "n": "Ko Myeong-seok",
       "pos": "DF",
       "age": 31,
       "nat": "KOR",
       "num": 22
      },
      {
       "n": "Goran Čaušić",
       "pos": "MF",
       "age": 34,
       "nat": "SRB",
       "num": 23
      },
      {
       "n": "Emmanuel Toku",
       "pos": "MF",
       "age": 26,
       "nat": "GHA",
       "num": 26
      },
      {
       "n": "Phitiwat Sukjitthammakul",
       "pos": "MF",
       "age": 31,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Rubén Sánchez",
       "pos": "FW",
       "age": 32,
       "nat": "ESP",
       "num": 28
      },
      {
       "n": "Korraphat Nareechan",
       "pos": "GK",
       "age": 29,
       "nat": "THA",
       "num": 29
      },
      {
       "n": "Filip Stojković",
       "pos": "DF",
       "age": 33,
       "nat": "MNE",
       "num": 30
      },
      {
       "n": "Robert Žulj",
       "pos": "MF",
       "age": 34,
       "nat": "AUT",
       "num": 32
      },
      {
       "n": "Thanakrit Chotmuangpak",
       "pos": "MF",
       "age": 20,
       "nat": "THA",
       "num": 33
      },
      {
       "n": "Chatchai Budprom",
       "pos": "GK",
       "age": 39,
       "nat": "THA",
       "num": 34
      },
      {
       "n": "Eduardo Mancha",
       "pos": "DF",
       "age": 31,
       "nat": "BRA",
       "num": 40
      },
      {
       "n": "Peter Žulj",
       "pos": "MF",
       "age": 33,
       "nat": "AUT",
       "num": 44
      },
      {
       "n": "Prapot Chongcharoen",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 45
      },
      {
       "n": "Nathakorn Ratthanasuwan",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 54
      },
      {
       "n": "Shinnaphat Leeaoh",
       "pos": "DF",
       "age": 29,
       "nat": "THA",
       "num": 75
      },
      {
       "n": "Kasper Junker",
       "pos": "FW",
       "age": 32,
       "nat": "DEN",
       "num": 77
      }
     ]
    },
    {
     "id": "chiangraiunited",
     "name": "Chiangrai United",
     "short": "CHI",
     "city": "Ban Du",
     "stadium": "Singha Chiangrai Stadium",
     "cap": 12000,
     "logo": "assets/logos/tha-chiangraiunited.png",
     "rep": 67,
     "colors": [
      "#FF5F00",
      "#000000"
     ],
     "players": [
      {
       "n": "Apirak Worawong",
       "pos": "GK",
       "age": 30,
       "nat": "THA",
       "num": 1
      },
      {
       "n": "Banphakit Phormmanee",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Tanasak Srisai",
       "pos": "DF",
       "age": 37,
       "nat": "THA",
       "num": 3
      },
      {
       "n": "Piyaphon Phanichakul",
       "pos": "DF",
       "age": 39,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Marco Ballini",
       "pos": "DF",
       "age": 28,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "Settasit Suvannaseat",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 6
      },
      {
       "n": "Sanukran Thinjom",
       "pos": "MF",
       "age": 33,
       "nat": "THA",
       "num": 7
      },
      {
       "n": "Lee Seung-won",
       "pos": "FW",
       "age": null,
       "nat": "KOR",
       "num": 8
      },
      {
       "n": "Itsuki Enomoto",
       "pos": "FW",
       "age": 26,
       "nat": "JPN",
       "num": 9
      },
      {
       "n": "Dudu",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Carlos Iury",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Gionata Verzura",
       "pos": "MF",
       "age": 34,
       "nat": "THA",
       "num": 17
      },
      {
       "n": "Farus Patee",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Thakdanai Jaihan",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 20
      },
      {
       "n": "Victor Cardozo",
       "pos": "DF",
       "age": 37,
       "nat": "BRA",
       "num": 23
      },
      {
       "n": "Santipap Yaemsaen",
       "pos": "DF",
       "age": 26,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Hélio",
       "pos": "DF",
       "age": 36,
       "nat": "BRA",
       "num": 28
      },
      {
       "n": "Montree Promsawat",
       "pos": "MF",
       "age": 31,
       "nat": "THA",
       "num": 32
      },
      {
       "n": "Sirassawut Wongruankhum",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 34
      },
      {
       "n": "Phoptham Pornkod",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 37
      },
      {
       "n": "Chinngoen Phutonyong",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Jetnipat Khomsom",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 40
      },
      {
       "n": "Ongsa Singthong",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 50
      },
      {
       "n": "Nanthiphat Chaiman",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 77
      },
      {
       "n": "Jordan Emaviwe",
       "pos": "DF",
       "age": 25,
       "nat": "SIN",
       "num": 90
      },
      {
       "n": "Thawatchai Inprakhon",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 92
      },
      {
       "n": "Gabriel Henrique",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 98
      },
      {
       "n": "Sittichok Kannoo",
       "pos": "FW",
       "age": 30,
       "nat": "THA",
       "num": 99
      }
     ]
    },
    {
     "id": "chonburi",
     "name": "Chonburi",
     "short": "CHO",
     "city": "Chonburi",
     "stadium": "Chonburi Stadium",
     "cap": 8680,
     "logo": "assets/logos/tha-chonburi.png",
     "rep": 66,
     "colors": [
      "#0000EA",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Kevin Ray Mendoza",
       "pos": "GK",
       "age": 32,
       "nat": "PHI",
       "num": 1
      },
      {
       "n": "Kike Linares",
       "pos": "DF",
       "age": 27,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Chatmongkol Rueangthanarot",
       "pos": "DF",
       "age": 24,
       "nat": "THA",
       "num": 3
      },
      {
       "n": "Kittipong Sansanit",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Yotsakorn Burapha",
       "pos": "FW",
       "age": 21,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Adisak Kraisorn",
       "pos": "FW",
       "age": 35,
       "nat": "THA",
       "num": 9
      },
      {
       "n": "Channarong Promsrikaew",
       "pos": "MF",
       "age": 25,
       "nat": "THA",
       "num": 10
      },
      {
       "n": "Abo Eisa",
       "pos": "MF",
       "age": 30,
       "nat": "SDN",
       "num": 11
      },
      {
       "n": "Estefano Arango",
       "pos": "FW",
       "age": null,
       "nat": "COL",
       "num": 19
      },
      {
       "n": "Suksan Bunta",
       "pos": "DF",
       "age": 24,
       "nat": "THA",
       "num": 20
      },
      {
       "n": "Siraphop Wandee",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Santiphap Channgom",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Richmond Darko",
       "pos": "MF",
       "age": null,
       "nat": "GHA",
       "num": 28
      },
      {
       "n": "Nuttanun Biasumrit",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Pathomchai Sueasakul",
       "pos": "MF",
       "age": 38,
       "nat": "THA",
       "num": 31
      },
      {
       "n": "Rachata Moraksa",
       "pos": "DF",
       "age": 26,
       "nat": "THA",
       "num": 32
      },
      {
       "n": "Thanaset Sujarit",
       "pos": "DF",
       "age": 32,
       "nat": "THA",
       "num": 36
      },
      {
       "n": "Nattapong Sayriya",
       "pos": "DF",
       "age": 34,
       "nat": "THA",
       "num": 37
      },
      {
       "n": "Noppakun Kadtoon",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 46
      },
      {
       "n": "Jorge Fellipe",
       "pos": "DF",
       "age": 38,
       "nat": "BRA",
       "num": 47
      },
      {
       "n": "Siwat Chomphooviset",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 70
      },
      {
       "n": "Thanphisit Peanksikum",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 71
      },
      {
       "n": "Ratchanon Phoonpatanasab",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 72
      },
      {
       "n": "Wathanyu Nairatsami",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 74
      },
      {
       "n": "Tanakon Pinkaew",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 75
      },
      {
       "n": "Chayathorn Tapsuvanavon",
       "pos": "MF",
       "age": 26,
       "nat": "THA",
       "num": 80
      },
      {
       "n": "Thanawat Panthong",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 87
      },
      {
       "n": "Stênio Júnior",
       "pos": "FW",
       "age": 35,
       "nat": "BRA",
       "num": null
      },
      {
       "n": "Ryoma Ito",
       "pos": "FW",
       "age": null,
       "nat": "JPN",
       "num": null
      },
      {
       "n": "Wellington Priori",
       "pos": "MF",
       "age": 36,
       "nat": "BRA",
       "num": null
      }
     ]
    },
    {
     "id": "kanchanaburipower",
     "name": "Kanchanaburi Power",
     "short": "KAN",
     "city": "Kanchanaburi",
     "stadium": "Kanchanaburi Province Stadium",
     "cap": 13000,
     "logo": "assets/logos/tha-kanchanaburipower.png",
     "rep": 59,
     "colors": [
      "#ED1B24",
      "#A50021"
     ],
     "players": [
      {
       "n": "Kritsana Pummarrin",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 1
      },
      {
       "n": "Aaron Gurd",
       "pos": "DF",
       "age": 25,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Peerapat Notchaiya",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 3
      },
      {
       "n": "John Lucero",
       "pos": "MF",
       "age": 23,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Wattana Klomjit",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "Anumanthan Kumar",
       "pos": "MF",
       "age": 32,
       "nat": "SIN",
       "num": 6
      },
      {
       "n": "Ewerton",
       "pos": "MF",
       "age": 34,
       "nat": "BRA",
       "num": 8
      },
      {
       "n": "Chenrop Samphaodi",
       "pos": "FW",
       "age": 31,
       "nat": "",
       "num": 10
      },
      {
       "n": "Pongpat Liorungrueangkit",
       "pos": "MF",
       "age": 30,
       "nat": "",
       "num": 18
      },
      {
       "n": "Alain Oyarzun",
       "pos": "MF",
       "age": 33,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Ezequiel Agüero",
       "pos": "MF",
       "age": 32,
       "nat": "MAS",
       "num": 20
      },
      {
       "n": "Mohamed Mara",
       "pos": "FW",
       "age": 30,
       "nat": "GUI",
       "num": 21
      },
      {
       "n": "Nalubate Boonyarat",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 22
      },
      {
       "n": "Pawee Tanthatemee",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 25
      },
      {
       "n": "Kittipong Phuthawchueak",
       "pos": "GK",
       "age": 37,
       "nat": "THA",
       "num": 26
      },
      {
       "n": "Tony Laurent-Gonnet",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Prachya Fudsuparp",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 28
      },
      {
       "n": "Satsanapong Wattayuchutikul",
       "pos": "DF",
       "age": 34,
       "nat": "",
       "num": 29
      },
      {
       "n": "Andros Townsend",
       "pos": "MF",
       "age": 35,
       "nat": "ENG",
       "num": 30
      },
      {
       "n": "Sumethee Khokpho",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 31
      },
      {
       "n": "Kitinun Suttiwiriyakul",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 32
      },
      {
       "n": "Sarut Nasri",
       "pos": "GK",
       "age": 31,
       "nat": "THA",
       "num": 35
      },
      {
       "n": "Santipap Ratniyorm",
       "pos": "MF",
       "age": 34,
       "nat": "THA",
       "num": 42
      },
      {
       "n": "Diego Bardanca",
       "pos": "DF",
       "age": 33,
       "nat": "PHI",
       "num": 44
      },
      {
       "n": "Aboubakar Kamara",
       "pos": "FW",
       "age": 31,
       "nat": "MTN",
       "num": 47
      },
      {
       "n": "Kittiphod Sathiphanuwat",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 52
      },
      {
       "n": "Chayapipat Supunpasuch",
       "pos": "MF",
       "age": 25,
       "nat": "",
       "num": 88
      },
      {
       "n": "Mehdi Tahrat",
       "pos": "DF",
       "age": 36,
       "nat": "ALG",
       "num": 91
      },
      {
       "n": "Tanasith Siripala",
       "pos": "MF",
       "age": 31,
       "nat": "THA",
       "num": 98
      }
     ]
    },
    {
     "id": "lamphunwarriors",
     "name": "Lamphun Warriors",
     "short": "LAM",
     "city": "Lamphun",
     "stadium": "Lamphun Warriors Stadium",
     "cap": 5179,
     "logo": "assets/logos/tha-lamphunwarriors.png",
     "rep": 61,
     "colors": [
      "#FFFFFF",
      "#111827"
     ],
     "players": [
      {
       "n": "Witthaya Moonwong",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Jonas Schwabe",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Todsapol Lated",
       "pos": "DF",
       "age": 37,
       "nat": "THA",
       "num": 6
      },
      {
       "n": "Dominik Schad",
       "pos": "MF",
       "age": 29,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Kenshiro Daniels",
       "pos": "FW",
       "age": 31,
       "nat": "PHI",
       "num": 9
      },
      {
       "n": "Anan Yodsangwal",
       "pos": "MF",
       "age": 25,
       "nat": "THA",
       "num": 11
      },
      {
       "n": "Mohammed Osman",
       "pos": "MF",
       "age": 32,
       "nat": "SYR",
       "num": 14
      },
      {
       "n": "Tanakorn Navanich",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 15
      },
      {
       "n": "Ralph",
       "pos": "MF",
       "age": 28,
       "nat": "BRA",
       "num": 17
      },
      {
       "n": "Tawan Khotrsupho",
       "pos": "FW",
       "age": 26,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Nont Muangngam",
       "pos": "GK",
       "age": 29,
       "nat": "THA",
       "num": 20
      },
      {
       "n": "Tossaporn Chuchin",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Aly Cissokho",
       "pos": "DF",
       "age": 39,
       "nat": "FRA",
       "num": 22
      },
      {
       "n": "Charlie Clough",
       "pos": "DF",
       "age": 36,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Noppol Kerdkaew",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Surat Suriyachai",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 25
      },
      {
       "n": "Kwanchai Suklom",
       "pos": "GK",
       "age": 31,
       "nat": "THA",
       "num": 26
      },
      {
       "n": "Nuttee Noiwilai",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Willen Mota",
       "pos": "FW",
       "age": 34,
       "nat": "BRA",
       "num": 29
      },
      {
       "n": "Suriya Singmui",
       "pos": "DF",
       "age": 31,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Thirawooth Sruanson",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 31
      },
      {
       "n": "Baworn Tapla",
       "pos": "MF",
       "age": 38,
       "nat": "THA",
       "num": 32
      },
      {
       "n": "Oskari Kekkonen",
       "pos": "MF",
       "age": 27,
       "nat": "PHI",
       "num": 55
      },
      {
       "n": "Teerawut Churok",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 89
      }
     ]
    },
    {
     "id": "muangthong",
     "name": "Muangthong United",
     "short": "MTU",
     "city": "Pak Kret",
     "stadium": "Thunderdome Stadium",
     "cap": 13000,
     "logo": "assets/logos/tha-muangthong.png",
     "rep": 70,
     "colors": [
      "#FF0000",
      "#000000"
     ],
     "players": [
      {
       "n": "Korawich Tasa",
       "pos": "FW",
       "age": 26,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Poramet Arjvirai",
       "pos": "FW",
       "age": 28,
       "nat": "THA",
       "num": 10
      },
      {
       "n": "Emil Roback",
       "pos": "FW",
       "age": 23,
       "nat": "",
       "num": 11
      },
      {
       "n": "James Bakorn Falconer",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 13
      },
      {
       "n": "Wongsakorn Chaikultewin",
       "pos": "MF",
       "age": 30,
       "nat": "THA",
       "num": 16
      },
      {
       "n": "Piyanut Thodsanit",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 17
      },
      {
       "n": "Danuphon Buppha",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Tristan Do",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Sarayut Yoosuebchur",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 20
      },
      {
       "n": "Purachet Thodsanit",
       "pos": "MF",
       "age": 25,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Theerapat Nanthakowat",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 22
      },
      {
       "n": "Siradanai Phosri",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Songwut Kraikruan",
       "pos": "DF",
       "age": 25,
       "nat": "THA",
       "num": 29
      },
      {
       "n": "Nitisak Anulun",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Komsan Saipipat",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 31
      },
      {
       "n": "Korrakot Pipatnadda",
       "pos": "GK",
       "age": 27,
       "nat": "THA",
       "num": 33
      },
      {
       "n": "Kakana Khamyok",
       "pos": "MF",
       "age": 22,
       "nat": "THA",
       "num": 34
      },
      {
       "n": "Theekawin Chansri",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 35
      },
      {
       "n": "Rithisak Kalaya",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 38
      },
      {
       "n": "Kittapak Seangsawat",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Jaroensak Wonggorn",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": null
      }
     ]
    },
    {
     "id": "nakhonratchasima",
     "name": "Nakhon Ratchasima",
     "short": "NAK",
     "city": "Nakhon Ratchasima",
     "stadium": "80th Birthday Stadium",
     "cap": 25000,
     "logo": "assets/logos/tha-nakhonratchasima.png",
     "rep": 60,
     "colors": [
      "#FF4500",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Patcharapong Prathumma",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 1
      },
      {
       "n": "Sarawut Inpaen",
       "pos": "DF",
       "age": 34,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Bill Mamadou",
       "pos": "DF",
       "age": 25,
       "nat": "SIN",
       "num": 3
      },
      {
       "n": "Leon James",
       "pos": "MF",
       "age": 25,
       "nat": "",
       "num": 4
      },
      {
       "n": "Jork Becerra",
       "pos": "MF",
       "age": null,
       "nat": "COL",
       "num": 5
      },
      {
       "n": "Jared Gallagher",
       "pos": "MF",
       "age": 24,
       "nat": "SIN",
       "num": 6
      },
      {
       "n": "Hein Phyo Win",
       "pos": "DF",
       "age": 28,
       "nat": "MYA",
       "num": 7
      },
      {
       "n": "Mateus Lima",
       "pos": "FW",
       "age": 33,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Hirotaka Mita",
       "pos": "MF",
       "age": 36,
       "nat": "JPN",
       "num": 14
      },
      {
       "n": "Woraphob Thaweesuk",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 15
      },
      {
       "n": "Pichitchai Sienkrathok",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 16
      },
      {
       "n": "Anurak Mungdee",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 17
      },
      {
       "n": "Nopphon Lakhonphon",
       "pos": "GK",
       "age": 26,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Rattasat Bangsungnoen",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Nattawut Jaroenboot",
       "pos": "MF",
       "age": 35,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Pongsakron Hanrattana",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 22
      },
      {
       "n": "Dennis Murillo",
       "pos": "FW",
       "age": 34,
       "nat": "BRA",
       "num": 23
      },
      {
       "n": "Yuki Kusano",
       "pos": "FW",
       "age": 30,
       "nat": "JPN",
       "num": 25
      },
      {
       "n": "Pannatad Prempree",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Charalampos Charalampous",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 33
      },
      {
       "n": "Achirawit Natsanthia",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 34
      },
      {
       "n": "Wendel Matheus",
       "pos": "DF",
       "age": 27,
       "nat": "BRA",
       "num": 35
      },
      {
       "n": "Tanachai Noorach",
       "pos": "GK",
       "age": 34,
       "nat": "THA",
       "num": 36
      },
      {
       "n": "Watcharin Nuengprakaew",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Nenad Lalić",
       "pos": "DF",
       "age": null,
       "nat": "SRB",
       "num": 43
      },
      {
       "n": "Anusak Jaiphet",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 45
      },
      {
       "n": "Narongsak Phetnok",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 47
      },
      {
       "n": "Sorawit Srifah",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 55
      },
      {
       "n": "Noppakron Kanhabang",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 59
      },
      {
       "n": "Prakiattichai Singsook",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 99
      }
     ]
    },
    {
     "id": "port",
     "name": "Port",
     "short": "POR",
     "city": "Khlong Toei",
     "stadium": "PAT Stadium",
     "cap": 6250,
     "logo": "assets/logos/tha-port.png",
     "rep": 72,
     "colors": [
      "#0000CD",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Somporn Yos",
       "pos": "GK",
       "age": 33,
       "nat": "THA",
       "num": 1
      },
      {
       "n": "Asnawi Mangkualam",
       "pos": "DF",
       "age": 27,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Suphanan Bureerat",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Peeradol Chamrasamee",
       "pos": "MF",
       "age": 34,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "Chanukun Karin",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 6
      },
      {
       "n": "Leonardo Kalil",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Tanaboon Kesarat",
       "pos": "MF",
       "age": 33,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Athit Berg",
       "pos": "MF",
       "age": 28,
       "nat": "THA",
       "num": 9
      },
      {
       "n": "Bordin Phala",
       "pos": "MF",
       "age": 32,
       "nat": "THA",
       "num": 10
      },
      {
       "n": "Kaká Mendes",
       "pos": "MF",
       "age": 33,
       "nat": "BRA",
       "num": 12
      },
      {
       "n": "Matheus Lins",
       "pos": "DF",
       "age": null,
       "nat": "BRA",
       "num": 13
      },
      {
       "n": "Teerasak Poeiphimai",
       "pos": "FW",
       "age": 24,
       "nat": "THA",
       "num": 14
      },
      {
       "n": "Chinnawat Wongchai",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 16
      },
      {
       "n": "Irfan Fandi",
       "pos": "DF",
       "age": 29,
       "nat": "SIN",
       "num": 17
      },
      {
       "n": "Sivakorn Tiatrakul",
       "pos": "MF",
       "age": 32,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Rebin Sulaka",
       "pos": "DF",
       "age": 34,
       "nat": "IRQ",
       "num": 22
      },
      {
       "n": "Hugo Boutsingkham",
       "pos": "DF",
       "age": 23,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Chaiyawat Buran",
       "pos": "MF",
       "age": 30,
       "nat": "THA",
       "num": 26
      },
      {
       "n": "Lucas Tocantins",
       "pos": "MF",
       "age": 32,
       "nat": "BRA",
       "num": 27
      },
      {
       "n": "Tanapat Hongkhaio",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Noboru Shimura",
       "pos": "DF",
       "age": 33,
       "nat": "JPN",
       "num": 33
      },
      {
       "n": "Sarawut Konglarp",
       "pos": "GK",
       "age": 39,
       "nat": "THA",
       "num": 35
      },
      {
       "n": "Peerawat Akkratum",
       "pos": "DF",
       "age": 28,
       "nat": "THA",
       "num": 36
      },
      {
       "n": "Natthakit Phosri",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 38
      },
      {
       "n": "Rangsiman Khemmung",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 40
      },
      {
       "n": "Worachit Kanitsribampen",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 44
      },
      {
       "n": "Sittha Boonlha",
       "pos": "MF",
       "age": 22,
       "nat": "THA",
       "num": 47
      },
      {
       "n": "Michael Falkesgaard",
       "pos": "GK",
       "age": 35,
       "nat": "PHI",
       "num": 93
      },
      {
       "n": "Chaiyaphon Otton",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": null
      },
      {
       "n": "Manuel Bihr",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": null
      },
      {
       "n": "Jakkaphan Kaewprom",
       "pos": "MF",
       "age": 38,
       "nat": "THA",
       "num": null
      },
      {
       "n": "Sorawat Phosaman",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": null
      },
      {
       "n": "Nitipong Selanon",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": null
      }
     ]
    },
    {
     "id": "prachuap",
     "name": "PT Prachuap",
     "short": "PTP",
     "city": "Prachuap Khiri Khan",
     "stadium": "Prachuap Khiri Khan Province Stadium",
     "cap": 5000,
     "logo": "assets/logos/tha-prachuap.png",
     "rep": 65,
     "colors": [
      "#EC6A2C",
      "#000000"
     ],
     "players": [
      {
       "n": "Rattanai Songsangchan",
       "pos": "GK",
       "age": 31,
       "nat": "THA",
       "num": 1
      },
      {
       "n": "Oussama Thiangkham",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Bernardo Vilar",
       "pos": "DF",
       "age": 28,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Adrian Ugelvik",
       "pos": "DF",
       "age": 25,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Airton",
       "pos": "DF",
       "age": 36,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Saharat Kanyaroj",
       "pos": "MF",
       "age": 32,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Lee Jeong-hyeop",
       "pos": "FW",
       "age": 35,
       "nat": "KOR",
       "num": 9
      },
      {
       "n": "Tauã",
       "pos": "FW",
       "age": 32,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Iklas Sanron",
       "pos": "FW",
       "age": 22,
       "nat": "THA",
       "num": 11
      },
      {
       "n": "Koki Tsukagawa",
       "pos": "MF",
       "age": 32,
       "nat": "JPN",
       "num": 14
      },
      {
       "n": "Jesper Nyholm",
       "pos": "DF",
       "age": 33,
       "nat": "PHI",
       "num": 15
      },
      {
       "n": "Méndez",
       "pos": "FW",
       "age": null,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Soponwit Rakyart",
       "pos": "GK",
       "age": 25,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Prommin Pinkeaw",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Michel",
       "pos": "FW",
       "age": 29,
       "nat": "BRA",
       "num": 20
      },
      {
       "n": "Apisit Sorada",
       "pos": "DF",
       "age": 29,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Kannarin Thawornsak",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Zopfan Sanron",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 28
      },
      {
       "n": "Jittiphat Wasungnoen",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Wattanachai Srathongjan",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Chaowat Veerachat",
       "pos": "MF",
       "age": 30,
       "nat": "THA",
       "num": 40
      },
      {
       "n": "Phanthamit Praphanth",
       "pos": "FW",
       "age": 23,
       "nat": "THA",
       "num": 41
      },
      {
       "n": "Wuttikai Sritong",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 44
      },
      {
       "n": "Chitsanuphong Phimpsang",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 47
      },
      {
       "n": "Jehhanafee Mamah",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 48
      },
      {
       "n": "Wanchat Chosong",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 66
      },
      {
       "n": "Nick Taylor",
       "pos": "MF",
       "age": 28,
       "nat": "CAM",
       "num": 67
      },
      {
       "n": "Prasit Jantum",
       "pos": "MF",
       "age": 31,
       "nat": "THA",
       "num": 70
      },
      {
       "n": "Phon-Ek Jensen",
       "pos": "DF",
       "age": 23,
       "nat": "THA",
       "num": 74
      },
      {
       "n": "Jiraphan Phasukhan",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 88
      }
     ]
    },
    {
     "id": "ratchaburi",
     "name": "Ratchaburi",
     "short": "RAT",
     "city": "Ratchaburi",
     "stadium": "Dragon Solar Park",
     "cap": 10000,
     "logo": "assets/logos/tha-ratchaburi.png",
     "rep": 70,
     "colors": [
      "#FB5503",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Gabriel Mutombo",
       "pos": "DF",
       "age": 30,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Sidcley",
       "pos": "DF",
       "age": 33,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Jonathan Khemdee",
       "pos": "DF",
       "age": 24,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Daniel Ting",
       "pos": "DF",
       "age": 34,
       "nat": "MAS",
       "num": 5
      },
      {
       "n": "Tana",
       "pos": "MF",
       "age": 36,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Denílson",
       "pos": "FW",
       "age": 31,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Thanawat Suengchitthawon",
       "pos": "MF",
       "age": 26,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Gleyson",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Negueba",
       "pos": "FW",
       "age": 34,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Roque Mesa",
       "pos": "MF",
       "age": 37,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Adisorn Promrak",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 15
      },
      {
       "n": "Siwakorn Jakkuprasat",
       "pos": "MF",
       "age": 34,
       "nat": "THA",
       "num": 16
      },
      {
       "n": "Teeraphol Yoryoei",
       "pos": "MF",
       "age": 32,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Suporn Peenagatapho",
       "pos": "DF",
       "age": 31,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Kevin Deeromram",
       "pos": "DF",
       "age": 29,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Jaroensak Wonggorn",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Jesse Curran",
       "pos": "MF",
       "age": 30,
       "nat": "PHI",
       "num": 27
      },
      {
       "n": "Thossawat Limwannasathian",
       "pos": "MF",
       "age": 33,
       "nat": "THA",
       "num": 28
      },
      {
       "n": "Kiatisak Jiamudom",
       "pos": "DF",
       "age": 31,
       "nat": "THA",
       "num": 29
      },
      {
       "n": "Pethey Promjan",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 33
      },
      {
       "n": "Kritsananon Srisuwan",
       "pos": "MF",
       "age": 31,
       "nat": "THA",
       "num": 37
      },
      {
       "n": "Atituch Chankar",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Perapong Watjanapayon",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 46
      },
      {
       "n": "Faiq Bolkiah",
       "pos": "MF",
       "age": 28,
       "nat": "BRU",
       "num": 77
      },
      {
       "n": "Chotipat Poomkaew",
       "pos": "MF",
       "age": 28,
       "nat": "THA",
       "num": 88
      },
      {
       "n": "Njiva Rakotoharimalala",
       "pos": "MF",
       "age": 34,
       "nat": "MAD",
       "num": 89
      },
      {
       "n": "Ukrit Wongmeema",
       "pos": "GK",
       "age": 35,
       "nat": "THA",
       "num": 97
      },
      {
       "n": "Kampol Pathomakkakul",
       "pos": "GK",
       "age": 34,
       "nat": "THA",
       "num": 99
      },
      {
       "n": "Sorawit Panthong",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": null
      }
     ]
    },
    {
     "id": "rayong",
     "name": "Rayong",
     "short": "RAY",
     "city": "Rayong",
     "stadium": "Rayong Province Stadium",
     "cap": 7500,
     "logo": "assets/logos/tha-rayong.png",
     "rep": 63,
     "colors": [
      "#104EC4",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Wasusiwakit Phusirit",
       "pos": "DF",
       "age": 34,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "João Afonso",
       "pos": "MF",
       "age": 31,
       "nat": "BRA",
       "num": 6
      },
      {
       "n": "Mehti Sarakham",
       "pos": "FW",
       "age": 27,
       "nat": "THA",
       "num": 7
      },
      {
       "n": "Keven Alemán",
       "pos": "MF",
       "age": 32,
       "nat": "CAN",
       "num": 8
      },
      {
       "n": "Somkaet Kunmee",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 10
      },
      {
       "n": "Saharat Pongsuwan",
       "pos": "DF",
       "age": 30,
       "nat": "THA",
       "num": 11
      },
      {
       "n": "Thanphisit Hempandan",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 13
      },
      {
       "n": "Stefan Cebara",
       "pos": "DF",
       "age": 35,
       "nat": "CAN",
       "num": 14
      },
      {
       "n": "Saharat Sontisawat",
       "pos": "MF",
       "age": 28,
       "nat": "THA",
       "num": 15
      },
      {
       "n": "Stênio Júnior",
       "pos": "FW",
       "age": 35,
       "nat": "BRA",
       "num": 18
      },
      {
       "n": "Supawit Romphopak",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Leonardo Justiniano",
       "pos": "DF",
       "age": null,
       "nat": "BOL",
       "num": 20
      },
      {
       "n": "Seksan Ratree",
       "pos": "MF",
       "age": 23,
       "nat": "THA",
       "num": 22
      },
      {
       "n": "Maxx Creevey",
       "pos": "DF",
       "age": 31,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Jaturapat Sattham",
       "pos": "DF",
       "age": 27,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Anon Amornlerdsak",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Wichaya Gantong",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 30
      },
      {
       "n": "Parkin Harape",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 31
      },
      {
       "n": "Kritsada Nontharat",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 35
      },
      {
       "n": "Worawut Srisupha",
       "pos": "GK",
       "age": 34,
       "nat": "THA",
       "num": 36
      },
      {
       "n": "Ryoma Ito",
       "pos": "FW",
       "age": null,
       "nat": "JPN",
       "num": 41
      },
      {
       "n": "Ketanuson Junrung",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 50
      },
      {
       "n": "Chainarong Boonkerd",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 54
      },
      {
       "n": "Nonthawat Bathong",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 66
      },
      {
       "n": "Porrameth Ittiprasert",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 74
      },
      {
       "n": "Wattanapong Withunat",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 80
      },
      {
       "n": "Manuel Ott",
       "pos": "MF",
       "age": 34,
       "nat": "PHI",
       "num": 88
      },
      {
       "n": "Peerapat Kaminthong",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 90
      },
      {
       "n": "Weslen Júnior",
       "pos": "FW",
       "age": 27,
       "nat": "BRA",
       "num": 99
      }
     ]
    },
    {
     "id": "sukhothai",
     "name": "Sukhothai",
     "short": "SUK",
     "city": "Sukhothai",
     "stadium": "Thalay Luang Stadium",
     "cap": 8020,
     "logo": "assets/logos/tha-sukhothai.png",
     "rep": 63,
     "colors": [
      "#801322",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Surawich Logarwit",
       "pos": "DF",
       "age": 33,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Pattarapon Suksakit",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 3
      },
      {
       "n": "Romeu",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Lursan Thiamrat",
       "pos": "MF",
       "age": 35,
       "nat": "THA",
       "num": 7
      },
      {
       "n": "Ratchanat Aranpiroj",
       "pos": "MF",
       "age": 30,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "João Paredes",
       "pos": "FW",
       "age": 30,
       "nat": "POR",
       "num": 9
      },
      {
       "n": "John Baggio",
       "pos": "FW",
       "age": 35,
       "nat": "MAD",
       "num": 10
      },
      {
       "n": "Gildo",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Saringkan Promsupa",
       "pos": "DF",
       "age": 29,
       "nat": "THA",
       "num": 15
      },
      {
       "n": "Phanuphong Sunon",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 16
      },
      {
       "n": "Tassanapong Muaddarak",
       "pos": "DF",
       "age": 35,
       "nat": "THA",
       "num": 17
      },
      {
       "n": "Supazin Hnupichai",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Pharadon Phatthaphon",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Nalu Jandke",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 20
      },
      {
       "n": "Apichart Denman",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Sarawut Kanlayanabandit",
       "pos": "DF",
       "age": 35,
       "nat": "THA",
       "num": 22
      },
      {
       "n": "Phattharaphon Jansuwan",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Chaiyaphon Otton",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 25
      },
      {
       "n": "Thiti Thumporn",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Thitikit Samerjai",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 28
      },
      {
       "n": "Phiraphat Khamphaeng",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 29
      },
      {
       "n": "Siroch Chatthong",
       "pos": "FW",
       "age": 34,
       "nat": "THA",
       "num": 35
      },
      {
       "n": "Athirat Jantrapho",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 39
      },
      {
       "n": "Mateusinho",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 70
      },
      {
       "n": "Cláudio",
       "pos": "DF",
       "age": null,
       "nat": "BRA",
       "num": 93
      },
      {
       "n": "Lucas Barreto",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 95
      },
      {
       "n": "Kittipun Saensuk",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 99
      }
     ]
    },
    {
     "id": "uthaithani",
     "name": "Uthai Thani",
     "short": "UTH",
     "city": "Uthai Thani",
     "stadium": "Uthai Thani Province Stadium",
     "cap": 5500,
     "logo": "assets/logos/tha-uthaithani.png",
     "rep": 62,
     "colors": [
      "#FF0000",
      "#000000"
     ],
     "players": [
      {
       "n": "Thanakorn Waiyawut",
       "pos": "GK",
       "age": null,
       "nat": "",
       "num": 1
      },
      {
       "n": "Martin Angha",
       "pos": "DF",
       "age": 32,
       "nat": "SWI",
       "num": 2
      },
      {
       "n": "Possawee Muanmart",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Marcelo Djaló",
       "pos": "DF",
       "age": 33,
       "nat": "GNB",
       "num": 5
      },
      {
       "n": "Soe Moe Kyaw",
       "pos": "DF",
       "age": 27,
       "nat": "MYA",
       "num": 6
      },
      {
       "n": "Mo Eisa",
       "pos": "FW",
       "age": 32,
       "nat": "SDN",
       "num": 7
      },
      {
       "n": "William Weidersjö",
       "pos": "MF",
       "age": 25,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Ben Davis",
       "pos": "MF",
       "age": 26,
       "nat": "THA",
       "num": 10
      },
      {
       "n": "Sumanya Purisai",
       "pos": "MF",
       "age": 40,
       "nat": "THA",
       "num": 11
      },
      {
       "n": "Amornthep Muangdee",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 14
      },
      {
       "n": "Jakkit Wachpirom",
       "pos": "MF",
       "age": 29,
       "nat": "THA",
       "num": 17
      },
      {
       "n": "Boonyakait Wongsajaem",
       "pos": "GK",
       "age": 32,
       "nat": "THA",
       "num": 18
      },
      {
       "n": "Wattana Playnum",
       "pos": "MF",
       "age": 37,
       "nat": "THA",
       "num": 19
      },
      {
       "n": "Nonthaphat Naksawad",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 20
      },
      {
       "n": "Sirimongkol Rattanapoom",
       "pos": "MF",
       "age": 24,
       "nat": "THA",
       "num": 21
      },
      {
       "n": "Kelvin Oliveira",
       "pos": "FW",
       "age": 33,
       "nat": "BRA",
       "num": 22
      },
      {
       "n": "Narakorn Noomchansakul",
       "pos": "MF",
       "age": 27,
       "nat": "THA",
       "num": 23
      },
      {
       "n": "Worawut Sukhuna",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 24
      },
      {
       "n": "Chirawat Wangthaphan",
       "pos": "GK",
       "age": 28,
       "nat": "THA",
       "num": 26
      },
      {
       "n": "James Beresford",
       "pos": "DF",
       "age": 24,
       "nat": "THA",
       "num": 27
      },
      {
       "n": "Harhys Stewart",
       "pos": "MF",
       "age": 25,
       "nat": "SIN",
       "num": 30
      },
      {
       "n": "Airfan Doloh",
       "pos": "MF",
       "age": 25,
       "nat": "THA",
       "num": 62
      },
      {
       "n": "Thitathorn Aksornsri",
       "pos": "DF",
       "age": 29,
       "nat": "THA",
       "num": 65
      },
      {
       "n": "Pavarit Boonmalert",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 67
      },
      {
       "n": "Leandro Ribeiro",
       "pos": "FW",
       "age": 31,
       "nat": "BRA",
       "num": 70
      },
      {
       "n": "Kristofer Ryberg",
       "pos": "MF",
       "age": null,
       "nat": "THA",
       "num": 71
      },
      {
       "n": "Danai James Smart",
       "pos": "FW",
       "age": null,
       "nat": "THA",
       "num": 77
      },
      {
       "n": "Christian Gomis",
       "pos": "DF",
       "age": 28,
       "nat": "FRA",
       "num": 78
      },
      {
       "n": "Thanison Paibulkijcharoen",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 82
      },
      {
       "n": "Atikun Mheetuam",
       "pos": "MF",
       "age": 31,
       "nat": "THA",
       "num": 92
      }
     ]
    }
   ]
  },
  {
   "id": "vie",
   "name": "Vietnam",
   "currency": "VND",
   "rate": 0.62,
   "league": {
    "id": "vie1",
    "name": "V.League 1",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 4,
    "u21Rule": "",
    "transferWindows": [
     [
      6,
      1,
      8,
      31
     ],
     [
      1,
      1,
      1,
      31
     ]
    ],
    "squadLimit": 30,
    "promo": 0,
    "releg": 2,
    "continental": {
     "aclElite": 1,
     "aclTwo": 1,
     "asean": 2
    }
   },
   "clubs": [
    {
     "id": "becamexhcmc",
     "name": "Becamex Ho Chi Minh City",
     "short": "BHCM",
     "city": "Ho Chi Minh City",
     "stadium": "Gò Đậu Stadium",
     "cap": 13035,
     "logo": "assets/logos/vie-becamexhcmc.png",
     "rep": 62,
     "colors": [
      "#8904B4",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Trần Nhật Hà",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Ngô Tùng Quốc",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 2
      },
      {
       "n": "Trần Hoàng Bảo",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 3
      },
      {
       "n": "Adriano Schmidt",
       "pos": "DF",
       "age": 32,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Hugo Alves",
       "pos": "MF",
       "age": null,
       "nat": "POR",
       "num": 6
      },
      {
       "n": "Nguyễn Trần Việt Cường",
       "pos": "FW",
       "age": 25,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Phan Thanh Hậu",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Lê Minh Bình",
       "pos": "FW",
       "age": 27,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Võ Hoàng Minh Khoa",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 10
      },
      {
       "n": "Bùi Vĩ Hào",
       "pos": "FW",
       "age": 23,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Trần Hoàng Hưng",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 12
      },
      {
       "n": "Cao Quốc Khánh",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Nguyễn Thành Nhân",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Hồ Tuấn Tài",
       "pos": "FW",
       "age": 31,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Đoàn Tuấn Cảnh",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Nguyễn Trọng Hùng",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Trần Đình Khương",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Miloš Zlatković",
       "pos": "DF",
       "age": 29,
       "nat": "SRB",
       "num": 24
      },
      {
       "n": "Trần Minh Toàn",
       "pos": "GK",
       "age": 30,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Nguyễn Khắc Vũ",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Nguyễn Văn Anh",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Huỳnh Thế Hiếu",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Nguyễn Văn Công",
       "pos": "GK",
       "age": 34,
       "nat": "VIE",
       "num": 30
      },
      {
       "n": "Nguyễn Thành Kiên",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 33
      },
      {
       "n": "Phan Nhật Thanh Long",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 38
      },
      {
       "n": "Geoffrey Kizito",
       "pos": "MF",
       "age": 33,
       "nat": "UGA",
       "num": 39
      },
      {
       "n": "Elisha Sam",
       "pos": "FW",
       "age": 29,
       "nat": "BEL",
       "num": 72
      },
      {
       "n": "Hồ Tấn Tài",
       "pos": "DF",
       "age": 29,
       "nat": "VIE",
       "num": 77
      },
      {
       "n": "Mạc Hồng Quân",
       "pos": "MF",
       "age": 34,
       "nat": "VIE",
       "num": 88
      },
      {
       "n": "Nguyễn Trọng Phú",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 89
      },
      {
       "n": "Ugochukwu Oduenyi",
       "pos": "FW",
       "age": 30,
       "nat": "NGA",
       "num": 94
      }
     ]
    },
    {
     "id": "cahcmc",
     "name": "Cong An Ho Chi Minh City",
     "short": "CAHC",
     "city": "Ho Chi Minh City",
     "stadium": "Thống Nhất Stadium",
     "cap": 14400,
     "logo": "assets/logos/vie-cahcmc.png",
     "rep": 67,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Nguyễn Tân",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Matheus Felipe",
       "pos": "DF",
       "age": null,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Lê Khả Đức",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Võ Huy Toàn",
       "pos": "MF",
       "age": 33,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Peter Makrillos",
       "pos": "MF",
       "age": 31,
       "nat": "AUS",
       "num": 7
      },
      {
       "n": "Đinh Thanh Bình",
       "pos": "FW",
       "age": 28,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Raphael Utzig",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Tẩy Văn Toàn",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Phạm Văn Luân",
       "pos": "MF",
       "age": 27,
       "nat": "VIE",
       "num": 12
      },
      {
       "n": "Khổng Minh Gia Bảo",
       "pos": "DF",
       "age": 26,
       "nat": "VIE",
       "num": 13
      },
      {
       "n": "Endrick",
       "pos": "MF",
       "age": 31,
       "nat": "MAS",
       "num": 14
      },
      {
       "n": "Phạm Đức Huy",
       "pos": "MF",
       "age": 31,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Võ Minh Trọng",
       "pos": "DF",
       "age": 25,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Bùi Ngọc Long",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Nguyễn Thái Quốc Cường",
       "pos": "MF",
       "age": 22,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Võ Hữu Việt Hoàng",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Đào Quốc Gia",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Nguyễn Tiến Linh",
       "pos": "FW",
       "age": 29,
       "nat": "VIE",
       "num": 22
      },
      {
       "n": "Đặng Văn Lắm",
       "pos": "MF",
       "age": 27,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Trần Văn Tiến",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Ngô Đăng Khoa",
       "pos": "FW",
       "age": 20,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Bùi Văn Bình",
       "pos": "FW",
       "age": 22,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Trần Hoàng Phúc",
       "pos": "DF",
       "age": 25,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Lê Quang Hùng",
       "pos": "DF",
       "age": 34,
       "nat": "VIE",
       "num": 34
      },
      {
       "n": "Dương Văn Hào",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 36
      },
      {
       "n": "Nguyễn Đức Phú",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 39
      },
      {
       "n": "Lee Williams",
       "pos": "FW",
       "age": 19,
       "nat": "ENG",
       "num": 66
      },
      {
       "n": "Nguyễn Mạnh Cường",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 67
      },
      {
       "n": "Mạch Ngọc Hà",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 68
      },
      {
       "n": "Le Giang Patrik",
       "pos": "GK",
       "age": 34,
       "nat": "SVK",
       "num": 89
      },
      {
       "n": "Trần Mạnh Cường",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 90
      }
     ]
    },
    {
     "id": "thanhhoa",
     "name": "Dong A Thanh Hoa",
     "short": "DATH",
     "city": "Thanh Hoa",
     "stadium": "Thanh Hóa Stadium",
     "cap": 12000,
     "logo": "assets/logos/vie-thanhhoa.png",
     "rep": 66,
     "colors": [
      "#FFD300",
      "#000000"
     ],
     "players": [
      {
       "n": "Lục Xuân Hưng",
       "pos": "DF",
       "age": 31,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Huỳnh Minh Đoàn",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Nguyễn Bá Tiến",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Amar Ćatić",
       "pos": "FW",
       "age": 27,
       "nat": "BIH",
       "num": 8
      },
      {
       "n": "Lê Văn Thắng",
       "pos": "FW",
       "age": 36,
       "nat": "VIE",
       "num": 10
      },
      {
       "n": "Rimario Gordon",
       "pos": "FW",
       "age": null,
       "nat": "JAM",
       "num": 11
      },
      {
       "n": "Trương Thanh Nam",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Trịnh Văn Lợi",
       "pos": "DF",
       "age": 31,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Nguyễn Đình Huyên",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Nguyễn Văn Tùng",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Nguyễn Hữu Dũng",
       "pos": "MF",
       "age": 31,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Lê Quốc Phương",
       "pos": "MF",
       "age": 35,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Trần Ngọc Quý",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Damoth Thongkhamsavath",
       "pos": "MF",
       "age": 22,
       "nat": "LAO",
       "num": 22
      },
      {
       "n": "Phạm Trùm Tỉnh",
       "pos": "MF",
       "age": 31,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Nguyễn Ngọc Mỹ",
       "pos": "FW",
       "age": 22,
       "nat": "VIE",
       "num": 24
      },
      {
       "n": "Ngô Đức Hoàng",
       "pos": "MF",
       "age": 24,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Matías Moldskred Belli",
       "pos": "MF",
       "age": 29,
       "nat": "NIC",
       "num": 27
      },
      {
       "n": "Đoàn Ngọc Hà",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Y Êli Niê",
       "pos": "GK",
       "age": 25,
       "nat": "VIE",
       "num": 30
      },
      {
       "n": "Doãn Ngọc Tân",
       "pos": "MF",
       "age": 32,
       "nat": "VIE",
       "num": 34
      },
      {
       "n": "Lê Văn Hưng",
       "pos": "DF",
       "age": 26,
       "nat": "VIE",
       "num": 43
      },
      {
       "n": "Trịnh Xuân Hoàng",
       "pos": "GK",
       "age": 26,
       "nat": "VIE",
       "num": 67
      },
      {
       "n": "Lê Văn Hoàn",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 75
      },
      {
       "n": "Odilzhon Abdurakhmanov",
       "pos": "MF",
       "age": 30,
       "nat": "KGZ",
       "num": 77
      },
      {
       "n": "Lê Anh Tuấn",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 93
      }
     ]
    },
    {
     "id": "haiphong",
     "name": "Haiphong",
     "short": "HAI",
     "city": "Haiphong",
     "stadium": "Lạch Tray Stadium",
     "cap": 30000,
     "logo": "assets/logos/vie-haiphong.png",
     "rep": 68,
     "colors": [
      "#DD0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Nguyễn Đình Triệu",
       "pos": "GK",
       "age": 35,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Đàm Tiến Dũng",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 4
      },
      {
       "n": "Nguyễn Hữu Nam",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Camilo Vasconcelos",
       "pos": "MF",
       "age": 21,
       "nat": "CAN",
       "num": 10
      },
      {
       "n": "Hồ Minh Dĩ",
       "pos": "MF",
       "age": 28,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Phạm Hoài Dương",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 13
      },
      {
       "n": "Nguyễn Thái Học",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Nguyễn Xuân Nam",
       "pos": "FW",
       "age": 32,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Bùi Tiến Dụng",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Phạm Trung Hiếu",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Vũ Hoàng Thảo",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Lê Mạnh Dũng",
       "pos": "MF",
       "age": 32,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Ngô Văn Bắc",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Nguyễn Nhật Minh",
       "pos": "DF",
       "age": 23,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Nguyễn Văn Minh",
       "pos": "DF",
       "age": 27,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Lương Hoàng Nam",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 30
      },
      {
       "n": "Nguyễn Hữu Thái Bảo",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 31
      },
      {
       "n": "Phạm Thành Long",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 32
      },
      {
       "n": "Vũ Quốc Anh",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 34
      },
      {
       "n": "Phạm Văn Luân",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 36
      },
      {
       "n": "Jucie Lupeta",
       "pos": "FW",
       "age": 33,
       "nat": "POR",
       "num": 42
      },
      {
       "n": "Nguyễn Thành Đồng",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 45
      },
      {
       "n": "Nguyễn Hữu Sơn",
       "pos": "MF",
       "age": 30,
       "nat": "VIE",
       "num": 77
      },
      {
       "n": "Nguyễn Tuấn Anh",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 79
      },
      {
       "n": "Luiz Antônio",
       "pos": "MF",
       "age": 35,
       "nat": "BRA",
       "num": 88
      },
      {
       "n": "Joel Tagueu",
       "pos": "FW",
       "age": 33,
       "nat": "CMR",
       "num": 95
      },
      {
       "n": "Triệu Việt Hưng",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 97
      },
      {
       "n": "Hoàng Thế Tài",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 98
      },
      {
       "n": "Jourdaine Fletcher",
       "pos": "FW",
       "age": 29,
       "nat": "JAM",
       "num": 99
      }
     ]
    },
    {
     "id": "cahanoi",
     "name": "Cong An Hanoi",
     "short": "CAHN",
     "city": "Hanoi",
     "stadium": "Hàng Đẫy Stadium",
     "cap": 22500,
     "logo": "assets/logos/vie-cahanoi.png",
     "rep": 74,
     "colors": [
      "#003895",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Nguyễn Filip",
       "pos": "GK",
       "age": 34,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Hugo Gomes",
       "pos": "DF",
       "age": 31,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Đoàn Văn Hậu",
       "pos": "DF",
       "age": 27,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Stefan Mauk",
       "pos": "MF",
       "age": 31,
       "nat": "AUS",
       "num": 6
      },
      {
       "n": "Cao Pendant Quang Vinh",
       "pos": "DF",
       "age": 29,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Vitão",
       "pos": "MF",
       "age": 32,
       "nat": "BRA",
       "num": 8
      },
      {
       "n": "Nguyễn Đình Bắc",
       "pos": "FW",
       "age": 22,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Léo Artur",
       "pos": "FW",
       "age": 31,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Lê Phạm Thành Long",
       "pos": "MF",
       "age": 30,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Hoàng Văn Toản",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 12
      },
      {
       "n": "Bùi Xuân Thịnh",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Vũ Văn Thanh",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Trần Đình Tiến",
       "pos": "MF",
       "age": 28,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Nguyễn Quang Hải",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Phan Văn Đức",
       "pos": "FW",
       "age": 30,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Trần Đình Trọng",
       "pos": "DF",
       "age": 29,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Phạm Minh Phúc",
       "pos": "MF",
       "age": 22,
       "nat": "VIE",
       "num": 22
      },
      {
       "n": "Vũ Thành Vinh",
       "pos": "GK",
       "age": 21,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Trần Đình Minh Hoàng",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Hà Văn Phương",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Brandon Ly",
       "pos": "MF",
       "age": 21,
       "nat": "IRL",
       "num": 27
      },
      {
       "n": "Nguyễn Văn Đức",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Rogério Alves",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 30
      },
      {
       "n": "Vũ Tuyên Quang",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 32
      },
      {
       "n": "Hoàng Trung Anh",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 36
      },
      {
       "n": "Leygley Adou",
       "pos": "DF",
       "age": 29,
       "nat": "FRA",
       "num": 38
      },
      {
       "n": "Trần Đức Nam",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 55
      },
      {
       "n": "Bùi Hoàng Việt Anh",
       "pos": "DF",
       "age": 27,
       "nat": "VIE",
       "num": 68
      },
      {
       "n": "Alan Grafite",
       "pos": "FW",
       "age": 28,
       "nat": "BRA",
       "num": 72
      },
      {
       "n": "Lê Văn Đô",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 88
      }
     ]
    },
    {
     "id": "hanoi",
     "name": "Hanoi FC",
     "short": "HAN",
     "city": "Hanoi",
     "stadium": "Hàng Đẫy Stadium",
     "cap": 22500,
     "logo": "assets/logos/vie-hanoi.png",
     "rep": 73,
     "colors": [
      "#5F04B4",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Quan Văn Chuẩn",
       "pos": "GK",
       "age": 25,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Đỗ Duy Mạnh",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 2
      },
      {
       "n": "Nguyễn Văn Hoàng",
       "pos": "GK",
       "age": 31,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Phạm Xuân Mạnh",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Đậu Văn Toàn",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Phạm Tuấn Hải",
       "pos": "FW",
       "age": 28,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Nguyễn Văn Quyết",
       "pos": "FW",
       "age": 35,
       "nat": "VIE",
       "num": 10
      },
      {
       "n": "Đỗ Hoàng Hên",
       "pos": "MF",
       "age": 32,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Nguyễn Hai Long",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Nguyễn Thành Chung",
       "pos": "DF",
       "age": 29,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Nguyễn Văn Trường",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Vũ Đình Hai",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Nguyễn Công Nhật",
       "pos": "DF",
       "age": 33,
       "nat": "VIE",
       "num": 22
      },
      {
       "n": "Nguyễn Văn Tùng",
       "pos": "FW",
       "age": 25,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Lê Xuân Tú",
       "pos": "FW",
       "age": 27,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Nguyễn Xuân Kiên",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Nguyễn Duy Dũng",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Nguyễn Anh Tiệp",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 33
      },
      {
       "n": "Adriel",
       "pos": "DF",
       "age": 29,
       "nat": "BRA",
       "num": 35
      },
      {
       "n": "Lê Văn Xuân",
       "pos": "DF",
       "age": 27,
       "nat": "VIE",
       "num": 45
      },
      {
       "n": "Phạm Đình Hải",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 66
      },
      {
       "n": "Trần Văn Thắng",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 67
      },
      {
       "n": "Vũ Tiến Long",
       "pos": "DF",
       "age": 24,
       "nat": "VIE",
       "num": 68
      },
      {
       "n": "David Fisher",
       "pos": "FW",
       "age": 25,
       "nat": "ENG",
       "num": 77
      },
      {
       "n": "Luiz Fernando",
       "pos": "FW",
       "age": 29,
       "nat": "BRA",
       "num": 80
      },
      {
       "n": "Đỗ Hùng Dũng",
       "pos": "MF",
       "age": 33,
       "nat": "VIE",
       "num": 88
      },
      {
       "n": "Nguyễn Hà Anh Tuấn",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 92
      },
      {
       "n": "Daniel Passira",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 99
      }
     ]
    },
    {
     "id": "viettel",
     "name": "The Cong-Viettel",
     "short": "VT",
     "city": "Hanoi",
     "stadium": "Mỹ Đình National Stadium",
     "cap": 40200,
     "logo": "assets/logos/vie-viettel.png",
     "rep": 72,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Ngô Xuân Sơn",
       "pos": "GK",
       "age": 29,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Kyle Colonna",
       "pos": "DF",
       "age": 27,
       "nat": "USA",
       "num": 2
      },
      {
       "n": "Nguyễn Thanh Bình",
       "pos": "DF",
       "age": 26,
       "nat": "VIE",
       "num": 3
      },
      {
       "n": "Bùi Tiến Dũng",
       "pos": "DF",
       "age": 31,
       "nat": "VIE",
       "num": 4
      },
      {
       "n": "Nguyễn Minh Tùng",
       "pos": "DF",
       "age": 34,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Nguyễn Công Phương",
       "pos": "MF",
       "age": 20,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Trần Danh Trung",
       "pos": "FW",
       "age": 26,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Nguyễn Hữu Thắng",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Lucão do Break",
       "pos": "FW",
       "age": 35,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Pedro Henrique",
       "pos": "FW",
       "age": 29,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Khuất Văn Khang",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Phan Tuấn Tài",
       "pos": "DF",
       "age": 25,
       "nat": "VIE",
       "num": 12
      },
      {
       "n": "Paulinho Curuá",
       "pos": "MF",
       "age": 29,
       "nat": "BRA",
       "num": 14
      },
      {
       "n": "Đặng Tuấn Phong",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Lê Quốc Nhật Nam",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Nguyễn Đức Hoàng Minh",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Đinh Viết Tú",
       "pos": "DF",
       "age": 34,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Đinh Xuân Tiến",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Đào Văn Nam",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Vũ Văn Quyết",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Duong Thanh Tung",
       "pos": "MF",
       "age": 27,
       "nat": "CZE",
       "num": 22
      },
      {
       "n": "Nhâm Mạnh Dũng",
       "pos": "FW",
       "age": 26,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Wesley Natã",
       "pos": "MF",
       "age": 31,
       "nat": "BRA",
       "num": 25
      },
      {
       "n": "Bùi Văn Đức",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Nguyễn Văn Việt",
       "pos": "GK",
       "age": 24,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Đặng Văn Trâm",
       "pos": "MF",
       "age": 31,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Nguyễn Hoàng Khanh",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 30
      },
      {
       "n": "Phạm Văn Phong",
       "pos": "GK",
       "age": 33,
       "nat": "VIE",
       "num": 36
      },
      {
       "n": "Damian Vu Thanh",
       "pos": "MF",
       "age": 23,
       "nat": "POL",
       "num": 66
      },
      {
       "n": "Nguyễn Ngọc Tú",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 77
      },
      {
       "n": "Nguyễn Văn Tú",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 88
      }
     ]
    },
    {
     "id": "hagl",
     "name": "Hoang Anh Gia Lai",
     "short": "HAGL",
     "city": "Gia Lai",
     "stadium": "Pleiku Stadium",
     "cap": 12000,
     "logo": "assets/logos/vie-hagl.png",
     "rep": 64,
     "colors": [
      "#FF7F00",
      "#964B00"
     ],
     "players": [
      {
       "n": "Tô Minh Lộc",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 3
      },
      {
       "n": "Đinh Quang Kiệt",
       "pos": "DF",
       "age": 19,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Trần Thanh Sơn",
       "pos": "MF",
       "age": 28,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Nguyễn Thanh Nhân",
       "pos": "DF",
       "age": 26,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Gabriel Conceição",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Marciel",
       "pos": "MF",
       "age": 31,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Võ Đình Lâm",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Nguyễn Minh Tâm",
       "pos": "FW",
       "age": 21,
       "nat": "VIE",
       "num": 12
      },
      {
       "n": "Nguyễn Văn Triệu",
       "pos": "DF",
       "age": 23,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Trần Gia Bảo",
       "pos": "FW",
       "age": 18,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Lương Thanh Ngọc Lâm",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Nguyễn Duy Tâm",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Cao Hoàng Minh",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Trần Thanh Tú",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Hoàng Vĩnh Nguyên",
       "pos": "MF",
       "age": 24,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Trần Trung Kiên",
       "pos": "GK",
       "age": 23,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Môi Sê",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Huỳnh Tuấn Vũ",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Nguyễn Hữu Anh Tài",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Júnior Batista",
       "pos": "FW",
       "age": 33,
       "nat": "BRA",
       "num": 29
      },
      {
       "n": "Jairo",
       "pos": "DF",
       "age": 33,
       "nat": "BRA",
       "num": 33
      },
      {
       "n": "Lê Huy Kiệt",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 34
      },
      {
       "n": "Võ Phước Bảo",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 38
      },
      {
       "n": "Phong Chaloongphum",
       "pos": "GK",
       "age": null,
       "nat": "THA",
       "num": 49
      },
      {
       "n": "Nguyễn Thành Lợi",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 59
      },
      {
       "n": "Phan Du Học",
       "pos": "DF",
       "age": 25,
       "nat": "VIE",
       "num": 66
      },
      {
       "n": "Nguyễn Vũ Khang",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 69
      },
      {
       "n": "Ryan Ha",
       "pos": "FW",
       "age": 29,
       "nat": "FRA",
       "num": 77
      }
     ]
    },
    {
     "id": "hatinh",
     "name": "Hong Linh Ha Tinh",
     "short": "HLHT",
     "city": "Ha Tinh",
     "stadium": "Hà Tĩnh Stadium",
     "cap": 20000,
     "logo": "assets/logos/vie-hatinh.png",
     "rep": 65,
     "colors": [
      "#FF328A",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Nguyễn Thanh Tùng",
       "pos": "GK",
       "age": 28,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Nguyễn Văn Hạnh",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 3
      },
      {
       "n": "Joseph Onoja",
       "pos": "MF",
       "age": 28,
       "nat": "NGA",
       "num": 5
      },
      {
       "n": "Nguyễn Đức Việt",
       "pos": "MF",
       "age": 22,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Bùi Duy Thường",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Nguyễn Trọng Hoàng",
       "pos": "MF",
       "age": 37,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "João Pereira",
       "pos": "FW",
       "age": 29,
       "nat": "GNB",
       "num": 9
      },
      {
       "n": "Nguyễn Văn Hiệp",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Helerson",
       "pos": "DF",
       "age": 29,
       "nat": "BRA",
       "num": 12
      },
      {
       "n": "Lê Viktor",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Phạm Văn Long",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Trần Văn Bửu",
       "pos": "MF",
       "age": 28,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Vũ Quang Nam",
       "pos": "FW",
       "age": 34,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Đoàn Công Thành",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Huỳnh Tiến Đạt",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Nguyễn Văn Huy",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Nguyễn Hoàng Trung Nguyên",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 24
      },
      {
       "n": "Đinh Tuấn Tài",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Hồ Viết Đại",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Nguyễn Thế Hùng",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Dương Tùng Lâm",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Vũ Viết Triều",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 30
      },
      {
       "n": "Nguyễn Văn Khánh",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 37
      },
      {
       "n": "Võ Quốc Dân",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 38
      },
      {
       "n": "Huỳnh Tấn Tài",
       "pos": "MF",
       "age": 32,
       "nat": "VIE",
       "num": 39
      },
      {
       "n": "Nguyễn Mạnh Hưng",
       "pos": "DF",
       "age": 21,
       "nat": "VIE",
       "num": 66
      },
      {
       "n": "Nguyễn Anh Tuấn",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 68
      },
      {
       "n": "Mai Sỹ Hoàng",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 79
      },
      {
       "n": "Charles Atshimene",
       "pos": "FW",
       "age": 25,
       "nat": "NGA",
       "num": 90
      },
      {
       "n": "Võ Ngọc Cường",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 93
      },
      {
       "n": "Welder",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 94
      }
     ]
    },
    {
     "id": "ninhbinh",
     "name": "Ninh Binh",
     "short": "NIN",
     "city": "Ninh Binh",
     "stadium": "Ninh Bình Stadium",
     "cap": 25000,
     "logo": "assets/logos/vie-ninhbinh.png",
     "rep": 70,
     "colors": [
      "#000000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Đặng Văn Lâm",
       "pos": "GK",
       "age": 33,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Hoàng Thái Bình",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 2
      },
      {
       "n": "Patrick Marcelino",
       "pos": "DF",
       "age": 32,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Janclesio",
       "pos": "DF",
       "age": 33,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Fred Friday",
       "pos": "FW",
       "age": 31,
       "nat": "NGA",
       "num": 5
      },
      {
       "n": "Đỗ Thanh Thịnh",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Nguyễn Đức Chiến",
       "pos": "MF",
       "age": 28,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Trần Thành Trung",
       "pos": "MF",
       "age": 21,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Châu Ngọc Quang",
       "pos": "MF",
       "age": 30,
       "nat": "VIE",
       "num": 10
      },
      {
       "n": "Lê Văn Thuận",
       "pos": "MF",
       "age": 20,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Trần Bảo Toàn",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Nguyễn Lê Phát",
       "pos": "FW",
       "age": 19,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Lê Ngọc Bảo",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Phạm Gia Hưng",
       "pos": "FW",
       "age": 26,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Nguyễn Thái Sơn",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Quàng Thế Tài",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Lê Hải Đức",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "La Nguyễn Bảo Trung",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Nguyễn Hoàng Đức",
       "pos": "MF",
       "age": 28,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Nguyễn Trọng Long",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Trương Tiến Anh",
       "pos": "MF",
       "age": 27,
       "nat": "VIE",
       "num": 66
      },
      {
       "n": "Gustavo Henrique",
       "pos": "FW",
       "age": 31,
       "nat": "BRA",
       "num": 68
      },
      {
       "n": "Dụng Quang Nho",
       "pos": "DF",
       "age": 26,
       "nat": "VIE",
       "num": 86
      },
      {
       "n": "Nguyễn Minh Đức",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 88
      },
      {
       "n": "Geovane Magno",
       "pos": "MF",
       "age": 32,
       "nat": "VIE",
       "num": 94
      },
      {
       "n": "Nguyễn Quốc Việt",
       "pos": "FW",
       "age": 23,
       "nat": "VIE",
       "num": 99
      },
      {
       "n": "Trịnh Đức Lợi",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Daniel dos Anjos",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 90
      }
     ]
    },
    {
     "id": "namdinh",
     "name": "Thep Xanh Nam Dinh",
     "short": "ND",
     "city": "Ninh Binh",
     "stadium": "Thiên Trường Stadium",
     "cap": 30000,
     "logo": "assets/logos/vie-namdinh.png",
     "rep": 72,
     "colors": [
      "#FFFFFF",
      "#111827"
     ],
     "players": [
      {
       "n": "Đinh Xuân Khải",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 2
      },
      {
       "n": "Dương Thanh Hào",
       "pos": "DF",
       "age": 35,
       "nat": "VIE",
       "num": 3
      },
      {
       "n": "Lucas Alves",
       "pos": "DF",
       "age": 34,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Đặng Văn Tới",
       "pos": "DF",
       "age": 27,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "A Mít",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Nguyễn Phong Hồng Duy",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Nguyễn Đình Sơn",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Nguyễn Văn Toàn",
       "pos": "FW",
       "age": 30,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Caio César",
       "pos": "MF",
       "age": 31,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Nguyễn Tuấn Anh",
       "pos": "MF",
       "age": 31,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Trần Văn Kiên",
       "pos": "DF",
       "age": 30,
       "nat": "VIE",
       "num": 13
      },
      {
       "n": "Nguyễn Xuân Son",
       "pos": "FW",
       "age": 29,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Trần Văn Công",
       "pos": "MF",
       "age": 27,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Nguyễn Văn Vĩ",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Trần Văn Đạt",
       "pos": "MF",
       "age": 26,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Nguyễn Trọng Bảo",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Lê Vũ Phong",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Mitchell Dijks",
       "pos": "DF",
       "age": 33,
       "nat": "NED",
       "num": 24
      },
      {
       "n": "Trần Nguyên Mạnh",
       "pos": "GK",
       "age": 35,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Trần Ngọc Sơn",
       "pos": "FW",
       "age": 23,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Tô Văn Vũ",
       "pos": "MF",
       "age": 33,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Trần Đức Dũng",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Ngô Đức Huy",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 32
      },
      {
       "n": "Brenner",
       "pos": "FW",
       "age": 32,
       "nat": "BRA",
       "num": 35
      },
      {
       "n": "Lâm Ti Phông",
       "pos": "FW",
       "age": 30,
       "nat": "VIE",
       "num": 39
      },
      {
       "n": "Arnaud Lusamba",
       "pos": "MF",
       "age": 29,
       "nat": "COD",
       "num": 66
      },
      {
       "n": "Rômulo",
       "pos": "MF",
       "age": 30,
       "nat": "BRA",
       "num": 72
      },
      {
       "n": "Chadrac Akolo",
       "pos": "FW",
       "age": 31,
       "nat": "COD",
       "num": 77
      },
      {
       "n": "Lê Văn Thành",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 79
      },
      {
       "n": "Trần Liêm Điều",
       "pos": "GK",
       "age": 25,
       "nat": "VIE",
       "num": 82
      },
      {
       "n": "Lý Công Hoàng Anh",
       "pos": "MF",
       "age": 27,
       "nat": "VIE",
       "num": 88
      },
      {
       "n": "Kevin Pham Ba",
       "pos": "DF",
       "age": 32,
       "nat": "FRA",
       "num": 93
      },
      {
       "n": "Giáp Tuấn Dương",
       "pos": "DF",
       "age": 24,
       "nat": "VIE",
       "num": 98
      }
     ]
    },
    {
     "id": "pvfcand",
     "name": "PVF-CAND",
     "short": "PVF",
     "city": "Hưng Yên",
     "stadium": "PVF Youth Football Training Center",
     "cap": 4500,
     "logo": "assets/logos/vie-pvfcand.png",
     "rep": 60,
     "colors": [
      "#E6051B",
      "#8B0000"
     ],
     "players": [
      {
       "n": "Đỗ Sỹ Huy",
       "pos": "GK",
       "age": 28,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Nguyen Nhu Duc Anh",
       "pos": "DF",
       "age": 26,
       "nat": "GER",
       "num": 3
      },
      {
       "n": "Nguyễn Hiểu Minh",
       "pos": "DF",
       "age": 22,
       "nat": "VIE",
       "num": 4
      },
      {
       "n": "Đoàn Anh Việt",
       "pos": "DF",
       "age": 27,
       "nat": "VIE",
       "num": 5
      },
      {
       "n": "Alastair Reynolds",
       "pos": "MF",
       "age": 30,
       "nat": "SCO",
       "num": 6
      },
      {
       "n": "Nguyễn Văn Trạng",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Huỳnh Công Đến",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Nguyễn Xuân Bắc",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Joseph Mpande",
       "pos": "FW",
       "age": 32,
       "nat": "UGA",
       "num": 10
      },
      {
       "n": "Nguyễn Thanh Nhàn",
       "pos": "FW",
       "age": 23,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Nguyễn Bảo Long",
       "pos": "DF",
       "age": 21,
       "nat": "VIE",
       "num": 12
      },
      {
       "n": "Đỗ Văn Thuận",
       "pos": "MF",
       "age": 34,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Nguyễn Phương Nam",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Phạm Lý Đức",
       "pos": "DF",
       "age": 23,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Thái Bá Đạt",
       "pos": "MF",
       "age": 21,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Võ Anh Quân",
       "pos": "DF",
       "age": 22,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Alain Eyenga",
       "pos": "DF",
       "age": null,
       "nat": "CMR",
       "num": 24
      },
      {
       "n": "Nguyễn Vũ Tín",
       "pos": "DF",
       "age": 28,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Nguyễn Huy Hùng",
       "pos": "MF",
       "age": 34,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Phù Trung Phong",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 30
      },
      {
       "n": "Đào Văn Chưởng",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 31
      },
      {
       "n": "Phí Minh Long",
       "pos": "GK",
       "age": 31,
       "nat": "VIE",
       "num": 33
      },
      {
       "n": "Nguyễn Anh Tuấn",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 36
      },
      {
       "n": "Phùng Viết Trường",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 37
      },
      {
       "n": "Samson Olaleye",
       "pos": "FW",
       "age": 38,
       "nat": "NGR",
       "num": 39
      },
      {
       "n": "Trương Văn Thái Quý",
       "pos": "MF",
       "age": 29,
       "nat": "VIE",
       "num": 74
      },
      {
       "n": "Hà Văn Việt",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 79
      },
      {
       "n": "Nguyễn Văn Vinh",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 88
      },
      {
       "n": "Trương Thái Hiếu",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 89
      },
      {
       "n": "Mahmoud Eid",
       "pos": "FW",
       "age": 33,
       "nat": "PLE",
       "num": 93
      },
      {
       "n": "Nguyễn Văn Dũng",
       "pos": "DF",
       "age": 32,
       "nat": "VIE",
       "num": 94
      },
      {
       "n": "Lucas Turci",
       "pos": "DF",
       "age": 30,
       "nat": "BRA",
       "num": 96
      }
     ]
    },
    {
     "id": "shbdanang",
     "name": "SHB Da Nang",
     "short": "SDN",
     "city": "Da Nang",
     "stadium": "Chi Lăng Stadium (2016)",
     "cap": 20500,
     "logo": "assets/logos/vie-shbdanang.png",
     "rep": 61,
     "colors": [
      "#FF6000",
      "#000000"
     ],
     "players": [
      {
       "n": "Phan Văn Biểu",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Trần Ngọc Hiệp",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 2
      },
      {
       "n": "Pierre Lamothe",
       "pos": "MF",
       "age": 29,
       "nat": "CAN",
       "num": 5
      },
      {
       "n": "Đặng Anh Tuấn",
       "pos": "MF",
       "age": 32,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Nguyễn Vadim",
       "pos": "MF",
       "age": 21,
       "nat": "VIE",
       "num": 7
      },
      {
       "n": "Quế Ngọc Hải",
       "pos": "DF",
       "age": 33,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Milan Makarić",
       "pos": "FW",
       "age": 31,
       "nat": "SRB",
       "num": 9
      },
      {
       "n": "David Henen",
       "pos": "FW",
       "age": 30,
       "nat": "TGO",
       "num": 10
      },
      {
       "n": "Phan Văn Long",
       "pos": "FW",
       "age": 30,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Trần Văn Hòa",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Nguyễn Đức Anh",
       "pos": "DF",
       "age": 23,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Phạm Văn Hữu",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Phạm Đình Duy",
       "pos": "FW",
       "age": 24,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Joel López Pissano",
       "pos": "MF",
       "age": 29,
       "nat": "ARG",
       "num": 19
      },
      {
       "n": "Lương Duy Cương",
       "pos": "DF",
       "age": 25,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Nguyễn Phi Hoàng",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 21
      },
      {
       "n": "Lê Vũ Quốc Nhật",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 22
      },
      {
       "n": "Nguyễn Hồng Phúc",
       "pos": "DF",
       "age": 23,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Huỳnh Trần Quốc Bảo",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Trần Ngọc Sơn",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 27
      },
      {
       "n": "Võ Nguyên Hoàng",
       "pos": "FW",
       "age": 24,
       "nat": "VIE",
       "num": 28
      },
      {
       "n": "Nguyễn Duy Dương",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 35
      },
      {
       "n": "Nguyễn Minh Quang",
       "pos": "FW",
       "age": 25,
       "nat": "VIE",
       "num": 38
      },
      {
       "n": "Vũ Văn Sơn",
       "pos": "DF",
       "age": 23,
       "nat": "VIE",
       "num": 56
      },
      {
       "n": "Ngô Hồng Phước",
       "pos": "FW",
       "age": 28,
       "nat": "VIE",
       "num": 67
      },
      {
       "n": "Nguyễn Duy Thắng",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 81
      },
      {
       "n": "Nguyễn Văn Toản",
       "pos": "GK",
       "age": 27,
       "nat": "VIE",
       "num": 89
      },
      {
       "n": "Bùi Tiến Dũng",
       "pos": "GK",
       "age": 29,
       "nat": "VIE",
       "num": 91
      },
      {
       "n": "Võ Văn Toàn",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 92
      },
      {
       "n": "Gustavo",
       "pos": "DF",
       "age": 31,
       "nat": "BRA",
       "num": 95
      },
      {
       "n": "Ribamar",
       "pos": "DF",
       "age": 29,
       "nat": "BRA",
       "num": 99
      }
     ]
    },
    {
     "id": "slna",
     "name": "Song Lam Nghe An",
     "short": "SLNA",
     "city": "Nghe An",
     "stadium": "Vinh Stadium",
     "cap": 18000,
     "logo": "assets/logos/vie-slna.png",
     "rep": 63,
     "colors": [
      "#FFFF00",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Cao Văn Bình",
       "pos": "GK",
       "age": 21,
       "nat": "VIE",
       "num": 1
      },
      {
       "n": "Vương Văn Huy",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 2
      },
      {
       "n": "Lê Nguyên Hoàng",
       "pos": "DF",
       "age": 21,
       "nat": "VIE",
       "num": 3
      },
      {
       "n": "Nguyễn Tấn Minh",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 6
      },
      {
       "n": "Michael Olaha",
       "pos": "FW",
       "age": 29,
       "nat": "NGA",
       "num": 7
      },
      {
       "n": "Nguyễn Xuân Bình",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 8
      },
      {
       "n": "Nguyễn Văn Bách",
       "pos": "MF",
       "age": 23,
       "nat": "VIE",
       "num": 9
      },
      {
       "n": "Reon Moore",
       "pos": "FW",
       "age": 30,
       "nat": "TRI",
       "num": 10
      },
      {
       "n": "Trần Mạnh Quỳnh",
       "pos": "MF",
       "age": 25,
       "nat": "VIE",
       "num": 11
      },
      {
       "n": "Bùi Thanh Đức",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 12
      },
      {
       "n": "Nguyễn Trọng Tuấn",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 14
      },
      {
       "n": "Hồ Khắc Lương",
       "pos": "DF",
       "age": 25,
       "nat": "VIE",
       "num": 15
      },
      {
       "n": "Nguyễn Quang Vinh",
       "pos": "MF",
       "age": 21,
       "nat": "VIE",
       "num": 16
      },
      {
       "n": "Trần Nam Hải",
       "pos": "MF",
       "age": 22,
       "nat": "VIE",
       "num": 17
      },
      {
       "n": "Lê Đình Long Vũ",
       "pos": "FW",
       "age": 20,
       "nat": "VIE",
       "num": 18
      },
      {
       "n": "Phan Bá Quyền",
       "pos": "MF",
       "age": 24,
       "nat": "VIE",
       "num": 19
      },
      {
       "n": "Ngô Văn Lương",
       "pos": "FW",
       "age": null,
       "nat": "VIE",
       "num": 20
      },
      {
       "n": "Hoàng Minh Hợi",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 23
      },
      {
       "n": "Nguyễn Bảo Ngọc",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 25
      },
      {
       "n": "Nguyễn Hữu Hậu",
       "pos": "GK",
       "age": null,
       "nat": "VIE",
       "num": 26
      },
      {
       "n": "Carlos Fortes",
       "pos": "FW",
       "age": 32,
       "nat": "CPV",
       "num": 27
      },
      {
       "n": "Đặng Quang Tú",
       "pos": "MF",
       "age": null,
       "nat": "VIE",
       "num": 29
      },
      {
       "n": "Hồ Văn Cường",
       "pos": "DF",
       "age": 23,
       "nat": "VIE",
       "num": 30
      },
      {
       "n": "Hồ Khắc Ngọc",
       "pos": "MF",
       "age": 34,
       "nat": "VIE",
       "num": 32
      },
      {
       "n": "Phan Văn Thành",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 33
      },
      {
       "n": "Nguyễn Mai Hoàng",
       "pos": "DF",
       "age": null,
       "nat": "VIE",
       "num": 35
      },
      {
       "n": "Hoàng Văn Khánh",
       "pos": "DF",
       "age": 31,
       "nat": "VIE",
       "num": 55
      },
      {
       "n": "Justin Garcia",
       "pos": "DF",
       "age": 31,
       "nat": "TRI",
       "num": 62
      },
      {
       "n": "Phi-Long Tran",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 88
      }
     ]
    }
   ]
  },
  {
   "id": "sgp",
   "name": "Singapura",
   "currency": "SGD",
   "rate": 12500,
   "league": {
    "id": "sgp1",
    "name": "Singapore Premier League",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 7,
    "u21Rule": "Min. 4 pemain lokal di lapangan (maks. 7 asing); SPL2 min. 6 lokal termasuk 4 U23",
    "transferWindows": [
     [
      6,
      9,
      8,
      31
     ],
     [
      1,
      1,
      1,
      31
     ]
    ],
    "squadLimit": 50,
    "promo": 0,
    "releg": 0,
    "continental": {
     "aclElite": 0,
     "aclTwo": 2,
     "asean": 2
    }
   },
   "clubs": [
    {
     "id": "albirex",
     "name": "Albirex Niigata (S)",
     "short": "ALB",
     "city": "Singapore",
     "stadium": "Jurong East Stadium",
     "cap": 2700,
     "logo": "assets/logos/sgp-albirex.png",
     "rep": 68,
     "colors": [
      "#FF6633",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Takahiro Koga",
       "pos": "GK",
       "age": 27,
       "nat": "JPN",
       "num": 1
      },
      {
       "n": "Kim Tae-uk",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 2
      },
      {
       "n": "Nozomi Ozawa",
       "pos": "DF",
       "age": null,
       "nat": "JPN",
       "num": 3
      },
      {
       "n": "Komei Iida",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 5
      },
      {
       "n": "Naoki Yoshioka",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 6
      },
      {
       "n": "Zulqarnaen Suzliman",
       "pos": "DF",
       "age": 28,
       "nat": "SIN",
       "num": 7
      },
      {
       "n": "Ren Nishimura",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 8
      },
      {
       "n": "Takumi Yokohata",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 10
      },
      {
       "n": "Katsuyuki Ishibashi",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 11
      },
      {
       "n": "Jaden Heng",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 14
      },
      {
       "n": "Syed Firdaus Hassan",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 15
      },
      {
       "n": "Cho Eun-su",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 16
      },
      {
       "n": "Helmi Shahrol",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 17
      },
      {
       "n": "Hassan Sunny",
       "pos": "GK",
       "age": 42,
       "nat": "SIN",
       "num": 18
      },
      {
       "n": "Syukri Bashir",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 19
      },
      {
       "n": "Sim Jun Yen",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 20
      },
      {
       "n": "Abdul Rasaq Akeem",
       "pos": "FW",
       "age": 25,
       "nat": "SIN",
       "num": 21
      },
      {
       "n": "Nicky Melvin Singh",
       "pos": "FW",
       "age": 24,
       "nat": "SIN",
       "num": 22
      },
      {
       "n": "Delwinder Singh",
       "pos": "DF",
       "age": 34,
       "nat": "SIN",
       "num": 23
      },
      {
       "n": "Dylan Pereira",
       "pos": "GK",
       "age": null,
       "nat": "SIN",
       "num": 25
      },
      {
       "n": "Danish Qayyum",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 29
      },
      {
       "n": "Ryang Hyon-ju",
       "pos": "FW",
       "age": 28,
       "nat": "PRK",
       "num": 39
      },
      {
       "n": "Haziq Kamarudin",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 42
      },
      {
       "n": "Shingo Nakano",
       "pos": "FW",
       "age": 22,
       "nat": "JPN",
       "num": 99
      }
     ]
    },
    {
     "id": "balestier",
     "name": "Balestier Khalsa",
     "short": "BAL",
     "city": "Singapore",
     "stadium": "Bishan Stadium",
     "cap": 10000,
     "logo": "assets/logos/sgp-balestier.png",
     "rep": 64,
     "colors": [
      "#EF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Darren Teh",
       "pos": "DF",
       "age": 30,
       "nat": "SIN",
       "num": 2
      },
      {
       "n": "Tajeli Salamat",
       "pos": "DF",
       "age": 32,
       "nat": "SIN",
       "num": 3
      },
      {
       "n": "Mario Šubarić",
       "pos": "DF",
       "age": 26,
       "nat": "CRO",
       "num": 5
      },
      {
       "n": "Madhu Mohana",
       "pos": "DF",
       "age": 35,
       "nat": "SIN",
       "num": 6
      },
      {
       "n": "Lazar Vujanić",
       "pos": "MF",
       "age": null,
       "nat": "SRB",
       "num": 7
      },
      {
       "n": "Bogdan Mandić",
       "pos": "FW",
       "age": null,
       "nat": "SRB",
       "num": 9
      },
      {
       "n": "Harith Kanadi",
       "pos": "DF",
       "age": 26,
       "nat": "SIN",
       "num": 11
      },
      {
       "n": "Daniel Goh",
       "pos": "MF",
       "age": 27,
       "nat": "SIN",
       "num": 13
      },
      {
       "n": "Elijah Lim",
       "pos": "MF",
       "age": 25,
       "nat": "SIN",
       "num": 14
      },
      {
       "n": "Martyn Mun",
       "pos": "GK",
       "age": null,
       "nat": "SIN",
       "num": 16
      },
      {
       "n": "Tin Matić",
       "pos": "FW",
       "age": 29,
       "nat": "CRO",
       "num": 17
      },
      {
       "n": "Masahiro Sugita",
       "pos": "MF",
       "age": 27,
       "nat": "JPN",
       "num": 18
      },
      {
       "n": "Fudhil I'yadh",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 20
      },
      {
       "n": "Hafiz Ahmad",
       "pos": "GK",
       "age": null,
       "nat": "SIN",
       "num": 21
      },
      {
       "n": "Jakov Katuša",
       "pos": "FW",
       "age": 25,
       "nat": "CRO",
       "num": 22
      },
      {
       "n": "Sakthivel",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 24
      },
      {
       "n": "Aniq Raushan Azra",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 25
      },
      {
       "n": "Ilyasin Zayan",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 26
      },
      {
       "n": "Ignatius Ang",
       "pos": "MF",
       "age": 34,
       "nat": "SIN",
       "num": 30
      },
      {
       "n": "Mario Mustapić",
       "pos": "GK",
       "age": 27,
       "nat": "CRO",
       "num": 71
      },
      {
       "n": "Zamani Zamri",
       "pos": "FW",
       "age": 25,
       "nat": "SIN",
       "num": 77
      }
     ]
    },
    {
     "id": "tampines",
     "name": "BG Tampines Rovers",
     "short": "TAM",
     "city": "Singapore",
     "stadium": "Our Tampines Hub",
     "cap": 5100,
     "logo": "assets/logos/sgp-tampines.png",
     "rep": 70,
     "colors": [
      "#000000",
      "#FFFF00"
     ],
     "players": [
      {
       "n": "Ayub Sudin",
       "pos": "GK",
       "age": null,
       "nat": "SIN",
       "num": 88
      },
      {
       "n": "Raoul Suhaimi",
       "pos": "DF",
       "age": 21,
       "nat": "SIN",
       "num": 2
      },
      {
       "n": "Shuya Yamashita",
       "pos": "DF",
       "age": 28,
       "nat": "JPN",
       "num": 4
      },
      {
       "n": "Jacob Mahler",
       "pos": "MF",
       "age": 26,
       "nat": "SIN",
       "num": 6
      },
      {
       "n": "Seiga Sumi",
       "pos": "MF",
       "age": 24,
       "nat": "JPN",
       "num": 7
      },
      {
       "n": "Shah Shahiran",
       "pos": "MF",
       "age": 27,
       "nat": "SIN",
       "num": 8
      },
      {
       "n": "Faris Ramli",
       "pos": "FW",
       "age": 34,
       "nat": "SIN",
       "num": 10
      },
      {
       "n": "Glenn Kweh",
       "pos": "FW",
       "age": 26,
       "nat": "SIN",
       "num": 11
      },
      {
       "n": "Trent Buhagiar",
       "pos": "FW",
       "age": 28,
       "nat": "MLT",
       "num": 12
      },
      {
       "n": "Taufik Suparno",
       "pos": "FW",
       "age": 31,
       "nat": "SIN",
       "num": 13
      },
      {
       "n": "Marc Ryan Tan",
       "pos": "FW",
       "age": 24,
       "nat": "SIN",
       "num": 14
      },
      {
       "n": "Ong Yu En",
       "pos": "MF",
       "age": 23,
       "nat": "SIN",
       "num": 15
      },
      {
       "n": "Dylan Fox",
       "pos": "DF",
       "age": 32,
       "nat": "NIR",
       "num": 16
      },
      {
       "n": "Amirul Haikal",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 17
      },
      {
       "n": "Zikos Chua",
       "pos": "FW",
       "age": 24,
       "nat": "SIN",
       "num": 18
      },
      {
       "n": "Joel Chew",
       "pos": "MF",
       "age": 26,
       "nat": "SIN",
       "num": 19
      },
      {
       "n": "Saifullah Akbar",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 20
      },
      {
       "n": "Irfan Najeeb",
       "pos": "DF",
       "age": 27,
       "nat": "SIN",
       "num": 23
      },
      {
       "n": "Syazwan Buhari",
       "pos": "GK",
       "age": 34,
       "nat": "SIN",
       "num": 24
      },
      {
       "n": "Hide Higashikawa",
       "pos": "FW",
       "age": 24,
       "nat": "JPN",
       "num": 25
      },
      {
       "n": "Takeshi Yoshimoto",
       "pos": "DF",
       "age": null,
       "nat": "JPN",
       "num": 26
      },
      {
       "n": "Danial Iliya",
       "pos": "GK",
       "age": null,
       "nat": "SIN",
       "num": 44
      },
      {
       "n": "Yuki Kobayashi",
       "pos": "MF",
       "age": 34,
       "nat": "JPN",
       "num": 49
      },
      {
       "n": "Talla Ndao",
       "pos": "FW",
       "age": 27,
       "nat": "JPN",
       "num": 50
      },
      {
       "n": "Koya Kazama",
       "pos": "MF",
       "age": 33,
       "nat": "JPN",
       "num": 88
      }
     ]
    },
    {
     "id": "geylang",
     "name": "Geylang International",
     "short": "GEY",
     "city": "Singapore",
     "stadium": "Our Tampines Hub",
     "cap": 5100,
     "logo": "assets/logos/sgp-geylang.png",
     "rep": 65,
     "colors": [
      "#00FF80",
      "#00CC33"
     ],
     "players": [
      {
       "n": "Yu Kanoshima",
       "pos": "GK",
       "age": null,
       "nat": "JPN",
       "num": 1
      },
      {
       "n": "Danial Crichton",
       "pos": "DF",
       "age": 23,
       "nat": "SIN",
       "num": 2
      },
      {
       "n": "Kim Tae-ho",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 3
      },
      {
       "n": "Shuhei Hoshino",
       "pos": "FW",
       "age": 31,
       "nat": "JPN",
       "num": 4
      },
      {
       "n": "Iqram Rifqi",
       "pos": "DF",
       "age": 30,
       "nat": "SIN",
       "num": 5
      },
      {
       "n": "Gareth Low",
       "pos": "MF",
       "age": 29,
       "nat": "SIN",
       "num": 6
      },
      {
       "n": "Riku Fukashiro",
       "pos": "FW",
       "age": 26,
       "nat": "JPN",
       "num": 7
      },
      {
       "n": "Joshua Pereira",
       "pos": "MF",
       "age": 29,
       "nat": "SIN",
       "num": 8
      },
      {
       "n": "Ryoya Taniguchi",
       "pos": "FW",
       "age": 27,
       "nat": "JPN",
       "num": 9
      },
      {
       "n": "Vincent Bezecourt",
       "pos": "MF",
       "age": 33,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Shakir Hamzah",
       "pos": "DF",
       "age": 34,
       "nat": "SIN",
       "num": 11
      },
      {
       "n": "Riki Kimura",
       "pos": "GK",
       "age": 26,
       "nat": "SIN",
       "num": 13
      },
      {
       "n": "Ethan Pinto",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 14
      },
      {
       "n": "Nikola Ignjatovic",
       "pos": "DF",
       "age": 28,
       "nat": "SRB",
       "num": 15
      },
      {
       "n": "Ko Jae-hyun",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 16
      },
      {
       "n": "Amy Recha",
       "pos": "MF",
       "age": 34,
       "nat": "SIN",
       "num": 17
      },
      {
       "n": "Shahdan Sulaiman",
       "pos": "MF",
       "age": 38,
       "nat": "SIN",
       "num": 18
      },
      {
       "n": "Raiyan Noor",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 19
      },
      {
       "n": "Shodai Yokoyama",
       "pos": "MF",
       "age": 26,
       "nat": "JPN",
       "num": 20
      },
      {
       "n": "Ryu Hardy",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 21
      },
      {
       "n": "Kaisei Ogawa",
       "pos": "MF",
       "age": 25,
       "nat": "JPN",
       "num": 22
      },
      {
       "n": "Nazrul Nazari",
       "pos": "DF",
       "age": 35,
       "nat": "SIN",
       "num": 23
      },
      {
       "n": "Rudy Khairullah",
       "pos": "GK",
       "age": 32,
       "nat": "SIN",
       "num": 24
      },
      {
       "n": "Faisal Shahril",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 27
      },
      {
       "n": "Danie Hafiy",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 29
      },
      {
       "n": "Prince Rio Rifae'i",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 30
      },
      {
       "n": "Nur Mohamed Ikhsanuddin",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 47
      }
     ]
    },
    {
     "id": "hougang",
     "name": "Hougang United",
     "short": "HOU",
     "city": "Singapore",
     "stadium": "Bishan Stadium",
     "cap": 10000,
     "logo": "assets/logos/sgp-hougang.png",
     "rep": 63,
     "colors": [
      "#FF8000",
      "#000000"
     ],
     "players": [
      {
       "n": "Anders Aplin",
       "pos": "DF",
       "age": 35,
       "nat": "SIN",
       "num": 2
      },
      {
       "n": "Jordan Vestering",
       "pos": "DF",
       "age": 26,
       "nat": "SIN",
       "num": 3
      },
      {
       "n": "Chonlawit Kanuengkid",
       "pos": "MF",
       "age": 33,
       "nat": "THA",
       "num": 4
      },
      {
       "n": "Kanok Kongsimma",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 5
      },
      {
       "n": "Huzaifah Aziz",
       "pos": "MF",
       "age": 32,
       "nat": "SIN",
       "num": 6
      },
      {
       "n": "Saifullah Akbar",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 7
      },
      {
       "n": "Saharat Panmarchya",
       "pos": "MF",
       "age": 28,
       "nat": "THA",
       "num": 8
      },
      {
       "n": "Gloire Amanda",
       "pos": "FW",
       "age": 28,
       "nat": "TAN",
       "num": 9
      },
      {
       "n": "Farhan Zulkifli",
       "pos": "MF",
       "age": 24,
       "nat": "SIN",
       "num": 10
      },
      {
       "n": "Settawut Wongsai",
       "pos": "FW",
       "age": 29,
       "nat": "THA",
       "num": 11
      },
      {
       "n": "Parinya Nusong",
       "pos": "DF",
       "age": null,
       "nat": "THA",
       "num": 15
      },
      {
       "n": "Washington Jaramillo",
       "pos": "DF",
       "age": null,
       "nat": "ECU",
       "num": 17
      },
      {
       "n": "Haiqal Pashia",
       "pos": "MF",
       "age": 28,
       "nat": "SIN",
       "num": 24
      },
      {
       "n": "Zharfan Rohaizad",
       "pos": "GK",
       "age": 29,
       "nat": "SIN",
       "num": 28
      },
      {
       "n": "Ridhuan Barudin",
       "pos": "GK",
       "age": 39,
       "nat": "SIN",
       "num": 31
      },
      {
       "n": "Ryaan Sanizal",
       "pos": "DF",
       "age": 24,
       "nat": "SIN",
       "num": 33
      },
      {
       "n": "Nabilai Kibunguchy",
       "pos": "DF",
       "age": 28,
       "nat": "KEN",
       "num": 36
      },
      {
       "n": "Rauf Erwan",
       "pos": "GK",
       "age": null,
       "nat": "SIN",
       "num": 50
      },
      {
       "n": "Yuma Suwa",
       "pos": "MF",
       "age": 26,
       "nat": "JPN",
       "num": 78
      },
      {
       "n": "Víctor Blasco",
       "pos": "FW",
       "age": 32,
       "nat": "ESP",
       "num": 80
      },
      {
       "n": "Jaushua Sotirio",
       "pos": "FW",
       "age": 31,
       "nat": "",
       "num": 95
      },
      {
       "n": "Yang He",
       "pos": "FW",
       "age": 36,
       "nat": "CHN",
       "num": 99
      }
     ]
    },
    {
     "id": "lioncity",
     "name": "Lion City Sailors",
     "short": "LCS",
     "city": "Singapore",
     "stadium": "Jalan Besar Stadium",
     "cap": 6000,
     "logo": "assets/logos/sgp-lioncity.png",
     "rep": 74,
     "colors": [
      "#FFFFFF",
      "#2E2EFE"
     ],
     "players": [
      {
       "n": "Toni Datković",
       "pos": "DF",
       "age": 33,
       "nat": "CRO",
       "num": 4
      },
      {
       "n": "Lionel Tan",
       "pos": "DF",
       "age": 29,
       "nat": "SIN",
       "num": 5
      },
      {
       "n": "Tsiy-William Ndenge",
       "pos": "MF",
       "age": 29,
       "nat": "GER",
       "num": 6
      },
      {
       "n": "Shawal Anuar",
       "pos": "FW",
       "age": 35,
       "nat": "SIN",
       "num": 7
      },
      {
       "n": "Lennart Thy",
       "pos": "FW",
       "age": 34,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Bart Ramselaar",
       "pos": "MF",
       "age": 30,
       "nat": "NED",
       "num": 10
      },
      {
       "n": "Benjamin Žerak",
       "pos": "GK",
       "age": null,
       "nat": "SVN",
       "num": 12
      },
      {
       "n": "Adib Azahari",
       "pos": "GK",
       "age": null,
       "nat": "SIN",
       "num": 13
      },
      {
       "n": "Hariss Harun",
       "pos": "MF",
       "age": 36,
       "nat": "SIN",
       "num": 14
      },
      {
       "n": "Song Ui-young",
       "pos": "MF",
       "age": 33,
       "nat": "SIN",
       "num": 15
      },
      {
       "n": "Hami Syahin",
       "pos": "MF",
       "age": 28,
       "nat": "SIN",
       "num": 16
      },
      {
       "n": "Anderson Lopes",
       "pos": "FW",
       "age": 33,
       "nat": "BRA",
       "num": 18
      },
      {
       "n": "Nur Adam Abdullah",
       "pos": "DF",
       "age": 25,
       "nat": "SIN",
       "num": 20
      },
      {
       "n": "Ivan Sušak",
       "pos": "GK",
       "age": 29,
       "nat": "CRO",
       "num": 25
      },
      {
       "n": "Bailey Wright",
       "pos": "DF",
       "age": 34,
       "nat": "AUS",
       "num": 26
      },
      {
       "n": "Diogo Costa",
       "pos": "DF",
       "age": null,
       "nat": "POR",
       "num": 29
      },
      {
       "n": "Joshua Little",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 41
      },
      {
       "n": "Kyoga Nakamura",
       "pos": "MF",
       "age": 30,
       "nat": "SIN",
       "num": 46
      }
     ]
    },
    {
     "id": "tanjongpagar",
     "name": "Tanjong Pagar United",
     "short": "TAN",
     "city": "Singapore",
     "stadium": "Jurong East Stadium",
     "cap": 2700,
     "logo": "assets/logos/sgp-tanjongpagar.png",
     "rep": 61,
     "colors": [
      "#96010E",
      "#F50000"
     ],
     "players": [
      {
       "n": "Matt Silva",
       "pos": "GK",
       "age": 35,
       "nat": "",
       "num": 1
      },
      {
       "n": "Azim Akbar",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 2
      },
      {
       "n": "Syahrul Sazali",
       "pos": "DF",
       "age": 28,
       "nat": "",
       "num": 3
      },
      {
       "n": "Kim Li-kwan",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 4
      },
      {
       "n": "Syed Akmal",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 5
      },
      {
       "n": "Fathullah Rahmat",
       "pos": "MF",
       "age": 24,
       "nat": "",
       "num": 6
      },
      {
       "n": "Guilherme Rodrigues",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Jesse Daley",
       "pos": "MF",
       "age": 29,
       "nat": "AUS",
       "num": 8
      },
      {
       "n": "Bruno Dybal",
       "pos": "MF",
       "age": 32,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Zenivio",
       "pos": "FW",
       "age": 21,
       "nat": "",
       "num": 11
      },
      {
       "n": "Kenji Syed Rusydi",
       "pos": "GK",
       "age": 28,
       "nat": "",
       "num": 12
      },
      {
       "n": "Syahadat Masnawi",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 14
      },
      {
       "n": "Faizal Roslan",
       "pos": "DF",
       "age": 31,
       "nat": "",
       "num": 15
      },
      {
       "n": "Raihan Rahman",
       "pos": "MF",
       "age": 35,
       "nat": "",
       "num": 16
      },
      {
       "n": "Naqiuddin Eunos",
       "pos": "MF",
       "age": 29,
       "nat": "",
       "num": 17
      },
      {
       "n": "Zaiful Nizam",
       "pos": "GK",
       "age": 39,
       "nat": "",
       "num": 19
      },
      {
       "n": "Emilio Estevez",
       "pos": "MF",
       "age": 28,
       "nat": "",
       "num": 20
      },
      {
       "n": "Vabio Canavaro",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 21
      },
      {
       "n": "Aaron Evans",
       "pos": "DF",
       "age": 32,
       "nat": "AUS",
       "num": 24
      },
      {
       "n": "Shodai Nishikawa",
       "pos": "MF",
       "age": 33,
       "nat": "",
       "num": 25
      },
      {
       "n": "Sahil Suhaimi",
       "pos": "FW",
       "age": 34,
       "nat": "",
       "num": 32
      },
      {
       "n": "Lee Chan-woo",
       "pos": "MF",
       "age": null,
       "nat": "KOR",
       "num": 44
      },
      {
       "n": "Junior Djile",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 45
      },
      {
       "n": "Anaqi Ismit",
       "pos": "MF",
       "age": 25,
       "nat": "",
       "num": 66
      }
     ]
    },
    {
     "id": "younglions",
     "name": "Young Lions",
     "short": "YOU",
     "city": "Singapore",
     "stadium": "Jalan Besar Stadium",
     "cap": 6000,
     "logo": "assets/logos/sgp-younglions.png",
     "rep": 58,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Aizil Yazid",
       "pos": "GK",
       "age": 22,
       "nat": "SIN",
       "num": 1
      },
      {
       "n": "Joilson",
       "pos": "DF",
       "age": null,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Enrico Walmrath",
       "pos": "DF",
       "age": null,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Ajay Robson",
       "pos": "MF",
       "age": null,
       "nat": "SIN",
       "num": 6
      },
      {
       "n": "Abner Vinicius",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Andrew Aw",
       "pos": "DF",
       "age": 23,
       "nat": "SIN",
       "num": 8
      },
      {
       "n": "Sergio Mendonça",
       "pos": "FW",
       "age": 22,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Amir Syafiz",
       "pos": "MF",
       "age": 22,
       "nat": "SIN",
       "num": 10
      },
      {
       "n": "Harry Spence",
       "pos": "FW",
       "age": null,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Louka Tan",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 12
      },
      {
       "n": "Marcus Mosses",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 15
      },
      {
       "n": "Iryan Fandi",
       "pos": "DF",
       "age": 20,
       "nat": "SIN",
       "num": 17
      },
      {
       "n": "Aqil Yazid",
       "pos": "DF",
       "age": 22,
       "nat": "SIN",
       "num": 19
      },
      {
       "n": "Fairuz Fazli",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 20
      },
      {
       "n": "Keiran Teo",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 21
      },
      {
       "n": "Junki Kenn Yoshimura",
       "pos": "DF",
       "age": 22,
       "nat": "SIN",
       "num": 22
      },
      {
       "n": "Izwan Mahbud",
       "pos": "GK",
       "age": 36,
       "nat": "SIN",
       "num": 31
      },
      {
       "n": "Nathan Mao",
       "pos": "MF",
       "age": 18,
       "nat": "SIN",
       "num": 33
      },
      {
       "n": "Kian Ghadessy",
       "pos": "FW",
       "age": null,
       "nat": "SIN",
       "num": 41
      },
      {
       "n": "Adam Reefdy",
       "pos": "DF",
       "age": 22,
       "nat": "SIN",
       "num": 43
      },
      {
       "n": "Luth Harith",
       "pos": "DF",
       "age": null,
       "nat": "SIN",
       "num": 45
      },
      {
       "n": "Abdil Qaiyyim Mutalib",
       "pos": "DF",
       "age": 37,
       "nat": "SIN",
       "num": 66
      },
      {
       "n": "Kai Whitmore",
       "pos": "MF",
       "age": 25,
       "nat": "WAL",
       "num": null
      }
     ]
    }
   ]
  },
  {
   "id": "phi",
   "name": "Filipina",
   "currency": "PHP",
   "rate": 285,
   "league": {
    "id": "phi1",
    "name": "Philippines Football League",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 99,
    "u21Rule": "",
    "transferWindows": [
     [
      6,
      1,
      8,
      31
     ],
     [
      1,
      1,
      1,
      31
     ]
    ],
    "squadLimit": 30,
    "promo": 0,
    "releg": 0,
    "continental": {
     "aclElite": 0,
     "aclTwo": 1,
     "asean": 1
    }
   },
   "clubs": [
    {
     "id": "aguilasumak",
     "name": "Aguilas–UMak",
     "short": "AGU",
     "city": "Makati",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-aguilasumak.png",
     "rep": 62,
     "colors": [
      "#660000",
      "#082567"
     ],
     "players": [
      {
       "n": "Enrico Mangaoang",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 1
      },
      {
       "n": "Emilio Bongolan",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Bryan Palpallatoc",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 3
      },
      {
       "n": "Richard Talaroc",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Tom Unsworth",
       "pos": "DF",
       "age": null,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Pedro de Paula",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 6
      },
      {
       "n": "Charles Pickering",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 7
      },
      {
       "n": "Justin Peña",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 8
      },
      {
       "n": "Kareem Akinnibi",
       "pos": "FW",
       "age": null,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Arnel Amita",
       "pos": "MF",
       "age": 31,
       "nat": "PHI",
       "num": 10
      },
      {
       "n": "Kyle Cosenza",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 11
      },
      {
       "n": "Kart Talaroc",
       "pos": "FW",
       "age": 25,
       "nat": "PHI",
       "num": 13
      },
      {
       "n": "Reynald Villareal",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 15
      },
      {
       "n": "Ikumi Hiruta",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 16
      },
      {
       "n": "Issa Diallo",
       "pos": "FW",
       "age": null,
       "nat": "MLI",
       "num": 17
      },
      {
       "n": "Boubacar Diallo",
       "pos": "DF",
       "age": null,
       "nat": "MLI",
       "num": 18
      },
      {
       "n": "Ibrahim Adamu",
       "pos": "FW",
       "age": null,
       "nat": "NGA",
       "num": 19
      },
      {
       "n": "Anton Ganas",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 20
      },
      {
       "n": "Kira Yamamoto",
       "pos": "FW",
       "age": null,
       "nat": "JPN",
       "num": 21
      },
      {
       "n": "Tomoki Fuhijira",
       "pos": "FW",
       "age": null,
       "nat": "JPN",
       "num": 22
      },
      {
       "n": "Dirain Eswaran",
       "pos": "DF",
       "age": null,
       "nat": "MAS",
       "num": 23
      },
      {
       "n": "Mikailou Djibrila",
       "pos": "FW",
       "age": null,
       "nat": "TOG",
       "num": 24
      },
      {
       "n": "Muhammad Mishbah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Reycredo Beremanda",
       "pos": "FW",
       "age": 22,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Joshua Jordan",
       "pos": "FW",
       "age": null,
       "nat": "GHA",
       "num": 28
      },
      {
       "n": "Iddrisu Natogma",
       "pos": "GK",
       "age": null,
       "nat": "GHA",
       "num": 31
      },
      {
       "n": "Jayvee Kallukaran",
       "pos": "DF",
       "age": 26,
       "nat": "PHI",
       "num": 33
      },
      {
       "n": "Timothy Shiraoka",
       "pos": "GK",
       "age": 30,
       "nat": "JPN",
       "num": 50
      },
      {
       "n": "Richard Tetteh",
       "pos": "MF",
       "age": 26,
       "nat": "GHA",
       "num": 55
      },
      {
       "n": "David Koum",
       "pos": "MF",
       "age": 30,
       "nat": "CMR",
       "num": 79
      },
      {
       "n": "Trey King",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 97
      }
     ]
    },
    {
     "id": "dbgarelli",
     "name": "Don Bosco Garelli United",
     "short": "DBG",
     "city": "Makati",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-dbgarelli.png",
     "rep": 59,
     "colors": [
      "#FF5800",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Reignold Reaso",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 1
      },
      {
       "n": "Ian Eadie",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Eugene Arriola",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 5
      },
      {
       "n": "Kim Min-kap",
       "pos": "FW",
       "age": null,
       "nat": "KOR",
       "num": 6
      },
      {
       "n": "Desmond Ngai",
       "pos": "FW",
       "age": null,
       "nat": "CMR",
       "num": 8
      },
      {
       "n": "Daniel Stokoe",
       "pos": "MF",
       "age": null,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Felipe Melgaço",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Gino Clarino",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 12
      },
      {
       "n": "Romel Catarinin",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 13
      },
      {
       "n": "Babacar Ndiaye",
       "pos": "DF",
       "age": null,
       "nat": "SEN",
       "num": 14
      },
      {
       "n": "Michael Brobbey",
       "pos": "MF",
       "age": null,
       "nat": "GHA",
       "num": 16
      },
      {
       "n": "Ernest Quaye",
       "pos": "FW",
       "age": null,
       "nat": "GHA",
       "num": 17
      },
      {
       "n": "Michael Simms",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 18
      },
      {
       "n": "Solomon Okereke",
       "pos": "MF",
       "age": null,
       "nat": "NGR",
       "num": 19
      },
      {
       "n": "Samuel Crowford",
       "pos": "FW",
       "age": null,
       "nat": "AUS",
       "num": 22
      },
      {
       "n": "Yuta Yamaguchi",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 23
      },
      {
       "n": "Banjo Mahinay",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 25
      },
      {
       "n": "Pape Malang Traore",
       "pos": "DF",
       "age": null,
       "nat": "SEN",
       "num": 28
      },
      {
       "n": "Shotaro Ishii",
       "pos": "GK",
       "age": null,
       "nat": "JPN",
       "num": 31
      },
      {
       "n": "Jerome Abarca",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 34
      },
      {
       "n": "Kai Kimura",
       "pos": "FW",
       "age": null,
       "nat": "JPN",
       "num": 37
      },
      {
       "n": "Hayato Kame",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 44
      },
      {
       "n": "Matin Mohtasham",
       "pos": "GK",
       "age": null,
       "nat": "IRN",
       "num": 47
      },
      {
       "n": "McKevitt Bacon",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 56
      },
      {
       "n": "Isaac Johnson",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 80
      },
      {
       "n": "Karim Chahine",
       "pos": "DF",
       "age": null,
       "nat": "LBN",
       "num": 81
      },
      {
       "n": "Renante Bangi",
       "pos": "MF",
       "age": null,
       "nat": "JPN",
       "num": 93
      }
     ]
    },
    {
     "id": "cebu",
     "name": "Dynamic Herb Cebu",
     "short": "CEB",
     "city": "Talisay",
     "stadium": "Dynamic Herb–Borromeo Sports Complex",
     "cap": 550,
     "logo": "assets/logos/phi-cebu.png",
     "rep": 65,
     "colors": [
      "#E30A17",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Rami Jeridi",
       "pos": "GK",
       "age": 41,
       "nat": "TUN",
       "num": 1
      },
      {
       "n": "Elijah Liao",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Shinichiro Ochiai",
       "pos": "DF",
       "age": null,
       "nat": "JPN",
       "num": 3
      },
      {
       "n": "John Clyde Vitualla",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Daniel Gadia",
       "pos": "MF",
       "age": 31,
       "nat": "PHI",
       "num": 6
      },
      {
       "n": "Anderson Pinto",
       "pos": "MF",
       "age": 32,
       "nat": "POR",
       "num": 8
      },
      {
       "n": "Kaito Asano",
       "pos": "FW",
       "age": 25,
       "nat": "JPN",
       "num": 10
      },
      {
       "n": "Arya Igami",
       "pos": "FW",
       "age": 23,
       "nat": "JPN",
       "num": 11
      },
      {
       "n": "Erich Orale",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 12
      },
      {
       "n": "Jaime Rosquillo",
       "pos": "DF",
       "age": 23,
       "nat": "PHI",
       "num": 14
      },
      {
       "n": "Glen Ramos",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 15
      },
      {
       "n": "Kirk Aitken",
       "pos": "MF",
       "age": null,
       "nat": "AUS",
       "num": 16
      },
      {
       "n": "Naoki Takasu",
       "pos": "DF",
       "age": null,
       "nat": "JPN",
       "num": 17
      },
      {
       "n": "Lamine Konate",
       "pos": "FW",
       "age": null,
       "nat": "CIV",
       "num": 19
      },
      {
       "n": "Roberto Corsame",
       "pos": "MF",
       "age": 30,
       "nat": "PHI",
       "num": 20
      },
      {
       "n": "Jessie Semblante",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 22
      },
      {
       "n": "Joseph Ceniza",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 23
      },
      {
       "n": "Leo Maquiling",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 26
      },
      {
       "n": "Gyles Encabo",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 34
      },
      {
       "n": "Kazuha Sudo",
       "pos": "FW",
       "age": null,
       "nat": "JPN",
       "num": 35
      },
      {
       "n": "Victor Cabral",
       "pos": "MF",
       "age": 31,
       "nat": "BRA",
       "num": 36
      },
      {
       "n": "Göktuğ Demiroğlu",
       "pos": "DF",
       "age": 27,
       "nat": "TUR",
       "num": 37
      },
      {
       "n": "Joshua Broce",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 41
      },
      {
       "n": "Bryan Villanueva",
       "pos": "DF",
       "age": 20,
       "nat": "PHI",
       "num": 44
      },
      {
       "n": "Rhino Goutier",
       "pos": "MF",
       "age": 23,
       "nat": "PHI",
       "num": 45
      },
      {
       "n": "Abou Sy",
       "pos": "FW",
       "age": 30,
       "nat": "SEN",
       "num": 77
      },
      {
       "n": "Marius Kore",
       "pos": "MF",
       "age": null,
       "nat": "CIV",
       "num": 80
      },
      {
       "n": "Willy Kapawa",
       "pos": "DF",
       "age": 33,
       "nat": "CMR",
       "num": 92
      }
     ]
    },
    {
     "id": "kaya",
     "name": "Kaya–Iloilo",
     "short": "KAY",
     "city": "Iloilo City",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-kaya.png",
     "rep": 68,
     "colors": [
      "#030407",
      "#000106"
     ],
     "players": [
      {
       "n": "Taiyo Toyoda",
       "pos": "DF",
       "age": 26,
       "nat": "JPN",
       "num": 2
      },
      {
       "n": "Pathy Malumandsoko",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 4
      },
      {
       "n": "Mike Ott",
       "pos": "MF",
       "age": 31,
       "nat": "PHI",
       "num": 5
      },
      {
       "n": "Brandon Zambrano",
       "pos": "MF",
       "age": 31,
       "nat": "USA",
       "num": 6
      },
      {
       "n": "Jovin Bedic",
       "pos": "FW",
       "age": 36,
       "nat": "PHI",
       "num": 7
      },
      {
       "n": "Marwin Angeles",
       "pos": "MF",
       "age": 35,
       "nat": "PHI",
       "num": 8
      },
      {
       "n": "Jesus Melliza",
       "pos": "FW",
       "age": 34,
       "nat": "PHI",
       "num": 10
      },
      {
       "n": "Mar Diano",
       "pos": "DF",
       "age": 29,
       "nat": "PHI",
       "num": 12
      },
      {
       "n": "Shuto Komaki",
       "pos": "FW",
       "age": 26,
       "nat": "JPN",
       "num": 14
      },
      {
       "n": "Marco Casambre",
       "pos": "DF",
       "age": 28,
       "nat": "PHI",
       "num": 15
      },
      {
       "n": "Nathan Bata",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 16
      },
      {
       "n": "Julius Myrbakk",
       "pos": "FW",
       "age": 26,
       "nat": "NOR",
       "num": 17
      },
      {
       "n": "Hayeson Pepito",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 21
      },
      {
       "n": "Fitch Arboleda",
       "pos": "DF",
       "age": 33,
       "nat": "PHI",
       "num": 22
      },
      {
       "n": "Sherwin Basindanan",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 24
      },
      {
       "n": "Eric Esso",
       "pos": "MF",
       "age": 32,
       "nat": "GHA",
       "num": 25
      },
      {
       "n": "Lucas del Rosario",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 30
      },
      {
       "n": "Paolo Bugas",
       "pos": "MF",
       "age": 32,
       "nat": "PHI",
       "num": 39
      },
      {
       "n": "Patrick Deyto",
       "pos": "GK",
       "age": 36,
       "nat": "PHI",
       "num": 40
      },
      {
       "n": "Audie Menzi",
       "pos": "DF",
       "age": 32,
       "nat": "PHI",
       "num": 44
      },
      {
       "n": "Martini Rey",
       "pos": "FW",
       "age": 27,
       "nat": "PHI",
       "num": 77
      },
      {
       "n": "Kaishu Yamazaki",
       "pos": "MF",
       "age": 29,
       "nat": "JPN",
       "num": 88
      }
     ]
    },
    {
     "id": "maharlika",
     "name": "Maharlika",
     "short": "MAH",
     "city": "Taguig",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-maharlika.png",
     "rep": 60,
     "colors": [
      "#000000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Dini Ouattara",
       "pos": "GK",
       "age": 32,
       "nat": "CIV",
       "num": 1
      },
      {
       "n": "Kang Beom-seok",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 3
      },
      {
       "n": "Santino Rosales",
       "pos": "MF",
       "age": 26,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Enzo Lucindo",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 5
      },
      {
       "n": "Yuya Kashiwabara",
       "pos": "DF",
       "age": null,
       "nat": "JPN",
       "num": 6
      },
      {
       "n": "Fahmi Ibrahim",
       "pos": "FW",
       "age": null,
       "nat": "ERI",
       "num": 7
      },
      {
       "n": "Nathan Rilloraza",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 8
      },
      {
       "n": "Eric Giganto",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 9
      },
      {
       "n": "Jorrel Aristorenas",
       "pos": "MF",
       "age": 32,
       "nat": "PHI",
       "num": 10
      },
      {
       "n": "Kim Ji-an",
       "pos": "FW",
       "age": null,
       "nat": "KOR",
       "num": 11
      },
      {
       "n": "Charlie Beaton",
       "pos": "MF",
       "age": 31,
       "nat": "PHI",
       "num": 12
      },
      {
       "n": "Kim Jin-hyeon",
       "pos": "FW",
       "age": 31,
       "nat": "KOR",
       "num": 14
      },
      {
       "n": "Caelan McLeod",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 16
      },
      {
       "n": "Ivan Ouano",
       "pos": "FW",
       "age": 26,
       "nat": "PHI",
       "num": 17
      },
      {
       "n": "Jerome Marzan",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 19
      },
      {
       "n": "Dean Ebarle",
       "pos": "DF",
       "age": 28,
       "nat": "PHI",
       "num": 20
      },
      {
       "n": "Park Jae-hyun",
       "pos": "MF",
       "age": null,
       "nat": "KOR",
       "num": 21
      },
      {
       "n": "Kenry Balobo",
       "pos": "GK",
       "age": 28,
       "nat": "PHI",
       "num": 22
      },
      {
       "n": "Shane Salino",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 23
      },
      {
       "n": "Kintaro Miyagi",
       "pos": "FW",
       "age": 28,
       "nat": "PHI",
       "num": 24
      },
      {
       "n": "Daniel Oppong",
       "pos": "DF",
       "age": null,
       "nat": "GHA",
       "num": 25
      },
      {
       "n": "Earl Piñero",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 26
      },
      {
       "n": "Haren de Gracia",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 27
      },
      {
       "n": "Tristan Mendoza",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 30
      },
      {
       "n": "Julian Romero",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 33
      },
      {
       "n": "Michael Menzi",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 44
      },
      {
       "n": "Jo Woo-hyuk",
       "pos": "FW",
       "age": null,
       "nat": "KOR",
       "num": 77
      },
      {
       "n": "Nicolas Ferrer",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 88
      },
      {
       "n": "Park Eun-soo",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 99
      }
     ]
    },
    {
     "id": "maniladigger",
     "name": "Manila Digger",
     "short": "MDG",
     "city": "Taguig",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-maniladigger.png",
     "rep": 67,
     "colors": [
      "#FFFF00",
      "#000000"
     ],
     "players": [
      {
       "n": "Michael Asong",
       "pos": "GK",
       "age": 28,
       "nat": "PHI",
       "num": 1
      },
      {
       "n": "Jordan Jarvis",
       "pos": "DF",
       "age": 28,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Shou Sha",
       "pos": "FW",
       "age": null,
       "nat": "CHN",
       "num": 3
      },
      {
       "n": "Assan Badjie",
       "pos": "MF",
       "age": null,
       "nat": "GAM",
       "num": 4
      },
      {
       "n": "Dilane Wamba",
       "pos": "FW",
       "age": null,
       "nat": "CMR",
       "num": 5
      },
      {
       "n": "Daniel Ashley",
       "pos": "DF",
       "age": null,
       "nat": "GHA",
       "num": 6
      },
      {
       "n": "Ifeanyi Ugwu",
       "pos": "MF",
       "age": null,
       "nat": "NGA",
       "num": 8
      },
      {
       "n": "Yuga Watanabe",
       "pos": "FW",
       "age": 30,
       "nat": "JPN",
       "num": 9
      },
      {
       "n": "Saikou Ceesay",
       "pos": "FW",
       "age": 26,
       "nat": "GAM",
       "num": 10
      },
      {
       "n": "Baboucarr Touray",
       "pos": "FW",
       "age": 21,
       "nat": "GAM",
       "num": 11
      },
      {
       "n": "Modou Manneh",
       "pos": "MF",
       "age": 25,
       "nat": "GAM",
       "num": 12
      },
      {
       "n": "Kenji Nishioka",
       "pos": "MF",
       "age": 25,
       "nat": "PHI",
       "num": 14
      },
      {
       "n": "Ousman Gai",
       "pos": "MF",
       "age": 26,
       "nat": "GAM",
       "num": 15
      },
      {
       "n": "Omar Njie",
       "pos": "GK",
       "age": null,
       "nat": "GAM",
       "num": 16
      },
      {
       "n": "Johnmar Barsanilla",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 19
      },
      {
       "n": "Modou Joof",
       "pos": "DF",
       "age": 24,
       "nat": "GAM",
       "num": 20
      },
      {
       "n": "Jeremiah Borlongan",
       "pos": "FW",
       "age": 28,
       "nat": "PHI",
       "num": 21
      },
      {
       "n": "Zachary Taningco",
       "pos": "DF",
       "age": 22,
       "nat": "PHI",
       "num": 22
      },
      {
       "n": "David Sambou",
       "pos": "DF",
       "age": null,
       "nat": "GAM",
       "num": 23
      },
      {
       "n": "OJ Clarino",
       "pos": "DF",
       "age": 36,
       "nat": "PHI",
       "num": 27
      },
      {
       "n": "Nelson Gasic",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 28
      },
      {
       "n": "Shirmar Felongco",
       "pos": "MF",
       "age": 33,
       "nat": "PHI",
       "num": 29
      },
      {
       "n": "Charles Dabao",
       "pos": "DF",
       "age": 30,
       "nat": "PHI",
       "num": 30
      },
      {
       "n": "Christian Schaffner",
       "pos": "DF",
       "age": 26,
       "nat": "PHI",
       "num": 31
      },
      {
       "n": "Justin Baas",
       "pos": "MF",
       "age": 26,
       "nat": "PHI",
       "num": 70
      },
      {
       "n": "Diao Su",
       "pos": "FW",
       "age": null,
       "nat": "CHN",
       "num": 77
      },
      {
       "n": "Troy Limbo",
       "pos": "FW",
       "age": 28,
       "nat": "PHI",
       "num": 98
      },
      {
       "n": "Mustapha Jallow",
       "pos": "FW",
       "age": null,
       "nat": "GAM",
       "num": 99
      }
     ]
    },
    {
     "id": "onetaguig",
     "name": "One Taguig",
     "short": "ONE",
     "city": "Taguig",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-onetaguig.png",
     "rep": 64,
     "colors": [
      "#DC343B",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Miloš Čupić",
       "pos": "GK",
       "age": 27,
       "nat": "SRB",
       "num": 1
      },
      {
       "n": "Frank Akoto",
       "pos": "DF",
       "age": 29,
       "nat": "GHA",
       "num": 3
      },
      {
       "n": "Mathew Custodio",
       "pos": "DF",
       "age": 29,
       "nat": "PHI",
       "num": 5
      },
      {
       "n": "Marcus Haber",
       "pos": "FW",
       "age": 37,
       "nat": "CAN",
       "num": 7
      },
      {
       "n": "Andres Aldeguer",
       "pos": "FW",
       "age": 23,
       "nat": "PHI",
       "num": 9
      },
      {
       "n": "Hamed Hajimehdi",
       "pos": "MF",
       "age": 38,
       "nat": "IRN",
       "num": 10
      },
      {
       "n": "Kenzo Chua",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 11
      },
      {
       "n": "Marvin Bricenio",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 14
      },
      {
       "n": "So Omae",
       "pos": "MF",
       "age": 31,
       "nat": "JPN",
       "num": 15
      },
      {
       "n": "Stephan Schröck",
       "pos": "MF",
       "age": 40,
       "nat": "PHI",
       "num": 17
      },
      {
       "n": "Goldeson",
       "pos": "FW",
       "age": 25,
       "nat": "BRA",
       "num": 18
      },
      {
       "n": "Curt Dizon",
       "pos": "FW",
       "age": 32,
       "nat": "PHI",
       "num": 19
      },
      {
       "n": "Mark Hartmann",
       "pos": "MF",
       "age": 34,
       "nat": "PHI",
       "num": 20
      },
      {
       "n": "Oliver Bias",
       "pos": "MF",
       "age": 25,
       "nat": "PHI",
       "num": 21
      },
      {
       "n": "Ichiro Aoki",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 22
      },
      {
       "n": "Yusif Abdul Razak",
       "pos": "FW",
       "age": null,
       "nat": "GHA",
       "num": 23
      },
      {
       "n": "Jack Zambrano",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 25
      },
      {
       "n": "Patrick Reichelt",
       "pos": "FW",
       "age": 38,
       "nat": "PHI",
       "num": 29
      },
      {
       "n": "Henri Bandeken",
       "pos": "GK",
       "age": 36,
       "nat": "CMR",
       "num": 30
      },
      {
       "n": "Ryen Lim",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 31
      },
      {
       "n": "Gautam Kollabathula",
       "pos": "MF",
       "age": null,
       "nat": "USA",
       "num": 32
      },
      {
       "n": "Diego Aspiras",
       "pos": "MF",
       "age": 22,
       "nat": "PHI",
       "num": 41
      },
      {
       "n": "Stephen Halm",
       "pos": "DF",
       "age": null,
       "nat": "GHA",
       "num": 55
      },
      {
       "n": "Daisuke Sato",
       "pos": "DF",
       "age": 32,
       "nat": "PHI",
       "num": 66
      },
      {
       "n": "Isaac Opoku Agyemang",
       "pos": "FW",
       "age": 27,
       "nat": "GHA",
       "num": 71
      },
      {
       "n": "Naoto Hiraishi",
       "pos": "MF",
       "age": 34,
       "nat": "JPN",
       "num": 88
      },
      {
       "n": "Mahmoud Ali",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 92
      },
      {
       "n": "Pete Forrosuelo",
       "pos": "DF",
       "age": 27,
       "nat": "PHI",
       "num": 99
      }
     ]
    },
    {
     "id": "philarmy",
     "name": "Philippine Army",
     "short": "PHI",
     "city": "Taguig",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-philarmy.png",
     "rep": 58,
     "colors": [
      "#E30022",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "stallion",
     "name": "Stallion Laguna",
     "short": "STA",
     "city": "Biñan",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-stallion.png",
     "rep": 63,
     "colors": [
      "#FF0066",
      "#000000"
     ],
     "players": [
      {
       "n": "Yousuf Butt",
       "pos": "GK",
       "age": 37,
       "nat": "PAK",
       "num": 1
      },
      {
       "n": "Miguel de Mesa",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Matthew Nierras",
       "pos": "DF",
       "age": 33,
       "nat": "PHI",
       "num": 3
      },
      {
       "n": "Nico McMillan",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "Issa Gakou",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Ricardo Sendra",
       "pos": "MF",
       "age": 39,
       "nat": "ARG",
       "num": 6
      },
      {
       "n": "Deane Mountney",
       "pos": "FW",
       "age": null,
       "nat": "NED",
       "num": 8
      },
      {
       "n": "Cristián Ivanobski",
       "pos": "FW",
       "age": 36,
       "nat": "ARG",
       "num": 10
      },
      {
       "n": "Juan Trujillo",
       "pos": "FW",
       "age": 27,
       "nat": "MEX",
       "num": 11
      },
      {
       "n": "Christopher Oren",
       "pos": "DF",
       "age": null,
       "nat": "USA",
       "num": 12
      },
      {
       "n": "Griffin McDaniel",
       "pos": "FW",
       "age": 26,
       "nat": "PHI",
       "num": 14
      },
      {
       "n": "Benoît Beaujeon",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Jvon Cunningham",
       "pos": "MF",
       "age": null,
       "nat": "USA",
       "num": 17
      },
      {
       "n": "Gabriel Farias",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 18
      },
      {
       "n": "Sam Zook",
       "pos": "FW",
       "age": null,
       "nat": "USA",
       "num": 21
      },
      {
       "n": "Kouichi Belgira",
       "pos": "DF",
       "age": 29,
       "nat": "PHI",
       "num": 22
      },
      {
       "n": "Denzel Vasquez",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 24
      },
      {
       "n": "Jerald Aquino",
       "pos": "DF",
       "age": 22,
       "nat": "NMI",
       "num": 25
      },
      {
       "n": "Ken Pryde",
       "pos": "DF",
       "age": 25,
       "nat": "PHI",
       "num": 26
      },
      {
       "n": "Aaron Vasquez",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 27
      },
      {
       "n": "Arnol Tchamgoue",
       "pos": "MF",
       "age": null,
       "nat": "CMR",
       "num": 28
      },
      {
       "n": "Kadji Sorel",
       "pos": "GK",
       "age": null,
       "nat": "CMR",
       "num": 29
      },
      {
       "n": "Patrick Zang",
       "pos": "MF",
       "age": null,
       "nat": "CMR",
       "num": 30
      },
      {
       "n": "Abraham Placito",
       "pos": "MF",
       "age": 32,
       "nat": "USA",
       "num": 32
      },
      {
       "n": "Terence Smith",
       "pos": "DF",
       "age": 35,
       "nat": "BRB",
       "num": 42
      },
      {
       "n": "Kevin Ebene Moukouta",
       "pos": "FW",
       "age": 32,
       "nat": "CMR",
       "num": 45
      },
      {
       "n": "Tremaine Castillo",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 50
      },
      {
       "n": "Stephen Banor",
       "pos": "DF",
       "age": null,
       "nat": "GHA",
       "num": 55
      },
      {
       "n": "Yogo Lottin",
       "pos": "MF",
       "age": null,
       "nat": "CMR",
       "num": 71
      },
      {
       "n": "Amir Memari",
       "pos": "FW",
       "age": 33,
       "nat": "IRN",
       "num": 77
      },
      {
       "n": "Zamoranho Ho-A-Tham",
       "pos": "FW",
       "age": 30,
       "nat": "SUR",
       "num": 80
      },
      {
       "n": "Patrick Lingg",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 84
      },
      {
       "n": "Magson Dourado",
       "pos": "FW",
       "age": 34,
       "nat": "BRA",
       "num": 88
      },
      {
       "n": "Ousmane Badji",
       "pos": "DF",
       "age": 32,
       "nat": "FRA",
       "num": 95
      },
      {
       "n": "Javi Coscolluela",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 99
      }
     ]
    },
    {
     "id": "tuloy",
     "name": "Tuloy",
     "short": "TUL",
     "city": "Muntinlupa",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-tuloy.png",
     "rep": 58,
     "colors": [
      "#545AA7",
      "#000000"
     ],
     "players": [
      {
       "n": "Michael Antilo",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 1
      },
      {
       "n": "Rocky Grizola",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Bryant Sidney",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 3
      },
      {
       "n": "Cyrus Gamboa",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 6
      },
      {
       "n": "Cyrelle Saut",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 7
      },
      {
       "n": "Syron Saut",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 8
      },
      {
       "n": "Gabriel Vergara",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 9
      },
      {
       "n": "Harry Nuñez",
       "pos": "MF",
       "age": 22,
       "nat": "PHI",
       "num": 10
      },
      {
       "n": "JastIn Lupango",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 11
      },
      {
       "n": "Jhon Diaz",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 12
      },
      {
       "n": "Razel Aguila",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 13
      },
      {
       "n": "Denmark Uracoy",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 14
      },
      {
       "n": "Jian Capistrano",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 15
      },
      {
       "n": "Zyrel Randing",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 16
      },
      {
       "n": "John Lloyd Jalique",
       "pos": "FW",
       "age": 22,
       "nat": "PHI",
       "num": 17
      },
      {
       "n": "Everth Farnazo",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 19
      },
      {
       "n": "Alvin Quidores",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 23
      },
      {
       "n": "Lawrence Binalong",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 24
      },
      {
       "n": "Clark Gobuyan",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 25
      },
      {
       "n": "Rommy Dayandayan",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 28
      },
      {
       "n": "Nelboy Panuman",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 29
      },
      {
       "n": "Markus Toves",
       "pos": "FW",
       "age": 19,
       "nat": "NMI",
       "num": 42
      },
      {
       "n": "Chrisjan Tambilawan",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 51
      },
      {
       "n": "Zaijan Delicana",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": null
      },
      {
       "n": "Hamdani Nor",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": null
      },
      {
       "n": "Prince Amancio",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": null
      }
     ]
    },
    {
     "id": "mendiola",
     "name": "Valenzuela PB–Mendiola",
     "short": "VPM",
     "city": "Valenzuela",
     "stadium": "Rizal Memorial Stadium",
     "cap": 12873,
     "logo": "assets/logos/phi-mendiola.png",
     "rep": 58,
     "colors": [
      "#CB0101",
      "#000000"
     ],
     "players": [
      {
       "n": "Ali Pourallahyar",
       "pos": "GK",
       "age": null,
       "nat": "IRN",
       "num": 1
      },
      {
       "n": "Kevin Skinker",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 2
      },
      {
       "n": "Reggie Sulit",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 3
      },
      {
       "n": "Julian Perilla",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 4
      },
      {
       "n": "George Pitkeathley",
       "pos": "MF",
       "age": null,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Arturo Charría",
       "pos": "MF",
       "age": null,
       "nat": "COL",
       "num": 6
      },
      {
       "n": "Elljhone Rasonable",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 7
      },
      {
       "n": "Yuan Reña",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 8
      },
      {
       "n": "Kenneth Payosalan",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 9
      },
      {
       "n": "Mehdi Ghobadi",
       "pos": "MF",
       "age": null,
       "nat": "IRN",
       "num": 10
      },
      {
       "n": "Adonai Gomez",
       "pos": "FW",
       "age": null,
       "nat": "GHA",
       "num": 11
      },
      {
       "n": "Keith Edulan",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 12
      },
      {
       "n": "Hyeon-ho Kyoung",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 13
      },
      {
       "n": "Victor Felicia",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 14
      },
      {
       "n": "Lien Dale Manuel",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 16
      },
      {
       "n": "Salar Nezamikhah",
       "pos": "MF",
       "age": null,
       "nat": "IRN",
       "num": 17
      },
      {
       "n": "Nikko Arañas",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 18
      },
      {
       "n": "Yohann Fofana",
       "pos": "MF",
       "age": null,
       "nat": "CIV",
       "num": 19
      },
      {
       "n": "Remedy Zlehwolo",
       "pos": "MF",
       "age": null,
       "nat": "USA",
       "num": 20
      },
      {
       "n": "John Tirado",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 21
      },
      {
       "n": "Eldwin Escosora",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 22
      },
      {
       "n": "Eric Manlapas",
       "pos": "MF",
       "age": null,
       "nat": "PHI",
       "num": 23
      },
      {
       "n": "Ali Ghamloush",
       "pos": "MF",
       "age": null,
       "nat": "LBN",
       "num": 26
      },
      {
       "n": "Amir Aningalan",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 28
      },
      {
       "n": "Divine Uguafakwu",
       "pos": "FW",
       "age": null,
       "nat": "NGR",
       "num": 29
      },
      {
       "n": "Domenic-Shawn Davis",
       "pos": "FW",
       "age": null,
       "nat": "USA",
       "num": 30
      },
      {
       "n": "Arjun Lasco",
       "pos": "GK",
       "age": null,
       "nat": "PHI",
       "num": 31
      },
      {
       "n": "Jay Soberano",
       "pos": "FW",
       "age": null,
       "nat": "PHI",
       "num": 32
      },
      {
       "n": "Maleek Powell",
       "pos": "FW",
       "age": 24,
       "nat": "CAY",
       "num": 45
      },
      {
       "n": "Keyvan Mottaghian",
       "pos": "GK",
       "age": null,
       "nat": "AFG",
       "num": 49
      },
      {
       "n": "Park Young-min",
       "pos": "DF",
       "age": null,
       "nat": "KOR",
       "num": 66
      },
      {
       "n": "Onyeka Obi",
       "pos": "FW",
       "age": null,
       "nat": "NGR",
       "num": 70
      },
      {
       "n": "Amirmohammad Azadnouran",
       "pos": "MF",
       "age": null,
       "nat": "IRN",
       "num": 77
      },
      {
       "n": "Jae-hong Song",
       "pos": "FW",
       "age": null,
       "nat": "KOR",
       "num": 80
      },
      {
       "n": "Jimson Crestal",
       "pos": "DF",
       "age": null,
       "nat": "PHI",
       "num": 98
      },
      {
       "n": "Yohan Mbida",
       "pos": "FW",
       "age": null,
       "nat": "CMR",
       "num": 99
      }
     ]
    }
   ]
  }
 ],
 "indonesiaLower": {
  "liga3": {
   "name": "Liga Nusantara",
   "clubs": [
    {
     "id": "batavia",
     "name": "Batavia",
     "short": "BAT",
     "city": "South Jakarta",
     "stadium": "Soemantri Brodjonegoro Stadium",
     "cap": 5000,
     "logo": "assets/logos/idn3-batavia.png",
     "rep": 53,
     "colors": [
      "#0000FF",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Reza Ardiansyah",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Gevin Simopiaref",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Muhammad Khosiin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Radittia Agustin",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Brian Bagaskara",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Reza Alfariz",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Misbakhul Choiri",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Revan Nurianto",
       "pos": "FW",
       "age": 24,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Ferry Cahyo",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Fahad Abdullah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Rafly Aziz",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Farhan Aidyl",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Saiful Arifin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Syahwal Ginting",
       "pos": "MF",
       "age": 23,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Noer Wahid",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Faozan Tamami",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Ardian Syahputra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Arkaan Putra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 41
      },
      {
       "n": "Syukron Al Hamdi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 44
      },
      {
       "n": "Danilo Mote",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 49
      },
      {
       "n": "Marcell Rumkabu",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 54
      },
      {
       "n": "Ahmad Muhazir",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 57
      },
      {
       "n": "Syarif Rafa",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 67
      },
      {
       "n": "Rahmad Hidaya",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Alarice Nesta",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Chandra Riyanto",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Mikhail Siholnaune",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 97
      },
      {
       "n": "Romeo Milano",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "dejan",
     "name": "Dejan",
     "short": "DEJ",
     "city": "Depok",
     "stadium": "Merpati Stadium",
     "cap": 10000,
     "logo": "assets/logos/idn3-dejan.png",
     "rep": 59,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Rizky Dwi Nugraha",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Ahmad Fahd",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Fava Sheva",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Riski Ramadhan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Fellipe Veloso",
       "pos": "FW",
       "age": null,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Giofani",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Ruben Rafli",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Irvan Febrianto",
       "pos": "DF",
       "age": 30,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Ji Da-bin",
       "pos": "MF",
       "age": 20,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Ryanata Yoga",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Keven Alleson",
       "pos": "DF",
       "age": null,
       "nat": "BRA",
       "num": 18
      },
      {
       "n": "Muhammad Sadewa",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Titan Agung",
       "pos": "FW",
       "age": 25,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Hanis Sagara Putra",
       "pos": "FW",
       "age": 27,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Wisal El Burji",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Atha Jabrani",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Kahar Kalu Muzakkar",
       "pos": "FW",
       "age": 27,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Hattam Pratama",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Rayhan Putra Bayu",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Braif Fatari",
       "pos": "MF",
       "age": 24,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Achmad Riyadi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 37
      },
      {
       "n": "Dimitri Lima",
       "pos": "MF",
       "age": null,
       "nat": "BRA",
       "num": 53
      },
      {
       "n": "Mochammad Supriadi",
       "pos": "FW",
       "age": 24,
       "nat": "IDN",
       "num": 54
      },
      {
       "n": "Umar Thoriq",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 64
      },
      {
       "n": "Irwanto Bajo",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Fajar Ali Syahbana",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 69
      },
      {
       "n": "Panggih Prio",
       "pos": "GK",
       "age": 28,
       "nat": "IDN",
       "num": 75
      },
      {
       "n": "Danial El Zeno",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 78
      },
      {
       "n": "Genta Alparedo",
       "pos": "MF",
       "age": 25,
       "nat": "IDN",
       "num": 79
      },
      {
       "n": "Abdul Aziz",
       "pos": "MF",
       "age": 32,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Dimas Galih Pratama",
       "pos": "GK",
       "age": 34,
       "nat": "IDN",
       "num": 92
      },
      {
       "n": "Rical Vieri",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 93
      },
      {
       "n": "Adam Maulana",
       "pos": "MF",
       "age": 29,
       "nat": "IDN",
       "num": 97
      }
     ]
    },
    {
     "id": "gresikunited",
     "name": "Gresik United",
     "short": "GRE",
     "city": "Gresik",
     "stadium": "Gelora Joko Samudro Stadium",
     "cap": 25000,
     "logo": "assets/logos/idn3-gresikunited.png",
     "rep": 58,
     "colors": [
      "#FFF000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Jatmiko Subagyo",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Rafli Bahasuan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Alif Jaelani",
       "pos": "MF",
       "age": 24,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Alwi Furqon",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Deco Novero",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Rafi Herlian",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Sayfullah Kader",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Sayfullah Salim",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Fadilla Akbar",
       "pos": "MF",
       "age": 25,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Ade Saihitua",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Maulana Kusuma",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Aldi Kusuma",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Cesa Ayaramatan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Afreza Davino",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Abdul Rahman Abanda",
       "pos": "DF",
       "age": 36,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Dzaki Alamsyah",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Lalu Muhammad Rizki",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Jordan Zamorano",
       "pos": "MF",
       "age": 25,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Lukman Fajri",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Shahih Risandy",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Baihaqi Rifai",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Dedi Tri Saputra",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Joko Supriyanto",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Wahyu Agong",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 46
      },
      {
       "n": "Ndawi Wandik",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 47
      },
      {
       "n": "Syamil Bahij",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Dian Ardiansyah",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 85
      },
      {
       "n": "Bhirawa Anoraga",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Nassim Fauzi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Oscar Novangga",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "nusantaralampung",
     "name": "Nusantara Lampung",
     "short": "NUS",
     "city": "Bandar Lampung",
     "stadium": "Pahoman Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn3-nusantaralampung.png",
     "rep": 54,
     "colors": [
      "#0000CD",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Mohamed Keita",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Aray Suhendri",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Andi Sopian",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Rishadi Fauzi",
       "pos": "FW",
       "age": 36,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Reza Zuhro",
       "pos": "MF",
       "age": 22,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Reza Fahlevi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Dafa Pratama",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Nevy Duaramury",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Arya Pratama",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Boateng Prince",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Farel Putra",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Resa Aditya",
       "pos": "MF",
       "age": 22,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Ayuep Yulianto",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Moise Emmanuel",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Wawan Sumadi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Abdullatif Triansyah",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Aziz Fathahilah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Fahmi Ardianshya",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Noval Ferdiansyah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Iqbal Gio",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Fairuz Zidan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Rakha Shabir",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Muhammad Haikal",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Dzaki Nurfaizi",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 61
      },
      {
       "n": "Fauzan Nabil",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 69
      },
      {
       "n": "Muhammad Salas",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Eros Dermawan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 80
      },
      {
       "n": "Yudaquel",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 81
      },
      {
       "n": "Bima Zawawi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 96
      },
      {
       "n": "Donald Bissa",
       "pos": "FW",
       "age": 35,
       "nat": "CIV",
       "num": 99
      }
     ]
    },
    {
     "id": "pekanbaru",
     "name": "Pekanbaru",
     "short": "PEK",
     "city": "Pekanbaru",
     "stadium": "Garuda Sakti",
     "cap": 15000,
     "logo": "assets/logos/idn3-pekanbaru.png",
     "rep": 52,
     "colors": [
      "#0000FF",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Dika Saputra",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Bintang Delpadillah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Muhammad Mukhlis",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Surya Admaja",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Rafly Sanjaya",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Yudhi Adytia",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Ali Ichsan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Zidane Wahyudi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Dama Indriyana",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Haidar Abdan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Bani Mustofa",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Januardi Ananda",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Syendio Fernanda",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Syafrinaldi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Suhendra Saputra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Valin Twino",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Enrico Delfiendra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Adly Ronand",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Made Kaicen",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 43
      },
      {
       "n": "Marcello",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 47
      },
      {
       "n": "Fajira Aqhiyar",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 67
      },
      {
       "n": "Muhammad Adam",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 74
      },
      {
       "n": "Wahyu Mulya",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Enriyan Fahri",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 80
      },
      {
       "n": "Mukhti Alhaq",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 84
      },
      {
       "n": "Adif Nor Haizat",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 97
      },
      {
       "n": "Husen Doli",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "persebata",
     "name": "Persebata",
     "short": "PER",
     "city": "Lembata",
     "stadium": "Oepoi Stadium",
     "cap": 10000,
     "logo": "assets/logos/idn3-persebata.png",
     "rep": 50,
     "colors": [
      "#0000FF",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Angga Sukmantoro",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Ali Anwar",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Arya Abdullah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Valentinus Rimo",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Khoirul Anwar",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Petrus Dulimaking",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Yohanes Toi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Fransisko Kota",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Marinus Nembafu",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Juan Simopiaref",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Ronaldus Sambi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Yohanes Kopong",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Haidar Abdan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Imran Hamsi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Abdul Mahmud",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Yohanes Baghi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Asmin Dani",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Jepli Matondang",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Yohanes Ihing",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Zidane Zulkarnaen",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Fandy Tanauma",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Juang Pratama",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 35
      },
      {
       "n": "Gesang Hidayatullah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 53
      },
      {
       "n": "Jhordy Pradana",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 54
      },
      {
       "n": "Bryan Fomeni",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 73
      },
      {
       "n": "Rafa Faaza",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 74
      },
      {
       "n": "Miftakhul Ilham",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Yoska Cavalera",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Al Wino Zacqy",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 96
      },
      {
       "n": "Pius Pero",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "perseden",
     "name": "Perseden",
     "short": "PER",
     "city": "Denpasar",
     "stadium": "Ngurah Rai Stadium",
     "cap": 12000,
     "logo": "assets/logos/idn3-perseden.png",
     "rep": 52,
     "colors": [
      "#FF6600",
      "#000000"
     ],
     "players": [
      {
       "n": "Komang Ari",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Farhan Ramdani",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Alfian Alfarid",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Gede Agus",
       "pos": "DF",
       "age": 24,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Alexandrow Benmetan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "I Wayan Adinata",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Danil Reza",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Egy Panyonga",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Kadek Juliantara",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Larsan Holo",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Julyo Haraiva",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Ridho Al Wafaa",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Kadek Yoga Prasetya",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Gede Sunu",
       "pos": "MF",
       "age": 24,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Junius Bate",
       "pos": "MF",
       "age": 33,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "I Made Antha Wijaya",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "I Gede Eka Darma Putra",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Komang Agus",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Gerry Wilson",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Subri Umarella",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 35
      },
      {
       "n": "Komang Saskara",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 43
      },
      {
       "n": "Joriel Tuhuteru",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 52
      },
      {
       "n": "Bima Aidil",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 56
      },
      {
       "n": "Kadek Ari",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 57
      },
      {
       "n": "Bagus Bramastha",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 74
      },
      {
       "n": "Putu Agus Andika",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 81
      },
      {
       "n": "Komang Dedi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Kadek Riksa",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Nathan Suarnatya",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 90
      }
     ]
    },
    {
     "id": "persekabpas",
     "name": "Persekabpas",
     "short": "PER",
     "city": "Pasuruan",
     "stadium": "R. Soedarsono Stadium",
     "cap": 10000,
     "logo": "",
     "rep": 54,
     "colors": [
      "#FF4500",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Imam Aldi Saputra",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Joko Susilo",
       "pos": "DF",
       "age": 30,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Alexandro Kamuru",
       "pos": "DF",
       "age": 21,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Fran Saputra",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Obet Choiri",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Teddy Galih",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Galang Saputra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Wisnu Tegar",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Beto Gonçalves",
       "pos": "FW",
       "age": 45,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Mukhammad Nurchaqiqi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Firman Mutalib",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Farhan Irwansyah",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Nabil Asyura",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Raihan Dwi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Beri Santoso",
       "pos": "FW",
       "age": 22,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Juan Evan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Osvaldo Haay",
       "pos": "FW",
       "age": 29,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Deva Naufel",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Ickbal Maulana",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Orgenes Liberti",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Abdul Hamid",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Ali Mashori",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Taufiq Febriyanto",
       "pos": "MF",
       "age": 29,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Yuniar Anif",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Devit Pakage",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 35
      },
      {
       "n": "Alfons Migau",
       "pos": "MF",
       "age": 28,
       "nat": "IDN",
       "num": 48
      },
      {
       "n": "Rexa Abdi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Mohammad Rifki",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 85
      },
      {
       "n": "Zidan Afreza",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 93
      },
      {
       "n": "Burhan Afiludin",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Farid Fauzi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "perserang",
     "name": "Perserang",
     "short": "PER",
     "city": "Serang",
     "stadium": "Maulana Yusuf Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn3-perserang.png",
     "rep": 56,
     "colors": [
      "#87CEEB",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Reza Satria",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Abi Bustomi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Hari Habrian",
       "pos": "MF",
       "age": 34,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Radaskus Wowa",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Arbeta Rockyawan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Didan Paulista",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Wondo Sulaeman",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Mohammad Rafli",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Achmad Afandi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Ikbal Khadafi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Iqbal Priambudi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Muhyi Azis",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Raffi Ramadhan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Afiful Huda",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Sadek Tuakia",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Satrio Bismo",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Muhammad Kodofi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Rajendra Ramadhan",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Wida Ariadi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Fadel Pattiiha",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Gading mahardian",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Muhammad Randhika",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Indra Saputra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Egi Regiansyah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 39
      },
      {
       "n": "Imam Mahmudi",
       "pos": "DF",
       "age": 32,
       "nat": "IDN",
       "num": 49
      },
      {
       "n": "Habbi Ilyasa",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Dama Indriyana",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 96
      }
     ]
    },
    {
     "id": "persewar",
     "name": "Persewar",
     "short": "PER",
     "city": "Waropen",
     "stadium": "Mandala Stadium",
     "cap": 30000,
     "logo": "assets/logos/idn3-persewar.png",
     "rep": 56,
     "colors": [
      "#FFFF00",
      "#800000"
     ],
     "players": [
      {
       "n": "Samuel Mahuze",
       "pos": "GK",
       "age": null,
       "nat": "",
       "num": 1
      },
      {
       "n": "Anthonius Kipin",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 2
      },
      {
       "n": "Fardiansyah",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 4
      },
      {
       "n": "Wenceslaus Fangohoy",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 5
      },
      {
       "n": "Julyan Onna",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 6
      },
      {
       "n": "Fredi Isir",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 7
      },
      {
       "n": "Melianus Maker",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 9
      },
      {
       "n": "Zulkifli Kosepa",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 12
      },
      {
       "n": "Alberto Yumawe",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 14
      },
      {
       "n": "Yusuf Marani",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 15
      },
      {
       "n": "Salvador Ayomi",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 17
      },
      {
       "n": "Rafiko Nawipa",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 19
      },
      {
       "n": "Devano Dwaramury",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 21
      },
      {
       "n": "Yanto Basna",
       "pos": "DF",
       "age": 31,
       "nat": "",
       "num": 23
      },
      {
       "n": "Firman Syahbas",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 24
      },
      {
       "n": "Rangga Pratama",
       "pos": "GK",
       "age": 30,
       "nat": "",
       "num": 26
      },
      {
       "n": "Yohanis Tjoe",
       "pos": "DF",
       "age": 41,
       "nat": "",
       "num": 29
      },
      {
       "n": "Sheva Ananda",
       "pos": "GK",
       "age": null,
       "nat": "",
       "num": 31
      },
      {
       "n": "Andi Kayoi",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 38
      },
      {
       "n": "Tobias Solossa",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 46
      },
      {
       "n": "Yulyan Tjoe",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 55
      },
      {
       "n": "Daud Kararbo",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 66
      },
      {
       "n": "Maikelgregorio Kowo",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 80
      },
      {
       "n": "Yesaya Kogoya",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 81
      },
      {
       "n": "Aurilie Lewerissa",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 88
      },
      {
       "n": "James Wanena",
       "pos": "DF",
       "age": null,
       "nat": "",
       "num": 90
      },
      {
       "n": "Wellem Buinei",
       "pos": "MF",
       "age": null,
       "nat": "",
       "num": 92
      },
      {
       "n": "Rivaldo Wally",
       "pos": "FW",
       "age": null,
       "nat": "",
       "num": 99
      }
     ]
    },
    {
     "id": "persibabantul",
     "name": "Persiba Bantul",
     "short": "PER",
     "city": "Bantul",
     "stadium": "Sultan Agung Stadium",
     "cap": 30000,
     "logo": "assets/logos/idn3-persibabantul.png",
     "rep": 54,
     "colors": [
      "#ED1E24",
      "#BF2022"
     ],
     "players": [
      {
       "n": "Wiganda Pradika",
       "pos": "DF",
       "age": 35,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Mifthahul Ulya",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Antoni Nugroho",
       "pos": "MF",
       "age": 32,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Aidun Sastra Utami",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Reyki Fariz",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Aldito Quarisma",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Lorenzo Gomes",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Marcell Januar",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Arsil Anas",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Syarif Wijianto",
       "pos": "MF",
       "age": 32,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Fachrizal Maulana",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Risky Dwiyan",
       "pos": "MF",
       "age": 27,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Aulia Wirawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Vengko Armedya",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Febryansyah Sanusi",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Tegar Aditya",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Choirul Anwar",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Tito Wicaksono",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Albert Hartanto",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Dharmajati Putra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Rian Ramadan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Joseph Kurniawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Tsabitah Anafi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 35
      },
      {
       "n": "Victory Nanung",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 54
      },
      {
       "n": "Bima Natanegara",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Iqbal Dalimunthe",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 73
      },
      {
       "n": "Sandi Samosir",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Yogi Hermawan",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 81
      },
      {
       "n": "Elvateeh Akhada",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 86
      },
      {
       "n": "Ahmad Rifal",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Rakha Zulhilmi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 98
      }
     ]
    },
    {
     "id": "persibo",
     "name": "Persibo",
     "short": "PER",
     "city": "Bojonegoro",
     "stadium": "Letjen Haji Sudirman Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn3-persibo.png",
     "rep": 57,
     "colors": [
      "#FF5E00",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Crah Eka Angger",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Tegar Shevanton",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Sehabudin Ahmad",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Marvin Nugraha",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Kaka Putra Pramana",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Iqbal Tri Saputra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Rivaldi Bawuo",
       "pos": "FW",
       "age": 33,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Nurul Fuadi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Aditya Rangga",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Aldo Fernandi",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Zulkifli Yahya",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Reza Irfana",
       "pos": "MF",
       "age": 27,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Juan Valleron",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Diaz Prambodo",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Qaqa Basham",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Dios Dosi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Aaron Yekti",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Rio Valentino",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Romeo Abisha",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Basajum Latuconsina",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Kafka Azwa",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 34
      },
      {
       "n": "Azril Deco",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 38
      },
      {
       "n": "Syarful Muwadam",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 49
      },
      {
       "n": "Adi Purnama",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 58
      },
      {
       "n": "Fahad Azwi",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 59
      },
      {
       "n": "Odhi Syah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Amir Hamzah",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 67
      },
      {
       "n": "Jovan Syahwa",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 76
      },
      {
       "n": "Putra Chaniago",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 77
      }
     ]
    },
    {
     "id": "persikakaranganyar",
     "name": "Persika Karanganyar",
     "short": "PER",
     "city": "Karanganyar",
     "stadium": "Angkatan 45",
     "cap": 5000,
     "logo": "assets/logos/idn3-persikakaranganyar.png",
     "rep": 51,
     "colors": [
      "#0000BF",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Muhammad Faza",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Dhanu Syahputra",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Abi Defa Marendra",
       "pos": "MF",
       "age": 27,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Ifan Izdihar",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Mochamad Ragil",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Rexo Dolby",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Yogiek Fernanda",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Khaiz Rayyan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Reyhan Firdaus",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Roni Sugeng",
       "pos": "MF",
       "age": 28,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Arif Agung Musthofa",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Lionel Zahra",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Rio Saputro",
       "pos": "DF",
       "age": 31,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Syaiful Asri",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Ibnul Mubarak",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Fabian Aslam",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Wawan Febrianto",
       "pos": "FW",
       "age": 32,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Yulfikar Mansur",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Mohamad Iqbal",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Nuri Agus Wibowo",
       "pos": "GK",
       "age": 25,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Luqman Fadhil",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 32
      },
      {
       "n": "Arya Sheka",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Relosa Rivan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 36
      },
      {
       "n": "Musril",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 38
      },
      {
       "n": "Nur Aziz",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 52
      },
      {
       "n": "Umar",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Hasan Khotim Rifa'i",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 79
      },
      {
       "n": "Febrian Triyanto",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Yuda Editya",
       "pos": "FW",
       "age": 22,
       "nat": "IDN",
       "num": 99
      },
      {
       "n": "Davin Armadheni",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Restu Hamdani",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Afdal Yusra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      }
     ]
    },
    {
     "id": "persikabo1973",
     "name": "Persikabo 1973",
     "short": "PER",
     "city": "Bogor",
     "stadium": "Pakansari Stadium",
     "cap": 30000,
     "logo": "assets/logos/idn3-persikabo1973.png",
     "rep": 57,
     "colors": [
      "#005D40",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Ahmad Wahyudi",
       "pos": "DF",
       "age": 25,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Syukran Arabia",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Irman Toberru",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Abdullatif Adi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Fillah Rohmatuloh",
       "pos": "FW",
       "age": 23,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Abdul Rahman",
       "pos": "DF",
       "age": 38,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Farel Putra",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Dwiyanto Susilo",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Zahid Amel",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Dalmiansyah Matutu",
       "pos": "MF",
       "age": 30,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Fadhil Aksah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Brama Siwi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Dhaffa Putra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Isfandyar Abdillah",
       "pos": "MF",
       "age": 19,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Bagas Umar",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 37
      },
      {
       "n": "Zul Azhar",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 38
      },
      {
       "n": "Nursyam",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 44
      },
      {
       "n": "Ridho Surya",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 45
      },
      {
       "n": "Muhammad Fikram",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 47
      },
      {
       "n": "Junaidi Bakhtiar",
       "pos": "GK",
       "age": 31,
       "nat": "IDN",
       "num": 57
      },
      {
       "n": "Akbar Hermawan",
       "pos": "MF",
       "age": 28,
       "nat": "IDN",
       "num": 67
      },
      {
       "n": "Wahyu Saputro",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Apriyanto Nurdin",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 74
      },
      {
       "n": "Nugroho Fatchur Rochman",
       "pos": "MF",
       "age": 30,
       "nat": "IDN",
       "num": 75
      },
      {
       "n": "Delan Selang",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Yogi Novrian",
       "pos": "MF",
       "age": 32,
       "nat": "IDN",
       "num": 78
      },
      {
       "n": "Basroh Alamsah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 83
      },
      {
       "n": "Ahmad Rifal",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Al Wino Zacqy",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 96
      }
     ]
    },
    {
     "id": "persikota",
     "name": "Persikota",
     "short": "PER",
     "city": "Tangerang",
     "stadium": "Benteng Reborn Stadium",
     "cap": 7500,
     "logo": "assets/logos/idn3-persikota.png",
     "rep": 55,
     "colors": [
      "#FFFF00",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Daffa Fahish",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Tezar Briantama",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Xavier Alexei",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Reksa Maulana",
       "pos": "MF",
       "age": 28,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Ramadani Kusuma",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Fernando Seboneno",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Samsudin",
       "pos": "FW",
       "age": 29,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Rifqi Zulianur",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Ikhsan Marzuki",
       "pos": "DF",
       "age": 26,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Riski Ramadhan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Yuwanda Saragih",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Sandi Prasetya",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Fiore Alifasyah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Adam Wardiansyah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Femas Crespo",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Ahmad Rifai",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Bagus Radhytia",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Akmal Yudistira",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Sahrul Reza",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Taoriq Asis",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 32
      },
      {
       "n": "Faisal Rizky",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Rafa Irsyad",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 37
      },
      {
       "n": "Chandra Waskito",
       "pos": "FW",
       "age": 32,
       "nat": "IDN",
       "num": 50
      },
      {
       "n": "Airlangga Mutamasiqdina",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 51
      },
      {
       "n": "Alvyn Permana",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 52
      },
      {
       "n": "Satria Dinata",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 58
      },
      {
       "n": "Beni Oktovianto",
       "pos": "FW",
       "age": 28,
       "nat": "IDN",
       "num": 62
      },
      {
       "n": "Dimas Prasetyo",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Satria Maulana",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Reyhan Syahputra",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Afdal Yusra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 91
      }
     ]
    },
    {
     "id": "persikutimunited",
     "name": "Persikutim United",
     "short": "PER",
     "city": "East Kutai",
     "stadium": "Kudungga",
     "cap": 10000,
     "logo": "assets/logos/idn3-persikutimunited.png",
     "rep": 49,
     "colors": [
      "#FF6100",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Rangga Choirul",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Rygan Pramudya",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Ergun Arif",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Maulana Ramadhika",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Andhika Bawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Anugrah Muis",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Muhammad Rifaldi",
       "pos": "DF",
       "age": 30,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Sílvio Escobar",
       "pos": "FW",
       "age": 40,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Adrian Sunusi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Dicky Kurniawan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Muhammad Ghiffari",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Sahrul Madani",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Hairul Murdifin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Hajir Suryana",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Nabiq Muntas",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Hafied Farshandy",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Farham Al Gufari",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Muhammad Gymnastiar",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Juanda Saputra",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Ridho Anastamami",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Ilham Fahmi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 36
      },
      {
       "n": "Rival Hidayat",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 38
      },
      {
       "n": "Takwir Rahman",
       "pos": "MF",
       "age": 27,
       "nat": "IDN",
       "num": 55
      },
      {
       "n": "Muhamad Faizal",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 63
      },
      {
       "n": "Huone Figo",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 70
      },
      {
       "n": "Aji Kurniawan",
       "pos": "FW",
       "age": 26,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Ashari",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Muhammad Taufiq",
       "pos": "MF",
       "age": 40,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Andika Tata",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 90
      },
      {
       "n": "Ricky Nanda",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 99
      },
      {
       "n": "Sandro Liwu",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      }
     ]
    },
    {
     "id": "persinabsangmaestro",
     "name": "Persinab Sang Maestro",
     "short": "PSM",
     "city": "Nabire",
     "stadium": "Siriwini",
     "cap": 10000,
     "logo": "assets/logos/idn3-persinabsangmaestro.png",
     "rep": 50,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Zaki Sapari",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Yuli Kotouki",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Musa Kubia",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Almahi Ash Shidiq",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Hasan Ali",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Daud Kararbo",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Samuel Yobe",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Husnuzhon",
       "pos": "FW",
       "age": 29,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Dejan Gluesevic",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Yosmus Dudai",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Paulus Gilber",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Danie Pratama",
       "pos": "DF",
       "age": 31,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Donny Monim",
       "pos": "DF",
       "age": 31,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Irwan Nur",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Wempi Woppi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Marchel Logoff",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Rendika Pratama",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Arody Uopdana",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Syafiq Falah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Andika Saputra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Melvis Uaga",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Niel Wandik",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Syahrul Adhitya",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Nur Fauzyan",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Sulaeman",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 36
      },
      {
       "n": "Dandi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 69
      },
      {
       "n": "Yan Kayoi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 75
      },
      {
       "n": "Gilbert Rumbarak",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Ilham Bimantara",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Jimmy Aronggear",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 97
      }
     ]
    },
    {
     "id": "persipa",
     "name": "Persipa",
     "short": "PER",
     "city": "Pati",
     "stadium": "Joyokusumo",
     "cap": 10000,
     "logo": "assets/logos/idn3-persipa.png",
     "rep": 55,
     "colors": [
      "#990000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Marcel Prasetyo",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Yudha Febrian",
       "pos": "DF",
       "age": 24,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Dwi Andhika Bawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Ardiansyah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Yudha Risky Irawan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Muhammad Saefullah",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Ade Kurniawan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Fatkur Rohman Wahib",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Ikhfanul Alam",
       "pos": "DF",
       "age": 34,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Riza Fahlevy",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Zidan Ramadhan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Syarif Rafa",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Andhika Reza Priyanto",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Munirul Anam",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Faqih Tahapary",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Ferdian Gunawan",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Habib Rohman",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Dinar Safi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Dava Sangga",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Akmil Syahrandi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Farrel Arya",
       "pos": "FW",
       "age": 24,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Fajar Ananta Putra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Gada Ramadhan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Adhiel Tristanto",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Khoirul Huda",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 32
      },
      {
       "n": "Azura Permana",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 36
      },
      {
       "n": "Ahmed Syuhada",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 42
      },
      {
       "n": "Figo Firmansyah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Damar Hasan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 78
      },
      {
       "n": "Aminudin Noor",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 87
      }
     ]
    },
    {
     "id": "persitara",
     "name": "Persitara",
     "short": "PER",
     "city": "North Jakarta",
     "stadium": "Tugu Stadium",
     "cap": 4000,
     "logo": "assets/logos/idn3-persitara.png",
     "rep": 53,
     "colors": [
      "#FFFFFF",
      "#0000FF"
     ],
     "players": [
      {
       "n": "Mizan Agin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Rosyid Irvani",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Zardan Aroby",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Firmansyah Ahmad",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Muhammad Kandias",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Naufal Choliq",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Al Wino Zacqy",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Alfredo Arya",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Dastin Mahardika",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Orlen Islami",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Zahid Amel",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Dalmiansyah Matutu",
       "pos": "MF",
       "age": 30,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Fadhil Akash",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Muhammad Mishbah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Ajik Mashudi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Emir Reza",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Daffa Al Nugraha",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Reja Kurniawan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 39
      },
      {
       "n": "Gesang Hidayatullah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 53
      },
      {
       "n": "Ardan Fibryan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Risal",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 69
      },
      {
       "n": "Ryan Pamungkas",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Zarhan Fahrezi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Ibnu Sina",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Kakang Juventus",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 89
      },
      {
       "n": "Wahyu Kurniawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Reigi Al Farizi",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 95
      },
      {
       "n": "Hazel Werkudoro",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 96
      },
      {
       "n": "Yadi Mulyadi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 97
      },
      {
       "n": "Abdullah Jaelani",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "psds",
     "name": "PSDS",
     "short": "PSDS",
     "city": "Deli Serdang",
     "stadium": "Baharuddin Siregar Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn3-psds.png",
     "rep": 51,
     "colors": [
      "#FFC30B",
      "#000000"
     ],
     "players": [
      {
       "n": "Adinda Mustika",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Gavra Asyawal",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Mochamad Arifin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Zefta Giffari",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Ayub Arrazak",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Baskoro Prasetia",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Muhammad Wildan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Wanapati Buwono",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Rizky Tri Ananda",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Daffa Sahrian",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Diky Ariyanto",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Edgarda Buntoro",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Alib Hablian",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Fahry Bagas",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Paksi Rasendriya",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Abdi Solihin",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Ikhsan Afandi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Ferry Bagus",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Arie Dwiarty",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Fison Zagani",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Kurniawan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Purnomo",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Ridho Pandiangan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Abhista Daffa",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 34
      },
      {
       "n": "Akbar Haris",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 44
      },
      {
       "n": "Ferdinan Siburian",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 45
      },
      {
       "n": "Marvel Devara",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Danil Donovan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Faisal Bayu",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Zaky Reanando",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "psgc",
     "name": "PSGC",
     "short": "PSGC",
     "city": "Ciamis",
     "stadium": "Galuh Stadium",
     "cap": 20000,
     "logo": "assets/logos/idn3-psgc.png",
     "rep": 58,
     "colors": [
      "#191970",
      "#4B0082"
     ],
     "players": [
      {
       "n": "Raufa Aghastya",
       "pos": "MF",
       "age": 21,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Iman Fathurahman",
       "pos": "MF",
       "age": 32,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Ahmad Baasith",
       "pos": "MF",
       "age": 30,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Ferdiansyah",
       "pos": "MF",
       "age": 23,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Darrell Ang",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Yandi Sofyan",
       "pos": "FW",
       "age": 34,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Ezechiel N'Douassel",
       "pos": "FW",
       "age": 38,
       "nat": "TCD",
       "num": 10
      },
      {
       "n": "Aldi Imron Rosadi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Ghani Fatir",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Ganjar Kurniawan",
       "pos": "MF",
       "age": 32,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Zikri Ferdiansyah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Odilo Pinutusta",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Dennish Diaz",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Izmir Emirullah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Faris Abdul Hafizh",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Darel Valentino",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Adinda Suryatama",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Ichsan Kurniawan",
       "pos": "MF",
       "age": 31,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Muhammad Rokhmat",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Kevin Pasha",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Akmal Juanda",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Athaya Zahran",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 36
      },
      {
       "n": "Kaka Depriadi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 46
      },
      {
       "n": "Johan Bonilla",
       "pos": "MF",
       "age": 30,
       "nat": "CRC",
       "num": 57
      },
      {
       "n": "Yofandani Pranata",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 60
      },
      {
       "n": "Alsidqi Raffa",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 46
      },
      {
       "n": "Surya Wardana",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Muhammad Fikram",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 71
      },
      {
       "n": "Fardan Harahap",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Gianda Fateh",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 78
      },
      {
       "n": "Alvin Kurniawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 82
      },
      {
       "n": "Bagus Cahaya",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Kim Min-hyeok",
       "pos": "DF",
       "age": 34,
       "nat": "KOR",
       "num": 92
      }
     ]
    },
    {
     "id": "ransnusantara",
     "name": "RANS Nusantara",
     "short": "RANS",
     "city": "Batu",
     "stadium": "Brantas",
     "cap": 10000,
     "logo": "assets/logos/idn3-ransnusantara.png",
     "rep": 60,
     "colors": [
      "#6000BF",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Bayu Aji",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Martin Hoel Andersen",
       "pos": "FW",
       "age": 31,
       "nat": "NOR",
       "num": 9
      },
      {
       "n": "Muhammad Rafli",
       "pos": "MF",
       "age": 28,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Daniel Alfrido",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Aqsa Aqyuba",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Sultan Akbar",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Davin Prasetiyo",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Refan Nadief",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Dandy Aryanto",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Aswin",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Ditea Dwi Cahya",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Dirk Lukas Auri",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Dias Angga Putra",
       "pos": "MF",
       "age": 37,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Rendi Irawan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Amanhom Khamis",
       "pos": "DF",
       "age": null,
       "nat": "SSD",
       "num": 24
      },
      {
       "n": "Andrika Fathir",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Dedik Setiawan",
       "pos": "FW",
       "age": 32,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Alfharidz Shobirin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Ladji Mallé",
       "pos": "MF",
       "age": 25,
       "nat": "MLI",
       "num": 29
      },
      {
       "n": "Rosad Setiawan",
       "pos": "MF",
       "age": 30,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Achmad Faris",
       "pos": "DF",
       "age": 33,
       "nat": "IDN",
       "num": 48
      },
      {
       "n": "Bayu Setiawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 72
      },
      {
       "n": "Iqbal Nugraha",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Raya Sheva Pradana",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 79
      },
      {
       "n": "Almaghfiru Inzaghi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Vikrian Akbar",
       "pos": "MF",
       "age": 26,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Lee Yu-jun",
       "pos": "MF",
       "age": 37,
       "nat": "IDN",
       "num": 89
      },
      {
       "n": "Adrian Casvari",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 95
      },
      {
       "n": "Racksa Surya",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "tribratarafflesia",
     "name": "Tri Brata Rafflesia",
     "short": "TBR",
     "city": "Bengkulu",
     "stadium": "Semarak Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn3-tribratarafflesia.png",
     "rep": 52,
     "colors": [
      "#FFC800",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Rendi Andika",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Fajar Khoirul Anam",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Angger Ristiawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Izzan Al Nasir",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Dimas Saputra",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Richo Hans",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Bayu Noperanda",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Rizky Agung",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Ariesta Renaldo",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Iqbal Tri Saputra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Dedy Jaenuar",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Afri Age Chandra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Yahya Kardinando",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Ridwan Firdian",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Asyurah Al Faqih",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Alwan Ariyanto",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Alvi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Qoyum Nazaludin",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Farel Fahlevi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Fajarubi Nur Fauzi'a",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Saelan Chandra Putra",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Gilang Ananda",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Rakha Mahardika",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Fathur Rahman",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Doni Setiawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 32
      },
      {
       "n": "Sabriwanasir",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Habib Al-Awal",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 34
      },
      {
       "n": "Falencio Davinsi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 35
      },
      {
       "n": "Zaim Almubarok",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 36
      }
     ]
    },
    {
     "id": "waanalbrothers",
     "name": "Waanal Brothers",
     "short": "WAA",
     "city": "Mimika",
     "stadium": "Wania Imipi",
     "cap": 5500,
     "logo": "assets/logos/idn3-waanalbrothers.png",
     "rep": 48,
     "colors": [
      "#FFFF00",
      "#000000"
     ],
     "players": [
      {
       "n": "Isak Payage",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Marthin Rakian",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Elia Sabarofek",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Alezandro Soegiantho",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Sahrul Awadi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Afrizal Falah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Adriano Manuri",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Tabernacle Manurung",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Cosmas Karmaka",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Desman Wakerkwa",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Bahari Kurniawan",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Tonci Ramandei",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Yanto Basna",
       "pos": "DF",
       "age": 31,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Safiyudin Timin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Yance Silfanus",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Sampari Wardjukur",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Jefron Sitawa",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Natanael Atanay",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Marsello Buara",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Andryansyah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Josias Osok",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Rhoben Pulanda",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Maurits Hamadi",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Yulius Msen",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Patrick Womsiwor",
       "pos": "MF",
       "age": 25,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Nanda Helvrit",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Morris Yarangga",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Pilemon Okoka",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Alvin Nur Khasan",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 66
      },
      {
       "n": "Ade Candra Sena",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 98
      }
     ]
    }
   ]
  },
  "liga4": {
   "name": "Liga 4",
   "clubs": [
    {
     "id": "psapsigli",
     "name": "PSAP Sigli",
     "short": "PSA",
     "city": "Sigli",
     "stadium": "Kuta Asan Stadium",
     "cap": 10000,
     "logo": "assets/logos/idn4-psapsigli.png",
     "rep": 50,
     "colors": [
      "#0000FF",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "pspayabakungunited",
     "name": "PS Paya Bakung United",
     "short": "PPB",
     "city": "Hamparan Perak",
     "stadium": "Paya Bakung Field",
     "cap": 0,
     "logo": "assets/logos/idn4-pspayabakungunited.png",
     "rep": 44,
     "colors": [
      "#0000FF",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "wahana",
     "name": "Wahana",
     "short": "WAH",
     "city": "Riau",
     "stadium": "Wahana Football Field",
     "cap": 0,
     "logo": "",
     "rep": 42,
     "colors": [
      "#000080",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "757keprijaya",
     "name": "757 Kepri Jaya",
     "short": "7KJ",
     "city": "Riau Islands",
     "stadium": "Gelora Citramas Stadium",
     "cap": 0,
     "logo": "assets/logos/idn4-757keprijaya.png",
     "rep": 47,
     "colors": [
      "#FFFF00",
      "#0000CD"
     ],
     "players": [
      {
       "n": "Gianluca Rossy",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Bagas Aji",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Rayhan Darmawan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Pian Hadiansyah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Ardhia Prima",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Bayu Firmansyah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Munirul Anam",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Rheyvan Nabawi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Muhammad Syahril",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Zola Mendetega",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Azriel Feren",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Muhammad Suryadi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Akhmad Prasetyo",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Dion Galeh",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Rudianto",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Raden Wijaya",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Fajar Ananta",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Wiji Atmoko",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Saviola Meindeita",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Restu Pratama",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Ahmad Fauzi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Shahih Rishandy",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Farrel Arya",
       "pos": "FW",
       "age": 24,
       "nat": "IDN",
       "num": 32
      },
      {
       "n": "Faozan Musanef",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 33
      },
      {
       "n": "Fauzan Zanilali",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 35
      },
      {
       "n": "Rangga Maulana",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 44
      },
      {
       "n": "Ridwan Abdullah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 55
      },
      {
       "n": "Hasbullah Kader",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 77
      },
      {
       "n": "Julfikar Laing",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 81
      },
      {
       "n": "Sayfullah Kader",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 99
      }
     ]
    },
    {
     "id": "psppadang",
     "name": "PSP Padang",
     "short": "PSP",
     "city": "Padang",
     "stadium": "Gelora Haji Agus Salim Stadium",
     "cap": 20000,
     "logo": "",
     "rep": 52,
     "colors": [
      "#FFFFFF",
      "#111827"
     ],
     "players": []
    },
    {
     "id": "persebribatanghari",
     "name": "Persebri Batanghari",
     "short": "PER",
     "city": "Batanghari",
     "stadium": "KONI Batanghari Stadium",
     "cap": 10000,
     "logo": "assets/logos/idn4-persebribatanghari.png",
     "rep": 42,
     "colors": [
      "#008000",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "tunasmudabengkulu",
     "name": "Tunas Muda Bengkulu",
     "short": "TMB",
     "city": "Bengkulu",
     "stadium": "",
     "cap": 0,
     "logo": "",
     "rep": 41,
     "colors": [
      "#334155",
      "#E2E8F0"
     ],
     "players": []
    },
    {
     "id": "persiwahmempawah",
     "name": "Persiwah Mempawah",
     "short": "PER",
     "city": "Mempawah",
     "stadium": "Opu Daeng Manambon Stadium",
     "cap": 0,
     "logo": "assets/logos/idn4-persiwahmempawah.png",
     "rep": 42,
     "colors": [
      "#009933",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "sylvakalteng",
     "name": "Sylva Kalteng",
     "short": "SYL",
     "city": "Central Kalimantan",
     "stadium": "",
     "cap": 0,
     "logo": "",
     "rep": 43,
     "colors": [
      "#334155",
      "#E2E8F0"
     ],
     "players": []
    },
    {
     "id": "persemarmartapura",
     "name": "Persemar Martapura",
     "short": "PER",
     "city": "Martapura, South Kalimantan",
     "stadium": "Demang Lehman Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn4-persemarmartapura.png",
     "rep": 44,
     "colors": [
      "#FCFC05",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "balikpapan",
     "name": "Balikpapan",
     "short": "BAL",
     "city": "East Kalimantan",
     "stadium": "Sudirman Field",
     "cap": 0,
     "logo": "",
     "rep": 46,
     "colors": [
      "#0000FF",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "nathanlebak",
     "name": "Nathan Lebak",
     "short": "NAT",
     "city": "Banten",
     "stadium": "",
     "cap": 0,
     "logo": "",
     "rep": 42,
     "colors": [
      "#334155",
      "#E2E8F0"
     ],
     "players": []
    },
    {
     "id": "asiop",
     "name": "ASIOP",
     "short": "ASIOP",
     "city": "Jakarta",
     "stadium": "ASIOP Stadium",
     "cap": 2000,
     "logo": "assets/logos/idn4-asiop.png",
     "rep": 49,
     "colors": [
      "#DC0403",
      "#FAE227"
     ],
     "players": [
      {
       "n": "Dafi Muhammad Ikhsani",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Alexander Hadiman Bala",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Meiko Dwi Akbani",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Fairuz Zidan Rabbani",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Fauqa Nurikhsan Aziz",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Nahar Mubarak Darmawan",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Muhamad Ridwan Amrullah",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Khairul Imam Zakiri",
       "pos": "MF",
       "age": 25,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Fithran Widho Widandra",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Ibnu Sina Arya Yulianto",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Xavier Alexei Sulaeman",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Pahri Al Mudzaki",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Ariel Syahputra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Desly Nur Romandhiance",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Prasetyo Eka Bimantara",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Farhan Aidyl Fitrah",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Muhammad Fikri Rahman",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Muhamad Satria Putra",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Dida Arsandi",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Faathir Mikail",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Azelio Afterisya Erdianto",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Jamaluddin Rais",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Abdullah Jaelani",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Raihan Abdul Hakim Hadi Rizki",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Ahmad Paisal",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 29
      }
     ]
    },
    {
     "id": "persikotastasikmalaya",
     "name": "Persikotas Tasikmalaya",
     "short": "PER",
     "city": "Tasikmalaya",
     "stadium": "Wiradadaha Stadium",
     "cap": 10000,
     "logo": "assets/logos/idn4-persikotastasikmalaya.png",
     "rep": 50,
     "colors": [
      "#002699",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "persibanggapurbalingga",
     "name": "Persibangga Purbalingga",
     "short": "PER",
     "city": "Central Java",
     "stadium": "Goentoer Darjono Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn4-persibanggapurbalingga.png",
     "rep": 47,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Khoirul Amin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 2
      },
      {
       "n": "Fathur Yan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Yufrizal Abiyu",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Erlangga Adhyaksa",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "Dhamar Lintang",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Alfandi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Ardya Malik",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Rizky Wahyu",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Made Meiyana",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Azhril Syahdan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Afif Teguh",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Usama Ahmad",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Ichwan Sidiq",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Raja Naufal",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Ahmad Tuasalamony",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Novian Setya",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Theo Wicaksono",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 30
      },
      {
       "n": "Farrel Arya",
       "pos": "FW",
       "age": 24,
       "nat": "IDN",
       "num": 32
      },
      {
       "n": "Restu Pratama",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 44
      },
      {
       "n": "Aliyyu Desta",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 47
      },
      {
       "n": "Husein Akbar",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 76
      },
      {
       "n": "Adithya Jorry Guruh",
       "pos": "FW",
       "age": 25,
       "nat": "IDN",
       "num": 79
      },
      {
       "n": "Ilham Irhaz",
       "pos": "MF",
       "age": 34,
       "nat": "IDN",
       "num": 87
      },
      {
       "n": "Fajar Akhmad",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 91
      }
     ]
    },
    {
     "id": "mataramutamamanggala",
     "name": "Mataram Utama Manggala",
     "short": "MUM",
     "city": "Special Region of Yogyakarta",
     "stadium": "Dwi Windu Stadium",
     "cap": 15000,
     "logo": "assets/logos/idn4-mataramutamamanggala.png",
     "rep": 42,
     "colors": [
      "#0C0246",
      "#625B4E"
     ],
     "players": []
    },
    {
     "id": "persepampamekasan",
     "name": "Persepam Pamekasan",
     "short": "PER",
     "city": "East Java",
     "stadium": "",
     "cap": 0,
     "logo": "assets/logos/idn4-persepampamekasan.png",
     "rep": 47,
     "colors": [
      "#0B130E",
      "#92A197"
     ],
     "players": []
    },
    {
     "id": "psbadung",
     "name": "PS Badung",
     "short": "PSB",
     "city": "Badung",
     "stadium": "Gelora Samudra Stadium",
     "cap": 5000,
     "logo": "assets/logos/idn4-psbadung.png",
     "rep": 45,
     "colors": [
      "#FF0000",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "psdaygun",
     "name": "PS Daygun",
     "short": "PSD",
     "city": "West Nusa Tenggara",
     "stadium": "",
     "cap": 0,
     "logo": "assets/logos/idn4-psdaygun.png",
     "rep": 44,
     "colors": [
      "#020EB0",
      "#505FBE"
     ],
     "players": []
    },
    {
     "id": "psnngada",
     "name": "PSN Ngada",
     "short": "PSN",
     "city": "Ngada",
     "stadium": "Lebijaga Stadium",
     "cap": 5000,
     "logo": "assets/logos/idn4-psnngada.png",
     "rep": 44,
     "colors": [
      "#FF3300",
      "#000000"
     ],
     "players": []
    },
    {
     "id": "persma1960",
     "name": "Persma 1960",
     "short": "PER",
     "city": "Manado",
     "stadium": "Klabat Stadium",
     "cap": 10000,
     "logo": "assets/logos/idn4-persma1960.png",
     "rep": 48,
     "colors": [
      "#FFFF00",
      "#0000FF"
     ],
     "players": []
    },
    {
     "id": "panuagfc",
     "name": "Panua GFC",
     "short": "PAN",
     "city": "Gorontalo",
     "stadium": "",
     "cap": 0,
     "logo": "",
     "rep": 43,
     "colors": [
      "#334155",
      "#E2E8F0"
     ],
     "players": []
    },
    {
     "id": "celebest",
     "name": "Celebest",
     "short": "CEL",
     "city": "Palu",
     "stadium": "Gawalise Stadium",
     "cap": 20000,
     "logo": "assets/logos/idn4-celebest.png",
     "rep": 48,
     "colors": [
      "#FFFF00",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "persimajumamuju",
     "name": "Persimaju Mamuju",
     "short": "PER",
     "city": "Mamuju",
     "stadium": "",
     "cap": 0,
     "logo": "assets/logos/idn4-persimajumamuju.png",
     "rep": 43,
     "colors": [
      "#C6A560",
      "#D9C38D"
     ],
     "players": []
    },
    {
     "id": "makassarcity",
     "name": "Makassar City",
     "short": "MAK",
     "city": "Makassar",
     "stadium": "Telkom Makassar Football Field",
     "cap": 2000,
     "logo": "",
     "rep": 46,
     "colors": [
      "#800080",
      "#000080"
     ],
     "players": []
    },
    {
     "id": "unaaha",
     "name": "Unaaha",
     "short": "UNA",
     "city": "Unaaha",
     "stadium": "",
     "cap": 0,
     "logo": "",
     "rep": 43,
     "colors": [
      "#334155",
      "#E2E8F0"
     ],
     "players": []
    },
    {
     "id": "persikossorong",
     "name": "Persikos Sorong",
     "short": "PER",
     "city": "Sorong",
     "stadium": "Bawela Stadium",
     "cap": 7000,
     "logo": "",
     "rep": 43,
     "colors": [
      "#00BFFF",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "persipegafarfakmountains",
     "name": "Persipegaf Arfak Mountains",
     "short": "PAM",
     "city": "West Papua",
     "stadium": "Irai Field",
     "cap": 0,
     "logo": "assets/logos/idn4-persipegafarfakmountains.png",
     "rep": 41,
     "colors": [
      "#717973",
      "#07308E"
     ],
     "players": []
    },
    {
     "id": "persipanipaniai",
     "name": "Persipani Paniai",
     "short": "PER",
     "city": "Paniai",
     "stadium": "Soeharto Field",
     "cap": 0,
     "logo": "assets/logos/idn4-persipanipaniai.png",
     "rep": 41,
     "colors": [
      "#87CEEB",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Isak Payage",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 1
      },
      {
       "n": "Petrus Dude",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Tonny Rumatrai",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 7
      },
      {
       "n": "James Edowai",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 8
      },
      {
       "n": "Very Kenelak",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 9
      },
      {
       "n": "Yampit Nawipa",
       "pos": "FW",
       "age": 37,
       "nat": "IDN",
       "num": 10
      },
      {
       "n": "Alberto Yumame",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Jonathan Ibo",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Yulyan Tjoe",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Abraham Pangkali",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Jhon Woru",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 16
      },
      {
       "n": "Julius Mambieuw",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Karel Gobai",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Daniel Wonda",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Joshua Isir",
       "pos": "MF",
       "age": 25,
       "nat": "IDN",
       "num": 20
      },
      {
       "n": "Gerson Flassy",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Kaka Youwei",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Marthquin Yoku",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Dominggus Demetouw",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Jhon Gobay",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 28
      },
      {
       "n": "Nur Husnan",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Muhammad Tahir",
       "pos": "MF",
       "age": 32,
       "nat": "IDN",
       "num": 32
      },
      {
       "n": "Petrus Uti",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 39
      },
      {
       "n": "Sewori Aisoki",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 42
      },
      {
       "n": "Anton Ramandei",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 45
      },
      {
       "n": "Mario Deal",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 46
      },
      {
       "n": "Dava Pratama",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 52
      },
      {
       "n": "Markus Tewa",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 55
      },
      {
       "n": "Kevin Rumbiak",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 88
      },
      {
       "n": "Ahmad Ihwan",
       "pos": "FW",
       "age": 33,
       "nat": "IDN",
       "num": 93
      },
      {
       "n": "Yan Pieterson Sama",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 96
      }
     ]
    },
    {
     "id": "persikerkeerom",
     "name": "Persiker Keerom",
     "short": "PER",
     "city": "Keerom",
     "stadium": "Swakarsa Mini Stadium",
     "cap": 0,
     "logo": "assets/logos/idn4-persikerkeerom.png",
     "rep": 40,
     "colors": [
      "#FFA500",
      "#FFD700"
     ],
     "players": [
      {
       "n": "Rohdrigo C. Wellip",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 3
      },
      {
       "n": "Michael Kores Twenty",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 5
      },
      {
       "n": "Yenambel Jos Fonataba",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 6
      },
      {
       "n": "Okristiano R. Karayopi",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 11
      },
      {
       "n": "Fahri Adi Excobar Gobang",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 12
      },
      {
       "n": "Fredi B.",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 13
      },
      {
       "n": "Herry Paul Naap",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 14
      },
      {
       "n": "Apriliano Anderson Tukayo",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 15
      },
      {
       "n": "Aldriansa F. Yandedai",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 17
      },
      {
       "n": "Ganang Cipta Komala",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 18
      },
      {
       "n": "Rudhy Saputra",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 19
      },
      {
       "n": "Alfredo Fredrik Korwa",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Habil Barokah",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 22
      },
      {
       "n": "Marlos Samai",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": 23
      },
      {
       "n": "Jeperson R.",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Agustinus Kelai",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 26
      },
      {
       "n": "Rudi Kuur",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 27
      },
      {
       "n": "Stiberius Ronaldo Moenda",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 29
      },
      {
       "n": "Andika",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 31
      },
      {
       "n": "Yohanis Tjoe",
       "pos": "DF",
       "age": 41,
       "nat": "IDN",
       "num": 44
      },
      {
       "n": "Ananias Fingkreuw",
       "pos": "FW",
       "age": 34,
       "nat": "IDN",
       "num": 76
      },
      {
       "n": "Pilipus Sibetai",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": 78
      },
      {
       "n": "Anis Nabar",
       "pos": "MF",
       "age": 34,
       "nat": "IDN",
       "num": 91
      },
      {
       "n": "Nikolas Apolos Youwe",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": 98
      }
     ]
    },
    {
     "id": "wamenaunited",
     "name": "Wamena United",
     "short": "WAM",
     "city": "Wamena",
     "stadium": "Pendidikan Stadium",
     "cap": 5000,
     "logo": "assets/logos/idn4-wamenaunited.png",
     "rep": 42,
     "colors": [
      "#006600",
      "#FFFFFF"
     ],
     "players": []
    },
    {
     "id": "golden",
     "name": "Golden",
     "short": "GOL",
     "city": "South Papua",
     "stadium": "Katalpal Stadium",
     "cap": 10000,
     "logo": "",
     "rep": 40,
     "colors": [
      "#800000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Fransiskus Komon",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Gilbert Pais",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Gerson Piri",
       "pos": "GK",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Iqbal Taufiqqurahman",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Jhosua Niwar",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Rustam Riyatno",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Calvin Renyaan",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Yakobus Wamin",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Musa Saman",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Randy Apot",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Rully Kukumbo",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Aris",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Vicko",
       "pos": "DF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Daniel F. Marthen",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Marvin H.T.",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Petrus Pisakai",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Emanuel",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Yohanis Urop",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Petrus Renel",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Caspar Charlo",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Jhon Boby",
       "pos": "MF",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Marinus Nongsanem",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Karolus Nongsanem",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Apoldus Ricardo",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Steven",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Alviian T.",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      },
      {
       "n": "Juan Urop",
       "pos": "FW",
       "age": null,
       "nat": "IDN",
       "num": null
      }
     ]
    }
   ]
  }
 }
};
