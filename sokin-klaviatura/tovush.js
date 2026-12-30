/* Sokin klaviatura: tovushlar va o'zi to'qiladigan kuy. (c) Hakimov Bahtiyorjon
   Klavish, yomg'ir va chirildoq yozuvlari: Freesound, CC0. Kuy shu yerning o'zida yasaladi. */
(function(){'use strict';
var A,ch={},KS={},KL={},svId='',kuy,R,yon={},T={musiqa:.55,klavish:.8,muhit:.45,tur:'yomgir'},oldP=-1,akk=0;
var AK=[[50,57,60,65],[46,53,57,62],[53,57,60,67],[48,55,60,64]],NG=[62,65,67,69,72,74,77,79,81];
var hz=function(m){return 440*Math.pow(2,(m-69)/12);};
async function yukla(n){var r=await fetch('tovush/'+n+'.mp3');return A.decodeAudioData(await r.arrayBuffer());}
function kan(v){var g=A.createGain();g.gain.value=v;g.connect(ch.bosh);return g;}
function och(){if(A){if(A.state==='suspended')A.resume();return;}var C=window.AudioContext||window.webkitAudioContext;if(!C)return;A=new C();
 var q=A.createDynamicsCompressor();q.threshold.value=-14;q.ratio.value=3;q.connect(A.destination);ch.bosh=q;ch.k=kan(T.klavish*.72);ch.m=kan(0);ch.a=kan(T.muhit);
 /* yumshoq xona aks-sadosi */
 var n=A.sampleRate*3.6,b=A.createBuffer(2,n,A.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c),o=0;for(var i=0;i<n;i++){var t=i/n;o+=((Math.random()*2-1)-o)*(.5-.42*t);d[i]=o*Math.pow(1-t,3.2);}}
 R=A.createConvolver();R.buffer=b;var rg=A.createGain();rg.gain.value=.9;R.connect(rg);rg.connect(ch.m);
 if(svId)svitch(svId);
 muhit(T.tur);ch.m.gain.setTargetAtTime(T.musiqa,A.currentTime,2);boshla();}
/* har switchning o'z yozuvi: kerak bo'lganda yuklanadi. 12 bosish, 8 qo'yish */
function svitch(id){svId=id;if(!A)return Promise.resolve();if(KL[id])return KL[id];return KL[id]=yukla('sv-'+id).then(function(b){/* mp3 surilishini har bo'lakning o'zidan topamiz */var d=b.getChannelData(0),s=b.sampleRate*.2,o=[];for(var i=0;i<20;i++){var z=Math.round(i*s),e=Math.min(d.length,z+Math.round(s*.6)),m=0,j;for(j=z;j<e;j++)m=Math.max(m,Math.abs(d[j]));for(j=z;j<e&&Math.abs(d[j])<m*.06;j++);o.push(Math.max(0,j/b.sampleRate-.001));}o.b=b;KS[id]=o;}).catch(function(){delete KL[id];});}
function klavish(id,qoy,tez,kuch){if(!A)return;var K=KS[id];if(!K){svitch(id);return;}var i;do{i=Math.floor(Math.random()*(qoy?8:12));}while(!qoy&&i===oldP);if(!qoy)oldP=i;var s=A.createBufferSource(),g=A.createGain();s.buffer=K.b;s.playbackRate.value=(tez||1)*(.965+Math.random()*.07);g.gain.value=(kuch||1)*(.86+Math.random()*.24);s.connect(g);g.connect(ch.k);s.start(0,K[(qoy?12:0)+i],.17);}
/* namat bolg'ali pianino */
function nota(m,kuch,t,uz){if(!A)return;t=t||A.currentTime;var f=hz(m),g=A.createGain(),l=A.createBiquadFilter(),o=uz||3.4;l.type='lowpass';l.frequency.setValueAtTime(Math.min(5200,f*5.5),t);l.frequency.exponentialRampToValueAtTime(f*1.6,t+1.3);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(kuch,t+.012);g.gain.exponentialRampToValueAtTime(kuch*.36,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+o);l.connect(g);g.connect(ch.m);g.connect(R);
 [[1,1],[2.003,.3],[3.01,.1],[4.03,.04]].forEach(function(p){var s=A.createOscillator(),q=A.createGain();s.frequency.value=f*p[0];s.detune.value=(Math.random()-.5)*5;q.gain.value=p[1];s.connect(q);q.connect(l);s.start(t);s.stop(t+o+.05);});}
function pad(a,t,uz){a.forEach(function(m,i){[-5,5].forEach(function(dt){var s=A.createOscillator(),g=A.createGain(),l=A.createBiquadFilter();s.type='triangle';s.frequency.value=hz(m);s.detune.value=dt+Math.random()*2;l.type='lowpass';l.frequency.setValueAtTime(260,t);l.frequency.linearRampToValueAtTime(720,t+uz*.5);l.frequency.linearRampToValueAtTime(260,t+uz);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(i?.021:.034,t+uz*.36);g.gain.setValueAtTime(i?.021:.034,t+uz*.62);g.gain.linearRampToValueAtTime(0,t+uz+2.4);s.connect(l);l.connect(g);g.connect(ch.m);g.connect(R);s.start(t);s.stop(t+uz+2.6);});});}
function boshla(){var zarb=60/54,keyin=A.currentTime+.4,q=0,oxir=4;(function reja(){if(A.state==='running'){if(keyin<A.currentTime-1)keyin=A.currentTime+.2;while(keyin<A.currentTime+2.5){if(q%8===0){akk=Math.floor(q/8)%4;pad(AK[akk],keyin,zarb*8);nota(AK[akk][0],.085,keyin,5);}
   var b=q%8,e=b===0?.75:b===4?.62:b%2===0?.42:.2;if(Math.random()<e){oxir=Math.max(0,Math.min(NG.length-1,oxir+Math.round((Math.random()-.5)*4.4)));nota(NG[oxir],.05+Math.random()*.035,keyin+Math.random()*.03);if(Math.random()<.24)nota(NG[Math.max(0,oxir-2)],.035,keyin+zarb*.5);}q++;keyin+=zarb;}}setTimeout(reja,600);})();}
/* yozganda chalinadigan notalar joriy ohangga doim mos */
function ohang(i){if(!A)return;var a=AK[akk].slice(1).map(function(m){return m+12;}),t=NG.concat(a).sort(function(x,y){return x-y;});nota(t[Math.abs(i)%t.length],.11,0,2.6);}
async function muhit(n){T.tur=n;if(!A)return;var e=ch.am;if(e){e.g.gain.setTargetAtTime(0,A.currentTime,.7);var s0=e.s;setTimeout(function(){try{s0.stop();}catch(x){}},3500);ch.am=null;}if(n==='jim')return;try{if(!yon[n])yon[n]=await yukla(n);}catch(x){return;}if(T.tur!==n||ch.am)return;var s=A.createBufferSource(),g=A.createGain();s.buffer=yon[n];s.loop=true;s.loopStart=.06;s.loopEnd=s.buffer.duration-.06;g.gain.value=0;g.gain.setTargetAtTime(1,A.currentTime,1.3);s.connect(g);g.connect(ch.a);s.start(0,.06);ch.am={s:s,g:g};}
function daraja(k,v){T[k]=v;if(!A)return;ch[{musiqa:'m',klavish:'k',muhit:'a'}[k]].gain.setTargetAtTime(k==='klavish'?v*.72:v,A.currentTime,.12);}
document.addEventListener('visibilitychange',function(){if(A){if(document.hidden)A.suspend();else A.resume();}});
window.SK_T={svitch:svitch,och:och,klavish:klavish,nota:nota,ohang:ohang,muhit:muhit,daraja:daraja,T:T,tayyor:function(){return!!KS[svId];},ctx:function(){return A;}};
})();
