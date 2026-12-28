// Alpinewood brez interneta. Slike s ključem ?h= ostanejo med različicami, ostalo gre s številko različice.
const V='2.3',S='aw-slike',C='aw-'+V;
const ZN=['./','./index.html','./manifest.webmanifest','./svet.js?v='+V,'./game.js?v='+V,'./sound.js?v='+V,'./jezik.js?v='+V,'./sl/a.json?v='+V];
const SL=['./font/l.woff2','./font/le.woff2','./img/les/deske-t.webp','./img/les/deske.webp','./img/les/gumb-r.webp','./img/les/gumb-s.webp','./img/les/gumb-t.webp','./img/les/gumb.webp','./img/les/letev-t.webp','./img/les/letev.webp','./img/les/okrogel-m.webp','./img/les/okrogel-r.webp','./img/les/okrogel-t.webp','./img/les/okrogel.webp','./img/les/okvir-t.webp','./img/les/okvir.webp','./img/les/utor-t.webp','./img/les/utor.webp','./img/les/zvonec.webp','./img/logo/apple-180.png','./img/logo/ikona-mala.svg','./img/logo/kov-sp.webp','./img/logo/kov.webp','./img/logo/logo-temno.svg','./img/logo/zavihek-32.png','./img/ui/dolina-m.webp','./img/ui/dolina.webp','./img/ui/mojster.webp','./img/ui/krm.webp','./img/ui/vas.webp','./img/ui/izv.webp','./img/ui/hrast.webp','./img/ui/ik.webp','./img/ui/macesen.webp','./img/ui/med.webp','./img/ui/oreh.webp','./img/ui/rob.webp','./img/ui/smreka.webp','./img/ui/zgan.webp'],RX='/assets/rx-cloud/znaki/rx-mir.webp';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(ZN.map(u=>c.add(new Request(u,{cache:'no-cache'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('aw-')&&k!==C&&k!==S)await caches.delete(k);await self.clients.claim()})()));
const daj=async(c,u,o)=>{if(await c.match(u))return;const r=await fetch(u,o);if(r.ok&&r.status===200)await c.put(u,r)};
// ko igra miruje, se shrani vse, kar rabi za igranje brez interneta
async function vse(){const c=await caches.open(C),s=await caches.open(S);let J;try{J=await(await c.match('./sl/a.json?v='+V)||await fetch('./sl/a.json?v='+V)).json()}catch{return}
 const dr=new Set;for(const[f,h]of Object.entries(J.v)){const u=new URL('./sl/'+f+'?h='+h,self.registration.scope).href;dr.add(u);if(!/^h\d/.test(f))try{await daj(s,u)}catch{return}}
 for(const f of[...SL,RX])try{await daj(c,new URL(f,self.registration.scope).href)}catch{}
 for(const q of await s.keys())if(q.url.includes('/sl/')&&!dr.has(q.url))await s.delete(q);
 for(const f of['jutro','gozd','vecer'])try{await daj(s,new URL('./glasba/'+f+'.mp3?v=1',self.registration.scope).href)}catch{return}}
self.addEventListener('message',e=>{if(e.data==='vse')e.waitUntil(vse())});
async function del(q,r){const m=/bytes=(\d*)-(\d*)/.exec(q.headers.get('range')||'');if(!m)return r;const b=await r.blob(),n=b.size,a=m[1]?+m[1]:n-+m[2],z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${z}/${n}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}})}
const casom=(p,ms)=>new Promise((o,n)=>{const t=setTimeout(()=>n(Error('počasi')),ms);p.then(r=>{clearTimeout(t);o(r)},n)});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;const d=self.registration.scope,vI=q.url.startsWith(d);if(!vI&&!u.pathname.startsWith('/assets/rx-cloud/'))return;
 if(q.mode==='navigate'||!vI){e.respondWith((async()=>{const c=await caches.open(C),k=q.mode==='navigate'?'./index.html':q;try{const r=await casom(fetch(q),5000);if(r.ok)c.put(k,r.clone());return r}catch(x){const r=await c.match(k)||await c.match(q,{ignoreSearch:true});if(r)return r;return q.mode==='navigate'?Response.error():fetch(q)}})());return}
 const hs=u.searchParams.has('h')||u.pathname.endsWith('.mp3');
 e.respondWith((async()=>{const c=await caches.open(hs?S:C),m=await c.match(q.url);if(m)return del(q,m);if(q.headers.has('range'))return fetch(q);const r=await fetch(q);if(r.ok&&r.status===200)c.put(q.url,r.clone()).catch(()=>{});return r})())});
