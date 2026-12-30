// data-clubs.js — klub Super League & Championship Indonesia komposisi 2026-27
// (per Wikipedia, diambil 26 Des 2026; lihat CREDITS-DATA.md), logo asli di
// assets/logos/<id>.png, skuat asli di js/data-real.js. Nama mengikuti identitas
// terbaru: malut=Java United, pskc=Garudayaksa, adhyaksa=Isenmulang Kalteng, dst.
// Championship di game 18 klub (persiwa/Liga 4 tidak dimasukkan agar format 34 pekan).
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  MG.LEAGUE_NAMES = { 1: 'Super League', 2: 'Championship' };
  // strength: kekuatan dasar skuat, fan: basis suporter 1-10, ticket: harga tiket (Rp).
  MG.CLUBS_L1 = [
    { id:'persija', name:'Persija Jakarta', short:'PSJ', city:'Jakarta', stadium:'Jakarta International Stadium', cap:82000, strength:76, fan:10, ticket:75000, island:'Jawa', color:'#e35205', rival:'persib' },
    { id:'persib', name:'Persib Bandung', short:'PSB', city:'Bandung', stadium:'Gelora Bandung Lautan Api', cap:38000, strength:77, fan:10, ticket:70000, island:'Jawa', color:'#1d4ed8', rival:'persija' },
    { id:'persebaya', name:'Persebaya Surabaya', short:'SBY', city:'Surabaya', stadium:'Gelora Bung Tomo', cap:46000, strength:75, fan:9, ticket:60000, island:'Jawa', color:'#16a34a', rival:'arema' },
    { id:'arema', name:'Arema FC', short:'ARE', city:'Malang', stadium:'Kanjuruhan', cap:38000, strength:73, fan:8, ticket:50000, island:'Jawa', color:'#2563eb', rival:'persebaya' },
    { id:'baliutd', name:'Bali United', short:'BAL', city:'Gianyar', stadium:'Kapten I Wayan Dipta', cap:18000, strength:75, fan:6, ticket:60000, island:'Bali', color:'#dc2626', rival:'psm' },
    { id:'borneo', name:'Borneo FC', short:'BOR', city:'Samarinda', stadium:'Segiri', cap:16000, strength:74, fan:5, ticket:50000, island:'Kalimantan', color:'#f97316', rival:'barito' },
    { id:'psm', name:'PSM Makassar', short:'PSM', city:'Parepare', stadium:'B.J. Habibie', cap:20000, strength:74, fan:7, ticket:50000, island:'Sulawesi', color:'#b91c1c', rival:'baliutd' },
    { id:'dewa', name:'Dewa United Banten', short:'DEW', city:'Tangerang', stadium:'Banten International Stadium', cap:30000, strength:75, fan:4, ticket:50000, island:'Jawa', color:'#ca8a04', rival:'persita' },
    { id:'persik', name:'Persik Kediri', short:'KDR', city:'Kediri', stadium:'Brawijaya', cap:10000, strength:71, fan:6, ticket:40000, island:'Jawa', color:'#7c3aed', rival:'arema' },
    { id:'madura', name:'Madura United', short:'MAD', city:'Pamekasan', stadium:'Gelora Madura', cap:15000, strength:72, fan:6, ticket:40000, island:'Jawa', color:'#dc2626', rival:'persebaya' },
    { id:'malut', name:'Java United', short:'MAL', city:'Semarang', stadium:'Gelora Kie Raha', cap:15000, strength:72, fan:5, ticket:45000, island:'Maluku', color:'#991b1b', rival:'psbs' },
    { id:'persita', name:'Persita Tangerang', short:'TNG', city:'Tangerang', stadium:'Indomilk Arena', cap:15000, strength:70, fan:5, ticket:45000, island:'Jawa', color:'#6d28d9', rival:'dewa' },
    { id:'bhayangkara', name:'Bhayangkara Lampung', short:'BHA', city:'Bandar Lampung', stadium:'Sumpah Pemuda', cap:7159, strength:73, fan:5, ticket:45000, island:'Sumatra', color:'#b45309', rival:'semen' },
    { id:'psim', name:'PSIM Yogyakarta', short:'YOG', city:'Yogyakarta', stadium:'Mandala Krida', cap:35000, strength:70, fan:7, ticket:35000, island:'Jawa', color:'#1d4ed8', rival:'pss' },
    { id:'persijap', name:'Persijap Jepara', short:'JPR', city:'Jepara', stadium:'Gelora Bumi Kartini', cap:20000, strength:69, fan:5, ticket:30000, island:'Jawa', color:'#b91c1c', rival:'psis' },
    { id:'pss', name:'PSS Sleman', short:'PSS', city:'Sleman', stadium:'Maguwoharjo', cap:31000, strength:70, fan:7, ticket:45000, island:'Jawa', color:'#15803d', rival:'persis' },
    { id:'pskc', name:'Garudayaksa FC', short:'CMH', city:'Cimahi', stadium:'Sangkuriang', cap:5000, strength:68, fan:3, ticket:30000, island:'Jawa', color:'#f97316', rival:'persib' },
    { id:'adhyaksa', name:'Isenmulang Kalteng', short:'ADH', city:'Tangerang', stadium:'Benteng Taruna', cap:15000, strength:68, fan:3, ticket:30000, island:'Jawa', color:'#ca8a04', rival:'persita' }
  ];

  MG.CLUBS_L2 = [
    { id:'psis', name:'PSIS Semarang', short:'SMG', city:'Semarang', stadium:'Jatidiri', cap:25000, strength:71, fan:7, ticket:45000, island:'Jawa', color:'#1e40af', rival:'persis' },
    { id:'barito', name:'Barito Putera', short:'BAR', city:'Martapura', stadium:'Demang Lehman', cap:6500, strength:68, fan:5, ticket:40000, island:'Kalimantan', color:'#eab308', rival:'borneo' },
    { id:'psbs', name:'PSBS Biak', short:'BIA', city:'Biak', stadium:'Cendrawasih', cap:15000, strength:69, fan:4, ticket:40000, island:'Papua', color:'#0891b2', rival:'malut' },
    { id:'semen', name:'Semen Padang', short:'SPF', city:'Padang', stadium:'Gelora Haji Agus Salim', cap:11000, strength:69, fan:6, ticket:40000, island:'Sumatra', color:'#b91c1c', rival:'psms' },
    { id:'persis', name:'Persis Solo', short:'SOL', city:'Solo', stadium:'Manahan', cap:20000, strength:72, fan:7, ticket:50000, island:'Jawa', color:'#dc2626', rival:'psis' },
    { id:'psms', name:'PSMS Medan', short:'MDN', city:'Medan', stadium:'Teladan', cap:20000, strength:66, fan:7, ticket:35000, island:'Sumatra', color:'#16a34a', rival:'semen' },
    { id:'persiraja', name:'Persiraja Banda Aceh', short:'ACE', city:'Banda Aceh', stadium:'Harapan Bangsa', cap:45000, strength:65, fan:6, ticket:30000, island:'Sumatra', color:'#f97316', rival:'psms' },
    { id:'sriwijaya', name:'Sriwijaya FC', short:'SFC', city:'Palembang', stadium:'Gelora Sriwijaya', cap:23000, strength:65, fan:6, ticket:35000, island:'Sumatra', color:'#eab308', rival:'psms' },
    { id:'persela', name:'Persela Lamongan', short:'LAM', city:'Lamongan', stadium:'Surajaya', cap:16000, strength:66, fan:6, ticket:35000, island:'Jawa', color:'#0891b2', rival:'gresik' },
    { id:'gresik', name:'Gresik United', short:'GRS', city:'Gresik', stadium:'Gelora Joko Samudro', cap:25000, strength:64, fan:5, ticket:30000, island:'Jawa', color:'#eab308', rival:'persela' },
    { id:'deltras', name:'Deltras Sidoarjo', short:'DEL', city:'Sidoarjo', stadium:'Gelora Delta', cap:35000, strength:64, fan:5, ticket:30000, island:'Jawa', color:'#dc2626', rival:'persebaya' },
    { id:'persipura', name:'Persipura Jayapura', short:'JYP', city:'Jayapura', stadium:'Lukas Enembe', cap:40000, strength:66, fan:7, ticket:35000, island:'Papua', color:'#dc2626', rival:'psbs' },
    { id:'kalteng', name:'Kalteng Putra', short:'KAL', city:'Palangka Raya', stadium:'Tuah Pahoe', cap:5000, strength:62, fan:3, ticket:30000, island:'Kalimantan', color:'#16a34a', rival:'barito' },
    { id:'persiba', name:'Persiba Balikpapan', short:'BPP', city:'Balikpapan', stadium:'Batakan', cap:40000, strength:64, fan:5, ticket:30000, island:'Kalimantan', color:'#1e40af', rival:'borneo' },
    { id:'sulut', name:'Sulut United', short:'SUL', city:'Manado', stadium:'Klabat', cap:10000, strength:62, fan:3, ticket:30000, island:'Sulawesi', color:'#0891b2', rival:'psm' },
    { id:'persipal', name:'Donggala United', short:'PAL', city:'Palu', stadium:'Gawalise', cap:20000, strength:62, fan:4, ticket:30000, island:'Sulawesi', color:'#16a34a', rival:'sulut' },
    { id:'persekat', name:'Persekat Tegal', short:'TGL', city:'Tegal', stadium:'Tri Sanja', cap:10000, strength:63, fan:4, ticket:30000, island:'Jawa', color:'#dc2626', rival:'persijap' },
    { id:'bekasi', name:'Adhyaksa FC Bekasi', short:'BKS', city:'Bekasi', stadium:'Patriot Candrabhaga', cap:30000, strength:64, fan:4, ticket:30000, island:'Jawa', color:'#1d4ed8', rival:'persija' }
  ];

  // Lawan ASEAN Cup (knockout). Rating lebih tinggi: bintang ASEAN 80-86.
  MG.CLUBS_ASEAN = [
    { id:'buriram', name:'Buriram United', short:'BUR', city:'Buriram (Thailand)', stadium:'Chang Arena', cap:32000, strength:82, fan:8, ticket:80000, island:'ASEAN', color:'#1d4ed8', rival:'' },
    { id:'bangkok', name:'Bangkok United', short:'BKK', city:'Bangkok (Thailand)', stadium:'Thammasat', cap:25000, strength:80, fan:6, ticket:70000, island:'ASEAN', color:'#dc2626', rival:'' },
    { id:'jdt', name:'Johor Darul Ta’zim', short:'JDT', city:'Johor (Malaysia)', stadium:'Sultan Ibrahim', cap:40000, strength:83, fan:8, ticket:80000, island:'ASEAN', color:'#1e3a8a', rival:'' },
    { id:'selangor', name:'Selangor FC', short:'SEL', city:'Shah Alam (Malaysia)', stadium:'MBPJ', cap:25000, strength:78, fan:7, ticket:60000, island:'ASEAN', color:'#b91c1c', rival:'' },
    { id:'lion', name:'Lion City Sailors', short:'LCS', city:'Singapura', stadium:'Bishan', cap:6000, strength:79, fan:4, ticket:90000, island:'ASEAN', color:'#2563eb', rival:'' },
    { id:'hanoi', name:'Hanoi FC', short:'HAN', city:'Hanoi (Vietnam)', stadium:'Hang Day', cap:22000, strength:79, fan:7, ticket:60000, island:'ASEAN', color:'#7c3aed', rival:'' },
    { id:'kaya', name:'Kaya FC Iloilo', short:'KAY', city:'Iloilo (Filipina)', stadium:'Iloilo Sports Complex', cap:7000, strength:76, fan:4, ticket:50000, island:'ASEAN', color:'#eab308', rival:'' },
    { id:'shandong', name:'Port FC', short:'POR', city:'Bangkok (Thailand)', stadium:'PAT Stadium', cap:12000, strength:79, fan:5, ticket:60000, island:'ASEAN', color:'#f97316', rival:'' }
  ];


  MG.FIRST_NAMES = ['Rizky','Fajar','Dimas','Bagas','Yusuf','Andika','Rian','Eko','Budi','Agus','Hendra','Wahyu','Dedi','Ilham','Rafli','Fikri','Galih','Arif','Bayu','Cahyo','Doni','Erfan','Fandi','Gilang','Hafiz','Iqbal','Joko','Kurnia','Lukman','Maulana','Naufal','Oki','Putra','Rahmat','Satria','Tegar','Umar','Vicky','Wawan','Yoga','Zainal','Alfian','Bambang','Cecep','Dadang','Eman','Ferdi','Guntur','Heri','Irfan','Jajang','Kiki','Lucky','Maman','Nana','Opick','Pandu','Rudi','Slamet','Taufik','Ujang','Willy','Yayan','Zulfikar','Ade','Bima','Candra','Dedi','Evan','Faisal','Gio','Hanif','Ivan','Jefri','Kevin','Leo','Mario','Nico','Oscar','Paulo','Rico','Stefan','Timo','Victor'];
  MG.LAST_NAMES = ['Pratama','Saputra','Nugroho','Hidayat','Ramadhan','Firmansyah','Setiawan','Kurniawan','Prabowo','Santoso','Wijaya','Utama','Permana','Anggara','Budiman','Chandra','Darsono','Effendi','Fauzi','Gunawan','Hartono','Irawan','Jaya','Kusuma','Laksana','Mahesa','Nugraha','Oktavian','Pangestu','Qodri','Rahardjo','Suharto','Tirtayasa','Utomo','Vardhana','Wibowo','Yudhistira','Zainuddin','Alamsyah','Basri','Cahyono','Darmawan','Erlangga','Firdaus','Gautama','Hakim','Iskandar','Julianto','Kadir','Lubis','Mauludi','Nasution','Omar','Pasha','Rasyid','Siregar','Tambunan','Usman','Wahyudi','Yusuf','Zahra','Akbar','Bahar','Cahya','Damanik','Ekaputra','Fadillah','Ginting','Halim','Indra','Jatmiko','Karim','Latif','Manalu','Napitupulu','Ondihon','Panjaitan','Rajagukguk','Simanjuntak','Tampubolon','Ujung','Waruwu','Yakobus','Zega'];
  MG.STAFF_FIRST = ['Bambang','Slamet','Hendra','Agus','Rudi','Dedi','Joko','Budi','Eko','Wahyu','Andi','Rina','Sari','Dewi','Maya','Fitri','Ayu','Ratna','Lilis','Nina'];
  MG.STAFF_LAST = ['Pamungkas','Nurkholis','Sutrisno','Wibowo','Hidayat','Prasetyo','Kusnadi','Rahman','Santoso','Widodo','Hartawan','Salim','Gunarto','Mahmud','Rasyid','Fauzan','Ilyas','Zarkasih','Mulyana','Taufiq'];

  MG.FORMATIONS = {
    '4-3-3':  ['GK','LB','LCB','RCB','RB','DMF','CMF','AMF','LW','ST','RW'],
    '4-2-3-1':['GK','LB','LCB','RCB','RB','DMF','CMF','LW','AMF','RW','ST'],
    '4-4-2':  ['GK','LB','LCB','RCB','RB','LMF','CMF','CMF','RMF','ST','ST'],
    '3-5-2':  ['GK','LCB','CB','RCB','LWB','DMF','CMF','AMF','RWB','ST','ST'],
    '3-4-3':  ['GK','LCB','CB','RCB','LWB','CMF','CMF','RWB','LW','ST','RW'],
    '5-3-2':  ['GK','LWB','LCB','CB','RCB','RWB','DMF','CMF','AMF','ST','ST'],
    '4-1-4-1':['GK','LB','LCB','RCB','RB','DMF','LMF','CMF','AMF','RMF','ST'],
    '4-3-2-1':['GK','LB','LCB','RCB','RB','DMF','CMF','CMF','AMF','SS','ST'],
    '4-4-1-1':['GK','LB','LCB','RCB','RB','LMF','CMF','CMF','RMF','SS','ST'],
    '4-1-2-1-2':['GK','LB','LCB','RCB','RB','DMF','CMF','CMF','AMF','ST','ST']
  };

  // V2.8.2: koordinat preview taktik per formasi [x%, y%] di lapangan
  // vertikal (y kecil = menyerang ke atas, GK di bawah). Garis formasi
  // terbaca apa adanya: 4-3-3 = 4 bek sejajar, 3 gelandang, 3 penyerang.
  MG.FORMATION_LAYOUT = {
    '4-3-3':  [[50,93],[13,73],[38,77],[62,77],[87,73],[50,55],[29,45],[71,45],[15,17],[50,9],[85,17]],
    '4-2-3-1':[[50,93],[13,73],[38,77],[62,77],[87,73],[36,57],[64,57],[15,31],[50,27],[85,31],[50,9]],
    '4-4-2':  [[50,93],[13,73],[38,77],[62,77],[87,73],[13,44],[38,48],[62,48],[87,44],[36,11],[64,11]],
    '3-5-2':  [[50,93],[26,76],[50,79],[74,76],[11,47],[36,54],[50,43],[64,54],[89,47],[36,11],[64,11]],
    '3-4-3':  [[50,93],[26,76],[50,79],[74,76],[11,46],[38,50],[62,50],[89,46],[15,17],[50,9],[85,17]],
    '5-3-2':  [[50,93],[11,66],[29,76],[50,79],[71,76],[89,66],[29,45],[50,50],[71,45],[36,11],[64,11]],
    '4-1-4-1':[[50,93],[13,73],[38,77],[62,77],[87,73],[50,60],[13,38],[38,42],[62,42],[87,38],[50,9]],
    '4-3-2-1':[[50,93],[13,73],[38,77],[62,77],[87,73],[29,50],[50,55],[71,50],[36,27],[64,27],[50,9]],
    '4-4-1-1':[[50,93],[13,73],[38,77],[62,77],[87,73],[13,46],[38,50],[62,50],[87,46],[50,27],[50,9]],
    '4-1-2-1-2':[[50,93],[13,73],[38,77],[62,77],[87,73],[50,61],[29,45],[71,45],[50,29],[36,10],[64,10]]
  };
  MG.formationLayout = function (formation) {
    return MG.FORMATION_LAYOUT[formation] || MG.FORMATION_LAYOUT['4-3-3'];
  };

  // V2.9.2: posisi slot formasi bisa diubah per slot (kecuali GK terkunci).
  // Pilihan dibatasi area yang masuk akal dari posisi awal slot, mis.
  // RW/RWF -> SS dan DMF -> CMF. Koordinat kanonis tiap posisi di pitch
  // vertikal [x%, y%] (y kecil = menyerang ke atas).
  MG.POSITION_COORDS = {
    GK:[50,93], LB:[13,73], LCB:[38,77], CB:[50,79], RCB:[62,77], RB:[87,73],
    LWB:[11,58], RWB:[89,58], DMF:[50,57], CMF:[50,45], AMF:[50,29],
    LMF:[13,42], RMF:[87,42], LW:[15,17], LWF:[15,15], RW:[85,17], RWF:[85,15],
    SS:[50,24], CF:[50,11], ST:[50,9], DF:[50,76], MF:[50,45], FW:[50,14]
  };
  MG.SLOT_POSITION_OPTIONS = {
    GK:['GK'],
    LB:['LB','LWB','LCB','LMF'], LCB:['LCB','CB','LB','DMF'],
    CB:['CB','LCB','RCB','DMF'], RCB:['RCB','CB','RB','DMF'],
    RB:['RB','RWB','RCB','RMF'],
    LWB:['LWB','LB','LMF','LW'], RWB:['RWB','RB','RMF','RW'],
    DMF:['DMF','CMF','CB','AMF'], CMF:['CMF','DMF','AMF','LMF','RMF'],
    AMF:['AMF','CMF','SS','LW','RW'],
    LMF:['LMF','LW','LWB','CMF','AMF'], RMF:['RMF','RW','RWB','CMF','AMF'],
    LW:['LW','LWF','LMF','SS','ST'], LWF:['LWF','LW','SS','ST','LMF'],
    RW:['RW','RWF','RMF','SS','ST'], RWF:['RWF','RW','SS','ST','RMF'],
    SS:['SS','ST','CF','AMF','LW','RW'], CF:['CF','ST','SS','LW','RW'],
    ST:['ST','CF','SS','LW','RW']
  };
  MG.slotPositionOptions = function (originalSlot) {
    return (MG.SLOT_POSITION_OPTIONS[originalSlot] || [originalSlot]).slice();
  };
  // Koordinat chip untuk posisi efektif; posisi sentral yang berasal dari
  // slot sayap tetap miring ke sisi asalnya (RW->SS tidak menimpa ST).
  MG.positionCoord = function (pos, originalSlot, layoutXY) {
    if (pos === originalSlot && layoutXY) return layoutXY.slice();
    var xy = (MG.POSITION_COORDS[pos] || layoutXY || [50, 50]).slice();
    var central = ['CB','DMF','CMF','AMF','SS','CF','ST'].indexOf(pos) >= 0;
    if (central && layoutXY && Math.abs(layoutXY[0] - 50) > 18)
      xy[0] = layoutXY[0] < 50 ? 38 : 62;
    return xy;
  };

  // V3.12: kartu pitch tidak boleh saling tumpuk di formasi mana pun,
  // termasuk setelah ganti posisi slot. Rect kartu lebar ~20,5% dan
  // tinggi ~13,5% pitch, jadi tiap pasangan wajib dx>=20,5 ATAU
  // dy>=13,5 (target internal +0,12 agar lolos margin float).
  // Repulsion polos macet pada 5 bek sejajar (span kartu > lebar
  // lapangan), jadi dipakai penurunan gradien deterministik: penalti
  // tumpang-tindih ox*oy + jangkar kuadrat ke posisi asal (formasi
  // tetap terbaca, GK bawah FW atas) + jitter sinus kecil yang
  // meluruh untuk memecah simetri (stagger vertikal). Tanpa acak:
  // input sama selalu hasil sama. Koordinat ter-clamp x 11-89,
  // y 6-94. Input tidak dimutasi.
  MG.deoverlapPitchCoords = function (coords) {
    var W = 20.5 + 0.12, H = 13.5 + 0.12;
    function clampPt(p) {
      p[0] = Math.min(89, Math.max(11, p[0]));
      p[1] = Math.min(94, Math.max(6, p[1]));
      return p;
    }
    var orig = (coords || []).map(function (c) {
      return [Number(c && c[0]) || 50, Number(c && c[1]) || 50];
    });
    var pts = orig.map(function (p) { return clampPt(p.slice()); });
    // Titik persis sama (mis. dua slot jadi posisi sama) digeser pola
    // tetap dulu, kalau tidak gradiennya nol dan tidak pernah pisah.
    var seen = {};
    pts.forEach(function (p, i) {
      var key = Math.round(p[0] * 1000) + ',' + Math.round(p[1] * 1000);
      var k = seen[key] || 0;
      seen[key] = k + 1;
      if (k) {
        p[0] += (k % 3 - 1) * 1.2;
        p[1] += (Math.floor(k / 3) % 3 - 1) * 1.2;
        clampPt(p);
      }
    });
    var vel = pts.map(function () { return [0, 0]; });
    var ITERS = 4000;
    for (var it = 0; it < ITERS; it++) {
      var grad = pts.map(function (p, i) {
        return [0.4 * (p[0] - orig[i][0]), 0.4 * (p[1] - orig[i][1])];
      });
      var overlap = false;
      for (var i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var dx = pts[j][0] - pts[i][0];
          var dy = pts[j][1] - pts[i][1];
          var ox = W - Math.abs(dx);
          var oy = H - Math.abs(dy);
          if (ox <= 0 || oy <= 0) continue;
          overlap = true;
          var sx = dx > 0 ? 1 : dx < 0 ? -1 : ((i + j) % 2 ? 1 : -1);
          var sy = dy > 0 ? 1 : dy < 0 ? -1 : ((i * 7 + j) % 2 ? 1 : -1);
          grad[i][0] += oy * sx;
          grad[i][1] += ox * sy;
          grad[j][0] -= oy * sx;
          grad[j][1] -= ox * sy;
        }
      }
      if (!overlap) break;
      var lr = 0.01 * (1 - 0.8 * it / ITERS);
      var temp = Math.max(0, 1 - it / (ITERS * 0.6));
      pts.forEach(function (p, idx) {
        var jx = temp * 0.5 * Math.sin(it * 0.11 + idx * 2.399);
        var jy = temp * 0.8 * Math.cos(it * 0.09 + idx * 1.7);
        vel[idx][0] = 0.8 * vel[idx][0] - lr * grad[idx][0] + lr * jx;
        vel[idx][1] = 0.8 * vel[idx][1] - lr * grad[idx][1] + lr * jy;
        p[0] += vel[idx][0];
        p[1] += vel[idx][1];
        clampPt(p);
      });
    }
    return pts.map(function (p) {
      return [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100];
    });
  };

  MG.STAFF_ROLES = [
    { key:'commercial', name:'Direktur Komersial', desc:'Mengurus sponsor, tiket, merchandise. Rating tinggi menaikkan nilai sponsor, okupansi stadion, dan penjualan merchandise.' },
    { key:'headcoach', name:'Kepala Pelatih', desc:'Memimpin latihan tim utama. Rating tinggi mempercepat perkembangan pemain dan menambah bonus taktik di laga.' },
    { key:'assistant', name:'Asisten Pelatih', desc:'Membantu latihan dan persiapan laga. Rating tinggi menambah efektivitas latihan dan menjaga moral skuat.' },
    { key:'gkcoach', name:'Pelatih Kiper', desc:'Melatih kiper secara khusus. Rating tinggi mempercepat perkembangan kiper dan sedikit menurunkan kebobolan.' },
    { key:'fitness', name:'Pelatih Fisik', desc:'Mengatur beban fisik dan pemulihan stamina. Rating tinggi membuat pemain lebih bugar dan jarang kelelahan.' },
    { key:'physio', name:'Kepala Medis / Fisioterapis', desc:'Mengurus cedera dan rehabilitasi. Rating tinggi mempercepat pemulihan dan menurunkan risiko cedera.' },
    { key:'scout', name:'Kepala Pemandu Bakat', desc:'Mencari pemain. Rating tinggi memberi rekomendasi transfer yang lebih akurat dan menemukan pemain bagus yang murah.' },
    { key:'academy', name:'Direktur Akademi', desc:'Mengembangkan pemain muda. Rating tinggi menghasilkan prospek akademi yang lebih bagus tiap musim.' },
    { key:'analyst', name:'Analis Data', desc:'Menganalisis lawan. Rating tinggi memberi laporan lawan dan bonus kecil saat menghadapi tim yang dianalisis.' },
    { key:'ops', name:'Manajer Operasional', desc:'Mengurus operasional klub dan perjalanan. Rating tinggi menurunkan biaya operasional dan kelelahan perjalanan tandang.' }
  ];

  MG.SPONSORS = [
    { name:'Kopi Nusantara', tier:'utama', base: 9e9, years:2, note:'Nilai besar, kontrak 2 musim' },
    { name:'Bank Artha', tier:'utama', base: 11e9, years:1, note:'Nilai terbesar, 1 musim, target tinggi' },
    { name:'OjekKu', tier:'utama', base: 7.5e9, years:3, note:'Stabil 3 musim' },
    { name:'Mie SedapRasa', tier:'utama', base: 6e9, years:2, note:'Aman, tanpa tekanan' },
    { name:'TokoOnlineID', tier:'utama', base: 8.5e9, years:2, note:'Bonus okupansi stadion' }
  ];
  MG.APPAREL = [
    { name:'GarudaSport', base: 1.8e9, note:'Merchandise kuat' },
    { name:'NusantaraKit', base: 1.2e9, note:'Harga bersahabat' },
    { name:'EliteWear', base: 2.4e9, note:'Premium, penjualan per unit tinggi' }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
