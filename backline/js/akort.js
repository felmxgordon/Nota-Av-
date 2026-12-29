// Perde bulucu: YIN farki + birden cok periyot uzerinden ince ayar. 27 Hz - 1400 Hz.
(function (root) {
  function perdeBul(x, sr, son) {
    const n = x.length, W = n >> 1, tmax = Math.min(W - 2, Math.floor(sr / 26)), tmin = Math.max(4, Math.floor(sr / 1450)); let e = 0; for (let i = 0; i < n; i++) e += x[i] * x[i]; const rms = Math.sqrt(e / n); if (rms < 0.0012) return null;
    const d = new Float32Array(tmax + 2); let run = 0, best = -1; const c = new Float32Array(tmax + 2); c[0] = 1;
    for (let t = 1; t <= tmax + 1; t++) { let s = 0; for (let i = 0; i < W; i++) { const q = x[i + (n - W - t > 0 ? 0 : 0)] - x[i + t]; s += q * q; } d[t] = s; run += s; c[t] = run > 0 ? s * t / run : 1; }
    for (let t = tmin; t <= tmax; t++) if (c[t] < 0.14) { while (t + 1 <= tmax && c[t + 1] < c[t]) t++; best = t; break; }
    if (best < 0) { let m = 1; for (let t = tmin; t <= tmax; t++) if (c[t] < m) { m = c[t]; best = t; } if (m > 0.35) return null; }
    const ince = (g, t) => { const a = g[t - 1], b = g[t], q = g[t + 1], k = a - 2 * b + q; return k > 0 ? t + 0.5 * (a - q) / k : t; };
    let T = ince(d, best); for (let k = 2; k * T < tmax - 2; k = Math.min(k * 2, Math.max(k + 1, Math.floor((tmax - 3) / T)))) { const g = Math.round(k * T); let m = g; for (let t = g - 2; t <= g + 2; t++) if (t > 1 && t < tmax && d[t] < d[m]) m = t; T = ince(d, m) / k; if (k >= Math.floor((tmax - 3) / T)) break; }
    return { hz: sr / T, guven: 1 - c[best], rms };
  }
  const NOTA = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'], HARF = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  function nota(hz, ref = 440) { const m = 69 + 12 * Math.log2(hz / ref), r = Math.round(m); return { midi: r, sent: (m - r) * 100, ad: NOTA[(r % 12 + 12) % 12], harf: HARF[(r % 12 + 12) % 12], okt: Math.floor(r / 12) - 1 }; }
  const AKORT = { 'Bass 4': [28, 33, 38, 43], 'Bass 5': [23, 28, 33, 38, 43], 'Bass 6': [23, 28, 33, 38, 43, 48], 'Guitar': [40, 45, 50, 55, 59, 64], 'Guitar Drop D': [38, 45, 50, 55, 59, 64], 'Guitar 7': [35, 40, 45, 50, 55, 59, 64], 'Guitar E♭': [39, 44, 49, 54, 58, 63] };
  Object.assign(root, { perdeBul, notaBul: nota, NOTA, HARF, AKORTLAR: AKORT });
})(typeof window !== 'undefined' ? window : globalThis);
