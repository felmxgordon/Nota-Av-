// Kabin tepkileri: hedef frekans egrisinden en kucuk fazli IR uretir. Hicbiri gercek bir kabinin olcumu degildir.
(function (root) {
  // peaks: [Hz, dB, Q]; lo: alt kose Hz ve egim (kutup), hi: ust kose; top: tizin inebilecegi en alt dB
  const CABS = [
    { id: 'g112', ad: '1×12 Open', tur: 'gitar', spk: 1, lo: 92, loN: 2, res: [108, 4.5, 1.6], hi: 4900, hiN: 5, peaks: [[380, -3, 1], [1450, 1.5, 1.2], [2600, 4.5, 1.6], [3700, 3, 3]], rip: 1.6 },
    { id: 'g212', ad: '2×12 Oak', tur: 'gitar', spk: 2, lo: 84, loN: 2, res: [98, 4, 1.4], hi: 5300, hiN: 5, peaks: [[420, -3.5, 0.9], [1900, 2, 1.4], [3100, 5, 1.8], [4300, 3, 3.5]], rip: 2 },
    { id: 'g412', ad: '4×12 Closed', tur: 'gitar', spk: 4, lo: 74, loN: 3, res: [112, 5, 1.8], hi: 4700, hiN: 6, peaks: [[480, -4, 0.8], [1250, 1, 1.5], [2350, 5, 1.7], [3300, 3.5, 3]], rip: 2.4 },
    { id: 'g412m', ad: '4×12 Dark', tur: 'gitar', spk: 4, lo: 66, loN: 3, res: [94, 5, 1.6], hi: 4300, hiN: 6, peaks: [[550, -5, 0.8], [1700, 2, 1.6], [2800, 4, 2.2], [3900, 1.5, 4]], rip: 2 },
    { id: 'b115', ad: '1×15 Classic', tur: 'bas', spk: 1, lo: 52, loN: 2, res: [72, 3.5, 1.3], hi: 2700, hiN: 4, peaks: [[320, -2, 0.9], [900, 1.5, 1.2], [1900, 3.5, 2]], rip: 1.4 },
    { id: 'b410', ad: '4×10 Bright', tur: 'bas', spk: 4, lo: 48, loN: 2, res: [66, 2.5, 1.2], hi: 8500, hiN: 3, peaks: [[400, -3, 0.8], [1600, 2, 1.3], [3200, 1.5, 2], [6200, 2, 2]], rip: 1.8 },
    { id: 'b810', ad: '8×10 Tower', tur: 'bas', spk: 8, lo: 57, loN: 3, res: [82, 4, 1.3], hi: 4300, hiN: 5, peaks: [[290, -2, 0.9], [780, 2.5, 1], [2100, 4, 1.6], [3300, 2, 3]], rip: 2.2 },
    { id: 'b212', ad: '2×12 Neo', tur: 'bas', spk: 2, lo: 42, loN: 2, res: [58, 2, 1.1], hi: 5600, hiN: 4, peaks: [[260, 1, 1], [700, -1.5, 1], [2400, 2.5, 1.8]], rip: 1.6 }
  ];
  function fft(re, im) {
    const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let l = 2; l <= n; l <<= 1) { const a = -2 * Math.PI / l, h = l >> 1; for (let k = 0; k < h; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < n; i += l) { const u = i + h, x = re[u] * c - im[u] * s, y = re[u] * s + im[u] * c; re[u] = re[i] - x; im[u] = im[i] - y; re[i] += x; im[i] += y; } } }
  }
  const ifft = (re, im) => { fft(im, re); const n = re.length; for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; } };
  const bell = (f, [c, g, q]) => { const r = f / c - c / f; return g / (1 + (q * r) ** 2); };
  // mic: x 0 (merkez) .. 1 (kenar), y 0 (yakin) .. 1 (uzak)
  function cabCurve(c, x, y, f) {
    let d = bell(f, c.res) - 10 * Math.log10(1 + (c.lo / f) ** (2 * c.loN)) - 10 * Math.log10(1 + (f / (c.hi * (1.12 - 0.42 * x))) ** (2 * c.hiN) * 0.9);
    for (const p of c.peaks) d += bell(f, p) * (p[0] > 1500 ? 1 - 0.55 * x : 1);
    d += (2.5 - 5.5 * x) / (1 + (1700 / f) ** 2) + 5 * (1 - y) ** 2 / (1 + (f / 190) ** 2); // eksen disi koyulasma, yakinlik etkisi
    let s = 0; const seed = c.id.length * 7 + c.spk * 13 + c.lo; for (let k = 1; k < 9; k++) s += Math.sin(Math.log2(f) * (3.1 + k * 2.37) + seed * k * 1.7) / Math.sqrt(k); // koni kirilma dalgalanmasi
    d += s * 0.34 * c.rip * Math.min(1, (f / 700) ** 1.2);
    return Math.max(d, -72);
  }
  function makeCab(id, x = 0.35, y = 0.2, sr = 48000, len = 2048) {
    const c = CABS.find(k => k.id === id) || CABS[0], N = 8192, re = new Float64Array(N), im = new Float64Array(N);
    for (let i = 0; i <= N / 2; i++) { const v = cabCurve(c, x, y, Math.max(6, i * sr / N)) * Math.LN10 / 20; re[i] = v; if (i && i < N / 2) re[N - i] = v; }
    ifft(re, im); // kepstrum -> en kucuk faz
    for (let i = 1; i < N / 2; i++) { re[i] *= 2; re[N - i] = 0; } im.fill(0); fft(re, im);
    for (let i = 0; i < N; i++) { const m = Math.exp(re[i]), p = im[i]; re[i] = m * Math.cos(p); im[i] = m * Math.sin(p); } ifft(re, im);
    const o = new Float32Array(len), dist = 0.02 + y * 0.5;
    const taps = [[0, 1]]; // komsu hoparlorler ve zemin yansimasi
    for (let k = 1; k < Math.min(c.spk, 4); k++) taps.push([(Math.hypot(dist + 0.05, 0.28 * k) - dist) / 343 * sr, (0.10 + 0.32 * y) / k]);
    taps.push([(Math.hypot(dist, 1.1) - dist) / 343 * sr, 0.04 + 0.2 * y]);
    for (const [d, g] of taps) { const a = Math.floor(d), f = d - a; for (let i = 0; i + a + 1 < len; i++) { o[i + a] += re[i] * g * (1 - f); o[i + a + 1] += re[i] * g * f; } }
    for (let i = len * 0.7 | 0; i < len; i++) o[i] *= 0.5 + 0.5 * Math.cos(Math.PI * (i - len * 0.7) / (len * 0.3));
    return norm(o, sr, c.tur === 'bas');
  }
  // konusma bandina gore seviye esitleme
  function norm(o, sr, bass) {
    const N = 8192, re = new Float64Array(N), im = new Float64Array(N); for (let i = 0; i < Math.min(o.length, N); i++) re[i] = o[i]; fft(re, im);
    let s = 0, w = 0; const a = bass ? 60 : 100, b = bass ? 1500 : 3500; for (let i = 1; i < N / 2; i++) { const f = i * sr / N; if (f > a && f < b) { s += (re[i] ** 2 + im[i] ** 2) / f; w += 1 / f; } }
    const g = 1 / Math.sqrt(s / w + 1e-20), r = new Float32Array(o.length); for (let i = 0; i < o.length; i++) r[i] = o[i] * g; return r;
  }
  // hazir mekanlar: yogun, frekansa bagli sonumlu stereo gurultu
  const ROOMS = [
    { id: 'oda', ad: 'Studio Room', t: 0.5, lp: 7000, er: 9 }, { id: 'kulup', ad: 'Small Club', t: 0.95, lp: 5200, er: 17 },
    { id: 'tas', ad: 'Stone Hall', t: 1.9, lp: 4200, er: 26 }, { id: 'sarnic', ad: 'Cistern', t: 3.4, lp: 3000, er: 38 }
  ];
  function makeRoom(id, sr = 48000) {
    const r = ROOMS.find(k => k.id === id) || ROOMS[0], n = Math.floor(Math.min(3.6, r.t * 1.15) * sr); let q = 12345 + r.t * 1000 | 0; const rnd = () => ((q = Math.imul(q, 1664525) + 1013904223 | 0) >>> 0) / 2147483648 - 1;
    const ch = [0, 1].map(() => { const o = new Float32Array(n); let l1 = 0, l2 = 0, h = 0; for (let i = 0; i < n; i++) { const t = i / sr, env = Math.pow(10, -3 * t / r.t) * Math.min(1, t * 1000 / r.er), k = 1 - Math.exp(-2 * Math.PI * r.lp * Math.pow(0.35, t / r.t) / sr); l1 += (rnd() * env - l1) * k; l2 += (l1 - l2) * k; h += (l2 - h) * 0.012; o[i] = l2 - h; }
      for (let k = 0; k < 9; k++) o[Math.floor((3 + r.er * (k + 1) * (0.7 + 0.25 * rnd())) * sr / 1000)] += (rnd() > 0 ? 1 : -1) * 0.5 / (k + 1.5); return o; });
    let e = 0; for (const o of ch) for (const v of o) e += v * v; const g = 1 / Math.sqrt(e / 2); ch.forEach(o => { for (let i = 0; i < n; i++) o[i] *= g; }); return ch;
  }
  Object.assign(root, { CABS, ROOMS, makeCab, makeRoom, cabCurve, normIR: norm });
})(typeof window !== 'undefined' ? window : globalThis);
