// Block definitions: engine type, panel names (English), parameter ranges and line icons. Help text is Turkish.
(function (root) {
  const P = (ad, min, max, def, birim = '', o = {}) => ({ ad, min, max, def, birim, ...o });
  const SYNC = ['Free', '1/1', '1/2', '1/2 dotted', '1/4', '1/4 dotted', '1/4 triplet', '1/8', '1/8 dotted', '1/8 triplet', '1/16'];
  const sec = (ad, ops, def = 0) => P(ad, 0, ops.length - 1, def, '', { sec: ops });
  const on = (ad, def = 5) => P(ad, 0, 10, def, '', { ond: 1 });
  const yuz = (ad, def) => P(ad, 0, 1, def, '%');
  const hz = (ad, a, b, d) => P(ad, a, b, d, 'Hz', { log: 1 });
  const ms = (ad, a, b, d) => P(ad, a, b, d, 'ms', { log: 1 });
  const db = (ad, a, b, d) => P(ad, a, b, d, 'dB');
  const AMPS = [
    { ad: 'Clear 22', tur: 'gitar', not: 'Parlak, geniş temiz ton' }, { ad: 'Zinc 30', tur: 'gitar', not: 'Çınlayan, dokunuşla açılan' },
    { ad: 'Copper 50', tur: 'gitar', not: 'Klasik rock crunch' }, { ad: 'Furnace 100', tur: 'gitar', not: 'Uzayan solo kazancı' },
    { ad: 'Basalt', tur: 'gitar', not: 'Sıkı, modern yüksek kazanç' }, { ad: 'Corner 15', tur: 'gitar', not: 'Küçük, erken kırılan' },
    { ad: 'Tower 300', tur: 'bas', not: 'Büyük lambalı bas kafası' }, { ad: 'Glass DI', tur: 'bas', not: 'Tertemiz stüdyo preampı' },
    { ad: 'Lantern 15', tur: 'bas', not: 'Sıcak, yuvarlak, vintage' }, { ad: 'Lynx 400', tur: 'bas', not: 'Diri orta, hafif hırlama' },
    { ad: 'Charcoal', tur: 'bas', not: 'Altı temiz, üstü kirli' }
  ];
  const KAT = {
    din: { ad: 'Dynamics', renk: '#6c9bff' }, ton: { ad: 'Tone', renk: '#35c9a5' }, sur: { ad: 'Drive', renk: '#ff7557' }, per: { ad: 'Pitch', renk: '#b18cff' },
    amf: { ad: 'Amp & Cab', renk: '#f4c553' }, mod: { ad: 'Modulation', renk: '#f583ad' }, zam: { ad: 'Time & Space', renk: '#55bfe8' }
  };
  // simge: 24x24 cizgi; her biri efektin sese yaptigi seyin egrisi
  const BLOK = {
    kapi: { t: 1, kat: 'din', ad: 'Noise Gate', kisa: 'Gate', not: 'Boşta kalan dip gürültüyü keser', olc: 1, i: '<path d="M3 18h5V7h8v11h5"/>', p: [db('Threshold', -80, -20, -58), ms('Attack', 0.1, 30, 1), ms('Release', 10, 800, 120), db('Range', -80, 0, -80)] },
    komp: { t: 2, kat: 'din', ad: 'Compressor', kisa: 'Comp', not: 'VCA, opto ve FET karakteri', olc: 1, i: '<path d="M4 4v16h16M4 20l8-10 8-3"/>', p: [sec('Type', ['VCA', 'Opto', 'FET']), db('Threshold', -50, 0, -24), P('Ratio', 1, 20, 4, ':1', { log: 1 }), ms('Attack', 0.1, 100, 12), ms('Release', 20, 1200, 160), db('Makeup', 0, 24, 5), yuz('Mix', 1), hz('Sidechain HPF', 20, 400, 60)] },
    ses: { t: 0, kat: 'din', ad: 'Volume', not: 'Seviye, pan ve ekspresyon pedalı', ped: 2, i: '<path d="M4 18L20 6v12z"/>', p: [db('Level', -40, 20, 0), P('Pan', -1, 1, 0, 'pan'), yuz('Pedal', 1)] },
    kabarma: { t: 15, kat: 'din', ad: 'Auto Swell', kisa: 'Swell', not: 'Notayı yay gibi içeri açar', i: '<path d="M3 19c8 0 9-13 14-13h4"/>', p: [db('Sensitivity', -60, -10, -38), ms('Rise', 20, 2000, 260)] },
    eq: { t: 3, kat: 'ton', ad: 'Parametric EQ', kisa: 'EQ', not: 'Beş bant ve kesme filtreleri', i: '<path d="M3 12c3 0 3-6 6-6s3 12 6 12 3-6 6-6"/>', p: [hz('Low cut', 20, 400, 20), hz('Low freq', 30, 400, 90), db('Low', -15, 15, 0), hz('Low-mid freq', 60, 1000, 250), db('Low-mid', -15, 15, 0), P('Low-mid Q', 0.3, 8, 1, '', { log: 1 }), hz('Mid freq', 200, 4000, 800), db('Mid', -15, 15, 0), P('Mid Q', 0.3, 8, 1, '', { log: 1 }), hz('High-mid freq', 800, 10000, 2800), db('High-mid', -15, 15, 0), P('High-mid Q', 0.3, 8, 1, '', { log: 1 }), hz('High freq', 1500, 14000, 6000), db('High', -15, 15, 0), hz('High cut', 1000, 20000, 20000), db('Level', -15, 15, 0)] },
    egim: { t: 4, kat: 'ton', ad: 'Tilt EQ', kisa: 'Tilt', not: 'Tek hamlede koyu ya da parlak', i: '<path d="M3 17l7-4M14 11l7-4"/><circle cx="12" cy="12" r="2.2"/>', p: [hz('Center', 200, 3000, 700), db('Tilt', -9, 9, 0), db('Level', -12, 12, 0)] },
    wah: { t: 13, kat: 'ton', ad: 'Wah', not: 'Scenes ekranındaki pedalla ya da MIDI ile sür', ped: 0, i: '<path d="M3 19c6 0 6-14 9-14s3 14 9 14"/>', p: [yuz('Pedal', 0.5), hz('Heel', 120, 800, 350), hz('Toe', 900, 4000, 2200), P('Resonance', 1, 10, 4.5), yuz('Mix', 1), yuz('Low blend', 0.3)] },
    filtre: { t: 14, kat: 'ton', ad: 'Envelope Filter', kisa: 'Env Filter', not: 'Çalış şiddetine göre açılan funk filtresi', i: '<path d="M3 12h7c3 0 2-7 4.500-7S15 19 21 19"/>', p: [db('Sensitivity', -10, 30, 13), hz('Base', 60, 800, 130), P('Range', 0.5, 6, 3.8, 'oct'), P('Resonance', 0.7, 10, 3.2), sec('Direction', ['Up', 'Down']), sec('Filter', ['Low-pass', 'Band-pass']), ms('Attack', 0.5, 80, 4), ms('Release', 30, 900, 170), yuz('Mix', 0.9)] },
    surus: { t: 5, kat: 'sur', ad: 'Drive', not: 'Altı ayrı devre: overdrive, distortion, fuzz, bass, boost, modern', i: '<path d="M2.500 12L5 6h5l4 12h5l2.500-6"/>', p: [sec('Circuit', ['Ember · overdrive', 'Edge · distortion', 'Fuse · fuzz', 'Tar · bass drive', 'Lift · boost', 'Cog · modern']), on('Gain', 4), on('Tone', 5), db('Level', -24, 18, 0), yuz('Mix', 1), hz('Low cut', 20, 500, 20)] },
    oktav: { t: 6, kat: 'per', ad: 'Octaver', not: 'Analog usul alt oktavlar', i: '<path d="M3 7c1.500-4 3-4 4.500 0s3 4 4.500 0 3-4 4.500 0 3 4 4.500 0M3 17c3-5 6-5 9 0s6 5 9 0"/>', p: [yuz('Dry', 1), yuz('Sub 1', 0.6), yuz('Sub 2', 0), yuz('Octave up', 0), hz('Tracking', 80, 800, 260), hz('Color', 120, 3000, 700)] },
    perde: { t: 7, kat: 'per', ad: 'Pitch Shifter', kisa: 'Pitch', not: 'Transpoze, armoni ve detune', i: '<path d="M8 19V5M4 9l4-4 4 4M16 5v14M12 15l4 4 4-4"/>', p: [P('Voice 1', -24, 24, 7, 'st', { adim: 1 }), P('Detune', -50, 50, 0, 'ct'), P('Voice 2', -24, 24, 12, 'st', { adim: 1 }), yuz('Level 1', 0.6), yuz('Level 2', 0), yuz('Dry', 1), sec('Tracking', ['Guitar', 'Bass'])] },
    amfi: { t: 18, kat: 'amf', ad: 'Amp', not: 'On bir özgün lambalı ve temiz model', i: '<rect x="3" y="6" width="18" height="12" rx="2.500"/><circle cx="8" cy="12" r="1.500"/><circle cx="13" cy="12" r="1.500"/><path d="M17.500 10v4"/>', p: [sec('Model', AMPS.map(a => a.ad)), on('Gain', 4), on('Bass'), on('Mid'), on('Treble'), on('Presence', 4), on('Master', 5), on('Sag', 3), db('Level', -24, 12, 0), on('Depth', 3)] },
    nam: { t: 19, kat: 'amf', ad: 'NAM Capture', kisa: 'NAM', not: 'Kendi .nam dosyanı çalıştırır', dosya: 'nam', i: '<path d="M6.500 7.500l4 3.500M6.500 16.500l4-3.500M13.500 11l4-3.500M13.500 13l4 3.500"/><circle cx="5" cy="6.500" r="1.800"/><circle cx="5" cy="17.500" r="1.800"/><circle cx="12" cy="12" r="1.800"/><circle cx="19" cy="6.500" r="1.800"/><circle cx="19" cy="17.500" r="1.800"/>', p: [db('Input', -20, 20, 0), db('Output', -30, 20, 0), yuz('Mix', 1), P('Normalize', -40, 40, 0, 'dB', { gizli: 1 })] },
    kabin: { t: 20, kat: 'amf', ad: 'Cabinet', kisa: 'Cab', not: 'Mikrofonu sürükle ya da WAV IR yükle', dosya: 'ir', i: '<rect x="4" y="3" width="16" height="18" rx="2.500"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>', p: [hz('Low cut', 20, 300, 20), hz('High cut', 1500, 20000, 20000), db('Level', -18, 12, 0), yuz('Mix', 1)] },
    koro: { t: 8, kat: 'mod', ad: 'Chorus', not: 'Chorus, ensemble ve vibrato', i: '<path d="M3 9c2-5 4-5 6 0s4 5 6 0 4-5 6 0M3 16c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/>', p: [sec('Mode', ['Chorus', 'Ensemble', 'Vibrato']), P('Rate', 0.05, 10, 0.8, 'Hz', { log: 1 }), yuz('Depth', 0.45), yuz('Mix', 0.5), hz('Low keep', 20, 600, 120), sec('Sync', SYNC)] },
    flanger: { t: 9, kat: 'mod', ad: 'Flanger', not: 'Süpüren, metalik ses', i: '<path d="M3 6c0 16 4 16 4 0 0 16 5 16 5 0 0 16 5 16 5 0 0 16 4 16 4 0"/>', p: [P('Rate', 0.02, 8, 0.25, 'Hz', { log: 1 }), yuz('Depth', 0.7), P('Manual', 0.3, 12, 2.6, 'ms', { log: 1 }), P('Feedback', -0.95, 0.95, 0.5, '%'), yuz('Mix', 0.7), sec('Sync', SYNC)] },
    phaser: { t: 10, kat: 'mod', ad: 'Phaser', not: '2 ile 12 kat arası dönen faz', i: '<path d="M3 7c3 0 3 11 4.500 11S9 7 12 7s3 11 4.500 11S18 7 21 7"/>', p: [P('Rate', 0.02, 8, 0.4, 'Hz', { log: 1 }), yuz('Depth', 0.7), P('Feedback', -0.9, 0.9, 0.4, '%'), P('Stages', 2, 12, 6, '', { adim: 2 }), yuz('Mix', 1), hz('Center', 200, 2500, 600), sec('Sync', SYNC)] },
    tremolo: { t: 11, kat: 'mod', ad: 'Tremolo', not: 'Ses dalgası ve sağ sol gezinme', i: '<path d="M4 10v4M7.200 7v10M10.400 4v16M13.600 7v10M16.800 10v4M20 7v10"/>', p: [P('Rate', 0.2, 16, 4.5, 'Hz', { log: 1 }), yuz('Depth', 0.6), sec('Shape', ['Sine', 'Triangle', 'Square', 'Opto']), yuz('Stereo', 0), sec('Sync', SYNC)] },
    doner: { t: 12, kat: 'mod', ad: 'Rotary Speaker', kisa: 'Rotary', not: 'Dönen horn ve davul', i: '<path d="M20 12a8 8 0 1 1-2.400-5.700M20 3v4h-4"/><circle cx="12" cy="12" r="2"/>', p: [sec('Speed', ['Slow', 'Fast']), yuz('Mix', 1), yuz('Horn', 0.5), yuz('Drive', 0.25)] },
    yanki: { t: 16, kat: 'zam', ad: 'Delay', not: 'Dijital, tape, ping-pong ve reverse', i: '<path d="M4 4v16M9 7v10M14 9.500v5M19 11v2"/>', p: [sec('Mode', ['Digital', 'Tape', 'Ping-pong', 'Reverse']), ms('Time', 20, 2000, 380), sec('Sync', SYNC), yuz('Feedback', 0.35), yuz('Mix', 0.3), hz('High cut', 800, 16000, 6500), hz('Low cut', 20, 800, 120), yuz('Mod', 0.1), yuz('Ducking', 0)] },
    reverb: { t: 17, kat: 'zam', ad: 'Reverb', not: 'Odadan sonsuza altı mekân', i: '<path d="M4 10.500v3M8 8c1.300 2.600 1.300 5.400 0 8M12 5.500c2.300 4.200 2.300 8.800 0 13M16 3c3.400 5.800 3.400 12.200 0 18"/>', p: [sec('Type', ['Room', 'Plate', 'Hall', 'Spring', 'Shimmer', 'Abyss']), P('Decay', 0.2, 20, 1.8, 's', { log: 1 }), ms('Pre-delay', 1, 200, 12), hz('Damping', 1000, 16000, 6000), hz('Low cut', 20, 800, 140), yuz('Mix', 0.25), yuz('Mod', 0.3), yuz('Size', 0.5)] },
    mekan: { t: 21, kat: 'zam', ad: 'Convolution Reverb', kisa: 'IR Reverb', not: 'Hazır mekânlar ya da kendi WAV dosyan', dosya: 'mekan', i: '<path d="M3 20h18M6 20V4M9.500 20V9M13 20v-7M16.500 20v-4M20 20v-2"/>', p: [ms('Pre-delay', 1, 200, 5), hz('Low cut', 20, 800, 140), hz('High cut', 1000, 20000, 9000), yuz('Mix', 0.25)] }
  };
  const ikon = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${BLOK[id].i}</svg>`;
  const eksi = s => s.replace('-', '−');
  const fmt = (p, v) => {
    if (p.sec) return p.sec[Math.round(v)] ?? ''; if (p.birim === 'pan') return Math.abs(v) < 0.02 ? 'C' : (v < 0 ? 'L' : 'R') + Math.round(Math.abs(v) * 100);
    if (p.birim === '%') return eksi(Math.round(v * 100) + '%'); if (p.ond) return v.toFixed(1);
    if (p.birim === 'Hz') return v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 1 : 2) + ' kHz' : v.toFixed(v < 20 ? 2 : 0) + ' Hz';
    if (p.birim === 'dB') return (v > 0.04 ? '+' : '') + eksi(v.toFixed(1)) + ' dB'; if (p.birim === 'ms') return v.toFixed(v < 10 ? 1 : 0) + ' ms';
    if (p.birim === 'BPM') return Math.round(v) + ' BPM'; if (p.adim || p.birim === 'ct') return (v > 0 && p.min < 0 ? '+' : '') + eksi(String(Math.round(v))) + (p.birim ? ' ' + p.birim : '');
    return v.toFixed(v < 10 ? 2 : 1) + (p.birim ? (p.birim[0] === ':' ? '' : ' ') + p.birim : '');
  };
  const toN = (p, v) => p.log ? Math.log(v / p.min) / Math.log(p.max / p.min) : (v - p.min) / (p.max - p.min);
  const fromN = (p, n) => { n = Math.min(1, Math.max(0, n)); let v = p.log ? p.min * Math.pow(p.max / p.min, n) : p.min + n * (p.max - p.min); if (p.adim) v = p.min + Math.round((v - p.min) / p.adim) * p.adim; if (p.sec) v = Math.round(v); return v; };
  Object.assign(root, { BLOK, KAT, AMPS, SYNC, ikon, fmtP: fmt, toN, fromN });
})(typeof window !== 'undefined' ? window : globalThis);
