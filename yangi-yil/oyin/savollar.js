/* O'yinlar mazmuni. (c) Hakimov B.M. Dalillar umumma'lum va tekshirilgan; yangi savol qo'shsangiz, manbasini ko'ring. */
window.SAVOL = {
  /* Aldoqchi: g'alati, lekin rost dalil. [savol, javob, ...zaxira yolg'onlar] */
  aldoqchi: [
    ['Ispaniyada yangi yil kirayotganda, soat 12 marta bong urguncha nima qilishga ulgurish kerak?', '12 dona uzum yeyish', '12 ta stulga o\'tirib turish', '12 marta sakrash'],
    ['Daniyada yangi yil oqshomida do\'stlarning eshigiga nima otishadi?', 'Eski idish-tovoq', 'Qor to\'pi', 'Tuxum'],
    ['Yaponiyada yangi yil kechasi ibodatxonalarda qo\'ng\'iroq necha marta chalinadi?', '108 marta', '2027 marta', '31 marta'],
    ['Yaponiyada ko\'pchilik Rojdestvo kechasi nima yeyishni odat qilgan?', 'KFC tovug\'i', 'Muzqaymoqli guruch', 'Qovurilgan qovun'],
    ['Shotlandiyaning milliy jonivori qaysi?', 'Bir shoxli ot (unikorn)', 'Uchar qo\'y', 'Ko\'l ajdari'],
    ['Birinchi veb-kamera nimani kuzatish uchun o\'rnatilgan?', 'Qahva qaynatgichni', 'Laboratoriya mushugini', 'Avtoturargohni'],
    ['Kompyuterdagi birinchi mashhur "bag" 1947-yilda aslida nima edi?', 'Releda qolib ketgan kuya', 'To\'kilgan choy', 'Teskari ulangan sim'],
    ['Python dasturlash tili nimadan nom olgan?', 'Komediya shousidan', 'Muallifning ilonidan', 'Hind afsonasidan'],
    ['Avstraliyada 1932-yilda armiya kimlarga qarshi "urush" qilgan?', 'Emu tuyaqushlariga', 'Kengurularga', 'Quyonlarga'],
    ['Sakkizoyoqning nechta yuragi bor?', '3 ta', '8 ta', '1 ta'],
    ['Vombat degan jonivorning axlati qanday shaklda bo\'ladi?', 'Kub', 'Yulduzcha', 'Spiral'],
    ['Koinotda kosmonavtlar nimaning hididan "kuygan go\'sht" deb gapirishadi?', 'Ochiq fazodan qaytgan skafandrning', 'Oy tuprog\'ining', 'Raketa tualetining'],
    ['Yangi yilni dunyoda birinchi bo\'lib kutib oladigan davlatlardan biri qaysi?', 'Kiribati', 'Islandiya', 'Portugaliya'],
    ['Eyfel minorasi yozda nima bo\'ladi?', 'Bir necha santimetrga balandlashadi', 'Rangi ochroq bo\'lib qoladi', 'Har yili bir gradusga buriladi'],
    ['Google\'ning birinchi nomi qanday bo\'lgan?', 'BackRub', 'FindMe', 'WebEye'],
    ['Banan aslida botanika bo\'yicha nima hisoblanadi?', 'Rezavor meva', 'Sabzavot', 'Yong\'oq'],
    ['Veneraning bir kuni nimadan uzunroq?', 'O\'zining bir yilidan', 'Yerning ming yilidan', 'Quyoshning yoshidan'],
    ['Italiyada yangi yil kechasi omad uchun qaysi rangdagi ichki kiyim kiyishadi?', 'Qizil', 'Yashil', 'Katak-katak']
  ],
  /* Topishmoq: uchta ishora, har ishorada ball kamayadi. [javob, 1-ishora, 2-ishora, 3-ishora, ...boshqa variantlar] */
  ishora: [
    ['Archa', 'Butun umr yalangoyoq turadi, lekin yilda bir marta marjon taqadi.', 'Uni uyga olib kirishadi-yu, stulga o\'tqazishmaydi.', 'Tagiga sovg\'a qo\'yishadi, igna bargli.', 'Qorodam', 'Qorbobo', 'Kelinchak'],
    ['Qorodam', 'Bolalar uni quchoqlab quradi, quyosh uni ko\'rsa yig\'latadi.', 'Burni oshxonadan olinadi.', 'Uchta qor sharidan iborat, qo\'li shoxdan.', 'Archa', 'Muzqaymoq', 'Pingvin'],
    ['"Uyda yolg\'iz" filmi', 'Bosh qahramon butun film davomida ota-onasining xatosidan foyda ko\'radi.', 'Ikki katta odam bitta bolaga kuchi yetmaydi.', 'Kevin, bo\'yoq bankasi va zinapoya.', '"Garri Potter"', '"Muz davri"', '"Shum bola"'],
    ['Mandarin', 'Uni yeganingni hidi hammaga aytib beradi.', 'Ichi tayyor bo\'lingan holda keladi.', 'To\'q sariq, yangi yil dasturxonining egizagi.', 'Olma', 'Anor', 'Xurmo'],
    ['Olivye salati', 'Fransuz ismli, lekin Fransiyada uni kam bilishadi.', 'Ikki kundan keyin ham muzlatkichda turadi.', 'Kartoshka, no\'xat, tuxum va mayonez.', 'Achchiq-chuchuk', 'Vinegret', 'Sezar'],
    ['Bengal olovi', 'Yonganda qo\'lda ushlab turishadi, qo\'rqmaydi.', 'Umri bir daqiqaga yetmaydi, lekin hamma suratga oladi.', 'Simga o\'xshaydi, uchqun sochadi.', 'Sham', 'Gugurt', 'Chaqmoq'],
    ['Palov', 'Payshanba kuni unga hamma vaqt topadi.', 'Oshpaz qozonni ochganda hamma jim bo\'ladi.', 'Guruch, sabzi, go\'sht, zira.', 'Lag\'mon', 'Sho\'rva', 'Norin'],
    ['Wi-Fi paroli', 'Mehmon uyga kirib salomdan keyin birinchi bo\'lib shuni so\'raydi.', 'Uni eslab qolish qiyin, qog\'ozga yozib qo\'yishadi.', 'Routerning tagida ham turadi.', 'Uy telefoni', 'Ko\'cha nomi', 'Domofon kodi'],
    ['"Shum bola"', 'Bosh qahramon onasidan qochib, sarguzashtga ketadi.', 'G\'afur G\'ulom yozgan.', 'Shu nomda film ham bor, do\'ppi tagiga yashirilgan yog\' erib ketadi.', '"O\'tgan kunlar"', '"Sariq devni minib"', '"Mahallada duv-duv gap"'],
    ['Budilnik', '1-yanvar kuni uni hech kim yoqtirmaydi.', 'Uni o\'chirgan odam ko\'pincha qayta uxlaydi.', 'Ertalab jiringlaydi.', 'Televizor', 'Eshik qo\'ng\'irog\'i', 'Choynak'],
    ['Skrinshot', 'U suratga o\'xshaydi, lekin kamera kerak emas.', 'Ko\'pincha guruhdagi bahsda dalil bo\'ladi.', 'Telefonda ikki tugma birga bosiladi.', 'Selfi', 'Stiker', 'Video qo\'ng\'iroq'],
    ['Ko\'rpacha', 'Mehmon kelganda pastga tushadi, ketganda tepaga chiqadi.', 'Paxtasi bor, lekin dala emas.', 'Dasturxon atrofiga to\'shaladi.', 'Gilam', 'Yostiq', 'Parda']
  ].filter(function (q) { return q[1]; }),
  /* Viktorinalar: [savol, to'g'ri, xato, xato, xato] */
  bilim: [
    ['2027-yil 1-yanvar haftaning qaysi kuniga to\'g\'ri keladi?', 'Juma', 'Payshanba', 'Shanba', 'Dushanba'],
    ['Qor parchasining odatda nechta "qo\'li" bo\'ladi?', '6 ta', '5 ta', '8 ta', '4 ta'],
    ['2026-yil kabisa yilimi?', 'Yo\'q', 'Ha', 'Faqat fevralda', 'Yarmi'],
    ['Bir yilda necha soat bor (oddiy yil)?', '8760', '8640', '7300', '9125'],
    ['"Jingle Bells" qo\'shig\'i dastlab qaysi bayram uchun yozilgan deb aytiladi?', 'Shukronalik kuni', 'Navro\'z', 'Halloween', 'Pasxa'],
    ['Qorbobo xatlariga javob beradigan rasmiy "qishlog\'i" qaysi mamlakatda?', 'Finlyandiya', 'Braziliya', 'Misr', 'Yaponiya'],
    ['Suv necha gradusda muzlaydi (oddiy bosimda)?', '0 °C', '4 °C', '-10 °C', '-4 °C'],
    ['Quyidagilardan qaysi biri janubiy yarimsharda, ya\'ni u yerda yangi yil yozda kiradi?', 'Avstraliya', 'Norvegiya', 'Kanada', 'Turkiya'],
    ['O\'zbekistonda 21-martda qaysi bayram nishonlanadi?', 'Navro\'z', 'Mustaqillik kuni', 'Yangi yil', 'Xotira kuni'],
    ['Toshkent soati Grinvichdan necha soat oldinda?', '5 soat', '3 soat', '6 soat', '7 soat'],
    ['Eng ko\'p pingvin yashaydigan qit\'a qaysi?', 'Antarktida', 'Arktika', 'Yevropa', 'Afrika'],
    ['Grigoriy taqvimi kimning nomi bilan atalgan?', 'Rim papasining', 'Astronom shohning', 'Rassomning', 'Dengizchining'],
    ['31-dekabrdan 1-yanvargacha necha soniya bor (kun boshidan kun boshiga)?', '86 400', '3 600', '24 000', '60 000'],
    ['Olovli mushaklar dastlab qayerda paydo bo\'lgan?', 'Xitoy', 'Italiya', 'AQSh', 'Rossiya']
  ],
  avlod: [
    ['Yoshlar "krinj" desa, nimani aytmoqchi?', 'Boshqa odam uchun uyalib ketish', 'Juda kuchli zavq', 'Tushlik vaqti', 'Yangi telefon'],
    ['Oddiy qalam va audiokassetaning qanday bog\'liqligi bor?', 'Tasmani qalam bilan o\'rashgan', 'Kassetaga qalam bilan yozishgan', 'Qalam kassetaning antennasi bo\'lgan', 'Hech qanday'],
    ['"Disketa" rasmi bugun dasturlarda nimani bildiradi?', 'Saqlash', 'O\'chirish', 'Chop etish', 'Yuborish'],
    ['"Go\'st qildi" (ghosting) nima degani?', 'Izohsiz javob bermay qo\'ydi', 'Qo\'rqitdi', 'Maxfiy surat yubordi', 'Kechqurun yozdi'],
    ['Pager degan qurilma nima qilgan?', 'Qisqa xabar qabul qilgan', 'Surat chiqargan', 'Musiqa yozgan', 'Yo\'l ko\'rsatgan'],
    ['"Vayb" so\'zi yoshlar tilida nimani anglatadi?', 'Kayfiyat, muhit', 'Titroq telefon', 'Kiyim turi', 'Tez yurish'],
    ['Diskli telefonda raqam qanday terilgan?', 'Teshigiga barmoq solib aylantirib', 'Tugmani ikki marta bosib', 'Ovoz bilan aytib', 'Kalit burab'],
    ['"AFK" chatda nimani bildiradi?', 'Klaviatura yonida emasman', 'Do\'stim bilanman', 'Juda kuldim', 'Ertaga yozaman'],
    ['Eski televizor "qor" ko\'rsatsa, nima qilishgan?', 'Antennani burashgan', 'Muzlatkichga qo\'yishgan', 'Parolini almashtirishgan', 'Yangilanish yuklashgan'],
    ['"Fleks" qilish nima?', 'Maqtanib ko\'rsatish', 'Mashq qilish', 'Yashirincha ketish', 'Uzr so\'rash'],
    ['Foto plyonkada odatda nechta kadr bo\'lgan?', '36 ta', '100 ta', '12 GB', '7 ta'],
    ['"Red flag" deganda odam haqida nima deyilyapti?', 'Ogohlantiruvchi belgisi bor', 'Yutgan', 'Qizil yoqtiradi', 'Sportchi'],
    ['Dial-up internet ulanganda nima bo\'lgan?', 'Telefon band bo\'lib, g\'alati ovoz chiqqan', 'Chiroq o\'chgan', 'Kompyuter muzlagan', 'Televizor yoqilgan']
  ],
  it: [
    ['HTTP 404 nimani bildiradi?', 'Sahifa topilmadi', 'Server charchadi', 'Parol xato', 'Yangi yil keldi'],
    ['0.1 + 0.2 JavaScript\'da nimaga teng?', '0.30000000000000004', '0.3', '"0.10.2"', 'NaN'],
    ['typeof null JavaScript\'da nima qaytaradi?', '"object"', '"null"', '"undefined"', '"string"'],
    ['Dasturchi nega 31-oktyabr va 25-dekabrni adashtiradi?', 'OCT 31 = DEC 25', 'Ikkalasi ham dam olish kuni', 'Kalendar API buzilgan', 'Vaqt mintaqasi sabab'],
    ['git\'da oxirgi commit xabarini o\'zgartirish buyrug\'i qaysi?', 'git commit --amend', 'git fix', 'git rename', 'git push --edit'],
    ['HTTP 418 kodi hazil sifatida nima deydi?', 'Men choynakman', 'Men qorboboman', 'Server ta\'tilda', 'Kofe tayyor'],
    ['Python\'da [1,2,3][-1] nima beradi?', '3', '1', 'Xato', '-1'],
    ['Unix vaqti qaysi kundan boshlanadi?', '1970-yil 1-yanvar', '2000-yil 1-yanvar', '1980-yil 1-yanvar', '1991-yil 1-sentyabr'],
    ['CSS\'da elementni o\'rtaga qo\'yishning eng qisqa yo\'llaridan biri?', 'place-items: center', 'align: middle', 'position: o\'rta', 'float: center'],
    ['1 bayt necha bit?', '8', '10', '16', '1024'],
    ['"Rubber duck" usuli nima?', 'Xatoni o\'rdakka tushuntirib topish', 'Serverni sovitish', 'Zaxira nusxa olish', 'Tez yozish'],
    ['SQL\'da jadvaldagi hamma qatorni o\'chirib yuborish uchun nimani unutish kifoya?', 'WHERE', 'SELECT', 'JOIN', 'ORDER BY'],
    ['127.0.0.1 kimning manzili?', 'O\'zingizniki', 'Google\'niki', 'Qorboboniki', 'Provayderniki']
  ],
  /* Kim shunaqa? hammaning ovozi bilan */
  kim: ['Yangi yil kechasi birinchi bo\'lib kim uxlab qoladi?', 'Kim "5 daqiqada boraman" deb hali uydan chiqmagan bo\'ladi?', 'Kim butun olivyeni bir o\'zi yeb qo\'yadi?', 'Kim yarim tunda ham telefonini qo\'ymaydi?', 'Kim yangi yildan sport zalga boraman deydi-yu, bormaydi?', 'Kim hammani suratga olib, o\'zi suratda bo\'lmaydi?', 'Kimning paroli eng oson topiladi?', 'Kim koddagi xatoni "menda ishlayapti" deb yopadi?', 'Kim begona odam bilan ham besh daqiqada do\'st bo\'ladi?', 'Kim lotereya yutsa, hammaga palov beradi?', 'Kim karaokeda mikrofonni qaytarmaydi?', 'Kim 2027-yilda mashhur bo\'lib ketadi?', 'Kim uchish vaqtini adashtirib samolyotga kechikadi?', 'Kim filmni tugamasdan oxirini aytib qo\'yadi?', 'Kim sovg\'ani birinchi bo\'lib ochadi?', 'Kim idish yuvishdan qochish uchun eng zo\'r bahona topadi?'],
  /* Chizib top */
  chiz: ['archa', 'qorodam', 'qorbobo', 'mandarin', 'palov', 'choynak', 'samovar', 'ko\'rpacha', 'tuya', 'pingvin', 'mushak', 'sovg\'a', 'chana', 'konki', 'gulxan', 'noutbuk', 'robot', 'raketa', 'sichqoncha', 'wi-fi', 'dinozavr', 'tarvuz', 'velosiped', 'taksi', 'mikrofon', 'gitara', 'soat', 'muzqaymoq', 'baliq', 'zilzila', 'uyqu', 'internet', 'dasturchi', 'imtihon', 'avtobus', 'shaxmat', 'basketbol', 'toj', 'xazina', 'sehrgar'],
  /* Bir xil o'yla */
  bir: ['Yangi yil dasturxonidagi eng muhim taom', '31-dekabr kuni hamma aytadigan gap', 'Qishda kiyiladigan narsa', 'Dasturchining eng yaqin do\'sti', 'Uyda eng ko\'p yo\'qoladigan narsa', 'Yangi yil filmi', 'Qor bilan bog\'liq so\'z', 'Mehmon kelganda birinchi qo\'yiladigan narsa', 'Eng ko\'p va\'da qilinadigan yangi yil rejasi', 'Telefondagi eng ko\'p ochiladigan ilova', 'Qizil rangli meva', 'Sovg\'aga eng ko\'p beriladigan narsa', 'O\'zbek qo\'shiqchisi', 'Ertalab birinchi qilinadigan ish'],
  /* Detektiv: har telefonga bittadan ishora. [sarlavha, voqea, gumondorlar, aybdor, ishoralar, yechim] */
  detektiv: [
    ['Yo\'qolgan tort', '31-dekabr, soat 23:20. Uch qavatli shokoladli tort muzlatkichdan g\'oyib bo\'ldi. Uyda to\'rt mehmon bor: Sardor, Lola, Jasur va Nodira. Chiroq 23:10 da uch daqiqaga o\'chgan.', ['Sardor', 'Lola', 'Jasur', 'Nodira'], 2,
      ['Oshxona polida 43-razmerli oyoq izi bor.', 'Lolaning oyog\'i 37-razmer.', 'Sardor 23:00 dan 23:30 gacha balkonda videoqo\'ng\'iroqda edi, suhbatdoshi tasdiqladi.', 'Nodira shokoladga allergiyasi borligini hamma biladi, lekin tortni birov uchun olgan bo\'lishi ham mumkin.', 'Chiroq o\'chganda oshxonadan erkak kishining yo\'tali eshitilgan.', 'Jasur 23:15 da "qornim to\'q" deb palov yemagan.', 'Tort qutisining lentasi yotoqxonadagi ko\'k kurtka cho\'ntagidan topildi.', 'Ko\'k kurtkada kelganlar: Jasur va Lola.', 'Uyga faqat Sardor va Jasur 43-razmer oyoq kiyimida kelgan.', 'Muzlatkich eshigida shokolad izi bor, balandligi bo\'yi baland odamnikiga mos.'],
      'Oyoq izi 43-razmer: bu Sardor yoki Jasur. Sardor balkonda edi, demak qoldi Jasur. Lenta ko\'k kurtkadan chiqdi, Jasur ko\'k kurtkada kelgan. "Qornim to\'q" degani ham shundan.'],
    ['O\'chirilgan server', '31-dekabr, soat 18:40. Yangi yil tabrik sayti ishdan chiqdi: kimdir asosiy bazani o\'chirgan. Ofisda to\'rt kishi qolgan: Aziz (backend), Kamola (dizayner), Botir (devops), Shahlo (tester).', ['Aziz', 'Kamola', 'Botir', 'Shahlo'], 0,
      ['Buyruq 18:32 da oq noutbukdan yuborilgan.', 'Oq noutbuk ofisda ikkita: Aziz va Kamolada.', 'Botirning noutbuki tushdan beri ta\'mirda.', 'Shahlo 18:30 da taksida edi, chek vaqti bor.', 'Kamolada bazaga kirish huquqi yo\'q.', 'Botir buyruqni telefondan ham yubora olardi, lekin jurnalda "terminal, noutbuk" deb yozilgan.', 'Buyruq tarixida "WHERE" so\'zi yo\'q.', 'Aziz 18:35 da "voy" deb yozib, xabarini o\'chirgan.', 'Kamola 18:20 dan beri banner chizayotgan edi, fayl tarixi tasdiqlaydi.', 'Soat 18:31 da sinov bazasi va asosiy baza bitta oynada ochiq turgan.'],
      'Oq noutbuk Aziz va Kamolada. Kamolada bazaga ruxsat yo\'q va u banner chizgan. Botirning noutbuki ta\'mirda, Shahlo taksida. Aziz sinov bazasi deb o\'ylab, asosiysida WHERE siz buyruq bergan. Yomon niyat yo\'q, zaxira nusxadan tiklandi.'],
    ['Qorboboning soqoli', 'Soat 21:00. Qorbobo kiyimi tayyor, lekin soqoli yo\'q. Uyda: Akmal, Zuhra, Temur va buvi. Soqol paxtadan qilingan edi.', ['Akmal', 'Zuhra', 'Temur', 'Buvi'], 1,
      ['Soqol 20:30 da hali kiyim ustida turgan.', 'Akmal 20:00 dan 21:00 gacha hovlida archa chirog\'ini tuzatgan, qo\'shni ko\'rgan.', 'Temur 20:40 da uxlab qolgan, video bor.', 'Qorodam uchun yangi "sharf" paydo bo\'lgan, u oq va momiq.', 'Buvi ko\'zoynagini yo\'qotgan, soqolni ko\'rmagan.', 'Soqol turgan javon baland, buvi u yerga yetmaydi.', 'Zuhra 20:45 da "qorodamim sovqotdi" degan.', 'Hovlida kichkina etik izlari bor.', 'Kichkina etik uyda ikkita bolada: Zuhra va Temurda.', 'Javon tagida stul surilgan holda topildi.'],
      'Akmal hovlida edi, Temur uxlagan, buvi javonga yetmaydi. Zuhra stulga chiqib soqolni olgan va qorodamiga sharf qilgan. Qorbobo bu safar soqolsiz ham zo\'r bo\'ldi.']
  ],
  loto: ['archa', 'qorbobo', 'qorodam', 'mandarin', 'palov', 'sovga', 'mushak', 'bengal', 'choynak', 'tort', 'shar', 'sham', 'qongiroq', 'bugu', 'chana', 'yulduz', 'konfet', 'non', 'uzum', 'olma', 'piyola', 'gitara', 'telefon', 'noutbuk', 'robot', 'pingvin', 'mushuk', 'tuya', 'mashina', 'raketa', 'soat', 'gulxan', 'toj', 'qolqop', 'sharf', 'kubok']
};
