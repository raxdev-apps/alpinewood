// Zvok tovarne: vsak stroj ima svoj glas, glasba raste z avtomatizacijo. Vse nastane sproti, brez posnetkov.
export function makeSound(ctx){
let a=ctx||null,mas,fx,ma,mu,am,rev,nb,V={},on=false;const vol={fx:.9,ma:.55,mu:.6,na:.6};
const now=()=>a.currentTime,set=(p,v,t=.08)=>p.setTargetAtTime(v,now(),t);
const G=(v,to)=>{const g=a.createGain();g.gain.value=v;g.connect(to);return g},F=(t,f,q,to)=>{const h=a.createBiquadFilter();h.type=t;h.frequency.value=f;h.Q.value=q;h.connect(to);return h};
// udarec: vsota lastnih tonov predmeta
function modes(list,v,to=fx,t=0,pan=0){if(!on)return;const c=now()+t,p=a.createStereoPanner();p.pan.value=pan;p.connect(to);for(const[f,d,g]of list){const o=a.createOscillator(),e=a.createGain();o.frequency.value=f;e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(g*v,c+.003);e.gain.exponentialRampToValueAtTime(.0004,c+d);o.connect(e).connect(p);o.start(c);o.stop(c+d+.02)}}
function grain(f,q,d,v,to=fx,t=0,ty='bandpass'){if(!on||v<.002)return;const c=now()+t,s=a.createBufferSource(),h=a.createBiquadFilter(),e=a.createGain();s.buffer=nb;h.type=ty;h.frequency.value=f;h.Q.value=q;e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(v,c+.002);e.gain.exponentialRampToValueAtTime(.0004,c+d);s.connect(h).connect(e).connect(to);s.start(c,Math.random()*1.5);s.stop(c+d+.02)}
function glide(f,g,d,v,ty='sine',to=fx,t=0,lp=0){if(!on)return;const c=now()+t,o=a.createOscillator(),e=a.createGain();o.type=ty;o.frequency.setValueAtTime(f,c);o.frequency.exponentialRampToValueAtTime(g,c+d);e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(v,c+.012);e.gain.exponentialRampToValueAtTime(.0004,c+d);o.connect(e).connect(lp?F('lowpass',lp,.7,to):to);o.start(c);o.stop(c+d+.02)}
const wood=(f,v,t=0,pan=0,to=fx)=>modes([[f,.16,.5],[f*2.57,.09,.28],[f*4.9,.05,.14]],v,to,t,pan);
const metal=(f,v,t=0)=>modes([[f,.5,.3],[f*1.51,.42,.2],[f*2.76,.3,.16],[f*4.1,.18,.1]],v,fx,t);
// ---------- glasovi strojev: [motor Hz, ton rezila, višina filtra, zrna na sekundo, zrno Hz] ----------
const VO={g1:[49,0,240,13,430],g2:[62,0,300,21,900],za:[55,659,330,9,2100],rob:[73,880,380,7,2600],skb:[82,494,520,28,1500],srt:[58,0,260,0,0],sk:[110,0,300,0,0],fj:[66,740,360,9,1900],pol:[41,0,210,0,0],pre:[36,0,180,0,0],bru:[70,392,420,22,1200],cnc:[58,988,420,14,2600],por:[46,0,260,0,0],vez:[64,523,320,5,1700]};
function voice(k){const[m,b,lp]=VO[k],p=a.createStereoPanner(),g=G(0,p);p.connect(ma);const h=F('lowpass',lp,.8,g),o1=a.createOscillator(),o2=a.createOscillator(),hg=G(.5,h);o1.type='sawtooth';o2.type='triangle';o1.frequency.value=m;o2.frequency.value=m*2.005;o1.connect(hg);o2.connect(hg);o1.start();o2.start();let bg=null,b1,b2;if(b){bg=G(0,p);const bf=F('lowpass',b*2.6,.7,bg);b1=a.createOscillator();b2=a.createOscillator();b1.type='triangle';b2.type='sine';b1.frequency.value=b*.3;b2.frequency.value=b*.452;b1.connect(bf);b2.connect(bf);b1.start();b2.start()}return V[k]={p,g,o1,o2,m,b,bg,b1,b2,h,lp,ac:0}}
// ---------- glasba ----------
const N=n=>440*2**((n-69)/12),CH=[[50,57,62,66,69],[47,54,59,62,69],[43,50,59,62,66],[45,52,57,64,71]],ME=[78,0,76,74,0,71,74,0,69,0,71,74,0,76,0,0,74,0,71,69,0,66,69,0,71,0,74,76,0,74,0,0];const CB=[[43,55,59,62,71],[45,57,61,64,69],[42,54,57,61,69],[47,54,59,62,66],[43,55,59,62,67],[50,57,62,66,69],[40,52,59,64,67],[45,57,61,64,69]],MB=[71,0,74,0,79,0,78,74,76,0,0,73,76,0,0,0,73,0,78,0,81,0,78,73,74,0,0,0,71,0,74,0,79,0,78,0,76,0,74,0,78,0,0,74,69,0,0,0,71,0,74,0,76,0,79,0,76,0,0,0,73,0,0,0];
// meh: mehka harmonika nosi melodijo, ko je tovarna že večja
function meh(n,v,t,d){const c=now()+t;for(const q of[-5,6]){const o=a.createOscillator(),e=a.createGain();o.type='sawtooth';o.frequency.value=N(n);o.detune.value=q;e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(v,c+.07);e.gain.setValueAtTime(v*.8,c+d*.7);e.gain.linearRampToValueAtTime(0,c+d);o.connect(e).connect(F('lowpass',1500,.6,mu));o.start(c);o.stop(c+d+.02)}}
let step=0,nt=0,lay=0;
const pluck=(n,v,t,pan=0)=>modes([[N(n),.9,.5],[N(n)*2,.45,.16],[N(n)*3.01,.2,.08],[N(n)*5.4,.05,.07]],v,mu,t,pan);
function pad(ch,t,d){const c=now()+t;for(const n of ch.slice(1,4))for(const q of[-4,5]){const o=a.createOscillator(),e=a.createGain(),f=F('lowpass',620,.5,mu);o.type='sawtooth';o.frequency.value=N(n);o.detune.value=q;e.gain.setValueAtTime(0,c);e.gain.linearRampToValueAtTime(.017,c+1.1);e.gain.setValueAtTime(.017,c+d-.6);e.gain.linearRampToValueAtTime(0,c+d+.9);o.connect(e).connect(f);o.start(c);o.stop(c+d+1)}}
function music(){const S=60/84/4;if(nt<now()-1)nt=now()+.06;while(nt<now()+.22){const t=Math.max(0,nt-now()),i=step%16,bar=step/16|0,B32=bar%32,del=B32>15&&B32<24,ch=del?CB[B32-16]:CH[bar%4],sw=i%2?S*.14:0;
 if(i===0)pad(ch,t,S*16);
 if([0,3,6,10,12].includes(i))pluck(ch[1+(i*3+bar)%4]+12,.085,t+sw,-.25);
 if(lay>0&&(i===0||i===7||i===10))modes([[N(ch[0]-0),.55,.6],[N(ch[0]+12),.3,.15]],.13,mu,t);
 if(lay>1&&(i===4||i===12))wood(520,.07,t,.2,mu);if(lay>1&&[2,7,14].includes(i))wood(780,.035,t+sw,-.35,mu);
 if(lay>2&&(i===0||i===8))glide(96,45,.2,.2,'sine',mu,t);
 if(lay>3&&i%2===0)grain(7800,1.2,.035,i%4===2?.022:.011,mu,t);
 if(i%2===0&&(del||B32>7&&B32<16||B32>27)){const m=del?MB[(B32-16)*8+i/2]:ME[(step/2|0)%32];if(m){pluck(m,.12,t,.2);if(lay>3)meh(m,.022,t,S*(i%4?3:4.5))}}
 if(lay>6&&i%4===2)pluck(ch[2+(i>>2)%3]+24,.032,t,.5);
 step++;nt+=S}}
// ---------- vsak hip ----------
let cT=0,bird=4,cv=0,tr=null,hy=null;
function frame(dt,S){if(!a||!on)return;music();lay=S.layers;
 for(const k in VO){const q=S.st[k];if(!q&&!V[k])continue;const v=V[k]||voice(k),[run,cut,vl,pan]=q||[0,0,0,0];set(v.g.gain,vl*(run?.16+.13*cut:0),.18);set(v.p.pan,pan,.15);set(v.o1.frequency,v.m*(run?1-.05*cut:.55),.25);set(v.o2.frequency,v.m*2.005*(run?1-.05*cut:.55),.25);
  if(v.bg){const f=v.b*(cut?.86+.03*Math.sin(now()*7):1)*(run?1:.4);set(v.b1.frequency,f,.09);set(v.b2.frequency,f*1.503,.09);set(v.bg.gain,vl*(run?.010+.052*cut:0),cut?.05:.3)}
  if(cut&&VO[k][3]&&vl>.03){v.ac+=dt*VO[k][3];while(v.ac>1){v.ac-=1;const f=VO[k][4]*(.65+Math.random()*.8);grain(f,2.2,.03+Math.random()*.05,vl*(k==='g1'?.5:k==='g2'?.3:.12),v.p,Math.random()*.03);if(k==='g1'&&Math.random()<.3)wood(170+Math.random()*120,vl*.25,0,pan,ma)}}}
 // veriga transporterja klikne na vsak člen
 cv+=S.conv*dt;if(cv>.62){cv%=.62;if(S.near>.05)modes([[1240+Math.random()*90,.03,.3],[2710,.02,.15]],.035*S.near,ma,Math.random()*.01)}
 if(S.truck>0||tr){if(!tr){const o=a.createOscillator(),o2=a.createOscillator(),g=G(0,ma),f=F('lowpass',210,1.2,g);o.type='sawtooth';o2.type='square';o.connect(f);const h=G(.35,f);o2.connect(h);o.start();o2.start();tr={o,o2,g,f}}const r=26+S.rev*30;set(tr.o.frequency,r,.25);set(tr.o2.frequency,r*.5,.25);set(tr.f.frequency,130+S.rev*210,.2);set(tr.g.gain,S.truck*(.22+.2*S.rev),.3)}
 if(!hy){const o=a.createOscillator(),g=G(0,fx),f=F('lowpass',520,1.5,g);o.type='triangle';o.connect(f);o.start();hy={o,g}}const w=Math.min(1,S.crane);set(hy.o.frequency,120+w*150,.12);set(hy.g.gain,S.yard*w*.075,.08);
 if((bird-=dt)<0){bird=5+Math.random()*11;const b=2500+Math.random()*1300,n=2+Math.random()*4|0;for(let i=0;i<n;i++)glide(b*(1+Math.random()*.15),b*(.8+Math.random()*.5),.07+Math.random()*.06,.022,'sine',am,i*.13)}}
return{
 init(){if(on){a.resume?.();return}try{a=a||new(window.AudioContext||window.webkitAudioContext)();mas=a.createDynamicsCompressor();mas.threshold.value=-16;mas.ratio.value=3.5;mas.connect(a.destination);const L=a.sampleRate*1.5|0,ir=a.createBuffer(2,L,a.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=0;i<L;i++){y+=((Math.random()*2-1)-y)*.35;d[i]=y*(1-i/L)**3.2}}rev=a.createConvolver();rev.buffer=ir;const rg=G(.32,mas);rev.connect(rg);fx=G(vol.fx,mas);ma=G(vol.ma,mas);mu=G(vol.mu,mas);am=G(vol.na,mas);for(const[b,v]of[[fx,.35],[ma,.12],[mu,.55],[am,.7]])b.connect(G(v,rev));nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;on=true;nt=now()+.2;a.resume?.()}catch(e){a=null;on=false}},
 frame,vol(b,v){vol[b]=v;if(on)set({fx,ma,mu,na:am}[b].gain,v*v*(b==='mu'?2.6:b==='na'?2:1.4),.05)},pause(p){if(on)p?a.suspend():a.resume()},
 thud(v=1){glide(95,42,.3,.5*v);wood(150,.5*v);wood(236,.3*v,.02);grain(300,.8,.1,.35*v)},
 clack(v=1){wood(420,.4*v);wood(610,.25*v,.05)},clank(v=1){metal(540,.3*v);wood(210,.35*v)},
 beep(t){modes([[t?1175:988,.09,.4]],.1);modes([[t?1568:1319,.14,.4]],.1,fx,.1)},
 tap(){wood(880,.1)},tick(){wood(1200,.06)},no(){glide(196,147,.16,.12,'triangle')},
 coin(){pluckFx(81,.12);pluckFx(86,.12,.07)},buy(){[62,69,74,78].forEach((n,i)=>pluckFx(n,.16,i*.07));metal(300,.1,.05)},
 done(){[69,74,78,81,86].forEach((n,i)=>pluckFx(n,.17,i*.085));pluckFx(74,.12,.5);pluckFx(81,.12,.5)},
 air(){grain(3200,.6,.45,.10);grain(1500,.7,.25,.08,fx,.05)},horn(){for(const f of[233,294])glide(f,f*.995,.45,.05,'sawtooth',fx,0,900)},
 hammer(){wood(300+Math.random()*160,.35);metal(900,.06)}};
function pluckFx(n,v,t=0){modes([[N(n),.7,.5],[N(n)*2,.35,.2],[N(n)*3.01,.16,.09]],v,fx,t)}}
