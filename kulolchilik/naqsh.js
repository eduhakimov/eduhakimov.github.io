/* Kulolchilik ustaxonasi: mo'yqalam, naqshlar va maktablar. (c) Hakimov Bahtiyorjon */
export const RANG={kobalt:'#1c3f9e',firuza:'#1f9fae',yashil:'#2f7d4f',sariq:'#dba63a',qizil:'#9c3a26',marganes:'#4a2a33',oq:'#f6f1e6',qora:'#1f1a1c'};
export const RNOM={kobalt:'Kobalt',firuza:'Firuza',yashil:'Yashil',sariq:'Sariq',qizil:"Qizg'ish",marganes:'Marganes',oq:'Oq',qora:'Qora'};
export const ASOS={oq:['Oq angob','#f3eddf'],loy:['Loyning o\'zi',''],jigar:['Jigarrang','#40241a'],yashil:["To'q yashil",'#1f4a35'],kok:["To'q ko'k",'#1a2f74']};
const bez=(a,n=14)=>{const o=[];for(let k=0;k+7<a.length;k+=6)for(let i=k?1:0;i<=n;i++){const t=i/n,s=1-t,q=[s*s*s,3*s*s*t,3*s*t*t,t*t*t];o.push([q[0]*a[k]+q[1]*a[k+2]+q[2]*a[k+4]+q[3]*a[k+6],q[0]*a[k+1]+q[1]*a[k+3]+q[2]*a[k+5]+q[3]*a[k+7]]);}return o;};
const el=(x,y,a,b=a,r=0,n=26)=>{const o=[],c=Math.cos(r),s=Math.sin(r);for(let i=0;i<n;i++){const t=i/n*6.2832,p=a*Math.cos(t),q=b*Math.sin(t);o.push([x+p*c-q*s,y+p*s+q*c]);}return o;};
const yop=p=>p.concat([p[0]]);
const bur=(p,a,x=0,y=0)=>{const c=Math.cos(a),s=Math.sin(a);return p.map(q=>[x+q[0]*c-q[1]*s,y+q[0]*s+q[1]*c]);};
const barg=(x,y,a,L,w)=>bur(bez([0,0,L*.25,w,L*.7,w*.8,L,0]).concat(bez([L,0,L*.7,-w*.8,L*.25,-w,0,0])),a,x,y);
/* naqshlar: q.t to'ldiradi, q.c mo'yqalam bilan tortadi; a asosiy, b to'ldiruvchi rang */
export const NAQSH={
 anor:['Anor',(q,a,b)=>{q.t(el(0,-.06,.27,.27),b);q.c(yop(el(0,-.06,.27,.27)),.045,a);q.t([[-.09,.19],[-.17,.4],[-.05,.3],[0,.43],[.05,.3],[.17,.4],[.09,.19]],a);[[0,-.06],[-.11,-.02],[.11,-.02],[-.06,-.17],[.06,-.17],[-.06,.07],[.06,.07]].forEach(p=>q.t(el(p[0],p[1],.028,.042,0,10),a));q.t(barg(-.27,-.2,2.5,.24,.08),a);q.t(barg(.27,-.2,.64,.24,.08),a);}],
 bodom:['Bodom',(q,a,b)=>{const d=k=>bez([.02,-.38*k,.34*k,-.38*k,.36*k,.02*k,.12*k,.2*k,.02*k,.28*k,.05*k,.42*k,-.12*k,.42*k,-.2*k,.42*k,-.16*k,.3*k,-.2*k,.16*k,-.28*k,-.06*k,-.34*k,-.38*k,.02,-.38*k],12);q.t(d(1),b);q.c(d(1),.045,a);q.c(d(.62),.03,a);q.t(el(0,-.12,.06,.075),a);for(let i=0;i<7;i++){const t=-2.6+i*.62;q.t(el(.42*Math.cos(t)+.01,-.1+.42*Math.sin(t),.022,.022,0,8),a);}}],
 qalampir:['Qalampir',(q,a,b)=>{const d=bez([-.13,.3,-.32,.05,-.2,-.3,.2,-.4,.06,-.2,.12,.08,.1,.3]);q.t(d,b);q.c(d,.04,a);q.t(el(-.015,.31,.135,.05),a);q.c(bez([-.01,.32,0,.4,.05,.44,.12,.45]),.05,a);q.c(bez([-.08,.18,-.17,.02,-.1,-.14,0,-.24]),.022,a);}],
 islimi:['Islimi',(q,a,b)=>{const w=[];for(let i=0;i<=40;i++){const x=-.5+i/40;w.push([x,.19*Math.sin(x*6.2832)]);}q.c(w,.045,a,1);[[.25,.19,-1],[-.25,-.19,1]].forEach(([x,y,s])=>{q.c(bez([x-.16,y*.75,x-.12,y+s*.3,x+.1,y+s*.34,x+.05,y+s*.17]),.03,a);q.t(el(x+.02,y+s*.17,.075,.075),b);q.c(yop(el(x+.02,y+s*.17,.075,.075)),.022,a);q.t(barg(x,y,s>0?-1.25:1.25,.24,.075),a);q.t(barg(x+.14,y*.75,s>0?-.5:.5,.2,.06),b);q.t(barg(x-.2,y*.4,s>0?2.2:-2.2,.17,.05),a);});},1,1.55],
 girih:['Girih',(q,a,b)=>{const s=[];for(let i=0;i<16;i++){const t=i/16*6.2832,r=i%2?.27:.4;s.push([r*Math.cos(t),r*Math.sin(t)]);}q.t(s,b);q.c(yop(s),.035,a,1);const u=[];for(let i=0;i<8;i++){const t=(i+.5)/8*6.2832;u.push([.15*Math.cos(t),.15*Math.sin(t)]);}q.t(u,a);[-1,1].forEach(z=>{q.c([[z*.4,0],[z*.5,.1]],.03,a,1);q.c([[z*.4,0],[z*.5,-.1]],.03,a,1);q.c([[z*.283,.283],[z*.38,.46],[z*.5,.33]],.03,a,1);q.c([[z*.283,-.283],[z*.38,-.46],[z*.5,-.33]],.03,a,1);q.t([[z*.5,.1],[z*.44,0],[z*.5,-.1]],b);});},1,1],
 paxta:['Paxta',(q,a,b)=>{[[0,.17],[-.17,.01],[.17,.01]].forEach(p=>{q.t(el(p[0],p[1],.16,.17),b);q.c(yop(el(p[0],p[1],.16,.17)),.036,a);});q.t([[-.22,-.12],[0,-.05],[.22,-.12],[.13,-.24],[0,-.28],[-.13,-.24]],a);q.c([[0,-.26],[0,-.44]],.05,a);q.t(barg(0,-.4,2.6,.27,.08),a);q.t(barg(0,-.4,.54,.27,.08),a);}],
 barg:['Barg',(q,a,b)=>{q.c(bez([0,-.45,.04,-.15,-.04,.15,0,.42]),.04,a);[[-.28,.26],[-.08,.25],[.12,.2]].forEach(([y,l])=>[-1,1].forEach(s=>{const p=barg(0,y,s>0?.62:2.52,l,.075);q.t(p,s>0?a:b);if(s<0)q.c(yop(p),.018,a);}));q.t(barg(0,.3,1.5708,.18,.06),a);}],
 baliq:['Baliq',(q,a,b)=>{const d=bez([-.42,0,-.25,.22,.08,.2,.24,0,.08,-.2,-.25,-.22,-.42,0]);q.t(d,b);q.c(d,.034,a);q.t(bez([.2,0,.32,.06,.36,.16,.46,.2,.4,.06,.4,-.06,.46,-.2,.36,-.16,.32,-.06,.2,0]),a);q.t(el(-.29,.035,.028,.028,0,10),a);q.c(bez([-.2,.12,-.14,.04,-.14,-.04,-.2,-.12]),.022,a);[-.06,.05].forEach(x=>q.c(bez([x,.11,x+.05,.04,x+.05,-.04,x,-.11]),.02,a));q.t(bez([-.12,.15,-.05,.3,.05,.26,.08,.12]),a);}],
 gul:['Gul',(q,a,b)=>{for(let i=0;i<8;i++){const p=barg(0,0,i/8*6.2832,.42,.13);q.t(p,b);q.c(p,.03,a);q.t(barg(0,0,(i+.5)/8*6.2832,.33,.03),a);}q.t(el(0,0,.1),a);q.t(el(0,0,.045),b);}],
 tumor:['Tumor',(q,a,b)=>{q.t([[-.5,-.4],[0,.4],[.5,-.4]],b);q.c([[-.5,-.4],[0,.4],[.5,-.4]],.05,a,1);q.t([[-.2,-.3],[0,.03],[.2,-.3]],a);q.t(el(-.5,.2,.06,.07),a);q.t(el(.5,.2,.06,.07),a);},1,.8],
 tolqin:["To'lqin",(q,a,b)=>{[.5,.33,.16].forEach((r,i)=>{const p=[];for(let k=0;k<=16;k++){const t=k/16*3.1416;p.push([r*Math.cos(t),-.38+r*1.5*Math.sin(t)]);}if(!i)q.t(p,b);q.c(p,i?.03:.045,a,1);});q.t(el(0,-.3,.05,.06),a);},1,.8],
 nuqta:['Nuqta',(q,a,b)=>{q.t(el(0,0,.24),b);q.c(yop(el(0,0,.24)),.06,a);q.t(el(0,0,.09),a);}]};
/* bo'yoq qatlami: idish yuzasidagi haqiqiy o'lchamda chizadi, shuning uchun lagan ham, ko'za ham buzilmaydi */
export class Boyoq{
 constructor(o){this.cv=document.createElement('canvas');this.cv.width=o;this.cv.height=o;this.x=this.cv.getContext('2d',{willReadFrequently:false});this.o=o;this.ops=[];this.asos='oq';}
 bog(L){this.L=L;}
 kop(p,rang){const x=this.x,W=this.o,H=this.o;let a=1e9,b=-1e9;for(const q of p){if(q[0]<a)a=q[0];if(q[0]>b)b=q[0];}x.fillStyle=rang;for(let k=Math.floor(-b)+0;k<=1-a+0;k++){if(b+k<0||a+k>1)continue;x.beginPath();for(let i=0;i<p.length;i++)x.lineTo((p[i][0]+k)*W,p[i][1]*H);x.fill();}}
 /* mahalliy (x,y) -> (u,v) */
 joy(u0,v0,kx,ky){const L=this.L,tash=v0<.5,uz=tash?L.Lo:L.Li;return p=>{let v=v0+(tash?1:-1)*p[1]*ky/uz*.5;v=tash?Math.max(.002,Math.min(.4995,v)):Math.max(.5005,Math.min(.9995,v));const r=Math.max(.05,L.nuq(v)[0]);return[u0+p[0]*kx/(6.2832*r),v];};}
 yuz(w){return{t:(p,c)=>this.kop(p.map(w),c),c:(p,k,c,tekis)=>this.kop(chiz(p,k,tekis).map(w),c)};}
 chizma(op){const L=this.L;if(op[0]==='h'){const[,v,w,c]=op,uz=v<.5?L.Lo:L.Li,h=w/uz*.5*this.o;this.x.fillStyle=RANG[c];this.x.fillRect(0,v*this.o-h/2,this.o,Math.max(1.5,h));}
  else if(op[0]==='m'){const[,k,v,u0,s,n,a,b]=op,M=NAQSH[k];if(!M)return;const A=RANG[a],B=RANG[b];if(n<1)return this.tub(M,s,A,B);const r=Math.max(.05,L.nuq(v)[0]),ay=6.2832*r;for(let i=0;i<n;i++){const u=(u0+i/n)%1;M[1](this.yuz(M[2]?tile(this,u,v,1/n,s):this.joy(u,v,s,s)),A,B);}}
  else if(op[0]==='b'){const[,n,w,c,p]=op;for(let i=0;i<n;i++)for(let k=0;k<p.length;k+=2)this.dog(p[k]+i/n,p[k+1],w,RANG[c]);}}
 dog(u,v,w,c){this.kop(el(0,0,w/2,w/2,0,14).map(this.joy(u,v,1,1)),c);}
 /* tubdagi doira naqsh: tekis chizib, qutb koordinatasiga o'giradi */
 tub(M,s,A,B){const n=512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),f=p=>[(p[0]*.96+.5)*n,(.5-p[1]*.96)*n],P=(p,k)=>{x.fillStyle=k;x.beginPath();p.map(f).forEach(q=>x.lineTo(q[0],q[1]));x.fill();};M[1]({t:P,c:(p,w,k,z)=>P(chiz(p,w,z),k)},A,B);const S=x.getImageData(0,0,n,n).data,R=s/2/.96*1.0,W=this.o,h=Math.min(this.o>>1,Math.ceil(R/this.L.Li*.5*this.o)),D=new ImageData(W,h),Q=D.data;
  for(let j=0;j<h;j++){const rr=(h-j-.5)/h*n/2;for(let i=0;i<W;i++){const t=i/W*6.2832,X=n/2+rr*Math.cos(t),Y=n/2+rr*Math.sin(t),k=((Y|0)*n+(X|0))*4,z=(j*W+i)*4;Q[z]=S[k];Q[z+1]=S[k+1];Q[z+2]=S[k+2];Q[z+3]=S[k+3];}}
  const e=document.createElement('canvas');e.width=W;e.height=h;e.getContext('2d').putImageData(D,0,0);this.x.drawImage(e,0,this.o-h);}
 hammasi(){const x=this.x,a=ASOS[this.asos]||ASOS.oq;x.clearRect(0,0,this.o,this.o);if(a[1]){x.fillStyle=a[1];x.fillRect(0,0,this.o,this.o);}for(const o of this.ops)this.chizma(o);}
}
function tile(B,u0,v0,en,s){const L=B.L,t=v0<.5,uz=t?L.Lo:L.Li;return p=>{let v=v0+(t?1:-1)*p[1]*s/uz*.5;v=t?Math.max(.002,Math.min(.4995,v)):Math.max(.5005,Math.min(.9995,v));return[u0+p[0]*en*1.004,v];};}
/* mo'yqalam izi: boshida yo'g'on, uchida ingichka */
function chiz(p,w,tekis){const a=[],b=[],n=p.length-1;for(let i=0;i<=n;i++){const q=p[Math.max(0,i-1)],r=p[Math.min(n,i+1)];let dx=r[0]-q[0],dy=r[1]-q[1];const l=Math.hypot(dx,dy)||1,t=i/n,h=w/2*(tekis?1:.45+.75*Math.sin(Math.min(1,t*1.15+.12)*3.1416));dx/=l;dy/=l;a.push([p[i][0]-dy*h,p[i][1]+dx*h]);b.push([p[i][0]+dy*h,p[i][1]-dx*h]);}return a.concat(b.reverse());}
export const takror=(L,v,k,s)=>{const M=NAQSH[k],r=L.nuq(v)[0];return Math.max(3,Math.min(48,Math.round(6.2832*r/(s*(M[2]?M[3]:.9)))));};
/* maktablar: har bosishda yangi tarkib */
export const MAKTAB={
 rishton:{n:'Rishton',asos:['oq'],sir:'ishqor',a:['kobalt','kobalt','marganes'],b:['firuza','firuza','sariq'],h:['kobalt','firuza'],keng:['anor','bodom','islimi','barg','baliq','gul'],tor:['nuqta','tolqin','islimi'],mar:['gul','anor']},
 gijduvon:{n:"G'ijduvon",asos:['jigar','jigar','yashil'],sir:'iliq',a:['sariq','sariq','oq'],b:['yashil','qizil','firuza'],h:['sariq','oq'],keng:['gul','barg','qalampir','anor','bodom'],tor:['nuqta','tolqin','tumor'],mar:['gul']},
 xorazm:{n:'Xorazm',asos:['oq','kok'],sir:'ishqor',a:['kobalt','kobalt','marganes'],b:['firuza','oq','firuza'],h:['kobalt','firuza'],keng:['girih','girih','islimi'],tor:['tumor','girih','nuqta'],mar:['girih','gul']},
 samarqand:{n:'Samarqand',asos:['oq'],sir:'iliq',a:['marganes','qizil','marganes'],b:['qizil','sariq','oq'],h:['marganes','qizil'],keng:['barg','islimi','gul','tumor'],tor:['nuqta','tumor','tolqin'],mar:['gul']}};
export function bezak(L,k){const M=MAKTAB[k],T=a=>a[Math.floor(Math.random()*a.length)],o=[],asos=T(M.asos),j=Math.floor(Math.random()*3),qora=asos!=='oq';let a=M.a[j],b=M.b[j],h1=M.h[0],h2=M.h[1];if(asos==='kok'){a='oq';b='firuza';h1='oq';h2='firuza';}if(asos==='yashil'){b=b==='yashil'?'qizil':b;}if(b==='oq'&&!qora&&k!=='rishton')b='sariq';
 const kamar=(v,s,m)=>o.push(['m',m,+v.toFixed(4),Math.random()<.5?0:.5/takror(L,v,m,s),+s.toFixed(3),takror(L,v,m,s),a,b]),hal=(v,w,c)=>o.push(['h',+v.toFixed(4),w,c]);
 const yoy=(v0,v1,uz,q)=>{/* v0 dan v1 gacha: tor, keng, tor kamarlar */const E=Math.abs(v1-v0)*2*uz,z=Math.sign(v1-v0);let J=E>1.9?[.16,.44,.14,.26]:E>1?[.2,.56,.24]:E>.5?[.3,.7]:[1];if(q)J=J.slice().reverse();let v=v0;const keng=M.keng.slice();J.forEach(d=>{const w=d*E,dv=d*Math.abs(v1-v0)*z,mm=w>.36?keng.splice(Math.floor(Math.random()*keng.length),1)[0]||'gul':T(M.tor);hal(v,.05,h1);hal(v+z*.055/uz*.5,.018,h2);const sz=Math.min(w*.88,1.2),vm=v+dv/2+z*.02/uz;kamar(vm,sz,mm);if(!NAQSH[mm][2]&&w>.4){const n=takror(L,vm,mm,sz),q=o[o.length-1];if(6.2832*L.nuq(vm)[0]/n>sz*.72)o.push(['m',M.tol||'barg',+vm.toFixed(4),q[3]+.5/n,+(sz*.42).toFixed(3),n,a,b]);}v+=dv;});hal(v1,.05,h1);};
 if(L.ochiq()){const ichR=L.Li,mar=Math.min(.95,ichR*.62),v1=1-(mar*.62)/ichR*.5;yoy(.5+.09/ichR*.5,v1,ichR);hal(v1+.05/ichR*.5,.02,h2);o.push(['m',T(M.mar),1,0,+(mar*1.02).toFixed(3),0,a,b]);const e=L.Lo,p=Math.max(.3,L.R[0]/e*1.02);hal(.485,.05,h1);if(L.H>.9)yoy(.46,.5*p+.02,e);else kamar(.42,.24,T(M.tor));}
 else{const e=L.Lo,p=L.R[0]/e*.5;yoy(p+.14/e*.5,.5-.12/e*.5,e,1);hal(.5+.12/L.Li*.5,.09,h1);}
 return{asos,ops:o,sir:M.sir};}
