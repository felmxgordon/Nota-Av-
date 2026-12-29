// Hazir tonlar. Kisa yazim: [blok, {parametre sirasi: deger}, acik?, ek]
(function (root) {
  // olculen ses yuksekligine gore sahne esitlemesi (dB)
  const ESIT = {"Tower":[0.9,0.3,2.1],"Studio DI":[-0.1],"Fingertip":[2.5],"Glass Slap":[-2.5,-1.2],"Split Growl":[-2.5,4.7,-3.3],"Coal Mine":[-1.3],"Tar Fuzz":[-2.5,2.9],"Funk Filter":[5.3,4,3.3],"Synth Octave":[3.9],"Fretless Dream":[1.1],"Stage IEM":[2.3,0.9,1.8,5.7],"Clear Morning":[2,2.6],"Chime":[0.4,0.6],"Copper Rhythm":[-0.2,-0.3,0.3],"Furnace Lead":[-0.6],"Basalt Wall":[-0.4,-1.1],"Corner Combo":[-0.5,0.7],"Jazz Room":[8.9],"Dual Amp":[3.5],"Fuse":[-0.3],"Abyss":[9.7,9.2,2],"Swirl":[4.8,3.8,3.8],"Funk Wah":[4.3,0.1]};
  let uid = 1; const yeni = () => 'b' + (uid++) + Math.random().toString(36).slice(2, 6);
  function blok(tip, deg = {}, on = 1, ek) {
    const b = { id: yeni(), tip, on: on ? 1 : 0, p: BLOK[tip].p.map((p, i) => deg[i] ?? p.def) };
    if (tip === 'kabin') b.kab = { id: 'g212', x: 0.35, y: 0.2 }; if (tip === 'mekan') b.oda = 'tas'; return Object.assign(b, ek);
  }
  const MIX = () => [220, 0.5, 0, 0, 0, 0, 0, 0, 0, 0];
  const bl = l => l.map(x => blok(...x));
  function ton(ad, tur, segs, o = {}) {
    const s = segs.length === 4 && Array.isArray(segs[1]) && (segs[1].length === 0 || Array.isArray(segs[1][0])) && o.hat ? segs.map(bl) : [bl(segs), [], [], []];
    const t = { ad, tur, seg: s, hat: { on: o.hat ? 1 : 0, mode: o.hat?.mode ?? 0 }, mix: MIX(), bpm: o.bpm || 110, sahne: [], sec: 0 };
    if (o.mix) for (const k in o.mix) t.mix[k] = o.mix[k]; if (o.db != null) t.mix[9] = o.db;
    const hep = t.seg.flat(), al = (ad, f) => { const on = {}, p = {}; hep.forEach(b => { on[b.id] = b.on; p[b.id] = [...b.p]; }); const s = { ad, on, p, mix: [...t.mix] }; f && f((i, v) => on[hep[i].id] = v, (i, k, v) => p[hep[i].id][k] = v, s); return s; };
    t.sahne = (o.sahne || [['Main']]).map(([a, f]) => al(a, f)); (ESIT[ad] || []).forEach((v, i) => t.sahne[i] && (t.sahne[i].mix[9] += v)); t.mix = [...t.sahne[0].mix]; return t;
  }
  const kab = (id, x = 0.35, y = 0.2) => ({ kab: { id, x, y } });
  const BAS = () => [
    ton('Tower', 'bas', [['kapi', { 0: -66 }], ['komp', { 0: 1, 1: -26, 2: 3, 5: 5 }], ['amfi', { 0: 6, 1: 4.2, 2: 5.5, 3: 5.6, 4: 4.6 }], ['kabin', {}, 1, kab('b810', .3)]], { sahne: [['Main'], ['Growl', (o, p) => { p(2, 1, 7); p(2, 8, -2); }], ['Soft', (o, p) => { p(2, 1, 2.6); p(2, 4, 3); p(2, 8, 2); }]] }),
    ton('Studio DI', 'bas', [['komp', { 0: 2, 1: -22, 2: 4, 3: 8, 4: 120, 5: 6 }], ['amfi', { 0: 7, 1: 5, 2: 5.6, 3: 4.6, 4: 5.8 }], ['eq', { 3: 240, 4: -2.5, 9: 2600, 10: 1.5 }], ['reverb', { 0: 0, 1: .5, 5: .08 }, 0]]),
    ton('Fingertip', 'bas', [['komp', { 0: 1, 1: -28, 2: 4, 5: 6 }], ['amfi', { 0: 8, 1: 3.6, 2: 5, 3: 6, 4: 4 }], ['kabin', {}, 1, kab('b115', .4, .25)], ['reverb', { 0: 0, 1: .6, 5: .1 }]]),
    ton('Glass Slap', 'bas', [['komp', { 0: 2, 1: -20, 2: 5, 3: 14, 4: 90, 5: 6 }], ['eq', { 1: 80, 2: 4, 6: 700, 7: -5, 8: .8, 12: 4200, 13: 5 }], ['amfi', { 0: 7, 1: 4.5, 2: 5.5, 3: 4.2, 4: 6.2 }], ['kabin', {}, 1, kab('b410', .15, .1)]], { sahne: [['Slap'], ['Fingers', (o, p) => { o(1, 0); p(2, 4, 4.6); }]] }),
    ton('Split Growl', 'bas', [[['kapi', { 0: -62 }], ['komp', { 0: 0, 1: -26, 2: 4, 5: 4 }]], [['egim', { 0: 300, 1: -2 }]], [['surus', { 0: 5, 1: 5.5, 2: 5, 5: 120 }], ['kabin', {}, 1, kab('b410', .3, .2)]], [['eq', { 1: 70, 2: 1.5 }]]], { hat: { mode: 1 }, mix: { 0: 210, 5: -3 }, sahne: [['Growl'], ['Clean', (o, p, s) => { o(3, 0); s.mix[5] = 0; }], ['Crush', (o, p, s) => { p(3, 1, 8.5); s.mix[5] = 0; }]] }),
    ton('Coal Mine', 'bas', [['kapi', { 0: -56 }], ['amfi', { 0: 10, 1: 6, 2: 5.6, 3: 5.4, 4: 5.4 }], ['kabin', {}, 1, kab('b810', .25)], ['yanki', { 1: 300, 4: .15 }, 0]]),
    ton('Tar Fuzz', 'bas', [['kapi', { 0: -54 }], ['surus', { 0: 3, 1: 7, 2: 5.5, 3: -2 }], ['amfi', { 0: 6, 1: 3, 2: 5.5, 3: 5, 4: 4.6 }], ['kabin', {}, 1, kab('b810', .35)]], { sahne: [['Fuzz'], ['Dry', o => o(1, 0)]] }),
    ton('Funk Filter', 'bas', [['komp', { 0: 0, 1: -24, 5: 4 }], ['filtre', { 0: 14, 1: 110, 2: 3.8, 3: 3.4 }], ['oktav', { 1: .5, 0: 1 }, 0], ['amfi', { 0: 9, 1: 3, 3: 5.4 }], ['kabin', {}, 1, kab('b410', .3)]], { sahne: [['Filter'], ['Filter + octave', o => o(2, 1)], ['Straight', o => o(1, 0)]] }),
    ton('Synth Octave', 'bas', [['oktav', { 0: .35, 1: 1, 2: .35, 5: 900 }], ['surus', { 0: 2, 1: 4, 2: 4, 3: -8, 4: .5 }], ['filtre', { 0: 12, 1: 90, 2: 4.4, 3: 4 }], ['komp', { 0: 2, 1: -20, 5: 4 }], ['koro', { 0: 1, 3: .35, 4: 200 }]]),
    ton('Fretless Dream', 'bas', [['komp', { 0: 1, 1: -28, 5: 6 }], ['amfi', { 0: 7, 1: 5, 2: 5, 3: 6.4, 4: 4.6 }], ['koro', { 0: 0, 1: .45, 2: .4, 3: .5, 4: 180 }], ['yanki', { 0: 1, 1: 420, 3: .3, 4: .18 }], ['reverb', { 0: 2, 1: 2.6, 5: .24 }]]),
    ton('Stage IEM', 'bas', [['kapi', { 0: -64 }], ['komp', { 0: 0, 1: -24, 2: 5, 5: 5 }], ['amfi', { 0: 9, 1: 3.4, 2: 5.4, 3: 5.4, 4: 5.2 }], ['kabin', {}, 1, kab('b212', .25, .15)], ['eq', { 0: 35, 3: 280, 4: -2, 14: 9000 }]], { sahne: [['Verse'], ['Chorus', (o, p) => { p(2, 1, 5); }], ['Solo', (o, p) => { p(2, 3, 7); p(2, 8, 2.5); }], ['Ballad', (o, p) => { p(2, 1, 2); p(2, 4, 3.8); }]] })
  ];
  const GITAR = () => [
    ton('Clear Morning', 'gitar', [['komp', { 0: 1, 1: -26, 2: 2.5, 5: 4 }], ['amfi', { 0: 0, 1: 4, 2: 4.4, 3: 5, 4: 5 }], ['kabin', {}, 1, kab('g212', .4, .25)], ['reverb', { 0: 3, 1: 2, 5: .22 }]], { sahne: [['Clean'], ['Wide', (o, p) => { p(3, 0, 2); p(3, 5, .38); p(3, 1, 3.4); }]] }),
    ton('Chime', 'gitar', [['amfi', { 0: 1, 1: 4.2, 2: 4.4, 3: 5.6, 4: 5.4 }], ['kabin', {}, 1, kab('g212', .3, .2)], ['yanki', { 0: 0, 2: 8, 3: .32, 4: .26 }], ['reverb', { 0: 1, 1: 1.8, 5: .18 }]], { bpm: 118, sahne: [['Dotted 1/8'], ['Dry', o => { o(2, 0); }]] }),
    ton('Copper Rhythm', 'gitar', [['kapi', { 0: -58 }], ['amfi', { 0: 2, 1: 5, 2: 5, 3: 6, 4: 5.6 }], ['kabin', {}, 1, kab('g412', .3, .15)], ['reverb', { 0: 0, 1: .7, 5: .12 }]], { sahne: [['Rhythm'], ['Clean up', (o, p) => { p(1, 1, 2.2); p(1, 8, 2); }], ['Solo', (o, p) => { p(1, 1, 7.6); p(1, 8, 2); p(3, 0, 2); p(3, 5, .25); }]] }),
    ton('Furnace Lead', 'gitar', [['kapi', { 0: -54 }], ['surus', { 0: 0, 1: 2, 3: 5 }], ['amfi', { 0: 3, 1: 6, 2: 4.6, 3: 6.6, 4: 5.4 }], ['kabin', {}, 1, kab('g412', .35, .2)], ['yanki', { 0: 1, 1: 420, 3: .34, 4: .24 }], ['reverb', { 0: 2, 1: 2.4, 5: .18 }]]),
    ton('Basalt Wall', 'gitar', [['kapi', { 0: -48, 2: 60 }], ['surus', { 0: 0, 1: 1, 2: 6.4, 3: 6, 5: 90 }], ['amfi', { 0: 4, 1: 5.4, 2: 5.4, 3: 4.6, 4: 5.4, 5: 5 }], ['kabin', {}, 1, kab('g412m', .3, .12)], ['eq', { 0: 75, 6: 520, 7: -2.5 }]], { sahne: [['Riff'], ['Solo', (o, p) => { p(2, 3, 7); p(2, 8, 2.5); }]] }),
    ton('Corner Combo', 'gitar', [['amfi', { 0: 5, 1: 5, 2: 4.6, 3: 6, 4: 5.4 }], ['kabin', {}, 1, kab('g112', .3, .3)], ['tremolo', { 0: 4.4, 1: .45, 2: 3 }, 0], ['reverb', { 0: 3, 1: 1.8, 5: .24 }]], { sahne: [['Sweaty'], ['Tremolo', o => o(2, 1)]] }),
    ton('Jazz Room', 'gitar', [['egim', { 1: -2.5 }], ['amfi', { 0: 0, 1: 2.6, 2: 5, 3: 6.4, 4: 3.4, 5: 2 }], ['kabin', {}, 1, kab('g112', .65, .35)], ['reverb', { 0: 0, 1: .9, 5: .16 }]]),
    ton('Dual Amp', 'gitar', [[['kapi', { 0: -58 }]], [['amfi', { 0: 1, 1: 4.6 }], ['kabin', {}, 1, kab('g212', .3, .2)]], [['amfi', { 0: 3, 1: 5, 8: -1 }], ['kabin', {}, 1, kab('g412', .35, .2)]], [['reverb', { 0: 1, 1: 1.6, 5: .14 }]]], { hat: { mode: 0 }, mix: { 2: -3, 3: -.75, 5: -3, 6: .75, 8: 9 } }),
    ton('Fuse', 'gitar', [['surus', { 0: 2, 1: 6.5, 2: 5.4, 3: -2 }], ['amfi', { 0: 1, 1: 3, 3: 6 }], ['kabin', {}, 1, kab('g412', .35, .2)], ['yanki', { 0: 1, 1: 340, 3: .3, 4: .18 }, 0]]),
    ton('Abyss', 'gitar', [['kabarma', { 1: 320 }], ['amfi', { 0: 0, 1: 4 }], ['kabin', {}, 1, kab('g212', .5, .3)], ['yanki', { 0: 2, 2: 5, 3: .5, 4: .4 }], ['reverb', { 0: 5, 1: 9, 5: .5, 6: .5, 7: .7 }]], { sahne: [['Cloud'], ['Shimmer', (o, p) => { p(4, 0, 4); p(4, 1, 5); }], ['With attack', o => o(0, 0)]] }),
    ton('Swirl', 'gitar', [['komp', { 0: 1, 1: -26, 5: 4 }], ['phaser', { 0: .35, 1: .7, 2: .4 }], ['amfi', { 0: 1, 1: 3.6 }], ['kabin', {}, 1, kab('g212', .35, .2)], ['doner', { 0: 0, 1: .8 }, 0], ['reverb', { 0: 1, 5: .18 }]], { sahne: [['Phaser'], ['Rotary slow', o => { o(1, 0); o(4, 1); }], ['Rotary fast', (o, p) => { o(1, 0); o(4, 1); p(4, 0, 1); }]] }),
    ton('Funk Wah', 'gitar', [['wah', { 0: .5 }], ['komp', { 0: 2, 1: -22, 5: 5 }], ['amfi', { 0: 0, 1: 4.4, 2: 4, 4: 5.6 }], ['kabin', {}, 1, kab('g212', .3, .2)], ['reverb', { 0: 0, 1: .6, 5: .1 }]], { sahne: [['Wah'], ['Straight', o => o(0, 0)]] })
  ];
  Object.assign(root, { blokYap: blok, tonYap: ton, FABRIKA: () => [{ ad: 'Bass', sabit: 1, ton: BAS() }, { ad: 'Guitar', sabit: 1, ton: GITAR() }] });
})(typeof window !== 'undefined' ? window : globalThis);
