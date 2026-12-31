'use strict';
/* V. kötet, 8. fejezet: Bifurkációk a síkon. Az ábrák az egyenletekből számolódnak (assets/abra.js).
   A négyzetes szelvény légerő-együtthatói: Parkinson és Smith (1964): 2,69; 168; 6270; 59900. */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const hegy=(px,py,a,b,m=4)=>{const n=Math.hypot(a,b)||1,u=a/n,v=-b/n;return`<path d="M${(px-u*m-v*m*.8).toFixed(1)} ${(py-v*m+u*m*.8).toFixed(1)}L${(px+u*m).toFixed(1)} ${(py+v*m).toFixed(1)}L${(px-u*m+v*m*.8).toFixed(1)} ${(py-v*m-u*m*.8).toFixed(1)}Z" fill="#3a2c1c"/>`};
const lap=(x,y,w,h,xa,xb,ya,yb)=>{const X=a=>x+(a-xa)/(xb-xa)*w,Y=b=>y+h-(b-ya)/(yb-ya)*h,be=q=>q[0]>=xa&&q[0]<=xb&&q[1]>=ya&&q[1]<=yb;
 const rajz=(p,s,v=1.6,e='')=>{let d='',t=[];const zar=()=>{if(t.length>1)d+=ut(t,q=>X(q[0]),q=>Y(q[1]));t=[]};for(const q of p)be(q)?t.push(q):zar();zar();return d?vonal(d,s,v,e):''};
 const h1=(p,i)=>hegy(X(p[i][0]),Y(p[i][1]),(p[i+1][0]-p[i][0])*w/(xb-xa),(p[i+1][1]-p[i][1])*h/(yb-ya));
 return{X,Y,rajz,h1,fix:(a,b,t,r)=>fix(X(a),Y(b),t,r),tg:`<path class="fax" d="M${x+3} ${Y(0)}H${x+w-3}M${X(0)} ${y+3}V${y+h-3}" style="opacity:.4"/>`}};
/* normálalak: ṙ = m r + s r³ − q r⁵, θ̇ = 1 */
const nf=(m,s,q=0)=>p=>{const r2=p[0]**2+p[1]**2,g=m+s*r2-q*r2*r2;return[p[0]*g+p[1],p[1]*g-p[0]]},kor=(r,n=70)=>sor(0,2*PI,n,a=>[r*Math.cos(a),-r*Math.sin(a)]);
/* galoppozás: a hullámtér z = (a/u)² → u */
const GA=2.69,GZ=z=>.75*168/GA*z-.625*6270/GA*z*z+35/64*59900/GA*z**3,ag=(z0,z1,n=60)=>sor(Math.sqrt(z0),Math.sqrt(z1),n,s=>{const u=1/(1-GZ(s*s));return[u,s*u]}),Z1=.0223273,Z2=.0574247;

/* 157. lap */
const nyito=(()=>{const d='M30 52C90 78 164 78 224 52',f='M30 52C90 48 164 48 224 52',l='M30 52C90 104 164 104 224 52';
 return svg('Balra két oszlop között fel-le lengő távvezeték, jobbra a jeges vezeték keresztmetszete a szélben',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A VEZETÉK')}${cim(259,'A METSZETE')}<path d="M30 48V140M224 48V140M22 52H38M216 52H232" style="stroke:#3a2c1c;stroke-width:2.2" transform="translate(-1 0)"/>${vonal(f,A,1.1,'opacity:.55')}${vonal(l,A,1.1,'opacity:.55')}${vonal(d,V,2.2)}<path class="fak" d="M127 70V54"/><path class="fak" d="M127 74V88"/>
 <path class="fa1" d="M264 66H304"/><path class="fa1" d="M264 84H304"/><path class="fa1" d="M264 102H304"/>${ft(264,54,'szél')}<path d="M358 60C298 66 298 102 358 108Z" style="fill:#dfe6ea;stroke:#7d8b92;stroke-width:1.2"/><circle cx="358" cy="84" r="23" class="fimg"/>${ft(322,124,'jég','middle')}${ft(388,88,'vezeték')}<path class="fa1" d="M358 56V36"/>${ft(366,44,'erő')}`)})();

/* 158. lap: ütköző fixpontok a síkon */
const utkoz=svg('Csomó és nyereg közeledik, összeér, majd eltűnik; a helyén lelassuló áramlás marad',[[.25,'KETTŐ'],[0,'ÖSSZEÉR'],[-.12,'EGY SEM']].map(([m,c],i)=>{const x=14+155*i,L=lap(x,26,142,116,-1.4,1.4,-1.1,1.1),f=s=>[m-s[0]**2,-2*s[1]],q=Math.sqrt(Math.max(0,m));let o=doboz(x,142)+cim(x+8,c)+`<path class="fax" d="M${x+3} ${L.Y(0)}h136" style="opacity:.4"/>`;for(const s of[[1.3,1],[1.3,-1],[.15,1],[.15,-1],[-.35,1],[-.35,-1],[-.75,.9],[-.75,-.9]]){const p=megold(f,s,.01,260,3);o+=L.rajz(p,A,1.3)+(p.length>9&&Math.abs(p[8][0])<1.4?L.h1(p,8):'')}return o+(m>0?L.fix(q,0,'be')+L.fix(-q,0,'ki'):m===0?L.fix(0,0,'fel'):'')}).join(''));

/* 159. lap: sajátértékek átkelése */
const atkel=(()=>{const X=a=>356+a*70,Y=b=>84-b*34;
 return svg('Balra a nyom–determináns térkép a tengelyt átlépő úttal, jobbra a sajátértékpár átlép a képzetes tengelyen',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A TÉRKÉPEN')}${cim(259,'A SAJÁTÉRTÉKEK')}${teng(20,228,84,138,30,70)}${vonal(ut(sor(-1.9,1.9,60,t=>[70+t*t*36,84-t*26]),q=>q[0],q=>q[1]),A,1.6)}<path class="fa1" d="M206 116V54"/><circle class="fdot" cx="206" cy="84" r="4"/>${ft(198,108,'spirál befelé','end')}${ft(198,66,'spirál kifelé','end')}${ft(76,38,'nyom')}${ft(196,80,'determináns','end')}
 ${teng(253,462,84,138,30,356)}${[1,-1].map(j=>`<path class="fa1" d="M${X(-.75)} ${Y(1.05*j)}Q${X(0)} ${Y(1.2*j)} ${X(.75)} ${Y(1.05*j)}"/><circle class="fdot" cx="${X(0)}" cy="${Y(1.13*j)}" r="4"/>`).join('')}${ft(362,38,'képzetes')}${ft(462,98,'valós','end')}${ft(290,98,'elhal','middle')}${ft(420,76,'nő','middle')}`)})();

/* 160. lap: szelíd */
const szelid=(()=>{const P=(x,m)=>{const L=lap(x,26,104,116,-1.15,1.15,-1.28,1.28),f=nf(m,-1),a=megold(f,[1.05,0],.02,m<0?900:700,5),b=megold(f,[.08,0],.02,1400,5);return doboz(x,104)+L.rajz(a,A,1.3)+(m>0?L.rajz(b,A,1.3)+L.rajz(kor(Math.sqrt(m)),V,2.6):'')+L.h1(a,4)+L.fix(0,0,m>0?'ki':'be',3.6)},X=m=>330+m*150,Y=r=>122-r*92;
 return svg('Határ alatt minden befelé tart, fölötte kis kör alakú ciklus, a nagysága négyzetgyökösen nő',`${P(14,-.15)}${P(126,.35)}${doboz(238,228)}${cim(22,'ALATTA')}${cim(134,'FÖLÖTTE')}${cim(246,'A CIKLUS NAGYSÁGA')}${teng(246,460,122,138,32,330)}${vonal(`M250 122H330`,V,2.4)}${vonal(`M330 122H456`,V,1.4,SZ)}${vonal(ut(sor(0,.8,60,m=>[m,Math.sqrt(m)]),q=>X(q[0]),q=>Y(q[1])),V,2.4)}${ft(460,136,'paraméter','end')}`)})();

/* 161. lap: veszélyes */
const veszely=(()=>{const L=lap(14,26,142,116,-1.45,1.45,-1.2,1.2),f=nf(-.16,1,.95),r2=.5/.95,ru=Math.sqrt(r2-Math.sqrt(r2*r2-.16/.95)),rs=Math.sqrt(r2+Math.sqrt(r2*r2-.16/.95)),a=megold(f,[ru-.03,0],.02,1500,5),b=megold(f,[ru+.03,0],.02,1500,5),X=m=>384+m*230,Y=r=>124-r*76;
 const also=sor(0,Math.sqrt(r2),50,r=>[-r*r+.95*r**4,r]),felso=sor(Math.sqrt(r2),1.13,50,r=>[-r*r+.95*r**4,r]);
 return svg('Balra két ciklus: a szaggatott küszöb és kívül a nagy ciklus. Jobbra a kilengés ugrásszerűen változó görbéje',`${doboz(14,142)}${doboz(168,298)}${cim(22,'A HATÁR ALATT')}${cim(180,'KILENGÉS')}${L.rajz(a,A,1.2)}${L.rajz(b,K,1.2)}${L.rajz(kor(ru),V,1.6,SZ)}${L.rajz(kor(rs),V,2.6)}${L.fix(0,0,'be',3.6)}${teng(176,460,124,138,32,384)}${vonal('M182 124H384',V,2.4)}${vonal('M384 124H456',V,1.4,SZ)}${vonal(ut(also,q=>X(q[0]),q=>Y(q[1])),V,1.5,SZ)}${vonal(ut(felso,q=>X(q[0]),q=>Y(q[1])),V,2.4)}<path class="fak" d="M384 118V${Y(1.06)}"/><path class="fak" d="M${X(-.263)} ${Y(.69)}V118"/>${ft(X(-.263)-6,96,'lezuhan','end')}${ft(392,86,'felugrik')}${ft(460,137,'paraméter','end')}`)})();

/* 162. lap: sebességháromszög */
const haromsz=(()=>svg('Lefelé mozgó négyzetes szelvény, a szél látszólag alulról fúj',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A MOZGÓ SZELVÉNY')}${cim(259,'AMIT A SZELVÉNY ÉREZ')}<path class="fa1" d="M28 62H84"/><path class="fa1" d="M28 84H84"/><path class="fa1" d="M28 106H84"/>${ft(28,50,'szél, U')}<rect x="118" y="64" width="40" height="40" class="fimg"/><path class="fa1" d="M184 66V104"/>${ft(192,90,'ẏ')}<path d="M268 108H400" style="stroke:#3a2c1c;stroke-width:1.4"/><path class="fak" d="M268 108H398"/><path class="fak" d="M400 108V60"/><path class="fa1" d="M268 108L397 61"/>${ft(330,122,'U','middle')}${ft(408,88,'ẏ')}${fl(300,72,'látszólagos')}${ft(304,104,'α')}`))();

/* 163. lap: S-görbe */
const sgorbe=(()=>{const X=u=>54+(u-.6)*172,Y=a=>126-a*142;
 return svg('A kilengés a szélsebesség függvényében: két stabil ág, köztük instabil, felugrás 1,84-nél, lezuhanás 1,24-nél',`${doboz(14,452,8,134)}${teng(46,460,126,138,14,54)}<path d="M${X(1.2375)} 126V18H${X(1.8353)}V126Z" class="fimg" style="opacity:.22;stroke:none"/>${vonal(`M54 126H${X(1)}`,V,2.4)}${vonal(`M${X(1)} 126H456`,V,1.3,SZ)}${vonal(ut(ag(0,Z1),q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(ag(Z1,Z2),q=>X(q[0]),q=>Y(q[1])),V,1.5,SZ)}${vonal(ut(ag(Z2,.082).filter(q=>q[0]<2.88),q=>X(q[0]),q=>Y(q[1])),V,2.4)}<path class="fak" d="M${X(1.8353)} ${Y(.29)}V${Y(.485)}"/><path class="fak" d="M${X(1.2375)} ${Y(.28)}V${Y(.105)}"/>${ft(X(1.8353)+6,Y(.36),'1,84')}${ft(X(1.2375)-6,Y(.2),'1,24','end')}${ft(X(1),137,'1','middle')}${ft(64,22,'kilengés')}${ft(458,120,'szélsebesség / határ','end')}`)})();

/* 150–137153137165. lap: hajtott inga */
const inga=(I,al=.3)=>s=>[s[1],I-Math.sin(s[0])-al*s[1]];
const hurok=svg('Három fázissík: a határ alatt minden megáll, a határon a pálya a nyeregből a nyeregbe tart, fölötte örökké körbejár',[[.3,'ALATTA'],[.3735,'A HATÁRON'],[.46,'FÖLÖTTE']].map(([I,c],i)=>{const x=14+155*i,xn=PI-Math.asin(I),L=lap(x,26,142,116,xn-2*PI-.25,xn+.25,-1.1,2.9),xs=Math.asin(I),f=inga(I);const l=(-.3+Math.sqrt(.09+4*Math.cos(xs)))/2,p=megold(f,[xn-2*PI+.01,.01*l],.01,i===1?1600:4000,6);let o=doboz(x,142)+cim(x+8,c)+`<path class="fax" d="M${x+3} ${L.Y(0)}h136" style="opacity:.4"/>`+(i===2?'':L.rajz(i===1?p.filter(q=>q[0]<xn&&q[1]>-.02).slice(0,220):p,i===1?V:A,i===1?2.4:1.6));if(i===2){const q=megold(f,[xn-2*PI,1.2],.01,8000,4);let k=q.length-1;const ve=q[k][0],per=[];while(k>0&&q[k][0]>ve-2*PI-.6)per.unshift(q[k--]);const e=per[0][0],s=xn-2*PI-.25-e;o+=L.rajz(per.map(z=>[z[0]+s,z[1]]),V,2.4)}return o+L.fix(xs,0,'be',3.6)+L.fix(xn,0,'ki',3.6)+L.fix(xn-2*PI,0,'ki',3.6)}).join(''));
const hajtott=(()=>{const X=i=>56+i*290,Y=v=>126-v*24,p=[[.3736,.5],[.375,.63],[.38,.79],[.4,1.013],[.45,1.32],[.6,1.94],[.8,2.64],[1,3.32],[1.3,4.325]];
 return svg('Az inga átlagos fordulata a nyomaték függvényében: gyorsítva 1-nél indul el, lassítva csak 0,37-nél áll meg',`${doboz(14,452,8,134)}${teng(48,460,126,138,14,56)}<path d="M${X(.3735)} 126V18H${X(1)}V126Z" class="fimg" style="opacity:.22;stroke:none"/>${vonal(`M56 126H${X(1)}`,V,2.4)}${vonal(ut(p,q=>X(q[0]),q=>Y(q[1])),V,2.4)}<path class="fak" d="M${X(1)} 122V${Y(3.15)}"/><path class="fak" d="M${X(.3735)} ${Y(.6)}V122"/>${ft(X(1)+6,92,'elindul: 1')}${ft(X(.3735)-6,108,'megáll: 0,37','end')}${ft(64,22,'átlagos fordulat')}${ft(458,120,'nyomaték','end')}`)})();

/* 166. lap: kémiai óra */
const kemia=(()=>{const f=s=>[10-s[0]-4*s[0]*s[1]/(1+s[0]**2),2*s[0]*(1-s[1]/(1+s[0]**2))],L=lap(14,26,219,116,0,5.2,0,12.5),p=megold(f,[.6,1.5],.005,3600,8),c=megold(f,[2.2,5],.005,8000,8).slice(-90),t=megold(f,[2.05,5],.01,2000,5).map((s,i)=>[i*.05,s[0]]);
 return svg('Balra a két anyag koncentrációjának zárt pályája, jobbra az egyik anyag ütemesen változó koncentrációja',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KÉT ANYAG')}${cim(259,'AZ EGYIK AZ IDŐBEN')}${L.rajz(p,A,1.3)}${L.rajz(c,V,2.5)}${L.h1(c,20)}${L.fix(2,5,'ki')}${ft(227,136,'jodid','end')}${ft(20,38,'klorit')}<path class="fax" d="M250 ${132-2*26}H463" style="opacity:.35"/>${vonal(ut(t,q=>252+q[0]*10.3,q=>132-q[1]*26),V,1.9)}${ft(460,138,'idő','end')}`)})();

/* 167. lap: tórusz */
const torusz=(()=>{const N=(x,w,n,c)=>{let o=doboz(x,142)+cim(x+8,c),a=.12,b=.05;const S=108,x0=x+17,y0=138;let i=0;while(i++<n){const t=Math.min((1-a)/1,(1-b)/w),a2=a+t,b2=b+t*w;o+=`<path d="M${(x0+a*S).toFixed(1)} ${(y0-b*S).toFixed(1)}L${(x0+a2*S).toFixed(1)} ${(y0-b2*S).toFixed(1)}" style="stroke:${n>12?'#a87420':'#8c1d1d'};stroke-width:${n>12?1:2.2}"/>`;a=a2>.99999?0:a2;b=b2>.99999?0:b2}return o+`<rect x="${x0}" y="${y0-S}" width="${S}" height="${S}" style="fill:none;stroke:#3a2c1c;stroke-width:1"/>`};
 return svg('Két fázis négyzetre kiterítve: 3 a 2-höz aránynál néhány zárt vonal, irracionális aránynál a vonal lassan kitölti a négyzetet',N(14,1.5,6,'3 : 2')+N(169,Math.SQRT2,16,'√2 : 1, ELEJE')+N(324,Math.SQRT2,86,'√2 : 1, KÉSŐBB'))})();

/* 168. lap: Poincaré-leképezés */
const strobo=(()=>{const vd=m=>s=>[s[1],-s[0]-m*(s[0]**2-1)*s[1]],L=lap(14,26,219,116,-3.4,3.4,-3,3),X=x=>268+x*56,Y=y=>138-y*32,kov=x=>2/Math.sqrt(1+(4/x/x-1)*Math.exp(-.7*PI)),p=megold(vd(.35),[.35,0],.01,2700,5),ts=[];for(let i=1;i<p.length;i++)if(p[i-1][1]>0&&p[i][1]<=0)ts.push(p[i][0]);
 let r='',a=.35;for(let i=0;i<4;i++){const b=kov(a);r+=`M${X(a).toFixed(1)} ${Y(a).toFixed(1)}V${Y(b).toFixed(1)}H${X(b).toFixed(1)}`;a=b}
 return svg('Balra a pálya és a vonal, amelyen megjelöljük az áthaladásokat, jobbra a következő áthaladás a mostani függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A METSZÉSVONAL')}${cim(259,'A LEKÉPEZÉS')}${L.rajz(p,A,1.2)}<path d="M${L.X(0)} ${L.Y(0)}H${L.X(3.3)}" style="stroke:#8c1d1d;stroke-width:2.2"/>${ts.map(x=>`<circle cx="${L.X(x)}" cy="${L.Y(0)}" r="3.4" fill="#3a2c1c"/>`).join('')}${teng(262,462,138,140,30,268)}<path class="fax" d="M268 138L${X(3.3)} ${Y(3.3)}" style="opacity:.6"/>${vonal(ut(sor(.03,3.4,80,x=>[x,kov(x)]),q=>X(q[0]),q=>Y(q[1])),V,2.3)}<path d="${r}" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>${fix(X(2),Y(2),'be')}${ft(276,38,'következő')}${ft(460,133,'mostani','end')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="8. fejezet · Bifurkációk a síkon">
  <p class="kicker">8. fejezet, bifurkációk a síkon</p>
  <h2>A táncoló távvezeték</h2>
  <p class="dropcap">Ónos eső után egyenletes szél fúj, és a vezeték fel-le kezd járni. Lassan, másodpercenként egyet sem, de méterekben mérhető kilengéssel. A szakma <i>galoppozásnak</i> hívja. A két fázis összecsapódik, vagy leszakad a szerelvény.</p>
  <figure class="fig">${nyito}<figcaption>A kör keresztmetszetű vezeték nem galoppozik. A jég csinál belőle olyan formát, amelyet a szél lengetni tud.</figcaption></figure>
  <p>Hogy miért leng valami magától, azt a 7. fejezet elmondta. Itt az a kérdés, hogyan kezdődik. Van egy szélsebesség, amely alatt semmi nem történik, fölötte igen. Mi megy végbe pontosan a határon, és szól-e előre?</p>
  <p>Kétféle kezdet van. Az egyiknél a rezgés a semmiből nő fel, és ha idejében visszaveszed a szelet, el is múlik. A másiknál rögtön nagy, és visszafelé nem ott áll meg, ahol elindult. A tervezőnek a második a drága.</p>
  <span class="folio">143</span>
</section>

<section class="pg chap" data-name="8.1 · Régi ismerősök">
  <p class="kicker">8.1, fixpontok a síkon</p>
  <h2>Régi ismerősök</h2>
  <p class="dropcap">A 3. fejezet három elágazása a síkon is megvan, szinte változatlanul. Fixpontok itt is összeérhetnek, szerepet cserélhetnek, vagy háromfelé válhatnak.</p>
  <figure class="fig">${utkoz}<figcaption>Csomó és nyereg találkozása. Innen kapta a nevét a nyereg–csomó bifurkáció, egy változónál még nem látszott, miért.</figcaption></figure>
  <p>Azért nincs sok új, mert a határon az egyik sajátérték nulla, a másik marad, ami volt. Az egyik irányban minden gyorsan elhal, és marad egy vonal, amelyen a lassú történet zajlik. Azt meg már ismerjük.</p>
  <p>Az eltűnt fixpont helyén az áramlás itt is lelassul, a 82. lap négyzetgyökös várakozásával. A 66. lap íve ugyanígy pattan át akkor is, ha a tehetetlenséget nem hanyagoljuk el.</p>
  <p class="takeaway"><b>Gyakorlati haszna</b>Sokváltozós szerkezetnél is elég azt az egy irányt megkeresni, amelyben a merevség elfogy. A stabilitási sajátalak pontosan ez.</p>
  <span class="folio">144</span>
</section>

<section class="pg chap" data-name="8.2 · Az új: Hopf">
  <p class="kicker">8.2, Hopf-bifurkáció</p>
  <h2>Ami csak a síkon lehet</h2>
  <p class="dropcap">Egy stabil fixpont kétféleképpen romolhat el. Vagy egy valós sajátérték ér a nullára, erről szólt az előző lap. Vagy egy komplex pár lép át a képzetes tengelyen. Ehhez két változó kell.</p>
  <figure class="fig">${atkel}<figcaption>Balra a 104. lap térképe. Az út most a centrumok vonalán megy át, ahol a nyom nulla.</figcaption></figure>
  <p>A sajátérték valós része a csillapítás, a képzetes a körfrekvencia. A határon a csillapítás elfogy, a rezgésszám viszont megmarad. A fixpont a helyén marad, csak a spirál fordul meg körülötte. Ez a <i>Hopf-bifurkáció</i>.</p>
  <table class="mtab">
    <tr><th></th><th>Merevség fogy el</th><th>Csillapítás fogy el</th></tr>
    <tr><td>A határon</td><td>determináns = 0</td><td>nyom = 0</td></tr>
    <tr><td>A sajátfrekvencia</td><td>nullára esik</td><td>megmarad</td></tr>
    <tr><td>Ami utána jön</td><td>kitérés</td><td>rezgés</td></tr>
    <tr><td>Példa</td><td>kihajlás, átpattanás</td><td>galoppozás, flatter</td></tr>
  </table>
  <p>Mérésnél ez fontos. A kihajlás közeledtét a csökkenő sajátfrekvencia jelzi, mint a 114. lapon. A Hopf-határ közeledtét nem. Ott a lecsengést kell figyelni, mert az lassul le.</p>
  <span class="folio">145</span>
</section>

<section class="pg chap" data-name="8.2 · A szelíd kezdet">
  <p class="kicker">8.2, szuperkritikus Hopf-bifurkáció</p>
  <h2>A szelíd kezdet</h2>
  <p class="dropcap">A legegyszerűbb egyenlet, amely ezt tudja, polárkoordinátákban két sor. Az $r$ a kilengés, a $\mu$ az, mennyivel vagyunk túl a határon.</p>
  <div class="formula">$$\dot r=\mu r-r^3,\qquad \dot\theta=\omega$$</div>
  <figure class="fig">${szelid}<figcaption>A fixpont átadja a stabilitást egy kicsi körnek, amely a határon még nulla sugarú volt.</figcaption></figure>
  <p>Az első egyenlet a 61. lap villája, csak most a sugárra vonatkozik. Ezért a kilengés $r=\sqrt\mu.$ Négyzetgyök, tehát eleinte gyorsan nő: egy századnyi túllépés már tized nagyságú rezgés.</p>
  <p>Mégis ezt hívjuk szelídnek. Közvetlenül a határ után a rezgés tetszőlegesen kicsi, és ha a paraméter visszamegy, a rezgés ugyanazon az úton tűnik el. Van idő észrevenni.</p>
  <p class="takeaway"><b>Hogyan ismered fel?</b>Mérd a kilengést több értéknél, és ábrázold a négyzetét. Ha egyenest kapsz, szelíd Hopf-határ, és ahol az egyenes a nullát metszi, ott volt a határ.</p>
  <span class="folio">146</span>
</section>

<section class="pg chap" data-name="8.2 · A veszélyes kezdet">
  <p class="kicker">8.2, szubkritikus Hopf-bifurkáció</p>
  <h2>A veszélyes kezdet</h2>
  <p class="dropcap">Fordítsd meg a köbös tag előjelét. Most a nagyobb kilengés nem fékez, hanem tovább hajt, és csak messze kint állítja meg valami.</p>
  <div class="formula">$$\dot r=\mu r+r^3-q\,r^5$$</div>
  <figure class="fig">${veszely}<figcaption>Balra a határ alatt vagyunk, a nyugalom stabil. Aki viszont a szaggatott körön kívül indul, a nagy ciklusba jut.</figcaption></figure>
  <p>A határ alatt is ott leselkedik a nagy rezgés. A szaggatott kör a küszöb, és ahogy közeledünk a határhoz, összeszűkül. A határon nulla lesz, és a rendszer onnan ugrik, bármilyen óvatosan mentél is oda.</p>
  <p>A 131. lap rángató szánja ilyen. Lassítva 1,04-nél kezd rá, gyorsítva csak 1,65-nél hagyja abba. A 62. lap hengerhéja a statikus rokona.</p>
  <p>A linearizálás a kettőt nem különbözteti meg. Ugyanazt a határt adja, ugyanazzal a frekvenciával. Hogy szelíd vagy veszélyes, azt a nemlineáris tagok döntik el, tehát mérni vagy szimulálni kell.</p>
  <p class="takeaway"><b>Mérnökszemmel</b>A veszélyes esetben a lineáris határ nem biztonságos érték. Alatta is van olyan lökés, amely elég. A 100 százalékhoz itt nem lehet közel tervezni.</p>
  <span class="folio">147</span>
</section>

<section class="pg chap" data-name="Mekkora szélnél indul?">
  <p class="kicker">mérnöki kitérő, galoppozás</p>
  <h2>Mekkora szélnél indul?</h2>
  <p class="dropcap">Mozogjon a szelvény $\dot y$ sebességgel lefelé. A szelet ekkor kissé alulról érzi, és ha a formája olyan, ez az erő tovább nyomja lefelé. Kerek szelvénynél nem, négyzetesnél igen.</p>
  <figure class="fig">${haromsz}<figcaption>A látszólagos szél szöge α, és tg α = ẏ/U. Az erő ettől a szögtől függ.</figcaption></figure>
  <p>Kis szögre az erő $\tfrac12\rho U^2h\cdot a_G\,\dot y/U,$ vagyis negatív csillapítás. A határ ott van, ahol felemészti a szerkezetét:</p>
  <div class="formula">$$v_{CG}=\frac{4\,m\,\zeta\,\omega}{\rho\,h\,a_G}=\frac{2\,Sc}{a_G}\,n_1 h$$</div>
  <p>A jobb oldali alak az EN 1991-1-4 E.2.2 szakaszának (E.18) képlete, $Sc=4\pi\zeta m/(\rho h^2)$ a Scruton-szám. A szabvány $v_{CG}>1{,}25\,v_m$ feltételt ír elő. Az $a_G$ az E.7 táblázatból jön, ismeretlen szelvénynél 10.</p>
  <p><b>Példa.</b> 100×4-es zárt acélszelvény, 11,9 kg/m, 2 Hz, 0,3 százalék csillapítás. Parkinson és Smith szélcsatornás mérése szerint négyzetre $a_G=2{,}69.$ Ebből $v_{CG}=5{,}3$ m/s, azaz 19 km/h. A szabvány óvatos 10-es értékével 1,4 m/s volna. Karcsú, gyengén csillapított szelvénynél ez nem elméleti kérdés. Méretezéshez a táblázat értékét használd, ne a példáét.</p>
  <span class="folio">148</span>
</section>

<section class="pg chap" data-name="8.4 · Ciklusok, amelyek összeérnek">
  <p class="kicker">8.4, ciklusok nyereg–csomó bifurkációja</p>
  <h2>Ciklusok, amelyek összeérnek</h2>
  <p class="dropcap">A mért légerő nem marad arányos a szöggel. Előbb gyengül, aztán megint megerősödik, végül leesik. Parkinson és Smith hetedfokú polinommal írta le, és ebből furcsa görbe jön ki.</p>
  <figure class="fig">${sgorbe}<figcaption>Négyzetes szelvény, kvázistatikus számítás. Az 1 az előző lap határsebessége. A satírozott sávban két stabil rezgés van.</figcaption></figure>
  <p>Az indulás szelíd. 1,84-nél azonban a kis ciklus összeér egy instabillal, és mindkettő eltűnik. A rezgés felugrik a nagy ágra. Visszafelé a nagy ciklus jár ugyanígy, 1,24-nél. Ugyanaz történik, mint a halaknál az 54. lapon, csak itt fixpontok helyett egész rezgések tűnnek el.</p>
  <table class="mtab">
    <tr><th>A 148. lap szelvénye</th><th>Szél, m/s</th><th>Kilengés, cm</th></tr>
    <tr><td>elindul</td><td class="n">5,3</td><td class="n">0</td></tr>
    <tr><td>felugrik</td><td class="n">9,8</td><td class="n">12 → 21</td></tr>
    <tr><td>visszafelé lezuhan</td><td class="n">6,6</td><td class="n">13 → 4</td></tr>
  </table>
  <p>Aki 9 m/s-nál 8,5 centis lengést mér, joggal gondolhatja, hogy 10 m/s-nál 10 lesz. 22 lesz. A számítás azt feltételezi, hogy a szelvény minden pontja együtt mozog, és az örvényleválás üteme messze van a sajátfrekvenciától. Itt messze van, az 1,7 m/s-nál okozna gondot.</p>
  <span class="folio">149</span>
</section>

<section class="pg chap" data-name="8.4 · Hogyan tűnhet el egy ciklus?">
  <p class="kicker">8.4, globális bifurkációk</p>
  <h2>Hogyan tűnhet el egy ciklus?</h2>
  <p class="dropcap">Összezsugorodhat egy ponttá, összeérhet egy másik ciklussal. Van még két módja, és mindkettőnél egy fixpont állja el az útját.</p>
  <figure class="fig">${hurok}<figcaption>Motorral hajtott, csillapított inga. A két szélső nyereg ugyanaz a helyzet. A középső képen a pálya a nyeregből indul, és oda tér vissza.</figcaption></figure>
  <p>Ha a ciklus útjában megszületik egy fixpont, a pont nem ér körbe. Ha a ciklus egy már létező nyeregnek ütközik, ott örökre megakad. Ez a <i>homoklin</i> bifurkáció, és helyi vizsgálattal nem vehető észre. A nyereggel semmi nem történik, a pálya ér oda messziről.</p>
  <table class="mtab">
    <tr><th>Mi történik?</th><th>Kilengés</th><th>Egy kör ideje</th></tr>
    <tr><td>szelíd Hopf</td><td>$\sqrt\mu$ szerint nő</td><td>véges</td></tr>
    <tr><td>két ciklus összeér</td><td>rögtön nagy</td><td>véges</td></tr>
    <tr><td>fixpont születik az úton</td><td>rögtön nagy</td><td>$1/\sqrt\mu$ szerint elnyúlik</td></tr>
    <tr><td>nyeregnek ütközik</td><td>rögtön nagy</td><td>$\ln(1/\mu)$ szerint elnyúlik</td></tr>
  </table>
  <p>Ez a táblázat visszafelé használható a legjobban. Ha egy gép rezgése leálláskor egyre lassul, vagy éppen nem lassul, abból kiderül, melyikkel van dolgod.</p>
  <span class="folio">150</span>
</section>

<section class="pg chap" data-name="8.5 · A motor, amely nem akar leállni">
  <p class="kicker">8.5, a hajtott inga hiszterézise</p>
  <h2>A motor, amely nem akar leállni</h2>
  <p class="dropcap">A 84. lapon a motoros inga csillapítása olyan erős volt, hogy a tehetetlenséget elhagytuk. Tegyük vissza.</p>
  <div class="formula">$$\ddot\theta+\alpha\,\dot\theta+\sin\theta=\gamma$$</div>
  <figure class="fig">${hajtott}<figcaption>α = 0,3. A satírozott sávban áll is, forog is, attól függően, honnan jött.</figcaption></figure>
  <p>Álló helyzetből $\gamma=1$ kell az induláshoz, ennyi a legnagyobb súlynyomaték. Ha viszont már forog, a lendülete átviszi a holtponton, és a nyomaték egészen 0,37-ig csökkenthető. Ott ütközik a nyeregnek, ez az előző lap középső képe.</p>
  <p>A megállás előtt a kör ideje nyúlik, de csak logaritmus szerint. Ha a nyomaték 0,1-del van a határ fölött, egy kör 4,4 időegység, ha 0,001-del, akkor 10,0. Százszor közelebb, és alig több mint kétszeres. Leállás előtt tehát ne várj feltűnő lassulásra.</p>
  <p>Kis csillapításra a megállás határa közelítőleg $4\alpha/\pi,$ itt 0,38. A Josephson-átmenetnél ugyanez a hurok az áram–feszültség görbén mérhető.</p>
  <p class="takeaway"><b>Ismerős a műhelyből</b>A nehezen induló, de könnyen járó gép nem hibás. Két stabil állapota van.</p>
  <span class="folio">151</span>
</section>

<section class="pg chap" data-name="8.3 · Az óra, amit nem hittek el">
  <p class="kicker">8.3, kémiai rezgések</p>
  <h2>Az óra, amit nem hittek el</h2>
  <p class="dropcap">Borisz Belouszov az 1950-es években olyan oldatot kevert, amely percenként színt váltott, oda és vissza. A cikkét elutasították azzal, hogy ilyen nem lehet, egy reakció az egyensúly felé halad. Haladt is, csak közben ütemesen.</p>
  <p>Egy későbbi, jóval egyszerűbb reakcióra Lengyel István és munkatársai két egyenletet adtak meg. Az $x$ a jodid, az $y$ a klorit mennyiségével arányos:</p>
  <div class="formula">$$\dot x=a-x-\frac{4xy}{1+x^2},\qquad \dot y=b\,x\Bigl(1-\frac y{1+x^2}\Bigr)$$</div>
  <figure class="fig">${kemia}<figcaption>a = 10, b = 2. A ciklus, amelyre minden indítás rásimul.</figcaption></figure>
  <p>Ha $a=10,$ a határ $b=3{,}5.$ Fölötte az oldat megnyugszik, alatta ketyeg, a levezetés a 155. lapon van. A $b=3{,}4$ mellett még csak 1,55 és 2,41 között jár az $x,$ 3-nál már 1,07 és 2,79 között. Szelíd kezdet.</p>
  <p>Az ellenérv egyébként félig igaz volt. Zárt edényben a végén tényleg egyensúly lesz, a rezgés csak addig tart, amíg van miből. Az energiamérleg itt sem alku tárgya.</p>
  <span class="folio">152</span>
</section>

<section class="pg chap" data-name="8.6 · Két ütem egyszerre">
  <p class="kicker">8.6, kváziperiodikus mozgás</p>
  <h2>Két ütem egyszerre</h2>
  <p class="dropcap">A valódi vezeték nemcsak fel-le leng, hanem oldalra is, más ütemben. Két fázis van, két szög. Két szög együtt egy négyzet, amelynek szemközti szélei össze vannak varrva, tehát egy <i>tórusz</i>, úszógumi.</p>
  <figure class="fig">${torusz}<figcaption>Aki a négyzet szélén kimegy, a szemközti oldalon jön vissza. Vízszintesen az egyik, függőlegesen a másik fázis.</figcaption></figure>
  <p>Ha a két frekvencia aránya tört, például 3 : 2, a vonal egyszer bezárul, a mozgás ismétli önmagát. Ha nem tört, soha nem zárul be, és idővel a négyzet minden pontjához tetszőlegesen közel jut. Ez a <i>kváziperiodikus</i> mozgás.</p>
  <p>Ránézésre rendetlen, de nem káosz. Két közeli indítás közeli marad, bármeddig vársz. Mérésnél a spektrum megkülönbözteti őket: itt éles csúcsok vannak, a két frekvenciánál és azok kombinációinál. A káosz spektruma széles.</p>
  <p>Ha a két lengés hat egymásra, a törtarány könnyen beáll magától, mint a futóknál a 88. lapon. Ezért gyanús, ha két elvileg független frekvencia aránya túl szép.</p>
  <span class="folio">153</span>
</section>

<section class="pg chap" data-name="8.7 · Villanófényben">
  <p class="kicker">8.7, Poincaré-leképezés</p>
  <h2>Villanófényben</h2>
  <p class="dropcap">A teljes pálya gyakran több, mint amennyi kell. Húzz egy vonalat keresztbe, és csak azt jegyezd fel, hol metszi a pálya. A mozgásból számok sorozata lesz.</p>
  <figure class="fig">${strobo}<figcaption>Van der Pol-egyenlet. Jobbra a lépcső ugyanazokat az áthaladásokat követi, a görbét a 137. lap képletéből számolva.</figcaption></figure>
  <p>A szabály, amely a mostani áthaladásból a következőt adja, a <i>Poincaré-leképezés</i>. A ciklus ennek fixpontja: ahova visszaér, ott volt. A stabilitása a görbe meredekségén múlik. Ha 1-nél kisebb, az eltérés körönként ennyiszeresére csökken.</p>
  <p>Az egyszerű csillapított rezgésnél ez a szorzó $e^{-2\pi\zeta},$ vagyis a 101. lap táblázata: 5 százaléknál 0,73. A van der Pol-egyenletnél $\mu=0{,}1$ mellett $e^{-2\pi\mu}=0{,}53.$ Négy kör után a zavarnak 8 százaléka marad.</p>
  <p class="takeaway"><b>Miért kell ez később?</b>Egy háromváltozós áramlásból síkbeli pontsorozat lesz, amit már le tudunk rajzolni. A káoszt a következő fejezetekben így fogjuk meg.</p>
  <span class="folio">154</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (8. fejezet)">
  <p class="kicker">8. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Hol indul a kémiai óra?</b> A 152. lap fixpontja $x=a/5=2,$ $y=1+x^2=5.$ A Jacobi-mátrix ott $\begin{pmatrix}7/5&-8/5\\8b/5&-2b/5\end{pmatrix}.$ A nyom $1{,}4-0{,}4b,$ nulla, ha $b=3{,}5.$ A determináns $2b=7,$ pozitív, tehát Hopf-határ. A körfrekvencia $\sqrt7=2{,}65,$ egy kör 2,37 időegység.</li>
    <li><b>Mennyi csillapítás kell a szelvénynek?</b> A 148. lap szelvénye 20 m/s átlagszélben áll. A feltétel $v_{CG}\ge1{,}25\cdot20=25$ m/s. A határ a csillapítással arányos, 0,3 százaléknál 5,3 m/s, ezért $\zeta\ge0{,}3\cdot25/5{,}34=1{,}4$ százalék kell. Hegesztett acélnál ez magától nincs meg. Marad a hangolt lengéscsillapító, a nagyobb merevség vagy egy másik keresztmetszet.</li>
    <li><b>Milyen úton áll le?</b> Egy gép rezgése leálláskor lassul. A paraméter határtól mért távolságát negyedére csökkentve egy kör ideje kétszeresére nő. A 150. lap táblázatából ez az $1/\sqrt\mu,$ tehát fixpont született a ciklus útjában. Logaritmusnál minden negyedelés ugyanannyi időt adna hozzá, nem ugyanannyiszorosára növelné.</li>
  </ol>
  <p class="takeaway"><b>Sorrend</b>Előbb a lineáris határ, az olcsó. Aztán a nemlineáris tag előjele, mert az dönti el, szabad-e a közelébe menni.</p>
  <span class="folio">155</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 8. fejezet">
  <p class="kicker">8. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Két romlás.</b> Merevség fogy el: kitérés. Csillapítás fogy el: rezgés.</li>
    <li><b>Szelíd Hopf.</b> A kilengés a határtól négyzetgyökösen nő, és visszafelé ugyanott múlik el.</li>
    <li><b>Veszélyes Hopf.</b> Ugrás, hiszterézis, és a határ alatt is van elég nagy lökés.</li>
    <li><b>Ciklusok párban.</b> Két rezgés összeérhet és eltűnhet, mint két fixpont.</li>
    <li><b>Homoklin.</b> A ciklus nyeregnek ütközik. Helyi vizsgálat nem mutatja meg.</li>
    <li><b>Leképezés.</b> Ciklus helyett fixpont, áramlás helyett pontsorozat.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Miért nem galoppozik a jégmentes, kör keresztmetszetű vezeték? Mit érez belőle a szél, ha lefelé mozog?</li>
      <li>A 148. lap szelvényét kétszer olyan nehézre cseréled, a frekvencia és a csillapítás marad. Mennyi lesz a határsebesség?</li>
      <li>Két lengés frekvenciája 1,00 és 1,41 Hz. Mérésből el tudod-e dönteni, hogy az arányuk tört-e?</li>
    </ol>
  </div>
  <span class="folio">156</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (8. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a négyzetes szelvény a szélben. Jobbra a 149. lap görbéje, rajta egy pont mutatja, hol tart most a kilengés. Alul a mozgás az időben. A valódi rezgés lassabban nőne fel, itt felgyorsítottuk.</p>
  <ol class="steps">
    <li><b>Határ alatt.</b> Lökd meg. Elhal, bármekkorát lökesz rajta.</li>
    <li><b>Szelíd ág.</b> 1,2-es szélnél a rezgés magától megjelenik, és kicsi marad.</li>
    <li><b>Kis lökés, nagy lökés.</b> 1,6-nál mindkettőt próbáld ki. Két különböző nagyságú rezgés, ugyanabban a szélben.</li>
    <li><b>Emeld a szelet</b> lassan 1,84 fölé, és nézd az ugrást. Aztán vidd vissza. A pont a felső ágon marad, egészen 1,24-ig.</li>
    <li><b>Önműködő szél.</b> Ugyanez magától, fel és le. A nyoma kirajzolja a hurkot.</li>
  </ol>
  <p>A kijelző a 148. lap szelvényére váltja át a számokat, méter per másodpercben és centiméterben.</p>
  <p class="takeaway"><b>Figyeld a késést</b>Önműködő szélnél a pont láthatóan lemarad a görbétől. A határ közelében minden lassan áll be, és a szél nem vár.</p>
  <span class="folio">157</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Szélcsatorna">
  <div class="demo-head"><h3>Szélcsatorna</h3><span>emeld a szelet, aztán vidd vissza</span></div>
  <div class="demo" data-demo="strogatz-h">
    <div class="dcv"><canvas aria-label="Balra szélben lengő négyzetes szelvény, jobbra a kilengés a szélsebesség függvényében a pillanatnyi állapottal, alul a mozgás az időben"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész esetek és lökések">
        <button class="chip on" type="button" data-preset="1.2">Szelíd ág</button>
        <button class="chip" type="button" data-preset="0.8">Határ alatt</button>
        <button class="chip" type="button" data-preset="1.6">Két rezgés</button>
        <button class="chip" type="button" data-lok="kis">Kis lökés</button>
        <button class="chip" type="button" data-lok="nagy">Nagy lökés</button>
        <button class="chip" type="button" data-auto aria-pressed="false">Önműködő szél</button>
      </div>
      <div class="rowc"><label for="sq-u">szél / határ</label><input id="sq-u" type="range" data-k="u" min="0.5" max="2.6" step="0.01" value="1.2"><span class="val" data-v="u">1,20</span></div>
      <div class="readout"><span>szél: <b data-m>—</b></span><span>kilengés: <b data-c>—</b></span><span><b data-a>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Kvázistatikus modell, Parkinson és Smith mért együtthatóival. Folytonos ág: stabil, szaggatott: instabil.</p>
  <span class="folio">158</span>
</section>
`,8);
}
