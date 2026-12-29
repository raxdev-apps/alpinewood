// Kamnolom: hrib desno od tovarne. Prve tri postaje: odprtje hriba, žična žaga, leseni portalni žerjav.
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t),rnd=(a,b)=>a+Math.random()*(b-a);
export const KX=254,KZ=12,KTLA=[[-62,21],[-62,3],[-46,-1],[-33,-7],[-26,-10.5],[24,-10.5],[33,-4],[40,-1],[48,2],[49,12],[50,21.4]].map(([x,z])=>[x+KX,z+KZ]);
export const KNOV=()=>({o:0,s:0,b:0,own:{},lv:{},hi:{},sk:null,n:0,bl:0,vd:0,te:[0,0,0,0],gl:0,kr:0,cel:0,mt:{},ul:0,li:[]});
// c in h: cena postaje in delavca v osnovnih zaslužkih; T: čas enega kosa z delavcem (sekunde igre)
export const KST={sk:{n:'Odprtje hriba',ds:'Skale z hriba razbiješ v lomljenec. V nekaterih se skriva kristal.',w:'kamnoseka',h:1,T:40},
 zi:{n:'Žična žaga',ds:'Diamantna vrv odreže iz stene velik blok. Močneje ko je napeta, hitreje reže, preveč napeta pa skoči s kolesa.',w:'žagarja',c:4,h:2,T:62,r:'sk'},
 ze:{n:'Leseni portalni žerjav',ds:'Zgrajen je iz tvojih lepljenih nosilcev. Blok dvigne iz kamnoloma in ga naloži na tovornjak, zato je vreden več.',w:'žerjavista',c:5,h:2,T:34,r:'zi',mat:['gl',10]},
 ls:{n:'Velika listna žaga',ds:'Sedem listov naenkrat razreže blok v surove plošče. Ogrodje je iz naših nosilcev.',w:'mojstra',c:8,h:3,T:70,r:'ze',mat:['gl',10],u:1.5,o:'iz bloka naredi plošče'},
 po:{n:'Polirna linija',ds:'Vrteče glave zgladijo plošče do sijaja. Kamen je potem vreden precej več.',w:'polirja',c:10,h:3.5,T:62,r:'ls',mat:['op',10],u:1.7,o:'kamen dobi sijaj'},
 mo:{n:'Mostna žaga',ds:'Most z diamantnim listom razreže plošče na mero. Iz njih nastane prva kamnita ulica.',w:'rezalca',c:12,h:4,T:58,r:'po',mat:['gl',12],u:1.9,o:'plošče razreže za tla'}};
const LIN=['ls','po','mo'],LX={ls:17.2,po:26.2,mo:35.2},LZ=3.2,VBL=[.26,.42,.56,.75],ULN=20,UX=123.6,TGZ=163.2,MAT={gl:'lepljeni nosilci',op:'opaži'},KR=['sk','zi','ze',...LIN],PRG=[0,0,3,16,48],TEC=[0,1.5,3,5],VDN=8,ZID=-9.4,VHB=5,RZ0=[-3.7,-6.3];
const LK={sk:['','Kladivo in klin','Delovna luč','Voziček za lomljenec','Zračno kladivo','Krmilni pult','Odsesavanje prahu','Hidravlično kladivo','Varnostna luč','Robotska roka','Dela sam'],
 zi:['','Lesena žaga z ročnim kolesom','Delovna luč','Voziček z vrvmi','Jeklena žaga','Krmilni pult','Odsesavanje prahu','Moderna žaga z ohišjem','Varnostna luč','Robotska roka','Dela sama'],
 ze:['','Ročni škripec','Delovna luč','Voziček z jermeni','Električni voziček in kabina','Krmilni pult','Močnejši dvig','Moderna kabina s sončnimi celicami','Varnostna luč','Robotska roka','Dela sam'],
 ls:['','Lesen okvir z listi','Delovna luč','Voziček za liste','Jeklen okvir','Krmilni pult','Odsesavanje prahu','Zaprta moderna žaga','Varnostna luč','Robotska roka','Dela sama'],
 po:['','Lesena miza z glavama','Delovna luč','Voziček z brusi','Jeklena linija','Krmilni pult','Odsesavanje prahu','Linija s tremi glavami','Varnostna luč','Robotska roka','Dela sama'],
 mo:['','Lesen most z listom','Delovna luč','Voziček za plošče','Jeklen most','Krmilni pult','Odsesavanje prahu','Moderna žaga s krmiljem','Varnostna luč','Robotska roka','Dela sama']};
export const KTX={KST,LK};
export function makeKamen(G){
const{$,snd,tt}=G,M=()=>G.M(),K=()=>M().ka,q=n=>Math.round(n*(K().b||1)/50)*50,zok=v=>{if(v<1e4)return Math.round(v/50)*50;const p=10**(Math.floor(Math.log10(v))-1);return Math.round(v/p)*p};
const own=k=>!!K().own[k],lv=k=>K().lv[k]||1,tier=l=>l<4?0:l<7?1:2,auto=k=>own(k)&&(!!K().hi[k]||lv(k)>9),hit=k=>1.13**(lv(k)-1),kak=()=>(1+.03*KR.reduce((a,k)=>a+(own(k)?lv(k)-1:0),0))*(K().ul>=ULN?1.05:1)*(1+.04*K().te.reduce((a,b)=>a+b,0))*(K().vd>=VDN?1.05:1);
const cen=(a,k)=>zok((K().b||1)*(a==='b'?KST[k].c:a==='h'?KST[k].h:.9*(KST[k].u||1)*1.42**(lv(k)-1)));
const mati=s=>s==='ze'?K().gl:K().mt[s]||0,matOK=s=>!KST[s].mat||mati(s)>=KST[s].mat[1],pre_=s=>{const k=K();return s==='sk'?true:s==='zi'?k.s>0:s==='ze'?own('zi')&&k.s>1:s==='ls'?auto('ze')&&k.s>2:auto(KST[s].r)};
const A=(x,z)=>[x+KX,z+KZ],fx=(x,z,n=14,r=2)=>{const[a,b]=A(x,z);G.puffs(a,b,n,r)},chip=(x,z,n=8,r=1,y)=>{const[a,b]=A(x,z);for(let i=0;i<n;i++)G.kamc(a+rnd(-r,r),b+rnd(-r*.5,r*.5),y)};
let fb=0,fT=0;const osn=()=>{const k=K();k.b=Math.max(k.b,fb)};let t=0,vs=-1,pre=null,cut=0,nap=0,drz=0,poc=0,emr=0,Q=[],TR=null,C={f:'cak',z:2,h:0,t:0,q:0,nih:0},LN=[],zag=0,faz={ls:0,po:0,mo:0},ct=0,ks=0,ulx=0,busy={},bt={},tresi={},raz=[],dol=[],pokT=0;
const vidno=()=>!!K().o||M().pj.i>=6,tu=()=>!!K().o&&G.kje()[0]>210;
// ---------- odprtje ----------
const LEGA=[[-17,-3.2],[-9.5,1.4],[-3,-3],[4.5,1.8],[12,-2.4],[19,.6],[-13.5,7],[9.5,8]];
function odpri(){const k=K();if(k.o)return;k.o=1;k.b=Math.max(M().rtm||0,M().rt||0,2000);k.sk=LEGA.map(([x,z],i)=>({x,z,v:i%3,hp:3}));vs=0;G.meje();G.naloz();G.save();pojdi();snd.horn();G.pop('Kamnolom je odprt','v tem hribu je pol mesta')}
const pojdi=()=>G.W()<700?G.look(KX+1,KZ-13,8.8):G.look(KX+2,KZ-1,12);
// ---------- skale ----------
function udari(i,delo){const k=K(),s=k.sk[i];if(!s||s.pad>0)return;s.hp--;tresi[i]=.28;const[a,b]=A(s.x,s.z);snd.kamen?.(s.hp<1);if(s.hp>0){chip(s.x,s.z,s.hp===1?12:7,.9,1);if(!delo)G.FL(a,2.4,b,s.hp===1?'še enkrat':'še dvakrat','#fdf0d8');return}
 k.sk.splice(i,1);tresi={};k.n++;k.cel++;fx(s.x,s.z,10,1.4);chip(s.x,s.z,22,1.3,1);raz.push({x:s.x,z:s.z,t:0});let v=q(k.s?.055:.15)*kak();
 if(s.g){k.kr++;v=q(1.2);snd.done();G.napr();if(k.kr<4||!delo)G.pop('Kristal v skali','zbiratelj plača '+G.big(v))}G.daj(v,a,b);
 if(!k.s&&!k.sk.length){stopnja(1);G.pop('Hrib je odprt','prva stena je pripravljena za žago');G.napr()}G.save()}
function stopnja(n){const k=K();k.s=n;osn();pre={a:vs<0?n:vs,b:n,t:0};snd.thud(1.6);setTimeout(()=>snd.thud(1.3),260);for(let i=0;i<6;i++)fx(rnd(-20,18),-9-rnd(0,4),9,4)}
const novaSkala=()=>{const k=K();if(k.sk.length<4){const j=k.n%9===6;k.sk.push({x:-26+rnd(-3.6,3.2),z:1+rnd(-2,3.6),v:Math.random()*3|0,hp:3,pad:1,g:j?1:0})}};
let skT=0,skU=0;
// ---------- korak ----------
function korak(dt){const k=K();if(!k.o){if(M().pj.i>=7&&M().uv&&!G.zaseden())odpri();return}
 if(vs<0){vs=k.s;for(let i=0;i<Math.min(2,k.q||0);i++)Q.push({z:RZ0[i]});for(const n of k.li||[])if(n<3&&own(LIN[n]))LN.push({x:LX[LIN[n]]-3,k:n,p:0,m:1})}if(!pre&&vs!==k.s){vs=k.s;G.sveze()}k.q=Q.length;k.li=LN.map(i=>i.k);t+=dt;if((fT+=dt)>2){fT=0;fb=fb?fb*.985+G.tov()*.015:k.b}pokT-=dt;for(const i in tresi)if((tresi[i]-=dt/2.4)<=0)delete tresi[i];for(const r of raz)r.t+=dt;raz=raz.filter(r=>r.t<14);if(pre&&(pre.t+=dt/2.4)>1.5){vs=pre.b;pre=null;G.sveze()}
 for(const s of k.sk)if(s.pad>0&&(s.pad-=dt/2.2)<=0){s.pad=0;const[a,b]=A(s.x,s.z);snd.thud(.7);fx(s.x,s.z,5,.9)}
 // skale padajo same, kamnosek jih razbija
 if(k.s){const T=KST.sk.T/hit('sk');if((skT+=dt)>T*(auto('sk')?1:1.5)){skT=0;novaSkala()}busy.sk=0;if(auto('sk')&&k.sk.some(s=>!s.pad)){busy.sk=1;if((skU+=dt)>T/3.2){skU=0;udari(k.sk.findIndex(s=>!s.pad),1)}}}
 // žična žaga
 busy.zi=0;if(own('zi')){if(emr>0){if((emr-=dt/7)<=0){emr=0;Q.push({z:RZ0[Q.length]});snd.thud(1);fx(7,-6,8,1.6);k.bl++;k.cel++;G.save();if(k.s<4&&k.bl>=PRG[k.s+1]){stopnja(k.s+1);G.pop('Nova stopnja kamnoloma',['','','zdaj je prostor za leseni žerjav','hrib ima tri stopnje','hrib je odprt do vrha'][k.s]);G.napr()}}}
  else if(Q.length<2){let v=0;if(auto('zi'))v=hit('zi')/KST.zi.T;else if(poc>0)poc-=dt;else{nap=cl(nap+(drz?.30:-.42)*dt/2.4*1.35);if(nap>.96){poc=5;nap=0;snd.no();snd.clank();chip(3,-3,14,1.4,2);G.pop('Vrv je skočila s kolesa','spusti gumb, ko je kazalec v zelenem')}v=nap<.12?0:nap/28}
   if(v>0){busy.zi=1;cut+=v*dt;if(Math.random()<dt*2.6&&G.blizu()){const[a,b]=A(rob(cut)[0],ZID+.5);G.kamc(a,b,rob(cut)[1])}}if(cut>=1){cut=0;emr=1;nap=0;drz=0;snd.clank()}}}
 linija(dt);zerjav(dt)}
// proga: listna žaga, polirna linija, mostna žaga
const zadnja=()=>LIN.filter(own).pop(),izhod=()=>LX[zadnja()]+4.4,cakaN=s=>LN.find(i=>i.k===LIN.indexOf(s)&&i.na);
function linija(dt){const k=K();if(!own('ls'))return;zag=Math.max(0,zag-dt/2.4*.13);for(const s of LIN)busy[s]=0;LN.sort((a,b)=>b.x-a.x);
 LN.forEach((i,n)=>{const s=LIN[i.k],o=s&&own(s),c=o?LX[s]:izhod(),m=n?LN[n-1].x-3.5:99;i.na=0;if(i.x<c-.02){i.x=Math.min(c,Math.max(i.x,Math.min(m,i.x+dt*1.5)));return}
  if(!o){i.kon=1;return}i.na=1;const v=auto(s)?hit(s)/KST[s].T:s==='ls'?zag/42:0;if(v>0){i.p+=v*dt;busy[s]=1;faz[s]+=dt*(s==='ls'?3.2:1.7)*(auto(s)?1:.4+zag);if(Math.random()<dt*1.6&&G.blizu()){const[a,b]=A(i.x+rnd(-1.2,1.2),LZ+1);G.kamc(a,b,1.4)}}if(i.p>=1)naredi(i)});
 for(const i of LN)if(i.kon)oddaj(i);LN=LN.filter(i=>!i.kon)}
function naredi(i){i.k++;i.p=0;i.na=0;snd.clank();fx(i.x,LZ,6,1.4)}
const VP=n=>q(VBL[n])*kak();
function oddaj(i){const k=K(),[a,b]=A(i.x,LZ);if(i.k===3){ks=(ks+1)%4;if(k.ul<ULN&&(ulx=!ulx)){ulica(a,b);return}}G.prodaj(VP(i.k)*i.m,a,b,2.6);k.cel++}
function ulica(a,b){const k=K();k.ul++;G.FL(a,4,b,'za ulico','#c8efa6');G.sveze();const z=k.ul<=16?125+k.ul*2:TGZ;G.puffs(UX,z,10,2.4);if(k.ul===2)G.pop('Prva kamnita ulica','prvi metri že vodijo proti trgu');if(k.ul===16)G.pop('Ulica je tlakovana','zdaj je na vrsti še trg okoli vodnjaka');if(k.ul===ULN){const v=q(8);G.daj(v);snd.done();G.napr();G.vas();G.pop('Prva kamnita ulica je končana','10 novih prebivalcev, plačilo '+G.big(v));if(!G.zaseden())G.voznja(()=>G.look(UX,150,G.W()<700?9:17),5)}G.save()}
function rocna(){for(const s of LIN){if(!own(s)||auto(s))continue;const i=cakaN(s);if(!i)continue;if(s==='ls'){const e=$('rocn').querySelector('i')?.getBoundingClientRect(),b=$('rocn').getBoundingClientRect(),u=e?(e.left+e.width/2-b.left-22)/(b.width-44):.5;if(u<.2||u>.8){zag=Math.min(1,zag+.3);snd.clank()}else{zag=Math.max(0,zag-.12);snd.no()}return}G.igra(s==='po'?'pol':'vod',r=>{i.m=.8+.5*r/100;i.p=1;naredi(i);return VP(i.k)*i.m});return}}
const rob=c=>{const L=[[5.65,.1],[5.65,2],[8.35,2],[8.35,.1]],u=c*6.5;return u<1.9?[5.65,.1+u]:u<4.6?[5.65+u-1.9,2]:[8.35,2-(u-4.6)]};
// žerjav: tovornjak pride, žerjav naloži tri bloke, tovornjak odpelje
const TZ=12.4;
function zerjav(dt){const k=K();busy.ze=0;if(!own('ze')||k.s<2){return}
 const T=KST.ze.T/hit('ze')/(auto('ze')?1:1.7);
 if(!TR&&(own('ls')?C.f!=='cak'&&C.cl==='t':Q.length||C.f!=='cak'))TR={x:-62,z:TZ,n:0,f:'sem',v:0};
 if(TR){if(TR.f==='sem'||TR.f==='pom'){const c=3.9+3.1*TR.n,d=c-TR.x;TR.x+=Math.min(d,Math.max(.4,Math.min(13,d*1.1))*dt/1.6);if(d<.05){TR.x=c;TR.f='cak'}}
  else if(TR.f==='gre'){TR.v=Math.min(17,TR.v+4.5*dt/1.6);TR.x+=TR.v*dt/1.6;TR.z=mix(TZ,25.4,sm(cl((TR.x-20)/26)));if(TR.x>150)TR=null}}
 const zc=C.cl==='l'?LZ:TZ;
 if(C.f==='cak'){C.z=mix(C.z,-1,1-Math.exp(-dt*.3));if(Q.length&&(auto('ze')||C.go)){C.f='po';C.t=0;C.z0=C.z;C.go=0;C.cl=own('ls')&&!LN.some(i=>i.x<11.5)&&(k.vd>=VDN||++ct%3)?'l':'t'}}
 else{busy.ze=1;C.t+=dt/T;if(C.f==='po'){const u=cl(C.t/.24);C.z=mix(C.z0,Q[0].z,sm(u));C.h=cl((C.t-.2)/.12);if(C.t>.34){Q.shift();C.b=1;C.f='dvig';C.t=0;snd.clank();for(let i=0;i<Q.length;i++)Q[i].cz=RZ0[i]}}
  else if(C.f==='dvig'){C.h=1-sm(cl(C.t/.2));if(C.t>.2){C.f='nese';C.t=0;C.z0=C.z}}
  else if(C.f==='nese'){const u=cl(C.t/.34);if(C.t<.34)C.z=mix(C.z0,zc,sm(u));else{C.z=zc+2.7*Math.sin((C.t-.34)*T/3.1);const cp=C.cl==='l'?!LN.some(i=>i.x<10.6):TR&&TR.f==='cak';if(cp&&(auto('ze')||C.go||C.t>4)){const d=Math.abs(C.z-zc);if(!auto('ze')){C.pop=d<.45?2:d<1.2?1:0;if(C.go)G.FL(...[A(7,zc)[0],7,A(7,zc)[1]],C.pop===2?'Popolno!':C.pop?'Dobro':'Skoraj',C.pop===2?'#ffe08a':'#fdf0d8')}else C.pop=1;C.f='spusti';C.t=0;C.go=0;C.z0=C.z}}}
  else if(C.f==='spusti'){C.h=sm(cl(C.t/.2));C.z=mix(C.z0,zc,sm(cl(C.t/.15)));if(C.t>.22){C.b=0;C.f='gor';C.t=0;snd.thud(1.2);nalozi()}}
  else if(C.f==='gor'){C.h=1-sm(cl(C.t/.14));if(C.t>.16){C.f='cak';C.t=0}}}
 for(const b of Q)if(b.cz!==undefined)b.z=mix(b.z,b.cz,1-Math.exp(-dt*.7))}
const VB=()=>q(.26)*kak();
function nalozi(){const k=K(),p=[.85,1,1.3][C.pop];if(C.cl==='l'){LN.push({x:7,k:0,p:0,m:C.pop===2?1.15:1});return}TR.n++;TR.vr=(TR.vr||0)+VB()*p;
 if(k.vd<VDN&&k.s>1&&TR.n===2){k.vd++;TR.vr-=VB()*p;const[a,b]=A(TR.x,TR.z);G.FL(a,5,b,'za vodnjak','#c8efa6');if(k.vd===VDN){const v=q(4);G.daj(v);snd.done();G.napr();G.vas();G.pop('Vodnjak stoji na trgu','vas je dobila 8 novih prebivalcev, plačilo '+G.big(v));if(!G.zaseden())G.voznja(()=>G.look(UX,TGZ-4,G.W()<700?12:20),4)}}
 if(TR.n>2){const[a,b]=A(TR.x,TR.z);G.prodaj(TR.vr,a,b,3.4);TR.f='gre';TR.v=0;G.save()}else TR.f='pom'}
function rocno(){const b=Q.shift();if(!b)return;const[x,z]=A(7,b.z);G.prodaj(VB()*.6,x,z,3);snd.buy();fx(7,b.z,8,1.4);for(let i=0;i<Q.length;i++)Q[i].cz=Q[i].z=RZ0[i];K().rp=1;G.save()}
// ---------- kaj zdaj ----------
function naprej(){const k=K();if(!k.s)return null;const L=[];if(!own('zi'))return['b','zi'];if(!auto('zi'))return['h','zi'];if(pre_('ze')&&!own('ze')&&matOK('ze'))return['b','ze'];if(own('ze')&&!auto('ze'))return['h','ze'];if(!auto('sk'))return['h','sk'];for(const s of LIN){if(own(s)&&!auto(s))return['h',s];if(!own(s)&&pre_(s)&&matOK(s))return['b',s]}for(let i=1;i<4;i++)if(!k.te[i]&&k.s>i&&own('ze'))L.push([cten(i),['t',i]]);for(const s of KR)if(own(s)||s==='sk')if(lv(s)<10)L.push([cen('u',s),['u',s]]);L.sort((a,b)=>a[0]-b[0]);return L.length?L[0][1]:null}
const cten=i=>zok((K().b||1)*TEC[i]),cena=n=>n[0]==='t'?cten(n[1]):cen(n[0],n[1]);
function stori(a,k_){const k=K(),n=[a,a==='t'?+k_:k_],c=cena(n);if(M().money<c||a==='b'&&(own(k_)||!pre_(k_)||!matOK(k_))||a==='h'&&!own(k_)&&k_!=='sk'||a==='h'&&auto(k_)||a==='u'&&lv(k_)>9||a==='t'&&(k.te[n[1]]||k.s<=n[1])){snd.no();return false}
 G.pay(c);osn();snd.buy();if(a==='b'){k.own[k_]=1;bt[k_]=t;snd.thud(1.4);snd.clank();k_==='zi'?fx(3,1,16,3):k_==='ze'?(fx(1.5,18,12,2),fx(12.5,18,12,2)):fx(LX[k_],LZ+1,20,4);G.pop(KST[k_].n,{zi:'drži gumb Reži in pazi na napetost',ze:'naši nosilci držijo dvajset ton',ls:'poženi okvir v pravem ritmu',po:'plošče zgladi s prstom',mo:'vodi list točno po črti'}[k_]);G.sveze();G.napr()}
 else if(a==='h'){k.hi[k_]=1;k.own.sk=1;G.pop('Delo steče samo',KST[k_].n+' ima svojega delavca')}
 else if(a==='t'){k.te[n[1]]=1;bt['t'+n[1]]=t;snd.done();for(let i=0;i<5;i++)fx(rnd(-18,n[1]===1?-7:10),-9.4-3.9*n[1]+1,5,2);G.pop('Terasa je pogozdena','ves kamen je vreden 4 % več');G.sveze();G.napr()}
 else{k.own.sk=1;k.lv[k_]=lv(k_)+1;const l=lv(k_);bt['u'+k_]=t;const[x,z]=MESTO[k_];fx(x,z,tier(l)!==tier(l-1)?16:7,2);G.pop(LK[k_][l],KST[k_].n+', stopnja '+l+' od 10');if(tier(l)!==tier(l-1)){snd.thud(1.3);G.sveze()}}
 G.save();G.ui();return true}
const MESTO={sk:[-27,3],zi:[3,2],ze:[7,17],ls:[17.2,LZ+1],po:[26.2,LZ+1],mo:[35.2,LZ+1]};
// nosilci za žerjav pridejo iz lesne tovarne
let vz=0;const rabi=()=>['ze',...LIN].find(s=>!own(s)&&pre_(s)&&!matOK(s)||s==='ze'&&!own(s)&&own('zi')&&!matOK(s));
function vzemi(p,x,z){const k=K();if(!k.o)return false;const s=rabi();if(!s||p.k!==KST[s].mat[0]||(vz=!vz)===false&&M().pj.on)return false;if(s==='ze')k.gl++;else k.mt[s]=mati(s)+1;G.FL(x,2.4,z,s==='ze'?'za žerjav':'za kamnolom','#c8efa6');if(matOK(s)){G.pop('Les za kamnolom je pripravljen',pre_(s)?'zgradi: '+KST[s].n:'za žerjav manjka še druga stopnja hriba');G.napr()}return true}
function cilj(){const k=K();if(!k.s)return{t:'Odpri hrib',v:8-k.sk.length+' od 8',p:(8-k.sk.length)/8,o:'pritisni na skale in jih razbij',c:'kam'};
 if(!own('zi'))return{t:'Žična žaga',v:'nova',p:cl(M().money/cen('b','zi')),o:'odreže velike bloke iz stene',c:'kam'};
 if(!own('ze'))return k.s<2?{t:'Druga stopnja hriba',v:k.bl+' od 3',p:k.bl/3,o:'odreži bloke in jih prodaj',c:'kam'}:!matOK('ze')?{t:'Nosilci za žerjav',v:k.gl+' od '+KST.ze.mat[1],p:k.gl/KST.ze.mat[1],o:'pridejo iz lesne tovarne',c:'kam'}:{t:'Leseni portalni žerjav',v:'novo',p:cl(M().money/cen('b','ze')),o:'bloki bodo vredni več',c:'kam'};
 for(const s of LIN){if(own(s))continue;if(!pre_(s))break;const[m,n]=KST[s].mat;return matOK(s)?{t:KST[s].n,v:'novo',p:cl(M().money/cen('b',s)),o:KST[s].o,c:'kam'}:{t:KST[s].n,v:mati(s)+' od '+n,p:mati(s)/n,o:MAT[m]+' iz lesne tovarne',c:'kam'}}
 if(own('mo')&&k.ul<ULN)return{t:'Prva kamnita ulica',v:k.ul+' od '+ULN,p:k.ul/ULN,o:'vsaka druga paleta gre na ulico',c:'kam'};
 if(k.vd<VDN)return{t:'Vodnjak za vas',v:k.vd+' od '+VDN,p:k.vd/VDN,o:'del kamna s tovornjaka gre na trg',c:'kam'};
 if(k.s<4)return{t:k.s+1+'. stopnja hriba',v:k.bl+' od '+PRG[k.s+1],p:(k.bl-PRG[k.s])/(PRG[k.s+1]-PRG[k.s]),o:'vsak blok odpira hrib',c:'kam'};
 const g=k.te[1]+k.te[2]+k.te[3];if(g<3)return{t:'Zelene terase',v:g+' od 3',p:g/3,o:'pogozdi, kar si odprl',c:'kam'};
 const n=KR.reduce((a,s)=>a+lv(s),0);return n<60?{t:'Moderni kamnolom',v:n+' od 60',p:n/60,o:'vsak stroj na stopnjo 10',c:'kam'}:{t:'Kamnolom dela kot ura',v:'',p:1,o:'kamnoseški CNC in drobilnica še prideta',c:'kam'}}
// ---------- risanje ----------
const SK=/^(D_|luc|zas|tov|tof|ms)/,D_=(n,x,y,z,a)=>G.dr(SK.test(n)?n:'km_'+n,x+KX,y,z+KZ,a),Dk=(n,x,y,z,k,a=1)=>G.drK('km_'+n,x+KX,y,z+KZ,k,a),hribK=()=>G.ky(KX-30,KZ+1),Tt=k=>tier(lv(k)),pok=k=>{const u=(t-(bt[k]??-99))/2.4;return u<.5?.35*Math.sin(u/.5*Math.PI)*(1-u):0};
function ozadje(){if(!vidno())return;const k=K(),n=vs<0?k.s:vs;D_('hr'+n,0,0,0);if(!k.o)return;for(let i=0;i<Math.min(8,k.ul>>1);i++)G.dr('km_uli',UX,0,127+i*4);if(k.ul>17)G.dr(k.ul>=ULN?'km_tg2':'km_tg1',UX,0,TGZ);for(let i=1;i<4;i++)if(k.te[i])D_('te'+i,0,0,0);if(own('ls'))D_('vka',9,0,LZ);for(const s of LIN)if(own(s))D_(s+'b'+Tt(s),LX[s],0,LZ);if(own('ze'))D_('tik',7,0,0);if(own('zi'))D_('tiz',3,0,0)}
const podpis=()=>vidno()?'k'+(vs<0?K().s:vs)+K().o+K().te+(own('zi')?1:0)+(own('ze')?1:0)+LIN.map(s=>own(s)?Tt(s):'-')+(k_=>k_>17?k_:k_>>1)(K().ul):'';
function dod(D,k,x,z,P){const l=lv(k),b=busy[k],L=[];if(l>1)L.push(['luc',...P.l]);if(l>2)L.push(['D_voz',...P.c]);if(l>4)L.push(['D_pul',...P.p]);if(l>5)L.push(['D_ods',...P.o]);if(l>7)L.push(['D_sig',...P.s]);if(l>8)L.push(['D_r'+(b?Math.floor(t*4.2)%8:0),...P.r]);if(l>9)L.push(['zas',...P.w]);else if(K().hi[k]){const u=(t*6)%8;L.push(['D_d'+(b?Math.round(u<4?u:8-u):0),...P.w])}for(const[n,a,c]of L)D.push([G.ky(x+a+KX,z+c+KZ),()=>D_(n,x+a,0,z+c)])}
const PZ={sk:{l:[-5.6,3.2],c:[4.2,3.4],p:[-4.2,4.6],o:[-5.8,-2],s:[5.2,1.4],r:[4.6,-.8],w:[-1.6,3.9]},zi:{l:[-3.6,4.6],c:[-3.4,1.4],p:[2.3,4.4],o:[-3.8,-1.8],s:[2.4,-2.2],r:[2.6,.8],w:[1.9,2.6]},ze:{l:[9.6,1.6],c:[10.2,-2.4],p:[8.6,-.6],o:[-8.4,-1.6],s:[-7.6,1.6],r:[-8.6,-5.4],w:[7.8,1.4]},...Object.fromEntries(LIN.map(s=>[s,{l:[-4.9,3.1],c:[4.6,3.7],p:[-3.4,3.7],o:[4.4,-3.4],s:[-4.6,-3.2],r:[1.6,3.5],w:[-1.5,3.5]}]))};
function risi(D){const k=K();if(k.vd&&k.o)D.push([G.ky(UX,TGZ),()=>G.dr('km_vd'+(k.vd>=VDN?2:k.vd>3?1:0),UX,0,TGZ)]);if(!k.o)return;const X=G.X(),ky=(x,z)=>G.ky(x+KX,z+KZ),U=(x,z)=>G.U(x+KX,z+KZ),V=(x,y,z)=>G.V(x+KX,y,z+KZ),crta=(L,w,c,ds)=>{X.beginPath();L.forEach(([x,y,z],i)=>X[i?'lineTo':'moveTo'](U(x,z),V(x,y,z)));X.lineWidth=w;X.strokeStyle=c;X.lineJoin=X.lineCap='round';if(ds){X.setLineDash([.12,.42]);X.lineDashOffset=-t*3.4}X.stroke();X.setLineDash([])};
 if(pre){const u=cl(pre.t/1.2);D.push([hribK(),()=>{D_('hr'+pre.b,0,0,0,sm(u));for(let i=1;i<4;i++)if(k.te[i])D_('te'+i,0,0,0)}])}
 D.push([ky(-44,12),()=>D_('kko',-44,0,12)]);
 for(const r of raz)D.push([ky(r.x,r.z)-.4,()=>Dk('dro',r.x,0,r.z,1.35,cl((14-r.t)/3))]);
 k.sk.forEach((s,i)=>{const u=s.pad>0?s.pad:0,y=u?9*u*u+Math.abs(Math.sin(u*9))*u:0,tr=tresi[i]?Math.sin(tresi[i]*90)*.13:0;D.push([ky(s.x,s.z),()=>{Dk(s.g&&s.hp===1?'kri':(s.hp===1?'bs':'ba')+s.v,s.x+tr-u*2.2,y,s.z-u*5,1.5);if(s.g&&!u){X.save();X.globalCompositeOperation='lighter';for(let j=0;j<3;j++){const p=(t*.35+j/3+s.x)%1,a=j*2.1+s.x;X.globalAlpha=Math.sin(p*Math.PI)*.9;const x=U(s.x+Math.cos(a)*1.2,s.z),v=V(s.x,1.4+Math.sin(a)*.8,s.z),r=.34*Math.sin(p*Math.PI);X.fillStyle='#bfe8ff';X.beginPath();for(let q=0;q<8;q++){const R=q%2?r*.22:r,b=q*Math.PI/4;X.lineTo(x+Math.cos(b)*R,v+Math.sin(b)*R)}X.fill()}X.restore()}}])});
 if(auto('sk')||lv('sk')>1)dod(D,'sk',-27,1,PZ.sk);
 if(own('zi')){const pr=emr>0?1:cut,sz=mix(-2.6,2.6,pr),y=pok('zi')+pok('uzi')*.6,rot=t*(busy.zi?7+(auto('zi')?0:nap*7):0);
  D.push([ky(3,sz),()=>{const n='zi'+Tt('zi'),S=pr>0||busy.zi;
   // rez po steni in vrv
   if(S&&!emr){const L=[[5.65,.1]],c=rob(cut);if(cut*6.5>1.9)L.push([5.65,2]);if(cut*6.5>4.6)L.push([8.35,2]);L.push(c);crta(L.map(([x,v])=>[x,v,ZID+.32]),.15,'#1c2226');crta(L.slice(-2).map(([x,v])=>[x,v,ZID+.34]),.07,'#8ed0ee')}
   const w=poc>0?null:[5.65,ZID+.3];if(w){crta([[3.1,2.9,sz],[w[0],S?Math.max(.4,rob(cut)[1]):1.9,w[1]]],.085,'#c98d1a');crta([[3.1,2.9,sz],[w[0],S?Math.max(.4,rob(cut)[1]):1.9,w[1]]],.13,'#59636a',busy.zi?1:1);crta([[w[0],.25,w[1]],[3.1,.62,sz]],.085,'#c98d1a')}
   D_(n,3,y,sz);X.save();for(let i=0;i<3;i++){const a=rot+i*Math.PI/3*2;crta([[3.24,1.75+y+Math.cos(a)*.3,sz+Math.sin(a)*.3],[3.24,1.75+y+Math.cos(a)*.86,sz+Math.sin(a)*.86]],.09,'#2b1a0c88')}X.restore()}]);
  dod(D,'zi',3,0,PZ.zi)}
 if(emr>0){const u=1-emr,z=mix(-10.4,RZ0[Q.length],sm(u));D.push([ky(7,z),()=>{X.save();X.beginPath();for(const[i,[x,v,z_]]of[[4.5,-.1,ZID+.3],[4.5,3.4,ZID+.3],[10.6,3.4,ZID+.3],[14,3.4,2],[14,-.1,6],[2,-.1,6],[2,3.4,2]].entries())X[i?'lineTo':'moveTo'](U(x,z_),V(x,v,z_));X.clip('nonzero');D_('blo',7,0,z);X.restore()}])}
 for(const b of Q)D.push([ky(7,b.z),()=>D_('blo',7,0,b.z)]);
 if(own('ze')){const T=Tt('ze'),yp=pok('ze')+pok('uze')*.5,hh=mix(5.2,C.f==='po'||C.f==='dvig'&&C.z<0?1.95:C.cl==='l'?2.86:3.05,C.h);
  D.push([hribK()+.6,()=>D_('zb'+T,7,yp,0)]);
  D.push([ky(7,C.z)+(C.z>8?3:.3),()=>{if(C.b){X.globalAlpha=.25;X.fillStyle='#10180c';X.beginPath();X.ellipse(U(7,C.z)+.5,V(7,C.cl==='l'&&C.z>1.4?.9:TR&&Math.abs(C.z-TZ)<2?1.1:0,C.z)+.3,1.9,.95,-.3,0,7);X.fill();X.globalAlpha=1;D_('blo',7,hh-1.95,C.z)}for(const d of[-.55,.55])crta([[7+d*.35,hh+1.3,C.z],[7+d,9.95+yp,C.z]],.06,'#23292d');D_('kle',7,hh,C.z)}]);
  D.push([ky(12.5,18)+2.4,()=>{D_('zf'+T,7,yp,0);D_('zv'+T,7,8.6+1.46+yp,C.z)}]);dod(D,'ze',7,18,PZ.ze)}
 for(const i of LN){const x=i.x,a=i.k===1?x<LX.ls+4.4?'pls':'plr':['blo','','plp','plt'][i.k],u=i.na&&i.k&&i.k<3?i.p:0;D.push([ky(x,LZ),()=>{D_(a,x,i.k?.9:.92,LZ);if(u>0)D_(i.k===1?'plp':'plt',x,.9,LZ,u)}])}
 for(const s of LIN)if(own(s)){const X_=LX[s],i=cakaN(s),p=i?i.p:0,f=Math.sin(faz[s]),n=Tt(s),y=pok(s)+pok('u'+s)*.6;D.push([ky(X_,LZ)+2.6,()=>{s==='ls'?D_('lso'+n,X_+f*.34*(busy.ls?1:0),mix(3.0,.98,p),LZ):s==='po'?D_('poo'+n,X_+(i?f*1.2:-2.6),0,LZ):D_('moo'+n,X_+(i?mix(-1.5,1.5,p):-2.9),0,LZ);D_(s+'f'+n,X_,y,LZ)}]);dod(D,s,X_,LZ,PZ[s])}
 if(own('mo')&&ks)D.push([ky(43.4,LZ),()=>D_('zl'+ks,43.4,0,LZ)]);
 if(TR){const x=TR.x,z=TR.z,y=TR.f==='cak'?0:Math.sin(t*22)*.012;D.push([ky(x,z)+1,()=>{D_('tov',x,y,z);for(let i=0;i<TR.n;i++)D_('blo',x+[-3.1,0,3.1][2-i],1.1+y,z);D_('tof',x,y,z)}])}}
function oznake(tag,hot,scr,W,H){const k=K();if(!k.o)return;const b=Math.sin(performance.now()/250)*3,o=(id,x,y,z,a,c,bg='#f6aa3a',r=80)=>{const p=scr(x+KX,y,z+KZ);if(p[0]<-40||p[0]>W+40||p[1]<130||p[1]>H-90)return;if(a)tag(p[0],p[1]+b,a,c,bg);hot.push(['!k'+id,p[0],p[1]-(a?28:0),r])},s=G.cs(),bliz=s>5;
 if(!bliz){if(!k.s)o('go',0,6,0,'Kamnolom','odpri hrib');return}
 k.sk.forEach((q,i)=>{if(q.pad)return;const p=scr(q.x+KX,.9,q.z+KZ);hot.push(['!ks'+i,p[0],p[1],Math.max(30,2.2*s)])});
 if(!k.s&&k.sk.length&&(k.sk.length===8||pokT<-9)){const q=k.sk.find(q=>q.hp<3)||k.sk[Math.min(3,k.sk.length-1)];o('x',q.x,2.4,q.z,'Razbij skalo','trikrat pritisni')}
 const m=M().money;if(k.s&&!own('zi'))o('bzi',4,3.2,-1,KST.zi.n,'zgradi za '+G.big(cen('b','zi')),m>=cen('b','zi')?'#f6aa3a':'#4a4038');
 if(own('zi')&&!own('ze')&&k.s>1)o('bze',8,5,10,KST.ze.n,!matOK('ze')?'nosilci '+k.gl+' od '+KST.ze.mat[1]:'zgradi za '+G.big(cen('b','ze')),matOK('ze')&&m>=cen('b','ze')?'#f6aa3a':'#4a4038');
 {const s=LIN.find(s=>!own(s));if(s&&pre_(s))o('b'+s,LX[s],3,LZ,KST[s].n,matOK(s)?'zgradi za '+G.big(cen('b',s)):(KST[s].mat[0]==='gl'?'nosilci ':'opaži ')+mati(s)+' od '+KST[s].mat[1],matOK(s)&&m>=cen('b',s)?'#f6aa3a':'#4a4038')}
 for(const s of['po','mo'])if(own(s)&&!auto(s)&&cakaN(s))o('r',LX[s],3.4,LZ,s==='po'?'Poliraj':'Razreži','plošča čaka');
 if(!own('ze')&&Q.length)o('p',7,2.6,Q[Q.length-1].z,'Prodaj blok','+'+G.big(VB()*.6));
 if(own('ze'))for(let i=1;i<4;i++)if(!k.te[i]&&k.s>i&&m>=cten(i)){o('t'+i,i===1?-14:-6,4.6*i+1.4,-9.4-3.9*i+2,'Pogozdi teraso',G.big(cten(i)));break}
 for(const n of KR)if(own(n)||n==='sk'&&k.s){const[x,z]=MESTO[n],p=scr(x+KX,1.6,z+KZ);hot.push(['!ko'+n,p[0],p[1],Math.max(30,2.6*s)])}}
function tapni(id){const k=K();if(id==='go'){pojdi();return}if(id[0]==='s'){pokT=0;udari(+id.slice(1));return}if(id==='x'){const i=k.sk.findIndex(q=>q.hp<3);udari(i<0?Math.min(3,k.sk.length-1):i);pokT=0;return}if(id==='p'){rocno();return}if(id==='r'){rocna();return}
 if(id[0]==='b'){const n=id.slice(1);if(M().money>=cen('b',n)&&matOK(n))stori('b',n);else G.odpriP('kam');return}if(id[0]==='t'){stori('t',id[1]);return}if(id[0]==='o'){G.odpriP('kam',id.slice(1))}}
// ---------- gumbi ----------
function ui(){const k=K(),b=$('kraj');b.hidden=!k.o;if(k.o){const T=tu();G.set('kraj',T?G.i3('stroji'):'<img src="./img/ui/kam.webp" alt="">');b.setAttribute('aria-label',tt(T?'Tovarna':'Kamnolom'));const n=naprej();b.classList.toggle('nov',!T&&(!k.s||!!n&&n[0]!=='u'&&M().money>=cena(n)))}
 const T=tu()&&!G.pan(),z=T&&own('zi')&&!auto('zi'),e=T&&own('ze')&&!auto('ze');$('reze').hidden=!z;if(z){$('reze').style.setProperty('--g',nap*100+'%');$('reze').classList.toggle('ze',nap>.55&&nap<.9);G.set('reze',poc>0?'Popravljam vrv<small>trenutek</small>':Q.length>1?'Prostora ni več<small>najprej odpelji blok</small>':'Reži blok<small>drži, spusti pred rdečim</small>')}else drz=0;
 $('dvig').hidden=!e;if(e){const c=C.f==='cak'&&Q.length?1:C.f==='nese'&&C.t>.34&&(C.cl==='l'||TR&&TR.f==='cak')?2:0;$('dvig').classList.toggle('can',!!c);G.set('dvig',c===2?'Spusti<small>'+(C.cl==='l'?'ko je nad progo':'ko je nad tovornjakom')+'</small>':'Dvigni blok<small>'+(c?'žerjav čaka nate':Q.length||C.f!=='cak'?'žerjav dela':'ni bloka')+'</small>')}
 const rs=T&&LIN.find(s=>own(s)&&!auto(s)),r=$('rocn');r.hidden=!rs;if(rs){const i=cakaN(rs);r.classList.toggle('can',!!i);r.classList.toggle('rit',rs==='ls'&&!!i);r.style.setProperty('--g',zag*100+'%');G.set('rocn',{ls:'Zaženi okvir',po:'Poliraj ploščo',mo:'Razreži po črti'}[rs]+'<small>'+(i?rs==='ls'?'pritisni, ko je kazalec v zelenem':'plošča čaka nate':'kamen je na poti')+'</small><i></i>')}}
function naprejH(){const n=naprej();if(!n)return null;const[a,k]=n,c=cena(n);return{c,a,k,m:{b:'Zgradi',h:'Zaposli '+(KST[k]?.w||''),u:'Stopnja '+(lv(k)+1),t:'Pogozdi'}[a],n:a==='t'?k+'. terasa':k==='ze'?'Leseni žerjav':KST[k].n,i:a==='t'?'te':k}}
{const b=$('reze'),d=e=>{e.preventDefault();drz=1;snd.init();b.classList.add('on')},u=()=>{drz=0;b.classList.remove('on')};b.addEventListener('pointerdown',e=>{try{b.setPointerCapture(e.pointerId)}catch{}d(e)});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,u);b.addEventListener('contextmenu',e=>e.preventDefault());$('dvig').onclick=()=>{C.go=1;snd.clack()};$('rocn').onclick=rocna;$('kraj').onclick=()=>{snd.tap();tu()?G.domov():pojdi()}}
// ---------- stran v meniju ----------
let izb='';function stran(){const k=K(),ic=G.ic,bar=G.bar;if(!k.o)return['Kamnolom','',`<div class="hero st"><img src="./img/ui/kam.webp" alt=""></div><div class="note">${ic('al')}<p>Kamnolom se odpre, ko stoji Lesni velikan.</p></div>`];
 const c=cilj();let h=`<div class="hero st"><img src="./img/ui/kam.webp" alt=""></div><div class="wy"><div class="rw"><b>${c.t}</b><strong>${c.v}</strong></div>${bar(c.p)}<p>${c.o[0].toUpperCase()+c.o.slice(1)}.</p></div><div class="stt"><div><small>Blokov</small><b>${k.bl}</b></div><div><small>Kristalov</small><b>${k.kr}</b></div><div><small>${own('ls')?'Vrednost izdelka':'Vrednost bloka'}</small><b>${G.big(own('ls')?VP(LIN.filter(own).length):VB())}</b></div><div><small>Boljša kakovost</small><b>+${G.nr((kak()-1)*100)} %</b></div></div><h3>Postaje</h3>`;
 for(const s of KR){const S_=KST[s],o=own(s)||s==='sk',l=lv(s),z=!pre_(s)||!matOK(s),a=!o?z?null:['b','Zgradi']:!k.s?null:!auto(s)?['h','Zaposli '+S_.w]:l<10?['u','Nadgradi na stopnjo '+(l+1)]:null,cc=a&&cen(a[0],s);
  h+=`<div class="wy" id="ks_${s}"><div class="rw"><b>${S_.n}</b><strong>${o?auto(s)?'dela sam':'dela na roke':'ni zgrajeno'}</strong></div>${o?G.pips(l):''}<p>${S_.ds}</p>${!o&&z?`<div class="note">${ic('al')}<p>${s==='zi'?'Najprej odpri hrib.':s==='ze'&&own('zi')&&k.s<2?`Najprej odreži tri bloke: ${k.bl} od 3.`:s==='ls'&&auto('ze')&&k.s<3?`Hrib rabi tretjo stopnjo: ${k.bl} od ${PRG[3]} blokov.`:!own(S_.r)?'Najprej zgradi: '+KST[S_.r].n+'.':!pre_(s)?'Najprej zaposli '+KST[S_.r].w+'.':S_.mat[0]==='gl'?`Čaka na lepljene nosilce: ${mati(s)} od ${S_.mat[1]}.`:`Čaka na opaže: ${mati(s)} od ${S_.mat[1]}.`}</p></div>`:''}${o&&l<10&&k.s?`<div class="kv"><span>Naslednja stopnja</span><b>${LK[s][l+1]}</b></div>`:''}${a?`<button class="btn w ${M().money>=cc?'can':''}" data-ka="${a[0]}:${s}"><span>${a[1]}</span><b>${G.big(cc)}</b></button>`:''}</div>`}
 if(own('mo'))h+=`<h3>Prva kamnita ulica</h3>${bar(k.ul/ULN)}<p>${k.ul>=ULN?'Ulica in trg okoli vodnjaka sta tlakovana.':k.ul<16?`Tlakovanih je ${k.ul*2} od 32 metrov ulice.`:'Ulica je končana, zdaj raste trg.'}</p>`;h+=`<h3>Zelene terase</h3><p>Kar odpreš, znova pogozdiš. Vsaka zelena terasa dvigne vrednost kamna za 4 %.</p><div class="list">`+[1,2,3].map(i=>`<div class="kv"><span>${i}. terasa</span>${k.te[i]?`<b>${ic('ok')}</b>`:k.s>i&&own('ze')?`<button class="btn sm ${M().money>=cten(i)?'can':''}" data-ka="t:${i}"><span>Pogozdi</span><b>${G.big(cten(i))}</b></button>`:`<b>še zaprto</b>`}</div>`).join('')+`</div><button class="btn w" data-ka="go:0"><span>Poglej kamnolom</span></button>`;return['Kamnolom','',h]}
function klikP(v){const[a,k]=v.split(':');if(a==='go'){G.zapri();pojdi()}else stori(a,k)}
const luci=L=>{const k=K();if(!k.o)return;for(const[x,y,z,r]of[[-44,3,14.5,6],[-13,3.4,19,5],[16.5,3.4,19,5],[7,6,4,9]])if(x!==7||own('ze'))L(x+KX,y,z+KZ,r,'#ffc27a',.7);if(own('zi'))L(3+KX,1.6,1+KZ,6,'#ffbe70',.6);for(const s of LIN)if(own(s))L(LX[s]+KX,2.4,LZ+1+KZ,8,'#ffc27a',.7);if(k.ul>=ULN)for(const x of[-8.4,8.4])L(UX+x,3.4,TGZ,6,'#ffc27a',.7);if(TR)L(TR.x+KX+11,1,TR.z+KZ,5,'#fff0c8',.75)};
return{korak,udari,stori,naprej,naprejH,cena,cilj,risi,ozadje,podpis,oznake,tapni,ui,stran,klikP,luci,vzemi,tu,vidno,pojdi,odpri,stopnja,rocno,kak,VB,get Q(){return Q},get C(){return C},get TR(){return TR},get cut(){return cut},get nap(){return nap},set drz(v){drz=v},get emr(){return emr},get LN(){return LN},linija,rocna,ulica,cakaN,pre_,matOK,naredi,set zag(v){zag=v},nov:()=>[K().o,K().s,K().vd,K().ul>>1,...K().te,KR.map(k=>(own(k)?1:0)+(auto(k)?1:0)+Math.floor(lv(k))).join()].join('|'),
 // preizkusni igralec
 bot(){const k=K();if(!k.o)return;if(k.sk.length&&!auto('sk')){const i=k.sk.findIndex(s=>!s.pad);if(i>=0)udari(i)}if(own('zi')&&!auto('zi'))drz=nap<.72;if(!own('ze')&&Q.length)rocno();if(own('ze')&&!auto('ze')){if(C.f==='cak'&&Q.length||C.f==='nese'&&C.t>.34&&TR?.f==='cak'&&Math.abs(C.z-TZ)<.4)C.go=1}for(const s of LIN)if(own(s)&&!auto(s)){const i=cakaN(s);if(i){if(s==='ls')zag=.7;else if((i.b=(i.b||0)+1)>14)naredi(i)}}const n=naprej();if(n&&M().money>=cena(n))stori(...n)}}}
