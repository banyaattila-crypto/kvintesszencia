'use strict';
/* V. kötet: A káosz rendje. Az ábrák görbéi nem rajzolt vonalak: betöltéskor számolja őket a lap a saját egyenletükből. */
{
/* negyedrendű Runge–Kutta-lépés, n lépés, minden k-adik pontot tart meg */
const megold=(f,s,dt,n,k=1)=>{const o=[s.slice()];let t=0;for(let i=1;i<=n;i++){const a=f(s,t),b=f(s.map((v,j)=>v+a[j]*dt/2),t+dt/2),c=f(s.map((v,j)=>v+b[j]*dt/2),t+dt/2),d=f(s.map((v,j)=>v+c[j]*dt),t+dt);s=s.map((v,j)=>v+dt/6*(a[j]+2*b[j]+2*c[j]+d[j]));t+=dt;if(i%k===0)o.push(s)}return o};
const FOK=Math.PI/180,T0=2*Math.PI,inga=s=>[s[1],-Math.sin(s[0])],rugo=s=>[s[1],-s[0]];
const ut=(p,X,Y)=>'M'+p.map(q=>`${X(q).toFixed(1)} ${Y(q).toFixed(1)}`).join('L');
/* idősor: az i-edik változó az idő függvényében, a doboz bal szélétől */
const idosor=(p,i,x0,w,y0,m)=>'M'+p.map((s,j)=>`${(x0+w*j/(p.length-1)).toFixed(1)} ${(y0-m*s[i]).toFixed(1)}`).join('L');
const V='stroke:#8c1d1d',A='stroke:#a87420',K='stroke:#3a2c1c',vonal=(d,szin,w=1.7,e='')=>`<path d="${d}" style="fill:none;${szin};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round;${e}"/>`;
const doboz=(x,w,y=26,h=116)=>`<rect class="fpanel" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;

/* 3. lap: három sors */
const sors=(()=>{
 const a=megold(s=>[s[1],-Math.sin(s[0])-.28*s[1]],[2.4,0],.05,640,4),b=megold(s=>[s[1],1.6*(1-s[0]*s[0])*s[1]-s[0]],[.1,0],.02,2200,10),c=megold(([x,y,z])=>[10*(y-x),28*x-y-x*z,x*y-8/3*z],[1,1,20],.005,4400,12);
 return `<svg viewBox="0 0 480 150" role="img" aria-label="Három idősor: egy elhaló lengés, egy beálló ritmus és a Lorenz-rendszer szabálytalan jele">
 ${doboz(14,142)}${doboz(169,142)}${doboz(324,142)}<text class="flt" x="22" y="16">MEGNYUGSZIK</text><text class="flt" x="177" y="16">ISMÉTLŐDIK</text><text class="flt" x="332" y="16">SOHA NEM ISMÉTLŐDIK</text>
 <path class="fax" d="M22 84H148M177 84H303M332 84H458" style="opacity:.45"/>
 ${vonal(idosor(a,0,22,126,84,20),A)}${vonal(idosor(b,0,177,126,84,21),A)}${vonal(idosor(c,0,332,126,84,2.4),V)}</svg>`})();

/* 5. lap: csillapított lengő */
const lengo=(()=>{let r='M40 84h16';for(let i=0;i<9;i++)r+=`l5 ${i%2?22:-22}l5 ${i%2?-22:22}`;r+='h18';
 return `<svg viewBox="0 0 480 150" role="img" aria-label="Rugóra és csillapítóra kötött tömeg, mellette az állapot két száma">
 ${doboz(14,266)}${doboz(294,172)}<text class="flt" x="26" y="16">A TEST</text><text class="flt" x="306" y="16">AZ ÁLLAPOTA</text>
 <path d="M40 44V132" style="stroke:#3a2c1c;stroke-width:3"/><path d="M40 52l-9 8M40 68l-9 8M40 84l-9 8M40 100l-9 8M40 116l-9 8" style="stroke:#3a2c1c;stroke-width:1"/>
 <path d="${r.replace('M40 84','M40 72').replace(/22/g,'10')}" style="fill:none;stroke:#8a6424;stroke-width:1.6;stroke-linejoin:round"/>
 <path d="M40 112H90M90 104V120M84 100H122V124H84M96 112H164" style="fill:none;stroke:#48351f;stroke-width:1.5"/><rect class="fimg" x="164" y="56" width="52" height="72" rx="2"/><text class="fl" x="190" y="96" text-anchor="middle">m</text>
 <text class="fl" x="100" y="54" text-anchor="middle">k</text><text class="fl" x="130" y="136" text-anchor="middle">b</text><path class="fa1" d="M190 42H250"/><text class="fl" x="256" y="46">x</text>
 <text class="fl" x="308" y="62">x₁ = hol van</text><text class="fl" x="308" y="82">x₂ = merre tart,</text><text class="fl" x="308" y="96">     milyen gyorsan</text><path class="fak" d="M308 114H444"/><text class="ft" x="308" y="132">ebből a kettőből megvan a jövő</text></svg>`})();

/* 6. lap: idősor és pálya ugyanarról */
const palya=(()=>{const p=megold(s=>[s[1],-s[0]-.16*s[1]],[1,0],.05,520,2),a=p[0],b=p[26];
 const X=s=>356+58*s[0],Y=s=>84-46*s[1],i1=22+226*26/(p.length-1);
 return `<svg viewBox="0 0 480 150" role="img" aria-label="Balra a kitérés és a sebesség az idő függvényében, jobbra ugyanaz a mozgás spirál alakú pályaként a fázissíkon">
 ${doboz(14,242)}${doboz(270,196)}<text class="flt" x="26" y="16">KÉT GÖRBE AZ IDŐBEN</text><text class="flt" x="282" y="16">EGY PÁLYA A FÁZISSÍKON</text>
 <path class="fax faxa" d="M22 84H250"/><path class="fax faxa" d="M282 84H456M356 138V32"/>
 ${vonal(idosor(p,0,22,226,84,46),A)}${vonal(idosor(p,1,22,226,84,46),K,1.2,'stroke-dasharray:4 3')}
 ${vonal(ut(p,X,Y),V,1.8)}<circle class="fdotg" cx="${X(a)}" cy="${Y(a)}" r="3.4"/><circle class="fdot" cx="${X(b)}" cy="${Y(b)}" r="3.4"/>
 <path class="fg" d="M${i1} 32V138" style="stroke-dasharray:2 3;stroke:#8c1d1d;stroke-width:1"/><circle class="fdot" cx="${i1}" cy="${84-46*b[0]}" r="2.8"/><circle class="fdot" cx="${i1}" cy="${84-46*b[1]}" r="2.8"/>
 <text class="fl" x="40" y="42">x₁</text><text class="fl" x="62" y="134">x₂</text><text class="fl" x="452" y="98" text-anchor="end">x₁</text><text class="fl" x="362" y="40">x₂</text><text class="ft" x="420" y="78">kezdet</text></svg>`})();

/* 7. lap: az inga fázisképe */
const fazis=(()=>{const X=s=>240+s[0]*47,Y=s=>94-s[1]*27,be=s=>Math.abs(s[0])<=4.72,q=[];
 const rajz=(s0,szin,w,n=1400)=>{let sz=[];for(const s of megold(inga,s0,.02,n,3)){if(be(s))sz.push(s);else{if(sz.length>1)q.push(vonal(ut(sz,X,Y),szin,w));sz=[]}}if(sz.length>1)q.push(vonal(ut(sz,X,Y),szin,w))};
 for(const a of[25,60,95,130,160])rajz([a*FOK,0],A,1.25,1150);
 for(const c of[-2,2])for(const a of[130,160])rajz([Math.sign(c)*(2*Math.PI-a*FOK),0],A,1.05,1150);
 for(const v of[2.25,2.7]){rajz([-4.7,Math.sqrt(v*v-2*(1-Math.cos(4.7)))],K,1.2);rajz([4.7,-Math.sqrt(v*v-2*(1-Math.cos(4.7)))],K,1.2)}
 const h=[...Array(121)].map((_,i)=>-4.7+9.4*i/120),sep=j=>h.map(x=>[x,j*2*Math.abs(Math.cos(x/2))]);
 q.push(vonal(ut(sep(1),X,Y),V,2.1),vonal(ut(sep(-1),X,Y),V,2.1));
 const nyil=(x,y,d)=>`<path d="M${x-4*d} ${y-3.4}L${x+4*d} ${y}L${x-4*d} ${y+3.4}Z" fill="#3a2c1c"/>`;
 return `<svg viewBox="0 0 480 190" style="max-height:236px" role="img" aria-label="Az inga fázisképe: zárt görbék a lengések, hullámzó vonalak az átfordulások, köztük a határgörbe">
 ${doboz(14,452,6,176)}<path class="fax" d="M20 94H460M240 12V176" style="opacity:.5"/>${q.join('')}
 ${nyil(240,Y([0,2.25]),1)}${nyil(240,Y([0,-2.25]),-1)}${nyil(240,Y([0,2*Math.sin(47.5*FOK)]),1)}${nyil(240,Y([0,-2*Math.sin(47.5*FOK)]),-1)}
 <circle class="fdotg" cx="240" cy="94" r="4"/><circle class="fdot" cx="${X([-Math.PI])}" cy="94" r="4"/><circle class="fdot" cx="${X([Math.PI])}" cy="94" r="4"/>
 <text class="fl" x="${X([Math.PI])}" y="114" text-anchor="middle">π</text><text class="fl" x="${X([-Math.PI])}" y="114" text-anchor="middle">−π</text><text class="fl" x="456" y="88" text-anchor="end">x₁</text><text class="fl" x="247" y="22">x₂</text>
 <text class="fl" x="66" y="24">átfordulás</text><text class="fl" x="254" y="98">lengés</text></svg>`})();

/* 8. lap: valódi és kis szögű lengésidő */
const agm=(a,b)=>{for(let i=0;i<30;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return a},arany=f=>1/agm(1,Math.cos(f*FOK/2));
const ido=(()=>{const X=f=>52+f*2.18,Y=v=>132-(v-1)*46,g=[...Array(172)].map((_,i)=>[i,arany(i)]);
 return `<svg viewBox="0 0 480 150" role="img" aria-label="A lengésidő aránya a kis szögű értékhez a kitérés függvényében: 90 foknál 1,18, 150 foknál 1,76">
 ${doboz(14,452,8,134)}<path class="fgl" d="M52 109H444M52 86H444M52 63H444M52 40H444"/><path class="fax faxa" d="M52 132H452M52 136V18"/>
 ${vonal('M52 132H444',K,1.4,'stroke-dasharray:5 4')}${vonal(ut(g.filter(q=>Y(q[1])>18),q=>X(q[0]),q=>Y(q[1])),V,2.2)}
 ${[[45,'1,04'],[90,'1,18'],[120,'1,37'],[150,'1,76']].map(([f,s])=>`<circle class="fdot" cx="${X(f)}" cy="${Y(arany(f))}" r="3.4"/><text class="fl" x="${X(f)-7}" y="${Y(arany(f))-7}" text-anchor="end">${s}</text><text class="ft" x="${X(f)}" y="141" text-anchor="middle">${f}°</text>`).join('')}
 <text class="ft" x="46" y="135" text-anchor="end">1</text><text class="ft" x="46" y="89" text-anchor="end">2</text><text class="ft" x="46" y="43" text-anchor="end">3</text><text class="fl" x="62" y="26">T / T₀</text><text class="ft" x="446" y="126" text-anchor="end">legnagyobb kitérés</text></svg>`})();

/* 9. lap: szuperpozíció */
const osszeg=(()=>{const n=1257,dt=.01,k=8,el=(f,a)=>megold(f,[a*FOK,0],dt,n,k);
 const panel=(f,x0,cim)=>{const p=el(f,40),q=el(f,80),r=el(f,120),s=p.map((v,i)=>[v[0]+q[i][0]]);
  return `${doboz(x0,219)}<text class="flt" x="${x0+12}" y="16">${cim}</text><path class="fax" d="M${x0+8} 84H${x0+211}" style="opacity:.5"/>${vonal(idosor(r,0,x0+8,203,84,23),A,3.4,'opacity:.75')}${vonal(idosor(s,0,x0+8,203,84,23),V,1.5,'stroke-dasharray:5 3')}`};
 return `<svg viewBox="0 0 480 150" role="img" aria-label="A rugónál az összegzett és a valódi mozgás egybeesik, az ingánál elválik">${panel(rugo,14,'RUGÓ · AZ ÖSSZEG IGAZ')}${panel(inga,247,'INGA · AZ ÖSSZEG HAMIS')}</svg>`})();

/* 10. lap: hajtott inga, két majdnem azonos kezdet */
const hajtott=(()=>{const f=(s,t)=>[s[1],-Math.sin(s[0])-.5*s[1]+1.15*Math.cos(2/3*t)],p=megold(f,[.2,0],.01,9000,30),q=megold(f,[.201,0],.01,9000,30),X=i=>52+400*i/(p.length-1),y=v=>84-v*12;
 const Y=v=>Math.max(30,Math.min(138,y(v)));
 return `<svg viewBox="0 0 480 150" role="img" aria-label="Két hajtott inga kitérése: sokáig együtt haladnak, majd elválnak">
 ${doboz(14,452)}<text class="flt" x="26" y="16">KÉT INGA, KEZDETBEN 0,001 RADIÁN ELTÉRÉS</text><path class="fax faxa" d="M52 84H460"/><path class="fax faxa" d="M52 138V32"/>
 ${vonal('M'+q.map((s,i)=>`${X(i).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),A,2.6)}${vonal('M'+p.map((s,i)=>`${X(i).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),V,1.5)}
 <path d="M${X(52/.3)} 32V138" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:2 3"/><text class="ft" x="${X(52/.3)-6}" y="136" text-anchor="end">itt válnak el</text><text class="fl" x="58" y="40">x</text><text class="ft" x="456" y="98" text-anchor="end">idő</text></svg>`})();

const sarkany=SARKANY.svg('').replace('<svg','<svg style="width:100%;height:auto;max-height:86px;display:block;margin:2px auto 4px;color:#8c1d1d"');

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="1. fejezet · Ami mozog, annak alakja van">
  <p class="kicker">1. fejezet, áttekintés</p>
  <h2>Ami mozog, annak alakja van</h2>
  <p class="dropcap">Egy inga, egy szív, egy nyúlpopuláció, a légkör. Négy külön tudomány, mégis ugyanaz a kérdés: ha tudom, milyen most, meg tudom-e mondani, mi lesz belőle? Az a tudomány, amely az időben változó dolgok sorsát kutatja, a <i>dinamika</i>.</p>
  <figure class="fig">${sors}<figcaption>Csillapított inga, önfenntartó rezgés és a Lorenz-egyenletek első változója. Mindhárom görbe az egyenletéből számolva.</figcaption></figure>
  <p>A lehetséges sorsok száma meglepően kicsi. A rendszer elcsendesedik, beáll egy ritmusra, vagy egyikre sem hajlandó. A harmadik eset a káosz: nincs benne véletlen, mégsem ismétli önmagát.</p>
  <p>Strogatz könyve ezt képekkel tanítja. Nem az a cél, hogy minden egyenletet megoldjunk, hanem hogy <i>ránézésre</i> lássuk, merre visz.</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1.1 · Háromszáz év egy lapon">
  <p class="kicker">1.1, a dinamika rövid története</p>
  <h2>Háromszáz év egy lapon</h2>
  <p class="dropcap">Newton két égitest mozgását képlettel írta le. Három égitestre ugyanez nem sikerült, sem neki, sem az utódainak. A kudarcból új kérdés született, és az új kérdésből új tudomány.</p>
  <table class="mtab">
    <tr><th>Mikor</th><th>Ki</th><th>Mi változott</th></tr>
    <tr><td>1666</td><td>Newton</td><td>A mozgás differenciálegyenlet, a bolygópálya a megoldása.</td></tr>
    <tr><td>1890-es évek</td><td>Poincaré</td><td>Számolás helyett geometria: a pálya alakja beszél. Elsőként botlik káoszba.</td></tr>
    <tr><td>1920–1960</td><td>van der Pol, Kolmogorov, Arnold, Moser</td><td>Nemlineáris rezgések a rádióban és a radarban; mélyebb mechanika.</td></tr>
    <tr><td>1963</td><td>Lorenz</td><td>Három egyenlet a légkörről, és egy pálya, amely sosem zárul be.</td></tr>
    <tr><td>1970-es évek</td><td>Ruelle, Takens, May, Feigenbaum</td><td>Örvénylés, állatpopulációk, és közös törvény a káoszhoz vezető úton.</td></tr>
    <tr><td>1970-es évek</td><td>Mandelbrot, Winfree</td><td>A fraktálok nyelve; a szív és a napi ritmus geometriája.</td></tr>
  </table>
  <div class="takeaway"><b>A fordulat</b>Newton menetrendet írt az égnek. Poincaré térképet rajzolt hozzá: nem az érkezés percét olvasod le róla, hanem azt, hová vezethet egyáltalán út.</div>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1.2 · Az állapot">
  <p class="kicker">1.2, az állapot</p>
  <h2>Mennyi tudás kell a jövőhöz?</h2>
  <p class="dropcap">Egy rugóra kötött testről elég-e tudni, hol van? Nem. Ugyanazon a helyen lehet kifelé és befelé menet is. Kell a sebessége. A kettő együtt az <i>állapot</i>: a legkevesebb szám, amelyből a folytatás már következik.</p>
  <figure class="fig">${lengo}<figcaption>Tömeg, rugó és csillapító. A test egy, a leíró szám kettő.</figcaption></figure>
  <p>A mozgásegyenlet másodrendű: $m\ddot x+b\dot x+kx=0.$ Nevezzük el az állapot két számát, legyen $x_1=x$ és $x_2=\dot x.$ Ekkor az egy egyenletből két elsőrendű lesz:</p>
  <div class="formula">$$\dot x_1=x_2,\qquad \dot x_2=-\frac{k}{m}\,x_1-\frac{b}{m}\,x_2$$</div>
  <p>Ez a fogás mindig működik. Bármely ilyen rendszer felírható így, ahol a jobb oldal megmondja, <i>merre és milyen gyorsan</i> változik az állapot:</p>
  <div class="formula">$$\dot x_i=f_i(x_1,\dots,x_n),\qquad i=1,\dots,n$$</div>
  <p class="takeaway"><b>A tanulság</b>Az $n$ a rendszer dimenziója: ennyi számot kell most megmérned, hogy a jövő meg legyen határozva.</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1.2 · A fázistér">
  <p class="kicker">1.2, a fázistér</p>
  <h2>A mozgásból rajz lesz</h2>
  <p class="dropcap">Az állapot két szám, két szám pedig egy pont a síkon. Amíg a test mozog, a pont vándorol, és nyomot hagy. Ez a nyom a <i>pálya</i>, a sík, amelyen fut, a <i>fázissík</i>. Több változónál fázistérnek hívjuk.</p>
  <figure class="fig">${palya}<figcaption>Csillapított rugó. Balra két görbe az időben, jobbra ugyanez egyetlen spirál. A vörös pontok ugyanahhoz a pillanathoz tartoznak.</figcaption></figure>
  <p>A fázissík nem az a tér, amelyben a test mozog. A vízszintes tengely a hely, a függőleges a sebesség. A spirál azt meséli el, hogy a lengés egyre kisebb, és a pont az origóba, a nyugalomba tart.</p>
  <p>Bökj rá a sík bármely pontjára: ott is átfut egy pálya, és csak egy. Ha kettő keresztezné egymást, a kereszteződésben a test nem tudná, merre menjen tovább. Az egyenlet viszont mindenhol egyetlen irányt ad.</p>
  <p class="takeaway"><b>Megfordítjuk az irányt</b>Az egyenlet minden pontba egy kis nyilat tesz. Ha elég nyilat látsz, a pályát szemmel is végig tudod követni, képletre nincs szükség.</p>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1.2 · Az inga teljes képe">
  <p class="kicker">1.2, az inga</p>
  <h2>Az inga minden mozgása egyszerre</h2>
  <p class="dropcap">A súrlódásmentes inga egyenlete rövid, mégsem oldható meg szinusszal és koszinusszal. A képe viszont elsőre olvasható.</p>
  <div class="formula">$$\ddot x+\frac{g}{L}\sin x=0\;\Longrightarrow\;\dot x_1=x_2,\;\; \dot x_2=-\frac{g}{L}\sin x_1$$</div>
  <figure class="fig">${fazis}<figcaption>Vízszintesen a kitérés szöge, függőlegesen a szögsebesség. Arany: lengés. Barna: átfordulás. Vörös: a határ a kettő között.</figcaption></figure>
  <p>A zárt görbéken az inga ide-oda leng. A hullámzó vonalakon annyi az energiája, hogy átpördül, és mindig egy irányba forog. A vörös görbén éppen a tetőig jutna, de odaérni végtelen időbe telik.</p>
  <p>A közepén a nyugvó inga áll, a két szélső pontban a fejjel lefelé egyensúlyozó. Mindkettő egyensúly, de az egyik köré gyűrűk rajzolódnak, a másikról minden lecsúszik. Ezt a különbséget hívjuk <i>stabilitásnak</i>.</p>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1.2 · Mennyit ér a kis szög?">
  <p class="kicker">1.2, a kis szögű közelítés</p>
  <h2>Mennyit ér a kis szög?</h2>
  <p class="dropcap">Az iskolában az inga lengésideje nem függ attól, mekkorát leng. Ez csak azért jön ki, mert a $\sin x$ helyére $x$ kerül. A csere kényelmes, de ára van.</p>
  <figure class="fig">${ido}<figcaption>A valódi lengésidő a kis szögű értékhez mérve. A szaggatott vonal az iskolai jóslat.</figcaption></figure>
  <div class="formula">$$T_0=2\pi\sqrt{\frac{L}{g}},\qquad \frac{T}{T_0}=\frac{1}{\operatorname{agm}\bigl(1,\cos\tfrac{A}{2}\bigr)}$$</div>
  <p>Itt $A$ a legnagyobb kitérés, az agm pedig a számtani–mértani közép: a két szám számtani és mértani közepét addig ismételjük, amíg össze nem érnek.</p>
  <table class="mtab">
    <tr><th>Kitérés</th><th>T / T₀</th><th>Mit jelent?</th></tr>
    <tr><td>10°</td><td class="n">1,0019</td><td>Egy ingaóra naponta 2,7 percet tévedne.</td></tr>
    <tr><td>90°</td><td class="n">1,1803</td><td>18 százalék hiba, szabad szemmel is látszik.</td></tr>
    <tr><td>179°</td><td class="n">3,9011</td><td>Az inga szinte megáll a tetőn.</td></tr>
  </table>
  <p>A lengésidő hibája még csak pontatlanság. A közelítés súlyosabb bűne, hogy az átfordulást <i>egyáltalán nem ismeri</i>.</p>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1.2 · Ahol az összeadás elromlik">
  <p class="kicker">1.2, a nemlinearitás</p>
  <h2>Ahol az összeadás elromlik</h2>
  <p class="dropcap">Egy rendszer <i>lineáris</i>, ha a jobb oldalon a változók csak első hatványon, számmal szorozva állnak. Amint két változó összeszorzódik, vagy valamelyik négyzetre emelve, gyök alatt vagy szinuszban áll, például $x_2^2$ vagy $\sin x_1,$ a rendszer nemlineáris.</p>
  <p>A lineáris rendszer darabokra szedhető. Megoldod a részeket, összeadod, és kész: ez a <i>szuperpozíció</i>. Erre épül a hídon a terhek összegzése és a hang felbontása tiszta hangokra.</p>
  <figure class="fig">${osszeg}<figcaption>Arany: indítás 120 fokról. Vörös szaggatott: a 40 és a 80 fokos indítás összege. Két kis szögű lengésidőnyi mozgás.</figcaption></figure>
  <p>A rugónál a két görbe fedi egymást. Az ingánál eleinte még hasonlítanak, aztán a legnagyobb eltérés eléri a 181 fokot: az összeg már az ellenkező oldalra teszi az ingát.</p>
  <p class="takeaway"><b>Miért nehéz a nemlineáris?</b>Mert a részek hatnak egymásra. Az egész nem a részek összege, ezért nem lehet részenként kiszámolni. Egyben kell megérteni, és erre való a kép.</p>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1.2 · Az idő mint harmadik irány">
  <p class="kicker">1.2, időfüggő rendszerek</p>
  <h2>Az idő mint harmadik irány</h2>
  <p class="dropcap">Mi van, ha kívülről lökdösik a rendszert? Az inga jövője ekkor attól is függ, éppen hol tart a lökés. Két szám kevés, kell egy harmadik is: legyen az idő maga is változó, $x_3=t.$</p>
  <div class="formula">$$\begin{aligned}\dot x_1&=x_2,\qquad \dot x_3=1\\ \dot x_2&=-\sin x_1-b\,x_2+F\cos(\omega x_3)\end{aligned}$$</div>
  <p>Az új egyenlet semmitmondónak látszik: az idő egységnyi sebességgel telik. Mégis sokat nyerünk vele. A pályák egy mozdulatlan háromdimenziós képbe kerülnek, és megint érvényes, hogy nem metszik egymást.</p>
  <figure class="fig">${hajtott}<figcaption>Hajtott, csillapított inga ($b=0{,}5,$ $F=1{,}15,$ $\omega=2/3).$ A két indítás szabad szemmel azonos.</figcaption></figure>
  <p>Síkban a pályák útját állják egymásnak, ezért ott nem fér el a káosz. Három irányban már kikerülhetik egymást. A két inga nagyjából nyolc kis szögű lengésidőnyi ideig együtt jár, azután mindkettő a maga útját járja.</p>
  <p class="takeaway"><b>A tanulság</b>A káoszhoz nem kell sok alkatrész. Három változó és egy kevés nemlinearitás elég.</p>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="1.3 · A dinamika térképe">
  <p class="kicker">1.3, a dinamika térképe</p>
  <h2>A dinamika térképe</h2>
  <p class="dropcap">Strogatz egyetlen táblára rendezi az egész tárgyat. Lefelé az számít, hány szám az állapot, oldalra az, hogy a részek összeadhatók-e. Íme a felosztás, rövidítve.</p>
  <table class="mtab terkep">
    <tr><th>Változók</th><th>Lineáris</th><th>Nemlineáris</th></tr>
    <tr><td>n = 1</td><td>növekedés, bomlás, kondenzátor kisülése</td><td>telítődő populáció, átbillenés</td></tr>
    <tr><td>n = 2</td><td>rugó, rezgőkör</td><td>inga, szívritmus, önfenntartó rezgés</td></tr>
    <tr><td>n ≥ 3</td><td>többtömegű lengők, épületrezgés</td><td><b>káosz:</b> Lorenz, három égitest</td></tr>
    <tr><td>n ≫ 1</td><td>kristályrács rezgései</td><td>ideghálózat, összehangolódó lézerek</td></tr>
    <tr><td>folytonos</td><td>hullám, hővezetés, kvantummechanika</td><td>örvénylés, általános relativitás, élet</td></tr>
  </table>
  <p>Balról jobbra eltűnik az összeadhatóság, fentről lefelé nő a szabadság. Egyetlen változóval nincs rezgés, mert az egyenesen a pont nem fordulhat vissza. Kettővel lehet ritmus, hárommal már káosz is.</p>
  <figure class="fig hatar">${sarkany}<figcaption>A régi térképek szélére szörnyeket rajzoltak. A jobb alsó sarok ma is ilyen vidék.</figcaption></figure>
  <p class="takeaway"><b>Merre megyünk?</b>A nemlineáris oszlopon haladunk lefelé: előbb az egyenes, aztán a sík, végül a három dimenzió és a káosz.</p>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 1. fejezet">
  <p class="kicker">1. fejezet, összefoglaló</p>
  <h2>Amit ebből a fejezetből magaddal viszel</h2>
  <ul class="sumlist">
    <li><b>Állapot.</b> A legkevesebb szám, amelyből a jövő már következik. Az ingánál kettő: szög és szögsebesség.</li>
    <li><b>Fázistér.</b> Az állapotok tere. A mozgás itt pálya, és két pálya nem metszi egymást.</li>
    <li><b>Nemlineáris.</b> A részek hatnak egymásra, ezért a megoldások nem adhatók össze.</li>
    <li><b>Dimenzió.</b> Egy változónál nincs rezgés, kettőnél nincs káosz, háromnál már lehet.</li>
    <li><b>Kép a képlet helyett.</b> Nem a pontos helyet keressük, hanem azt, milyen sorsok lehetségesek.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Egy pohár forró tea hűl a szobában. Hány szám az állapota? Lehet-e benne lengés?</li>
      <li>Az inga fázisképén miért óramutató járása szerint futnak a zárt görbék? Nézd meg az előjelet a felső félsíkon!</li>
      <li>Írd át elsőrendű rendszerré: $\ddot x=-x^3.$ Lineáris vagy nemlineáris? Hány dimenziós?</li>
    </ol>
  </div>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Hogyan olvasd a kísérletet?</h2>
  <p class="dropcap">A következő lapon két inga indul ugyanabból az állapotból. Az arany a valódi, a kék az iskolai, kis szögű. A háttérben fénypontok sodródnak az inga fázissíkján: megmutatják, merre visz az egyenlet.</p>
  <ol class="steps">
    <li><b>Kis lengés.</b> Tíz fokról a két inga együtt jár. Ezért hiszünk a közelítésnek.</li>
    <li><b>Nagy lengés.</b> 120 fokról a kék siet. Az arany pálya nem kör, hanem szem alakú.</li>
    <li><b>Majdnem a tetőn.</b> 179 fokról az arany sokáig habozik. A pálya a határgörbéhez simul.</li>
    <li><b>Átfordulás.</b> Az arany körbeforog, a kék csak nagyobbat leng: a közelítés ezt a mozgást nem ismeri.</li>
    <li><b>Csillapítás.</b> A gyűrűkből spirál lesz, és mindkét inga a középpontba tart.</li>
  </ol>
  <p>A képre is kattinthatsz: az inga onnan indul, ahová böktél. Vízszintesen a szöget, függőlegesen a szögsebességet választod. A szögsebesség egysége $\sqrt{g/L}.$</p>
  <p class="takeaway"><b>Figyeld meg</b>Az energia egyetlen száma eldönti a sorsot. Csillapítás nélkül 1 alatt leng, 1 fölött átfordul, 1-nél a határon jár.</p>
  <span class="folio">13</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Az inga két arca">
  <div class="demo-head"><h3>Az inga két arca</h3><span>kattints a képre, vagy húzd a csúszkákat</span></div>
  <div class="demo" data-demo="strogatz-a">
    <div class="dcv"><canvas aria-label="Az inga fázissíkja: sodródó fénypontok, a valódi és a közelítő pálya, mellette a két inga"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész indítások">
        <button class="chip on" type="button" data-preset="nagy">Nagy lengés</button>
        <button class="chip" type="button" data-preset="kis">Kis lengés</button>
        <button class="chip" type="button" data-preset="teto">Majdnem a tetőn</button>
        <button class="chip" type="button" data-preset="at">Átfordulás</button>
        <button class="chip" type="button" data-preset="csill">Csillapítás</button>
      </div>
      <div class="rowc"><label for="sg-a">szög</label><input id="sg-a" type="range" data-k="a" min="-179" max="179" step="1" value="120"><span class="val" data-v="a">120°</span></div>
      <div class="rowc"><label for="sg-v">sebesség</label><input id="sg-v" type="range" data-k="v" min="-3" max="3" step="0.05" value="0"><span class="val" data-v="v">0,00</span></div>
      <div class="rowc"><label for="sg-b">csillapítás</label><input id="sg-b" type="range" data-k="b" min="0" max="0.6" step="0.02" value="0"><span class="val" data-v="b">0,00</span></div>
      <div class="readout"><span>energia a tetőhöz mérve: <b data-e>—</b></span><span>T / T₀: <b data-t>—</b></span><span>a kék tévedése: <b data-h>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany: valódi inga. Kék: kis szögű közelítés. Vörös: a határ a lengés és az átfordulás között.</p>
  <span class="folio">14</span>
</section>
`);
}
