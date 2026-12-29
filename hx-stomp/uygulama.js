{
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const ana = $('#ana');
const kac = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const sade = s => s.toLocaleLowerCase('tr').replace(/<[^>]+>/g, ' ').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const vir = n => n.toFixed(1).replace('.', ',');
let D = { fav: [], not: {}, th: false, tepsi: [], kl: [], yan: 'ust', sec: 'lcd', mod: 0, gor: 'play', kat: 'bas-amp', sir: 'bas-amp', tur: 'Bas', sirala: 0 };
try { Object.assign(D, JSON.parse(localStorage.getItem('hx-rehber') || '{}')); } catch (e) {}
const yaz = () => { try { localStorage.setItem('hx-rehber', JSON.stringify(D)); } catch (e) {} };
const cv = r => `--c:var(--${r})`;
const bas = (cond) => `aria-pressed="${!!cond}"`;
const YILDIZ = '<svg class="ik" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg>';

/* ---- Cihaz çizimi ---- */
const MODLAR = [
  ['Stomp', [['ZeroAmp', 'drive'], ['Chorus', 'mod'], ['TAP', 'amp']]],
  ['Scroll', [['PRESET −', 'util'], ['PRESET +', 'util'], ['TAP', 'amp']]],
  ['Preset', [['01A', 'amp'], ['01B', 'amp'], ['01C', 'amp']]],
  ['Snapshot', [['1 Temiz', 'gumus'], ['2 Drive', 'gumus'], ['3 Solo', 'gumus']]]];
const grup = (id, ic) => `<g data-k="${id}" tabindex="0" role="button" aria-label="${KONTROL[id].ad}" ${bas(D.sec === id)}>${ic}</g>`;
const dugme = (id, x, y, r = 20) => grup(id, `<circle cx="${x}" cy="${y}" r="${r + 9}" fill="transparent"/><circle cx="${x}" cy="${y + 2}" r="${r}" fill="#000"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#dg)" stroke="#0a0b0c"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="#26282c"/><path d="M${x} ${y - r * .3}V${y - r * .9}" stroke="#d5d9e0" stroke-width="2"/><circle class="hale" cx="${x}" cy="${y}" r="${r + 5}"/>`);
const tus = (id, x, y, yz, w = 46, h = 42) => grup(id, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#303339" stroke="#0a0b0c"/>${yz}<rect class="hale" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="7"/>`);
const yazi = (x, y, t, s = 12, o = '') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${o}>${t}</text>`;
const ZEMIN = '<defs><linearGradient id="gv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#33363c"/><stop offset="1" stop-color="#17181b"/></linearGradient><linearGradient id="on" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#474b52"/><stop offset="1" stop-color="#2c2e33"/></linearGradient><radialGradient id="dg" cx=".35" cy=".3"><stop offset="0" stop-color="#5b5f67"/><stop offset="1" stop-color="#17181b"/></radialGradient><linearGradient id="kr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#a9adb5"/><stop offset="1" stop-color="#5e626a"/></linearGradient></defs>';
function ekran() {
  const [ad, et] = MODLAR[D.mod], p = PRESET[0];
  let ic;
  if (D.gor === 'play') {
    ic = yazi(155, 60, '01A', 22, 'font-weight="600"') + yazi(155, 79, 'Bütün Gece', 15) + `<rect x="207" y="42" width="24" height="17" rx="3" fill="none" stroke="#dfe3e9"/>` + yazi(219, 55, '1', 12, 'font-weight="600"') +
      p.zincir.map((b, i) => `<rect x="${98 + i * 15}" y="88" width="8" height="8" rx="1.5" fill="${b.k ? 'none' : `var(--${MODEL[b.ad].renk})`}" stroke="var(--${MODEL[b.ad].renk})" stroke-width="1.5"/>`).join('') +
      et.map(([t, r], i) => yazi(101 + i * 54, 119, t, 10.5, `style="fill:var(--${r})" font-weight="600"`) + `<circle cx="${101 + i * 54}" cy="138" r="8" fill="none" stroke="var(--${r})" stroke-width="3"/>`).join('') + yazi(155, 157, ad + ' modu', 10.5, 'style="fill:#a4aab4"');
  } else {
    ic = p.zincir.map((b, i) => `<rect x="${80 + i * 19.5}" y="46" width="15" height="15" rx="3" fill="${b.k ? 'none' : `var(--${MODEL[b.ad].renk})`}" stroke="var(--${MODEL[b.ad].renk})" stroke-width="1.5"/>`).join('') + '<rect x="96.5" y="43" width="21" height="21" rx="4" fill="none" stroke="#fff" stroke-width="1.5"/>' +
      yazi(155, 88, 'LA Studio Comp', 15.5, 'font-weight="500"') + [['PeakReduct', '5.0'], ['Gain', '5.5'], ['Type', 'Comp']].map(([a, b], i) => yazi(101 + i * 54, 118, a, 10, 'style="fill:#a4aab4"') + yazi(101 + i * 54, 137, b, 15, 'font-weight="600"')).join('') + yazi(155, 157, 'Edit view', 10.5, 'style="fill:#a4aab4"');
  }
  return `<rect x="72" y="32" width="166" height="132" rx="5" fill="#050506" stroke="#4a4e56" stroke-width="1.5"/>${ic}<rect class="hale" x="68" y="28" width="174" height="140" rx="8"/>`;
}
function cizim() {
  if (D.yan === 'ust') {
    const et = MODLAR[D.mod][1], fs = (id, x, i) => grup(id, `<circle cx="${x}" cy="310" r="38" fill="transparent"/><circle cx="${x}" cy="310" r="24" fill="#0b0c0e" stroke="var(--${et[i][1]})" stroke-width="7"/><circle cx="${x}" cy="310" r="15" fill="url(#kr)"/><circle cx="${x - 3}" cy="307" r="8" fill="#e8eaee" opacity=".55"/><circle class="hale" cx="${x}" cy="310" r="34"/>`);
    return `<svg viewBox="0 0 518 376" role="group" aria-label="HX Stomp üstten şema">${ZEMIN}<rect x="2" y="6" width="514" height="364" rx="14" fill="url(#gv)"/><path d="M2 246h514v110a14 14 0 0 1-14 14H16a14 14 0 0 1-14-14z" fill="url(#on)"/><path d="M2 246h514" stroke="#0a0b0c" stroke-width="3"/>${grup('lcd', ekran())}
    ${tus('view', 280, 36, yazi(303, 62, 'VIEW'))}${tus('action', 368, 36, yazi(391, 62, 'ACTION', 11.5))}${dugme('upper', 347, 57)}<path d="M288 82v7h38M406 82v7h-38" stroke="#8f959f" fill="none" transform="translate(0 2)"/>${yazi(347, 98, 'SAVE', 12)}
    ${tus('pagel', 280, 116, yazi(303, 142, '◀ PAGE', 11))}${tus('pager', 368, 116, yazi(391, 142, 'PAGE ▶', 11))}${dugme('lower', 347, 137)}<path d="M288 162v7h36M406 162v7h-36" stroke="#8f959f" fill="none" transform="translate(0 2)"/>${yazi(347, 178, 'MENU', 12)}
    ${yazi(462, 62, 'VOLUME', 12)}${dugme('volume', 462, 96)}${dugme('k1', 101, 204)}${dugme('k2', 155, 204)}${dugme('k3', 209, 204)}${yazi(101, 240, '1', 12)}${yazi(155, 240, '2', 12)}${yazi(209, 240, '3', 12)}
    ${fs('fs1', 58, 0)}${fs('fs2', 259, 1)}${fs('fs3', 460, 2)}${yazi(58, 364, 'FS1', 13)}${yazi(259, 364, 'FS2', 13)}${yazi(460, 364, 'FS3', 13)}</svg>`;
  }
  const jak = (id, x, t, a = '') => grup(id, `<rect x="${x - 32}" y="50" width="64" height="130" fill="transparent"/>${yazi(x, 72, t, 12.5, 'font-weight="500"')}${yazi(x, 88, a, 11.5, 'style="fill:#a4aab4"')}<circle cx="${x}" cy="132" r="25" fill="#0b0c0e"/><circle cx="${x}" cy="132" r="19" fill="url(#kr)"/><circle cx="${x}" cy="132" r="10" fill="#050506"/><circle class="hale" cx="${x}" cy="132" r="29"/>`);
  const midi = (id, x, t) => grup(id, `<rect x="${x - 40}" y="50" width="80" height="130" fill="transparent"/>${yazi(x, 82, t, 13, 'font-weight="500"')}<circle cx="${x}" cy="132" r="30" fill="#0b0c0e" stroke="#5e626a" stroke-width="2"/>${[-60, -30, 0, 30, 60].map(a => { const r = (a + 90) * Math.PI / 180; return `<circle cx="${(x + 17 * Math.cos(r)).toFixed(1)}" cy="${(132 + 17 * Math.sin(r) - 4).toFixed(1)}" r="2.5" fill="#a9adb5"/>`; }).join('')}<circle class="hale" cx="${x}" cy="132" r="35"/>`);
  const kare = (id, x, t, ic) => grup(id, `<rect x="${x - 26}" y="50" width="52" height="130" fill="transparent"/>${yazi(x, 82, t, 12.5, 'font-weight="500"')}${ic}<rect class="hale" x="${x - 26}" y="106" width="52" height="52" rx="8"/>`);
  const kasa = ic => `<svg viewBox="0 0 640 200" role="group" aria-label="HX Stomp bağlantı yüzü şeması">${ZEMIN}${ic[1]}<rect x="4" y="30" width="632" height="160" rx="10" fill="url(#gv)"/><path d="M4 176h632" stroke="#0a0b0c" stroke-width="2"/>${ic[0]}</svg>`;
  const dgs = xs => xs.map(x => `<rect x="${x}" y="8" width="42" height="24" rx="5" fill="#26282c"/>`).join(''), fst = xs => xs.map(x => `<rect x="${x}" y="4" width="26" height="28" rx="6" fill="url(#kr)"/>`).join('');
  if (D.yan === 'arka') return kasa([jak('exp', 50, 'EXP 1/2', 'FS 4/5') + jak('inl', 132, 'INPUT', 'L/MONO') + jak('inr', 206, 'INPUT', 'RIGHT') + jak('outl', 292, 'OUTPUT', 'L/MONO') + jak('outr', 366, 'OUTPUT', 'RIGHT') +
    kare('usb', 452, 'USB', '<rect x="433" y="113" width="38" height="38" rx="4" fill="#0b0c0e" stroke="#a9adb5" stroke-width="3"/><rect x="444" y="124" width="16" height="16" fill="#d5d9e0"/>') +
    kare('dc', 526, 'DC IN', '<rect x="507" y="113" width="38" height="38" rx="4" fill="#0b0c0e" stroke="#5e626a"/><circle cx="526" cy="132" r="12" fill="#1c1e22" stroke="#5e626a"/><circle cx="526" cy="132" r="4" fill="#a9adb5"/>') +
    kare('guc', 594, 'GÜÇ', '<rect x="583" y="112" width="22" height="40" rx="4" fill="#0b0c0e" stroke="#5e626a"/><rect x="586" y="115" width="16" height="17" rx="2" fill="#5b5f67"/>'), dgs([70, 210, 330, 420, 510])]);
  if (D.yan === 'sol') return kasa([midi('midiin', 200, 'MIDI IN') + midi('midiout', 320, 'MIDI OUT/THRU') + jak('phones', 440, 'KULAKLIK', '6,3 mm'), dgs([90, 150, 250]) + fst([500, 530])]);
  return kasa([jak('send', 200, 'SEND', 'STEREO') + jak('retl', 320, 'RETURN/AUX', 'L/MONO') + jak('retr', 440, 'RETURN/AUX', 'RIGHT'), fst([90, 120]) + dgs([330, 420, 500])]);
}
const YANLAR = [['ust', 'Üst'], ['arka', 'Arka'], ['sol', 'Sol yan'], ['sag', 'Sağ yan']];
const detay = id => `<h2>${KONTROL[id].ad}</h2><p>${KONTROL[id].ozet}</p>${sat(KONTROL[id].satir)}`;
function cihaz() {
  ana.innerHTML = `<div class="sahne" id="sahne">${cizim()}</div>
  <div class="dilim" style="margin-top:12px" id="yan">${YANLAR.map(([a, b]) => `<button data-yan="${a}" ${bas(D.yan === a)}>${b}</button>`).join('')}</div>
  <div class="cipler" id="kcip">${kcip()}</div>
  <section class="detay" id="detay" aria-live="polite">${detay(D.sec)}</section>
  <h2>Tuş kombinasyonları</h2>${sat(KOMBO)}
  <h2>Bütün tuşlar ve girişler</h2>${Object.values(KONTROL).map(k => `<details><summary>${k.ad}</summary><p>${k.ozet}</p>${sat(k.satir)}</details>`).join('')}
  <p class="dip">Line 6 ve Yamaha Guitar Group ile bağlantısı olmayan kişisel rehber. Ürün adları sahiplerine aittir. Kaynak: HX Stomp Owner's Manual (3.80).</p>`;
}
const kcip = () => Object.entries(KONTROL).filter(([, k]) => k.yer === D.yan).map(([id, k]) => `<button class="cip" data-kc="${id}" ${bas(D.sec === id)}>${k.ad}</button>`).join('');
function kontrolSec(id, cizimden) {
  if (cizimden) {
    if (id === 'view') D.gor = D.gor === 'play' ? 'edit' : 'play';
    if (D.gor === 'play' && (id === 'pager' || id === 'pagel')) D.mod = (D.mod + (id === 'pager' ? 1 : 3)) % 4;
  }
  D.sec = id; D.yan = KONTROL[id].yer; yaz();
  $('#sahne').innerHTML = cizim(); $('#kcip').innerHTML = kcip(); $('#detay').innerHTML = detay(id) + (id === 'view' || id === 'pager' || id === 'pagel' ? ipu(id === 'view' ? 'Çizimde VIEW\'a dokundukça ekran Play ile Edit arasında geçer.' : 'Çizimde PAGE\'e dokundukça ekrandaki footswitch modu değişir.') : '');
  $$('#yan button').forEach(b => b.setAttribute('aria-pressed', b.dataset.yan === D.yan));
  const c = $(`#kcip [data-kc="${id}"]`); if (c) c.parentNode.scrollLeft = c.offsetLeft - 60;
}

/* ---- Kılavuz ---- */
function kilavuz() {
  const g = [...new Set(BOLUM.map(b => b.g))];
  ana.innerHTML = `<h1>Kılavuz</h1><p class="soluk">${BOLUM.length} bölüm. Cihaz elindeyken adım adım izleyebilirsin.</p>` + g.map(x => `<h2>${x}</h2><div class="ikili">${BOLUM.filter(b => b.g === x).map(b => `<a class="bol" href="#k-${b.id}"><b>${b.ad}</b><span>${b.oz}</span></a>`).join('')}</div>`).join('') +
    `<h2>Sahneye çıkmadan</h2>${KONTROL_LISTESI.map((x, i) => `<label class="kl"><input type="checkbox" id="kl-${i}" data-kl="${i}" ${D.kl.includes(i) ? 'checked' : ''}>${x}</label>`).join('')}<p style="margin-top:12px"><button class="cip" id="klsil">İşaretleri kaldır</button></p>`;
}
function bolum(id) {
  const i = BOLUM.findIndex(b => b.id === id), b = BOLUM[i]; if (!b) return kilavuz();
  const s = BOLUM[i + 1];
  ana.innerHTML = `<h1>${b.ad}</h1><p class="soluk">${b.oz}</p>${b.h}${s ? `<a class="bol" href="#k-${s.id}" style="border-top:1px solid var(--ciz);margin-top:26px"><span>Sıradaki bölüm</span><b>${s.ad}</b></a>` : ''}`;
}

/* ---- Modeller ---- */
const enb = 62.5;
function dspYazi(x) {
  const k = KATEGORI.find(c => c.id === x.kat), [a, b] = k.dsp || ['Mono', 'Stereo'], v = k.dsp ? x.st : x.m ?? x.st;
  if (v == null) return '';
  const p = []; if (x.m != null) p.push(`${a} ${vir(x.m)}`); if (x.st != null) p.push(`${b} ${vir(x.st)}`);
  return `<div class="dsp"><i style="${cv(x.renk)};--w:${Math.min(100, v / enb * 100)}%"></i>${p.join(', ')}</div>`;
}
const mSatir = x => `<div class="m"><span class="renk" style="${cv(x.renk)}"></span><div><b>${x.ad}</b><small>${x.temel}</small><p>${x.not}</p>${dspYazi(x)}</div>${x.m != null || x.st != null ? `<button class="ekle" data-ekle="${x.ad}" aria-label="${x.ad}, DSP hesabına ekle"><svg class="ik" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>` : ''}</div>`;
function modeller() {
  const k = KATEGORI.find(c => c.id === D.kat) || KATEGORI[0], l = [...k.liste], v = x => k.dsp ? x.st : x.m ?? x.st ?? 999;
  if (D.sirala) l.sort((a, b) => v(a) - v(b));
  ana.innerHTML = `<h1>Modeller</h1><p class="soluk">Artıya dokunarak zincir kur, DSP'ye sığıp sığmadığını altta gör.</p>
  <div class="cipler" id="katcip">${KATEGORI.map(c => `<button class="cip" data-kat="${c.id}" ${bas(c === k)}><span class="renk" style="${cv(c.renk)};margin:0"></span>${c.kisa}</button>`).join('')}<button class="cip" data-kat="legacy" ${bas(D.kat === 'legacy')}>Legacy</button></div>` +
  (D.kat === 'legacy' ? `<h2 style="margin-top:6px">Legacy modeller</h2><p>DL4, DM4, MM4, FM4 ve M13 döneminden taşınan efektler. Çoğu yeni modellerden az DSP yer.</p>${sat(LEGACY)}` :
  `<h2 style="margin-top:6px">${k.ad} <span class="soluk" style="font-size:15px">${k.liste.length} model</span></h2>${k.id === 'mic' ? '' : `<div class="dilim"><button data-sirala="0" ${bas(!D.sirala)}>Öneri sırası</button><button data-sirala="1" ${bas(D.sirala)}>En az DSP önce</button></div>`}<div class="ikili">${l.map(mSatir).join('')}</div>`) +
  `<p class="dip">DSP sayıları Ben Vesco'nun 3.80 tablosundan (benvesco.com). Her blok için ayrılan üst sınırdır, toplam bütçe yaklaşık 100.</p>`;
  const c = $('#katcip [aria-pressed=true]'); if (c) c.parentNode.scrollLeft = c.offsetLeft - 60;
}
const pay = x => x.kat.endsWith('-amp') ? x.st : x.m ?? x.st;
let acik = false;
function tepsi() {
  const t = $('#tepsi'), l = D.tepsi.map(a => MODEL[a]).filter(Boolean); t.hidden = !l.length || !/^#?modeller/.test(location.hash.slice(1));
  document.body.style.paddingBottom = t.hidden ? '' : '190px'; if (t.hidden) return;
  const top = l.reduce((s, x) => s + pay(x), 0), amp = l.filter(x => x.kat.endsWith('-amp')).length, cab = l.filter(x => x.kat.endsWith('-cab')).length;
  const say = l.filter(x => !/^(Send|Return|FX Loop)$/.test(x.ad)).length, s = [];
  if (top > 100) s.push('DSP aşıldı'); if (say > 8) s.push('8 blok sınırı aşıldı'); if (amp > 2) s.push('en çok 2 amp'); if (cab > 2) s.push('en çok 2 cab');
  if (l.filter(x => /^Poly|^12 String|^Feedbacker/.test(x.ad)).length > 1) s.push('tek Poly efekt');
  t.innerHTML = `<button class="bas" data-tepsi="ac" aria-expanded="${acik}"><b style="white-space:nowrap">${l.length} blok</b><span class="cubuk">${l.map(x => `<i style="${cv(x.renk)};width:${pay(x)}%"></i>`).join('')}</span><b class="${s.length ? 'tas' : ''}">${Math.round(top)}/100</b></button>${s.length ? `<div class="tas">${s.join(', ')}</div>` : ''}` +
    (acik ? `<div class="ic">${l.map((x, i) => `<button class="tk" data-cikar="${i}" aria-label="${x.ad} çıkar"><span class="renk" style="${cv(x.renk)}"></span>${x.ad} ${vir(pay(x))} ×</button>`).join('')}<button class="tk" data-tepsi="sil">Hepsini sil</button></div><div class="soluk" style="font-size:13px">Efektler mono, amfiler tam Amp olarak sayılır.</div>` : '');
}

/* ---- Sıralama ---- */
function siralama() {
  const s = SIRALAMA.find(x => x.id === D.sir), ozel = D.sir === 'dsp';
  const cubuk = (l, m) => `<div class="cubuklar">${l.map(x => `<div><span>${x.ad}</span><i style="${cv(x.renk)};--w:${Math.max(2, pay(x) / m * 100)}%"></i><span>${vir(pay(x))}</span></div>`).join('')}</div>`;
  let h = `<h1>Sıralama</h1><p class="soluk">Bu sıra bir değerlendirme, oylama ya da ölçüm değil. Dayanağı mikste kullanışlılık, DSP payı ve fabrika preset'lerindeki kullanım.</p><div class="cipler" id="sircip">${SIRALAMA.map(x => `<button class="cip" data-sir="${x.id}" ${bas(x.id === D.sir)}>${x.ad}</button>`).join('')}<button class="cip" data-sir="dsp" ${bas(ozel)}>DSP ligi</button></div>`;
  if (ozel) {
    const e = Object.values(MODEL).filter(x => pay(x) != null && x.kat !== 'mic' && x.kat !== 'diger' && !x.kat.endsWith('-cab')), az = [...e].sort((a, b) => pay(a) - pay(b));
    const am = az.filter(x => x.kat === 'bas-amp'), ge = az.filter(x => !x.kat.endsWith('-amp'));
    h += `<h2>Bas amfileri, ucuzdan pahalıya</h2>${cubuk(am, 40)}<h2>En pahalı 12 efekt</h2>${cubuk(ge.slice(-12).reverse(), 55)}<h2>Reverb'ler</h2>${cubuk(az.filter(x => x.kat === 'reverb'), 40)}<p class="dip">Toplam bütçe yaklaşık 100. Amfiler tam Amp, efektler mono değeriyle.</p>`;
  } else if (s) {
    h += `<p>${s.ozet}</p><div>${s.liste.map(([ad, ne, ay, f], i) => { const x = MODEL[ad]; return `<div class="s"><span class="no">${i + 1}</span><div><b>${ad}</b> <small class="soluk" style="font-size:13.5px">${x.temel}</small><p>${ne}</p><span class="ayar">${ay}</span>${dspYazi(x)}${f ? `<div class="soluk" style="font-size:13px;margin-top:4px">223 fabrika preset'inin ${f}'inde kullanılmış</div>` : ''}</div></div>`; }).join('')}</div>
    <p class="dip">Kullanım sayıları Helix 2.80 fabrika preset'lerinden sayıldı. Daha sonra eklenen modellerde sayı yoktur.</p>`.replace(/(\d+)'inde/g, (m, n) => `${n}'${ek(+n)}`);
  }
  ana.innerHTML = h;
  const c = $('#sircip [aria-pressed=true]'); if (c) c.parentNode.scrollLeft = c.offsetLeft - 60;
}
const ek = n => ({ 0: n % 100 === 10 || n % 100 === 30 ? 'unda' : 'sinde', 1: 'inde', 2: 'sinde', 3: 'ünde', 4: 'ünde', 5: 'inde', 6: 'sında', 7: 'sinde', 8: 'inde', 9: 'unda' })[n % 10];

/* ---- Preset'ler ---- */
function zincirAl(p) {
  const l = p.zincir.map((b, i) => ({ ...b, i, renk: MODEL[b.ad].renk }));
  if (!D.th || p.tur !== 'Bas') return l;
  const kirli = l.some(b => b.renk === 'drive' && b.ad !== 'Regal Bass DI' && b.ad !== 'Minotaur' && b.ad !== 'Kinky Boost'), var_ = l.some(b => b.ad === 'Low and High Cut');
  return l.filter(b => b.rol !== 'amp').map(b => b.rol !== 'cab' ? b : kirli && !var_ ? { ad: 'Low and High Cut', p: [['Low Cut', '30 Hz'], ['High Cut', '6.0 kHz'], ['Level', '0.0 dB']], i: b.i, renk: 'eq', yerine: 1 } : null).filter(Boolean);
}
const bpay = b => { const x = MODEL[b.ad]; return x.kat.endsWith('-amp') || b.st ? x.st ?? x.m : x.m ?? x.st; };
const toplam = l => l.reduce((s, b) => s + bpay(b), 0);
const akis = l => `<div class="akis" aria-hidden="true">${l.map(b => `<i class="${b.k ? 'k' : ''}" style="${cv(b.renk)}"></i>`).join('')}</div>`;
const thSec = () => `<div class="dilim" role="group" aria-label="Çıkış"><button data-th="0" ${bas(!D.th)}>Direkt miksere</button><button data-th="1" ${bas(D.th)}>Tone Hammer'a</button></div>`;
function presetler() {
  const l = D.tur === 'Favori' ? PRESET.filter(p => D.fav.includes(p.id)) : PRESET.filter(p => p.tur === D.tur);
  ana.innerHTML = `<h1>Ton preset'leri</h1><p class="soluk">En çok işe yarayandan başlar. Hepsi 8 blok ve DSP sınırına sığar, üç snapshot ve FS-1 düzeniyle gelir.</p>
  <div class="cipler sar">${['Bas', 'Gitar', 'Favori'].map(t => `<button class="cip" data-tur="${t}" ${bas(D.tur === t)}>${t}${t === 'Favori' ? ` ${D.fav.length}` : ''}</button>`).join('')}</div>${D.tur === 'Gitar' ? '' : thSec()}
  <div class="ikili">${l.map((p, i) => { const z = zincirAl(p); return `<a class="kart" href="#p-${p.id}"><span class="ust"><b>${i + 1}. ${p.ad}</b><small>DSP ${Math.round(toplam(z))}</small></span><span class="stil">${p.stil}</span>${akis(z)}</a>`; }).join('') || '<p>Henüz favori yok. Bir preset\'i açıp yıldıza dokun.</p>'}</div>
  <p class="dip">Değerler başlangıç noktasıdır ve cihazda denenmedi. Kaynağı her preset'in sayfasında yazar.</p>`;
}
const yay = v => { const a = -135 + v * 27, r = t => (t - 90) * Math.PI / 180, n = t => `${(21 + 17 * Math.cos(r(t))).toFixed(1)} ${(21 + 17 * Math.sin(r(t))).toFixed(1)}`;
  return `<svg viewBox="0 0 42 42" aria-hidden="true"><path d="M${n(-135)}A17 17 0 1 1 ${n(135)}" fill="none" stroke="#3b4048" stroke-width="3.5" stroke-linecap="round"/>${v > 0 ? `<path d="M${n(-135)}A17 17 0 ${v * 27 > 180 ? 1 : 0} 1 ${n(a)}" fill="none" stroke="var(--c)" stroke-width="3.5" stroke-linecap="round"/>` : ''}<path d="M21 21L${(21 + 11 * Math.cos(r(a))).toFixed(1)} ${(21 + 11 * Math.sin(r(a))).toFixed(1)}" stroke="#eceef1" stroke-width="2.5" stroke-linecap="round"/></svg>`; };
const blokKart = b => `<section class="blok" style="${cv(b.renk)}"><header><span class="renk"></span><b>${b.ad}${b.st ? ' (Stereo)' : ''}</b><small>${b.yerine ? 'cab yerine' : b.yol ? 'Path ' + b.yol : b.k ? 'Snapshot 1\'de kapalı' : MODEL[b.ad].temel}</small></header><div class="dug">${b.p.map(([a, v]) => typeof v === 'number' && a !== 'Variamp' && !/ Q$/.test(a) ? `<div>${yay(v)}<strong>${v.toFixed(1)}</strong>${a}</div>` : `<div><span class="duz"><strong>${v}</strong></span>${a}</div>`).join('')}</div></section>`;
function preset(id) {
  const p = PRESET.find(x => x.id === id); if (!p) return presetler();
  const z = zincirAl(p), th = D.th && p.tur === 'Bas', f = D.fav.includes(id);
  ana.innerHTML = `<div class="ozet"><div><h1>${p.ad}</h1><p class="stil">${p.stil}</p></div><button class="yildiz" data-fav="${id}" ${bas(f)} aria-label="Favori">${YILDIZ}</button></div>
  <p>${p.ne}</p>${p.tur === 'Bas' ? thSec() : ''}
  ${th ? ipu('Amfi ve cab yok, tonu Tone Hammer kuruyor. Output Level: Inst. Snapshot notlarındaki amfi ayarlarını atla.') : ''}
  <div class="dsp" style="${cv('gumus')};font-size:14px"><i style="flex:1;--w:${toplam(z)}%"></i>${z.length} blok, DSP ${Math.round(toplam(z))}/100</div>
  <h2>Zincir</h2>${p.not ? `<p>${p.not}</p>` : ''}<div class="bloklar">${z.map(blokKart).join('')}</div>
  <h2>Snapshot'lar</h2><div class="snap">${p.snap.map(([ad, a, n], i) => `<section><h3>${i + 1}. ${ad}</h3><div class="l">${z.map(b => `<span class="et ${a[b.i] ? '' : 'k'}" style="${cv(b.renk)}">${b.ad}</span>`).join('')}</div>${n ? `<p>${n}</p>` : ''}</section>`).join('')}</div>
  <h2>Ayak düzeni</h2>${sat(p.fs.map((x, i) => [K('FS' + (i + 1)), x])).replace('satir', 'satir dar')}
  <h2>${p.tur === 'Bas' ? 'Hangi basla' : 'Hangi gitarla'}</h2><p>${p.bas}</p>${ipu(p.ipucu)}
  <details><summary>Cihazda adım adım kur</summary>${adim(['Upper Knob ile boş bir preset seç, VIEW ile Edit view\'a geç.', ...(p.not ? ['Paralel yolu kur: bloğu seç, Knob 1 ile Path B. Split\'i Crossover yap.'] : []), ...z.map(b => `Boş yerde Lower Knob\'a bas, <b>${b.ad}</b>${b.st ? ' (Stereo)' : ''} seç, yukarıdaki değerleri gir.`), 'Play view\'da PAGE ile Snapshot moduna geç. Snapshot 1, 2, 3\'te kapalı blokları Upper Knob\'a basarak kapat.', 'Snapshot notundaki değerleri Knob\'a basılı tutup çevirerek bağla.', 'FS5 için Menu, Bypass Assign: Switch FS5.', `${K('VIEW+ACTION')}, ad ver, kaydet.`])}</details>
  <h2>Notların</h2><textarea id="not-${id}" data-not="${id}" rows="3" aria-label="Notlar" placeholder="Kulağınla değiştirdiğin değerler">${kac(D.not[id] || '')}</textarea>
  <p class="dip">Değerlerin kaynağı: ${p.kaynak}. Başlangıç noktasıdır, cihazda denenmedi.</p>`;
}

/* ---- Arama ---- */
let q = '';
const DIZIN = [
  ...Object.entries(KONTROL).map(([id, k]) => ({ ad: k.ad, tur: 'Tuş ve giriş', m: k.ozet + ' ' + k.satir.flat().join(' '), git: () => { D.sec = id; D.yan = k.yer; location.hash = 'cihaz'; } })),
  ...BOLUM.map(b => ({ ad: b.ad, tur: 'Kılavuz', m: b.oz + ' ' + b.h, h: 'k-' + b.id })),
  ...PRESET.map(p => ({ ad: p.ad, tur: 'Preset', m: p.stil + ' ' + p.ne + ' ' + p.zincir.map(b => b.ad).join(' '), h: 'p-' + p.id })),
  ...Object.values(MODEL).map(x => ({ ad: x.ad, tur: KATEGORI.find(k => k.id === x.kat).ad, m: x.temel + ' ' + x.not, git: () => { D.kat = x.kat; q = ''; location.hash = 'modeller'; setTimeout(() => { const e = $$('.m b').find(b => b.textContent === x.ad); e && e.scrollIntoView({ block: 'center' }); }, 60); } })),
].map(x => ({ ...x, a: sade(x.ad), m: sade(x.m) }));
let bulunan = [];
function ara() { ana.innerHTML = `<h1>Ara</h1><input id="ara-kutu" type="search" autocomplete="off" placeholder="Tuş, ayar, model, ton..." aria-label="Ara" value="${kac(q)}"><div id="sonuc" style="margin-top:10px"></div>`; bul(); $('#ara-kutu').focus(); }
function bul() {
  const k = sade(q).split(/\s+/).filter(Boolean), s = $('#sonuc');
  if (!k.length) { s.innerHTML = `<p class="soluk">Örnek:</p><div class="cipler sar">${['Ratio', 'Snapshot', 'Polarity', 'SVT', 'Slap', 'Darkglass', 'Phantom', 'Looper'].map(x => `<button class="cip" data-ornek="${x}">${x}</button>`).join('')}</div>`; return; }
  bulunan = DIZIN.map(x => ({ x, p: k.every(w => x.a.includes(w)) ? (x.a.startsWith(k[0]) ? 0 : 1) : k.every(w => (x.a + ' ' + x.m).includes(w)) ? 2 : 9 })).filter(o => o.p < 9).sort((a, b) => a.p - b.p).slice(0, 40).map(o => o.x);
  s.innerHTML = bulunan.map((x, i) => `<button class="bol" data-bul="${i}" style="width:100%;text-align:left"><b>${x.ad}</b><span>${x.tur}</span></button>`).join('') || '<p>Sonuç yok. Daha kısa yaz ya da İngilizce adını dene.</p>';
}

/* ---- Yönlendirme ---- */
const AD = { cihaz: 'HX Stomp Rehberi', kilavuz: 'Kılavuz', modeller: 'Modeller', siralama: 'Sıralama', presetler: 'Presetler', ara: 'Ara' };
const kay = {}; let simdi = '', once = 'cihaz';
function git() {
  const h = location.hash.slice(1) || 'cihaz', [, t, id] = h.match(/^([kp])-(.+)$/) || [];
  if (simdi) kay[simdi] = scrollY; if (simdi && simdi !== 'ara') once = simdi;
  const sekme = t === 'k' ? 'kilavuz' : t === 'p' ? 'presetler' : AD[h] ? h : 'cihaz';
  ({ cihaz, kilavuz: () => t ? bolum(id) : kilavuz(), modeller, siralama, presetler: () => t ? preset(id) : presetler(), ara })[sekme]();
  $$('#alt a').forEach(a => a.getAttribute('href') === '#' + sekme ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#geri').hidden = !(t || sekme === 'ara'); $('#baslik').textContent = t ? AD[sekme] : 'HX Stomp Rehberi';
  tepsi(); scrollTo(0, t ? 0 : kay[h] || 0); simdi = h;
}
addEventListener('hashchange', git);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-k],button'); if (!b) return; const d = b.dataset;
  if (d.k) return kontrolSec(d.k, true);
  if (b.id === 'geri') { location.hash = /^#k-/.test(location.hash) ? 'kilavuz' : /^#p-/.test(location.hash) ? 'presetler' : once; return; }
  if (b.id === 'arabtn') { location.hash = 'ara'; return; }
  if (b.id === 'klsil') { D.kl = []; yaz(); $$('[data-kl]').forEach(x => { x.checked = false; }); return; }
  if (d.kc) return kontrolSec(d.kc);
  if (d.yan) { return kontrolSec(d.yan === D.yan ? D.sec : Object.keys(KONTROL).find(k => KONTROL[k].yer === d.yan)); }
  if (d.kat) { D.kat = d.kat; yaz(); modeller(); return scrollTo(0, 0); }
  if (d.sirala) { D.sirala = +d.sirala; yaz(); return modeller(); }
  if (d.sir) { D.sir = d.sir; yaz(); siralama(); return scrollTo(0, 0); }
  if (d.ekle) { D.tepsi.push(d.ekle); yaz(); return tepsi(); }
  if (d.cikar) { D.tepsi.splice(+d.cikar, 1); yaz(); return tepsi(); }
  if (d.tepsi) { if (d.tepsi === 'sil') { D.tepsi = []; acik = false; yaz(); } else acik = !acik; return tepsi(); }
  if (d.tur) { D.tur = d.tur; yaz(); return presetler(); }
  if (d.th) { D.th = d.th === '1'; yaz(); const y = scrollY; git(); return scrollTo(0, y); }
  if (d.fav) { D.fav = D.fav.includes(d.fav) ? D.fav.filter(x => x !== d.fav) : [...D.fav, d.fav]; yaz(); return b.setAttribute('aria-pressed', D.fav.includes(d.fav)); }
  if (d.ornek) { q = d.ornek; $('#ara-kutu').value = q; return bul(); }
  if (d.bul) { const x = bulunan[+d.bul]; x.git ? x.git() : location.hash = x.h; }
});
document.addEventListener('keydown', e => { const g = e.target.closest?.('g[data-k]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const k = g.dataset.k; kontrolSec(k, true); $(`g[data-k="${k}"]`)?.focus(); } });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'ara-kutu') { q = t.value; bul(); }
  if (t.dataset.not) { D.not[t.dataset.not] = t.value; yaz(); }
  if (t.dataset.kl) { const i = +t.dataset.kl; D.kl = t.checked ? [...D.kl, i] : D.kl.filter(x => x !== i); yaz(); }
});
const basla = s => { if (s && s.D) { Object.assign(D, s.D); q = s.q || ''; } if (!KONTROL[D.sec]) D.sec = 'lcd'; git(); };
window.claude?.hot?.snapshot?.(() => ({ D, q }));
window.claude?.hot?.ready ? window.claude.hot.ready(basla) : basla(window.claude?.hot?.data);
}
