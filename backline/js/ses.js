// Ses baglantisi: AudioContext, giris secimi, motorla haberlesme, kayit.
const AMFI_ESITLEME = [-7.8,-12.9,-13.1,-12.5,-10.1,-14.4,-11.5,3.6,-9,-9.5,-9.1];
const Ses = {
  ctx: null, dugum: null, kaynak: null, akis: null, tur: null, dinle: {}, hazir: false, dugmeler: {},
  on(t, f) { (this.dinle[t] ||= []).push(f); }, yay(t, d) { (this.dinle[t] || []).forEach(f => f(d)); },
  gonder(m, tr) { this.dugum && this.dugum.port.postMessage(m, tr || []); },
  oturum(t) { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch {} },
  async baslat() {
    if (this.ctx) { await this.ctx.resume().catch(() => {}); return; }
    if (!this.akis) this.oturum('playback');
    const C = window.AudioContext || window.webkitAudioContext; let c; try { c = new C({ latencyHint: 0, sampleRate: 48000 }); } catch { c = new C({ latencyHint: 'interactive' }); }
    this.ctx = c; c.resume().catch(() => {}); c.onstatechange = () => this.yay('durum', c.state);
    try { await c.audioWorklet.addModule('js/isci.js'); }
    catch (e) { const t = await (await fetch('js/isci.js')).text(); const u = URL.createObjectURL(new Blob([t], { type: 'text/javascript' })); await c.audioWorklet.addModule(u); }
    const n = this.dugum = new AudioWorkletNode(c, 'tezgah', { numberOfInputs: 2, numberOfOutputs: 1, outputChannelCount: [2], processorOptions: { wasm: self.MOTOR_WASM, trim: AMFI_ESITLEME } });
    await new Promise((ok, no) => { const z = setTimeout(() => no(new Error('Ses motoru başlamadı')), 8000); n.onprocessorerror = () => { clearTimeout(z); no(new Error('Ses motoru bu tarayıcıda çalışmadı')); this.yay('hata', 'Ses motoru durdu. Sayfayı yenile.'); }; n.port.onmessage = e => { const m = e.data; if (m.t === 'hazir') { clearTimeout(z); ok(); } else this.yay(m.t, m); }; });
    n.connect(c.destination); this.hazir = true; this.yay('hazir');
  },
  kes() { if (this.kaynak) { try { this.kaynak.stop && this.kaynak.stop(); } catch {} this.kaynak.disconnect(); this.kaynak = null; } if (this.akis) { this.akis.getTracks().forEach(t => t.stop()); this.akis = null; } this.tur = null; },
  async girisler() { try { return (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput'); } catch { return []; } },
  async cikislar() { try { return (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audiooutput'); } catch { return []; } },
  async calgi(id) { // ses karti / kablo
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { const e = new Error('yok'); e.name = 'NotSupported'; throw e; }
    const a = { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: { ideal: 2 }, latency: { ideal: 0 } }; if (id) a.deviceId = { exact: id };
    this.oturum('play-and-record'); let s; try { s = await navigator.mediaDevices.getUserMedia({ audio: a }); } catch (e) { if (!this.akis) this.oturum('playback'); throw e; } this.kes(); this.akis = s; await this.baslat(); this.kaynak = this.ctx.createMediaStreamSource(s); this.kaynak.connect(this.dugum, 0, 0); this.tur = 'calgi';
    const t = s.getAudioTracks()[0]; t.onended = () => { this.kes(); this.yay('koptu'); }; const st = t.getSettings ? t.getSettings() : {}; return { ad: t.label || 'Ses girişi', id: st.deviceId, kanal: st.channelCount || 1, gec: st.latency || 0 };
  },
  async tampon(veri, tur) { await this.baslat(); this.kes(); this.oturum('playback'); const b = this.ctx.createBuffer(veri.length, veri[0].length, this.ctx.sampleRate); veri.forEach((d, i) => b.copyToChannel(d, i)); const s = this.ctx.createBufferSource(); s.buffer = b; s.loop = true; s.connect(this.dugum, 0, 0); s.start(); this.kaynak = s; this.tur = tur; },
  async coz(ab) { await this.baslat(); return new Promise((ok, no) => { const p = this.ctx.decodeAudioData(ab, ok, no); p && p.catch && p.catch(no); }); },
  gecikme() { if (!this.ctx) return null; const c = this.ctx, q = 128 / c.sampleRate; let g = (c.baseLatency || q) + (c.outputLatency || 0) + q; if (this.akis) { const s = this.akis.getAudioTracks()[0].getSettings?.() || {}; g += s.latency || c.baseLatency || q; } return g * 1000; }
};
// 24 bit WAV yazici: parcalari hemen sikistirir ki uzun kayit bellegi doldurmasin
class WavYaz {
  constructor(kanal, sr) { this.k = kanal; this.sr = sr; this.p = []; this.n = 0; }
  ekle(...c) { const n = c[0].length, b = new Uint8Array(n * this.k * 3); let o = 0; for (let i = 0; i < n; i++) for (let k = 0; k < this.k; k++) { let v = Math.round(Math.max(-1, Math.min(1, c[k][i])) * 8388607); b[o++] = v & 255; b[o++] = v >> 8 & 255; b[o++] = v >> 16 & 255; } this.p.push(new Blob([b])); this.n += n; }
  bitir() { const d = this.n * this.k * 3, h = new DataView(new ArrayBuffer(44)), y = (o, s) => [...s].forEach((c, i) => h.setUint8(o + i, c.charCodeAt(0))); y(0, 'RIFF'); h.setUint32(4, 36 + d, true); y(8, 'WAVEfmt '); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, this.k, true); h.setUint32(24, this.sr, true); h.setUint32(28, this.sr * this.k * 3, true); h.setUint16(32, this.k * 3, true); h.setUint16(34, 24, true); y(36, 'data'); h.setUint32(40, d, true); return new Blob([h.buffer, ...this.p], { type: 'audio/wav' }); }
}
