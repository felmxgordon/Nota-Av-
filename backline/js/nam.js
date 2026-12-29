// .nam dosyasini cozer: JSON -> motorun okudugu tam sayi tanim + agirlik dizisi.
(function (root) {
  const ACT = { Tanh: 0, Fasttanh: 0, Hardtanh: 1, ReLU: 2, LeakyReLU: 3, PReLU: 3, Sigmoid: 4, SiLU: 5, Hardswish: 6, Softsign: 7 };
  const no = m => { throw new Error(m); };
  function act(a) {
    const t = typeof a === 'string' ? { type: a } : (a || { type: 'Tanh' });
    if (!(t.type in ACT)) no('Bu modelin aktivasyonu desteklenmiyor: ' + t.type);
    let s = t.negative_slope;
    if (Array.isArray(t.negative_slopes)) { if (new Set(t.negative_slopes).size > 1) no('Çok eğimli PReLU desteklenmiyor'); s = t.negative_slopes[0]; }
    return [ACT[t.type], Math.round((s ?? 0.01) * 1e6)];
  }
  function wavenet(c) {
    if (c.condition_dsp) no('Koşullu (condition_dsp) modeller desteklenmiyor');
    if (c.head) no('Ek başlıklı modeller desteklenmiyor');
    const d = [0, c.layers.length];
    c.layers.forEach(l => {
      if ((l.condition_size ?? 1) !== 1) no('Çok kanallı koşul desteklenmiyor');
      for (const k of Object.keys(l)) if (/film/.test(k) && l[k] && l[k].active !== false) no('FiLM katmanlı modeller desteklenmiyor');
      if ((l.groups_input ?? 1) !== 1 || (l.groups_input_mixin ?? 1) !== 1) no('Gruplu modeller desteklenmiyor');
      const ch = l.channels, bn = l.bottleneck ?? ch, n = l.dilations.length, l1 = l.layer1x1, h1 = l.head1x1;
      if (ch > 64 || bn > 64) no('Model bu cihaz için fazla büyük');
      if ((l1 && l1.active && l1.groups !== 1) || (h1 && h1.active && h1.groups !== 1)) no('Gruplu modeller desteklenmiyor');
      const hd = l.head || { out_channels: l.head_size, kernel_size: 1, bias: !!l.head_bias };
      d.push(ch, bn, hd.out_channels, hd.kernel_size, hd.bias ? 1 : 0, hd.head_dilation ?? 1, l1 ? (l1.active ? 1 : 0) : 1, h1 && h1.active ? h1.out_channels : 0, n);
      const at = (v, i) => Array.isArray(v) ? v[i] : v;
      for (let i = 0; i < n; i++) {
        const g = l.gating_mode ? at(l.gating_mode, i) : (l.gated ? 'gated' : 'none');
        if (g === 'blended') no('Harmanlı kapı desteklenmiyor');
        const a = act(at(l.activation, i)), b = act(at(l.secondary_activation, i) || 'Sigmoid');
        d.push(l.kernel_sizes ? l.kernel_sizes[i] : l.kernel_size, l.dilations[i], a[0], a[1], g === 'gated' ? 1 : 0, b[0], b[1]);
      }
    });
    return d;
  }
  // kalite: 1 tam, 0 hafif (kapsayici modellerde kucuk alt modeli secer)
  function parseNam(text, quality = 1) {
    let j; try { j = typeof text === 'string' ? JSON.parse(text) : text; } catch { no('Dosya okunamadı: geçerli bir .nam değil'); }
    const top = j.metadata || {};
    if (j.architecture === 'SlimmableContainer') {
      const s = j.config.submodels; const m = quality >= 1 ? s[s.length - 1].model : s[0].model;
      const r = parseNam({ sample_rate: j.sample_rate, ...m }, quality); r.meta = { ...top, ...r.meta, name: top.name || r.meta.name }; r.kind = 'A2'; r.light = s.length > 1; return r;
    }
    const c = j.config || {}; let desc;
    if (j.architecture === 'WaveNet') desc = wavenet(c);
    else if (j.architecture === 'LSTM') { if ((c.input_size ?? 1) !== 1 || (c.out_channels ?? 1) !== 1) no('Çok kanallı LSTM desteklenmiyor'); desc = [1, c.num_layers, 1, c.hidden_size]; }
    else no('Bu mimari desteklenmiyor: ' + (j.architecture || 'bilinmiyor'));
    const mult = j.architecture === 'WaveNet' ? c.layers.reduce((s, l) => s + l.channels * l.channels * l.dilations.length * ((l.kernel_size || 6) + 1), 0) : c.hidden_size ** 2 * 5 * c.num_layers;
    return { desc: Int32Array.from(desc), weights: Float32Array.from(j.weights), rate: j.sample_rate || 48000, meta: { ...top }, kind: j.architecture, mults: mult };
  }
  root.parseNam = parseNam;
})(typeof window !== 'undefined' ? window : globalThis);
