'use strict';
/* Kvintesszencia: főoldal (porfelhő), könyvnyitás, lapozható olvasó. */
{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
const VERZIO='0.52.0',ROM=['I','II','III','IV','V','VI','VII'],p2=n=>String(n).padStart(2,'0');
const KV=window.KV={VERZIO,colors:{ink:'#f6f1e7',mut:'#b9c3dc',gold:'#ffc24a',gold2:'#ffc24a',seal:'#ff6a50',paper:'#0a0c12'},isMobile:()=>matchMedia('(max-width:820px)').matches};
const PECSET=(c='#8c1d1d',cls='')=>`<svg class="pecset ${cls}" viewBox="0 0 50 50" aria-hidden="true"><path d="M25 3c4 0 6 2 9 2s8-1 9 3-2 5-2 8 3 5 3 9-3 5-3 9 1 7-3 9-5-1-9 1-5 4-9 4-5-3-9-4-5 2-9-1-2-5-2-9-3-5-3-9 3-5 3-9-1-5 2-8 5 1 9-2 5-3 8-3z" fill="${c}"/><path d="M12 13c5-5 13-7 21-5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/><circle cx="25" cy="25" r="15.5" fill="none" stroke="#f3dcb4" stroke-opacity=".75"/><text x="25" y="31" text-anchor="middle" font-family="Cinzel,serif" font-size="17" font-weight="600" fill="#f7e8cf">Q</text></svg>`;
const DISZ='<svg class="disz" viewBox="0 0 220 12" fill="none" aria-hidden="true"><path d="M0 6h92M128 6h92" stroke="currentColor"/><path d="M110 1l6 5-6 5-6-5z" fill="currentColor"/><path d="M97 6h4M119 6h4" stroke="currentColor" stroke-width="2"/></svg>';

/* ── képletek ── */
const tex=(s,d)=>{try{return katex.renderToString(s,{displayMode:!!d,throwOnError:false,strict:false})}catch{return`<code>${s}</code>`}};
const math=r=>{if(r&&window.renderMathInElement)renderMathInElement(r,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false,strict:false})};

/* ── kísérletek: vászon, fényudvar, nyilvántartás ── */
const bufs=[0,1].map(()=>document.createElement('canvas'));
const fenyudvar=cv=>{let src=cv;[6,3].forEach((q,i)=>{const c=bufs[i],w=Math.max(8,Math.round(src.width/q)),h=Math.max(8,Math.round(src.height/q));if(c.width!==w||c.height!==h){c.width=w;c.height=h}const x=c.getContext('2d');x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,h);src=c});
 const g=cv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.imageSmoothingQuality='high';g.globalAlpha=.22;g.drawImage(bufs[0],0,0,cv.width,cv.height);g.globalAlpha=.5;g.drawImage(bufs[1],0,0,cv.width,cv.height);g.restore()};
/* a kísérlet minden rajzolás elején hívja; a fényudvar a rajzolás után, mikrofeladatban kerül rá */
KV.fit=cv=>{const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth||1,h=cv.clientHeight||1,W=Math.round(w*d),H=Math.round(h*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const ctx=cv.getContext('2d');ctx.setTransform(d,0,0,d,0,0);if(w>8&&h>8&&cv.isConnected)queueMicrotask(()=>fenyudvar(cv));return{ctx,w,h}};
KV.onResize=(el,cb)=>new ResizeObserver(cb).observe(el);
const reg={};KV.reg=(n,f)=>{reg[n]=f};
const demok=r=>$$('[data-demo]',r).forEach(e=>{const f=reg[e.dataset.demo];if(f&&!e.dataset.kesz){e.dataset.kesz=1;try{f(e)}catch(x){console.error('kísérlet:',e.dataset.demo,x)}}});

/* ── lapok betöltése kötetenként ── */
const lapok={};KV.lapok=(id,html,fejezet=1)=>{(lapok[id]??=[])[fejezet]=html};
const tolt=u=>new Promise((ok,no)=>{if($(`script[src="${u}"]`))return ok();const s=document.createElement('script');s.src=u;s.async=false;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
const SZKRIPT={schroeder:['assets/abra.js','konyvek/schroeder.js','konyvek/schroeder-2.js','konyvek/schroeder-3.js','assets/demo-schroeder-1.js','assets/demo-schroeder-2.js','assets/demo-schroeder-3.js'],strang:['assets/abra.js','konyvek/strang.js','konyvek/strang-2.js','konyvek/strang-3.js','konyvek/strang-4.js','assets/demo-01.js'],mackay:['assets/abra.js','konyvek/mackay.js','konyvek/mackay-2.js','konyvek/mackay-3.js','konyvek/mackay-4.js','konyvek/mackay-5.js','konyvek/mackay-6.js','konyvek/mackay-7.js','assets/demo-mackay-1.js','assets/demo-mackay-2.js','assets/demo-mackay-3.js','assets/demo-mackay-4.js','assets/demo-mackay-5.js','assets/demo-mackay-6.js','assets/demo-mackay-7.js'],docarmo:['assets/abra.js','konyvek/docarmo.js','konyvek/docarmo-2.js','konyvek/docarmo-3.js','konyvek/docarmo-4.js','konyvek/docarmo-5.js','assets/demo-docarmo-1.js','assets/demo-docarmo-2.js','assets/demo-docarmo-3.js','assets/demo-docarmo-4.js','assets/demo-docarmo-5.js'],kittel:['assets/abra.js','konyvek/kittel.js','konyvek/kittel-2.js','konyvek/kittel-3.js','konyvek/kittel-4.js','konyvek/kittel-5.js','konyvek/kittel-6.js','konyvek/kittel-7.js','assets/demo-kittel-1.js','assets/demo-kittel-2.js','assets/demo-kittel-3.js','assets/demo-kittel-4.js','assets/demo-kittel-5.js','assets/demo-kittel-6.js','assets/demo-kittel-7.js'],strogatz:['assets/abra.js','konyvek/strogatz.js','konyvek/strogatz-2.js','konyvek/strogatz-3.js','konyvek/strogatz-4.js','konyvek/strogatz-5.js','konyvek/strogatz-6.js','konyvek/strogatz-7.js','konyvek/strogatz-8.js','konyvek/strogatz-9.js','konyvek/strogatz-10.js','konyvek/strogatz-11.js','konyvek/strogatz-12.js','assets/demo-strogatz.js','assets/demo-strogatz-2.js','assets/demo-strogatz-3.js','assets/demo-strogatz-4.js','assets/demo-strogatz-5.js','assets/demo-strogatz-6.js','assets/demo-strogatz-7.js','assets/demo-strogatz-8.js','assets/demo-strogatz-9.js','assets/demo-strogatz-10.js','assets/demo-strogatz-11.js','assets/demo-strogatz-12.js']};
const nyitolap=(k,i)=>`<section class="pg tp" data-name="Címlap">${SARKANY.svg('viz')}${PECSET(k.gerinc,'nagy')}<p class="tp-n">${ROM[i]}. kötet · ${k.targy}</p><h2>${k.cim}</h2><p class="tp-sub">${k.szerzo}<br><i>${k.eredeti}</i> nyomán</p>${DISZ}<blockquote>„${k.mondat}”<cite>a kötet vezérmondata</cite></blockquote><span class="folio">1</span></section>
<section class="pg info-page" data-name="A könyvről"><h2 class="btitle">A könyvről</h2><p class="borig">${k.szerzo}: ${k.eredeti} (${k.forras})</p><p class="bdesc dropcap">${k.leiras||k.lead}</p><div class="kulcs">${tex(k.eq,true)}</div><div class="topics">${k.cimkek.map(c=>`<span>${c}</span>`).join('')}</div>
${k.kesz?`<ul class="mini-toc${k.kesz.length>6?" sok":""}">${k.kesz.map((c,n)=>`<li><button type="button" data-goto="${c[1]}"><span class="n">${n+1}</span><span>${c[0]}</span><span class="dots"></span><span class="pgno">${c[1]*2+1}. lap</span></button></li>`).join('')}</ul>${k.tema?.length>k.kesz.length?`<p class="terv">Készülő fejezetek:</p><ol class="tema" start="${k.kesz.length+1}">${k.tema.slice(k.kesz.length).map(c=>`<li>${c}</li>`).join('')}</ol>`:''}`:`<p class="terv">Készülő kötet. A forráskönyv témái:</p><ol class="tema">${k.tema.map(c=>`<li>${c}</li>`).join('')}</ol>`}<span class="folio">2</span></section>`;

/* ── olvasó ── */
const O={idx:0,lap:[],busy:false,k:null};const olv=$('#olvaso'),book=$('#book'),L=$('#pgLeft'),Rr=$('#pgRight'),ff=$('#ff'),fb=$('#fb');
const ures=()=>{const d=document.createElement('section');d.className='pg ures';d.innerHTML=SARKANY.svg('viz');return d};
/* a lap mindig kifér: ha kell, arányosan kisebb lesz */
const illeszt=p=>{if(!p||!p.classList||p.classList.contains('demo-page')||p.classList.contains('ures'))return;p.style.zoom='';if(KV.isMobile())return;let z=1;for(let i=0;i<9&&p.scrollHeight>p.clientHeight+1;i++){z*=Math.max(.9,Math.sqrt(p.clientHeight/p.scrollHeight));if(z<.62){z=.62;p.style.zoom=z;break}p.style.zoom=z}};
const masol=n=>{const c=n.cloneNode(true),a=$$('canvas',n),b=$$('canvas',c);a.forEach((s,i)=>{b[i].width=s.width;b[i].height=s.height;s.width&&b[i].getContext('2d').drawImage(s,0,0)});$$('input',n).forEach((s,i)=>$$('input',c)[i].value=s.value);return c};
const n=()=>Math.ceil(O.lap.length/2),L_=i=>O.lap[2*i]||ures(),R_=i=>O.lap[2*i+1]||ures();
const tesz=(h,p)=>{h.replaceChildren(p);illeszt(p)};
function rajz(){tesz(L,L_(O.idx));tesz(Rr,R_(O.idx));const a=O.idx*2+1,b=Math.min(a+1,O.lap.length);$('#count').textContent=`${a<b?`${a}–${b}`:a} / ${O.lap.length}`;$('#hol').textContent=L_(O.idx).dataset.name||'';$('#prev').disabled=O.idx===0;$('#next').disabled=O.idx>=n()-1;
 if(O.k)history.replaceState(null,'',O.idx?`#${O.k.id}-${O.idx+1}`:`#${O.k.id}`);if(KV.isMobile())olv.scrollTop=0}
function lapoz(d){const c=O.idx+d;if(O.busy||c<0||c>=n())return;if(KV.isMobile()||REDUCED){O.idx=c;return rajz()}O.busy=true;
 if(d>0){ff.replaceChildren(masol(R_(O.idx)));fb.replaceChildren(masol(L_(c)));book.className='book3d flipping';illeszt(fb.firstElementChild);tesz(Rr,R_(c))}
 else{fb.replaceChildren(masol(L_(O.idx)));ff.replaceChildren(masol(R_(c)));book.className='book3d flipping vissza';illeszt(ff.firstElementChild);tesz(L,L_(c))}
 let kesz=false;const flp=$('.flipper'),vege=()=>{if(kesz)return;kesz=true;flp.removeEventListener('animationend',onEnd);O.idx=c;rajz();book.className='book3d';ff.replaceChildren();fb.replaceChildren();O.busy=false};
 const onEnd=e=>{if(e.target===flp&&e.animationName==='lapoz')vege()};flp.addEventListener('animationend',onEnd);setTimeout(vege,1050)}
function ugrik(i){if(O.busy||i===O.idx||i<0||i>=n())return;O.busy=true;book.classList.add('valt');setTimeout(()=>{O.idx=i;rajz();book.classList.remove('valt');O.busy=false},REDUCED?0:220)}
$('#next').onclick=()=>lapoz(1);$('#prev').onclick=()=>lapoz(-1);$('#tart').onclick=()=>ugrik(0);
olv.addEventListener('click',e=>{const g=e.target.closest('[data-goto]');if(g)ugrik(+g.dataset.goto)});
let tx=null;book.addEventListener('pointerdown',e=>{tx=e.target.closest('input,button,canvas')?null:e.clientX});book.addEventListener('pointerup',e=>{if(tx===null)return;const d=e.clientX-tx;tx=null;if(Math.abs(d)>70&&!String(getSelection()))lapoz(d<0?1:-1)});
/* újraillesztés: ablakméretezéskor, és amikor megérkezik egy betűtípus (közvetlen linknél a lap előbb kész, mint a betűk) */
const ujra=()=>{if(O.k&&!O.busy)[L,Rr].forEach(h=>illeszt(h.firstElementChild))};addEventListener('resize',ujra);document.fonts?.addEventListener?.('loadingdone',ujra);

/* ── könyvnyitás: por → sárkány → borító → lapok ── */
const bor=$('#borito-lap');let ora=[];const var_=(ms,f)=>ora.push(setTimeout(f,REDUCED?0:ms)),torol=()=>{ora.forEach(clearTimeout);ora=[]};
const boritoHtml=(k,i)=>`<div class="bookwrap"><div class="cbook" style="--gerinc:${k.gerinc}"><div class="cbook-pages"></div><div class="cbook-spine"></div><div class="cbook-inside">${SARKANY.svg('viz')}</div><div class="cbook-front"><div class="cf-frame"><span class="cf-kicker">Kvintesszencia</span>${EMBLEMA(k.alak)}<div><div class="cf-title">${k.cim}</div><p class="cf-sub">${k.szerzo} nyomán</p></div>${PECSET(k.gerinc)}</div><span class="cf-shine"></span></div></div></div>`;
async function betolt(i){const k=KONYVEK[i];if(k.kesz)await Promise.all((SZKRIPT[k.id]||[]).map(tolt));const t=document.createElement('template');t.innerHTML=nyitolap(k,i)+(lapok[k.id]||[]).join('');O.lap=[...t.content.children];O.lap.forEach(p=>{demok(p);math(p)});O.k=k;O.i=i}
async function nyit(i,lap=0,film=true){if(O.nyilik)return;O.nyilik=true;torol();const k=KONYVEK[i];
 try{await betolt(i)}catch(e){console.error(e);O.nyilik=false;$('#hiba').textContent='A kötet lapjai nem töltődtek be. Frissítsd az oldalt.';return}
 O.idx=Math.max(0,Math.min(lap,n()-1));O.vege=()=>{torol();document.body.className='olvas';olv.hidden=false;bor.className='borito-lap';bor.innerHTML='';rajz();TER.active(false);TER.tempo(2.1);O.nyilik=false;O.vege=null;document.title=`${k.cim} · Kvintesszencia`;olv.focus({preventScroll:true})};
 $('#konyvcim').textContent=k.cim;olv.style.setProperty('--gerinc',k.gerinc);
 if(!film||REDUCED)return O.vege();olv.hidden=true;
 document.body.className='nyilik';TER.active(true);TER.tempo(1.5);TER.dim(1);TER.offset(0,.02);TER.zoom(KV.isMobile()?8.4:6.1);TER.shape(8);
 bor.innerHTML=boritoHtml(k,i);
 var_(2350,()=>{bor.className='borito-lap be';TER.offset(0,.16);TER.dim(.62)});
 var_(4300,()=>{bor.className='borito-lap be nyit'});
 var_(5150,()=>{olv.hidden=false;rajz();olv.classList.add('beuszik');document.body.classList.add('fed')});
 var_(5900,()=>{olv.classList.remove('beuszik');O.vege()})}
/* kattintás vagy billentyű átugorja a nyitó képsort */
const atugrik=()=>{if(O.nyilik&&O.vege&&document.body.classList.contains('nyilik'))O.vege()};bor.onclick=atugrik;$('#ugrom').onclick=atugrik;
function zar(gorget=true){torol();const i=O.i;O.k=null;O.nyilik=false;O.vege=null;olv.hidden=true;olv.classList.remove('beuszik');bor.className='borito-lap';bor.innerHTML='';document.body.className='';document.title='Kvintesszencia';TER.zoom(7.4);TER.active(true);L.replaceChildren();Rr.replaceChildren();drive();if(gorget&&i!==undefined){$(`#kotet-${KONYVEK[i].id}`).scrollIntoView({behavior:'instant'});drive()}}
$$('[data-haza]').forEach(b=>b.onclick=()=>{location.hash=O.i!==undefined?`kotet-${KONYVEK[O.i].id}`:'kezdet'});

/* ── főoldal ── */
$('#kotetek').innerHTML=KONYVEK.map((k,i)=>`<section class="jel g" id="kotet-${k.id}" data-shape="${k.alak}"><p class="szam">${ROM[i]}. kötet · ${k.targy}</p><h2 class="nagycim">${k.cim}</h2><p class="nyoman">${k.szerzo}: <i>${k.eredeti}</i></p><div class="glyph">${tex(k.eq)}</div><p class="lead">${k.lead}</p><div class="sor"><button class="nyito" type="button" data-nyit="${i}">Kinyitom</button><span class="allapot">${k.kesz?`${k.kesz.length} fejezet, ${k.lapszam} lap`:'Készül: címlap és témák'}</span></div><p class="cap">${k.felirat}</p></section>`).join('');
$('#nums').innerHTML=KONYVEK.map((k,i)=>`<a href="#kotet-${k.id}" title="${k.cim}" aria-label="${ROM[i]}. kötet: ${k.cim}">${ROM[i]}</a>`).join('');
$('#kezdet .sarkanyhely')?.remove();
document.addEventListener('click',e=>{const b=e.target.closest('[data-nyit]');if(!b)return;const i=+b.dataset.nyit;history.pushState(null,'','#'+KONYVEK[i].id);nyit(i)});
function drive(){if(O.k||O.nyilik)return;const vh=innerHeight,m=KV.isMobile();let hit=null;for(const e of $$('.jel')){const r=e.getBoundingClientRect();if(r.top<vh*.55&&r.bottom>vh*.45)hit=e}
 const vege=$('#atjarok').getBoundingClientRect().top;TER.active(vege>0);TER.zoom(7.4);TER.offset(m?0:.34,m?.34:0);if(!hit)return;TER.shape(+hit.dataset.shape);TER.dim(+(hit.dataset.dim||1));$$('#nums a').forEach((a,i)=>`kotet-${KONYVEK[i].id}`===hit.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
addEventListener('scroll',drive,{passive:true});addEventListener('resize',drive);

/* átjárók */
const PT=KONYVEK.map((_,i)=>{const a=-Math.PI/2+i*Math.PI*2/7;return[280+212*Math.cos(a),262+206*Math.sin(a)]});
$('#net').innerHTML=ATJAROK.map((h,i)=>{const[a,b]=[PT[h[0]],PT[h[1]]],d=`M${a}Q${(a[0]+b[0])/2*.55+126} ${(a[1]+b[1])/2*.55+118} ${b}`;return`<path data-i="${i}" d="${d}"/><path class="hit" data-i="${i}" d="${d}"/>`}).join('')+KONYVEK.map((k,i)=>`<a href="#kotet-${k.id}" aria-label="${k.cim}"><circle cx="${PT[i][0]}" cy="${PT[i][1]}" r="38"/><text x="${PT[i][0]}" y="${PT[i][1]+8}">${ROM[i]}</text></a>`).join('');
let bi=0;const hid=i=>{bi=(i+ATJAROK.length)%ATJAROK.length;const h=ATJAROK[bi];$$('#net path:not(.hit)').forEach((p,k)=>p.classList.toggle('on',k===bi));$$('#net a').forEach((a,k)=>a.classList.toggle('on',k===h[0]||k===h[1]));$('#hid').innerHTML=`<p class="szam">${KONYVEK[h[0]].cim} és ${KONYVEK[h[1]].cim}</p><h3>${h[2]}</h3>${tex(h[3],true)}<p>${h[4]}</p>`};
$('#net').addEventListener('click',e=>{const i=e.target.dataset?.i;if(i!==undefined)hid(+i)});$('#hprev').onclick=()=>hid(bi-1);$('#hnext').onclick=()=>hid(bi+1);hid(0);

/* óra, verzió, billentyűk, útvonal */
$$('.logo').forEach(e=>e.insertAdjacentHTML('afterbegin',PECSET()));$$('[data-verzio]').forEach(e=>e.textContent='v'+VERZIO);
const NAP=['vasárnap','hétfő','kedd','szerda','csütörtök','péntek','szombat'],tick=()=>{const d=new Date(),t=`${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;$$('[data-ora]').forEach(e=>e.textContent=e.dataset.ora==='teljes'?`${d.getFullYear()}. ${p2(d.getMonth()+1)}. ${p2(d.getDate())}., ${NAP[d.getDay()]} · ${t}`:t)};tick();setInterval(tick,1000);
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||''))return;if(O.nyilik){if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();atugrik()}return}if(!O.k)return;if(e.key==='ArrowRight'||e.key==='PageDown')lapoz(1);else if(e.key==='ArrowLeft'||e.key==='PageUp')lapoz(-1);else if(e.key==='Escape')$('[data-haza]').click()});
function ut(elso){const h=decodeURIComponent(location.hash.slice(1)),[a,b]=h.split('-'),i=KONYVEK.findIndex(k=>k.id===a);
 if(i>=0){const l=Math.max(0,(parseInt(b)||1)-1);if(O.k&&O.i===i)ugrik(l);else nyit(i,l,!elso&&!O.k)}else{if(O.k||O.nyilik)zar(false);const el=h&&document.getElementById(h);el?el.scrollIntoView({behavior:'instant'}):elso||scrollTo(0,0);drive()}}
addEventListener('hashchange',()=>ut(false));
/* a képsor nélküli teszthez és a hibakereséshez */
KV.allapot=()=>({kotet:O.k&&O.k.id,terjedelem:O.idx+1,osszes:n()});
TER.init($('#ter'));setInterval(drive,500);ut(true);drive()}
