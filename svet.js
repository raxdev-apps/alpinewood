// Alpinewood: načrt celotne tovarne. Nova veja = nova vrstica v teh tabelah.
export const FAZE=['Žaga','Sušenje in obloge','Lepljeni nosilci','Plošče','Pohištvo in hiše','Energija in peleti','Skladišče in izvoz','Druga žaga','Okna in vrata','Stopnice in opaži','Palete in izolacija','Lasten gozd'];
export const FIC=['stroji','obl','tram','plosca','gra','pod','denar','hlodi','nar','gra','plosca','hlodi'];
// proge v smeri x: od, do, z, naslednji prečni razdelilnik; w = široka proga za plošče od x naprej
export const LANE={
 A:{x0:-50,x1:-5,z:0,to:'x1',by:'tA',log:1},
 B:{x0:-5,x1:24,z:-8,to:'x2',by:'x1'},C:{x0:-5,x1:24,z:8,to:'x2',by:'zc'},
 C0:{x0:24,x1:64,z:-16,to:'x3',by:'x2'},C1:{x0:24,x1:64,z:0,to:'x3',by:'x2'},C2:{x0:24,x1:64,z:16,to:'x3',by:'x2'},
 D0:{x0:64,x1:122,z:-32,to:'x4',by:'x3'},D1:{x0:64,x1:122,z:-16,to:'x4',by:'x3'},D2:{x0:64,x1:122,z:0,to:'x4',by:'x3',w:82},D3:{x0:64,x1:122,z:16,to:'x4',by:'x3'},
 E0:{x0:122,x1:154,z:-32,to:'x5',by:'x4'},E1:{x0:122,x1:154,z:-16,to:'x5',by:'x4'},E2:{x0:122,x1:154,z:0,to:'x5',by:'x4',w:122},E3:{x0:122,x1:154,z:16,to:'x5',by:'x4'},
 G:{x0:17,x1:154,z:-46,to:'x5',by:'pel'},
 A2:{x0:-46,x1:24,z:16,to:'x2',by:'hs'},
 P:{x0:154,x1:180,z:26,to:null,by:'x5',w:154}};
export const CROSS={x1:{x:-5,z0:-8,z1:8},x2:{x:24,z0:-16,z1:16},x3:{x:64,z0:-32,z1:16},x4:{x:122,z0:-32,z1:16},x5:{x:154,z0:-46,z1:26}};
// postaje: k slika, l proga, c mesto spremembe, f izhod iz stroja, q pol dolžine levo in desno, zn območje počasnega hoda
// t: 'p' pretočni, 'b' sestavljalni, 'x' razdelilnik, 'o' ostalo
export const ST={
 tA:{f_:1,n:'Trak za hlode',t:'o',x:-42,z:0,h:2.4,c$:40,ds:'Dolga proga pelje hlode z rampe v tovarno. Tu se začne glavna veja A.'},
 kr:{f_:1,n:'Pajek',t:'o',x:-57,z:-8,h:5.6,c$:0,own:1,hire:380,wg:14,w:'žerjavista',ds:'Zgrabi hlode s tovornjaka in jih položi na rampo.'},
 x1:{f_:1,n:'Razdelilnik 1',t:'x',x:-5,z:0,h:2.2,c$:80,r:'tA',ds:'Prečni veriznik. Glavna veja se tu razdeli na linijo B za plohe in linijo C za tramove.'},
 za:{f_:1,n:'Linija B: žaga za plohe',k:'za',t:'p',l:'B',x:6.5,z:-8,c0:-1.8,f0:-1.03,c:3,f:3.77,q:[5,9],h:4.2,c$:150,hire:70,wg:8,w:'žagarja',r:'x1',ds:'Prvi del obdela hlod v prizmo, drugi jo razreže v plohe.'},
 g1:{f_:1,n:'Grobi lupilnik',k:'g1',t:'p',l:'A',x:-37,z:0,c:.66,f:1.3,q:[2.6,5],h:4,c$:130,hire:110,wg:7,w:'delavca',r:'za',ds:'Posname debel korenovec in večino lubja.'},
 g2:{f_:1,n:'Fini lupilnik',k:'g2',t:'p',l:'A',x:-28,z:0,c:0,f:.54,q:[1.6,5],h:3.6,c$:320,hire:220,wg:8,w:'delavca',r:'g1',ds:'Hlod gre skozi vrteči se obroč z noži in pride ven čist.'},
 rob:{f_:1,n:'Robilnik',k:'rob',t:'p',l:'B',x:17,z:-8,c:.05,f:.8,q:[1,3],h:3.4,c$:700,hire:400,wg:10,w:'delavca',r:'g2',ds:'Plohom odreže lubje z robov. Nastanejo prave deske.'},
 sk:{f_:1,n:'Skener',k:'sk',t:'p',l:'A',x:-18,z:0,c:.1,f:.1,q:[1,5],h:3.6,c$:1000,au:1,r:'g2',ds:'Laser izmeri hlod in odloči: debel gre na linijo B, tanek na linijo C.'},
 zc:{f_:1,n:'Linija C: žaga za tramove',k:'za',t:'p',l:'C',x:6.5,z:8,c0:-1.8,f0:-1.03,c:3,f:3.77,q:[5,9],h:4.2,c$:1700,hire:600,wg:12,w:'žagarja',r:'sk',ds:'Tanki hlodi postanejo ravni tramovi.'},
 x2:{f_:1,n:'Razdelilnik 2',t:'x',x:24,z:0,h:2.2,c$:2600,r:'zc',ds:'Drugi prečni veriznik razporedi les na tri izhode: obloge, deske in tramovi.'},
 srt:{f_:1,n:'Sortirnica',k:'srt',t:'p',l:'C1',x:50,z:0,c:-2.1,f:-2.05,q:[3,3],h:3.6,c$:3600,hire:900,wg:14,w:'delavca',r:'x2',ds:'Kamera najde grče. Slabe deske gredo na rdeči voz, dobre naprej v plošče.'},
 skb:{f_:1,n:'Skobelnik',k:'skb',t:'p',l:'C0',x:50,z:-16,c:.1,f:.95,q:[1.4,3],h:4,c$:5200,hire:1300,wg:16,w:'delavca',r:'x2',ds:'Pogladi vse strani. Iz desk nastanejo stenske obloge.'},
 fj:{f_:1,n:'Zobati spoj',k:'fj',t:'p',l:'C2',x:51,z:16,c:1.9,f:4.9,q:[5,4],h:4,c$:7600,hire:1700,wg:18,w:'delavca',r:'x2',ds:'Izreže grče, naredi zobe na koncih in tramove zlepi v dolge, ravne kose.'},
 su:{f_:2,n:'Sušilnice',k:'su',t:'p',l:'C0',ls:['C0','C1','C2'],x:36,z:0,zs:[-16,0,16],c:0,f:6.05,q:[6,8],h:7,c$:11000,hire:1500,wg:22,w:'sušilca',fast:1,r:'x2',ds:'Ves les gre skozi tople komore. Suh les se ne krivi in je vreden precej več.'},
 x3:{f_:2,n:'Razdelilnik 3 in nova hala',t:'x',x:64,z:-8,h:2.2,c$:15000,r:'su',ds:'Linija se podaljša v novo halo. Od tu gre les na štiri veje: obloge, masivne plošče, CLT in nosilci.'},
 prf:{f_:2,n:'Profilni rezkar',k:'prf',t:'p',l:'D0',x:78,z:-32,c:0,f:2.65,q:[3,4],h:3.4,c$:20000,hire:3000,wg:28,w:'delavca',r:'x3',ds:'V obloge izreže pero in utor. Nastanejo talne deske, ki se zložijo skupaj.'},
 bar:{f_:2,n:'Barvna kabina',k:'bar',t:'p',l:'D0',x:93,z:-32,c:0,f:2.95,q:[3.2,4],h:3.6,c$:28000,hire:4000,wg:32,w:'delavca',r:'prf',ds:'Deske dobijo zaščitno barvo in se posušijo pod lučjo. Izdelek je fasada za hiše.'},
 ene:{f_:6,n:'Energetika',k:'en',t:'o',x:-28,z:-40,h:9,q:[8,8],c$:24000,hire:3000,wg:30,w:'kurjača',r:'su',ds:'Kuri lubje, greje sušilnice in poganja turbino. Višek elektrike prodaš vasi.'},
 hs:{f_:8,n:'Skladišče hlodov',t:'o',x:-50,z:19,h:2.6,c$:34000,r:'ene',ds:'Drugi dovoz lesa. Veriga jemlje hlode s kupa in jih sama polaga na drugo linijo. Višja stopnja pomeni večji kup in hitrejšo verigo.'},
 l2:{f_:8,n:'Drugi lupilnik',k:'g2',t:'p',l:'A2',x:-31,z:16,c:0,f:.54,q:[1.6,5],h:3.6,c$:30000,hire:4200,wg:34,w:'delavca',r:'hs',ds:'Olupi hlode za drugo žago.'},
 zd:{f_:8,n:'Druga žaga',k:'za',t:'p',l:'A2',x:-14,z:16,c0:-1.8,f0:-1.03,c:3,f:3.77,q:[5,9],h:4.2,c$:46000,hire:5400,wg:42,w:'žagarja',r:'l2',ds:'Reže hkrati s prvo žago. Debeli hlodi postanejo plohi, tanki tramovi.'},
 r2:{f_:8,n:'Drugi robilnik',k:'rob',t:'p',l:'A2',x:6,z:16,c:.05,f:.8,q:[1,3],h:3.4,c$:28000,hire:3600,wg:30,w:'delavca',r:'zd',ds:'Plohe z druge žage takoj obreže v deske.'},
 lep:{f_:3,n:'Stiskalnica za nosilce',k:'lep',t:'b',l:'D3',x:85,z:16,inp:-8,need:{kv:3},alt:{tr:1},out:'gl',tb:12,uy:[1.35,1.62],q:[8,7],h:4,c$:38000,hire:5000,wg:38,w:'operaterja',r:'x3',ds:'Tri dolge trame zlepi v en močan nosilec za velike strehe.'},
 mas:{f_:4,n:'Vroča stiskalnica',k:'mas',t:'b',l:'D1',x:79,z:-16,inp:-5.2,need:{dd:3},alt:{dr:1},out:'mp',tb:9,uy:[1.0,1.5],q:[4,5],h:4,c$:52000,hire:6000,wg:40,w:'operaterja',r:'x3',ds:'Letve se pod toploto zlepijo v masivne plošče za mizarje.'},
 pol:{f_:4,n:'Polagalnik plasti',k:'pol',t:'b',l:'D2',x:77,z:0,inp:-6.4,need:{dd:4},alt:{dr:1},out:'pp',tb:18,q:[6,6],h:5.4,c$:62000,hire:7000,wg:44,w:'operaterja',r:'x3',ds:'Vakuumska traverza polaga plast na plast. Vsaka naslednja leži počez, vmes pride lepilo.'},
 pre:{f_:4,n:'Stiskalnica CLT',k:'pre',t:'b',l:'D2',x:90,z:0,inp:-9.4,need:{pp:1},out:'ps',tb:11,uy:[.99,1.5],q:[5.5,7],h:5.6,c$:70000,hire:8000,wg:48,w:'operaterja',r:'pol',ds:'Sedem okvirjev z vso močjo stisne plasti v eno ploščo.'},
 bru:{f_:4,n:'Brusilnik',k:'bru',t:'p',l:'D2',x:101,z:0,c:0,f:1.45,q:[1.6,4.4],h:4.2,c$:66000,hire:8000,wg:46,w:'delavca',r:'pre',ds:'Groba plošča gre skozi in pride ven ravna, gladka in natančno obrezana.'},
 cnc:{f_:4,n:'CNC portal',k:'cnc',t:'b',l:'D2',x:112,z:0,inp:0,stay:1,need:{w0:1},out:'w1',tb:13,q:[5.4,6],h:4.2,c$:90000,hire:10000,wg:55,w:'programerja',r:'bru',ds:'Rezkar izreže okna, vrata in odprtine za stopnice.'},
 poh:{f_:5,n:'Pohištvo',k:'poh',t:'b',l:'D1',x:99,z:-16,inp:-5.6,need:{mp:2},out:'om',tb:13,q:[5,6],h:4.6,c$:120000,hire:12000,wg:60,w:'mizarja',r:'mas',ds:'Iz dveh masivnih plošč nastanejo tri omare.'},
 pel:{f_:6,n:'Peletarna',k:'pel',t:'o',x:10,z:-46,h:5,q:[7,7],c$:80000,hire:8000,wg:42,w:'delavca',r:'ene',ds:'Žagovina in ostružki se stisnejo v pelete. Nič lesa ne gre v smeti.'},
 x4:{f_:5,n:'Razdelilnik 4',t:'x',x:122,z:-8,h:2.2,c$:110000,r:'cnc',ds:'Poveže vse štiri veje. Kar potrebujejo hiše, preusmeri v sestavljalnico, ostalo gre naprej.'},
 his:{f_:5,n:'Sestavljalnica hiš',k:'his',t:'b',l:'E2',x:138,z:0,inp:-7.5,need:{w1:2,gl:1,fa:1},out:'hm',tb:26,q:[8,8.5],h:8,c$:190000,hire:20000,wg:90,w:'tesarje',r:'x4',ds:'Plošče, nosilec in fasada se združijo v hišo. Vsaka končana hiša zraste v naselju za tovarno.'},
 okr:{f_:9,n:'Rezkar okvirjev',k:'okr',t:'b',sk:1,l:'E0',x:129,z:-32,inp:-3.6,need:{dd:3},out:'ol',tb:9,q:[4,4.4],h:3.6,mn:3,c$:150000,hire:15000,wg:62,w:'mizarja',r:'his',ds:'Suhim deskam izreže utore in profile. Nastanejo letve za okna in vrata.'},
 oks:{f_:9,n:'Sestava oken',k:'oks',t:'b',l:'E0',x:138,z:-32,inp:-4.2,need:{ol:1},out:'ow',tb:11,q:[4.6,4.4],h:4.2,mn:2,c$:170000,hire:17000,wg:66,w:'mizarja',r:'okr',ds:'Letve se pod stiskalnico zlepijo v okvirje. Na voz gredo okna in vrata.'},
 lak:{f_:9,n:'Lakirnica oken',k:'lak',t:'p',l:'E0',x:147.2,z:-32,c:0,f:2.72,q:[3.2,4],h:4.4,mn:2,c$:190000,hire:18000,wg:70,w:'lakirnika',r:'oks',ds:'Okna in vrata dobijo zaščitno barvo. Hiše z našimi okni so vredne 15 % več.'},
 x5:{f_:7,n:'Zbirna proga',t:'x',x:154,z:-10,h:2.2,c$:150000,r:'x4',ds:'Vse veje se združijo v eno progo do skladišča.'},
 ve:{f_:7,n:'Povezovalnik',k:'ve',t:'p',l:'P',x:163,z:26,c:0,f:.9,q:[1.4,4],h:4,c$:130000,hire:9000,wg:50,w:'delavca',r:'x5',ds:'Izdelke zavije in poveže. Povezan paket je vreden več.'},
 por:{f_:7,n:'Samodejno skladišče',k:'po',t:'o',x:176,z:20,h:8.4,q:[7,7],c$:170000,hire:14000,wg:60,w:'skladiščnika',r:'x5',ds:'Portalno dvigalo razvrsti izdelke. Ti določiš, kaj prodaš takoj in kaj čaka na boljšo ceno.'},
 vla:{f_:7,n:'Železnica',k:'vlak',t:'o',x:176,z:48,h:5,q:[12,12],c$:420000,au:1,r:'por',ds:'Vlak odpre izvoz v tujino. Vsi izdelki so vredni več.'},
 stz:{f_:10,n:'Stružnica',k:'stz',t:'b',sk:1,l:'E3',x:131.4,z:16,inp:-5.2,need:{gl:1},out:'sb',tb:9,q:[4,4.6],h:3.6,mn:3,c$:420000,hire:24000,wg:80,w:'strugarja',r:'vla',ds:'Lepljen nosilec razreže in postruži v stebričke za ograje in letve za stopnice.'},
 scn:{f_:10,n:'Rezkar stopnic',k:'scn',t:'p',l:'E3',x:140.4,z:16,c:0,f:2.6,q:[3.2,4],h:4.4,mn:2,c$:440000,hire:25000,wg:84,w:'programerja',r:'stz',ds:'Glava izreže utore in sestavi stopnice z ograjo.'},
 sls:{f_:10,n:'Lakirni tunel',k:'sls',t:'p',l:'E3',x:148,z:16,c:0,f:2.6,q:[3,4],h:4.4,mn:2,c$:460000,hire:26000,wg:86,w:'lakirnika',r:'scn',ds:'Stopnice dobijo trden lak. Rabijo jih resort, šole in hoteli.'},
 opr:{f_:10,n:'Razrez opažev',k:'opr',t:'p',l:'E1',x:132,z:-16,c:0,f:2.5,q:[3,4],h:4.2,mn:3,c$:420000,hire:24000,wg:80,w:'žagarja',r:'vla',ds:'Velik žagin list razreže masivne plošče na mero za opaže.'},
 opz:{f_:10,n:'Premaz robov',k:'opz',t:'p',l:'E1',x:143,z:-16,c:0,f:1.9,q:[2.4,3],h:3.8,mn:2,c$:440000,hire:25000,wg:82,w:'delavca',r:'opr',ds:'Rumen premaz zapre robove, da plošča prenese beton. Brez opažev ni temeljev.'},
 pac:{f_:11,n:'Razrez odrezkov',k:'pac',t:'p',l:'G',x:34,z:-46,c:0,f:2.3,q:[2.8,3.6],h:3.8,gen:['od',5,'odr',8],mn:3,c$:420000,hire:22000,wg:74,w:'delavca',r:'vla',ds:'Odrezki, ki so ležali ob liniji, postanejo deščice za palete.'},
 zeb:{f_:11,n:'Žebljalnik',k:'zeb',t:'p',l:'G',x:46,z:-46,c:0,f:2,q:[2.4,3],h:4.2,mn:2,c$:430000,hire:23000,wg:76,w:'delavca',r:'pac',ds:'Štiri glave hkrati zabijejo deščice v paleto.'},
 zlg:{f_:11,n:'Zlagalnik palet',k:'zlg',t:'p',l:'G',x:57,z:-46,c:0,f:1.7,q:[2.2,3],h:5.6,mn:2,c$:440000,hire:23000,wg:78,w:'delavca',r:'zeb',ds:'Dvigalo zloži palete in gajbe. Na svojih paletah so vsi izdelki vredni 3 % več.'},
 raz:{f_:11,n:'Razvlaknjevalnik',k:'raz',t:'p',l:'G',x:78,z:-46,c:0,f:2.3,q:[2.8,3.6],h:5.8,gen:['vl',5,'vlk',8],mn:3,c$:430000,hire:23000,wg:76,w:'delavca',r:'vla',ds:'Sekance in žagovino razčeše v mehka lesna vlakna.'},
 prs:{f_:11,n:'Tračna preša',k:'prs',t:'p',l:'G',x:90,z:-46,c:0,f:2.8,q:[3.2,4],h:3.8,mn:2,c$:440000,hire:24000,wg:78,w:'operaterja',r:'raz',ds:'Dva trakova stisneta vlakna v ploščo.'},
 ssk:{f_:11,n:'Sušilni tunel',k:'ssk',t:'p',l:'G',x:104,z:-46,c:0,f:3.9,q:[4.4,5.4],h:4.4,mn:2,c$:450000,hire:24000,wg:80,w:'sušilca',r:'prs',ds:'Plošče se posušijo v toplo izolacijo. Hiše z njo so vredne 10 % več.'},
 goz:{f_:12,n:'Lasten gozd',k:'gz',t:'o',x:-76,z:1,h:5,q:[8,8],mn:3,c$:60000,au:1,r:'hs',ds:'Drevesnica in poseka za tovarno. Vrsta smrek zraste v štirih urah, tudi ko igra ni odprta. Zrela vrsta zniža ceno hlodov za 5 % in zviša vrednost vseh izdelkov za 1 %.'}};
export const RED=Object.keys(ST);
// izdelki: vrednost, dolžina, širina, višina hloda nad progo, ime
export const KOS={h0:[9,4.4,.9,'hlodi'],p0:[13,4.4,.9,'pol olupljeni hlodi'],c0:[20,4.4,.9,'olupljeni hlodi'],t0:[8,4.4,.9,'tanki hlodi'],tp:[11,4.4,.9,'tanki hlodi'],tc:[17,4.4,.9,'tanki olupljeni hlodi'],k0:[21,4.4,.9,'prizme'],tk:[18,4.4,.9,'prizme'],
 dr:[38,4.4,.95,'plohi'],dd:[56,4.4,.95,'deske'],do:[104,4.4,.95,'stenske obloge'],tr:[54,4.4,.95,'tramovi'],kv:[112,4.4,.95,'dolgi trami'],ta:[180,4.4,.95,'talne deske'],fa:[275,4.4,.95,'fasada'],
 gl:[640,8.8,.9,'lepljeni nosilci'],mp:[380,4.4,1.3,'masivne plošče'],om:[1450,4.4,1.1,'omare'],pp:[330,8.4,2.9,'nestisnjene plošče'],ps:[560,8.4,2.9,'surove plošče CLT'],w0:[760,8.4,2.9,'plošče CLT'],w1:[1150,8.4,2.9,'stene CLT'],hm:[8600,8.2,3.7,'hiše'],pe:[160,4.4,1.1,'peleti'],sb:[820,4.2,1.1,'stebrički'],ss:[1500,4.3,1.2,'surove stopnice'],so:[2300,4.3,1.2,'stopnice in ograje'],or:[480,4.1,1.3,'razrezane plošče'],op:[980,4.1,1.3,'opaži'],od:[60,3.9,1.2,'odrezki'],pl:[170,4.1,1.1,'palete'],pg:[760,4.1,1.2,'palete in gajbe'],vl:[90,4.1,1.1,'lesna vlakna'],vp:[260,4.1,1.1,'vlaknene plošče'],iz:[1150,4.2,1.1,'izolacija'],ol:[230,4.3,1.1,'letve za okna'],ow:[820,4.3,1.3,'surova okna in vrata'],ok:[1250,4.3,1.3,'okna in vrata']};
export const PROD=['dr','dd','do','tr','kv','ta','fa','gl','mp','om','w0','w1','hm','pe','ol','ow','ok','sb','ss','so','or','op','od','pl','pg','vl','vp','iz'];
export const KIK={dr:'deske',dd:'deske',do:'obl',tr:'tram',kv:'tram',ta:'obl',fa:'obl',gl:'tram',mp:'plosca',om:'nar',w0:'plosca',w1:'plosca',hm:'gra',pe:'pod',sb:'tram',ss:'gra',so:'gra',or:'plosca',op:'plosca',od:'deske',pl:'deske',pg:'deske',vl:'obl',vp:'obl',iz:'obl',ol:'deske',ow:'nar',ok:'nar',c0:'hlodi',h0:'hlodi'};
export const TRUP={g1:{h0:'p0',t0:'tp'},g2:{h0:'c0',p0:'c0',t0:'tc',tp:'tc'},rob:{dr:'dd'},l2:{h0:'c0',p0:'c0',t0:'tc',tp:'tc'},r2:{dr:'dd'},skb:{dr:'do',dd:'do'},fj:{tr:'kv'},prf:{do:'ta'},bar:{do:'fa',ta:'fa'},bru:{pp:'w0',ps:'w0'},lak:{ow:'ok'},scn:{sb:'ss'},sls:{ss:'so'},opr:{mp:'or'},opz:{or:'op'},zeb:{od:'pl'},zlg:{pl:'pg'},prs:{vl:'vp'},ssk:{vp:'iz'}};
// ladje hal: x začetek, vrste z, postaja, ki halo odpre, faza
export const HALE=[...[-43,-31,-19,-7,5,17].map((x,i)=>({x,z:[-16,0,16],by:['g1','g1','g2','x1','za','x2'][i],s:0})),...[43,55].map(x=>({x,z:[-16,0,16],by:'srt',s:1})),...[67,79,91,103,115].map(x=>({x,z:[-32,-16,0,16],by:'x3',s:2})),...[127,139].map(x=>({x,z:[-32,-16,0,16],by:'x4',s:3}))];
export const PO=[[13,'Kamnolom, drugi del','listna žaga, polirna linija in tlakovane ulice'],[14,'Steklarna','stekla za naša okna'],[15,'Izvir','voda, polnilnica in toplice']];
// velika naročila: stavbe, ki rastejo po fazah. Skupina pove, kateri izdelki štejejo in koliko.
export const SKU={trami:['Tramovi','tram',{tr:1,kv:2,gl:8},90],deske:['Deske','deske',{dr:1,dd:1,do:1,ta:2,fa:2},75],obloge:['Obloge','obl',{do:1,ta:2,fa:3},130],nosilci:['Nosilci','tram',{gl:1},720],plosce:['Plošče','plosca',{mp:1,pp:1,ps:1,w0:2,w1:3},420],oprema:['Oprema','nar',{om:1},1450],stopnice:['Stopnice','gra',{so:1},2300],opazi:['Opaži','plosca',{op:1},980],izolacija:['Izolacija','obl',{iz:1},1150],okna:['Okna in vrata','nar',{ok:1},1250],moduli:['Hišni moduli','gra',{hm:1},8600]};
export const PROJ=[
 {id:'koca',n:'Planinska koča',kdo:'Planinsko društvo',x:2,z:64,t:13,fz:9.4,w:14,r:'x2',s:15,ds:'Koča iz brun s streho iz skodel in teraso za pohodnike.',
  f:[['Tla in terasa',{trami:24}],['Stene iz brun',{trami:32}],['Ostrešje',{trami:20,deske:16}],['Streha iz skodel',{deske:40}],['Okna, balkon in ograja',{deske:24,obloge:8}]]},
 {id:'stolp',n:'Razgledni stolp',kdo:'Turistično društvo',x:35,z:64,t:27,fz:6.2,w:9,r:'fj',s:12,ds:'Lesen stolp z razgledom na celo dolino.',
  f:[['Prvo nadstropje',{trami:70}],['Drugo nadstropje',{trami:80}],['Tretje nadstropje',{trami:90}],['Razgledna ploščad',{trami:60,deske:60}],['Ograja in streha',{deske:70,obloge:40}]]},
 {id:'sola',n:'Vaška šola',kdo:'Občina',x:74,z:66,t:12,fz:9.4,w:18,r:'cnc',s:19,ds:'Dvonadstropna šola iz lepljenih nosilcev in lesenih plošč.',
  f:[['Ogrodje pritličja',{nosilci:18}],['Stene pritličja',{plosce:36}],['Nadstropje',{nosilci:16,plosce:40}],['Ostrešje',{nosilci:20,plosce:24}],['Fasada, okna in streha',{obloge:120}]]},
 {id:'most',n:'Pokriti most',kdo:'Občina',x:106,z:43,t:13,fz:15,w:4,r:'x4',s:13,ds:'Lesen most z loki popelje pohodnike varno čez cesto in progo.',
  f:[['Lesena loka',{nosilci:40}],['Prečniki in pohodna pot',{trami:120,deske:80}],['Stopnice in ograja',{trami:110}],['Streha iz skodel',{deske:120,trami:60}],['Luči in rože',{obloge:80}]]},
 {id:'vas',n:'Alpska vasica',kdo:'Turistično društvo',x:146,z:78,t:14,fz:15.4,w:26,r:'poh',s:22,ds:'Osem lesenih hiš z apartmaji okoli trga z vodnjakom.',
  f:[['Prvi hiši',{plosce:30,obloge:50}],['Tretja in četrta hiša',{plosce:32,obloge:60}],['Peta in šesta hiša',{plosce:32,deske:100}],['Zadnji hiši',{plosce:34,obloge:80}],['Trg, vodnjak in vrtovi',{oprema:12,obloge:70}]]},
 {id:'hotel',n:'Lesni resort',kdo:'Hotelska družba',x:36,z:116,t:30,fz:21,w:34,r:'his',s:34,ds:'Ogromen hotel iz lesa z bazenom, savno in dvorano s steklenim čelom.',
  f:[['Spodnji nadstropji',{nosilci:46,plosce:66}],['Zgornja nadstropja',{nosilci:60,plosce:78}],['Ostrešje',{nosilci:80,trami:120}],['Strehe in balkoni',{deske:180,obloge:160}],['Dvorana, bazen in park',{oprema:26,obloge:80,okna:10,stopnice:5}]]},
 {id:'velikan',n:'Lesni velikan',kdo:'Alpinewood',x:-19,z:114,t:70,fz:12.8,w:12,r:'ve',s:32,ds:'Najvišja lesena stavba v Alpah. Ko stoji, začne rasti prava vas.',
  f:[['Pritličje in jedro',{nosilci:60,plosce:50,opazi:8}],['Do osmega nadstropja',{moduli:3,nosilci:45,izolacija:12}],['Do štirinajstega nadstropja',{moduli:4,nosilci:55,plosce:40}],['Do vrha',{moduli:5,nosilci:60,okna:10}],['Krona in vrtovi',{obloge:160,oprema:26,okna:14}]]},
 {id:'pekarna',n:'Pekarna',kdo:'Pekarica Mojca',x:86,z:111,t:13,fz:9,w:9,r:'ve',s:20,ds:'Topla pekarna z rdečo streho in krušno pečjo. Vsak dan te čaka sveže presenečenje.',
  f:[['Ogrodje iz tramov',{trami:60,opazi:3}],['Bele stene in okna',{izolacija:8,okna:6}],['Nadstropje',{deske:90,plosce:24}],['Rdeča streha',{deske:110,trami:40}],['Balkon, tende in presta',{obloge:70,oprema:2}]]},
 {id:'gostilna',n:'Gostilna Pri mojstru',kdo:'Gostilničar Tone',x:112,z:112,t:16,fz:11,w:12.5,r:'ve',s:22,ds:'Prava tirolska gostilna z balkoni in vrtom. Tu mojster Blaž pripoveduje zgodbe in daje izzive.',
  f:[['Ogrodje pritličja',{trami:90,opazi:3}],['Poslikano pročelje',{okna:10,izolacija:12}],['Nadstropji iz brun',{trami:140,plosce:30}],['Streha z zvončnikom',{deske:140,nosilci:20}],['Balkoni, vrt in senčniki',{obloge:110,oprema:4,stopnice:4}]]},
 {id:'mizarska',n:'Mizarska šola',kdo:'Učitelj Matej',x:141,z:112,t:12,fz:11,w:13.5,r:'ve',s:22,ds:'Šola s stekleno delavnico. Izučeni mojstri pocenijo nadgradnje in plače.',
  f:[['Lepljeni okvirji',{nosilci:50}],['Delavnica in učilnice',{plosce:30,oprema:3}],['Ostrešje',{nosilci:40,deske:60}],['Streha s strešnimi okni',{deske:130,okna:6}],['Steklena stena in dvorišče',{okna:7,obloge:70,oprema:2}]]},
 {id:'trznica',n:'Tržnica',kdo:'Branjevka Rezka',x:141,z:143,t:14,fz:10.5,w:13,r:'ve',s:22,ds:'Odprta lesena hala s stojnicami. Mala naročila so bolje plačana.',
  f:[['Stebri na kamnu',{trami:60,opazi:4}],['Vezi in opore',{trami:120}],['Ostrešje',{nosilci:50}],['Streha in stolpič',{deske:150}],['Stojnice in ura',{obloge:80,oprema:4}]]},
 {id:'cerkev',n:'Vaški trg s cerkvico',kdo:'Župnik Jernej',x:107,z:143,t:27,fz:13,w:14,r:'ve',s:28,ds:'Cerkvica z lesenim zvonikom, vodnjak in mlaj. Ko zazvoni, je vas dokončana.',
  f:[['Temelj in ogrodje',{trami:80,opazi:5}],['Stolp in stene',{plosce:50,izolacija:12}],['Ostrešje in zvonik',{nosilci:60}],['Strehe iz skodel',{deske:190}],['Trg, vodnjak in mlaj',{oprema:4,okna:8,obloge:80}]]}];
export const DOL=['Smrekova dolina','Macesnova dolina','Snežna dolina'];
