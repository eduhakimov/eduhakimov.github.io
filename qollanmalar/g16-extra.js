/* Grammatika 16: so'zni bosib tarjima/sinonim/talaffuz, gaplarni tinglash va har mavzu uchun chizmalar.
   Sahifadagi asosiy skriptdan OLDIN yuklanadi, global funksiyalar: tw, rich, spk, fillAns, gHtml, listenAll */
(function () {
'use strict';
(window.I18N_D = window.I18N_D || []).push({"uz":{},"en":{"x:Tinglash":"Listen","x:Barcha misollarni tinglash":"Listen to all examples","x:Barcha misollarni ketma-ket tinglash":"Listen to all the examples one after another","x:So'z lug'ati":"Word dictionary","x:Yopish":"Close","x:Sinonimlar (bosing, ularni ham ko'ring)":"Synonyms (tap to look them up too)","x:Asosiy shakli:":"Base form:","x:So'z":"Word","x:Sekin":"Slow","x:Butun gap":"Whole sentence","x:Tarjima topilmadi (internet kerak)":"Translation not found (internet required)","x:Qidirilmoqda...":"Searching...","x:Gapni tarjima qilish":"Translate the sentence","x:Tarjima qilinmoqda...":"Translating...","x:Tarjima olinmadi (internet kerak)":"Could not get a translation (internet required)","x:Ovoz chiqmadi. Brauzer ovozga ruxsat bermagan bo'lishi mumkin.":"No sound. The browser may have blocked audio.","x:Chizmalar: tasavvur uchun":"Diagrams: to help you picture it","x:o'tgan":"past","x:hozir":"now","x:kelasi":"future","x:shart (if bo'lagi)":"condition (the if part)","x:natija":"result","x:xayoliy yoki bo'lmagan":"imaginary or unreal","x:Aktiv":"Active","x:Passiv":"Passive","x:erkin, ixtiyoriy":"free, optional","x:qat'iy, majburiy":"strict, obligatory","x:pos:noun":"noun","x:pos:verb":"verb","x:pos:adjective":"adjective","x:pos:adverb":"adverb","x:pos:pronoun":"pronoun","x:pos:preposition":"preposition","x:pos:conjunction":"conjunction","x:pos:interjection":"interjection","x:pos:article":"article","x:pos:determiner":"determiner","x:pos:exclamation":"exclamation","x:pos:numeral":"numeral","x:pos:abbreviation":"abbreviation","x:Qaysi zamonni tanlash kerak?":"Which tense should you choose?","x:Savolga javob bering, o'ng tomonda kerakli shakl chiqadi.":"Answer the question and the right form appears on the right.","x:Odat, doimiy fakt yoki jadvalmi?":"A habit, a permanent fact or a timetable?","x:Aynan hozir yoki vaqtincha bo'layotgan ishmi?":"Happening right now, or only temporarily?","x:O'tgan ish, lekin natijasi hozir ko'rinadimi?":"A past action whose result is visible now?","x:Boshlangan va hozirgacha davom etmoqdami (muddat bilan)?":"Started earlier and still going on (with a duration)?","x:since va for: nuqta va chiziq":"since and for: a point and a line","x:since boshlanish nuqtasi, for esa davom etgan muddat. Ikkalasi ham hozirgacha yetib keladi.":"since is the starting point, for is how long it has lasted. Both reach up to now.","x:nuqtadan hozirgacha: since + sana yoki payt":"from a point up to now: since + a date or a moment","x:muddat: for + davomiylik":"a period: for + a duration","x:When va while: uzun ish va uni uzgan qisqa ish":"When and while: a long action and the short one that interrupted it","x:Uzun ish: Past Continuous":"Long action: Past Continuous","x:bog'lovchi":"linker","x:Qisqa ish: Past Simple":"Short action: Past Simple","x:Ketma-ket ishlar: har biri Past Simple":"Actions in sequence: each one in Past Simple","x:1-ish":"action 1","x:2-ish":"action 2","x:3-ish":"action 3","x:Past Simple yoki Past Continuous?":"Past Simple or Past Continuous?","x:Ish tugagan, vaqti aniq (yesterday, ago)?":"Finished, with a definite time (yesterday, ago)?","x:O'sha paytda ish davom etayotgan edimi?":"Was it in progress at that time?","x:Bir ish ikkinchisini uzdimi?":"Did one action interrupt another?","x:Savol yoki inkor bormi?":"Is there a question or a negative?","x:Vaqt chizig'ida qaysi shakl qayerda":"Where each form sits on the timeline","x:o'tgan odat: takrorlanardi, hozir yo'q":"a past habit: it used to repeat, not any more","x:o'tgan, bitta aniq holat: qiyinchilik bilan eplagan":"one specific past occasion: succeeded with difficulty","x:ko'nikkan: hozir ham davom etadi":"accustomed: still true now","x:kelajakdagi qobiliyat":"ability in the future","x:Qaysi iborani tanlash kerak?":"Which expression should you choose?","x:O'tgan odat, hozir bunday emasmi?":"A past habit that is no longer true?","x:Ko'nikkanmi yoki ko'nikyaptimi?":"Already accustomed, or getting accustomed?","x:Bitta aniq holatda qiyinchilik bilan eplaganmi?":"Managed it with difficulty on one specific occasion?","x:O'tgandagi umumiy qobiliyatmi?":"A general ability in the past?","x:Kelajakdagi qobiliyatmi?":"An ability in the future?","x:Aktivdan passivga: o'rinlar almashadi":"From active to passive: the places swap","x:Rangli chiziqlar: aktivdagi bo'lak passivda qayerga o'tishini ko'rsatadi.":"The coloured lines show where each part of the active sentence goes in the passive.","x:Subject (kim qildi)":"Subject (who did it)","x:Object (nima)":"Object (what)","x:Object bo'ldi Subject":"the Object becomes the Subject","x:by + qilgan odam":"by + the doer","x:be zamonni ko'rsatadi, V3 o'zgarmaydi":"be shows the tense, V3 never changes","x:hozirgi":"present","x:natija hozir":"result now","x:jarayonda":"in progress","x:imkon yoki majburiyat":"possibility or obligation","x:Passiv qachon kerak?":"When is the passive needed?","x:Ish bajaruvchi noma'lum yoki muhim emasmi?":"Is the doer unknown or unimportant?","x:Natija muhimmi?":"Does the result matter?","x:Kim qilgani muhim va ma'lummi?":"Does it matter who did it, and is it known?","x:Kelasi zamon: qaysi shakl?":"Future: which form?","x:Shu paytning o'zida qaror qildingizmi?":"Did you decide just now, at this moment?","x:Oldindan reja yoki ko'z oldingizda belgi bormi?":"A plan made in advance, or a sign you can see?","x:Kelishilgan uchrashuv yoki jadvalmi?":"An arranged meeting or a timetable?","x:Kelajakdagi paytda davom etadimi?":"Will it be in progress at a future moment?","x:O'sha paytgacha tugagan bo'ladimi?":"Will it be finished by then?","x:Shart gaplar: vaqt va haqiqiylik":"Conditionals: time and reality","x:Chiziq: o'tgan, hozir, kelasi. Aylanalar: shart va natija qaysi paytda. Uzuq chiziqli aylana: xayoliy yoki bo'lmagan.":"The line: past, present, future. The circles: when the condition and the result happen. A dashed circle: imaginary or did not happen.","x:Fakt: har doim shunday":"A fact: it is always like this","x:Haqiqiy kelajak: bo'lishi mumkin":"A real future: it may happen","x:Hozirgi xayol: shart bajarilmagan, ehtimoli kam":"A present imagining: the condition is not met, unlikely","x:O'tgan afsus: o'sha ish bo'lmagan, o'zgartirib bo'lmaydi":"A past regret: it did not happen and cannot be changed","x:Qaysi turdagi shart gap?":"Which type of conditional?","x:Fakt va doimiy qonunmi?":"A fact or a general law?","x:Haqiqiy kelajak imkoniyatmi?":"A real possibility in the future?","x:Hozirgi xayol yoki ehtimoli kam holatmi?":"A present imagining or an unlikely situation?","x:O'tgan ish bo'lmagan, afsusmi?":"Something that did not happen in the past, a regret?","x:Aniqlovchi gap ot ni izohlaydi":"A relative clause describes the noun","x:Punktir ramka: ergash gap. U bosh gapning ichiga joylashadi.":"The dashed frame is the subordinate clause. It sits inside the main clause.","x:Odam: who":"People: who","x:Narsa: which":"Things: which","x:Egalik: whose":"Possession: whose","x:Joy: where":"Place: where","x:Vergulli: qo'shimcha ma'lumot":"With commas: extra information","x:ot":"noun","x:ergash gap":"subordinate clause","x:bosh gap davomi":"rest of the main clause","x:qo'shimcha izoh":"extra comment","x:Qaysi so'zni tanlash kerak?":"Which word should you choose?","x:Odam haqidami?":"About a person?","x:who (yoki that)":"who (or that)","x:Narsa yoki hayvonmi?":"A thing or an animal?","x:which (yoki that)":"which (or that)","x:Kimningdir narsasimi?":"Something that belongs to someone?","x:whose + ot":"whose + noun","x:Joymi?":"A place?","x:Vergul orasida qo'shimcha izohmi?":"Extra comment between commas?","x:who / which (that emas)":"who / which (not that)","x:Bir so'z oilasi: qo'shimcha so'z turini o'zgartiradi":"One word family: the suffix changes the word class","x:fe'l":"verb","x:sifat":"adjective","x:ravish":"adverb","x:Qo'shimchaga qarab so'z turi":"The word class from its ending","x:Ravish":"Adverb","x:Ot":"Noun","x:Sifat":"Adjective","x:Inkor":"Negative","x:sifat + -ly":"adjective + -ly","x:-ing va -ed: kim yoki nima qanday ta'sir qiladi":"-ing and -ed: who or what affects, who feels","x:-ing: ta'sir qiladi":"-ing: it affects","x:ish qiladi yoki ta'sir qiluvchi":"doing something, or having an effect","x:-ed: his qiladi":"-ed: it feels","x:ish qilingan yoki his qilgan":"done to, or feeling something","x:Sifatdosh gapni qisqartiradi":"A participle shortens the clause","x:Chizilgan bo'lak tushib qoladi.":"The crossed-out part drops out.","x:To'liq":"Full","x:Qisqa":"Short","x:tushadi":"dropped","x:sifatdosh":"participle","x:bosh gap":"main clause","x:Perfect sifatdosh":"Perfect participle","x:avval tugagan ish":"the action finished first","x:keyingi ish":"the next action","x:Fe'ldan keyin nima keladi":"What comes after the verb","x:so'ngi fe'l -ing bo'ladi":"the next verb takes -ing","x:so'ngi fe'l to bilan":"the next verb takes to","x:Predlogdan keyin V-ing":"V-ing after a preposition","x:predlogdan keyin faqat -ing":"only -ing after a preposition","x:Modaldan keyin V1":"V1 after a modal","x:to ham, -ing ham yo'q":"neither to nor -ing","x:stop: ikki xil ma'no":"stop: two different meanings","x:Ishni tark etdimi?":"Did you give up the activity?","x:Boshqa ish qilish uchun to'xtadimi?":"Did you stop in order to do something else?","x:Artiklni tanlash yo'li":"How to choose the article","x:Yuqoridan pastga savollarga javob bering.":"Answer the questions from top to bottom.","x:Ko'plik, sanalmaydigan yoki umumiy ma'noda aytilyaptimi?":"Plural, uncountable, or said in a general sense?","x:artiklsiz (—)":"no article (—)","x:Ikkalamiz biladigan, aniq yoki yagona narsami?":"Something we both know, specific or unique?","x:Birinchi marta aytilyaptimi, bittasimi?":"Mentioned for the first time, one of them?","x:Keyingi tovush undosh bo'lsa":"If the next sound is a consonant","x:Keyingi tovush unli bo'lsa":"If the next sound is a vowel","x:in, on, at: kattadan kichikka":"in, on, at: from big to small","x:Tashqi quti eng keng ma'noni, ichkisi eng aniq nuqtani bildiradi.":"The outer box is the widest meaning, the inner one the most exact point.","x:Vaqt":"Time","x:Joy":"Place","x:oy, yil, fasl, asr":"month, year, season, century","x:kun va sana":"day and date","x:soat, aniq payt":"hour, exact moment","x:shahar, mamlakat, yopiq joy":"city, country, enclosed space","x:sirt":"surface","x:nuqta, manzil":"point, address","x:in kattadan, at eng aniq":"in is the widest, at is the most exact","x:since yoki for?":"since or for?","x:Boshlanish nuqtasi aytilyaptimi (2015, Monday)?":"Is a starting point given (2015, Monday)?","x:Muddat aytilyaptimi (5 years, two weeks)?":"Is a duration given (5 years, two weeks)?","x:Majburlik darajasi":"Degree of obligation","x:shart emas":"not necessary","x:muloyim so'rov":"polite request","x:maslahat":"advice","x:majburiyat":"obligation","x:TAQIQ":"PROHIBITION","x:Qaysi modalni tanlash kerak?":"Which modal should you choose?","x:Majburmisiz (qoida, zarurat)?":"Are you obliged (a rule, a necessity)?","x:Taqiqlanganmi?":"Is it forbidden?","x:Shart emasmi?":"Is it not necessary?","x:Maslahat bermoqchimisiz?":"Do you want to give advice?","x:O'tgan pushaymonmi?":"A regret about the past?","x:Muloyim so'rovmi?":"A polite request?","x:Olmosh turlari jadvali":"Table of pronoun types","x:Shaxs":"Person","x:3 (erkak)":"3 (male)","x:3 (ayol)":"3 (female)","x:3 (narsa)":"3 (thing)","x:Biz":"We","x:Ular":"They","x:Qaysi olmosh kerak?":"Which pronoun do you need?","x:Ish bajaruvchi, gap egasimi?":"The doer, the subject of the sentence?","x:Ish unga qaratilganmi?":"Is the action directed at it?","x:Egalik, ot bilanmi?":"Possession, with a noun?","x:Egalik, ot yo'qmi?":"Possession, without a noun?","x:Bajaruvchi va qabul qiluvchi bir odammi?":"Are the doer and the receiver the same person?","x:Gap turlarining tuzilishi":"The structure of sentence types","x:To'la ramka: mustaqil gap. Punktir ramka: boshqa gapga bog'liq ergash gap.":"A solid frame is an independent clause. A dashed frame is a subordinate clause that depends on another.","x:Simple: bitta gap":"Simple: one clause","x:Compound: teng huquqli ikki gap":"Compound: two equal clauses","x:Gap 1":"Clause 1","x:Gap 2":"Clause 2","x:Complex: bosh va ergash gap":"Complex: a main and a subordinate clause","x:Bosh gap":"Main clause","x:ergash bog'lovchi":"subordinating conjunction","x:Ergash gap":"Subordinate clause","x:Bog'lovchi so'zlar ma'no bo'yicha":"Linkers by meaning","x:Qarama-qarshilik":"Contrast","x:Sabab":"Reason","x:Natija":"Result","x:Qo'shish":"Adding","x:Ketma-ketlik":"Sequence","x:Misol va maqsad":"Examples and purpose"},"ru":{"x:Tinglash":"Прослушать","x:Barcha misollarni tinglash":"Прослушать все примеры","x:Barcha misollarni ketma-ket tinglash":"Прослушать все примеры подряд","x:So'z lug'ati":"Словарь слов","x:Yopish":"Закрыть","x:Sinonimlar (bosing, ularni ham ko'ring)":"Синонимы (нажмите, чтобы посмотреть и их)","x:Asosiy shakli:":"Основная форма:","x:So'z":"Слово","x:Sekin":"Медленно","x:Butun gap":"Всё предложение","x:Tarjima topilmadi (internet kerak)":"Перевод не найден (нужен интернет)","x:Qidirilmoqda...":"Поиск...","x:Gapni tarjima qilish":"Перевести предложение","x:Tarjima qilinmoqda...":"Перевод...","x:Tarjima olinmadi (internet kerak)":"Не удалось получить перевод (нужен интернет)","x:Ovoz chiqmadi. Brauzer ovozga ruxsat bermagan bo'lishi mumkin.":"Звук не воспроизвёлся. Возможно, браузер не разрешил звук.","x:Chizmalar: tasavvur uchun":"Схемы: для наглядности","x:o'tgan":"прошлое","x:hozir":"сейчас","x:kelasi":"будущее","x:shart (if bo'lagi)":"условие (часть с if)","x:natija":"результат","x:xayoliy yoki bo'lmagan":"воображаемое или не случившееся","x:Aktiv":"Актив","x:Passiv":"Пассив","x:erkin, ixtiyoriy":"свободно, по желанию","x:qat'iy, majburiy":"строго, обязательно","x:pos:noun":"сущ.","x:pos:verb":"глагол","x:pos:adjective":"прил.","x:pos:adverb":"нареч.","x:pos:pronoun":"мест.","x:pos:preposition":"предлог","x:pos:conjunction":"союз","x:pos:interjection":"междом.","x:pos:article":"артикль","x:pos:determiner":"определитель","x:pos:exclamation":"междом.","x:pos:numeral":"числит.","x:pos:abbreviation":"сокр.","x:Qaysi zamonni tanlash kerak?":"Какое время выбрать?","x:Savolga javob bering, o'ng tomonda kerakli shakl chiqadi.":"Ответьте на вопрос, и справа появится нужная форма.","x:Odat, doimiy fakt yoki jadvalmi?":"Привычка, постоянный факт или расписание?","x:Aynan hozir yoki vaqtincha bo'layotgan ishmi?":"Происходит прямо сейчас или временно?","x:O'tgan ish, lekin natijasi hozir ko'rinadimi?":"Прошедшее действие, результат которого виден сейчас?","x:Boshlangan va hozirgacha davom etmoqdami (muddat bilan)?":"Началось раньше и продолжается до сих пор (с указанием срока)?","x:since va for: nuqta va chiziq":"since и for: точка и отрезок","x:since boshlanish nuqtasi, for esa davom etgan muddat. Ikkalasi ham hozirgacha yetib keladi.":"since — точка начала, for — продолжительность. Оба доходят до настоящего момента.","x:nuqtadan hozirgacha: since + sana yoki payt":"от точки до настоящего момента: since + дата или момент","x:muddat: for + davomiylik":"срок: for + продолжительность","x:When va while: uzun ish va uni uzgan qisqa ish":"When и while: длительное действие и короткое, прервавшее его","x:Uzun ish: Past Continuous":"Длительное действие: Past Continuous","x:bog'lovchi":"союз","x:Qisqa ish: Past Simple":"Короткое действие: Past Simple","x:Ketma-ket ishlar: har biri Past Simple":"Последовательные действия: каждое в Past Simple","x:1-ish":"действие 1","x:2-ish":"действие 2","x:3-ish":"действие 3","x:Past Simple yoki Past Continuous?":"Past Simple или Past Continuous?","x:Ish tugagan, vaqti aniq (yesterday, ago)?":"Действие завершено, время точное (yesterday, ago)?","x:O'sha paytda ish davom etayotgan edimi?":"Действие шло в тот момент?","x:Bir ish ikkinchisini uzdimi?":"Одно действие прервало другое?","x:Savol yoki inkor bormi?":"Есть вопрос или отрицание?","x:Vaqt chizig'ida qaysi shakl qayerda":"Где на временной шкале находится каждая форма","x:o'tgan odat: takrorlanardi, hozir yo'q":"прошлая привычка: повторялось, теперь нет","x:o'tgan, bitta aniq holat: qiyinchilik bilan eplagan":"одна конкретная ситуация в прошлом: справился с трудом","x:ko'nikkan: hozir ham davom etadi":"привык: это продолжается и сейчас","x:kelajakdagi qobiliyat":"способность в будущем","x:Qaysi iborani tanlash kerak?":"Какое выражение выбрать?","x:O'tgan odat, hozir bunday emasmi?":"Прошлая привычка, которой теперь нет?","x:Ko'nikkanmi yoki ko'nikyaptimi?":"Уже привык или привыкает?","x:Bitta aniq holatda qiyinchilik bilan eplaganmi?":"Справился с трудом в одном конкретном случае?","x:O'tgandagi umumiy qobiliyatmi?":"Общая способность в прошлом?","x:Kelajakdagi qobiliyatmi?":"Способность в будущем?","x:Aktivdan passivga: o'rinlar almashadi":"От актива к пассиву: части предложения меняются местами","x:Rangli chiziqlar: aktivdagi bo'lak passivda qayerga o'tishini ko'rsatadi.":"Цветные линии показывают, куда переходит каждая часть активного предложения в пассиве.","x:Subject (kim qildi)":"Subject (кто сделал)","x:Object (nima)":"Object (что)","x:Object bo'ldi Subject":"Object становится Subject","x:by + qilgan odam":"by + исполнитель","x:be zamonni ko'rsatadi, V3 o'zgarmaydi":"be показывает время, V3 не меняется","x:hozirgi":"настоящее","x:natija hozir":"результат сейчас","x:jarayonda":"в процессе","x:imkon yoki majburiyat":"возможность или обязанность","x:Passiv qachon kerak?":"Когда нужен пассив?","x:Ish bajaruvchi noma'lum yoki muhim emasmi?":"Исполнитель неизвестен или неважен?","x:Natija muhimmi?":"Важен ли результат?","x:Kim qilgani muhim va ma'lummi?":"Важно ли, кто это сделал, и известно ли это?","x:Kelasi zamon: qaysi shakl?":"Будущее время: какая форма?","x:Shu paytning o'zida qaror qildingizmi?":"Вы решили прямо сейчас?","x:Oldindan reja yoki ko'z oldingizda belgi bormi?":"Заранее намеченный план или видимый признак?","x:Kelishilgan uchrashuv yoki jadvalmi?":"Назначенная встреча или расписание?","x:Kelajakdagi paytda davom etadimi?":"Будет ли оно идти в какой-то момент будущего?","x:O'sha paytgacha tugagan bo'ladimi?":"Будет ли оно завершено к тому моменту?","x:Shart gaplar: vaqt va haqiqiylik":"Условные предложения: время и реальность","x:Chiziq: o'tgan, hozir, kelasi. Aylanalar: shart va natija qaysi paytda. Uzuq chiziqli aylana: xayoliy yoki bo'lmagan.":"Линия: прошлое, настоящее, будущее. Кружки: в какой момент происходят условие и результат. Кружок с пунктиром: воображаемое или не случившееся.","x:Fakt: har doim shunday":"Факт: так бывает всегда","x:Haqiqiy kelajak: bo'lishi mumkin":"Реальное будущее: это может произойти","x:Hozirgi xayol: shart bajarilmagan, ehtimoli kam":"Воображаемое в настоящем: условие не выполнено, маловероятно","x:O'tgan afsus: o'sha ish bo'lmagan, o'zgartirib bo'lmaydi":"Сожаление о прошлом: этого не было, и изменить нельзя","x:Qaysi turdagi shart gap?":"Какой это тип условного предложения?","x:Fakt va doimiy qonunmi?":"Факт или постоянный закон?","x:Haqiqiy kelajak imkoniyatmi?":"Реальная возможность в будущем?","x:Hozirgi xayol yoki ehtimoli kam holatmi?":"Воображаемая или маловероятная ситуация в настоящем?","x:O'tgan ish bo'lmagan, afsusmi?":"Не случившееся в прошлом, сожаление?","x:Aniqlovchi gap ot ni izohlaydi":"Определительное придаточное поясняет существительное","x:Punktir ramka: ergash gap. U bosh gapning ichiga joylashadi.":"Рамка с пунктиром — придаточная часть. Она вставляется внутрь главного предложения.","x:Odam: who":"Человек: who","x:Narsa: which":"Предмет: which","x:Egalik: whose":"Принадлежность: whose","x:Joy: where":"Место: where","x:Vergulli: qo'shimcha ma'lumot":"С запятыми: дополнительная информация","x:ot":"существительное","x:ergash gap":"придаточная часть","x:bosh gap davomi":"продолжение главного предложения","x:qo'shimcha izoh":"дополнительное пояснение","x:Qaysi so'zni tanlash kerak?":"Какое слово выбрать?","x:Odam haqidami?":"О человеке?","x:who (yoki that)":"who (или that)","x:Narsa yoki hayvonmi?":"Предмет или животное?","x:which (yoki that)":"which (или that)","x:Kimningdir narsasimi?":"Что-то, принадлежащее кому-то?","x:whose + ot":"whose + существительное","x:Joymi?":"Место?","x:Vergul orasida qo'shimcha izohmi?":"Дополнительное пояснение между запятыми?","x:who / which (that emas)":"who / which (не that)","x:Bir so'z oilasi: qo'shimcha so'z turini o'zgartiradi":"Одно словообразовательное гнездо: суффикс меняет часть речи","x:fe'l":"глагол","x:sifat":"прилагательное","x:ravish":"наречие","x:Qo'shimchaga qarab so'z turi":"Часть речи по окончанию","x:Ravish":"Наречие","x:Ot":"Существительное","x:Sifat":"Прилагательное","x:Inkor":"Отрицание","x:sifat + -ly":"прилагательное + -ly","x:-ing va -ed: kim yoki nima qanday ta'sir qiladi":"-ing и -ed: что воздействует, а кто чувствует","x:-ing: ta'sir qiladi":"-ing: оказывает воздействие","x:ish qiladi yoki ta'sir qiluvchi":"действует или оказывает воздействие","x:-ed: his qiladi":"-ed: испытывает чувство","x:ish qilingan yoki his qilgan":"над чем совершено действие или кто испытал чувство","x:Sifatdosh gapni qisqartiradi":"Причастие сокращает придаточное","x:Chizilgan bo'lak tushib qoladi.":"Зачёркнутая часть опускается.","x:To'liq":"Полная форма","x:Qisqa":"Краткая форма","x:tushadi":"опускается","x:sifatdosh":"причастие","x:bosh gap":"главная часть","x:Perfect sifatdosh":"Perfect participle","x:avval tugagan ish":"действие, завершившееся первым","x:keyingi ish":"следующее действие","x:Fe'ldan keyin nima keladi":"Что стоит после глагола","x:so'ngi fe'l -ing bo'ladi":"следующий глагол принимает -ing","x:so'ngi fe'l to bilan":"следующий глагол идёт с to","x:Predlogdan keyin V-ing":"V-ing после предлога","x:predlogdan keyin faqat -ing":"после предлога только -ing","x:Modaldan keyin V1":"V1 после модального глагола","x:to ham, -ing ham yo'q":"ни to, ни -ing","x:stop: ikki xil ma'no":"stop: два разных значения","x:Ishni tark etdimi?":"Прекратили занятие?","x:Boshqa ish qilish uchun to'xtadimi?":"Остановились, чтобы заняться другим?","x:Artiklni tanlash yo'li":"Как выбрать артикль","x:Yuqoridan pastga savollarga javob bering.":"Отвечайте на вопросы сверху вниз.","x:Ko'plik, sanalmaydigan yoki umumiy ma'noda aytilyaptimi?":"Множественное число, неисчисляемое или общий смысл?","x:artiklsiz (—)":"без артикля (—)","x:Ikkalamiz biladigan, aniq yoki yagona narsami?":"То, что известно нам обоим, конкретное или единственное?","x:Birinchi marta aytilyaptimi, bittasimi?":"Упоминается впервые, один из многих?","x:Keyingi tovush undosh bo'lsa":"Если следующий звук согласный","x:Keyingi tovush unli bo'lsa":"Если следующий звук гласный","x:in, on, at: kattadan kichikka":"in, on, at: от большего к меньшему","x:Tashqi quti eng keng ma'noni, ichkisi eng aniq nuqtani bildiradi.":"Внешняя рамка обозначает самое широкое значение, внутренняя — самую точную точку.","x:Vaqt":"Время","x:Joy":"Место","x:oy, yil, fasl, asr":"месяц, год, время года, век","x:kun va sana":"день и дата","x:soat, aniq payt":"час, точный момент","x:shahar, mamlakat, yopiq joy":"город, страна, замкнутое пространство","x:sirt":"поверхность","x:nuqta, manzil":"точка, адрес","x:in kattadan, at eng aniq":"in — самое широкое, at — самое точное","x:since yoki for?":"since или for?","x:Boshlanish nuqtasi aytilyaptimi (2015, Monday)?":"Указана точка начала (2015, Monday)?","x:Muddat aytilyaptimi (5 years, two weeks)?":"Указан срок (5 years, two weeks)?","x:Majburlik darajasi":"Степень обязательности","x:shart emas":"не обязательно","x:muloyim so'rov":"вежливая просьба","x:maslahat":"совет","x:majburiyat":"обязанность","x:TAQIQ":"ЗАПРЕТ","x:Qaysi modalni tanlash kerak?":"Какой модальный глагол выбрать?","x:Majburmisiz (qoida, zarurat)?":"Вы обязаны (правило, необходимость)?","x:Taqiqlanganmi?":"Это запрещено?","x:Shart emasmi?":"Это не обязательно?","x:Maslahat bermoqchimisiz?":"Хотите дать совет?","x:O'tgan pushaymonmi?":"Сожаление о прошлом?","x:Muloyim so'rovmi?":"Вежливая просьба?","x:Olmosh turlari jadvali":"Таблица видов местоимений","x:Shaxs":"Лицо","x:3 (erkak)":"3 (муж.)","x:3 (ayol)":"3 (жен.)","x:3 (narsa)":"3 (предмет)","x:Biz":"Мы","x:Ular":"Они","x:Qaysi olmosh kerak?":"Какое местоимение нужно?","x:Ish bajaruvchi, gap egasimi?":"Исполнитель, подлежащее?","x:Ish unga qaratilganmi?":"Действие направлено на него?","x:Egalik, ot bilanmi?":"Принадлежность, с существительным?","x:Egalik, ot yo'qmi?":"Принадлежность, без существительного?","x:Bajaruvchi va qabul qiluvchi bir odammi?":"Исполнитель и получатель — одно лицо?","x:Gap turlarining tuzilishi":"Строение разных типов предложений","x:To'la ramka: mustaqil gap. Punktir ramka: boshqa gapga bog'liq ergash gap.":"Сплошная рамка — самостоятельная часть. Рамка с пунктиром — придаточная часть, зависящая от другой.","x:Simple: bitta gap":"Simple: одна часть","x:Compound: teng huquqli ikki gap":"Compound: две равноправные части","x:Gap 1":"Часть 1","x:Gap 2":"Часть 2","x:Complex: bosh va ergash gap":"Complex: главная и придаточная части","x:Bosh gap":"Главная часть","x:ergash bog'lovchi":"подчинительный союз","x:Ergash gap":"Придаточная часть","x:Bog'lovchi so'zlar ma'no bo'yicha":"Связующие слова по значению","x:Qarama-qarshilik":"Противопоставление","x:Sabab":"Причина","x:Natija":"Следствие","x:Qo'shish":"Добавление","x:Ketma-ketlik":"Последовательность","x:Misol va maqsad":"Примеры и цель"},"zh":{"x:Tinglash":"收听","x:Barcha misollarni tinglash":"收听全部例句","x:Barcha misollarni ketma-ket tinglash":"依次收听全部例句","x:So'z lug'ati":"单词词典","x:Yopish":"关闭","x:Sinonimlar (bosing, ularni ham ko'ring)":"近义词（点击可继续查询）","x:Asosiy shakli:":"原形：","x:So'z":"单词","x:Sekin":"慢速","x:Butun gap":"整句","x:Tarjima topilmadi (internet kerak)":"未找到译文（需要联网）","x:Qidirilmoqda...":"查询中……","x:Gapni tarjima qilish":"翻译这个句子","x:Tarjima qilinmoqda...":"翻译中……","x:Tarjima olinmadi (internet kerak)":"未能获取译文（需要联网）","x:Ovoz chiqmadi. Brauzer ovozga ruxsat bermagan bo'lishi mumkin.":"没有声音。浏览器可能禁止了音频播放。","x:Chizmalar: tasavvur uchun":"图解：帮助你形象理解","x:o'tgan":"过去","x:hozir":"现在","x:kelasi":"将来","x:shart (if bo'lagi)":"条件（if 部分）","x:natija":"结果","x:xayoliy yoki bo'lmagan":"假设的或未发生的","x:Aktiv":"主动","x:Passiv":"被动","x:erkin, ixtiyoriy":"自由、可选","x:qat'iy, majburiy":"严格、必须","x:pos:noun":"名词","x:pos:verb":"动词","x:pos:adjective":"形容词","x:pos:adverb":"副词","x:pos:pronoun":"代词","x:pos:preposition":"介词","x:pos:conjunction":"连词","x:pos:interjection":"感叹词","x:pos:article":"冠词","x:pos:determiner":"限定词","x:pos:exclamation":"感叹词","x:pos:numeral":"数词","x:pos:abbreviation":"缩写","x:Qaysi zamonni tanlash kerak?":"该选哪个时态？","x:Savolga javob bering, o'ng tomonda kerakli shakl chiqadi.":"回答左边的问题，右边就会出现对应的形式。","x:Odat, doimiy fakt yoki jadvalmi?":"是习惯、永久性事实还是时刻表？","x:Aynan hozir yoki vaqtincha bo'layotgan ishmi?":"是正在发生的事，还是暂时的情况？","x:O'tgan ish, lekin natijasi hozir ko'rinadimi?":"是过去的动作，但结果现在仍可见吗？","x:Boshlangan va hozirgacha davom etmoqdami (muddat bilan)?":"早已开始，一直持续到现在（带一段时间）吗？","x:since va for: nuqta va chiziq":"since 和 for：点与线","x:since boshlanish nuqtasi, for esa davom etgan muddat. Ikkalasi ham hozirgacha yetib keladi.":"since 表示起点，for 表示持续了多久。两者都延续到现在。","x:nuqtadan hozirgacha: since + sana yoki payt":"从某一点到现在：since + 日期或时间点","x:muddat: for + davomiylik":"一段时间：for + 时长","x:When va while: uzun ish va uni uzgan qisqa ish":"when 和 while：长动作与打断它的短动作","x:Uzun ish: Past Continuous":"长动作：Past Continuous","x:bog'lovchi":"连接词","x:Qisqa ish: Past Simple":"短动作：Past Simple","x:Ketma-ket ishlar: har biri Past Simple":"连续的动作：每个都用 Past Simple","x:1-ish":"动作 1","x:2-ish":"动作 2","x:3-ish":"动作 3","x:Past Simple yoki Past Continuous?":"用 Past Simple 还是 Past Continuous？","x:Ish tugagan, vaqti aniq (yesterday, ago)?":"动作已结束，时间明确（yesterday, ago）吗？","x:O'sha paytda ish davom etayotgan edimi?":"当时动作正在进行吗？","x:Bir ish ikkinchisini uzdimi?":"一个动作打断了另一个动作吗？","x:Savol yoki inkor bormi?":"是疑问句或否定句吗？","x:Vaqt chizig'ida qaysi shakl qayerda":"各形式在时间轴上的位置","x:o'tgan odat: takrorlanardi, hozir yo'q":"过去的习惯：曾反复发生，现在不了","x:o'tgan, bitta aniq holat: qiyinchilik bilan eplagan":"过去某一次具体情况：费力做成了","x:ko'nikkan: hozir ham davom etadi":"已经习惯：现在也如此","x:kelajakdagi qobiliyat":"将来的能力","x:Qaysi iborani tanlash kerak?":"该选哪个表达？","x:O'tgan odat, hozir bunday emasmi?":"是过去的习惯，现在已不是这样吗？","x:Ko'nikkanmi yoki ko'nikyaptimi?":"是已经习惯，还是正在习惯？","x:Bitta aniq holatda qiyinchilik bilan eplaganmi?":"在某一次具体情况下费力做成了吗？","x:O'tgandagi umumiy qobiliyatmi?":"是过去的一般能力吗？","x:Kelajakdagi qobiliyatmi?":"是将来的能力吗？","x:Aktivdan passivga: o'rinlar almashadi":"从主动到被动：成分互换位置","x:Rangli chiziqlar: aktivdagi bo'lak passivda qayerga o'tishini ko'rsatadi.":"彩色线条显示主动句的每个成分在被动句中移到了哪里。","x:Subject (kim qildi)":"Subject（谁做的）","x:Object (nima)":"Object（做了什么）","x:Object bo'ldi Subject":"Object 变成 Subject","x:by + qilgan odam":"by + 执行者","x:be zamonni ko'rsatadi, V3 o'zgarmaydi":"be 表示时态，V3 不变","x:hozirgi":"现在","x:natija hozir":"结果可见于现在","x:jarayonda":"进行中","x:imkon yoki majburiyat":"可能或义务","x:Passiv qachon kerak?":"什么时候用被动语态？","x:Ish bajaruvchi noma'lum yoki muhim emasmi?":"执行者不明或不重要吗？","x:Natija muhimmi?":"结果重要吗？","x:Kim qilgani muhim va ma'lummi?":"是谁做的重要且已知吗？","x:Kelasi zamon: qaysi shakl?":"将来时：用哪种形式？","x:Shu paytning o'zida qaror qildingizmi?":"是你此刻当场做的决定吗？","x:Oldindan reja yoki ko'z oldingizda belgi bormi?":"是事先的计划，还是眼前能看到的迹象？","x:Kelishilgan uchrashuv yoki jadvalmi?":"是约好的会面还是时刻表？","x:Kelajakdagi paytda davom etadimi?":"在将来某一时刻会正在进行吗？","x:O'sha paytgacha tugagan bo'ladimi?":"到那时会已经完成吗？","x:Shart gaplar: vaqt va haqiqiylik":"条件句：时间与真实性","x:Chiziq: o'tgan, hozir, kelasi. Aylanalar: shart va natija qaysi paytda. Uzuq chiziqli aylana: xayoliy yoki bo'lmagan.":"横线：过去、现在、将来。圆圈：条件和结果发生的时间。虚线圆圈：假设的或没有发生的。","x:Fakt: har doim shunday":"事实：总是这样","x:Haqiqiy kelajak: bo'lishi mumkin":"真实的将来：有可能发生","x:Hozirgi xayol: shart bajarilmagan, ehtimoli kam":"对现在的假设：条件没有满足，可能性很小","x:O'tgan afsus: o'sha ish bo'lmagan, o'zgartirib bo'lmaydi":"对过去的遗憾：那件事没有发生，也无法改变","x:Qaysi turdagi shart gap?":"是哪一类条件句？","x:Fakt va doimiy qonunmi?":"是事实或恒定规律吗？","x:Haqiqiy kelajak imkoniyatmi?":"是将来真实的可能吗？","x:Hozirgi xayol yoki ehtimoli kam holatmi?":"是对现在的假设或可能性很小的情况吗？","x:O'tgan ish bo'lmagan, afsusmi?":"是过去没有发生的事，表示遗憾吗？","x:Aniqlovchi gap ot ni izohlaydi":"定语从句用来说明名词","x:Punktir ramka: ergash gap. U bosh gapning ichiga joylashadi.":"虚线框是从句，它嵌在主句里面。","x:Odam: who":"指人：who","x:Narsa: which":"指物：which","x:Egalik: whose":"所属：whose","x:Joy: where":"地点：where","x:Vergulli: qo'shimcha ma'lumot":"带逗号：补充信息","x:ot":"名词","x:ergash gap":"从句","x:bosh gap davomi":"主句的其余部分","x:qo'shimcha izoh":"补充说明","x:Qaysi so'zni tanlash kerak?":"该选哪个词？","x:Odam haqidami?":"指人吗？","x:who (yoki that)":"who（或 that）","x:Narsa yoki hayvonmi?":"指物或动物吗？","x:which (yoki that)":"which（或 that）","x:Kimningdir narsasimi?":"是某人的东西吗？","x:whose + ot":"whose + 名词","x:Joymi?":"指地点吗？","x:Vergul orasida qo'shimcha izohmi?":"是逗号之间的补充说明吗？","x:who / which (that emas)":"who / which（不能用 that）","x:Bir so'z oilasi: qo'shimcha so'z turini o'zgartiradi":"同一个词族：词缀会改变词类","x:fe'l":"动词","x:sifat":"形容词","x:ravish":"副词","x:Qo'shimchaga qarab so'z turi":"根据词尾判断词类","x:Ravish":"副词","x:Ot":"名词","x:Sifat":"形容词","x:Inkor":"否定","x:sifat + -ly":"形容词 + -ly","x:-ing va -ed: kim yoki nima qanday ta'sir qiladi":"-ing 和 -ed：谁带来影响，谁产生感受","x:-ing: ta'sir qiladi":"-ing：带来影响","x:ish qiladi yoki ta'sir qiluvchi":"正在做某事，或产生影响的","x:-ed: his qiladi":"-ed：产生感受","x:ish qilingan yoki his qilgan":"被作用的，或有所感受的","x:Sifatdosh gapni qisqartiradi":"分词可以缩短从句","x:Chizilgan bo'lak tushib qoladi.":"划掉的部分会被省略。","x:To'liq":"完整形式","x:Qisqa":"简化形式","x:tushadi":"省略","x:sifatdosh":"分词","x:bosh gap":"主句","x:Perfect sifatdosh":"完成分词","x:avval tugagan ish":"先完成的动作","x:keyingi ish":"接着发生的动作","x:Fe'ldan keyin nima keladi":"动词后面接什么","x:so'ngi fe'l -ing bo'ladi":"后面的动词加 -ing","x:so'ngi fe'l to bilan":"后面的动词带 to","x:Predlogdan keyin V-ing":"介词后接 V-ing","x:predlogdan keyin faqat -ing":"介词之后只能用 -ing","x:Modaldan keyin V1":"情态动词后接 V1","x:to ham, -ing ham yo'q":"既不用 to，也不用 -ing","x:stop: ikki xil ma'no":"stop：两种不同的意思","x:Ishni tark etdimi?":"是不再做这件事了吗？","x:Boshqa ish qilish uchun to'xtadimi?":"是停下来去做另一件事吗？","x:Artiklni tanlash yo'li":"如何选择冠词","x:Yuqoridan pastga savollarga javob bering.":"请从上到下依次回答问题。","x:Ko'plik, sanalmaydigan yoki umumiy ma'noda aytilyaptimi?":"是复数、不可数，还是泛指？","x:artiklsiz (—)":"不用冠词（—）","x:Ikkalamiz biladigan, aniq yoki yagona narsami?":"是我们都知道的、特定的或独一无二的事物吗？","x:Birinchi marta aytilyaptimi, bittasimi?":"是第一次提到、泛指其中一个吗？","x:Keyingi tovush undosh bo'lsa":"如果下一个音是辅音","x:Keyingi tovush unli bo'lsa":"如果下一个音是元音","x:in, on, at: kattadan kichikka":"in、on、at：由大到小","x:Tashqi quti eng keng ma'noni, ichkisi eng aniq nuqtani bildiradi.":"外层框表示最宽泛的含义，内层框表示最精确的点。","x:Vaqt":"时间","x:Joy":"地点","x:oy, yil, fasl, asr":"月份、年份、季节、世纪","x:kun va sana":"某天和日期","x:soat, aniq payt":"钟点、确切时刻","x:shahar, mamlakat, yopiq joy":"城市、国家、封闭空间","x:sirt":"表面","x:nuqta, manzil":"点、地点","x:in kattadan, at eng aniq":"in 最宽泛，at 最精确","x:since yoki for?":"用 since 还是 for？","x:Boshlanish nuqtasi aytilyaptimi (2015, Monday)?":"说的是起点吗（2015, Monday）？","x:Muddat aytilyaptimi (5 years, two weeks)?":"说的是一段时间吗（5 years, two weeks）？","x:Majburlik darajasi":"义务程度","x:shart emas":"不必","x:muloyim so'rov":"客气的请求","x:maslahat":"建议","x:majburiyat":"义务","x:TAQIQ":"禁止","x:Qaysi modalni tanlash kerak?":"该选哪个情态动词？","x:Majburmisiz (qoida, zarurat)?":"你是被迫必须做吗（规则、必要）？","x:Taqiqlanganmi?":"是被禁止的吗？","x:Shart emasmi?":"是不必要的吗？","x:Maslahat bermoqchimisiz?":"你想给出建议吗？","x:O'tgan pushaymonmi?":"是对过去的后悔吗？","x:Muloyim so'rovmi?":"是客气的请求吗？","x:Olmosh turlari jadvali":"代词类型表","x:Shaxs":"人称","x:3 (erkak)":"3（男）","x:3 (ayol)":"3（女）","x:3 (narsa)":"3（物）","x:Biz":"我们","x:Ular":"他们","x:Qaysi olmosh kerak?":"需要哪个代词？","x:Ish bajaruvchi, gap egasimi?":"是动作的执行者、句子的主语吗？","x:Ish unga qaratilganmi?":"动作是针对它的吗？","x:Egalik, ot bilanmi?":"表示所属，后面跟名词吗？","x:Egalik, ot yo'qmi?":"表示所属，后面不跟名词吗？","x:Bajaruvchi va qabul qiluvchi bir odammi?":"执行者和承受者是同一个人吗？","x:Gap turlarining tuzilishi":"各类句子的结构","x:To'la ramka: mustaqil gap. Punktir ramka: boshqa gapga bog'liq ergash gap.":"实线框是独立分句，虚线框是依附于其他分句的从句。","x:Simple: bitta gap":"Simple：一个分句","x:Compound: teng huquqli ikki gap":"Compound：两个平等的分句","x:Gap 1":"分句 1","x:Gap 2":"分句 2","x:Complex: bosh va ergash gap":"Complex：主句和从句","x:Bosh gap":"主句","x:ergash bog'lovchi":"从属连词","x:Ergash gap":"从句","x:Bog'lovchi so'zlar ma'no bo'yicha":"按意思分类的连接词","x:Qarama-qarshilik":"转折","x:Sabab":"原因","x:Natija":"结果","x:Qo'shish":"递进","x:Ketma-ketlik":"顺序","x:Misol va maqsad":"举例与目的"}});
const LG = () => (window.I18N ? I18N.lang() : 'uz');
const X = (s, d) => window.I18N ? I18N.t('x:' + s, null, d == null ? s : d) : (d == null ? s : d);
const TL = () => ({ uz: 'uz', en: 'uz', ru: 'ru', zh: 'zh-CN' })[LG()] || 'uz';
const E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SND = '<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
const CLS = '<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const ARW = '<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const TR = '<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h9M8.5 3v2M6 5c.5 4 3 7 6 8M11 5c-.5 4-3 7-7 9"/><path d="M13 20l4-9 4 9M14.5 17h5"/></svg>';

/* ---------- CSS ---------- */
const css = `
.gw{cursor:pointer;border-radius:5px;text-decoration:underline dotted;text-decoration-color:color-mix(in srgb,currentColor 40%,transparent);text-underline-offset:4px;transition:background .12s}
.gw:hover,.gw.on{background:hsl(var(--h,215) 80% 55%/.3);text-decoration-color:transparent}
.gsb{display:inline-grid;place-items:center;width:30px;height:30px;margin-left:8px;vertical-align:middle;border-radius:50%;border:1px solid var(--line-2);background:var(--surface-2);color:hsl(var(--h,215) 85% var(--tl,70%));padding:0}
.gsb .sv{width:17px;height:17px}
.gsb:hover,.gsb.on{border-color:hsl(var(--h,215) 85% 60%);background:hsl(var(--h,215) 60% var(--tb2,28%))}
.gzall{margin-left:10px;display:inline-flex;gap:8px;align-items:center;padding:6px 14px;border-radius:99px;border:1px solid var(--line-2);background:var(--surface);color:var(--text);font-size:15px;font-weight:600;vertical-align:middle}
.gzall:hover,.gzall.on{border-color:hsl(var(--h,215) 85% 60%)}
#gwp{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483300;width:min(580px,94vw);max-height:78vh;overflow:auto;padding:18px 20px 16px;border-radius:var(--radius);background:var(--surface);color:var(--text);border:1px solid var(--line-2);box-shadow:0 18px 60px #000a;animation:gpop .18s ease}
#gwp[hidden]{display:none}
@keyframes gpop{from{transform:translate(-50%,14px);opacity:.3}to{transform:translate(-50%,0);opacity:1}}
#gwp .wx{position:absolute;right:12px;top:12px;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--line-2);background:var(--surface-2)}
#gwp .wh{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;padding-right:40px}
#gwp .wh b{font:800 28px/1.1 var(--f-display);background:linear-gradient(90deg,var(--accent),var(--accent-2));-webkit-background-clip:text;background-clip:text;color:transparent}
#gwp .ph{color:var(--muted);font-size:18px}
#gwp .lm{color:var(--muted);font-size:15px;margin-top:2px}
#gwp .ba{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 4px}
#gwp .ba button{display:inline-flex;gap:7px;align-items:center;padding:8px 14px;border-radius:99px;border:1px solid var(--line-2);background:var(--surface-2);font-size:16px;font-weight:600}
#gwp .ba button:hover{border-color:var(--accent)}
#gwp .tt{font-size:26px;font-weight:700;margin:10px 0 2px}
#gwp .al{display:grid;gap:4px;margin:6px 0;font-size:17px;color:var(--text-2)}
#gwp .al i{font-style:normal;color:var(--muted);margin-right:6px;font-size:14px}
#gwp .df{margin:8px 0;padding:10px 12px;border-radius:12px;background:var(--bg-2);border:1px solid var(--line);font-size:17px;color:var(--text-2)}
#gwp h6{margin:12px 0 6px;font-size:14px;color:var(--muted);font-weight:700}
#gwp .ch{display:flex;flex-wrap:wrap;gap:6px}
#gwp .ch button{padding:5px 12px;border-radius:99px;border:1px solid var(--line-2);background:var(--surface-2);font-size:16px}
#gwp .ch button:hover{border-color:var(--accent);color:var(--accent)}
#gwp .sn{margin-top:12px;padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--ok) 10%,transparent);font-style:italic}
#gwp .sn .st{margin-top:6px;font-style:normal;color:var(--text-2)}
#gwp .ld{color:var(--muted)}
.gx{margin:12px 0 22px;padding:16px 18px;border-radius:var(--radius-sm);background:var(--surface);border:1px solid var(--line-2)}
.gx h5{margin:0 0 12px;font-size:18px;color:hsl(var(--h) 85% var(--tl))}
.gx .gwh{color:var(--muted);font-size:16px;margin:-6px 0 12px}
.gzdl{display:grid;gap:10px}
.gzs{display:grid;grid-template-columns:minmax(0,1.1fr) 26px minmax(0,1fr);gap:10px;align-items:center}
.gzq{padding:10px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line-2)}
.gza{display:grid;place-items:center;color:hsl(var(--h) 85% var(--tl))}
.gzr{padding:10px 14px;border-radius:12px;background:hsl(calc(var(--h) + var(--o)) 85% 72%);color:#0b0d14}
.gzr b{display:block;font-size:18px}
.gzr i{font-size:16px;opacity:.88}
.gzr .gsb{background:#ffffff66;border-color:#0003;color:#0b0d14;width:26px;height:26px}
.gzcl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:12px}
.gzc2{border-radius:14px;border:1px solid var(--line-2);overflow:hidden;background:var(--surface-2)}
.gzch{padding:9px 14px;font-weight:800;color:#0b0d14;background:hsl(calc(var(--h) + var(--o)) 85% 72%)}
.gzchips{display:flex;flex-wrap:wrap;gap:6px;padding:12px 14px 4px}
.gzchips>span{padding:4px 11px;border-radius:99px;background:hsl(calc(var(--h) + var(--o)) 60% var(--tb2));border:1px solid hsl(calc(var(--h) + var(--o)) 70% 50%/.5);font-size:16px}
.gzcn2{padding:4px 14px 0;color:var(--muted);font-size:15px}
.gzce{margin:8px 14px 12px;padding:6px 10px;border-radius:10px;background:color-mix(in srgb,var(--ok) 12%,transparent);color:var(--ok);font-style:italic;font-size:16px}
.gzbr{margin:0 0 14px}
.gzbn{font-weight:700;margin-bottom:6px}
.gzb{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start}
.gzbs{display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center}
.gzbs .t{padding:8px 13px;border-radius:12px;font-weight:700;font-size:18px;color:#0b0d14;background:hsl(calc(var(--h) + var(--o)) 85% 72%)}
.gzbs .l{font-size:13.5px;color:var(--muted);max-width:150px;line-height:1.25}
.gzbs.d .t{background:transparent;color:var(--text);border:2px dashed hsl(calc(var(--h) + var(--o)) 85% 62%)}
.gzbs.s .t{text-decoration:line-through;opacity:.5;background:var(--surface-2);color:var(--text)}
.gzbs.c .t{background:transparent;color:var(--text);padding:8px 2px}
.gzaxl{display:flex;justify-content:space-between;color:var(--muted);font-size:14px;margin:0 0 2px}
.gzcr{padding:8px 0;border-top:1px solid var(--line)}
.gzcr:first-of-type{border-top:0}
.gzcrn{display:flex;gap:10px;flex-wrap:wrap;align-items:baseline}
.gzcrn b{font-size:17px}
.gzcrn span{color:var(--muted);font-size:15px}
.gzsvg{display:block;width:100%;height:auto;max-height:54px}
.gzsvg .a0{stroke:var(--line-2);stroke-width:3}
.gzsvg .nw{stroke:var(--text);opacity:.45;stroke-width:2}
.gzsvg .bd{fill:hsl(var(--h) 85% 58%/.28)}
.gzsvg .c1{fill:hsl(var(--h) 90% 62%);stroke:var(--surface);stroke-width:3}
.gzsvg .c2{fill:hsl(calc(var(--h) + 90) 85% 64%);stroke:var(--surface);stroke-width:3}
.gzsvg .un{fill:var(--surface);stroke-width:3;stroke-dasharray:4 3}
.gzsvg .c1.un{stroke:hsl(var(--h) 90% 62%)}
.gzsvg .c2.un{stroke:hsl(calc(var(--h) + 90) 85% 64%)}
.gzsvg .xx{stroke:var(--bad);stroke-width:3;stroke-linecap:round}
.gzsvg .ar{stroke:var(--muted);stroke-width:2.5}
.gzsvg .ah{fill:var(--muted)}
.gzcnote{color:var(--muted);font-size:15px;margin-top:2px}
.gzleg{display:flex;gap:16px;flex-wrap:wrap;margin-top:10px;color:var(--muted);font-size:15px}
.gzleg i{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;margin-right:6px}
.gzleg .k1{background:hsl(var(--h) 90% 62%)}
.gzleg .k2{background:hsl(calc(var(--h) + 90) 85% 64%)}
.gzleg .k3{border:2px dashed var(--muted)}
.gzsw .gzsr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.gzsw .gzsr>div{text-align:center}
.gzsw .gzsl{width:100%;height:78px;display:block}
.gzsw .gzsr .gzbs{width:100%}
.gzsw .gzbs .t{width:100%}
.gzsc{position:relative;height:178px;margin:6px 58px 4px}
.gzbar{position:absolute;left:0;right:0;top:82px;height:14px;border-radius:14px;background:linear-gradient(90deg,hsl(150 70% 50%),hsl(55 85% 55%),hsl(28 90% 55%),hsl(355 80% 58%))}
.gzm{position:absolute;width:128px;transform:translateX(-50%);text-align:center;line-height:1.25}
.gzm:before{content:"";position:absolute;left:50%;width:2px;background:var(--text);opacity:.4;transform:translateX(-1px)}
.gzm.up{top:0}.gzm.up:before{top:56px;height:26px}
.gzm.dn{top:104px;padding-top:26px}.gzm.dn:before{top:0;height:26px}
.gzm b{display:block;font-size:17px}
.gzm i{font-style:normal;color:var(--muted);font-size:14px}
.gzm.up .gzmt{height:56px;display:flex;flex-direction:column;justify-content:flex-end}
.gzsa{display:flex;justify-content:space-between;color:var(--muted);font-size:14px;margin:0 58px}
.gzns{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:14px}
.gznb{padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--line)}
.gznt{font-weight:800;margin-bottom:8px}
.gznh{color:var(--muted);font-size:14.5px;margin-top:8px}
.gzn{margin:0;padding:10px 12px 12px;border-radius:14px;border:2px solid hsl(calc(var(--h) + var(--o)) 80% 58%);background:hsl(calc(var(--h) + var(--o)) 60% 50%/.12)}
.gzn .gzn{margin-top:10px}
.gzh{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
.gzh b{font-size:20px;color:hsl(calc(var(--h) + var(--o)) 85% var(--tl))}
.gzh span{color:var(--muted);font-size:15px}
.gze{color:var(--ok);font-style:italic;font-size:16px;margin-top:2px}
.gztw{overflow-x:auto}
.gzt{border-collapse:separate;border-spacing:0 4px;min-width:560px;width:100%;font-size:17px}
.gzt th{padding:8px 10px;text-align:left;font-size:14.5px;color:#0b0d14;background:hsl(calc(var(--h) + var(--o)) 85% 72%);white-space:nowrap}
.gzt th:first-child{border-radius:10px 0 0 10px}.gzt th:last-child{border-radius:0 10px 10px 0}
.gzt td{padding:7px 10px;background:var(--surface-2)}
.gzt td:first-child{font-weight:800;border-radius:10px 0 0 10px;color:hsl(var(--h) 85% var(--tl))}
.gzt td:last-child{border-radius:0 10px 10px 0}
@media(max-width:640px){.gzs{grid-template-columns:1fr}.gza{transform:rotate(90deg);height:18px}.gzsc{margin:6px 44px 4px}.gzsa{margin:0 44px}.gzm{width:104px}.gzbs .t{font-size:16px}}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---------- ovoz ---------- */
let tok = 0, aud = null;
if (window.speechSynthesis) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) {} }
const speech = t => String(t).replace(/\([^)]*\)/g, ' ').replace(/[✗✓→]/g, ' ').replace(/_{2,}/g, ' ... ').replace(/\s+\/\s+/g, '. ').replace(/—/g, ',').replace(/\s+/g, ' ').trim();
function stopAll() {
  tok++;
  try { speechSynthesis.cancel(); } catch (e) {}
  if (aud) { try { aud.pause(); } catch (e) {} aud = null; }
  document.querySelectorAll('.gsb.on,.gzall.on').forEach(x => x.classList.remove('on'));
}
function pickV() {
  const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  const en = vs.filter(v => /^en[-_]/i.test(v.lang));
  return en.find(v => /natural|google us|aria|jenny|samantha/i.test(v.name)) || en.find(v => /en[-_]US/i.test(v.lang)) || en[0] || null;
}
function sayP(t, slow, url) {
  return new Promise(res => {
    const play = src => {
      const a = new Audio(src); aud = a; a.playbackRate = slow ? .75 : 1;
      a.onended = a.onerror = () => res();
      a.play().catch(() => { res(); if (window.toast) toast(X("Ovoz chiqmadi. Brauzer ovozga ruxsat bermagan bo'lishi mumkin.")); });
    };
    if (url) return play(url);
    const v = pickV();
    if (v) {
      const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = slow ? .7 : .95;
      u.onend = u.onerror = () => res(); speechSynthesis.speak(u); return;
    }
    play('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=' + encodeURIComponent(t.slice(0, 190)));
  });
}
async function say(t, slow, url, btn) {
  stopAll(); const my = tok; if (btn) btn.classList.add('on');
  await sayP(t, slow, url);
  if (tok === my && btn) btn.classList.remove('on');
}
async function sayAll(list, btn) {
  stopAll(); const my = tok; btn.classList.add('on');
  for (const t of list) { if (tok !== my) return; await sayP(t); await new Promise(r => setTimeout(r, 350)); }
  if (tok === my) btn.classList.remove('on');
}

/* ---------- so'zlarni bosiladigan qilish ---------- */
const SKIP = { V: 1, S: 1, O: 1 };
function tw(t) {
  return String(t).split(/(\([^)]*\))/).map(seg => {
    if (seg[0] === '(' && seg.slice(-1) === ')') return E(seg);
    return seg.split(/([A-Za-z][A-Za-z'’]*(?![A-Za-z0-9]))/).map((p, i) =>
      i % 2 && !SKIP[p] ? '<span class="gw" tabindex="0" role="button">' + E(p) + '</span>' : E(p)).join('');
  }).join('');
}
function spk(s) { return '<button class="gsb" data-s="' + E(s) + '" aria-label="' + E(X('Tinglash')) + '" title="' + E(X('Tinglash')) + '">' + SND + '</button>'; }
function rich(t) {
  const s = speech(t);
  return '<span class="gsx" data-t="' + E(s) + '">' + tw(t) + '</span>' + (s ? spk(s) : '');
}
function fillAns(front, ans) {
  const parts = String(ans).split(/\s*\/\s*/), n = (front.match(/_{3,}/g) || []).length;
  let i = 0;
  return front.replace(/_{3,}/g, () => (n === parts.length ? parts[i++] : parts.join(' ')));
}
function listenAll(ti) {
  return '<button class="gzall" data-all="' + ti + '" title="' + E(X('Barcha misollarni ketma-ket tinglash')) + '">' + SND + ' ' + E(X('Barcha misollarni tinglash')) + '</button>';
}

/* ---------- lug'at oynasi ---------- */
const LS = 'g16dict3'; let C = {};
try { C = JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) {}
const save = () => { try { const k = Object.keys(C); if (k.length > 600) k.slice(0, 150).forEach(x => delete C[x]); localStorage.setItem(LS, JSON.stringify(C)); } catch (e) {} };
const POS = { noun: 'ot', verb: "fe'l", adjective: 'sifat', adverb: 'ravish', pronoun: 'olmosh', preposition: 'predlog', conjunction: "bog'lovchi", interjection: 'undov', article: 'artikl', determiner: 'aniqlovchi', exclamation: 'undov', numeral: 'son', abbreviation: 'qisqartma' };
const pn = p => POS[p] ? X('pos:' + p, POS[p]) : p;
const cands = w => {
  const a = [w], add = x => { if (x.length > 1 && !a.includes(x)) a.push(x); };
  if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/(es|ed)$/.test(w)) add(w.slice(0, -2));
  if (/(s|d)$/.test(w)) add(w.slice(0, -1));
  if (/ing$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(w)) add(w.slice(0, -4)); }
  if (/(.)\1ed$/.test(w)) add(w.slice(0, -3));
  if (/n't$/.test(w)) add(w.slice(0, -3));
  if (/'s$/.test(w)) add(w.slice(0, -2));
  return a;
};
async function gt(q) {
  const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' + TL() + '&dt=t&dt=bd&dt=ss&dt=md&q=' + encodeURIComponent(q));
  if (!r.ok) throw 0;
  const j = await r.json();
  const o = { t: (j[0] || []).map(x => (x && x[0]) || '').join(''), alts: [], syn: [], def: '' };
  (j[1] || []).forEach(b => o.alts.push([b[0], (b[1] || []).slice(0, 5)]));
  const seen = {};
  (j[11] || []).forEach(b => (b[1] || []).forEach(s => (s[0] || []).forEach(x => {
    if (!seen[x] && x.toLowerCase() !== q.toLowerCase()) { seen[x] = 1; o.syn.push(x); }
  })));
  o.syn = o.syn.slice(0, 10);
  try { o.def = j[12][0][1][0][0] || ''; } catch (e) {}
  return o;
}
async function dict(w) {
  for (const c of cands(w)) {
    try {
      const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(c));
      if (!r.ok) continue;
      const j = await r.json(), ph = [], au = [];
      j.forEach(e => (e.phonetics || []).forEach(p => { if (p.text) ph.push(p.text); if (p.audio) au.push(p.audio); }));
      let def = ''; try { def = j[0].meanings[0].definitions[0].definition; } catch (e) {}
      return { ph: ph[0] || j[0].phonetic || '', au: au.find(x => /-us\./.test(x)) || au[0] || '', def, lemma: c };
    } catch (e) {}
  }
  return {};
}
async function look(w) {
  const k0 = w.toLowerCase().replace(/’/g, "'"), k = k0, ck = (LG() === 'uz' ? '' : LG() + ':') + k0;
  if (C[ck]) return C[ck];
  const [d, g] = await Promise.all([dict(k), gt(k).catch(() => null)]);
  const o = { t: g ? g.t : '', alts: g ? g.alts : [], syn: g ? g.syn : [], def: (g && g.def) || d.def || '', ph: d.ph || '', au: d.au || '', lemma: d.lemma && d.lemma !== k ? d.lemma : '' };
  if (!o.t) {
    try { const r = await (await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(k) + '&langpair=en|' + TL())).json(); if (r.responseStatus == 200 && !/MYMEMORY/i.test(r.responseData.translatedText)) o.t = r.responseData.translatedText; } catch (e) {}
  }
  if (!o.syn.length) {
    const l = o.lemma || k;
    if (l !== k) { try { const g2 = await gt(l); o.syn = g2.syn; if (!o.alts.length) o.alts = g2.alts; } catch (e) {} }
    if (!o.syn.length) { try { const r = await (await fetch('https://api.datamuse.com/words?rel_syn=' + encodeURIComponent(l) + '&max=8')).json(); o.syn = r.map(x => x.word); } catch (e) {} }
  }
  if (k.length > 3 && /(ed|ing|ies|es|s)$/.test(k)) {
    for (const c of cands(k).slice(1)) {
      try {
        const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(c));
        if (!r.ok) continue;
        const g2 = await gt(c).catch(() => null);
        if (g2 && g2.t && g2.t.toLowerCase() !== (o.t || '').toLowerCase()) o.base = { w: c, t: g2.t, alts: g2.alts, syn: g2.syn };
        break;
      } catch (e) {}
    }
  }
  if (LG() === 'en') { o.t = ''; o.alts = []; delete o.base; }
  if (o.t || o.syn.length || o.def) { C[ck] = o; save(); }
  return o;
}
async function trSent(s) {
  const k = 'S:' + (LG() === 'uz' ? '' : LG() + ':') + s;
  if (C[k]) return C[k];
  const g = await gt(s); C[k] = g.t; save(); return g.t;
}

const pop = document.createElement('div'); pop.id = 'gwp'; pop.hidden = true;
pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', X("So'z lug'ati"));
document.addEventListener('DOMContentLoaded', () => document.body.appendChild(pop));
if (document.body) document.body.appendChild(pop);
let curW = null, curSent = '', curData = null, markEl = null;

function render(w, d) {
  const alts = d.alts.map(a => '<div><i>' + E(pn(a[0])) + '</i>' + E(a[1].join(', ')) + '</div>').join('');
  const syn = d.syn.length ? '<h6>' + E(X("Sinonimlar (bosing, ularni ham ko'ring)")) + '</h6><div class="ch">' + d.syn.map(x => '<button data-gs="' + E(x) + '">' + E(x) + '</button>').join('') + '</div>' : '';
  const bs = d.base ? '<h6>' + E(X('Asosiy shakli:')) + ' ' + E(d.base.w) + '</h6><div class="tt" style="font-size:22px">' + E(d.base.t) + '</div>' +
    (d.base.alts.length ? '<div class="al">' + d.base.alts.map(a => '<div><i>' + E(pn(a[0])) + '</i>' + E(a[1].join(', ')) + '</div>').join('') + '</div>' : '') +
    (d.base.syn.length ? '<div class="ch">' + d.base.syn.map(x => '<button data-gs="' + E(x) + '">' + E(x) + '</button>').join('') + '</div>' : '') : '';
  pop.innerHTML = '<button class="wx" aria-label="' + E(X('Yopish')) + '">' + CLS + '</button>' +
    '<div class="wh"><b>' + E(w) + '</b><span class="ph">' + E(d.ph || '') + '</span></div>' +
    (d.lemma ? '<div class="lm">' + E(X('Asosiy shakli:')) + ' <b>' + E(d.lemma) + '</b></div>' : '') +
    '<div class="ba"><button data-ga="w">' + SND + ' ' + E(X("So'z")) + '</button><button data-ga="ws">' + SND + ' ' + E(X('Sekin')) + '</button>' +
    (curSent ? '<button data-ga="s">' + SND + ' ' + E(X('Butun gap')) + '</button>' : '') + '</div>' +
    (d.t ? '<div class="tt">' + E(d.t) + '</div>' : (LG() === 'en' ? '' : '<div class="tt"><span class="ld">' + E(X('Tarjima topilmadi (internet kerak)')) + '</span></div>')) +
    (alts ? '<div class="al">' + alts + '</div>' : '') +
    (d.def ? '<div class="df">' + E(d.def) + '</div>' : '') + syn + bs +
    (curSent ? '<div class="sn"><div>' + E(curSent) + '</div>' + (LG() === 'en' ? '' : '<div class="st" id="gst"><button class="gzall" data-ga="tr">' + TR + ' ' + E(X('Gapni tarjima qilish')) + '</button></div>') + '</div>' : '');
}
async function openW(el, word) {
  const w = word || el.textContent;
  if (el) {
    document.querySelectorAll('.gw.on').forEach(x => x.classList.remove('on')); el.classList.add('on'); markEl = el;
    const box = el.closest('[data-t]');
    curSent = box ? box.dataset.t : speech((el.closest('.fr,.e,.ex,.gzq,.gzr,.gzbs,.gzchips,td') || el.parentElement).textContent);
    if (curSent.length > 220 || curSent.split(/\s+/).length < 2) curSent = '';
    const hue = getComputedStyle(el).getPropertyValue('--h') || (el.closest('[style*="--h"]') && getComputedStyle(el.closest('[style*="--h"]')).getPropertyValue('--h'));
    if (hue) pop.style.setProperty('--h', hue);
  }
  curW = w; pop.hidden = false;
  pop.innerHTML = '<button class="wx" aria-label="' + E(X('Yopish')) + '">' + CLS + '</button><div class="wh"><b>' + E(w) + '</b></div><div class="ld" style="margin-top:10px">' + E(X('Qidirilmoqda...')) + '</div>';
  const d = await look(w); if (curW !== w) return;
  curData = d; render(w, d);
  if (!d.au && !pickV() && !window.speechSynthesis) { /* faqat google audio ishlaydi */ }
}
function closeW() { pop.hidden = true; document.querySelectorAll('.gw.on').forEach(x => x.classList.remove('on')); stopAll(); }

document.addEventListener('click', e => {
  const t = e.target;
  const b = t.closest('.gsb'); if (b) { e.stopPropagation(); say(b.dataset.s, false, '', b); return; }
  const all = t.closest('.gzall[data-all]');
  if (all) {
    if (all.classList.contains('on')) { stopAll(); return; }
    const T0 = window.T[+all.dataset.all], l = [];
    T0.r.forEach(r => l.push(speech(r[1]))); T0.x.forEach(x => l.push(speech(x[1])));
    sayAll(l.filter(Boolean), all); return;
  }
  const w = t.closest('.gw');
  if (w) { if (w.classList.contains('on') && !pop.hidden) closeW(); else openW(w); return; }
  const a = t.closest('#gwp [data-ga]');
  if (a) {
    const k = a.dataset.ga;
    if (k === 'w') say(curW, false, curData && curData.au, a);
    else if (k === 'ws') say(curW, true, '', a);
    else if (k === 's') say(curSent, false, '', a);
    else if (k === 'tr') {
      const box = document.getElementById('gst'); box.innerHTML = '<span class="ld">' + E(X('Tarjima qilinmoqda...')) + '</span>';
      trSent(curSent).then(x => { box.textContent = x; }).catch(() => { box.innerHTML = '<span class="ld">' + E(X('Tarjima olinmadi (internet kerak)')) + '</span>'; });
    }
    return;
  }
  const sy = t.closest('#gwp [data-gs]'); if (sy) { openW(null, sy.dataset.gs); return; }
  if (t.closest('#gwp .wx')) { closeW(); return; }
  if (!t.closest('#gwp')) closeW();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeW();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('gw')) { e.preventDefault(); e.target.click(); }
});
window.addEventListener('hashchange', () => { closeW(); });
if (window.I18N) I18N.on(() => { closeW(); pop.setAttribute('aria-label', X("So'z lug'ati")); });

/* ---------- chizmalar ---------- */
function decH(d) {
  return '<div class="gzdl">' + d.i.map((r, i) => '<div class="gzs"><div class="gzq">' + E(r[0]) + '</div><div class="gza">' + ARW +
    '</div><div class="gzr" style="--o:' + (i * 38) + '"><b>' + tw(r[1]) + '</b><i>' + rich(r[2]) + '</i></div></div>').join('') + '</div>';
}
function colsH(d) {
  return '<div class="gzcl">' + d.i.map((c, i) => '<div class="gzc2" style="--o:' + (i * 42) + '"><div class="gzch">' + E(c[0]) + '</div><div class="gzchips">' +
    c[1].map(x => '<span>' + tw(x) + '</span>').join('') + '</div>' + (c[2] ? '<div class="gzcn2">' + E(c[2]) + '</div>' : '') +
    (c[3] ? '<div class="gzce">' + rich(c[3]) + '</div>' : '') + '</div>').join('') + '</div>';
}
function blocksH(d) {
  return d.i.map(r => {
    const full = r[1].filter(s => s[2] !== 3).map(s => s[0]).join(' ').replace(/\s+([,.])/g, '$1');
    return '<div class="gzbr">' + (r[0] ? '<div class="gzbn">' + E(r[0]) + '</div>' : '') + '<div class="gzb">' +
      r[1].map((s, i) => '<div class="gzbs' + (s[2] === 1 ? ' c' : s[2] === 2 ? ' d' : s[2] === 3 ? ' s' : '') + '" style="--o:' + (i * 55) + '"><span class="t">' + tw(s[0]) + '</span><span class="l">' + E(s[1] || '') + '</span></div>').join('') +
      spk(full) + '</div></div>';
  }).join('');
}
function condH(d, ix) {
  const ax = '<div class="gzaxl"><span>' + E(X("o'tgan")) + '</span><span>' + E(X('hozir')) + '</span><span>' + E(X('kelasi')) + '</span></div>';
  const rows = d.i.map(r => {
    const [nm, fo, ty, c, rr, real, note] = r, x1 = c * 6.8, x2 = rr * 6.8, dir = x2 >= x1 ? 1 : -1;
    let s = '<svg viewBox="0 0 680 44" class="gzsvg" aria-hidden="true"><line class="a0" x1="0" y1="22" x2="680" y2="22"/><line class="nw" x1="340" y1="4" x2="340" y2="40"/>';
    if (ty === 'span') {
      s += '<rect class="bd" x="20" y="14" width="640" height="16" rx="8"/>';
      for (let i = 1; i < 10; i++) s += '<circle class="' + (i % 2 ? 'c1' : 'c2') + '" cx="' + (i * 68) + '" cy="22" r="8"/>';
    } else {
      s += '<line class="ar" x1="' + (x1 + 13 * dir) + '" y1="22" x2="' + (x2 - 20 * dir) + '" y2="22"/><path class="ah" d="M' + (x2 - 22 * dir) + ' 14 L' + (x2 - 10 * dir) + ' 22 L' + (x2 - 22 * dir) + ' 30z"/>';
      const un = real ? '' : ' un';
      s += '<circle class="c1' + un + '" cx="' + x1 + '" cy="22" r="11"/><circle class="c2' + un + '" cx="' + x2 + '" cy="22" r="11"/>';
      if (real === -1) s += '<path class="xx" d="M' + (x1 - 5) + ' 17L' + (x1 + 5) + ' 27M' + (x1 + 5) + ' 17L' + (x1 - 5) + ' 27"/>';
    }
    return '<div class="gzcr"><div class="gzcrn"><b>' + E(nm) + '</b><span>' + tw(fo) + '</span></div>' + s + '</svg><div class="gzcnote">' + E(note) + '</div></div>';
  }).join('');
  return ax + rows + '<div class="gzleg"><span><i class="k1"></i>' + E(X("shart (if bo'lagi)")) + '</span><span><i class="k2"></i>' + E(X('natija')) + '</span><span><i class="k3"></i>' + E(X("xayoliy yoki bo'lmagan")) + '</span></div>';
}
function swapH(d) {
  const row = (a, tag) => '<div class="gzsr">' + a.map((s, i) => '<div><div class="gzbs" style="--o:' + (i * 60) + '"><span class="t">' + tw(s[0]) + '</span><span class="l">' + E(s[1]) + '</span></div></div>').join('') + '</div>';
  const lines = '<svg class="gzsl" viewBox="0 0 100 78" preserveAspectRatio="none" aria-hidden="true">' +
    '<line x1="16.7" y1="4" x2="83.3" y2="74" style="stroke:hsl(var(--h) 85% 62%);stroke-width:3;vector-effect:non-scaling-stroke"/>' +
    '<line x1="50" y1="4" x2="50" y2="74" style="stroke:hsl(calc(var(--h) + 60) 85% 62%);stroke-width:3;vector-effect:non-scaling-stroke"/>' +
    '<line x1="83.3" y1="4" x2="16.7" y2="74" style="stroke:hsl(calc(var(--h) + 120) 85% 62%);stroke-width:3;vector-effect:non-scaling-stroke"/></svg>';
  return '<div class="gzsw"><div class="gzbn">' + E(X('Aktiv')) + '</div>' + row(d.a) + lines + '<div class="gzbn">' + E(X('Passiv')) + '</div>' + row(d.p) +
    '<div class="gze" style="margin-top:12px">' + rich(d.ea) + '<br>' + rich(d.ep) + '</div></div>';
}
function scaleH(d) {
  const pos = [6, 27, 50, 74, 95];
  const m = d.i.map((x, i) => '<div class="gzm ' + (i % 2 ? 'dn' : 'up') + '" style="left:' + pos[i] + '%">' + (i % 2 ? '' : '<div class="gzmt">') + '<b>' + tw(x[0]) + '</b><i>' + E(x[1]) + '</i>' + (i % 2 ? '' : '</div>') + '</div>').join('');
  return '<div class="gzsc"><div class="gzbar"></div>' + m + '</div><div class="gzsa"><span>' + E(X('erkin, ixtiyoriy')) + '</span><span>' + E(X("qat'iy, majburiy")) + '</span></div>';
}
function nestH(d) {
  return '<div class="gzns">' + d.i.map(([t, lv, hint]) => {
    let h = '';
    for (let i = lv.length - 1; i >= 0; i--) {
      const [k, m, e] = lv[i];
      h = '<div class="gzn" style="--o:' + (i * 45) + '"><div class="gzh"><b>' + E(k) + '</b><span>' + E(m) + '</span></div><div class="gze">' + rich(e) + '</div>' + h + '</div>';
    }
    return '<div class="gznb"><div class="gznt">' + E(t) + '</div>' + h + '<div class="gznh">' + E(hint) + '</div></div>';
  }).join('') + '</div>';
}
function tableH(d) {
  return '<div class="gztw"><table class="gzt"><thead><tr>' + d.h.map((x, i) => '<th style="--o:' + (i * 40) + '">' + E(x) + '</th>').join('') + '</tr></thead><tbody>' +
    d.r.map(r => '<tr>' + r.map(c => '<td>' + tw(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}
function tlH(d) { return typeof tlHtml === 'function' ? tlHtml(d.i) : ''; }
const R = { dec: decH, cols: colsH, blocks: blocksH, cond: condH, swap: swapH, scale: scaleH, nest: nestH, table: tableH, tl: tlH };

/* ---------- har mavzu uchun ma'lumot ---------- */
const G = [
/* 0 Present */
[
 { k: 'dec', t: 'Qaysi zamonni tanlash kerak?', w: 'Savolga javob bering, o\'ng tomonda kerakli shakl chiqadi.', i: [
   ['Odat, doimiy fakt yoki jadvalmi?', 'Present Simple', 'She works in a bank.'],
   ['Aynan hozir yoki vaqtincha bo\'layotgan ishmi?', 'Present Continuous', 'I am working now.'],
   ['O\'tgan ish, lekin natijasi hozir ko\'rinadimi?', 'Present Perfect', 'I have lost my keys.'],
   ['Boshlangan va hozirgacha davom etmoqdami (muddat bilan)?', 'Present Perfect Continuous', 'I have been waiting for two hours.']] },
 { k: 'tl', t: 'since va for: nuqta va chiziq', w: 'since boshlanish nuqtasi, for esa davom etgan muddat. Ikkalasi ham hozirgacha yetib keladi.', i: [
   ['since 2019', [20], [[20, 50]], 'nuqtadan hozirgacha: since + sana yoki payt'],
   ['for five years', [], [[20, 50]], 'muddat: for + davomiylik']] }
],
/* 1 Past */
[
 { k: 'blocks', t: 'When va while: uzun ish va uni uzgan qisqa ish', i: [
   ['', [['I was cooking', 'Uzun ish: Past Continuous', 0], ['when', 'bog\'lovchi', 1], ['the phone rang', 'Qisqa ish: Past Simple', 0]]],
   ['', [['While I was reading', 'Uzun ish: Past Continuous', 0], [',', '', 1], ['he came in', 'Qisqa ish: Past Simple', 0]]]] },
 { k: 'blocks', t: 'Ketma-ket ishlar: har biri Past Simple', i: [
   ['', [['He opened the door', '1-ish', 0], [',', '', 1], ['looked around', '2-ish', 0], ['and', '', 1], ['went out', '3-ish', 0]]]] },
 { k: 'dec', t: 'Past Simple yoki Past Continuous?', i: [
   ['Ish tugagan, vaqti aniq (yesterday, ago)?', 'Past Simple', 'I visited Samarkand last year.'],
   ['O\'sha paytda ish davom etayotgan edimi?', 'Past Continuous', 'At 8 pm yesterday I was watching TV.'],
   ['Bir ish ikkinchisini uzdimi?', 'was V-ing + when + V2', 'I was cooking when she called.'],
   ['Savol yoki inkor bormi?', 'did + V1', 'Did you see him? I did not go.']] }
],
/* 2 Used to */
[
 { k: 'tl', t: 'Vaqt chizig\'ida qaysi shakl qayerda', i: [
   ['used to', [8, 18, 30, 42], [], 'o\'tgan odat: takrorlanardi, hozir yo\'q'],
   ['managed to', [34], [], 'o\'tgan, bitta aniq holat: qiyinchilik bilan eplagan'],
   ['be used to', [], [[30, 60]], 'ko\'nikkan: hozir ham davom etadi'],
   ['will be able to', [78], [], 'kelajakdagi qobiliyat']] },
 { k: 'dec', t: 'Qaysi iborani tanlash kerak?', i: [
   ['O\'tgan odat, hozir bunday emasmi?', 'used to + V1', 'I used to play chess every day.'],
   ['Ko\'nikkanmi yoki ko\'nikyaptimi?', 'be / get used to + V-ing', 'I am used to getting up early.'],
   ['Bitta aniq holatda qiyinchilik bilan eplaganmi?', 'managed to + V1', 'I managed to catch the bus.'],
   ['O\'tgandagi umumiy qobiliyatmi?', 'could + V1', 'He could swim at five.'],
   ['Kelajakdagi qobiliyatmi?', 'will be able to + V1', 'You will be able to speak English.']] }
],
/* 3 Passive */
[
 { k: 'swap', t: 'Aktivdan passivga: o\'rinlar almashadi', w: 'Rangli chiziqlar: aktivdagi bo\'lak passivda qayerga o\'tishini ko\'rsatadi.',
   a: [['The chef', 'Subject (kim qildi)'], ['cooked', 'V2'], ['the meal', 'Object (nima)']],
   p: [['The meal', 'Object bo\'ldi Subject'], ['was cooked', 'be + V3'], ['by the chef', 'by + qilgan odam']],
   ea: 'The chef cooked the meal.', ep: 'The meal was cooked by the chef.' },
 { k: 'cols', t: 'be zamonni ko\'rsatadi, V3 o\'zgarmaydi', i: [
   ['Present', ['am / is / are + V3'], 'hozirgi', 'The letter is written.'],
   ['Past', ['was / were + V3'], 'o\'tgan', 'The letter was written.'],
   ['Perfect', ['has / have been + V3'], 'natija hozir', 'It has been finished.'],
   ['Continuous', ['is / are being + V3'], 'jarayonda', 'The bridge is being built.'],
   ['Modal', ['can / must + be + V3'], 'imkon yoki majburiyat', 'It must be submitted.']] },
 { k: 'dec', t: 'Passiv qachon kerak?', i: [
   ['Ish bajaruvchi noma\'lum yoki muhim emasmi?', 'Passive', 'The window was broken.'],
   ['Natija muhimmi?', 'Passive', 'English is spoken all over the world.'],
   ['Kim qilgani muhim va ma\'lummi?', 'Active', 'The chef cooked the meal.']] }
],
/* 4 Future */
[
 { k: 'dec', t: 'Kelasi zamon: qaysi shakl?', i: [
   ['Shu paytning o\'zida qaror qildingizmi?', 'will + V1', 'I will help you.'],
   ['Oldindan reja yoki ko\'z oldingizda belgi bormi?', 'am / is / are going to + V1', 'Look at the clouds! It is going to rain.'],
   ['Kelishilgan uchrashuv yoki jadvalmi?', 'Present Continuous / Simple', 'The train leaves at 9.'],
   ['Kelajakdagi paytda davom etadimi?', 'will be + V-ing', 'This time tomorrow I will be flying.'],
   ['O\'sha paytgacha tugagan bo\'ladimi?', 'will have + V3', 'By 2030 I will have graduated.']] }
],
/* 5 Conditionals */
[
 { k: 'cond', t: 'Shart gaplar: vaqt va haqiqiylik', w: 'Chiziq: o\'tgan, hozir, kelasi. Aylanalar: shart va natija qaysi paytda. Uzuq chiziqli aylana: xayoliy yoki bo\'lmagan.', i: [
   ['Zero', 'If + Present, Present', 'span', 0, 0, 1, 'Fakt: har doim shunday'],
   ['1st', 'If + Present, will + V1', 'pt', 56, 80, 1, 'Haqiqiy kelajak: bo\'lishi mumkin'],
   ['2nd', 'If + Past, would + V1', 'pt', 50, 66, 0, 'Hozirgi xayol: shart bajarilmagan, ehtimoli kam'],
   ['3rd', 'If + Past Perfect, would have + V3', 'pt', 16, 30, -1, 'O\'tgan afsus: o\'sha ish bo\'lmagan, o\'zgartirib bo\'lmaydi']] },
 { k: 'dec', t: 'Qaysi turdagi shart gap?', i: [
   ['Fakt va doimiy qonunmi?', 'Zero: If + Present, Present', 'If you heat ice, it melts.'],
   ['Haqiqiy kelajak imkoniyatmi?', '1st: If + Present, will', 'If it rains, we will stay.'],
   ['Hozirgi xayol yoki ehtimoli kam holatmi?', '2nd: If + Past, would', 'If I were you, I would study.'],
   ['O\'tgan ish bo\'lmagan, afsusmi?', '3rd: If + Past Perfect, would have', 'If she had studied, she would have passed.']] }
],
/* 6 Relative */
[
 { k: 'blocks', t: 'Aniqlovchi gap ot ni izohlaydi', w: 'Punktir ramka: ergash gap. U bosh gapning ichiga joylashadi.', i: [
   ['Odam: who', [['The man', 'ot', 0], ['who lives next door', 'ergash gap', 2], ['is a doctor', 'bosh gap davomi', 0]]],
   ['Narsa: which', [['The book', 'ot', 0], ['which I bought', 'ergash gap', 2], ['is interesting', 'bosh gap davomi', 0]]],
   ['Egalik: whose', [['The girl', 'ot', 0], ['whose bag was stolen', 'ergash gap', 2], ['called the police', 'bosh gap davomi', 0]]],
   ['Joy: where', [['The city', 'ot', 0], ['where I was born', 'ergash gap', 2], ['is small', 'bosh gap davomi', 0]]],
   ['Vergulli: qo\'shimcha ma\'lumot', [['My sister', 'ot', 0], [',', '', 1], ['who lives in Paris', 'qo\'shimcha izoh', 2], [',', '', 1], ['is a nurse', 'bosh gap davomi', 0]]]] },
 { k: 'dec', t: 'Qaysi so\'zni tanlash kerak?', i: [
   ['Odam haqidami?', 'who (yoki that)', 'The man who lives next door'],
   ['Narsa yoki hayvonmi?', 'which (yoki that)', 'The book which I bought'],
   ['Kimningdir narsasimi?', 'whose + ot', 'The girl whose bag was stolen'],
   ['Joymi?', 'where', 'The city where I was born'],
   ['Vergul orasida qo\'shimcha izohmi?', 'who / which (that emas)', 'My sister, who lives in Paris, is a nurse.']] }
],
/* 7 Word formation */
[
 { k: 'blocks', t: 'Bir so\'z oilasi: qo\'shimcha so\'z turini o\'zgartiradi', i: [
   ['', [['decide', 'fe\'l', 0], ['decision', 'ot', 0], ['decisive', 'sifat', 0], ['decisively', 'ravish', 0]]],
   ['', [['act', 'fe\'l', 0], ['action', 'ot', 0], ['active', 'sifat', 0], ['actively', 'ravish', 0]]]] },
 { k: 'cols', t: 'Qo\'shimchaga qarab so\'z turi', i: [
   ['Ravish', ['beautiful → beautifully', 'quick → quickly', 'happy → happily'], 'sifat + -ly', 'She sings beautifully.'],
   ['Ot', ['decide → decision', 'develop → development', 'kind → kindness'], '-tion / -ment / -ness / -er', 'It was a difficult decision.'],
   ['Sifat', ['help → helpful', 'care → careless', 'danger → dangerous', 'comfort → comfortable'], '-ful / -less / -ous / -able', 'The guide was very helpful.'],
   ['Inkor', ['possible → impossible', 'happy → unhappy', 'agree → disagree', 'legal → illegal'], 'un- / im- / in- / il- / dis-', 'It is impossible to finish today.']] }
],
/* 8 Participles */
[
 { k: 'cols', t: '-ing va -ed: kim yoki nima qanday ta\'sir qiladi', i: [
   ['-ing: ta\'sir qiladi', ['a boring film', 'an interesting book', 'the man standing there'], 'ish qiladi yoki ta\'sir qiluvchi', 'The film was boring.'],
   ['-ed: his qiladi', ['I am bored', 'a broken window', 'the letter written by him'], 'ish qilingan yoki his qilgan', 'I was bored.']] },
 { k: 'blocks', t: 'Sifatdosh gapni qisqartiradi', w: 'Chizilgan bo\'lak tushib qoladi.', i: [
   ['To\'liq', [['The boy', 'ot', 0], ['who is', 'tushadi', 3], ['standing there', 'sifatdosh', 2], ['is my brother', 'bosh gap', 0]]],
   ['Qisqa', [['The boy', 'ot', 0], ['standing there', 'sifatdosh', 2], ['is my brother', 'bosh gap', 0]]],
   ['Perfect sifatdosh', [['Having finished', 'avval tugagan ish', 2], [',', '', 1], ['he went home', 'keyingi ish', 0]]]] }
],
/* 9 Gerund / infinitive */
[
 { k: 'cols', t: 'Fe\'ldan keyin nima keladi', i: [
   ['+ V-ing', ['enjoy', 'avoid', 'finish', 'mind', 'suggest', 'keep'], 'so\'ngi fe\'l -ing bo\'ladi', 'She enjoys swimming.'],
   ['+ to V', ['decide', 'want', 'hope', 'plan', 'promise', 'manage'], 'so\'ngi fe\'l to bilan', 'He decided to leave.'],
   ['Predlogdan keyin V-ing', ['look forward to', 'interested in', 'good at', 'instead of'], 'predlogdan keyin faqat -ing', 'I look forward to seeing you.'],
   ['Modaldan keyin V1', ['can', 'must', 'should', 'will'], 'to ham, -ing ham yo\'q', 'She can play the piano.']] },
 { k: 'dec', t: 'stop: ikki xil ma\'no', i: [
   ['Ishni tark etdimi?', 'stop + V-ing', 'I stopped smoking.'],
   ['Boshqa ish qilish uchun to\'xtadimi?', 'stop + to V', 'I stopped to buy bread.']] }
],
/* 10 Articles */
[
 { k: 'dec', t: 'Artiklni tanlash yo\'li', w: 'Yuqoridan pastga savollarga javob bering.', i: [
   ['Ko\'plik, sanalmaydigan yoki umumiy ma\'noda aytilyaptimi?', 'artiklsiz (—)', 'Life is beautiful. I like music.'],
   ['Ikkalamiz biladigan, aniq yoki yagona narsami?', 'the', 'The sun rises in the east.'],
   ['Birinchi marta aytilyaptimi, bittasimi?', 'a / an', 'I saw a dog. The dog was big.'],
   ['Keyingi tovush undosh bo\'lsa', 'a', 'a car, a university'],
   ['Keyingi tovush unli bo\'lsa', 'an', 'an engineer, an hour']] }
],
/* 11 Prepositions */
[
 { k: 'nest', t: 'in, on, at: kattadan kichikka', w: 'Tashqi quti eng keng ma\'noni, ichkisi eng aniq nuqtani bildiradi.', i: [
   ['Vaqt', [['in', 'oy, yil, fasl, asr', 'in May, in 2020'], ['on', 'kun va sana', 'on Monday, on 5 May'], ['at', 'soat, aniq payt', 'at 5 pm, at night']], 'in kattadan, at eng aniq'],
   ['Joy', [['in', 'shahar, mamlakat, yopiq joy', 'in London, in a room'], ['on', 'sirt', 'on the table, on the wall'], ['at', 'nuqta, manzil', 'at the door, at school']], 'in kattadan, at eng aniq']] },
 { k: 'dec', t: 'since yoki for?', i: [
   ['Boshlanish nuqtasi aytilyaptimi (2015, Monday)?', 'since', 'I have lived here since 2015.'],
   ['Muddat aytilyaptimi (5 years, two weeks)?', 'for', 'I have lived here for five years.']] }
],
/* 12 Modals */
[
 { k: 'scale', t: 'Majburlik darajasi', i: [
   ['don\'t have to', 'shart emas'],
   ['could / would', 'muloyim so\'rov'],
   ['should', 'maslahat'],
   ['must / have to', 'majburiyat'],
   ['mustn\'t', 'TAQIQ']] },
 { k: 'dec', t: 'Qaysi modalni tanlash kerak?', i: [
   ['Majburmisiz (qoida, zarurat)?', 'must / have to', 'You must wear a seatbelt.'],
   ['Taqiqlanganmi?', 'mustn\'t', 'You mustn\'t smoke here.'],
   ['Shart emasmi?', 'don\'t have to', 'You don\'t have to come.'],
   ['Maslahat bermoqchimisiz?', 'should', 'You should study more.'],
   ['O\'tgan pushaymonmi?', 'should have + V3', 'I should have called her.'],
   ['Muloyim so\'rovmi?', 'could / would you', 'Could you open the window?']] }
],
/* 13 Pronouns */
[
 { k: 'table', t: 'Olmosh turlari jadvali', h: ['Shaxs', 'Subject', 'Object', 'Possessive adj.', 'Possessive pron.', 'Reflexive'], r: [
   ['1', 'I', 'me', 'my', 'mine', 'myself'],
   ['2', 'you', 'you', 'your', 'yours', 'yourself'],
   ['3 (erkak)', 'he', 'him', 'his', 'his', 'himself'],
   ['3 (ayol)', 'she', 'her', 'her', 'hers', 'herself'],
   ['3 (narsa)', 'it', 'it', 'its', '—', 'itself'],
   ['Biz', 'we', 'us', 'our', 'ours', 'ourselves'],
   ['Ular', 'they', 'them', 'their', 'theirs', 'themselves']] },
 { k: 'dec', t: 'Qaysi olmosh kerak?', i: [
   ['Ish bajaruvchi, gap egasimi?', 'Subject: I, he, they', 'She works.'],
   ['Ish unga qaratilganmi?', 'Object: me, him, them', 'I saw him.'],
   ['Egalik, ot bilanmi?', 'Possessive adj.: my, his', 'This is my book.'],
   ['Egalik, ot yo\'qmi?', 'Possessive pron.: mine, hers', 'This book is mine.'],
   ['Bajaruvchi va qabul qiluvchi bir odammi?', 'Reflexive: myself, herself', 'She hurt herself.']] }
],
/* 14 Sentences */
[
 { k: 'blocks', t: 'Gap turlarining tuzilishi', w: 'To\'la ramka: mustaqil gap. Punktir ramka: boshqa gapga bog\'liq ergash gap.', i: [
   ['Simple: bitta gap', [['She', 'Subject', 0], ['plays', 'Verb', 0], ['tennis', 'Object', 0]]],
   ['Compound: teng huquqli ikki gap', [['She plays tennis', 'Gap 1', 0], [', and', 'and, but, or, so', 1], ['he plays chess', 'Gap 2', 0]]],
   ['Complex: bosh va ergash gap', [['She plays tennis', 'Bosh gap', 0], ['because', 'ergash bog\'lovchi', 1], ['she loves sports', 'Ergash gap', 2]]],
   ['Compound-complex', [['I stayed home', 'Gap 1', 0], [', but', '', 1], ['she went out', 'Gap 2', 0], ['because it was sunny', 'Ergash gap', 2]]]] }
],
/* 15 Linkers */
[
 { k: 'cols', t: 'Bog\'lovchi so\'zlar ma\'no bo\'yicha', i: [
   ['Qarama-qarshilik', ['but', 'however', 'although', 'despite', 'whereas'], '', 'It was cold, but we went out.'],
   ['Sabab', ['because', 'since', 'as', 'due to'], '', 'We stayed in because it was raining.'],
   ['Natija', ['so', 'therefore', 'as a result', 'consequently'], '', 'It rained, so we stayed home.'],
   ['Qo\'shish', ['and', 'also', 'moreover', 'in addition', 'besides'], '', 'He is smart. Moreover, he works hard.'],
   ['Ketma-ketlik', ['first', 'then', 'after that', 'finally'], '', 'First, mix the flour. Then add the eggs.'],
   ['Misol va maqsad', ['for example', 'such as', 'in order to', 'so that'], '', 'I study in order to pass the exam.']] }
]
];

const trv = v => typeof v === 'string' ? X(v) : Array.isArray(v) ? v.map(trv) : (v && typeof v === 'object') ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'k' ? x : trv(x)])) : v;
function gHtml(ti) {
  const g = G[ti]; if (!g) return '';
  return '<h4>' + E(X('Chizmalar: tasavvur uchun')) + '</h4>' + g.map((d0, n) => {
    const d = trv(d0);
    const f = R[d.k]; if (!f) return '';
    return '<section class="gx"><h5>' + E(d.t) + '</h5>' + (d.w ? '<p class="gwh">' + E(d.w) + '</p>' : '') + f(d, n) + '</section>';
  }).join('');
}

window.tw = tw; window.rich = rich; window.spk = spk; window.fillAns = fillAns; window.gHtml = gHtml; window.listenAll = listenAll;
})();
