/* O'yinlar bo'limi: ma'lumot data/steam/latest.json (Steam), sozlama data/oyinlar.json (Discord, skrinshot, video).
   Rasmlar Steam serveridan (header.jpg) ko'rsatiladi, yuklab olinmaydi. */
(function(){
  'use strict';
  /* ---- Tarjima: lug'at i18n.js ga qo'shiladi; uz — asl, boshqa tillar bo'lmasa o'zbekchasi chiqadi ---- */
  var DICT={
uz:{"oy.title":"O'yinlar – Hakimov B.M.","oy.desc":"Steam kutubxonam: o'yinlar, kategoriyalar, o'ynalgan soatlar va Discord guruhlari.","oy.h1":"O'yinlar","oy.sub":"Steam kutubxonam: {n} ta o'yin, jami {h} soat. Yangilangan: {d}.","oy.ph":"O'yin nomi...","oy.sq":"O'yin qidirish","oy.cat":"Kategoriya","oy.allcat":"Barcha kategoriyalar ({n})","oy.sort":"Saralash","oy.s.min":"Ko'p o'ynalgan","oy.s.last":"Yaqinda o'ynalgan","oy.s.name":"Nom bo'yicha","oy.fav":"★ Sevimlilar","oy.none":"Hech narsa topilmadi.","oy.cnt":"{n} ta o'yin","oy.err":"Ma'lumotni yuklab bo'lmadi. Keyinroq urinib ko'ring.","oy.ld":"Yuklanmoqda...",
"oy.never":"o'ynalmagan","oy.min":"{n} daqiqa","oy.hr":"{n} soat","oy.today":"bugun","oy.yest":"kecha","oy.ago":"{n} kun oldin","oy.date":"{d} {m} {y}","oy.dt":"{date}, {t}","oy.mon":"yan,fev,mar,apr,may,iyn,iyl,avg,sen,okt,noy,dek","oy.fmon":"yanvar,fevral,mart,aprel,may,iyun,iyul,avgust,sentyabr,oktyabr,noyabr,dekabr",
"oy.top":"Eng ko'p o'ynalgan","oy.favt":"Sevimli","oy.kick":"O'yinlar","oy.lib":"Steam kutubxonam","oy.more":"Hammasi &rarr;","oy.hg":"<b>{n}</b> o'yin","oy.hh":"<b>{n}</b> soat","oy.hf":"<b>{n}</b> sevimli","oy.all":"Barcha {n} o'yin","oy.all2":"to'liq ro'yxat va qidiruv",
"oy.back":"← Barcha o'yinlar","oy.played":"<b>{t}</b> o'ynalgan","oy.last":"oxirgi marta: <b>{w}</b>","oy.ach":"<b>{a}</b> yutuq ({p}%)","oy.v1":"Video","oy.vn":"Videolar","oy.part":"{n}-qism","oy.soon1":"Video tez orada chiqadi","oy.soonn":"{n}-qism tez orada chiqadi","oy.when":"{d}-{m}, soat {t} (Toshkent vaqti)","oy.vt":"{g} video",
"oy.crew":"Kim bilan o'ynalgan","oy.author":"muallif","oy.addfr":"Do'st qo'shish","oy.addfrt":"Steam ilovasida do'stlikka taklif qiladi","oy.dc":"Discord guruhi","oy.dcj":"serverimizga qo'shilish","oy.sh":"Skrinshotlar","oy.mine":"Mening skrinshotlarim","oy.store":"Do'kon rasmlari","oy.storent":"Rasmlar Steam do'koni sahifasidan.","oy.noimg":"Bu o'yin uchun rasm va video hali qo'shilmagan.","oy.statnt":"Statistika Steam profilidan olingan ({d}).",
"oy.icon":"{g} ikonkasi","oy.shot":"{g} skrinshoti","oy.shotn":"{g} skrinshoti, {n}-kadr","oy.pic":"{g} rasmi","oy.steam":"O'yinni Steam'da ochish","oy.rv":"<b>{n}%</b> ijobiy sharh","oy.gp":"Gamepad","oy.cl":"Yopish","oy.pv":"Oldingi","oy.nx":"Keyingi",
"oy.m.Single-player":"Yakka o'yin","oy.m.Multi-player":"Ko'p o'yinchi","oy.m.Co-op":"Hamkorlikda","oy.m.Online Co-op":"Onlayn hamkorlik","oy.m.PvP":"PvP","oy.m.Online PvP":"Onlayn PvP",
"oy.g.Action":"Aksiya","oy.g.Casual":"Yengil","oy.g.Indie":"Indie","oy.g.Adventure":"Sarguzasht","oy.g.Racing":"Poyga","oy.g.Sports":"Sport","oy.g.Simulation":"Simulyator","oy.g.Early Access":"Erta kirish","oy.g.Utilities":"Dasturlar","oy.g.Video Production":"Video ishlab chiqarish","oy.g.Strategy":"Strategiya","oy.g.RPG":"RPG","oy.g.Massively Multiplayer":"MMO","oy.g.Animation & Modeling":"Animatsiya va modellashtirish","oy.g.Design & Illustration":"Dizayn va illyustratsiya",
"oy.c.Favorites":"Sevimlilar"},
en:{"oy.title":"Games – B. Hakimov","oy.desc":"My Steam library: games, collections, hours played and Discord groups.","oy.h1":"Games","oy.sub":"My Steam library: {n} games, {h} hours in total. Updated: {d}.","oy.ph":"Game title...","oy.sq":"Search games","oy.cat":"Category","oy.allcat":"All categories ({n})","oy.sort":"Sort","oy.s.min":"Most played","oy.s.last":"Recently played","oy.s.name":"By name","oy.fav":"★ Favourites","oy.none":"Nothing found.","oy.cnt":"{n} games","oy.err":"Could not load the data. Please try again later.","oy.ld":"Loading...",
"oy.never":"not played","oy.min":"{n} min","oy.hr":"{n} h","oy.today":"today","oy.yest":"yesterday","oy.ago":"{n} days ago","oy.date":"{d} {m} {y}","oy.dt":"{date}, {t}","oy.mon":"Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec","oy.fmon":"January,February,March,April,May,June,July,August,September,October,November,December",
"oy.top":"Most played","oy.favt":"Favourite","oy.kick":"Games","oy.lib":"My Steam library","oy.more":"See all &rarr;","oy.hg":"<b>{n}</b> games","oy.hh":"<b>{n}</b> hours","oy.hf":"<b>{n}</b> favourites","oy.all":"All {n} games","oy.all2":"full list and search",
"oy.back":"← All games","oy.played":"<b>{t}</b> played","oy.last":"last played: <b>{w}</b>","oy.ach":"<b>{a}</b> achievements ({p}%)","oy.v1":"Video","oy.vn":"Videos","oy.part":"Part {n}","oy.soon1":"Video coming soon","oy.soonn":"Part {n} coming soon","oy.when":"{d} {m}, {t} (Tashkent time)","oy.vt":"{g} video",
"oy.crew":"Played with","oy.author":"author","oy.addfr":"Add friend","oy.addfrt":"Sends a friend request in the Steam app","oy.dc":"Discord group","oy.dcj":"join our server","oy.sh":"Screenshots","oy.mine":"My screenshots","oy.store":"Store images","oy.storent":"Images are from the Steam store page.","oy.noimg":"No images or videos have been added for this game yet.","oy.statnt":"Statistics are taken from the Steam profile ({d}).",
"oy.icon":"{g} icon","oy.shot":"{g} screenshot","oy.shotn":"{g} screenshot, frame {n}","oy.pic":"{g} image","oy.steam":"Open game on Steam","oy.rv":"<b>{n}%</b> positive reviews","oy.gp":"Gamepad","oy.cl":"Close","oy.pv":"Previous","oy.nx":"Next",
"oy.m.Single-player":"Single-player","oy.m.Multi-player":"Multiplayer","oy.m.Co-op":"Co-op","oy.m.Online Co-op":"Online co-op","oy.m.PvP":"PvP","oy.m.Online PvP":"Online PvP",
"oy.g.Action":"Action","oy.g.Casual":"Casual","oy.g.Indie":"Indie","oy.g.Adventure":"Adventure","oy.g.Racing":"Racing","oy.g.Sports":"Sports","oy.g.Simulation":"Simulation","oy.g.Early Access":"Early Access","oy.g.Utilities":"Utilities","oy.g.Video Production":"Video Production","oy.g.Strategy":"Strategy","oy.g.RPG":"RPG","oy.g.Massively Multiplayer":"MMO","oy.g.Animation & Modeling":"Animation & Modeling","oy.g.Design & Illustration":"Design & Illustration",
"oy.c.Favorites":"Favourites","oy.c.MMO va RPG":"MMO & RPG","oy.c.Karta o'yinlari":"Card games","oy.c.Anime va Gacha":"Anime & Gacha","oy.c.Shooter va PvP":"Shooters & PvP","oy.c.Kichik o'yinlar":"Small games","oy.c.Do'stlar bilan":"With friends","oy.c.Horror va Survival":"Horror & Survival","oy.c.Dasturlar va demolar":"Software & demos","oy.c.Simulyator va sport":"Simulators & sports","oy.c.Kategoriyasiz":"Uncategorized"},
ru:{"oy.title":"Игры – Б. Хакимов","oy.desc":"Моя библиотека Steam: игры, категории, наигранные часы и группы Discord.","oy.h1":"Игры","oy.sub":"Моя библиотека Steam: {n} игр, всего {h} ч. Обновлено: {d}.","oy.ph":"Название игры...","oy.sq":"Поиск игр","oy.cat":"Категория","oy.allcat":"Все категории ({n})","oy.sort":"Сортировка","oy.s.min":"Больше всего наиграно","oy.s.last":"Недавно играл","oy.s.name":"По названию","oy.fav":"★ Избранное","oy.none":"Ничего не найдено.","oy.cnt":"Игр: {n}","oy.err":"Не удалось загрузить данные. Повторите попытку позже.","oy.ld":"Загрузка...",
"oy.never":"не играл","oy.min":"{n} мин","oy.hr":"{n} ч","oy.today":"сегодня","oy.yest":"вчера","oy.ago":"{n} дн. назад","oy.date":"{d} {m} {y}","oy.dt":"{date}, {t}","oy.mon":"янв.,февр.,мар.,апр.,мая,июн.,июл.,авг.,сент.,окт.,нояб.,дек.","oy.fmon":"января,февраля,марта,апреля,мая,июня,июля,августа,сентября,октября,ноября,декабря",
"oy.top":"Больше всего наиграно","oy.favt":"Избранное","oy.kick":"Игры","oy.lib":"Моя библиотека Steam","oy.more":"Все &rarr;","oy.hg":"<b>{n}</b> игр","oy.hh":"<b>{n}</b> ч","oy.hf":"<b>{n}</b> в избранном","oy.all":"Все игры: {n}","oy.all2":"полный список и поиск",
"oy.back":"← Все игры","oy.played":"наиграно: <b>{t}</b>","oy.last":"последний раз: <b>{w}</b>","oy.ach":"достижения: <b>{a}</b> ({p}%)","oy.v1":"Видео","oy.vn":"Видео","oy.part":"Часть {n}","oy.soon1":"Видео скоро появится","oy.soonn":"Часть {n} скоро появится","oy.when":"{d} {m}, {t} (по ташкентскому времени)","oy.vt":"{g}: видео",
"oy.crew":"Играли вместе с","oy.author":"автор","oy.addfr":"Добавить в друзья","oy.addfrt":"Отправит запрос в друзья в приложении Steam","oy.dc":"Группа в Discord","oy.dcj":"присоединиться к серверу","oy.sh":"Скриншоты","oy.mine":"Мои скриншоты","oy.store":"Изображения из магазина","oy.storent":"Изображения со страницы магазина Steam.","oy.noimg":"Для этой игры изображения и видео пока не добавлены.","oy.statnt":"Статистика взята из профиля Steam ({d}).",
"oy.icon":"Иконка {g}","oy.shot":"Скриншот {g}","oy.shotn":"Скриншот {g}, кадр {n}","oy.pic":"Изображение {g}","oy.steam":"Открыть игру в Steam","oy.rv":"<b>{n}%</b> положительных отзывов","oy.gp":"Геймпад","oy.cl":"Закрыть","oy.pv":"Назад","oy.nx":"Вперёд",
"oy.m.Single-player":"Одиночная игра","oy.m.Multi-player":"Мультиплеер","oy.m.Co-op":"Кооператив","oy.m.Online Co-op":"Онлайн-кооператив","oy.m.PvP":"PvP","oy.m.Online PvP":"Онлайн PvP",
"oy.g.Action":"Экшен","oy.g.Casual":"Казуальная","oy.g.Indie":"Инди","oy.g.Adventure":"Приключения","oy.g.Racing":"Гонки","oy.g.Sports":"Спорт","oy.g.Simulation":"Симулятор","oy.g.Early Access":"Ранний доступ","oy.g.Utilities":"Утилиты","oy.g.Video Production":"Видеопроизводство","oy.g.Strategy":"Стратегия","oy.g.RPG":"RPG","oy.g.Massively Multiplayer":"MMO","oy.g.Animation & Modeling":"Анимация и моделирование","oy.g.Design & Illustration":"Дизайн и иллюстрация",
"oy.c.Favorites":"Избранное","oy.c.MMO va RPG":"MMO и RPG","oy.c.Karta o'yinlari":"Карточные игры","oy.c.Anime va Gacha":"Аниме и гача","oy.c.Shooter va PvP":"Шутеры и PvP","oy.c.Kichik o'yinlar":"Небольшие игры","oy.c.Do'stlar bilan":"С друзьями","oy.c.Horror va Survival":"Хоррор и выживание","oy.c.Dasturlar va demolar":"Программы и демо","oy.c.Simulyator va sport":"Симуляторы и спорт","oy.c.Kategoriyasiz":"Без категории"},
zh:{"oy.title":"游戏 – B. Hakimov","oy.desc":"我的 Steam 游戏库：游戏、分类、游玩时长和 Discord 群组。","oy.h1":"游戏","oy.sub":"我的 Steam 游戏库：{n} 款游戏，累计 {h} 小时。更新于：{d}。","oy.ph":"游戏名称...","oy.sq":"搜索游戏","oy.cat":"分类","oy.allcat":"全部分类（{n}）","oy.sort":"排序","oy.s.min":"游玩最多","oy.s.last":"最近游玩","oy.s.name":"按名称","oy.fav":"★ 收藏","oy.none":"没有找到内容。","oy.cnt":"{n} 款游戏","oy.err":"无法加载数据，请稍后再试。","oy.ld":"加载中...",
"oy.never":"未游玩","oy.min":"{n} 分钟","oy.hr":"{n} 小时","oy.today":"今天","oy.yest":"昨天","oy.ago":"{n} 天前","oy.date":"{y}年{M}月{d}日","oy.dt":"{date} {t}","oy.mon":"1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月","oy.fmon":"1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月",
"oy.top":"游玩最多","oy.favt":"收藏","oy.kick":"游戏","oy.lib":"我的 Steam 游戏库","oy.more":"查看全部 &rarr;","oy.hg":"<b>{n}</b> 款游戏","oy.hh":"<b>{n}</b> 小时","oy.hf":"<b>{n}</b> 款收藏","oy.all":"全部 {n} 款游戏","oy.all2":"完整列表和搜索",
"oy.back":"← 全部游戏","oy.played":"已游玩 <b>{t}</b>","oy.last":"上次游玩：<b>{w}</b>","oy.ach":"成就 <b>{a}</b>（{p}%）","oy.v1":"视频","oy.vn":"视频","oy.part":"第 {n} 部分","oy.soon1":"视频即将发布","oy.soonn":"第 {n} 部分即将发布","oy.when":"{M}月{d}日 {t}（塔什干时间）","oy.vt":"{g} 视频",
"oy.crew":"一起游玩的玩家","oy.author":"作者","oy.addfr":"加好友","oy.addfrt":"在 Steam 应用中发送好友请求","oy.dc":"Discord 群组","oy.dcj":"加入我们的服务器","oy.sh":"截图","oy.mine":"我的截图","oy.store":"商店图片","oy.storent":"图片来自 Steam 商店页面。","oy.noimg":"这款游戏暂未添加图片和视频。","oy.statnt":"统计数据来自 Steam 个人资料（{d}）。",
"oy.icon":"{g} 图标","oy.shot":"{g} 截图","oy.shotn":"{g} 截图，第 {n} 张","oy.pic":"{g} 图片","oy.steam":"在 Steam 中打开游戏","oy.rv":"<b>{n}%</b> 好评","oy.gp":"手柄","oy.cl":"关闭","oy.pv":"上一张","oy.nx":"下一张",
"oy.m.Single-player":"单人","oy.m.Multi-player":"多人","oy.m.Co-op":"合作","oy.m.Online Co-op":"在线合作","oy.m.PvP":"PvP","oy.m.Online PvP":"在线 PvP",
"oy.g.Action":"动作","oy.g.Casual":"休闲","oy.g.Indie":"独立","oy.g.Adventure":"冒险","oy.g.Racing":"竞速","oy.g.Sports":"体育","oy.g.Simulation":"模拟","oy.g.Early Access":"抢先体验","oy.g.Utilities":"实用工具","oy.g.Video Production":"视频制作","oy.g.Strategy":"策略","oy.g.RPG":"RPG","oy.g.Massively Multiplayer":"MMO","oy.g.Animation & Modeling":"动画与建模","oy.g.Design & Illustration":"设计与插画",
"oy.c.Favorites":"收藏","oy.c.MMO va RPG":"MMO 与 RPG","oy.c.Karta o'yinlari":"卡牌游戏","oy.c.Anime va Gacha":"动漫与抽卡","oy.c.Shooter va PvP":"射击与 PvP","oy.c.Kichik o'yinlar":"小型游戏","oy.c.Do'stlar bilan":"与好友同玩","oy.c.Horror va Survival":"恐怖与生存","oy.c.Dasturlar va demolar":"软件与试玩版","oy.c.Simulyator va sport":"模拟与体育","oy.c.Kategoriyasiz":"未分类"}
  };
  (window.I18N_D=window.I18N_D||[]).push(DICT);
  function T(k,v,d){
    if(window.I18N)return window.I18N.t(k,v,d);
    var s=DICT.uz[k];if(s==null)s=d!=null?d:k;
    return v?String(s).replace(/\{(\w+)\}/g,function(m,x){return v[x]!=null?v[x]:m}):s}
  function LG(){return window.I18N?window.I18N.lang():'uz'}
  function MON(){return T('oy.mon').split(',')}
  function FMON(){return T('oy.fmon').split(',')}
  function dfmt(y,m,d){return T('oy.date',{d:d,m:MON()[m],M:m+1,y:y})}
  var LS={};/* ro'yxat holati (qidiruv, saralash) — til almashganda saqlanadi */
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function slug(n){return n.toLowerCase().replace(/[™®©]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'oyin'}
  function hue(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;return h}
  function hrs(m){if(!m)return T('oy.never');if(m<60)return T('oy.min',{n:m});var h=m/60,dot=(LG()==='uz'||LG()==='ru')?',':'.';return T('oy.hr',{n:h<100?h.toFixed(1).replace('.',dot):Math.round(h)})}
  function when(d){if(!d)return '';var t=new Date(d+'T00:00:00'),n=new Date(),k=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-t)/864e5);
    if(k<=0)return T('oy.today');if(k===1)return T('oy.yest');if(k<31)return T('oy.ago',{n:k});return dfmt(t.getFullYear(),t.getMonth(),t.getDate())}
  function stamp(s){if(!s||s.length<12)return '';return T('oy.dt',{date:dfmt(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8)),t:s.slice(8,10)+':'+s.slice(10,12)})}
  function glyph(n){var m=n.match(/[A-Za-z0-9]/);return (m?m[0]:'?').toUpperCase()}
  var SB='https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/',HD={};
  function hurl(g){if(!g.id)return '';var p=HD[g.id]||g.id;return SB+p+(/\.jpg$/.test(p)?'':'/header.jpg')}
  function img(g,cls){return g.id?'<img class="'+cls+'" decoding="async" alt="" data-src="'+hurl(g)+'">':''}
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
  function cname(c){return T('oy.c.'+c.name,null,c.name)}

  /* Kartochka: Steam rasmi + pastida nom va soat */
  function card(g,base,cls){
    return '<a class="og-p'+(cls?' '+cls:'')+'" href="'+base+'?o='+g.slug+'" style="--h:'+hue(g.name)+'"><i class="og-i">'+esc(glyph(g.name))+'</i>'+img(g,'og-img')+
      '<span class="og-cap"><b>'+esc(g.name)+(g.pin?'<em class="og-pin" title="'+esc(T('oy.top'))+'">'+PIN+'</em>':'')+(g.fav?'<em class="og-f" title="'+esc(T('oy.favt'))+'">'+STAR+'</em>':'')+'</b><small>'+esc(hrs(g.min))+(g.last?' · '+esc(when(g.last)):'')+'</small></span></a>';
  }

  /* Bosh sahifa: ixcham bitta qator */
  function home(D){
    var box=document.getElementById('oyinlar');if(!box)return;
    var fav=D.cols.filter(function(c){return c.name==='Favorites'})[0];
    box.querySelector('.og-st').innerHTML='<span>'+T('oy.hg',{n:D.total})+'</span><span>'+T('oy.hh',{n:Math.round(D.minutes/60)})+'</span><span>'+T('oy.hf',{n:fav?fav.games.length:0})+'</span>';
    var hide=(D.cfg||{}).home_hide||[];
    var L=pinFirst(D).filter(function(g){return hide.indexOf(g.name)<0}).slice(0,9);
    var rail=box.querySelector('.og-rail');
    rail.innerHTML=L.map(function(g){return card(g,'/oyinlar/',g.pin?'feat':'')}).join('')+
      '<a class="og-p og-all" href="/oyinlar/"><span><b>'+esc(T('oy.all',{n:D.total}))+'</b><small>'+esc(T('oy.all2'))+'</small></span><i aria-hidden="true">&rarr;</i></a>';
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
    document.title=T('oy.title');
    var opt='<option value="all">'+esc(T('oy.allcat',{n:D.games.length}))+'</option>'+D.cols.map(function(c){return '<option value="'+c.slug+'">'+esc(cname(c))+' ('+c.games.length+')</option>'}).join('');
    root.innerHTML='<h1>'+esc(T('oy.h1'))+'</h1><p class="sub">'+esc(T('oy.sub',{n:D.total,h:Math.round(D.minutes/60),d:D.date}))+'</p>'+
      '<div class="og-bar2"><input class="og-q" type="search" placeholder="'+esc(T('oy.ph'))+'" aria-label="'+esc(T('oy.sq'))+'">'+
      '<select class="og-s og-k" aria-label="'+esc(T('oy.cat'))+'">'+opt+'</select>'+
      '<select class="og-s og-o" aria-label="'+esc(T('oy.sort'))+'"><option value="min">'+esc(T('oy.s.min'))+'</option><option value="last">'+esc(T('oy.s.last'))+'</option><option value="name">'+esc(T('oy.s.name'))+'</option></select>'+
      '<button type="button" class="og-t og-fv" aria-pressed="false">'+esc(T('oy.fav'))+'</button></div><p class="og-cnt"></p><div class="og-lst"></div><p class="og-none" hidden>'+esc(T('oy.none'))+'</p>';
    var inp=root.querySelector('.og-q'),sk=root.querySelector('.og-k'),so=root.querySelector('.og-o'),fv=root.querySelector('.og-fv'),grid=root.querySelector('.og-lst'),none0=root.querySelector('.og-none'),cnt=root.querySelector('.og-cnt');
    /* til almashganda qidiruv, saralash va sevimlilar tanlovi saqlanadi */
    inp.value=LS.q!=null?LS.q:(q.get('q')||'');var k0=LS.k||q.get('k')||'all';sk.value=D.cols.some(function(c){return c.slug===k0})?k0:'all';
    if(LS.s)so.value=LS.s;
    if(LS.f||sk.value==='favorites'){fv.setAttribute('aria-pressed','true');fv.classList.add('on');if(sk.value==='favorites')sk.value='all'}
    function pick(){var k=sk.value,L=D.games;if(k!=='all')D.cols.forEach(function(c){if(c.slug===k)L=c.games});
      if(fv.getAttribute('aria-pressed')==='true')L=L.filter(function(g){return g.fav});return L}
    function draw(){var t=inp.value.trim().toLowerCase(),by=so.value,L=sortG(pick(),by).filter(function(g){return !t||g.name.toLowerCase().indexOf(t)>-1}),h='';
      if(sk.value==='all'&&fv.getAttribute('aria-pressed')!=='true'){
        var seen={},grp=D.cols.map(function(c){return {c:c,l:[]}}),none=[];
        L.forEach(function(g){var k=g.cols.length?g.cols[0]:null;if(k){grp.forEach(function(x){if(x.c===k)x.l.push(g)})}else none.push(g)});
        if(none.length){var ku=grp.filter(function(x){return x.c.name==='Kategoriyasiz'})[0];if(ku)ku.l=ku.l.concat(none);else grp.push({c:{name:'Kategoriyasiz'},l:none})}
        grp.forEach(function(x){if(x.l.length)h+='<section class="og-grp"><h2 class="og-gh">'+esc(cname(x.c))+'<small>'+x.l.length+'</small></h2><div class="og-grid">'+x.l.map(function(g){return card(g,'./')}).join('')+'</div></section>'});
      }else h='<div class="og-grid">'+L.map(function(g){return card(g,'./')}).join('')+'</div>';
      grid.innerHTML=h;none0.hidden=!!L.length;cnt.textContent=T('oy.cnt',{n:L.length});
      LS={q:inp.value,k:sk.value,s:so.value,f:fv.getAttribute('aria-pressed')==='true'};
      var u=new URL(location.href);u.searchParams.delete('o');sk.value==='all'?u.searchParams.delete('k'):u.searchParams.set('k',sk.value);history.replaceState(null,'',u)}
    fv.onclick=function(){var on=fv.getAttribute('aria-pressed')!=='true';fv.setAttribute('aria-pressed',on);fv.classList.toggle('on',on);draw()};
    [inp,sk,so].forEach(function(e){e.addEventListener('input',draw)});draw();
  }
  function detail(D,g,root){
    document.title=g.name+' – '+T('oy.title');
    function ok(u){return /^https:\/\//.test(u||'')?u:''}
    var h=hue(g.name),cfg=D.cfg||{},ds=cfg.discord||{},med=(cfg.media||{})[g.slug]||{},dl=ok((ds.games||{})[g.slug]||ds.invite);
    med={screens:(med.screens||[]).map(ok).filter(Boolean),youtube:[].concat(med.youtube||[]).map(function(v){return typeof v==='string'?{id:v}:v||{}}).filter(function(v){return /^[\w-]{11}$/.test(v.id)})};
    var ach='';if(g.ach){var p=g.ach.split('/');ach='<span>'+T('oy.ach',{a:esc(g.ach),p:Math.round(100*p[0]/p[1])})+'</span>'}
    var cs=g.cols.map(function(c){return '<a class="og-chip" href="./?k='+c.slug+'">'+esc(cname(c))+'</a>'}).join('');
    var mine=g.mine.map(function(i,n){var w=stamp(g.mt[i]);return '<figure class="og-tl"><a href="/oyinlar/img/'+g.id+'/'+i+'.jpg"><img loading="lazy" src="/oyinlar/img/'+g.id+'/'+i+'.jpg" alt="'+esc(T('oy.shotn',{g:g.name,n:n+1}))+'"></a><figcaption><b>'+(n+1)+'</b> / '+g.mine.length+(w?'<span>'+esc(w)+'</span>':'')+'</figcaption></figure>'}).join('');
    var shots=med.screens.map(function(u){return '<a href="'+esc(u)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+esc(u)+'" alt="'+esc(T('oy.shot',{g:g.name}))+'"></a>'}).join('')+
      g.shots.map(function(p){return '<a href="'+SB+esc(p)+'.1920x1080.jpg" target="_blank" rel="noopener"><img loading="lazy" src="'+SB+esc(p)+'.600x338.jpg" alt="'+esc(T('oy.pic',{g:g.name}))+'"></a>'}).join('');
    var FM=FMON(),multi=med.youtube.length>1;
    var yt=med.youtube.map(function(o,i){var v=o.id,at=o.at?Date.parse(o.at):0;
      if(at&&Date.now()<at){var Z=new Date(at+5*36e5),pd=function(n){return n<10?'0'+n:n};/* Toshkent vaqti UTC+5 */
        return '<div class="og-vid og-soon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><b>'+esc(multi?T('oy.soonn',{n:i+1}):T('oy.soon1'))+'</b><span>'+esc(T('oy.when',{d:Z.getUTCDate(),m:FM[Z.getUTCMonth()],M:Z.getUTCMonth()+1,t:pd(Z.getUTCHours())+':'+pd(Z.getUTCMinutes())}))+'</span></div>'}
      return '<div class="og-vid"><iframe src="https://www.youtube-nocookie.com/embed/'+esc(v)+'" title="'+esc(T('oy.vt',{g:g.name})+(multi?' – '+T('oy.part',{n:i+1}):''))+'" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>'}).join('');
    var dis=dl?'<a class="og-dc" href="'+esc(dl)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.5a18 18 0 0 1 4.4 1.4 15.7 15.7 0 0 0-15.2 0A18 18 0 0 1 8.8 3.5L8.6 3a19.8 19.8 0 0 0-4.9 1.4C.6 9 0 13.5.3 18a19.9 19.9 0 0 0 6 3l1.3-2.1a13 13 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4a13 13 0 0 1-2 1L18 21a19.9 19.9 0 0 0 6-3c.4-5.2-.6-9.6-3.7-13.6zM8.5 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg><b>Discord</b><span>'+esc(T('oy.dcj'))+'</span></a>':'';
    var pl=cfg.players||{},wl=[cfg.me].concat((cfg.with||{})[g.slug]||[]).filter(function(k,i,a){return pl[k]&&a.indexOf(k)===i});
    var solo=(cfg.solo||[]).indexOf(g.slug)>-1;
    var crew=wl.length&&!solo?'<section class="og-blk"><h2>'+esc(T('oy.crew'))+'</h2><div class="og-crew">'+wl.map(function(k,i){var p=pl[k],id=esc(p.id64);return '<div class="og-pl"><a class="og-pn" href="https://steamcommunity.com/profiles/'+id+'" target="_blank" rel="noopener">'+esc(p.nick)+(i?'':'<small>'+esc(T('oy.author'))+'</small>')+'</a><a class="og-fr" href="steam://friends/add/'+id+'" title="'+esc(T('oy.addfrt'))+'">'+STEAMI+esc(T('oy.addfr'))+'</a></div>'}).join('')+'</div></section>':'';

    var st=(D.store||{})[g.id]||null,tags='',steam='',icon='';
    if(g.id){
      var rv=st&&st.r&&st.r[1]>=10?Math.round(100*st.r[0]/st.r[1]):null,
        PN={windows:'Windows',mac:'macOS',linux:'Linux'},
        MD={'Single-player':1,'Multi-player':1,'Co-op':1,'Online Co-op':1,'PvP':1,'Online PvP':1},
        t=[];
      if(rv!==null)t.push('<span class="rv '+(rv>=70?'pos':rv>=40?'mix':'neg')+'">'+T('oy.rv',{n:rv})+'</span>');
      if(st&&st.c)st.c.forEach(function(k){if(MD[k])t.push('<span>'+esc(T('oy.m.'+k,null,k))+'</span>')});
      if(st&&st.g)st.g.slice(0,2).forEach(function(k){if(k!=='Free To Play')t.push('<span>'+esc(T('oy.g.'+k,null,k))+'</span>')});
      if(st&&st.pl)t.push('<span>'+esc(st.pl.map(function(k){return PN[k]||k}).join(', '))+'</span>');
      if(st&&st.gp==='full')t.push('<span>'+esc(T('oy.gp'))+'</span>');
      tags=t.length?'<div class="og-tg">'+t.join('')+'</div>':'';
      steam='<a class="og-sto" href="https://store.steampowered.com/app/'+g.id+'/" target="_blank" rel="noopener">'+STEAMI+'<span>'+esc(T('oy.steam'))+'</span></a>';
      if(st&&st.ic)icon='<img class="og-ic" alt="'+esc(T('oy.icon',{g:g.name}))+'" src="https://shared.fastly.steamstatic.com/community_assets/images/apps/'+g.id+'/'+esc(st.ic)+'.jpg">';
    }
    root.innerHTML='<nav class="bk"><a href="./">'+esc(T('oy.back'))+'</a></nav>'+
      '<div class="og-hero" style="--h:'+h+'">'+(g.id?'<img class="og-bg og-img" alt="" src="'+hurl(g)+'">':'')+'<div class="og-hin">'+(icon||'<i class="og-i big">'+esc(glyph(g.name))+'</i>')+'<div class="og-ht"><h1>'+esc(g.name)+(g.fav?' <em class="og-f big" title="'+esc(T('oy.favt'))+'">'+STAR+'</em>':'')+'</h1>'+
      '<div class="og-meta"><span>'+T('oy.played',{t:esc(hrs(g.min))})+'</span>'+(g.last?'<span>'+T('oy.last',{w:esc(when(g.last))})+'</span>':'')+ach+'</div><div class="og-chips">'+cs+'</div>'+tags+'</div>'+steam+'</div></div>'+
      (yt?'<section class="og-blk og-vids"><h2>'+esc(T(multi?'oy.vn':'oy.v1'))+'</h2>'+yt+'</section>':'')+
      crew+'<section class="og-blk"><h2>'+esc(T('oy.dc'))+'</h2>'+dis+'</section>'+
      '<section class="og-blk"><h2>'+esc(T('oy.sh'))+'</h2>'+(shots||mine?(mine?'<h3 class="og-h3">'+esc(T('oy.mine'))+' <small>'+g.mine.length+'</small></h3><div class="og-shots og-tls">'+mine+'</div>':'')+(shots?'<h3 class="og-h3">'+esc(T('oy.store'))+'</h3><div class="og-shots">'+shots+'</div>':'')+(g.shots.length?'<p class="og-nt">'+esc(T('oy.storent'))+'</p>':''):'<p class="og-nt">'+esc(T('oy.noimg'))+'</p>')+'</section>'+
      '<p class="og-nt">'+esc(T('oy.statnt',{d:D.date}))+'</p>';
  }

  /* Galereya: rasm yangi sahifada emas, shu yerning o'zida ochiladi */
  (function(){
    var box,img,cnt,items=[],cur=0,tx=null;
    function build(){if(box)return;box=document.createElement('div');box.className='og-lb';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
      box.innerHTML='<button type="button" class="og-lbx">&times;</button><button type="button" class="og-lbn prev">&lsaquo;</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="og-lbn next">&rsaquo;</button>';
      document.body.appendChild(box);img=box.querySelector('img');cnt=box.querySelector('figcaption');
      box.addEventListener('click',function(e){if(e.target===box||e.target.closest('.og-lbx'))close();else if(e.target.closest('.prev'))go(-1);else if(e.target.closest('.next'))go(1)});
      box.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
      box.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)go(d<0?1:-1)});
      document.addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)});}
    function show(){box.querySelector('.og-lbx').setAttribute('aria-label',T('oy.cl'));box.querySelector('.prev').setAttribute('aria-label',T('oy.pv'));box.querySelector('.next').setAttribute('aria-label',T('oy.nx'));var a=items[cur];img.src=a.href;img.alt=(a.querySelector('img')||{}).alt||'';cnt.textContent=(cur+1)+' / '+items.length;
      box.querySelector('.prev').hidden=box.querySelector('.next').hidden=items.length<2;
      var n=items[(cur+1)%items.length];if(n)(new Image()).src=n.href}
    function go(d){cur=(cur+d+items.length)%items.length;show()}
    function open(i){build();cur=i;box.hidden=false;document.documentElement.classList.add('og-lock');show();box.querySelector('.og-lbx').focus()}
    function close(){box.hidden=true;img.removeAttribute('src');document.documentElement.classList.remove('og-lock')}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.og-shots a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();items=[].slice.call(document.querySelectorAll('.og-shots a'));open(items.indexOf(a))});
  })();

  /* Steam rasmlari katta: brauzerning o'z loading=lazy si telefonda o'nlab rasmni oldindan yuklaydi, shuning uchun faqat ekranga yaqini olinadi */
  var KUZ=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){KUZ.unobserve(e.target);yukla(e.target)}})},{rootMargin:'250px 200px'}):null;
  function yukla(i){i.src=i.getAttribute('data-src');i.removeAttribute('data-src')}
  function kuzat(){document.querySelectorAll('img[data-src]').forEach(function(i){if(KUZ)KUZ.observe(i);else yukla(i)})}
  document.addEventListener('DOMContentLoaded',function(){var r=document.getElementById('oy-root')||document.getElementById('oyinlar');if(!r)return;kuzat();new MutationObserver(kuzat).observe(r,{childList:true,subtree:true})});

  window.OY={load:load};
  document.addEventListener('DOMContentLoaded',function(){
    if(!document.getElementById('oyinlar')&&!document.getElementById('oy-root'))return;
    function draw(D){home(D);page(D);if(window.I18N)window.I18N.apply()}
    load().then(function(D){draw(D);
      /* til almashganda dinamik qismlar qayta chiziladi */
      if(window.I18N)window.I18N.on(function(){draw(D)});
    }).catch(function(){var r=document.getElementById('oy-root');if(r)r.innerHTML='<p class="og-none">'+esc(T('oy.err'))+'</p>'});
  });
})();
