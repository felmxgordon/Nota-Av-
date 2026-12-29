// Deneme calgisi: enstruman bagli degilken tonlari duymak icin sentezlenen, bize ait kisa cumleler.
(function (root) {
  // tel: gecikme hatti + sonum suzgeci; manyetik ve pena konumu tarak suzgeciyle
  function pluck(out, at, sr, hz, dur, vel, o) {
    const P = sr / hz, n = Math.floor(P - 0.5), fr = P - 0.5 - n, a = (1 - fr) / (1 + fr), buf = new Float32Array(n + 1); let q = (at * 7 + hz * 131 | 0) || 1; const rnd = () => ((q = Math.imul(q, 1664525) + 1013904223 | 0) >>> 0) / 2147483648 - 1;
    let lp = 0; const kb = 0.12 + 0.75 * vel * o.bright; for (let i = 0; i <= n; i++) { lp += (rnd() * 0.55 + (i < n * o.pick ? 1 : -o.pick / (1 - o.pick)) * 0.9 - lp) * kb; buf[i] = lp; }
    const m = buf.reduce((s, v) => s + v, 0) / (n + 1); for (let i = 0; i <= n; i++) buf[i] -= m;
    const len = Math.min(out.length - at, Math.floor(dur * sr)), rel = Math.floor(0.03 * sr), loss = Math.pow(0.001, 1 / (hz * o.t60 * (hz < 120 ? 1 : Math.pow(120 / hz, 0.35)))), pd = Math.max(2, Math.floor(P * o.pos)), h = new Float32Array(pd); let w = 0, y1 = 0, ax = 0, ay = 0, hp = 0;
    for (let i = 0; i < len; i++) {
      const x = buf[w], av = (1 - o.damp) * x + o.damp * y1; y1 = x; const ap = a * (av - ay) + ax; ax = av; ay = ap; buf[w] = ap * loss; w = w >= n ? 0 : w + 1; hp += (x - hp) * 0.002;
      const v = x - hp, c = v - 0.8 * h[i % pd]; h[i % pd] = v; const r = i > len - rel ? (len - i) / rel : 1; out[at + i] += c * vel * o.lev * r * Math.min(1, i / 24);
    }
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const BAS = { bright: 0.5, pick: 0.16, pos: 0.13, t60: 7, damp: 0.34, lev: 0.42 }, GTR = { bright: 0.85, pick: 0.11, pos: 0.16, t60: 5, damp: 0.24, lev: 0.3 };
  const RIFFS = [
    { id: 'bas1', ad: 'Bass · Finger groove', tur: 'bas', bpm: 96, beats: 16, o: BAS, n: [[0, 28, .7, .9], [.75, 28, .2, .5], [1, 35, .4, .7], [1.5, 38, .45, .8], [2.25, 40, .6, .85], [3, 38, .3, .6], [3.5, 35, .45, .7], [4, 31, .7, .9], [4.75, 31, .2, .5], [5, 38, .4, .7], [5.5, 43, .7, .9], [6.5, 42, .4, .6], [7, 38, .45, .7], [7.5, 35, .4, .6], [8, 33, .7, .9], [8.75, 33, .2, .5], [9, 40, .4, .75], [9.5, 45, .6, .9], [10.25, 43, .5, .7], [11, 40, .4, .7], [11.5, 36, .45, .7], [12, 35, .9, .95], [13, 47, .3, .8], [13.5, 45, .4, .7], [14, 42, .4, .7], [14.5, 39, .4, .7], [15, 35, .8, .8]] },
    { id: 'bas2', ad: 'Bass · Low five-string', tur: 'bas', bpm: 78, beats: 16, o: { ...BAS, bright: 0.75 }, n: [[0, 23, 1.4, .95], [1.5, 26, .4, .7], [2, 30, .9, .8], [3, 33, .4, .7], [3.5, 35, .4, .8], [4, 21 + 5, 1.4, .9], [5.5, 33, .4, .7], [6, 38, .9, .85], [7, 42, .9, .7], [8, 24, 1.4, .95], [9.5, 31, .4, .7], [10, 36, .9, .8], [11, 40, .9, .75], [12, 23, 1.9, 1], [14, 47, .4, .8], [14.5, 50, .4, .75], [15, 54, .9, .8]] },
    { id: 'git1', ad: 'Guitar · Clean arpeggio', tur: 'gitar', bpm: 84, beats: 16, o: { ...GTR, bright: .6, t60: 6 }, n: [[0, 45, 3.8, .8], [.5, 52, 3.4, .55], [1, 59, 2.9, .6], [1.5, 60, 2.4, .6], [2, 64, 1.9, .7], [2.5, 60, 1.4, .5], [3, 59, .9, .5], [4, 41, 3.8, .8], [4.5, 48, 3.4, .55], [5, 57, 2.9, .6], [5.5, 60, 2.4, .6], [6, 67, 1.9, .7], [6.5, 64, 1.4, .5], [7, 60, .9, .5], [8, 48, 3.8, .8], [8.5, 55, 3.4, .55], [9, 62, 2.9, .6], [9.5, 64, 2.4, .6], [10, 71, 1.9, .7], [10.5, 67, 1.4, .5], [11, 64, .9, .5], [12, 43, 3.8, .8], [12.5, 50, 3.4, .55], [13, 57, 2.9, .6], [13.5, 59, 2.4, .6], [14, 66, 1.9, .7], [14.5, 62, 1.4, .5], [15, 57, .9, .5]] },
    { id: 'git2', ad: 'Guitar · Power chords', tur: 'gitar', bpm: 112, beats: 16, o: { ...GTR, bright: 1 }, n: [[0, 40, .9, 1], [1, 40, .3, .6], [1.5, 40, .3, .6], [2, 43, .9, .95], [3, 45, .9, .95], [4, 40, .9, 1], [5, 40, .3, .6], [5.5, 40, .3, .6], [6, 47, .5, .9], [6.5, 45, 1.3, .95], [8, 40, .9, 1], [9, 40, .3, .6], [9.5, 40, .3, .6], [10, 43, .9, .95], [11, 45, .9, .95], [12, 48, 1.4, 1], [13.5, 47, .4, .9], [14, 43, 1.9, 1]].flatMap(([t, m, d, v]) => [[t, m, d, v], [t + .012, m + 7, d, v * .85], [t + .022, m + 12, d, v * .7]]) },
    { id: 'git3', ad: 'Guitar · Lead', tur: 'gitar', bpm: 92, beats: 16, o: { ...GTR, t60: 7 }, n: [[0, 64, .9, .8], [1, 67, .4, .8], [1.5, 69, 1.4, .95], [3, 72, .4, .8], [3.5, 71, .4, .7], [4, 69, .9, .85], [5, 67, .4, .7], [5.5, 64, 1.9, .85], [8, 62, .4, .7], [8.5, 64, .4, .8], [9, 67, .9, .85], [10, 74, 1.4, 1], [11.5, 72, .4, .8], [12, 71, .4, .8], [12.5, 67, .4, .75], [13, 69, 2.8, .95]] }
  ];
  function makeRiff(id, sr = 48000) {
    const r = RIFFS.find(k => k.id === id) || RIFFS[0], s = 60 / r.bpm, out = new Float32Array(Math.floor(r.beats * s * sr));
    for (const [t, m, d, v] of r.n) pluck(out, Math.floor(t * s * sr), sr, hz(m), d * s + 0.03, v, r.o);
    let p = 0; for (const v of out) p = Math.max(p, Math.abs(v)); const g = 0.42 / p; for (let i = 0; i < out.length; i++) out[i] *= g; return out;
  }
  Object.assign(root, { RIFFS, makeRiff });
})(typeof window !== 'undefined' ? window : globalThis);
