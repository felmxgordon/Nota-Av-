// Ses is parcacigi: WebAssembly motorunu calistirir, ana sayfadan gelen iletileri uygular.
class Tezgah extends AudioWorkletProcessor {
  constructor(o) {
    super(); const s = atob_(o.processorOptions.wasm); this.e = new WebAssembly.Instance(new WebAssembly.Module(s), {}).exports; const e = this.e; e._initialize && e._initialize(); e.engine_init(sampleRate);
    o.processorOptions.trim.forEach((v, i) => e.amp_trim(i, v)); this.nodes = new Map(); this.chain = 0; this.dead = []; this.q = []; this.tick = 0; this.busy = 0; this.cnt = 0; this.tun = null; this.rec = null; this.wait = null; this.live = true;
    this.map(); this.port.onmessage = m => this.msg(m.data); this.port.postMessage({ t: 'hazir' });
  }
  map() { const e = this.e, b = this.buf = e.memory.buffer, f = p => new Float32Array(b, p, 128); this.iL = f(e.buf_in(0)); this.iR = f(e.buf_in(1)); this.oL = f(e.buf_out(0)); this.oR = f(e.buf_out(1)); this.aL = f(e.buf_aux(0)); this.aR = f(e.buf_aux(1)); this.dry = f(e.buf_dry()); this.tu = new Float32Array(b, e.buf_tuner(), 32); this.M = new Float32Array(b, e.meters(), 32); }
  put(a) { const p = this.e.mem_alloc(a.length * 4); new (a.constructor)(this.e.memory.buffer, p, a.length).set(a); return p; }
  yukle(n, d) { // dosya icerigi: nam ya da ir
    const e = this.e; if (d.nam) { const a = this.put(d.nam.desc), w = this.put(d.nam.weights), ok = e.node_nam(n, a, w, d.nam.weights.length); e.mem_free(a); e.mem_free(w); if (!ok) this.port.postMessage({ t: 'hata', m: 'Model dosyası eksik ya da bozuk görünüyor.' }); }
    else if (d.L) { const l = this.put(d.L), r = d.R ? this.put(d.R) : 0; e.node_ir(n, l, r, d.L.length, r ? 1 : 0); e.mem_free(l); if (r) e.mem_free(r); }
  }
  kur(g) { // graf: dugumler korunur, yeni olan yaratilir, artik kullanilmayan birakilir
    const e = this.e, taze = g.taze || !this.chain, eski = this.nodes, yeni = taze ? new Map() : eski, kalan = new Set(), c = taze ? e.chain_new() : this.chain;
    for (const d of g.dugum) { let n = yeni.get(d.id); if (!n || n.t !== d.t) { if (n) this.dead.push(n.p); n = { p: e.node_new(d.t), t: d.t }; yeni.set(d.id, n); if (d.veri) this.yukle(n.p, d.veri); } d.p.forEach((v, i) => e.node_param(n.p, i, v)); e.node_on(n.p, d.on ? 1 : 0); kalan.add(d.id); }
    e.chain_clear(c); g.seg.forEach((l, s) => l.forEach(id => e.chain_add(c, s, yeni.get(id).p))); g.mix.forEach((v, i) => e.chain_param(c, i, v)); e.chain_split(c, g.hat.on, g.hat.mode);
    if (taze) { const was = e.chain_active(c); if (was) this.birak(was); if (this.chain) this.sonen = { c: this.chain, n: [...eski.values()].map(x => x.p) }; this.chain = c; this.nodes = yeni; }
    else for (const [id, n] of eski) if (!kalan.has(id)) { e.node_free(n.p); eski.delete(id); }
    for (const p of this.dead) e.node_free(p); this.dead.length = 0;
  }
  birak(c) { if (this.sonen && this.sonen.c === c) { this.sonen.n.forEach(p => this.e.node_free(p)); this.e.chain_free(c); this.sonen = null; } }
  msg(m) {
    const e = this.e, n = m.id && this.nodes.get(m.id);
    switch (m.t) {
      case 'graf': if (m.g.taze || !this.chain) this.kur(m.g); else { this.wait = m.g; e.set_dip(1); } break; // yapisal degisiklikte kisa sonum
      case 'p': n && e.node_param(n.p, m.i, m.v); break;
      case 'on': n && e.node_on(n.p, m.v ? 1 : 0); break;
      case 'veri': n && this.yukle(n.p, m.d); break;
      case 'sahne': for (const d of m.d) { const k = this.nodes.get(d.id); if (k) { d.p.forEach((v, i) => e.node_param(k.p, i, v)); e.node_on(k.p, d.on ? 1 : 0); } } if (this.chain) m.mix.forEach((v, i) => e.chain_param(this.chain, i, v)); break;
      case 'mix': this.chain && e.chain_param(this.chain, m.i, m.v); break;
      case 'io': e.set_io(m.g, m.c, m.mode, m.sus ? 1 : 0, m.kuyruk ? 1 : 0); break;
      case 'metro': e.metro_set(m.on ? 1 : 0, m.bpm, m.vurus, m.bol, m.ses, m.aksan); break;
      case 'loop': this.port.postMessage({ t: 'loop', s: e.loop_cmd(m.c) }); break;
      case 'loopset': e.loop_set(m.ses, m.fb); break;
      case 'esik': e.aux_gain(m.v); break;
      case 'akort': this.tun = m.on ? { b: new Float32Array(512), n: 0 } : null; break;
      case 'kayit': if (m.on) this.rec = { L: new Float32Array(16384), R: new Float32Array(16384), D: m.kuru ? new Float32Array(16384) : null, n: 0 }; else if (this.rec) { this.flush(); this.port.postMessage({ t: 'kayitbitti' }); this.rec = null; } break;
      case 'oku': this.izle = m.id; break;
      case 'kapat': this.live = false; break;
    }
  }
  flush() { const r = this.rec; if (r.n) this.port.postMessage({ t: 'ses', L: r.L.slice(0, r.n), R: r.R.slice(0, r.n), D: r.D && r.D.slice(0, r.n) }); r.n = 0; }
  process(inp, out) {
    if (!this.live) return false; const e = this.e, t0 = Date.now(); if (this.buf !== e.memory.buffer) this.map();
    if (this.wait && e.get_dip() <= 0.001) { this.kur(this.wait); this.wait = null; e.set_dip(0); } if (this.buf !== e.memory.buffer) this.map();
    const a = inp[0], x = inp[1]; if (a && a[0]) { this.iL.set(a[0]); this.iR.set(a[1] || a[0]); if (!a[1]) this.iR.fill(0); } else { this.iL.fill(0); this.iR.fill(0); }
    if (x && x[0]) { this.aL.set(x[0]); this.aR.set(x[1] || x[0]); } else { this.aL.fill(0); this.aR.fill(0); }
    e.process(); const o = out[0]; o[0].set(this.oL); if (o[1]) o[1].set(this.oR); const w = e.chain_reap(); if (w) this.birak(w);
    if (this.tun) { this.tun.b.set(this.tu, this.tun.n); this.tun.n += 32; if (this.tun.n >= 512) { this.port.postMessage({ t: 'akort', b: this.tun.b.slice() }); this.tun.n = 0; } }
    if (this.rec) { const r = this.rec; r.L.set(this.oL, r.n); r.R.set(this.oR, r.n); if (r.D) r.D.set(this.dry, r.n); r.n += 128; if (r.n >= 16384) this.flush(); }
    this.busy += Date.now() - t0; this.cnt++;
    if (++this.tick >= 12) { this.tick = 0; const m = { t: 'olc', m: Array.from(this.M.subarray(0, 14)) }; const z = this.izle && this.nodes.get(this.izle); if (z) m.g = e.node_meter(z.p); if (this.cnt * 128 >= sampleRate * 2) { m.yuk = this.busy / (this.cnt * 128000 / sampleRate); this.busy = this.cnt = 0; } this.port.postMessage(m); this.M[3] = 0; this.M[9] = 0; }
    return true;
  }
}
// is parcaciginda atob olmayabilir
function atob_(s) { const T = new Uint8Array(128); 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.split('').forEach((c, i) => T[c.charCodeAt(0)] = i); const n = s.length * 3 / 4 - (s.endsWith('==') ? 2 : s.endsWith('=') ? 1 : 0), o = new Uint8Array(n); for (let i = 0, k = 0; i < s.length; i += 4) { const v = T[s.charCodeAt(i)] << 18 | T[s.charCodeAt(i + 1)] << 12 | T[s.charCodeAt(i + 2)] << 6 | T[s.charCodeAt(i + 3)]; o[k++] = v >> 16; if (k < n) o[k++] = v >> 8 & 255; if (k < n) o[k++] = v & 255; } return o; }
registerProcessor('tezgah', Tezgah);
