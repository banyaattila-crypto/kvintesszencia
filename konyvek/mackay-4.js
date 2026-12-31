'use strict';
/* III. kötet (MacKay): Üzenet a zajban, 4. fejezet: További témák az információelméletből (20 lap: 67–86. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const H2=p=>p<=1e-9||p>=1-1e-9?0:-(p*Math.log2(p)+(1-p)*Math.log2(1-p));

/* 67. lap: nyitó – öt terület közös magja */
const terkep4=svg('Az információelmélet öt további alkalmazási területe: hash-kódok, bináris kódgeometria, üzenetátadás gráfokon, korlátozott csatornák, valamint nyelv és evolúció',`${doboz(14,452,8,134)}<rect x="172" y="20" width="136" height="36" rx="4" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.4"/>${fl(240,36,'ENTRÓPIA','middle')}${ft(240,50,'számlálás és határ','middle')}${[['HASH','ütközés',24],['KÓDOK','gömbök',114],['GRÁFOK','üzenetek',204],['RLL','sajátérték',294],['NYELV / DNS','fölösleg',384]].map(([c,t,x])=>`<path class="fa2" d="M240 56L${x+36} 82"/><rect x="${x}" y="84" width="72" height="46" rx="3" style="fill:#a87420;fill-opacity:.12;stroke:#856022;stroke-width:1.3"/>${fl(x+36,104,c,'middle')}${ft(x+36,120,t,'middle')}`).join('')}`);

/* 68. lap: születésnap-paradoxon görbéje (n=0..60) */
const szulinap=(()=>{const X=n=>54+n*6.4,Y=p=>130-p*96;
 const pts=[];let pNo=1;
 for(let n=0;n<=60;n++){if(n>0)pNo*=(365-(n-1))/365;pts.push([n,1-pNo])}
 const p23=pts[23][1];
 return svg('Legalább egy közös születésnap valószínűsége a csoportlétszám függvényében: 23 főnél 50,7 százalék',`${doboz(14,452,8,134)}${teng(46,458,130,136,18,54)}${vonal(ut(pts,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M${X(23).toFixed(1)} 130V${Y(p23).toFixed(1)}H54`,K,1,SZ)}<circle class="fdot" cx="${X(23).toFixed(1)}" cy="${Y(p23).toFixed(1)}" r="3.6"/>${fl(X(23)+8,Y(p23)+4,'23 fő → 50,7%')}${[0,10,23,40,60].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(48,Y(1)+3,'1','end')}${ft(48,Y(.5)+3,'0,5','end')}${ft(458,124,'fő (S)','end')}${fl(60,26,'P(ütközés)')}`)})();

/* 69. lap: tökéletes vs hézagos Hamming-gömbpakolás */
const gombok=svg('Balra hézagmentes gömbpakolás (tökéletes kód), jobbra hézagokkal teli pakolás a kódszavak terében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'TÖKÉLETES PAKOLÁS')}${cim(259,'HÉZAGOS PAKOLÁS')}${[[64,62],[118,62],[172,62],[91,108],[145,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="26" style="fill:#a87420;fill-opacity:.14;stroke:#856022;stroke-width:1.3"/><circle class="fdot" cx="${x}" cy="${y}" r="3"/>`).join('')}${ft(123,142,'nincs elveszett vektor','middle')}
 ${[[296,62],[356,62],[416,62],[326,110],[386,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="21" style="fill:#8c1d1d;fill-opacity:.13;stroke:#8c1d1d;stroke-width:1.3;stroke-dasharray:3 2"/><circle class="fdot" cx="${x}" cy="${y}" r="3"/>`).join('')}<circle cx="356" cy="90" r="2.6" style="fill:#6b6355"/>${ft(356,142,'senkiföldje a gömbök között','middle')}`);

/* 70. lap: Shannon-kapacitás vs Gilbert-Varshamov távolsághatár */
const hatarok=(()=>{const X=f=>56+f*720,Y=r=>130-r*96;
 const sh=sor(0,.5,70,f=>[f,1-H2(f)]),gv=sor(0,.25,50,f=>[f,1-H2(2*f)]);
 return svg('A BSC Shannon-kapacitása és a Gilbert–Varshamov alsó távolság-határ összevetése a bithiba függvényében',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(sh,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(gv,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${vonal(`M${X(.1)} 130V${Y(1-H2(.1)).toFixed(1)}`,K,.9,SZ)}<circle class="fdot" cx="${X(.1)}" cy="${Y(1-H2(.1)).toFixed(1)}" r="3.2"/><circle class="fdotg" cx="${X(.1)}" cy="${Y(1-H2(.2)).toFixed(1)}" r="3.2"/>${fl(X(.17),Y(1-H2(.17))-10,'Shannon: 1 − H₂(f)')}${fl(X(.055),118,'GV: 1 − H₂(2f)')}${[0,.1,.25,.5].map(v=>ft(X(v),141,String(v).replace('.',','),'middle')).join('')}${ft(50,Y(1)+3,'1','end')}${ft(458,124,'f','end')}${fl(62,26,'R')}`)})();

/* 72. lap: 6 csúcsú fa üzenetátadással (a 74. lap feladatával is összhangban) */
const katonak=(()=>{const P={1:[64,74],2:[148,74],3:[240,74],4:[240,26],5:[332,74],6:[416,74]};
 const ed=[[1,2,'1'],[2,3,'2'],[4,3,'1'],[6,5,'1'],[5,3,'2']];
 return svg('Üzenetátadás egy hatcsúcsú fán: minden csomópont csak a szomszédaitól kapott számokat adja össze, mégis megkapja a teljes létszámot',`${doboz(14,452,8,134)}${ed.map(([a,b,t])=>{const[x0,y0]=P[a],[x1,y1]=P[b],dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,sx=x0+ux*15,sy=y0+uy*15,ex=x1-ux*16,ey=y1-uy*16,mx=(x0+x1)/2,my=(y0+y1)/2+(a===4?4:-10);return`<path class="fa2" d="M${sx.toFixed(1)} ${sy.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}"/>${fl(mx+(a===4?12:0),my,t,'middle')}`}).join('')}${Object.entries(P).map(([k,[x,y]])=>`<circle cx="${x}" cy="${y}" r="13" style="fill:${k==='3'?'#f7ebcf':'#faf4e6'};stroke:${k==='3'?'#8c1d1d':'#856022'};stroke-width:${k==='3'?2:1.5}"/>${fl(x,y+4,k,'middle')}`).join('')}${ft(240,126,'A 3-as csúcs összege: 1 + 2 + 1 + 2 = 6 (globális számláló nélkül)','middle')}`)})();

/* 73. lap: 4 lépcsős rácsgráf (trellis) Viterbi min-összeggel */
const trellis=(()=>{const X=[62,172,282,398],YA=48,YB=104,YM=76;
 const pts={S:[X[0],YM],A1:[X[1],YA],B1:[X[1],YB],A2:[X[2],YA],B2:[X[2],YB],T:[X[3],YM]};
 const el=[['S','A1',2,1],['S','B1',4,0],['A1','A2',5,0],['A1','B2',2,1],['B1','A2',1,0],['B1','B2',3,0],['A2','T',2,0],['B2','T',1,1]];
 return svg('Négy lépcsős rácsgráf: a min–összeg algoritmus minden csúcsban csak a legkisebb költségű bejövő utat tartja meg',`${doboz(14,452,8,134)}${el.map(([a,b,w,win])=>{const[x0,y0]=pts[a],[x1,y1]=pts[b],t=a[0]===b[0]?.5:.35,mx=x0+(x1-x0)*t,my=y0+(y1-y0)*t-5;return`<path d="M${x0} ${y0}L${x1} ${y1}" style="fill:none;stroke:${win?'#8c1d1d':'#b3aa98'};stroke-width:${win?2.5:1.1}"/><text class="ft" x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="middle">${w}</text>`}).join('')}${[['S','S'],['A1','2'],['B1','4'],['A2','5'],['B2','4'],['T','5']].map(([k,lbl])=>{const[x,y]=pts[k],win=k==='S'||k==='A1'||k==='B2'||k==='T';return`<circle cx="${x}" cy="${y}" r="12" style="fill:${win?'#f7ebcf':'#faf4e6'};stroke:${win?'#8c1d1d':'#856022'};stroke-width:${win?1.9:1.2}"/>${fl(x,y+4,lbl,'middle')}`}).join('')}${ft(240,136,'Optimális út: S → A1 → B2 → T, költsége 2 + 2 + 1 = 5','middle')}`)})();

/* 75. lap: '11' tiltású RLL állapotgráf + Fibonacci W_N oszlopok */
const allapot=(()=>{const ws=[2,3,5,8,13,21],X=i=>274+i*30,Y=v=>128-v*3.9;
 return svg('Balra a két egymást követő egyest tiltó csatorna állapotgráfja, jobbra az érvényes szavak Fibonacci-számai',`${doboz(14,219)}${doboz(247,219)}${cim(26,'ÁLLAPOTGRÁF (11 TILTVA)')}${cim(259,'ÉRVÉNYES SZAVAK W(N)')}<path d="M62 76A18 18 0 1 1 62 75.9" style="fill:none;stroke:#856022;stroke-width:1.6"/><path class="fa2" d="M98 68Q124 44 150 68"/><path class="fa2" d="M150 92Q124 116 98 92"/><circle cx="82" cy="80" r="18" style="fill:#faf4e6;stroke:#856022;stroke-width:1.6"/><circle cx="166" cy="80" r="18" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.6"/>${fl(82,84,'0','middle')}${fl(166,84,'1','middle')}${ft(28,84,'0','end')}${ft(124,52,'1','middle')}${ft(124,116,'0','middle')}
 ${teng(260,458,128,134,28,266)}${ws.map((v,i)=>`<rect x="${X(i)}" y="${Y(v).toFixed(1)}" width="18" height="${(128-Y(v)).toFixed(1)}" style="fill:#8c1d1d;fill-opacity:.22;stroke:#8c1d1d;stroke-width:1.2"/>${ft(X(i)+9,Y(v)-4,v,'middle')}${ft(X(i)+9,140,i+1,'middle')}`).join('')}`)})();

/* 76. lap: log2(W_N)/N konvergencia 11 és 111 tiltásra */
const rllKonv=(()=>{const f11=[2,3],f111=[2,4,7];
 for(let i=2;i<14;i++)f11.push(f11[i-1]+f11[i-2]);
 for(let i=3;i<14;i++)f111.push(f111[i-1]+f111[i-2]+f111[i-3]);
 const X=n=>56+(n-1)*29.5,Y=v=>130-(v-.55)*190;
 const p11=f11.map((w,i)=>[i+1,Math.log2(w)/(i+1)]),p111=f111.map((w,i)=>[i+1,Math.log2(w)/(i+1)]);
 const c11=Math.log2((1+Math.sqrt(5))/2),c111=Math.log2(1.8392867552);
 return svg('Az egy bitre jutó információ konvergenciája a sajátértékből számolt kapacitáshoz 11 és 111 tiltása esetén',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(`M56 ${Y(c11).toFixed(1)}H454`,A,1,SZ)}${vonal(`M56 ${Y(c111).toFixed(1)}H454`,V,1,SZ)}${vonal(ut(p111,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(p11,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${fl(448,Y(c111)-11,'111 tiltva → 0,879 bit','end')}${fl(448,Y(c11)+15,'11 tiltva → 0,694 bit','end')}${[1,4,8,12,14].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(50,Y(1)+3,'1,0','end')}${ft(50,Y(.7)+3,'0,7','end')}${ft(458,124,'N','end')}${fl(62,25,'log₂Wₙ / N')}`)})();

/* 78. lap: keresztrejtvény-küszöb a 26 betűs ábécén (MacKay 18.1) */
const kereszt=(()=>{const X=h=>268+h*38,y0=84;
 const cell=Array.from({length:16},(_,i)=>{const r=Math.floor(i/4),c=i%4,blk=(r===1&&c===3)||(r===2&&c===0);return`<rect x="${60+c*28}" y="${36+r*22}" width="28" height="22" style="fill:${blk?'#4a4134':'#faf4e6'};stroke:#856022;stroke-width:1.1"/>`}).join('');
 return svg('Balra egy keresztrejtvényrács, jobbra a 26 betűs ábécé entrópiaskálája a kétdimenziós és háromdimenziós keresztrejtvény-határral',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KÉTIRÁNYÚ RÁCS')}${cim(259,'SZÓTÁR-ENTRÓPIA H (26 BETŰ)')}${cell}${ft(116,138,'sor + oszlop egyszerre','middle')}
 <rect x="${X(0)}" y="${y0-10}" width="${(X(4.70)-X(0)).toFixed(1)}" height="20" rx="2" style="fill:#a87420;fill-opacity:.10;stroke:#856022;stroke-width:1.2"/><rect x="${X(2.35).toFixed(1)}" y="${y0-10}" width="${(X(4.70)-X(2.35)).toFixed(1)}" height="20" style="fill:#8c1d1d;fill-opacity:.18"/>${vonal(`M${X(2.35).toFixed(1)} 52V112`,V,1.4,SZ)}${vonal(`M${X(3.13).toFixed(1)} 52V112`,A,1.3,SZ)}${fl(X(2.35)-4,46,'2D: 2,35','end')}${fl(X(3.13)+4,64,'3D: 3,13')}${ft(X(4.70),116,'4,70','end')}${ft(X(0),116,'0')}${ft(X(3.52),129,'tömör 2D lehetséges','middle')}`)})();

/* 79. lap: evolúció G=1000 bites genomra – rekombináció vs mutáció */
const evolucio=(()=>{const G=1000,a=Math.sqrt(2/Math.PI),g=1-2/Math.PI,b=g/(1-g/2),eta=a*Math.sqrt(1+b/2)/Math.sqrt(2);
 const tEnd=Math.PI/(2*eta)*Math.sqrt(G);
 const X=t=>56+(t/200)*376,Y=f=>130-(f-.5)*190;
 const sex=sor(0,tEnd,60,t=>[t,.5*(1+Math.sin(eta*t/Math.sqrt(G)))]);
 const mut=sor(0,200,50,t=>[t,.5+t/(4*G)]);
 return svg('Ezerbites genom átlagos rátermettsége az idő függvényében: rekombinációval 80 generáció alatt eléri az egyet, csak mutációval alig mozdul',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(`M${X(tEnd).toFixed(1)} 130V${Y(1).toFixed(1)}`,K,.9,SZ)}${vonal(ut(sex,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(mut,q=>X(q[0]),q=>Y(q[1])),A,2.2)}<circle class="fdot" cx="${X(tEnd).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.4"/>${fl(X(tEnd)+8,Y(1)+5,'rekombináció (~80 gen.)')}${fl(X(185),Y(.55)-12,'csak mutáció (~2000 gen.)','end')}${[0,50,100,150,200].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(50,Y(1)+3,'1,0','end')}${ft(50,Y(.5)+3,'0,5','end')}${ft(458,141,'t','end')}${fl(62,25,'f(t)')}`)})();

KV.lapok('mackay',String.raw`
<section class="pg chap" data-name="4. fejezet · További témák az információelméletből">
  <p class="kicker">4. fejezet, további témák az információelméletből</p>
  <h2>Információ a csatornán túl</h2>
  <p class="dropcap">Az előző két fejezet megadta az információelmélet két alappillérét: a forráskódolást ($L\ge H$) és a zajos csatornák kapacitását ($R\lt C$). Ugyanez a számlálási és entrópiagondolat azonban egészen váratlan helyeken is felbukkan.</p>
  <figure class="fig">${terkep4}<figcaption>Öt külön világ, egyetlen közös nyelv: ujjlenyomatok, kódgömbök, gráfos üzenetek, lemez-korlátok, nyelv és evolúció.</figcaption></figure>
  <p>Ebben a fejezetben öt ilyen területet járunk be alapoktól. Először megnézzük, mekkora hash-tábla kell az ütközések elkerüléséhez, majd megvizsgáljuk a bináris kódok gömbgeometriáját és a tökéletesség korlátját.</p>
  <p>Ezután két, később is kulcsfontosságú eszközt vezetünk be: az üzenetátadást gráfokon (Viterbi-algoritmus) és a tiltott mintás csatornák sajátérték-kapacitását. Végül kiszámoljuk, miért működnek a keresztrejtvények, és miért gyorsabb a szexuális rekombináció a puszta mutációnál.</p>
  <span class="folio">67</span>
</section>

<section class="pg chap" data-name="12 · Hash-kódok és a születésnap-paradoxon">
  <p class="kicker">12.1–12.5, hash-kódok</p>
  <h2>Ujjlenyomatok és az ütközés ára</h2>
  <p class="dropcap">Hogyan találunk meg egyetlen nevet egymillió rekord között anélkül, hogy végigolvasnánk a listát? Egy <i>hash-függvény</i> tetszőleges hosszú adatból rögzített $M$ bites címet készít, így $2^M$ rekesz egyikébe teszi a rekordot.</p>
  <p><b>A születésnap-paradoxon.</b> Ha $S$ darab független adatot szórunk szét egyenletesen $2^M$ rekeszbe, hány pár esik ugyanabba a rekeszbe? A párok száma $\binom{S}{2}=\frac{S(S-1)}{2},$ és minden pár $2^{-M}$ eséllyel ütközik:</p>
  <div class="formula">$$\mathbb E[\text{ütközések}]=\frac{S(S-1)}{2\cdot 2^M}\approx\frac{S^2}{2^{M+1}}$$</div>
  <figure class="fig">${szulinap}<figcaption>Már $23$ ember között $253$ pár létezik, ezért az esély $1-\prod_{k=0}^{22}(1-k/365)=50{,}7\%,$ hogy két embernek azonos a születésnapja.</figcaption></figure>
  <p>Ha nulla közeli ütközést akarunk ($\mathbb E\lt 1$), akkor $2^M\gtrsim S^2/2,$ azaz $M\approx 2\log_2 S$ bit kell (a négyzet miatt dupla bithossz). Ha viszont $1\%$ ütközés belefér ($\mathbb E\le 0{,}01\,S$), elég $M\approx\log_2 S+6$ bit.</p>
  <p><b>Hibajelzés és kriptográfia.</b> Két rögzített fájl összehasonlításánál nem párokat nézünk, hanem egyetlen $2^{-M}$ esélyt: $32$ bites CRC-vel ez $2{,}33\times 10^{-10}.$ Kriptográfiai hashnél (pl. SHA-256) viszont támadó is kereshet ütköző párt, ezért a $256$ bites hossz a születésnap-határ miatt $2^{128}$ lépésnyi biztonságot ad.</p>
  <span class="folio">68</span>
</section>

<section class="pg chap" data-name="13.1–13.3 · Hamming-távolság és tökéletes kódok">
  <p class="kicker">13.1–13.3, bináris kódok geometriája</p>
  <h2>Gömbök az $N$-dimenziós kockán</h2>
  <p class="dropcap">Két $N$ bites kódszó <i>Hamming-távolsága</i> azoknak a pozícióknak a száma, ahol eltérnek. Ha egy kód bármely két kódszava legalább $d$ távolságra van egymástól, akkor $t=\lfloor(d-1)/2\rfloor$ bithibát mindig egyértelműen kijavít.</p>
  <p>Minden kódszó körül képzelj el egy $t$ sugarú <i>Hamming-gömböt</i>: azok a vektorok tartoznak bele, amelyek legfeljebb $t$ helyen térnek el tőle. Egy gömb elemszáma:</p>
  <div class="formula">$$V(N,t)=\sum_{k=0}^{t}\binom{N}{k}$$</div>
  <figure class="fig">${gombok}<figcaption>Ha $2^K$ diszjunkt $t$-gömb pontosan kitölti a $2^N$ csúcsú bináris kockát, a kódot tökéletesnek nevezzük.</figcaption></figure>
  <p><b>A gömbpakolási (Hamming-) korlát.</b> Mivel a $2^K$ kódszó körüli $t$-gömbök nem fedhetik át egymást, össztérfogatuk legfeljebb $2^N$ lehet:</p>
  <div class="formula">$$2^K\,V(N,t)\le 2^N$$</div>
  <p>Egyenlőség csak ritka <i>tökéletes kódoknál</i> áll fenn. A Hamming $(7,4)$-nél $2^4(1+7)=128=2^7$ ($t=1$). A legendás bináris <i>Golay $(23,12)$-es kód</i> $t=3$ hibát javít ($R=12/23\approx 0{,}522$): egy gömb mérete $1+23+253+1771=2048=2^{11},$ és $2^{12}\cdot 2^{11}=2^{23}.$</p>
  <span class="folio">69</span>
</section>

<section class="pg chap" data-name="13.4–14.1 · Miért nem elég a távolság?">
  <p class="kicker">13.4–14.1, távolság és véletlen lineáris kódok</p>
  <h2>A tökéletesség csapdája és a lineáris kódok</h2>
  <p class="dropcap">Évtizedekig a kódelmélet fő célja a minél nagyobb $d$ minimális távolság volt. Meglepő módon ez a törekvés önmagában nem jut el Shannon határáig.</p>
  <figure class="fig">${hatarok}<figcaption>A vörös görbe a BSC Shannon-kapacitása, az arany a $d\ge 2fN$ garanciát adó Gilbert–Varshamov alsó határ: $f=0{,}1$-nél $0{,}531$ szemben $0{,}278$-cal.</figcaption></figure>
  <p>Ha garantálni akarod, hogy <i>minden</i> $fN$ bithibás mintát kijavíts ($t=fN$), akkor $d\gt 2fN$ szükséges. De két $0/1$ vektor legfeljebb $N/2$ helyen különbözhet átlagosan, így $f\ge 1/4$ felett egyáltalán nincs pozitív sebességű ilyen kód, miközben a BSC kapacitása $f=0{,}5$-ig pozitív.</p>
  <p><b>Mi a kiút?</b> A gömböknek nem kell minden legrosszabb esetű sarokban diszjunktnak lenniük: elég, ha a <i>tipikus</i> $fN$ súlyú zajvektorok szinte sosem esnek két kódszó metszetébe. Ezért léteznek olyan kódok, amelyek $R\to 1-H_2(f)$ sebességgel dolgoznak, mégsem tökéletesek.</p>
  <p><b>Véletlen lineáris kódok (14. fej.).</b> MacKay elegáns bizonyítása megmutatja, hogy nem kell teljesen kaotikus kódkönyvet sorsolni: egy véletlenszerű $M\times N$-es $H$ paritásmátrixszal ($\mathbf z=H\mathbf r\pmod 2$) egyszerre elérhető a tömörítési határ és a zajos csatorna kapacitása is.</p>
  <span class="folio">70</span>
</section>

<section class="pg chap" data-name="12–14 · Kidolgozott feladatok">
  <p class="kicker">12–14, kidolgozott feladatok</p>
  <h2>Ütközések és tökéletes gömbpakolás</h2>
  <ol class="steps">
    <li><b>$S=1000$ rekordot akarunk tárolni egy $M$ bites hash-táblában. Mekkora $M$ kell, hogy a várható ütközések száma (a) $1$ alatt maradjon, illetve (b) legfeljebb a rekordok $1\%$-a ($10$ db) legyen?</b>
      <br><i>1. lépés (párok száma):</i> $\binom{1000}{2}=\frac{1000\cdot 999}{2}=499\,500.$
      <br><i>2. lépés (nulla közeli ütközés):</i> $\frac{499\,500}{2^M}\lt 1\implies 2^M\gt 499\,500.$ Mivel $2^{18}=262\,144$ és $2^{19}=524\,288,$ legalább $M=19$ bit kell (ekkor $\mathbb E=0{,}953$).
      <br><i>3. lépés ($1\%$ ütközés):</i> $\frac{499\,500}{2^M}\lt 10\implies 2^M\gt 49\,950.$ Mivel $2^{16}=65\,536,$ elég $M=16$ bit ($\mathbb E=7{,}62$). Három bit megspórolása tízszeres ütközést hoz.</li>
    <li><b>Ellenőrizd a gömbpakolási feltétellel, hogy a Hamming $(15,11)$ ($t=1$) és a Golay $(23,12)$ ($t=3$) kód tökéletes-e.</b>
      <br><i>1. lépés (Hamming $(15,11)$):</i> Egy $t=1$ sugarú gömb mérete $V(15,1)=\binom{15}{0}+\binom{15}{1}=1+15=16=2^4.$ A kódszavak száma $2^{11},$ szorzatuk $2^{11}\cdot 2^4=2^{15}\implies$ tökéletes.
      <br><i>2. lépés (Golay $(23,12)$):</i> $V(23,3)=1+23+\binom{23}{2}+\binom{23}{3}=1+23+253+1771=2048=2^{11}.$ Így $2^{12}\cdot 2^{11}=2^{23}\implies$ ez is tökéletes.</li>
  </ol>
  <span class="folio">71</span>
</section>

<section class="pg chap" data-name="16.1 · Üzenetátadás fán">
  <p class="kicker">16.1, lokális üzenetek</p>
  <h2>A katonák számlálása</h2>
  <p class="dropcap">Képzelj el sötétben álló katonákat, akik csak közvetlen szomszédaikkal beszélhetnek. Hogyan tudja meg mindenki, hányan vannak összesen, ha nincs központi parancsnok?</p>
  <p>Ha a kapcsolatrendszer <i>fa</i> (vagyis nincs benne kör), a recept két soros. Minden $i$ csomópont csak akkor küld üzenetet a $j$ szomszédjának, ha minden <i>más</i> szomszédjától már megkapta az üzenetet:</p>
  <div class="formula">$$v_{i\to j}=1+\sum_{k\in\mathcal N(i)\setminus\{j\}} v_{k\to i}$$</div>
  <figure class="fig">${katonak}<figcaption>A levelek ($1$, $4$, $6$) azonnal $1$-est küldenek befelé. Miután egy csúcs minden irányból kapott üzenetet, ki tudja számolni a teljes létszámot.</figcaption></figure>
  <p>A $v_{i\to j}$ szám pontosan a $j$ felől levágott részfa csúcsszáma. Amikor egy $i$ csúcs összes szomszédja elküldte az üzenetét, a teljes létszám egyszerűen $N=1+\sum_{k\in\mathcal N(i)} v_{k\to i}.$ Ezután az üzenetek visszafelé is végigfutnak, így minden egyes csúcs megismeri az $N$ értéket.</p>
  <p><b>Miért kell, hogy fa legyen?</b> Ha a gráfban kör van, a csúcsok vagy végtelenül várnak egymásra, vagy ugyanazt a katonát többször számolják bele a visszhang miatt. A modern dekóderek ezt a visszhangot csillapítják nagy, ritka körökkel.</p>
  <span class="folio">72</span>
</section>

<section class="pg chap" data-name="16.2–16.3 · Rácsgráf és Viterbi-algoritmus">
  <p class="kicker">16.2–16.3, min–összeg üzenetátadás</p>
  <h2>A legolcsóbb út: a Viterbi-algoritmus</h2>
  <p class="dropcap">Az üzenetátadás nem csak létszámszámlálásra jó. Tekints egy $L$ lépcsős <i>rácsgráfot</i> (trellis), amelyben balról jobbra minden lépcsőn $K$ állapot van, és minden élnek van egy $w(u,v)$ költsége (például zajeltérése).</p>
  <p>Hány út vezet $S$-ből $T$-be? Összesen $K^L$ darab, ami már $L=40$, $K=4$ esetén is $10^{24}$: képtelenség végigpróbálni. De egy $v$ csúcsba érkező legolcsóbb útnak az előző $u$ csúcsig is legolcsóbbnak kell lennie:</p>
  <div class="formula">$$c(v)=\min_{u\to v}\bigl\{\,c(u)+w(u,v)\,\bigr\}$$</div>
  <figure class="fig">${trellis}<figcaption>Minden csúcs egyetlen számot (a hozzá vezető legjobb költséget) és a győztes előző csúcsot jegyzi meg. A végén visszalépkedve kiolvassuk az optimális utat.</figcaption></figure>
  <p><b>Az exponenciális megtakarítás.</b> A $K^L$ út helyett lépcsőnként csak $K^2$ összeadást végzünk, összesen $O(LK^2)$ műveletet. Ezt a <i>min–összeg</i> üzenetátadást a híradástechnikában <i>Viterbi-algoritmusnak</i> hívják.</p>
  <p>Ha a $\min$ helyére összeadást, az összeadás helyére szorzást írunk, pontosan ugyanez a gép kiszámolja a lehetséges utak számát vagy a Bayes-poszterior valószínűségeket (előre–hátra algoritmus).</p>
  <span class="folio">73</span>
</section>

<section class="pg chap" data-name="16 · Kidolgozott feladatok">
  <p class="kicker">16, kidolgozott feladatok</p>
  <h2>Üzenetek fán és rácsgráfon</h2>
  <ol class="steps">
    <li><b>A 72. lap hatcsúcsú fáján ($1\text{–}2\text{–}3\text{–}5\text{–}6$, valamint $3\text{–}4$) vezesd végig az üzeneteket a $3$-as csúcsig, majd visszafelé a $2$-es csúcsba.</b>
      <br><i>1. lépés (levelek):</i> $v_{1\to 2}=1,$ $v_{4\to 3}=1,$ $v_{6\to 5}=1.$
      <br><i>2. lépés (befelé a $3$-asba):</i> $v_{2\to 3}=1+v_{1\to 2}=2,$ $v_{5\to 3}=1+v_{6\to 5}=2.$ A $3$-as csúcs összege: $1+2+1+2=6.$
      <br><i>3. lépés (vissza a $2$-esbe):</i> A $3$-as kizárja a $2$-est: $v_{3\to 2}=1+v_{4\to 3}+v_{5\to 3}=1+1+2=4.$ A $2$-es teljes összege: $1+v_{1\to 2}+v_{3\to 2}=1+1+4=6.$</li>
    <li><b>A 73. lap rácsgráfjában az élsúlyok: $S\to A_1:2,$ $S\to B_1:4;$ $A_1\to A_2:5,$ $A_1\to B_2:2,$ $B_1\to A_2:1,$ $B_1\to B_2:3;$ $A_2\to T:2,$ $B_2\to T:1.$ Keresd meg a legolcsóbb utat min–összeggel.</b>
      <br><i>1. lépcső:</i> $c(A_1)=2,$ $c(B_1)=4.$
      <br><i>2. lépcső:</i> $c(A_2)=\min(2+5,\;4+1)=5$ ($B_1$-ből), $c(B_2)=\min(2+2,\;4+3)=4$ ($A_1$-ből).
      <br><i>3. lépcső és visszakövetés:</i> $c(T)=\min(5+2,\;4+1)=5$ ($B_2$-ből). Visszalépve: $T\leftarrow B_2\leftarrow A_1\leftarrow S,$ összköltség $2+2+1=5.$</li>
  </ol>
  <span class="folio">74</span>
</section>

<section class="pg chap" data-name="17.1–17.3 · Korlátozott zajmentes csatornák">
  <p class="kicker">17.1–17.3, tiltott minták</p>
  <h2>A mágneses lemez és a Fibonacci-számok</h2>
  <p class="dropcap">Eddig a zaj korlátozta az átvitelt. Egy merevlemezen vagy optikai korongon azonban akkor is van korlát, ha nincs zaj: két mágneses pólusváltás ($1$-es) nem kerülhet közvetlenül egymás mellé, mert a leolvasó fej összemossa őket.</p>
  <p>Tegyük fel, hogy a <code>11</code> minta tiltott (ez az $(1,\infty)$-RLL csatorna). Hány $N$ hosszú érvényes bitlánc ($W_N$) létezik? Bontsuk fel a szavakat az utolsó bit szerint:</p>
  <figure class="fig">${allapot}<figcaption>Balra: $0$ után jöhet $0$ és $1$, de $1$ után csak $0$. Jobbra: az érvényes $N$ hosszú szavak száma pontosan a Fibonacci-sorozat ($2,3,5,8,13,21,\dots$).</figcaption></figure>
  <p>Legyen $a_N$ a $0$-ra, $b_N$ az $1$-re végződő érvényes szavak száma. A következő bit hozzáadásakor $0$-ra bármelyikből léphetünk, $1$-re viszont csak $0$-ból:</p>
  <div class="formula">$$\begin{pmatrix}a_{N+1}\\ b_{N+1}\end{pmatrix}=\begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}\begin{pmatrix}a_N\\ b_N\end{pmatrix}\implies W_N=W_{N-1}+W_{N-2}$$</div>
  <p>Egy $1$ hosszú szó lehet $0$ vagy $1$ ($W_1=2$), a $2$ hosszúak: $00,01,10$ ($W_2=3$), utána pedig minden új hossz az előző kettő összege: $W_3=5, W_4=8, W_5=13, W_6=21.$</p>
  <span class="folio">75</span>
</section>

<section class="pg chap" data-name="17.2–17.4 · Sajátérték mint kapacitás">
  <p class="kicker">17.2–17.4, a korlát kapacitása</p>
  <h2>Amikor a sajátérték bitet mér</h2>
  <p class="dropcap">Ha $N$ hosszú jelben $W_N$ megkülönböztethető érvényes üzenet fér el, akkor zaj nélkül legfeljebb $\log_2 W_N$ bit vihető át. A csatorna kapacitása az egy szimbólumra jutó határérték:</p>
  <div class="formula">$$C=\lim_{N\to\infty}\frac{\log_2 W_N}{N}$$</div>
  <p>A 75. lap $A$ átmeneti mátrixát $N$-szer alkalmazva (ahogy a II. kötet 2. fejezetében láttuk) a szavak száma hosszú távon a legnagyobb pozitív sajátérték hatványával nő: $W_N\sim c\,\lambda_{\max}^N.$ Logaritmust véve a $c$ szorzó eltűnik:</p>
  <div class="formula">$$C=\log_2\lambda_{\max}$$</div>
  <figure class="fig">${rllKonv}<figcaption>A $\log_2 W_N/N$ arány felülről tart a mátrix legnagyobb sajátértékének logaritmusához.</figcaption></figure>
  <p><b>Az aranymetszés kapacitása.</b> A <code>11</code> tiltásnál $\det(A-\lambda I)=\lambda^2-\lambda-1=0,$ gyöke az aranymetszés: $\lambda_{\max}=\phi=\frac{1+\sqrt 5}{2}\approx 1{,}61803,$ így $C=\log_2\phi\approx 0{,}6942\;\text{bit/jel}.$</p>
  <p>Ha felülről is korlátozzuk a nullák számát (az órajel-szinkronizálás miatt), például $(1,3)$-RLL esetén (két $1$-es között $1,2$ vagy $3$ nulla lehet), a $4\times 4$-es átmeneti mátrix legnagyobb sajátértéke $\lambda_{\max}\approx 1{,}4656,$ a kapacitás pedig $C\approx 0{,}5515\;\text{bit/jel}.$</p>
  <span class="folio">76</span>
</section>

<section class="pg chap" data-name="17 · Kidolgozott feladatok">
  <p class="kicker">17, kidolgozott feladatok</p>
  <h2>Fibonacci- és Tribonacci-csatorna</h2>
  <ol class="steps">
    <li><b>A <code>11</code> tiltású csatornára készíts egyszerű, önhatároló változó hosszúságú kódot, és számold ki, mennyire közelíti meg a $C=\log_2\phi\approx 0{,}6942$ határt.</b>
      <br><i>1. lépés (prefix-kód):</i> Kódold a $0$ adatbitet <code>0</code>-ra, az $1$ adatbitet <code>10</code>-ra. Mivel minden $1$-est azonnal egy $0$ követ, két $1$-es sem kódszón belül, sem két kódszó határán nem találkozhat.
      <br><i>2. lépés (sebesség és hatásfok):</i> Egyenletes bitforrásra az átlaghossz $0{,}5\cdot 1+0{,}5\cdot 2=1{,}5$ csatornabit/adatbit, tehát a sebesség $R=1/1{,}5=2/3\approx 0{,}6667\;\text{bit/jel}.$ Ez a $0{,}6942$-es kapacitás $96{,}0\%$-a.</li>
    <li><b>Számold ki annak a csatornának a karakterisztikus egyenletét és kapacitását, amelyen a <code>111</code> minta tiltott.</b>
      <br><i>1. lépés (rekurzió):</i> Egy $N$ hosszú érvényes szó végződhet $0$-ra ($W_{N-1}$), $01$-re ($W_{N-2}$) vagy $011$-re ($W_{N-3}$), így $W_N=W_{N-1}+W_{N-2}+W_{N-3}$ (Tribonacci).
      <br><i>2. lépés (sajátérték és kapacitás):</i> A $W_N\sim\lambda^N$ próbával $\lambda^3-\lambda^2-\lambda-1=0,$ valós gyöke $\lambda_{\max}\approx 1{,}8393,$ ezért $C=\log_2(1{,}8393)\approx 0{,}8791\;\text{bit/jel}.$</li>
  </ol>
  <span class="folio">77</span>
</section>

<section class="pg chap" data-name="18 · Keresztrejtvények és a nyelv entrópiája">
  <p class="kicker">18.1–18.3, nyelv-entrópia</p>
  <h2>Miért léteznek keresztrejtvények?</h2>
  <p class="dropcap">Képzelj el egy $L\times L$-es rácsot fekete mezők nélkül. Mikor tölthető ki úgy, hogy mind az $L$ sorban és mind az $L$ oszlopban is értelmes szótári szó álljon? A válasz a szótár-nyelv entrópiájától függ.</p>
  <p>Legyen az egyes betűk entrópiája $H_0$ ($26$ egyenletes betűnél $H_0=\log_2 26\approx 4{,}70\;\text{bit}$, az angol betűgyakoriságokkal $4{,}2\;\text{bit}$), a szótári szavak betűnkénti entrópiája pedig $H.$ Ekkor $L$ sor független kitöltéseinek száma $(2^{LH})^L=2^{L^2 H}.$</p>
  <figure class="fig">${kereszt}<figcaption>Fekete mezők nélküli $2\text{D}$ rács csak $H\gt\frac12 H_0$ esetén tölthető ki nagy számban; ha a szótár ennél szűkebb, fekete mezők kellenek.</figcaption></figure>
  <p>Annak esélye, hogy egy oszlop véletlenül épp szótári szó legyen, $2^{LH}/2^{LH_0}=2^{L(H-H_0)}.$ Mind az $L$ oszlopra együtt a várható érvényes rácsok száma:</p>
  <div class="formula">$$\mathbb E[\text{rácsok}]\approx 2^{L^2 H}\cdot \bigl(2^{L(H-H_0)}\bigr)^L=2^{L^2(2H-H_0)}$$</div>
  <p>Ez nagy $L$-re pontosan akkor nő exponenciálisan, ha $H\gt\frac12 H_0$ (vagyis a szótár-nyelv <i>redundanciája legfeljebb $50\%$</i>). Ha a rácsba fekete mezőket teszünk úgy, hogy a betűknek csak a fele kereszteződik (brit stílusú keresztrejtvény), a küszöb a felére esik ($H\gt\frac14 H_0$), ezért ott sokkal könnyebb jó rejtvényt készíteni.</p>
  <span class="folio">78</span>
</section>

<section class="pg chap" data-name="19 · Evolúció és információ">
  <p class="kicker">19.1–19.4, információgyűjtés</p>
  <h2>Mire jó a szex? Az evolúció sebessége</h2>
  <p class="dropcap">MacKay híres gondolatkísérletében $N$ egyed mindegyike $G$ bitnyi genomot hordoz ($x_g\in\{0,1\}$), a rátermettség pedig a jó bitek száma: $F(\mathbf x)=\sum_{g=1}^G x_g.$ Minden generációban megduplázódik a létszám, majd a felső $50\%$ él túl (csonkoló szelekció).</p>
  <p><b>Csak mutációval (aszexuális).</b> Ha a gyerek minden bitjét $m$ eséllyel megfordítjuk, az átlagos jó-bit többlet csökken ($\delta f_{\text{gyerek}}=(1-2m)\delta f$), miközben a variancia $m/G$-vel nő. Az optimumnál $m_{\text{opt}}\approx 1/(4G)$ (átlagosan negyed bit fordul el genomonként), a rátermettség pedig legfeljebb $O(1)$ bittel nő generációnként: a $G$ bit megszerzése $\sim 2G$ generációt kér. Ha $mG\gg 1,$ a mutáció többet rombol, mint amennyit a szelekció kijavít.</p>
  <figure class="fig">${evolucio}<figcaption>Ezerbites genomra ($f(0)=0{,}5$-ről indulva) a rekombináció $\sim 80$ generáció alatt eléri a tökéletességet, míg az optimális mutáció $\sim 2000$-et igényel.</figcaption></figure>
  <p><b>Keresztezéssel (rekombináció).</b> Két $fG$ rátermettségű szülő közös jó génjei ($f^2 G$) biztosan megmaradnak, az eltérők ($2f(1-f)G$) $1/2\text{–}1/2$ eséllyel öröklődnek. A gyerekek <i>átlaga nem csökken</i> ($fG$), szórásuk mégis $\sim\sqrt{f(1-f)G}$ marad.</p>
  <div class="formula">$$\frac{d\bar F}{dt}\approx\eta\sqrt{f(1-f)G}\implies t_{\text{szex}}\approx\frac{\pi}{2\eta}\sqrt G$$</div>
  <p>A szelekció továbbra is csak $1$ bitet közöl egyedenként, de a rekombináció összegyűjti a populációban párhuzamosan talált jó biteket, így $O(G)$ helyett $O(\sqrt G)$ generáció is elég.</p>
  <span class="folio">79</span>
</section>

<section class="pg chap" data-name="18–19 · Kidolgozott feladatok">
  <p class="kicker">18–19, kidolgozott feladatok</p>
  <h2>Rácsküszöb és evolúciós időskála</h2>
  <ol class="steps">
    <li><b>Egy $L=5$ betűs, $W=4000$ szóból álló szótárban ($H_0=4{,}2\;\text{bit/betű}$) elegendő-e az entrópia tömör (amerikai, A) és ritkított (brit, B) keresztrejtvényhez? És mi a $3\text{D}$ kocka küszöbe egyenletes $26$ betűs ábécén?</b>
      <br><i>1. lépés (szótár-entrópia szóközzel):</i> $H_W=\frac{\log_2 4000}{L+1}=\frac{11{,}97}{6}\approx 1{,}99\;\text{bit/karakter}.$
      <br><i>2. lépés (A és B küszöb):</i> MacKay (18.8) képletével A-típusnál $\frac12\frac{L}{L+1}H_0=\frac12\cdot\frac56\cdot 4{,}2=1{,}75\;\text{bit}$ (épp csak megvan, ezért kellenek ritka szavak); B-típusnál ennek fele, $0{,}875\;\text{bit}$ (bőven teljesül).
      <br><i>3. lépés ($3\text{D}$ kocka):</i> Három irányból szűrve $3H-2H_0\gt 0\implies H\gt\frac23\log_2 26\approx 3{,}13\;\text{bit/betű}.$</li>
    <li><b>$G=1000$ bites genomnál $f(0)=0{,}5$-ről indulva becsüld meg a tökéletes ($f=1$) állapot elérésének idejét optimális mutációval, illetve rekombinációval ($\eta\approx 0{,}624$).</b>
      <br><i>1. lépés (mutáció):</i> Az optimális mutációs ráta $m_{\text{opt}}\approx\frac{1}{4G}=2{,}5\times 10^{-4},$ az átlagos nyereség $\approx 1/4\text{–}1/2$ bit/generáció, így $500$ új jó bithez $\sim 2G=2000$ generáció kell.
      <br><i>2. lépés (rekombináció):</i> $t_{\text{szex}}\approx\frac{\pi}{2\cdot 0{,}624}\sqrt{1000}\approx 2{,}52\cdot 31{,}62\approx 80$ generáció: nagyjából huszonötszörös gyorsulás.</li>
  </ol>
  <span class="folio">80</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · CD EFM-kód és Git hash-fa">
  <p class="kicker">mérnöki kitérő, lemezek és adattárak</p>
  <h2>Ahol a sajátérték és a hash találkozik</h2>
  <p class="dropcap">A fejezet két elméleti eszköze minden modern számítógépben ott dolgozik: az egyik az optikai lemezek lézerfényénél, a másik a szoftverfejlesztés verziókezelőjében.</p>
  <p><b>Compact Disc és az EFM-kód (17. fej.).</b> A CD lemez gödrei közötti átmeneteket jelöli az $1$-es bit. A lézerpont véges mérete miatt két $1$-es között legalább $2$ nulla kell, az órajel megtartásához pedig legfeljebb $10$ nulla: ez a $(2,10)$-RLL csatorna. A $11\times 11$-es átmeneti mátrix legnagyobb sajátértékéből a pontos kapacitás $C\approx 0{,}5418\;\text{bit/jel}.$ A szabványos EFM-kód $8$ adatbitet $14+3=17$ csatornabitre képez le ($R=8/17\approx 0{,}4706,$ a kapacitás $86{,}9\%$-a).</p>
  <p><b>A Git tartalomcímzett tárhelye (12. fej.).</b> A Git minden fájlt és állapotot kriptográfiai hash-sel (korábban $160$ bites SHA-1, újabban $256$ bites SHA-256) azonosít. A 68. lap születésnap-képlete megmondja, miért váltottak: $160$ bitnél a születésnap-határ $2^{80}$ (kriptográfiai töréssel mára elérték), míg $256$ bitnél $2^{128},$ ami földi számítási kapacitással elérhetetlen.</p>
  <p class="takeaway"><b>Egy közös alapelv</b>Akár gödröket égetsz műanyagba, akár milliárdnyi kódrészletet indexelsz, a korlátokat mindig a lehetséges állapotok logaritmusa adja meg.</p>
  <span class="folio">81</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Egy adatblokk négy nézőpontból">
  <p class="kicker">4. fejezet, összekötő feladat</p>
  <h2>Egy adatblokk a lemeztől a tárolóig</h2>
  <p class="dropcap">Kövessünk végig egy adatblokkot négy, ebben a fejezetben megismert szűrőn. Minden lépésben számold ki a pontos határt.</p>
  <ol class="steps">
    <li><b>Ellenőrző összeg (CRC-32).</b> A blokk végére $32$ bites lineáris hash kerül. Véletlen sérülésnél mekkora az esély, hogy a hiba észrevétlen marad? A 68. lap alapján $2^{-32}\approx 2{,}33\times 10^{-10},$ kevesebb mint egy a négymilliárdhoz.</li>
    <li><b>Tökéletes hibajavítás (Golay).</b> Ha $12$ adatbitet $23$ bitre védünk a Golay $(23,12)$ kóddal, legfeljebb hány hibát javít biztosan, és marad-e kihasználatlan vektor? A 69. lap alapján $t=3$ hibát javít, és $2^{12}\cdot 2048=2^{23}$ miatt egyetlen vektor sem vész kárba.</li>
    <li><b>Korlátozott írás (<code>11</code> tiltva).</b> Ha a biteket $(1,\infty)$-RLL csatornára írjuk, mennyi a maximális átlagos sűrűség? A 76. lap alapján $C=\log_2\phi\approx 0{,}6942\;\text{bit/jel},$ vagyis $1000$ lemezhelyre legfeljebb $694$ független adatbit fér.</li>
    <li><b>Ki olvas gyorsabban?</b> A $4$ lépcsős, rétegenként $3$ állapotú rácsgráfos dekódolásnál a $3^4=81$ út végigpróbálása helyett a Viterbi min–összeg algoritmus mindössze $3+3\cdot 9+3=33$ összeadással megtalálja a pontos minimumot.</li>
  </ol>
  <span class="folio">82</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 4. fejezet">
  <p class="kicker">4. fejezet, áttekintő</p>
  <h2>A csatornán túli eszközök</h2>
  <p class="dropcap">A fejezet öt nagy témájának kulcsösszefüggései egyetlen táblázatban.</p>
  <table class="mtab">
    <tr><th>Téma</th><th>Alapösszefüggés</th><th>Fő tanulság</th></tr>
    <tr><td>Hash-tábla</td><td>$\mathbb E\approx S^2/2^{M+1}$</td><td>ütközésmentesség: $M\approx 2\log_2 S$</td></tr>
    <tr><td>Gömbpakolás</td><td>$2^K\sum_{k=0}^t\binom{N}{k}\le 2^N$</td><td>Hamming $(7,4)$, Golay $(23,12)$</td></tr>
    <tr><td>Fa üzenetek</td><td>$v_{i\to j}=1+\sum_{k\ne j} v_{k\to i}$</td><td>pontos, ha a gráf körmentes</td></tr>
    <tr><td>Viterbi-rács</td><td>$c(v)=\min_u\{c(u)+w(u,v)\}$</td><td>$O(LK^2)$ a $K^L$ út helyett</td></tr>
    <tr><td>RLL csatorna</td><td>$C=\log_2\lambda_{\max}$</td><td><code>11</code> tiltva: $\log_2\phi\approx 0{,}694$</td></tr>
    <tr><td>Evolúció</td><td>$t_{\text{mut}}\sim 2G,\;t_{\text{szex}}\sim\sqrt G$</td><td>a keresztezés megőrzi az átlagot</td></tr>
  </table>
  <p><b>Hová tovább?</b> Az 5. fejezetben megnyitjuk MacKay könyvének második nagy felét: a <i>valószínűségi következtetést</i>, a Bayes-féle modellválasztást és a Monte Carlo-módszereket.</p>
  <span class="folio">83</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 4. fejezet">
  <p class="kicker">4. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Hash és születésnap.</b> $S$ elemnél $S^2/2$ pár van, ezért ütközés ellen dupla bithossz kell ($2\log_2 S$), rögzített fájlellenőrzésnél viszont elég $2^{-M}$.</li>
    <li><b>Távolság és linearitás.</b> A gömbpakolási korlát szigorú, de a jó csatornakódok a tipikus zajra építenek; véletlen lineáris kódokkal elérhető Shannon határa.</li>
    <li><b>Üzenetátadás.</b> Fán lokális összeadással, rácsgráfon min–összeggel (Viterbi) exponenciálisan gyorsabb pontos megoldás adható.</li>
    <li><b>Korlátok és evolúció.</b> Tiltott mintás csatornán $C=\log_2\lambda_{\max};$ keresztrejtvényeknél a szókincs entrópiája szab határt; az evolúcióban a rekombináció $O(G)$-ről $O(\sqrt G)$-re gyorsítja az információgyűjtést.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Hány bites hash kell legalább ahhoz, hogy $S=10^6$ fájl között a születésnap-ütközés várható száma $1$ alatt maradjon?</li>
      <li>Miért működik pontosan a 72. lap katonaszámlálása egy láncban és egy csillaggráfban, de miért akad el egy háromszögben?</li>
      <li>A <code>11</code> tiltásnál miért kisebb a kapacitás ($0{,}694$ bit), mint a <code>111</code> tiltásnál ($0{,}879$ bit)?</li>
    </ol>
  </div>
  <span class="folio">84</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (4. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">A kísérlet a fejezet két nagy gépezetét mutatja meg élőben: a rácsgráfos Viterbi min–összeg üzenetátadást és a korlátozott (RLL) csatornák sajátérték-kapacitását.</p>
  <ol class="steps">
    <li><b>Viterbi-rácson húzd a lépés csúszkát $0$-tól $5$-ig.</b> Figyeld meg, ahogy lépcsőről lépcsőre csak a legkisebb költségű bejövő él marad meg (cián), a többi elhalványul. Az $5$. lépésnél arany színnel kirajzolódik az optimális út, mindössze $33$ összeadással a $81$ lehetséges út helyett.</li>
    <li><b>Nyomd meg az <i>Új súlyok</i> gombot,</b> és ellenőrizd fejben egy-egy csúcsnál, hogy valóban a két-három bejövő összeg minimumát tartotta-e meg az algoritmus.</li>
    <li><b>Válts <i>Tiltás: 11</i> módra,</b> és húzd az $N$ szóhossz csúszkát $2$-től $16$-ig. Balra látod a kétállapotú gráfot, jobbra pedig, ahogy $\log_2 W_N/N$ lassan rásimul az aranymetszés $C=0{,}694$ bites szaggatott vonalára.</li>
    <li><b>Válts <i>Tiltás: 111</i> és <i>RLL (1,3)</i> módokra,</b> és vesd össze, hogyan nő a kapacitás, ha lazítjuk a tiltást ($0{,}879$ bit), illetve hogyan csökken, ha a nullák számát is korlátozzuk ($0{,}551$ bit).</li>
  </ol>
  <p class="takeaway"><b>A közös ritmus</b>A rácsgráf legolcsóbb útja és a tiltott szavak száma ugyanannak az átmeneti szerkezetnek két olvasata: az egyik minimumot, a másik összeget propagál.</p>
  <span class="folio">85</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Üzenetek a rácson">
  <div class="demo-head"><h3>Üzenetek a rácson</h3><span>Viterbi-rács és RLL sajátérték-kapacitás</span></div>
  <div class="demo" data-demo="mackay-d">
    <div class="dcv"><canvas aria-label="Viterbi-rácsgráf az optimális úttal, vagy korlátozott csatorna állapotgráfja és kapacitás-konvergenciája"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kísérlet módja">
        <button class="chip on" type="button" data-mode="viterbi">Viterbi-rács</button>
        <button class="chip" type="button" data-uj>Új súlyok</button>
        <button class="chip" type="button" data-mode="rll11">Tiltás: 11</button>
        <button class="chip" type="button" data-mode="rll111">Tiltás: 111</button>
        <button class="chip" type="button" data-mode="rll13">RLL (1,3)</button>
      </div>
      <div class="rowc"><label for="mk4-a" data-l1>lépés (t)</label><input id="mk4-a" type="range" data-k="a" min="0" max="5" step="1" value="5"><span class="val" data-v="a">5 / 5</span></div>
      <div class="readout"><span>lépés: <b data-r1>—</b></span><span>min. költség: <b data-r2>—</b></span><span>összeadás: <b data-r3>—</b></span><span>összes út: <b data-r4>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Viterbi módban az arany útvonal a legkisebb költségű út; RLL módban a szaggatott arany vonal a log₂(λₘₐₓ) elméleti kapacitás.</p>
  <span class="folio">86</span>
</section>
`,4);
}
