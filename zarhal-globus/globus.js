/* Zarhal globus: chizish qismi (WebGL2, kutubxonasiz). (c) Hakimov Bahtiyorjon */
(function(){'use strict';
var RAD=Math.PI/180;
var BOSH=`#version 300 es
precision highp float;precision highp int;
uniform mat3 uM;uniform vec2 uO;uniform vec2 uE;uniform float uR;uniform float uT;
vec3 yon(vec2 q){float a=q.x*3.14159265,b=q.y*1.57079633;return vec3(cos(b)*sin(a),sin(b),cos(b)*cos(a));}
vec4 joy(vec3 v,vec2 px){vec2 s=uO+vec2(v.x,-v.y)*uR+px;return vec4(s.x/uE.x*2.-1.,1.-s.y/uE.y*2.,0.,1.);}
`;
var SHOV=`
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float sh(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*sh(p);p=p*2.03+7.1;a*=.5;}return s;}
/* xona yorug'ligi: chap tepada ravoqli deraza, pastda iliq aks */
float deraza(vec3 r){vec2 q=vec2(r.x+.46,r.y-.52)/max(.2,r.z+.55);q=mat2(.95,.3,-.3,.95)*q;
 float w=.17,b=smoothstep(w,w-.05,abs(q.x))*smoothstep(-.26,-.2,q.y);
 float t=smoothstep(.3,.24,q.y+abs(q.x)*abs(q.x)*4.);float bar=smoothstep(.008,.02,abs(q.x))*smoothstep(.008,.02,abs(q.y+.02));return b*t*mix(.35,1.,bar);}
vec3 muhit(vec3 r){vec3 c=mix(vec3(.16,.13,.2),vec3(.62,.7,.95),smoothstep(-.7,.9,r.y));c+=vec3(1.,.96,.86)*deraza(r)*1.7;c+=vec3(1.,.62,.3)*smoothstep(.35,.95,dot(r,normalize(vec3(.75,-.45,.35))))*.55;return c;}
`;
var DV=BOSH+`in vec2 aP;out vec2 vS;void main(){vec2 s=uO+aP*uR*1.32;vS=aP*1.32;gl_Position=vec4(s.x/uE.x*2.-1.,1.-s.y/uE.y*2.,0.,1.);}`;
var DF=BOSH+SHOV+`in vec2 vS;out vec4 o;uniform float uX;
void main(){float r2=dot(vS,vS),r=sqrt(r2);float px=1./uR;
 float hal=exp(-max(0.,r-1.)*17.)*.42*(.62+.38*dot(normalize(vS+1e-4),vec2(-.6,-.8)));
 vec3 hr=vec3(.24,.46,1.);
 if(r>1.+px){o=vec4(hr*hal,hal*.55);return;}
 vec3 N=vec3(vS.x,-vS.y,sqrt(max(0.,1.-r2)));vec3 g=N*uM;
 float la=asin(clamp(g.y,-1.,1.)),lo=atan(g.x,g.z);
 /* yulduz va xoch koshini (Merkator bo'yicha, shunda shakli buzilmaydi) */
 float m=log(tan(.78539816+clamp(la,-1.45,1.45)*.5));vec2 uv=vec2(lo,m)*5.7295779;vec2 w=abs(fract(uv)-.5);
 float d8=min(max(w.x,w.y),(w.x+w.y)*.70710678)-.35355;
 float olch=uR*cos(la)*.1745;float aa=1.2/olch;float ko=smoothstep(9.,30.,olch)*(1.-.85*smoothstep(130.,300.,olch))*smoothstep(1.32,1.05,abs(la));
 float chiz=(1.-smoothstep(.0,aa,abs(d8)-.006))*ko;float ich=(1.-smoothstep(.0,aa,abs(d8+.07)-.003))*ko*.45;
 float yul=smoothstep(aa,-aa,d8)*ko;
 float n=fbm(g*7.);float kat=h3(vec3(floor(uv),3.));
 vec3 c=mix(vec3(.022,.066,.25),vec3(.045,.125,.4),n);c=mix(c,vec3(.03,.16,.42)*(.72+.5*n),yul*.5);c*=1.+(kat-.5)*.22*yul;
 c+=vec3(.12,.36,.7)*chiz*.42+vec3(.55,.42,.2)*ich*.3;
 vec3 bN=normalize(N+uM*(vec3(sh(g*42.),sh(g*42.+9.),sh(g*42.+21.))-.5)*.035);
 vec3 R=reflect(vec3(0,0,-1),bN);float fr=pow(1.-N.z,4.);
 float nur=.34+.78*max(0.,dot(N,normalize(vec3(-.5,.62,.62))));
 c=c*nur*1.5+muhit(R)*(.045+.5*fr)+vec3(1.,.97,.9)*deraza(R)*.24;
 c+=hr*pow(1.-N.z,2.6)*.34;
 c*=1.-.45*uX;float al=1.-smoothstep(1.-px,1.+px,r);o=vec4(mix(hr*hal,c,al),mix(hal*.55,1.,al));}`;
var YV=BOSH+`in vec2 aL;in uint aI;flat out int vI;out vec3 vG;uniform vec2 uS;void main(){vG=yon(aL);vI=int(aI);gl_Position=joy(uM*vG,uS);}`;
var HOL=`
uniform sampler2D uH;uniform int uV0,uKol,uRej;
bool kor(int i){if(uRej==2)return i>=uV0&&i!=uKol;if(i==uKol)return true;return uRej==1?true:i<uV0;}
`;
var YF=BOSH+SHOV+HOL+`flat in int vI;in vec3 vG;out vec4 o;uniform float uSoya;
vec3 sirt(int s,vec3 g,vec3 N,float yor){
 if(s==0){float n=fbm(g*16.);float dar=smoothstep(.03,.0,abs(fbm(g*38.)-.5)-.004);
  vec3 c=mix(vec3(.21,.34,.60),vec3(.33,.48,.74),n);c*=1.-dar*.13;vec3 bN=normalize(N+uM*(vec3(sh(g*60.),sh(g*60.+5.),sh(g*60.+11.))-.5)*.07);vec3 R=reflect(vec3(0,0,-1),bN);
  float nur=.4+.72*max(0.,dot(N,normalize(vec3(-.5,.62,.62))));return c*nur+muhit(R)*(.035+.3*pow(1.-N.z,4.))+vec3(1.,.97,.9)*deraza(R)*.13;}
 vec3 q=g*(s==1?20.:26.);vec3 b=vec3(fbm(q+3.),fbm(q+17.),fbm(q+31.))-.47;float kr=fbm(g*70.);
 /* zar varaqlari: ajinlari va choklari */
 float aj=abs(fbm(g*34.+4.)-.48);aj=smoothstep(.05,0.,aj);vec3 yb=normalize(N+uM*(b*(s==1?1.05:.5)+aj*.12*vec3(.7,-.5,.4)));vec3 R=reflect(vec3(0,0,-1),yb);vec3 e=muhit(R);
 vec3 a=s==1?vec3(.93,.60,.17):s==2?vec3(.80,.09,.17):vec3(.07,.68,.65);
 vec3 tq=s==1?vec3(.27,.12,.015):s==2?vec3(.24,.012,.05):vec3(.01,.24,.29);
 float nur=.35+.75*max(0.,dot(yb,normalize(vec3(-.5,.62,.62))));
 vec3 c=mix(tq,a,smoothstep(.36,1.18,nur+(kr-.5)*.5-aj*.16));
 c+=a*e*(s==1?.26:.14)+pow(max(0.,dot(R,normalize(vec3(-.5,.6,.62)))),24.)*(s==1?vec3(1.,.84,.5):vec3(1.))*.62;return c;}
void main(){if(!kor(vI))discard;vec3 g=normalize(vG),N=uM*g;if(N.z<0.)discard;
 if(uSoya>0.){if(vI==uKol)discard;o=vec4(0.,.01,.05,1.)*uSoya*smoothstep(0.,.3,N.z);return;}
 if(vI==uKol){float n=fbm(g*7.);vec3 c=mix(vec3(.03,.085,.3),vec3(.05,.14,.42),n)*(.7+.8*max(0.,dot(N,normalize(vec3(-.5,.62,.62)))));o=vec4(c,1.);return;}
 vec4 h=texelFetch(uH,ivec2(vI,0),0)*255.;vec4 m=texelFetch(uH,ivec2(vI,1),0);
 int yan=int(h.r+.5),esk=int(h.g+.5);float p=h.b/255.,us=h.a/255.;
 vec3 c;if(p>=.999)c=sirt(yan,g,N,0.);else{vec3 mk=yon(m.rg*2.-1.);float d=acos(clamp(dot(g,mk),-1.,1.));float q=p*(m.b*3.2+.02);float s=q-d+(fbm(g*48.)-.5)*(.05+m.b*.35);float k=smoothstep(-.004,.006,s);
  c=mix(sirt(esk,g,N,0.),sirt(yan,g,N,0.),k);if(yan>0)c+=vec3(1.,.8,.45)*exp(-abs(s)*(34.-20.*m.b))*(1.-p)*.9;}
 if(uRej==1&&vI<uV0)c=mix(vec3(.05,.085,.24),c,.22)*.8;
 c+=us*vec3(.2,.24,.3);c*=.55+.45*smoothstep(0.,.5,N.z);c+=vec3(.24,.46,1.)*pow(1.-N.z,3.)*.35;o=vec4(c,1.);}`;
var CV=BOSH+HOL+`in vec2 aB;in vec4 aQ;in uint aI;uniform float uW;out float vK;out float vZ;flat out int vI;void main(){vI=int(aI);vec3 a=uM*yon(aQ.xy),b=uM*yon(aQ.zw);
 bool vil=vI>=uV0&&vI!=uKol;if(!kor(vI)||(a.z<0.&&b.z<0.)||abs(aQ.x-aQ.z)>.5){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 d=vec2(b.x-a.x,a.y-b.y);float l=length(d);d=l>1e-7?d/l:vec2(1,0);float w=uW+.8;vec2 n=vec2(-d.y,d.x)*aB.y*w+d*(aB.x*2.-1.)*w*.5;vK=aB.y*w;vZ=mix(a.z,b.z,aB.x);gl_Position=joy(mix(a,b,aB.x),n);}`;
var CF=BOSH+HOL+`in float vK;in float vZ;flat in int vI;out vec4 o;uniform float uW;uniform vec4 uC;void main(){if(vZ<0.)discard;float a=(1.-smoothstep(uW-.8,uW+.8,abs(vK)))*smoothstep(0.,.22,vZ);
 vec4 c=uC;if(uRej==1&&vI<uV0)c.a*=.35;if(uRej==1&&vI>=uV0&&vI!=uKol)c.a=min(1.,c.a*1.5);o=vec4(c.rgb,1.)*c.a*a;}`;
function och(b){ /* ustunlab va farqlab siqilgan sonlarni tiklaydi */
 var dv=new DataView(b),nP=dv.getUint32(0,true),nI=dv.getUint32(4,true),nR=dv.getUint32(8,true),nL=dv.getUint32(12,true),k=16,u=new Uint8Array(b);
 function i16(n,f){var a=new Int16Array(n),o=0;for(var i=0;i<n;i++){var v=(u[k+i]|u[k+n+i]<<8);a[i]=f?o=(o+v)<<16>>16:v;}k+=2*n;return a;}
 var x=i16(nP,1),y=i16(nP,1),id=u.slice(k,k+nP);k+=nP;var I=new Uint32Array(nI),o=0;for(var i=0;i<nI;i++){o=(o+(u[k+i]|u[k+nI+i]<<8|u[k+2*nI+i]<<16|u[k+3*nI+i]<<24))|0;I[i]=o;}k+=4*nI;
 var rx=i16(nR,1),ry=i16(nR,1),rl=new Uint16Array(i16(nL,0).buffer),ri=u.slice(k,k+nL),P=new Int16Array(nP*2);for(i=0;i<nP;i++){P[2*i]=x[i];P[2*i+1]=y[i];}
 return{P:P,id:id,I:I,rx:rx,ry:ry,rl:rl,ri:ri,nR:nR};}
async function yukla(url){var r=await fetch(url);if(!r.ok)throw Error('xarita '+r.status);var b=await r.arrayBuffer(),u=new Uint8Array(b,0,2);if(u[0]===31&&u[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return och(b);}
function Globus(cv,X,opt){
 var gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});if(!gl)throw Error('webgl2');
 var o=this;o.lon=66;o.lat=26;o.z=1;o.rej=0;o.cx=0;o.cy=0;o.r=100;o.w=1;o.h=1;o.kor=true;
 function dast(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(q){var s=gl.createShader(q[0]);gl.shaderSource(s,q[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  var u={};for(var i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){var a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name);}return{p:p,u:u,a:function(n){return gl.getAttribLocation(p,n);}};}
 var d1,d2,d3,v1,v2,v3,tx,nS,hol=new Uint8Array(256*2*4);
 for(var i=0;i<256;i++)hol[i*4+2]=255;
 function buf(t,d){var b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b;}
 function qur(){d1=dast(DV,DF);d2=dast(YV,YF);d3=dast(CV,CF);
  v1=gl.createVertexArray();gl.bindVertexArray(v1);buf(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]));gl.enableVertexAttribArray(d1.a('aP'));gl.vertexAttribPointer(d1.a('aP'),2,gl.FLOAT,false,0,0);
  v2=gl.createVertexArray();gl.bindVertexArray(v2);buf(gl.ARRAY_BUFFER,X.P);gl.enableVertexAttribArray(d2.a('aL'));gl.vertexAttribPointer(d2.a('aL'),2,gl.SHORT,true,0,0);buf(gl.ARRAY_BUFFER,X.id);gl.enableVertexAttribArray(d2.a('aI'));gl.vertexAttribIPointer(d2.a('aI'),1,gl.UNSIGNED_BYTE,0,0);buf(gl.ELEMENT_ARRAY_BUFFER,X.I);
  nS=X.nR;var S=new Int16Array(nS*6),k=0,q=0;for(var r=0;r<X.rl.length;r++){var L=X.rl[r];for(var j=0;j<L;j++){var a=k+j,b=k+(j+1)%L;S[q++]=X.rx[a];S[q++]=X.ry[a];S[q++]=X.rx[b];S[q++]=X.ry[b];S[q++]=X.ri[r];S[q++]=0;}k+=L;}
  v3=gl.createVertexArray();gl.bindVertexArray(v3);buf(gl.ARRAY_BUFFER,new Float32Array([0,-1,1,-1,0,1,1,1]));gl.enableVertexAttribArray(d3.a('aB'));gl.vertexAttribPointer(d3.a('aB'),2,gl.FLOAT,false,0,0);
  buf(gl.ARRAY_BUFFER,S);gl.enableVertexAttribArray(d3.a('aQ'));gl.vertexAttribPointer(d3.a('aQ'),4,gl.SHORT,true,12,0);gl.vertexAttribDivisor(d3.a('aQ'),1);gl.enableVertexAttribArray(d3.a('aI'));gl.vertexAttribIPointer(d3.a('aI'),1,gl.UNSIGNED_SHORT,12,8);gl.vertexAttribDivisor(d3.a('aI'),1);
  tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,2,0,gl.RGBA,gl.UNSIGNED_BYTE,hol);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(t){gl.texParameteri(gl.TEXTURE_2D,t,gl.NEAREST);});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);}
 qur();
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();o.yoq=1;});cv.addEventListener('webglcontextrestored',function(){qur();o.yoq=0;o.kor=true;});
 var M=[1,0,0,0,1,0,0,0,1];
 function mat(){var a=o.lon*RAD,b=o.lat*RAD,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);M=[ca,-sb*sa,cb*sa, 0,cb,sb, -sa,-sb*ca,cb*ca];}
 o.olch=function(w,h,cx,cy,r,dpr){o.w=w;o.h=h;o.cx=cx;o.cy=cy;o.r=r;o.dpr=dpr;var W=Math.round(w*dpr),H=Math.round(h*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}o.kor=true;};
 function chiz(W,H,cx,cy,R,d,fon){if(o.yoq)return;mat();gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,256,2,gl.RGBA,gl.UNSIGNED_BYTE,hol);
  function um(q){gl.useProgram(q.p);gl.uniformMatrix3fv(q.u.uM,false,M);gl.uniform2f(q.u.uO,cx,cy);gl.uniform2f(q.u.uE,W,H);gl.uniform1f(q.u.uR,R);if(q.u.uH)gl.uniform1i(q.u.uH,0);if(q.u.uV0){gl.uniform1i(q.u.uV0,opt.v0);gl.uniform1i(q.u.uKol,opt.kol);gl.uniform1i(q.u.uRej,o.rej);}}
  if(o.rej<2){um(d1);gl.uniform1f(d1.u.uX,o.rej);gl.bindVertexArray(v1);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
  function lin(w,c){um(d3);gl.bindVertexArray(v3);gl.uniform1f(d3.u.uW,w);gl.uniform4fv(d3.u.uC,c);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nS);}
  function yer(s,x,y){um(d2);gl.bindVertexArray(v2);gl.uniform1f(d2.u.uSoya,s);gl.uniform2f(d2.u.uS,x,y);gl.drawElements(gl.TRIANGLES,X.I.length,gl.UNSIGNED_INT,0);}
  var z=Math.min(2.2,Math.sqrt(o.z));yer(.28,3.2*d*z,4.6*d*z);yer(.4,1.4*d*z,2*d*z);lin(1.15*d*z,[.16,.5,.8,.42]);yer(0,0,0);lin(.42*d*z,[.02,.045,.16,.85]);}
 o.chiz=function(){chiz(cv.width,cv.height,o.cx*o.dpr,o.cy*o.dpr,o.r*o.z*o.dpr,o.dpr);};
 o.surat=function(n){var W=cv.width,H=cv.height,z=o.z;cv.width=cv.height=n;o.z=1;chiz(n,n,n/2,n/2,n*.44,n/900);var c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(cv,0,0);o.z=z;cv.width=W;cv.height=H;o.chiz();return c;};
 o.xy=function(lo,la){mat();var a=lo*RAD,b=la*RAD,x=Math.cos(b)*Math.sin(a),y=Math.sin(b),z=Math.cos(b)*Math.cos(a),R=o.r*o.z;return{x:o.cx+(M[0]*x+M[3]*y+M[6]*z)*R,y:o.cy-(M[1]*x+M[4]*y+M[7]*z)*R,z:M[2]*x+M[5]*y+M[8]*z};};
 o.ll=function(x,y){mat();var R=o.r*o.z,a=(x-o.cx)/R,b=(o.cy-y)/R,q=a*a+b*b;if(q>1)return null;var c=Math.sqrt(1-q),X0=M[0]*a+M[1]*b+M[2]*c,Y=M[3]*a+M[4]*b+M[5]*c,Z=M[6]*a+M[7]*b+M[8]*c;return[Math.atan2(X0,Z)/RAD,Math.asin(Math.max(-1,Math.min(1,Y)))/RAD];};
 /* nuqta qaysi hududda: halqalar bo'yicha juft-toq */
 var bb=[],k0=0;for(var r=0;r<X.rl.length;r++){var a=32767,b=-32767,c=32767,d=-32767;for(var j=k0;j<k0+X.rl[r];j++){a=Math.min(a,X.rx[j]);b=Math.max(b,X.rx[j]);c=Math.min(c,X.ry[j]);d=Math.max(d,X.ry[j]);}bb.push([a,b,c,d,k0]);k0+=X.rl[r];}
 o.qaysi=function(lo,la){var x=lo/180*32767,y=la/90*32767,s={};for(var r=0;r<bb.length;r++){var B=bb[r];if(x<B[0]||x>B[1]||y<B[2]||y>B[3])continue;var L=X.rl[r],k=B[4],ich=0;for(var i=0,j=L-1;i<L;j=i++){var yi=X.ry[k+i],yj=X.ry[k+j];if((yi>y)!==(yj>y)&&x<(X.rx[k+j]-X.rx[k+i])*(y-yi)/(yj-yi)+X.rx[k+i])ich^=1;}if(ich)s[X.ri[r]]=(s[X.ri[r]]||0)^1;}
  var J=-1;for(var q in s)if(s[q]&&+q!==opt.kol){q=+q;if(o.rej?q>=opt.v0:q<opt.v0)J=q;}return J;};
 var an={};
 o.holat=function(i,s,mk,kat,tez){var esk=hol[i*4];if(esk===s&&!an[i])return;hol[i*4+1]=esk;hol[i*4]=s;if(!mk){hol[i*4+2]=255;delete an[i];}else{hol[i*4+2]=0;hol[1024+i*4]=Math.round((mk[0]/180+1)/2*255);hol[1024+i*4+1]=Math.round((mk[1]/90+1)/2*255);hol[1024+i*4+2]=Math.max(2,Math.min(255,kat*255));an[i]=[performance.now(),tez||1150];}o.kor=true;};
 o.ustida=function(i){if(o.us===i)return;if(o.us>=0)hol[o.us*4+3]=0;o.us=i;if(i>=0)hol[i*4+3]=120;o.kor=true;};
 o.ol=function(i){return hol[i*4];};
 o.vaqt=function(t){for(var i in an){var p=(t-an[i][0])/an[i][1];if(p>=1){hol[i*4+2]=255;delete an[i];}else hol[i*4+2]=Math.round(254*(1-Math.pow(1-Math.max(0,p),2.2)));o.kor=true;}};
}
window.ZGlobus={yukla:yukla,Globus:Globus};
})();
