/* O'rganish qatlami: lug'at va talaffuz, maslahat, dalil gap, ko'nikma tahlili, kartochkalar.
   (c) 2026 Hakimov Bahtiyorjon */
const LK='lvxr-lugat';let lugatim=ol(LK)||[],ishlatildi=0;
const el=(t,c,m)=>{const x=document.createElement(t);if(c)x.className=c;if(m!==undefined)x.textContent=m;return x};
function ayt(m,sekin){if(!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(m);u.lang=S.aksent;u.rate=sekin?S.tezlik*.85:S.tezlik;speechSynthesis.speak(u)}
/* matndagi qiyin so'zlar bosiladigan bo'ladi */
const re=new RegExp('\\b('+Object.keys(D.l).join('|')+')\\b','gi');
$$('.ab p[lang=en]').forEach(p=>{[...p.childNodes].filter(n=>n.nodeType===3).forEach(n=>{const q=n.textContent.split(re);if(q.length<2)return;n.replaceWith(...q.map((s,i)=>{if(i%2===0)return document.createTextNode(s);const x=el('span','lz',s);x.tabIndex=0;x.setAttribute('role','button');return x}))})});
const varaq=$('#varaq');
function soz(w){const k=w.toLowerCase();$('#v-en').textContent=k;$('#v-uz').textContent=D.l[k];const b=$('#v-saqla'),bor=lugatim.includes(k);b.textContent=bor?'Lug\'atimda':'Lug\'atimga';b.onclick=()=>{if(!lugatim.includes(k)){lugatim.push(k);yoz(LK,lugatim)}soz(k);sanoq()};$('#v-ayt').onclick=()=>ayt(k,.8);varaq.hidden=false;ayt(k,.8)}
$('#v-yop').onclick=()=>varaq.hidden=true;
$('#matn').addEventListener('click',e=>{if(e.target.classList.contains('lz'))soz(e.target.textContent);if(e.target.classList.contains('eshit'))ayt(e.target.parentNode.querySelector('p[lang=en]').textContent.slice(2))});
$('#matn').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('lz'))soz(e.target.textContent)});
$$('.ab').forEach(a=>{const b=el('button','eshit','Tinglash');b.type='button';a.append(b)});
/* maslahat: javobni aytmaydi, qidirish usulini o'rgatadi */
N.forEach(n=>{const q=$('#s'+n),b=el('button','mas','Maslahat');b.type='button';b.onclick=()=>{b.replaceWith(el('div','izoh',''+D.m[n]));ishlatildi++};q.append(b)});
/* dalil gapni matnda chizib ko'rsatish */
function dalil(n){$$('u.dalil').forEach(u=>u.replaceWith(...u.childNodes));const p=$('#ab-'+D.p[n]+' p[lang=en]'),bosh=p.textContent.indexOf(D.d[n]);if(bosh<0)return;const oxir=bosh+D.d[n].length,w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),t=[];let i=0,x;while((x=w.nextNode())){const a=i,z=i+x.length;if(z>bosh&&a<oxir)t.push([x,Math.max(bosh-a,0),Math.min(oxir,z)-a]);i=z}
t.forEach(([x,a,z])=>{const r=document.createRange();r.setStart(x,a);r.setEnd(x,z);const u=el('u','dalil');r.surroundContents(u)});setTimeout(()=>$('u.dalil').scrollIntoView({block:'center'}),50)}
/* kartochkalar: saqlangan so'zlarni faol eslash */
function sanoq(){$('#k-son').textContent=lugatim.length}
function kartochka(){if(!lugatim.length){alert('Avval matndagi ostiga chizilgan so\'zni bosib, lug\'atingizga qo\'shing.');return}const navbat=[...lugatim].sort(()=>Math.random()-.5),d=$('#kart');const keyin=()=>{const k=navbat[0];if(!k){d.close();return}$('#kt-en').textContent=k;$('#kt-uz').textContent='•••';$('#kt-qol').textContent=navbat.length+' ta qoldi';$('#kt-och').onclick=()=>{$('#kt-uz').textContent=D.l[k]||'';ayt(k,.8)};$('#kt-ha').onclick=()=>{navbat.shift();keyin()};$('#kt-yoq').onclick=()=>{navbat.push(navbat.shift());keyin()}};keyin();d.showModal()}
$('#kbtn').onclick=kartochka;$('#kt-yop').onclick=()=>$('#kart').close();sanoq();
/* natijadan keyin: dalil tugmalari va ko'nikma tahlili */
const asl=tekshir;
tekshir=function(){if(tugadi)return;const xato=N.filter(n=>javob(n).toLowerCase()!==D.k[n].toLowerCase());asl();if(S.avto)$$('.ab').forEach(a=>a.classList.add('tarj'));$$('.mas').forEach(b=>b.remove());
N.forEach(n=>{const b=$('#s'+n+' .izoh button');if(b){const eski=b.onclick;b.onclick=()=>{eski();dalil(n)}}});
const bolim=[['Rost / yolg\'on / aytilmagan',N.slice(0,6),'Har gapda cheklovchi so\'zni (only, first, always) toping; matnda yo\'q bo\'lsa NOT GIVEN.'],['Bo\'sh joy to\'ldirish',N.slice(6),'Avval so\'z turkumini taxmin qiling, keyin sinonim bo\'yicha abzasni toping.']];
const t=$('#tahlil');t.textContent='';bolim.forEach(([nom,r,m])=>{const ok=r.filter(n=>!xato.includes(n)).length,d=el('div','konikma');d.append(el('b','',nom+' — '+ok+'/'+r.length));const c=el('div','shkala');c.style.setProperty('--f',ok/r.length*100+'%');d.append(c);if(ok<r.length)d.append(el('small','',m));t.append(d)});
if(ishlatildi)t.append(el('small','','Ishlatilgan maslahatlar: '+ishlatildi));
const b=$('#faqat');b.hidden=!xato.length;b.onclick=()=>{const j={};N.filter(n=>!xato.includes(n)).forEach(n=>j[n]=D.k[n]);yoz(KEY,{j,qoldi:1200,rejim:'mashq'});location.reload()}};

/* sozlamalar: Lingvix mavzu va shriftlari */
var S;
const ASL={tema:'ocean',font:'baloo',fs:16,lh:1.7,en:1.1,daq:20,aksent:'en-GB',tezlik:.9,lz:true,mas:true,avto:false,tinch:false};
S=Object.assign({},ASL,ol('lvxr-sozlama'));
const TEMA=[['ocean','#4EA8FF'],['night','#8B7CFF'],['forest','#3FCB82'],['rose','#FF6FA8'],['amber','#FFB547'],['graphite','#7CC4FF'],['midnight','#00E5BE'],['sky','#2F6FED'],['lavender','#7C5CFF'],['paper','#B5702F']];
function qolla(){const h=document.documentElement;h.dataset.theme=S.tema;h.dataset.font=S.font;h.style.setProperty('--fs',S.fs+'px');h.style.setProperty('--lh',S.lh);h.style.setProperty('--en',S.en+'fr');
 document.body.classList.toggle('lzsiz',!S.lz);document.body.classList.toggle('massiz',!S.mas);document.body.classList.toggle('tinch',S.tinch);
 $('[data-r=imtihon]').textContent='Imtihon: '+S.daq+' daqiqa';yoz('lvxr-sozlama',S)}
function guruh(id,kalit,royxat,rang){const g=$(id);g.textContent='';royxat.forEach(([v,nom])=>{const b=el('button',(rang?'rang':'')+(S[kalit]===v?' on':''),rang?'':nom);b.type='button';if(rang){b.style.background=nom;b.setAttribute('aria-label',v);b.title=v}b.onclick=()=>{S[kalit]=v;qolla();chiz()};g.append(b)})}
function chiz(){guruh('#s-tema','tema',TEMA,true);guruh('#s-font','font',[['baloo','Baloo'],['nunito','Nunito'],['poppins','Poppins'],['system','Tizim']]);guruh('#s-daq','daq',[[15,'15 daq'],[20,'20 daq'],[30,'30 daq']]);guruh('#s-aksent','aksent',[['en-GB','Britan'],['en-US','Amerika']]);
 ['fs','lh','en','tezlik'].forEach(k=>$('#s-'+k).value=S[k]);['lz','mas','avto','tinch'].forEach(k=>$('#s-'+k).checked=S[k])}
['fs','lh','en','tezlik'].forEach(k=>$('#s-'+k).oninput=e=>{S[k]=+e.target.value;qolla()});['lz','mas','avto','tinch'].forEach(k=>$('#s-'+k).onchange=e=>{S[k]=e.target.checked;qolla()});
$('#sbtn').onclick=()=>{chiz();$('#sozlama').showModal()};$('#s-yop').onclick=()=>$('#sozlama').close();$('#s-tikla').onclick=()=>{S=Object.assign({},ASL);qolla();chiz()};
qolla();
