// Ses modeli: yapay bas (Karplus-Strong) + Gain, Drive, EQ, Volume. Yaklaşıktır, gerçek devrenin ölçümü değildir.
const EQ={bass:90,treble:2400,midQ:.75};
const dB=(v,m)=>(v-12)/5*m;
const MF=[[7,180],[9,385],[12,590],[15,795],[17,1000]];           // Aguilar'ın verdiği saat–Hz noktaları
function midHz(v){for(let i=1;i<MF.length;i++)if(v<=MF[i][0]){const [a,b]=MF[i-1],[c,d]=MF[i];return b+(d-b)*(v-a)/(c-a)}return 1000}
const N={E1:28,Fs1:30,G1:31,Gs1:32,A1:33,Bb1:34,B1:35,C2:36,Cs2:37,D2:38,Ds2:39,E2:40,F2:41,Fs2:42,G2:43,A2:45,B2:47,D3:50,E3:52,G3:55,A3:57,B3:59};
// [vuruş, nota, süre, tür] f parmak, p pena, s başparmak, o pop, m susturulmuş
const RIFFS={
 finger:[98,8,'0 E1 .9 f|1 E1 .4 f|1.5 G1 .4 f|2 A1 .9 f|3 B1 .4 f|3.5 D2 .4 f|4 E2 .9 f|5 D2 .4 f|5.5 B1 .4 f|6 A1 .9 f|7 G1 .4 f|7.5 Fs1 .4 f'],
 ballad:[72,8,'0 C2 1.8 f|2 G1 1.4 f|3.5 A1 .4 f|4 A1 1.8 f|6 E1 1.4 f|7.5 G1 .4 f'],
 soul:[104,8,'0 A1 .7 f|1 A1 .3 f|1.5 Cs2 .4 f|2 E2 .6 f|2.75 Ds2 .2 f|3 D2 .4 f|3.5 Cs2 .4 f|4 D2 .7 f|5 Fs2 .3 f|5.5 E2 .4 f|6 D2 .4 f|6.5 C2 .4 f|7 B1 .4 f|7.5 Gs1 .4 f'],
 funk:[100,8,'0 E1 .4 f|.5 E1 .15 m|.75 E1 .2 f|1.25 E1 .15 m|1.5 D2 .2 f|1.75 E2 .3 f|2.5 E1 .2 f|2.75 E1 .15 m|3 G1 .3 f|3.5 A1 .3 f|4 E1 .4 f|4.75 E1 .2 f|5 E1 .15 m|5.5 B1 .2 f|5.75 D2 .4 f|6.5 B1 .2 f|6.75 A1 .15 m|7 A1 .3 f|7.5 G1 .3 f'],
 slap:[96,8,'0 E1 .45 s|.75 E2 .15 o|1 E1 .12 m|1.25 E1 .2 s|1.75 D3 .15 o|2 G1 .4 s|2.75 G2 .15 o|3 A1 .3 s|3.5 A2 .2 o|4 E1 .45 s|4.75 E2 .15 o|5.25 E1 .12 m|5.5 E1 .2 s|5.75 E3 .2 o|6.25 B1 .2 s|6.5 D2 .3 s|7 D3 .15 o|7.5 B2 .2 o'],
 rock:[116,8,'0 E1 .9 f|1 E1 .45 f|1.5 E1 .45 f|2 G1 .9 f|3 A1 .45 f|3.5 Bb1 .45 f|4 B1 .9 f|5 B1 .45 f|5.5 A1 .45 f|6 G1 .9 f|7 D2 .45 f|7.5 B1 .45 f'],
 pick8:[138,16,[...Array(32)].map((_,i)=>`${i/2} ${['A1','A1','C2','C2','G1','G1','D2','E2'][i>>2]} .46 p`).join('|')],
 gallop:[150,16,[...Array(16)].map((_,i)=>{const n=['E1','E1','G1','D2'][i>>2];return `${i} ${n} .45 f|${i+.5} ${n} .2 f|${i+.75} ${n} .2 f`}).join('|')],
 dub:[74,8,'0 A1 .8 f|1.5 A1 .4 f|2 C2 .7 f|3 D2 .8 f|4.5 E2 .4 f|5 D2 .4 f|5.5 C2 .4 f|6 G1 1.2 f'],
 walk:[126,8,'0 C2 .95 f|1 E2 .95 f|2 G2 .95 f|3 A2 .95 f|4 Bb1 .95 f|5 D2 .95 f|6 F2 .95 f|7 B1 .95 f'],
 solo:[88,8,'0 E1 1.9 f|.5 E3 .4 f|1 G3 .4 f|1.5 A3 .9 f|2.5 G3 .4 f|3 E3 .9 f|4 A1 1.9 f|4.5 D3 .4 f|5 E3 .4 f|5.5 G3 .9 f|6.5 E3 .4 f|7 B2 .9 f']
};
const TYP={f:{a:.8,s:.45,t:3.2,v:.9},p:{a:.45,s:.32,t:2.6,v:.85},s:{a:.35,s:.25,t:2.6,v:1},o:{a:.08,s:.14,t:.9,v:.95},m:{a:.6,s:.5,t:.1,v:.7}};
const cache={};
function dry(sr,name){
 const key=name+sr;if(cache[key])return cache[key];
 const [bpm,beats,str]=RIFFS[name],len=Math.round(sr*60/bpm*beats),out=new Float32Array(len);let seed=7;
 const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
 for(const ev of str.split('|')){
  const [t,n,d,y]=ev.split(' '),T=TYP[y],f=440*2**((N[n]-69)/12),L=Math.floor(sr/f-T.s),b=new Float32Array(L);
  let z=0,mx=0;for(let i=0;i<L;i++){z=T.a*z+(1-T.a)*rnd();b[i]=z}
  const cmb=Math.floor(L*(y==='o'||y==='p'?.08:.16));const c=b.map((x,i)=>x-b[(i+cmb)%L]);let mean=0;for(const x of c)mean+=x/L;for(let i=0;i<L;i++){b[i]=c[i]-mean;mx=Math.max(mx,Math.abs(b[i]))}
  const g=10**(-3/(f*T.t)),s0=Math.round(+t*60/bpm*sr),n1=Math.round(+d*60/bpm*sr),rel=Math.round(sr*.03);
  for(let i=0,p=0;i<n1+rel;i++){const q=p+1===L?0:p+1,v=g*((1-T.s)*b[p]+T.s*b[q]),e=Math.min(1,i/40)*(i>n1?1-(i-n1)/rel:1);
   out[(s0+i)%len]+=b[p]/mx*e*T.v*.5;b[p]=v;p=q}
 }
 return cache[key]=out}
function curveArr(fn){const a=new Float32Array(2049);for(let i=0;i<2049;i++)a[i]=fn(i/1024-1);return a}
function chain(ctx,buf,dest){
 const g=()=>ctx.createGain(),bq=(type,f,q)=>{const x=ctx.createBiquadFilter();x.type=type;x.frequency.value=f;if(q)x.Q.value=q;return x},sh=fn=>{const x=ctx.createWaveShaper();x.curve=curveArr(fn);x.oversample='2x';return x};
 const n={src:ctx.createBufferSource(),inG:g(),soft:sh(x=>Math.tanh(x*2)/2),clean:g(),dG:g(),dS:sh(x=>(Math.tanh(x*3+.25)-Math.tanh(.25))*.55),dL:bq('lowshelf',EQ.bass),dP:bq('peaking',700,.6),dH:bq('lowpass',3200,.7),dO:g(),b:bq('lowshelf',EQ.bass),m:bq('peaking',590,EQ.midQ),t:bq('highshelf',EQ.treble),vol:g(),dry:g(),lim:ctx.createDynamicsCompressor(),out:g()};
 n.src.buffer=buf;n.src.loop=true;
 n.src.connect(n.inG).connect(n.soft);n.soft.connect(n.clean).connect(n.b);
 n.soft.connect(n.dG).connect(n.dS).connect(n.dL).connect(n.dP).connect(n.dH).connect(n.dO).connect(n.b);
 n.b.connect(n.m).connect(n.t).connect(n.vol).connect(n.lim);n.src.connect(n.dry).connect(n.lim);
 n.lim.threshold.value=-8;n.lim.ratio.value=12;n.lim.attack.value=.003;n.lim.release.value=.12;n.lim.connect(n.out).connect(dest);n.out.gain.value=.7;
 return n}
function setChain(n,k,on,eng,now,glide=.03){
 const s=(p,v)=>glide?p.setTargetAtTime(v,now,glide):p.value=v,L=x=>10**(x/20),d=k.drive-7;
 s(n.inG.gain,L((k.gain-12)*2.6));
 s(n.clean.gain,on?0:1);s(n.dO.gain,on?L(3-d*.75-(k.gain-12)*.8):0);s(n.dG.gain,L(-2+d*2.6));
 s(n.dL.gain,-d*.45);s(n.dP.gain,d*.4);
 s(n.b.gain,dB(k.bass,18));s(n.t.gain,dB(k.treble,18));s(n.m.frequency,midHz(k.midfreq));s(n.m.gain,dB(k.midlevel,17));
 s(n.vol.gain,eng?(k.volume<=7.05?0:L((k.volume-12)*3.4)):0);s(n.dry.gain,eng?0:1)}
// Eğri: aynı filtrelerin genliği (RBJ formülleri)
function mag(type,f0,g,q,f){
 const A=10**(g/40),w=2*Math.PI*f0/48000,c=Math.cos(w),sn=Math.sin(w),W=2*Math.PI*f/48000;let b,a;
 if(type==='lowpass'){const al=sn/(2*10**(q/20));b=[(1-c)/2,1-c,(1-c)/2];a=[1+al,-2*c,1-al]}
 else if(type==='peaking'){const al=sn/(2*q);b=[1+al*A,-2*c,1-al*A];a=[1+al/A,-2*c,1-al/A]}
 else{const al=sn/2*Math.SQRT2,r=2*Math.sqrt(A)*al,j=type==='lowshelf'?1:-1;
  b=[A*((A+1)-j*(A-1)*c+r),j*2*A*((A-1)-j*(A+1)*c),A*((A+1)-j*(A-1)*c-r)];a=[(A+1)+j*(A-1)*c+r,-j*2*((A-1)+j*(A+1)*c),(A+1)+j*(A-1)*c-r]}
 const h=p=>{const re=p[0]+p[1]*Math.cos(W)+p[2]*Math.cos(2*W),im=-p[1]*Math.sin(W)-p[2]*Math.sin(2*W);return re*re+im*im};
 return 10*Math.log10(h(b)/h(a))}
function response(k,on,f){let y=mag('lowshelf',EQ.bass,dB(k.bass,18),0,f)+mag('peaking',midHz(k.midfreq),dB(k.midlevel,17),EQ.midQ,f)+mag('highshelf',EQ.treble,dB(k.treble,18),0,f);
 if(on){const d=k.drive-7;y+=mag('lowshelf',EQ.bass,-d*.45,0,f)+mag('peaking',700,d*.4,.6,f)+mag('lowpass',3200,0,.7,f)}return y}
