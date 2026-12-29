// Kalici saklama: IndexedDB; yoksa bellekte tutar ve uygulama yine calisir.
const Depo = {
  db: null, bellek: { kv: new Map(), dosya: new Map() }, kalici: false,
  async ac() { try { this.db = await new Promise((ok, no) => { const r = indexedDB.open('tezgah', 1); r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('dosya'); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); setTimeout(() => no(new Error('zaman')), 3000); }); this.kalici = true; } catch { this.db = null; } },
  is(st, kip, f) { return new Promise((ok, no) => { const t = this.db.transaction(st, kip), r = f(t.objectStore(st)); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); },
  async al(st, k) { if (this.db) try { return await this.is(st, 'readonly', s => s.get(k)); } catch {} return this.bellek[st].get(k); },
  async koy(st, k, v) { this.bellek[st].set(k, v); if (this.db) try { await this.is(st, 'readwrite', s => s.put(v, k)); } catch { this.kalici = false; } },
  async sil(st, k) { this.bellek[st].delete(k); if (this.db) try { await this.is(st, 'readwrite', s => s.delete(k)); } catch {} },
  async hepsi(st) { if (this.db) try { return await this.is(st, 'readonly', s => s.getAll()); } catch {} return [...this.bellek[st].values()]; }
};
