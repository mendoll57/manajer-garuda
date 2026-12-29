// icons.js — set ikon SVG inline Manajer Garuda. Path digambar sendiri,
// gaya garis umum (stroke seragam), tanpa library eksternal, tanpa emoji.
// Pakai: MG.icon('trophy', 20) -> string SVG. Warna mengikuti currentColor.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  // Isi tiap ikon: elemen SVG di dalam viewBox 0 0 24 24.
  var PATHS = {
    home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5"/><path d="M15.5 5.4a3.2 3.2 0 0 1 0 5.9"/><path d="M17.8 15.3c1.6.7 2.5 2 2.8 4.2"/>',
    tactics: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 12h16"/><circle cx="12" cy="12" r="2.6"/><path d="M8.5 3.5v3M15.5 3.5v3M8.5 17.5v3M15.5 17.5v3"/>',
    briefcase: '<rect x="3.5" y="8" width="17" height="11.5" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3.5 13h17"/><path d="M10.5 13v2h3v-2"/>',
    transfer: '<path d="M4 8h13"/><path d="m14 4.5 3.5 3.5L14 11.5"/><path d="M20 16H7"/><path d="m10 12.5-3.5 3.5L10 19.5"/>',
    wallet: '<path d="M4 7a2 2 0 0 1 2-2h12a1 1 0 0 1 1 1v2"/><path d="M4 7v10a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1H6a2 2 0 0 1-2-2Z"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5.5H4.5a2.8 2.8 0 0 0 2.9 4.2"/><path d="M17 5.5h2.5a2.8 2.8 0 0 1-2.9 4.2"/><path d="M12 14v3"/><path d="M8.5 20h7"/><path d="M10 17h4l.7 3H9.3L10 17Z"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16"/><path d="M8.5 3.5v4M15.5 3.5v4"/><circle cx="8.5" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="14" r="1" fill="currentColor" stroke="none"/>',
    building: '<path d="M5 20.5v-15A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5v15"/><path d="M15 10h2.5A1.5 1.5 0 0 1 19 11.5v9"/><path d="M3 20.5h18"/><path d="M8 8h2M8 11.5h2M8 15h2M11.5 8h.01M11.5 11.5h.01"/>',
    chart: '<path d="M4 4v15a1 1 0 0 0 1 1h15"/><path d="M8 16v-4M12 16V8.5M16 16v-6"/>',
    play: '<path d="M8 5.5v13l10-6.5-10-6.5Z"/>',
    save: '<path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/><path d="M8 4v5h8V4"/><rect x="8" y="14" width="8" height="6"/>',
    news: '<path d="M5 5h12v14H6.5A1.5 1.5 0 0 1 5 17.5V5Z"/><path d="M17 9h1.5A1.5 1.5 0 0 1 20 10.5V18a1.5 1.5 0 0 1-1.5 1.5H17"/><path d="M8 9h6M8 12.5h6M8 16h4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9 18 18M18 6l-2.1 2.1M8.1 15.9 6 18"/>',
    back: '<path d="M20 12H5"/><path d="m10.5 6.5-5.5 5.5 5.5 5.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    alert: '<path d="M12 4 21 19.5H3L12 4Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none"/>',
    medical: '<path d="M12 20s-7-4.3-9-9A5 5 0 0 1 12 6.5 5 5 0 0 1 21 11c-2 4.7-9 9-9 9Z"/><path d="M6.5 12h3l1.5-2.5 2 4.5 1.5-2h3"/>',
    dumbbell: '<path d="M7 8v8M4.5 10v4M17 8v8M19.5 10v4M7 12h10"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
    sparkles: '<path d="M12 3.5 13.8 9 19 10.5 13.8 12 12 17.5 10.2 12 5 10.5 10.2 9 12 3.5Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/><path d="M5.5 15l.6 1.6L7.7 17.2l-1.6.6L5.5 19.4l-.6-1.6-1.6-.6 1.6-.6L5.5 15Z"/>',
    star: '<path d="m12 4 2.3 4.9 5.4.7-3.9 3.7 1 5.3L12 16.1l-4.8 2.5 1-5.3-3.9-3.7 5.4-.7L12 4Z"/>',
    shield: '<path d="M12 3.5 5 6v5.5c0 4.5 3 7.4 7 9 4-1.6 7-4.5 7-9V6l-7-2.5Z"/><path d="m9 11.8 2.2 2.2L15.5 9.7"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    coins: '<circle cx="9" cy="9" r="5.5"/><path d="M14.2 5.2A5.5 5.5 0 1 1 5.2 14.2"/><path d="M9 6.8v4.4M7.6 8.2h2.8M7.6 9.8h2.8"/>',
    ticket: '<path d="M4 8a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2.5a2.5 2.5 0 0 0 0 5V18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2.5a2.5 2.5 0 0 0 0-5V8Z"/><path d="M14.5 7v2M14.5 11v2M14.5 15v2"/>',
    shirt: '<path d="m8.5 4.5-4.7 3L5.5 11l2-1v9.5h9V10l2 1 1.7-3.5-4.7-3a3.8 3.8 0 0 1-7 0Z"/>',
    ball: '<circle cx="12" cy="12" r="8.5"/><path d="m12 8.2 2.9 2.1-1.1 3.4h-3.6L9.1 10.3 12 8.2Z"/><path d="M12 8.2V3.7M14.9 10.3l4.2-1.4M13.8 13.7l2.6 3.6M10.2 13.7l-2.6 3.6M9.1 10.3 4.9 8.9"/>',
    whistle: '<path d="M3.5 10.5h9l7-2.5v3.2a6 6 0 1 1-6-1.2"/><circle cx="13.5" cy="14.5" r="2.2"/><path d="M3.5 10.5v2.5h6"/>',
    flame: '<path d="M12 3.5c.8 3-1 4.6-2.3 6C8.4 11 7.5 12.3 7.5 14a4.8 4.8 0 0 0 9.6 0c0-1.6-.8-2.9-1.7-4.2-.3 1-1 1.7-1.9 2.1.4-3-.5-6.1-1.5-8.4Z"/>',
    sprout: '<path d="M12 20.5v-8"/><path d="M12 12.5C12 9 9.8 7 6 7c0 3.8 2 5.5 6 5.5Z"/><path d="M12 10.5c0-3.2 2-5 5.5-5 0 3.5-1.8 5-5.5 5Z"/>',
    medal: '<circle cx="12" cy="14.5" r="5"/><path d="m9.5 10.5-2-6h3.2l1.3 3.4 1.3-3.4h3.2l-2 6"/><path d="m12 12.2.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3.9-1.8Z"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5Z"/>',
    scroll: '<path d="M7 4h11a1.5 1.5 0 0 1 1.5 1.5V18a2 2 0 0 1-2 2H7"/><path d="M7 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2"/><path d="M9.5 9h6M9.5 12.5h6"/>',
    bag: '<path d="M5.5 8h13l-1 12h-11l-1-12Z"/><path d="M9 10.5V6.5a3 3 0 0 1 6 0v4"/>',
    plane: '<path d="M3.5 11.5 20.5 4l-4.8 16.5-3.7-6.8-8.5-2.2Z"/><path d="M12 13.7 20.5 4"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/>',
    flag: '<path d="M5.5 21V4"/><path d="M5.5 4.5c3-1.6 5.5 1.4 8.5 0 1.6-.8 3-.6 4.5 0v7c-1.5-.6-2.9-.8-4.5 0-3 1.4-5.5-1.6-8.5 0"/>',
    tag: '<path d="M4 4h7l9 9-7 7-9-9V4Z"/><circle cx="8" cy="8" r="1.4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    arrow: '<path d="M4 12h15"/><path d="m14 6.5 5.5 5.5L14 17.5"/>',
    ban: '<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>',
    trend: '<path d="m4 17 5.5-5.5 3.5 3.5L19.5 8"/><path d="M14.5 8h5v5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>',
    cloud: '<path d="M7 18.5h10.5a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 9.6 4.2 4.2 0 0 0 7 18.5Z"/>',
    rain: '<path d="M7 15h10.5a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 6.1 4.2 4.2 0 0 0 7 15Z"/><path d="m8.5 17.5-1 2.5M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5"/>',
    wind: '<path d="M3 8h9.5a2.5 2.5 0 1 0-2.4-3.2M3 12.5h14.5a2.5 2.5 0 1 1-2.4 3.2M3 17h7"/>',
    thermo: '<path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0V4Z"/><circle cx="12" cy="17.5" r="1.6" fill="currentColor" stroke="none"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m12 6.2 1 2 2.2.3-1.6 1.6.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.6 2.2-.3 1-2Z"/><path d="m8.8 13.5-2 7 5.2-2.7 5.2 2.7-2-7"/>',
    career: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="11" r="2.4"/><path d="M5.8 17c.6-1.7 1.8-2.5 3.2-2.5s2.6.8 3.2 2.5M15 9.5h3.5M15 13h3.5"/>',
    bike: '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17 10 9h4l4 8M10 9H7.5M14 9l-2 8"/>',
    car: '<path d="M4 16 6 9h12l2 7v3h-2.5M4 16v3h2.5M4 16h16M8.5 19h7"/><circle cx="7.5" cy="19" r="1.6"/><circle cx="16.5" cy="19" r="1.6"/>',
    store: '<path d="M4 9 5.5 4h13L20 9a3.5 3.5 0 0 1-7 0 3.5 3.5 0 0 1-7 0 3.5 3.5 0 0 1-2 0Z"/><path d="M5.5 12.5V20h13v-7.5M9.5 20v-5h5v5"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'
  };

  var ALIAS = {
    team: 'users', staff: 'briefcase', board: 'tactics', finance: 'wallet',
    facilities: 'building', heart: 'medical', training: 'dumbbell',
    scout: 'target', money: 'coins', jersey: 'shirt', academy: 'sprout',
    history: 'scroll', commercial: 'bag', travel: 'plane', finish: 'flag',
    free: 'tag', derby: 'flame', cup: 'medal', asean: 'globe'
  };

  // MG.icon(nama, ukuranPx) -> string SVG inline.
  // Nama tak dikenal: kembalikan '' (jangan tampilkan placeholder/emoji).
  MG.icon = function (name, size) {
    var key = ALIAS[name] || name;
    var body = PATHS[key];
    if (!body) return '';
    var s = Math.round(size || 20);
    return '<svg class="mg-icon" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  };

  MG.iconNames = Object.keys(PATHS);
})(typeof window !== 'undefined' ? window : globalThis);
