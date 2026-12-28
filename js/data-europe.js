// data-europe.js — data nyata 5 liga top Eropa musim 2026-27, diambil dari Wikipedia EN
// (en.wikipedia.org) pada 26 Desember 2026: daftar klub, kota, stadion & kapasitas dari
// halaman musim liga (2026-27 Premier League / La Liga / Serie A / Bundesliga / Ligue 1,
// bagian "Stadiums and locations"); skuad dari bagian Current/First-team squad halaman klub
// (template Fs player); umur dihitung per 26 Desember 2026 dari tanggal lahir di halaman
// pemain (age:null bila tidak ditemukan, tidak dikarang); logo dari infobox halaman klub,
// diunduh & di-resize maks 256px ke assets/logos/<countryid>-<clubid>.png (logo klub umumnya
// non-free/fair use milik klub masing-masing). rep = kalibrasi kekuatan manual 70-95.
// continental = slot liga (di luar juara piala domestik); Prancis ucl 4 = 3 fase liga + 1 kualifikasi.
// foreignSlot: eng 17 non-homegrown, esp 3 non-EU, ita 2 non-EU baru/musim, ger 99 (tanpa batas), fra 4 non-EU.
// squadLimit 99 = tanpa batas resmi (Jerman/Prancis). rate = kurs kasar IDR per mata uang.
window.MG_EUROPE = {
 "countries": [
  {
   "id": "eng",
   "name": "Inggris",
   "currency": "GBP",
   "rate": 21000,
   "league": {
    "id": "eng1",
    "name": "Premier League",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 17,
    "u21Rule": "Pemain U21 bebas di luar kuota 25; maks. 17 non-homegrown (min. 8 homegrown)",
    "transferWindows": [
     [
      6,
      16,
      9,
      1
     ],
     [
      1,
      1,
      2,
      3
     ]
    ],
    "squadLimit": 25,
    "promo": 0,
    "releg": 3,
    "continental": {
     "ucl": 4,
     "uel": 1,
     "uecl": 1
    }
   },
   "clubs": [
    {
     "id": "arsenal",
     "name": "Arsenal",
     "short": "ARS",
     "city": "London",
     "stadium": "Emirates Stadium",
     "cap": 60704,
     "logo": "assets/logos/eng-arsenal.png",
     "rep": 93,
     "colors": [
      "#EF0107",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "David Raya",
       "pos": "GK",
       "age": 31,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Kepa Arrizabalaga",
       "pos": "GK",
       "age": 32,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Illan Meslier",
       "pos": "GK",
       "age": 26,
       "nat": "FRA",
       "num": 30
      },
      {
       "n": "William Saliba",
       "pos": "DF",
       "age": 25,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Cristhian Mosquera",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Ben White",
       "pos": "DF",
       "age": 29,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Piero Hincapié",
       "pos": "DF",
       "age": 24,
       "nat": "ECU",
       "num": 5
      },
      {
       "n": "Gabriel Magalhães",
       "pos": "DF",
       "age": 29,
       "nat": "BRA",
       "num": 6
      },
      {
       "n": "Jurriën Timber",
       "pos": "DF",
       "age": 25,
       "nat": "NED",
       "num": 12
      },
      {
       "n": "Ezri Konsa",
       "pos": "DF",
       "age": 29,
       "nat": "ENG",
       "num": 15
      },
      {
       "n": "Riccardo Calafiori",
       "pos": "DF",
       "age": 24,
       "nat": "ITA",
       "num": 33
      },
      {
       "n": "Myles Lewis-Skelly",
       "pos": "DF",
       "age": 20,
       "nat": "ENG",
       "num": 49
      },
      {
       "n": "Martin Ødegaard",
       "pos": "MF",
       "age": 28,
       "nat": "NOR",
       "num": 8
      },
      {
       "n": "Eberechi Eze",
       "pos": "MF",
       "age": 28,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Mikel Merino",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Martín Zubimendi",
       "pos": "MF",
       "age": 27,
       "nat": "ESP",
       "num": 36
      },
      {
       "n": "Bruno Guimarães",
       "pos": "MF",
       "age": 29,
       "nat": "BRA",
       "num": 39
      },
      {
       "n": "Declan Rice",
       "pos": "MF",
       "age": 27,
       "nat": "ENG",
       "num": 41
      },
      {
       "n": "Bukayo Saka",
       "pos": "FW",
       "age": 25,
       "nat": "ENG",
       "num": 7
      },
      {
       "n": "Viktor Gyökeres",
       "pos": "FW",
       "age": 28,
       "nat": "SWE",
       "num": 14
      },
      {
       "n": "Christos Tzolis",
       "pos": "FW",
       "age": 24,
       "nat": "GRE",
       "num": 17
      },
      {
       "n": "Noni Madueke",
       "pos": "FW",
       "age": 24,
       "nat": "ENG",
       "num": 20
      },
      {
       "n": "Kai Havertz",
       "pos": "FW",
       "age": 27,
       "nat": "GER",
       "num": 29
      }
     ]
    },
    {
     "id": "aston-villa",
     "name": "Aston Villa",
     "short": "AVL",
     "city": "Birmingham",
     "stadium": "Villa Park",
     "cap": 36887,
     "logo": "assets/logos/eng-aston-villa.png",
     "rep": 86,
     "colors": [
      "#670E36",
      "#95BFE5"
     ],
     "players": [
      {
       "n": "Zion Suzuki",
       "pos": "GK",
       "age": 24,
       "nat": "JPN",
       "num": 1
      },
      {
       "n": "Marco Bizot",
       "pos": "GK",
       "age": 35,
       "nat": "NED",
       "num": 40
      },
      {
       "n": "James Wright",
       "pos": "GK",
       "age": 22,
       "nat": "ENG",
       "num": 42
      },
      {
       "n": "Matty Cash",
       "pos": "DF",
       "age": 29,
       "nat": "POL",
       "num": 2
      },
      {
       "n": "Victor Lindelöf",
       "pos": "DF",
       "age": 32,
       "nat": "SWE",
       "num": 3
      },
      {
       "n": "Taylor Harwood-Bellis",
       "pos": "DF",
       "age": 24,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Tyrone Mings",
       "pos": "DF",
       "age": 33,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Matteo Ruggeri",
       "pos": "DF",
       "age": 24,
       "nat": "ITA",
       "num": 13
      },
      {
       "n": "Pau Torres",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Ian Maatsen",
       "pos": "DF",
       "age": 24,
       "nat": "NED",
       "num": 22
      },
      {
       "n": "Aaron Wan-Bissaka",
       "pos": "DF",
       "age": 29,
       "nat": "COD",
       "num": 29
      },
      {
       "n": "Modou Kéba Cissé",
       "pos": "DF",
       "age": 21,
       "nat": "SEN",
       "num": 48
      },
      {
       "n": "Ross Barkley",
       "pos": "MF",
       "age": 33,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "John McGinn",
       "pos": "MF",
       "age": 32,
       "nat": "SCO",
       "num": 7
      },
      {
       "n": "Boubacar Kamara",
       "pos": "MF",
       "age": 27,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Amadou Onana",
       "pos": "MF",
       "age": 25,
       "nat": "BEL",
       "num": 24
      },
      {
       "n": "Lamare Bogarde",
       "pos": "MF",
       "age": 22,
       "nat": "NED",
       "num": 26
      },
      {
       "n": "Leon Goretzka",
       "pos": "MF",
       "age": 31,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "João Gomes",
       "pos": "MF",
       "age": 25,
       "nat": "BRA",
       "num": 35
      },
      {
       "n": "Johan Manzambi",
       "pos": "MF",
       "age": 21,
       "nat": "SUI",
       "num": 44
      },
      {
       "n": "George Hemmings",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 53
      },
      {
       "n": "Emiliano Buendía",
       "pos": "FW",
       "age": 30,
       "nat": "ARG",
       "num": 10
      },
      {
       "n": "Nicolas Jackson",
       "pos": "FW",
       "age": 25,
       "nat": "SEN",
       "num": 11
      },
      {
       "n": "Alejandro Garnacho",
       "pos": "FW",
       "age": 22,
       "nat": "ARG",
       "num": 17
      },
      {
       "n": "Tammy Abraham",
       "pos": "FW",
       "age": 29,
       "nat": "ENG",
       "num": 18
      },
      {
       "n": "Ibrahim Mbaye",
       "pos": "FW",
       "age": 18,
       "nat": "SEN",
       "num": 19
      },
      {
       "n": "Brian Madjo",
       "pos": "FW",
       "age": 17,
       "nat": "ENG",
       "num": 39
      },
      {
       "n": "Alysson",
       "pos": "FW",
       "age": 20,
       "nat": "BRA",
       "num": 47
      }
     ]
    },
    {
     "id": "bournemouth",
     "name": "Bournemouth",
     "short": "BOU",
     "city": "Bournemouth",
     "stadium": "Dean Court",
     "cap": 12357,
     "logo": "assets/logos/eng-bournemouth.png",
     "rep": 82,
     "colors": [
      "#DA291C",
      "#000000"
     ],
     "players": [
      {
       "n": "Đorđe Petrović",
       "pos": "GK",
       "age": 27,
       "nat": "SRB",
       "num": 1
      },
      {
       "n": "Fraser Forster",
       "pos": "GK",
       "age": 38,
       "nat": "ENG",
       "num": 17
      },
      {
       "n": "Michele Di Gregorio",
       "pos": "GK",
       "age": 29,
       "nat": "ITA",
       "num": 20
      },
      {
       "n": "Julián Araujo",
       "pos": "DF",
       "age": 25,
       "nat": "MEX",
       "num": 2
      },
      {
       "n": "Adrien Truffert",
       "pos": "DF",
       "age": 25,
       "nat": "FRA",
       "num": 3
      },
      {
       "n": "James Hill",
       "pos": "DF",
       "age": 24,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Julio Soler",
       "pos": "DF",
       "age": 21,
       "nat": "ARG",
       "num": 6
      },
      {
       "n": "António Silva",
       "pos": "DF",
       "age": 23,
       "nat": "POR",
       "num": 14
      },
      {
       "n": "Adam Smith",
       "pos": "DF",
       "age": 35,
       "nat": "ENG",
       "num": 15
      },
      {
       "n": "Bafodé Diakité",
       "pos": "DF",
       "age": 25,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Juanlu Sánchez",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Max Aarons",
       "pos": "DF",
       "age": 26,
       "nat": "ENG",
       "num": 28
      },
      {
       "n": "Veljko Milosavljević",
       "pos": "DF",
       "age": 19,
       "nat": "SRB",
       "num": 44
      },
      {
       "n": "Lewis Cook",
       "pos": "MF",
       "age": 29,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "David Brooks",
       "pos": "MF",
       "age": 29,
       "nat": "WAL",
       "num": 7
      },
      {
       "n": "Alex Scott",
       "pos": "MF",
       "age": 23,
       "nat": "ENG",
       "num": 8
      },
      {
       "n": "Ryan Christie",
       "pos": "MF",
       "age": 31,
       "nat": "SCO",
       "num": 10
      },
      {
       "n": "Tyler Adams",
       "pos": "MF",
       "age": 27,
       "nat": "USA",
       "num": 12
      },
      {
       "n": "Marcus Tavernier",
       "pos": "MF",
       "age": 27,
       "nat": "ENG",
       "num": 16
      },
      {
       "n": "Amine Adli",
       "pos": "MF",
       "age": 26,
       "nat": "MAR",
       "num": 21
      },
      {
       "n": "Alex Tóth",
       "pos": "MF",
       "age": 21,
       "nat": "HUN",
       "num": 27
      },
      {
       "n": "Evanilson",
       "pos": "FW",
       "age": 27,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Ben Gannon-Doak",
       "pos": "FW",
       "age": 21,
       "nat": "SCO",
       "num": 11
      },
      {
       "n": "Justin Kluivert",
       "pos": "FW",
       "age": 27,
       "nat": "NED",
       "num": 19
      },
      {
       "n": "Eli Junior Kroupi",
       "pos": "FW",
       "age": 20,
       "nat": "FRA",
       "num": 22
      },
      {
       "n": "Daniel Jebbison",
       "pos": "FW",
       "age": 23,
       "nat": "CAN",
       "num": 29
      },
      {
       "n": "Álvaro Rodríguez",
       "pos": "FW",
       "age": 22,
       "nat": "URU",
       "num": 30
      },
      {
       "n": "Rayan",
       "pos": "FW",
       "age": 20,
       "nat": "BRA",
       "num": 37
      }
     ]
    },
    {
     "id": "brentford",
     "name": "Brentford",
     "short": "BRE",
     "city": "London",
     "stadium": "Brentford Community Stadium",
     "cap": 17250,
     "logo": "assets/logos/eng-brentford.png",
     "rep": 82,
     "colors": [
      "#E30613",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Caoimhín Kelleher",
       "pos": "GK",
       "age": 28,
       "nat": "IRL",
       "num": 1
      },
      {
       "n": "Hákon Valdimarsson",
       "pos": "GK",
       "age": 25,
       "nat": "ISL",
       "num": 12
      },
      {
       "n": "Ellery Balcombe",
       "pos": "GK",
       "age": 27,
       "nat": "ENG",
       "num": 31
      },
      {
       "n": "Aaron Hickey",
       "pos": "DF",
       "age": 24,
       "nat": "SCO",
       "num": 2
      },
      {
       "n": "Rico Henry",
       "pos": "DF",
       "age": 29,
       "nat": "JAM",
       "num": 3
      },
      {
       "n": "Sepp van den Berg",
       "pos": "DF",
       "age": 25,
       "nat": "NED",
       "num": 4
      },
      {
       "n": "Kristoffer Ajer",
       "pos": "DF",
       "age": 28,
       "nat": "NOR",
       "num": 20
      },
      {
       "n": "Nathan Collins",
       "pos": "DF",
       "age": 25,
       "nat": "IRL",
       "num": 22
      },
      {
       "n": "El Hadji Malick Diouf",
       "pos": "DF",
       "age": 21,
       "nat": "SEN",
       "num": 25
      },
      {
       "n": "Michael Kayode",
       "pos": "DF",
       "age": 22,
       "nat": "ITA",
       "num": 33
      },
      {
       "n": "Kim Ji-soo",
       "pos": "DF",
       "age": 22,
       "nat": "KOR",
       "num": 36
      },
      {
       "n": "Jannik Schuster",
       "pos": "DF",
       "age": 20,
       "nat": "AUT",
       "num": 44
      },
      {
       "n": "Benjamin Fredrick",
       "pos": "DF",
       "age": 21,
       "nat": "NGA",
       "num": 48
      },
      {
       "n": "Yehor Yarmolyuk",
       "pos": "MF",
       "age": 22,
       "nat": "UKR",
       "num": 6
      },
      {
       "n": "Mathias Jensen",
       "pos": "MF",
       "age": 30,
       "nat": "DEN",
       "num": 8
      },
      {
       "n": "Josh Dasilva",
       "pos": "MF",
       "age": 28,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Fábio Carvalho",
       "pos": "MF",
       "age": 24,
       "nat": "POR",
       "num": 14
      },
      {
       "n": "Antoni Milambo",
       "pos": "MF",
       "age": 21,
       "nat": "NED",
       "num": 17
      },
      {
       "n": "Mamadou Sangaré",
       "pos": "MF",
       "age": 24,
       "nat": "MLI",
       "num": 18
      },
      {
       "n": "Keane Lewis-Potter",
       "pos": "MF",
       "age": 25,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Mikkel Damsgaard",
       "pos": "MF",
       "age": 26,
       "nat": "DEN",
       "num": 24
      },
      {
       "n": "Vitaly Janelt",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Kevin Schade",
       "pos": "FW",
       "age": 25,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Igor Thiago",
       "pos": "FW",
       "age": 25,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Dango Ouattara",
       "pos": "FW",
       "age": 24,
       "nat": "BFA",
       "num": 11
      },
      {
       "n": "Callum Wilson",
       "pos": "FW",
       "age": 34,
       "nat": "ENG",
       "num": 13
      },
      {
       "n": "Jaidon Anthony",
       "pos": "FW",
       "age": 27,
       "nat": "ENG",
       "num": 19
      },
      {
       "n": "Gustavo Nunes",
       "pos": "FW",
       "age": 21,
       "nat": "BRA",
       "num": 39
      },
      {
       "n": "Kaye Furo",
       "pos": "FW",
       "age": 19,
       "nat": "BEL",
       "num": 47
      }
     ]
    },
    {
     "id": "brighton",
     "name": "Brighton & Hove Albion",
     "short": "BHA",
     "city": "Brighton",
     "stadium": "American Express Stadium",
     "cap": 32176,
     "logo": "assets/logos/eng-brighton.png",
     "rep": 84,
     "colors": [
      "#0057B8",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Bart Verbruggen",
       "pos": "GK",
       "age": 24,
       "nat": "NED",
       "num": 1
      },
      {
       "n": "Jason Steele",
       "pos": "GK",
       "age": 36,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Tom McGill",
       "pos": "GK",
       "age": 26,
       "nat": "CAN",
       "num": 38
      },
      {
       "n": "Jaouen Hadjam",
       "pos": "DF",
       "age": 23,
       "nat": "ALG",
       "num": 3
      },
      {
       "n": "Pascal Struijk",
       "pos": "DF",
       "age": 27,
       "nat": "NED",
       "num": 4
      },
      {
       "n": "Lewis Dunk",
       "pos": "DF",
       "age": 35,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Costinha",
       "pos": "DF",
       "age": 26,
       "nat": "POR",
       "num": 20
      },
      {
       "n": "Olivier Boscagli",
       "pos": "DF",
       "age": 29,
       "nat": "FRA",
       "num": 21
      },
      {
       "n": "Ferdi Kadıoğlu",
       "pos": "DF",
       "age": 27,
       "nat": "TUR",
       "num": 24
      },
      {
       "n": "Mats Wieffer",
       "pos": "DF",
       "age": 27,
       "nat": "NED",
       "num": 27
      },
      {
       "n": "Maxim De Cuyper",
       "pos": "DF",
       "age": 26,
       "nat": "BEL",
       "num": 29
      },
      {
       "n": "Michael Svoboda",
       "pos": "DF",
       "age": 28,
       "nat": "AUT",
       "num": 30
      },
      {
       "n": "Luka Vušković",
       "pos": "DF",
       "age": 19,
       "nat": "CRO",
       "num": 44
      },
      {
       "n": "Kaoru Mitoma",
       "pos": "MF",
       "age": 29,
       "nat": "JPN",
       "num": 7
      },
      {
       "n": "Jack Hinshelwood",
       "pos": "MF",
       "age": 21,
       "nat": "ENG",
       "num": 8
      },
      {
       "n": "Yankuba Minteh",
       "pos": "MF",
       "age": 22,
       "nat": "GAM",
       "num": 11
      },
      {
       "n": "Pascal Groß",
       "pos": "MF",
       "age": 35,
       "nat": "GER",
       "num": 13
      },
      {
       "n": "Chema Andrés",
       "pos": "MF",
       "age": 21,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Ibrahim Osman",
       "pos": "MF",
       "age": 22,
       "nat": "GHA",
       "num": 15
      },
      {
       "n": "Diego Gómez",
       "pos": "MF",
       "age": 23,
       "nat": "PAR",
       "num": 25
      },
      {
       "n": "Yasin Ayari",
       "pos": "MF",
       "age": 23,
       "nat": "SWE",
       "num": 26
      },
      {
       "n": "Matt O'Riley",
       "pos": "MF",
       "age": 26,
       "nat": "DEN",
       "num": 33
      },
      {
       "n": "Malick Yalcouyé",
       "pos": "MF",
       "age": 21,
       "nat": "CIV",
       "num": 35
      },
      {
       "n": "Zadok Yohanna",
       "pos": "MF",
       "age": 19,
       "nat": "NGA",
       "num": 36
      },
      {
       "n": "Femi Azeez",
       "pos": "MF",
       "age": 25,
       "nat": "NGA",
       "num": 39
      },
      {
       "n": "Stefanos Tzimas",
       "pos": "FW",
       "age": 20,
       "nat": "GRE",
       "num": 9
      },
      {
       "n": "Georginio Rutter",
       "pos": "FW",
       "age": 24,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Promise David",
       "pos": "FW",
       "age": 25,
       "nat": "CAN",
       "num": 12
      },
      {
       "n": "Charalampos Kostoulas",
       "pos": "FW",
       "age": 19,
       "nat": "GRE",
       "num": 19
      },
      {
       "n": "Evan Ferguson",
       "pos": "FW",
       "age": 22,
       "nat": "IRL",
       "num": 28
      }
     ]
    },
    {
     "id": "chelsea",
     "name": "Chelsea",
     "short": "CHE",
     "city": "London",
     "stadium": "Stamford Bridge",
     "cap": 40044,
     "logo": "assets/logos/eng-chelsea.png",
     "rep": 89,
     "colors": [
      "#034694",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Emiliano Martínez",
       "pos": "GK",
       "age": 34,
       "nat": "ARG",
       "num": 1
      },
      {
       "n": "Teddy Sharman-Lowe",
       "pos": "GK",
       "age": 23,
       "nat": "ENG",
       "num": 28
      },
      {
       "n": "Mike Penders",
       "pos": "GK",
       "age": 21,
       "nat": "BEL",
       "num": 39
      },
      {
       "n": "Gabriel Slonina",
       "pos": "GK",
       "age": 22,
       "nat": "USA",
       "num": 44
      },
      {
       "n": "Marco Palestra",
       "pos": "DF",
       "age": 21,
       "nat": "ITA",
       "num": 2
      },
      {
       "n": "Wesley Fofana",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 3
      },
      {
       "n": "Maxence Lacroix",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Levi Colwill",
       "pos": "DF",
       "age": 23,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "Jorrel Hato",
       "pos": "DF",
       "age": 20,
       "nat": "NED",
       "num": 21
      },
      {
       "n": "Reece James",
       "pos": "DF",
       "age": 27,
       "nat": "ENG",
       "num": 24
      },
      {
       "n": "Malo Gusto",
       "pos": "DF",
       "age": 23,
       "nat": "FRA",
       "num": 27
      },
      {
       "n": "Pep Chavarría",
       "pos": "DF",
       "age": 28,
       "nat": "ESP",
       "num": 29
      },
      {
       "n": "Aarón Anselmino",
       "pos": "DF",
       "age": 21,
       "nat": "ARG",
       "num": 30
      },
      {
       "n": "Josh Acheampong",
       "pos": "DF",
       "age": 20,
       "nat": "ENG",
       "num": 34
      },
      {
       "n": "Olutayo Subuloye",
       "pos": "DF",
       "age": 19,
       "nat": "ENG",
       "num": 37
      },
      {
       "n": "Valentín Barco",
       "pos": "MF",
       "age": 22,
       "nat": "ARG",
       "num": 4
      },
      {
       "n": "Cole Palmer",
       "pos": "MF",
       "age": 24,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Jordan Henderson",
       "pos": "MF",
       "age": 36,
       "nat": "ENG",
       "num": 14
      },
      {
       "n": "Morgan Rogers",
       "pos": "MF",
       "age": 24,
       "nat": "ENG",
       "num": 17
      },
      {
       "n": "Moisés Caicedo",
       "pos": "MF",
       "age": 25,
       "nat": "ECU",
       "num": 25
      },
      {
       "n": "Reggie Watson",
       "pos": "MF",
       "age": 16,
       "nat": "ENG",
       "num": 31
      },
      {
       "n": "Mahdi Nicoll-Jazuli",
       "pos": "MF",
       "age": 16,
       "nat": "ENG",
       "num": 32
      },
      {
       "n": "Roméo Lavia",
       "pos": "MF",
       "age": 22,
       "nat": "BEL",
       "num": 45
      },
      {
       "n": "Pedro Neto",
       "pos": "FW",
       "age": 26,
       "nat": "POR",
       "num": 7
      },
      {
       "n": "João Pedro",
       "pos": "FW",
       "age": 25,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Jamie Gittens",
       "pos": "FW",
       "age": 22,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Danny Welbeck",
       "pos": "FW",
       "age": 36,
       "nat": "ENG",
       "num": 18
      },
      {
       "n": "Emmanuel Emegha",
       "pos": "FW",
       "age": 23,
       "nat": "NED",
       "num": 22
      },
      {
       "n": "Geovany Quenda",
       "pos": "FW",
       "age": 19,
       "nat": "POR",
       "num": 23
      },
      {
       "n": "Estêvão",
       "pos": "FW",
       "age": 19,
       "nat": "BRA",
       "num": 41
      }
     ]
    },
    {
     "id": "coventry",
     "name": "Coventry City",
     "short": "COV",
     "city": "Coventry",
     "stadium": "Coventry Building Society Arena",
     "cap": 32609,
     "logo": "assets/logos/eng-coventry.png",
     "rep": 76,
     "colors": [
      "#62B5E5",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Oliver Dovin",
       "pos": "GK",
       "age": 24,
       "nat": "SWE",
       "num": 1
      },
      {
       "n": "Ben Wilson",
       "pos": "GK",
       "age": 34,
       "nat": "ENG",
       "num": 13
      },
      {
       "n": "Carl Rushworth",
       "pos": "GK",
       "age": 25,
       "nat": "ENG",
       "num": 19
      },
      {
       "n": "Dan Bentley",
       "pos": "GK",
       "age": 33,
       "nat": "ENG",
       "num": 25
      },
      {
       "n": "Ethan Pinnock",
       "pos": "DF",
       "age": 33,
       "nat": "JAM",
       "num": 2
      },
      {
       "n": "Jay Dasilva",
       "pos": "DF",
       "age": 28,
       "nat": "WAL",
       "num": 3
      },
      {
       "n": "Bobby Thomas",
       "pos": "DF",
       "age": 25,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Stephen Mfuni",
       "pos": "DF",
       "age": 18,
       "nat": "ENG",
       "num": 12
      },
      {
       "n": "Kaine Kesler-Hayden",
       "pos": "DF",
       "age": 24,
       "nat": "ENG",
       "num": 20
      },
      {
       "n": "Jake Bidwell",
       "pos": "DF",
       "age": 33,
       "nat": "ENG",
       "num": 21
      },
      {
       "n": "Joel Latibeaudiere",
       "pos": "DF",
       "age": 26,
       "nat": "JAM",
       "num": 22
      },
      {
       "n": "Aurèle Amenda",
       "pos": "DF",
       "age": 23,
       "nat": "SUI",
       "num": 24
      },
      {
       "n": "Luke Woolfenden",
       "pos": "DF",
       "age": 28,
       "nat": "ENG",
       "num": 26
      },
      {
       "n": "Milan van Ewijk",
       "pos": "DF",
       "age": 26,
       "nat": "NED",
       "num": 27
      },
      {
       "n": "Jack Rudoni",
       "pos": "MF",
       "age": 25,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Matt Grimes",
       "pos": "MF",
       "age": 31,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "Caleb Yirenkyi",
       "pos": "MF",
       "age": 20,
       "nat": "GHA",
       "num": 8
      },
      {
       "n": "Frank Onyeka",
       "pos": "MF",
       "age": 28,
       "nat": "NGA",
       "num": 16
      },
      {
       "n": "Josh Eccles",
       "pos": "MF",
       "age": 26,
       "nat": "ENG",
       "num": 28
      },
      {
       "n": "Victor Torp",
       "pos": "MF",
       "age": 27,
       "nat": "DEN",
       "num": 29
      },
      {
       "n": "Gustavo Hamer",
       "pos": "MF",
       "age": 29,
       "nat": "NED",
       "num": 38
      },
      {
       "n": "Tatsuhiro Sakamoto",
       "pos": "FW",
       "age": 30,
       "nat": "JPN",
       "num": 7
      },
      {
       "n": "Ellis Simms",
       "pos": "FW",
       "age": 25,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Ephron Mason-Clark",
       "pos": "FW",
       "age": 27,
       "nat": "JAM",
       "num": 10
      },
      {
       "n": "Haji Wright",
       "pos": "FW",
       "age": 28,
       "nat": "USA",
       "num": 11
      },
      {
       "n": "Taiwo Awoniyi",
       "pos": "FW",
       "age": 29,
       "nat": "NGA",
       "num": 14
      },
      {
       "n": "Loum Tchaouna",
       "pos": "FW",
       "age": 23,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Brandon Thomas-Asante",
       "pos": "FW",
       "age": 27,
       "nat": "GHA",
       "num": 23
      },
      {
       "n": "Yann Gboho",
       "pos": "FW",
       "age": 25,
       "nat": "CIV",
       "num": 34
      },
      {
       "n": "Sidiki Cherif",
       "pos": "FW",
       "age": 20,
       "nat": "GUI",
       "num": 49
      }
     ]
    },
    {
     "id": "crystal-palace",
     "name": "Crystal Palace",
     "short": "CRY",
     "city": "London",
     "stadium": "Selhurst Park",
     "cap": 25194,
     "logo": "assets/logos/eng-crystal-palace.png",
     "rep": 83,
     "colors": [
      "#1B458F",
      "#C4122E"
     ],
     "players": [
      {
       "n": "Dean Henderson",
       "pos": "GK",
       "age": 29,
       "nat": "ENG",
       "num": 1
      },
      {
       "n": "Remi Matthews",
       "pos": "GK",
       "age": 32,
       "nat": "ENG",
       "num": 31
      },
      {
       "n": "Walter Benítez",
       "pos": "GK",
       "age": 33,
       "nat": "ARG",
       "num": 44
      },
      {
       "n": "Tyrick Mitchell",
       "pos": "DF",
       "age": 27,
       "nat": "ENG",
       "num": 3
      },
      {
       "n": "Chadi Riad",
       "pos": "DF",
       "age": 23,
       "nat": "MAR",
       "num": 4
      },
      {
       "n": "Axel Disasi",
       "pos": "DF",
       "age": 28,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Jaydee Canvot",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Takehiro Tomiyasu",
       "pos": "DF",
       "age": 28,
       "nat": "JPN",
       "num": 17
      },
      {
       "n": "Honest Ahanor",
       "pos": "DF",
       "age": 18,
       "nat": "ITA",
       "num": 21
      },
      {
       "n": "Anan Khalaili",
       "pos": "DF",
       "age": 22,
       "nat": "ISR",
       "num": 25
      },
      {
       "n": "Chris Richards",
       "pos": "DF",
       "age": 26,
       "nat": "USA",
       "num": 26
      },
      {
       "n": "Óscar Mingueza",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 30
      },
      {
       "n": "Ben Chilwell",
       "pos": "DF",
       "age": 30,
       "nat": "ENG",
       "num": 33
      },
      {
       "n": "Jefferson Lerma",
       "pos": "MF",
       "age": 32,
       "nat": "COL",
       "num": 8
      },
      {
       "n": "Yeremy Pino",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Dwight McNeil",
       "pos": "MF",
       "age": 27,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Daichi Kamada",
       "pos": "MF",
       "age": 30,
       "nat": "JPN",
       "num": 18
      },
      {
       "n": "Will Hughes",
       "pos": "MF",
       "age": 31,
       "nat": "ENG",
       "num": 19
      },
      {
       "n": "Adam Wharton",
       "pos": "MF",
       "age": 22,
       "nat": "ENG",
       "num": 20
      },
      {
       "n": "Quinten Timber",
       "pos": "MF",
       "age": 25,
       "nat": "NED",
       "num": 23
      },
      {
       "n": "Cheick Doucouré",
       "pos": "MF",
       "age": 26,
       "nat": "MLI",
       "num": 28
      },
      {
       "n": "Ismaïla Sarr",
       "pos": "FW",
       "age": 28,
       "nat": "SEN",
       "num": 7
      },
      {
       "n": "Eddie Nketiah",
       "pos": "FW",
       "age": 27,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Zavier Gozo",
       "pos": "FW",
       "age": 19,
       "nat": "USA",
       "num": 12
      },
      {
       "n": "Jean-Philippe Mateta",
       "pos": "FW",
       "age": 29,
       "nat": "FRA",
       "num": 14
      },
      {
       "n": "Jørgen Strand Larsen",
       "pos": "FW",
       "age": 26,
       "nat": "NOR",
       "num": 22
      },
      {
       "n": "Darío Osorio",
       "pos": "FW",
       "age": 22,
       "nat": "CHI",
       "num": 24
      },
      {
       "n": "Evann Guessand",
       "pos": "FW",
       "age": 25,
       "nat": "CIV",
       "num": 29
      }
     ]
    },
    {
     "id": "everton",
     "name": "Everton",
     "short": "EVE",
     "city": "Liverpool",
     "stadium": "Hill Dickinson Stadium",
     "cap": 52769,
     "logo": "assets/logos/eng-everton.png",
     "rep": 82,
     "colors": [
      "#003399",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Jordan Pickford",
       "pos": "GK",
       "age": 32,
       "nat": "ENG",
       "num": 1
      },
      {
       "n": "Mark Travers",
       "pos": "GK",
       "age": 27,
       "nat": "IRL",
       "num": 12
      },
      {
       "n": "Tom King",
       "pos": "GK",
       "age": 31,
       "nat": "WAL",
       "num": 31
      },
      {
       "n": "Ainsley Maitland-Niles",
       "pos": "DF",
       "age": 29,
       "nat": "ENG",
       "num": 2
      },
      {
       "n": "Jarrad Branthwaite",
       "pos": "DF",
       "age": 24,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Michael Keane",
       "pos": "DF",
       "age": 33,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "James Tarkowski",
       "pos": "DF",
       "age": 34,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "Jake O'Brien",
       "pos": "DF",
       "age": 25,
       "nat": "IRL",
       "num": 15
      },
      {
       "n": "Vitalii Mykolenko",
       "pos": "DF",
       "age": 27,
       "nat": "UKR",
       "num": 16
      },
      {
       "n": "Kiernan Dewsbury-Hall",
       "pos": "MF",
       "age": 28,
       "nat": "ENG",
       "num": 8
      },
      {
       "n": "Jack Grealish",
       "pos": "MF",
       "age": 31,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Christian Nørgaard",
       "pos": "MF",
       "age": 32,
       "nat": "DEN",
       "num": 23
      },
      {
       "n": "Charly Alcaraz",
       "pos": "MF",
       "age": 24,
       "nat": "ARG",
       "num": 24
      },
      {
       "n": "Hayden Hackney",
       "pos": "MF",
       "age": 24,
       "nat": "ENG",
       "num": 30
      },
      {
       "n": "Merlin Röhl",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 34
      },
      {
       "n": "James Garner",
       "pos": "MF",
       "age": 25,
       "nat": "ENG",
       "num": 37
      },
      {
       "n": "Harrison Armstrong",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 45
      },
      {
       "n": "Thierno Barry",
       "pos": "FW",
       "age": 24,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Tyrique George",
       "pos": "FW",
       "age": 20,
       "nat": "ENG",
       "num": 19
      },
      {
       "n": "Tyler Dibling",
       "pos": "FW",
       "age": 20,
       "nat": "ENG",
       "num": 20
      },
      {
       "n": "Brennan Johnson",
       "pos": "FW",
       "age": 25,
       "nat": "WAL",
       "num": 22
      }
     ]
    },
    {
     "id": "fulham",
     "name": "Fulham",
     "short": "FUL",
     "city": "London",
     "stadium": "Craven Cottage",
     "cap": 28107,
     "logo": "assets/logos/eng-fulham.png",
     "rep": 82,
     "colors": [
      "#FFFFFF",
      "#000000"
     ],
     "players": [
      {
       "n": "Bernd Leno",
       "pos": "GK",
       "age": 34,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Benjamin Lecomte",
       "pos": "GK",
       "age": 35,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Alex Borto",
       "pos": "GK",
       "age": null,
       "nat": "USA",
       "num": 36
      },
      {
       "n": "Kenny Tete",
       "pos": "DF",
       "age": 31,
       "nat": "NED",
       "num": 2
      },
      {
       "n": "Calvin Bassey",
       "pos": "DF",
       "age": 26,
       "nat": "NGA",
       "num": 3
      },
      {
       "n": "Jorge Cuenca",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Joachim Andersen",
       "pos": "DF",
       "age": 30,
       "nat": "DEN",
       "num": 5
      },
      {
       "n": "Timothy Castagne",
       "pos": "DF",
       "age": 31,
       "nat": "BEL",
       "num": 21
      },
      {
       "n": "David Affengruber",
       "pos": "DF",
       "age": 25,
       "nat": "AUT",
       "num": 22
      },
      {
       "n": "Antonee Robinson",
       "pos": "DF",
       "age": 29,
       "nat": "USA",
       "num": 33
      },
      {
       "n": "Harrison Reed",
       "pos": "MF",
       "age": 31,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "César Palacios",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Tom Cairney",
       "pos": "MF",
       "age": 35,
       "nat": "SCO",
       "num": 10
      },
      {
       "n": "Hugo Larsson",
       "pos": "MF",
       "age": 22,
       "nat": "SWE",
       "num": 15
      },
      {
       "n": "Sander Berge",
       "pos": "MF",
       "age": 28,
       "nat": "NOR",
       "num": 16
      },
      {
       "n": "Alex Iwobi",
       "pos": "MF",
       "age": 30,
       "nat": "NGA",
       "num": 17
      },
      {
       "n": "Shea Charles",
       "pos": "MF",
       "age": 23,
       "nat": "NIR",
       "num": 19
      },
      {
       "n": "Manuel Ángel",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Josh King",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 24
      },
      {
       "n": "Ryan Sessegnon",
       "pos": "MF",
       "age": 26,
       "nat": "ENG",
       "num": 30
      },
      {
       "n": "Emile Smith Rowe",
       "pos": "MF",
       "age": 26,
       "nat": "ENG",
       "num": 32
      },
      {
       "n": "Gonzalo García",
       "pos": "FW",
       "age": 22,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Rodrigo Muniz",
       "pos": "FW",
       "age": 25,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Kevin",
       "pos": "FW",
       "age": 23,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Oscar Bobb",
       "pos": "FW",
       "age": 23,
       "nat": "NOR",
       "num": 14
      },
      {
       "n": "Jonah Kusi-Asare",
       "pos": "FW",
       "age": 19,
       "nat": "SWE",
       "num": 18
      }
     ]
    },
    {
     "id": "hull",
     "name": "Hull City",
     "short": "HUL",
     "city": "Kingston upon Hull",
     "stadium": "MKM Stadium",
     "cap": 24983,
     "logo": "assets/logos/eng-hull.png",
     "rep": 75,
     "colors": [
      "#F5A12D",
      "#000000"
     ],
     "players": [
      {
       "n": "Jack Butland",
       "pos": "GK",
       "age": 33,
       "nat": "ENG",
       "num": 1
      },
      {
       "n": "Dillon Phillips",
       "pos": "GK",
       "age": 31,
       "nat": "ENG",
       "num": 12
      },
      {
       "n": "Konstantinos Tzolakis",
       "pos": "GK",
       "age": 24,
       "nat": "GRE",
       "num": 19
      },
      {
       "n": "Lewie Coyle",
       "pos": "DF",
       "age": 31,
       "nat": "ENG",
       "num": 2
      },
      {
       "n": "Ryan Giles",
       "pos": "DF",
       "age": 26,
       "nat": "ENG",
       "num": 3
      },
      {
       "n": "Charlie Hughes",
       "pos": "DF",
       "age": 23,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Semi Ajayi",
       "pos": "DF",
       "age": 33,
       "nat": "NGA",
       "num": 6
      },
      {
       "n": "John Egan",
       "pos": "DF",
       "age": 34,
       "nat": "IRL",
       "num": 15
      },
      {
       "n": "Paddy McNair",
       "pos": "DF",
       "age": 31,
       "nat": "NIR",
       "num": 17
      },
      {
       "n": "Brooke Norton-Cuffy",
       "pos": "DF",
       "age": 22,
       "nat": "ENG",
       "num": 18
      },
      {
       "n": "Lucas Herrington",
       "pos": "DF",
       "age": 19,
       "nat": "AUS",
       "num": 22
      },
      {
       "n": "Matt Targett",
       "pos": "DF",
       "age": 31,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Nobel Mendy",
       "pos": "DF",
       "age": 22,
       "nat": "SEN",
       "num": 32
      },
      {
       "n": "Hidemasa Morita",
       "pos": "MF",
       "age": 31,
       "nat": "JPN",
       "num": 5
      },
      {
       "n": "Eliot Matazo",
       "pos": "MF",
       "age": 24,
       "nat": "BEL",
       "num": 8
      },
      {
       "n": "Joe Gelhardt",
       "pos": "MF",
       "age": 24,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Jens Hjertø-Dahl",
       "pos": "MF",
       "age": 21,
       "nat": "NOR",
       "num": 14
      },
      {
       "n": "Óscar Zambrano",
       "pos": "MF",
       "age": 22,
       "nat": "ECU",
       "num": 20
      },
      {
       "n": "Darko Gyabi",
       "pos": "MF",
       "age": 22,
       "nat": "ENG",
       "num": 24
      },
      {
       "n": "Matt Crooks",
       "pos": "MF",
       "age": 32,
       "nat": "ENG",
       "num": 25
      },
      {
       "n": "Kieran Dowell",
       "pos": "MF",
       "age": 29,
       "nat": "ENG",
       "num": 26
      },
      {
       "n": "Regan Slater",
       "pos": "MF",
       "age": 27,
       "nat": "ENG",
       "num": 27
      },
      {
       "n": "Lucas Gourna-Douath",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 29
      },
      {
       "n": "Abdülkadir Ömür",
       "pos": "MF",
       "age": 27,
       "nat": "TUR",
       "num": 33
      },
      {
       "n": "Christos Mouzakitis",
       "pos": "MF",
       "age": 20,
       "nat": "GRE",
       "num": 36
      },
      {
       "n": "Tim Iroegbunam",
       "pos": "MF",
       "age": 23,
       "nat": "ENG",
       "num": 42
      },
      {
       "n": "Sorba Thomas",
       "pos": "FW",
       "age": 27,
       "nat": "WAL",
       "num": 7
      },
      {
       "n": "Oli McBurnie",
       "pos": "FW",
       "age": 30,
       "nat": "SCO",
       "num": 9
      },
      {
       "n": "Mohamed Belloumi",
       "pos": "FW",
       "age": 24,
       "nat": "ALG",
       "num": 10
      },
      {
       "n": "Elliot Stroud",
       "pos": "FW",
       "age": 24,
       "nat": "SWE",
       "num": 21
      },
      {
       "n": "Ilyas Ansah",
       "pos": "FW",
       "age": 22,
       "nat": "GER",
       "num": 28
      },
      {
       "n": "Robinio Vaz",
       "pos": "FW",
       "age": 19,
       "nat": "FRA",
       "num": 47
      },
      {
       "n": "Mohamed-Ali Cho",
       "pos": "FW",
       "age": 22,
       "nat": "FRA",
       "num": 50
      }
     ]
    },
    {
     "id": "ipswich",
     "name": "Ipswich Town",
     "short": "IPS",
     "city": "Ipswich",
     "stadium": "Portman Road",
     "cap": 30056,
     "logo": "assets/logos/eng-ipswich.png",
     "rep": 77,
     "colors": [
      "#0044A9",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Alex Palmer",
       "pos": "GK",
       "age": 30,
       "nat": "ENG",
       "num": 1
      },
      {
       "n": "David Button",
       "pos": "GK",
       "age": 37,
       "nat": "ENG",
       "num": 27
      },
      {
       "n": "Christian Walton",
       "pos": "GK",
       "age": 31,
       "nat": "ENG",
       "num": 28
      },
      {
       "n": "Kjell Scherpen",
       "pos": "GK",
       "age": 26,
       "nat": "NED",
       "num": 37
      },
      {
       "n": "Darnell Furlong",
       "pos": "DF",
       "age": 31,
       "nat": "ENG",
       "num": 2
      },
      {
       "n": "Leif Davis",
       "pos": "DF",
       "age": 26,
       "nat": "ENG",
       "num": 3
      },
      {
       "n": "Cédric Kipré",
       "pos": "DF",
       "age": 30,
       "nat": "CIV",
       "num": 4
      },
      {
       "n": "Issa Diop",
       "pos": "DF",
       "age": 29,
       "nat": "MAR",
       "num": 6
      },
      {
       "n": "Jacob Greaves",
       "pos": "DF",
       "age": 26,
       "nat": "ENG",
       "num": 24
      },
      {
       "n": "Dara O'Shea",
       "pos": "DF",
       "age": 27,
       "nat": "IRL",
       "num": 26
      },
      {
       "n": "Abdoul Ouattara",
       "pos": "DF",
       "age": 21,
       "nat": "CIV",
       "num": 42
      },
      {
       "n": "Azor Matusiwa",
       "pos": "MF",
       "age": 28,
       "nat": "NED",
       "num": 5
      },
      {
       "n": "Florentino Luís",
       "pos": "MF",
       "age": 27,
       "nat": "POR",
       "num": 12
      },
      {
       "n": "Jack Taylor",
       "pos": "MF",
       "age": 28,
       "nat": "IRL",
       "num": 14
      },
      {
       "n": "Saša Lukić",
       "pos": "MF",
       "age": 30,
       "nat": "SER",
       "num": 23
      },
      {
       "n": "Exequiel Palacios",
       "pos": "MF",
       "age": 28,
       "nat": "ARG",
       "num": 25
      },
      {
       "n": "Marcelino Núñez",
       "pos": "MF",
       "age": 26,
       "nat": "CHI",
       "num": 32
      },
      {
       "n": "Abdul Fatawu",
       "pos": "FW",
       "age": 22,
       "nat": "GHA",
       "num": 7
      },
      {
       "n": "Sindre Walle Egeli",
       "pos": "FW",
       "age": 20,
       "nat": "NOR",
       "num": 8
      },
      {
       "n": "Zian Flemming",
       "pos": "FW",
       "age": 28,
       "nat": "NED",
       "num": 9
      },
      {
       "n": "Julio Enciso",
       "pos": "FW",
       "age": 22,
       "nat": "PAR",
       "num": 10
      },
      {
       "n": "Jaden Philogene",
       "pos": "FW",
       "age": 24,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Emersonn",
       "pos": "FW",
       "age": 22,
       "nat": "BRA",
       "num": 19
      },
      {
       "n": "Kasey McAteer",
       "pos": "FW",
       "age": 25,
       "nat": "IRL",
       "num": 20
      },
      {
       "n": "Chuba Akpom",
       "pos": "FW",
       "age": 31,
       "nat": "ENG",
       "num": 29
      },
      {
       "n": "Anis Mehmeti",
       "pos": "FW",
       "age": 25,
       "nat": "ALB",
       "num": 33
      },
      {
       "n": "Daizen Maeda",
       "pos": "FW",
       "age": 29,
       "nat": "JPN",
       "num": 38
      },
      {
       "n": "Jack Clarke",
       "pos": "FW",
       "age": 26,
       "nat": "ENG",
       "num": 47
      }
     ]
    },
    {
     "id": "leeds",
     "name": "Leeds United",
     "short": "LEE",
     "city": "Leeds",
     "stadium": "Elland Road",
     "cap": 37633,
     "logo": "assets/logos/eng-leeds.png",
     "rep": 81,
     "colors": [
      "#FFFFFF",
      "#FFCD00"
     ],
     "players": [
      {
       "n": "James Trafford",
       "pos": "GK",
       "age": 24,
       "nat": "ENG",
       "num": 1
      },
      {
       "n": "Michael Zetterer",
       "pos": "GK",
       "age": 31,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Alex Cairns",
       "pos": "GK",
       "age": 33,
       "nat": "ENG",
       "num": 21
      },
      {
       "n": "Jayden Bogle",
       "pos": "DF",
       "age": 26,
       "nat": "ENG",
       "num": 2
      },
      {
       "n": "Gabriel Gudmundsson",
       "pos": "DF",
       "age": 27,
       "nat": "SWE",
       "num": 3
      },
      {
       "n": "Tarik Muharemović",
       "pos": "DF",
       "age": 23,
       "nat": "BIH",
       "num": 5
      },
      {
       "n": "Joe Rodon",
       "pos": "DF",
       "age": 29,
       "nat": "WAL",
       "num": 6
      },
      {
       "n": "Jaka Bijol",
       "pos": "DF",
       "age": 27,
       "nat": "SVN",
       "num": 15
      },
      {
       "n": "James Justin",
       "pos": "DF",
       "age": 28,
       "nat": "ENG",
       "num": 24
      },
      {
       "n": "Melvin Bard",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 26
      },
      {
       "n": "Nico Elvedi",
       "pos": "DF",
       "age": 30,
       "nat": "SUI",
       "num": 30
      },
      {
       "n": "Jayden Lienou",
       "pos": "DF",
       "age": 18,
       "nat": "WAL",
       "num": 65
      },
      {
       "n": "Ethan Ampadu",
       "pos": "MF",
       "age": 26,
       "nat": "WAL",
       "num": 4
      },
      {
       "n": "Daniel James",
       "pos": "MF",
       "age": 29,
       "nat": "WAL",
       "num": 7
      },
      {
       "n": "Sean Longstaff",
       "pos": "MF",
       "age": 29,
       "nat": "ENG",
       "num": 8
      },
      {
       "n": "Harry Wilson",
       "pos": "MF",
       "age": 29,
       "nat": "WAL",
       "num": 10
      },
      {
       "n": "Brenden Aaronson",
       "pos": "MF",
       "age": 26,
       "nat": "USA",
       "num": 11
      },
      {
       "n": "Anton Stach",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 18
      },
      {
       "n": "Ao Tanaka",
       "pos": "MF",
       "age": 28,
       "nat": "JPN",
       "num": 22
      },
      {
       "n": "Ilia Gruev",
       "pos": "MF",
       "age": 26,
       "nat": "BUL",
       "num": 44
      },
      {
       "n": "Dominic Calvert-Lewin",
       "pos": "FW",
       "age": 29,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Lukas Nmecha",
       "pos": "FW",
       "age": 28,
       "nat": "GER",
       "num": 14
      },
      {
       "n": "Noah Okafor",
       "pos": "FW",
       "age": 26,
       "nat": "SUI",
       "num": 19
      },
      {
       "n": "Jean-Mattéo Bahoya",
       "pos": "FW",
       "age": 21,
       "nat": "FRA",
       "num": 23
      }
     ]
    },
    {
     "id": "liverpool",
     "name": "Liverpool",
     "short": "LIV",
     "city": "Liverpool",
     "stadium": "Anfield",
     "cap": 61276,
     "logo": "assets/logos/eng-liverpool.png",
     "rep": 92,
     "colors": [
      "#C8102E",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Alisson Becker",
       "pos": "GK",
       "age": 34,
       "nat": "BRA",
       "num": 1
      },
      {
       "n": "Giorgi Mamardashvili",
       "pos": "GK",
       "age": 26,
       "nat": "GEO",
       "num": 25
      },
      {
       "n": "Freddie Woodman",
       "pos": "GK",
       "age": 29,
       "nat": "ENG",
       "num": 28
      },
      {
       "n": "Vítězslav Jaroš",
       "pos": "GK",
       "age": 25,
       "nat": "CZE",
       "num": 56
      },
      {
       "n": "Harvey Davies",
       "pos": "GK",
       "age": 23,
       "nat": "ENG",
       "num": 95
      },
      {
       "n": "Joe Gomez",
       "pos": "DF",
       "age": 29,
       "nat": "ENG",
       "num": 2
      },
      {
       "n": "Virgil van Dijk",
       "pos": "DF",
       "age": 35,
       "nat": "NED",
       "num": 4
      },
      {
       "n": "Jérémy Jacquet",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Milos Kerkez",
       "pos": "DF",
       "age": 23,
       "nat": "HUN",
       "num": 6
      },
      {
       "n": "Conor Bradley",
       "pos": "DF",
       "age": 23,
       "nat": "NIR",
       "num": 12
      },
      {
       "n": "Giovanni Leoni",
       "pos": "DF",
       "age": 20,
       "nat": "ITA",
       "num": 15
      },
      {
       "n": "Kostas Tsimikas",
       "pos": "DF",
       "age": 30,
       "nat": "GRE",
       "num": 21
      },
      {
       "n": "Jeremie Frimpong",
       "pos": "DF",
       "age": 26,
       "nat": "NED",
       "num": 30
      },
      {
       "n": "Ronald Araújo",
       "pos": "DF",
       "age": 27,
       "nat": "URU",
       "num": 33
      },
      {
       "n": "Luke Chambers",
       "pos": "DF",
       "age": 22,
       "nat": "ENG",
       "num": 44
      },
      {
       "n": "Wataru Endo",
       "pos": "MF",
       "age": 33,
       "nat": "JPN",
       "num": 3
      },
      {
       "n": "Florian Wirtz",
       "pos": "MF",
       "age": 23,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Dominik Szoboszlai",
       "pos": "MF",
       "age": 26,
       "nat": "HUN",
       "num": 8
      },
      {
       "n": "Alexis Mac Allister",
       "pos": "MF",
       "age": 28,
       "nat": "ARG",
       "num": 10
      },
      {
       "n": "Ryan Gravenberch",
       "pos": "MF",
       "age": 24,
       "nat": "NED",
       "num": 38
      },
      {
       "n": "Trey Nyoni",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 42
      },
      {
       "n": "James McConnell",
       "pos": "MF",
       "age": 22,
       "nat": "ENG",
       "num": 53
      },
      {
       "n": "Alexander Isak",
       "pos": "FW",
       "age": 27,
       "nat": "SWE",
       "num": 9
      },
      {
       "n": "Federico Chiesa",
       "pos": "FW",
       "age": 29,
       "nat": "ITA",
       "num": 14
      },
      {
       "n": "Cody Gakpo",
       "pos": "FW",
       "age": 27,
       "nat": "NED",
       "num": 18
      },
      {
       "n": "Hugo Ekitike",
       "pos": "FW",
       "age": 24,
       "nat": "FRA",
       "num": 22
      },
      {
       "n": "Víctor Muñoz",
       "pos": "FW",
       "age": 23,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Bradley Barcola",
       "pos": "FW",
       "age": 24,
       "nat": "FRA",
       "num": 29
      },
      {
       "n": "Lewis Koumas",
       "pos": "FW",
       "age": 21,
       "nat": "WAL",
       "num": 67
      },
      {
       "n": "Rio Ngumoha",
       "pos": "FW",
       "age": 18,
       "nat": "ENG",
       "num": 73
      },
      {
       "n": "Jayden Danns",
       "pos": "FW",
       "age": 20,
       "nat": "ENG",
       "num": 76
      }
     ]
    },
    {
     "id": "manchester-city",
     "name": "Manchester City",
     "short": "MCI",
     "city": "Manchester",
     "stadium": "City of Manchester Stadium",
     "cap": 61038,
     "logo": "assets/logos/eng-manchester-city.png",
     "rep": 94,
     "colors": [
      "#6CABDD",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Gianluigi Donnarumma",
       "pos": "GK",
       "age": 27,
       "nat": "ITA",
       "num": 1
      },
      {
       "n": "Marcus Bettinelli",
       "pos": "GK",
       "age": 34,
       "nat": "ENG",
       "num": 13
      },
      {
       "n": "Gerónimo Rulli",
       "pos": "GK",
       "age": 34,
       "nat": "ARG",
       "num": 28
      },
      {
       "n": "Rúben Dias",
       "pos": "DF",
       "age": 29,
       "nat": "POR",
       "num": 3
      },
      {
       "n": "Marc Guéhi",
       "pos": "DF",
       "age": 26,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "Rayan Aït-Nouri",
       "pos": "DF",
       "age": 25,
       "nat": "ALG",
       "num": 21
      },
      {
       "n": "Vitor Reis",
       "pos": "DF",
       "age": 20,
       "nat": "BRA",
       "num": 22
      },
      {
       "n": "Joško Gvardiol",
       "pos": "DF",
       "age": 24,
       "nat": "CRO",
       "num": 24
      },
      {
       "n": "Matheus Nunes",
       "pos": "DF",
       "age": 28,
       "nat": "POR",
       "num": 27
      },
      {
       "n": "Abdukodir Khusanov",
       "pos": "DF",
       "age": 22,
       "nat": "UZB",
       "num": 45
      },
      {
       "n": "Kaden Braithwaite",
       "pos": "DF",
       "age": 18,
       "nat": "ENG",
       "num": 61
      },
      {
       "n": "Rico Lewis",
       "pos": "DF",
       "age": 22,
       "nat": "ENG",
       "num": 82
      },
      {
       "n": "Elliot Anderson",
       "pos": "MF",
       "age": 24,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Mateo Kovačić",
       "pos": "MF",
       "age": 32,
       "nat": "CRO",
       "num": 8
      },
      {
       "n": "Rayan Cherki",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Enzo Fernández",
       "pos": "MF",
       "age": 25,
       "nat": "ARG",
       "num": 17
      },
      {
       "n": "Ayyoub Bouaddi",
       "pos": "MF",
       "age": 19,
       "nat": "MAR",
       "num": 32
      },
      {
       "n": "Nico O'Reilly",
       "pos": "MF",
       "age": 21,
       "nat": "ENG",
       "num": 33
      },
      {
       "n": "Phil Foden",
       "pos": "MF",
       "age": 26,
       "nat": "ENG",
       "num": 47
      },
      {
       "n": "Floyd Samba",
       "pos": "MF",
       "age": 17,
       "nat": "GER",
       "num": 75
      },
      {
       "n": "Iliman Ndiaye",
       "pos": "FW",
       "age": 26,
       "nat": "SEN",
       "num": 7
      },
      {
       "n": "Erling Haaland",
       "pos": "FW",
       "age": 26,
       "nat": "NOR",
       "num": 9
      },
      {
       "n": "Jérémy Doku",
       "pos": "FW",
       "age": 24,
       "nat": "BEL",
       "num": 11
      },
      {
       "n": "Allan",
       "pos": "FW",
       "age": 22,
       "nat": "BRA",
       "num": 37
      },
      {
       "n": "Antoine Semenyo",
       "pos": "FW",
       "age": 26,
       "nat": "GHA",
       "num": 42
      },
      {
       "n": "Ryan McAidoo",
       "pos": "FW",
       "age": 18,
       "nat": "ENG",
       "num": 56
      }
     ]
    },
    {
     "id": "manchester-united",
     "name": "Manchester United",
     "short": "MUN",
     "city": "Manchester",
     "stadium": "Old Trafford",
     "cap": 74158,
     "logo": "assets/logos/eng-manchester-united.png",
     "rep": 88,
     "colors": [
      "#DA291C",
      "#FBE122"
     ],
     "players": [
      {
       "n": "Senne Lammens",
       "pos": "GK",
       "age": 24,
       "nat": "BEL",
       "num": 1
      },
      {
       "n": "Karl Darlow",
       "pos": "GK",
       "age": 36,
       "nat": "WAL",
       "num": 12
      },
      {
       "n": "Tom Heaton",
       "pos": "GK",
       "age": 40,
       "nat": "ENG",
       "num": 22
      },
      {
       "n": "Dermot Mee",
       "pos": "GK",
       "age": 24,
       "nat": "NIR",
       "num": 45
      },
      {
       "n": "Diogo Dalot",
       "pos": "DF",
       "age": 27,
       "nat": "POR",
       "num": 2
      },
      {
       "n": "Noussair Mazraoui",
       "pos": "DF",
       "age": 29,
       "nat": "MAR",
       "num": 3
      },
      {
       "n": "Matthijs de Ligt",
       "pos": "DF",
       "age": 27,
       "nat": "NED",
       "num": 4
      },
      {
       "n": "Harry Maguire",
       "pos": "DF",
       "age": 33,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Lisandro Martínez",
       "pos": "DF",
       "age": 28,
       "nat": "ARG",
       "num": 6
      },
      {
       "n": "Patrick Dorgu",
       "pos": "DF",
       "age": 22,
       "nat": "DEN",
       "num": 13
      },
      {
       "n": "Leny Yoro",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 15
      },
      {
       "n": "Luke Shaw",
       "pos": "DF",
       "age": 31,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Ayden Heaven",
       "pos": "DF",
       "age": 20,
       "nat": "ENG",
       "num": 26
      },
      {
       "n": "Harry Amass",
       "pos": "DF",
       "age": 19,
       "nat": "ENG",
       "num": 41
      },
      {
       "n": "Mason Mount",
       "pos": "MF",
       "age": 27,
       "nat": "ENG",
       "num": 7
      },
      {
       "n": "Bruno Fernandes",
       "pos": "MF",
       "age": 32,
       "nat": "POR",
       "num": 8
      },
      {
       "n": "Andrey Santos",
       "pos": "MF",
       "age": 22,
       "nat": "BRA",
       "num": 17
      },
      {
       "n": "Youri Tielemans",
       "pos": "MF",
       "age": 29,
       "nat": "BEL",
       "num": 18
      },
      {
       "n": "Carlos Baleba",
       "pos": "MF",
       "age": 22,
       "nat": "CMR",
       "num": 20
      },
      {
       "n": "Manuel Ugarte",
       "pos": "MF",
       "age": 25,
       "nat": "URU",
       "num": 25
      },
      {
       "n": "Kobbie Mainoo",
       "pos": "MF",
       "age": 21,
       "nat": "ENG",
       "num": 37
      },
      {
       "n": "Jack Fletcher",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 38
      },
      {
       "n": "Tyler Fletcher",
       "pos": "MF",
       "age": 19,
       "nat": "SCO",
       "num": 39
      },
      {
       "n": "Marcus Rashford",
       "pos": "FW",
       "age": 29,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Matheus Cunha",
       "pos": "FW",
       "age": 27,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Joshua Zirkzee",
       "pos": "FW",
       "age": 25,
       "nat": "NED",
       "num": 11
      },
      {
       "n": "Amad Diallo",
       "pos": "FW",
       "age": 24,
       "nat": "CIV",
       "num": 16
      },
      {
       "n": "Bryan Mbeumo",
       "pos": "FW",
       "age": 27,
       "nat": "CMR",
       "num": 19
      },
      {
       "n": "Benjamin Šeško",
       "pos": "FW",
       "age": 23,
       "nat": "SVN",
       "num": 30
      },
      {
       "n": "Shea Lacey",
       "pos": "FW",
       "age": 19,
       "nat": "ENG",
       "num": 31
      }
     ]
    },
    {
     "id": "newcastle",
     "name": "Newcastle United",
     "short": "NEW",
     "city": "Newcastle upon Tyne",
     "stadium": "St James' Park",
     "cap": 52729,
     "logo": "assets/logos/eng-newcastle.png",
     "rep": 88,
     "colors": [
      "#241F20",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Nick Pope",
       "pos": "GK",
       "age": 34,
       "nat": "ENG",
       "num": 1
      },
      {
       "n": "Lukáš Horníček",
       "pos": "GK",
       "age": 24,
       "nat": "CZE",
       "num": 21
      },
      {
       "n": "Ewen Jaouen",
       "pos": "GK",
       "age": 20,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Mark Gillespie",
       "pos": "GK",
       "age": 34,
       "nat": "ENG",
       "num": 29
      },
      {
       "n": "Aidan Harris",
       "pos": "GK",
       "age": null,
       "nat": "ENG",
       "num": 31
      },
      {
       "n": "Tino Livramento",
       "pos": "DF",
       "age": 24,
       "nat": "ENG",
       "num": 2
      },
      {
       "n": "Lewis Hall",
       "pos": "DF",
       "age": 22,
       "nat": "ENG",
       "num": 3
      },
      {
       "n": "Sven Botman",
       "pos": "DF",
       "age": 26,
       "nat": "NED",
       "num": 4
      },
      {
       "n": "Fabian Schär",
       "pos": "DF",
       "age": 35,
       "nat": "SUI",
       "num": 5
      },
      {
       "n": "Malick Thiaw",
       "pos": "DF",
       "age": 25,
       "nat": "GER",
       "num": 12
      },
      {
       "n": "Dan Burn",
       "pos": "DF",
       "age": 34,
       "nat": "ENG",
       "num": 33
      },
      {
       "n": "Amar Dedić",
       "pos": "DF",
       "age": 24,
       "nat": "BIH",
       "num": 37
      },
      {
       "n": "Nico González",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Aladji Bamba",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Sean Steur",
       "pos": "MF",
       "age": 18,
       "nat": "NED",
       "num": 14
      },
      {
       "n": "Jacob Murphy",
       "pos": "MF",
       "age": 31,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Joe Willock",
       "pos": "MF",
       "age": 27,
       "nat": "ENG",
       "num": 28
      },
      {
       "n": "Jacob Ramsey",
       "pos": "MF",
       "age": 25,
       "nat": "ENG",
       "num": 41
      },
      {
       "n": "Lewis Miley",
       "pos": "MF",
       "age": 20,
       "nat": "ENG",
       "num": 67
      },
      {
       "n": "Joelinton",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Yoane Wissa",
       "pos": "FW",
       "age": 30,
       "nat": "COD",
       "num": 9
      },
      {
       "n": "William Osula",
       "pos": "FW",
       "age": 23,
       "nat": "DEN",
       "num": 10
      },
      {
       "n": "Harvey Barnes",
       "pos": "FW",
       "age": 29,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Bazoumana Touré",
       "pos": "FW",
       "age": 20,
       "nat": "CIV",
       "num": 17
      },
      {
       "n": "Anthony Elanga",
       "pos": "FW",
       "age": 24,
       "nat": "SWE",
       "num": 19
      },
      {
       "n": "Matias Fernandez-Pardo",
       "pos": "FW",
       "age": 21,
       "nat": "BEL",
       "num": 20
      }
     ]
    },
    {
     "id": "nottingham-forest",
     "name": "Nottingham Forest",
     "short": "NFO",
     "city": "Nottingham",
     "stadium": "City Ground",
     "cap": 31212,
     "logo": "assets/logos/eng-nottingham-forest.png",
     "rep": 84,
     "colors": [
      "#DD0000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "John Victor",
       "pos": "GK",
       "age": 30,
       "nat": "BRA",
       "num": 12
      },
      {
       "n": "Matz Sels",
       "pos": "GK",
       "age": 34,
       "nat": "BEL",
       "num": 26
      },
      {
       "n": "Steven Benda",
       "pos": "GK",
       "age": 28,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Ousmane Diomande",
       "pos": "DF",
       "age": 23,
       "nat": "CIV",
       "num": 2
      },
      {
       "n": "Neco Williams",
       "pos": "DF",
       "age": 25,
       "nat": "WAL",
       "num": 3
      },
      {
       "n": "Murillo",
       "pos": "DF",
       "age": 24,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Jair Cunha",
       "pos": "DF",
       "age": 21,
       "nat": "BRA",
       "num": 23
      },
      {
       "n": "Luca Netz",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 25
      },
      {
       "n": "Daniel Muñoz",
       "pos": "DF",
       "age": 30,
       "nat": "COL",
       "num": 27
      },
      {
       "n": "Nikola Milenković",
       "pos": "DF",
       "age": 29,
       "nat": "SRB",
       "num": 31
      },
      {
       "n": "Ola Aina",
       "pos": "DF",
       "age": 30,
       "nat": "NGA",
       "num": 34
      },
      {
       "n": "Nicolò Savona",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 37
      },
      {
       "n": "Ibrahim Sangaré",
       "pos": "MF",
       "age": 29,
       "nat": "CIV",
       "num": 6
      },
      {
       "n": "Nicolás Domínguez",
       "pos": "MF",
       "age": 28,
       "nat": "ARG",
       "num": 8
      },
      {
       "n": "Morgan Gibbs-White",
       "pos": "MF",
       "age": 26,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Xaver Schlager",
       "pos": "MF",
       "age": 29,
       "nat": "AUT",
       "num": 21
      },
      {
       "n": "Ryan Yates",
       "pos": "MF",
       "age": 29,
       "nat": "ENG",
       "num": 22
      },
      {
       "n": "James McAtee",
       "pos": "MF",
       "age": 24,
       "nat": "ENG",
       "num": 24
      },
      {
       "n": "Callum Hudson-Odoi",
       "pos": "FW",
       "age": 26,
       "nat": "ENG",
       "num": 7
      },
      {
       "n": "Chris Wood",
       "pos": "FW",
       "age": 35,
       "nat": "NZL",
       "num": 9
      },
      {
       "n": "Igor Jesus",
       "pos": "FW",
       "age": 25,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Dan Ndoye",
       "pos": "FW",
       "age": 26,
       "nat": "SUI",
       "num": 14
      },
      {
       "n": "Arnaud Kalimuendo",
       "pos": "FW",
       "age": 24,
       "nat": "FRA",
       "num": 15
      },
      {
       "n": "Liam Delap",
       "pos": "FW",
       "age": 23,
       "nat": "ENG",
       "num": 19
      }
     ]
    },
    {
     "id": "sunderland",
     "name": "Sunderland",
     "short": "SUN",
     "city": "Sunderland",
     "stadium": "Stadium of Light",
     "cap": 48095,
     "logo": "assets/logos/eng-sunderland.png",
     "rep": 80,
     "colors": [
      "#EB172B",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Simon Moore",
       "pos": "GK",
       "age": 36,
       "nat": "ENG",
       "num": 21
      },
      {
       "n": "Robin Roefs",
       "pos": "GK",
       "age": 23,
       "nat": "NED",
       "num": 22
      },
      {
       "n": "Melker Ellborg",
       "pos": "GK",
       "age": 23,
       "nat": "SWE",
       "num": 31
      },
      {
       "n": "Kevin Danso",
       "pos": "DF",
       "age": 28,
       "nat": "AUT",
       "num": 4
      },
      {
       "n": "Dan Ballard",
       "pos": "DF",
       "age": 27,
       "nat": "NIR",
       "num": 5
      },
      {
       "n": "Dayann Methalie",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Thomas Meunier",
       "pos": "DF",
       "age": 35,
       "nat": "BEL",
       "num": 12
      },
      {
       "n": "Omar Alderete",
       "pos": "DF",
       "age": 30,
       "nat": "PAR",
       "num": 15
      },
      {
       "n": "Reinildo",
       "pos": "DF",
       "age": 32,
       "nat": "MOZ",
       "num": 17
      },
      {
       "n": "Nordi Mukiele",
       "pos": "DF",
       "age": 29,
       "nat": "FRA",
       "num": 20
      },
      {
       "n": "Trai Hume",
       "pos": "DF",
       "age": 24,
       "nat": "NIR",
       "num": 32
      },
      {
       "n": "Alan Browne",
       "pos": "MF",
       "age": 31,
       "nat": "IRL",
       "num": 8
      },
      {
       "n": "Chris Rigg",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Luke O'Nien",
       "pos": "MF",
       "age": 32,
       "nat": "ENG",
       "num": 13
      },
      {
       "n": "Habib Diarra",
       "pos": "MF",
       "age": 22,
       "nat": "SEN",
       "num": 19
      },
      {
       "n": "Noah Sadiki",
       "pos": "MF",
       "age": 22,
       "nat": "COD",
       "num": 27
      },
      {
       "n": "Enzo Le Fée",
       "pos": "MF",
       "age": 26,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Jules Ahoka",
       "pos": "MF",
       "age": 20,
       "nat": "COD",
       "num": 29
      },
      {
       "n": "Granit Xhaka",
       "pos": "MF",
       "age": 34,
       "nat": "SUI",
       "num": 34
      },
      {
       "n": "Abdoullah Ba",
       "pos": "MF",
       "age": 23,
       "nat": "MTN",
       "num": 46
      },
      {
       "n": "Chemsdine Talbi",
       "pos": "FW",
       "age": 21,
       "nat": "MAR",
       "num": 7
      },
      {
       "n": "Brian Brobbey",
       "pos": "FW",
       "age": 24,
       "nat": "NED",
       "num": 9
      },
      {
       "n": "Nilson Angulo",
       "pos": "FW",
       "age": 23,
       "nat": "ECU",
       "num": 10
      },
      {
       "n": "Romaine Mundle",
       "pos": "FW",
       "age": 23,
       "nat": "ENG",
       "num": 14
      },
      {
       "n": "Wilson Isidor",
       "pos": "FW",
       "age": 26,
       "nat": "HAI",
       "num": 18
      },
      {
       "n": "Jocelin Ta Bi",
       "pos": "FW",
       "age": 21,
       "nat": "CIV",
       "num": 37
      },
      {
       "n": "Malick Fofana",
       "pos": "FW",
       "age": 21,
       "nat": "BEL",
       "num": 39
      },
      {
       "n": "Juan Riquelme Angulo",
       "pos": "FW",
       "age": 18,
       "nat": "ECU",
       "num": 50
      },
      {
       "n": "Timur Tutierov",
       "pos": "FW",
       "age": 21,
       "nat": "UKR",
       "num": 57
      }
     ]
    },
    {
     "id": "tottenham",
     "name": "Tottenham Hotspur",
     "short": "TOT",
     "city": "London",
     "stadium": "Tottenham Hotspur Stadium",
     "cap": 62850,
     "logo": "assets/logos/eng-tottenham.png",
     "rep": 87,
     "colors": [
      "#FFFFFF",
      "#132257"
     ],
     "players": [
      {
       "n": "Antonín Kinský",
       "pos": "GK",
       "age": 23,
       "nat": "CZE",
       "num": 31
      },
      {
       "n": "Martin Dúbravka",
       "pos": "GK",
       "age": 37,
       "nat": "SVK",
       "num": 39
      },
      {
       "n": "Brandon Austin",
       "pos": "GK",
       "age": 27,
       "nat": "USA",
       "num": 40
      },
      {
       "n": "Andy Robertson",
       "pos": "DF",
       "age": 32,
       "nat": "SCO",
       "num": 3
      },
      {
       "n": "Tosin Adarabioyo",
       "pos": "DF",
       "age": 29,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Marcos Senesi",
       "pos": "DF",
       "age": 29,
       "nat": "ARG",
       "num": 5
      },
      {
       "n": "Jan Paul van Hecke",
       "pos": "DF",
       "age": 26,
       "nat": "NED",
       "num": 6
      },
      {
       "n": "Destiny Udogie",
       "pos": "DF",
       "age": 24,
       "nat": "ITA",
       "num": 13
      },
      {
       "n": "Pedro Porro",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Ben Davies",
       "pos": "DF",
       "age": 33,
       "nat": "WAL",
       "num": 33
      },
      {
       "n": "Micky van de Ven",
       "pos": "DF",
       "age": 25,
       "nat": "NED",
       "num": 37
      },
      {
       "n": "Jun'ai Byfield",
       "pos": "DF",
       "age": 18,
       "nat": "ENG",
       "num": 67
      },
      {
       "n": "Xavi Simons",
       "pos": "MF",
       "age": 23,
       "nat": "NED",
       "num": 7
      },
      {
       "n": "Conor Gallagher",
       "pos": "MF",
       "age": 26,
       "nat": "ENG",
       "num": 8
      },
      {
       "n": "James Maddison",
       "pos": "MF",
       "age": 30,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Archie Gray",
       "pos": "MF",
       "age": 20,
       "nat": "ENG",
       "num": 14
      },
      {
       "n": "Lucas Bergvall",
       "pos": "MF",
       "age": 20,
       "nat": "SWE",
       "num": 15
      },
      {
       "n": "Sandro Tonali",
       "pos": "MF",
       "age": 26,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Mateus Fernandes",
       "pos": "MF",
       "age": 22,
       "nat": "POR",
       "num": 18
      },
      {
       "n": "Rodrigo Bentancur",
       "pos": "MF",
       "age": 29,
       "nat": "URU",
       "num": 30
      },
      {
       "n": "Luca Williams-Barnett",
       "pos": "MF",
       "age": 18,
       "nat": "ENG",
       "num": 68
      },
      {
       "n": "Richarlison",
       "pos": "FW",
       "age": 29,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Mathys Tel",
       "pos": "FW",
       "age": 21,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Sávio",
       "pos": "FW",
       "age": 22,
       "nat": "BRA",
       "num": 17
      },
      {
       "n": "Dominic Solanke",
       "pos": "FW",
       "age": 29,
       "nat": "ENG",
       "num": 19
      },
      {
       "n": "Mohammed Kudus",
       "pos": "FW",
       "age": 26,
       "nat": "GHA",
       "num": 20
      },
      {
       "n": "Dejan Kulusevski",
       "pos": "FW",
       "age": 26,
       "nat": "SWE",
       "num": 21
      },
      {
       "n": "Omar Marmoush",
       "pos": "FW",
       "age": 27,
       "nat": "EGY",
       "num": 22
      },
      {
       "n": "Mykhailo Mudryk",
       "pos": "FW",
       "age": 25,
       "nat": "UKR",
       "num": 27
      },
      {
       "n": "Wilson Odobert",
       "pos": "FW",
       "age": 22,
       "nat": "FRA",
       "num": 28
      }
     ]
    }
   ]
  },
  {
   "id": "esp",
   "name": "Spanyol",
   "currency": "EUR",
   "rate": 18200,
   "league": {
    "id": "esp1",
    "name": "La Liga",
    "tier": 1,
    "tiebreak": "h2h",
    "foreignSlot": 3,
    "u21Rule": "Pemain U23 berlisensi tim cadangan (nomor >25) bisa bermain tanpa masuk kuota 25",
    "transferWindows": [
     [
      7,
      1,
      9,
      1
     ],
     [
      1,
      1,
      2,
      2
     ]
    ],
    "squadLimit": 25,
    "promo": 0,
    "releg": 3,
    "continental": {
     "ucl": 4,
     "uel": 1,
     "uecl": 1
    }
   },
   "clubs": [
    {
     "id": "alaves",
     "name": "Alavés",
     "short": "ALA",
     "city": "Vitoria-Gasteiz",
     "stadium": "Campo de Fútbol de Mendizorrotza",
     "cap": 19840,
     "logo": "assets/logos/esp-alaves.png",
     "rep": 78,
     "colors": [
      "#0761AF",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Antonio Sivera",
       "pos": "GK",
       "age": 30,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Adrián Rodríguez",
       "pos": "GK",
       "age": 26,
       "nat": "ARG",
       "num": 13
      },
      {
       "n": "Grégoire Świderski",
       "pos": "GK",
       "age": 21,
       "nat": "CAN",
       "num": 31
      },
      {
       "n": "Nicolás Valentini",
       "pos": "DF",
       "age": 25,
       "nat": "ARG",
       "num": 2
      },
      {
       "n": "Youssef Enríquez",
       "pos": "DF",
       "age": 21,
       "nat": "MAR",
       "num": 3
      },
      {
       "n": "Facundo Garcés",
       "pos": "DF",
       "age": 27,
       "nat": "ARG",
       "num": 5
      },
      {
       "n": "Hugo Novoa",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Nahuel Tenaglia",
       "pos": "DF",
       "age": 30,
       "nat": "ARG",
       "num": 14
      },
      {
       "n": "Ville Koski",
       "pos": "DF",
       "age": 24,
       "nat": "FIN",
       "num": 16
      },
      {
       "n": "Jonny Otto",
       "pos": "DF",
       "age": 32,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Xanet Olaiz",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 27
      },
      {
       "n": "Denis Suárez",
       "pos": "MF",
       "age": 32,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Ander Guevara",
       "pos": "MF",
       "age": 29,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Ángel Pérez",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Antonio Blanco",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Carles Aleñá",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Mikel Rodríguez",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Pablo Ibáñez",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Abde Rebbach",
       "pos": "MF",
       "age": 28,
       "nat": "ALG",
       "num": 21
      },
      {
       "n": "Miguel Rodríguez",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Carlos Protesoni",
       "pos": "MF",
       "age": 28,
       "nat": "URU",
       "num": 23
      },
      {
       "n": "Selu Diallo",
       "pos": "MF",
       "age": 23,
       "nat": "GUI",
       "num": 24
      },
      {
       "n": "Izei Hernández",
       "pos": "MF",
       "age": null,
       "nat": "ESP",
       "num": 29
      },
      {
       "n": "Mariano Díaz",
       "pos": "FW",
       "age": 33,
       "nat": "DOM",
       "num": 9
      },
      {
       "n": "Toni Martínez",
       "pos": "FW",
       "age": 29,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Lucas Boyé",
       "pos": "FW",
       "age": 30,
       "nat": "ARG",
       "num": 15
      },
      {
       "n": "Aitor Mañas",
       "pos": "FW",
       "age": 23,
       "nat": "ESP",
       "num": 20
      }
     ]
    },
    {
     "id": "athletic-bilbao",
     "name": "Athletic Bilbao",
     "short": "ATH",
     "city": "Bilbao",
     "stadium": "Estadio San Mamés",
     "cap": 53289,
     "logo": "assets/logos/esp-athletic-bilbao.png",
     "rep": 86,
     "colors": [
      "#EE2523",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Unai Simón",
       "pos": "GK",
       "age": 29,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Álex Padilla",
       "pos": "GK",
       "age": 23,
       "nat": "MEX",
       "num": 13
      },
      {
       "n": "Dani Vivian",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Aitor Paredes",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Yeray Álvarez",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Jesús Areso",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Aymeric Laporte",
       "pos": "DF",
       "age": 32,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Hugo Rincón",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Yuri Berchiche",
       "pos": "DF",
       "age": 36,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Johaneko Louis-Jean",
       "pos": "DF",
       "age": 22,
       "nat": "FRA",
       "num": 31
      },
      {
       "n": "Unai Egiluz",
       "pos": "DF",
       "age": 24,
       "nat": "ESP",
       "num": null
      },
      {
       "n": "Beñat Prados",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Oihan Sancet",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Iñigo Ruiz de Galarreta",
       "pos": "MF",
       "age": 33,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Mikel Jauregizar",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Alejandro Rego",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Beñat Gerenabarrena",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Peio Canales",
       "pos": "MF",
       "age": 21,
       "nat": "ESP",
       "num": 28
      },
      {
       "n": "Selton Sánchez",
       "pos": "MF",
       "age": 19,
       "nat": "ESP",
       "num": 44
      },
      {
       "n": "Álex Berenguer",
       "pos": "FW",
       "age": 31,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Iñaki Williams",
       "pos": "FW",
       "age": 32,
       "nat": "GHA",
       "num": 9
      },
      {
       "n": "Nico Williams",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Gorka Guruzeta",
       "pos": "FW",
       "age": 30,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Maroan Sannadi",
       "pos": "FW",
       "age": 25,
       "nat": "MAR",
       "num": 21
      },
      {
       "n": "Nico Serrano",
       "pos": "FW",
       "age": 23,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Robert Navarro",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Álvaro Djaló",
       "pos": "FW",
       "age": 27,
       "nat": "GNB",
       "num": 25
      },
      {
       "n": "Christian Imga",
       "pos": "FW",
       "age": 17,
       "nat": "ESP",
       "num": 33
      },
      {
       "n": "Txus Vizcay",
       "pos": "FW",
       "age": 21,
       "nat": "ESP",
       "num": 34
      },
      {
       "n": "Aritz Conde",
       "pos": "FW",
       "age": null,
       "nat": "ESP",
       "num": 35
      }
     ]
    },
    {
     "id": "atletico-madrid",
     "name": "Atlético Madrid",
     "short": "ATM",
     "city": "Madrid",
     "stadium": "Estadio Riyadh Air Metropolitano",
     "cap": 70813,
     "logo": "assets/logos/esp-atletico-madrid.png",
     "rep": 90,
     "colors": [
      "#CB3524",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Juan Musso",
       "pos": "GK",
       "age": 32,
       "nat": "ARG",
       "num": 1
      },
      {
       "n": "Jan Oblak",
       "pos": "GK",
       "age": 33,
       "nat": "SVN",
       "num": 13
      },
      {
       "n": "Salvi Esquivel",
       "pos": "GK",
       "age": 21,
       "nat": "ESP",
       "num": 25
      },
      {
       "n": "Marcos Llorente",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Dávid Hancko",
       "pos": "DF",
       "age": 29,
       "nat": "SVK",
       "num": 17
      },
      {
       "n": "Marc Pubill",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Cristian Romero",
       "pos": "DF",
       "age": 28,
       "nat": "ARG",
       "num": 21
      },
      {
       "n": "Alejandro Grimaldo",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Robin Le Normand",
       "pos": "DF",
       "age": 30,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Dani Martínez",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 30
      },
      {
       "n": "Obed Vargas",
       "pos": "MF",
       "age": 21,
       "nat": "MEX",
       "num": 3
      },
      {
       "n": "Rodrigo Mendoza",
       "pos": "MF",
       "age": 21,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Johnny Cardoso",
       "pos": "MF",
       "age": 25,
       "nat": "USA",
       "num": 5
      },
      {
       "n": "Koke",
       "pos": "MF",
       "age": 34,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Lee Kang-in",
       "pos": "MF",
       "age": 25,
       "nat": "KOR",
       "num": 7
      },
      {
       "n": "Pablo Barrios",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Álex Baena",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Arnau Ortiz",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Giuliano Simeone",
       "pos": "MF",
       "age": 24,
       "nat": "ARG",
       "num": 20
      },
      {
       "n": "Morten Hjulmand",
       "pos": "MF",
       "age": 27,
       "nat": "DEN",
       "num": 23
      },
      {
       "n": "Alexander Sørloth",
       "pos": "FW",
       "age": 31,
       "nat": "NOR",
       "num": 9
      },
      {
       "n": "Ademola Lookman",
       "pos": "FW",
       "age": 29,
       "nat": "NGA",
       "num": 11
      },
      {
       "n": "Jonathan David",
       "pos": "FW",
       "age": 26,
       "nat": "CAN",
       "num": 15
      },
      {
       "n": "Julián Alvarez",
       "pos": "FW",
       "age": 26,
       "nat": "ARG",
       "num": 19
      }
     ]
    },
    {
     "id": "barcelona",
     "name": "Barcelona",
     "short": "BAR",
     "city": "Barcelona",
     "stadium": "Spotify Camp Nou",
     "cap": 62652,
     "logo": "assets/logos/esp-barcelona.png",
     "rep": 93,
     "colors": [
      "#A50044",
      "#004D98"
     ],
     "players": [
      {
       "n": "Joan Garcia",
       "pos": "GK",
       "age": 25,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Wojciech Szczęsny",
       "pos": "GK",
       "age": 36,
       "nat": "POL",
       "num": 13
      },
      {
       "n": "Dominik Livaković",
       "pos": "GK",
       "age": 31,
       "nat": "CRO",
       "num": 25
      },
      {
       "n": "João Cancelo",
       "pos": "DF",
       "age": 32,
       "nat": "POR",
       "num": 2
      },
      {
       "n": "Alejandro Balde",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Pau Cubarsí",
       "pos": "DF",
       "age": 19,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Xavi Espart",
       "pos": "DF",
       "age": 19,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Andreas Christensen",
       "pos": "DF",
       "age": 30,
       "nat": "DEN",
       "num": 15
      },
      {
       "n": "Gerard Martín",
       "pos": "DF",
       "age": 24,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Jules Koundé",
       "pos": "DF",
       "age": 28,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Eric Garcia",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Brian Fariñas",
       "pos": "MF",
       "age": 20,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Gavi",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Fermín López",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Pedri",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Rodri",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Dani Olmo",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Frenkie de Jong",
       "pos": "MF",
       "age": 29,
       "nat": "NED",
       "num": 21
      },
      {
       "n": "Marc Bernal",
       "pos": "MF",
       "age": 19,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Gabriel Jesus",
       "pos": "FW",
       "age": 29,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Lamine Yamal",
       "pos": "FW",
       "age": 19,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Raphinha",
       "pos": "FW",
       "age": 30,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Karim Adeyemi",
       "pos": "FW",
       "age": 24,
       "nat": "GER",
       "num": 14
      },
      {
       "n": "Anthony Gordon",
       "pos": "FW",
       "age": 25,
       "nat": "ENG",
       "num": 17
      },
      {
       "n": "Roony Bardghji",
       "pos": "FW",
       "age": 21,
       "nat": "SWE",
       "num": 19
      },
      {
       "n": "Jesse Bisiwu",
       "pos": "FW",
       "age": 18,
       "nat": "BEL",
       "num": 27
      },
      {
       "n": "Hamza Abdelkarim",
       "pos": "FW",
       "age": 18,
       "nat": "EGY",
       "num": 29
      }
     ]
    },
    {
     "id": "celta-vigo",
     "name": "Celta Vigo",
     "short": "CEL",
     "city": "Vigo",
     "stadium": "Estadio ABANCA Balaídos",
     "cap": 24870,
     "logo": "assets/logos/esp-celta-vigo.png",
     "rep": 81,
     "colors": [
      "#8AC3EE",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Altay Bayındır",
       "pos": "GK",
       "age": 28,
       "nat": "TUR",
       "num": 1
      },
      {
       "n": "Ionuț Radu",
       "pos": "GK",
       "age": 29,
       "nat": "ROU",
       "num": 13
      },
      {
       "n": "Iván Villar",
       "pos": "GK",
       "age": 29,
       "nat": "ESP",
       "num": 25
      },
      {
       "n": "Carl Starfelt",
       "pos": "DF",
       "age": 31,
       "nat": "SWE",
       "num": 2
      },
      {
       "n": "Marcos Alonso",
       "pos": "DF",
       "age": 35,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Abdoulaye Faye",
       "pos": "DF",
       "age": 22,
       "nat": "SEN",
       "num": 4
      },
      {
       "n": "Sergio Carreira",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Álvaro Núñez",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Javi Rueda",
       "pos": "DF",
       "age": 24,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Yoel Lago",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Javi Rodríguez",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Sebastián Cáceres",
       "pos": "DF",
       "age": 27,
       "nat": "URU",
       "num": 21
      },
      {
       "n": "Javi Galán",
       "pos": "DF",
       "age": 32,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Ilaix Moriba",
       "pos": "MF",
       "age": 23,
       "nat": "GUI",
       "num": 6
      },
      {
       "n": "Miguel Román",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Aleix Febas",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Borja Iglesias",
       "pos": "FW",
       "age": 33,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Ferran Jutglà",
       "pos": "FW",
       "age": 27,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Iago Aspas",
       "pos": "FW",
       "age": 39,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Pablo Durán",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Hugo González",
       "pos": "FW",
       "age": 23,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Williot Swedberg",
       "pos": "FW",
       "age": 22,
       "nat": "SWE",
       "num": 19
      },
      {
       "n": "Hugo Álvarez",
       "pos": "FW",
       "age": 23,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Couhaib Driouech",
       "pos": "FW",
       "age": 24,
       "nat": "MAR",
       "num": 24
      },
      {
       "n": "Jones El-Abdellaoui",
       "pos": "FW",
       "age": 20,
       "nat": "MAR",
       "num": 39
      }
     ]
    },
    {
     "id": "deportivo",
     "name": "Deportivo A Coruña",
     "short": "DEP",
     "city": "A Coruña",
     "stadium": "Estadio ABANCA-Riazor",
     "cap": 32660,
     "logo": "assets/logos/esp-deportivo.png",
     "rep": 77,
     "colors": [
      "#0060A9",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Germán Parreño",
       "pos": "GK",
       "age": 33,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Leo Román",
       "pos": "GK",
       "age": 26,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Álvaro Fernández",
       "pos": "GK",
       "age": 28,
       "nat": "ESP",
       "num": 25
      },
      {
       "n": "Adrià Altimira",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 2
      },
      {
       "n": "Arnau Comas",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Lucas Noubi",
       "pos": "DF",
       "age": 21,
       "nat": "BEL",
       "num": 4
      },
      {
       "n": "Dani Barcia",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Giacomo Quagliata",
       "pos": "DF",
       "age": 26,
       "nat": "ITA",
       "num": 12
      },
      {
       "n": "Miguel Loureiro",
       "pos": "DF",
       "age": 30,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Angeliño",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "José María Giménez",
       "pos": "DF",
       "age": 31,
       "nat": "URU",
       "num": 20
      },
      {
       "n": "Bright Ede",
       "pos": "DF",
       "age": 19,
       "nat": "POL",
       "num": 22
      },
      {
       "n": "Ximo Navarro",
       "pos": "DF",
       "age": 36,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Marc Casadó",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Diego Villares",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Riki Rodríguez",
       "pos": "MF",
       "age": 29,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Lorenzo Amatucci",
       "pos": "MF",
       "age": 22,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Jonathan Asp Jensen",
       "pos": "MF",
       "age": 20,
       "nat": "DEN",
       "num": 18
      },
      {
       "n": "Mario Soriano",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 21
      },
      {
       "n": "Pierre-Emerick Aubameyang",
       "pos": "FW",
       "age": 37,
       "nat": "GAB",
       "num": 7
      },
      {
       "n": "Zakaria Eddahchouri",
       "pos": "FW",
       "age": 26,
       "nat": "NED",
       "num": 9
      },
      {
       "n": "Yeremay Hernández",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "David Mella",
       "pos": "FW",
       "age": 21,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Luismi Cruz",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Adama Traoré",
       "pos": "FW",
       "age": 30,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Bil Nsongo",
       "pos": "FW",
       "age": 22,
       "nat": "CMR",
       "num": 32
      }
     ]
    },
    {
     "id": "elche",
     "name": "Elche",
     "short": "ELC",
     "city": "Elche",
     "stadium": "Estadio Martínez Valero",
     "cap": 31388,
     "logo": "assets/logos/esp-elche.png",
     "rep": 77,
     "colors": [
      "#FFFFFF",
      "#007A33"
     ],
     "players": [
      {
       "n": "Matías Dituro",
       "pos": "GK",
       "age": 39,
       "nat": "ARG",
       "num": 1
      },
      {
       "n": "Alejandro Iturbe",
       "pos": "GK",
       "age": 23,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Buba Sangaré",
       "pos": "DF",
       "age": 19,
       "nat": "ESP",
       "num": 2
      },
      {
       "n": "Roy Revivo",
       "pos": "DF",
       "age": 23,
       "nat": "ISR",
       "num": 3
      },
      {
       "n": "Bambo Diaby",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Pedro Bigas",
       "pos": "DF",
       "age": 36,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Kevin Lomónaco",
       "pos": "DF",
       "age": 24,
       "nat": "ARG",
       "num": 15
      },
      {
       "n": "Rubén Sánchez",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Víctor Chust",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Matía Barzić",
       "pos": "DF",
       "age": 22,
       "nat": "CRO",
       "num": 26
      },
      {
       "n": "Federico Redondo",
       "pos": "MF",
       "age": 23,
       "nat": "ARG",
       "num": 5
      },
      {
       "n": "Yago Santiago",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Marc Aguado",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Facundo Buonanotte",
       "pos": "MF",
       "age": 22,
       "nat": "ARG",
       "num": 10
      },
      {
       "n": "Germán Valera",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Gonzalo Villar",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Martim Neto",
       "pos": "MF",
       "age": 23,
       "nat": "POR",
       "num": 16
      },
      {
       "n": "Josan",
       "pos": "MF",
       "age": 37,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Thomas Lemar",
       "pos": "MF",
       "age": 31,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Grady Diangana",
       "pos": "MF",
       "age": 28,
       "nat": "COD",
       "num": 19
      },
      {
       "n": "Ali Houary",
       "pos": "MF",
       "age": 21,
       "nat": "MAR",
       "num": 29
      },
      {
       "n": "Adam Boayar",
       "pos": "MF",
       "age": 21,
       "nat": "MAR",
       "num": 32
      },
      {
       "n": "Javi Morcillo",
       "pos": "MF",
       "age": 20,
       "nat": "ESP",
       "num": 47
      },
      {
       "n": "Ezequiel Ponce",
       "pos": "FW",
       "age": 29,
       "nat": "ARG",
       "num": 9
      },
      {
       "n": "Fer Niño",
       "pos": "FW",
       "age": 26,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Tete Morente",
       "pos": "FW",
       "age": 30,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Lucas Cepeda",
       "pos": "FW",
       "age": 24,
       "nat": "CHI",
       "num": 21
      },
      {
       "n": "Abiel Osorio",
       "pos": "FW",
       "age": 24,
       "nat": "ARG",
       "num": 24
      }
     ]
    },
    {
     "id": "espanyol",
     "name": "Espanyol",
     "short": "ESP",
     "city": "Cornellà de Llobregat",
     "stadium": "Estadi Cornellà-El Prat",
     "cap": 37776,
     "logo": "assets/logos/esp-espanyol.png",
     "rep": 79,
     "colors": [
      "#007FC8",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Ángel Fortuño",
       "pos": "GK",
       "age": 25,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Marko Dmitrović",
       "pos": "GK",
       "age": 34,
       "nat": "SRB",
       "num": 13
      },
      {
       "n": "Andoni Gorosabel",
       "pos": "DF",
       "age": 30,
       "nat": "ESP",
       "num": 2
      },
      {
       "n": "Quilindschy Hartman",
       "pos": "DF",
       "age": 25,
       "nat": "NED",
       "num": 3
      },
      {
       "n": "Clemens Riedel",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Leandro Cabrera",
       "pos": "DF",
       "age": 35,
       "nat": "URU",
       "num": 6
      },
      {
       "n": "Unai Nuñez",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Vanja Drkušić",
       "pos": "DF",
       "age": 27,
       "nat": "SVN",
       "num": 16
      },
      {
       "n": "Roger Hinojo",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 21
      },
      {
       "n": "Omar El Hilali",
       "pos": "DF",
       "age": 23,
       "nat": "MAR",
       "num": 23
      },
      {
       "n": "Urko González de Zárate",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Edu Expósito",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Pol Lozano",
       "pos": "MF",
       "age": 27,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Gabriel Moscardo",
       "pos": "MF",
       "age": 21,
       "nat": "BRA",
       "num": 20
      },
      {
       "n": "Álex Calatrava",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Rafel Bauzà",
       "pos": "MF",
       "age": 21,
       "nat": "ESP",
       "num": 26
      },
      {
       "n": "Javi Puado",
       "pos": "FW",
       "age": 28,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Roberto Fernández",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Pere Milla",
       "pos": "FW",
       "age": 34,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Bryan Zaragoza",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Jofre Carreras",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Marcos Fernández",
       "pos": "FW",
       "age": 23,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Kike García",
       "pos": "FW",
       "age": 37,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Tyrhys Dolan",
       "pos": "FW",
       "age": 24,
       "nat": "ENG",
       "num": 24
      },
      {
       "n": "Javi Hernández",
       "pos": "FW",
       "age": 22,
       "nat": "ESP",
       "num": 28
      }
     ]
    },
    {
     "id": "getafe",
     "name": "Getafe",
     "short": "GET",
     "city": "Getafe",
     "stadium": "Estadio Coliseum",
     "cap": 16500,
     "logo": "assets/logos/esp-getafe.png",
     "rep": 79,
     "colors": [
      "#005999",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Jiří Letáček",
       "pos": "GK",
       "age": 27,
       "nat": "CZE",
       "num": 1
      },
      {
       "n": "David Soria",
       "pos": "GK",
       "age": 33,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Dakonam Djené",
       "pos": "DF",
       "age": 34,
       "nat": "TOG",
       "num": 2
      },
      {
       "n": "Davinchi",
       "pos": "DF",
       "age": 19,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Saba Sazonov",
       "pos": "DF",
       "age": 24,
       "nat": "GEO",
       "num": 4
      },
      {
       "n": "Abdel Abqar",
       "pos": "DF",
       "age": 27,
       "nat": "MAR",
       "num": 5
      },
      {
       "n": "Dani Carvajal",
       "pos": "DF",
       "age": 34,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Sebastián Boselli",
       "pos": "DF",
       "age": 23,
       "nat": "URU",
       "num": 15
      },
      {
       "n": "Kiko Femenía",
       "pos": "DF",
       "age": 35,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Andrés García",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 21
      },
      {
       "n": "Johan Mojica",
       "pos": "DF",
       "age": 34,
       "nat": "COL",
       "num": 22
      },
      {
       "n": "Zaid Romero",
       "pos": "DF",
       "age": 27,
       "nat": "ARG",
       "num": 24
      },
      {
       "n": "Jean Ives Valou",
       "pos": "DF",
       "age": 21,
       "nat": "CIV",
       "num": 26
      },
      {
       "n": "Mario Martín",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Nemanja Gudelj",
       "pos": "MF",
       "age": 35,
       "nat": "SRB",
       "num": 8
      },
      {
       "n": "Ramon Terrats",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Francho Serrano",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Christantus Uche",
       "pos": "MF",
       "age": 23,
       "nat": "NGA",
       "num": 18
      },
      {
       "n": "Orel Mangala",
       "pos": "MF",
       "age": 28,
       "nat": "BEL",
       "num": 23
      },
      {
       "n": "Juanmi",
       "pos": "FW",
       "age": 33,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Borja Mayoral",
       "pos": "FW",
       "age": 29,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Martín Satriano",
       "pos": "FW",
       "age": 25,
       "nat": "URU",
       "num": 10
      },
      {
       "n": "Enes Ünal",
       "pos": "FW",
       "age": 29,
       "nat": "TUR",
       "num": 19
      },
      {
       "n": "Iván Azón",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 20
      }
     ]
    },
    {
     "id": "levante",
     "name": "Levante",
     "short": "LEV",
     "city": "Valencia",
     "stadium": "Estadi Ciutat de València",
     "cap": 26354,
     "logo": "assets/logos/esp-levante.png",
     "rep": 78,
     "colors": [
      "#B4053C",
      "#00427A"
     ],
     "players": [
      {
       "n": "Pablo Campos",
       "pos": "GK",
       "age": 24,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Mathew Ryan",
       "pos": "GK",
       "age": 34,
       "nat": "AUS",
       "num": 13
      },
      {
       "n": "Álex Primo",
       "pos": "GK",
       "age": 22,
       "nat": "ESP",
       "num": 32
      },
      {
       "n": "Aïssa Mandi",
       "pos": "DF",
       "age": 35,
       "nat": "ALG",
       "num": 2
      },
      {
       "n": "Ifeanyi Ndukwe",
       "pos": "DF",
       "age": 18,
       "nat": "AUT",
       "num": 3
      },
      {
       "n": "Adrián Dela",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Jorge Cabello",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Víctor García",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Jeremy Toljan",
       "pos": "DF",
       "age": 32,
       "nat": "GER",
       "num": 22
      },
      {
       "n": "Manu Sánchez",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Nacho Pérez",
       "pos": "DF",
       "age": 18,
       "nat": "ESP",
       "num": 29
      },
      {
       "n": "Marc Santos",
       "pos": "DF",
       "age": 16,
       "nat": "ESP",
       "num": 33
      },
      {
       "n": "Hugo Sotelo",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Dani Requena",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Jon Ander Olasagasti",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Axel Tape",
       "pos": "MF",
       "age": 19,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Enzo Bardeli",
       "pos": "MF",
       "age": 25,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Oriol Rey",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Thiago Fernández",
       "pos": "MF",
       "age": 22,
       "nat": "ARG",
       "num": 24
      },
      {
       "n": "Paco Cortés",
       "pos": "MF",
       "age": 19,
       "nat": "ESP",
       "num": 27
      },
      {
       "n": "Roger Brugué",
       "pos": "FW",
       "age": 30,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Iván Romero",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Petar Ratkov",
       "pos": "FW",
       "age": 23,
       "nat": "SRB",
       "num": 10
      },
      {
       "n": "Yanis Musuayi",
       "pos": "FW",
       "age": 19,
       "nat": "BEL",
       "num": 11
      },
      {
       "n": "Karl Etta Eyong",
       "pos": "FW",
       "age": 23,
       "nat": "CMR",
       "num": 21
      }
     ]
    },
    {
     "id": "malaga",
     "name": "Málaga",
     "short": "MAL",
     "city": "Málaga",
     "stadium": "Estadio La Rosaleda",
     "cap": 30044,
     "logo": "assets/logos/esp-malaga.png",
     "rep": 77,
     "colors": [
      "#009FE3",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Alfonso Herrero",
       "pos": "GK",
       "age": 32,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Carlos López",
       "pos": "GK",
       "age": 22,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Carlos Puga",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Einar Galilea",
       "pos": "DF",
       "age": 32,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Álex Pastor",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "José Salinas",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Ángel Recio",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Diego Murillo",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Fernando Calero",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Juan Berrocal",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 25
      },
      {
       "n": "Rafita",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 31
      },
      {
       "n": "Adam Aznou",
       "pos": "DF",
       "age": 20,
       "nat": "MAR",
       "num": 39
      },
      {
       "n": "Sergio Akieme",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": null
      },
      {
       "n": "Jens Cajuste",
       "pos": "MF",
       "age": 27,
       "nat": "SWE",
       "num": 2
      },
      {
       "n": "Ramón",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Haitam",
       "pos": "MF",
       "age": 24,
       "nat": "MAR",
       "num": 7
      },
      {
       "n": "Carlos Dotor",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "David Larrubia",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Joaquín Muñoz",
       "pos": "MF",
       "age": 27,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Rafa",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Pablo Martínez",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Juan Cruz",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Dani Lorenzo",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Izan Merino",
       "pos": "MF",
       "age": 20,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Julen Lobete",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Aarón Ochoa",
       "pos": "MF",
       "age": 19,
       "nat": "IRL",
       "num": 35
      },
      {
       "n": "Chupete",
       "pos": "FW",
       "age": 22,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Eneko Jauregi",
       "pos": "FW",
       "age": 30,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Adrián Niño",
       "pos": "FW",
       "age": 22,
       "nat": "ESP",
       "num": 21
      }
     ]
    },
    {
     "id": "osasuna",
     "name": "Osasuna",
     "short": "OSA",
     "city": "Pamplona",
     "stadium": "Estadio El Sadar",
     "cap": 23576,
     "logo": "assets/logos/esp-osasuna.png",
     "rep": 80,
     "colors": [
      "#D00027",
      "#0A1E46"
     ],
     "players": [
      {
       "n": "Sergio Herrera",
       "pos": "GK",
       "age": 33,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Aitor Fernández",
       "pos": "GK",
       "age": 35,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Jorge Herrando",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Diego Rico",
       "pos": "DF",
       "age": 33,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Valentin Rosier",
       "pos": "DF",
       "age": 30,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Enzo Boyomo",
       "pos": "DF",
       "age": 25,
       "nat": "CMR",
       "num": 22
      },
      {
       "n": "Abel Bretones",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Alejandro Catena",
       "pos": "DF",
       "age": 32,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Iñigo Arguibide",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 27
      },
      {
       "n": "Rockson Yeboah",
       "pos": "DF",
       "age": 22,
       "nat": "GHA",
       "num": 48
      },
      {
       "n": "Lucas Torró",
       "pos": "MF",
       "age": 32,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Jon Moncayola",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Iker Muñoz",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Aimar Oroz",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Rubén García",
       "pos": "MF",
       "age": 33,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Moi Gómez",
       "pos": "MF",
       "age": 32,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Jonathan Dubasin",
       "pos": "MF",
       "age": 26,
       "nat": "BEL",
       "num": 21
      },
      {
       "n": "Mauro Echegoyen",
       "pos": "MF",
       "age": 21,
       "nat": "ESP",
       "num": 26
      },
      {
       "n": "Asier Osambela",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 29
      },
      {
       "n": "Raúl García",
       "pos": "FW",
       "age": 26,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Kike Barja",
       "pos": "FW",
       "age": 29,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Ante Budimir",
       "pos": "FW",
       "age": 35,
       "nat": "CRO",
       "num": 17
      },
      {
       "n": "Raúl Moro",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Romain Del Castillo",
       "pos": "FW",
       "age": 30,
       "nat": "FRA",
       "num": 20
      }
     ]
    },
    {
     "id": "racing-santander",
     "name": "Racing Santander",
     "short": "RAC",
     "city": "Santander",
     "stadium": "Campos de Sport de El Sardinero",
     "cap": 22308,
     "logo": "assets/logos/esp-racing-santander.png",
     "rep": 76,
     "colors": [
      "#00A651",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Simon Eriksson",
       "pos": "GK",
       "age": 20,
       "nat": "SWE",
       "num": 1
      },
      {
       "n": "Julen Agirrezabala",
       "pos": "GK",
       "age": 26,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Álvaro Mantilla",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 2
      },
      {
       "n": "Aarón Martín",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Manu Hernando",
       "pos": "DF",
       "age": 28,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Pablo Ramón",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Facundo González",
       "pos": "DF",
       "age": 23,
       "nat": "URU",
       "num": 16
      },
      {
       "n": "Jorge Salinas",
       "pos": "DF",
       "age": 19,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Pedro Felipe",
       "pos": "DF",
       "age": 22,
       "nat": "BRA",
       "num": 22
      },
      {
       "n": "Jeanuël Belocian",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Íñigo Sainz-Maza",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "André Almeida",
       "pos": "MF",
       "age": 26,
       "nat": "POR",
       "num": 8
      },
      {
       "n": "Iñigo Vicente",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Maguette Gueye",
       "pos": "MF",
       "age": 23,
       "nat": "SEN",
       "num": 14
      },
      {
       "n": "Matteo Prati",
       "pos": "MF",
       "age": 22,
       "nat": "ITA",
       "num": 18
      },
      {
       "n": "Sergio Canales",
       "pos": "MF",
       "age": 35,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Iván Martín",
       "pos": "MF",
       "age": 27,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Giorgi Guliashvili",
       "pos": "FW",
       "age": 25,
       "nat": "GEO",
       "num": 7
      },
      {
       "n": "Juan Carlos Arana",
       "pos": "FW",
       "age": 26,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Andrés Martín",
       "pos": "FW",
       "age": 27,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Asier Villalibre",
       "pos": "FW",
       "age": 29,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Pablo García",
       "pos": "FW",
       "age": 20,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Iker Luque",
       "pos": "FW",
       "age": 21,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Yassir Zabiri",
       "pos": "FW",
       "age": 21,
       "nat": "MAR",
       "num": 21
      }
     ]
    },
    {
     "id": "rayo-vallecano",
     "name": "Rayo Vallecano",
     "short": "RAY",
     "city": "Madrid",
     "stadium": "Estadio Ontime Butarque",
     "cap": 14500,
     "logo": "assets/logos/esp-rayo-vallecano.png",
     "rep": 80,
     "colors": [
      "#FFFFFF",
      "#E53027"
     ],
     "players": [
      {
       "n": "Dani Cárdenas",
       "pos": "GK",
       "age": 29,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Augusto Batalla",
       "pos": "GK",
       "age": 30,
       "nat": "ARG",
       "num": 13
      },
      {
       "n": "Emil Audero",
       "pos": "GK",
       "age": 29,
       "nat": "IDN",
       "num": 25
      },
      {
       "n": "Andrei Rațiu",
       "pos": "DF",
       "age": 28,
       "nat": "ROU",
       "num": 2
      },
      {
       "n": "Marash Kumbulla",
       "pos": "DF",
       "age": 26,
       "nat": "ALB",
       "num": 3
      },
      {
       "n": "Luiz Felipe",
       "pos": "DF",
       "age": 29,
       "nat": "ITA",
       "num": 5
      },
      {
       "n": "Mujaid Sadick",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Adrià Pedrosa",
       "pos": "DF",
       "age": 28,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Iván Balliu",
       "pos": "DF",
       "age": 34,
       "nat": "ALB",
       "num": 20
      },
      {
       "n": "Pelayo Fernández",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Florian Lejeune",
       "pos": "DF",
       "age": 35,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Jozhua Vertrouwd",
       "pos": "DF",
       "age": 22,
       "nat": "NED",
       "num": 33
      },
      {
       "n": "Pedro Díaz",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Pathé Ciss",
       "pos": "MF",
       "age": 32,
       "nat": "SEN",
       "num": 6
      },
      {
       "n": "Unai López",
       "pos": "MF",
       "age": 31,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Giorgi Tsitaishvili",
       "pos": "MF",
       "age": 26,
       "nat": "GEO",
       "num": 14
      },
      {
       "n": "Álvaro García",
       "pos": "MF",
       "age": 34,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Óscar Valentín",
       "pos": "MF",
       "age": 32,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Gnangoro Bouare",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 36
      },
      {
       "n": "Rayane Belaid",
       "pos": "MF",
       "age": 21,
       "nat": "ESP",
       "num": 37
      },
      {
       "n": "Isi Palazón",
       "pos": "FW",
       "age": 31,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Alemão",
       "pos": "FW",
       "age": 28,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Sergio Camello",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Randy Nteka",
       "pos": "FW",
       "age": 29,
       "nat": "ANG",
       "num": 11
      },
      {
       "n": "Jorge de Frutos",
       "pos": "FW",
       "age": 29,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Fran Pérez",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 21
      }
     ]
    },
    {
     "id": "real-betis",
     "name": "Real Betis",
     "short": "BET",
     "city": "Seville",
     "stadium": "Estadio La Cartuja de Sevilla",
     "cap": 70000,
     "logo": "assets/logos/esp-real-betis.png",
     "rep": 84,
     "colors": [
      "#00954C",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Álvaro Valles",
       "pos": "GK",
       "age": 29,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Diego Conde",
       "pos": "GK",
       "age": 28,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Héctor Bellerín",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 2
      },
      {
       "n": "Diego Llorente",
       "pos": "DF",
       "age": 33,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Natan",
       "pos": "DF",
       "age": 25,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Marc Bartra",
       "pos": "DF",
       "age": 35,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Fran García",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Ángel Ortiz",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Valentín Gómez",
       "pos": "DF",
       "age": 23,
       "nat": "ARG",
       "num": 16
      },
      {
       "n": "Junior Firpo",
       "pos": "DF",
       "age": 30,
       "nat": "DOM",
       "num": 23
      },
      {
       "n": "Facundo Bernal",
       "pos": "MF",
       "age": 23,
       "nat": "URU",
       "num": 6
      },
      {
       "n": "Pablo Fornals",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Álvaro Fidalgo",
       "pos": "MF",
       "age": 29,
       "nat": "MEX",
       "num": 15
      },
      {
       "n": "Rodrigo Riquelme",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Nelson Deossa",
       "pos": "MF",
       "age": 26,
       "nat": "COL",
       "num": 18
      },
      {
       "n": "Giovanni Lo Celso",
       "pos": "MF",
       "age": 30,
       "nat": "ARG",
       "num": 20
      },
      {
       "n": "Marc Roca",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 21
      },
      {
       "n": "Isco",
       "pos": "MF",
       "age": 34,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Dani Ceballos",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 25
      },
      {
       "n": "Antony",
       "pos": "FW",
       "age": 26,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Cucho Hernández",
       "pos": "FW",
       "age": 27,
       "nat": "COL",
       "num": 9
      },
      {
       "n": "Abde Ezzalzouli",
       "pos": "FW",
       "age": 25,
       "nat": "MAR",
       "num": 10
      },
      {
       "n": "Iker Losada",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Troy Parrott",
       "pos": "FW",
       "age": 24,
       "nat": "IRL",
       "num": 19
      },
      {
       "n": "Aitor Ruibal",
       "pos": "FW",
       "age": 30,
       "nat": "ESP",
       "num": 24
      }
     ]
    },
    {
     "id": "real-madrid",
     "name": "Real Madrid",
     "short": "RMA",
     "city": "Madrid",
     "stadium": "Santiago Bernabéu",
     "cap": 83186,
     "logo": "assets/logos/esp-real-madrid.png",
     "rep": 95,
     "colors": [
      "#FFFFFF",
      "#FEBE10"
     ],
     "players": [
      {
       "n": "Thibaut Courtois",
       "pos": "GK",
       "age": 34,
       "nat": "BEL",
       "num": 1
      },
      {
       "n": "Andriy Lunin",
       "pos": "GK",
       "age": 27,
       "nat": "UKR",
       "num": 13
      },
      {
       "n": "Raúl Asencio",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 2
      },
      {
       "n": "Éder Militão",
       "pos": "DF",
       "age": 28,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Dean Huijsen",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Trent Alexander-Arnold",
       "pos": "DF",
       "age": 28,
       "nat": "ENG",
       "num": 12
      },
      {
       "n": "Ibrahima Konaté",
       "pos": "DF",
       "age": 27,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Marc Cucurella",
       "pos": "DF",
       "age": 28,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Álvaro Carreras",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Antonio Rüdiger",
       "pos": "DF",
       "age": 33,
       "nat": "GER",
       "num": 22
      },
      {
       "n": "Ferland Mendy",
       "pos": "DF",
       "age": 31,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Denzel Dumfries",
       "pos": "DF",
       "age": 30,
       "nat": "NED",
       "num": 24
      },
      {
       "n": "Jude Bellingham",
       "pos": "MF",
       "age": 23,
       "nat": "ENG",
       "num": 5
      },
      {
       "n": "Eduardo Camavinga",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Federico Valverde",
       "pos": "MF",
       "age": 28,
       "nat": "URU",
       "num": 8
      },
      {
       "n": "Aurélien Tchouaméni",
       "pos": "MF",
       "age": 26,
       "nat": "FRA",
       "num": 14
      },
      {
       "n": "Arda Güler",
       "pos": "MF",
       "age": 21,
       "nat": "TUR",
       "num": 15
      },
      {
       "n": "Bernardo Silva",
       "pos": "MF",
       "age": 32,
       "nat": "POR",
       "num": 20
      },
      {
       "n": "Thiago Pitarch",
       "pos": "MF",
       "age": 19,
       "nat": "ESP",
       "num": 27
      },
      {
       "n": "Vinícius Júnior",
       "pos": "FW",
       "age": 26,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Endrick",
       "pos": "FW",
       "age": 20,
       "nat": "BRA",
       "num": 9
      },
      {
       "n": "Kylian Mbappé",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Rodrygo",
       "pos": "FW",
       "age": 25,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Carlos Espí",
       "pos": "FW",
       "age": 21,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Brahim Díaz",
       "pos": "FW",
       "age": 27,
       "nat": "MAR",
       "num": 21
      },
      {
       "n": "Yan Diomande",
       "pos": "FW",
       "age": 20,
       "nat": "CIV",
       "num": 25
      }
     ]
    },
    {
     "id": "real-sociedad",
     "name": "Real Sociedad",
     "short": "RSO",
     "city": "San Sebastián",
     "stadium": "Reale Arena",
     "cap": 39313,
     "logo": "assets/logos/esp-real-sociedad.png",
     "rep": 84,
     "colors": [
      "#0067B1",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Álex Remiro",
       "pos": "GK",
       "age": 31,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Unai Marrero",
       "pos": "GK",
       "age": 25,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Jon Aramburu",
       "pos": "DF",
       "age": 24,
       "nat": "VEN",
       "num": 2
      },
      {
       "n": "Aihen Muñoz",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Igor Zubeldia",
       "pos": "DF",
       "age": 29,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Jon Martín",
       "pos": "DF",
       "age": 20,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Jon Pacheco",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Mamadou Sarr",
       "pos": "DF",
       "age": 21,
       "nat": "SEN",
       "num": 19
      },
      {
       "n": "Álvaro Odriozola",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Héctor Fort",
       "pos": "DF",
       "age": 20,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Jon Gorrotxategi",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Beñat Turrientes",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Takefusa Kubo",
       "pos": "MF",
       "age": 25,
       "nat": "JPN",
       "num": 14
      },
      {
       "n": "Pablo Marín",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 15
      },
      {
       "n": "Sergio Gómez",
       "pos": "MF",
       "age": 26,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Carlos Soler",
       "pos": "MF",
       "age": 29,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Yangel Herrera",
       "pos": "MF",
       "age": 28,
       "nat": "VEN",
       "num": 21
      },
      {
       "n": "Arsen Zakharyan",
       "pos": "MF",
       "age": 23,
       "nat": "RUS",
       "num": 23
      },
      {
       "n": "Luka Sučić",
       "pos": "MF",
       "age": 24,
       "nat": "CRO",
       "num": 24
      },
      {
       "n": "Ander Barrenetxea",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Orri Óskarsson",
       "pos": "FW",
       "age": 22,
       "nat": "ISL",
       "num": 9
      },
      {
       "n": "Mikel Oyarzabal",
       "pos": "FW",
       "age": 29,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Gonçalo Guedes",
       "pos": "FW",
       "age": 30,
       "nat": "POR",
       "num": 11
      },
      {
       "n": "Job Ochieng",
       "pos": "FW",
       "age": 23,
       "nat": "KEN",
       "num": 12
      }
     ]
    },
    {
     "id": "sevilla",
     "name": "Sevilla",
     "short": "SEV",
     "city": "Seville",
     "stadium": "Estadio Ramón Sánchez-Pizjuán",
     "cap": 43883,
     "logo": "assets/logos/esp-sevilla.png",
     "rep": 82,
     "colors": [
      "#FFFFFF",
      "#F43333"
     ],
     "players": [
      {
       "n": "Odysseas Vlachodimos",
       "pos": "GK",
       "age": 32,
       "nat": "GRE",
       "num": 1
      },
      {
       "n": "Fran González",
       "pos": "GK",
       "age": 21,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Rafa Romero",
       "pos": "GK",
       "age": null,
       "nat": "ESP",
       "num": 33
      },
      {
       "n": "Juan Iglesias",
       "pos": "DF",
       "age": 28,
       "nat": "ESP",
       "num": 2
      },
      {
       "n": "Julio Díaz",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Kike Salas",
       "pos": "DF",
       "age": 24,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Andrés Castrín",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Arouna Sangante",
       "pos": "DF",
       "age": 24,
       "nat": "SEN",
       "num": 12
      },
      {
       "n": "Fábio Cardoso",
       "pos": "DF",
       "age": 32,
       "nat": "POR",
       "num": 15
      },
      {
       "n": "Gabriel Suazo",
       "pos": "DF",
       "age": 29,
       "nat": "CHI",
       "num": 17
      },
      {
       "n": "José Ángel Carmona",
       "pos": "DF",
       "age": 24,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Marcão",
       "pos": "DF",
       "age": 30,
       "nat": "BRA",
       "num": 23
      },
      {
       "n": "Lucien Agoumé",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Giorgi Kochorashvili",
       "pos": "MF",
       "age": 27,
       "nat": "GEO",
       "num": 8
      },
      {
       "n": "Peque Fernández",
       "pos": "MF",
       "age": 24,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Manu Bueno",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Jon Guridi",
       "pos": "MF",
       "age": 31,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Youssouf Fofana",
       "pos": "MF",
       "age": 27,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Alfon González",
       "pos": "FW",
       "age": 27,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Robbie Ure",
       "pos": "FW",
       "age": 22,
       "nat": "SCO",
       "num": 9
      },
      {
       "n": "Rubén Vargas",
       "pos": "FW",
       "age": 28,
       "nat": "SUI",
       "num": 11
      },
      {
       "n": "Isaac Romero",
       "pos": "FW",
       "age": 26,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Lucas Stassin",
       "pos": "FW",
       "age": 22,
       "nat": "BEL",
       "num": 19
      },
      {
       "n": "Félix Correia",
       "pos": "FW",
       "age": 25,
       "nat": "POR",
       "num": 20
      },
      {
       "n": "Chidera Ejuke",
       "pos": "FW",
       "age": 28,
       "nat": "NGA",
       "num": 21
      },
      {
       "n": "Miguel Sierra",
       "pos": "FW",
       "age": 22,
       "nat": "ESP",
       "num": 30
      }
     ]
    },
    {
     "id": "valencia",
     "name": "Valencia",
     "short": "VAL",
     "city": "Valencia",
     "stadium": "Camp de Mestalla",
     "cap": 49430,
     "logo": "assets/logos/esp-valencia.png",
     "rep": 81,
     "colors": [
      "#FFFFFF",
      "#000000"
     ],
     "players": [
      {
       "n": "Stole Dimitrievski",
       "pos": "GK",
       "age": 33,
       "nat": "MKD",
       "num": 1
      },
      {
       "n": "Cristian Rivero",
       "pos": "GK",
       "age": 28,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Kayne van Oevelen",
       "pos": "GK",
       "age": 23,
       "nat": "NED",
       "num": 25
      },
      {
       "n": "José Copete",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Mouctar Diakhaby",
       "pos": "DF",
       "age": 30,
       "nat": "GUI",
       "num": 4
      },
      {
       "n": "César Tárrega",
       "pos": "DF",
       "age": 24,
       "nat": "ESP",
       "num": 5
      },
      {
       "n": "Justin de Haas",
       "pos": "DF",
       "age": 26,
       "nat": "NED",
       "num": 12
      },
      {
       "n": "José Gayà",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Dimitri Foulquier",
       "pos": "DF",
       "age": 33,
       "nat": "GLP",
       "num": 20
      },
      {
       "n": "Jesús Vázquez",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 21
      },
      {
       "n": "Arnau Martínez",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Pablo Maffeo",
       "pos": "DF",
       "age": 29,
       "nat": "ARG",
       "num": 24
      },
      {
       "n": "Guido Rodríguez",
       "pos": "MF",
       "age": 32,
       "nat": "ARG",
       "num": 2
      },
      {
       "n": "Javi Guerra",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Aliou Dieng",
       "pos": "MF",
       "age": 29,
       "nat": "MLI",
       "num": 15
      },
      {
       "n": "Pepelu",
       "pos": "MF",
       "age": 28,
       "nat": "ESP",
       "num": 18
      },
      {
       "n": "Filip Ugrinić",
       "pos": "MF",
       "age": 27,
       "nat": "SUI",
       "num": 23
      },
      {
       "n": "Ryūnosuke Satō",
       "pos": "MF",
       "age": 20,
       "nat": "JPN",
       "num": 39
      },
      {
       "n": "Umar Sadiq",
       "pos": "FW",
       "age": 29,
       "nat": "NGA",
       "num": 6
      },
      {
       "n": "Arnaut Danjuma",
       "pos": "FW",
       "age": 29,
       "nat": "NED",
       "num": 7
      },
      {
       "n": "Hugo Duro",
       "pos": "FW",
       "age": 27,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Harvey Elliott",
       "pos": "FW",
       "age": 23,
       "nat": "ENG",
       "num": 10
      },
      {
       "n": "Luis Rioja",
       "pos": "FW",
       "age": 33,
       "nat": "ESP",
       "num": 11
      },
      {
       "n": "Diego López",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Dani Raba",
       "pos": "FW",
       "age": 31,
       "nat": "ESP",
       "num": 19
      },
      {
       "n": "Sergi Canós",
       "pos": "FW",
       "age": 29,
       "nat": "ESP",
       "num": null
      }
     ]
    },
    {
     "id": "villarreal",
     "name": "Villarreal",
     "short": "VIL",
     "city": "Villarreal",
     "stadium": "Estadio de la Cerámica",
     "cap": 23008,
     "logo": "assets/logos/esp-villarreal.png",
     "rep": 85,
     "colors": [
      "#FFE667",
      "#005187"
     ],
     "players": [
      {
       "n": "Luiz Júnior",
       "pos": "GK",
       "age": 25,
       "nat": "BRA",
       "num": 1
      },
      {
       "n": "Rubén Gómez",
       "pos": "GK",
       "age": 24,
       "nat": "ESP",
       "num": 13
      },
      {
       "n": "Péter Gulácsi",
       "pos": "GK",
       "age": 36,
       "nat": "HUN",
       "num": 25
      },
      {
       "n": "Logan Costa",
       "pos": "DF",
       "age": 25,
       "nat": "CPV",
       "num": 2
      },
      {
       "n": "Alex Freeman",
       "pos": "DF",
       "age": 22,
       "nat": "USA",
       "num": 3
      },
      {
       "n": "Pau Navarro",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Juan Foyth",
       "pos": "DF",
       "age": 28,
       "nat": "ARG",
       "num": 8
      },
      {
       "n": "Renato Veiga",
       "pos": "DF",
       "age": 23,
       "nat": "POR",
       "num": 12
      },
      {
       "n": "Santiago Mouriño",
       "pos": "DF",
       "age": 24,
       "nat": "URU",
       "num": 15
      },
      {
       "n": "Carlos Romero",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Sergi Cardona",
       "pos": "DF",
       "age": 27,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Alassane Diatta",
       "pos": "MF",
       "age": 21,
       "nat": "SEN",
       "num": 5
      },
      {
       "n": "Alberto Moleiro",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Santi Comesaña",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 14
      },
      {
       "n": "Carlos Maciá",
       "pos": "MF",
       "age": 18,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Tajon Buchanan",
       "pos": "MF",
       "age": 27,
       "nat": "CAN",
       "num": 17
      },
      {
       "n": "Pape Gueye",
       "pos": "MF",
       "age": 27,
       "nat": "SEN",
       "num": 18
      },
      {
       "n": "Nathan Saliba",
       "pos": "MF",
       "age": 22,
       "nat": "CAN",
       "num": 24
      },
      {
       "n": "Gerard Moreno",
       "pos": "FW",
       "age": 34,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "Georges Mikautadze",
       "pos": "FW",
       "age": 26,
       "nat": "GEO",
       "num": 9
      },
      {
       "n": "Ilias Akhomach",
       "pos": "FW",
       "age": 22,
       "nat": "MAR",
       "num": 11
      },
      {
       "n": "Nicolas Pépé",
       "pos": "FW",
       "age": 31,
       "nat": "CIV",
       "num": 19
      },
      {
       "n": "Tani Oluwaseyi",
       "pos": "FW",
       "age": 26,
       "nat": "CAN",
       "num": 21
      },
      {
       "n": "Ayoze Pérez",
       "pos": "FW",
       "age": 33,
       "nat": "ESP",
       "num": 22
      }
     ]
    }
   ]
  },
  {
   "id": "ita",
   "name": "Italia",
   "currency": "EUR",
   "rate": 18200,
   "league": {
    "id": "ita1",
    "name": "Serie A",
    "tier": 1,
    "tiebreak": "h2h",
    "foreignSlot": 2,
    "u21Rule": "Pemain U22 bebas di luar daftar 25; min. 8 homegrown (4 binaan klub + 4 asosiasi)",
    "transferWindows": [
     [
      7,
      1,
      9,
      1
     ],
     [
      1,
      2,
      2,
      3
     ]
    ],
    "squadLimit": 25,
    "promo": 0,
    "releg": 3,
    "continental": {
     "ucl": 4,
     "uel": 1,
     "uecl": 1
    }
   },
   "clubs": [
    {
     "id": "atalanta",
     "name": "Atalanta",
     "short": "ATA",
     "city": "Bergamo",
     "stadium": "New Balance Arena",
     "cap": 23439,
     "logo": "assets/logos/ita-atalanta.png",
     "rep": 86,
     "colors": [
      "#1E71B8",
      "#000000"
     ],
     "players": [
      {
       "n": "Thomas Pompei",
       "pos": "GK",
       "age": null,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Marco Carnesecchi",
       "pos": "GK",
       "age": 26,
       "nat": "ITA",
       "num": 29
      },
      {
       "n": "Marco Sportiello",
       "pos": "GK",
       "age": 34,
       "nat": "ITA",
       "num": 57
      },
      {
       "n": "Odilon Kossounou",
       "pos": "DF",
       "age": 25,
       "nat": "CIV",
       "num": 3
      },
      {
       "n": "Isak Hien",
       "pos": "DF",
       "age": 27,
       "nat": "SWE",
       "num": 4
      },
      {
       "n": "Raoul Bellanova",
       "pos": "DF",
       "age": 26,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Sead Kolašinac",
       "pos": "DF",
       "age": 33,
       "nat": "BIH",
       "num": 23
      },
      {
       "n": "Thomas Kristensen",
       "pos": "DF",
       "age": 24,
       "nat": "DEN",
       "num": 31
      },
      {
       "n": "Relja Obrić",
       "pos": "DF",
       "age": 20,
       "nat": "SLO",
       "num": 40
      },
      {
       "n": "Giorgio Scalvini",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 42
      },
      {
       "n": "Lorenzo Bernasconi",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 47
      },
      {
       "n": "Davide Zappacosta",
       "pos": "DF",
       "age": 34,
       "nat": "ITA",
       "num": 77
      },
      {
       "n": "Mario Pašalić",
       "pos": "MF",
       "age": 31,
       "nat": "CRO",
       "num": 8
      },
      {
       "n": "Lazar Samardžić",
       "pos": "MF",
       "age": 24,
       "nat": "SRB",
       "num": 10
      },
      {
       "n": "Éderson",
       "pos": "MF",
       "age": 27,
       "nat": "BRA",
       "num": 13
      },
      {
       "n": "Charles De Ketelaere",
       "pos": "MF",
       "age": 25,
       "nat": "BEL",
       "num": 17
      },
      {
       "n": "Franck Kessié",
       "pos": "MF",
       "age": 30,
       "nat": "CIV",
       "num": 19
      },
      {
       "n": "Nicola Zalewski",
       "pos": "MF",
       "age": 24,
       "nat": "POL",
       "num": 59
      },
      {
       "n": "Gianluca Gaetano",
       "pos": "MF",
       "age": 26,
       "nat": "ITA",
       "num": 70
      },
      {
       "n": "Eljif Elmas",
       "pos": "MF",
       "age": 27,
       "nat": "MKD",
       "num": 99
      },
      {
       "n": "Kamaldeen Sulemana",
       "pos": "FW",
       "age": 24,
       "nat": "GHA",
       "num": 7
      },
      {
       "n": "Gianluca Scamacca",
       "pos": "FW",
       "age": 27,
       "nat": "ITA",
       "num": 9
      },
      {
       "n": "Jonathan Rowe",
       "pos": "FW",
       "age": 23,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Giacomo Raspadori",
       "pos": "FW",
       "age": 26,
       "nat": "ITA",
       "num": 18
      },
      {
       "n": "Nikola Krstović",
       "pos": "FW",
       "age": 26,
       "nat": "MNE",
       "num": 90
      }
     ]
    },
    {
     "id": "bologna",
     "name": "Bologna",
     "short": "BOL",
     "city": "Bologna",
     "stadium": "Stadio Renato Dall'Ara",
     "cap": 38279,
     "logo": "assets/logos/ita-bologna.png",
     "rep": 84,
     "colors": [
      "#1A2F48",
      "#A21C26"
     ],
     "players": [
      {
       "n": "Łukasz Skorupski",
       "pos": "GK",
       "age": 35,
       "nat": "POL",
       "num": 1
      },
      {
       "n": "Massimo Pessina",
       "pos": "GK",
       "age": 19,
       "nat": "ITA",
       "num": 25
      },
      {
       "n": "Ukko Happonen",
       "pos": "GK",
       "age": 19,
       "nat": "FIN",
       "num": 77
      },
      {
       "n": "Emil Holm",
       "pos": "DF",
       "age": 26,
       "nat": "SWE",
       "num": 2
      },
      {
       "n": "Arthur Theate",
       "pos": "DF",
       "age": 26,
       "nat": "BEL",
       "num": 3
      },
      {
       "n": "Eivind Helland",
       "pos": "DF",
       "age": 21,
       "nat": "NOR",
       "num": 5
      },
      {
       "n": "Torbjørn Heggem",
       "pos": "DF",
       "age": 27,
       "nat": "NOR",
       "num": 14
      },
      {
       "n": "Nicolò Casale",
       "pos": "DF",
       "age": 28,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Nadir Zortea",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 20
      },
      {
       "n": "Rahim Alhassane",
       "pos": "DF",
       "age": 24,
       "nat": "NIG",
       "num": 23
      },
      {
       "n": "Lorenzo De Silvestri",
       "pos": "DF",
       "age": 38,
       "nat": "ITA",
       "num": 29
      },
      {
       "n": "Juan Miranda",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 33
      },
      {
       "n": "Matteo Darmian",
       "pos": "DF",
       "age": 37,
       "nat": "ITA",
       "num": 36
      },
      {
       "n": "Martin Vitík",
       "pos": "DF",
       "age": 23,
       "nat": "CZE",
       "num": 41
      },
      {
       "n": "Tommaso Pobega",
       "pos": "MF",
       "age": 27,
       "nat": "ITA",
       "num": 4
      },
      {
       "n": "Nikola Moro",
       "pos": "MF",
       "age": 28,
       "nat": "CRO",
       "num": 6
      },
      {
       "n": "Mikel Amondarain",
       "pos": "MF",
       "age": 21,
       "nat": "ARG",
       "num": 8
      },
      {
       "n": "Federico Bernardeschi",
       "pos": "MF",
       "age": 32,
       "nat": "ITA",
       "num": 10
      },
      {
       "n": "Oussama El Azzouzi",
       "pos": "MF",
       "age": 25,
       "nat": "MAR",
       "num": 17
      },
      {
       "n": "Marco Libra",
       "pos": "MF",
       "age": 18,
       "nat": "VEN",
       "num": 18
      },
      {
       "n": "Lewis Ferguson",
       "pos": "MF",
       "age": 27,
       "nat": "SCO",
       "num": 19
      },
      {
       "n": "Jens Odgaard",
       "pos": "MF",
       "age": 27,
       "nat": "DEN",
       "num": 21
      },
      {
       "n": "Riccardo Orsolini",
       "pos": "FW",
       "age": 29,
       "nat": "ITA",
       "num": 7
      },
      {
       "n": "Artem Dovbyk",
       "pos": "FW",
       "age": 29,
       "nat": "UKR",
       "num": 9
      },
      {
       "n": "Samuel Mbangula",
       "pos": "FW",
       "age": 22,
       "nat": "BEL",
       "num": 11
      },
      {
       "n": "Jay Enem",
       "pos": "FW",
       "age": 23,
       "nat": "NED",
       "num": 22
      },
      {
       "n": "Nicolò Cambiaghi",
       "pos": "FW",
       "age": 25,
       "nat": "ITA",
       "num": 28
      },
      {
       "n": "Roberto Piccoli",
       "pos": "FW",
       "age": 25,
       "nat": "ITA",
       "num": 91
      }
     ]
    },
    {
     "id": "cagliari",
     "name": "Cagliari",
     "short": "CAG",
     "city": "Cagliari",
     "stadium": "Unipol Domus",
     "cap": 16416,
     "logo": "assets/logos/ita-cagliari.png",
     "rep": 78,
     "colors": [
      "#B71C2B",
      "#002350"
     ],
     "players": [
      {
       "n": "Elia Caprile",
       "pos": "GK",
       "age": 25,
       "nat": "ITA",
       "num": 1
      },
      {
       "n": "Alen Sherri",
       "pos": "GK",
       "age": 29,
       "nat": "ALB",
       "num": 12
      },
      {
       "n": "Boris Radunović",
       "pos": "GK",
       "age": 30,
       "nat": "SRB",
       "num": 23
      },
      {
       "n": "Zé Pedro",
       "pos": "DF",
       "age": 29,
       "nat": "POR",
       "num": 2
      },
      {
       "n": "Riyad Idrissi",
       "pos": "DF",
       "age": 21,
       "nat": "ITA",
       "num": 3
      },
      {
       "n": "Juan Rodríguez",
       "pos": "DF",
       "age": 21,
       "nat": "URU",
       "num": 15
      },
      {
       "n": "Raphael Kofler",
       "pos": "DF",
       "age": null,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Giuseppe Aurelio",
       "pos": "DF",
       "age": 26,
       "nat": "ITA",
       "num": 24
      },
      {
       "n": "Yerry Mina",
       "pos": "DF",
       "age": 32,
       "nat": "COL",
       "num": 26
      },
      {
       "n": "Yukinari Sugawara",
       "pos": "DF",
       "age": 26,
       "nat": "JPN",
       "num": 28
      },
      {
       "n": "Adam Obert",
       "pos": "DF",
       "age": 24,
       "nat": "SVK",
       "num": 33
      },
      {
       "n": "Alessandro Romano",
       "pos": "MF",
       "age": 20,
       "nat": "ITA",
       "num": 4
      },
      {
       "n": "Harry Winks",
       "pos": "MF",
       "age": 30,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "Michel Adopo",
       "pos": "MF",
       "age": 26,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Jacopo Fazzini",
       "pos": "MF",
       "age": 23,
       "nat": "ITA",
       "num": 10
      },
      {
       "n": "Alessandro Deiola",
       "pos": "MF",
       "age": 31,
       "nat": "ITA",
       "num": 14
      },
      {
       "n": "Mattia Felici",
       "pos": "MF",
       "age": 25,
       "nat": "ITA",
       "num": 17
      },
      {
       "n": "Roberto Gagliardini",
       "pos": "MF",
       "age": 32,
       "nat": "ITA",
       "num": 21
      },
      {
       "n": "Joseph Liteta",
       "pos": "MF",
       "age": 20,
       "nat": "ZAM",
       "num": 27
      },
      {
       "n": "Demi Akarakiri",
       "pos": "MF",
       "age": null,
       "nat": "ENG",
       "num": 30
      },
      {
       "n": "Ivan Sulev",
       "pos": "MF",
       "age": 20,
       "nat": "BUL",
       "num": 32
      },
      {
       "n": "Nicola Grandu",
       "pos": "MF",
       "age": null,
       "nat": "ITA",
       "num": 36
      },
      {
       "n": "Alieu Fadera",
       "pos": "MF",
       "age": 25,
       "nat": "GAM",
       "num": 39
      },
      {
       "n": "Yanis Massolin",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 79
      },
      {
       "n": "Kevin Carlos",
       "pos": "FW",
       "age": 25,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "M'Bala Nzola",
       "pos": "FW",
       "age": 30,
       "nat": "ANG",
       "num": 18
      },
      {
       "n": "Yael Trepy",
       "pos": "FW",
       "age": 20,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Riccardo Ciervo",
       "pos": "FW",
       "age": 24,
       "nat": "ITA",
       "num": 20
      },
      {
       "n": "Paul Mendy",
       "pos": "FW",
       "age": 19,
       "nat": "SEN",
       "num": 31
      },
      {
       "n": "Alessandro Sugamele",
       "pos": "FW",
       "age": 19,
       "nat": "ITA",
       "num": 35
      },
      {
       "n": "Daniel Maldini",
       "pos": "FW",
       "age": 25,
       "nat": "ITA",
       "num": 70
      }
     ]
    },
    {
     "id": "como",
     "name": "Como",
     "short": "COM",
     "city": "Como",
     "stadium": "Stadio Giuseppe Sinigaglia",
     "cap": 13602,
     "logo": "assets/logos/ita-como.png",
     "rep": 82,
     "colors": [
      "#00579F",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Jean Butez",
       "pos": "GK",
       "age": 31,
       "nat": "FRA",
       "num": 1
      },
      {
       "n": "Mauro Vigorito",
       "pos": "GK",
       "age": 36,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Robert Sánchez",
       "pos": "GK",
       "age": 29,
       "nat": "ESP",
       "num": 97
      },
      {
       "n": "Marc-Oliver Kempf",
       "pos": "DF",
       "age": 31,
       "nat": "GER",
       "num": 2
      },
      {
       "n": "Álex Valle",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Jacobo Ramón",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 4
      },
      {
       "n": "Alberto Dossena",
       "pos": "DF",
       "age": 28,
       "nat": "ITA",
       "num": 13
      },
      {
       "n": "Kaiki Bruno",
       "pos": "DF",
       "age": 23,
       "nat": "BRA",
       "num": 16
      },
      {
       "n": "Edoardo Goldaniga",
       "pos": "DF",
       "age": 33,
       "nat": "ITA",
       "num": 18
      },
      {
       "n": "Yan Couto",
       "pos": "DF",
       "age": 24,
       "nat": "BRA",
       "num": 27
      },
      {
       "n": "Ivan Smolčić",
       "pos": "DF",
       "age": 26,
       "nat": "CRO",
       "num": 28
      },
      {
       "n": "Willy Kambwala",
       "pos": "DF",
       "age": 22,
       "nat": "COD",
       "num": 53
      },
      {
       "n": "Trevoh Chalobah",
       "pos": "DF",
       "age": 27,
       "nat": "ENG",
       "num": 99
      },
      {
       "n": "Máximo Perrone",
       "pos": "MF",
       "age": 23,
       "nat": "ARG",
       "num": 5
      },
      {
       "n": "Luis Milla",
       "pos": "MF",
       "age": 32,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Lucas Da Cunha",
       "pos": "MF",
       "age": 25,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Maxence Caqueret",
       "pos": "MF",
       "age": 26,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Nico Paz",
       "pos": "MF",
       "age": 22,
       "nat": "ARG",
       "num": 10
      },
      {
       "n": "Adrian Lahdo",
       "pos": "MF",
       "age": 19,
       "nat": "SWE",
       "num": 15
      },
      {
       "n": "Martin Baturina",
       "pos": "MF",
       "age": 23,
       "nat": "CRO",
       "num": 20
      },
      {
       "n": "Samuele Ricci",
       "pos": "MF",
       "age": 25,
       "nat": "ITA",
       "num": 21
      },
      {
       "n": "Mattia Liberali",
       "pos": "MF",
       "age": 19,
       "nat": "ITA",
       "num": 30
      },
      {
       "n": "Anastasios Douvikas",
       "pos": "FW",
       "age": 27,
       "nat": "GRE",
       "num": 9
      },
      {
       "n": "Assane Diao",
       "pos": "FW",
       "age": 21,
       "nat": "SEN",
       "num": 11
      },
      {
       "n": "Jesús Rodríguez",
       "pos": "FW",
       "age": 21,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Jayden Addai",
       "pos": "FW",
       "age": 21,
       "nat": "NED",
       "num": 42
      },
      {
       "n": "Moise Kean",
       "pos": "FW",
       "age": 26,
       "nat": "ITA",
       "num": 90
      }
     ]
    },
    {
     "id": "fiorentina",
     "name": "Fiorentina",
     "short": "FIO",
     "city": "Florence",
     "stadium": "Stadio Artemio Franchi",
     "cap": 43118,
     "logo": "assets/logos/ita-fiorentina.png",
     "rep": 83,
     "colors": [
      "#582C83",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Luca Lezzerini",
       "pos": "GK",
       "age": 31,
       "nat": "ITA",
       "num": 19
      },
      {
       "n": "David de Gea",
       "pos": "GK",
       "age": 36,
       "nat": "ESP",
       "num": 43
      },
      {
       "n": "Oliver Christensen",
       "pos": "GK",
       "age": 27,
       "nat": "DEN",
       "num": 53
      },
      {
       "n": "Dodô",
       "pos": "DF",
       "age": 28,
       "nat": "BRA",
       "num": 2
      },
      {
       "n": "Radu Drăgușin",
       "pos": "DF",
       "age": 24,
       "nat": "ROU",
       "num": 3
      },
      {
       "n": "Marin Pongračić",
       "pos": "DF",
       "age": 29,
       "nat": "CRO",
       "num": 5
      },
      {
       "n": "Luca Ranieri",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 6
      },
      {
       "n": "João Mário",
       "pos": "DF",
       "age": 26,
       "nat": "POR",
       "num": 17
      },
      {
       "n": "Álex Jiménez",
       "pos": "DF",
       "age": 21,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Víctor Valdepeñas",
       "pos": "DF",
       "age": 20,
       "nat": "ESP",
       "num": 21
      },
      {
       "n": "Viery",
       "pos": "DF",
       "age": 21,
       "nat": "BRA",
       "num": 33
      },
      {
       "n": "Fabiano Parisi",
       "pos": "DF",
       "age": 26,
       "nat": "ITA",
       "num": 65
      },
      {
       "n": "Marco Brescianini",
       "pos": "MF",
       "age": 26,
       "nat": "ITA",
       "num": 4
      },
      {
       "n": "Arthur Atta",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 14
      },
      {
       "n": "Cher Ndour",
       "pos": "MF",
       "age": 22,
       "nat": "ITA",
       "num": 27
      },
      {
       "n": "Christ Inao Oulaï",
       "pos": "MF",
       "age": 20,
       "nat": "CIV",
       "num": 42
      },
      {
       "n": "Nicolò Fagioli",
       "pos": "MF",
       "age": 25,
       "nat": "ITA",
       "num": 44
      },
      {
       "n": "Beto",
       "pos": "FW",
       "age": 28,
       "nat": "GNB",
       "num": 23
      },
      {
       "n": "Alieu Njie",
       "pos": "FW",
       "age": 21,
       "nat": "SWE",
       "num": 25
      },
      {
       "n": "Pedro Gonçalves",
       "pos": "FW",
       "age": 28,
       "nat": "POR",
       "num": 28
      },
      {
       "n": "Wilfried Gnonto",
       "pos": "FW",
       "age": 23,
       "nat": "ITA",
       "num": 29
      },
      {
       "n": "Franco Mastantuono",
       "pos": "FW",
       "age": 19,
       "nat": "ARG",
       "num": 30
      },
      {
       "n": "Mateo Pellegrino",
       "pos": "FW",
       "age": 25,
       "nat": "ARG",
       "num": 32
      }
     ]
    },
    {
     "id": "frosinone",
     "name": "Frosinone",
     "short": "FRO",
     "city": "Frosinone",
     "stadium": "Stadio Benito Stirpe",
     "cap": 16227,
     "logo": "assets/logos/ita-frosinone.png",
     "rep": 76,
     "colors": [
      "#FFD800",
      "#003DA5"
     ],
     "players": [
      {
       "n": "Matteo Pisseri",
       "pos": "GK",
       "age": 35,
       "nat": "ITA",
       "num": 12
      },
      {
       "n": "Lorenzo Palmisani",
       "pos": "GK",
       "age": 22,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Sebastiano Desplanches",
       "pos": "GK",
       "age": 23,
       "nat": "ITA",
       "num": 91
      },
      {
       "n": "Eldin Lolić",
       "pos": "GK",
       "age": 22,
       "nat": "BIH",
       "num": null
      },
      {
       "n": "Giorgio Cittadini",
       "pos": "DF",
       "age": 24,
       "nat": "ITA",
       "num": 2
      },
      {
       "n": "Gabriele Calvani",
       "pos": "DF",
       "age": 22,
       "nat": "ITA",
       "num": 3
      },
      {
       "n": "Wisdom Amey",
       "pos": "DF",
       "age": 21,
       "nat": "ITA",
       "num": 5
      },
      {
       "n": "Anthony Oyono",
       "pos": "DF",
       "age": 25,
       "nat": "GAB",
       "num": 20
      },
      {
       "n": "Kevin Akpoguma",
       "pos": "DF",
       "age": 31,
       "nat": "NGA",
       "num": 25
      },
      {
       "n": "Ilario Monterisi",
       "pos": "DF",
       "age": 25,
       "nat": "ITA",
       "num": 30
      },
      {
       "n": "Aleksa Terzić",
       "pos": "DF",
       "age": 27,
       "nat": "SRB",
       "num": 71
      },
      {
       "n": "Omar Fayed",
       "pos": "DF",
       "age": 23,
       "nat": "EGY",
       "num": 74
      },
      {
       "n": "Gabriele Bracaglia",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 79
      },
      {
       "n": "Enzo Tchato",
       "pos": "DF",
       "age": 24,
       "nat": "CMR",
       "num": 90
      },
      {
       "n": "Ben Lhassine Kone",
       "pos": "MF",
       "age": 26,
       "nat": "CIV",
       "num": 4
      },
      {
       "n": "Romano Schmid",
       "pos": "MF",
       "age": 26,
       "nat": "AUT",
       "num": 10
      },
      {
       "n": "Giacomo Calò",
       "pos": "MF",
       "age": 29,
       "nat": "ITA",
       "num": 14
      },
      {
       "n": "Matteo Cichella",
       "pos": "MF",
       "age": 21,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Florian Grillitsch",
       "pos": "MF",
       "age": 31,
       "nat": "AUT",
       "num": 27
      },
      {
       "n": "Anouar El Azzouzi",
       "pos": "MF",
       "age": 25,
       "nat": "MAR",
       "num": 34
      },
      {
       "n": "Patrizio Masini",
       "pos": "MF",
       "age": 25,
       "nat": "ITA",
       "num": 73
      },
      {
       "n": "Francesco Gelli",
       "pos": "MF",
       "age": 30,
       "nat": "ITA",
       "num": 96
      },
      {
       "n": "Farès Ghedjemis",
       "pos": "FW",
       "age": 24,
       "nat": "ALG",
       "num": 7
      },
      {
       "n": "Antonio Raimondo",
       "pos": "FW",
       "age": 22,
       "nat": "ITA",
       "num": 9
      },
      {
       "n": "Daniel Bîrligea",
       "pos": "FW",
       "age": 26,
       "nat": "ROU",
       "num": 11
      },
      {
       "n": "Giorgi Kvernadze",
       "pos": "FW",
       "age": 23,
       "nat": "GEO",
       "num": 17
      },
      {
       "n": "Alessio Zerbin",
       "pos": "FW",
       "age": 27,
       "nat": "ITA",
       "num": 24
      },
      {
       "n": "Seydou Fini",
       "pos": "FW",
       "age": 20,
       "nat": "ITA",
       "num": 40
      },
      {
       "n": "Luis Hasa",
       "pos": "FW",
       "age": 22,
       "nat": "ALB",
       "num": 70
      },
      {
       "n": "Tomáš Bobček",
       "pos": "FW",
       "age": 25,
       "nat": "SVK",
       "num": 89
      }
     ]
    },
    {
     "id": "genoa",
     "name": "Genoa",
     "short": "GEN",
     "city": "Genoa",
     "stadium": "Stadio Luigi Ferraris",
     "cap": 33205,
     "logo": "assets/logos/ita-genoa.png",
     "rep": 79,
     "colors": [
      "#C8102E",
      "#002B5C"
     ],
     "players": [
      {
       "n": "Justin Bijlow",
       "pos": "GK",
       "age": 28,
       "nat": "NED",
       "num": 1
      },
      {
       "n": "Daniele Sommariva",
       "pos": "GK",
       "age": 29,
       "nat": "ITA",
       "num": 39
      },
      {
       "n": "Franz Stolz",
       "pos": "GK",
       "age": 25,
       "nat": "AUT",
       "num": 99
      },
      {
       "n": "Mario Mitaj",
       "pos": "DF",
       "age": 23,
       "nat": "ALB",
       "num": 2
      },
      {
       "n": "Kingsley Ehizibue",
       "pos": "DF",
       "age": 31,
       "nat": "NED",
       "num": 3
      },
      {
       "n": "Leo Østigård",
       "pos": "DF",
       "age": 27,
       "nat": "NOR",
       "num": 5
      },
      {
       "n": "Cody Drameh",
       "pos": "DF",
       "age": 25,
       "nat": "ENG",
       "num": 16
      },
      {
       "n": "Stefano Sabelli",
       "pos": "DF",
       "age": 33,
       "nat": "ITA",
       "num": 20
      },
      {
       "n": "Johan Vásquez",
       "pos": "DF",
       "age": 28,
       "nat": "MEX",
       "num": 22
      },
      {
       "n": "Alessandro Marcandalli",
       "pos": "DF",
       "age": 24,
       "nat": "ITA",
       "num": 27
      },
      {
       "n": "David Puczka",
       "pos": "DF",
       "age": 21,
       "nat": "AUT",
       "num": 31
      },
      {
       "n": "Sebastian Otoa",
       "pos": "DF",
       "age": 22,
       "nat": "DEN",
       "num": 34
      },
      {
       "n": "Alex Amorim",
       "pos": "MF",
       "age": 21,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Tommaso Baldanzi",
       "pos": "MF",
       "age": 23,
       "nat": "ITA",
       "num": 8
      },
      {
       "n": "Ethan Meichtry",
       "pos": "MF",
       "age": 21,
       "nat": "SUI",
       "num": 11
      },
      {
       "n": "Hamed Traorè",
       "pos": "MF",
       "age": 26,
       "nat": "CIV",
       "num": 25
      },
      {
       "n": "Morten Frendrup",
       "pos": "MF",
       "age": 25,
       "nat": "DEN",
       "num": 32
      },
      {
       "n": "Samuel Wiafe",
       "pos": "MF",
       "age": 18,
       "nat": "ITA",
       "num": 71
      },
      {
       "n": "Mikael Egill Ellertsson",
       "pos": "MF",
       "age": 24,
       "nat": "ISL",
       "num": 77
      },
      {
       "n": "Djibril Sow",
       "pos": "MF",
       "age": 29,
       "nat": "SUI",
       "num": 97
      },
      {
       "n": "Vitinha",
       "pos": "FW",
       "age": 26,
       "nat": "POR",
       "num": 9
      },
      {
       "n": "Júnior Messias",
       "pos": "FW",
       "age": 35,
       "nat": "BRA",
       "num": 10
      },
      {
       "n": "Elias Havel",
       "pos": "FW",
       "age": 23,
       "nat": "AUT",
       "num": 17
      },
      {
       "n": "Milutin Osmajić",
       "pos": "FW",
       "age": 27,
       "nat": "MNE",
       "num": 18
      },
      {
       "n": "Joi Nuredini",
       "pos": "FW",
       "age": 19,
       "nat": "ALB",
       "num": 19
      },
      {
       "n": "Lorenzo Colombo",
       "pos": "FW",
       "age": 24,
       "nat": "ITA",
       "num": 29
      },
      {
       "n": "Lorenzo Venturino",
       "pos": "FW",
       "age": 20,
       "nat": "ITA",
       "num": 76
      },
      {
       "n": "Stephan El Shaarawy",
       "pos": "FW",
       "age": 34,
       "nat": "ITA",
       "num": 92
      }
     ]
    },
    {
     "id": "inter",
     "name": "Inter Milan",
     "short": "INT",
     "city": "Milan",
     "stadium": "Stadio Giuseppe Meazza",
     "cap": 75710,
     "logo": "assets/logos/ita-inter.png",
     "rep": 91,
     "colors": [
      "#0068A8",
      "#000000"
     ],
     "players": [
      {
       "n": "Josep Martínez",
       "pos": "GK",
       "age": 28,
       "nat": "ESP",
       "num": 1
      },
      {
       "n": "Raffaele Di Gennaro",
       "pos": "GK",
       "age": 33,
       "nat": "ITA",
       "num": 12
      },
      {
       "n": "Ivan Provedel",
       "pos": "GK",
       "age": 32,
       "nat": "ITA",
       "num": 49
      },
      {
       "n": "John Stones",
       "pos": "DF",
       "age": 32,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "Manuel Akanji",
       "pos": "DF",
       "age": 31,
       "nat": "SUI",
       "num": 25
      },
      {
       "n": "Benjamin Pavard",
       "pos": "DF",
       "age": 30,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Carlos Augusto",
       "pos": "DF",
       "age": 27,
       "nat": "BRA",
       "num": 30
      },
      {
       "n": "Yann Bisseck",
       "pos": "DF",
       "age": 26,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Federico Dimarco",
       "pos": "DF",
       "age": 29,
       "nat": "ITA",
       "num": 32
      },
      {
       "n": "Alessandro Bastoni",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 95
      },
      {
       "n": "Djed Spence",
       "pos": "DF",
       "age": 26,
       "nat": "ENG",
       "num": 99
      },
      {
       "n": "Aleksandar Stanković",
       "pos": "MF",
       "age": 21,
       "nat": "SRB",
       "num": 5
      },
      {
       "n": "Piotr Zieliński",
       "pos": "MF",
       "age": 32,
       "nat": "POL",
       "num": 7
      },
      {
       "n": "Petar Sučić",
       "pos": "MF",
       "age": 23,
       "nat": "CRO",
       "num": 8
      },
      {
       "n": "Luis Henrique",
       "pos": "MF",
       "age": 25,
       "nat": "BRA",
       "num": 11
      },
      {
       "n": "Andy Diouf",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Hakan Çalhanoğlu",
       "pos": "MF",
       "age": 32,
       "nat": "TUR",
       "num": 20
      },
      {
       "n": "Curtis Jones",
       "pos": "MF",
       "age": 25,
       "nat": "ENG",
       "num": 21
      },
      {
       "n": "Henrikh Mkhitaryan",
       "pos": "MF",
       "age": 37,
       "nat": "ARM",
       "num": 22
      },
      {
       "n": "Nicolò Barella",
       "pos": "MF",
       "age": 29,
       "nat": "ITA",
       "num": 23
      },
      {
       "n": "Marcus Thuram",
       "pos": "FW",
       "age": 29,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Lautaro Martínez",
       "pos": "FW",
       "age": 29,
       "nat": "ARG",
       "num": 10
      },
      {
       "n": "Ange-Yoan Bonny",
       "pos": "FW",
       "age": 23,
       "nat": "CIV",
       "num": 14
      },
      {
       "n": "Pio Esposito",
       "pos": "FW",
       "age": 21,
       "nat": "ITA",
       "num": 94
      }
     ]
    },
    {
     "id": "juventus",
     "name": "Juventus",
     "short": "JUV",
     "city": "Turin",
     "stadium": "Allianz Stadium",
     "cap": 41507,
     "logo": "assets/logos/ita-juventus.png",
     "rep": 89,
     "colors": [
      "#000000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Kamil Grabara",
       "pos": "GK",
       "age": 27,
       "nat": "POL",
       "num": 1
      },
      {
       "n": "Carlo Pinsoglio",
       "pos": "GK",
       "age": 36,
       "nat": "ITA",
       "num": 23
      },
      {
       "n": "Guglielmo Vicario",
       "pos": "GK",
       "age": 30,
       "nat": "ITA",
       "num": 25
      },
      {
       "n": "Neto",
       "pos": "GK",
       "age": 37,
       "nat": "BRA",
       "num": 33
      },
      {
       "n": "Zeki Çelik",
       "pos": "DF",
       "age": 29,
       "nat": "TUR",
       "num": 2
      },
      {
       "n": "Bremer",
       "pos": "DF",
       "age": 29,
       "nat": "BRA",
       "num": 3
      },
      {
       "n": "Federico Gatti",
       "pos": "DF",
       "age": 28,
       "nat": "ITA",
       "num": 4
      },
      {
       "n": "Lloyd Kelly",
       "pos": "DF",
       "age": 28,
       "nat": "ENG",
       "num": 6
      },
      {
       "n": "Pierre Kalulu",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 15
      },
      {
       "n": "Andrea Cambiaso",
       "pos": "DF",
       "age": 26,
       "nat": "ITA",
       "num": 20
      },
      {
       "n": "Daniele Rugani",
       "pos": "DF",
       "age": 32,
       "nat": "ITA",
       "num": 24
      },
      {
       "n": "Jhon Lucumí",
       "pos": "DF",
       "age": 28,
       "nat": "COL",
       "num": 26
      },
      {
       "n": "Juan Cabal",
       "pos": "DF",
       "age": 25,
       "nat": "COL",
       "num": 32
      },
      {
       "n": "Manuel Locatelli",
       "pos": "MF",
       "age": 28,
       "nat": "ITA",
       "num": 5
      },
      {
       "n": "Teun Koopmeiners",
       "pos": "MF",
       "age": 28,
       "nat": "NED",
       "num": 8
      },
      {
       "n": "Douglas Luiz",
       "pos": "MF",
       "age": 28,
       "nat": "BRA",
       "num": 12
      },
      {
       "n": "Kerim Alajbegović",
       "pos": "MF",
       "age": 19,
       "nat": "BIH",
       "num": 17
      },
      {
       "n": "Khéphren Thuram",
       "pos": "MF",
       "age": 25,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Weston McKennie",
       "pos": "MF",
       "age": 28,
       "nat": "USA",
       "num": 22
      },
      {
       "n": "Pape Matar Sarr",
       "pos": "MF",
       "age": 24,
       "nat": "SEN",
       "num": 29
      },
      {
       "n": "Francisco Conceição",
       "pos": "FW",
       "age": 24,
       "nat": "POR",
       "num": 7
      },
      {
       "n": "Randal Kolo Muani",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Kenan Yıldız",
       "pos": "FW",
       "age": 21,
       "nat": "TUR",
       "num": 10
      },
      {
       "n": "Edon Zhegrova",
       "pos": "FW",
       "age": 27,
       "nat": "KOS",
       "num": 11
      },
      {
       "n": "Jérémie Boga",
       "pos": "FW",
       "age": 29,
       "nat": "CIV",
       "num": 13
      },
      {
       "n": "Arkadiusz Milik",
       "pos": "FW",
       "age": 32,
       "nat": "POL",
       "num": 14
      },
      {
       "n": "Jeff Ekhator",
       "pos": "FW",
       "age": 20,
       "nat": "ITA",
       "num": 18
      },
      {
       "n": "Nick Woltemade",
       "pos": "FW",
       "age": 24,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Nico González",
       "pos": "FW",
       "age": 28,
       "nat": "ARG",
       "num": 31
      }
     ]
    },
    {
     "id": "lazio",
     "name": "Lazio",
     "short": "LAZ",
     "city": "Rome",
     "stadium": "Stadio Olimpico",
     "cap": 70634,
     "logo": "assets/logos/ita-lazio.png",
     "rep": 84,
     "colors": [
      "#87D8F7",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Christos Mandas",
       "pos": "GK",
       "age": 25,
       "nat": "GRE",
       "num": 35
      },
      {
       "n": "Edoardo Motta",
       "pos": "GK",
       "age": 21,
       "nat": "ITA",
       "num": 40
      },
      {
       "n": "Alessio Furlanetto",
       "pos": "GK",
       "age": 24,
       "nat": "ITA",
       "num": 55
      },
      {
       "n": "Davide Renzetti",
       "pos": "GK",
       "age": null,
       "nat": "ITA",
       "num": 59
      },
      {
       "n": "Diogo Leite",
       "pos": "DF",
       "age": 27,
       "nat": "POR",
       "num": 2
      },
      {
       "n": "Luca Pellegrini",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 3
      },
      {
       "n": "Danilho Doekhi",
       "pos": "DF",
       "age": 28,
       "nat": "NED",
       "num": 5
      },
      {
       "n": "Romano Floriani Mussolini",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 15
      },
      {
       "n": "Nuno Tavares",
       "pos": "DF",
       "age": 26,
       "nat": "POR",
       "num": 17
      },
      {
       "n": "Alfonso Pedraza",
       "pos": "DF",
       "age": 30,
       "nat": "ESP",
       "num": 23
      },
      {
       "n": "Oliver Provstgaard",
       "pos": "DF",
       "age": 23,
       "nat": "DEN",
       "num": 25
      },
      {
       "n": "Josip Šutalo",
       "pos": "DF",
       "age": 26,
       "nat": "CRO",
       "num": 37
      },
      {
       "n": "Filipe Bordon",
       "pos": "DF",
       "age": 21,
       "nat": "BRA",
       "num": 76
      },
      {
       "n": "Adam Marušić",
       "pos": "DF",
       "age": 34,
       "nat": "MNE",
       "num": 77
      },
      {
       "n": "Nicolò Rovella",
       "pos": "MF",
       "age": 25,
       "nat": "ITA",
       "num": 6
      },
      {
       "n": "Fisayo Dele-Bashiru",
       "pos": "MF",
       "age": 25,
       "nat": "NGA",
       "num": 7
      },
      {
       "n": "Bruno Galassi",
       "pos": "MF",
       "age": 19,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Mattia Zaccagni",
       "pos": "MF",
       "age": 31,
       "nat": "ITA",
       "num": 10
      },
      {
       "n": "Davide Frattesi",
       "pos": "MF",
       "age": 27,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Reda Belahyane",
       "pos": "MF",
       "age": 22,
       "nat": "MAR",
       "num": 21
      },
      {
       "n": "Kenneth Taylor",
       "pos": "MF",
       "age": 24,
       "nat": "NED",
       "num": 24
      },
      {
       "n": "Adrian Przyborek",
       "pos": "MF",
       "age": 19,
       "nat": "POL",
       "num": 28
      },
      {
       "n": "Manuel Lazzari",
       "pos": "MF",
       "age": 33,
       "nat": "ITA",
       "num": 29
      },
      {
       "n": "Danilo Cataldi",
       "pos": "MF",
       "age": 32,
       "nat": "ITA",
       "num": 32
      },
      {
       "n": "Valerio Farcomeni",
       "pos": "MF",
       "age": null,
       "nat": "ITA",
       "num": 71
      },
      {
       "n": "Andrea Pinamonti",
       "pos": "FW",
       "age": 27,
       "nat": "ITA",
       "num": 9
      },
      {
       "n": "Gustav Isaksen",
       "pos": "FW",
       "age": 25,
       "nat": "DEN",
       "num": 11
      },
      {
       "n": "Tijjani Noslin",
       "pos": "FW",
       "age": 27,
       "nat": "NED",
       "num": 14
      },
      {
       "n": "Matteo Cancellieri",
       "pos": "FW",
       "age": 24,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Federico Serra",
       "pos": "FW",
       "age": 20,
       "nat": "ITA",
       "num": 63
      },
      {
       "n": "Albert Guðmundsson",
       "pos": "FW",
       "age": 29,
       "nat": "ISL",
       "num": 80
      }
     ]
    },
    {
     "id": "lecce",
     "name": "Lecce",
     "short": "LEC",
     "city": "Lecce",
     "stadium": "Stadio Via del Mare-Ettore Giardiniero",
     "cap": 30354,
     "logo": "assets/logos/ita-lecce.png",
     "rep": 77,
     "colors": [
      "#FFD200",
      "#E2001A"
     ],
     "players": [
      {
       "n": "Marco Bleve",
       "pos": "GK",
       "age": 31,
       "nat": "ITA",
       "num": 1
      },
      {
       "n": "Wladimiro Falcone",
       "pos": "GK",
       "age": 31,
       "nat": "ITA",
       "num": 30
      },
      {
       "n": "Alexandru Borbei",
       "pos": "GK",
       "age": 23,
       "nat": "ROU",
       "num": 32
      },
      {
       "n": "Plamen Penev",
       "pos": "GK",
       "age": 18,
       "nat": "BUL",
       "num": 33
      },
      {
       "n": "Ali Dembélé",
       "pos": "DF",
       "age": 22,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Corrie Ndaba",
       "pos": "DF",
       "age": 27,
       "nat": "IRL",
       "num": 3
      },
      {
       "n": "Kialonda Gaspar",
       "pos": "DF",
       "age": 29,
       "nat": "ANG",
       "num": 4
      },
      {
       "n": "Jamil Siebert",
       "pos": "DF",
       "age": 24,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Danilo Veiga",
       "pos": "DF",
       "age": 24,
       "nat": "POR",
       "num": 17
      },
      {
       "n": "Gaby Jean",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Antonino Gallo",
       "pos": "DF",
       "age": 26,
       "nat": "ITA",
       "num": 25
      },
      {
       "n": "Elijah Scott",
       "pos": "DF",
       "age": 20,
       "nat": "USA",
       "num": 31
      },
      {
       "n": "Marlon Ubani",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 36
      },
      {
       "n": "Tiago Gabriel",
       "pos": "DF",
       "age": 22,
       "nat": "POR",
       "num": 44
      },
      {
       "n": "Sadik Fofana",
       "pos": "MF",
       "age": 23,
       "nat": "TOG",
       "num": 8
      },
      {
       "n": "Medon Berisha",
       "pos": "MF",
       "age": 23,
       "nat": "ALB",
       "num": 10
      },
      {
       "n": "Youssef Maleh",
       "pos": "MF",
       "age": 28,
       "nat": "MAR",
       "num": 14
      },
      {
       "n": "Omri Gandelman",
       "pos": "MF",
       "age": 26,
       "nat": "ISR",
       "num": 16
      },
      {
       "n": "Ivan Ilić",
       "pos": "MF",
       "age": 25,
       "nat": "SRB",
       "num": 20
      },
      {
       "n": "Olaf Gorter",
       "pos": "MF",
       "age": 21,
       "nat": "NED",
       "num": 28
      },
      {
       "n": "Lassana Coulibaly",
       "pos": "MF",
       "age": 30,
       "nat": "MLI",
       "num": 29
      },
      {
       "n": "Hjalte Lærke",
       "pos": "MF",
       "age": null,
       "nat": "DEN",
       "num": 34
      },
      {
       "n": "Mohamed Kaba",
       "pos": "MF",
       "age": 25,
       "nat": "GUI",
       "num": 77
      },
      {
       "n": "Oumar Ngom",
       "pos": "MF",
       "age": 22,
       "nat": "MTN",
       "num": 79
      },
      {
       "n": "Niko Kovač",
       "pos": "MF",
       "age": 21,
       "nat": "BIH",
       "num": 80
      },
      {
       "n": "Amar Fatah",
       "pos": "FW",
       "age": 22,
       "nat": "SWE",
       "num": 7
      },
      {
       "n": "Nikola Štulić",
       "pos": "FW",
       "age": 25,
       "nat": "SRB",
       "num": 9
      },
      {
       "n": "Konan N'Dri",
       "pos": "FW",
       "age": 26,
       "nat": "NIG",
       "num": 11
      },
      {
       "n": "Paco Esteban",
       "pos": "FW",
       "age": 20,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Santiago Pierotti",
       "pos": "FW",
       "age": 25,
       "nat": "ARG",
       "num": 50
      },
      {
       "n": "Willem Geubbels",
       "pos": "FW",
       "age": 25,
       "nat": "FRA",
       "num": 69
      },
      {
       "n": "Joël Monteiro",
       "pos": "FW",
       "age": 27,
       "nat": "SUI",
       "num": 99
      }
     ]
    },
    {
     "id": "milan",
     "name": "AC Milan",
     "short": "MIL",
     "city": "Milan",
     "stadium": "San Siro",
     "cap": 75710,
     "logo": "assets/logos/ita-milan.png",
     "rep": 89,
     "colors": [
      "#FB090B",
      "#000000"
     ],
     "players": [
      {
       "n": "Pietro Terracciano",
       "pos": "GK",
       "age": 36,
       "nat": "ITA",
       "num": 1
      },
      {
       "n": "Mike Maignan",
       "pos": "GK",
       "age": 31,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Lorenzo Torriani",
       "pos": "GK",
       "age": 21,
       "nat": "ITA",
       "num": 96
      },
      {
       "n": "Pervis Estupiñán",
       "pos": "DF",
       "age": 28,
       "nat": "ECU",
       "num": 2
      },
      {
       "n": "Koni De Winter",
       "pos": "DF",
       "age": 24,
       "nat": "BEL",
       "num": 5
      },
      {
       "n": "Sankhoun Diawara",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 13
      },
      {
       "n": "Fikayo Tomori",
       "pos": "DF",
       "age": 29,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Strahinja Pavlović",
       "pos": "DF",
       "age": 25,
       "nat": "SRB",
       "num": 31
      },
      {
       "n": "Davide Bartesaghi",
       "pos": "DF",
       "age": 20,
       "nat": "ITA",
       "num": 33
      },
      {
       "n": "Mario Gila",
       "pos": "DF",
       "age": 26,
       "nat": "ESP",
       "num": 34
      },
      {
       "n": "Valeri Vladimirov",
       "pos": "DF",
       "age": 18,
       "nat": "BUL",
       "num": 35
      },
      {
       "n": "Filippo Terracciano",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 42
      },
      {
       "n": "Matteo Gabbia",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 46
      },
      {
       "n": "Ruben Loftus-Cheek",
       "pos": "MF",
       "age": 30,
       "nat": "ENG",
       "num": 8
      },
      {
       "n": "Christian Pulisic",
       "pos": "MF",
       "age": 28,
       "nat": "USA",
       "num": 11
      },
      {
       "n": "Adrien Rabiot",
       "pos": "MF",
       "age": 31,
       "nat": "FRA",
       "num": 12
      },
      {
       "n": "Luka Modrić",
       "pos": "MF",
       "age": 41,
       "nat": "CRO",
       "num": 14
      },
      {
       "n": "Omari Hutchinson",
       "pos": "MF",
       "age": 23,
       "nat": "ENG",
       "num": 20
      },
      {
       "n": "Samuel Chukwueze",
       "pos": "MF",
       "age": 27,
       "nat": "NGA",
       "num": 21
      },
      {
       "n": "Christian Comotto",
       "pos": "MF",
       "age": 18,
       "nat": "ITA",
       "num": 28
      },
      {
       "n": "Ardon Jashari",
       "pos": "MF",
       "age": 24,
       "nat": "SUI",
       "num": 30
      },
      {
       "n": "Alexis Saelemaekers",
       "pos": "MF",
       "age": 27,
       "nat": "BEL",
       "num": 56
      },
      {
       "n": "Alphadjo Cisse",
       "pos": "MF",
       "age": 20,
       "nat": "ITA",
       "num": 70
      },
      {
       "n": "Yunus Musah",
       "pos": "MF",
       "age": 24,
       "nat": "USA",
       "num": 80
      },
      {
       "n": "Gonçalo Ramos",
       "pos": "FW",
       "age": 25,
       "nat": "POR",
       "num": 9
      },
      {
       "n": "Diego Moreira",
       "pos": "FW",
       "age": 22,
       "nat": "BEL",
       "num": 22
      },
      {
       "n": "Francesco Camarda",
       "pos": "FW",
       "age": 18,
       "nat": "ITA",
       "num": 73
      }
     ]
    },
    {
     "id": "monza",
     "name": "Monza",
     "short": "MON",
     "city": "Monza",
     "stadium": "Stadio Brianteo",
     "cap": 17102,
     "logo": "assets/logos/ita-monza.png",
     "rep": 77,
     "colors": [
      "#E30613",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Noel Törnqvist",
       "pos": "GK",
       "age": 24,
       "nat": "SWE",
       "num": 1
      },
      {
       "n": "Demba Thiam",
       "pos": "GK",
       "age": 28,
       "nat": "SEN",
       "num": 20
      },
      {
       "n": "Aljaž Strajnar",
       "pos": "GK",
       "age": 19,
       "nat": "SVN",
       "num": 43
      },
      {
       "n": "Saba Goglichidze",
       "pos": "DF",
       "age": 22,
       "nat": "GEO",
       "num": 2
      },
      {
       "n": "Lorenzo Lucchesi",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 3
      },
      {
       "n": "Jan Ziółkowski",
       "pos": "DF",
       "age": 21,
       "nat": "POL",
       "num": 4
      },
      {
       "n": "Yvan Maye",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Valentin Antov",
       "pos": "DF",
       "age": 26,
       "nat": "BUL",
       "num": 6
      },
      {
       "n": "Ricardo Mangas",
       "pos": "DF",
       "age": 28,
       "nat": "POR",
       "num": 7
      },
      {
       "n": "Samuele Birindelli",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 19
      },
      {
       "n": "Adam Bakoune",
       "pos": "DF",
       "age": 20,
       "nat": "MAR",
       "num": 24
      },
      {
       "n": "Andrea Carboni",
       "pos": "DF",
       "age": 25,
       "nat": "ITA",
       "num": 44
      },
      {
       "n": "Eddy Kouadio",
       "pos": "DF",
       "age": 20,
       "nat": "ITA",
       "num": 60
      },
      {
       "n": "Manga Foe Ondoa",
       "pos": "MF",
       "age": 21,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Omari Forson",
       "pos": "MF",
       "age": 22,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Ebenezer Akinsanmiro",
       "pos": "MF",
       "age": 22,
       "nat": "NGA",
       "num": 14
      },
      {
       "n": "Leonardo Colombo",
       "pos": "MF",
       "age": 21,
       "nat": "ITA",
       "num": 21
      },
      {
       "n": "Idrissa Touré",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Matteo Pessina",
       "pos": "MF",
       "age": 29,
       "nat": "ITA",
       "num": 32
      },
      {
       "n": "Jay Robinson",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 46
      },
      {
       "n": "Mathis Mout",
       "pos": "MF",
       "age": 19,
       "nat": "ITA",
       "num": 80
      },
      {
       "n": "Michael Folorunsho",
       "pos": "MF",
       "age": 28,
       "nat": "ITA",
       "num": 90
      },
      {
       "n": "Gustavo Varela",
       "pos": "FW",
       "age": 21,
       "nat": "POR",
       "num": 9
      },
      {
       "n": "Patrick Cutrone",
       "pos": "FW",
       "age": 28,
       "nat": "ITA",
       "num": 10
      },
      {
       "n": "Cyril Ngonge",
       "pos": "FW",
       "age": 26,
       "nat": "BEL",
       "num": 16
      },
      {
       "n": "Keita Baldé",
       "pos": "FW",
       "age": 31,
       "nat": "SEN",
       "num": 17
      },
      {
       "n": "Exequiel Zeballos",
       "pos": "FW",
       "age": 24,
       "nat": "ARG",
       "num": 22
      },
      {
       "n": "Patrick Ciurria",
       "pos": "FW",
       "age": 31,
       "nat": "ITA",
       "num": 26
      },
      {
       "n": "Andrea Colpani",
       "pos": "FW",
       "age": 27,
       "nat": "ITA",
       "num": 28
      },
      {
       "n": "Dany Mota",
       "pos": "FW",
       "age": 28,
       "nat": "POR",
       "num": 47
      },
      {
       "n": "Kevin Martins",
       "pos": "FW",
       "age": 21,
       "nat": "ITA",
       "num": 70
      }
     ]
    },
    {
     "id": "napoli",
     "name": "Napoli",
     "short": "NAP",
     "city": "Naples",
     "stadium": "Stadio Diego Armando Maradona",
     "cap": 54732,
     "logo": "assets/logos/ita-napoli.png",
     "rep": 89,
     "colors": [
      "#12A0D7",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Alex Meret",
       "pos": "GK",
       "age": 29,
       "nat": "ITA",
       "num": 1
      },
      {
       "n": "Claudio Pugliese",
       "pos": "GK",
       "age": null,
       "nat": "ITA",
       "num": 12
      },
      {
       "n": "Nikita Contini",
       "pos": "GK",
       "age": 30,
       "nat": "UKR",
       "num": 14
      },
      {
       "n": "Vanja Milinković-Savić",
       "pos": "GK",
       "age": 29,
       "nat": "SRB",
       "num": 32
      },
      {
       "n": "Costantino Favasuli",
       "pos": "DF",
       "age": 22,
       "nat": "ITA",
       "num": 2
      },
      {
       "n": "Alessandro Buongiorno",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 4
      },
      {
       "n": "Benoît Badiashile",
       "pos": "DF",
       "age": 25,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Amir Rrahmani",
       "pos": "DF",
       "age": 32,
       "nat": "KOS",
       "num": 13
      },
      {
       "n": "Rafa Marín",
       "pos": "DF",
       "age": 24,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Mathías Olivera",
       "pos": "DF",
       "age": 29,
       "nat": "URU",
       "num": 17
      },
      {
       "n": "Giovanni Di Lorenzo",
       "pos": "DF",
       "age": 33,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Sam Beukema",
       "pos": "DF",
       "age": 28,
       "nat": "NED",
       "num": 31
      },
      {
       "n": "Luca Marianucci",
       "pos": "DF",
       "age": 22,
       "nat": "ITA",
       "num": 35
      },
      {
       "n": "Leonardo Spinazzola",
       "pos": "DF",
       "age": 33,
       "nat": "ITA",
       "num": 37
      },
      {
       "n": "Billy Gilmour",
       "pos": "MF",
       "age": 25,
       "nat": "SCO",
       "num": 6
      },
      {
       "n": "Scott McTominay",
       "pos": "MF",
       "age": 30,
       "nat": "SCO",
       "num": 8
      },
      {
       "n": "Kevin De Bruyne",
       "pos": "MF",
       "age": 35,
       "nat": "BEL",
       "num": 11
      },
      {
       "n": "Antonio Vergara",
       "pos": "MF",
       "age": 23,
       "nat": "ITA",
       "num": 26
      },
      {
       "n": "Stanislav Lobotka",
       "pos": "MF",
       "age": 32,
       "nat": "SVK",
       "num": 68
      },
      {
       "n": "Frank Anguissa",
       "pos": "MF",
       "age": 31,
       "nat": "CMR",
       "num": 99
      },
      {
       "n": "David Neres",
       "pos": "FW",
       "age": 29,
       "nat": "BRA",
       "num": 7
      },
      {
       "n": "Rasmus Højlund",
       "pos": "FW",
       "age": 23,
       "nat": "DEN",
       "num": 19
      },
      {
       "n": "Lorenzo Lucca",
       "pos": "FW",
       "age": 26,
       "nat": "ITA",
       "num": 20
      },
      {
       "n": "Matteo Politano",
       "pos": "FW",
       "age": 33,
       "nat": "ITA",
       "num": 21
      },
      {
       "n": "Giovane",
       "pos": "FW",
       "age": 23,
       "nat": "BRA",
       "num": 23
      },
      {
       "n": "Alisson Santos",
       "pos": "FW",
       "age": 24,
       "nat": "BRA",
       "num": 27
      },
      {
       "n": "Noa Lang",
       "pos": "FW",
       "age": 27,
       "nat": "NED",
       "num": 70
      }
     ]
    },
    {
     "id": "parma",
     "name": "Parma",
     "short": "PAR",
     "city": "Parma",
     "stadium": "Stadio Ennio Tardini",
     "cap": 22352,
     "logo": "assets/logos/ita-parma.png",
     "rep": 79,
     "colors": [
      "#FFFFFF",
      "#FFD200"
     ],
     "players": [
      {
       "n": "Simone Ghidotti",
       "pos": "GK",
       "age": 26,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Giovanni Daffara",
       "pos": "GK",
       "age": 22,
       "nat": "ITA",
       "num": 30
      },
      {
       "n": "Edoardo Corvi",
       "pos": "GK",
       "age": 25,
       "nat": "ITA",
       "num": 40
      },
      {
       "n": "Abdoulaye Ndiaye",
       "pos": "DF",
       "age": 24,
       "nat": "SEN",
       "num": 3
      },
      {
       "n": "Lautaro Valenti",
       "pos": "DF",
       "age": 27,
       "nat": "ARG",
       "num": 5
      },
      {
       "n": "Emanuele Valeri",
       "pos": "DF",
       "age": 28,
       "nat": "ITA",
       "num": 14
      },
      {
       "n": "Enrico Delprato",
       "pos": "DF",
       "age": 27,
       "nat": "ITA",
       "num": 15
      },
      {
       "n": "Sascha Britschgi",
       "pos": "DF",
       "age": 20,
       "nat": "SUI",
       "num": 27
      },
      {
       "n": "Franco Carboni",
       "pos": "DF",
       "age": 23,
       "nat": "ARG",
       "num": 29
      },
      {
       "n": "Diego Carlos",
       "pos": "DF",
       "age": 33,
       "nat": "BRA",
       "num": 34
      },
      {
       "n": "Mariano Troilo",
       "pos": "DF",
       "age": 23,
       "nat": "ARG",
       "num": 37
      },
      {
       "n": "Dominik Drobnič",
       "pos": "DF",
       "age": 19,
       "nat": "SVN",
       "num": 72
      },
      {
       "n": "Vincent Sierro",
       "pos": "MF",
       "age": 31,
       "nat": "SUI",
       "num": 4
      },
      {
       "n": "Benjamin Cremaschi",
       "pos": "MF",
       "age": 21,
       "nat": "USA",
       "num": 8
      },
      {
       "n": "Adrián Bernabé",
       "pos": "MF",
       "age": 25,
       "nat": "ESP",
       "num": 10
      },
      {
       "n": "Mandela Keita",
       "pos": "MF",
       "age": 24,
       "nat": "BEL",
       "num": 16
      },
      {
       "n": "Christian Ordóñez",
       "pos": "MF",
       "age": 22,
       "nat": "ARG",
       "num": 32
      },
      {
       "n": "Hans Nicolussi Caviglia",
       "pos": "MF",
       "age": 26,
       "nat": "ITA",
       "num": 41
      },
      {
       "n": "Abdou-Salam Konate",
       "pos": "MF",
       "age": 20,
       "nat": "SEN",
       "num": 47
      },
      {
       "n": "Simone Lontani",
       "pos": "MF",
       "age": 18,
       "nat": "ITA",
       "num": 76
      },
      {
       "n": "Giovanni Fabbian",
       "pos": "MF",
       "age": 23,
       "nat": "ITA",
       "num": 80
      },
      {
       "n": "Ousmane Diallo",
       "pos": "FW",
       "age": 19,
       "nat": "ESP",
       "num": 7
      },
      {
       "n": "David Romero",
       "pos": "FW",
       "age": 23,
       "nat": "ARG",
       "num": 9
      },
      {
       "n": "Pontus Almqvist",
       "pos": "FW",
       "age": 27,
       "nat": "SWE",
       "num": 11
      },
      {
       "n": "El Bilal Touré",
       "pos": "FW",
       "age": 25,
       "nat": "MLI",
       "num": 19
      },
      {
       "n": "Matija Frigan",
       "pos": "FW",
       "age": 23,
       "nat": "CRO",
       "num": 20
      },
      {
       "n": "Nesta Elphege",
       "pos": "FW",
       "age": 25,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Thomás de Martis",
       "pos": "FW",
       "age": 18,
       "nat": "ARG",
       "num": 25
      }
     ]
    },
    {
     "id": "roma",
     "name": "Roma",
     "short": "ROM",
     "city": "Rome",
     "stadium": "Stadio Olimpico",
     "cap": 70634,
     "logo": "assets/logos/ita-roma.png",
     "rep": 86,
     "colors": [
      "#8E1F2F",
      "#F0BC42"
     ],
     "players": [
      {
       "n": "Devis Vásquez",
       "pos": "GK",
       "age": 28,
       "nat": "COL",
       "num": 32
      },
      {
       "n": "Giorgio De Marzi",
       "pos": "GK",
       "age": 19,
       "nat": "USA",
       "num": 70
      },
      {
       "n": "Pierluigi Gollini",
       "pos": "GK",
       "age": 31,
       "nat": "ITA",
       "num": 95
      },
      {
       "n": "Mile Svilar",
       "pos": "GK",
       "age": 27,
       "nat": "SRB",
       "num": 99
      },
      {
       "n": "Devyne Rensch",
       "pos": "DF",
       "age": 23,
       "nat": "NED",
       "num": 2
      },
      {
       "n": "Konstantinos Koulierakis",
       "pos": "DF",
       "age": 23,
       "nat": "GRE",
       "num": 3
      },
      {
       "n": "Evan Ndicka",
       "pos": "DF",
       "age": 27,
       "nat": "CIV",
       "num": 5
      },
      {
       "n": "Nahuel Molina",
       "pos": "DF",
       "age": 28,
       "nat": "ARG",
       "num": 20
      },
      {
       "n": "Mario Hermoso",
       "pos": "DF",
       "age": 31,
       "nat": "ESP",
       "num": 22
      },
      {
       "n": "Gianluca Mancini",
       "pos": "DF",
       "age": 30,
       "nat": "ITA",
       "num": 23
      },
      {
       "n": "Leonardo Balerdi",
       "pos": "DF",
       "age": 27,
       "nat": "ARG",
       "num": 26
      },
      {
       "n": "Wesley",
       "pos": "DF",
       "age": 23,
       "nat": "BRA",
       "num": 43
      },
      {
       "n": "Emanuele Lulli",
       "pos": "DF",
       "age": 19,
       "nat": "ITA",
       "num": 77
      },
      {
       "n": "Daniele Ghilardi",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 87
      },
      {
       "n": "Bryan Cristante",
       "pos": "MF",
       "age": 31,
       "nat": "ITA",
       "num": 4
      },
      {
       "n": "Lorenzo Pellegrini",
       "pos": "MF",
       "age": 30,
       "nat": "ITA",
       "num": 7
      },
      {
       "n": "Marten de Roon",
       "pos": "MF",
       "age": 35,
       "nat": "NED",
       "num": 15
      },
      {
       "n": "Manu Koné",
       "pos": "MF",
       "age": 25,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Niccolò Pisilli",
       "pos": "MF",
       "age": 22,
       "nat": "ITA",
       "num": 61
      },
      {
       "n": "Rodrigo Mora",
       "pos": "MF",
       "age": 19,
       "nat": "POR",
       "num": 86
      },
      {
       "n": "Santiago Castro",
       "pos": "FW",
       "age": 22,
       "nat": "ARG",
       "num": 9
      },
      {
       "n": "Donyell Malen",
       "pos": "FW",
       "age": 27,
       "nat": "NED",
       "num": 14
      },
      {
       "n": "Matías Soulé",
       "pos": "FW",
       "age": 23,
       "nat": "ARG",
       "num": 18
      },
      {
       "n": "Paulo Dybala",
       "pos": "FW",
       "age": 33,
       "nat": "ARG",
       "num": 21
      },
      {
       "n": "Antonio Arena",
       "pos": "FW",
       "age": 17,
       "nat": "ITA",
       "num": 68
      }
     ]
    },
    {
     "id": "sassuolo",
     "name": "Sassuolo",
     "short": "SAS",
     "city": "Reggio Emilia",
     "stadium": "Mapei Stadium – Città del Tricolore",
     "cap": 21515,
     "logo": "assets/logos/ita-sassuolo.png",
     "rep": 78,
     "colors": [
      "#00A752",
      "#000000"
     ],
     "players": [
      {
       "n": "Giacomo Satalino",
       "pos": "GK",
       "age": 27,
       "nat": "ITA",
       "num": 12
      },
      {
       "n": "Lorenzo Nyarko",
       "pos": "GK",
       "age": null,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Arijanet Muric",
       "pos": "GK",
       "age": 28,
       "nat": "KOS",
       "num": 49
      },
      {
       "n": "Stefano Turati",
       "pos": "GK",
       "age": 25,
       "nat": "ITA",
       "num": 80
      },
      {
       "n": "Josh Doig",
       "pos": "DF",
       "age": 24,
       "nat": "SCO",
       "num": 3
      },
      {
       "n": "Fali Candé",
       "pos": "DF",
       "age": 28,
       "nat": "GNB",
       "num": 5
      },
      {
       "n": "Sebastian Walukiewicz",
       "pos": "DF",
       "age": 26,
       "nat": "POL",
       "num": 6
      },
      {
       "n": "Duje Ćaleta-Car",
       "pos": "DF",
       "age": 30,
       "nat": "CRO",
       "num": 15
      },
      {
       "n": "Fedde Leysen",
       "pos": "DF",
       "age": 23,
       "nat": "BEL",
       "num": 16
      },
      {
       "n": "Ignace Van Der Brempt",
       "pos": "DF",
       "age": 24,
       "nat": "BEL",
       "num": 20
      },
      {
       "n": "Jay Idzes",
       "pos": "DF",
       "age": 26,
       "nat": "IDN",
       "num": 21
      },
      {
       "n": "Cas Odenthal",
       "pos": "DF",
       "age": 26,
       "nat": "NED",
       "num": 26
      },
      {
       "n": "Yeferson Paz",
       "pos": "DF",
       "age": 24,
       "nat": "COL",
       "num": 27
      },
      {
       "n": "Rafa Obrador",
       "pos": "DF",
       "age": 22,
       "nat": "ESP",
       "num": 33
      },
      {
       "n": "Giorgio Vezzosi",
       "pos": "DF",
       "age": null,
       "nat": "ITA",
       "num": 36
      },
      {
       "n": "Simone Cinquegrano",
       "pos": "DF",
       "age": 22,
       "nat": "ITA",
       "num": 46
      },
      {
       "n": "Andrea Ghion",
       "pos": "MF",
       "age": 26,
       "nat": "ITA",
       "num": 8
      },
      {
       "n": "Daniel Boloca",
       "pos": "MF",
       "age": 28,
       "nat": "ROU",
       "num": 11
      },
      {
       "n": "Vasilije Adžić",
       "pos": "MF",
       "age": 20,
       "nat": "MNE",
       "num": 17
      },
      {
       "n": "Nemanja Matić",
       "pos": "MF",
       "age": 38,
       "nat": "SRB",
       "num": 18
      },
      {
       "n": "Luca Lipani",
       "pos": "MF",
       "age": 21,
       "nat": "ITA",
       "num": 35
      },
      {
       "n": "Kristian Thorstvedt",
       "pos": "MF",
       "age": 27,
       "nat": "NOR",
       "num": 42
      },
      {
       "n": "Darryl Bakola",
       "pos": "MF",
       "age": 19,
       "nat": "FRA",
       "num": 50
      },
      {
       "n": "Ibrahim Sulemana",
       "pos": "MF",
       "age": 23,
       "nat": "GHA",
       "num": 55
      },
      {
       "n": "Ismaël Koné",
       "pos": "MF",
       "age": 24,
       "nat": "CAN",
       "num": 90
      },
      {
       "n": "Cristian Volpato",
       "pos": "FW",
       "age": 23,
       "nat": "AUS",
       "num": 7
      },
      {
       "n": "Kieron Bowie",
       "pos": "FW",
       "age": 24,
       "nat": "SCO",
       "num": 9
      },
      {
       "n": "Domenico Berardi",
       "pos": "FW",
       "age": 32,
       "nat": "ITA",
       "num": 10
      },
      {
       "n": "Laurs Skjellerup",
       "pos": "FW",
       "age": 24,
       "nat": "DEN",
       "num": 19
      },
      {
       "n": "Benja Domínguez",
       "pos": "FW",
       "age": 23,
       "nat": "ARG",
       "num": 25
      },
      {
       "n": "Armand Laurienté",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 45
      },
      {
       "n": "Nicholas Pierini",
       "pos": "FW",
       "age": 28,
       "nat": "ITA",
       "num": 77
      },
      {
       "n": "Sebastiano Esposito",
       "pos": "FW",
       "age": 24,
       "nat": "ITA",
       "num": 94
      }
     ]
    },
    {
     "id": "torino",
     "name": "Torino",
     "short": "TOR",
     "city": "Turin",
     "stadium": "Stadio Olimpico Grande Torino",
     "cap": 28177,
     "logo": "assets/logos/ita-torino.png",
     "rep": 80,
     "colors": [
      "#8A1538",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Lucas Perri",
       "pos": "GK",
       "age": 29,
       "nat": "BRA",
       "num": 20
      },
      {
       "n": "Diego Mascardi",
       "pos": "GK",
       "age": 20,
       "nat": "ITA",
       "num": 26
      },
      {
       "n": "Lapo Siviero",
       "pos": "GK",
       "age": null,
       "nat": "ITA",
       "num": 76
      },
      {
       "n": "Franco Israel",
       "pos": "GK",
       "age": 26,
       "nat": "URU",
       "num": 81
      },
      {
       "n": "Nathan Patterson",
       "pos": "DF",
       "age": 25,
       "nat": "SCO",
       "num": 2
      },
      {
       "n": "Cristiano Biraghi",
       "pos": "DF",
       "age": 34,
       "nat": "ITA",
       "num": 3
      },
      {
       "n": "Eray Cömert",
       "pos": "DF",
       "age": 28,
       "nat": "SUI",
       "num": 5
      },
      {
       "n": "Ricardo Rodriguez",
       "pos": "DF",
       "age": 34,
       "nat": "SUI",
       "num": 13
      },
      {
       "n": "Pietro Comuzzo",
       "pos": "DF",
       "age": 21,
       "nat": "ITA",
       "num": 15
      },
      {
       "n": "Saúl Coco",
       "pos": "DF",
       "age": 27,
       "nat": "EQG",
       "num": 23
      },
      {
       "n": "Niccolò Fortini",
       "pos": "DF",
       "age": 20,
       "nat": "ITA",
       "num": 29
      },
      {
       "n": "Ardian Ismajli",
       "pos": "DF",
       "age": 30,
       "nat": "ALB",
       "num": 44
      },
      {
       "n": "Rafik Belghali",
       "pos": "DF",
       "age": 24,
       "nat": "ALG",
       "num": 45
      },
      {
       "n": "Emirhan İlkhan",
       "pos": "MF",
       "age": 22,
       "nat": "TUR",
       "num": 6
      },
      {
       "n": "Rolando Mandragora",
       "pos": "MF",
       "age": 29,
       "nat": "ITA",
       "num": 8
      },
      {
       "n": "Nikola Vlašić",
       "pos": "MF",
       "age": 29,
       "nat": "CRO",
       "num": 10
      },
      {
       "n": "Daniel Bragança",
       "pos": "MF",
       "age": 27,
       "nat": "POR",
       "num": 21
      },
      {
       "n": "Cesare Casadei",
       "pos": "MF",
       "age": 23,
       "nat": "ITA",
       "num": 22
      },
      {
       "n": "Kian Fitz-Jim",
       "pos": "MF",
       "age": 23,
       "nat": "NED",
       "num": 28
      },
      {
       "n": "Gvidas Gineitis",
       "pos": "MF",
       "age": 22,
       "nat": "LTU",
       "num": 66
      },
      {
       "n": "Alessio Cacciamani",
       "pos": "MF",
       "age": 19,
       "nat": "ITA",
       "num": 77
      },
      {
       "n": "Andrea Luongo",
       "pos": "MF",
       "age": null,
       "nat": "ITA",
       "num": 79
      },
      {
       "n": "Zakaria Aboukhlal",
       "pos": "FW",
       "age": 26,
       "nat": "MAR",
       "num": 7
      },
      {
       "n": "Pietro Pellegri",
       "pos": "FW",
       "age": 25,
       "nat": "ITA",
       "num": 9
      },
      {
       "n": "Gaetano Oristanio",
       "pos": "FW",
       "age": 24,
       "nat": "ITA",
       "num": 11
      },
      {
       "n": "Sandro Kulenović",
       "pos": "FW",
       "age": 27,
       "nat": "CRO",
       "num": 17
      },
      {
       "n": "Giovanni Simeone",
       "pos": "FW",
       "age": 31,
       "nat": "ARG",
       "num": 18
      },
      {
       "n": "Ché Adams",
       "pos": "FW",
       "age": 30,
       "nat": "SCO",
       "num": 19
      },
      {
       "n": "Duván Zapata",
       "pos": "FW",
       "age": 35,
       "nat": "COL",
       "num": 91
      }
     ]
    },
    {
     "id": "udinese",
     "name": "Udinese",
     "short": "UDI",
     "city": "Udine",
     "stadium": "Bluenergy Stadium",
     "cap": 25132,
     "logo": "assets/logos/ita-udinese.png",
     "rep": 79,
     "colors": [
      "#000000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Maduka Okoye",
       "pos": "GK",
       "age": 27,
       "nat": "NGA",
       "num": 40
      },
      {
       "n": "Bartosz Mrozek",
       "pos": "GK",
       "age": 26,
       "nat": "POL",
       "num": 41
      },
      {
       "n": "Daniele Padelli",
       "pos": "GK",
       "age": 41,
       "nat": "ITA",
       "num": 93
      },
      {
       "n": "David Alaba",
       "pos": "DF",
       "age": 34,
       "nat": "AUT",
       "num": 5
      },
      {
       "n": "Hassane Kamara",
       "pos": "DF",
       "age": 32,
       "nat": "CIV",
       "num": 11
      },
      {
       "n": "Nicolò Bertola",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 13
      },
      {
       "n": "James Abankwah",
       "pos": "DF",
       "age": 22,
       "nat": "IRL",
       "num": 14
      },
      {
       "n": "Matteo Palma",
       "pos": "DF",
       "age": 18,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Juan David Arizala",
       "pos": "DF",
       "age": 21,
       "nat": "COL",
       "num": 20
      },
      {
       "n": "Mërgim Vojvoda",
       "pos": "DF",
       "age": 31,
       "nat": "KOS",
       "num": 23
      },
      {
       "n": "Christian Kabasele",
       "pos": "DF",
       "age": 35,
       "nat": "BEL",
       "num": 27
      },
      {
       "n": "Oumar Solet",
       "pos": "DF",
       "age": 26,
       "nat": "CIV",
       "num": 28
      },
      {
       "n": "Alessandro Zanoli",
       "pos": "DF",
       "age": 26,
       "nat": "ITA",
       "num": 59
      },
      {
       "n": "Enzo Ebosse",
       "pos": "DF",
       "age": 27,
       "nat": "CMR",
       "num": 77
      },
      {
       "n": "Sandi Lovrić",
       "pos": "MF",
       "age": 28,
       "nat": "SVN",
       "num": 4
      },
      {
       "n": "Oier Zarraga",
       "pos": "MF",
       "age": 27,
       "nat": "ESP",
       "num": 6
      },
      {
       "n": "Jesper Karlström",
       "pos": "MF",
       "age": 31,
       "nat": "SWE",
       "num": 8
      },
      {
       "n": "Jakub Piotrowski",
       "pos": "MF",
       "age": 29,
       "nat": "POL",
       "num": 24
      },
      {
       "n": "Giorgi Chakvetadze",
       "pos": "MF",
       "age": 27,
       "nat": "GEO",
       "num": 30
      },
      {
       "n": "Jurgen Ekkelenkamp",
       "pos": "MF",
       "age": 26,
       "nat": "NED",
       "num": 32
      },
      {
       "n": "Lennon Miller",
       "pos": "MF",
       "age": 20,
       "nat": "SCO",
       "num": 38
      },
      {
       "n": "Unai Gómez",
       "pos": "MF",
       "age": 23,
       "nat": "ESP",
       "num": 46
      },
      {
       "n": "Idrissa Gueye",
       "pos": "FW",
       "age": 20,
       "nat": "SEN",
       "num": 7
      },
      {
       "n": "Keinan Davis",
       "pos": "FW",
       "age": 28,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Nicolò Zaniolo",
       "pos": "FW",
       "age": 27,
       "nat": "ITA",
       "num": 10
      },
      {
       "n": "Vakoun Bayo",
       "pos": "FW",
       "age": 29,
       "nat": "CIV",
       "num": 15
      },
      {
       "n": "Giulio Vinciati",
       "pos": "FW",
       "age": null,
       "nat": "ITA",
       "num": 45
      },
      {
       "n": "Lazar Jovanović",
       "pos": "FW",
       "age": 20,
       "nat": "SRB",
       "num": 91
      }
     ]
    },
    {
     "id": "venezia",
     "name": "Venezia",
     "short": "VEN",
     "city": "Venice",
     "stadium": "Stadio Pier Luigi Penzo",
     "cap": 12048,
     "logo": "assets/logos/ita-venezia.png",
     "rep": 76,
     "colors": [
      "#F26522",
      "#008752"
     ],
     "players": [
      {
       "n": "Filip Stanković",
       "pos": "GK",
       "age": 24,
       "nat": "SRB",
       "num": 1
      },
      {
       "n": "Matteo Grandi",
       "pos": "GK",
       "age": 34,
       "nat": "ITA",
       "num": 23
      },
      {
       "n": "Alessio Pozzi",
       "pos": "GK",
       "age": null,
       "nat": "ITA",
       "num": 28
      },
      {
       "n": "Lorenzo Montipò",
       "pos": "GK",
       "age": 30,
       "nat": "ITA",
       "num": 96
      },
      {
       "n": "Matías Moreno",
       "pos": "DF",
       "age": 23,
       "nat": "ARG",
       "num": 2
      },
      {
       "n": "Joël Schingtienne",
       "pos": "DF",
       "age": 24,
       "nat": "BEL",
       "num": 3
      },
      {
       "n": "Bartol Franjić",
       "pos": "DF",
       "age": 26,
       "nat": "CRO",
       "num": 4
      },
      {
       "n": "Ridgeciano Haps",
       "pos": "DF",
       "age": 33,
       "nat": "SUR",
       "num": 5
      },
      {
       "n": "Thierry Correia",
       "pos": "DF",
       "age": 27,
       "nat": "POR",
       "num": 14
      },
      {
       "n": "Juan Jesus",
       "pos": "DF",
       "age": 35,
       "nat": "BRA",
       "num": 15
      },
      {
       "n": "Rufai Mohammed",
       "pos": "DF",
       "age": 20,
       "nat": "GHA",
       "num": 16
      },
      {
       "n": "Armel Bella-Kotchap",
       "pos": "DF",
       "age": 25,
       "nat": "GER",
       "num": 17
      },
      {
       "n": "Antoine Hainaut",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Richie Sagrado",
       "pos": "DF",
       "age": 22,
       "nat": "BEL",
       "num": 20
      },
      {
       "n": "Redouane Halhal",
       "pos": "DF",
       "age": 23,
       "nat": "MAR",
       "num": 25
      },
      {
       "n": "Marin Šverko",
       "pos": "DF",
       "age": 28,
       "nat": "CRO",
       "num": 33
      },
      {
       "n": "Pasquale Mazzocchi",
       "pos": "DF",
       "age": 31,
       "nat": "ITA",
       "num": 70
      },
      {
       "n": "Ale Gomes",
       "pos": "DF",
       "age": 18,
       "nat": "ESP",
       "num": 95
      },
      {
       "n": "Gianluca Busio",
       "pos": "MF",
       "age": 24,
       "nat": "USA",
       "num": 6
      },
      {
       "n": "Lamine Fanne",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Simon Sohm",
       "pos": "MF",
       "age": 25,
       "nat": "SUI",
       "num": 19
      },
      {
       "n": "Þórir Jóhann Helgason",
       "pos": "MF",
       "age": 26,
       "nat": "ISL",
       "num": 21
      },
      {
       "n": "Toma Bašić",
       "pos": "MF",
       "age": 30,
       "nat": "CRO",
       "num": 26
      },
      {
       "n": "Matteo Dagasso",
       "pos": "MF",
       "age": 22,
       "nat": "ITA",
       "num": 30
      },
      {
       "n": "Alfred Duncan",
       "pos": "MF",
       "age": 33,
       "nat": "GHA",
       "num": 32
      },
      {
       "n": "Lorenzo Berardi",
       "pos": "MF",
       "age": null,
       "nat": "ITA",
       "num": 36
      },
      {
       "n": "Simone Panada",
       "pos": "MF",
       "age": 24,
       "nat": "ITA",
       "num": 55
      },
      {
       "n": "Kornel Lisman",
       "pos": "MF",
       "age": 20,
       "nat": "POL",
       "num": 56
      },
      {
       "n": "Kike Pérez",
       "pos": "MF",
       "age": 29,
       "nat": "ESP",
       "num": 71
      },
      {
       "n": "Toni Fernández",
       "pos": "MF",
       "age": 18,
       "nat": "ESP",
       "num": 77
      },
      {
       "n": "Albion Rrahmani",
       "pos": "FW",
       "age": 26,
       "nat": "KVX",
       "num": 7
      },
      {
       "n": "Andrea Adorante",
       "pos": "FW",
       "age": 26,
       "nat": "ITA",
       "num": 9
      },
      {
       "n": "John Yeboah",
       "pos": "FW",
       "age": 26,
       "nat": "ECU",
       "num": 10
      },
      {
       "n": "Lion Lauberbach",
       "pos": "FW",
       "age": 28,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Akor Adams",
       "pos": "FW",
       "age": 26,
       "nat": "NGA",
       "num": 45
      }
     ]
    }
   ]
  },
  {
   "id": "ger",
   "name": "Jerman",
   "currency": "EUR",
   "rate": 18200,
   "league": {
    "id": "ger1",
    "name": "Bundesliga",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 99,
    "u21Rule": "Tanpa batas skuad; min. 12 pemain Jerman berlisensi dan pemain binaan lokal wajib terdaftar",
    "transferWindows": [
     [
      7,
      1,
      9,
      1
     ],
     [
      1,
      1,
      2,
      2
     ]
    ],
    "squadLimit": 99,
    "promo": 0,
    "releg": 2,
    "continental": {
     "ucl": 4,
     "uel": 1,
     "uecl": 1
    }
   },
   "clubs": [
    {
     "id": "augsburg",
     "name": "FC Augsburg",
     "short": "AUG",
     "city": "Augsburg",
     "stadium": "WWK Arena",
     "cap": 30660,
     "logo": "assets/logos/ger-augsburg.png",
     "rep": 79,
     "colors": [
      "#BA3733",
      "#46714D"
     ],
     "players": [
      {
       "n": "Finn Dahmen",
       "pos": "GK",
       "age": 28,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Nediljko Labrović",
       "pos": "GK",
       "age": 27,
       "nat": "CRO",
       "num": 22
      },
      {
       "n": "Tom Wisbereit",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 48
      },
      {
       "n": "Calvin Brackelmann",
       "pos": "DF",
       "age": 27,
       "nat": "GER",
       "num": 2
      },
      {
       "n": "Chrislain Matsima",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Jeffrey Gouweleeuw",
       "pos": "DF",
       "age": 35,
       "nat": "NED",
       "num": 6
      },
      {
       "n": "Seol Young-woo",
       "pos": "DF",
       "age": 28,
       "nat": "KOR",
       "num": 7
      },
      {
       "n": "Hennes Behrens",
       "pos": "DF",
       "age": 21,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Marius Wolf",
       "pos": "DF",
       "age": 31,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Juma Bah",
       "pos": "DF",
       "age": 20,
       "nat": "SLE",
       "num": 35
      },
      {
       "n": "Noahkai Banks",
       "pos": "DF",
       "age": 20,
       "nat": "GER",
       "num": 40
      },
      {
       "n": "Han-Noah Massengo",
       "pos": "MF",
       "age": 25,
       "nat": "FRA",
       "num": 4
      },
      {
       "n": "Sima Suso",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Mert Kömür",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Yannik Keitel",
       "pos": "MF",
       "age": 26,
       "nat": "GER",
       "num": 14
      },
      {
       "n": "Tim Breithaupt",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 18
      },
      {
       "n": "Robin Fellhauer",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Alexis Claude-Maurice",
       "pos": "MF",
       "age": 28,
       "nat": "FRA",
       "num": 20
      },
      {
       "n": "Arijon Ibrahimović",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Anton Kade",
       "pos": "MF",
       "age": 22,
       "nat": "GER",
       "num": 30
      },
      {
       "n": "Fabian Rieder",
       "pos": "MF",
       "age": 24,
       "nat": "SUI",
       "num": 32
      },
      {
       "n": "Tim Schnitzer",
       "pos": "MF",
       "age": 18,
       "nat": "GER",
       "num": 37
      },
      {
       "n": "Mahmut Küçükşahin",
       "pos": "MF",
       "age": 22,
       "nat": "TUR",
       "num": 42
      },
      {
       "n": "Rodrigo Ribeiro",
       "pos": "FW",
       "age": 21,
       "nat": "POR",
       "num": 9
      },
      {
       "n": "Michael Gregoritsch",
       "pos": "FW",
       "age": 32,
       "nat": "AUT",
       "num": 11
      },
      {
       "n": "Steve Mounié",
       "pos": "FW",
       "age": 32,
       "nat": "BEN",
       "num": 15
      },
      {
       "n": "Faik Sakar",
       "pos": "FW",
       "age": 18,
       "nat": "GER",
       "num": 23
      },
      {
       "n": "Uchenna Ogundu",
       "pos": "FW",
       "age": 20,
       "nat": "NGR",
       "num": 39
      }
     ]
    },
    {
     "id": "union-berlin",
     "name": "Union Berlin",
     "short": "FCU",
     "city": "Berlin",
     "stadium": "Stadion An der Alten Försterei",
     "cap": 22012,
     "logo": "assets/logos/ger-union-berlin.png",
     "rep": 81,
     "colors": [
      "#EB1923",
      "#FFF200"
     ],
     "players": [
      {
       "n": "Frederik Rønnow",
       "pos": "GK",
       "age": 34,
       "nat": "DEN",
       "num": 1
      },
      {
       "n": "Carl Klaus",
       "pos": "GK",
       "age": 32,
       "nat": "GER",
       "num": 25
      },
      {
       "n": "Matheo Raab",
       "pos": "GK",
       "age": 28,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Felix Uduokhai",
       "pos": "DF",
       "age": 29,
       "nat": "GER",
       "num": 2
      },
      {
       "n": "Andrik Markgraf",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 3
      },
      {
       "n": "Zeno Van Den Bosch",
       "pos": "DF",
       "age": 23,
       "nat": "BEL",
       "num": 4
      },
      {
       "n": "Marvin Friedrich",
       "pos": "DF",
       "age": 31,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Leopold Querfeld",
       "pos": "DF",
       "age": 23,
       "nat": "AUT",
       "num": 14
      },
      {
       "n": "Tom Rothe",
       "pos": "DF",
       "age": 22,
       "nat": "GER",
       "num": 15
      },
      {
       "n": "Derrick Köhn",
       "pos": "DF",
       "age": 27,
       "nat": "GHA",
       "num": 17
      },
      {
       "n": "Josip Juranović",
       "pos": "DF",
       "age": 31,
       "nat": "CRO",
       "num": 18
      },
      {
       "n": "Christopher Trimmel",
       "pos": "DF",
       "age": 39,
       "nat": "AUT",
       "num": 28
      },
      {
       "n": "Stanley Nsoki",
       "pos": "DF",
       "age": 27,
       "nat": "FRA",
       "num": 34
      },
      {
       "n": "Aljoscha Kemlein",
       "pos": "MF",
       "age": 22,
       "nat": "GER",
       "num": 6
      },
      {
       "n": "Rani Khedira",
       "pos": "MF",
       "age": 32,
       "nat": "TUN",
       "num": 8
      },
      {
       "n": "Jeong Woo-yeong",
       "pos": "MF",
       "age": 27,
       "nat": "KOR",
       "num": 11
      },
      {
       "n": "András Schäfer",
       "pos": "MF",
       "age": 27,
       "nat": "HUN",
       "num": 13
      },
      {
       "n": "Janik Haberer",
       "pos": "MF",
       "age": 32,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Michel Aebischer",
       "pos": "MF",
       "age": 29,
       "nat": "SUI",
       "num": 20
      },
      {
       "n": "Tim Skarke",
       "pos": "MF",
       "age": 30,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Robert Skov",
       "pos": "MF",
       "age": 30,
       "nat": "DEN",
       "num": 24
      },
      {
       "n": "Kastriot Imeri",
       "pos": "MF",
       "age": 26,
       "nat": "SUI",
       "num": 30
      },
      {
       "n": "Linus Güther",
       "pos": "MF",
       "age": 16,
       "nat": "GER",
       "num": 49
      },
      {
       "n": "Oliver Burke",
       "pos": "FW",
       "age": 29,
       "nat": "SCO",
       "num": 7
      },
      {
       "n": "Livan Burcu",
       "pos": "FW",
       "age": 22,
       "nat": "TUR",
       "num": 9
      },
      {
       "n": "Andrej Ilić",
       "pos": "FW",
       "age": 26,
       "nat": "SRB",
       "num": 23
      },
      {
       "n": "Marin Ljubičić",
       "pos": "FW",
       "age": 24,
       "nat": "CRO",
       "num": 27
      },
      {
       "n": "Emmanuel Latte Lath",
       "pos": "FW",
       "age": 27,
       "nat": "CIV",
       "num": 29
      },
      {
       "n": "Mekhi Gray",
       "pos": "FW",
       "age": 19,
       "nat": "JAM",
       "num": 32
      },
      {
       "n": "Julien Friedrich",
       "pos": "FW",
       "age": null,
       "nat": "GER",
       "num": 38
      }
     ]
    },
    {
     "id": "werder-bremen",
     "name": "Werder Bremen",
     "short": "SVW",
     "city": "Bremen",
     "stadium": "Weserstadion",
     "cap": 42100,
     "logo": "assets/logos/ger-werder-bremen.png",
     "rep": 80,
     "colors": [
      "#1D9053",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Karl Hein",
       "pos": "GK",
       "age": 24,
       "nat": "EST",
       "num": 1
      },
      {
       "n": "Markus Kolke",
       "pos": "GK",
       "age": 36,
       "nat": "GER",
       "num": 25
      },
      {
       "n": "Alexander Schlager",
       "pos": "GK",
       "age": 30,
       "nat": "AUT",
       "num": 30
      },
      {
       "n": "Stefan Smarkalev",
       "pos": "GK",
       "age": 19,
       "nat": "BUL",
       "num": 37
      },
      {
       "n": "Olivier Deman",
       "pos": "DF",
       "age": 26,
       "nat": "BEL",
       "num": 2
      },
      {
       "n": "Oskar Wójcik",
       "pos": "DF",
       "age": 23,
       "nat": "POL",
       "num": 3
      },
      {
       "n": "Niklas Stark",
       "pos": "DF",
       "age": 31,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Amos Pieper",
       "pos": "DF",
       "age": 28,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Mitchell Weiser",
       "pos": "DF",
       "age": 32,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Arthur",
       "pos": "DF",
       "age": 23,
       "nat": "BRA",
       "num": 13
      },
      {
       "n": "Moussa N'Diaye",
       "pos": "DF",
       "age": 24,
       "nat": "SEN",
       "num": 16
      },
      {
       "n": "Felix Agu",
       "pos": "DF",
       "age": 27,
       "nat": "NGA",
       "num": 27
      },
      {
       "n": "Marco Friedl",
       "pos": "DF",
       "age": 28,
       "nat": "AUT",
       "num": 32
      },
      {
       "n": "Mick Schmetgens",
       "pos": "DF",
       "age": 19,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Luca Höcker",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 35
      },
      {
       "n": "Mats Heitmann",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 36
      },
      {
       "n": "Jens Stage",
       "pos": "MF",
       "age": 30,
       "nat": "DEN",
       "num": 6
      },
      {
       "n": "Senne Lynen",
       "pos": "MF",
       "age": 27,
       "nat": "BEL",
       "num": 14
      },
      {
       "n": "Ludovit Reis",
       "pos": "MF",
       "age": 26,
       "nat": "SVK",
       "num": 15
      },
      {
       "n": "Eren Dinkçi",
       "pos": "MF",
       "age": 25,
       "nat": "TUR",
       "num": 18
      },
      {
       "n": "Chuki",
       "pos": "MF",
       "age": 22,
       "nat": "ESP",
       "num": 20
      },
      {
       "n": "Dariusz Stalmach",
       "pos": "MF",
       "age": 21,
       "nat": "POL",
       "num": 23
      },
      {
       "n": "Skelly Alvero",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Darwin Soylu",
       "pos": "MF",
       "age": null,
       "nat": "TUR",
       "num": 34
      },
      {
       "n": "Youri Regeer",
       "pos": "MF",
       "age": 23,
       "nat": "NED",
       "num": 44
      },
      {
       "n": "Keke Topp",
       "pos": "FW",
       "age": 22,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Niclas Füllkrug",
       "pos": "FW",
       "age": 33,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Justin Njinmah",
       "pos": "FW",
       "age": 26,
       "nat": "GER",
       "num": 11
      },
      {
       "n": "Marco Grüll",
       "pos": "FW",
       "age": 28,
       "nat": "AUT",
       "num": 17
      },
      {
       "n": "Kenny Quetant",
       "pos": "FW",
       "age": 20,
       "nat": "HAI",
       "num": 19
      },
      {
       "n": "Cedric Itten",
       "pos": "FW",
       "age": 29,
       "nat": "SUI",
       "num": 26
      },
      {
       "n": "Salim Musah",
       "pos": "FW",
       "age": 20,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Paul Erevbenagie",
       "pos": "FW",
       "age": 19,
       "nat": "GER",
       "num": 38
      }
     ]
    },
    {
     "id": "dortmund",
     "name": "Borussia Dortmund",
     "short": "BVB",
     "city": "Dortmund",
     "stadium": "Signal Iduna Park",
     "cap": 81365,
     "logo": "assets/logos/ger-dortmund.png",
     "rep": 89,
     "colors": [
      "#FDE100",
      "#000000"
     ],
     "players": [
      {
       "n": "Gregor Kobel",
       "pos": "GK",
       "age": 29,
       "nat": "SUI",
       "num": 1
      },
      {
       "n": "Patrick Drewes",
       "pos": "GK",
       "age": 33,
       "nat": "GER",
       "num": 30
      },
      {
       "n": "Alexander Meyer",
       "pos": "GK",
       "age": 35,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Waldemar Anton",
       "pos": "DF",
       "age": 30,
       "nat": "GER",
       "num": 3
      },
      {
       "n": "Nico Schlotterbeck",
       "pos": "DF",
       "age": 27,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Ramy Bensebaini",
       "pos": "DF",
       "age": 31,
       "nat": "ALG",
       "num": 5
      },
      {
       "n": "Joane Gadou",
       "pos": "DF",
       "age": 19,
       "nat": "FRA",
       "num": 22
      },
      {
       "n": "Daniel Svensson",
       "pos": "DF",
       "age": 24,
       "nat": "SWE",
       "num": 24
      },
      {
       "n": "Julian Ryerson",
       "pos": "DF",
       "age": 29,
       "nat": "NOR",
       "num": 26
      },
      {
       "n": "Kauã Prates",
       "pos": "DF",
       "age": 18,
       "nat": "BRA",
       "num": 36
      },
      {
       "n": "Filippo Mane",
       "pos": "DF",
       "age": 21,
       "nat": "ITA",
       "num": 39
      },
      {
       "n": "Jan-Luca Riedl",
       "pos": "DF",
       "age": 17,
       "nat": "GER",
       "num": 42
      },
      {
       "n": "Luca Reggiani",
       "pos": "DF",
       "age": 18,
       "nat": "ITA",
       "num": 49
      },
      {
       "n": "Jobe Bellingham",
       "pos": "MF",
       "age": 21,
       "nat": "ENG",
       "num": 7
      },
      {
       "n": "Felix Nmecha",
       "pos": "MF",
       "age": 26,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Maximilian Beier",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 14
      },
      {
       "n": "Carney Chukwuemeka",
       "pos": "MF",
       "age": 23,
       "nat": "AUT",
       "num": 17
      },
      {
       "n": "Ethan Nwaneri",
       "pos": "MF",
       "age": 19,
       "nat": "ENG",
       "num": 18
      },
      {
       "n": "Konstantinos Karetsas",
       "pos": "MF",
       "age": 19,
       "nat": "GRE",
       "num": 19
      },
      {
       "n": "Marcel Sabitzer",
       "pos": "MF",
       "age": 32,
       "nat": "AUT",
       "num": 20
      },
      {
       "n": "Emre Can",
       "pos": "MF",
       "age": 32,
       "nat": "GER",
       "num": 23
      },
      {
       "n": "Joey Veerman",
       "pos": "MF",
       "age": 28,
       "nat": "NED",
       "num": 25
      },
      {
       "n": "Justin Lerma",
       "pos": "MF",
       "age": 18,
       "nat": "ECU",
       "num": 28
      },
      {
       "n": "Enzo dos Santos",
       "pos": "MF",
       "age": 17,
       "nat": "LUX",
       "num": 44
      },
      {
       "n": "Giannis Konstantelias",
       "pos": "MF",
       "age": 23,
       "nat": "GRE",
       "num": 45
      },
      {
       "n": "Mussa Kaba",
       "pos": "MF",
       "age": 18,
       "nat": "GER",
       "num": 48
      },
      {
       "n": "Serhou Guirassy",
       "pos": "FW",
       "age": 30,
       "nat": "GUI",
       "num": 9
      },
      {
       "n": "Fábio Silva",
       "pos": "FW",
       "age": 24,
       "nat": "POR",
       "num": 21
      },
      {
       "n": "Samuele Inácio",
       "pos": "FW",
       "age": 18,
       "nat": "ITA",
       "num": 40
      },
      {
       "n": "Mathis Albert",
       "pos": "FW",
       "age": 17,
       "nat": "USA",
       "num": 41
      }
     ]
    },
    {
     "id": "elversberg",
     "name": "SV Elversberg",
     "short": "ELV",
     "city": "Spiesen-Elversberg",
     "stadium": "Waldstadion an der Kaiserlinde",
     "cap": 10000,
     "logo": "assets/logos/ger-elversberg.png",
     "rep": 74,
     "colors": [
      "#FFFFFF",
      "#000000"
     ],
     "players": [
      {
       "n": "Frank Lehmann",
       "pos": "GK",
       "age": 37,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Elias Etringer",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 12
      },
      {
       "n": "Nicolas Kristof",
       "pos": "GK",
       "age": 27,
       "nat": "AUT",
       "num": 20
      },
      {
       "n": "Tim Boss",
       "pos": "GK",
       "age": 33,
       "nat": "GER",
       "num": 28
      },
      {
       "n": "Nicholas Mickelson",
       "pos": "DF",
       "age": 27,
       "nat": "THA",
       "num": 2
      },
      {
       "n": "Florian Le Joncour",
       "pos": "DF",
       "age": 31,
       "nat": "FRA",
       "num": 3
      },
      {
       "n": "Luis Seifert",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Lukas Pinckert",
       "pos": "DF",
       "age": 26,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Lasse Günther",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Luca Sirch",
       "pos": "DF",
       "age": 27,
       "nat": "GER",
       "num": 26
      },
      {
       "n": "Jan Gyamerah",
       "pos": "DF",
       "age": 31,
       "nat": "GHA",
       "num": 30
      },
      {
       "n": "Maximilian Rohr",
       "pos": "DF",
       "age": 31,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Felix Keidel",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 43
      },
      {
       "n": "Amara Condé",
       "pos": "MF",
       "age": 29,
       "nat": "GUI",
       "num": 6
      },
      {
       "n": "Maurice Krattenmacher",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Łukasz Poręba",
       "pos": "MF",
       "age": 26,
       "nat": "POL",
       "num": 8
      },
      {
       "n": "Noah Darvich",
       "pos": "MF",
       "age": 20,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Raif Adam",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 15
      },
      {
       "n": "Frederik Schmahl",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 17
      },
      {
       "n": "Tom Zimmerschied",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Cole Campbell",
       "pos": "MF",
       "age": 20,
       "nat": "USA",
       "num": 39
      },
      {
       "n": "Francis Onyeka",
       "pos": "MF",
       "age": 19,
       "nat": "GER",
       "num": 40
      },
      {
       "n": "Noel Futkeu",
       "pos": "FW",
       "age": 24,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Luca Pfeiffer",
       "pos": "FW",
       "age": 30,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Luca Schnellbacher",
       "pos": "FW",
       "age": 32,
       "nat": "GER",
       "num": 24
      },
      {
       "n": "Lukas Petkov",
       "pos": "FW",
       "age": 26,
       "nat": "BUL",
       "num": 25
      },
      {
       "n": "David Mokwa",
       "pos": "FW",
       "age": 22,
       "nat": "FRA",
       "num": 42
      }
     ]
    },
    {
     "id": "frankfurt",
     "name": "Eintracht Frankfurt",
     "short": "SGE",
     "city": "Frankfurt",
     "stadium": "Deutsche Bank Park",
     "cap": 59500,
     "logo": "assets/logos/ger-frankfurt.png",
     "rep": 85,
     "colors": [
      "#E1000F",
      "#000000"
     ],
     "players": [
      {
       "n": "Noah Atubolu",
       "pos": "GK",
       "age": 24,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Jens Grahl",
       "pos": "GK",
       "age": 38,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Amil Šiljević",
       "pos": "GK",
       "age": null,
       "nat": "BIH",
       "num": 39
      },
      {
       "n": "Kauã Santos",
       "pos": "GK",
       "age": 23,
       "nat": "BRA",
       "num": 40
      },
      {
       "n": "Elias Baum",
       "pos": "DF",
       "age": 21,
       "nat": "GER",
       "num": 2
      },
      {
       "n": "Lilian Brassier",
       "pos": "DF",
       "age": 27,
       "nat": "TOG",
       "num": 3
      },
      {
       "n": "Robin Koch",
       "pos": "DF",
       "age": 30,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Otávio",
       "pos": "DF",
       "age": 21,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Timothy Chandler",
       "pos": "DF",
       "age": 36,
       "nat": "USA",
       "num": 22
      },
      {
       "n": "Keita Kosugi",
       "pos": "DF",
       "age": 20,
       "nat": "JPN",
       "num": 26
      },
      {
       "n": "Nnamdi Collins",
       "pos": "DF",
       "age": 22,
       "nat": "GER",
       "num": 34
      },
      {
       "n": "Jeremiaha Maluze",
       "pos": "DF",
       "age": 22,
       "nat": "GER",
       "num": 37
      },
      {
       "n": "Oscar Højlund",
       "pos": "MF",
       "age": 21,
       "nat": "DEN",
       "num": 6
      },
      {
       "n": "Farès Chaïbi",
       "pos": "MF",
       "age": 24,
       "nat": "ALG",
       "num": 8
      },
      {
       "n": "Noël Aséko",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 15
      },
      {
       "n": "Niko Iličević",
       "pos": "MF",
       "age": 16,
       "nat": "GER",
       "num": 23
      },
      {
       "n": "Raphael Onyedika",
       "pos": "MF",
       "age": 25,
       "nat": "NGA",
       "num": 25
      },
      {
       "n": "Mario Götze",
       "pos": "MF",
       "age": 34,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Love Arrhov",
       "pos": "MF",
       "age": 18,
       "nat": "SWE",
       "num": 31
      },
      {
       "n": "Ansgar Knauff",
       "pos": "FW",
       "age": 24,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Jonathan Burkardt",
       "pos": "FW",
       "age": 26,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Younes Ebnoutalib",
       "pos": "FW",
       "age": 23,
       "nat": "GER",
       "num": 11
      },
      {
       "n": "Ritsu Dōan",
       "pos": "FW",
       "age": 28,
       "nat": "JPN",
       "num": 20
      },
      {
       "n": "Ayoube Amaimouni",
       "pos": "FW",
       "age": 22,
       "nat": "MAR",
       "num": 29
      },
      {
       "n": "Malik Pimpong",
       "pos": "FW",
       "age": 18,
       "nat": "DEN",
       "num": 35
      },
      {
       "n": "Can Uzun",
       "pos": "FW",
       "age": 21,
       "nat": "TUR",
       "num": 42
      },
      {
       "n": "Jessic Ngankam",
       "pos": "FW",
       "age": 26,
       "nat": "GER",
       "num": 44
      }
     ]
    },
    {
     "id": "freiburg",
     "name": "SC Freiburg",
     "short": "SCF",
     "city": "Freiburg im Breisgau",
     "stadium": "Europa-Park Stadion",
     "cap": 34700,
     "logo": "assets/logos/ger-freiburg.png",
     "rep": 82,
     "colors": [
      "#E2001A",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Mio Backhaus",
       "pos": "GK",
       "age": 22,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Florian Müller",
       "pos": "GK",
       "age": 29,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Jannik Huth",
       "pos": "GK",
       "age": 32,
       "nat": "GER",
       "num": 24
      },
      {
       "n": "Philipp Lienhart",
       "pos": "DF",
       "age": 30,
       "nat": "AUT",
       "num": 3
      },
      {
       "n": "Anthony Jung",
       "pos": "DF",
       "age": 35,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Lukas Kübler",
       "pos": "DF",
       "age": 34,
       "nat": "GER",
       "num": 17
      },
      {
       "n": "Berkay Yılmaz",
       "pos": "DF",
       "age": 21,
       "nat": "TUR",
       "num": 27
      },
      {
       "n": "Matthias Ginter",
       "pos": "DF",
       "age": 32,
       "nat": "GER",
       "num": 28
      },
      {
       "n": "Philipp Treu",
       "pos": "DF",
       "age": 26,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Christian Günter",
       "pos": "DF",
       "age": 33,
       "nat": "GER",
       "num": 30
      },
      {
       "n": "Jordy Makengo",
       "pos": "DF",
       "age": 25,
       "nat": "COD",
       "num": 33
      },
      {
       "n": "Max Rosenfelder",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 37
      },
      {
       "n": "Bruno Ogbus",
       "pos": "DF",
       "age": 21,
       "nat": "SUI",
       "num": 43
      },
      {
       "n": "Patrick Osterhage",
       "pos": "MF",
       "age": 26,
       "nat": "GER",
       "num": 6
      },
      {
       "n": "Maximilian Eggestein",
       "pos": "MF",
       "age": 30,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Yuito Suzuki",
       "pos": "MF",
       "age": 25,
       "nat": "JPN",
       "num": 14
      },
      {
       "n": "Yannik Engelhardt",
       "pos": "MF",
       "age": 25,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Niklas Beste",
       "pos": "MF",
       "age": 27,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Rihito Yamamoto",
       "pos": "MF",
       "age": 25,
       "nat": "JPN",
       "num": 20
      },
      {
       "n": "Florent Muslija",
       "pos": "MF",
       "age": 28,
       "nat": "KVX",
       "num": 23
      },
      {
       "n": "Vincenzo Grifo",
       "pos": "MF",
       "age": 33,
       "nat": "ITA",
       "num": 32
      },
      {
       "n": "Rouven Tarnutzer",
       "pos": "MF",
       "age": null,
       "nat": "SUI",
       "num": 39
      },
      {
       "n": "Derry Scherhant",
       "pos": "FW",
       "age": 24,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Lucas Höler",
       "pos": "FW",
       "age": 32,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Cyriaque Irié",
       "pos": "FW",
       "age": 21,
       "nat": "BFA",
       "num": 22
      },
      {
       "n": "Igor Matanović",
       "pos": "FW",
       "age": 23,
       "nat": "CRO",
       "num": 31
      },
      {
       "n": "Keisuke Gotō",
       "pos": "FW",
       "age": 21,
       "nat": "JPN",
       "num": 42
      }
     ]
    },
    {
     "id": "hamburg",
     "name": "Hamburger SV",
     "short": "HSV",
     "city": "Hamburg",
     "stadium": "Volksparkstadion",
     "cap": 57000,
     "logo": "assets/logos/ger-hamburg.png",
     "rep": 79,
     "colors": [
      "#FFFFFF",
      "#005CA9"
     ],
     "players": [
      {
       "n": "Daniel Heuer Fernandes",
       "pos": "GK",
       "age": 34,
       "nat": "POR",
       "num": 1
      },
      {
       "n": "Sander Tangvik",
       "pos": "GK",
       "age": 24,
       "nat": "NOR",
       "num": 12
      },
      {
       "n": "Elias Lahti",
       "pos": "GK",
       "age": null,
       "nat": "FIN",
       "num": 40
      },
      {
       "n": "Fernando Dickes",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 41
      },
      {
       "n": "David Møller Wolfe",
       "pos": "DF",
       "age": 24,
       "nat": "NOR",
       "num": 3
      },
      {
       "n": "Zakaria El Ouahdi",
       "pos": "DF",
       "age": 24,
       "nat": "MAR",
       "num": 7
      },
      {
       "n": "Warmed Omari",
       "pos": "DF",
       "age": 26,
       "nat": "COM",
       "num": 17
      },
      {
       "n": "Jordan Torunarigha",
       "pos": "DF",
       "age": 29,
       "nat": "NGA",
       "num": 23
      },
      {
       "n": "Miro Muheim",
       "pos": "DF",
       "age": 28,
       "nat": "SUI",
       "num": 28
      },
      {
       "n": "Sebastiaan Bornauw",
       "pos": "DF",
       "age": 27,
       "nat": "BEL",
       "num": 33
      },
      {
       "n": "Louis Lemke",
       "pos": "DF",
       "age": 17,
       "nat": "GER",
       "num": 37
      },
      {
       "n": "Joel Agyekum",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 39
      },
      {
       "n": "Shafiq Nandja",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 43
      },
      {
       "n": "Mario Vušković",
       "pos": "DF",
       "age": 25,
       "nat": "CRO",
       "num": 44
      },
      {
       "n": "Bilal Nadir",
       "pos": "MF",
       "age": 23,
       "nat": "MAR",
       "num": 4
      },
      {
       "n": "Martin Adeline",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Albert Sambi Lokonga",
       "pos": "MF",
       "age": 27,
       "nat": "BEL",
       "num": 6
      },
      {
       "n": "Immanuel Pherai",
       "pos": "MF",
       "age": 25,
       "nat": "SUR",
       "num": 10
      },
      {
       "n": "Albert Grønbæk",
       "pos": "MF",
       "age": 25,
       "nat": "DEN",
       "num": 11
      },
      {
       "n": "Fábio Vieira",
       "pos": "MF",
       "age": 26,
       "nat": "POR",
       "num": 20
      },
      {
       "n": "Nicolai Remberg",
       "pos": "MF",
       "age": 26,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Kofi Amoako",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 22
      },
      {
       "n": "Nicolás Capaldo",
       "pos": "MF",
       "age": 28,
       "nat": "ARG",
       "num": 24
      },
      {
       "n": "Terem Moffi",
       "pos": "FW",
       "age": 27,
       "nat": "NGA",
       "num": 9
      },
      {
       "n": "Yussuf Poulsen",
       "pos": "FW",
       "age": 32,
       "nat": "DEN",
       "num": 15
      },
      {
       "n": "Bakery Jatta",
       "pos": "FW",
       "age": 28,
       "nat": "GAM",
       "num": 18
      },
      {
       "n": "Otto Stange",
       "pos": "FW",
       "age": 19,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Patson Daka",
       "pos": "FW",
       "age": 28,
       "nat": "ZAM",
       "num": 27
      },
      {
       "n": "Alexander Røssing-Lelesiit",
       "pos": "FW",
       "age": 19,
       "nat": "NOR",
       "num": 38
      }
     ]
    },
    {
     "id": "hoffenheim",
     "name": "TSG Hoffenheim",
     "short": "TSG",
     "city": "Sinsheim",
     "stadium": "PreZero Arena",
     "cap": 30150,
     "logo": "assets/logos/ger-hoffenheim.png",
     "rep": 80,
     "colors": [
      "#1961B5",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Oliver Baumann",
       "pos": "GK",
       "age": 36,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Lúkas Petersson",
       "pos": "GK",
       "age": 22,
       "nat": "ISL",
       "num": 36
      },
      {
       "n": "Luca Philipp",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 37
      },
      {
       "n": "Robin Hranáč",
       "pos": "DF",
       "age": 26,
       "nat": "CZE",
       "num": 2
      },
      {
       "n": "Sean Dulic",
       "pos": "DF",
       "age": 21,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Ozan Kabak",
       "pos": "DF",
       "age": 26,
       "nat": "TUR",
       "num": 5
      },
      {
       "n": "Bernardo",
       "pos": "DF",
       "age": 31,
       "nat": "BRA",
       "num": 13
      },
      {
       "n": "Valentin Gendrey",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 15
      },
      {
       "n": "Albian Hajdari",
       "pos": "DF",
       "age": 23,
       "nat": "KOS",
       "num": 21
      },
      {
       "n": "Kōki Machida",
       "pos": "DF",
       "age": 29,
       "nat": "JPN",
       "num": 28
      },
      {
       "n": "Natnael Abraha",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Vladimír Coufal",
       "pos": "DF",
       "age": 34,
       "nat": "CZE",
       "num": 34
      },
      {
       "n": "Mats Rots",
       "pos": "DF",
       "age": 20,
       "nat": "NED",
       "num": 39
      },
      {
       "n": "Leon Avdullahu",
       "pos": "MF",
       "age": 22,
       "nat": "KOS",
       "num": 7
      },
      {
       "n": "Patrick Wimmer",
       "pos": "MF",
       "age": 25,
       "nat": "AUT",
       "num": 8
      },
      {
       "n": "Luis Engelns",
       "pos": "MF",
       "age": 19,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Nathan De Cat",
       "pos": "MF",
       "age": 18,
       "nat": "BEL",
       "num": 17
      },
      {
       "n": "Wouter Burger",
       "pos": "MF",
       "age": 25,
       "nat": "NED",
       "num": 18
      },
      {
       "n": "Bambasé Conté",
       "pos": "MF",
       "age": 23,
       "nat": "GER",
       "num": 20
      },
      {
       "n": "Alexander Prass",
       "pos": "MF",
       "age": 25,
       "nat": "AUT",
       "num": 22
      },
      {
       "n": "Cajetan Lenz",
       "pos": "MF",
       "age": 20,
       "nat": "GER",
       "num": 32
      },
      {
       "n": "Max Moerstedt",
       "pos": "FW",
       "age": 20,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Adam Hložek",
       "pos": "FW",
       "age": 24,
       "nat": "CZE",
       "num": 10
      },
      {
       "n": "Fisnik Asllani",
       "pos": "FW",
       "age": 24,
       "nat": "KOS",
       "num": 11
      },
      {
       "n": "Adam Daghim",
       "pos": "FW",
       "age": 21,
       "nat": "DEN",
       "num": 14
      },
      {
       "n": "Tim Lemperle",
       "pos": "FW",
       "age": 24,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Andrej Kramarić",
       "pos": "FW",
       "age": 35,
       "nat": "CRO",
       "num": 27
      }
     ]
    },
    {
     "id": "koln",
     "name": "1. FC Köln",
     "short": "KOL",
     "city": "Cologne",
     "stadium": "RheinEnergieStadion",
     "cap": 49698,
     "logo": "assets/logos/ger-koln.png",
     "rep": 79,
     "colors": [
      "#FFFFFF",
      "#ED1C24"
     ],
     "players": [
      {
       "n": "Marvin Schwäbe",
       "pos": "GK",
       "age": 31,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Ron-Robert Zieler",
       "pos": "GK",
       "age": 37,
       "nat": "GER",
       "num": 20
      },
      {
       "n": "Martin James",
       "pos": "GK",
       "age": 18,
       "nat": "FRA",
       "num": 21
      },
      {
       "n": "Matthias Köbbing",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 44
      },
      {
       "n": "Joël Schmied",
       "pos": "DF",
       "age": 28,
       "nat": "SUI",
       "num": 2
      },
      {
       "n": "Borna Sosa",
       "pos": "DF",
       "age": 28,
       "nat": "CRO",
       "num": 3
      },
      {
       "n": "Timo Hübers",
       "pos": "DF",
       "age": 30,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Gideon Mensah",
       "pos": "DF",
       "age": 28,
       "nat": "GHA",
       "num": 14
      },
      {
       "n": "Jahmai Simpson-Pusey",
       "pos": "DF",
       "age": 21,
       "nat": "ENG",
       "num": 22
      },
      {
       "n": "Luka Lochoshvili",
       "pos": "DF",
       "age": 28,
       "nat": "GEO",
       "num": 24
      },
      {
       "n": "Sebastian Sebulonsen",
       "pos": "DF",
       "age": 26,
       "nat": "NOR",
       "num": 28
      },
      {
       "n": "Rav van den Berg",
       "pos": "DF",
       "age": 22,
       "nat": "NED",
       "num": 33
      },
      {
       "n": "Tom Krauß",
       "pos": "MF",
       "age": 25,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Ellyes Skhiri",
       "pos": "MF",
       "age": 31,
       "nat": "TUN",
       "num": 6
      },
      {
       "n": "Ísak Jóhannesson",
       "pos": "MF",
       "age": 23,
       "nat": "ISL",
       "num": 8
      },
      {
       "n": "Said El Mala",
       "pos": "MF",
       "age": 20,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Alessio Castro-Montes",
       "pos": "MF",
       "age": 29,
       "nat": "BEL",
       "num": 17
      },
      {
       "n": "Paul Okon-Engstler",
       "pos": "MF",
       "age": 21,
       "nat": "AUS",
       "num": 23
      },
      {
       "n": "Jan Thielmann",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Gil Neves",
       "pos": "MF",
       "age": 18,
       "nat": "POR",
       "num": 31
      },
      {
       "n": "Fayssal Harchaoui",
       "pos": "MF",
       "age": null,
       "nat": "GER",
       "num": 34
      },
      {
       "n": "Linton Maina",
       "pos": "MF",
       "age": 27,
       "nat": "GER",
       "num": 37
      },
      {
       "n": "David Fürst",
       "pos": "MF",
       "age": null,
       "nat": "GER",
       "num": 49
      },
      {
       "n": "Luca Waldschmidt",
       "pos": "FW",
       "age": 30,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Ragnar Ache",
       "pos": "FW",
       "age": 28,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Reigan Heskey",
       "pos": "FW",
       "age": 18,
       "nat": "ENG",
       "num": 11
      },
      {
       "n": "Imad Rondić",
       "pos": "FW",
       "age": 27,
       "nat": "BIH",
       "num": 15
      },
      {
       "n": "Malek El Mala",
       "pos": "FW",
       "age": 21,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Thijs Dallinga",
       "pos": "FW",
       "age": 26,
       "nat": "NED",
       "num": 27
      },
      {
       "n": "Marius Bülter",
       "pos": "FW",
       "age": 33,
       "nat": "GER",
       "num": 30
      },
      {
       "n": "Mikey Moore",
       "pos": "FW",
       "age": 19,
       "nat": "ENG",
       "num": 47
      }
     ]
    },
    {
     "id": "leipzig",
     "name": "RB Leipzig",
     "short": "RBL",
     "city": "Leipzig",
     "stadium": "Red Bull Arena",
     "cap": 47800,
     "logo": "assets/logos/ger-leipzig.png",
     "rep": 86,
     "colors": [
      "#FFFFFF",
      "#DD001F"
     ],
     "players": [
      {
       "n": "Ørjan Nyland",
       "pos": "GK",
       "age": 36,
       "nat": "NOR",
       "num": 1
      },
      {
       "n": "Leopold Zingerle",
       "pos": "GK",
       "age": 32,
       "nat": "GER",
       "num": 25
      },
      {
       "n": "Maarten Vandevoordt",
       "pos": "GK",
       "age": 24,
       "nat": "BEL",
       "num": 26
      },
      {
       "n": "Abdoul Koné",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Maxime Estève",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 3
      },
      {
       "n": "Willi Orbán",
       "pos": "DF",
       "age": 34,
       "nat": "HUN",
       "num": 4
      },
      {
       "n": "Lukas Klostermann",
       "pos": "DF",
       "age": 30,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Ridle Baku",
       "pos": "DF",
       "age": 28,
       "nat": "GER",
       "num": 17
      },
      {
       "n": "David Raum",
       "pos": "DF",
       "age": 28,
       "nat": "GER",
       "num": 22
      },
      {
       "n": "Castello Lukeba",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Max Finkgräfe",
       "pos": "DF",
       "age": 22,
       "nat": "GER",
       "num": 35
      },
      {
       "n": "Benjamin Henrichs",
       "pos": "DF",
       "age": 29,
       "nat": "GER",
       "num": 39
      },
      {
       "n": "Ezechiel Banzuzi",
       "pos": "MF",
       "age": 21,
       "nat": "COD",
       "num": 6
      },
      {
       "n": "Assan Ouédraogo",
       "pos": "MF",
       "age": 20,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Brajan Gruda",
       "pos": "MF",
       "age": 22,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Nicolas Seiwald",
       "pos": "MF",
       "age": 25,
       "nat": "AUT",
       "num": 13
      },
      {
       "n": "Christoph Baumgartner",
       "pos": "MF",
       "age": 27,
       "nat": "AUT",
       "num": 14
      },
      {
       "n": "Rocco Reitz",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 20
      },
      {
       "n": "Neil El Aynaoui",
       "pos": "MF",
       "age": 25,
       "nat": "MAR",
       "num": 21
      },
      {
       "n": "Andrija Maksimović",
       "pos": "MF",
       "age": 19,
       "nat": "SRB",
       "num": 30
      },
      {
       "n": "Benno Kaltefleiter",
       "pos": "MF",
       "age": null,
       "nat": "GER",
       "num": 37
      },
      {
       "n": "Viggo Gebel",
       "pos": "MF",
       "age": 19,
       "nat": "GER",
       "num": 47
      },
      {
       "n": "Antonio Nusa",
       "pos": "FW",
       "age": 21,
       "nat": "NOR",
       "num": 7
      },
      {
       "n": "Marc Guiu",
       "pos": "FW",
       "age": 20,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Johan Bakayoko",
       "pos": "FW",
       "age": 23,
       "nat": "BEL",
       "num": 11
      },
      {
       "n": "Tidiam Gomis",
       "pos": "FW",
       "age": 20,
       "nat": "FRA",
       "num": 27
      },
      {
       "n": "Christopher Nkunku",
       "pos": "FW",
       "age": 29,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Rômulo",
       "pos": "FW",
       "age": 24,
       "nat": "BRA",
       "num": 40
      },
      {
       "n": "Samba Konaté",
       "pos": "FW",
       "age": 17,
       "nat": "FRA",
       "num": 45
      }
     ]
    },
    {
     "id": "leverkusen",
     "name": "Bayer Leverkusen",
     "short": "B04",
     "city": "Leverkusen",
     "stadium": "BayArena",
     "cap": 30210,
     "logo": "assets/logos/ger-leverkusen.png",
     "rep": 88,
     "colors": [
      "#E32221",
      "#000000"
     ],
     "players": [
      {
       "n": "Mark Flekken",
       "pos": "GK",
       "age": 33,
       "nat": "NED",
       "num": 1
      },
      {
       "n": "Janis Blaswich",
       "pos": "GK",
       "age": 35,
       "nat": "GER",
       "num": 28
      },
      {
       "n": "Niklas Lomb",
       "pos": "GK",
       "age": 33,
       "nat": "GER",
       "num": 36
      },
      {
       "n": "Facundo Medina",
       "pos": "DF",
       "age": 27,
       "nat": "ARG",
       "num": 2
      },
      {
       "n": "Miguel Gutiérrez",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 3
      },
      {
       "n": "Jarell Quansah",
       "pos": "DF",
       "age": 23,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Loïc Badé",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Edmond Tapsoba",
       "pos": "DF",
       "age": 27,
       "nat": "BFA",
       "num": 12
      },
      {
       "n": "Tim Oermann",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 15
      },
      {
       "n": "Guéla Doué",
       "pos": "DF",
       "age": 24,
       "nat": "CIV",
       "num": 20
      },
      {
       "n": "Equi Fernández",
       "pos": "MF",
       "age": 24,
       "nat": "ARG",
       "num": 6
      },
      {
       "n": "Jonas Hofmann",
       "pos": "MF",
       "age": 34,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Robert Andrich",
       "pos": "MF",
       "age": 32,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Kennet Eichhorn",
       "pos": "MF",
       "age": 17,
       "nat": "GER",
       "num": 18
      },
      {
       "n": "Aleix García",
       "pos": "MF",
       "age": 29,
       "nat": "ESP",
       "num": 24
      },
      {
       "n": "Ibrahim Maza",
       "pos": "MF",
       "age": 21,
       "nat": "ALG",
       "num": 30
      },
      {
       "n": "Montrell Culbreath",
       "pos": "MF",
       "age": 19,
       "nat": "GER",
       "num": 42
      },
      {
       "n": "Afonso Moreira",
       "pos": "FW",
       "age": 21,
       "nat": "POR",
       "num": 9
      },
      {
       "n": "Malik Tillman",
       "pos": "FW",
       "age": 24,
       "nat": "USA",
       "num": 10
      },
      {
       "n": "Martin Terrier",
       "pos": "FW",
       "age": 29,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Patrik Schick",
       "pos": "FW",
       "age": 30,
       "nat": "CZE",
       "num": 14
      },
      {
       "n": "Lucas Vázquez",
       "pos": "FW",
       "age": 35,
       "nat": "ESP",
       "num": 17
      },
      {
       "n": "Moussa Diaby",
       "pos": "FW",
       "age": 27,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Victor Boniface",
       "pos": "FW",
       "age": 26,
       "nat": "NGA",
       "num": 22
      },
      {
       "n": "Nathan Tella",
       "pos": "FW",
       "age": 27,
       "nat": "NGA",
       "num": 23
      },
      {
       "n": "Eliesse Ben Seghir",
       "pos": "FW",
       "age": 21,
       "nat": "MAR",
       "num": 29
      },
      {
       "n": "Christian Kofane",
       "pos": "FW",
       "age": 20,
       "nat": "CMR",
       "num": 35
      }
     ]
    },
    {
     "id": "mainz",
     "name": "Mainz 05",
     "short": "M05",
     "city": "Mainz",
     "stadium": "MEWA Arena",
     "cap": 33305,
     "logo": "assets/logos/ger-mainz.png",
     "rep": 80,
     "colors": [
      "#C3141E",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Alexander Schwolow",
       "pos": "GK",
       "age": 34,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Robin Zentner",
       "pos": "GK",
       "age": 32,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Maximilian Kinzig",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 40
      },
      {
       "n": "Phillipp Mwene",
       "pos": "DF",
       "age": 32,
       "nat": "AUT",
       "num": 2
      },
      {
       "n": "Fabio Gruber",
       "pos": "DF",
       "age": 24,
       "nat": "PER",
       "num": 3
      },
      {
       "n": "Stefan Posch",
       "pos": "DF",
       "age": 29,
       "nat": "AUT",
       "num": 4
      },
      {
       "n": "Stefan Bell",
       "pos": "DF",
       "age": 35,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Anthony Caci",
       "pos": "DF",
       "age": 29,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Danny da Costa",
       "pos": "DF",
       "age": 33,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Silvan Widmer",
       "pos": "DF",
       "age": 33,
       "nat": "SUI",
       "num": 30
      },
      {
       "n": "Dominik Kohr",
       "pos": "DF",
       "age": 32,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Kacper Potulski",
       "pos": "DF",
       "age": 19,
       "nat": "POL",
       "num": 48
      },
      {
       "n": "Eric Martel",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Kaishū Sano",
       "pos": "MF",
       "age": 25,
       "nat": "JPN",
       "num": 6
      },
      {
       "n": "Lee Jae-sung",
       "pos": "MF",
       "age": 34,
       "nat": "KOR",
       "num": 7
      },
      {
       "n": "Paul Nebel",
       "pos": "MF",
       "age": 24,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Nadiem Amiri",
       "pos": "MF",
       "age": 30,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Lennard Maloney",
       "pos": "MF",
       "age": 27,
       "nat": "USA",
       "num": 15
      },
      {
       "n": "Otto Ruoppi",
       "pos": "MF",
       "age": 20,
       "nat": "FIN",
       "num": 20
      },
      {
       "n": "Sōta Kawasaki",
       "pos": "MF",
       "age": 25,
       "nat": "JPN",
       "num": 24
      },
      {
       "n": "Phillip Tietz",
       "pos": "FW",
       "age": 29,
       "nat": "GER",
       "num": 9
      },
      {
       "n": "Ransford-Yeboah Königsdörffer",
       "pos": "FW",
       "age": 25,
       "nat": "GHA",
       "num": 11
      },
      {
       "n": "Benedict Hollerbach",
       "pos": "FW",
       "age": 25,
       "nat": "GER",
       "num": 17
      },
      {
       "n": "Sheraldo Becker",
       "pos": "FW",
       "age": 31,
       "nat": "SUR",
       "num": 23
      },
      {
       "n": "Silas",
       "pos": "FW",
       "age": 28,
       "nat": "COD",
       "num": 26
      },
      {
       "n": "Alynho Haïdara",
       "pos": "FW",
       "age": 18,
       "nat": "CIV",
       "num": 39
      }
     ]
    },
    {
     "id": "monchengladbach",
     "name": "Borussia Mönchengladbach",
     "short": "BMG",
     "city": "Mönchengladbach",
     "stadium": "Borussia-Park",
     "cap": 54057,
     "logo": "assets/logos/ger-monchengladbach.png",
     "rep": 81,
     "colors": [
      "#FFFFFF",
      "#000000"
     ],
     "players": [
      {
       "n": "Moritz Nicolas",
       "pos": "GK",
       "age": 29,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Tobias Sippel",
       "pos": "GK",
       "age": 38,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Jan Olschowsky",
       "pos": "GK",
       "age": 25,
       "nat": "GER",
       "num": 23
      },
      {
       "n": "Daniel Batz",
       "pos": "GK",
       "age": 35,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Fabio Chiarodia",
       "pos": "DF",
       "age": 21,
       "nat": "ITA",
       "num": 2
      },
      {
       "n": "Kevin Diks",
       "pos": "DF",
       "age": 30,
       "nat": "IDN",
       "num": 4
      },
      {
       "n": "Jan Leszczyński",
       "pos": "DF",
       "age": 19,
       "nat": "POL",
       "num": 5
      },
      {
       "n": "Kō Itakura",
       "pos": "DF",
       "age": 29,
       "nat": "JPN",
       "num": 6
      },
      {
       "n": "Daiki Hashioka",
       "pos": "DF",
       "age": 27,
       "nat": "JPN",
       "num": 14
      },
      {
       "n": "David Herold",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 20
      },
      {
       "n": "Yukhym Konoplya",
       "pos": "DF",
       "age": 27,
       "nat": "UKR",
       "num": 22
      },
      {
       "n": "Lukas Ullrich",
       "pos": "DF",
       "age": 22,
       "nat": "GER",
       "num": 26
      },
      {
       "n": "Joe Scally",
       "pos": "DF",
       "age": 23,
       "nat": "USA",
       "num": 29
      },
      {
       "n": "Lion Schweers",
       "pos": "DF",
       "age": 30,
       "nat": "GER",
       "num": 48
      },
      {
       "n": "Kevin Stöger",
       "pos": "MF",
       "age": 33,
       "nat": "AUT",
       "num": 7
      },
      {
       "n": "Enzo Leopold",
       "pos": "MF",
       "age": 26,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Florian Neuhaus",
       "pos": "MF",
       "age": 29,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Philipp Sander",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 16
      },
      {
       "n": "Jens Castrop",
       "pos": "MF",
       "age": 23,
       "nat": "KOR",
       "num": 17
      },
      {
       "n": "Fritz Fleck",
       "pos": "MF",
       "age": 19,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Mathieu Nguefack",
       "pos": "MF",
       "age": 18,
       "nat": "GER",
       "num": 34
      },
      {
       "n": "Wael Mohya",
       "pos": "MF",
       "age": 17,
       "nat": "GER",
       "num": 36
      },
      {
       "n": "Zento Uno",
       "pos": "MF",
       "age": 23,
       "nat": "JPN",
       "num": 47
      },
      {
       "n": "Isac Lidberg",
       "pos": "FW",
       "age": 28,
       "nat": "SWE",
       "num": 3
      },
      {
       "n": "Franck Honorat",
       "pos": "FW",
       "age": 30,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Tim Kleindienst",
       "pos": "FW",
       "age": 31,
       "nat": "GER",
       "num": 11
      },
      {
       "n": "Shūto Machino",
       "pos": "FW",
       "age": 27,
       "nat": "JPN",
       "num": 18
      },
      {
       "n": "Nicolas Kühn",
       "pos": "FW",
       "age": 26,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Robin Hack",
       "pos": "FW",
       "age": 28,
       "nat": "GER",
       "num": 25
      },
      {
       "n": "Josiah Uwakhonye",
       "pos": "FW",
       "age": null,
       "nat": "GER",
       "num": 35
      },
      {
       "n": "Hugo Bolin",
       "pos": "FW",
       "age": 23,
       "nat": "SWE",
       "num": 38
      },
      {
       "n": "Iaia Manco Danfa",
       "pos": "FW",
       "age": 19,
       "nat": "GNB",
       "num": 39
      }
     ]
    },
    {
     "id": "bayern",
     "name": "Bayern Munich",
     "short": "FCB",
     "city": "Munich",
     "stadium": "Allianz Arena",
     "cap": 75000,
     "logo": "assets/logos/ger-bayern.png",
     "rep": 95,
     "colors": [
      "#DC052D",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Manuel Neuer",
       "pos": "GK",
       "age": 40,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Sven Ulreich",
       "pos": "GK",
       "age": 38,
       "nat": "GER",
       "num": 26
      },
      {
       "n": "Jonas Urbig",
       "pos": "GK",
       "age": 23,
       "nat": "GER",
       "num": 40
      },
      {
       "n": "Dayot Upamecano",
       "pos": "DF",
       "age": 28,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Kim Min-jae",
       "pos": "DF",
       "age": 30,
       "nat": "KOR",
       "num": 3
      },
      {
       "n": "Jonathan Tah",
       "pos": "DF",
       "age": 30,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Nathaniel Brown",
       "pos": "DF",
       "age": 23,
       "nat": "GER",
       "num": 11
      },
      {
       "n": "Alphonso Davies",
       "pos": "DF",
       "age": 26,
       "nat": "CAN",
       "num": 19
      },
      {
       "n": "Hiroki Itō",
       "pos": "DF",
       "age": 27,
       "nat": "JPN",
       "num": 21
      },
      {
       "n": "Sacha Boey",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Josip Stanišić",
       "pos": "DF",
       "age": 26,
       "nat": "CRO",
       "num": 44
      },
      {
       "n": "Joshua Kimmich",
       "pos": "MF",
       "age": 31,
       "nat": "GER",
       "num": 6
      },
      {
       "n": "Tom Bischof",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Jamal Musiala",
       "pos": "MF",
       "age": 23,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Konrad Laimer",
       "pos": "MF",
       "age": 29,
       "nat": "AUT",
       "num": 27
      },
      {
       "n": "Ismael Saibari",
       "pos": "MF",
       "age": 25,
       "nat": "MAR",
       "num": 34
      },
      {
       "n": "Bara Sapoko Ndiaye",
       "pos": "MF",
       "age": 18,
       "nat": "SEN",
       "num": 39
      },
      {
       "n": "Lennart Karl",
       "pos": "MF",
       "age": 18,
       "nat": "GER",
       "num": 42
      },
      {
       "n": "Aleksandar Pavlović",
       "pos": "MF",
       "age": 22,
       "nat": "GER",
       "num": 45
      },
      {
       "n": "David Santos Daiber",
       "pos": "MF",
       "age": 19,
       "nat": "POR",
       "num": 47
      },
      {
       "n": "Serge Gnabry",
       "pos": "FW",
       "age": 31,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Harry Kane",
       "pos": "FW",
       "age": 33,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Luis Díaz",
       "pos": "FW",
       "age": 29,
       "nat": "COL",
       "num": 14
      },
      {
       "n": "Michael Olise",
       "pos": "FW",
       "age": 25,
       "nat": "FRA",
       "num": 17
      }
     ]
    },
    {
     "id": "paderborn",
     "name": "SC Paderborn",
     "short": "SCP",
     "city": "Paderborn",
     "stadium": "Home Deluxe Arena",
     "cap": 15000,
     "logo": "assets/logos/ger-paderborn.png",
     "rep": 75,
     "colors": [
      "#005CA9",
      "#000000"
     ],
     "players": [
      {
       "n": "Markus Schubert",
       "pos": "GK",
       "age": 28,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Nahuel Noll",
       "pos": "GK",
       "age": 23,
       "nat": "GER",
       "num": 15
      },
      {
       "n": "Florian Pruhs",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Ruben Müller",
       "pos": "DF",
       "age": 21,
       "nat": "GER",
       "num": 2
      },
      {
       "n": "Jonah Sticker",
       "pos": "DF",
       "age": 22,
       "nat": "GER",
       "num": 3
      },
      {
       "n": "Nyamekye Awortwie-Grant",
       "pos": "DF",
       "age": 26,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Laurin Curda",
       "pos": "DF",
       "age": 25,
       "nat": "GER",
       "num": 17
      },
      {
       "n": "Felix Götze",
       "pos": "DF",
       "age": 28,
       "nat": "GER",
       "num": 20
      },
      {
       "n": "Jano ter Horst",
       "pos": "DF",
       "age": 24,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Niklas Mohr",
       "pos": "DF",
       "age": 22,
       "nat": "GER",
       "num": 24
      },
      {
       "n": "Tjark Scheller",
       "pos": "DF",
       "age": 24,
       "nat": "GER",
       "num": 25
      },
      {
       "n": "Clemens Lippmann",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Marcel Hoffmeier",
       "pos": "DF",
       "age": 27,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Tristan Zobel",
       "pos": "DF",
       "age": null,
       "nat": "GER",
       "num": 46
      },
      {
       "n": "Santiago Castañeda",
       "pos": "MF",
       "age": 22,
       "nat": "USA",
       "num": 5
      },
      {
       "n": "Tom Baack",
       "pos": "MF",
       "age": 27,
       "nat": "GER",
       "num": 6
      },
      {
       "n": "Oliver Batista Meier",
       "pos": "MF",
       "age": 25,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Luka Đurić",
       "pos": "MF",
       "age": 23,
       "nat": "BIH",
       "num": 8
      },
      {
       "n": "Mattes Hansen",
       "pos": "MF",
       "age": 22,
       "nat": "GER",
       "num": 22
      },
      {
       "n": "Raphael Obermair",
       "pos": "MF",
       "age": 30,
       "nat": "PHI",
       "num": 23
      },
      {
       "n": "Sebastian Klaas",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 26
      },
      {
       "n": "Laurin Ulrich",
       "pos": "MF",
       "age": 21,
       "nat": "GER",
       "num": 28
      },
      {
       "n": "Timur Gayret",
       "pos": "MF",
       "age": null,
       "nat": "GER",
       "num": 44
      },
      {
       "n": "Rayan Philippe",
       "pos": "FW",
       "age": 26,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Sven Michel",
       "pos": "FW",
       "age": 36,
       "nat": "GER",
       "num": 11
      },
      {
       "n": "Marvin Pieringer",
       "pos": "FW",
       "age": 27,
       "nat": "GER",
       "num": 18
      },
      {
       "n": "Albert Millgramm",
       "pos": "FW",
       "age": 22,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Steffen Tigges",
       "pos": "FW",
       "age": 28,
       "nat": "GER",
       "num": 27
      },
      {
       "n": "Stefano Marino",
       "pos": "FW",
       "age": 22,
       "nat": "GER",
       "num": 30
      },
      {
       "n": "Lasse Eickel",
       "pos": "FW",
       "age": null,
       "nat": "GER",
       "num": 32
      },
      {
       "n": "Deniz Zeitler",
       "pos": "FW",
       "age": 20,
       "nat": "GER",
       "num": 38
      },
      {
       "n": "Gabriel Vidović",
       "pos": "FW",
       "age": 23,
       "nat": "CRO",
       "num": 40
      }
     ]
    },
    {
     "id": "schalke",
     "name": "Schalke 04",
     "short": "S04",
     "city": "Gelsenkirchen",
     "stadium": "Veltins-Arena",
     "cap": 62271,
     "logo": "assets/logos/ger-schalke.png",
     "rep": 78,
     "colors": [
      "#004D9D",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Loris Karius",
       "pos": "GK",
       "age": 33,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Kevin Müller",
       "pos": "GK",
       "age": 35,
       "nat": "GER",
       "num": 22
      },
      {
       "n": "Johannes Siebeking",
       "pos": "GK",
       "age": null,
       "nat": "GER",
       "num": 36
      },
      {
       "n": "Hasan Kuruçay",
       "pos": "DF",
       "age": 29,
       "nat": "TUR",
       "num": 4
      },
      {
       "n": "Timo Becker",
       "pos": "DF",
       "age": 29,
       "nat": "GER",
       "num": 5
      },
      {
       "n": "Adrian Gantenbein",
       "pos": "DF",
       "age": 25,
       "nat": "SUI",
       "num": 17
      },
      {
       "n": "Nikola Katić",
       "pos": "DF",
       "age": 30,
       "nat": "BIH",
       "num": 25
      },
      {
       "n": "Vitalie Becker",
       "pos": "DF",
       "age": 21,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Maximilian Wöber",
       "pos": "DF",
       "age": 28,
       "nat": "AUT",
       "num": 39
      },
      {
       "n": "Mertcan Ayhan",
       "pos": "DF",
       "age": 20,
       "nat": "TUR",
       "num": 43
      },
      {
       "n": "Ron Schallenberg",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 6
      },
      {
       "n": "Robin Gosens",
       "pos": "MF",
       "age": 32,
       "nat": "GER",
       "num": 8
      },
      {
       "n": "Satoshi Tanaka",
       "pos": "MF",
       "age": 24,
       "nat": "JPN",
       "num": 13
      },
      {
       "n": "Janik Bachmann",
       "pos": "MF",
       "age": 30,
       "nat": "GER",
       "num": 14
      },
      {
       "n": "Dejan Ljubičić",
       "pos": "MF",
       "age": 29,
       "nat": "AUT",
       "num": 21
      },
      {
       "n": "Soufiane El-Faouzi",
       "pos": "MF",
       "age": 24,
       "nat": "MAR",
       "num": 23
      },
      {
       "n": "Adil Aouchiche",
       "pos": "MF",
       "age": 24,
       "nat": "ALG",
       "num": 24
      },
      {
       "n": "Junior Dina Ebimbe",
       "pos": "MF",
       "age": 26,
       "nat": "CMR",
       "num": 29
      },
      {
       "n": "Luca Vozar",
       "pos": "MF",
       "age": null,
       "nat": "GER",
       "num": 38
      },
      {
       "n": "Hwang Hee-chan",
       "pos": "FW",
       "age": 30,
       "nat": "KOR",
       "num": 7
      },
      {
       "n": "Moussa Sylla",
       "pos": "FW",
       "age": 27,
       "nat": "MLI",
       "num": 9
      },
      {
       "n": "Edin Džeko",
       "pos": "FW",
       "age": 40,
       "nat": "BIH",
       "num": 10
      },
      {
       "n": "Bryan Lasme",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Emil Højlund",
       "pos": "FW",
       "age": 21,
       "nat": "DEN",
       "num": 15
      },
      {
       "n": "Kenan Karaman",
       "pos": "FW",
       "age": 32,
       "nat": "TUR",
       "num": 19
      },
      {
       "n": "Junior Adamu",
       "pos": "FW",
       "age": 25,
       "nat": "AUT",
       "num": 20
      }
     ]
    },
    {
     "id": "stuttgart",
     "name": "VfB Stuttgart",
     "short": "VFB",
     "city": "Stuttgart",
     "stadium": "MHPArena",
     "cap": 60058,
     "logo": "assets/logos/ger-stuttgart.png",
     "rep": 85,
     "colors": [
      "#FFFFFF",
      "#E32219"
     ],
     "players": [
      {
       "n": "Fabian Bredlow",
       "pos": "GK",
       "age": 31,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Marius Funk",
       "pos": "GK",
       "age": 30,
       "nat": "GER",
       "num": 33
      },
      {
       "n": "Dennis Seimen",
       "pos": "GK",
       "age": 21,
       "nat": "GER",
       "num": 41
      },
      {
       "n": "Stefan Drljača",
       "pos": "GK",
       "age": 27,
       "nat": "GER",
       "num": 46
      },
      {
       "n": "Ameen Al-Dakhil",
       "pos": "DF",
       "age": 24,
       "nat": "BEL",
       "num": 2
      },
      {
       "n": "Ramon Hendriks",
       "pos": "DF",
       "age": 25,
       "nat": "NED",
       "num": 3
      },
      {
       "n": "Josha Vagnoman",
       "pos": "DF",
       "age": 26,
       "nat": "GER",
       "num": 4
      },
      {
       "n": "Maximilian Mittelstädt",
       "pos": "DF",
       "age": 29,
       "nat": "GER",
       "num": 7
      },
      {
       "n": "Luca Jaquez",
       "pos": "DF",
       "age": 23,
       "nat": "SUI",
       "num": 14
      },
      {
       "n": "Leonidas Stergiou",
       "pos": "DF",
       "age": 24,
       "nat": "SUI",
       "num": 20
      },
      {
       "n": "Lorenz Assignon",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 22
      },
      {
       "n": "Dan-Axel Zagadou",
       "pos": "DF",
       "age": 27,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Jeff Chabot",
       "pos": "DF",
       "age": 28,
       "nat": "GER",
       "num": 24
      },
      {
       "n": "Finn Jeltsch",
       "pos": "DF",
       "age": 20,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Angelo Stiller",
       "pos": "MF",
       "age": 25,
       "nat": "GER",
       "num": 6
      },
      {
       "n": "Chris Führich",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 10
      },
      {
       "n": "Bilal El Khannouss",
       "pos": "MF",
       "age": 22,
       "nat": "MAR",
       "num": 11
      },
      {
       "n": "Atakan Karazor",
       "pos": "MF",
       "age": 30,
       "nat": "TUR",
       "num": 16
      },
      {
       "n": "Grischa Prömel",
       "pos": "MF",
       "age": 31,
       "nat": "GER",
       "num": 21
      },
      {
       "n": "Nikolas Nartey",
       "pos": "MF",
       "age": 26,
       "nat": "DEN",
       "num": 28
      },
      {
       "n": "Ertuğrul Yiğit",
       "pos": "MF",
       "age": null,
       "nat": "GER",
       "num": 39
      },
      {
       "n": "Yanik Spalt",
       "pos": "MF",
       "age": 19,
       "nat": "AUT",
       "num": 47
      },
      {
       "n": "Tiago Tomás",
       "pos": "FW",
       "age": 24,
       "nat": "POR",
       "num": 8
      },
      {
       "n": "Ermedin Demirović",
       "pos": "FW",
       "age": 28,
       "nat": "BIH",
       "num": 9
      },
      {
       "n": "Dženan Pejčinović",
       "pos": "FW",
       "age": 21,
       "nat": "GER",
       "num": 17
      },
      {
       "n": "Jamie Leweling",
       "pos": "FW",
       "age": 25,
       "nat": "GER",
       "num": 18
      },
      {
       "n": "Deniz Undav",
       "pos": "FW",
       "age": 30,
       "nat": "GER",
       "num": 26
      },
      {
       "n": "Justin Diehl",
       "pos": "FW",
       "age": 22,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Jarzinho Malanga",
       "pos": "FW",
       "age": 20,
       "nat": "GER",
       "num": 43
      },
      {
       "n": "Leo Sauer",
       "pos": "FW",
       "age": 21,
       "nat": "SVK",
       "num": 44
      }
     ]
    }
   ]
  },
  {
   "id": "fra",
   "name": "Prancis",
   "currency": "EUR",
   "rate": 18200,
   "league": {
    "id": "fra1",
    "name": "Ligue 1",
    "tier": 1,
    "tiebreak": "gd",
    "foreignSlot": 4,
    "u21Rule": "Pemain U21 bebas; maks. 4 pemain non-UE/EEA/Cotonou dalam skuad",
    "transferWindows": [
     [
      6,
      10,
      9,
      1
     ],
     [
      1,
      1,
      2,
      2
     ]
    ],
    "squadLimit": 99,
    "promo": 0,
    "releg": 2,
    "continental": {
     "ucl": 4,
     "uel": 1,
     "uecl": 1
    }
   },
   "clubs": [
    {
     "id": "angers",
     "name": "Angers",
     "short": "ANG",
     "city": "Angers",
     "stadium": "Stade Raymond Kopa",
     "cap": 19800,
     "logo": "assets/logos/fra-angers.png",
     "rep": 76,
     "colors": [
      "#000000",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Anthony Lopes",
       "pos": "GK",
       "age": 36,
       "nat": "POR",
       "num": 1
      },
      {
       "n": "Melvin Zinga",
       "pos": "GK",
       "age": 24,
       "nat": "CGO",
       "num": 16
      },
      {
       "n": "Oumar Pona",
       "pos": "GK",
       "age": 20,
       "nat": "MLI",
       "num": 40
      },
      {
       "n": "Carlens Arcus",
       "pos": "DF",
       "age": 30,
       "nat": "HAI",
       "num": 2
      },
      {
       "n": "Ousmane Camara",
       "pos": "DF",
       "age": 23,
       "nat": "MLI",
       "num": 4
      },
      {
       "n": "Joseph Kalulu",
       "pos": "DF",
       "age": 22,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Marius Louër",
       "pos": "DF",
       "age": 19,
       "nat": "FRA",
       "num": 20
      },
      {
       "n": "Jordan Lefort",
       "pos": "DF",
       "age": 33,
       "nat": "MTN",
       "num": 21
      },
      {
       "n": "Emmanuel Biumla",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Lilian Raolisoa",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 27
      },
      {
       "n": "Maël Gernigon",
       "pos": "DF",
       "age": 17,
       "nat": "FRA",
       "num": 34
      },
      {
       "n": "Louis Mouton",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Branco van den Boomen",
       "pos": "MF",
       "age": 31,
       "nat": "NED",
       "num": 8
      },
      {
       "n": "Yassin Belkhdim",
       "pos": "MF",
       "age": 24,
       "nat": "MAR",
       "num": 14
      },
      {
       "n": "Bané Diatta",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 36
      },
      {
       "n": "Jules Bouffandeau",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 37
      },
      {
       "n": "Haris Belkebla",
       "pos": "MF",
       "age": 26,
       "nat": "ALG",
       "num": 93
      },
      {
       "n": "Usman Simbakoli",
       "pos": "FW",
       "age": 25,
       "nat": "CTA",
       "num": 7
      },
      {
       "n": "Prosper Peter",
       "pos": "FW",
       "age": 19,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Amine Sbaï",
       "pos": "FW",
       "age": 26,
       "nat": "MAR",
       "num": 10
      },
      {
       "n": "Harouna Djibirin",
       "pos": "FW",
       "age": 20,
       "nat": "CMR",
       "num": 11
      },
      {
       "n": "Jim Allevinah",
       "pos": "FW",
       "age": 31,
       "nat": "GAB",
       "num": 18
      },
      {
       "n": "Amine El Ouazzani",
       "pos": "FW",
       "age": 25,
       "nat": "MAR",
       "num": 19
      },
      {
       "n": "Anthony Bermont",
       "pos": "FW",
       "age": 21,
       "nat": "FRA",
       "num": 26
      }
     ]
    },
    {
     "id": "auxerre",
     "name": "Auxerre",
     "short": "AJA",
     "city": "Auxerre",
     "stadium": "Stade Abbé Deschamps",
     "cap": 17897,
     "logo": "assets/logos/fra-auxerre.png",
     "rep": 77,
     "colors": [
      "#FFFFFF",
      "#004B8D"
     ],
     "players": [
      {
       "n": "Paul Nardi",
       "pos": "GK",
       "age": 32,
       "nat": "FRA",
       "num": 1
      },
      {
       "n": "Mamadou Diop",
       "pos": "GK",
       "age": 26,
       "nat": "MTN",
       "num": 23
      },
      {
       "n": "Louis Mezerette",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 37
      },
      {
       "n": "Axel Tuanzebe",
       "pos": "DF",
       "age": 29,
       "nat": "COD",
       "num": 4
      },
      {
       "n": "Telli Siwe",
       "pos": "DF",
       "age": 22,
       "nat": "FRA",
       "num": 13
      },
      {
       "n": "Christ Makosso",
       "pos": "DF",
       "age": 22,
       "nat": "CGO",
       "num": 15
      },
      {
       "n": "Sinaly Diomandé",
       "pos": "DF",
       "age": 25,
       "nat": "CIV",
       "num": 20
      },
      {
       "n": "Fredrik Oppegård",
       "pos": "DF",
       "age": 24,
       "nat": "NOR",
       "num": 22
      },
      {
       "n": "Bryan Okoh",
       "pos": "DF",
       "age": 23,
       "nat": "SUI",
       "num": 24
      },
      {
       "n": "Lamine Sy",
       "pos": "DF",
       "age": 24,
       "nat": "SEN",
       "num": 27
      },
      {
       "n": "Marvin Senaya",
       "pos": "DF",
       "age": 25,
       "nat": "GHA",
       "num": 29
      },
      {
       "n": "Elikya Legros",
       "pos": "DF",
       "age": 18,
       "nat": "FRA",
       "num": 35
      },
      {
       "n": "Salimou Danfakha",
       "pos": "DF",
       "age": null,
       "nat": "FRA",
       "num": 45
      },
      {
       "n": "Clément Akpa",
       "pos": "DF",
       "age": 25,
       "nat": "CIV",
       "num": 92
      },
      {
       "n": "Sékou Fofana",
       "pos": "DF",
       "age": 23,
       "nat": "CIV",
       "num": 93
      },
      {
       "n": "Kévin Danois",
       "pos": "MF",
       "age": 22,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Naouirou Ahamada",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Pierre Ekwah",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Assane Dioussé",
       "pos": "MF",
       "age": 29,
       "nat": "SEN",
       "num": 18
      },
      {
       "n": "Romain Faivre",
       "pos": "MF",
       "age": 28,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Lamfia Dioubaté",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 34
      },
      {
       "n": "Tidiane Devernois",
       "pos": "MF",
       "age": 19,
       "nat": "FRA",
       "num": 36
      },
      {
       "n": "Arthur Piedfort",
       "pos": "MF",
       "age": 21,
       "nat": "BEL",
       "num": 46
      },
      {
       "n": "Aristide Zossou",
       "pos": "MF",
       "age": 21,
       "nat": "CIV",
       "num": 77
      },
      {
       "n": "Rémy Labeau Lascary",
       "pos": "FW",
       "age": 23,
       "nat": "GLP",
       "num": 3
      },
      {
       "n": "Cameron Archer",
       "pos": "FW",
       "age": 25,
       "nat": "ENG",
       "num": 9
      },
      {
       "n": "Danny Namaso",
       "pos": "FW",
       "age": 26,
       "nat": "CMR",
       "num": 19
      },
      {
       "n": "Ryan Rodin",
       "pos": "FW",
       "age": 20,
       "nat": "FRA",
       "num": 31
      },
      {
       "n": "Rayan Mandengue",
       "pos": "FW",
       "age": null,
       "nat": "CMR",
       "num": 32
      },
      {
       "n": "Wei Xiangxin",
       "pos": "FW",
       "age": 18,
       "nat": "CHN",
       "num": 49
      }
     ]
    },
    {
     "id": "brest",
     "name": "Brest",
     "short": "SBR",
     "city": "Brest",
     "stadium": "Stade Francis-Le Blé",
     "cap": 15220,
     "logo": "assets/logos/fra-brest.png",
     "rep": 80,
     "colors": [
      "#E2001A",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Egil Selvik",
       "pos": "GK",
       "age": 29,
       "nat": "NOR",
       "num": 1
      },
      {
       "n": "Noé Poillion",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Mathieu Patouillet",
       "pos": "GK",
       "age": 22,
       "nat": "FRA",
       "num": 30
      },
      {
       "n": "Romain Cagnon",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 49
      },
      {
       "n": "Bradley Locko",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Gautier Lloris",
       "pos": "DF",
       "age": 31,
       "nat": "FRA",
       "num": 4
      },
      {
       "n": "Brendan Chardonnet",
       "pos": "DF",
       "age": 32,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Luck Zogbé",
       "pos": "DF",
       "age": 21,
       "nat": "CIV",
       "num": 12
      },
      {
       "n": "Justin Bourgault",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Raphaël Le Guen",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 71
      },
      {
       "n": "Kenny Lala",
       "pos": "DF",
       "age": 35,
       "nat": "MTQ",
       "num": 77
      },
      {
       "n": "Mamady Diambou",
       "pos": "MF",
       "age": 24,
       "nat": "MLI",
       "num": 6
      },
      {
       "n": "Joseph Nonge",
       "pos": "MF",
       "age": 21,
       "nat": "BEL",
       "num": 7
      },
      {
       "n": "Hugo Magnetti",
       "pos": "MF",
       "age": 28,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Joris Chotard",
       "pos": "MF",
       "age": 25,
       "nat": "FRA",
       "num": 13
      },
      {
       "n": "Kamory Doumbia",
       "pos": "MF",
       "age": 23,
       "nat": "MLI",
       "num": 23
      },
      {
       "n": "Lucas Tousart",
       "pos": "MF",
       "age": 29,
       "nat": "FRA",
       "num": 29
      },
      {
       "n": "Giovani Versini",
       "pos": "FW",
       "age": 22,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Noah Edjouma",
       "pos": "FW",
       "age": 21,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Mama Baldé",
       "pos": "FW",
       "age": 31,
       "nat": "GNB",
       "num": 17
      },
      {
       "n": "Ludovic Ajorque",
       "pos": "FW",
       "age": 32,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Mathis Lainé",
       "pos": "FW",
       "age": 19,
       "nat": "FRA",
       "num": 32
      },
      {
       "n": "Djylian N'Guessan",
       "pos": "FW",
       "age": 18,
       "nat": "FRA",
       "num": 39
      },
      {
       "n": "Pathé Mboup",
       "pos": "FW",
       "age": 23,
       "nat": "SEN",
       "num": 99
      }
     ]
    },
    {
     "id": "le-havre",
     "name": "Le Havre",
     "short": "HAC",
     "city": "Le Havre",
     "stadium": "Stade CMA CGM Océane",
     "cap": 25181,
     "logo": "assets/logos/fra-le-havre.png",
     "rep": 76,
     "colors": [
      "#6CB4E4",
      "#0B2239"
     ],
     "players": [
      {
       "n": "Arnaud Bodart",
       "pos": "GK",
       "age": 28,
       "nat": "BEL",
       "num": 16
      },
      {
       "n": "Paul Argney",
       "pos": "GK",
       "age": 20,
       "nat": "FRA",
       "num": 50
      },
      {
       "n": "Lionel Mpasi",
       "pos": "GK",
       "age": 32,
       "nat": "COD",
       "num": 77
      },
      {
       "n": "Gauthier Gallon",
       "pos": "GK",
       "age": 33,
       "nat": "FRA",
       "num": 93
      },
      {
       "n": "Ahmed Touba",
       "pos": "DF",
       "age": 28,
       "nat": "ALG",
       "num": 5
      },
      {
       "n": "Elias Jelert",
       "pos": "DF",
       "age": 23,
       "nat": "DEN",
       "num": 12
      },
      {
       "n": "Ayumu Seko",
       "pos": "DF",
       "age": 26,
       "nat": "JPN",
       "num": 15
      },
      {
       "n": "Djibril Ouziad",
       "pos": "DF",
       "age": 17,
       "nat": "FRA",
       "num": 20
      },
      {
       "n": "Vincent Sasso",
       "pos": "DF",
       "age": 35,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Stephan Zagadou",
       "pos": "DF",
       "age": 18,
       "nat": "FRA",
       "num": 29
      },
      {
       "n": "Timothée Pembélé",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 32
      },
      {
       "n": "Junior Mwanga",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Amir Richardson",
       "pos": "MF",
       "age": 24,
       "nat": "MAR",
       "num": 7
      },
      {
       "n": "Felix Mambimbi",
       "pos": "MF",
       "age": 25,
       "nat": "SUI",
       "num": 10
      },
      {
       "n": "Rassoul Ndiaye",
       "pos": "MF",
       "age": 25,
       "nat": "SEN",
       "num": 14
      },
      {
       "n": "Kaito Mizuta",
       "pos": "MF",
       "age": 26,
       "nat": "JPN",
       "num": 17
      },
      {
       "n": "Guy-Noël Zohouri",
       "pos": "MF",
       "age": null,
       "nat": "CIV",
       "num": 24
      },
      {
       "n": "Simon Ebonog",
       "pos": "MF",
       "age": 22,
       "nat": "FRA",
       "num": 26
      },
      {
       "n": "Ismaïl Bouneb",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 44
      },
      {
       "n": "Daren Mosengo",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 78
      },
      {
       "n": "Josh Maja",
       "pos": "FW",
       "age": 27,
       "nat": "NGA",
       "num": 9
      },
      {
       "n": "Joan Tincres",
       "pos": "FW",
       "age": 20,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Mbwana Samatta",
       "pos": "FW",
       "age": 34,
       "nat": "TAN",
       "num": 25
      },
      {
       "n": "Enzo Koffi",
       "pos": "FW",
       "age": 20,
       "nat": "FRA",
       "num": 27
      },
      {
       "n": "Sōta Nakamura",
       "pos": "FW",
       "age": 24,
       "nat": "JPN",
       "num": 30
      },
      {
       "n": "Rayan Fofana",
       "pos": "FW",
       "age": 20,
       "nat": "CIV",
       "num": 38
      },
      {
       "n": "Élysée Logbo",
       "pos": "FW",
       "age": 22,
       "nat": "FRA",
       "num": null
      }
     ]
    },
    {
     "id": "le-mans",
     "name": "Le Mans",
     "short": "LEM",
     "city": "Le Mans",
     "stadium": "Stade Marie-Marvingt",
     "cap": 25064,
     "logo": "assets/logos/fra-le-mans.png",
     "rep": 75,
     "colors": [
      "#E30613",
      "#FFD200"
     ],
     "players": [
      {
       "n": "Ewan Hatfout",
       "pos": "GK",
       "age": 26,
       "nat": "FRA",
       "num": 1
      },
      {
       "n": "Augustin Delbecque",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 55
      },
      {
       "n": "Nicolas Kocik",
       "pos": "GK",
       "age": 28,
       "nat": "FRA",
       "num": 98
      },
      {
       "n": "Harold Voyer",
       "pos": "DF",
       "age": 29,
       "nat": "MTQ",
       "num": 5
      },
      {
       "n": "João Almeida",
       "pos": "DF",
       "age": 20,
       "nat": "BRA",
       "num": 12
      },
      {
       "n": "Noa Boissé",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 15
      },
      {
       "n": "Raúl Torrente",
       "pos": "DF",
       "age": 25,
       "nat": "ESP",
       "num": 16
      },
      {
       "n": "Samuel Yohou",
       "pos": "DF",
       "age": 35,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Lucas Buades",
       "pos": "DF",
       "age": 28,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Djibril Sidibé",
       "pos": "DF",
       "age": 34,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Théo Eyoum",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 21
      },
      {
       "n": "Lucas Calodat",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 22
      },
      {
       "n": "Rayan Bamba",
       "pos": "DF",
       "age": 22,
       "nat": "FRA",
       "num": 26
      },
      {
       "n": "Yasser Larouci",
       "pos": "DF",
       "age": 25,
       "nat": "ALG",
       "num": 76
      },
      {
       "n": "Edwin Quarshie",
       "pos": "MF",
       "age": 31,
       "nat": "CTA",
       "num": 6
      },
      {
       "n": "Alexandre Lauray",
       "pos": "MF",
       "age": 29,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Jean Vercruysse",
       "pos": "MF",
       "age": 26,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Adil Bourabaa",
       "pos": "MF",
       "age": 21,
       "nat": "ALG",
       "num": 11
      },
      {
       "n": "Daouda Traoré",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Martin Rossignol",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 27
      },
      {
       "n": "Lucas Bretelle",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 29
      },
      {
       "n": "Billal Brahimi",
       "pos": "FW",
       "age": 26,
       "nat": "ALG",
       "num": 7
      },
      {
       "n": "Antoine Rabillard",
       "pos": "FW",
       "age": 31,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Habib Diallo",
       "pos": "FW",
       "age": 31,
       "nat": "SEN",
       "num": 13
      },
      {
       "n": "Louis Mafouta",
       "pos": "FW",
       "age": 32,
       "nat": "CTA",
       "num": 14
      },
      {
       "n": "William Harhouz",
       "pos": "FW",
       "age": 26,
       "nat": "FRA",
       "num": 20
      },
      {
       "n": "Dame Gueye",
       "pos": "FW",
       "age": 31,
       "nat": "SEN",
       "num": 25
      },
      {
       "n": "Erwan Colas",
       "pos": "FW",
       "age": 29,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Enzo Vagner",
       "pos": "FW",
       "age": 20,
       "nat": "BRA",
       "num": 99
      }
     ]
    },
    {
     "id": "lens",
     "name": "Lens",
     "short": "RCL",
     "city": "Lens",
     "stadium": "Stade Bollaert-Delelis",
     "cap": 38223,
     "logo": "assets/logos/fra-lens.png",
     "rep": 82,
     "colors": [
      "#FFD200",
      "#E2001A"
     ],
     "players": [
      {
       "n": "Régis Gurtner",
       "pos": "GK",
       "age": 40,
       "nat": "FRA",
       "num": 1
      },
      {
       "n": "Mathieu Gorgelin",
       "pos": "GK",
       "age": 36,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Robin Risser",
       "pos": "GK",
       "age": 22,
       "nat": "FRA",
       "num": 40
      },
      {
       "n": "Ilan Jourdren",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 60
      },
      {
       "n": "Ruben Aguilar",
       "pos": "DF",
       "age": 33,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Maik Nawrocki",
       "pos": "DF",
       "age": 25,
       "nat": "POL",
       "num": 3
      },
      {
       "n": "Nidal Čelik",
       "pos": "DF",
       "age": 20,
       "nat": "BIH",
       "num": 4
      },
      {
       "n": "Samson Baidoo",
       "pos": "DF",
       "age": 22,
       "nat": "AUT",
       "num": 6
      },
      {
       "n": "Jhoanner Chávez",
       "pos": "DF",
       "age": 24,
       "nat": "ECU",
       "num": 13
      },
      {
       "n": "Matthieu Udol",
       "pos": "DF",
       "age": 30,
       "nat": "FRA",
       "num": 14
      },
      {
       "n": "Jean-Clair Todibo",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 20
      },
      {
       "n": "Saud Abdulhamid",
       "pos": "DF",
       "age": 27,
       "nat": "KSA",
       "num": 23
      },
      {
       "n": "Jonathan Gradit",
       "pos": "DF",
       "age": 34,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Ismaëlo Ganiou",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 25
      },
      {
       "n": "Souleymane Sagnan",
       "pos": "DF",
       "age": 21,
       "nat": "MLI",
       "num": 31
      },
      {
       "n": "Kyllian Antonio",
       "pos": "DF",
       "age": 18,
       "nat": "FRA",
       "num": 32
      },
      {
       "n": "Andrija Bulatović",
       "pos": "MF",
       "age": 19,
       "nat": "MNE",
       "num": 5
      },
      {
       "n": "Yacine Titraoui",
       "pos": "MF",
       "age": 23,
       "nat": "ALG",
       "num": 8
      },
      {
       "n": "Florian Thauvin",
       "pos": "MF",
       "age": 33,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Amadou Haidara",
       "pos": "MF",
       "age": 28,
       "nat": "MLI",
       "num": 21
      },
      {
       "n": "Michał Skóraś",
       "pos": "MF",
       "age": 26,
       "nat": "POL",
       "num": 22
      },
      {
       "n": "Michaël Cuisance",
       "pos": "MF",
       "age": 27,
       "nat": "FRA",
       "num": 27
      },
      {
       "n": "Mezian Mesloub",
       "pos": "MF",
       "age": 17,
       "nat": "POR",
       "num": 38
      },
      {
       "n": "Florian Sotoca",
       "pos": "FW",
       "age": 36,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Thorgan Hazard",
       "pos": "FW",
       "age": 33,
       "nat": "BEL",
       "num": 9
      },
      {
       "n": "Odsonne Édouard",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Abdallah Sima",
       "pos": "FW",
       "age": 25,
       "nat": "SEN",
       "num": 19
      },
      {
       "n": "Junior Kadile",
       "pos": "FW",
       "age": 24,
       "nat": "COD",
       "num": 28
      },
      {
       "n": "Franjo Ivanović",
       "pos": "FW",
       "age": 23,
       "nat": "CRO",
       "num": 29
      }
     ]
    },
    {
     "id": "lille",
     "name": "Lille",
     "short": "LIL",
     "city": "Lille",
     "stadium": "Decathlon Arena – Stade Pierre-Mauroy",
     "cap": 50186,
     "logo": "assets/logos/fra-lille.png",
     "rep": 84,
     "colors": [
      "#E01E13",
      "#1E2A5A"
     ],
     "players": [
      {
       "n": "Berke Özer",
       "pos": "GK",
       "age": 26,
       "nat": "TUR",
       "num": 1
      },
      {
       "n": "Orlando Gill",
       "pos": "GK",
       "age": 26,
       "nat": "PAR",
       "num": 12
      },
      {
       "n": "Loun Srdanović",
       "pos": "DF",
       "age": 20,
       "nat": "SUI",
       "num": 2
      },
      {
       "n": "Nathan Ngoy",
       "pos": "DF",
       "age": 23,
       "nat": "BEL",
       "num": 3
      },
      {
       "n": "Alexsandro",
       "pos": "DF",
       "age": 27,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Romain Perraud",
       "pos": "DF",
       "age": 29,
       "nat": "FRA",
       "num": 15
      },
      {
       "n": "Tiago Santos",
       "pos": "DF",
       "age": 24,
       "nat": "POR",
       "num": 22
      },
      {
       "n": "Tanguy Nianzou",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Calvin Verdonk",
       "pos": "DF",
       "age": 29,
       "nat": "IDN",
       "num": 24
      },
      {
       "n": "Isaac Cossier",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 26
      },
      {
       "n": "Maxima Goffi",
       "pos": "DF",
       "age": 18,
       "nat": "FRA",
       "num": 38
      },
      {
       "n": "Nabil Bentaleb",
       "pos": "MF",
       "age": 32,
       "nat": "ALG",
       "num": 6
      },
      {
       "n": "Hákon Haraldsson",
       "pos": "MF",
       "age": 23,
       "nat": "ISL",
       "num": 10
      },
      {
       "n": "Maurits Kjærgaard",
       "pos": "MF",
       "age": 23,
       "nat": "DEN",
       "num": 14
      },
      {
       "n": "Ngal'ayel Mukau",
       "pos": "MF",
       "age": 22,
       "nat": "COD",
       "num": 17
      },
      {
       "n": "Benjamin André",
       "pos": "MF",
       "age": 36,
       "nat": "FRA",
       "num": 21
      },
      {
       "n": "Dilane Bakwa",
       "pos": "FW",
       "age": 24,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Ethan Mbappé",
       "pos": "FW",
       "age": 19,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Olivier Giroud",
       "pos": "FW",
       "age": 40,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Osame Sahraoui",
       "pos": "FW",
       "age": 25,
       "nat": "MAR",
       "num": 11
      },
      {
       "n": "Ayase Ueda",
       "pos": "FW",
       "age": 28,
       "nat": "JPN",
       "num": 18
      },
      {
       "n": "Başar Önal",
       "pos": "FW",
       "age": 22,
       "nat": "TUR",
       "num": 19
      },
      {
       "n": "Gaëtan Perrin",
       "pos": "FW",
       "age": 30,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Hamza Igamane",
       "pos": "FW",
       "age": 24,
       "nat": "MAR",
       "num": 29
      },
      {
       "n": "Soriba Diaoune",
       "pos": "FW",
       "age": 19,
       "nat": "FRA",
       "num": 35
      }
     ]
    },
    {
     "id": "lorient",
     "name": "Lorient",
     "short": "LOR",
     "city": "Lorient",
     "stadium": "Stade du Moustoir",
     "cap": 18110,
     "logo": "assets/logos/fra-lorient.png",
     "rep": 77,
     "colors": [
      "#F26522",
      "#000000"
     ],
     "players": [
      {
       "n": "Benjamin Leroy",
       "pos": "GK",
       "age": 37,
       "nat": "FRA",
       "num": 1
      },
      {
       "n": "Bingourou Kamara",
       "pos": "GK",
       "age": 30,
       "nat": "SEN",
       "num": 21
      },
      {
       "n": "Yvon Mvogo",
       "pos": "GK",
       "age": 32,
       "nat": "SUI",
       "num": 38
      },
      {
       "n": "Alec Georgen",
       "pos": "DF",
       "age": 28,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Montassar Talbi",
       "pos": "DF",
       "age": 28,
       "nat": "TUN",
       "num": 3
      },
      {
       "n": "Formose Mendy",
       "pos": "DF",
       "age": 25,
       "nat": "SEN",
       "num": 5
      },
      {
       "n": "Dembo Sylla",
       "pos": "DF",
       "age": 24,
       "nat": "GUI",
       "num": 20
      },
      {
       "n": "Srđan Kuzmić",
       "pos": "DF",
       "age": 22,
       "nat": "SVN",
       "num": 30
      },
      {
       "n": "Nathaniel Adjei",
       "pos": "DF",
       "age": 24,
       "nat": "GHA",
       "num": 32
      },
      {
       "n": "Arsène Kouassi",
       "pos": "DF",
       "age": 22,
       "nat": "BFA",
       "num": 43
      },
      {
       "n": "Nosa Edward Obaretin",
       "pos": "DF",
       "age": 23,
       "nat": "ITA",
       "num": 55
      },
      {
       "n": "Isaak Touré",
       "pos": "DF",
       "age": 23,
       "nat": "FRA",
       "num": 95
      },
      {
       "n": "Bandiougou Fadiga",
       "pos": "MF",
       "age": 25,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Noah Cadiou",
       "pos": "MF",
       "age": 28,
       "nat": "GLP",
       "num": 8
      },
      {
       "n": "Théo Le Bris",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Jean-Victor Makengo",
       "pos": "MF",
       "age": 28,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Daniel Semedo",
       "pos": "MF",
       "age": null,
       "nat": "POR",
       "num": 23
      },
      {
       "n": "Gabin Bernardeau",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 33
      },
      {
       "n": "Arthur Avom",
       "pos": "MF",
       "age": 22,
       "nat": "CMR",
       "num": 62
      },
      {
       "n": "Noah Mbamba",
       "pos": "MF",
       "age": 21,
       "nat": "COD",
       "num": 72
      },
      {
       "n": "Panos Katseris",
       "pos": "MF",
       "age": 25,
       "nat": "GRE",
       "num": 77
      },
      {
       "n": "Mohamed Bamba",
       "pos": "FW",
       "age": 25,
       "nat": "CIV",
       "num": 9
      },
      {
       "n": "Isak Jensen",
       "pos": "FW",
       "age": 23,
       "nat": "DEN",
       "num": 10
      },
      {
       "n": "Aiyegun Tosin",
       "pos": "FW",
       "age": 28,
       "nat": "BEN",
       "num": 15
      },
      {
       "n": "Ibrahima Baldé",
       "pos": "FW",
       "age": 23,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Souleymane Faye",
       "pos": "FW",
       "age": 23,
       "nat": "SEN",
       "num": 19
      },
      {
       "n": "Mamadou Koné",
       "pos": "FW",
       "age": 20,
       "nat": "CIV",
       "num": 42
      }
     ]
    },
    {
     "id": "lyon",
     "name": "Lyon",
     "short": "LYO",
     "city": "Lyon",
     "stadium": "Groupama Stadium",
     "cap": 59186,
     "logo": "assets/logos/fra-lyon.png",
     "rep": 84,
     "colors": [
      "#FFFFFF",
      "#DA0012"
     ],
     "players": [
      {
       "n": "Dominik Greif",
       "pos": "GK",
       "age": 29,
       "nat": "SVK",
       "num": 1
      },
      {
       "n": "Justin Bengui",
       "pos": "GK",
       "age": 21,
       "nat": "FRA",
       "num": 25
      },
      {
       "n": "Rémy Descamps",
       "pos": "GK",
       "age": 30,
       "nat": "FRA",
       "num": 40
      },
      {
       "n": "Lassine Diarra",
       "pos": "GK",
       "age": 24,
       "nat": "MLI",
       "num": 50
      },
      {
       "n": "Nicolás Tagliafico",
       "pos": "DF",
       "age": 34,
       "nat": "ARG",
       "num": 3
      },
      {
       "n": "Zachary Athekame",
       "pos": "DF",
       "age": 22,
       "nat": "SUI",
       "num": 13
      },
      {
       "n": "Abner",
       "pos": "DF",
       "age": 26,
       "nat": "BRA",
       "num": 16
      },
      {
       "n": "Moussa Niakhaté",
       "pos": "DF",
       "age": 30,
       "nat": "SEN",
       "num": 19
      },
      {
       "n": "Felix Bacher",
       "pos": "DF",
       "age": 26,
       "nat": "AUT",
       "num": 20
      },
      {
       "n": "Ruben Kluivert",
       "pos": "DF",
       "age": 25,
       "nat": "NED",
       "num": 21
      },
      {
       "n": "Clinton Mata",
       "pos": "DF",
       "age": 34,
       "nat": "ANG",
       "num": 22
      },
      {
       "n": "Mohamed Ouédraogo",
       "pos": "DF",
       "age": 23,
       "nat": "BFA",
       "num": 76
      },
      {
       "n": "Noham Kamara",
       "pos": "DF",
       "age": 19,
       "nat": "FRA",
       "num": 85
      },
      {
       "n": "Mads Bidstrup",
       "pos": "MF",
       "age": 25,
       "nat": "DEN",
       "num": 2
      },
      {
       "n": "Tanner Tessmann",
       "pos": "MF",
       "age": 25,
       "nat": "USA",
       "num": 6
      },
      {
       "n": "Corentin Tolisso",
       "pos": "MF",
       "age": 32,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Pavel Šulc",
       "pos": "MF",
       "age": 25,
       "nat": "CZE",
       "num": 10
      },
      {
       "n": "Khalis Merah",
       "pos": "MF",
       "age": 19,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Tyler Morton",
       "pos": "MF",
       "age": 24,
       "nat": "ENG",
       "num": 23
      },
      {
       "n": "Noah Nartey",
       "pos": "MF",
       "age": 21,
       "nat": "DEN",
       "num": 99
      },
      {
       "n": "Ernest Nuamah",
       "pos": "FW",
       "age": 23,
       "nat": "GHA",
       "num": 7
      },
      {
       "n": "Keito Nakamura",
       "pos": "FW",
       "age": 26,
       "nat": "JPN",
       "num": 11
      },
      {
       "n": "Loïs Openda",
       "pos": "FW",
       "age": 26,
       "nat": "BEL",
       "num": 17
      },
      {
       "n": "Julien Duranville",
       "pos": "FW",
       "age": 20,
       "nat": "BEL",
       "num": 24
      },
      {
       "n": "Kaïl Boudache",
       "pos": "FW",
       "age": 20,
       "nat": "ALG",
       "num": 26
      },
      {
       "n": "Rémi Himbert",
       "pos": "FW",
       "age": 18,
       "nat": "FRA",
       "num": 45
      }
     ]
    },
    {
     "id": "marseille",
     "name": "Marseille",
     "short": "MAR",
     "city": "Marseille",
     "stadium": "CEPAC Vélodrome",
     "cap": 67394,
     "logo": "assets/logos/fra-marseille.png",
     "rep": 86,
     "colors": [
      "#FFFFFF",
      "#2FAEE0"
     ],
     "players": [
      {
       "n": "Jeffrey de Lange",
       "pos": "GK",
       "age": 28,
       "nat": "NED",
       "num": 1
      },
      {
       "n": "Jelle Van Neck",
       "pos": "GK",
       "age": 22,
       "nat": "BEL",
       "num": 40
      },
      {
       "n": "Théo Vermot",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 92
      },
      {
       "n": "CJ Egan-Riley",
       "pos": "DF",
       "age": 23,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Derek Cornelius",
       "pos": "DF",
       "age": 29,
       "nat": "CAN",
       "num": 13
      },
      {
       "n": "Bamo Meïté",
       "pos": "DF",
       "age": 25,
       "nat": "CIV",
       "num": 18
      },
      {
       "n": "Nayef Aguerd",
       "pos": "DF",
       "age": 30,
       "nat": "MAR",
       "num": 21
      },
      {
       "n": "Ulisses Garcia",
       "pos": "DF",
       "age": 30,
       "nat": "SUI",
       "num": 25
      },
      {
       "n": "Emerson Palmieri",
       "pos": "DF",
       "age": 32,
       "nat": "ITA",
       "num": 33
      },
      {
       "n": "Kelyann Bezahaf",
       "pos": "DF",
       "age": 20,
       "nat": "ALG",
       "num": 74
      },
      {
       "n": "Tochukwu Nnadi",
       "pos": "MF",
       "age": 23,
       "nat": "NGA",
       "num": 6
      },
      {
       "n": "Angel Gomes",
       "pos": "MF",
       "age": 26,
       "nat": "ENG",
       "num": 7
      },
      {
       "n": "Himad Abdelli",
       "pos": "MF",
       "age": 27,
       "nat": "ALG",
       "num": 8
      },
      {
       "n": "Geoffrey Kondogbia",
       "pos": "MF",
       "age": 33,
       "nat": "CTA",
       "num": 19
      },
      {
       "n": "Pierre-Emile Højbjerg",
       "pos": "MF",
       "age": 31,
       "nat": "DEN",
       "num": 23
      },
      {
       "n": "Tadjidine Mmadi",
       "pos": "MF",
       "age": 19,
       "nat": "FRA",
       "num": 43
      },
      {
       "n": "Keyliane Abdallah",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 48
      },
      {
       "n": "Nouhoum Kamissoko",
       "pos": "MF",
       "age": 21,
       "nat": "MLI",
       "num": 71
      },
      {
       "n": "Amine Harit",
       "pos": "MF",
       "age": 29,
       "nat": "MAR",
       "num": 77
      },
      {
       "n": "Amine Gouiri",
       "pos": "FW",
       "age": 26,
       "nat": "ALG",
       "num": 9
      },
      {
       "n": "Neal Maupay",
       "pos": "FW",
       "age": 30,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Igor Paixão",
       "pos": "FW",
       "age": 26,
       "nat": "BRA",
       "num": 14
      },
      {
       "n": "Timothy Weah",
       "pos": "FW",
       "age": 26,
       "nat": "USA",
       "num": 22
      },
      {
       "n": "Faris Moumbagna",
       "pos": "FW",
       "age": 26,
       "nat": "CMR",
       "num": 29
      }
     ]
    },
    {
     "id": "monaco",
     "name": "Monaco",
     "short": "MCO",
     "city": "Monaco",
     "stadium": "Stade Louis II",
     "cap": 16360,
     "logo": "assets/logos/fra-monaco.png",
     "rep": 85,
     "colors": [
      "#E63312",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Lukas Hradecky",
       "pos": "GK",
       "age": 37,
       "nat": "FIN",
       "num": 1
      },
      {
       "n": "Philipp Köhn",
       "pos": "GK",
       "age": 28,
       "nat": "SUI",
       "num": 16
      },
      {
       "n": "Jules Stawiecki",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 40
      },
      {
       "n": "Vanderson",
       "pos": "DF",
       "age": 25,
       "nat": "BRA",
       "num": 2
      },
      {
       "n": "Jordan Teze",
       "pos": "DF",
       "age": 27,
       "nat": "NED",
       "num": 4
      },
      {
       "n": "Christian Mawissa",
       "pos": "DF",
       "age": 21,
       "nat": "FRA",
       "num": 13
      },
      {
       "n": "Flávio Nazinho",
       "pos": "DF",
       "age": 23,
       "nat": "POR",
       "num": 20
      },
      {
       "n": "Mohammed Salisu",
       "pos": "DF",
       "age": 27,
       "nat": "GHA",
       "num": 22
      },
      {
       "n": "Samuel Nibombé",
       "pos": "DF",
       "age": 19,
       "nat": "BEL",
       "num": 44
      },
      {
       "n": "Ilane Touré",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 49
      },
      {
       "n": "Sadibou Sané",
       "pos": "DF",
       "age": 22,
       "nat": "SEN",
       "num": 72
      },
      {
       "n": "Denis Zakaria",
       "pos": "MF",
       "age": 30,
       "nat": "SUI",
       "num": 6
      },
      {
       "n": "Lamine Camara",
       "pos": "MF",
       "age": 22,
       "nat": "SEN",
       "num": 8
      },
      {
       "n": "Aleksandr Golovin",
       "pos": "MF",
       "age": 30,
       "nat": "RUS",
       "num": 10
      },
      {
       "n": "Eric Dier",
       "pos": "MF",
       "age": 32,
       "nat": "ENG",
       "num": 15
      },
      {
       "n": "Stanis Idumbo",
       "pos": "MF",
       "age": 21,
       "nat": "COD",
       "num": 17
      },
      {
       "n": "Takumi Minamino",
       "pos": "MF",
       "age": 31,
       "nat": "JPN",
       "num": 18
      },
      {
       "n": "Pape Cabral",
       "pos": "MF",
       "age": 19,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Mamadou Coulibaly",
       "pos": "MF",
       "age": 22,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Edan Diop",
       "pos": "MF",
       "age": 22,
       "nat": "FRA",
       "num": 37
      },
      {
       "n": "Aymen Assab",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 41
      },
      {
       "n": "Anis Soubeir",
       "pos": "MF",
       "age": 19,
       "nat": "MAR",
       "num": 46
      },
      {
       "n": "Mathys Detourbet",
       "pos": "FW",
       "age": 19,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Folarin Balogun",
       "pos": "FW",
       "age": 25,
       "nat": "USA",
       "num": 9
      },
      {
       "n": "Matthis Abline",
       "pos": "FW",
       "age": 23,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Mika Biereth",
       "pos": "FW",
       "age": 23,
       "nat": "DEN",
       "num": 14
      },
      {
       "n": "Paris Brunner",
       "pos": "FW",
       "age": 20,
       "nat": "GER",
       "num": 29
      },
      {
       "n": "Ansu Fati",
       "pos": "FW",
       "age": 24,
       "nat": "ESP",
       "num": 31
      },
      {
       "n": "Oumar Konaté",
       "pos": "FW",
       "age": 19,
       "nat": "CIV",
       "num": 42
      },
      {
       "n": "Safouane Benzahra",
       "pos": "FW",
       "age": null,
       "nat": "MAR",
       "num": 47
      }
     ]
    },
    {
     "id": "nice",
     "name": "Nice",
     "short": "NIC",
     "city": "Nice",
     "stadium": "Allianz Riviera",
     "cap": 36178,
     "logo": "assets/logos/fra-nice.png",
     "rep": 82,
     "colors": [
      "#E30613",
      "#000000"
     ],
     "players": [
      {
       "n": "Yehvann Diouf",
       "pos": "GK",
       "age": 27,
       "nat": "SEN",
       "num": 23
      },
      {
       "n": "Martin Ponsot",
       "pos": "GK",
       "age": null,
       "nat": "FRA",
       "num": 60
      },
      {
       "n": "Teddy Boulhendi",
       "pos": "GK",
       "age": 25,
       "nat": "ALG",
       "num": 77
      },
      {
       "n": "Ali Abdi",
       "pos": "DF",
       "age": 33,
       "nat": "TUN",
       "num": 2
      },
      {
       "n": "Mohamed Abdelmonem",
       "pos": "DF",
       "age": 27,
       "nat": "EGY",
       "num": 5
      },
      {
       "n": "Niels Nkounkou",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 27
      },
      {
       "n": "Antoine Mendy",
       "pos": "DF",
       "age": 22,
       "nat": "SEN",
       "num": 33
      },
      {
       "n": "Xavier Mandza",
       "pos": "DF",
       "age": 17,
       "nat": "FRA",
       "num": 35
      },
      {
       "n": "Alidu Seidu",
       "pos": "DF",
       "age": 26,
       "nat": "GHA",
       "num": 36
      },
      {
       "n": "Youssouf Ndayishimiye",
       "pos": "DF",
       "age": 28,
       "nat": "BDI",
       "num": 55
      },
      {
       "n": "Moïse Bombito",
       "pos": "DF",
       "age": 26,
       "nat": "CAN",
       "num": 64
      },
      {
       "n": "Hamza Koutoune",
       "pos": "DF",
       "age": 20,
       "nat": "MAR",
       "num": 84
      },
      {
       "n": "Jonathan Clauss",
       "pos": "DF",
       "age": 34,
       "nat": "FRA",
       "num": 92
      },
      {
       "n": "Hicham Boudaoui",
       "pos": "MF",
       "age": 27,
       "nat": "ALG",
       "num": 6
      },
      {
       "n": "Morgan Sanson",
       "pos": "MF",
       "age": 32,
       "nat": "FRA",
       "num": 8
      },
      {
       "n": "Laurent Abergel",
       "pos": "MF",
       "age": 33,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Issiaga Camara",
       "pos": "MF",
       "age": 21,
       "nat": "GUI",
       "num": 22
      },
      {
       "n": "Axel Witsel",
       "pos": "MF",
       "age": 37,
       "nat": "BEL",
       "num": 28
      },
      {
       "n": "Nassim Laarej",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 34
      },
      {
       "n": "Djibril Coulibaly",
       "pos": "MF",
       "age": 18,
       "nat": "FRA",
       "num": 39
      },
      {
       "n": "Everton Pereira",
       "pos": "MF",
       "age": 19,
       "nat": "FRA",
       "num": 87
      },
      {
       "n": "Salis Abdul Samed",
       "pos": "MF",
       "age": 26,
       "nat": "GHA",
       "num": 99
      },
      {
       "n": "Gauthier Hein",
       "pos": "FW",
       "age": 30,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Mohamed Amoura",
       "pos": "FW",
       "age": 26,
       "nat": "ALG",
       "num": 9
      },
      {
       "n": "Sofiane Diop",
       "pos": "FW",
       "age": 26,
       "nat": "MAR",
       "num": 10
      },
      {
       "n": "Elye Wahi",
       "pos": "FW",
       "age": 23,
       "nat": "CIV",
       "num": 11
      },
      {
       "n": "Isak Jansson",
       "pos": "FW",
       "age": 24,
       "nat": "SWE",
       "num": 21
      },
      {
       "n": "Nathan Ngoumou",
       "pos": "FW",
       "age": 26,
       "nat": "CMR",
       "num": 29
      },
      {
       "n": "Zoumana Diallo",
       "pos": "FW",
       "age": 21,
       "nat": "FRA",
       "num": 44
      }
     ]
    },
    {
     "id": "paris-fc",
     "name": "Paris FC",
     "short": "PFC",
     "city": "Paris",
     "stadium": "Stade Jean-Bouin",
     "cap": 20000,
     "logo": "assets/logos/fra-paris-fc.png",
     "rep": 78,
     "colors": [
      "#001E50",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Kevin Trapp",
       "pos": "GK",
       "age": 36,
       "nat": "GER",
       "num": 1
      },
      {
       "n": "Obed Nkambadio",
       "pos": "GK",
       "age": 23,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Emmanuel Mbemba",
       "pos": "DF",
       "age": null,
       "nat": "FRA",
       "num": 3
      },
      {
       "n": "Moustapha Mbow",
       "pos": "DF",
       "age": 26,
       "nat": "SEN",
       "num": 5
      },
      {
       "n": "Otávio",
       "pos": "DF",
       "age": 24,
       "nat": "BRA",
       "num": 6
      },
      {
       "n": "Hamari Traoré",
       "pos": "DF",
       "age": 34,
       "nat": "MLI",
       "num": 14
      },
      {
       "n": "Nhoa Sangui",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 19
      },
      {
       "n": "Yoan Koré",
       "pos": "DF",
       "age": 22,
       "nat": "FRA",
       "num": 25
      },
      {
       "n": "Thibault De Smet",
       "pos": "DF",
       "age": 28,
       "nat": "BEL",
       "num": 28
      },
      {
       "n": "Samir Chergui",
       "pos": "DF",
       "age": 27,
       "nat": "ALG",
       "num": 31
      },
      {
       "n": "Diego Coppola",
       "pos": "DF",
       "age": 22,
       "nat": "ITA",
       "num": 42
      },
      {
       "n": "Vincent Marchetti",
       "pos": "MF",
       "age": 29,
       "nat": "FRA",
       "num": 4
      },
      {
       "n": "Pablo Pagis",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 7
      },
      {
       "n": "Patrick Zabi",
       "pos": "MF",
       "age": 20,
       "nat": "CIV",
       "num": 8
      },
      {
       "n": "Ilan Kebbal",
       "pos": "MF",
       "age": 28,
       "nat": "ALG",
       "num": 10
      },
      {
       "n": "Adama Camara",
       "pos": "MF",
       "age": 30,
       "nat": "MLI",
       "num": 17
      },
      {
       "n": "Maxime Lopez",
       "pos": "MF",
       "age": 29,
       "nat": "FRA",
       "num": 21
      },
      {
       "n": "Rudy Matondo",
       "pos": "MF",
       "age": 18,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Pierre Lees-Melou",
       "pos": "MF",
       "age": 33,
       "nat": "FRA",
       "num": 33
      },
      {
       "n": "Lassine Sinayoko",
       "pos": "FW",
       "age": 27,
       "nat": "MLI",
       "num": 9
      },
      {
       "n": "Jean-Philippe Krasso",
       "pos": "FW",
       "age": 29,
       "nat": "CIV",
       "num": 11
      },
      {
       "n": "Luca Koleosho",
       "pos": "FW",
       "age": 22,
       "nat": "ITA",
       "num": 15
      },
      {
       "n": "Omar Sissoko",
       "pos": "FW",
       "age": 20,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Moses Simon",
       "pos": "FW",
       "age": 31,
       "nat": "NGA",
       "num": 27
      },
      {
       "n": "Jonathan Ikoné",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 93
      }
     ]
    },
    {
     "id": "psg",
     "name": "Paris Saint-Germain",
     "short": "PSG",
     "city": "Paris",
     "stadium": "Parc des Princes",
     "cap": 47926,
     "logo": "assets/logos/fra-psg.png",
     "rep": 95,
     "colors": [
      "#004170",
      "#DA291C"
     ],
     "players": [
      {
       "n": "Alessandro Longoni",
       "pos": "GK",
       "age": 18,
       "nat": "ITA",
       "num": 16
      },
      {
       "n": "Lucas Chevalier",
       "pos": "GK",
       "age": 25,
       "nat": "FRA",
       "num": 30
      },
      {
       "n": "Matvey Safonov",
       "pos": "GK",
       "age": 27,
       "nat": "RUS",
       "num": 39
      },
      {
       "n": "Achraf Hakimi",
       "pos": "DF",
       "age": 28,
       "nat": "MAR",
       "num": 2
      },
      {
       "n": "Lucas Beraldo",
       "pos": "DF",
       "age": 23,
       "nat": "BRA",
       "num": 4
      },
      {
       "n": "Marquinhos",
       "pos": "DF",
       "age": 32,
       "nat": "BRA",
       "num": 5
      },
      {
       "n": "Illia Zabarnyi",
       "pos": "DF",
       "age": 24,
       "nat": "UKR",
       "num": 6
      },
      {
       "n": "Lucas Digne",
       "pos": "DF",
       "age": 33,
       "nat": "FRA",
       "num": 12
      },
      {
       "n": "Lucas Hernandez",
       "pos": "DF",
       "age": 30,
       "nat": "FRA",
       "num": 21
      },
      {
       "n": "Nuno Mendes",
       "pos": "DF",
       "age": 24,
       "nat": "POR",
       "num": 25
      },
      {
       "n": "Willian Pacho",
       "pos": "DF",
       "age": 25,
       "nat": "ECU",
       "num": 51
      },
      {
       "n": "Fabián Ruiz",
       "pos": "MF",
       "age": 30,
       "nat": "ESP",
       "num": 8
      },
      {
       "n": "Maghnes Akliouche",
       "pos": "MF",
       "age": 24,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Vitinha",
       "pos": "MF",
       "age": 26,
       "nat": "POR",
       "num": 17
      },
      {
       "n": "Senny Mayulu",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Dro Fernández",
       "pos": "MF",
       "age": 18,
       "nat": "ESP",
       "num": 27
      },
      {
       "n": "Warren Zaïre-Emery",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 33
      },
      {
       "n": "João Neves",
       "pos": "MF",
       "age": 22,
       "nat": "POR",
       "num": 87
      },
      {
       "n": "Khvicha Kvaratskhelia",
       "pos": "FW",
       "age": 25,
       "nat": "GEO",
       "num": 7
      },
      {
       "n": "Ferran Torres",
       "pos": "FW",
       "age": 26,
       "nat": "ESP",
       "num": 9
      },
      {
       "n": "Ousmane Dembélé",
       "pos": "FW",
       "age": 29,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Désiré Doué",
       "pos": "FW",
       "age": 21,
       "nat": "FRA",
       "num": 14
      },
      {
       "n": "Mika Godts",
       "pos": "FW",
       "age": 21,
       "nat": "BEL",
       "num": 22
      },
      {
       "n": "Quentin Ndjantou",
       "pos": "FW",
       "age": 19,
       "nat": "FRA",
       "num": 47
      }
     ]
    },
    {
     "id": "rennes",
     "name": "Rennes",
     "short": "REN",
     "city": "Rennes",
     "stadium": "Roazhon Park",
     "cap": 29778,
     "logo": "assets/logos/fra-rennes.png",
     "rep": 82,
     "colors": [
      "#E2001A",
      "#000000"
     ],
     "players": [
      {
       "n": "Nicolas Lemaître",
       "pos": "GK",
       "age": 29,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Brice Samba",
       "pos": "GK",
       "age": 32,
       "nat": "FRA",
       "num": 30
      },
      {
       "n": "Kilian Belazzoug",
       "pos": "GK",
       "age": null,
       "nat": "ALG",
       "num": 60
      },
      {
       "n": "Charlie Cresswell",
       "pos": "DF",
       "age": 24,
       "nat": "ENG",
       "num": 4
      },
      {
       "n": "Gonçalo Oliveira",
       "pos": "DF",
       "age": 20,
       "nat": "POR",
       "num": 5
      },
      {
       "n": "Bryan Reynolds",
       "pos": "DF",
       "age": 25,
       "nat": "USA",
       "num": 14
      },
      {
       "n": "Aboubakar Nagida",
       "pos": "DF",
       "age": 21,
       "nat": "CMR",
       "num": 18
      },
      {
       "n": "Anthony Rouault",
       "pos": "DF",
       "age": 25,
       "nat": "FRA",
       "num": 24
      },
      {
       "n": "Quentin Merlin",
       "pos": "DF",
       "age": 24,
       "nat": "FRA",
       "num": 26
      },
      {
       "n": "Abdelhamid Aït Boudlal",
       "pos": "DF",
       "age": 20,
       "nat": "MAR",
       "num": 48
      },
      {
       "n": "Djaoui Cissé",
       "pos": "MF",
       "age": 22,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Ludovic Blas",
       "pos": "MF",
       "age": 28,
       "nat": "MTQ",
       "num": 10
      },
      {
       "n": "Sebastian Szymański",
       "pos": "MF",
       "age": 27,
       "nat": "POL",
       "num": 17
      },
      {
       "n": "Valentin Rongier",
       "pos": "MF",
       "age": 32,
       "nat": "FRA",
       "num": 21
      },
      {
       "n": "Adrien Thomasson",
       "pos": "MF",
       "age": 33,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Mahdi Camara",
       "pos": "MF",
       "age": 28,
       "nat": "FRA",
       "num": 45
      },
      {
       "n": "Henrick Do Marcolino",
       "pos": "MF",
       "age": 20,
       "nat": "GAB",
       "num": 65
      },
      {
       "n": "Przemysław Frankowski",
       "pos": "MF",
       "age": 31,
       "nat": "POL",
       "num": 95
      },
      {
       "n": "Ayanda Sishuba",
       "pos": "MF",
       "age": 21,
       "nat": "BEL",
       "num": null
      },
      {
       "n": "Esteban Lepaul",
       "pos": "FW",
       "age": 26,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Musa Al-Taamari",
       "pos": "FW",
       "age": 29,
       "nat": "JOR",
       "num": 11
      },
      {
       "n": "Eliezer Mayenda",
       "pos": "FW",
       "age": 21,
       "nat": "ESP",
       "num": 12
      },
      {
       "n": "Boulaye Dia",
       "pos": "FW",
       "age": 30,
       "nat": "SEN",
       "num": 22
      },
      {
       "n": "Elías Legendre",
       "pos": "FW",
       "age": 18,
       "nat": "ECU",
       "num": 35
      },
      {
       "n": "Arnaud Nordin",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 70
      },
      {
       "n": "Issa Soumaré",
       "pos": "FW",
       "age": 26,
       "nat": "SEN",
       "num": 90
      }
     ]
    },
    {
     "id": "strasbourg",
     "name": "Strasbourg",
     "short": "STR",
     "city": "Strasbourg",
     "stadium": "Stade de la Meinau",
     "cap": 32000,
     "logo": "assets/logos/fra-strasbourg.png",
     "rep": 81,
     "colors": [
      "#009FE3",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Filip Jörgensen",
       "pos": "GK",
       "age": 24,
       "nat": "DEN",
       "num": 1
      },
      {
       "n": "Miłosz Piekutowski",
       "pos": "GK",
       "age": 20,
       "nat": "POL",
       "num": 12
      },
      {
       "n": "Jeyland Mitchell",
       "pos": "DF",
       "age": 22,
       "nat": "CRC",
       "num": 4
      },
      {
       "n": "Ismaël Doukouré",
       "pos": "DF",
       "age": 23,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Mateo Del Blanco",
       "pos": "DF",
       "age": 23,
       "nat": "ARG",
       "num": 15
      },
      {
       "n": "Genesis Antwi",
       "pos": "DF",
       "age": 19,
       "nat": "SWE",
       "num": 16
      },
      {
       "n": "Lucas Høgsberg",
       "pos": "DF",
       "age": 20,
       "nat": "DEN",
       "num": 24
      },
      {
       "n": "Karim Coulibaly",
       "pos": "DF",
       "age": 19,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Oso",
       "pos": "DF",
       "age": 23,
       "nat": "ESP",
       "num": 36
      },
      {
       "n": "Hermann Malonga",
       "pos": "DF",
       "age": 18,
       "nat": "FRA",
       "num": null
      },
      {
       "n": "Maxi Oyedele",
       "pos": "MF",
       "age": 22,
       "nat": "POL",
       "num": 8
      },
      {
       "n": "Gio Reyna",
       "pos": "MF",
       "age": 24,
       "nat": "USA",
       "num": 10
      },
      {
       "n": "Dário Essugo",
       "pos": "MF",
       "age": 21,
       "nat": "POR",
       "num": 14
      },
      {
       "n": "Pape Demba Diop",
       "pos": "MF",
       "age": 23,
       "nat": "SEN",
       "num": 21
      },
      {
       "n": "Diogo Sousa",
       "pos": "MF",
       "age": 20,
       "nat": "POR",
       "num": 23
      },
      {
       "n": "Omari Kellyman",
       "pos": "MF",
       "age": 21,
       "nat": "ENG",
       "num": 26
      },
      {
       "n": "Tyrese Noubissie",
       "pos": "MF",
       "age": 17,
       "nat": "FRA",
       "num": 28
      },
      {
       "n": "Samir El Mourabet",
       "pos": "MF",
       "age": 21,
       "nat": "MAR",
       "num": 29
      },
      {
       "n": "Benjamin Brantlind",
       "pos": "MF",
       "age": 18,
       "nat": "SWE",
       "num": 45
      },
      {
       "n": "Sam Amo-Ameyaw",
       "pos": "FW",
       "age": 20,
       "nat": "ENG",
       "num": 7
      },
      {
       "n": "Joaquín Panichelli",
       "pos": "FW",
       "age": 24,
       "nat": "ARG",
       "num": 9
      },
      {
       "n": "Sebastian Nanasi",
       "pos": "FW",
       "age": 24,
       "nat": "SWE",
       "num": 11
      },
      {
       "n": "Fábio Baldé",
       "pos": "FW",
       "age": 21,
       "nat": "POR",
       "num": 19
      },
      {
       "n": "Martial Godo",
       "pos": "FW",
       "age": 23,
       "nat": "CIV",
       "num": 20
      },
      {
       "n": "Jacobo Ortega",
       "pos": "FW",
       "age": 20,
       "nat": "ESP",
       "num": 30
      },
      {
       "n": "Ghianny Kodia",
       "pos": "FW",
       "age": null,
       "nat": "FRA",
       "num": 37
      },
      {
       "n": "Conrad Harder",
       "pos": "FW",
       "age": 21,
       "nat": "DEN",
       "num": 40
      },
      {
       "n": "Deivid Washington",
       "pos": "FW",
       "age": 21,
       "nat": "BRA",
       "num": 42
      },
      {
       "n": "Gessime Yassine",
       "pos": "FW",
       "age": 21,
       "nat": "MAR",
       "num": 80
      },
      {
       "n": "Sékou Mara",
       "pos": "FW",
       "age": 24,
       "nat": "FRA",
       "num": null
      }
     ]
    },
    {
     "id": "toulouse",
     "name": "Toulouse",
     "short": "TOU",
     "city": "Toulouse",
     "stadium": "Stadium de Toulouse",
     "cap": 33150,
     "logo": "assets/logos/fra-toulouse.png",
     "rep": 79,
     "colors": [
      "#3C2882",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Guillaume Restes",
       "pos": "GK",
       "age": 21,
       "nat": "FRA",
       "num": 16
      },
      {
       "n": "Naïme Saïd Mchindra",
       "pos": "GK",
       "age": 21,
       "nat": "COM",
       "num": 30
      },
      {
       "n": "Mathys Niflore",
       "pos": "GK",
       "age": 19,
       "nat": "FRA",
       "num": 60
      },
      {
       "n": "Rasmus Nicolaisen",
       "pos": "DF",
       "age": 29,
       "nat": "DEN",
       "num": 2
      },
      {
       "n": "Seny Koumbassa",
       "pos": "DF",
       "age": 19,
       "nat": "FRA",
       "num": 5
      },
      {
       "n": "Christ Tapé",
       "pos": "DF",
       "age": 20,
       "nat": "CIV",
       "num": 12
      },
      {
       "n": "David Odogu",
       "pos": "DF",
       "age": 20,
       "nat": "GER",
       "num": 19
      },
      {
       "n": "Rafik Messali",
       "pos": "DF",
       "age": 23,
       "nat": "ALG",
       "num": 22
      },
      {
       "n": "Ismaïl Diallo",
       "pos": "DF",
       "age": 23,
       "nat": "FRA",
       "num": 94
      },
      {
       "n": "Alexis Vossah",
       "pos": "MF",
       "age": 18,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Thomas Jørgensen",
       "pos": "MF",
       "age": 21,
       "nat": "DEN",
       "num": 8
      },
      {
       "n": "Niko Sigur",
       "pos": "MF",
       "age": 23,
       "nat": "CAN",
       "num": 14
      },
      {
       "n": "Aron Dønnum",
       "pos": "MF",
       "age": 28,
       "nat": "NOR",
       "num": 15
      },
      {
       "n": "Abu Francis",
       "pos": "MF",
       "age": 25,
       "nat": "GHA",
       "num": 17
      },
      {
       "n": "Mathis Amougou",
       "pos": "MF",
       "age": 20,
       "nat": "FRA",
       "num": 18
      },
      {
       "n": "Cristian Cásseres",
       "pos": "MF",
       "age": 26,
       "nat": "VEN",
       "num": 23
      },
      {
       "n": "Niklas Schmidt",
       "pos": "MF",
       "age": 28,
       "nat": "GER",
       "num": 31
      },
      {
       "n": "Aymen Amaaouch",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 49
      },
      {
       "n": "Julián Vignolo",
       "pos": "FW",
       "age": 20,
       "nat": "ARG",
       "num": 7
      },
      {
       "n": "Santiago Hidalgo",
       "pos": "FW",
       "age": 21,
       "nat": "ARG",
       "num": 9
      },
      {
       "n": "Sion Oppong",
       "pos": "FW",
       "age": 19,
       "nat": "SWE",
       "num": 11
      },
      {
       "n": "Jacen Russell-Rowe",
       "pos": "FW",
       "age": 24,
       "nat": "CAN",
       "num": 13
      },
      {
       "n": "Casper Tengstedt",
       "pos": "FW",
       "age": 26,
       "nat": "DEN",
       "num": 20
      },
      {
       "n": "Ilyas Azizi",
       "pos": "FW",
       "age": 18,
       "nat": "FRA",
       "num": 37
      }
     ]
    },
    {
     "id": "troyes",
     "name": "Troyes",
     "short": "TRO",
     "city": "Troyes",
     "stadium": "Stade de l'Aube",
     "cap": 21877,
     "logo": "assets/logos/fra-troyes.png",
     "rep": 75,
     "colors": [
      "#004B8D",
      "#FFFFFF"
     ],
     "players": [
      {
       "n": "Zacharie Boucher",
       "pos": "GK",
       "age": 34,
       "nat": "FRA",
       "num": 1
      },
      {
       "n": "Patrick Beach",
       "pos": "GK",
       "age": 23,
       "nat": "AUS",
       "num": 33
      },
      {
       "n": "Hillel Konaté",
       "pos": "GK",
       "age": 31,
       "nat": "BFA",
       "num": 40
      },
      {
       "n": "Lucas Maronnier",
       "pos": "DF",
       "age": 26,
       "nat": "FRA",
       "num": 2
      },
      {
       "n": "Anis Ouzenadji",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 3
      },
      {
       "n": "Junior Diaz",
       "pos": "DF",
       "age": 23,
       "nat": "CIV",
       "num": 4
      },
      {
       "n": "Paolo Gozzi",
       "pos": "DF",
       "age": 25,
       "nat": "ITA",
       "num": 5
      },
      {
       "n": "Adrien Monfray",
       "pos": "DF",
       "age": 36,
       "nat": "FRA",
       "num": 6
      },
      {
       "n": "Ismaël Boura",
       "pos": "DF",
       "age": 26,
       "nat": "COM",
       "num": 14
      },
      {
       "n": "Noah Donkor",
       "pos": "DF",
       "age": null,
       "nat": "FRA",
       "num": 31
      },
      {
       "n": "Enisio Carneiro",
       "pos": "DF",
       "age": null,
       "nat": "FRA",
       "num": 41
      },
      {
       "n": "Yvann Titi",
       "pos": "DF",
       "age": 20,
       "nat": "FRA",
       "num": 44
      },
      {
       "n": "Mouhamed Diop",
       "pos": "MF",
       "age": 26,
       "nat": "SEN",
       "num": 8
      },
      {
       "n": "Merwan Ifnaoui",
       "pos": "MF",
       "age": 28,
       "nat": "FRA",
       "num": 10
      },
      {
       "n": "Iron Gomis",
       "pos": "MF",
       "age": 27,
       "nat": "FRA",
       "num": 11
      },
      {
       "n": "Antoine Mille",
       "pos": "MF",
       "age": 29,
       "nat": "FRA",
       "num": 17
      },
      {
       "n": "Hugo Picard",
       "pos": "MF",
       "age": 23,
       "nat": "FRA",
       "num": 22
      },
      {
       "n": "Alexandre Phliponeau",
       "pos": "MF",
       "age": 26,
       "nat": "FRA",
       "num": 26
      },
      {
       "n": "Dermane Karim",
       "pos": "MF",
       "age": 23,
       "nat": "TOG",
       "num": 29
      },
      {
       "n": "Roman Murcy",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 35
      },
      {
       "n": "Idrissa Soukouna",
       "pos": "MF",
       "age": null,
       "nat": "FRA",
       "num": 36
      },
      {
       "n": "Kandet Diawara",
       "pos": "FW",
       "age": 26,
       "nat": "GUI",
       "num": 7
      },
      {
       "n": "Jérémy Le Douaron",
       "pos": "FW",
       "age": 28,
       "nat": "FRA",
       "num": 9
      },
      {
       "n": "Renaud Ripart",
       "pos": "FW",
       "age": 33,
       "nat": "FRA",
       "num": 20
      },
      {
       "n": "Timothé Nkada",
       "pos": "FW",
       "age": 27,
       "nat": "FRA",
       "num": 23
      },
      {
       "n": "Ibrahim Traoré",
       "pos": "FW",
       "age": 38,
       "nat": "FRA",
       "num": 34
      },
      {
       "n": "Christ Batola",
       "pos": "FW",
       "age": 17,
       "nat": "FRA",
       "num": 37
      },
      {
       "n": "Yacouba Koné",
       "pos": "FW",
       "age": null,
       "nat": "CIV",
       "num": 39
      }
     ]
    }
   ]
  }
 ]
};
