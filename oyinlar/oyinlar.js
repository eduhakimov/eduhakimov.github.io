/* O'yinlar bo'limi: ma'lumot data/steam/latest.json (Steam), sozlama data/oyinlar.json (Discord, skrinshot, video). */
(function(){
  'use strict';
  var MON=['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'];
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function slug(n){return n.toLowerCase().replace(/[™®©]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'oyin'}
  function hue(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;return h}
  function hrs(m){if(!m)return "o'ynalmagan";if(m<60)return m+' daqiqa';var h=m/60;return (h<100?h.toFixed(1).replace('.',','):Math.round(h))+' soat'}
  function when(d){if(!d)return '';var t=new Date(d+'T00:00:00'),n=new Date(),k=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-t)/864e5);
    if(k<=0)return 'bugun';if(k===1)return 'kecha';if(k<31)return k+' kun oldin';return t.getDate()+' '+MON[t.getMonth()]+' '+t.getFullYear()}
  function glyph(n){var m=n.match(/[A-Za-z0-9]/);return (m?m[0]:'?').toUpperCase()}
  function load(){
    return Promise.all([
      fetch('/data/steam/latest.json').then(function(r){return r.json()}),
      fetch('/data/oyinlar.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}})
    ]).then(function(a){
      var d=a[0],cfg=a[1]||{},used={},games=d.games.map(function(r){
        var s=slug(r[0]);while(used[s])s+='-2';used[s]=1;
        return {name:r[0],min:r[1],last:r[2],ach:r[3],slug:s,cols:[],fav:false};
      });
      var by={};games.forEach(function(g){by[g.name]=g});
      var cols=[];
      Object.keys(d.collections).forEach(function(k){
        var c={name:k,slug:slug(k),games:[]};
        d.collections[k].games.forEach(function(n){var g=by[n];if(!g){g=by[n]={name:n,min:0,last:null,ach:null,slug:slug(n),cols:[],fav:false};games.push(g)}g.cols.push(c);c.games.push(g)});
        if(k==='Favorites')c.games.forEach(function(g){g.fav=true});
        cols.push(c)});
      return {date:d.date,games:games,cols:cols,cfg:cfg,total:d.profile.games_in_library,
        minutes:games.reduce(function(s,g){return s+g.min},0)};
    });
  }
  function sortG(a){return a.slice().sort(function(x,y){return y.min-x.min||x.name.localeCompare(y.name)})}
  function card(g,base){
    var h=hue(g.name);
    return '<a class="og-c" href="'+base+'?o='+g.slug+'" style="--h:'+h+'"><i class="og-i">'+esc(glyph(g.name))+'</i>'+
      '<b>'+esc(g.name)+(g.fav?'<em class="og-f" title="Sevimli" aria-label="Sevimli"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 16.7 6.5 19.8l1.2-6.2L3.1 9.3l6.2-.8z"/></svg></em>':'')+'</b>'+
      '<span>'+esc(hrs(g.min))+(g.last?' · '+esc(when(g.last)):'')+'</span></a>';
  }
  function chips(cols,all,cur,mk){
    var h='<button type="button" class="og-t'+(cur==='all'?' on':'')+'" data-k="all">Hammasi <small>'+all+'</small></button>';
    cols.forEach(function(c){h+='<button type="button" class="og-t'+(cur===c.slug?' on':'')+'" data-k="'+c.slug+'">'+esc(c.name==='Favorites'?'Sevimlilar':c.name)+' <small>'+c.games.length+'</small></button>'});
    return h}
  function pick(D,k){if(k==='all')return D.games;for(var i=0;i<D.cols.length;i++)if(D.cols[i].slug===k)return D.cols[i].games;return D.games}

  /* Bosh sahifa bo'limi */
  function home(D){
    var box=document.getElementById('oyinlar');if(!box)return;
    var fav=D.cols.filter(function(c){return c.name==='Favorites'})[0];
    box.querySelector('.og-st').innerHTML='<span><b>'+D.total+'</b> o\'yin</span><span><b>'+Math.round(D.minutes/60)+'</b> soat</span><span><b>'+(fav?fav.games.length:0)+'</b> sevimli</span>';
    var tabs=box.querySelector('.og-tabs'),grid=box.querySelector('.og-grid'),more=box.querySelector('.og-more'),cur=fav?fav.slug:'all';
    function draw(){tabs.innerHTML=chips(D.cols,D.games.length,cur);
      var L=sortG(pick(D,cur));grid.innerHTML=L.slice(0,12).map(function(g){return card(g,'/oyinlar/')}).join('');
      more.href='/oyinlar/'+(cur==='all'?'':'?k='+cur);more.textContent="Hammasini ko'rish ("+L.length+') →'}
    tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.k;draw()});
    draw();box.hidden=false;
  }

  /* Ro'yxat va o'yin sahifasi */
  function page(D){
    var root=document.getElementById('oy-root');if(!root)return;
    var q=new URLSearchParams(location.search),o=q.get('o');
    if(o){var g=D.games.filter(function(x){return x.slug===o})[0];if(g)return detail(D,g,root)}
    list(D,root,q.get('k')||'all',q.get('q')||'');
  }
  function list(D,root,cur,term){
    document.title="O'yinlar – Hakimov B.M.";
    root.innerHTML='<h1>O\'yinlar</h1><p class="sub">Steam kutubxonam: '+D.total+' ta o\'yin, jami '+Math.round(D.minutes/60)+' soat. Kategoriyani tanlang yoki o\'yin nomini qidiring. Yangilangan: '+esc(D.date)+'.</p>'+
      '<input class="og-q" type="search" placeholder="O\'yin nomi..." aria-label="O\'yin qidirish"><div class="og-tabs"></div><div class="og-grid og-all"></div><p class="og-none" hidden>Hech narsa topilmadi.</p>';
    var tabs=root.querySelector('.og-tabs'),grid=root.querySelector('.og-grid'),inp=root.querySelector('.og-q'),none=root.querySelector('.og-none');inp.value=term;
    function draw(){tabs.innerHTML=chips(D.cols,D.games.length,cur);
      var t=inp.value.trim().toLowerCase(),L=sortG(pick(D,cur)).filter(function(g){return !t||g.name.toLowerCase().indexOf(t)>-1});
      grid.innerHTML=L.map(function(g){return card(g,'./')}).join('');none.hidden=!!L.length;
      var u=new URL(location.href);u.searchParams.delete('o');cur==='all'?u.searchParams.delete('k'):u.searchParams.set('k',cur);history.replaceState(null,'',u)}
    tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.k;draw()});
    inp.addEventListener('input',draw);draw();
  }
  function detail(D,g,root){
    document.title=g.name+" – O'yinlar – Hakimov B.M.";
    function ok(u){return /^https:\/\//.test(u||'')?u:''}
    var h=hue(g.name),cfg=D.cfg||{},ds=cfg.discord||{},med=(cfg.media||{})[g.slug]||{},dl=ok((ds.games||{})[g.slug]||ds.invite);
    med={screens:(med.screens||[]).map(ok).filter(Boolean),youtube:/^[\w-]{11}$/.test(med.youtube||'')?med.youtube:''};
    var ach='';if(g.ach){var p=g.ach.split('/');ach='<span><b>'+esc(g.ach)+'</b> yutuq ('+Math.round(100*p[0]/p[1])+'%)</span>'}
    var cs=g.cols.map(function(c){return '<a class="og-chip" href="./?k='+c.slug+'">'+esc(c.name==='Favorites'?'Sevimlilar':c.name)+'</a>'}).join('');
    var shots=(med.screens||[]).map(function(u){return '<a href="'+esc(u)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+esc(u)+'" alt="'+esc(g.name)+' skrinshoti"></a>'}).join('');
    var yt=med.youtube?'<div class="og-vid"><iframe src="https://www.youtube-nocookie.com/embed/'+esc(med.youtube)+'" title="'+esc(g.name)+' video" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>':'';
    var dis=dl?'<a class="og-dc" href="'+esc(dl)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.5a18 18 0 0 1 4.4 1.4 15.7 15.7 0 0 0-15.2 0A18 18 0 0 1 8.8 3.5L8.6 3a19.8 19.8 0 0 0-4.9 1.4C.6 9 0 13.5.3 18a19.9 19.9 0 0 0 6 3l1.3-2.1a13 13 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4a13 13 0 0 1-2 1L18 21a19.9 19.9 0 0 0 6-3c.4-5.2-.6-9.6-3.7-13.6zM8.5 15.3c-1.2 0-2.1-1.1-2.1-2.400s.9-2.400 2.100-2.400 2.200 1.100 2.100 2.400c0 1.300-.9 2.400-2.100 2.400zm7 0c-1.200 0-2.100-1.100-2.100-2.400s.9-2.400 2.100-2.400 2.200 1.100 2.100 2.400c0 1.300-.9 2.400-2.100 2.400z"/></svg>Discord\'da '+esc(g.name)+' guruhiga qo\'shilish</a><p class="og-nt">Serverga kirgach, shu o\'yin roli beriladi.</p>':'<span class="og-dc off">Discord havolasi tez orada</span>';
    root.innerHTML='<nav class="bk"><a href="./">← Barcha o\'yinlar</a></nav>'+
      '<div class="og-hero" style="--h:'+h+'"><i class="og-i big">'+esc(glyph(g.name))+'</i><div><h1>'+esc(g.name)+(g.fav?' <em class="og-f big" title="Sevimli"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 16.7 6.5 19.8l1.2-6.2L3.1 9.3l6.2-.8z"/></svg></em>':'')+'</h1>'+
      '<div class="og-meta"><span><b>'+esc(hrs(g.min))+'</b> o\'ynalgan</span>'+(g.last?'<span>oxirgi marta: <b>'+esc(when(g.last))+'</b></span>':'')+ach+'</div><div class="og-chips">'+cs+'</div></div></div>'+
      '<section class="og-blk"><h2>Discord guruhi</h2>'+dis+'</section>'+
      '<section class="og-blk"><h2>Skrinshot va videolar</h2>'+(yt||shots?yt+'<div class="og-shots">'+shots+'</div>':'<p class="og-nt">Bu o\'yin uchun rasm va video hali qo\'shilmagan.</p>')+'</section>'+
      '<p class="og-nt">Statistika Steam profilidan olingan ('+esc(D.date)+').</p>';
  }

  window.OY={load:load};
  var mode=document.body&&document.body.dataset.oy;
  document.addEventListener('DOMContentLoaded',function(){
    if(!document.getElementById('oyinlar')&&!document.getElementById('oy-root'))return;
    load().then(function(D){home(D);page(D)}).catch(function(){var r=document.getElementById('oy-root');if(r)r.innerHTML='<p class="og-none">Ma\'lumotni yuklab bo\'lmadi. Keyinroq urinib ko\'ring.</p>'});
  });
})();
