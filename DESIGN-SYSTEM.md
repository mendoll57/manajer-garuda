# Manajer Garuda — Design System

Dashboard gelap Bahasa Indonesia, target utama HP portrait 390px.
Dokumen ini patokan revisi UI: semua nilai konkret (px/hex/ms), tanpa
deskriptor generik. Ikon: `js/icons.js` (`MG.icon(nama, ukuran)`).

Dial desain (dari taste-skill, disetel untuk dashboard data, bukan landing):
`DESIGN_VARIANCE 3` (grid simetris, urutan terbaca), `MOTION_INTENSITY 2`
(feedback sentuh saja), `VISUAL_DENSITY 8` (padat data, tapi target sentuh
tetap >= 44px).

## Referensi skill (riset GitHub, 26 Des 2026)

| Repo | URL | Lisensi | Prinsip konkret yang diambil |
|---|---|---|---|
| nextlevelbuilder/ui-ux-pro-max-skill | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT | Design system sebagai output eksplisit (pola + warna + tipografi + efek + anti-pattern + checklist pra-kirim); checklist-nya: tanpa emoji sebagai ikon (pakai SVG), kontras teks >= 4.5:1, focus state terlihat, `prefers-reduced-motion`, teks/chip tidak terpotong, uji 375px. Anti-pattern yang difilter per industri, bukan selera bebas. |
| Leonxlnx/taste-skill | https://github.com/Leonxlnx/taste-skill | MIT | Baca brief dulu sebelum layout (dashboard kerja != halaman jualan); tiga dial variance/motion/density; maks 1 warna aksen, saturasi < 80%; larang default: gradasi ungu AI, hero tengah di atas mesh gelap, 3 kartu fitur sama rata, glassmorphism di semua permukaan; cek hasil di browser (screenshot) sebelum kirim, bukan percaya kode. |
| senlindesign/taste-skill | https://github.com/senlindesign/taste-skill | MIT (badge + "MIT © 2025 Sen Lin" di README; repo tanpa file LICENSE terpisah) | Token saja tidak cukup, catat alasan (Trigger → Decision → Reason → Evidence); minimal 1 trade-off restraint; audit anti-slop pakai grep, bukan scan mental; warna < 5% luas layar = dekorasi, bukan warna brand. Skill lokal `~/workspace/custom-skills/taste_design/` berasal dari sini. |
| wwewtech/anti-slop-design | https://github.com/wwewtech/anti-slop-design | MIT | Aturan 1-ke-3: 1 aksi utama per viewport, maks 3 aksi pendukung; grid spasial 4/8px; radius bersarang `R_dalam = max(0, R_luar - padding)`; permukaan monokrom pekat + border hairline 1px `rgba(255,255,255,.08)` menggantikan blob gradasi indigo/ungu; ikon vektor satu bobot stroke menggantikan emoji; angka tabular (`font-variant-numeric: tabular-nums`); state interaktif lengkap (default/hover/focus-visible/active/loading/error/success/disabled); transisi lambat 400ms ease-in dilarang. |

Tidak ada kode/path ikon yang disalin dari repo di atas; yang diambil
prinsipnya. Path ikon di `js/icons.js` digambar sendiri.

## Token warna

Satu aksen tegas: hijau lapangan. Amber dan merah hanya semantik
(peringatan/bahaya), bukan dekorasi. Biru dekoratif lama (`#38bdf8`)
dihapus; info memakai muted atau aksen.

```css
:root{
  --bg:#0B0F0E;            /* kanvas: hitam kehijauan, solid, tanpa gradasi */
  --bg2:#0F1513;           /* lapisan di atas kanvas (modal, topbar) */
  --surface:#151C19;       /* kartu */
  --surface2:#1B2420;      /* kartu di dalam kartu / baris terangkat */
  --line:#26312C;          /* border solid setara hairline putih 8% di atas --bg */
  --text:#EDF2EF;          /* 17.0:1 di atas --bg */
  --muted:#9AA8A1;         /* 7.8:1 di atas --bg, 7.0:1 di atas --surface */
  --faint:#6E7D75;         /* 4.5:1; hanya meta besar/placeholder, bukan body */
  --accent:#2FBF71;        /* satu-satunya aksen; 8.1:1 di atas --bg */
  --accent-ink:#06130B;    /* teks di atas tombol aksen; 8.0:1 */
  --accent-dim:rgba(47,191,113,.14); /* latar nav aktif / baris klub sendiri */
  --warn:#E8A33D;          /* semantik: peringatan, zona waspada */
  --danger:#E5484D;        /* semantik: bahaya, degradasi, cedera */
  --pitch:#175C33;         /* permukaan lapangan taktik (representasional) */
}
```

Aturan pakai:

- Latar body solid `--bg`. Gradasi hanya boleh di permukaan lapangan
  (garis potong rumput), tidak di latar halaman/kartu/tombol.
- Aksen menempati < 10% luas layar: tombol aksi utama, nav aktif,
  baris klub sendiri, meter sehat, ikon status baik.
- Warna klub (`data-clubs.js`) hanya di badge klub, tidak menyebar ke UI.
- Badge status: latar `--surface2` + teks berwarna semantik + border
  `--line`; bukan blok warna jenuh penuh.

## Tipografi

Satu keluarga sistem (tanpa unduhan font, game harus ringan offline):
`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
Hierarki dari ukuran + bobot, bukan warna-warni.

| Peran | Ukuran | Bobot | Line-height | Catatan |
|---|---|---|---|---|
| Skor besar | 36px | 800 | 1.1 | tabular-nums |
| Judul layar (h1) | 24px | 800 | 1.2 | letter-spacing -0.01em |
| Judul kartu (h2) | 17px | 700 | 1.3 | dengan ikon 20px di kiri, gap 8px |
| Judul sub (h3) | 15px | 700 | 1.35 | |
| Body | 15px | 400 | 1.5 | maks ~65ch |
| Body kecil / tabel | 14px | 400 | 1.45 | angka tabular-nums |
| Meta / label | 12px | 600 | 1.4 | uppercase hanya untuk label KPI/tabel, letter-spacing .04em |
| Label nav bawah | 11px | 600 | 1.2 | tidak uppercase |

Semua angka uang, rating, menit, klasemen: `font-variant-numeric: tabular-nums`
supaya kolom tidak bergeser saat nilai berubah.

## Spasi, radius, bayangan

Grid 4/8px. Skala yang boleh dipakai: 4, 8, 12, 16, 20, 24, 32px.
Nilai di luar skala (7px, 10px, 14px) dianggap bug revisi.

- Padding halaman: 16px kiri-kanan di 390px; antar-kartu 12px.
- Padding kartu: 16px; kartu padat (baris daftar): 12px 16px.
- Gap ikon-teks: 8px. Gap antar-tombol: 8px.
- Radius: kartu 14px, tombol/input 10px, chip/badge 999px, modal 18px
  (sudut atas saja di mobile). Radius bersarang: elemen di dalam kartu
  berpadding 16px memakai maks 14-16 -> 10px untuk tombol di dalam kartu
  tetap 10px, kotak KPI di dalam kartu 10px, bukan 14px lagi.
- Bayangan: kartu tanpa bayangan (pemisah = border `--line` 1px).
  Hanya elemen melayang: toast/modal `0 12px 32px rgba(0,0,0,.5)`,
  bottom nav pemisah border atas, bukan bayangan.

## Target sentuh dan navigasi

- Semua elemen yang bisa ditekan: tinggi min 44px, lebar min 44px.
  Tombol kecil di tabel tetap 44px tinggi (padding vertikal, bukan font
  diperkecil). Baris tabel yang bisa ditekan: min-height 48px.
- Bottom nav mobile: fixed bawah, tinggi 56px + `env(safe-area-inset-bottom)`,
  maks 5 tujuan utama terlihat (Beranda, Skuat, Taktik, Transfer, Lainnya)
  atau scroll horizontal dengan indikator; tiap item ikon 22px di atas
  label 11px, area tekan penuh 56px. Item aktif: ikon+label `--accent`
  di atas `--accent-dim`, bukan hanya perubahan warna teks tipis.
  Konten halaman diberi padding-bottom 72px + safe-area supaya tidak
  tertutup nav.
- Topbar sticky 56px: badge klub 36px, nama klub 15px/700 (ellipsis),
  meta 12px muted, tombol Main Laga 44px tinggi di kanan — satu-satunya
  aksi utama yang selalu terlihat (aturan 1-ke-3).
- Aksi utama per layar: 1 tombol aksen penuh. Aksi pendukung maks 3,
  gaya secondary (`--surface2` + border). Aksi merusak: teks/border
  `--danger`, bukan tombol merah penuh, kecuali konfirmasi akhir.

## Tabel (390px)

- Bungkus `.tablewrap{overflow-x:auto}` dengan kolom pertama sticky
  (`position:sticky;left:0;background:var(--surface)`) supaya nama
  pemain/klub tetap terlihat saat geser.
- Sel: padding 10px 8px, font 14px, `white-space:nowrap` hanya kolom
  angka; kolom nama boleh membungkus 2 baris.
- Header: 12px/600 uppercase muted, border bawah `--line`.
- Baris klub sendiri: latar `--accent-dim`, teks 700. Zona klasemen:
  titik 8px berwarna semantik (CSS) atau ikon `trophy` 14px untuk
  peringkat 1 — bukan emoji lingkaran.
- Petunjuk geser: fade 24px di tepi kanan tabel yang bisa digeser,
  atau teks meta "geser untuk kolom lain" sekali di atas tabel.

## Ikon

`MG.icon(nama, ukuran)` dari `js/icons.js`: SVG inline, viewBox 24,
stroke 1.8, `currentColor`, ujung garis bulat. 45 ikon + alias
(`team`, `staff`, `finance`, `facilities`, `training`, `scout`, dll).

- Ukuran baku: nav 22px, judul kartu 20px, tombol 18px, inline teks
  16px, status tabel 14px. Ikon selalu sejajar tengah dengan teks
  (`display:inline-flex;vertical-align:-3px` atau flex gap 8px).
- Ikon tidak pernah berdiri sendiri tanpa label, kecuali tutup (close)
  dan kembali (back) yang wajib punya `aria-label`.
- Warna ikon = warna teks di sekitarnya; aksen hanya untuk status aktif/baik.
- Dilarang: emoji/simbol teks sebagai ikon (termasuk ▶ ★ ● 🟢 🔴 ✕),
  ikon dari library eksternal, mencampur bobot stroke.

Pemetaan pengganti emoji lama -> ikon: 🏠 home, 👥 users, ♟ tactics,
🧑‍💼/💼 briefcase, 🔁 transfer, 💰 wallet, 🏆 trophy, 📅 calendar,
🏟 building, 📰 news, ▶ play, 💾 save, 🏥 medical, 🎯 target,
🏃 dumbbell, 🔭 target, 🆓 tag, 🥇 medal, 🌏 globe, 📜 scroll,
🛍 bag, 🎟 ticket, ✈ plane, 🌱 sprout, 🔥 flame, 🏁 flag,
✅ check, ⚠ alert, ❌ ban, ℹ info, ⚽ ball, 🦅 shield (logo teks
"Manajer Garuda" + shield, bukan emoji elang), ✕ close, ← back,
→ arrow, 🟢/🔴 titik CSS semantik.

## Prinsip anti-slop yang diterapkan

1. Satu aksen, permukaan netral kehijauan, border hairline; tanpa blob
   gradasi indigo/ungu, tanpa glassmorphism, tanpa teks gradasi.
2. Tanpa emoji sebagai ikon; satu set SVG satu bobot stroke.
3. Tanpa kartu bertumpuk dekoratif: kartu hanya untuk kelompok data
   nyata; daftar panjang memakai baris berpemisah border, bukan kartu
   di dalam kartu di dalam kartu. KPI bukan 3 kartu sama rata berisi
   angka vanity — angka yang ditampilkan harus bisa ditindaklanjuti
   (saldo, posisi, target dewan).
4. Tanpa label eyebrow uppercase di atas setiap judul; judul kartu
   langsung menyebut isinya, ikon 20px sebagai penanda.
5. Tanpa pengulangan metrik yang sama di topbar, kartu, dan tabel
   sekaligus; satu sumber kebenaran per layar.
6. State lengkap tiap tombol: default, `:active` scale .98 (100ms),
   `:focus-visible` ring 2px `--accent` offset 2px, disabled opacity
   .45 + tanpa pointer. Transisi maks 160ms; hormati
   `prefers-reduced-motion`.
7. Restraint: hierarki dari ukuran/bobot/spasi dulu; warna hanya
   untuk aksi utama dan status. Trade-off yang diterima: layar terlihat
   lebih tenang, klub dibedakan lewat badge, bukan tema warna per klub.
8. Cek visual sebelum kirim: screenshot 390px tiap layar, periksa
   teks terpotong, nav menutup konten, tabel bisa digeser; audit
   emoji pakai grep, bukan ingatan.

## Checklist pra-kirim revisi UI

- [ ] `grep -P "[\x{1F000}-\x{1FAFF}\x{2600}-\x{27BF}]" js/ui.js` = 0 hasil
- [ ] Semua nilai spasi dari skala 4/8; radius sesuai token
- [ ] Target sentuh >= 44px (nav, tombol kecil, baris tabel)
- [ ] Kontras teks >= 4.5:1; `--faint` tidak untuk body
- [ ] Satu tombol aksen per layar; maks 3 aksi pendukung
- [ ] Screenshot 390px: tidak ada teks terpotong/overflow-x halaman
- [ ] `prefers-reduced-motion` mematikan transisi
