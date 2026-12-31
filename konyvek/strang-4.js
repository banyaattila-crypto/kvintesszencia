'use strict';
/* II. kötet (Strang), 4. fejezet: Az ortogonalitás (mély, tanító változat, 26 lap: 87–112. lap).
   Az ábrák a képletekből számolódnak; a számszámítások ellenőrzése: teszt/szamok/strang.py. */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`;
const ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const nyil=(x1,y1,x2,y2,sz='#8c1d1d',w=2)=>{
 const ang=Math.atan2(y2-y1,x2-x1),h=6.5;
 const p1x=x2-h*Math.cos(ang-.42),p1y=y2-h*Math.sin(ang-.42);
 const p2x=x2-h*Math.cos(ang+.42),p2y=y2-h*Math.sin(ang+.42);
 return`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" style="fill:none;stroke:${sz};stroke-width:${w}"/><path d="M${p1x.toFixed(1)} ${p1y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${p2x.toFixed(1)} ${p2y.toFixed(1)}" style="fill:none;stroke:${sz};stroke-width:${Math.max(1.5,w-.2)}"/>`;
};
/* derékszögjel a (px,py) csúcsban az egységnyi (ux,uy) és (vx,vy) irányok között */
const der=(px,py,ux,uy,vx,vy,s=8)=>{
 const ax=px+ux*s,ay=py+uy*s,bx=ax+vx*s,by=ay+vy*s,cx=px+vx*s,cy=py+vy*s;
 return`<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}L${cx.toFixed(1)} ${cy.toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>`;
};

/* 87. lap: nyitó – merőlegesség és vetítés */
const nyito=(()=>{
 const s1=17,ox1=102,oy1=120,X1=x=>ox1+x*s1,Y1=y=>oy1-y*s1;
 const u1x=3/Math.sqrt(10),u1y=-1/Math.sqrt(10),v1x=-1/Math.sqrt(10),v1y=-3/Math.sqrt(10);
 const s2=11.5,ox2=282,oy2=126,X2=x=>ox2+x*s2,Y2=y=>oy2-y*s2;
 const lx0=X2(-1.2),ly0=Y2(-0.4),lx1=X2(12.5),ly1=Y2(12.5/3);
 return svg('Balra két merőleges vektor, jobbra egy vektor vetítése egy egyenesre',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'MERŐLEGESEK')}${cim(259,'VETÍTÉS EGYENESRE')}`+
  `<path class="fax faxa" d="M26 ${oy1}H220"/><path class="fax faxa" d="M${ox1} 135V34"/>`+
  `${nyil(ox1,oy1,X1(3),Y1(1),'#8c1d1d',2.2)}${nyil(ox1,oy1,X1(-1),Y1(3),'#a87420',2.2)}`+
  `${der(ox1,oy1,u1x,u1y,v1x,v1y,8.5)}`+
  `${fl(X1(3)+6,Y1(1)+4,'a = (3, 1)')}${fl(X1(-1)-6,Y1(3)+2,'b = (−1, 3)','end')}${ft(ox1+14,oy1-18,'a·b = 0')}`+
  `<path d="M${lx0.toFixed(1)} ${ly0.toFixed(1)}L${lx1.toFixed(1)} ${ly1.toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1.4"/>`+
  `${nyil(ox2,oy2,X2(4),Y2(8),'#a87420',2.2)}`+
  `<path d="M${X2(4).toFixed(1)} ${Y2(8).toFixed(1)}L${X2(6).toFixed(1)} ${Y2(2).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/>`+
  `${nyil(ox2,oy2,X2(6),Y2(2),'#8c1d1d',2.2)}`+
  `${der(X2(6),Y2(2),-u1x,-u1y,-v1x,v1y,8)}`+
  `${fl(X2(4)-8,Y2(8)+4,'b','end')}${fl(X2(6)+6,Y2(2)+13,'p')}${fl(X2(5.5)+6,Y2(5),'r')}`)})();

/* 88. lap: koszinusztétel és skalárszorzat: a=(3,1), b=(2,4), 45 fok */
const szog=(()=>{
 const s=22,ox=156,oy=124,X=x=>ox+x*s,Y=y=>oy-y*s;
 const r=34,a1=Math.atan2(-1,3),a2=Math.atan2(-4,2);
 const ax1=ox+r*Math.cos(a1),ay1=oy+r*Math.sin(a1),ax2=ox+r*Math.cos(a2),ay2=oy+r*Math.sin(a2);
 return svg('Az a = (3, 1) és b = (2, 4) vektor 45 fokot zár be, a harmadik oldal az a − b különbség',
  `${doboz(14,452,8,134)}`+
  `<path class="fax faxa" d="M126 ${oy}H344"/><path class="fax faxa" d="M${ox} 136V18"/>`+
  `${nyil(ox,oy,X(3),Y(1),'#8c1d1d',2.2)}${nyil(ox,oy,X(2),Y(4),'#a87420',2.2)}`+
  `<path d="M${X(2).toFixed(1)} ${Y(4).toFixed(1)}L${X(3).toFixed(1)} ${Y(1).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:4 3"/>`+
  `<path d="M${ax1.toFixed(1)} ${ay1.toFixed(1)}A${r} ${r} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/>`+
  `${fl(X(3)+8,Y(1)+10,'a = (3, 1)')}${fl(X(2)+8,Y(4)+4,'b = (2, 4)')}`+
  `${ft(X(2.65)+8,Y(2.5)-2,'a − b = (1, −3)')}${fl(ox+29,oy-32,'θ = 45°')}`)})();

/* 89. lap: ortogonális komplementer 3D-ben és a négy altér */
const komplementer=(()=>{
 return svg('Balra egy sík és a rá merőleges egyenes három dimenzióban, jobbra a négy altér mint két ortogonális komplementer pár',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'SÍK ÉS NORMÁLIS (ℝ³)')}${cim(259,'A NÉGY ALTÉR PÁRJAI')}`+
  `<polygon points="44,122 86,86 206,86 164,122" style="fill:#a87420;fill-opacity:.22;stroke:#a87420;stroke-width:1.4"/>`+
  `${nyil(125,104,125,38,'#8c1d1d',2.2)}`+
  `${nyil(125,104,174,104,'#a87420',1.8)}`+
  `<path d="M125 94H135V104" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `<circle cx="125" cy="104" r="3" fill="#3a2c1c"/>`+
  `${fl(133,52,'S⊥ (dim = 1)')}${fl(68,116,'S (dim = 2)')}${ft(125,134,'dim S + dim S⊥ = 3','middle')}`+
  /* jobb: két pár blokk */
  `<rect x="268" y="42" width="84" height="36" rx="3" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.3"/>`+
  `<rect x="268" y="88" width="84" height="36" rx="3" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `${fl(310,58,'C(Aᵀ)','middle')}${ft(310,72,'dim = r','middle')}`+
  `${fl(310,104,'N(A)','middle')}${ft(310,118,'dim = n − r','middle')}`+
  `${ft(310,85,'⊥','middle')}`+
  `<rect x="372" y="42" width="84" height="36" rx="3" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.3"/>`+
  `<rect x="372" y="88" width="84" height="36" rx="3" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `${fl(414,58,'C(A)','middle')}${ft(414,72,'dim = r','middle')}`+
  `${fl(414,104,'N(Aᵀ)','middle')}${ft(414,118,'dim = m − r','middle')}`+
  `${ft(414,85,'⊥','middle')}`+
  `${ft(310,136,'ℝⁿ','middle')}${ft(414,136,'ℝᵐ','middle')}`)})();

/* 91. lap: 1D vetítés és Pitagorasz-bizonyítás (másik ta pont) */
const vet1d=(()=>{
 const s=13,ox=110,oy=128,X=x=>ox+x*s,Y=y=>oy-y*s;
 const ux=3/Math.sqrt(10),uy=-1/Math.sqrt(10),vx=-1/Math.sqrt(10),vy=-3/Math.sqrt(10);
 return svg('A b = (4, 8) vetülete az a = (3, 1) egyenesén a p = (6, 2) pont; bármely másik ta pont messzebb van, mert átfogója a derékszögű háromszögnek',
  `${doboz(14,452,8,134)}`+
  `<path d="M${X(-1.5).toFixed(1)} ${Y(-0.5).toFixed(1)}L${X(16.5).toFixed(1)} ${Y(5.5).toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1.5"/>`+
  `${nyil(ox,oy,X(4),Y(8),'#a87420',2.2)}`+
  `${nyil(ox,oy,X(6),Y(2),'#8c1d1d',2.2)}`+
  `<path d="M${X(4).toFixed(1)} ${Y(8).toFixed(1)}L${X(6).toFixed(1)} ${Y(2).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.6;stroke-dasharray:4 3"/>`+
  /* másik ta pont: t = 3.5 -> (10.5, 3.5) */
  `<path d="M${X(4).toFixed(1)} ${Y(8).toFixed(1)}L${X(10.5).toFixed(1)} ${Y(3.5).toFixed(1)}" style="fill:none;stroke:#a87420;stroke-width:1.3;stroke-dasharray:2 3"/>`+
  `<circle cx="${X(3).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.2" fill="#a87420"/>`+
  `<circle cx="${X(10.5).toFixed(1)}" cy="${Y(3.5).toFixed(1)}" r="3.2" fill="#3a2c1c"/>`+
  `${der(X(6),Y(2),-ux,-uy,-vx,vy,8)}`+
  `${fl(X(3)+12,Y(1)+16,'a = (3, 1)','middle')}${fl(X(4)+8,Y(8)+4,'b = (4, 8)')}`+
  `${fl(X(6)+4,Y(2)+15,'p = (6, 2)')}${fl(X(10.5)+6,Y(3.5)+13,'másik pont ta')}`+
  `${ft(X(5.2)+4,Y(5.3),'r')}${ft(X(7.6)+4,Y(6.4),'b − ta (átfogó)')}`)})();

/* 92. lap: P és I-P mátrix hatása b = (4, 8)-ra */
const projmat=(()=>{
 const s=11.5,ox1=84,oy1=126,X1=x=>ox1+x*s,Y1=y=>oy1-y*s;
 const ox2=348,oy2=124,X2=x=>ox2+x*s,Y2=y=>oy2-y*s;
 return svg('Balra P az a egyenesére vetít, jobbra I − P a rá merőleges irányra vetít: a kettő összege visszaadja b-t',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'P: VETÍTÉS a IRÁNYBA')}${cim(259,'I − P: VETÍTÉS a⊥ IRÁNYBA')}`+
  /* bal */
  `<path d="M${X1(-1.5).toFixed(1)} ${Y1(-0.5).toFixed(1)}L${X1(10.5).toFixed(1)} ${Y1(3.5).toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1.4"/>`+
  `${nyil(ox1,oy1,X1(4),Y1(8),'#a87420',2)}${nyil(ox1,oy1,X1(6),Y1(2),'#8c1d1d',2.2)}`+
  `<path d="M${X1(4).toFixed(1)} ${Y1(8).toFixed(1)}L${X1(6).toFixed(1)} ${Y1(2).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.2;stroke-dasharray:3 3"/>`+
  `${fl(X1(4)+6,Y1(8)+4,'b')}${fl(X1(6)-2,Y1(2)+16,'Pb = (6, 2)')}`+
  /* jobb */
  `<path d="M${X2(0.45).toFixed(1)} ${Y2(-1.35).toFixed(1)}L${X2(-2.7).toFixed(1)} ${Y2(8.1).toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1.4"/>`+
  `${nyil(ox2,oy2,X2(4),Y2(8),'#a87420',2)}${nyil(ox2,oy2,X2(-2),Y2(6),'#8c1d1d',2.2)}`+
  `<path d="M${X2(4).toFixed(1)} ${Y2(8).toFixed(1)}L${X2(-2).toFixed(1)} ${Y2(6).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.2;stroke-dasharray:3 3"/>`+
  `${fl(X2(4)+6,Y2(8)+4,'b')}${fl(X2(-2)-6,Y2(6)+4,'(I − P)b','end')}${ft(X2(-2)-6,Y2(6)+17,'(−2, 6)','end')}`)})();

/* 94. lap: altérre vetítés (C(A) sík és N(A^T) merőleges) */
const altsik=(()=>{
 return svg('A b vektor vetítése a C(A) oszloptér síkjára: a p = A x̂ vetület a síkban fekszik, az e hiba a bal oldali nulltérben merőleges rá',
  `${doboz(14,452,8,134)}`+
  `<polygon points="104,126 160,78 370,78 314,126" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.4"/>`+
  `${nyil(196,114,284,26,'#a87420',2.2)}`+
  `${nyil(196,114,284,100,'#8c1d1d',2.2)}`+
  `<path d="M284 28V98" style="fill:none;stroke:#3a2c1c;stroke-width:1.6;stroke-dasharray:4 3"/>`+
  `<path d="M284 88L274 89.6V101" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `<circle cx="196" cy="114" r="3" fill="#3a2c1c"/>`+
  `${fl(292,30,'b')}${fl(292,104,'p = A x̂ = Pb')}${fl(292,66,'e = b − p ∈ N(Aᵀ)')}`+
  `${fl(122,120,'C(A)')}${ft(196,134,'0','middle')}`)})();

/* 95. lap: m > n valódi vetítés vs m = n invertálható (P = I) */
const pdiag=(()=>{
 return svg('Balra m nagyobb mint n esetén P valóban vetít és marad hiba; jobbra négyzetes invertálható A esetén P az egységmátrix, hiba nincs',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'m > n: TÉGLALAP A (P ≠ I)')}${cim(259,'m = n: INVERTÁLHATÓ A (P = I)')}`+
  `<polygon points="34,126 70,92 204,92 168,126" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.3"/>`+
  `${nyil(94,114,146,44,'#a87420',2)}${nyil(94,114,146,104,'#8c1d1d',2.2)}`+
  `<path d="M146 46V102" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:4 3"/>`+
  `${fl(152,48,'b')}${fl(152,110,'p')}${ft(152,78,'e ≠ 0')}${ft(52,122,'C(A)')}`+
  /* jobb: egész sík lefedve */
  `<rect x="266" y="38" width="180" height="92" rx="3" style="fill:#a87420;fill-opacity:.14;stroke:#a87420;stroke-width:1.2;stroke-dasharray:3 3"/>`+
  `${nyil(304,114,394,58,'#8c1d1d',2.3)}`+
  `${fl(400,60,'b = p')}${ft(356,122,'C(A) = ℝⁿ,  e = 0','middle')}`)})();

/* 96. lap: 3D végigszámolt példa A=[[1,0],[1,1],[0,1]], b=(2,4,3) */
const pelda3d=(()=>{
 /* C(A) orthonormált bázisában: q1=(1,1,0)/√2, q2=(-1,1,2)/√6, n=(1,-1,1)/√3 */
 const s2=Math.sqrt(2),s6=Math.sqrt(6),s3=Math.sqrt(3),ox=136,oy=116;
 const P3=(x,y,z)=>{
  const u=(x+y)/s2,v=(-x+y+2*z)/s6,w=(x-y+z)/s3;
  return[ox+24*u+16*v, oy-6*u+8*v-92*w];
 };
 const p0=P3(0,0,0),pa1=P3(1,1,0),pa2=P3(0,1,1),pb=P3(2,4,3),pp=P3(5/3,13/3,8/3);
 const c0=P3(-0.3,-0.6,-0.3),c1=P3(2.8,2.6,-0.2),c2=P3(2.8,6.2,3.4),c3=P3(-0.3,3.0,3.3);
 return svg('A b = (2, 4, 3) vektor vetítése az a₁ = (1, 1, 0) és a₂ = (0, 1, 1) síkjára: a vetület p = (5/3, 13/3, 8/3), a hiba e = (1/3, −1/3, 1/3)',
  `${doboz(14,452,8,134)}`+
  `<polygon points="${[c0,c1,c2,c3].map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.2"/>`+
  `${nyil(p0[0],p0[1],pa1[0],pa1[1],'#5f492a',1.6)}${nyil(p0[0],p0[1],pa2[0],pa2[1],'#5f492a',1.6)}`+
  `${nyil(p0[0],p0[1],pb[0],pb[1],'#a87420',2.2)}`+
  `${nyil(p0[0],p0[1],pp[0],pp[1],'#8c1d1d',2.2)}`+
  `<path d="M${pb[0].toFixed(1)} ${pb[1].toFixed(1)}L${pp[0].toFixed(1)} ${pp[1].toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.7;stroke-dasharray:4 3"/>`+
  `<path d="M${pp[0].toFixed(1)} ${(pp[1]-10).toFixed(1)}L${(pp[0]-10).toFixed(1)} ${(pp[1]-10).toFixed(1)}V${pp[1].toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `<circle cx="${p0[0].toFixed(1)}" cy="${p0[1].toFixed(1)}" r="2.8" fill="#3a2c1c"/>`+
  `${ft(pa1[0]+4,pa1[1]-4,'a₁')}${ft(pa2[0]+6,pa2[1]+10,'a₂')}`+
  `${fl(pb[0]+8,pb[1]+4,'b = (2, 4, 3)')}`+
  `${fl(pp[0]+8,pp[1]+14,'p = ⅓(5, 13, 8)')}`+
  `${ft(pp[0]+8,(pb[1]+pp[1])/2+3,'e = ⅓(1, −1, 1)')}`)})();

/* 98. lap: hibanégyzet-paraboloid szintvonalai és vetítési kép */
const hibafel=(()=>{
 /* E(C,D) = 4(C-1.5)^2 + 12(C-1.5)(D-1) + 14(D-1)^2 + 1; szintvonalak E - 1 = r^2 */
 const cx=123,cy=84,sx=34,sy=52;
 /* ellipszis pontjai: A^T A = [[4,6],[6,14]] sajátértékek: 9 +- sqrt(61) */
 const eig1=9+Math.sqrt(61),eig2=9-Math.sqrt(61),ang=0.5*Math.atan2(12,4-14);
 const ca=Math.cos(ang),sa=Math.sin(ang);
 const ell=lvl=>{
  const a=Math.sqrt(lvl/eig1),b=Math.sqrt(lvl/eig2);
  const pts=sor(0,2*PI,64,t=>{
   const u=a*Math.cos(t),v=b*Math.sin(t);
   return[cx+(u*ca-v*sa)*sx, cy-(u*sa+v*ca)*sy];
  });
  return vonal(ut(pts,q=>q[0],q=>q[1]),A,1.1);
 };
 return svg('Balra az E(C, D) hibanégyzet szintvonalai a (1,5; 1) minimum körül, jobbra a b = p + e vetítés az oszloptérben',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'E(C, D) SZINTVONALAI')}${cim(259,'GEOMETRIAI KÉP')}`+
  `<path class="fax faxa" d="M30 128H216"/><path class="fax faxa" d="M40 134V34"/>`+
  `${ell(0.4)}${ell(1.4)}${ell(3.0)}`+
  `<circle cx="${cx}" cy="${cy}" r="3.6" fill="#8c1d1d"/>`+
  `${fl(cx+7,cy-8,'(1,5; 1)')}${ft(212,124,'C','end')}${ft(46,42,'D')}${ft(cx,138,'min E = 1','middle')}`+
  /* jobb */
  `<polygon points="270,126 308,86 442,86 404,126" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.3"/>`+
  `${nyil(316,114,376,44,'#a87420',2)}${nyil(316,114,376,102,'#8c1d1d',2.2)}`+
  `<path d="M376 46V100" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/>`+
  `<path d="M376 92L367 94V103" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `${fl(383,46,'b')}${fl(383,107,'p = A x̂')}${fl(383,74,'e')}${ft(286,121,'C(A)')}`)})();

/* 99. lap: négy mérés + kiugró mérés hatása */
const egyenes4=(()=>{
 const X1=t=>52+t*48,Y1=y=>130-y*16;
 const pts1=[[0,1],[1,3],[2,4],[3,4]];
 const X2=t=>285+t*48,Y2=y=>130-y*10.5;
 const pts2=[[0,1],[1,3],[2,4],[3,8]];
 return svg('Balra a négy mérés és a legjobb egyenes y = 1,5 + t; jobbra egyetlen kiugró pont (b₃ = 8) elhúzza az egyenest y = 0,7 + 2,2t-re',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'NÉGY MÉRÉS: y = 1,5 + t')}${cim(259,'KIUGRÓ PONT: y = 0,7 + 2,2t')}`+
  /* bal */
  `<path class="fax faxa" d="M38 130H222"/><path class="fax faxa" d="M52 138V34"/>`+
  `<path d="M${X1(-0.2).toFixed(1)} ${Y1(1.3).toFixed(1)}L${X1(3.2).toFixed(1)} ${Y1(4.7).toFixed(1)}" style="fill:none;stroke:#8c1d1d;stroke-width:2"/>`+
  pts1.map(([t,y])=>`<path d="M${X1(t)} ${Y1(y)}V${Y1(1.5+t)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.3;stroke-dasharray:2 2"/><circle cx="${X1(t)}" cy="${Y1(y)}" r="3.4" fill="#a87420"/>`).join('')+
  `${ft(148,118,'‖e‖² = 1')}`+
  /* jobb */
  `<path class="fax faxa" d="M271 130H455"/><path class="fax faxa" d="M285 138V34"/>`+
  `<path d="M${X2(-0.2).toFixed(1)} ${Y2(1.3).toFixed(1)}L${X2(3.2).toFixed(1)} ${Y2(4.7).toFixed(1)}" style="fill:none;stroke:#a87420;stroke-width:1.3;stroke-dasharray:4 3"/>`+
  `<path d="M${X2(-0.2).toFixed(1)} ${Y2(0.7-0.44).toFixed(1)}L${X2(3.2).toFixed(1)} ${Y2(0.7+7.04).toFixed(1)}" style="fill:none;stroke:#8c1d1d;stroke-width:2"/>`+
  pts2.map(([t,y],i)=>`<path d="M${X2(t)} ${Y2(y)}V${Y2(0.7+2.2*t)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.3;stroke-dasharray:2 2"/><circle cx="${X2(t)}" cy="${Y2(y)}" r="${i===3?4:3.3}" fill="${i===3?'#8c1d1d':'#a87420'}"/>`).join('')+
  `${ft(X2(3)-6,Y2(8)+3,'kiugró','end')}`)})();

/* 100. lap: parabola illesztés (Strang 4.3B) és GPS elvi vázlat */
const parabola=(()=>{
 const X=t=>123+t*40,Y=y=>124-y*76;
 const pts=[[-2,0],[-1,0],[0,1],[1,0],[2,0]];
 const g=sor(-2.15,2.15,60,t=>[t,17/35-t*t/7]);
 /* GPS három kör, mindegyik a dobozon belül */
 const c1=[328,68,34],c2=[394,70,33],c3=[362,112,28];
 return svg('Balra az öt pontra illesztett parabola, jobbra három zajos távolságkör közös kompromisszumos pontja a GPS elvében',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'PARABOLA: C + Dt + Et²')}${cim(259,'GPS: TÚLHATÁROZOTT TÁVOLSÁGOK')}`+
  `<path class="fax faxa" d="M28 124H218"/><path class="fax faxa" d="M123 136V34"/>`+
  `${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2)}`+
  pts.map(([t,y])=>`<path d="M${X(t).toFixed(1)} ${Y(y).toFixed(1)}V${Y(17/35-t*t/7).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.2;stroke-dasharray:2 2"/><circle cx="${X(t).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.2" fill="#a87420"/>`).join('')+
  `${ft(130,48,'(0, 1)')}${ft(146,72,'y = 17/35 − t²/7')}`+
  /* jobb: GPS körök */
  [c1,c2,c3].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:#a87420;stroke-width:1.2;stroke-dasharray:4 3"/><circle cx="${x}" cy="${y}" r="2.8" fill="#3a2c1c"/>`).join('')+
  `<circle cx="362" cy="83" r="4" fill="#8c1d1d"/>`+
  `${ft(328,58,'M₁','middle')}${ft(394,60,'M₂','middle')}${ft(362,124,'M₃','middle')}${fl(372,86,'x̂')}`)})();

/* 102. lap: ortogonális forgatás (5,10) -> (-5,10) körön */
const ortog=(()=>{
 const s=8.4,ox=240,oy=128,X=x=>ox+x*s,Y=y=>oy-y*s;
 const r=Math.hypot(5,10)*s;
 const a1=Math.atan2(-10,5),a2=Math.atan2(-10,-5);
 const x1=ox+r*Math.cos(a1),y1=oy+r*Math.sin(a1),x2=ox+r*Math.cos(a2),y2=oy+r*Math.sin(a2);
 return svg('Az x = (5, 10) vektor elforgatva Qx = (−5, 10): mindkét végpont ugyanazon a gyök 125 sugarú körön fekszik',
  `${doboz(14,452,8,134)}`+
  `<path class="fax faxa" d="M104 ${oy}H376"/><path class="fax faxa" d="M${ox} 138V14"/>`+
  `<path d="M${x2.toFixed(1)} ${y2.toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1.2;stroke-dasharray:4 3"/>`+
  `${nyil(ox,oy,X(5),Y(10),'#a87420',2.2)}${nyil(ox,oy,X(-5),Y(10),'#8c1d1d',2.2)}`+
  `${fl(X(5)+8,Y(10)+4,'x = (5, 10)')}${fl(X(-5)-8,Y(10)+4,'Qx = (−5, 10)','end')}`+
  `${ft(ox+62,62,'‖Qx‖ = ‖x‖ = √125')}`)})();

/* 103. lap: Gram-Schmidt 2D: a=(3,1), b=(4,8) -> q1, q2 */
const gs2d=(()=>{
 const s=13,ox=174,oy=128,X=x=>ox+x*s,Y=y=>oy-y*s;
 const ux=3/Math.sqrt(10),uy=-1/Math.sqrt(10),vx=-1/Math.sqrt(10),vy=-3/Math.sqrt(10);
 return svg('A b = (4, 8) vektorból kivonjuk a (6, 2) vetületet, így marad a B₂ = (−2, 6) merőleges vektor; egységnyire osztva megkapjuk q₁-et és q₂-t',
  `${doboz(14,452,8,134)}`+
  `<path d="M${X(-4).toFixed(1)} ${Y(-4/3).toFixed(1)}L${X(10).toFixed(1)} ${Y(10/3).toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1.3"/>`+
  `${nyil(ox,oy,X(4),Y(8),'#a87420',2.1)}`+
  `<path d="M${X(4).toFixed(1)} ${Y(8).toFixed(1)}L${X(6).toFixed(1)} ${Y(2).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.3;stroke-dasharray:4 3"/>`+
  `<path d="M${X(4).toFixed(1)} ${Y(8).toFixed(1)}L${X(-2).toFixed(1)} ${Y(6).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.3;stroke-dasharray:4 3"/>`+
  `${nyil(ox,oy,X(6),Y(2),'#5f492a',1.4)}`+
  `${nyil(ox,oy,X(3),Y(1),'#8c1d1d',2.2)}${nyil(ox,oy,X(-2),Y(6),'#8c1d1d',2.2)}`+
  `${der(ox,oy,ux,uy,vx,vy,8)}`+
  `${fl(X(4)+8,Y(8)+4,'b = (4, 8)')}${fl(X(6)+6,Y(2)+13,'vetület: (6, 2)')}`+
  `${fl(X(3)+2,Y(1)+15,'A₁ = (3, 1)')}${fl(X(-2)-8,Y(6)+2,'B₂ = (−2, 6)','end')}`)})();

/* 104. lap: 3D ferde bázis -> orthonormált triéder */
const qr3d=(()=>{
 const P=(ox,oy,s)=>(x,y,z)=>[ox+s*(y-0.55*x), oy-s*(z-0.32*x)];
 const pL=P(102,114,13.5),pR=P(344,90,38);
 const oL=pL(0,0,0),aL=pL(1,2,2),bL=pL(3,0,3),cL=pL(1,5,-1);
 const oR=pR(0,0,0),q1=pR(1/3,2/3,2/3),q2=pR(2/3,-2/3,1/3),q3=pR(2/3,1/3,-2/3);
 return svg('Balra a három ferde oszlopvektor, jobbra a Gram–Schmidt-eljárás utáni merőleges, egységnyi hosszú q₁, q₂, q₃ bázis',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'EREDETI OSZLOPOK (A)')}${cim(259,'ORTHONORMÁLT BÁZIS (Q)')}`+
  `${nyil(oL[0],oL[1],aL[0],aL[1],'#a87420',2)}${nyil(oL[0],oL[1],bL[0],bL[1],'#a87420',2)}${nyil(oL[0],oL[1],cL[0],cL[1],'#a87420',2)}`+
  `<circle cx="${oL[0]}" cy="${oL[1]}" r="2.8" fill="#3a2c1c"/>`+
  `${fl(aL[0]+6,aL[1]+2,'a')}${fl(bL[0]-8,bL[1]+2,'b','end')}${fl(cL[0]+6,cL[1]+4,'c')}`+
  `${nyil(oR[0],oR[1],q1[0],q1[1],'#8c1d1d',2.2)}${nyil(oR[0],oR[1],q2[0],q2[1],'#8c1d1d',2.2)}${nyil(oR[0],oR[1],q3[0],q3[1],'#8c1d1d',2.2)}`+
  `<circle cx="${oR[0]}" cy="${oR[1]}" r="2.8" fill="#3a2c1c"/>`+
  `${fl(q1[0]+6,q1[1]+2,'q₁')}${fl(q2[0]-8,q2[1]+2,'q₂','end')}${fl(q3[0]+8,q3[1]+4,'q₃')}${ft(260,136,'QᵀQ = I,  A = QR')}`)})();

/* 105. lap: Householder-tükrözés a=(3,4) -> Ha=(5,0) */
const house=(()=>{
 const s=20,ox=156,oy=114,X=x=>ox+x*s,Y=y=>oy-y*s;
 /* tükörvonal: u = (3-5, 4-0) = (-2, 4) -> rá merőleges (2, 1) irány */
 return svg('Householder-tükrözés: az a = (3, 4) vektort a szaggatott egyenesre tükrözve pontosan a vízszintes tengelyre, az (5, 0) pontba kerül',
  `${doboz(14,452,8,134)}`+
  `<path class="fax faxa" d="M120 ${oy}H340"/><path class="fax faxa" d="M${ox} 134V18"/>`+
  `<path d="M${X(-1).toFixed(1)} ${Y(-0.5).toFixed(1)}L${X(6.5).toFixed(1)} ${Y(3.25).toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1.4;stroke-dasharray:5 3"/>`+
  `${nyil(ox,oy,X(3),Y(4),'#a87420',2.2)}${nyil(ox,oy,X(5),Y(0),'#8c1d1d',2.2)}`+
  `<path d="M${X(3).toFixed(1)} ${Y(4).toFixed(1)}L${X(5).toFixed(1)} ${Y(0).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.3;stroke-dasharray:3 3"/>`+
  `${fl(X(3)+8,Y(4)+4,'a = (3, 4)')}${fl(X(5)+8,Y(0)+14,'Ha = (5, 0)')}${ft(X(6.1),Y(3.05)+15,'tükörsík ⊥ u')}`)})();

/* 107. lap: SVD A = [[2,2],[-1,1]] egységkör -> ellipszis */
const svd=(()=>{
 const cx1=114,cy1=84,r1=38;
 const k1=sor(0,2*PI,64,t=>[cx1+r1*Math.cos(t),cy1-r1*Math.sin(t)]);
 const v1x=cx1+r1/Math.sqrt(2),v1y=cy1-r1/Math.sqrt(2);
 const v2x=cx1+r1/Math.sqrt(2),v2y=cy1+r1/Math.sqrt(2);
 const cx2=356,cy2=84,s2=24;
 const k2=sor(0,2*PI,64,t=>{
  const x=Math.cos(t),y=Math.sin(t),ax=2*x+2*y,ay=-x+y;
  return[cx2+ax*s2,cy2-ay*s2];
 });
 const s1=2*Math.sqrt(2)*s2,s2l=Math.sqrt(2)*s2;
 return svg('A szingulárisérték-felbontás geometriája: az egységkör két merőleges iránya (v₁, v₂) az ellipszis két merőleges főtengelyébe (σ₁u₁, σ₂u₂) megy át',
  `${doboz(14,198)}${doboz(268,198)}${cim(26,'EGYSÉGKÖR: v₁ ⊥ v₂')}${cim(280,'ELLIPSZIS: σ₁u₁ ⊥ σ₂u₂')}`+
  `<path class="fax" d="M${cx1-52} ${cy1}H${cx1+52}M${cx1} ${cy1-50}V${cy1+50}" style="opacity:.35"/>`+
  `${vonal(ut(k1,q=>q[0],q=>q[1]),A,1.5)}`+
  `${nyil(cx1,cy1,v1x,v1y,'#8c1d1d',2.1)}${nyil(cx1,cy1,v2x,v2y,'#a87420',2.1)}`+
  `${fl(v1x+6,v1y-2,'v₁')}${fl(v2x+6,v2y+6,'v₂')}`+
  /* nyíl középen */
  `${nyil(218,84,262,84,'#3a2c1c',1.8)}${fl(240,76,'A','middle')}`+
  `<path class="fax" d="M${cx2-78} ${cy2}H${cx2+78}M${cx2} ${cy2-46}V${cy2+46}" style="opacity:.35"/>`+
  `${vonal(ut(k2,q=>q[0],q=>q[1]),V,1.6)}`+
  `${nyil(cx2,cy2,cx2+s1,cy2,'#8c1d1d',2.2)}${nyil(cx2,cy2,cx2,cy2+s2l,'#a87420',2.2)}`+
  `${fl(cx2+s1-4,cy2-8,'σ₁u₁','end')}${fl(cx2+8,cy2+s2l-6,'σ₂u₂')}`)})();

KV.lapok('strang',String.raw`
  <!-- ===== 87. lap (bal): 4. fejezet nyitó ===== -->
  <section class="pg chap" data-name="4. fejezet · Az ortogonalitás">
    <p class="kicker">4. fejezet, merőleges irányok</p>
    <h2>Az ortogonalitás</h2>
    <p class="dropcap">Papíron a merőlegest derékszögű vonalzóval ellenőrzöd. Számokkal egyetlen szorzás és összeadás elég hozzá, és ez száz dimenzióban is működik, ahol vonalzó már nincs.</p>
    <figure class="fig">${nyito}<figcaption>Balra két merőleges vektor. Jobbra a $b$ árnyéka az egyenesen a $p,$ és ami kimarad, az $r.$</figcaption></figure>
    <p>A 3. fejezet végén nyitva maradt egy gyakorlati kérdés. Zajos méréseknél az $Ax=b$ egyenletnek rendszerint nincs pontos megoldása, mert a $b$ nem esik bele az oszloptérbe. Mit tehetsz ilyenkor?</p>
    <p>A jobb oldali ábra adja a választ. Ha a $b$ nem elérhető, keresd meg a hozzá legközelebbi elérhető pontot. Az mindig ott van, ahová a merőleges esik. Előbb egyenesre vetítünk, aztán altérre, majd ebből kijön a legkisebb négyzetek módszere és az ortogonális bázis készítése.</p>
    <span class="folio">87</span>
  </section>

  <!-- ===== 88. lap (jobb): 4.1 skalárszorzat és koszinusztétel ===== -->
  <section class="pg chap" data-name="4.1 · Skalárszorzat és szög">
    <p class="kicker">4.1, skalárszorzat</p>
    <h2>Merőlegesség számokkal</h2>
    <p class="dropcap">Két vektor szöge a koordinátáikból számolható. A kapcsolat nem külön szabály, hanem a koszinusztétel átírása.</p>
    <figure class="fig">${szog}<figcaption>Az $a=(3,1)$ és $b=(2,4)$ vektor háromszöget alkot az $a-b=(1,-3)$ különbséggel.</figcaption></figure>
    <p>Az ábra háromszögére a koszinusztétel szerint $\|a-b\|^2=\|a\|^2+\|b\|^2-2\|a\|\|b\|\cos\theta.$ Ugyanezt koordinátánként is kibonthatod: $(a_1-b_1)^2+(a_2-b_2)^2 = \|a\|^2+\|b\|^2-2(a_1b_1+a_2b_2).$ A két jobb oldal összevetéséből megvan a skalárszorzat:</p>
    <div class="formula">$$a\cdot b = a^Tb = a_1b_1+\dots+a_nb_n = \|a\|\,\|b\|\cos\theta$$</div>
    <p>Ha $a\cdot b=0,$ akkor $\cos\theta=0,$ a két vektor merőleges. Pozitív értéknél hegyesszöget, negatívnál tompaszöget zárnak be. Mivel $|\cos\theta|\le 1,$ azonnal következik a <i>Cauchy–Schwarz-egyenlőtlenség</i> is: $|a\cdot b|\le \|a\|\,\|b\|.$</p>
    <p><b>Példa.</b> $a=(3,1)$ és $b=(2,4).$ A szorzat $3\cdot 2+1\cdot 4=10,$ a hosszak $\sqrt{10}$ és $\sqrt{20}.$ Így $\cos\theta=10/\sqrt{200}=1/\sqrt{2},$ a bezárt szög pontosan $45^\circ.$</p>
    <span class="folio">88</span>
  </section>

  <!-- ===== 89. lap (bal): 4.1 Pitagorasz és ortogonális komplementer ===== -->
  <section class="pg chap" data-name="4.1 · Pitagorasz és ortogonális komplementer">
    <p class="kicker">4.1, merőleges alterek</p>
    <h2>Pitagorasz $n$ dimenzióban</h2>
    <p class="dropcap">Ha két vektor merőleges, az összegük hosszának négyzete két darabra esik szét. A bizonyítás egy sor, és bármely dimenzióban érvényes.</p>
    <div class="formula">$$\|v+w\|^2=(v+w)^T(v+w)=\|v\|^2+2v^Tw+\|w\|^2$$</div>
    <p>A középső $2v^Tw$ tag pontosan akkor nulla, ha $v\perp w.$ Ilyenkor $\|v+w\|^2=\|v\|^2+\|w\|^2.$ Ez Pitagorasz tétele $n$ dimenzióban.</p>
    <figure class="fig">${komplementer}<figcaption>Balra egy sík és a rá merőleges egyenes három dimenzióban. Jobbra a négy altér két merőleges párja.</figcaption></figure>
    <p>Két altér, $V$ és $W$ akkor <i>merőleges</i> ($V\perp W$), ha $V$ minden vektora merőleges $W$ minden vektorára. Az $S$ altér <i>ortogonális komplementere</i> ($S^\perp$) az összes olyan vektor halmaza $\mathbb{R}^n$-ben, amely $S$ minden vektorára merőleges. A dimenzióik együtt kiadják a teret: $\dim S+\dim S^\perp=n.$</p>
    <p>A 3. fejezet 79. lapján bizonyítottuk, hogy $C(A^T)\perp N(A)$ és $C(A)\perp N(A^T).$ Mivel a dimenzióik összege $r+(n-r)=n$ és $r+(m-r)=m,$ mindkét pár ortogonális komplementer.</p>
    <p class="takeaway"><b>A szoba két fala</b>Két merőleges sík $\mathbb{R}^3$-ban nem merőleges altér. A közös egyenesük mentén mutató vektor mindkét síkban benne van, és nem merőleges önmagára.</p>
    <span class="folio">89</span>
  </section>

  <!-- ===== 90. lap (jobb): 4.1 feladatok ===== -->
  <section class="pg chap" data-name="4.1 · Lépésenként megoldott feladatok">
    <p class="kicker">4.1, kidolgozott feladatok</p>
    <h2>Két feladat: szög és komplementer</h2>
    <p class="dropcap">Ellenőrizzük a merőlegességet számolással, majd keressük meg egy egyenes ortogonális komplementerének bázisát.</p>
    <ol class="steps">
      <li><b>1. feladat.</b> Adott $u=(1,2,-1)$ és $v=(2,0,2)$ $\mathbb{R}^3$-ban. Merőlegesek-e, és teljesül-e rájuk a Pitagorasz-tétel?
        <br><i>1. lépés (skalárszorzat):</i> $u\cdot v = 1\cdot 2 + 2\cdot 0 + (-1)\cdot 2 = 2+0-2=0.$ Merőlegesek.
        <br><i>2. lépés (hosszak négyzete):</i> $\|u\|^2 = 1^2+2^2+(-1)^2=6,$ és $\|v\|^2 = 2^2+0^2+2^2=8.$
        <br><i>3. lépés (összegvektor):</i> $u+v=(3,2,1),$ ezért $\|u+v\|^2 = 3^2+2^2+1^2 = 14.$ Mivel $6+8=14,$ a tétel teljesül.</li>
      <li><b>2. feladat.</b> Legyen $S$ a $v=(1,2,2)$ vektor egyenese $\mathbb{R}^3$-ban. Adj meg bázist $S^\perp$-re, majd számold ki a $v$ és a $w=(2,-1,2)$ vektor szögét.
        <br><i>1. lépés ($S^\perp$ egyenlete):</i> Egy $x=(x_1,x_2,x_3)$ vektor akkor van $S^\perp$-ben, ha $v\cdot x = x_1+2x_2+2x_3=0.$
        <br><i>2. lépés (bázis):</i> A szabad változók $x_2$ és $x_3,$ innen $x_1=-2x_2-2x_3.$ Előbb $(x_2,x_3)=(1,0),$ majd $(0,1)$ választással két független vektor adódik: <b>$(-2,1,0)$</b> és <b>$(-2,0,1).$</b> A dimenzió $2,$ és $1+2=3.$
        <br><i>3. lépés (szög):</i> $v\cdot w = 1\cdot 2 + 2\cdot(-1) + 2\cdot 2 = 4.$ A hosszak $\|v\|=\sqrt{1+4+4}=3$ és $\|w\|=\sqrt{4+1+4}=3.$ Így $\cos\theta = 4/9 \approx 0{,}444,$ amiből <b>$\theta\approx 63{,}6^\circ.$</b></li>
    </ol>
    <p class="takeaway"><b>A komplementer nulltérként</b>Az $S^\perp$ bázisát mindig úgy kapod meg, hogy $S$ bázisvektorait egy mátrix soraiba írod, és megkeresed a nullterét.</p>
    <span class="folio">90</span>
  </section>

  <!-- ===== 91. lap (bal): 4.2 vetítés egyenesre ===== -->
  <section class="pg chap" data-name="4.2 · Vetítés egyenesre">
    <p class="kicker">4.2, vetítés egyenesre</p>
    <h2>A legközelebbi pont egy egyenesen</h2>
    <p class="dropcap">Adott egy $b$ vektor és egy $a$ irányú egyenes. Az egyenes melyik pontja van a legközelebb $b$-hez? Az, amelyhez a maradék merőlegesen érkezik.</p>
    <figure class="fig">${vet1d}<figcaption>Az $a=(3,1)$ egyenesen a $p=(6,2)$ pont van a legközelebb $b=(4,8)$-hoz. Bármely más $ta$ pont távolsága nagyobb.</figcaption></figure>
    <p>Az egyenes minden pontja $p=\hat x\,a$ alakú. A maradék $r=b-\hat x\,a$ akkor merőleges az egyenesre, ha $a^T(b-\hat x\,a)=0.$ Kifejtve $a^Tb-\hat x\,a^Ta=0,$ innen egyetlen osztással megvan $\hat x$ és a vetület:</p>
    <div class="formula">$$\hat x=\frac{a^Tb}{a^Ta},\qquad p=\hat x\,a=\frac{a^Tb}{a^Ta}\,a$$</div>
    <p><b>Miért ez a legközelebbi pont?</b> Válassz az egyenesen bármely más $ta$ pontot. Írd fel a különbséget így: $b-ta=(b-p)+(p-ta).$ Az első tag az $r$ maradék, a második az egyenesen fekszik, tehát merőlegesek. Pitagorasz szerint $\|b-ta\|^2=\|b-p\|^2+\|p-ta\|^2\ge\|b-p\|^2.$ Egyenlőség csak $ta=p$ esetén van.</p>
    <p><b>Példa.</b> $a=(3,1)$ és $b=(4,8).$ Ekkor $a^Tb=12+8=20$ és $a^Ta=9+1=10,$ így $\hat x=2.$ A vetület $p=(6,2),$ a maradék $r=(-2,6).$ Próba: $r\cdot a=-6+6=0.$</p>
    <span class="folio">91</span>
  </section>

  <!-- ===== 92. lap (jobb): 4.2 egydimenziós projekciós mátrix ===== -->
  <section class="pg chap" data-name="4.2 · Az egydimenziós projekciós mátrix">
    <p class="kicker">4.2, projekciós mátrix</p>
    <h2>A vetítés mint mátrix</h2>
    <p class="dropcap">A $p=\frac{a^Tb}{a^Ta}a$ képletben a $b$ a végén áll. Ha a skalár $\hat x$-et jobbról szorzod $a$-hoz, megjelenik a $P$ projekciós mátrix.</p>
    <div class="formula">$$p=a\,\frac{a^Tb}{a^Ta}=\left(\frac{aa^T}{a^Ta}\right)b=Pb$$</div>
    <p>A sorrend döntő. A nevezőben $a^Ta$ egyetlen szám, a számlálóban $aa^T$ egy $n\times n$-es, $1$ rangú mátrix. Két tulajdonsága rögtön leolvasható:</p>
    <figure class="fig">${projmat}<figcaption>Balra $P$ a $(3,1)$ irányba vetíti $b$-t. Jobbra $I-P$ a rá merőleges irányba.</figcaption></figure>
    <p>1. <b>Szimmetrikus:</b> $P^T=(aa^T)^T/(a^Ta)=aa^T/(a^Ta)=P.$ 2. <b>Kétszer vetíteni ugyanaz, mint egyszer:</b> $P^2=(aa^Taa^T)/(a^Ta)^2=a(a^Ta)a^T/(a^Ta)^2=P.$ Aki már az egyenesen van, az a helyén marad.</p>
    <p>A maradék $r=b-Pb=(I-P)b.$ Az $I-P$ mátrix maga is vetítés, a merőleges irányra: $(I-P)^2=I-2P+P^2=I-P,$ és $P(I-P)=P-P^2=0.$ Az előző példa $a=(3,1)$ egyeneséhez $P=\frac{1}{10}\left(\begin{smallmatrix}9&3\\3&1\end{smallmatrix}\right)$ és $I-P=\frac{1}{10}\left(\begin{smallmatrix}1&-3\\-3&9\end{smallmatrix}\right)$ tartozik. Szorzással $Pb=(6,2)$ és $(I-P)b=(-2,6).$</p>
    <span class="folio">92</span>
  </section>

  <!-- ===== 93. lap (bal): 4.2 feladatok ===== -->
  <section class="pg chap" data-name="4.2 · Lépésenként megoldott feladatok">
    <p class="kicker">4.2, kidolgozott feladatok</p>
    <h2>Két feladat: vetítés és átlag</h2>
    <p class="dropcap">Az első feladat három dimenzióban számolja ki a projekciós mátrixot. A második megmutatja, hogy a számtani közép is egyetlen vetítés.</p>
    <ol class="steps">
      <li><b>1. feladat.</b> Vetítsd a $b=(1,2,2)$ vektort az $a=(1,1,1)$ egyenesére $\mathbb{R}^3$-ban. Add meg $p$-t, $r$-et és $P$-t, majd ellenőrizd $P^2=P$ teljesülését.
        <br><i>1. lépés ($\hat x$ és $p$):</i> $a^Ta=1+1+1=3,$ $a^Tb=1+2+2=5,$ így $\hat x=5/3.$ A vetület <b>$p=(\tfrac{5}{3},\tfrac{5}{3},\tfrac{5}{3}),$</b> a maradék <b>$r=b-p=(-\tfrac{2}{3},\tfrac{1}{3},\tfrac{1}{3}).$</b> Próba: $r\cdot a=(-2+1+1)/3=0.$
        <br><i>2. lépés ($P$ mátrix):</i> $aa^T$ csupa $1$-esből álló $3\times 3$-as mátrix, ezért $P=\frac{1}{3}\left(\begin{smallmatrix}1&1&1\\1&1&1\\1&1&1\end{smallmatrix}\right).$
        <br><i>3. lépés ($P^2$):</i> $P^2=\frac{1}{9}\left(\begin{smallmatrix}3&3&3\\3&3&3\\3&3&3\end{smallmatrix}\right)=\frac{1}{3}\left(\begin{smallmatrix}1&1&1\\1&1&1\\1&1&1\end{smallmatrix}\right)=P.$</li>
      <li><b>2. feladat.</b> Három mérésed van: $b=(70,80,120).$ Melyik állandó $x$ szám közelíti őket a legjobban négyzetes értelemben?
        <br><i>1. lépés (vetítés):</i> Olyan $p=(x,x,x)=x(1,1,1)$ vektort keresel az $a=(1,1,1)$ egyenesén, amely a legközelebb van $b$-hez.
        <br><i>2. lépés (számolás):</i> $\hat x=\frac{a^Tb}{a^Ta}=\frac{70+80+120}{3}=$ <b>$90.$</b> A hibák $r=(-20,-10,30),$ összegük nulla, a hibanégyzet-összeg $400+100+900=1400.$
        <br><i>3. lépés (deriválás):</i> $E(x)=(x-70)^2+(x-80)^2+(x-120)^2$ deriváltja $2(3x-270)=0,$ innen is $x=90.$</li>
    </ol>
    <p class="takeaway"><b>Az átlag geometriája</b>$m$ szám számtani közepe az a szám, amelyet az $(1,\dots,1)$ irányra való merőleges vetítés ad ki.</p>
    <span class="folio">93</span>
  </section>

  <!-- ===== 94. lap (jobb): 4.3 vetítés alterekre ===== -->
  <section class="pg chap" data-name="4.3 · Vetítés alterekre">
    <p class="kicker">4.3, vetítés altérre</p>
    <h2>Egyenes helyett egész altér</h2>
    <p class="dropcap">Ha nem egyetlen $a$ egyenesre, hanem egy $n$-dimenziós altérre vetítesz, az elv változatlan. Tedd az altér független bázisvektorait egy $m\times n$-es $A$ mátrix oszlopaiba.</p>
    <figure class="fig">${altsik}<figcaption>A vetület $p=A\hat x$ az oszloptérben fekszik, az $e=b-A\hat x$ hiba az oszloptér minden vektorára merőleges.</figcaption></figure>
    <p>Az altér minden vektora $A\hat x$ alakú, ahol $\hat x=(\hat x_1,\dots,\hat x_n)^T$ az ismeretlen együtthatók vektora. A $b-A\hat x$ hiba pontosan akkor merőleges az egész $C(A)$ altérre, ha az $A$ mind az $n$ oszlopára merőleges: $a_1^T(b-A\hat x)=0,\dots,a_n^T(b-A\hat x)=0.$ Ez mátrixszorzással egyetlen egyenlet:</p>
    <div class="formula">$$A^T(b-A\hat x)=0\;\Longleftrightarrow\;A^TA\,\hat x=A^Tb$$</div>
    <p>Ez a <i>normálegyenlet</i>. Más szavakkal az $e=b-A\hat x$ hiba a bal oldali nulltérben, $N(A^T)$-ben van. Ha $A^TA$ invertálható, kifejezhető belőle $\hat x,$ a vetület $p=A\hat x,$ és a projekciós mátrix:</p>
    <div class="formula">$$\hat x=(A^TA)^{-1}A^Tb,\qquad P=A(A^TA)^{-1}A^T$$</div>
    <p>Egyetlen oszlop esetén ($A=a$) ez pontosan visszaadja a 92. lap $P=aa^T/(a^Ta)$ képletét.</p>
    <span class="folio">94</span>
  </section>

  <!-- ===== 95. lap (bal): 4.3 bizonyítás A^TA invertálhatóságára és P tulajdonságaira ===== -->
  <section class="pg chap" data-name="4.3 · Mikor invertálható AᵀA?">
    <p class="kicker">4.3, két alapvető bizonyítás</p>
    <h2>Mikor létezik $(A^TA)^{-1}$, és mit tud $P$?</h2>
    <p class="dropcap">A $P=A(A^TA)^{-1}A^T$ képlet csak akkor használható, ha az $n\times n$-es $A^TA$ mátrixnak van inverze. Mikor teljesül ez?</p>
    <p><b>Tétel.</b> Az $A^TA$ mátrix pontosan akkor invertálható, ha $A$ oszlopai lineárisan függetlenek.</p>
    <p><b>Bizonyítás.</b> Tegyük fel, hogy $A^TAx=0.$ Szorozd meg mindkét oldalt balról $x^T$-vel: $x^TA^TAx=(Ax)^T(Ax)=\|Ax\|^2=0.$ Egy vektor hossza csak akkor nulla, ha maga a vektor a nullvektor, tehát $Ax=0.$ Ha $A$ oszlopai függetlenek, akkor $N(A)=\{0\},$ így $x=0.$ Az $A^TA$ nulltere tehát csak a nulla, a négyzetes $A^TA$ invertálható.</p>
    <figure class="fig">${pdiag}<figcaption>Téglalap alakú $A$-nál $P$ valóban vetít. Invertálható négyzetes $A$-nál minden $b$ eleve az oszloptérben van, így $P=I.$</figcaption></figure>
    <p><b>A $P$ két ismertetőjegye</b> most is két sorban kijön. Mivel $(A^TA)^T=A^TA,$ az inverze is szimmetrikus, ezért $P^T=(A^T)^T((A^TA)^{-1})^TA^T=P.$ És négyzetre emelve:</p>
    <div class="formula">$$P^2=A(A^TA)^{-1}\underbrace{(A^TA)(A^TA)^{-1}}_{I}A^T=A(A^TA)^{-1}A^T=P$$</div>
    <p class="takeaway"><b>Gyakori tévedés</b>Ne bontsd szét $(A^TA)^{-1}$-et $A^{-1}(A^T)^{-1}$-re. Téglalap alakú $A$-nak nincs inverze. Ha $A$ négyzetes és invertálható, akkor valóban $P=AA^{-1}(A^T)^{-1}A^T=I.$</p>
    <span class="folio">95</span>
  </section>

  <!-- ===== 96. lap (jobb): 4.3 végigszámolt 3D példa ===== -->
  <section class="pg chap" data-name="4.3 · Végigszámolt 3D példa">
    <p class="kicker">4.3, vetítés síkra</p>
    <h2>Vissza a 65. lap megoldhatatlan egyenletéhez</h2>
    <p class="dropcap">A 3. fejezet 65. lapján láttuk, hogy az $A=\left(\begin{smallmatrix}1&0\\1&1\\0&1\end{smallmatrix}\right)$ mátrixszal az $Ax=(2,4,3)$ rendszernek nincs megoldása. Most megkeressük a legközelebbi elérhető vektort.</p>
    <figure class="fig">${pelda3d}<figcaption>Az $a_1=(1,1,0)$ és $a_2=(0,1,1)$ vektorok síkjára ejtett merőleges talppontja a $p,$ a hiba az $e.$</figcaption></figure>
    <p><b>1. A normálegyenlet felírása.</b> Számold ki $A^TA$-t és $A^Tb$-t:</p>
    <div class="formula">$$\begin{aligned}A^TA&=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}\begin{pmatrix}1&0\\1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}\\ A^Tb&=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}\begin{pmatrix}2\\4\\3\end{pmatrix}=\begin{pmatrix}6\\7\end{pmatrix}\end{aligned}$$</div>
    <p><b>2. Megoldás.</b> A $\det(A^TA)=4-1=3,$ így $(A^TA)^{-1}=\frac{1}{3}\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right).$ Ebből $\hat x=\frac{1}{3}\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right)\left(\begin{smallmatrix}6\\7\end{smallmatrix}\right)=\frac{1}{3}\left(\begin{smallmatrix}5\\8\end{smallmatrix}\right).$</p>
    <p><b>3. Vetület, hiba és próba.</b> A vetület $p=A\hat x=\frac{1}{3}(5,13,8),$ a hiba $e=b-p=\frac{1}{3}(1,-1,1).$ Ellenőrzés: $e\cdot a_1=\frac{1}{3}(1-1+0)=0$ és $e\cdot a_2=\frac{1}{3}(0-1+1)=0.$ Az $e$ valóban $N(A^T)$-ben fekszik.</p>
    <p><b>4. A projekciós mátrix.</b> Szorzással $P=A(A^TA)^{-1}A^T=\frac{1}{3}\left(\begin{smallmatrix}2&1&-1\\1&2&1\\-1&1&2\end{smallmatrix}\right).$ Szimmetrikus, és $P^2=P.$</p>
    <span class="folio">96</span>
  </section>

  <!-- ===== 97. lap (bal): 4.3 feladatok ===== -->
  <section class="pg chap" data-name="4.3 · Lépésenként megoldott feladatok">
    <p class="kicker">4.3, kidolgozott feladatok</p>
    <h2>Két feladat: projekciós mátrix és sajátértékei</h2>
    <p class="dropcap">Használjuk az előző lap $P$ mátrixát egy új vektorra, majd nézzük meg, milyen sajátértékei lehetnek egy projekciós mátrixnak.</p>
    <ol class="steps">
      <li><b>1. feladat.</b> Vetítsd a $b=(1,0,0)$ vektort a 96. lap $P=\frac{1}{3}\left(\begin{smallmatrix}2&1&-1\\1&2&1\\-1&1&2\end{smallmatrix}\right)$ mátrixával az $a_1=(1,1,0),$ $a_2=(0,1,1)$ síkjára. Ellenőrizd a merőlegességet és a Pitagorasz-tételt.
        <br><i>1. lépés (vetület és hiba):</i> $Pb$ egyszerűen $P$ első oszlopa: <b>$p=\frac{1}{3}(2,1,-1).$</b> A maradék <b>$e=b-p=\frac{1}{3}(1,-1,1).$</b>
        <br><i>2. lépés (merőlegesség):</i> $e\cdot a_1=\frac{1}{3}(1-1)=0,$ és $e\cdot a_2=\frac{1}{3}(-1+1)=0.$ Mindkét bázisvektorra merőleges.
        <br><i>3. lépés (Pitagorasz):</i> $\|p\|^2=\frac{4+1+1}{9}=\frac{2}{3},$ $\|e\|^2=\frac{1+1+1}{9}=\frac{1}{3}.$ Összegük $\frac{2}{3}+\frac{1}{3}=1=\|b\|^2.$</li>
      <li><b>2. feladat.</b> Bizonyítsd be, hogy egy projekciós mátrix ($P^2=P,$ $P^T=P$) sajátértékei csak $0$ és $1$ lehetnek, a nyoma pedig egyenlő az altér $r$ dimenziójával. Ellenőrizd a 96. lap $P$ mátrixán.
        <br><i>1. lépés (sajátértékek):</i> Ha $Pv=\lambda v$ ($v\ne 0$), akkor $P^2v=\lambda^2 v.$ Mivel $P^2=P,$ kapjuk: $\lambda^2 v=\lambda v,$ tehát $\lambda(\lambda-1)=0.$ Így <b>$\lambda=0$</b> vagy <b>$\lambda=1.$</b>
        <br><i>2. lépés (nyom):</i> A $\lambda=1$ sajátvektorai magát az $r$-dimenziós alteret feszítik ki, a $\lambda=0$ sajátvektorai az $n-r$ dimenziós komplementert. Mivel $P$ szimmetrikus, a nyoma a sajátértékek összege: $\operatorname{tr} P=r\cdot 1+(n-r)\cdot 0=r.$
        <br><i>3. lépés (próba):</i> A 96. lapon $\operatorname{tr} P=\frac{2+2+2}{3}=$ <b>$2,$</b> ami éppen a sík dimenziója.</li>
    </ol>
    <span class="folio">97</span>
  </section>

  <!-- ===== 98. lap (jobb): 4.4 legkisebb négyzetek levezetés ===== -->
  <section class="pg chap" data-name="4.4 · Legkisebb négyzetek">
    <p class="kicker">4.4, legkisebb négyzetek</p>
    <h2>Két út ugyanahhoz az egyenlethez</h2>
    <p class="dropcap">Adott $m$ mérés és $n\lt m$ ismeretlen. Az $Ax=b$ rendszer túlhatározott, pontos megoldása nincs. Azt az $\hat x$ vektort keressük, amelyre a hibák négyzetösszege a legkisebb.</p>
    <div class="formula">$$E(x)=\|Ax-b\|^2=(a_1^Tx-b_1)^2+\dots+(a_m^Tx-b_m)^2$$</div>
    <figure class="fig">${hibafel}<figcaption>Balra a hibanégyzet-függvény szintvonalai egyenes illesztésekor. Jobbra ugyanez a feladat vetítésként.</figcaption></figure>
    <p><b>1. út: geometria.</b> Az $Ax-b$ vektor hossza pontosan akkor a legkisebb, ha $Ax$ a $b$ merőleges vetülete a $C(A)$ oszloptérre. A 94. lapról tudjuk, hogy ehhez $A^TA\hat x=A^Tb$ kell.</p>
    <p><b>2. út: deriválás.</b> Egyenes illesztésekor a modell $y=C+Dt,$ a hibanégyzet $E(C,D)=\sum_{i=1}^m(C+Dt_i-b_i)^2.$ A minimumban $\partial E/\partial C=2\sum(C+Dt_i-b_i)=0$ és $\partial E/\partial D=2\sum t_i(C+Dt_i-b_i)=0.$ Rendezve:</p>
    <div class="formula">$$\begin{aligned}mC+\Bigl(\sum t_i\Bigr)D&=\sum b_i\\ \Bigl(\sum t_i\Bigr)C+\Bigl(\sum t_i^2\Bigr)D&=\sum t_ib_i\end{aligned}$$</div>
    <p>A két egyenlet együtthatómátrixa pontosan $A^TA,$ a jobb oldala $A^Tb,$ ahol $A$ első oszlopa csupa $1$-es, a második a $t_i$ időpontok oszlopa. A geometria és az analízis ugyanoda érkezik.</p>
    <span class="folio">98</span>
  </section>

  <!-- ===== 99. lap (bal): 4.4 négy mérésre illesztett egyenes ===== -->
  <section class="pg chap" data-name="4.4 · Egyenes illesztése négy mérésre">
    <p class="kicker">4.4, kidolgozott illesztés</p>
    <h2>Egyenes négy mérési pontra</h2>
    <p class="dropcap">A 0., 1., 2. és 3. órában $1,$ $3,$ $4$ és $4$ a mért érték. A pontok nem esnek egy egyenesre. Keressük a legjobb $y=C+Dt$ egyenest.</p>
    <figure class="fig">${egyenes4}<figcaption>Balra a négy mérés és a legjobb egyenes. Jobbra ugyanez, ha az utolsó mérés 4 helyett 8.</figcaption></figure>
    <p><b>1. A rendszer és a normálegyenlet.</b> A négy egyenlet $C+0D=1,$ $C+D=3,$ $C+2D=4,$ $C+3D=4.$ Mátrixalakban $A=\left(\begin{smallmatrix}1&0\\1&1\\1&2\\1&3\end{smallmatrix}\right)$ és $b=(1,3,4,4)^T.$ Szorzással:</p>
    <div class="formula">$$A^TA=\begin{pmatrix}4&6\\6&14\end{pmatrix},\qquad A^Tb=\begin{pmatrix}12\\23\end{pmatrix}\;\implies\;\begin{cases}4C+6D=12\\6C+14D=23\end{cases}$$</div>
    <p><b>2. Megoldás és hibák.</b> A determináns $4\cdot 14-6^2=20.$ Innen $C=(14\cdot 12-6\cdot 23)/20=30/20=1{,}5$ és $D=(4\cdot 23-6\cdot 12)/20=20/20=1.$ Az egyenes $y=1{,}5+t,$ a vetület $p=(1{,}5;\;2{,}5;\;3{,}5;\;4{,}5),$ a hibák $e=(-0{,}5;\;0{,}5;\;0{,}5;\;-0{,}5).$</p>
    <p><b>3. Ellenőrzés.</b> Az $e$ merőleges $A$ mindkét oszlopára: $e\cdot(1,1,1,1)=0$ és $e\cdot(0,1,2,3)=0{,}5+1-1{,}5=0.$ A minimális hibanégyzet-összeg $\|e\|^2=0{,}25+0{,}25+0{,}25+0{,}25=1.$</p>
    <p class="takeaway"><b>Amire érzékeny</b>Ha a negyedik mérés $4$ helyett $8,$ az egyenes $y=0{,}7+2{,}2t$-re billen. A négyzet a nagy hibát bünteti a legjobban, ezért illesztés előtt nézd meg a pontokat, utána a hibákat.</p>
    <span class="folio">99</span>
  </section>

  <!-- ===== 100. lap (jobb): mérnöki kitérő ===== -->
  <section class="pg chap" data-name="Mérnöki kitérő · Parabola és GPS">
    <p class="kicker">mérnöki kitérő, görbék és helymeghatározás</p>
    <h2>Parabola illesztése és a GPS elve</h2>
    <p class="dropcap">A legkisebb négyzetek módszere nem csak egyenesekre működik. Bármely görbe illeszthető vele, ha az ismeretlen együtthatókban lineáris.</p>
    <figure class="fig">${parabola}<figcaption>Balra öt pontra illesztett parabola. Jobbra három zajos távolságkör: a metszetük helyett a legkisebb hibájú pontot keressük.</figcaption></figure>
    <p><b>Parabola öt pontra.</b> A $t=-2,-1,0,1,2$ időpontokban $b=(0,0,1,0,0)$ a mért érték. A modell $y=C+Dt+Et^2.$ Bár $t^2$ nemlineáris az időben, a $(C,D,E)$ ismeretlenekben lineáris. A tervezési mátrix $A$ három oszlopa az $1,$ $t$ és $t^2$ értékeket tartalmazza:</p>
    <div class="formula">$$A^TA=\begin{pmatrix}5&0&10\\0&10&0\\10&0&34\end{pmatrix},\qquad A^Tb=\begin{pmatrix}1\\0\\0\end{pmatrix}$$</div>
    <p>A szimmetrikus $t$ rács miatt a második oszlop merőleges a másik kettőre, ezért $D$ elválik: $10D=0\implies D=0.$ A maradék két egyenletből ($5C+10E=1,$ $10C+34E=0$) $C=\frac{17}{35}\approx 0{,}486$ és $E=-\frac{1}{7}\approx -0{,}143.$</p>
    <p><b>GPS-helymeghatározás.</b> A vevő négy ismeretlent keres: a három $(x,y,z)$ koordinátát és saját órájának $\delta t$ eltérését. Négy műhold elvileg elég lenne, de a telefon egyszerre 6–10 műhold jelét méri. A közelítő hely körül linearizált rendszer túlhatározott, $m\times 4$-es egyenletrendszer, amelyből $A^TA\hat x=A^Tb$ adja a helyet, majd néhány lépésben finomít.</p>
    <span class="folio">100</span>
  </section>

  <!-- ===== 101. lap (bal): 4.4 feladatok ===== -->
  <section class="pg chap" data-name="4.4 · Lépésenként megoldott feladatok">
    <p class="kicker">4.4, kidolgozott feladatok</p>
    <h2>Két feladat: egyenes és rugómérés</h2>
    <p class="dropcap">Az első feladatban elhagyjuk a tengelymetszetet, és megnézzük, mi változik a hibákon. A másodikban négy laboratóriumi mérésből becsülünk rugóállandót.</p>
    <ol class="steps">
      <li><b>1. feladat.</b> Illessz origón átmenő $y=Dt$ egyenest az $(1,2),$ $(2,3),$ $(3,7)$ pontokra.
        <br><i>1. lépés (mátrix):</i> Egyetlen ismeretlen van, tehát $A=(1,2,3)^T$ és $b=(2,3,7)^T.$
        <br><i>2. lépés (normálegyenlet):</i> $A^TA=1^2+2^2+3^2=14,$ és $A^Tb=1\cdot 2+2\cdot 3+3\cdot 7=29.$ Így <b>$\hat D=\frac{29}{14}\approx 2{,}071.$</b>
        <br><i>3. lépés (hibák):</i> $p=\frac{1}{14}(29,58,87),$ $e=b-p=\frac{1}{14}(-1,-16,11).$ Próba: $e\cdot a=\frac{1}{14}(-1-32+33)=0.$ A hibák összege itt $-6/14\ne 0,$ mert a modellben nem szerepelt a konstans $(1,1,1)$ oszlop.</li>
      <li><b>2. feladat.</b> Egy rugó megnyúlását $F=(0,1,2,3)\;\text{N}$ terhelésnél mértük: $s=(0,2,5,6)\;\text{mm}.$ Illessz $s=C+DF$ egyenest, és becsüld meg a $k=1/D$ rugóállandót.
        <br><i>1. lépés (normálegyenlet):</i> A terhelések ugyanazok, mint a 99. lapon, ezért $A^TA=\left(\begin{smallmatrix}4&6\\6&14\end{smallmatrix}\right)$ és $\det=20.$ A jobb oldal $A^Tb=\left(\begin{smallmatrix}0+2+5+6\\0+2+10+18\end{smallmatrix}\right)=\left(\begin{smallmatrix}13\\30\end{smallmatrix}\right).$
        <br><i>2. lépés (együtthatók):</i> $C=(14\cdot 13-6\cdot 30)/20=2/20=$ <b>$0{,}1\;\text{mm},$</b> és $D=(4\cdot 30-6\cdot 13)/20=42/20=$ <b>$2{,}1\;\text{mm/N}.$</b>
        <br><i>3. lépés (rugóállandó és próba):</i> $k=1/(2{,}1\cdot 10^{-3}\;\text{m/N})\approx$ <b>$476\;\text{N/m}.$</b> A hibák $(-0{,}1;\;-0{,}2;\;0{,}7;\;-0{,}4)\;\text{mm},$ összegük $0,$ és $e\cdot F=-0{,}2+1{,}4-1{,}2=0.$</li>
    </ol>
    <span class="folio">101</span>
  </section>

  <!-- ===== 102. lap (jobb): 4.5 ortogonális mátrixok ===== -->
  <section class="pg chap" data-name="4.5 · Ortogonális mátrixok">
    <p class="kicker">4.5, ortogonális mátrixok</p>
    <h2>Forgatás, tükrözés és a $Q^TQ=I$ képlet</h2>
    <p class="dropcap">Ha egy $m\times n$-es $Q$ mátrix oszlopai egységnyi hosszúak és páronként merőlegesek (<i>orthonormáltak</i>), a vetítés és az inverz számolása radikálisan leegyszerűsödik.</p>
    <div class="formula">$$Q^TQ=I,\qquad \text{ha }Q\text{ négyzetes: }Q^{-1}=Q^T$$</div>
    <figure class="fig">${ortog}<figcaption>A $Q=\frac{1}{5}\left(\begin{smallmatrix}3&-4\\4&3\end{smallmatrix}\right)$ forgatás az $(5,10)$ vektort a $(-5,10)$-be viszi. A hossz $\sqrt{125}$ marad.</figcaption></figure>
    <p><b>Hossz- és szögtartás bizonyítása.</b> Bármely $x,y$ vektorra $\|Qx\|^2=(Qx)^T(Qx)=x^TQ^TQx=x^TIx=\|x\|^2,$ és ugyanígy $(Qx)^T(Qy)=x^TQ^TQy=x^Ty.$ A $Q$ tehát sem a hosszakat, sem a szögeket nem változtatja meg. Négyzetes esetben csak forgatás, tükrözés vagy ezek kombinációja lehet.</p>
    <p><b>Vetítés orthonormált bázisra.</b> Ha a $P=Q(Q^TQ)^{-1}Q^T$ képletbe beírod a $Q^TQ=I$ azonosságot, az inverz eltűnik:</p>
    <div class="formula">$$\hat x=Q^Tb,\qquad p=QQ^Tb,\qquad P=QQ^T$$</div>
    <p>Nincs egyenletrendszer, csak $n$ darab skalárszorzat. Ha $Q$ négyzetes is, akkor $QQ^T=I,$ és minden $b$ felbomlik: $b=(q_1^Tb)q_1+\dots+(q_n^Tb)q_n.$</p>
    <p class="takeaway"><b>Ezért szeretik a számolásban</b>A $Q^TQ=I$ feltétel ingyen adja az inverzet, és szorzáskor a kerekítési hiba sem nő meg, mert $\|Qx\|=\|x\|.$</p>
    <span class="folio">102</span>
  </section>

  <!-- ===== 103. lap (bal): 4.5 Gram–Schmidt 2D ===== -->
  <section class="pg chap" data-name="4.5 · Gram–Schmidt">
    <p class="kicker">4.5, Gram–Schmidt</p>
    <h2>Merőleges bázis készítése</h2>
    <p class="dropcap">Az orthonormált bázissal könnyű számolni, de a feladatok ritkán adják készen. Ha független $a,b,c$ vektorokat kaptál, sorban kivonhatod mindegyikből azt a részt, amely az előző irányokban már benne van.</p>
    <figure class="fig">${gs2d}<figcaption>A $b=(4,8)$ vektorból kivonjuk az $A_1=(3,1)$ irányú $(6,2)$ vetületet. A maradék $B_2=(-2,6)$ merőleges rá.</figcaption></figure>
    <p><b>1. lépés.</b> Az első vektor iránya marad: $A_1=a,$ egységnyire osztva $q_1=A_1/\|A_1\|.$</p>
    <p><b>2. lépés.</b> A másodikból vond ki az első irányú vetületét, majd normáld:</p>
    <div class="formula">$$B_2=b-(q_1^Tb)\,q_1,\qquad q_2=\frac{B_2}{\|B_2\|}$$</div>
    <p>Ellenőrzés: $q_1^TB_2=q_1^Tb-(q_1^Tb)(q_1^Tq_1)=q_1^Tb-q_1^Tb=0,$ mert $q_1^Tq_1=1.$ A két irány merőleges.</p>
    <p><b>3. lépés.</b> A harmadik vektorból már mindkét korábbi vetületet vonod ki: $C_3=c-(q_1^Tc)\,q_1-(q_2^Tc)\,q_2,$ majd $q_3=C_3/\|C_3\|.$ A kifeszített altér közben nem változik.</p>
    <p><b>Példa (az ábra).</b> $a=(3,1)$ és $b=(4,8).$ Ekkor $\|a\|=\sqrt{10},$ a levont vetület $\frac{20}{10}(3,1)=(6,2),$ így $B_2=(-2,6),$ amelynek hossza $\sqrt{40}=2\sqrt{10}.$ Egységnyire osztva $q_1=\frac{1}{\sqrt{10}}(3,1)$ és $q_2=\frac{1}{\sqrt{10}}(-1,3).$</p>
    <span class="folio">103</span>
  </section>

  <!-- ===== 104. lap (jobb): 4.5 3D Gram–Schmidt és A = QR ===== -->
  <section class="pg chap" data-name="4.5 · Az A = QR felbontás">
    <p class="kicker">4.5, az A = QR felbontás</p>
    <h2>Gram–Schmidt mátrixalakban</h2>
    <p class="dropcap">A Gram–Schmidt-eljárás közben minden eredeti oszlopot az addigi $q_i$ vektorok kombinációjaként kaptál meg. Ez mátrixszorzással az $A=QR$ felbontás.</p>
    <figure class="fig">${qr3d}<figcaption>A három ferde oszlopból a Gram–Schmidt-lépések három merőleges, egységnyi hosszú irányt csinálnak.</figcaption></figure>
    <p>Mivel $a$ csak $q_1$-et használ, $b$ csak $q_1$-et és $q_2$-t, $c$ pedig mindhármat, az együtthatókból felső háromszögmátrix lesz. Ha balról megszorzod $A=QR$-t $Q^T$-vel, a $Q^TQ=I$ miatt $R=Q^TA,$ vagyis $r_{ij}=q_i^Ta_j,$ a főátlón pedig a normálás előtti hosszak állnak.</p>
    <div class="formula">$$\begin{aligned}A=QR\;\implies\;A^TA\hat x=A^Tb&\;\Longleftrightarrow\;R^TR\hat x=R^TQ^Tb\\ &\;\Longleftrightarrow\;R\hat x=Q^Tb\end{aligned}$$</div>
    <p><b>Végigszámolt $3\times 3$-as példa.</b> Legyen $a=(1,2,2),$ $b=(3,0,3),$ $c=(1,5,-1).$
      <br>1. $\|a\|=3,$ így $q_1=\frac{1}{3}(1,2,2)$ és $r_{11}=3.$
      <br>2. $r_{12}=q_1^Tb=\frac{1}{3}(3+0+6)=3.$ A maradék $B_2=(3,0,3)-3q_1=(2,-2,1),$ hossza $r_{22}=3,$ tehát $q_2=\frac{1}{3}(2,-2,1).$
      <br>3. $r_{13}=q_1^Tc=\frac{1}{3}(1+10-2)=3,$ és $r_{23}=q_2^Tc=\frac{1}{3}(2-10-1)=-3.$ A maradék $C_3=(1,5,-1)-3q_1+3q_2=(2,1,-2),$ hossza $r_{33}=3,$ így $q_3=\frac{1}{3}(2,1,-2).$</p>
    <p>A felbontás tehát $Q=\frac{1}{3}\left(\begin{smallmatrix}1&2&2\\2&-2&1\\2&1&-2\end{smallmatrix}\right)$ és $R=\left(\begin{smallmatrix}3&3&3\\0&3&-3\\0&0&3\end{smallmatrix}\right).$ Ellenőrzés: $Q^TQ=I$ és $QR=A.$</p>
    <span class="folio">104</span>
  </section>

  <!-- ===== 105. lap (bal): 4.5 numerikus stabilitás és Householder ===== -->
  <section class="pg chap" data-name="4.5 · Numerikus stabilitás">
    <p class="kicker">4.5, miért jobb a QR gépen</p>
    <h2>Amikor az $A^TA$ elrontja a pontosságot</h2>
    <p class="dropcap">Papíron az $A^TA\hat x=A^Tb$ és az $R\hat x=Q^Tb$ ugyanazt az eredményt adja. Számítógépen, véges számjegyű aritmetikával nagy lehet a különbség.</p>
    <p><b>A csapda.</b> Legyen $A=\left(\begin{smallmatrix}1&1\\\varepsilon&0\\0&\varepsilon\end{smallmatrix}\right),$ ahol $\varepsilon=10^{-4}.$ A két oszlop tisztán független. Ha viszont kiszámolod $A^TA$-t:</p>
    <div class="formula">$$A^TA=\begin{pmatrix}1+\varepsilon^2&1\\1&1+\varepsilon^2\end{pmatrix}=\begin{pmatrix}1+10^{-8}&1\\1&1+10^{-8}\end{pmatrix}$$</div>
    <p>Hét értékes jegyre kerekítő számábrázolásban $1+10^{-8}$ már egyszerűen $1.$ Az $A^TA$ mátrix mind a négy eleme $1$ lesz, a rendszer szingulárissá omlik, pedig $A$ még jól kezelhető volt. Az $A^TA$ képzése négyzetre emeli a numerikus érzékenységet (a kondíciószámot).</p>
    <figure class="fig">${house}<figcaption>Householder-tükrözés: az $a=(3,4)$ vektort az $u$-ra merőleges tükörre vetítve átfordítjuk az $(5,0)$ irányba, hossztartással.</figcaption></figure>
    <p><b>A megoldás: Householder-tükrözések.</b> A programkönyvtárak az $A=QR$ felbontást közvetlenül $A$-n, tükrözésekkel számolják. Egy $u$ egységvektorra merőleges tükrözés mátrixa $H=I-2uu^T.$ Szimmetrikus és ortogonális ($H^TH=I$), tehát nem növeli a kerekítési hibát. Minden oszlop alatti elemeket egyetlen tükrözéssel nulláz ki, $A^TA$ kiszámítása nélkül.</p>
    <span class="folio">105</span>
  </section>

  <!-- ===== 106. lap (jobb): 4.5 feladatok ===== -->
  <section class="pg chap" data-name="4.5 · Lépésenként megoldott feladatok">
    <p class="kicker">4.5, kidolgozott feladatok</p>
    <h2>Két feladat: $A=QR$ és $R\hat x=Q^Tb$</h2>
    <p class="dropcap">Bontsunk fel egy $4\times 2$-es mátrixot Gram–Schmidt-tel, majd oldjuk meg vele a legkisebb négyzetek feladatát $A^TA$ nélkül.</p>
    <ol class="steps">
      <li><b>1. feladat.</b> Készíts $A=QR$ felbontást az $A=\left(\begin{smallmatrix}1&2\\1&0\\1&2\\1&0\end{smallmatrix}\right)$ mátrixra.
        <br><i>1. lépés ($q_1$):</i> Az első oszlop $a_1=(1,1,1,1),$ hossza $\|a_1\|=\sqrt{4}=2.$ Így $r_{11}=2$ és <b>$q_1=\frac{1}{2}(1,1,1,1).$</b>
        <br><i>2. lépés ($q_2$):</i> A vetület együtthatója $r_{12}=q_1^Ta_2=\frac{1}{2}(2+0+2+0)=2.$ A maradék $B_2=(2,0,2,0)-2\cdot\frac{1}{2}(1,1,1,1)=(1,-1,1,-1).$ Ennek hossza $r_{22}=\sqrt{4}=2,$ tehát <b>$q_2=\frac{1}{2}(1,-1,1,-1).$</b>
        <br><i>3. lépés (mátrixok):</i> $Q=\frac{1}{2}\left(\begin{smallmatrix}1&1\\1&-1\\1&1\\1&-1\end{smallmatrix}\right)$ és $R=\left(\begin{smallmatrix}2&2\\0&2\end{smallmatrix}\right).$ Ellenőrzés: $Q^TQ=I_2$ és $QR=A.$</li>
      <li><b>2. feladat.</b> Az előző $A$ mátrixszal és $b=(3,1,5,3)^T$ vektorral oldd meg a legkisebb négyzetek feladatát az $R\hat x=Q^Tb$ egyenletből.
        <br><i>1. lépés ($Q^Tb$):</i> $q_1^Tb=\frac{1}{2}(3+1+5+3)=6,$ és $q_2^Tb=\frac{1}{2}(3-1+5-3)=2.$ Így $Q^Tb=(6,2)^T.$
        <br><i>2. lépés (visszafelé helyettesítés):</i> $\left(\begin{smallmatrix}2&2\\0&2\end{smallmatrix}\right)\left(\begin{smallmatrix}\hat x_1\\\hat x_2\end{smallmatrix}\right)=\left(\begin{smallmatrix}6\\2\end{smallmatrix}\right).$ Az alsó sorból $2\hat x_2=2\implies$ <b>$\hat x_2=1.$</b> A felsőből $2\hat x_1+2=6\implies$ <b>$\hat x_1=2.$</b>
        <br><i>3. lépés (próba):</i> $p=A\hat x=(4,2,4,2),$ a hiba $e=b-p=(-1,-1,1,1).$ Ellenőrzés: $a_1^Te=0$ és $a_2^Te=-2+2=0.$</li>
    </ol>
    <span class="folio">106</span>
  </section>

  <!-- ===== 107. lap (bal): kitekintés – az SVD ===== -->
  <section class="pg chap" data-name="Kitekintés · Az SVD">
    <p class="kicker">kitekintés, a négy fejezet együtt</p>
    <h2>A szingulárisérték-felbontás</h2>
    <p class="dropcap">A 2. fejezetben láttuk, hogy egy szimmetrikus négyzetes mátrix merőleges sajátvektorok mentén nyújt. Mi történik egy tetszőleges, akár téglalap alakú $m\times n$-es $A$ mátrixszal?</p>
    <figure class="fig">${svd}<figcaption>Az $A=\left(\begin{smallmatrix}2&2\\-1&1\end{smallmatrix}\right)$ mátrix az egységkört ellipszissé viszi. A két merőleges bemeneti tengely ($v_1,v_2$) két merőleges kimeneti tengelybe ($\sigma_1u_1,\sigma_2u_2$) érkezik.</figcaption></figure>
    <p>Minden mátrixnak létezik két orthonormált bázisa, egy a bemeneti térben ($v_1,\dots,v_n$) és egy a kimenetiben ($u_1,\dots,u_m$), amelyek között a mátrix egyszerű nyújtásként hat: $Av_i=\sigma_i u_i.$ Mátrixalakban ez az <i>SVD</i> (szingulárisérték-felbontás):</p>
    <div class="formula">$$A=U\Sigma V^T$$</div>
    <p>Itt $V$ és $U$ ortogonális mátrixok, $\Sigma$ pedig a $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r\gt 0$ szinguláris értékeket tartalmazza a főátlóján. Az első $r$ oszlop $V$-ben a sortér $C(A^T),$ a maradék a nulltér $N(A)$ orthonormált bázisa; $U$-ban ugyanígy az oszloptér $C(A)$ és a bal oldali nulltér $N(A^T)$ bázisa jelenik meg.</p>
    <p><b>Példa (az ábra).</b> $A=\left(\begin{smallmatrix}2&2\\-1&1\end{smallmatrix}\right)$ esetén $A^TA=\left(\begin{smallmatrix}5&3\\3&5\end{smallmatrix}\right),$ sajátértékei $8$ és $2,$ tehát $\sigma_1=2\sqrt{2}$ és $\sigma_2=\sqrt{2}.$ A $v_1=\frac{1}{\sqrt{2}}(1,1)$ és $v_2=\frac{1}{\sqrt{2}}(1,-1)$ irányokat $A$ a $2\sqrt{2}(1,0)$ és $\sqrt{2}(0,-1)$ tengelyekbe viszi. Minden lineáris leképezés három egyszerű lépés: forgatás ($V^T$), nyújtás ($\Sigma$), forgatás ($U$).</p>
    <span class="folio">107</span>
  </section>

  <!-- ===== 108. lap (jobb): összekötő feladat ===== -->
  <section class="pg chap" data-name="4. fejezet · Összekötő feladat">
    <p class="kicker">4. fejezet, összekötő feladat</p>
    <h2>Ugyanaz a 3D feladat, $A=QR$ úton</h2>
    <p class="dropcap">Térjünk vissza a 96. lap feladatához: $A=\left(\begin{smallmatrix}1&0\\1&1\\0&1\end{smallmatrix}\right)$ és $b=(2,4,3)^T.$ Akkor $A^TA$-t invertáltuk. Most oldjuk meg a fejezet teljes eszköztárával, inverz nélkül.</p>
    <ol class="steps">
      <li><b>1. Gram–Schmidt ($A=QR$).</b> Az első oszlop $a_1=(1,1,0),$ hossza $\sqrt{2},$ így $q_1=\frac{1}{\sqrt{2}}(1,1,0)$ és $r_{11}=\sqrt{2}.$ A másodiknál $r_{12}=q_1^Ta_2=\frac{1}{\sqrt{2}}(0+1+0)=\frac{1}{\sqrt{2}}.$ A maradék $B_2=(0,1,1)-\frac{1}{2}(1,1,0)=(-\frac{1}{2},\frac{1}{2},1),$ hossza $r_{22}=\sqrt{\frac{1}{4}+\frac{1}{4}+1}=\sqrt{\frac{3}{2}}.$ Normálva $q_2=\frac{1}{\sqrt{6}}(-1,1,2).$
        <div class="formula">$$Q=\begin{pmatrix}1/\sqrt{2}&-1/\sqrt{6}\\1/\sqrt{2}&1/\sqrt{6}\\0&2/\sqrt{6}\end{pmatrix},\qquad R=\begin{pmatrix}\sqrt{2}&1/\sqrt{2}\\0&\sqrt{3/2}\end{pmatrix}$$</div></li>
      <li><b>2. Projekciós mátrix inverz nélkül.</b> Számold ki $P=QQ^T=q_1q_1^T+q_2q_2^T$ összegét:
        <br>$P=\frac{1}{2}\left(\begin{smallmatrix}1&1&0\\1&1&0\\0&0&0\end{smallmatrix}\right)+\frac{1}{6}\left(\begin{smallmatrix}1&-1&-2\\-1&1&2\\-2&2&4\end{smallmatrix}\right)=\frac{1}{3}\left(\begin{smallmatrix}2&1&-1\\1&2&1\\-1&1&2\end{smallmatrix}\right).$ Pontosan a 96. lap $P$ mátrixa.</li>
      <li><b>3. Megoldás $R\hat x=Q^Tb$-ből.</b> $q_1^Tb=\frac{2+4}{\sqrt{2}}=\frac{6}{\sqrt{2}},$ és $q_2^Tb=\frac{-2+4+6}{\sqrt{6}}=\frac{8}{\sqrt{6}}.$ Az alsó sorból $\sqrt{\frac{3}{2}}\,\hat x_2=\frac{8}{\sqrt{6}},$ innen <b>$\hat x_2=\frac{8}{3}.$</b> A felsőből $\sqrt{2}\,\hat x_1+\frac{1}{\sqrt{2}}\cdot\frac{8}{3}=\frac{6}{\sqrt{2}},$ szorozva $\sqrt{2}$-vel $2\hat x_1+\frac{8}{3}=6,$ innen <b>$\hat x_1=\frac{5}{3}.$</b></li>
      <li><b>4. Pitagorasz-ellenőrzés.</b> $p=A\hat x=\frac{1}{3}(5,13,8),$ $e=\frac{1}{3}(1,-1,1).$ Itt $\|p\|^2=\frac{25+169+64}{9}=\frac{258}{9}$ és $\|e\|^2=\frac{3}{9}.$ Összegük $\frac{261}{9}=29=2^2+4^2+3^2=\|b\|^2.$</li>
    </ol>
    <span class="folio">108</span>
  </section>

  <!-- ===== 109. lap (bal): áttekintő táblázat ===== -->
  <section class="pg chap" data-name="4. fejezet · Áttekintő">
    <p class="kicker">4. fejezet, áttekintő</p>
    <h2>Az ortogonalitás egy lapon</h2>
    <p class="dropcap">A fejezet összes képlete egyetlen gondolat köré épül: a merőleges adja a legrövidebb távolságot, az ortogonális bázis pedig a legtisztább számolást.</p>
    <table class="mtab">
      <tr><th>Fogalom</th><th>Képlet</th><th>Mire használod</th></tr>
      <tr><td>Skalárszorzat</td><td>$a^Tb=\|a\|\|b\|\cos\theta$</td><td>szög és merőlegesség ($a^Tb=0$)</td></tr>
      <tr><td>Komplementer</td><td>$\dim S+\dim S^\perp=n$</td><td>$C(A^T)\perp N(A)$, $C(A)\perp N(A^T)$</td></tr>
      <tr><td>Vetítés egyenesre</td><td>$p=\frac{a^Tb}{a^Ta}a,\; P=\frac{aa^T}{a^Ta}$</td><td>legközelebbi pont, számtani közép</td></tr>
      <tr><td>Vetítés altérre</td><td>$P=A(A^TA)^{-1}A^T$</td><td>$P^2=P,\; P^T=P,\; \operatorname{tr} P=r$</td></tr>
      <tr><td>Normálegyenlet</td><td>$A^TA\hat x=A^Tb$</td><td>legkisebb négyzetek, illesztés</td></tr>
      <tr><td>Ortogonális $Q$</td><td>$Q^TQ=I,\; P=QQ^T$</td><td>hossz- és szögtartás, $Q^{-1}=Q^T$</td></tr>
      <tr><td>$A=QR$</td><td>$R\hat x=Q^Tb$</td><td>stabil megoldás $A^TA$ nélkül</td></tr>
      <tr><td>SVD</td><td>$A=U\Sigma V^T$</td><td>bármely $m\times n$ mátrix felbontása</td></tr>
    </table>
    <p>Ha túlhatározott rendszerrel találkozol, a sorrend ez. Előbb nézd meg, függetlenek-e $A$ oszlopai. Kicsi, jól kondicionált feladatnál kézzel elég az $A^TA\hat x=A^Tb$ normálegyenlet. Gépen, sok változónál vagy közeli oszlopoknál bontsd $A=QR$-re, és oldd meg $R\hat x=Q^Tb$-t.</p>
    <p class="takeaway"><b>A kötet íve</b>Az 1. fejezet megoldotta $Ax=b$-t. A 2. megtalálta a megmaradó irányokat. A 3. feltérképezte a négy alteret. A 4. akkor is ad választ, amikor pontos megoldás nincs.</p>
    <span class="folio">109</span>
  </section>

  <!-- ===== 110. lap (jobb): összefoglaló 4 ===== -->
  <section class="pg chap" data-name="Összefoglaló · 4. fejezet">
    <p class="kicker">4. fejezet, összefoglaló</p>
    <h2>Ami ebből megmarad</h2>
    <ul class="sumlist">
      <li><b>Skalárszorzat.</b> $a\cdot b=0,$ ha a két vektor merőleges. Ebből jön az $n$ dimenziós Pitagorasz-tétel is.</li>
      <li><b>Vetítés egyenesre.</b> A legközelebbi pont $p=\frac{a^Tb}{a^Ta}a.$ A maradék merőleges az egyenesre.</li>
      <li><b>Vetítés altérre.</b> $P=A(A^TA)^{-1}A^T.$ Kétszer vetíteni ugyanaz, mint egyszer ($P^2=P,$ $P^T=P$).</li>
      <li><b>Legkisebb négyzetek.</b> Ha nincs pontos megoldás, a hiba legyen merőleges minden oszlopra: $A^TA\hat x=A^Tb.$</li>
      <li><b>Ortogonális mátrix.</b> $Q^TQ=I.$ A hosszak és a szögek nem változnak, vetítésnél $P=QQ^T.$</li>
      <li><b>Gram–Schmidt és $A=QR.$</b> Vond ki az előző irányok vetületét. A legkisebb négyzetek egyenlete $R\hat x=Q^Tb$ lesz.</li>
      <li><b>SVD.</b> $A=U\Sigma V^T.$ Bármely mátrix bemeneti és kimeneti ortogonális bázisa egyetlen képletben.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>Keress a $(2,1)$ vektorhoz olyan vektort, amely merőleges rá és ugyanolyan hosszú. Hány ilyen van?</li>
        <li>A 99. lap négy hibájának összege nulla, a 101. lap 1. feladatában viszont nem nulla. Mi a különbség a két $A$ mátrix között?</li>
        <li>Ha egy $3\times 3$-as $P$ projekciós mátrix nyoma $1,$ milyen alakú altérre vetít?</li>
      </ol>
    </div>
    <span class="folio">110</span>
  </section>

  <!-- ===== 111. lap (bal): kísérlet útmutató 4 ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató (4. fejezet)">
    <p class="kicker">kísérlet, útmutató</p>
    <h2>Mire figyelj a kísérletben?</h2>
    <p class="dropcap">Egy vektort vetítünk egy egyenesre. Az arany nyíl a $b,$ a vörös a vetülete, a $p,$ a szaggatott a maradék $r.$ A felső csúszka az egyenest forgatja, a két alsó a $b$-t mozgatja.</p>
    <ol class="steps">
      <li><b>Általános.</b> Forgasd körbe az egyenest. A vetület nő és fogy, a maradék mindig merőleges marad.</li>
      <li><b>Merőleges.</b> A vetület nulla, a maradék maga a $b.$</li>
      <li><b>Párhuzamos.</b> Az egyenes $30^\circ$-os, a $b$ közel esik hozzá. A maradék hossza csak $0{,}13.$</li>
      <li><b>45°.</b> A $b=(2,2)$ pontosan az egyenesen van. Nincs maradék, a vetítés nem változtat rajta.</li>
    </ol>
    <p>Ha csak az egyenest forgatod, a $\|p\|$ és az $\|r\|$ egymás rovására változik. A $\|p\|^2+\|r\|^2$ összeg minden állásban a $b$ hosszának négyzete, mert a három vektor derékszögű háromszöget zár be.</p>
    <p class="takeaway"><b>Keresd meg</b>Állíts be egy tetszőleges $b$-t, és forgasd az egyenest, amíg a maradék a legkisebb. Éppen a $b$ irányánál fogsz megállni.</p>
    <span class="folio">111</span>
  </section>

  <!-- ===== 112. lap (jobb): kísérlet ===== -->
  <section class="pg demo-page" data-name="Kísérlet · Az ortogonalitás">
    <div class="demo-head"><h3>Az ortogonalitás</h3><span>húzd a csúszkákat</span></div>
    <div class="demo" data-demo="strang-d">
      <div class="dcv"><canvas aria-label="Vetítés egy egyenesre: b, p és a merőleges r"></canvas></div>
      <div class="demo-ctl">
        <div class="chips" role="group" aria-label="Kész példák">
          <button class="chip on" type="button" data-preset="gen">Általános</button>
          <button class="chip" type="button" data-preset="perp">Merőleges</button>
          <button class="chip" type="button" data-preset="par">Párhuzamos</button>
          <button class="chip" type="button" data-preset="fortyfive">45°</button>
        </div>
        <div class="rowc"><label for="sd-t">θ (fok)</label><input id="sd-t" type="range" data-k="t" min="-90" max="90" step="1" value="20"><span class="val" data-v="t">20°</span></div>
        <div class="rowc"><label for="sd-x">b₁</label><input id="sd-x" type="range" data-k="x" min="-3" max="3" step="0.05" value="2"><span class="val" data-v="x">2,00</span></div>
        <div class="rowc"><label for="sd-y">b₂</label><input id="sd-y" type="range" data-k="y" min="-3" max="3" step="0.05" value="2"><span class="val" data-v="y">2,00</span></div>
        <div class="readout"><span>b·u $=$ <b data-dot>—</b></span><span>|p| $=$ <b data-pn>—</b></span><span>|r| $=$ <b data-rn>—</b></span></div>
      </div>
    </div>
    <p class="demo-note">Arany nyíl: b. Vörös: a vetülete, p. Szaggatott: a maradék, r.</p>
    <span class="folio">112</span>
  </section>
`, 4);
}
