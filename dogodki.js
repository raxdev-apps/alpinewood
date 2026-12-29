// Presenečenja: ko nekaj časa ni nič novega, se nekaj zgodi. Nič ni kazen, kar zamudiš, samo mine.
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a),sm=t=>t*t*(3-2*t),mesaj=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const PLD={balon:[-5.432,-14.123,10.856,14.706],zaboj:[-1.597,-1.886,3.399,3.421]};
// zgodbe: vsaka ima dve poti. d = minute zaslužka takoj, b = [dvig cen, sekunde], p = zgodba, ki pride pozneje, t = možnost (tveganje)
export const ZGO=[
 {id:'jan',ik:'delavec',n:'Učenec Jan',t:'Mladi Jan bi rad delal pri nas. Izkušenj nima, ima pa bistre oči.',o:[['Vzemi ga v uk','Danes še nič, pozneje se pokaže',{p:'jan2'},'Jan si že zavihuje rokave.'],['Pošlji ga po hlode','Takoj nekaj kovancev',{d:1.5},'Pridno je delal cel dan.']]},
 {id:'trg',ik:'nar',n:'Trgovka iz Innsbrucka',t:'Ponuja ti posel. Izbereš lahko denar na roko ali boljše cene.',o:[['Denar na roko','Kovanci takoj',{d:2},'Podala sta si roki.'],['Boljše cene','Izdelki 30 % dražji, 3 minute',{b:[1.3,180]},'Kupci plačajo več. Zdaj se splača hiteti.']]},
 {id:'nev',ik:'opoz',n:'Nad dolino gre nevihta',t:'Čez pet minut bo lilo. Kaj storiva?',o:[['Pokrij les','Suh les je 25 % dražji, 3 minute',{b:[1.25,180]},'Les je na suhem. Sosedje so prepozni.'],['Delaj naprej','Lahko dobiš veliko ali malo',{t:[4,.6]},['Nevihta je šla mimo. Edina žaga, ki je delala!','Malo mokro, a brez škode.']]]},
 {id:'muz',ik:'plosca',n:'Mestni muzej',t:'Radi bi imeli tvojo prvo ročno žago.',o:[['Podari jo','Danes še nič, pozneje se pokaže',{p:'muz2'},'Žaga dobi častno mesto za steklom.'],['Prodaj jo','Takoj nekaj kovancev',{d:1.5},'Muzej je plačal pošteno.']]},
 {id:'lis',ik:'hlodi',n:'Lisica v žagovini',t:'Na toplem kupu žagovine spi lisica. Delavci se ne upajo mimo.',o:[['Pusti jo spati','Danes še nič, pozneje se pokaže',{p:'lis2'},'Lisica te pogleda z enim očesom in spi naprej.'],['Nežno jo zbudi','Kup lahko prodaš takoj',{d:1.2},'Odskakljala je v gozd.']]},
 {id:'sli',ik:'plosca',n:'Slikarka Tina',t:'Tovarno bi rada naslikala v večerni svetlobi.',o:[['Naj slika','Danes še nič, pozneje se pokaže',{p:'sli2'},'Stojalo že stoji ob poti.'],['Prodaj ji okvir','Takoj nekaj kovancev',{d:1.3},'Lep okvir iz macesna.']]},
 {id:'kov',ik:'denar',n:'Star kovanec v hlodu',t:'Žaga je zadela ob kovino. V hlodu tiči kovanec iz časa cesarja.',o:[['Obdrži ga','Takoj nekaj kovancev',{d:2},'Zbiratelj ga je kupil še isti dan.'],['Daj ga občini','Danes še nič, pozneje se pokaže',{p:'kov2'},'Županja ti je stisnila roko.']]},
 {id:'sta',ik:'nal',n:'Stava s sosednjo žago',t:'Pravijo, da so hitrejši od tebe. Sprejmeš stavo?',o:[['Sprejmi stavo','Nujno naročilo za dvojno plačilo',{n:2},'Velja! Ura teče.'],['Samo se nasmehni','Takoj nekaj kovancev',{d:1},'Kupci raje pridejo k tebi.']]},
 {id:'rez',ik:'kljuc',n:'Rezilo poje drugače',t:'Žagar pravi, da rezilo zveni čudno.',o:[['Ustavi in nabrusi','Vsi stroji so servisirani',{s:1},'Poslušaj, kako zdaj poje.'],['Naj reže naprej','Lahko dobiš veliko ali malo',{t:[3.5,.5]},['Bil je samo storž. Nič hudega!','Malo je zaškripalo, a gre.']]]},
 {id:'otr',ik:'delavec',n:'Šolarji na obisku',t:'Cel razred bi rad videl, kako iz hloda nastane miza.',o:[['Pokaži jim vse','Starši kupujejo, cene 25 % višje, 3 minute',{b:[1.25,180]},'Dvajset novih mizarjev, najmanj.'],['Daj jim deščice','Danes še nič, pozneje se pokaže',{p:'otr2'},'Odnesli so jih kot zaklad.']]},
 {id:'smr',ik:'hlodi',n:'Smreka velikanka',t:'Gozdar je našel tristo let staro smreko.',o:[['Pusti jo rasti','Danes še nič, pozneje se pokaže',{p:'smr2'},'Prav je tako. Stara je več kot mi vsi.'],['Vzemi samo veje','Takoj nekaj kovancev',{d:1.6},'Iz vej so nastali lepi venci.']]},
 {id:'god',ik:'nas',n:'Vaška godba',t:'V dvorani jim pušča streha. Bi lahko vadili pri tebi?',o:[['Naj igrajo v hali','Dobra volja, cene 20 % višje, 4 minute',{b:[1.2,240]},'Še žaga teče v taktu.'],['Popravi jim streho','Takoj nekaj kovancev',{d:1.8},'Občina je popravilo plačala.']]},
 {id:'arh',ik:'gra',n:'Arhitektka Lena',t:'Riše hišo na drevesu. Rabi nekoga, ki si upa.',o:[['Jaz si upam','Danes še nič, pozneje se pokaže',{p:'arh2'},'Načrt visi na steni. Zdaj ni poti nazaj.'],['Prodaj ji les','Takoj nekaj kovancev',{d:1.6},'Les je šel z njo še isti dan.']]},
 {id:'cek',ik:'nar',n:'Izgubljen tovornjak',t:'Voznik je zašel. Naložen je s hlodi, ki jih nihče ne pogreša več.',o:[['Pokaži mu pot','Hvaležen prevoznik, cene 25 % višje, 3 minute',{b:[1.25,180]},'Voznik pove vsem, da si pošten.'],['Odkupi hlode','Lahko dobiš veliko ali malo',{t:[3.5,.8]},['Sami ravni macesni. Zadetek!','Bolj za kurjavo, a nekaj bo.']]]}];
export const ZG2={
 jan2:['delavec','Jan se je izučil','Čez noč je sam popravil najpočasnejši stroj. Zdaj dela bolje kot nov.',{u:1}],
 muz2:['plosca','Avtobus iz muzeja','Obiskovalci so videli tvojo žago in hočejo videti še tovarno.',{d:4}],
 lis2:['hlodi','Lisica se je oddolžila','V skladišču ni več niti ene miši. Vse plošče so cele.',{d:3.5}],
 sli2:['plosca','Slika je v galeriji','Vsi hočejo les iz tovarne s slike.',{b:[1.4,180]}],
 kov2:['denar','Zahvala občine','Občina je zate kupila cel tovornjak desk za klopi.',{d:4.5}],
 otr2:['delavec','Risbe šolarjev','Na steni pisarne visi dvajset risb. Starši so naročili dvajset miz.',{d:4}],
 smr2:['hlodi','Semena velikanke','Gozdarji hodijo od daleč po njena semena in dobro plačajo.',{d:4.5}],
 arh2:['gra','Hiša na drevesu stoji','Slika je v vseh časopisih. Pod njo piše tvoje ime.',{d:5}]};
const VRS=['rez','hlod','izb','zeb','nuj','sort','raz','balon','pol','vod'];
const IME={rez:'Mojstrski rez',hlod:'Zlati hlod',izb:'Odločitev',zeb:'Zbij ostrešje',nuj:'Nujno naročilo',sort:'Razvrsti les',raz:'Veter je raztresel les',balon:'Balon nad dolino',pol:'Poliraj ploščo',vod:'Vodi rezilo'},
 POV={rez:['Roka še zna? Reži natančno po črti.','Mojstrski rez čaka. Boš boljši kot zadnjič?'],hlod:['Zlati hlod! Ujemi ga, preden pride do žage.','Spet zlati hlod. Pohiti!'],izb:['Nekdo te čaka. Odloči se ti.','Imaš obisk. Kaj bova rekla?'],zeb:['Ostrešje je treba zbiti. Vzemi kladivo.','Novo ostrešje. Kladivo je že toplo.'],nuj:['Kupcu se mudi. Poprimeva?','Še eno nujno naročilo. Zmoreva?'],sort:['Les prihaja pomešan. Pokaži, kam gre kaj.','Spet zmešnjava na traku. Razvrsti les.'],raz:['Veter je raztresel les. Poberi ga.','Spet je pihalo. Poberi les.'],balon:['Poglej, balon! Nekaj nosi s sabo.','Balon se je vrnil. Pritisni nanj.'],pol:['Naročnik hoče ogledalo iz kamna. Vzemi polirko.','Še ena plošča za sijaj. Boš hitrejši?'],vod:['Kuhinjski pult ima krivino. Vodi rezilo po črti.','Nov pult, nova krivina. Mirna roka!']},
 IK={rez:'plosca',hlod:'hlodi',izb:'pom',zeb:'kljuc',nuj:'nar',sort:'lin',raz:'deske',balon:'denar',pol:'plosca',vod:'kljuc'};
export const RAZM=[[-35,29.2],[-30.5,32.6],[-26,28.8],[-21,32.2],[-16.5,29],[-12,32.8],[-7,29.6]];
export function makeDog(G){
const{$,snd,tt}=G,M=()=>G.M(),S=()=>M().dg;
let D=null,nT=0,eT=0,sig='',gas=0,pok=null,IG=null,img={};
const mi=m=>Math.max(150,Math.round((M().rt>0?M().rt:Math.max(G.rate(),0))*m/50)*50),log=[];
const daj=(v,x,z)=>{G.earn(v);if(x!==undefined)G.FL(x,3,z,'+'+G.eur(v))};
const vidi=()=>{const o=G.own;return VRS.filter(k=>k==='hlod'?G.auto('kr')&&G.auto('za'):k==='zeb'?o('zc'):k==='nuj'||k==='sort'?o('srt')&&G.make().length>2:k==='balon'?o('su'):k==='izb'?o('srt'):k==='pol'?G.kam('po'):k==='vod'?G.kam('mo'):o('rob'))};
// ---------- kdaj ----------
function izberi(){const s=S(),V=vidi();if(!V.length)return null;const n=V.find(k=>!s.v[k]);if(n)return n;if(s.p.length&&s.n>=s.p[0][1])return'izb';const L=V.filter(k=>!s.z.includes(k));return(L.length?L:V)[Math.random()*(L.length||V.length)|0]}
function zacni(k){const s=S();const t={rez:60,zeb:60,sort:60,izb:75,nuj:45,hlod:0,raz:50,balon:46,pol:60,vod:60}[k];D={k,st:'caka',t,T:t};log.push([s.n,k+(log.length)]);
 if(k==='hlod'){D.t=D.T=40;D.st='mapa';D.p=null}if(k==='raz'){D.st='mapa';D.L=RAZM.map(([x,z],i)=>({x:x+rnd(-1.5,1.5),z:z+rnd(-.5,.5),k:['h0','k0','c0'][i%3],g:0}))}if(k==='balon'){D.st='mapa';D.x=-62;D.vr=0}
 if(k==='nuj')D.o=naroc(1);
 if(k==='izb')D.z=zgodba();
 snd.beep(1);G.reci(POV[k][s.v[k]?1:0],'dog',9);G.ui()}
const naroc=x=>{const c=G.dnK(),L=Object.keys(c).filter(k=>c[k]>2&&k!=='hm');const k=L.length?L[Math.random()*L.length|0]:'dd',h=Math.max(.02,(c[k]||3)/200*G.SPD()),T=60,n=Math.max(3,Math.min(40,Math.ceil(h*T*1.35)));return{k,n,q:0,T,m:3*x,who:G.kdo()}};
function zgodba(){const s=S();const i=s.p.findIndex(q=>s.n>=q[1]);if(i>=0){const id=s.p[i][0];return{id,dr:1,z:ZG2[id],pi:id}}let L=ZGO.filter(z=>!s.s.includes(z.id));if(!L.length){s.s=[];L=ZGO}return{id:L[Math.random()*Math.min(4,L.length)|0].id}}
function konec(ok,tiho){if(!D)return;const s=S(),k=D.k;if(ok){s.n++;s.v[k]=(s.v[k]||0)+1;s.z.push(k);if(s.z.length>3)s.z.shift();s.ig=0;s.pc++;G.napr()}else if(D.st==='caka')s.ig=Math.min(5,(s.ig||0)+1);else{s.v[k]=s.v[k]||1;s.z.push(k);if(s.z.length>3)s.z.shift()}D=null;eT=0;nT=0;gas=0;G.utihni();G.ui();G.save();if(s.pc>=5&&!IG)setTimeout(()=>zaboj(),tiho?300:1500)}
// peti pečat prinese darilni zaboj
let ZB=null;function zaboj(){const s=S();if(ZB||s.pc<5)return;s.pc-=5;ZB={t:0,x:-22,z:31};G.look(-22,31,G.W()<700?15:22);snd.horn();G.pop('Darilni zaboj','pet pečatov je zbranih, odpri ga');G.save()}
function odpri(){const x=ZB.x,z=ZB.z;ZB=null;snd.hammer();setTimeout(()=>snd.done(),200);G.puffs(x,z,16,2);for(let i=0;i<50;i++)G.chip(x+rnd(-1.5,1.5),z+rnd(-1,1),1);const n=S().zb=(S().zb||0)+1;let t;if(n%2===0&&G.gor())t='najpočasnejši stroj dobi brezplačno nadgradnjo';else{const v=mi(9);daj(v,x,z);t='v njem je '+G.big(v)}G.pop('Zaboj je odprt',t);nT=0;G.save()}
// ---------- vsako sekundo ----------
function korak(dt){const m=M(),s=S();if(s.bo&&(s.bo[1]-=dt)<=0){s.bo=null;G.pop('Višje cene so mimo','izdelki imajo spet običajno ceno')}
 gas=Math.max(0,gas-dt*.42);if(ZB)ZB.t+=dt;
 const q=Object.keys(m.own).length+'|'+m.pj.i+'.'+m.pj.f+'|'+Object.keys(m.made).length+(G.nov?G.nov():'');if(q!==sig){sig=q;nT=0}
 if(!m.uv&&m.cnt>40)m.uv=1;
 if(IG||G.zaseden())return;nT+=dt;eT+=dt;
 if(!D){if(s.off||!m.uv||!vidi().length||ZB)return;const f=1+.5*(s.ig||0);if(!G.obv()&&(nT>75*f&&eT>75*f||eT>200*f)){const k=izberi();if(k)zacni(k)}return}
 if(D.k==='hlod'&&D.st==='mapa'){if(!D.p){D.p=G.zlatHlod();if(!D.p){if((D.t-=dt)<8)konec(0);return}D.t=D.T=30}if(!G.zivi(D.p)||(D.t-=dt)<=0){if(D.p)D.p.zl=0;konec(0)}return}
 if(D.k==='balon'){D.x+=dt*4.4;D.t-=dt;if(D.x>140)konec(0);return}
 if(D.k==='nuj'&&D.st==='tece'){D.t-=dt;if(D.o.q>=D.o.n){const v=mi(D.o.m);daj(v);snd.done();G.pop('Naročilo je oddano',D.o.who+' plača '+G.big(v));konec(1);return}if(D.t<=0){const v=mi(D.o.m*D.o.q/D.o.n*.5);daj(v);snd.buy();G.pop('Čas je potekel','za oddane kose dobiš '+G.big(v));konec(1)}return}
 if((D.t-=dt)<=0)konec(0)}
const prodan=k=>{if(D&&D.k==='nuj'&&D.st==='tece'&&D.o.k===k&&D.o.q<D.o.n){D.o.q++;snd.tick()}};
// ---------- gumb in zemljevid ----------
const kje=()=>D.k==='hlod'?D.p&&[D.p.x+3,D.p.z,G.W()<700?13:22]:D.k==='raz'?[-21,30.5,G.W()<700?G.W()/30:28]:[cl(D.x,-40,120),24,G.W()<700?10:13];
function klik(){if(ZB){G.look(ZB.x,ZB.z);return}if(!D)return;S().ig=0;snd.tap();if(D.st==='mapa'){const p=kje();if(p)G.look(...p);return}if(D.k==='nuj'&&D.st==='tece')return;okno(D.k)}
function tapni(id){if(id==='zb'){if(ZB)odpri();return}if(!D)return;S().ig=0;
 if(id==='h'&&D.p){const p=D.p,v=mi(3.5);p.zl=0;D.p=null;snd.done();for(let i=0;i<40;i++)G.chip(p.x+rnd(-2,2),p.z+rnd(-.6,.6),1);daj(v,p.x,p.z);G.pop('Ujel si zlati hlod','vreden je '+G.big(v));konec(1);return}
 if(id==='b'){const v=mi(3);snd.done();G.puffs(D.x,30,14,2);for(let i=0;i<30;i++)G.chip(D.x+rnd(-2,2),30+rnd(-1,1),1);daj(v,D.x,30);G.pop('Pozdrav iz balona','turisti so kupili spominke za '+G.big(v));konec(1);return}
 if(id[0]==='r'){const q=D.L[+id.slice(1)];if(!q||q.g)return;q.g=1;const n=D.L.filter(e=>e.g).length;snd.clack(1);snd.lep(n);for(let i=0;i<8;i++)G.chip(q.x+rnd(-1,1),q.z,1);daj(mi(.25),q.x,q.z);if(n===D.L.length){const v=mi(1.2);daj(v);snd.done();G.pop('Dvorišče je čisto','za konec dobiš še '+G.big(v));konec(1)}}}
function risi(X,D_,ky){const sl=(n,x,y,z,k=1)=>{const i=img[n];if(!i)return;const q=PLD[n];X.drawImage(i,q[0]*k+G.U(x,z),q[1]*k+G.V(x,y,z),q[2]*k,q[3]*k)};
 if(D&&D.k==='raz')for(const q of D.L)if(!q.g)D_.push([ky(q.x,q.z)+1,()=>{G.senca(q.x,q.z);const u=(performance.now()/1100+q.x*.13)%1;X.globalAlpha=(1-u)*.9;X.strokeStyle='#ffd467';X.lineWidth=.16;X.beginPath();X.ellipse(G.U(q.x,q.z),G.V(q.x,.1,q.z),1.6+u*2,(1.6+u*2)*.52,0,0,7);X.stroke();X.globalAlpha=1;G.dr(q.k,q.x,.25+.10*Math.abs(Math.sin(performance.now()/300+q.x)),q.z)}]);
 if(ZB)D_.push([ky(ZB.x,ZB.z)+1,()=>{const y=9*(1-sm(cl(ZB.t/.9)));sl('zaboj',ZB.x,y,ZB.z,1.7)}]);
 if(D&&D.k==='balon'){const x=D.x,y=11+1.2*Math.sin(x/9);D_.push([ky(x+5,34)-30,()=>{X.globalAlpha=.24;X.fillStyle='#10180c';X.beginPath();X.ellipse(G.U(x+5,34),G.V(x+5,0,34),5.2,2.8,0,0,7);X.fill();X.globalAlpha=1}]);D_.push([1e4,()=>sl('balon',x,y,30)])}}
function oznake(tag,hot,scr,W,H){const b=Math.sin(performance.now()/210)*3,o=(id,x,y,z,a,c,r=90)=>{const p=scr(x,y,z);if(p[0]<-40||p[0]>W+40||p[1]<120||p[1]>H-60)return;if(a)tag(p[0],p[1]+b,a,c,'#f6aa3a');hot.push(['!d'+id,p[0],p[1]-(a?28:0),r]);if(a)hot.push(['!d'+id,p[0],p[1]+30,r*.7])};
 if(ZB&&ZB.t>.9)o('zb',ZB.x,3.6,ZB.z,'Odpri zaboj','pet pečatov');
 if(!D||D.st!=='mapa')return;if(D.k==='hlod'&&D.p)o('h',D.p.x,1.9,D.p.z,'Zlati hlod','pritisni nanj',110);
 if(D.k==='balon'){const p=scr(D.x,17,30);hot.push(['!db',p[0],p[1],Math.max(46,5.6*G.cs())]);hot.push(['!db',p[0],p[1]+40,60]);hot.push(['!db',p[0],p[1]-40,60])}
 if(D.k==='raz')D.L.forEach((q,i)=>{if(!q.g)o('r'+i,q.x,1.4,q.z,G.cs()>5?'':'Les','',Math.max(30,2.6*G.cs()))})}
const cilj=()=>D&&D.k==='nuj'&&D.st==='tece'?{t:D.o.n+'× '+G.KOS[D.o.k][3],v:D.o.q+' od '+D.o.n,p:D.o.q/D.o.n,o:'še '+Math.max(0,Math.ceil(D.t))+' s',c:'dog'}:null;
function ui(){const e=$('dog'),z=!!ZB,o=z||!!D&&!(D.k==='nuj'&&D.st==='tece');e.hidden=!o;if(o){G.set('dog',z||D.k==='balon'?`<img src="./img/dog/${z?'zaboj':'balon'}.webp" alt="">`:G.i3(IK[D.k]));e.style.setProperty('--p',(z?100:cl(D.t/D.T)*100)+'%');e.setAttribute('aria-label',tt(z?'Darilni zaboj':IME[D.k]))}$('pri').hidden=!(D&&D.k==='nuj'&&D.st==='tece');$('pri').style.setProperty('--g',cl(gas)*100+'%')}
// ---------- okno ----------
const ZV=n=>`<div class="zvz">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}" style="--i:${i}"></i>`).join('')}</div>`,pec=()=>{const p=Math.min(5,S().pc+1);return`<div class="pec"><span>${[1,2,3,4,5].map(i=>`<i class="${i<=p?'on':''} ${i===p?'nov':''}"></i>`).join('')}</span><small>${p<5?`Do darilnega zaboja: ${5-p}`:'Darilni zaboj je tvoj'}</small></div>`},gum=(d,t,b='',c='can')=>`<button class="btn w ${c}" data-d="${d}"><span>${t}</span>${b?`<b>${b}</b>`:''}</button>`;
const POL_='Drgni ploščo s prstom, dokler se vsa ne sveti.',VOD_='Rezilo gre samo naprej. S prstom ga vodi gor in dol po rdeči črti.';
// ročno delo na kamnoseški progi: ista igra, izid pa dobi kamnolom
function igra(k,cb){if(IG)return;G.zapri();IG={k,f:'uvod',cb};$('igr').hidden=false;$('igt').textContent=tt(IME[k]);$('igc').hidden=true;const r=S().r[k];if(S().v['k_'+k]){nar(k);start(k);return}S().v['k_'+k]=1;kaz(`<p>${k==='pol'?POL_:VOD_}</p>${r?`<div class="kv"><span>Tvoj rekord</span><b>${r} %</b></div>`:''}${gum('igraj','Začni')}`);nar(k)}
const kaz=h=>{$('igh').innerHTML=G.HC(h)};
function okno(k){G.zapri();IG={k,f:'uvod'};D.st='okno';$('igr').hidden=false;$('igt').textContent=tt(D.z?.dr?D.z.z[1]:k==='izb'?ZGO.find(z=>z.id===D.z.id).n:IME[k]);const c=$('igc');c.hidden=true;const r=S().r[k];
 if(k==='izb'){if(D.z.dr){const z=D.z.z;kaz(`<div class="zgi">${G.i3(z[0])}</div><p>${z[2]}</p>${gum('z2','Lepo',z[3].d?'+'+G.big(mi(z[3].d)):'')}`)}else{const z=ZGO.find(z=>z.id===D.z.id);kaz(`<div class="zgi">${G.i3(z.ik)}</div><p>${z.t}</p>${z.o.map((o,i)=>`<button class="btn w can izb" data-d="o${i}"><span>${o[0]}<small>${o[1]}</small></span>${o[2].d?`<b>+${G.big(mi(o[2].d))}</b>`:''}</button>`).join('')}`)}return}
 if(k==='nuj'){const o=D.o;kaz(`<div class="zgi"><img src="${G.kth(o.k)}" alt=""></div><p><b>${o.who}</b></p><p>${o.n}× ${G.KOS[o.k][3]} v eni minuti. Pritiskaj gumb Priganjaj, da stroji tečejo hitreje.</p>${gum('nuj','Sprejmi','+'+G.big(mi(o.m)))}${gum('ne','Ne danes','','')}`);return}
 kaz(`<p>${{rez:'List potuje sam. Pritisni, ko je točno nad rdečo črto.',zeb:'Pritisni na žebelj, ko se obroč skrči nanj.',sort:'Pošlji vsak kos na pravo stran. Pritisni levo ali desno.',pol:POL_,vod:VOD_}[k]}</p>${r?`<div class="kv"><span>Tvoj rekord</span><b>${r} %</b></div>`:''}${gum('igraj','Začni','do '+G.big(mi(4)))}`);nar(k)}
function zap(){if(!IG)return;const o=IG;IG=null;cancelAnimationFrame(o.r||0);$('igr').hidden=true;if(o.cb)return;if(D){if(o.ok)konec(1);else if(o.f==='uvod'){D.st='caka';D.t=Math.min(D.t,20)}else konec(0)}}
function ucinek(u){const s=S();let t='',v=0;if(u.d){v=mi(u.d);daj(v);t='+'+G.big(v)}if(u.b){s.bo=[...u.b];t='Cene +'+Math.round((u.b[0]-1)*100)+' %, '+Math.round(u.b[1]/60)+' min'}if(u.p)s.p.push([u.p,s.n+4]);if(u.s){G.servis();t='Vsi stroji so servisirani'}if(u.u&&!G.gor()){v=mi(5);daj(v);t='+'+G.big(v)}if(u.t){const ok=Math.random()<.55;v=mi(u.t[ok?0:1]);daj(v);return['+'+G.big(v),ok]}return[t]}
$('igh').onclick=e=>{const b=e.target.closest('[data-d]');if(!b||!IG||!D&&!IG.cb)return;const d=b.dataset.d,s=S();snd.tap();
 if(d==='konec'){zap();return}if(d==='ne'){IG.f='x';D.st='okno';zap();return}
 if(d==='z2'){ucinek(D.z.z[3]);s.p=s.p.filter(q=>q[0]!==D.z.pi);snd.done();IG.ok=1;zap();return}
 if(d[0]==='o'){const z=ZGO.find(q=>q.id===D.z.id),o=z.o[+d[1]],[t,ok]=ucinek(o[2]);s.s.push(z.id);if(o[2].n){D={k:'nuj',st:'tece',o:naroc(o[2].n)};D.t=D.T=D.o.T;const g=IG;IG=null;$('igr').hidden=true;G.pop('Stava velja',D.o.n+'× '+G.KOS[D.o.k][3]);ui();G.save();return}
  IG.ok=1;IG.f='k';ok===0||ok===false?snd.buy():snd.done();kaz(`<div class="zgi">${G.i3(z.ik)}</div><p>${Array.isArray(o[3])?o[3][ok?0:1]:o[3]}</p>${t?`<div class="igv ${t[0]==='+'?'':'t'}">${t}</div>`:''}${pec()}${gum('konec','Naprej')}`);return}
 if(d==='nuj'){D.st='tece';D.t=D.T=D.o.T;IG=null;$('igr').hidden=true;snd.horn();ui();return}
 if(d==='igraj')start(IG.k)};
// ---------- ročne igre ----------
const tx={};const slika=(n,u)=>{const i=new Image;i.src=u;tx[n]=i;return i};
let x=null,w=0,h=0,dp=1;function nar(k){for(const n of['smreka','macesen','med','hrast'])tx[n]||slika(n,'./img/ui/'+n+'.webp')}
const PATS={};const les=(n,s=.5)=>{const k=n+s;if(!tx[n]?.naturalWidth)return'#c99a62';if(!PATS[k]){const p=x.createPattern(tx[n],'repeat');p.setTransform(new DOMMatrix().scale(s));PATS[k]=p}return PATS[k]};
function start(k){const c=$('igc'),s=S(),g=IG,lv=Math.min(6,s.v[k]||0);g.f='igra';kaz('');c.hidden=false;const r=c.getBoundingClientRect();dp=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;c.width=w*dp;c.height=h*dp;x=c.getContext('2d');for(const q in PATS)delete PATS[q];g.t=0;g.p=[];g.lv=lv;g.to=[];
 if(k==='rez'){g.n=3+Math.min(2,lv>>1);g.i=0;g.q=[];nrez(g)}
 if(k==='zeb'){g.n=8+Math.min(6,lv);g.i=0;g.q=[];g.z=ost();g.dl=Math.max(.85,1.55-.1*lv);nzeb(g)}
 if(k==='pol'){g.n=1;g.q=[];g.T=Math.max(9,15-lv);npol(g)}
 if(k==='vod'){g.n=1;g.q=[];nvod(g)}
 if(k==='sort'){g.n=12+lv*2;g.i=0;g.q=[];const mk=G.make(),L=mesaj([['c0'],['tr','gl'],['dr','fa'],['om'],['pe'],['w1'],['ok','ow'],['so'],['pg'],['iz'],['op'],['sb']].map(q=>q.find(i=>mk.includes(i)||i==='c0')).filter(Boolean)),tn=q=>'tr gl dr fa'.split(' ').includes(q);g.a=L[0];g.b=L.find(q=>q!==g.a&&!(tn(q)&&tn(g.a)))||'dr';for(const q of[g.a,g.b])tx['k_'+q]||slika('k_'+q,G.kth(q));g.v=.34+.03*lv;nsor(g)}
 let l=performance.now();const z=t=>{if(IG!==g||g.f!=='igra')return;const dt=Math.min(.05,(t-l)/1000);l=t;g.t+=dt;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,w,h);ozad();({rez:rez,zeb:zeb,sort:sor,pol:pol,vod:vod})[k](g,dt);dr_(g,dt);if(g.f==='igra')g.r=requestAnimationFrame(z)};g.r=requestAnimationFrame(z)}
const tock=(g,v,X_,Y)=>{g.q.push(v);g.to.push({x:X_,y:Y,t:0,s:tt(v>94?'Popolno!':v>69?'Dobro':v>29?'Skoraj':'Mimo'),c:v>94?'#ffe08a':v>69?'#c8efa6':v>29?'#fdf0d8':'#ffb8a8'})},prah=(g,X_,Y,n,c='#e9c48c')=>{for(let i=0;i<n;i++)g.p.push({x:X_,y:Y,vx:rnd(-90,90),vy:rnd(-170,20),t:0,l:rnd(.3,.8),s:rnd(2,5),c})};
function dr_(g,dt){for(const p of g.p){p.t+=dt;p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x.globalAlpha=cl((1-p.t/p.l)*2);x.fillStyle=p.c;x.fillRect(p.x,p.y,p.s,p.s*.6)}g.p=g.p.filter(p=>p.t<p.l);x.textAlign='center';x.textBaseline='middle';for(const f of g.to){f.t+=dt;x.globalAlpha=cl((1-f.t)*2.4);x.font='800 27px '+G.FN;x.lineWidth=5;x.lineJoin='round';x.strokeStyle='#1a0d05d0';x.strokeText(f.s,f.x,f.y-f.t*34);x.fillStyle=f.c;x.fillText(f.s,f.x,f.y-f.t*34)}g.to=g.to.filter(f=>f.t<1);x.globalAlpha=1;for(let i=0;i<g.n;i++){x.fillStyle=i<g.q.length?g.q[i]>69?'#e0a020':g.q[i]>29?'#a9835a':'#b0301a':'#0004';x.beginPath();x.arc(w/2+(i-(g.n-1)/2)*Math.min(22,(w-40)/g.n),14,5,0,7);x.fill()}}
function ozad(){x.fillStyle=les('hrast',.8);x.fillRect(0,0,w,h);x.fillStyle='#1a0d05a0';x.fillRect(0,0,w,h);x.strokeStyle='#0d060288';x.lineWidth=2;const n=6;for(let i=1;i<n;i++){x.beginPath();x.moveTo(0,h*i/n);x.lineTo(w,h*i/n);x.stroke()}const q=x.createRadialGradient(w/2,h*.2,10,w/2,h*.3,w*.8);q.addColorStop(0,'#ffcf8a55');q.addColorStop(1,'#ffcf8a00');x.fillStyle=q;x.fillRect(0,0,w,h)}
function rob(a,b,c,d,r=6){x.beginPath();x.roundRect(a,b,c,d,r)}
function deska(a,b,c,d,n='smreka',s=.55){x.save();x.shadowColor='#0007';x.shadowBlur=10;x.shadowOffsetY=5;x.fillStyle='#8a5a34';rob(a,b,c,d,5);x.fill();x.restore();x.save();rob(a,b,c,d,5);x.clip();x.translate(a,b);x.fillStyle=les(n,s);x.fillRect(0,0,c,d);x.translate(-a,-b);x.fillStyle='#fff3';x.fillRect(a,b,c,3);x.fillStyle='#2b150355';x.fillRect(a,b+d-7,c,7);x.restore()}
// rez: list potuje nad desko, pritisk ga spusti
function nrez(g){g.c=rnd(.22,.78);g.s=(Math.random()<.5?-1:1)*(.42+.10*g.i+.05*g.lv);g.b=g.s>0?.04:.96;g.st=0;g.e=0;g.dz=0}
function rez(g,dt){const L=w*.06,B=w*.88,y=h*.60,H_=h*.17;if(!g.st){g.b+=g.s*dt;if(g.b<.03&&g.s<0||g.b>.97&&g.s>0)g.s*=-1}else{g.e+=dt;if(g.e>.18&&!g.zr){g.zr=1;snd.hammer()}if(g.e<.42&&Math.random()<.9)prah(g,L+B*g.b,y+H_*.3,3);if(g.e>1.05){g.zr=0;if(++g.i>=g.n){rezult(g);return}nrez(g)}}
 x.fillStyle='#0003';x.beginPath();x.ellipse(w/2,h*.955,w*.42,h*.03,0,0,7);x.fill();for(const f of[.2,.8]){deska(L+B*f-9,y+H_,18,h*.18,'macesen');deska(L+B*f-34,y+H_-2,68,15,'macesen')}
 const xc=L+B*g.b,xm=L+B*g.c;if(g.st&&g.e>.34){const k=cl((g.e-.34)/.6),d=k*k*h*.25;deska(L,y,xc-L-1.5,H_);x.save();x.translate(xc+(L+B-xc)/2,y+H_/2+d);x.rotate(k*.22);x.globalAlpha=1-k*.6;deska(-(L+B-xc)/2+1.5,-H_/2,L+B-xc-1.5,H_);x.restore()}else deska(L,y,B,H_);
 if(!(g.st&&g.e>.5)){x.strokeStyle='#c92a1a';x.lineWidth=3;x.setLineDash([9,5]);x.beginPath();x.moveTo(xm,y-14);x.lineTo(xm,y+H_+4);x.stroke();x.setLineDash([]);x.fillStyle='#c92a1a';x.beginPath();x.moveTo(xm-9,y-26);x.lineTo(xm+9,y-26);x.lineTo(xm,y-12);x.fill()}
 const R=h*.155,sp=g.st?sm(cl(g.e/.2))-sm(cl((g.e-.5)/.35)):0,yy=h*.27+sp*(y+H_*.62-R-h*.27+R*.3);x.strokeStyle='#ffde8a88';x.lineWidth=1.5;if(!g.st){x.beginPath();x.moveTo(xc,yy+R);x.lineTo(xc,y);x.stroke()}
 x.save();x.translate(xc,yy);x.fillStyle='#3a3f42';x.fillRect(-5,-yy,10,yy-R*.2);x.scale(.34,1);x.rotate(g.t*(g.st?26:15));const m=x.createLinearGradient(-R,-R,R,R);m.addColorStop(0,'#f4f7f8');m.addColorStop(.45,'#a9b2b7');m.addColorStop(.55,'#dfe6e9');m.addColorStop(1,'#7f898e');x.fillStyle=m;x.beginPath();for(let i=0;i<28;i++){const a=i/28*Math.PI*2,b=(i+.75)/28*Math.PI*2;x.lineTo(Math.cos(a)*R,Math.sin(a)*R);x.lineTo(Math.cos(b)*R*.9,Math.sin(b)*R*.9)}x.fill();x.fillStyle='#b9862e';x.beginPath();x.arc(0,0,R*.3,0,7);x.fill();x.restore()}
// ostrešje: žeblji na stikih
const ost=()=>{const J=[[.08,.80],[.92,.80],[.5,.20],[.5,.80],[.29,.50],[.71,.50]],T=[[0,1],[0,2],[2,1],[2,3],[4,3],[5,3]];return{J,T}};
function nzeb(g){const L=[];for(let i=0;i<8;i++){const[a,b]=g.z.T[Math.random()*6|0],f=Math.random()<.5?rnd(.06,.16):rnd(.84,.94);L.push([g.z.J[a][0]+(g.z.J[b][0]-g.z.J[a][0])*f,g.z.J[a][1]+(g.z.J[b][1]-g.z.J[a][1])*f])}g.a=g.a||null;let b=L[0];if(g.a)b=L.sort((p,q)=>Math.hypot(q[0]-g.a[0],q[1]-g.a[1])-Math.hypot(p[0]-g.a[0],p[1]-g.a[1]))[Math.random()*3|0];g.a=b;g.e=0;g.hit=0}
function zeb(g,dt){const P_=([a,b])=>[a*w,h*.07+b*h*.88],kl=(a,b,n,q)=>{const[p,r]=[P_(a),P_(b)],d=Math.hypot(r[0]-p[0],r[1]-p[1]),W_=h*.085;x.save();x.translate(...p);x.rotate(Math.atan2(r[1]-p[1],r[0]-p[0]));deska(-W_*.4,-W_/2,d+W_*.8,W_,n,.5);x.restore()};const{J,T}=g.z;kl(J[4],J[3],'macesen');kl(J[5],J[3],'macesen');kl(J[2],J[3],'macesen');kl(J[0],J[1],'smreka');kl(J[0],J[2],'smreka');kl(J[2],J[1],'smreka');
 for(const q of g.zb||[]){x.fillStyle=q[2]>29?'#cfd6d9':'#8d5b4b';x.strokeStyle='#2b1503aa';x.lineWidth=2;x.beginPath();x.arc(q[0],q[1],6,0,7);x.fill();x.stroke()}
 const[a,b]=P_(g.a),R=26;g.e+=dt;const f=g.e/g.dl;if(!g.hit){x.strokeStyle='#2b1503aa';x.fillStyle='#eef3f5';x.lineWidth=2.5;x.beginPath();x.arc(a,b,11,0,7);x.fill();x.stroke();const r=11+(1-f)*58;x.lineWidth=6;x.strokeStyle=Math.abs(1-f)<.16?'#5cc04f':'#ffc24d';x.beginPath();x.arc(a,b,Math.max(4,r),0,7);x.stroke();if(f>1.28){tock(g,0,a,b-20);snd.no();(g.zb=g.zb||[]).push([a,b,0]);g.hit=1;g.e=0}}else if(g.e>.24){if(++g.i>=g.n){rezult(g);return}nzeb(g)}}
// razvrščanje
function nsor(g){g.k2=Math.random()<.5?'a':'b';g.y=0;g.od=0;g.ox=0}
function sor(g,dt){const bw=w*.40,yb=h*.60;x.fillStyle='#3b2212';rob(w/2-w*.14,-10,w*.28,h*.74,8);x.fill();x.strokeStyle='#5b3a22';x.lineWidth=2;for(let y=(g.t*h*g.v)%24;y<h*.72;y+=24){x.beginPath();x.moveTo(w/2-w*.13,y);x.lineTo(w/2+w*.13,y);x.stroke()}
 for(const[s,k]of[[0,g.a],[1,g.b]]){const a=s?w-bw-4:4;deska(a,yb,bw,h*.36,s?'macesen':'smreka');const i=tx['k_'+k];if(i.naturalWidth)x.drawImage(i,a+bw*.08,yb+h*.03,bw*.84,bw*.525);x.font='800 18px '+G.FN;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#2b1503';x.fillText(tt(G.KOS[k][3]),a+bw/2,yb+h*.31,bw-12)}
 g.y+=dt*g.v*(1+g.i*.045);if(g.od){g.ox+=dt*4.4}const px=w/2+(g.od?g.od*g.ox*w*.34:0),py=g.y*h+(g.od?g.ox*h*.14:0),i=tx['k_'+g[g.k2]],s=w*.42;if(i.naturalWidth){x.save();x.shadowColor='#000a';x.shadowBlur=12;x.shadowOffsetY=6;x.globalAlpha=g.od?cl(1.5-g.ox):1;x.drawImage(i,px-s/2,py-s*.31,s,s*.625);x.restore()}
 if(!g.od&&g.y>.80){tock(g,0,w/2,h*.5);snd.no();g.od=.001;g.ox=1}if(g.od&&g.ox>=1){if(++g.i>=g.n){rezult(g);return}nsor(g)}}
// poliranje: prst drgne medlo plast s sijoče plošče
function kamen_(W_,H_,sij){const c=document.createElement('canvas');c.width=W_;c.height=H_;const y=c.getContext('2d'),q=y.createLinearGradient(0,0,W_,H_);sij?(q.addColorStop(0,'#8fa39b'),q.addColorStop(.5,'#6d837c'),q.addColorStop(1,'#546860')):(q.addColorStop(0,'#a9a89f'),q.addColorStop(1,'#8e8d85'));y.fillStyle=q;y.fillRect(0,0,W_,H_);
 for(let i=0;i<(sij?26:0);i++){let a=rnd(0,W_),b=rnd(0,H_),u=rnd(-1,1);y.strokeStyle=['#e9f1ea','#2f423b','#c9b98f','#f6faf5'][i%4]+(i%4===1?'70':'66');y.lineWidth=rnd(.6,3.4);y.beginPath();y.moveTo(a,b);for(let j=0;j<9;j++){a+=rnd(16,46);b+=rnd(-20,20)+u*14;y.lineTo(a,b)}y.stroke()}
 for(let i=0;i<W_*H_/(sij?260:26);i++){y.fillStyle=Math.random()<.5?'#ffffff'+(sij?'28':'30'):'#00000'+(sij?'020':'028');y.fillRect(rnd(0,W_),rnd(0,H_),rnd(1,sij?2:3),rnd(1,sij?2:3))}
 if(!sij){y.strokeStyle='#5d5c5540';y.lineWidth=2;for(let i=-H_;i<W_;i+=9){y.beginPath();y.arc(i,H_*1.6,H_*1.7,-1.6,-.6);y.stroke()}}return c}
function npol(g){const a=w*.07,b=h*.13,c=w*.86,d=h*.72;g.pl=[a,b,c,d];g.s1=kamen_(c|0,d|0,1);g.s0=kamen_(c|0,d|0,0);g.y=g.s0.getContext('2d');g.gx=16;g.gy=10;g.mr=new Uint8Array(160);g.x=g.yy=0;g.vr=0;g.nz=0}
function pol(g,dt){const[a,b,c,d]=g.pl;x.save();x.shadowColor='#000a';x.shadowBlur=18;x.shadowOffsetY=8;x.fillStyle='#444';rob(a,b,c,d,6);x.fill();x.restore();x.save();rob(a,b,c,d,6);x.clip();x.drawImage(g.s1,a,b,c,d);const u=(g.t*.22)%1.6-.3,q=x.createLinearGradient(a+c*u-70,b,a+c*u+70,b+d*.5);q.addColorStop(0,'#fff0');q.addColorStop(.5,'#ffffff8c');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(a,b,c,d);x.drawImage(g.s0,a,b,c,d);x.restore();
 const n=g.mr.reduce((s,v)=>s+v,0)/160,o=Math.max(0,1-g.t/g.T);x.fillStyle='#0006';rob(a,h*.90,c,14,7);x.fill();x.fillStyle=o>.25?'#e0a020':'#c23a22';rob(a,h*.90,Math.max(14,c*o),14,7);x.fill();x.font='800 22px '+G.FN;x.textAlign='center';x.textBaseline='middle';x.lineWidth=5;x.strokeStyle='#1a0d05c0';x.strokeText(Math.round(n*100)+' %',w/2,b-16);x.fillStyle='#fdf0d8';x.fillText(Math.round(n*100)+' %',w/2,b-16);
 if(g.dr){g.vr+=dt*22;x.save();x.translate(g.x,g.yy);x.fillStyle='#0005';x.beginPath();x.arc(4,8,34,0,7);x.fill();x.rotate(g.vr);x.fillStyle='#d9a21c';x.beginPath();x.arc(0,0,33,0,7);x.fill();x.fillStyle='#2b1a0c55';for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.fillRect(12,-3,18,6)}x.fillStyle='#2f5d43';x.beginPath();x.arc(0,0,15,0,7);x.fill();x.restore()}
 if(n>=.985||g.t>g.T){g.q=[Math.min(100,Math.round(n>=.985?100:n*88))];rezult(g)}}
function drgni(g,a,b){const[p,q,c,d]=g.pl,R=36,u=a-p,v=b-q,y=g.y;y.globalCompositeOperation='destination-out';y.lineCap='round';y.lineWidth=R*2;y.beginPath();y.moveTo((g.ux??u),(g.uy??v));y.lineTo(u+.01,v);y.stroke();const N=Math.max(1,Math.ceil(Math.hypot(u-(g.ux??u),v-(g.uy??v))/12));for(let k=0;k<=N;k++){const e=(g.ux??u)+(u-(g.ux??u))*k/N,f=(g.uy??v)+(v-(g.uy??v))*k/N;for(let i=0;i<g.gx;i++)for(let j=0;j<g.gy;j++)if(Math.hypot((i+.5)*c/g.gx-e,(j+.5)*d/g.gy-f)<R+4)g.mr[j*g.gx+i]=1}g.ux=u;g.uy=v;g.x=a;g.yy=b;if(Math.random()<.5)prah(g,a,b,1,'#dfe9e4');if(g.t-g.nz>.11){g.nz=g.t;snd.brus?.()}}
// vodenje rezila: list potuje sam, prst ga drži na črti
function nvod(g){g.a1=rnd(.09,.15);g.a2=rnd(.05,.09);g.f1=rnd(4,6);g.f2=rnd(8,11);g.o1=rnd(0,6);g.o2=rnd(0,6);g.T=Math.max(5.5,9-.45*g.lv);g.sl=[];g.ys=vC(g,0);g.cy=g.ys;g.e=0;g.m=0;g.pl=kamen_(w*.9|0,h*.7|0,1)}
const vC=(g,u)=>h*(.48+g.a1*Math.sin(g.o1+u*g.f1)+g.a2*Math.sin(g.o2+u*g.f2));
function vod(g,dt){const a=w*.05,c=w*.9,u=cl((g.t-.9)/g.T);x.save();x.shadowColor='#000a';x.shadowBlur=18;x.shadowOffsetY=8;x.fillStyle='#555';rob(a,h*.12,c,h*.74,6);x.fill();x.restore();x.save();rob(a,h*.12,c,h*.74,6);x.clip();x.drawImage(g.pl,a,h*.12,c,h*.74);x.restore();
 x.strokeStyle='#d2301c';x.lineWidth=4;x.setLineDash([12,7]);x.beginPath();for(let i=0;i<=60;i++)x.lineTo(a+c*i/60,vC(g,i/60));x.stroke();x.setLineDash([]);
 g.ys+=(g.cy-g.ys)*(1-Math.exp(-dt*11));if(g.t>.9){const d=Math.abs(g.ys-vC(g,u))/h;g.e+=(d<.018?100:d<.04?86:d<.075?58:d<.12?28:4)*dt;g.m+=dt;g.sl.push([a+c*u,g.ys]);prah(g,a+c*u,g.ys,1,'#e6ece8');if(g.t-(g.nz||0)>.13){g.nz=g.t;snd.brus?.()}}
 if(g.sl.length>1){x.lineJoin=x.lineCap='round';x.strokeStyle='#11181a';x.lineWidth=8;x.beginPath();for(const[p,q]of g.sl)x.lineTo(p,q);x.stroke();x.strokeStyle='#9fd4ea88';x.lineWidth=3;x.stroke()}
 const X_=a+c*u;x.save();x.translate(X_,g.ys);x.fillStyle='#0005';x.beginPath();x.ellipse(5,9,34,20,0,0,7);x.fill();x.fillStyle='#b32a1a';rob(-26,-19,52,38,7);x.fill();x.fillStyle='#f3f5f6';rob(-19,-12,38,24,5);x.fill();x.fillStyle='#39424a';x.fillRect(-30,-2.5,60,5);x.restore();
 if(u>=1){g.q=[Math.round(g.e/Math.max(.01,g.m))];rezult(g)}}
const PT_=(e,f)=>{const g=IG;if(!g||g.f!=='igra')return;const r=$('igc').getBoundingClientRect();f(g,e.clientX-r.left,e.clientY-r.top)};
$('igc').onpointermove=e=>PT_(e,(g,a,b)=>{if(g.k==='pol'&&g.dr)drgni(g,a,b);if(g.k==='vod')g.cy=b});$('igc').onpointerup=$('igc').onpointercancel=()=>{if(IG){IG.dr=0;IG.ux=IG.uy=undefined}};
$('igc').onpointerdown=e=>{e.preventDefault();const g=IG;if(!g||g.f!=='igra')return;const r=$('igc').getBoundingClientRect();udar(g,e.clientX-r.left,e.clientY-r.top)};
function udar(g,a,b){if(g.k==='pol'){g.dr=1;g.ux=g.uy=undefined;drgni(g,a,b)}else if(g.k==='vod')g.cy=b;
 else if(g.k==='rez'){if(g.st)return;g.st=1;g.e=0;const d=Math.abs(g.b-g.c),v=d<.012?100:d<.035?85:d<.075?60:d<.13?35:10;tock(g,v,w*.06+w*.88*g.c,h*.5);snd.clank()}
 else if(g.k==='zeb'){if(g.hit)return;const X_=g.a[0]*w,Y=h*.07+g.a[1]*h*.88,d=Math.hypot(a-X_,b-Y),f=Math.abs(1-g.e/g.dl);if(d>58)return;const v=f<.09?100:f<.17?85:f<.3?60:f<.45?35:10;tock(g,v,X_,Y-24);snd.hammer();prah(g,X_,Y,v>69?12:5);(g.zb=g.zb||[]).push([X_,Y,v]);g.hit=1;g.e=0}
 else smer(g,a>w/2?1:-1)}
const smer=(g,s)=>{if(g.od||g.y<.02)return;const ok=(s>0)===(g.k2==='b');g.od=s;g.ox=0;tock(g,ok?100:0,w/2+s*w*.3,h*.52);ok?snd.clack(1):snd.no()};
function rezult(g){g.f='k';const p=Math.round(g.q.reduce((a,b)=>a+b,0)/g.n),z=p>84?3:p>59?2:p>29?1:0,s=S(),st=s.r[g.k]||0,v=g.cb?Math.round(g.cb(p)):mi([.7,1.5,2.6,4][z]);g.ok=1;if(!g.cb)daj(v);if(p>st)s.r[g.k]=p;z>1?snd.done():snd.buy();$('igc').hidden=true;kaz(`${ZV(z)}<h3>${['Vaja dela mojstra','Kar dobro','Zelo dobro','Mojstrsko delo'][z]}</h3><div class="igv ${g.cb?'t':''}">${g.cb?'Plošča je vredna '+G.big(v):'+'+G.big(v)}</div><div class="kv"><span>${p>st&&st?'Nov rekord':'Natančnost'}</span><b>${p} %</b></div>${g.cb?'':pec()}${gum('konec','Naprej')}`)}
$('igx').onclick=()=>{snd.tap();zap()};$('dog').onclick=klik;$('pri').onpointerdown=e=>{e.preventDefault();gas=Math.min(1,gas+.22);snd.clack(.7)};
addEventListener('keydown',e=>{if(!IG)return;if(e.code==='Escape')zap();const g=IG;if(!g||g.f!=='igra')return;if(g.k==='sort'){if(e.code==='ArrowLeft')smer(g,-1);if(e.code==='ArrowRight')smer(g,1)}else if(e.code==='Space'&&!e.repeat){e.preventDefault();g.k==='rez'?udar(g,0,0):udar(g,g.a[0]*w,h*.07+g.a[1]*h*.88)}});
for(const n in PLD){const i=new Image;i.onload=()=>{img[n]=i};i.src='./img/dog/'+n+'.webp'}
return{igra,korak,prodan,risi,oznake,tapni,ui,cilj,klik,zap,udar,smer,zacni,start,okno,zaboj,odpri,log,get D(){return D},get IG(){return IG},get ZB(){return ZB},get gas(){return gas},get cas(){return[nT,eT]},dvig:()=>S().bo?S().bo[0]:1,odprto:()=>!!IG,IME,
 // preizkusni igralec: vsak dogodek sprejme in opravi
 bot(){if(ZB&&ZB.t>1)odpri();if(!D)return;if(D.st==='mapa'){if(D.T-D.t>4){if(D.k==='hlod'&&D.p)tapni('h');else if(D.k==='balon'&&D.x>0)tapni('b');else if(D.k==='raz')D.L.forEach((q,i)=>D&&tapni('r'+i))}}else if(D.k==='nuj'&&D.st==='tece')gas=Math.min(1,gas+.2);else if(D.T-D.t>4&&!IG){if(D.k==='izb'){if(D.z.dr){ucinek(D.z.z[3]);S().p=S().p.filter(q=>q[0]!==D.z.pi)}else{const z=ZGO.find(z=>z.id===D.z.id);ucinek(z.o[Math.random()*2|0][2]);S().s.push(z.id)}konec(1)}else if(D.k==='nuj'){D.st='tece';D.t=D.T=D.o.T}else{daj(mi(2.6));konec(1)}}}}}
