/* O'yinlar bo'limi: ma'lumot data/steam/latest.json (Steam), sozlama data/oyinlar.json (Discord, skrinshot, video).
   Rasmlar Steam serveridan (header.jpg) ko'rsatiladi, yuklab olinmaydi. */
(function(){
  'use strict';
  var MON=['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'];
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function slug(n){return n.toLowerCase().replace(/[™®©]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'oyin'}
  function hue(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;return h}
  function hrs(m){if(!m)return "o'ynalmagan";if(m<60)return m+' daqiqa';var h=m/60;return (h<100?h.toFixed(1).replace('.',','):Math.round(h))+' soat'}
  function when(d){if(!d)return '';var t=new Date(d+'T00:00:00'),n=new Date(),k=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-t)/864e5);
    if(k<=0)return 'bugun';if(k===1)return 'kecha';if(k<31)return k+' kun oldin';return t.getDate()+' '+MON[t.getMonth()]+' '+t.getFullYear()}
  function stamp(s){if(!s||s.length<12)return '';return +s.slice(6,8)+' '+MON[+s.slice(4,6)-1]+' '+s.slice(0,4)+', '+s.slice(8,10)+':'+s.slice(10,12)}
  function glyph(n){var m=n.match(/[A-Za-z0-9]/);return (m?m[0]:'?').toUpperCase()}
  var SB='https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/',HD={};
  function hurl(g){if(!g.id)return '';var p=HD[g.id]||g.id;return SB+p+(/\.jpg$/.test(p)?'':'/header.jpg')}
  function img(g,cls){return g.id?'<img class="'+cls+'" loading="lazy" decoding="async" alt="" src="'+hurl(g)+'">':''}
  var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 16.7 6.5 19.8l1.2-6.2L3.1 9.3l6.2-.8z"/></svg>';
  var STEAMI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg>';
  var PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3l7 7-2 1-3.5 3.5.5 4.5-1.5 1.5-4-4-5 5-1-1 5-5-4-4L8 10.5 12 11l1-4z"/></svg>';
  /* rasm yuklanmasa: rangli harf belgisi qoladi */
  document.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&/og-img/.test(t.className))t.remove()},true);

  function load(){
    return Promise.all([
      fetch('/data/steam/latest.json').then(function(r){return r.json()}),
      fetch('/data/oyinlar.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}),
      fetch('/data/steam/screens.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}),
      fetch('/data/steam/headers.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}),
      fetch('/data/steam/mine.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}),
      fetch('/data/steam/mine_t.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}),
      fetch('/data/steam/store.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}})
    ]).then(function(a){HD=a[3]||{};var mine=a[4]||{},mt=a[5]||{};
      var d=a[0],cfg=a[1]||{},scr=a[2]||{},used={},games=d.games.map(function(r){
        var s=slug(r[0]);while(used[s])s+='-2';used[s]=1;
        return {name:r[0],min:r[1],last:r[2],ach:r[3],id:r[4],slug:s,cols:[],fav:false,shots:scr[r[4]]||[],mine:mine[r[4]]||[],mt:mt[r[4]]||{}};
      });
      var by={};games.forEach(function(g){by[g.name]=g});
      var cols=[];
      Object.keys(d.collections).forEach(function(k){
        var c={name:k,slug:slug(k),games:[]};
        d.collections[k].games.forEach(function(n){var g=by[n];if(!g){g=by[n]={name:n,min:0,last:null,ach:null,id:null,slug:slug(n),cols:[],fav:false};games.push(g)}g.cols.push(c);c.games.push(g)});
        if(k==='Favorites')c.games.forEach(function(g){g.fav=true});
        cols.push(c)});
      return {date:d.date,games:games,cols:cols,cfg:cfg,store:a[6]||{},total:d.profile.games_in_library,
        minutes:games.reduce(function(s,g){return s+g.min},0)};
    });
  }
  function sortG(a,by){a=a.slice();
    if(by==='name')return a.sort(function(x,y){return x.name.localeCompare(y.name)});
    if(by==='last')return a.sort(function(x,y){return (y.last||'').localeCompare(x.last||'')||y.min-x.min});
    return a.sort(function(x,y){return y.min-x.min||x.name.localeCompare(y.name)})}
  /* Tartib: 100+ soat o'ynalgan sevimlilar pin bo'lib birinchi; qolganlari oxirgi o'ynalgan bo'yicha */
  function pinFirst(D){var pin=D.games.filter(function(g){return g.fav&&g.min>=6000}).sort(function(a,b){return b.min-a.min});pin.forEach(function(g){g.pin=true});
    var rest=D.games.filter(function(g){return !g.pin&&g.last}).sort(function(a,b){return b.last.localeCompare(a.last)||b.min-a.min});return pin.concat(rest)}
  function cname(c){return c.name==='Favorites'?'Sevimlilar':c.name}

  /* Kartochka: Steam rasmi + pastida nom va soat */
  function card(g,base,cls){
    return '<a class="og-p'+(cls?' '+cls:'')+'" href="'+base+'?o='+g.slug+'" style="--h:'+hue(g.name)+'"><i class="og-i">'+esc(glyph(g.name))+'</i>'+img(g,'og-img')+
      '<span class="og-cap"><b>'+esc(g.name)+(g.pin?'<em class="og-pin" title="Eng ko\'p o\'ynalgan">'+PIN+'</em>':'')+(g.fav?'<em class="og-f" title="Sevimli">'+STAR+'</em>':'')+'</b><small>'+esc(hrs(g.min))+(g.last?' · '+esc(when(g.last)):'')+'</small></span></a>';
  }

  /* Bosh sahifa: ixcham bitta qator */
  function home(D){
    var box=document.getElementById('oyinlar');if(!box)return;
    var fav=D.cols.filter(function(c){return c.name==='Favorites'})[0];
    box.querySelector('.og-st').innerHTML='<span><b>'+D.total+'</b> o\'yin</span><span><b>'+Math.round(D.minutes/60)+'</b> soat</span><span><b>'+(fav?fav.games.length:0)+'</b> sevimli</span>';
    var hide=(D.cfg||{}).home_hide||[];
    var L=pinFirst(D).filter(function(g){return hide.indexOf(g.name)<0}).slice(0,9);
    var rail=box.querySelector('.og-rail');
    rail.innerHTML=L.map(function(g){return card(g,'/oyinlar/',g.pin?'feat':'')}).join('')+
      '<a class="og-p og-all" href="/oyinlar/"><span><b>Barcha '+D.total+' o\'yin</b><small>to\'liq ro\'yxat va qidiruv</small></span><i aria-hidden="true">&rarr;</i></a>';
    box.hidden=false;
  }

  /* Ro'yxat va o'yin sahifasi */
  function page(D){
    var root=document.getElementById('oy-root');if(!root)return;
    var q=new URLSearchParams(location.search),o=q.get('o');
    if(o){var g=D.games.filter(function(x){return x.slug===o})[0];if(g)return detail(D,g,root)}
    list(D,root,q);
  }
  function list(D,root,q){
    document.title="O'yinlar – Hakimov B.M.";
    var opt='<option value="all">Barcha kategoriyalar ('+D.games.length+')</option>'+D.cols.map(function(c){return '<option value="'+c.slug+'">'+esc(cname(c))+' ('+c.games.length+')</option>'}).join('');
    root.innerHTML='<h1>O\'yinlar</h1><p class="sub">Steam kutubxonam: '+D.total+' ta o\'yin, jami '+Math.round(D.minutes/60)+' soat. Yangilangan: '+esc(D.date)+'.</p>'+
      '<div class="og-bar2"><input class="og-q" type="search" placeholder="O\'yin nomi..." aria-label="O\'yin qidirish">'+
      '<select class="og-s og-k" aria-label="Kategoriya">'+opt+'</select>'+
      '<select class="og-s og-o" aria-label="Saralash"><option value="min">Ko\'p o\'ynalgan</option><option value="last">Yaqinda o\'ynalgan</option><option value="name">Nom bo\'yicha</option></select>'+
      '<button type="button" class="og-t og-fv" aria-pressed="false">★ Sevimlilar</button></div><p class="og-cnt"></p><div class="og-lst"></div><p class="og-none" hidden>Hech narsa topilmadi.</p>';
    var inp=root.querySelector('.og-q'),sk=root.querySelector('.og-k'),so=root.querySelector('.og-o'),fv=root.querySelector('.og-fv'),grid=root.querySelector('.og-lst'),none0=root.querySelector('.og-none'),cnt=root.querySelector('.og-cnt');
    inp.value=q.get('q')||'';var k0=q.get('k')||'all';sk.value=D.cols.some(function(c){return c.slug===k0})?k0:'all';
    if(sk.value==='favorites'){fv.setAttribute('aria-pressed','true');fv.classList.add('on');sk.value='all'}
    function pick(){var k=sk.value,L=D.games;if(k!=='all')D.cols.forEach(function(c){if(c.slug===k)L=c.games});
      if(fv.getAttribute('aria-pressed')==='true')L=L.filter(function(g){return g.fav});return L}
    function draw(){var t=inp.value.trim().toLowerCase(),by=so.value,L=sortG(pick(),by).filter(function(g){return !t||g.name.toLowerCase().indexOf(t)>-1}),h='';
      if(sk.value==='all'&&fv.getAttribute('aria-pressed')!=='true'){
        var seen={},grp=D.cols.map(function(c){return {c:c,l:[]}}),none=[];
        L.forEach(function(g){var k=g.cols.length?g.cols[0]:null;if(k){grp.forEach(function(x){if(x.c===k)x.l.push(g)})}else none.push(g)});
        if(none.length){var ku=grp.filter(function(x){return x.c.name==='Kategoriyasiz'})[0];if(ku)ku.l=ku.l.concat(none);else grp.push({c:{name:'Kategoriyasiz'},l:none})}
        grp.forEach(function(x){if(x.l.length)h+='<section class="og-grp"><h2 class="og-gh">'+esc(x.c.name==='Favorites'?'Sevimlilar':x.c.name)+'<small>'+x.l.length+'</small></h2><div class="og-grid">'+x.l.map(function(g){return card(g,'./')}).join('')+'</div></section>'});
      }else h='<div class="og-grid">'+L.map(function(g){return card(g,'./')}).join('')+'</div>';
      grid.innerHTML=h;none0.hidden=!!L.length;cnt.textContent=L.length+" ta o'yin";
      var u=new URL(location.href);u.searchParams.delete('o');sk.value==='all'?u.searchParams.delete('k'):u.searchParams.set('k',sk.value);history.replaceState(null,'',u)}
    fv.onclick=function(){var on=fv.getAttribute('aria-pressed')!=='true';fv.setAttribute('aria-pressed',on);fv.classList.toggle('on',on);draw()};
    [inp,sk,so].forEach(function(e){e.addEventListener('input',draw)});draw();
  }
  function detail(D,g,root){
    document.title=g.name+" – O'yinlar – Hakimov B.M.";
    function ok(u){return /^https:\/\//.test(u||'')?u:''}
    var h=hue(g.name),cfg=D.cfg||{},ds=cfg.discord||{},med=(cfg.media||{})[g.slug]||{},dl=ok((ds.games||{})[g.slug]||ds.invite);
    med={screens:(med.screens||[]).map(ok).filter(Boolean),youtube:[].concat(med.youtube||[]).map(function(v){return typeof v==='string'?{id:v}:v||{}}).filter(function(v){return /^[\w-]{11}$/.test(v.id)})};
    var ach='';if(g.ach){var p=g.ach.split('/');ach='<span><b>'+esc(g.ach)+'</b> yutuq ('+Math.round(100*p[0]/p[1])+'%)</span>'}
    var cs=g.cols.map(function(c){return '<a class="og-chip" href="./?k='+c.slug+'">'+esc(cname(c))+'</a>'}).join('');
    var mine=g.mine.map(function(i,n){var w=stamp(g.mt[i]);return '<figure class="og-tl"><a href="/oyinlar/img/'+g.id+'/'+i+'.jpg"><img loading="lazy" src="/oyinlar/img/'+g.id+'/'+i+'.jpg" alt="'+esc(g.name)+' skrinshoti, '+(n+1)+'-kadr"></a><figcaption><b>'+(n+1)+'</b> / '+g.mine.length+(w?'<span>'+esc(w)+'</span>':'')+'</figcaption></figure>'}).join('');
    var shots=med.screens.map(function(u){return '<a href="'+esc(u)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+esc(u)+'" alt="'+esc(g.name)+' skrinshoti"></a>'}).join('')+
      g.shots.map(function(p){return '<a href="'+SB+esc(p)+'.1920x1080.jpg" target="_blank" rel="noopener"><img loading="lazy" src="'+SB+esc(p)+'.600x338.jpg" alt="'+esc(g.name)+' rasmi"></a>'}).join('');
    var MO=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentyabr','oktyabr','noyabr','dekabr'];
    var yt=med.youtube.map(function(o,i){var v=o.id,at=o.at?Date.parse(o.at):0;
      if(at&&Date.now()<at){var T=new Date(at+5*36e5),pd=function(n){return n<10?'0'+n:n};/* Toshkent vaqti UTC+5 */
        return '<div class="og-vid og-soon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><b>'+(med.youtube.length>1?(i+1)+'-qism ':'Video ')+'tez orada chiqadi</b><span>'+T.getUTCDate()+'-'+MO[T.getUTCMonth()]+', soat '+pd(T.getUTCHours())+':'+pd(T.getUTCMinutes())+' (Toshkent vaqti)</span></div>'}
      return '<div class="og-vid"><iframe src="https://www.youtube-nocookie.com/embed/'+esc(v)+'" title="'+esc(g.name)+' video'+(med.youtube.length>1?' '+(i+1)+'-qism':'')+'" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>'}).join('');
    var dis=dl?'<a class="og-dc" href="'+esc(dl)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.5a18 18 0 0 1 4.4 1.4 15.7 15.7 0 0 0-15.2 0A18 18 0 0 1 8.8 3.5L8.6 3a19.8 19.8 0 0 0-4.9 1.4C.6 9 0 13.5.3 18a19.9 19.9 0 0 0 6 3l1.3-2.1a13 13 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4a13 13 0 0 1-2 1L18 21a19.9 19.9 0 0 0 6-3c.4-5.2-.6-9.6-3.7-13.6zM8.5 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg><b>Discord</b><span>serverimizga qo\'shilish</span></a>':'';
    var pl=cfg.players||{},wl=[cfg.me].concat((cfg.with||{})[g.slug]||[]).filter(function(k,i,a){return pl[k]&&a.indexOf(k)===i});
    var solo=(cfg.solo||[]).indexOf(g.slug)>-1;
    var crew=wl.length&&!solo?'<section class="og-blk"><h2>Kim bilan o\'ynalgan</h2><div class="og-crew">'+wl.map(function(k,i){var p=pl[k],id=esc(p.id64);return '<div class="og-pl"><a class="og-pn" href="https://steamcommunity.com/profiles/'+id+'" target="_blank" rel="noopener">'+esc(p.nick)+(i?'':'<small>muallif</small>')+'</a><a class="og-fr" href="steam://friends/add/'+id+'" title="Steam ilovasida do\'stlikka taklif qiladi">'+STEAMI+'Do\'st qo\'shish</a></div>'}).join('')+'</div></section>':'';

    var st=(D.store||{})[g.id]||null,tags='',steam='',icon='';
    if(g.id){
      var rv=st&&st.r&&st.r[1]>=10?Math.round(100*st.r[0]/st.r[1]):null,
        PN={windows:'Windows',mac:'macOS',linux:'Linux'},
        MD={'Single-player':"Yakka o'yin",'Multi-player':"Ko'p o'yinchi",'Co-op':'Hamkorlikda','Online Co-op':'Onlayn hamkorlik','PvP':'PvP','Online PvP':'Onlayn PvP'},
        t=[];
      if(rv!==null)t.push('<span class="rv '+(rv>=70?'pos':rv>=40?'mix':'neg')+'"><b>'+rv+'%</b> ijobiy sharh</span>');
      if(st&&st.c)st.c.forEach(function(k){if(MD[k])t.push('<span>'+esc(MD[k])+'</span>')});
      if(st&&st.g)st.g.slice(0,2).forEach(function(k){if(k!=='Free To Play')t.push('<span>'+esc(k)+'</span>')});
      if(st&&st.pl)t.push('<span>'+esc(st.pl.map(function(k){return PN[k]||k}).join(', '))+'</span>');
      if(st&&st.gp==='full')t.push('<span>Gamepad</span>');
      tags=t.length?'<div class="og-tg">'+t.join('')+'</div>':'';
      steam='<a class="og-sto" href="https://store.steampowered.com/app/'+g.id+'/" target="_blank" rel="noopener">'+STEAMI+"<span>O'yinni Steam'da ochish</span></a>";
      if(st&&st.ic)icon='<img class="og-ic" alt="'+esc(g.name)+' ikonkasi" src="https://shared.fastly.steamstatic.com/community_assets/images/apps/'+g.id+'/'+esc(st.ic)+'.jpg">';
    }
    root.innerHTML='<nav class="bk"><a href="./">← Barcha o\'yinlar</a></nav>'+
      '<div class="og-hero" style="--h:'+h+'">'+(g.id?'<img class="og-bg og-img" alt="" src="'+hurl(g)+'">':'')+'<div class="og-hin">'+(icon||'<i class="og-i big">'+esc(glyph(g.name))+'</i>')+'<div class="og-ht"><h1>'+esc(g.name)+(g.fav?' <em class="og-f big" title="Sevimli">'+STAR+'</em>':'')+'</h1>'+
      '<div class="og-meta"><span><b>'+esc(hrs(g.min))+'</b> o\'ynalgan</span>'+(g.last?'<span>oxirgi marta: <b>'+esc(when(g.last))+'</b></span>':'')+ach+'</div><div class="og-chips">'+cs+'</div>'+tags+'</div>'+steam+'</div></div>'+
      (yt?'<section class="og-blk og-vids"><h2>Video'+(med.youtube.length>1?'lar':'')+'</h2>'+yt+'</section>':'')+
      crew+'<section class="og-blk"><h2>Discord guruhi</h2>'+dis+'</section>'+
      '<section class="og-blk"><h2>Skrinshotlar</h2>'+(shots||mine?(mine?'<h3 class="og-h3">Mening skrinshotlarim <small>'+g.mine.length+'</small></h3><div class="og-shots og-tls">'+mine+'</div>':'')+(shots?'<h3 class="og-h3">Do\'kon rasmlari</h3><div class="og-shots">'+shots+'</div>':'')+(g.shots.length?'<p class="og-nt">Rasmlar Steam do\'koni sahifasidan.</p>':''):'<p class="og-nt">Bu o\'yin uchun rasm va video hali qo\'shilmagan.</p>')+'</section>'+
      '<p class="og-nt">Statistika Steam profilidan olingan ('+esc(D.date)+').</p>';
  }

  /* Galereya: rasm yangi sahifada emas, shu yerning o'zida ochiladi */
  (function(){
    var box,img,cnt,items=[],cur=0,tx=null;
    function build(){if(box)return;box=document.createElement('div');box.className='og-lb';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
      box.innerHTML='<button type="button" class="og-lbx" aria-label="Yopish">&times;</button><button type="button" class="og-lbn prev" aria-label="Oldingi">&lsaquo;</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="og-lbn next" aria-label="Keyingi">&rsaquo;</button>';
      document.body.appendChild(box);img=box.querySelector('img');cnt=box.querySelector('figcaption');
      box.addEventListener('click',function(e){if(e.target===box||e.target.closest('.og-lbx'))close();else if(e.target.closest('.prev'))go(-1);else if(e.target.closest('.next'))go(1)});
      box.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
      box.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)go(d<0?1:-1)});
      document.addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)});}
    function show(){var a=items[cur];img.src=a.href;img.alt=(a.querySelector('img')||{}).alt||'';cnt.textContent=(cur+1)+' / '+items.length;
      box.querySelector('.prev').hidden=box.querySelector('.next').hidden=items.length<2;
      var n=items[(cur+1)%items.length];if(n)(new Image()).src=n.href}
    function go(d){cur=(cur+d+items.length)%items.length;show()}
    function open(i){build();cur=i;box.hidden=false;document.documentElement.classList.add('og-lock');show();box.querySelector('.og-lbx').focus()}
    function close(){box.hidden=true;img.removeAttribute('src');document.documentElement.classList.remove('og-lock')}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.og-shots a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();items=[].slice.call(document.querySelectorAll('.og-shots a'));open(items.indexOf(a))});
  })();

  window.OY={load:load};
  document.addEventListener('DOMContentLoaded',function(){
    if(!document.getElementById('oyinlar')&&!document.getElementById('oy-root'))return;
    load().then(function(D){home(D);page(D)}).catch(function(){var r=document.getElementById('oy-root');if(r)r.innerHTML='<p class="og-none">Ma\'lumotni yuklab bo\'lmadi. Keyinroq urinib ko\'ring.</p>'});
  });
})();
