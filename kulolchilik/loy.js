/* Kulolchilik ustaxonasi: loy modeli. Hajmi doim saqlanadi: ko'tarilsa devori yupqalashadi. (c) Hakimov Bahtiyorjon */
export const N=72,UQ=30,TB=26,CH=8;const FT=.13,T0=.06,T1=.24;
const qis=(x,a,b)=>x<a?a:x>b?b:x,sil=x=>{x=qis(x,0,1);return x*x*(3-2*x);};
export const SHAKLLAR={
 piyola:{n:'Piyola',H:1.3,o:.93,r:[.5,.55,.8,1.02,1.15,1.21,1.25]},
 kosa:{n:'Kosa',H:1.55,o:.93,r:[.72,.8,1.22,1.5,1.66,1.74,1.8]},
 lagan:{n:'Lagan',H:.62,o:.8,r:[1.3,1.45,1.8,2.08,2.3,2.45,2.56]},
 koza:{n:"Ko'za",H:3.5,o:.97,r:[.78,1.12,1.4,1.46,1.3,.9,.56,.5,.55,.68]},
 guldon:{n:'Guldon',H:3.2,o:.96,r:[.62,.78,.95,1.08,1.1,.98,.74,.6,.66,.92]},
 xumcha:{n:'Xumcha',H:2.7,o:.96,r:[.75,1.1,1.42,1.6,1.62,1.46,1.14,.92,1.0]}};
export function egri(r,u){const n=r.length-1,x=u*n,i=Math.min(n-1,Math.floor(x)),t=x-i,a=r[Math.max(0,i-1)],b=r[i],c=r[i+1],d=r[Math.min(n,i+2)];return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));}
export class Loy{
 constructor(){this.R=new Float32Array(N+1);this.M=6+N+CH+UQ+TB;this.pr=new Float32Array(this.M);this.py=new Float32Array(this.M);this.pv=new Float32Array(this.M);this.dasta=0;this.yangi('piyola');}
 yangi(k){this.tur=k;const s=SHAKLLAR[k];this.nish=s?this.shablon(s):null;const L=this.nish;if(L){const h=this.nusxa();Object.assign(this,{R:L.R.slice(),H:L.H,o:L.o,t:.1});const V=this.hajm(.1);this.qayt(h);this.V=V;}else this.V=6.2;
  this.o=0;const r=Math.cbrt(this.V/3.1416/1.05);for(let i=0;i<=N;i++){const u=i/N;this.R[i]=r*(1.08-.1*u)*(u>.8?Math.sqrt(1-Math.pow((u-.8)/.2,2)*.55):1);}this.H=r;this.iz=1;this.dasta=0;this.yech();}
 shablon(s){const R=new Float32Array(N+1);for(let i=0;i<=N;i++)R[i]=egri(s.r,i/N);return{R,H:s.H,o:s.o};}
 nusxa(){return{R:this.R.slice(),H:this.H,o:this.o,t:this.t,iz:this.iz,dasta:this.dasta,V:this.V,tur:this.tur};}
 qayt(h){Object.assign(this,h,{R:h.R.slice()});}
 pol(){return this.H-this.o*(this.H-FT);}
 ich(i,t){const y=i/N*this.H,f=this.pol();if(y<=f)return 0;const rb=this.rb(f),s=Math.min(1,(y-f)/rb);return Math.max(.004,this.R[i]-t)*Math.pow(s,.25)*this.w();}
 rb(f){return Math.min(.42,(this.H-f)*.5)+.001;}
 w(){return sil(this.o/.38);}
 hajm(t){let v=0;for(let i=0;i<=N;i++){const a=this.R[i],b=this.ich(i,t);v+=(a*a-b*b)*(i===0||i===N?.5:1);}return v*Math.PI*this.H/N;}
 yech(){let t=T1;for(let k=0;k<14;k++){if(this.o>=.38){let a=T0,b=T1;if(this.hajm(a)>this.V)t=a;else if(this.hajm(b)<this.V)t=b;else{for(let j=0;j<16;j++){t=(a+b)/2;this.hajm(t)<this.V?a=t:b=t;}break;}}
   const q=this.V/this.hajm(t),h=qis(this.H*Math.pow(q,.8),.42,4.3);if(Math.abs(h-this.H)<1e-4){if(Math.abs(q-1)>.02)for(let i=0;i<=N;i++)this.R[i]=qis(this.R[i]*Math.pow(q,.3),.3,2.62);else break;}this.H=h;}this.t=t;}
 /* qo'l: y balandlikda devorni dr ga suradi, dy ga ko'taradi */
 tort(y,dr,dy){const H=this.H,c=qis(y/H,0,1),s=.13+.1/Math.max(.6,H);for(let i=0;i<=N;i++){const d=(i/N-c)/s,g=Math.exp(-d*d*.5)*(i/N<.06?.45:1);this.R[i]=qis(this.R[i]+dr*g,i/N<.1?.42:.36,2.62);}
  if(dy)this.H=qis(H+dy*(.25+.75*c),.42,4.3);this.tekis(.18);this.iz=Math.min(1,this.iz+Math.abs(dr)*.4+Math.abs(dy)*.2);this.yech();}
 och(d){this.o=qis(this.o+d,0,.97);this.yech();}
 tekis(k){const R=this.R,o=R.slice();for(let i=1;i<N;i++)R[i]+=k*((o[i-1]+o[i+1])/2-o[i]);R[N]+=k*.5*(2*o[N-1]-o[N-2]-o[N]);}
 silliq(y){const c=y/this.H,o=this.R.slice();for(let p=0;p<3;p++)for(let i=1;i<N;i++){const g=Math.exp(-Math.pow((i/N-c)/.2,2));this.R[i]+=g*.5*((this.R[i-1]+this.R[i+1])/2-this.R[i]);}this.iz=Math.max(.06,this.iz-.022);this.yech();}
 /* nishon shaklga t ulushda yaqinlashadi */
 yaqin(b,q){const L=this.nish;if(!L)return;const a=sil(q/.42),c=sil((q-.3)/.7);this.o=b.o+(L.o-b.o)*a;for(let i=0;i<=N;i++)this.R[i]=b.R[i]+(L.R[i]-b.R[i])*c;this.H=b.H+(L.H-b.H)*c;this.iz=b.iz+(.25-b.iz)*c;this.yech();}
 oxshash(){const L=this.nish;if(!L)return null;let e=Math.abs(this.H-L.H)*.8;for(let i=0;i<=N;i++)e+=Math.abs(this.R[i]-L.R[i])/(N+1);e+=Math.abs(this.o-L.o)*.8;return Math.round(100*Math.exp(-e*.85));}
 /* kesim chizig'i: tagi, tashqi devor, lab, ichki devor, tubi */
 yol(){const{R,H,t,pr,py,pv}=this,f=this.pol(),rb=this.rb(f);let k=0;const q=(r,y)=>{pr[k]=Math.max(0,r);py[k++]=y;},R0=R[0];q(0,.05);q(R0*.62,.05);q(R0*.7,0);q(R0-.05,0);q(R0-.012,.018);
  const io=this.ich(N,t),d=Math.max(.01,(R[N]-io)/2),c=Math.min(.075,d),yo=H-c;for(let i=0;i<=N;i++){const y=Math.max(.03,i/N*H);q(i===N?R[N]:R[i],i===N?yo:Math.min(y,yo-(N-i)*.0006));}this.lab=k;
  for(let i=1;i<=4;i++){const a=i/4*Math.PI/2;q(R[N]-c+c*Math.cos(a),yo+c*Math.sin(a));}for(let i=0;i<4;i++){const a=i/4*Math.PI/2;q(io+c-c*Math.sin(a),yo+c*Math.cos(a));}
  const at=y=>{const x=qis(y/H*N,0,N),i=Math.min(N-1,Math.floor(x));return R[i]+(R[i+1]-R[i])*(x-i);},y1=f+rb;for(let i=0;i<UQ;i++){const y=yo+(y1-yo)*(i/UQ);q(Math.max(.004,at(y)-t)*this.w()*Math.pow(Math.min(1,(y-f)/rb),.25),y);}
  for(let i=0;i<TB;i++){const z=1-i/(TB-1),y=f+rb*Math.pow(z,4);q(Math.max(.004,at(y)-t)*this.w()*z,y);}
  this.uch=k;let s=0,lo=0;pv[0]=0;for(let i=1;i<k;i++){s+=Math.hypot(pr[i]-pr[i-1],py[i]-py[i-1]);pv[i]=s;if(i===this.lab+3)lo=s;}this.Lo=lo;this.Li=s-lo;for(let i=0;i<k;i++)pv[i]=pv[i]<=lo?.5*pv[i]/lo:.5+.5*(pv[i]-lo)/this.Li;return this;}
 /* v bo'yicha radius va balandlik */
 nuq(v){const p=this.pv;let a=0,b=this.uch-1;while(b-a>1){const m=(a+b)>>1;p[m]<=v?a=m:b=m;}const t=qis((v-p[a])/Math.max(1e-6,p[b]-p[a]),0,1);return[this.pr[a]+(this.pr[b]-this.pr[a])*t,this.py[a]+(this.py[b]-this.py[a])*t];}
 ochiq(){let m=0;for(const r of this.R)m=Math.max(m,r);return this.R[N]>m*.9&&this.R[N]>this.H*.62;}
}
