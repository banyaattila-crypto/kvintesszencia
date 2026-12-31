'use strict';
/* V. kötet, 12. fejezet: Különös attraktorok. Az ábrák az egyenletekből számolódnak.
   Kivétel a vonzási határ két képe: ezeket a teszt/szamok/fejezet-12.py --kep számolja ki, mert betöltéskor túl sokáig tartana. */
const LEMEZ=(()=>{
/* x'' + δx' − x + x³ = F cos t, negyedrendű Runge–Kutta; egy ütem = 2π, N lépésben. Az ábrák és a kísérlet is ezt használja. */
const N=48,H=2*Math.PI/N,C=[...Array(2*N+1)].map((_,i)=>Math.cos(i*H/2));
const lepes=(s,i,F,d)=>{const x=s[0],y=s[1],f0=F*C[2*i],f1=F*C[2*i+1],f2=F*C[2*i+2],h=H/2,a=y,b=-d*y+x-x*x*x+f0,x1=x+h*a,y1=y+h*b,a1=y1,b1=-d*y1+x1-x1*x1*x1+f1,x2=x+h*a1,y2=y+h*b1,a2=y2,b2=-d*y2+x2-x2*x2*x2+f1,x3=x+H*a2,y3=y+H*b2,a3=y3,b3=-d*y3+x3-x3*x3*x3+f2;s[0]=x+H/6*(a+2*a1+2*a2+a3);s[1]=y+H/6*(b+2*b1+2*b2+b3)};
const utem=(s,F,d,n=1)=>{while(n--)for(let i=0;i<N;i++)lepes(s,i,F,d);return s};
return{N,H,lepes,utem}})();
{
const{megold,ut,V,A,K,vonal,doboz,sor}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const teng=(x0,x1,y,y0,y1)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x0} ${y0}V${y1}"/>`;
/* sok apró pont egyetlen útvonalban */
const por=(p,X,Y,s=V,w=1)=>`<path d="${p.map(q=>`M${X(q).toFixed(1)} ${Y(q).toFixed(1)}h.01`).join('')}" style="fill:none;${s};stroke-width:${w};stroke-linecap:round"/>`;
const idojel=(F,s,n)=>{const o=[s[0]];for(let k=0;k<n;k++)for(let i=0;i<LEMEZ.N;i++){LEMEZ.lepes(s,i,F,.25);if(i%2)o.push(s[0])}return o};

/* 219. lap */
const nyito=(()=>{const o=idojel(.4,[0,0],26),X=i=>172+i*286/(o.length-1),Y=x=>84-x*32,lem=(d,s,w,e='')=>vonal(`M84 34C84 70 ${84+d*.35} 92 ${84+d} 118`,s,w,e);return svg('Balra acéllemez két mágnes között egy rázott keretben, jobbra a lemez végének mozgása: szabálytalanul ugrál a két oldal között',`${doboz(14,140)}${doboz(164,302)}${cim(26,'A BERENDEZÉS')}${cim(176,'A LEMEZ VÉGE: FÖNT JOBB, LENT BAL')}<path d="M34 34H134M34 34V134H134V34" style="fill:none;stroke:#3a2c1c;stroke-width:2.4"/>${lem(-24,A,1.6,'stroke-dasharray:4 3')}${lem(24,V,3)}<rect x="46" y="124" width="24" height="10" fill="#a87420"/><rect x="98" y="124" width="24" height="10" fill="#a87420"/><path class="fax faxa" d="M76 140H52"/><path class="fax faxa" d="M92 140H116"/><path class="fax" d="M168 ${Y(1)}H462M168 ${Y(-1)}H462" style="opacity:.45;stroke-dasharray:3 3"/>${vonal(ut(o.map((v,i)=>[i,v]),q=>X(q[0]),q=>Y(q[1])),V,1.2)}`)})();

/* 220. lap: nyújtás és hajtás; a négyzetet egy U alakú sávba viszi */
const hajt=([x,y])=>{const r=.3,l=.5,L=2*l+PI*r,s=x*L,t=(y-.5)*.24;if(s<l)return[.07+s,.2+t];if(s<l+PI*r){const a=(s-l)/r-PI/2;return[.07+l+(r-t)*Math.cos(a),.5+(r-t)*Math.sin(a)]}return[.07+l-(s-l-PI*r),.8-t]};
const teszta=svg('Egy téglalap egyszer, kétszer, háromszor kinyújtva és félbehajtva: egyre több, egyre vékonyabb réteg',[1,2,3].map((n,i)=>{const x=14+155*i,X=q=>x+16+q[0]*112,Y=q=>140-q[1]*112,m=700;let P=[...sor(0,1,m,t=>[t,0]),...sor(0,1,12,t=>[1,t]),...sor(1,0,m,t=>[t,1]),...sor(1,0,12,t=>[0,t])];for(let k=0;k<n;k++)P=P.map(hajt);return doboz(x,142)+cim(x+8,`${n}. HAJTÁS: ${2**n} RÉTEG`)+`<path d="${ut(P,X,Y)}Z" style="fill:#a87420;fill-opacity:.4;stroke:#8c1d1d;stroke-width:${n>2?.7:1.1}"/>`}).join(''));

/* 221. lap: a pék leképezése, a = 0,3 */
const pek=svg('A négyzet képe egy, két és három lépés után: kettő, négy, nyolc vízszintes csík',[1,2,3].map((n,i)=>{const x=14+155*i;let S=[[0,1]];for(let k=0;k<n;k++)S=S.flatMap(([a,b])=>[[.3*a,.3*b],[.5+.3*a,.5+.3*b]]);return doboz(x,142)+cim(x+8,`${n}. LÉPÉS: ${2**n} CSÍK`)+`<rect x="${x+18}" y="32" width="106" height="104" style="fill:none;stroke:#5f492a;stroke-width:.8"/>`+S.map(([a,b])=>`<rect x="${x+18}" y="${(136-b*104).toFixed(2)}" width="106" height="${((b-a)*104).toFixed(2)}" fill="${n%2?'#8c1d1d':'#a87420'}"/>`).join('')}).join(''));

/* 208–195211195223. lap: Hénon */
const HEN=(()=>{let x=0,y=0;const T=[[-1.4,1.4,-.42,.42],[.55,.7,.15,.21],[.625,.64,.185,.191]],o=[[],[],[]],K=[3500,2200,1300];for(let i=0;i<1600000&&o[2].length<K[2];i++){const z=1-1.4*x*x+y;y=.3*x;x=z;if(i<50)continue;for(let k=0;k<3;k++){const[a,b,c,d]=T[k];if(o[k].length<K[k]&&x>a&&x<b&&y>c&&y<d)o[k].push([x,y])}}return{T,o}})();
const henon=svg('A Hénon-attraktor: bumeráng alakú, több párhuzamos vonalból álló alakzat',`${doboz(14,452,8,134)}${por(HEN.o[0],q=>240+q[0]*158,q=>75-q[1]*150,V,1.1)}<rect x="${240+.55*158}" y="${75-.21*150}" width="${.15*158}" height="${.06*150}" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>${ft(240+.7*158+5,75-.18*150,'ezt nagyítjuk')}`);
const henzoom=svg('Két egymás utáni nagyítás a Hénon-attraktorba: mindkettőn egy, kettő és három vonalból álló csoportok',[1,2].map((k,i)=>{const x=14+233*i,[a,b,c,d]=HEN.T[k];return doboz(x,219)+cim(x+12,k===1?'KB. HÚSZSZOROS':'KB. KÉTSZÁZSZOROS')+por(HEN.o[k],q=>x+5+(q[0]-a)/(b-a)*209,q=>138-(q[1]-c)/(d-c)*108,V,k===1?1:1.2)+(k===1?`<rect x="${x+5+(.625-a)/(b-a)*209}" y="${138-(.191-c)/(d-c)*108}" width="${.015/(b-a)*209}" height="${.006/(d-c)*108}" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/>`:'')}).join(''));

/* 210–199215199227. lap: Rössler */
const ROS=megold(([x,y,z])=>[-y-z,x+.2*y,.2+z*(x-5.7)],[1,1,0],.02,60000,1).slice(8000),TR=5.86,CS=[];for(let i=1;i<ROS.length-1;i++)if(ROS[i][0]>ROS[i-1][0]&&ROS[i][0]>=ROS[i+1][0])CS.push(ROS[i][0]);
const RP=ROS.filter((_,i)=>i%5===0&&i<9000);
const rossler=svg('A Rössler-attraktor felülnézetben spirál, oldalnézetben látszik, ahogy a külső pályák fölemelkednek és visszahajlanak',`${doboz(14,219)}${doboz(247,219)}${cim(26,'FELÜLNÉZET: NYÚJTÁS')}${cim(259,'OLDALNÉZET: HAJTÁS')}${vonal(ut(RP,q=>118+q[0]*8.2,q=>80-q[1]*4.8),V,.7)}${vonal(ut(RP,q=>347+q[0]*8.2,q=>136-q[2]*4.4),V,.7)}`);
const zajf=(()=>{let m=11;const r=()=>(m=m*16807%2147483647)/2147483647;return()=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*PI*r())})();
const kes=tau=>{const k=Math.round(tau/.02),o=[];for(let i=k;i<9000;i+=5)o.push([ROS[i][0],ROS[i-k][0]]);return o};
const erzekelo=svg('Balra a valódi attraktor, jobbra az, amit egyetlen jelből és annak késleltetett másolatából raktunk össze: ugyanolyan szalag',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A VALÓDI: x ÉS y')}${cim(259,'EGY JELBŐL: x ÉS KÉSLELTETVE')}${vonal(ut(RP,q=>118+q[0]*8.2,q=>80-q[1]*4.8),V,.7)}${vonal(ut(kes(TR/4),q=>347+q[0]*8.2,q=>88-q[1]*4.6),A,.7)}`);
const LOR=megold(([x,y,z])=>[10*(y-x),28*x-y-x*z,x*y-8/3*z],[1,1,20],.01,5000,1).slice(1000);
const harom=svg('A Lorenz-rendszer zajos jele három késleltetéssel: túl rövidnél átlóra lapul, jónál kinyílik a két szárny, túl hosszúnál összegabalyodik',[[1,'τ = 0,01: LAPOS'],[15,'τ = 0,15: JÓ'],[200,'τ = 2: GUBANC']].map(([k,c],i)=>{const x=14+155*i,o=[];for(let j=k;j<2200+k;j+=2)o.push([LOR[j][0]+.35*zajf(),LOR[j-k][0]+.35*zajf()]);return doboz(x,142)+cim(x+8,c)+vonal(ut(o,q=>x+71+q[0]*3.1,q=>84-q[1]*2.7),i===1?V:K,.55)}).join(''));
const terkep=(()=>{const n=Math.min(CS.length-1,190),P=CS.slice(0,n).map((v,i)=>[v,CS[i+1]]);let m=5;const r=()=>(m=m*16807%2147483647)/2147483647,Q=CS.slice(0,n+1);for(let i=n;i>0;i--){const j=Math.floor(r()*(i+1));[Q[i],Q[j]]=[Q[j],Q[i]]}const R=Q.slice(0,n).map((v,i)=>[v,Q[i+1]]),f=(p,x0)=>p.map(q=>`<circle cx="${(x0+(q[0]-3)*23).toFixed(1)}" cy="${(138-(q[1]-3)*12).toFixed(1)}" r="1.9" fill="#8c1d1d"/>`).join('');return svg('Balra a következő csúcs az előző függvényében: egyetlen púpos görbe; jobbra ugyanazok a csúcsok összekeverve: szétszórt pontok',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A JEL CSÚCSAI, SORBAN')}${cim(259,'UGYANEZEK, ÖSSZEKEVERVE')}${f(P,22)}${f(R,255)}`)})();

/* 228. lap: fázisgubanc és metszet, F = 0,4 */
const strobo=(()=>{const s=LEMEZ.utem([0,0],.4,.25,60),g=[];for(let k=0;k<34;k++)for(let i=0;i<LEMEZ.N;i++){LEMEZ.lepes(s,i,.4,.25);g.push([...s])}const P=[];for(let k=0;k<4200;k++)P.push([...LEMEZ.utem(s,.4,.25)]);const X=x0=>q=>x0+q[0]*62,Y=q=>94-q[1]*41;return svg('Balra a mozgás folyamatosan: kusza gubanc; jobbra ütemenként egy pont: rendezett, réteges alakzat',`${doboz(14,219)}${doboz(247,219)}${cim(26,'FOLYAMATOSAN')}${cim(259,'ÜTEMENKÉNT EGY PONT')}${vonal(ut(g,X(123),Y),K,.6)}${por(P,X(356),Y,V,1.1)}`)})();

/* 229. lap: vonzási kép; 200 × 125 bit, 1 = jobb oldali mágnes */
const hatar=(()=>{const D=['YlTjAAp4A52+nmSANZQ3vYw4AAA4PMsffXpL34GzZsAOH3crMAymAyFAAAAAkATjR73aWf4DwCDYd3fb7IAARsRloAAAACGD/M+88NOGA7JCLgTz/O+5AAog8AAAAAAPwvA/r9Db6xoDN0sF7f24PgAAAAAAAfGQIMKvIc6Ye3QTYADhwCL/nUgAAAAAADxAIwixzZnW7HMcBIAABNDb/u+aWgAAAAWTv/WE6MYe54En5EEAAAcAXH8H6qLgAAAoTtB+gHBWAvvj5/FcAAABoj9P8+ounYB/CsCEg6g0FUbvwc/ByAAwADcMH/7+g2EqJZGDSYQEBhH4e5PdI1AGBIAaAeH3famogKuQ+aPGyAs1s3WDvqeAKBJADCJy/8/JOPfaj5f//ryDBVp5xpgCQVH8iABg3j7L78N3gDkf/n+DkQv5O7CfTAPK/Q8AKGzfv/o4ATqV/ylN7oiKPD+l/YSCNAFugAgXX+1+tP/Ff/Ma7v4hAR3ZoboYAdkAm6AwD7f8P/IcPP+lsMk/lQU4/af6nhmoxBMAB4C3/of/HB/7P39/9sIgrn7BewYQBL8EhAOGH/+g////wcfr8tPQAp6sDmwwYRcj5QoAIZ9/69///K/ex/4/tRCdfArzLB9JHMh5ADicX98C/+g++H/frNhBRy9L1AhEIEQLB4CsJu/02Ukk+9P69XZisIeuQ/pIBNn/1IoAKCqj/l4ACx4fXVkZrCg3d13ugBqv//thkAcCw/+/Xdz+feKbNt4IUfdN/IEtT///qDgLAmz/+a/fz/dbn5beBDPGl9SQYr///9SsB4Jq///n/++ecLxlCYRe25WwYKW/rn/hMwBhsd////F+c2AhHbYmYHMP2QbR/wAf+NQJMF47//8f/8HWABPWBi3vC+kHTP0ZM//KQMwW+P/2/9EG0AAOd4oehztKwbX0sfBfd8I2K89///8QW8BfR/5GHu0rMw23+Jv/D4jQDh1DD//82UYDscG34x4hCRAfd9X35c/WaMoCPXF/MaUAD2AEj0cVJ2+zkH+pn7//92Bjwo03Qa4HqAMpInmgDbtHh4bfm/GLzv04IkHOj1q+HuA4e3EfkA2/E3SQf+XKor+9GAkQUcF2UzMAi/z6peOHtH5lJp5rsL+O/sSI1CHoOhaHg6Hm3pd0A9I7xQbeOzgnN/fEAEwPWcDvmQxXXB4a2ID/FuwRvHYR4oSLomMBA9+u83gQv0HlD+ADj54tK37ecCglcfVwjwM3f72AEHyIieOpgED2zCT72tv+yxT7mKvgnC/LIEQyJu7h6wB9HcA4er0f/9698cwUYDUAlcAiZn+UA/oAlW3MQ/mw//j9dbwiKHgPfyABxsSp6zHEYGU1SgN78H4yXzC+SxDMA8D0B+2bNyyZsCAu9tKW/m3z/z8m/y2KDwAnoAsDskaECLAAJvfGgP197yEf3OeGBhyAAAAbUuWb/LH9wDs+QPXw4/2ADWIv+6KQ8AAAApUBHf875BACvxk+1t+sCFEwOPmwwlwAAXIRA0P/yANwE72RZeTPVP/sf5roeHCbAALWvZbf/+oIAADJBEHi/3Bh7ReOdiQxF4A7QV40X//73DAPXh0F1f/z2IXfZhwaAMc+2ot8Sh//6XwQAlikPY38Z14t3MNtyAQpO9pysjhf/+Z4OAv/gT+D/+fP6jHwbsWFFBIQIWzdP//8sBgBTgcvl/jeJYb24O+WxACIIFBUuX//+C5QA/6FM4/5xCoAB7gf8aMQRMclmTx///mA2AHoqpez+54QABy84ezQkGAUZbAmf//6DQQE3yGb+/cNsAACyn/6kIYEaKVwcv///rwgA/07H/vzMdAAAfdOd8RlAAFfY+x///y1BAJfErsH91GAAADYnvngFUABDCLJ///9DQWC+zpfJ/YzIAAAGFPcwA/JxiTB7v///b0CAncHPy/hd4AAAA6m3oGJdLoBzOb///5uL+JTJg+/4DvAAAAH08/mQb/wggn1///+BA0z2mLXh+CqgAAAAbj3pHG/qAYbi////xQPoRdcT6/ut0AAAADUMeC4VFAZB8P///9AGXD7Agf/7G7AAAAArg/5gAOoGBkK///+CiNotnyvt/w+gAAAAB2i/OIK9ngDyv///w4HmBIvt3/O9oAAAAArUfdrCl+0Qyj///+wLfF+AIe3zLWAAAAAFqO5voGfeGO+////9Cc5dEy2N/5+QAAAAALoP9qAv7AHoP///79SuTkZL//IuoAAAAAHYs5FoA4AO77///8ue1D8S69/7regAAAAA9nPt6gAAA+s////KG6tkUW/9/C7QAAAAAHcd1qKAAKOIf///xphELwAN3vAqiAAAAAApHmtQAAHFhN////+JQCYBzbz6H5AAAAAAGfv3L+AAwwW////aDFUvQiuv7450AAAAAAvqOZZKFSdFH///3EqxNVJprvkKqQAAAAAC5j3mMmgDhL///8yBAL1DL4v/Dj4AAAAAA0NOo8FWXwyf///+CAA9Ek+d75V/AAAAAAA3hxvSAD8Mn///yMyBLwXpm/d3BsAAAAAAnZ+5YMA+Dn////+PiCYWIdLrXLpgAAAAAH7T/pwAb5Zv///zhSOuBm3Le9e6eAAAAAA3/ec/XrwG3///1Q0ypJCj82VC2o4AAAAAC/7zG+G9BF///9cAIbzC6+Z+W0cdAAAAAAabe8v5+yRv///XQkE+3wniI59zsAAAAAAJ17yHf/6O1///0YhBhdthwhOt8XrgAAAAAwdfoI/iNvf///aJAJ6S7c9bz4Ki4wAAAANm3xjkpzsz///lqgGVgR3HDRGReu9AAAAAM8/NAgpBJ///3QEUjkIP9dpi3WjyAAAAAI+31oWkavP//6MIGa8KicOrzvA7vPwAAABu+fHCQMw9//+uCx0Mi67xK8jqbeY7AAAAE03/8ACc6f//x8YelUO08jkz9Qpir4AAABi3evQBjOf//54WfzTaduYN5L+Byj+AAAATTzwovo5r///5UPg9xafuuWq943SZMAAADd3+HEVcKf//3hD8HYaR88H3btH/F5YAAARuv9cEuqP//xwI5p/IsOj1PV5oj6XvgAAAZ2/A4fhK//9FAZ6VwKX7cNHnOhOY8MAAAfb39r90wv//fgCOn0i5e2l/E74F3l/gAADc8/Mn0GH//waDxjuqB/UfWFPFgLMuEAAAJTL5z9Bw//8YAAK2iVvz831u9oDegmgAABue/2gIC///sIcCNyXK+PvcZfkgJ30eAAAZb7+Y8hv//+AGAhdoYH78dqI//iPBVAAAGzcf4T8T//8xAgIfAog5eH9Afo8M736AAA3T//G8D//4/QYylwNY/E/r6b+awT0TwAAASdP3wlf//rEQAgYm9Tzp7STT0+E+ntAAA+Tx/fxn//DqFAi2YEs/p//Y6/ngdmbQAADWX//Nn//82CjAKubAPmek0eH4nAOjuAAA6ph//X///3IQqp/wZPw698oQfhsDsswAAC21f/////o0CIrblwRfb8zfDL97hmj9AAAnos/////i8DFSyeVr3om/5q5Pz0F2OIAACciD////hYiyu9uyeD6m9nsKd/GgOT0AABfj7////4dOxHmLogA/l/R9hxv/8C/cgAAL9Ld///4PzQXST9Dg34Bh+oGf+NQe7+AABfAfX//9IN7NGUswVO+O/n5x5v3PFzj4AAGYBy//8E+clpENOaMfhX/4Ild+b4/Z5AAB/wNl//grBpYAdWKwL6Nf/1B5P0+Cfo4AAObI65CQk2ACgmfrMj/1y/8Y9b+LIWkGAAB3JTUJY6ZKPaBc8X3v0MT73/Qv86D7k4AAASE/pS3EaAHJhPgJg/MrmV/+x/ZwWIsAAALWL5F50IBTcI24mTHp9ZHf/P/x/H714AAEz8rX7yDwfIiMvXg19DpqE/gj+f4fbTAAB2x2X/uhMmluBJC9TfZeBzf2Df7vH2fIAAB/yJ42wKIQIgb8mYn5KkAV+iH9HQOz7AAAb5QLMQSDh7jWYO5F/TWAgCZl/Q6C+eIAAG4DtQQNDw+onlQG7X/Y/Dkcv/67hmTGAAAbkgegAAT/k+r+Fs9+7X8IIGP+O8M4MwAAMo2AAABMP9AiQG4wP5ZcuBUd/wuAuDmAABV4QAAAGX/QI3hC9v+ClxUei/9PgX86gAAG/KQAAXL1lc=','QAAAAAAAAAAAAAAAFjPwRz/UAAHF///82PAAAAAAAAAAAAAAAJr+7BK/uAAFif///bKdAAAAAAAAAAAAAAB7+6Ly+OAAB3v///B08gAAAAAAAAAAAAANGe4Ivf/MAAIr///u5B5rAAAAAAAAAAAAXXc4r+/ggABHh///qYhfnpAAAAAAAAAADs3M5BePwZAA3N///8sA4XBIAAAAAAAAAN4aC5FPXyaAAQn3//+/ALt/xFAAAAAAAA186d5Frn/OgAEVl//8h8D/EttC4AAAAAHqdkQ5kKP8+AAAuu//92sAPuoPzWXsAByp97Q/+gnj9HEAAnhP/9sWAM/eBPNDcTNLvnfB3zgfx+rgAA5hB/+GdgBz/SEvlEOscSvklzjAFF/MyAAU9k/8SegAE59OkA/3w/b8gdv4EtU/BTAAAMFb8OGAAINL/dBhz00psz8+UBe2/s6AAAnjLJrPIAEIfZ/LeDwAAitl/sJF7/zNAAAlIq3dnAACowRD/q97Xx+6PywJ9I/2M4AAI98U7CwABBAYJl/8BT9hf+RIxPYf5LUAANNeJqixgAX3QgY5H/////vcCBP5/6TMAAHGQIBl5AAHvOAYI+f3//1XCGC6x/6TiAABXwsd9IQAG//WwoDF6gAzjA4D+wf5pxgAAg6J9Ec0ADb2eyAWAPcWFgGgZ9hf+r6AAAY+HeImAAAOv+PvIDMAAAFwDXe0//dfwAAGHITU+iAADHrOfogAC7xgDI/8g/8B4YAAFl4DQPqAAHOkvNXyeQQAMnHzLb/8CuUAABp/ABT3gAMwsA1aZ+uEZoH/egZ/8OfMAAAEXVKnowAGT8eS+39/////3vYf/+KuUAAAIh6PXwQAAM+FPZB+3uXi9/8u//8EfFAAAH6fff7wAAiz/bGwHecUvj8pF//5CeqgAAB6v//1cAAB9//7Ykww+AHQOP//4MDZAAAAYq//4IAAOw////kGyuACBT///4ofUQAAAHDf/p2AADRf/////vDHtk////2cDrgAAAFARJBHAAAJf///////zb/////gGT48AAABwCLQnAAB2f//////////////M7fhIAAAAZAAEFAAA3P//////////////psHkeAAAAFKeKmgAAfN/f///////////5QwX5sAAAAAYIXeAAAEi/D///////////k5+P4HAAAAAJcCtAAAD/fg//////////8HLMn0WgAAAAB5N0gAACcH1/////////+7AfI383gAAAAA6/zAAADGT57////////w0Z+Rz6qAAAAAADmMAAAAPi/N///////q6sF2xv6p4AAAAAAcYAAAAVn/lv/////9IPIe3Bv4FEAAAAAAAAAAAAL5fxp/////BQ4DugFX2R8AAAAAAAAAAAAA4f/Yr////l3mE8qGP2YwAAAAAAAAAAAAHID/6Lf///9VsJ9YKn2EqAAAAAAAAAAAADmH8HiX///4p8nioev5obgAAAAAAAAAAAACC+HBnv///dwLjYI38kHwAAAAAAAAAAAAlzfzyaJ///3ADdQDX+wvwAAAAAAAAAAAAtwP51LhP///1UuMGf9bVMAAAAAAAAAAAA8037+kwA///z5ZGGP/wwJAAAAAAAAAAAAYZT8dger3//8FTjBV/UTJgAAAAAAAAAAAHe1/Pg/fh///pj1gtfyEeYAAAAAAAAAAAEfD/Ng3L5T//9I2MKH6xPQAAAAAAAAAAAEHtfk5Nz6Wf//tTxiv/p06gAAAAAAAAAAHDDP/siw++V//86cIMf1O8gAAAAAAAAAAED0/80AfF57P//xHxAX+y0mAAAAAAAAAAEbz3//g+ofdI//+s8w7/oRPgAAAAAAAAAD5xD+vy/5G8En//yHnEv8CJ4AAAAAAAAABB5V/CkBggv+Kf/+AMQ9/glOwAAAAAAAABG6c/qyE0oDN0D//87NA/0kDuAAAAAAAADF6s/y+RZFCE3zP//mXop/s04gAAAAAAAPF8F/7+g9ngYmUG///N5lX6Aw+AAAAAAAYgeUf4vU2Vo5Gc0n//0DAR/UWWVAAAAAAeh/G//1gNm7zAHf+///keRH9AA8iAAAADeC8oX+xxm2N/QhfAX//9qzGP0AAaCAAA96ieDL/h4C6OVzgN7b3//6tII/VBJ5jYbXrD8lD/5uCNn33KRf3l///u5RP+sILHPt9rp+Lt/oskvUXx7hC/y///8yBBX9cKpGGAgZ5oJ/8uirWeBv0EvhXv//4pITP/EHTtCAj8HB/5BTDqZz0fUgdIZ//+EMor/5bAAAU/rJp/8ToP/Okwx4iD9g///4lMw5/+YP0b/WTJ//v0idGCFw/MI3/Hf//tRdhy/////9A77/+n7T+AUCaP4pnv/c///KLiBxP//+pBOM//0NB/YWgYgnimAzob//+fDGBDFu5WDc//+deAD14wPNVdQZHbBf//6aViQA9yA4AV//w2Cb/38BMYx1QCtuVf//8af5UABCrqL//SzxM5eAABqjntAUzi////6IZvAsHrIP//jrkC/hfAAGIO88gn76r///ycht/6xP///JzsXP07QACXp33wAPWJ/////UgsQmY///1P2CvsUwAAc1dOJMU9zVf///8tg4mv///BTxJX2aYAAD7UZ6shrs0q/////60v////gP3I93O6AAAIODn7CFfmYn///////////cPcgd7FMAAAA0Kl+5IG/+lr/////////8U79EF7q2AAAABD6H80Jx3vCD////////+jL/yK9x6AAAAAb0DnCQBrC2DP///////hBSZwPf85sAAAAA5VeefCCOTkDm//////QGcchBPdOSAAAAANn01wkUVc9VCSX///8Xd2dhFfMnIAAAAAAw8WHowRK51XEsCsjFM7d4Jhr/aGgAAAAAEyxu+lgiX/fnxiLygBu96hhr3lXwAAAAAAZuj15QEEP1499gAI7f79ADT5B54AAAAAABlvPPhYQJnx5u5APv3HzBja9Y1oAAAAAAADk46fygwLH+/VJRL2/2Bgd47uGAAAAAAAA/6y78YBwSV+17vvD7ejAb+49NAAAAAAAADNaPP2/Awjg//n//R6DCad5OtgAAAAAAAAcl9afouBgQrgv+SOMNCbf+viAAAAAAAAAAxeVY+jcCgOHRBbxgGDa+EjXgAAAAAAAAAFZ8R98nYBABamR4A4O7fjR3kAAAAAAAAAADEgEH5PgBuAAAAYAU3+CE8aAAAAAAAAAAARbSdP2/oAFoB+oAnM+eD9HAAAAAAAAAAACdfB+fmOAAAAAAEXJ+iq0aAAAAAAAAAAAAA60TZ/6L1QAAI80f/PD5cAAAAAAAAAAAAACDNKa/0U/ChJ+zH+TJcNAAAAAAAAAAAAAAY2C9l/6yb/9YY/8qANnwAAAAAAAAAAAAAPgZF71/+A6H1r/9vidsAAAAAAAAAAAAAAB0O2DPy//+jf//R8JfvoAAAAAAAAAAAAAAAuPkRfp/////0XSB8HQAAAAAAgAAAAAAAAW5XMxb+/P/qx3gm/m+AAAAAACAAAAAAAAAKtP8he6vgAt/IGfloAAAAAADgAAAAAAAADTjuUBVy37HqGV9FpAAAAAAAmAAAAAAAAAMvUfSIDzkTYhN7HmAAAAAAAE4AAAAAAAAALece8BYAA0NTzK+AAAAAAABxAAAAAAAAAAF4b+f0AAGJPQOuAAAAAAAAHwAAAAAAAAACqcGP5s/o348ObAAAAAAAAKTgAAAAAAAAAEy2bx////fhsKAAAAAAAADQ8AAAAAAAAAAGD8XiUYeKS0PAAAAAAAAA4/QAAAAAAAAAAPybCUBsI3DGAAAAAAAAAJLMAAAAAAAAAAAM5fywHT5iUAAAAAAAAADl2oAAAAAAAAAAAOoGX/7QawAAAAAAAAAAdyiAAAAAAAAAAAAJV4T5tFgAAAAAAAAAAPq/AAAAAAAAAAAAAC/SkfsAAAAAAAAAAABMzQAAAAAAAAAAAAAABagAAAAAAAAAAAAAh/3CAAAAAAAAAAAAAAAAAAAAAAAAAAAAANui4QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAk7BzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ3xVoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOZn4AAAAAAAAAAAAAAAAAAAAAAAAAAAAE='].map(b=>{const c=document.createElement('canvas');c.width=200;c.height=125;const x=c.getContext('2d'),im=x.createImageData(200,125),s=atob(b);for(let i=0;i<25000;i++){const j=s.charCodeAt(i>>3)>>(7-i%8)&1,p=j?[140,29,29]:[222,188,120];im.data.set([...p,255],4*i)}x.putImageData(im,0,0);return c.toDataURL()});return svg('A kezdőállapotok síkja: vörös, ahonnan a lemez jobbra, világos, ahonnan balra kerül; a két szín rétegesen összekeveredik, tízszeres nagyításban is',`${doboz(14,219)}${doboz(247,219)}${cim(26,'HONNAN HOVÁ JUT?')}${cim(259,'A KERET, TÍZSZERES')}${D.map((d,i)=>`<image href="${d}" x="${(i?247:14)+18.5}" y="29" width="182" height="110" preserveAspectRatio="none" style="image-rendering:pixelated"/>`).join('')}<rect x="${14+18.5+2.3/4*182}" y="${29+.45*110}" width="18.2" height="11" style="fill:none;stroke:#1b120a;stroke-width:1.6"/>`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="12. fejezet · Különös attraktorok">
  <p class="kicker">12. fejezet, különös attraktorok</p>
  <h2>A lemez, amely nem tud dönteni</h2>
  <p class="dropcap">Fogj be egy vékony acéllemezt a felső végén, és tegyél alá két mágnest. A lemez az egyikhez hajlik, és ott marad. Most rázd az egész keretet oldalra, egyenletes ütemben.</p>
  <figure class="fig">${nyito}<figcaption>Jobbra a lemez végének számolt mozgása 26 ütemen át. A rázás végig ugyanolyan.</figcaption></figure>
  <p>Gyenge rázásnál a lemez az egyik mágnes körül remeg. Erősnél ütemre átlendül, oda és vissza. A kettő között egyiket sem teszi. Néha átmegy, néha marad, és nincs benne rendszer. Moon és Holmes 1979-ben meg is építette, órákon át így mozgott.</p>
  <p>Ez a 3. fejezet átpattanó íve, csak most nem egyszer lökjük meg, hanem folyton rázzuk. A mozgása egy <i>különös attraktoron</i> zajlik. Ebben a fejezetben azt nézzük meg, hogyan készül az ilyen, hogyan ismered fel mérésből, és mit jelent annak, aki tervez vele.</p>
  <span class="folio">205</span>
</section>

<section class="pg chap" data-name="12.1 · Nyújts és hajtogass">
  <p class="kicker">12.1, a szerkezet</p>
  <h2>Nyújts és hajtogass</h2>
  <p class="dropcap">Két dolog látszólag kizárja egymást. A szomszédos pályák gyorsan távolodnak, mégis mindegyik egy korlátos tartományban marad. Hogyan fér bele a végtelen távolodás egy dobozba?</p>
  <figure class="fig">${teszta}<figcaption>Kinyújtod, félbehajtod, visszateszed ugyanarra a helyre. Aztán elölről.</figcaption></figure>
  <p>Úgy, ahogy a leveles tészta. A nyújtás távolítja a szomszédokat, ebből lesz a kiszámíthatatlanság. A hajtás visszahozza őket, ebből lesz a korlátosság. Minden hajtás megduplázza a rétegeket, és mindegyik vékonyabb az előzőnél.</p>
  <p>Végtelen sok hajtás után a réteg mentén sima vonalat látsz, rá merőlegesen pedig Cantor-halmazt, olyat, amilyet a 194. lapon vágtunk. A fraktál tehát nem díszítés. A nyújtás és a hajtás lenyomata.</p>
  <p class="takeaway"><b>Ezt keresd</b>Ha egy rendszer kaotikus, valahol nyújt, és valahol visszahajt. Az ívnél a púp a nyújtás: aki épp a tetején jár, azt a legkisebb eltérés is szétválasztja.</p>
  <span class="folio">206</span>
</section>

<section class="pg chap" data-name="12.1 · A pék leképezése">
  <p class="kicker">12.1, a legegyszerűbb különös attraktor</p>
  <h2>A pék leképezése</h2>
  <p class="dropcap">Nyújtsd a négyzetet kétszeres szélességre, lapítsd $a$-szoros magasságra, vágd ketté, és tedd a jobb felét a bal fölé. Minden lépés kiszámolható fejben.</p>
  <figure class="fig">${pek}<figcaption>A négyzet képe, ha a = 0,3. Aki egyszer bent van, a következő lépésben már a csíkokon ül.</figcaption></figure>
  <p>Vízszintesen a hiba minden lépésben duplázódik. Ezrednyi eltérésből tíz lépés után egésznyi lesz. Függőlegesen közben $a^n$ vastagságú csíkok maradnak, $2^n$ darab. A dobozdimenzió:</p>
  <div class="formula">$$d=1+\frac{\ln\frac12}{\ln a},\qquad a=0{,}3:\;d=1{,}58$$</div>
  <p><b>Mi van, ha $a=\tfrac12$?</b> Akkor a csíkok hézag nélkül kitöltik a négyzetet, és a terület nem fogy. Káosz van, attraktor nincs. A csillapítás nélküli rendszer ilyen: nem felejti el, honnan indult, ezért nincs hová beállnia.</p>
  <p class="takeaway"><b>Attraktor csak veszteségből lesz</b>Ha a terület lépésenként fogy, a végén marad valami, ami mindenkit magához húz. A súrlódás itt nem zavaró tényező, hanem feltétel.</p>
  <span class="folio">207</span>
</section>

<section class="pg chap" data-name="12.2 · Hénon bumerángja">
  <p class="kicker">12.2, a Hénon-leképezés</p>
  <h2>Hénon bumerángja</h2>
  <p class="dropcap">A Lorenz-attraktor rétegei olyan szorosan simulnak, hogy számítógéppel is nehéz szétválasztani őket. Michel Hénon csillagász 1976-ban ezért keresett egy egyszerűbbet, amelynek a zsugorodása állítható.</p>
  <div class="formula">$$x_{n+1}=1-a\,x_n^2+y_n,\qquad y_{n+1}=b\,x_n$$</div>
  <figure class="fig">${henon}<figcaption>Háromezer-ötszáz egymás utáni pont, a = 1,4 és b = 0,3 mellett.</figcaption></figure>
  <p>Az első képlet hajlít, mert a négyzetes tag parabolává görbíti a síkot. A második összenyom: minden lépés $b$-szeresére csökkenti a területet, itt 30%-ra. Tíz lépés után a 0,0006%-a van meg.</p>
  <p>A pontok össze-vissza ugrálnak, és közben mégis mindig ugyanazt az alakot rajzolják. A Ljapunov-kitevő 0,42 lépésenként, két lépés alatt a hiba 2,3-szeresére nő.</p>
  <p>Két különbség a tóhoz képest. Itt minden pontnak pontosan egy előzménye van, tehát visszafelé is lehet számolni. És nem mindenki fér bele: aki messziről indul, a végtelenbe szalad.</p>
  <span class="folio">208</span>
</section>

<section class="pg chap" data-name="12.2 · Nézz bele közelebbről">
  <p class="kicker">12.2, a finomszerkezet</p>
  <h2>Nézz bele közelebbről</h2>
  <p class="dropcap">A bumeráng karja távolról néhány vonal. A kis téglalapot kinagyítva kiderül, hogy több.</p>
  <figure class="fig">${henzoom}<figcaption>A bal oldali kép az előző lap kerete. A jobb oldali a bal oldali kereté.</figcaption></figure>
  <p>Számold meg alulról fölfelé: egy vonal, kettő, három. Nagyítsd ki a felső hármat, és megint egyet, kettőt, hármat látsz. A sorozat nem áll meg, csak a pontok fogynak el: a jobb oldali képhez már nyolcszázezer lépés kellett.</p>
  <p>A vonalak mentén semmi különös, ott az attraktor sima. Keresztben Cantor-halmaz. Dobozszámlálással, kétszázezer pontból a dimenziója 1,23. Vonalnál több, felületnél jóval kevesebb.</p>
  <p>Dobozolás nélkül is megbecsülhető, a két Ljapunov-kitevőből. Az egyik 0,42, ez a nyújtás, a másik −1,62, ez az összenyomás. Az összegük éppen $\ln0{,}3,$ hiszen a terület ennyivel zsugorodik.</p>
  <div class="formula">$$d\approx1+\frac{\lambda_1}{|\lambda_2|}=1+\frac{0{,}42}{1{,}62}=1{,}26$$</div>
  <p class="takeaway"><b>Mit mond a képlet?</b>Minél jobban nyújt és minél gyengébben nyom össze, annál vastagabb az attraktor. Kaplan és Yorke becslése, közel a számláláshoz.</p>
  <span class="folio">209</span>
</section>

<section class="pg chap" data-name="12.3 · Rössler szalagja">
  <p class="kicker">12.3, a Rössler-rendszer</p>
  <h2>Rössler szalagja</h2>
  <p class="dropcap">A leképezések lépkednek. Folyamatos mozgásban is megy ugyanez, és Otto Rössler 1976-ban a Lorenzénél egyszerűbb egyenletet talált hozzá. Egyetlen nemlineáris tag van benne, az $xz.$</p>
  <div class="formula">$$\dot x=-y-z,\quad\dot y=x+0{,}2\,y,\quad\dot z=0{,}2+z\,(x-5{,}7)$$</div>
  <figure class="fig">${rossler}<figcaption>Balra a síkban kifelé csavarodó pálya. Jobbra ugyanez oldalról: aki túl messzire ért, fölemelkedik, és visszahull a közepére.</figcaption></figure>
  <p>Amíg $x$ kicsi, a $z$ nulla közelében marad, és a mozgás egy lassan nyíló spirál. Ez a nyújtás. Ahogy $x$ túllépi az 5,7-et, a $z$ kilő, fölkapja a pályát, áthajtja a szalag fölött, és visszateszi belülre. Ez a hajtás. Egy kör után két réteg, kettő után négy.</p>
  <p>Látszik az is, miért kell három változó. A síkban a visszahajtott pálya keresztezné önmagát, az pedig tilos. A harmadik irányban van hely átmenni fölötte.</p>
  <span class="folio">210</span>
</section>

<section class="pg chap" data-name="Egyetlen érzékelőből">
  <p class="kicker">mérnöki kitérő, attraktor mért jelből</p>
  <h2>Egyetlen érzékelőből</h2>
  <p class="dropcap">Egy valódi szerkezetről nem tudod az összes változót. Van egy gyorsulásmérőd, és egy hosszú jeled. Mégis kirajzolható belőle a teljes mozgás alakja.</p>
  <figure class="fig">${erzekelo}<figcaption>Balra a Rössler-szalag, két ismert változóval. Jobbra csak az x jele, önmaga negyed körrel korábbi értékével szemben.</figcaption></figure>
  <div class="formula">$$x(t)\;\longrightarrow\;\bigl(x(t),\;x(t-\tau),\;x(t-2\tau),\;\ldots\bigr)$$</div>
  <p>Nem varázslat. A jel mostani értékét az összes többi változó együtt alakította ki, a múltja tehát róluk is szól. Ha a hiányzó változók helyett a jel korábbi értékeit teszed a tengelyekre, az alak eltorzul, de a szerkezete megmarad: ugyanannyi réteg, ugyanaz a dimenzió, ugyanaz a Ljapunov-kitevő.</p>
  <p>Hány tengely kell? Takens tétele szerint $2d+1$ rendszerint elég, ha az attraktor $d$ dimenziós. A gyakorlatban növeld egyesével, és minden lépésben számold ki a 199. lap dimenzióját. Ahol megáll a növekedés, ott elég.</p>
  <span class="folio">211</span>
</section>

<section class="pg chap" data-name="Mikor csap be a jel?">
  <p class="kicker">mérnöki kitérő, a módszer határai</p>
  <h2>Mikor csap be a jel?</h2>
  <p class="dropcap">A tétel végtelen hosszú, zajmentes jelről szól. Neked húsz perced van, és a jel remeg. Ilyenkor már számít, mekkora a késleltetés.</p>
  <figure class="fig">${harom}<figcaption>A Lorenz-rendszer x jele kevés zajjal, három késleltetéssel. Egy körülfordulás itt nagyjából 0,75.</figcaption></figure>
  <table class="mtab">
    <tr><th>Hiba</th><th>Mit látsz?</th><th>Mit tegyél?</th></tr>
    <tr><td>túl kis $\tau$</td><td>átlóra lapult csík, a zaj elfedi</td><td>negyed körülfordulásról indulj</td></tr>
    <tr><td>túl nagy $\tau$</td><td>gubanc, mert a két érték már alig függ össze</td><td>csökkentsd</td></tr>
    <tr><td>lassú elkúszás</td><td>az alak vándorol, a dimenzió hamis</td><td>vedd ki a trendet, vagy vágd rövidebbre</td></tr>
    <tr><td>erős szűrés</td><td>a zaj is szép sima pályának tűnik</td><td>vesd össze a szűretlennel</td></tr>
    <tr><td>kevés adat</td><td>a dimenzió a pontszámtól függ</td><td>201. lap, harmadik feladat</td></tr>
  </table>
  <p>Egy 2,5 Hz-es épületnél a negyed körülfordulás 0,1 másodperc. Ha másodpercenként százszor mérsz, a késleltetés tíz minta.</p>
  <p class="takeaway"><b>Próbáld ki ellenkezőleg</b>Készíts a jelből egy összekevert változatot, és futtasd le rajta ugyanazt. Ha arra is „káosz” jön ki, a módszered talált valamit, nem a szerkezeted.</p>
  <span class="folio">212</span>
</section>

<section class="pg chap" data-name="12.4 · Zaj vagy káosz?">
  <p class="kicker">12.4, kémiai káosz</p>
  <h2>Zaj vagy káosz?</h2>
  <p class="dropcap">Mindkettő szabálytalan. A különbség az, hogy a káosz mögött szabály van. Keresd meg: rajzold föl minden csúcs után a következőt.</p>
  <figure class="fig">${terkep}<figcaption>Balra a Rössler-jel egymás utáni csúcsai. Jobbra ugyanezek a számok, összekevert sorrendben.</figcaption></figure>
  <p>Az átlag, a szórás, az eloszlás a két képen azonos. Aki csak ezeket nézi, nem lát különbséget. A sorrendből viszont rögtön kiderül, hogy a bal oldali jelben a következő csúcs az előzőből következik. Egyetlen púpos görbe, mint a tónál a 10. fejezetben.</p>
  <p>Az első kémiai káoszról 1977-ben számoltak be, és többen azt gyanították, hogy csak a berendezés ingadozik. Roux, Simoyi és Swinney ezért egy oszcilláló reakció, a Belouszov–Zsabotyinszkij-reakció egyetlen jelét mérte, 1983-ban késleltetéssel kirajzolta, és ilyen egypúpú görbét kapott. A csoport a perióduskettőződést és az ablakokat is megtalálta, az elméletből várt sorrendben.</p>
  <p>Egy ilyen elegyben legalább húszféle anyag van jelen. Hogy mégis egyetlen görbe írja le, azt az erős keverésnek és a veszteségnek köszönheti.</p>
  <span class="folio">213</span>
</section>

<section class="pg chap" data-name="12.5 · A rázott lemez">
  <p class="kicker">12.5, a kétgödrű oszcillátor</p>
  <h2>A rázott lemez</h2>
  <p class="dropcap">Vissza a mágnesekhez. A két nyugalmi hely két gödör, köztük a púp. A keret rázása mint tehetetlenségi erő jelenik meg:</p>
  <div class="formula">$$\ddot x+\delta\,\dot x-x+x^3=F\cos t$$</div>
  <figure class="fig">${strobo}<figcaption>Kitérés és sebesség, δ = 0,25 és F = 0,4. Balra 34 ütem folyamatosan, jobbra 4200 ütem, mindegyikből egyetlen pillanat.</figcaption></figure>
  <p>A bal oldali képből semmi sem olvasható ki. Villogtass hozzá stroboszkópot a rázás ütemére, és rögzítsd csak azt, amit a villanásokban látsz. Ez a <i>Poincaré-metszet</i>, és egyszerre előtűnik a hajtogatott, réteges alak.</p>
  <table class="mtab">
    <tr><th>Rázás, F</th><th>Mit csinál a lemez?</th><th>A metszetben</th></tr>
    <tr><td>0,18</td><td>egy mágnesnél remeg, négyféle módon is lehet</td><td>egy pont</td></tr>
    <tr><td>0,25</td><td>sokáig ugrál, aztán valamelyiknél megáll</td><td>végül egy pont</td></tr>
    <tr><td>0,40</td><td>sosem áll be</td><td>fraktál</td></tr>
    <tr><td>0,60</td><td>ütemre átlendül</td><td>egy pont</td></tr>
  </table>
  <p>Erősebb rázásra rendezettebb lett. Aki csak a két szélső esetet próbálja ki, a kettő közti káoszról nem tud.</p>
  <span class="folio">214</span>
</section>

<section class="pg chap" data-name="12.5 · Melyik mágnesnél áll meg?">
  <p class="kicker">12.5, fraktál vonzási határ</p>
  <h2>Melyik mágnesnél áll meg?</h2>
  <p class="dropcap">Vedd vissza a rázást 0,25-re. Itt nincs különös attraktor, a lemez előbb-utóbb megállapodik. Csak azt nem tudod, hol.</p>
  <figure class="fig">${hatar}<figcaption>Minden képpont egy indítás: vízszintesen a kitérés, függőlegesen a sebesség. Vörös: jobbra kerül. Világos: balra.</figcaption></figure>
  <p>Ha 0,200-ról engeded el 0,1 sebességgel, 14 ütem után a jobb mágnesnél köt ki. Ha 0,195-ről, a balnál. Nagy foltokon belül biztos a jósolás, a csíkos részen reménytelen. A kettő közti határ 1,88 dimenziós, majdnem kitölti a síkot. Ennek ára van:</p>
  <table class="mtab">
    <tr><th>Az indítás hibája</th><th>0,1</th><th>0,01</th><th>0,001</th><th>0,0003</th></tr>
    <tr><td>Bizonytalan indítások</td><td class="n">66%</td><td class="n">51%</td><td class="n">39%</td><td class="n">34%</td></tr>
  </table>
  <p>Tízszer pontosabb indítás, és a bizonytalan esetek száma csak negyedével csökken. A felezéshez négyszázszoros pontosság kellene.</p>
  <p class="takeaway"><b>Tervezőként</b>Ha a szerkezetnek két egyensúlya van, és az a baj, ha a rosszikba kerül, ne az indítást pontosítsd. Emeld a púpot, növeld a csillapítást, vagy szüntesd meg a második egyensúlyt.</p>
  <span class="folio">215</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (12. fejezet)">
  <p class="kicker">12. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Hány ütemre látsz előre?</b> $F=0{,}4$-nél a lemez kitevője ütemenként 0,99, a hiba ütemenként $e^{0{,}99}=2{,}7$-szeres. Ezredről tizedre $\ln(100)/0{,}99=4{,}7$ ütem. Ha ezerszer pontosabban mérsz, $\ln(100\,000)/0{,}99=11{,}6.$ Ezerszeres pontosság hét további ütemet ér.</li>
    <li><b>Mennyire lapos a metszet?</b> A csillapítás ütemenként $e^{-0{,}25\cdot2\pi}=0{,}208$-szorosra csökkenti a területet, tehát a két kitevő összege $-1{,}57.$ Az egyik 0,99, így a másik −2,56. A 209. lap képletével $d\approx1+0{,}99/2{,}56=1{,}39.$ Nagyobb csillapításnál a metszet vékonyabb.</li>
    <li><b>Mérési terv.</b> Egy 2,5 Hz-es szerkezet attraktora várhatóan kétdimenziós. Takens szerint öt késleltetett érték elég. Késleltetés 0,1 s, egy pont tehát 0,4 s hosszú darabot használ. Ha legalább ötszáz körülfordulást akarsz, $500/2{,}5=200$ s, bő három perc mérés, és közben a terhelés nem változhat.</li>
  </ol>
  <p class="takeaway"><b>Közös bennük</b>Mindhárom két számból indul: mennyit nyújt a rendszer, és mennyit nyom össze. A többi ezekből következik.</p>
  <span class="folio">216</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 12. fejezet">
  <p class="kicker">12. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Nyújtás.</b> Ettől kiszámíthatatlan. A szomszédok szétválnak.</li>
    <li><b>Hajtás.</b> Ettől korlátos, és ettől fraktál.</li>
    <li><b>Veszteség.</b> Attraktor csak ott van, ahol a terület fogy.</li>
    <li><b>Egy jel is elég.</b> A késleltetett másolatokból kirajzolódik a teljes mozgás alakja.</li>
    <li><b>Zaj vagy káosz?</b> A csúcsok sorrendje dönti el, nem az átlaguk.</li>
    <li><b>Stroboszkóp.</b> Rázott rendszert mindig a rázás ütemére nézz.</li>
    <li><b>Fraktál határ.</b> Lehet, hogy a végállapot egyszerű, és mégsem jósolható meg, melyik lesz az.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A pék leképezésénél mi történik, ha vágás helyett tényleg félbehajtod a tésztát?</li>
      <li>Egy gép rezgésjele szabálytalan. Mit csinálsz előbb: szűröd, vagy fölrajzolod a csúcsokat egymás után?</li>
      <li>A rázott lemez csillapítását megduplázod. Mi lesz a 215. lap csíkjaival?</li>
    </ol>
  </div>
  <span class="folio">217</span>
</section>

<section class="pg chap" data-name="A kötet egy lapon">
  <p class="kicker">a kötet vége</p>
  <h2>Az egész egy lapon</h2>
  <p class="dropcap">Tizenkét fejezet, egyetlen kérdés: mi történik hosszú távon? A válasz azon múlik, mennyi hely van a mozgásnak.</p>
  <table class="mtab">
    <tr><th>Hol mozog?</th><th>Mi lehet belőle?</th><th>Vezérpélda</th><th>Fejezet</th></tr>
    <tr><td>egyenes</td><td>nyugalom, vagy elszabadul</td><td>tartály, nyomott rúd</td><td class="n">2–3</td></tr>
    <tr><td>kör</td><td>körbefordulás is</td><td>szentjánosbogarak</td><td class="n">4</td></tr>
    <tr><td>sík</td><td>önfenntartó rezgés is</td><td>nyikorgó ajtó, jeges vezeték</td><td class="n">5–8</td></tr>
    <tr><td>tér</td><td>káosz is</td><td>vízikerék, rázott lemez</td><td class="n">9, 12</td></tr>
    <tr><td>lépésenként</td><td>egy változóval is káosz</td><td>évente ívó tó</td><td class="n">10</td></tr>
  </table>
  <p>Ha új rendszerrel találkozol, a sorrend ugyanaz. Keresd meg a nyugalmi helyeket. Nézd meg a meredekséget vagy a sajátértékeket. Mozgasd a paramétert, és figyeld, hol változik meg a kép. Csak ezután futtass szimulációt.</p>
  <p>A képletek többségét sosem oldottuk meg. Nem is kellett. Tudni, hogy egy szerkezet visszatér-e, átpattan-e vagy rezegni kezd, többet ér, mint tíz tizedesjegy egy olyan pályáról, amelyik úgysem fog megvalósulni.</p>
  <p class="takeaway"><b>Ami a káoszból a mindennapokra marad</b>A pontos jóslatnak határa van, és ez a határ kiszámítható. Az alak viszont, amelyben a mozgás marad, megismerhető. Arra lehet tervezni.</p>
  <span class="folio">218</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (12. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a lemez a két mágnes között, jobbra a metszet: ütemenként egy pont, a kitérés és a sebesség. Alul a lemez végének mozgása az időben.</p>
  <ol class="steps">
    <li><b>Haladj végig</b> a négy eseten. A metszet előbb egy pont, aztán réteges alakzat, végül megint egy pont.</li>
    <li><b>Vonzási kép.</b> A jobb oldali ábra megmutatja, melyik indításból mi lesz. Kattints két szomszédos, különböző színű pontra, és nézd meg, hol válik szét a sorsuk.</li>
    <li><b>Ikerlemez.</b> Ugyanaz a berendezés, ezreddel arrébb indítva. Káosznál néhány ütemig együtt mozognak, gyenge rázásnál végig.</li>
    <li><b>Csillapíts.</b> Átmeneti esetben növeld a csillapítást. A vonzási kép csíkjai kisimulnak, a határ áttekinthetővé válik.</li>
  </ol>
  <p>A kijelző a kép mögött 400 ütemet előre kiszámol, ezért rögtön tudja, amit te csak percek múlva látsz. Ha addig nem dől el semmi, azt is megmondja.</p>
  <p class="takeaway"><b>Színek a vonzási képen</b>Sárga: a jobb mágnesnél áll meg. Kék: a balnál. Vörös: ütemesen átlendül. Szürke: negyven ütem alatt nem dőlt el.</p>
  <span class="folio">219</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A rázott lemez">
  <div class="demo-head"><h3>A rázott lemez</h3><span>két mágnes, egy ütem</span></div>
  <div class="demo" data-demo="strogatz-l">
    <div class="dcv"><canvas aria-label="Rázott acéllemez két mágnes között, Poincaré-metszet és idősor"></canvas></div>
    <div class="demo-ctl">
      <div class="chips"><button class="chip" type="button" data-preset="gyenge">Gyenge</button><button class="chip" type="button" data-preset="atmenet">Átmeneti</button><button class="chip on" type="button" data-preset="kaosz">Káosz</button><button class="chip" type="button" data-preset="atlendul">Átlendül</button><button class="chip" type="button" data-vonz aria-pressed="false">Vonzási kép</button><button class="chip" type="button" data-iker aria-pressed="false">Ikerlemez</button></div>
      <div class="rowc"><label for="l-f">rázás</label><input id="l-f" type="range" min="0" max="0.7" step="0.01" value="0.4" data-k="F"><span class="val" data-v="F">0,40</span></div>
      <div class="rowc"><label for="l-d">csillapítás</label><input id="l-d" type="range" min="0.1" max="0.6" step="0.01" value="0.25" data-k="d"><span class="val" data-v="d">0,25</span></div>
    </div>
    <div class="readout"><span>a lemez sorsa: <b data-s></b></span><span>kitevő ütemenként: <b data-l></b></span></div>
  </div>
  <p class="demo-note">A jobb oldali ábrára kattintva onnan indul a lemez.</p>
  <span class="folio">220</span>
</section>
`,12);
}
