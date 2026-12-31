// Zvok tovarne: vsak stroj ima svoj glas, glasba pa je posneta vnaprej in teče neodvisno od igre.
export function makeSound(ctx){
let a=ctx||null,mas,fx,ma,mu,am,rev,nb,V={},on=false;const vol={fx:.9,ma:.55,mu:.6,na:.6};
let vc=0;const prost=n=>on&&vc+n<=(a.state==='running'?90:12),zac=(o,c,e)=>{vc++;o.onended=()=>{vc--;o.disconnect()};o.start(...c);o.stop(e)};
const now=()=>a.currentTime,set=(p,v,t=.08)=>p.setTargetAtTime(v,now(),t);
const G=(v,to)=>{const g=a.createGain();g.gain.value=v;g.connect(to);return g},F=(t,f,q,to)=>{const h=a.createBiquadFilter();h.type=t;h.frequency.value=f;h.Q.value=q;h.connect(to);return h};
// udarec: vsota lastnih tonov predmeta
function modes(list,v,to=fx,t=0,pan=0){if(!prost(list.length))return;const c=now()+t,p=a.createStereoPanner();p.pan.value=pan;p.connect(to);for(const[f,d,g]of list){const o=a.createOscillator(),e=a.createGain();o.frequency.value=f;e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(g*v,c+.003);e.gain.exponentialRampToValueAtTime(.0004,c+d);o.connect(e).connect(p);zac(o,[c],c+d+.02)}}
function grain(f,q,d,v,to=fx,t=0,ty='bandpass'){if(v<.002||!prost(1))return;const c=now()+t,s=a.createBufferSource(),h=a.createBiquadFilter(),e=a.createGain();s.buffer=nb;h.type=ty;h.frequency.value=f;h.Q.value=q;e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(v,c+.002);e.gain.exponentialRampToValueAtTime(.0004,c+d);s.connect(h).connect(e).connect(to);zac(s,[c,Math.random()*1.5],c+d+.02)}
function glide(f,g,d,v,ty='sine',to=fx,t=0,lp=0){if(!prost(1))return;const c=now()+t,o=a.createOscillator(),e=a.createGain();o.type=ty;o.frequency.setValueAtTime(f,c);o.frequency.exponentialRampToValueAtTime(g,c+d);e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(v,c+.012);e.gain.exponentialRampToValueAtTime(.0004,c+d);o.connect(e).connect(lp?F('lowpass',lp,.7,to):to);zac(o,[c],c+d+.02)}
const wood=(f,v,t=0,pan=0,to=fx)=>modes([[f,.16,.5],[f*2.57,.09,.28],[f*4.9,.05,.14]],v,to,t,pan);
const metal=(f,v,t=0)=>modes([[f,.5,.3],[f*1.51,.42,.2],[f*2.76,.3,.16],[f*4.1,.18,.1]],v,fx,t);
// ---------- glasovi strojev: [motor Hz, ton rezila, višina filtra, zrna na sekundo, zrno Hz] ----------
const VO={g1:[49,0,240,13,430],g2:[62,0,300,21,900],za:[55,659,330,9,2100],rob:[73,880,380,7,2600],skb:[82,494,520,28,1500],srt:[58,0,260,0,0],sk:[110,0,300,0,0],fj:[66,740,360,9,1900],pol:[41,0,210,0,0],pre:[36,0,180,0,0],bru:[70,392,420,22,1200],cnc:[58,988,420,14,2600],por:[46,0,260,0,0],vez:[64,523,320,5,1700]};
function voice(k){const[m,b,lp]=VO[k],p=a.createStereoPanner(),g=G(0,p);p.connect(ma);const h=F('lowpass',lp,.8,g),o1=a.createOscillator(),o2=a.createOscillator(),hg=G(.5,h);o1.type='sawtooth';o2.type='triangle';o1.frequency.value=m;o2.frequency.value=m*2.005;o1.connect(hg);o2.connect(hg);o1.start();o2.start();let bg=null,b1,b2;if(b){bg=G(0,p);const bf=F('lowpass',b*2.6,.7,bg);b1=a.createOscillator();b2=a.createOscillator();b1.type='triangle';b2.type='sine';b1.frequency.value=b*.3;b2.frequency.value=b*.452;b1.connect(bf);b2.connect(bf);b1.start();b2.start()}return V[k]={p,g,o1,o2,m,b,bg,b1,b2,h,lp,ac:0}}
// ---------- glasba ----------
const N=n=>440*2**((n-69)/12),SKL=['jutro','gozd','vecer'];let el=null,si=0,stop=false,tm=0,muV=.5;
function naprej(d){clearTimeout(tm);tm=setTimeout(()=>{if(stop||muV<=0)return;el.src='./glasba/'+SKL[si%3]+'.mp3?v=1';si++;el.play().catch(()=>{})},d)}
function glasba(){el=new Audio();el.preload='auto';a.createMediaElementSource(el).connect(mu);el.onended=()=>naprej(9000+Math.random()*9000);el.onerror=()=>naprej(20000);el.src='./glasba/'+SKL[si++]+'.mp3?v=1';if(muV>0)el.play().catch(()=>{})}
// ---------- vsak hip ----------
let cT=0,bird=4,cv=0,tr=null,hy=null;
const sl=(p,v,t)=>{if(p._v!==undefined&&Math.abs(p._v-v)<=Math.abs(p._v)*.015+2e-4)return;p._v=v;p.setTargetAtTime(v,now(),t)};
function frame(dt,S){if(!a||!on||a.state!=='running')return;const gl=Object.keys(S.st).filter(k=>S.st[k][1]&&VO[k][3]).sort((p,q)=>S.st[q][2]-S.st[p][2]).slice(0,2);
 for(const k in VO){const q=S.st[k];if(!q&&!V[k])continue;const v0=V[k];if(!q){if(v0.off)continue;if((v0.ti=(v0.ti||0)+dt)>2){v0.p.disconnect();v0.off=1;continue}}else if(v0){v0.ti=0;if(v0.off){v0.p.connect(ma);v0.off=0}}const v=V[k]||voice(k),[run,cut,vl,pan]=q||[0,0,0,0];sl(v.g.gain,vl*(run?.16+.13*cut:0),.18);sl(v.p.pan,pan,.15);sl(v.o1.frequency,v.m*(run?1-.05*cut:.55),.25);sl(v.o2.frequency,v.m*2.005*(run?1-.05*cut:.55),.25);
  if(v.bg){const f=v.b*(cut?.86:1)*(run?1:.4);sl(v.b1.frequency,f,.09);sl(v.b2.frequency,f*1.503,.09);sl(v.bg.gain,vl*(run?.006+.030*cut:0),cut?.05:.3)}
  if(cut&&vl>.05&&gl.includes(k)){v.ac+=dt*VO[k][3]*.6;while(v.ac>1){v.ac-=1;const f=VO[k][4]*(.65+Math.random()*.8);grain(f,2.2,.03+Math.random()*.05,vl*(k==='g1'?.5:k==='g2'?.3:.12),v.p,Math.random()*.08);if(k==='g1'&&Math.random()<.3)wood(170+Math.random()*120,vl*.25,0,pan,ma)}}}
 // veriga transporterja klikne na vsak člen
 cv+=S.conv*dt;if(cv>.62){cv%=.62;if(S.near>.05)modes([[1240+Math.random()*90,.03,.3],[2710,.02,.15]],.035*S.near,ma,Math.random()*.01)}
 if(S.truck>0||tr){if(!tr){const o=a.createOscillator(),o2=a.createOscillator(),g=G(0,ma),f=F('lowpass',210,1.2,g);o.type='sawtooth';o2.type='square';o.connect(f);const h=G(.35,f);o2.connect(h);o.start();o2.start();tr={o,o2,g,f}}const r=26+S.rev*30;sl(tr.o.frequency,r,.25);sl(tr.o2.frequency,r*.5,.25);sl(tr.f.frequency,130+S.rev*210,.2);sl(tr.g.gain,S.truck*(.22+.2*S.rev),.3)}
 if(!hy){const o=a.createOscillator(),g=G(0,fx),f=F('lowpass',520,1.5,g);o.type='triangle';o.connect(f);o.start();hy={o,g}}const w=Math.min(1,S.crane);sl(hy.o.frequency,120+w*150,.12);sl(hy.g.gain,S.yard*w*.075,.08);
 if((bird-=dt)<0){bird=5+Math.random()*11;const b=2500+Math.random()*1300,n=2+Math.random()*4|0;for(let i=0;i<n;i++)glide(b*(1+Math.random()*.15),b*(.8+Math.random()*.5),.07+Math.random()*.06,.022,'sine',am,i*.13)}}
return{
 init(){if(on){a.resume?.();return}try{a=a||new(window.AudioContext||window.webkitAudioContext)({latencyHint:.06});mas=a.createDynamicsCompressor();mas.threshold.value=-16;mas.ratio.value=3.5;mas.connect(a.destination);const L=a.sampleRate*1.5|0,ir=a.createBuffer(2,L,a.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=0;i<L;i++){y+=((Math.random()*2-1)-y)*.35;d[i]=y*(1-i/L)**3.2}}rev=a.createConvolver();rev.buffer=ir;const rg=G(.32,mas);rev.connect(rg);fx=G(vol.fx,mas);ma=G(vol.ma,mas);mu=G(vol.mu,mas);am=G(vol.na,mas);for(const[b,v]of[[fx,.35],[ma,.12],[am,.7]])b.connect(G(v,rev));nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;on=true;a.resume?.();glasba()}catch(e){a=null;on=false}},
 frame,vol(b,v){vol[b]=v;if(on)set({fx,ma,mu,na:am}[b].gain,v*v*(b==='mu'?2.2:b==='na'?2:1.4),.05);if(b==='mu'){const z=muV<=0;muV=v;if(el){if(v<=0)el.pause();else if(z)el.ended||!el.src?naprej(100):el.play().catch(()=>{})}}},pause(p){if(!on)return;stop=p;if(p){clearTimeout(tm);el?.pause();a.suspend()}else{a.resume();if(el&&muV>0)el.ended?naprej(1500):el.play().catch(()=>{})}},
 thud(v=1){glide(95,42,.3,.5*v);wood(150,.5*v);wood(236,.3*v,.02);grain(300,.8,.1,.35*v)},
 clack(v=1){wood(420,.4*v);wood(610,.25*v,.05)},clank(v=1){metal(540,.3*v);wood(210,.35*v)},
 beep(t){modes([[t?1175:988,.09,.4]],.1);modes([[t?1568:1319,.14,.4]],.1,fx,.1)},
 tap(){wood(880,.1)},tick(){wood(1200,.06)},no(){glide(196,147,.16,.12,'triangle')},
 lep(n){pluckFx([69,71,74,76,78,81,83,86][(n-1)%8],.17)},
 brus(){grain(2900,.7,.15,.09)},
 kamen(v){grain(1900,1.4,.09,v?.5:.32);grain(520,.9,v?.34:.14,v?.55:.3);wood(v?120:190,v?.6:.35);if(v)for(let i=1;i<5;i++)grain(700+i*260,1.2,.1,.16,fx,i*.07)},
 steklo(){modes([[3150,.3,.3],[4720,.22,.22],[6300,.16,.14]],.5);for(let i=1;i<6;i++)modes([[2600+Math.random()*3600,.12,.3]],.28,fx,.03+i*.035)},poka(){modes([[2350+Math.random()*900,.05,.3],[4100,.03,.2]],.32);grain(3800,1.5,.03,.16)},ogenj(){grain(420,.6,.5,.22);grain(170,.7,.8,.3);grain(1500,.8,.18,.08,fx,.08)},
 kaplja(){for(let i=0;i<3;i++)glide(900+Math.random()*500,1700+Math.random()*500,.05,.12,'sine',fx,i*.07)},curek(){grain(1500,.5,.9,.16);grain(3200,.6,.7,.09,fx,.05);for(let i=0;i<5;i++)glide(700+Math.random()*700,1500,.05,.05,'sine',fx,i*.11)},crpalka(s){wood(s>0?190:160,.35);metal(s>0?410:360,.09);grain(900,.7,.22,.13,fx,.05)},pok(){glide(260,620,.045,.5,'sine');grain(1100,1,.05,.3);wood(520,.25,.03)},papir(){grain(4200,.8,.07,.10);grain(2600,.9,.05,.06,fx,.03)},krtaca(){grain(2300,.6,.1,.10);glide(1200,1900,.06,.03,'sine')},elek(){glide(70,150,1.1,.16,'sawtooth',fx,0);modes([[1568,.5,.2],[2093,.6,.2]],.12,fx,.8)},
 zavora(){grain(2600,3.2,1.5,.10);glide(1900,820,1.5,.05,'sawtooth',fx,0);grain(500,.8,1.2,.12,fx,.1)},sirena(){for(let i=0;i<4;i++){glide(660,660.1,.26,.12,'triangle',fx,i*.56);glide(880,880.1,.26,.12,'triangle',fx,i*.56+.28)}},
 coin(){pluckFx(81,.12);pluckFx(86,.12,.07)},buy(){[62,69,74,78].forEach((n,i)=>pluckFx(n,.16,i*.07));metal(300,.1,.05)},
 done(){[69,74,78,81,86].forEach((n,i)=>pluckFx(n,.17,i*.085));pluckFx(74,.12,.5);pluckFx(81,.12,.5)},
 air(){grain(3200,.6,.45,.10);grain(1500,.7,.25,.08,fx,.05)},horn(){for(const f of[233,294])glide(f,f*.995,.45,.05,'sawtooth',fx,0,900)},
 get glasov(){return vc},get stanje(){return a?.state||''},hammer(){wood(300+Math.random()*160,.35);metal(900,.06)}};
function pluckFx(n,v,t=0){modes([[N(n),.7,.5],[N(n)*2,.35,.2],[N(n)*3.01,.16,.09]],v,fx,t)}}
