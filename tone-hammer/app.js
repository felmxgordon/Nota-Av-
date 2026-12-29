{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEYS=['gain','drive','treble','bass','volume','midfreq','midlevel','mix'];
const NAME={gain:'Gain',drive:'Drive',treble:'Treble',bass:'Bass',volume:'Volume',midfreq:'Mid Freq',midlevel:'Mid Level',mix:'Mix'};
const clock=v=>{let q=Math.round(v*4),h=Math.floor(q/4),m=(q%4)*15;h=h>12?h-12:h;return h+':'+String(m).padStart(2,'0')};
const ang=v=>(v-12)*30;
const nf=(x,d=1)=>(x>0?'+':x<0?'−':'')+Math.abs(x).toFixed(d).replace('.',',');
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const C=Object.fromEntries(CONTROLS.map(c=>[c.id,c]));

let st={k:{...SOUNDS[0].k,mix:12},on:false,eng:true,face:'front',sel:'gain',name:'Düz',cat:-1,bf:'',riff:'finger',tab:'bas',bass:'b4',...ls.get('th2.state',{})};
st.k={...SOUNDS[0].k,mix:12,...st.k};
const keep=()=>ls.set('th2.state',st);

/* ---------- pedal çizimi ---------- */
const knob=(id,x,y,r,label)=>`<g data-c="${id}" data-k="${id}" tabindex="0" role="slider" aria-label="${NAME[id]}" aria-valuemin="7" aria-valuemax="17">
<circle cx="${x}" cy="${y}" r="${Math.max(r+4,21)}" fill="transparent"/><circle class="hl" cx="${x}" cy="${y}" r="${r+4}"/>
${r>15?[...Array(11)].map((_,i)=>{const a=(i*30-150)*Math.PI/180;return `<line x1="${x+Math.sin(a)*(r+2)}" y1="${y-Math.cos(a)*(r+2)}" x2="${x+Math.sin(a)*(r+5)}" y2="${y-Math.cos(a)*(r+5)}" stroke="#5a5c5e" stroke-width="1.4"/>`}).join(''):''}
<circle cx="${x}" cy="${y+1.5}" r="${r}" fill="#0006"/><circle cx="${x}" cy="${y}" r="${r}" fill="#17181a"/><circle cx="${x}" cy="${y}" r="${r*.74}" fill="url(#cap)"/>
<line data-p x1="${x}" y1="${y-r*.3}" x2="${x}" y2="${y-r+1.5}" stroke="#fff" stroke-width="${r>15?3.2:2.6}" stroke-linecap="round" data-x="${x}" data-y="${y}"/></g>${label}`;
const lab=(id,x,y,t)=>`<text x="${x}" y="${y}">${t}</text><text class="v" x="${x}" y="${y+15}" data-v="${id}"></text>`;
const DEF=`<defs><linearGradient id="cap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b4e51"/><stop offset=".5" stop-color="#232527"/><stop offset="1" stop-color="#3a3c3f"/></linearGradient><linearGradient id="met" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#a9acae"/><stop offset="1" stop-color="#e3e4e4"/></linearGradient></defs>`;
const hit=(id,label,inner)=>`<g data-c="${id}" tabindex="0" role="button" aria-label="${label}">${inner}</g>`;
const fsw=(id,x,y)=>hit(id,C[id].n,`<circle class="hl" cx="${x}" cy="${y}" r="27"/><circle cx="${x}" cy="${y}" r="23" fill="#8b8e90"/><circle cx="${x}" cy="${y}" r="23" fill="none" stroke="#5a5c5e"/><circle cx="${x}" cy="${y}" r="15" fill="url(#met)" stroke="#77797b"/>`);
const jack=(id,x,y,r,label)=>hit(id,C[id].n,`<circle class="hl" cx="${x}" cy="${y}" r="${r+6}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${r>14?'url(#met)':'#2a2c2e'}" stroke="#555" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r*.52}" fill="#0b0c0d"/><text x="${x}" y="${y+r+21}">${label}</text>`);
const FACES={
front:()=>`<svg viewBox="0 0 360 306">${DEF}
<path d="M92 92V46M92 118v56h22M268 92V46M268 118v56h-22M92 46h176" fill="none" stroke="#1112" stroke-width="3"/>
${knob('drive',92,24,12,`<rect x="110" y="13" width="46" height="21" rx="3" fill="#f0604a"/><text x="133" y="29">DRIVE</text>`)}
${knob('mix',268,24,12,`<path d="M288 29v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#111" stroke-width="2.2"/><path d="M286 25h4.5v8H286zM299.500 25h4.500v8h-4.500z" fill="#111"/><text x="321" y="30">MIX</text>`)}
${knob('gain',48,74,25,lab('gain',48,120,'GAIN'))}${knob('treble',136,74,25,lab('treble',136,120,'TREBLE'))}${knob('bass',224,74,25,lab('bass',224,120,'BASS'))}${knob('volume',312,74,25,lab('volume',312,120,'VOLUME'))}
${hit('engled','Engage LED',`<circle class="hl" cx="92" cy="84" r="12"/><circle cx="92" cy="84" r="20" fill="transparent"/><circle cx="92" cy="84" r="8" fill="#3b3d3f"/><circle id="led1" cx="92" cy="84" r="6"/>`)}
${hit('drvled','Drive LED',`<circle class="hl" cx="268" cy="84" r="12"/><circle cx="268" cy="84" r="20" fill="transparent"/><circle cx="268" cy="84" r="8" fill="#3b3d3f"/><circle id="led2" cx="268" cy="84" r="6"/>`)}
${knob('midfreq',136,170,25,lab('midfreq',136,216,'MID FREQ'))}${knob('midlevel',224,170,25,lab('midlevel',224,216,'MID LEVEL'))}
<text x="52" y="238">ENGAGE</text><rect x="284" y="223" width="48" height="21" rx="3" fill="#f0604a"/><text x="308" y="239">DRIVE</text>
${fsw('engsw',52,272)}${fsw('drvsw',308,272)}
<rect x="92" y="256" width="176" height="32" rx="6" fill="#111"/><text id="plate" x="180" y="278" style="fill:#f1f1ef;font-size:18px"></text></svg>`,
rear:()=>`<svg viewBox="0 0 360 150">${DEF}<text x="180" y="24" class="v">Arkadan bakış. Önden bakınca sıra tersine döner.</text>
${jack('in',46,78,22,'IN')}${jack('aux',116,78,12,'AUX IN')}
${hit('dc','18 volt güç girişi',`<rect class="hl" x="156" y="54" width="48" height="48" rx="8"/><rect x="161" y="59" width="38" height="38" rx="5" fill="#17181a"/><circle cx="180" cy="78" r="11" fill="#0b0c0d" stroke="#666"/><circle cx="180" cy="78" r="3.5" fill="#d9d9d9"/><text x="180" y="121">18V DC</text>`)}
${jack('phones',244,78,12,'KULAKLIK')}${jack('out',314,78,22,'OUT')}<text class="v" x="180" y="138">merkez (−)</text></svg>`,
side:()=>`<svg viewBox="0 0 360 160">${DEF}<text x="60" y="24" class="v">jak tarafı</text><text x="304" y="24" class="v">ayak tarafı</text>
${hit('prepost','Pre Post butonu',`<circle class="hl" cx="84" cy="80" r="22"/><circle cx="84" cy="80" r="16" fill="#17181a"/><circle cx="84" cy="80" r="11" fill="url(#cap)"/><text x="84" y="122">PRE / POST</text>`)}
${hit('xlr','XLR çıkışı',`<circle class="hl" cx="180" cy="76" r="40"/><circle cx="180" cy="76" r="34" fill="#17181a"/><circle cx="180" cy="76" r="27" fill="#0b0c0d" stroke="#555"/><circle cx="168" cy="70" r="3.5" fill="#d8b04a"/><circle cx="192" cy="70" r="3.5" fill="#d8b04a"/><circle cx="180" cy="86" r="3.5" fill="#d8b04a"/><text x="180" y="138">XLR (DI)</text>`)}
${hit('lift','Lift butonu',`<circle class="hl" cx="276" cy="80" r="22"/><circle cx="276" cy="80" r="16" fill="#17181a"/><circle cx="276" cy="80" r="11" fill="url(#cap)"/><text x="276" y="122">LIFT</text>`)}</svg>`};
function drawFace(){$('#face').innerHTML=FACES[st.face]();$$('#faces button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===st.face));sync()}
function sync(){
 for(const g of $$('#face [data-k]')){const v=st.k[g.dataset.k],p=g.querySelector('[data-p]');p.setAttribute('transform',`rotate(${ang(v)} ${p.dataset.x} ${p.dataset.y})`);g.setAttribute('aria-valuenow',v);g.setAttribute('aria-valuetext','saat '+clock(v))}
 $$('#face [data-v]').forEach(t=>t.textContent=clock(st.k[t.dataset.v]));
 $$('#face [data-c]').forEach(g=>g.classList.toggle('on',g.dataset.c===st.sel));
 const l1=$('#led1'),l2=$('#led2');if(l1){l1.setAttribute('fill',st.eng?'#4aa8ff':'#1b2733');l2.setAttribute('fill',st.on?'#ffc233':'#33290f');const p=$('#plate');p.textContent=st.name.length>24?st.name.slice(0,23)+'…':st.name}
 drawCurve();applyAudio();keep()}

/* ---------- kontrol anlatımı ---------- */
const SRC={r:'İşlevi ve değeri resmî',k:'Kullanıcı raporu içerir'};
function live(id){const v=st.k[id];
 if(id==='bass'||id==='treble')return nf(dB(v,18))+' dB';if(id==='midlevel')return nf(dB(v,17))+' dB';if(id==='midfreq')return '≈ '+Math.round(midHz(v)/5)*5+' Hz';
 if(id==='drive')return st.on?'Drive açık':'Drive kapalı';if(id==='engsw')return st.eng?'Açık':'Bypass';if(id==='drvsw')return st.on?'Açık':'Kapalı';return ''}
function detail(){const c=C[st.sel],kn=KEYS.includes(c.id),sw=c.id==='engsw'||c.id==='drvsw';
 $('#detail').innerHTML=`<div class="top"><div><h2>${c.n}</h2><p style="margin:2px 0 8px;color:var(--mut);font-size:14px">${c.where}</p></div>${kn||sw?`<div class="val" id="val"></div>`:''}</div>
 <p class="row" style="gap:6px"><span class="badge o">${c.spec}</span><span class="badge">${SRC[c.src]}</span></p>
 ${kn?`<input type="range" id="rng" min="7" max="17" step=".25" value="${st.k[c.id]}" aria-label="${c.n} saat konumu">`:''}${sw?`<p><button class="btn k" id="tog"></button></p>`:''}
 <p>${c.what}</p>
 ${c.clock.length?`<h3>${c.id==='prepost'?'İki konum':'Saat saat ne yapar'}</h3>${kn&&c.id!=='midfreq'?'<p style="font-size:14px;color:var(--mut);margin:0">Yaklaşık bölgeler; basına ve çalışına göre yarım saat oynar.</p>':''}${tbl([c.id==='prepost'?'Konum':'Saat','Sonuç'],c.clock)}`:''}
 ${c.inter.length?`<h3>Neyle etkileşir</h3><ul>${c.inter.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
 ${c.tips.length?`<h3>Kullanım önerisi</h3><ul>${c.tips.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
 ${c.bad?`<h3>Sık yapılan hata</h3><p style="margin:0">${c.bad}</p>`:''}`;
 const r=$('#rng');if(r)r.oninput=()=>setK(c.id,+r.value,true);const t=$('#tog');if(t)t.onclick=()=>toggle(c.id);readout()}
function readout(){const v=$('#val');if(v){const id=st.sel,kn=KEYS.includes(id),l=live(id);v.innerHTML=kn?`${clock(st.k[id])}<small>${l}</small>`:l}
 const r=$('#rng');if(r&&document.activeElement!==r)r.value=st.k[st.sel];const t=$('#tog');if(t)t.textContent=(st.sel==='engsw'?st.eng:st.on)?'Kapat':'Aç'}
function setK(id,v,mod){v=Math.max(7,Math.min(17,Math.round(v*4)/4));if(st.k[id]===v)return;st.k[id]=v;if(mod&&id!=='mix'&&!st.name.endsWith('*'))st.name+=' *';sync();readout()}
function toggle(id){if(id==='engsw')st.eng=!st.eng;else st.on=!st.on;sync();readout()}
function select(id,go){st.sel=id;const f=C[id].face;if(st.face!==f){st.face=f;drawFace()}else sync();detail();if(go){show('pedal');requestAnimationFrame(()=>$(innerWidth<900?'#detail':'#pedal').scrollIntoView({block:'start'}))}}
let drag=null;
$('#face').addEventListener('pointerdown',e=>{const g=e.target.closest('[data-c]');if(!g)return;const id=g.dataset.c;
 if(g.dataset.k){drag={id,x:e.clientX,y:e.clientY,v:st.k[id]};try{$('#face').setPointerCapture(e.pointerId)}catch{}if(st.sel!==id)select(id)}});
$('#face').addEventListener('pointermove',e=>{if(drag)setK(drag.id,drag.v+((drag.y-e.clientY)+(e.clientX-drag.x))/18,true)});
for(const x of['pointerup','pointercancel'])$('#face').addEventListener(x,()=>drag=null);
$('#face').addEventListener('click',e=>{const g=e.target.closest('[data-c]');if(!g||g.dataset.k)return;const id=g.dataset.c;if(id==='engsw'||id==='drvsw')toggle(id);select(id)});
$('#face').addEventListener('keydown',e=>{const g=e.target.closest('[data-c]');if(!g)return;const id=g.dataset.c,d={ArrowUp:.25,ArrowRight:.25,ArrowDown:-.25,ArrowLeft:-.25}[e.key];
 if(d&&g.dataset.k){e.preventDefault();setK(id,st.k[id]+d,true)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(id==='engsw'||id==='drvsw')toggle(id);select(id)}});
$('#faces').onclick=e=>{const f=e.target.dataset.f;if(f){st.face=f;drawFace();if(C[st.sel].face!==f)select({front:'gain',rear:'in',side:'prepost'}[f])}};
const first=s=>s.replace(/<[^>]+>/g,'').split(/(?<=[.!?])\s/)[0];
const allBtn=(c)=>`<button data-go="${c.id}"><b>${c.n}</b><span>${{front:'Ön',rear:'Arka',side:'Yan'}[c.face]}</span><i>${first(c.what)}</i></button>`;
$('#all').innerHTML=CONTROLS.map(allBtn).join('');

/* ---------- eğri ---------- */
function drawCurve(){const s=$('#curve'),W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const L=32,R=W-8,T=8,B=H-24,lx=f=>L+(R-L)*Math.log(f/30)/Math.log(10000/30),y=d=>T+(B-T)*(24-Math.max(-24,Math.min(24,d)))/48;
 let o='';for(const d of[-18,0,18])o+=`<line x1="${L}" x2="${R}" y1="${y(d)}" y2="${y(d)}" stroke="var(--line)" stroke-width="${d?1:2}"/><text x="${L-6}" y="${y(d)+4}" text-anchor="end">${d<0?'−18':d?'+18':'0'}</text>`;
 for(const [f,t] of[[41,'E'],[100,'100'],[250,'250'],[600,'600'],[1500,'1,5k'],[4000,'4k']])o+=`<line x1="${lx(f)}" x2="${lx(f)}" y1="${T}" y2="${B}" stroke="var(--line)"/><text x="${lx(f)}" y="${H-7}" text-anchor="middle">${t}</text>`;
 let p='';for(let i=0;i<=140;i++){const f=30*(10000/30)**(i/140);p+=(i?'L':'M')+lx(f).toFixed(1)+' '+y(st.eng?response(st.k,st.on,f):0).toFixed(1)}
 const m=midHz(st.k.midfreq);
 s.innerHTML=o+`<path d="${p}L${R} ${y(0)}L${L} ${y(0)}Z" fill="var(--red)" opacity=".22"/><path d="${p}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linejoin="round"/>`+(st.eng?`<circle cx="${lx(m)}" cy="${y(response(st.k,st.on,m))}" r="6" fill="var(--ink)"/>`:'')}
const roC=new ResizeObserver(()=>drawCurve());roC.observe($('#curve'));

/* ---------- ses ---------- */
let ac=null,nd=null,cur='',mk=.5;
// Sound'lar birbirine yakın seviyede çalsın diye dört saniyelik ön ölçüm
async function level(b){try{const sr=ac.sampleRate,L=Math.min(b.length,sr*4),o=new OfflineAudioContext(1,L,sr),bf=o.createBuffer(1,b.length,sr),
  put=bf.copyToChannel(b,0),n=chain(o,bf,o.destination);n.out.gain.value=1;setChain(n,st.k,st.on,st.eng,0,0);n.src.start();const x=(await o.startRendering()).getChannelData(0);let e=0,pk=0,lo=0;const a=1-Math.exp(-2*Math.PI*90/sr);for(const v of x){lo+=a*(v-lo);e+=(v-lo)**2;pk=Math.max(pk,Math.abs(v))}return Math.min(4,.1/Math.sqrt(e/L+1e-9),.92/(pk+1e-6))}catch{return .7}}
const IC={p:'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',s:'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>'};
function playBtn(){$('#play').innerHTML=nd?IC.s+'Durdur':IC.p+'Dinle';$$('[data-play]').forEach(b=>{b.innerHTML=nd&&cur===b.dataset.play?IC.s+'Durdur':IC.p+'Yükle ve dinle'})}
function start(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch{return toast('Bu cihazda ses açılamadı')}
 ac.resume?.();if(nd)halt();const b=dry(ac.sampleRate,st.riff);level(b).then(m=>{mk=m;if(nd)nd.out.gain.setTargetAtTime(m,ac.currentTime,.02)});const buf=ac.createBuffer(1,b.length,ac.sampleRate);buf.copyToChannel(b,0);nd=chain(ac,buf,ac.destination);setChain(nd,st.k,st.on,st.eng,ac.currentTime,0);nd.out.gain.value=mk;nd.src.start();playBtn()}
function halt(){if(!nd)return;const o=nd;nd=null;try{o.out.gain.setTargetAtTime(0,ac.currentTime,.015);o.src.stop(ac.currentTime+.1)}catch{}playBtn()}
function applyAudio(){if(nd)setChain(nd,st.k,st.on,st.eng,ac.currentTime)}
$('#play').onclick=()=>{if(nd)return halt();cur='';start()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});

/* ---------- yükleme ---------- */
function load(k,on,name,riff){halt();st.k={...st.k,...k};st.on=!!on;st.eng=true;st.name=name;if(riff)st.riff=riff;if(st.face!=='front'){st.face='front';drawFace()}else sync();if(C[st.sel].face!=='front')st.sel='gain';sync();detail()}
$('#flat').onclick=()=>{const w=nd;load(SOUNDS[0].k,0,'Düz','finger');cur='';if(w)start();toast('Bütün düğmeler sıfır noktasında')};
const dial=(k,v,off)=>`<div class="${off?'off':''}"><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13" fill="#17181a" stroke="var(--mut)"/><line x1="15" y1="11" x2="15" y2="3.5" stroke="#fff" stroke-width="3" stroke-linecap="round" transform="rotate(${ang(v)} 15 15)"/></svg><b>${clock(v)}</b>${NAME[k]}</div>`;
const dials=(k,on)=>`<div class="dials">${['gain','treble','bass','volume','drive','midfreq','midlevel'].map(x=>dial(x,k[x],x==='drive'&&!on)).join('')}<div><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="9" fill="${on?'#ffc233':'none'}" stroke="var(--mut)" stroke-width="2.5"/></svg><b>${on?'Açık':'Kapalı'}</b>Drive anahtarı</div></div>`;

/* ---------- sound listesi ---------- */
function sounds(){
 $('#cats').innerHTML=[['Hepsi',-1],...CATS.map((c,i)=>[c,i])].map(([n,i])=>`<button data-i="${i}" aria-pressed="${st.cat===i}">${n}</button>`).join('');
 $('#bfil').innerHTML=[['','Bütün baslar'],...Object.entries(BASSES).map(([k,b])=>[k,b.t])].map(([k,n])=>`<button data-b="${k}" aria-pressed="${st.bf===k}">${n}</button>`).join('');
 const l=SOUNDS.filter(s=>(st.cat<0||s.c===st.cat)&&(!st.bf||s.b.includes(st.bf)));
 $('#slist').innerHTML=l.length?l.map(s=>`<article class="card snd" id="s-${s.id}"><h3>${s.n}</h3><p class="ref">${s.ref}</p><p>${s.f}</p>${dials(s.k,s.on)}
 <div class="row"><button class="btn r" data-play="${s.id}"></button><button class="btn" data-load="${s.id}">Pedalda göster</button></div>
 <details><summary>Neden bu ayar, nasıl çalınır</summary><dl><dt>Neden bu ayar</dt><dd>${s.why}</dd><dt>El tekniği</dt><dd>${s.hand}</dd><dt>Basın üzerinde</dt><dd>${s.set}</dd><dt>Grupta ve mikste</dt><dd>${s.mix}</dd><dt>Sana uygun</dt><dd>${s.b.map(b=>BASSES[b].t+' · '+BASSES[b].n).join('<br>')}</dd></dl>${s.com?'<p style="margin:10px 0 0"><span class="badge">Topluluk ayarından uyarlandı</span></p>':''}</details></article>`).join(''):'<p class="card">Bu grupta seçtiğin basa uygun ayar yok. "Bütün baslar"a dokun.</p>';playBtn()}
$('#cats').onclick=e=>{if(e.target.dataset.i){const x=$('#cats').scrollLeft;st.cat=+e.target.dataset.i;sounds();$('#cats').scrollLeft=x;keep()}};
$('#bfil').onclick=e=>{if(e.target.dataset.b!=null){st.bf=e.target.dataset.b;sounds();keep()}};
$('#slist').onclick=e=>{const p=e.target.closest('[data-play]'),l=e.target.closest('[data-load]');
 if(p){const s=SOUNDS.find(x=>x.id===p.dataset.play);if(nd&&cur===s.id)return halt();load(s.k,s.on,s.n,s.r);cur=s.id;start()}
 if(l){const s=SOUNDS.find(x=>x.id===l.dataset.load);load(s.k,s.on,s.n,s.r);go('pedal')}};

/* ---------- rehber ---------- */
$('#glist').innerHTML=GUIDE.map(g=>`<details id="g-${g.id}"><summary><span><b>${g.t}</b><small>${g.s}</small></span></summary><div>${g.h}</div></details>`).join('');
$('#midbars').innerHTML=[7,8,9,10,11,12,13,14,15,16,17].map(v=>{const f=midHz(v),m=MF.some(x=>x[0]===v);return `<div class="${m?'':'m'}"><b>${clock(v)}</b><i style="width:${f/10}%"></i><span>${Math.round(f/5)*5} Hz</span></div>`}).join('')+'<p style="font-size:14px;color:var(--mut);margin:6px 0 0">Renkli çubuklar Aguilar\'ın verdiği noktalar, gri olanlar ara hesap.</p>';

/* ---------- sahne ---------- */
let done=ls.get('th2.chk',{});
function stage(){$$('#stabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===st.tab));const B=$('#sbody');
 B.innerHTML={
 bas:()=>`<div class="two">${Object.entries(BASSES).map(([id,b])=>`<article class="card"><h3>${b.t}: ${b.n}</h3><p style="color:var(--mut);font-size:14px;margin:2px 0 8px">${b.m}</p>${dials(b.k,0)}<p><button class="btn k" data-bass="${id}">Pedala yükle</button></p><ul>${b.p.map(x=>`<li>${x}</li>`).join('')}</ul><b>En yakıştığı sound'lar</b><div class="row" style="margin-top:8px">${b.best.map(x=>`<button class="btn" data-snd="${x}">${SOUNDS.find(s=>s.id===x).n}</button>`).join('')}</div></article>`).join('')}</div><p style="margin-top:12px;font-size:14px;color:var(--mut)">Drive kapalı başlangıç değerleri; Sahne Düzeni uygulamandaki ayarlarla aynıdır.</p>`,
 bag:()=>`<div class="two">${SCEN.map(s=>`<article class="card"><h3>${s.t}</h3><p style="color:var(--mut);font-size:14px">${s.s}</p><ol class="flow">${s.n.map(x=>`<li class="${/Tone Hammer/.test(x)?'tap':''}"><b>${x}</b></li>`).join('')}</ol><ul>${s.d.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('')}</div>`,
 chk:()=>`<div class="card">${CHECK.map((c,i)=>`<label class="chk"><input type="checkbox" id="c${i}" data-chk="${i}" ${done[i]?'checked':''}><span>${c}</span></label>`).join('')}<p style="margin:14px 0 0"><button class="btn" id="chkr">Listeyi sıfırla</button></p></div>`,
 fix:()=>`<div class="card"><p>Sahnede ne duyuyorsan ona bas. Yalnız yazılı düğmeler değişir, gerisi olduğu gibi kalır.</p>${FIX.map((f,i)=>`<div class="fix"><div><b>${f[0]}</b>${f[1]}</div><button class="btn" data-fix="${i}">Uygula</button></div>`).join('')}</div>`,
 trb:()=>`<div class="card">${TROUBLE.map((t,i)=>`<details id="t-${i}" style="border-bottom:1px solid var(--line)"><summary>${t[0]}</summary><ol class="steps">${t[1].map(x=>`<li>${x}</li>`).join('')}</ol></details>`).join('')}</div>`}[st.tab]()}
$('#stabs').onclick=e=>{if(e.target.dataset.s){st.tab=e.target.dataset.s;stage();keep()}};
$('#sbody').addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(e.target.id==='chkr'){done={};ls.set('th2.chk',done);stage()}if(!d)return;
 if(d.bass){const b=BASSES[d.bass];st.bass=d.bass;load(b.k,0,b.t+' başlangıç');go('pedal');toast(b.n+' yüklendi')}
 if(d.snd)openSound(d.snd);
 if(d.fix){const f=FIX[d.fix];st.k={...st.k,...f[2]};if(!st.name.endsWith('*'))st.name+=' *';go('pedal');sync();readout();toast(f[0]+': uygulandı')}});
$('#sbody').addEventListener('change',e=>{if(e.target.dataset.chk){done[e.target.dataset.chk]=e.target.checked;ls.set('th2.chk',done)}});
function openSound(id){st.cat=-1;st.bf='';sounds();go('sound');requestAnimationFrame(()=>{const a=$('#s-'+id);a.scrollIntoView({block:'start'});a.querySelector('details').open=true})}

/* ---------- kayıtlı: önce cihaz, varsa sayfanın veritabanı ---------- */
let saved=ls.get('th2.saved',[]),col=null;
const putS=()=>{ls.set('th2.saved',saved);listS()};
$('#sbass').innerHTML=Object.entries(BASSES).map(([k,b])=>`<option value="${k}">${b.t} · ${b.n}</option>`).join('');
function listS(){const el=$('#saved');el.innerHTML=saved.length?[...saved].sort((a,b)=>b.ts-a.ts).map(s=>`<article class="card"><h3>${esc(s.n)}</h3><p style="color:var(--mut);font-size:14px;margin:2px 0 8px">${esc(BASSES[s.b]?.n||'')} · ${new Date(+s.ts).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}</p>${s.t?`<p>${esc(s.t)}</p>`:''}${dials(Object.fromEntries(KEYS.map(k=>[k,+s.k?.[k]||12])),s.on)}<div class="row"><button class="btn k" data-ld="${esc(s.id)}">Pedala yükle</button><button class="btn" data-rm="${esc(s.id)}">Sil</button></div></article>`).join(''):`<div class="card"><h3>Henüz kayıt yok</h3><p>İyi bir ses bulduğunda pedal sayfasında Kaydet'e bas; adı, bası ve notuyla burada durur.</p><button class="btn k" data-ped>Pedala git</button></div>`}
$('#saved').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if('ped' in d)return go('pedal');
 if(d.ld){const s=saved.find(x=>x.id===d.ld);if(s){load(s.k,s.on,s.n);go('pedal')}}
 if(d.rm){const b=e.target.closest('button');if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Emin misin? Sil';return}saved=saved.filter(x=>x.id!==d.rm);putS();col?.doc(d.rm).delete().catch(()=>toast('Silme eşitlenemedi'))}};
$('#saveb').onclick=()=>{const f=$('#sform');f.hidden=!f.hidden;if(!f.hidden){$('#sname').value=st.name.replace(/ \*$/,'');$('#sbass').value=st.bass;$('#sname').focus()}};
$('#scancel').onclick=()=>$('#sform').hidden=true;
$('#sform').onsubmit=e=>{e.preventDefault();const s={id:'a'+Date.now().toString(36),n:$('#sname').value.trim()||'Adsız ayar',b:$('#sbass').value,t:$('#snote').value.trim(),k:{...st.k},on:st.on,ts:Date.now()};
 saved.push(s);st.bass=s.b;st.name=s.n;putS();sync();$('#snote').value='';$('#sform').hidden=true;toast('Kaydedildi');up(s)};
function up(s){if(!col)return;const {sy,...d}=s;col.doc(s.id).set(d).then(()=>{s.sy=1;ls.set('th2.saved',saved)}).catch(()=>toast('Bu cihaza kaydedildi, eşitleme olmadı'))}
(async()=>{try{const db=await window.claude?.use?.('db');if(!db)return;col=db.collection('ayarlar');
 col.onSnapshot(sn=>{const r=sn.docs.map(d=>({...d.data(),id:d.id,sy:1})),ids=new Set(r.map(x=>x.id));
  const loc=saved.filter(x=>!ids.has(x.id)&&(!x.sy||sn.metadata?.fromCache));saved=[...r,...loc];putS();if(!sn.metadata?.fromCache)loc.forEach(up)},()=>{})}catch{}})();

/* ---------- arama ---------- */
const norm=s=>s.replace(/<[^>]+>/g,' ').toLocaleLowerCase('tr').replace(/[ıİ]/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const IDX=[...CONTROLS.map(c=>['Pedal',c.n,first(c.what),[c.n,c.what,c.spec,...c.inter,...c.tips,c.bad,...c.clock.flat()].join(' '),()=>select(c.id,true)]),
 ...SOUNDS.map(s=>['Sound',s.n,s.ref,[s.n,s.ref,s.f,s.why,s.hand,s.set,s.mix].join(' '),()=>openSound(s.id)]),
 ...TROUBLE.map((t,i)=>['Sorun',t[0],t[1][0],t.flat().join(' '),()=>{st.tab='trb';stage();go('sahne');requestAnimationFrame(()=>{const d=$('#t-'+i);d.open=true;d.scrollIntoView({block:'center'})})}]),
 ...FIX.map(f=>['Hızlı düzelt',f[0],f[1],f[0]+' '+f[1],()=>{st.tab='fix';stage();go('sahne')}]),
 ...SCEN.map(s=>['Bağlantı',s.t,s.s,[s.t,s.s,...s.n,...s.d].join(' '),()=>{st.tab='bag';stage();go('sahne')}]),
 ...GUIDE.map(g=>['Rehber',g.t,g.s,g.t+' '+g.s+' '+g.h,()=>{go('rehber');requestAnimationFrame(()=>{const d=$('#g-'+g.id);d.open=true;d.scrollIntoView({block:'start'})})}])].map(x=>[...x,norm(x[1]+' '+x[2]),norm(x[3])]);
let hits=[];
function find(){const w=norm($('#q').value).split(/\s+/).filter(Boolean);
 hits=w.length?IDX.map(x=>[x,w.every(t=>x[6].includes(t)||x[5].includes(t))?w.filter(t=>x[5].includes(t)).length+1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,30).map(x=>x[0]):IDX.slice(0,CONTROLS.length);
 $('#qr').innerHTML=hits.length?hits.map((h,i)=>`<button data-h="${i}"><b>${h[1]}</b><span>${h[0]}</span><i>${h[2]}</i></button>`).join(''):'<button disabled><b>Sonuç yok</b><span></span><i>Daha kısa bir kelime dene: "tiz", "kablo", "slap".</i></button>'}
$('#sbtn').onclick=()=>{$('#find').hidden=false;find();$('#q').focus()};$('#qx').onclick=()=>$('#find').hidden=true;$('#q').oninput=find;
$('#find').onkeydown=e=>{if(e.key==='Escape')$('#find').hidden=true};
$('#qr').onclick=e=>{const b=e.target.closest('[data-h]');if(b){$('#find').hidden=true;hits[b.dataset.h][4]()}};
$('#all').onclick=e=>{const b=e.target.closest('[data-go]');if(b)select(b.dataset.go,true)};

/* ---------- sayfalar ---------- */
const PG=['pedal','sound','rehber','sahne','kayitli'];
function show(p){if(!PG.includes(p))p='pedal';PG.forEach(x=>$('#'+x).hidden=x!==p);$$('nav a').forEach(a=>a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(p==='pedal')drawCurve();if(p==='kayitli')listS();try{if(location.hash!=='#'+p)history.replaceState(null,'','#'+p)}catch{}}
function go(p){show(p);scrollTo(0,0)}
$('nav').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();go(a.getAttribute('href').slice(1))}};
addEventListener('hashchange',()=>show(location.hash.slice(1)));
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2200)}

drawFace();detail();sounds();stage();listS();playBtn();
const boot=d=>{show(d?.p||location.hash.slice(1)||'pedal')};
window.claude?.hot?.snapshot?.(()=>({p:PG.find(x=>!$('#'+x).hidden)}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
if(!$('nav a[aria-current]'))show(location.hash.slice(1)||'pedal');
}
