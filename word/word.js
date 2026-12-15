(function(){
/* mavzu qidiruvi (index) */
var q=document.getElementById('q'),qr=document.getElementById('qr');
if(q&&qr){var D=null,load=function(){return D?Promise.resolve(D):fetch('qidiruv.json').then(function(r){return r.json()}).then(function(j){return D=j})};
 var norm=function(s){return s.toLowerCase().replace(/[ʻʼ’`‘]/g,"'")};
 q.addEventListener('input',function(){var v=norm(q.value.trim());if(v.length<2){qr.hidden=true;return}
  load().then(function(d){var w=v.split(/\s+/),r=[];
   d.forEach(function(x){var t=norm(x[0]+' '+x[1]+' '+x[4]),ok=w.every(function(k){return t.indexOf(k)>-1});if(ok){var s=(norm(x[0]).indexOf(v)>-1?2:0)+(norm(x[0]).indexOf(w[0])>-1?1:0);r.push([s,x])}});
   r.sort(function(a,b){return b[0]-a[0]});r=r.slice(0,40);
   qr.hidden=false;qr.innerHTML=r.length?r.map(function(e){var x=e[1];return '<a href="'+x[3]+'"><b>'+x[0].replace(/</g,'&lt;')+'</b><small><i>'+x[2]+'</i>'+x[1].replace(/</g,'&lt;')+(x[4]?' — '+x[4].replace(/</g,'&lt;'):'')+'</small></a>'}).join(''):'<div style="padding:14px;color:var(--mut)">Hech narsa topilmadi</div>'})})}
/* yorliqlar filtri */
var yq=document.getElementById('yq');
if(yq){var rows=[].slice.call(document.querySelectorAll('#ytab tbody tr')),yc=document.getElementById('yc');
 yq.addEventListener('input',function(){var v=yq.value.trim().toLowerCase(),n=0;
  rows.forEach(function(r){var ok=!v||r.textContent.toLowerCase().indexOf(v)>-1;r.classList.toggle('hid',!ok);if(ok)n++});
  [].forEach.call(document.querySelectorAll('#ytab .tp'),function(a){var any=!v||a.querySelector('tbody tr:not(.hid)')||!a.querySelector('tbody tr');a.classList.toggle('hid',!any)});
  yc.textContent=v?n+' qator':''})}
/* mazmun ro'yxatida joriy bo'lim */
var tl=[].slice.call(document.querySelectorAll('.toc a'));
if(tl.length&&'IntersectionObserver' in window){var m={};tl.forEach(function(a){m[a.getAttribute('href').slice(1)]=a});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){tl.forEach(function(a){a.classList.remove('on')});var a=m[e.target.id];if(a)a.classList.add('on')}})},{rootMargin:'-80px 0px -70% 0px'});
 [].forEach.call(document.querySelectorAll('.tp'),function(t){io.observe(t)})}
if(window.matchMedia&&matchMedia('(max-width:860px)').matches){[].forEach.call(document.querySelectorAll('.toc details'),function(d){d.removeAttribute('open')})}
})();
