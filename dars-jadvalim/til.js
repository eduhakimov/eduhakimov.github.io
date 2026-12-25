/* Dars jadvalim: matnlar 4 tilda. Har qator: kalit | o'zbekcha | ruscha | inglizcha | xitoycha (ajratgich: " ¦ "). Uzun ro'yxatlar "|" bilan. (c) Hakimov B.M. */
(function () {
  'use strict';
  const M = `
nom ¦ Dars jadvalim ¦ Моё расписание ¦ My timetable ¦ 我的课表
b.jadval ¦ Jadval ¦ Сетка ¦ Timetable ¦ 课表
b.sanoq ¦ Sanoq ¦ Счёт ¦ Progress ¦ 进度
b.sozlash ¦ Sozlash ¦ Настройка ¦ Setup ¦ 设置
b.ulash ¦ Ulash ¦ Обмен ¦ Share ¦ 共享
oylar ¦ yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentabr|oktabr|noyabr|dekabr ¦ января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря ¦ January|February|March|April|May|June|July|August|September|October|November|December ¦ 1月|2月|3月|4月|5月|6月|7月|8月|9月|10月|11月|12月
oylarB ¦ Yanvar|Fevral|Mart|Aprel|May|Iyun|Iyul|Avgust|Sentabr|Oktabr|Noyabr|Dekabr ¦ Январь|Февраль|Март|Апрель|Май|Июнь|Июль|Август|Сентябрь|Октябрь|Ноябрь|Декабрь ¦ January|February|March|April|May|June|July|August|September|October|November|December ¦ 1月|2月|3月|4月|5月|6月|7月|8月|9月|10月|11月|12月
kunq ¦ Du|Se|Cho|Pay|Ju|Sha|Yak ¦ Пн|Вт|Ср|Чт|Пт|Сб|Вс ¦ Mon|Tue|Wed|Thu|Fri|Sat|Sun ¦ 周一|周二|周三|周四|周五|周六|周日
kunu ¦ Dushanba|Seshanba|Chorshanba|Payshanba|Juma|Shanba|Yakshanba ¦ Понедельник|Вторник|Среда|Четверг|Пятница|Суббота|Воскресенье ¦ Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday ¦ 星期一|星期二|星期三|星期四|星期五|星期六|星期日
sana ¦ {k}-{o}{yil} ¦ {k} {o}{yil} ¦ {k} {o}{yil} ¦ {yil}{o}{k}日
yil ¦ , {y} ¦ {y} ¦ {y} ¦ {y}年
oraliq ¦ {a}–{b}-{o} ¦ {a}–{b} {o} ¦ {a}–{b} {o} ¦ {o}{a}–{b}日
oyyil ¦ {o} {y} ¦ {o} {y} ¦ {o} {y} ¦ {y}年{o}
d.kun ¦ {n} kun ¦ {n} дн. ¦ {n} days ¦ {n}天
d.soat ¦ {n} soat ¦ {n} ч ¦ {n} h ¦ {n}小时
d.daq ¦ {n} daqiqa ¦ {n} мин ¦ {n} min ¦ {n}分钟
tur.maruza ¦ Ma'ruza ¦ Лекция ¦ Lecture ¦ 讲座
tur.amaliy ¦ Amaliy ¦ Практика ¦ Practical ¦ 实践课
tur.lab ¦ Laboratoriya ¦ Лабораторная ¦ Lab ¦ 实验课
tur.seminar ¦ Seminar ¦ Семинар ¦ Seminar ¦ 研讨课
tur.mustaqil ¦ Mustaqil ish ¦ Самостоятельная ¦ Self-study ¦ 自主学习
tur.imtihon ¦ Imtihon ¦ Экзамен ¦ Exam ¦ 考试
and.nom ¦ Asosiy jadval {n} ¦ Основное расписание {n} ¦ Main schedule {n} ¦ 作息表{n}
and.nomi ¦ Andoza nomi ¦ Название шаблона ¦ Template name ¦ 模板名称
and.qosh ¦ Yangi andoza ¦ Новый шаблон ¦ New template ¦ 新模板
and.qaysi ¦ Qo'ng'iroqlar: ¦ Звонки: ¦ Bells: ¦ 作息：
and.tikla ¦ Qo'lda tuzatilganlarni bekor qilish ¦ Сбросить ручные правки ¦ Reset manual edits ¦ 清除手动修改
and.xato ¦ Diqqat: paralar ustma-ust tushdi ¦ Внимание: пары накладываются ¦ Note: periods overlap ¦ 注意：课节时间重叠
sem.kuz ¦ Kuzgi semestr ¦ Осенний семестр ¦ Autumn semester ¦ 秋季学期
sem.bahor ¦ Bahorgi semestr ¦ Весенний семестр ¦ Spring semester ¦ 春季学期
sem.nomi ¦ Semestr nomi ¦ Название семестра ¦ Semester name ¦ 学期名称
sem.bosh ¦ Boshlanishi ¦ Начало ¦ Starts ¦ 开始
sem.tug ¦ Tugashi ¦ Конец ¦ Ends ¦ 结束
sem.birinchi ¦ Birinchi hafta ¦ Первая неделя ¦ First week ¦ 第一周
sem.qosh ¦ Semestr qo'shish ¦ Добавить семестр ¦ Add semester ¦ 添加学期
sem.qoshildi ¦ Semestr qo'shildi. Sanalarini tekshiring ¦ Семестр добавлен. Проверьте даты ¦ Semester added. Check its dates ¦ 已添加学期，请核对日期
sem.ochir ¦ Semestrni o'chirish ¦ Удалить семестр ¦ Delete semester ¦ 删除学期
sem.ochirS ¦ Shu semestrdagi {n} ta dars qatori ham o'chadi. Keyin orqaga qaytarish mumkin. ¦ Будут удалены и записи занятий этого семестра: {n}. Действие можно отменить. ¦ Its {n} lesson series will be deleted too. You can undo this. ¦ 该学期的{n}组课程也会删除，可以撤销。
sem.xato ¦ Semestr sanalari noto'g'ri: tugashi boshlanishidan keyin va bir yildan qisqa bo'lsin ¦ Неверные даты: конец должен быть позже начала, длина меньше года ¦ Check the dates: the end must be after the start and within a year ¦ 日期有误：结束须晚于开始且不超过一年
sem.ustma ¦ Diqqat: bu semestr boshqasi bilan ustma-ust tushdi ¦ Внимание: семестры пересекаются ¦ Note: this semester overlaps another one ¦ 注意：学期日期重叠
toq ¦ Toq hafta (surat) ¦ Нечётная (числитель) ¦ Odd week ¦ 单周
juft ¦ Juft hafta (maxraj) ¦ Чётная (знаменатель) ¦ Even week ¦ 双周
toqQ ¦ toq hafta ¦ нечёт. ¦ odd weeks ¦ 单周
juftQ ¦ juft hafta ¦ чёт. ¦ even weeks ¦ 双周
haftaN ¦ {n}-hafta, {j} tadan ¦ Неделя {n} из {j} ¦ Week {n} of {j} ¦ 第{n}周，共{j}周
semtash ¦ Bu sana semestrdan tashqarida ¦ Эта дата вне семестра ¦ This date is outside the semester ¦ 该日期不在学期内
hozir ¦ Hozir ¦ Сейчас ¦ Now ¦ 现在
hz.dars ¦ {n}-para ketmoqda ¦ Идёт {n}-я пара ¦ Period {n} in progress ¦ 第{n}节进行中
hz.qoldi ¦ tugashiga qoldi ¦ до конца ¦ left ¦ 后下课
hz.tanaffus ¦ Tanaffus ¦ Перерыв ¦ Break ¦ 课间
hz.kut ¦ Darsgacha ¦ До занятия ¦ Until class ¦ 距上课
hz.boshlanadi ¦ keyin dars boshlanadi ¦ до начала занятия ¦ until your class starts ¦ 后上课
hz.tugadi ¦ Bugungi darslar tugadi ¦ На сегодня всё ¦ Done for today ¦ 今天的课已结束
hz.bosh ¦ Bugun dars yo'q ¦ Сегодня занятий нет ¦ No classes today ¦ 今天没有课
hz.yoq ¦ Dam oling ¦ Отдыхайте ¦ Rest up ¦ 好好休息
hz.keyingi ¦ soat {s} da keyingi dars ¦ следующее занятие в {s} ¦ next class at {s} ¦ {s}下一节课
hz.hozirgi ¦ Hozirgi dars ¦ Текущее занятие ¦ Current class ¦ 当前课程
hz.key ¦ Keyingisi: {v} ¦ Следующее: {v} ¦ Next: {v} ¦ 下一节：{v}
hz.darsyoq ¦ Oldinda dars qolmagan. ¦ Впереди занятий нет. ¦ No upcoming classes. ¦ 后面没有课程了。
ertaga ¦ Ertaga ¦ Завтра ¦ Tomorrow ¦ 明天
oldingi ¦ Oldingisi ¦ Назад ¦ Previous ¦ 上一个
keyingi ¦ Keyingisi ¦ Вперёд ¦ Next ¦ 下一个
bugun ¦ Bugun ¦ Сегодня ¦ Today ¦ 今天
korinish ¦ Ko'rinish ¦ Вид ¦ View ¦ 视图
k.kun ¦ Kun ¦ День ¦ Day ¦ 日
k.hafta ¦ Hafta ¦ Неделя ¦ Week ¦ 周
k.oy ¦ Oy ¦ Месяц ¦ Month ¦ 月
k.semestr ¦ Semestr ¦ Семестр ¦ Semester ¦ 学期
orqaga ¦ Orqaga qaytarish ¦ Отменить ¦ Undo ¦ 撤销
oldinga ¦ Qayta bajarish ¦ Повторить ¦ Redo ¦ 重做
qaytar ¦ Qaytarish ¦ Отменить ¦ Undo ¦ 撤销
qaytdi ¦ Qaytarildi ¦ Отменено ¦ Undone ¦ 已撤销
takror ¦ Qayta bajarildi ¦ Повторено ¦ Redone ¦ 已重做
dars ¦ Dars ¦ Занятие ¦ Class ¦ 课程
nus.bos ¦ «{f}» nusxasi tayyor: kerakli katakni bosing ¦ Копия «{f}» готова: нажмите нужную ячейку ¦ “{f}” copied: tap a slot to place it ¦ 已复制“{f}”：点击目标格子
tugat ¦ Tugatish ¦ Готово ¦ Done ¦ 完成
tanaffusN ¦ Tanaffus {n} daqiqa ¦ Перерыв {n} мин ¦ {n} min break ¦ 休息{n}分钟
tanaffus ¦ Tanaffus ¦ Перерыв ¦ Break ¦ 课间
daq ¦ daq ¦ мин ¦ min ¦ 分
katak ¦ {k}, {n}-para: dars qo'shish ¦ {k}, {n}-я пара: добавить занятие ¦ {k}, period {n}: add a class ¦ {k}第{n}节：添加课程
nchi ¦ {n}-dars, {j} tadan ¦ Занятие {n} из {j} ¦ Class {n} of {j} ¦ 第{n}次，共{j}次
nta ¦ {n} ta dars ¦ Занятий: {n} ¦ Classes: {n} ¦ {n}次课
yana ¦ yana {n} ta ¦ ещё {n} ¦ {n} more ¦ 还有{n}个
h.bekor ¦ Bekor qilingan ¦ Отменено ¦ Cancelled ¦ 已取消
h.bayram ¦ Dam olish kuniga tushgan: {b} ¦ Выпало на выходной: {b} ¦ Falls on a day off: {b} ¦ 遇假日：{b}
h.dam ¦ Dam olish ¦ Выходной ¦ Day off ¦ 假日
h.kochgan ¦ Ko'chirilgan, asli {s} ¦ Перенесено с {s} ¦ Moved from {s} ¦ 由{s}调来
h.qosh ¦ Bir martalik dars ¦ Разовое занятие ¦ One-off class ¦ 单次课程
t.bosh ¦ E'tibor bering: {n} ta to'qnashuv ¦ Конфликтов: {n} ¦ Conflicts: {n} ¦ 冲突：{n}处
t.vaqt ¦ Bir vaqtda ikki dars ¦ Два занятия одновременно ¦ Two classes at the same time ¦ 两节课时间重叠
t.bino ¦ Boshqa binoga {n} daqiqa bor, {k} daqiqa kerak ¦ До другого корпуса {n} мин, нужно {k} ¦ {n} min to reach another building, {k} needed ¦ 换楼只有{n}分钟，需要{k}分钟
t.sigim ¦ Xonada {b} o'rin, talabalar {k} ta ¦ Мест {b}, студентов {k} ¦ {b} seats for {k} students ¦ 教室{b}座，学生{k}人
t.bayram ¦ Dam olish kuniga qo'yilgan ¦ Поставлено на выходной ¦ Placed on a day off ¦ 安排在假日
t.band ¦ band ¦ занято ¦ busy ¦ 已占用
t.uzoq ¦ bino uzoq ¦ другой корпус ¦ other building ¦ 换楼
sn.yoq ¦ Hali dars kiritilmagan. Avval jadvalga dars qo'shing. ¦ Занятий пока нет. Сначала добавьте их в расписание. ¦ No classes yet. Add one to the timetable first. ¦ 还没有课程，请先添加。
sn.sem ¦ Shu semestr yuklamasi ¦ Нагрузка за семестр ¦ This semester ¦ 本学期工作量
sn.yil ¦ Yillik yuklama ¦ Годовая нагрузка ¦ Whole year ¦ 全年工作量
soat ¦ soat ¦ ч ¦ hours ¦ 学时
soatN ¦ {n} soat ¦ {n} ч ¦ {n} h ¦ {n}学时
sn.otdi ¦ {n} soat o'tildi, {q} soat qoldi ¦ проведено {n} ч, осталось {q} ч ¦ {n} h taught, {q} h left ¦ 已上{n}学时，剩余{q}学时
sn.birsem ¦ Ikkinchi semestrni qo'shsangiz, yil bo'yicha jamlanadi ¦ Добавьте второй семестр, чтобы видеть итог за год ¦ Add the second semester to see the yearly total ¦ 添加第二学期即可看到全年合计
sn.yoqol ¦ O'tilmay qolgan darslar: {n} ta ¦ Выпавшие занятия: {n} ¦ Missed classes: {n} ¦ 缺课：{n}次
sn.yoqizoh ¦ Bayramga tushgan yoki bekor qilingan darslar uchun bo'sh vaqt topib beradi. ¦ Подберём свободное время для занятий, выпавших на праздник или отменённых. ¦ Find a free slot for classes lost to holidays or cancelled. ¦ 为因假日或取消而缺的课寻找空档。
joytop ¦ Joy topish ¦ Найти время ¦ Find a slot ¦ 找空档
guruhsiz ¦ Guruhsiz ¦ Без группы ¦ No group ¦ 无班级
sn.qoldi ¦ {n} ta qoldi ¦ осталось {n} ¦ {n} left ¦ 剩{n}次
sn.tamom ¦ tugadi ¦ завершено ¦ finished ¦ 已完成
sn.reja ¦ Reja, soat ¦ План, ч ¦ Plan, h ¦ 计划学时
sn.jadvalda ¦ jadvalda {n} soat ¦ в расписании {n} ч ¦ {n} h scheduled ¦ 课表{n}学时
sn.kam ¦ {n} soat yetmaydi, yana {d} ta dars kerak ¦ не хватает {n} ч, нужно ещё занятий: {d} ¦ {n} h short, {d} more needed ¦ 少{n}学时，还需{d}次课
sn.kop ¦ rejadan {n} soat ko'p ¦ на {n} ч больше плана ¦ {n} h over plan ¦ 超出计划{n}学时
sn.teng ¦ rejaga teng ¦ точно по плану ¦ matches the plan ¦ 与计划一致
sz.qong ¦ Qo'ng'iroqlar ¦ Звонки ¦ Bells ¦ 作息时间
sz.qongI ¦ Bittasini o'zgartirsangiz, keyingi paralar o'zi suriladi. Har smena yoki bino uchun alohida andoza qiling. ¦ Измените одно значение, и следующие пары сдвинутся сами. Для каждой смены или корпуса можно сделать свой шаблон. ¦ Change one value and later periods shift by themselves. Make a template for each shift or building. ¦ 改一处，后面的课节自动顺延。可为不同班次或教学楼建模板。
sz.namuna ¦ Bu vaqtlar namuna. O'z universitetingiz qo'ng'iroqlariga moslang. ¦ Это примерное время. Подстройте под звонки своего вуза. ¦ These times are a sample. Match them to your university's bells. ¦ 这些时间仅为示例，请按贵校作息调整。
sz.togri ¦ Vaqtlar to'g'ri ¦ Время верное ¦ Times are right ¦ 时间无误
birinchi ¦ Birinchi para ¦ Первая пара ¦ First period ¦ 第一节
davom ¦ Para davomiyligi, daqiqa ¦ Длительность пары, мин ¦ Period length, min ¦ 每节时长（分钟）
soni ¦ Paralar soni ¦ Количество пар ¦ Number of periods ¦ 节数
boshi ¦ {n}-para boshlanishi ¦ Начало {n}-й пары ¦ Period {n} start ¦ 第{n}节开始
oxiri ¦ {n}-para tugashi ¦ Конец {n}-й пары ¦ Period {n} end ¦ 第{n}节结束
otm.bosh ¦ Ta'lim muassasasi ¦ Учебное заведение ¦ Institution ¦ 院校
otm.izoh ¦ Muassasangiz o'quv rejasi bazada bo'lsa, fanlarni qo'lda yozmasdan tanlaysiz. ¦ Если учебный план вашего вуза есть в базе, предметы можно выбрать, а не вводить вручную. ¦ If your institution's curriculum is in the database, you can pick subjects instead of typing them. ¦ 若贵校教学计划已收录，可直接选择课程，无需手动输入。
otm.adu ¦ Andijon davlat universiteti ¦ Андижанский государственный университет ¦ Andijan State University ¦ 安集延国立大学
otm.boshqa ¦ Boshqa ¦ Другое ¦ Other ¦ 其他
otm.nomi ¦ Muassasa nomi ¦ Название учреждения ¦ Institution name ¦ 院校名称
otm.och ¦ Fanlarni o'quv rejadan tanlash ¦ Выбрать предметы из учебного плана ¦ Pick subjects from the curriculum ¦ 从教学计划选择课程
otm.manba ¦ Bazada {y} o'quv yili rejalari bor. Fan, xona va guruh nomlari o'zbekcha. ¦ В базе учебные планы на {y} учебный год. Названия предметов, аудиторий и групп на узбекском. ¦ The database holds curricula for {y}. Subject, room and group names are in Uzbek. ¦ 数据库收录{y}学年教学计划，课程、教室和班级名称为乌兹别克语。
otm.daraja ¦ Daraja ¦ Ступень ¦ Degree ¦ 学位层次
otm.b ¦ Bakalavr ¦ Бакалавриат ¦ Bachelor's ¦ 本科
otm.m ¦ Magistratura ¦ Магистратура ¦ Master's ¦ 硕士
otm.shakl ¦ Ta'lim shakli ¦ Форма обучения ¦ Study mode ¦ 学习形式
otm.k ¦ Kunduzgi ¦ Дневная ¦ Full-time ¦ 全日制
otm.e ¦ Kechki ¦ Вечерняя ¦ Evening ¦ 夜校
otm.s ¦ Sirtqi ¦ Заочная ¦ Part-time ¦ 函授
otm.mas ¦ Masofaviy ¦ Дистанционная ¦ Distance ¦ 远程
otm.yon ¦ Yo'nalish ¦ Направление ¦ Programme ¦ 专业
otm.yonT ¦ Yo'nalishni tanlang ¦ Выберите направление ¦ Choose a programme ¦ 请选择专业
otm.kurs ¦ {n}-kurs ¦ {n} курс ¦ Year {n} ¦ {n}年级
otm.semn ¦ {n}-semestr ¦ {n} семестр ¦ Semester {n} ¦ 第{n}学期
otm.reja ¦ {q}-yil qabuli uchun reja, {y} o'quv yilida tasdiqlangan holati. ¦ План для набора {q} года, по состоянию на {y} учебный год. ¦ Curriculum for the {q} intake, as of {y}. ¦ {q}级教学计划（{y}学年版本）。
otm.yaqin ¦ Bu kursning o'z rejasi bazada yo'q, shuning uchun {q}-yil qabuli rejasi ko'rsatildi ({y}). Fanlarni tekshirib oling. ¦ Плана именно этого курса в базе нет, показан план набора {q} года ({y}). Проверьте предметы. ¦ This year's own curriculum is not in the database, so the {q} intake plan is shown ({y}). Please check the subjects. ¦ 数据库中没有该年级的计划，现显示{q}级计划（{y}），请核对课程。
otm.kredit ¦ {n} kredit ¦ кредитов: {n} ¦ {n} credits ¦ {n}学分
otm.tanlov ¦ tanlov fani ¦ по выбору ¦ elective ¦ 选修
otm.bor ¦ ro'yxatingizda bor ¦ уже в списке ¦ already in your list ¦ 已在列表中
otm.soni ¦ {n} ta fan ¦ предметов: {n} ¦ {n} subjects ¦ {n}门课程
otm.qosh ¦ Qo'shish: {n} ta ¦ Добавить: {n} ¦ Add: {n} ¦ 添加：{n}门
otm.belgila ¦ Fanlarni belgilang ¦ Отметьте предметы ¦ Tick the subjects ¦ 请勾选课程
otm.yuk ¦ O'quv rejalar yuklanmoqda ¦ Учебные планы загружаются ¦ Loading curricula ¦ 正在加载教学计划
otm.xato ¦ O'quv rejalar yuklanmadi. Internetni tekshirib, qayta urinib ko'ring. ¦ Учебные планы не загрузились. Проверьте интернет и попробуйте снова. ¦ The curricula did not load. Check your connection and try again. ¦ 教学计划加载失败，请检查网络后重试。
otm.qayta ¦ Qayta urinish ¦ Повторить ¦ Try again ¦ 重试
otm.vq1 ¦ ADU ¦ АГУ ¦ ASU ¦ 安大
otm.vq2 ¦ Dual ta'lim ¦ Дуальное обучение ¦ Dual education ¦ 双元制
otm.vqT ¦ Para vaqtlari ham tayyor turadi: 8:30 dan, 8 ta para, tanaffus 10 daqiqa. ¦ Время пар тоже будет готово: с 8:30, 8 пар, перерыв 10 минут. ¦ Class times will be ready too: from 8:30, 8 classes, 10-minute breaks. ¦ 上课时间也已预设：8:30 开始，共 8 节，课间 10 分钟。
otm.vqQ1 ¦ ADU para vaqtlarini qo'shish ¦ Добавить время пар АГУ ¦ Add ASU class times ¦ 添加安大上课时间
otm.vqQ2 ¦ Dual ta'lim vaqtlarini qo'shish ¦ Добавить время дуального обучения ¦ Add dual education times ¦ 添加双元制上课时间
otm.goch ¦ Guruhlarni fakultet bo'yicha tanlash ¦ Выбрать группы по факультетам ¦ Pick groups by faculty ¦ 按院系选择班级
otm.gqid ¦ Guruh yoki fakultet nomi ¦ Группа или факультет ¦ Group or faculty ¦ 班级或院系名
otm.gsoni ¦ {n} ta guruh ¦ групп: {n} ¦ {n} groups ¦ {n}个班级
otm.gbelgila ¦ Guruhlarni belgilang ¦ Отметьте группы ¦ Tick the groups ¦ 请勾选班级
otm.gyoq ¦ Bunday guruh topilmadi. Uni ro'yxatga qo'lda yozib qo'shing. ¦ Такой группы нет. Добавьте её в список вручную. ¦ No such group. Add it to the list by hand. ¦ 未找到该班级，请手动添加。
otm.gmanba ¦ Guruhlar ro'yxati {s} holatiga. ¦ Список групп по состоянию на {s}. ¦ Group list as of {s}. ¦ 班级列表截至{s}。
otm.kishi ¦ {n} talaba ¦ студентов: {n} ¦ {n} students ¦ {n}名学生
otm.gurP ¦ Yana guruh qo'shish: vergul bilan yozing ¦ Другие группы через запятую ¦ Other groups, separated by commas ¦ 其他班级，用逗号分隔
u.kod ¦ Universitet kodi ¦ Код университета ¦ University code ¦ 大学代码
u.kodI ¦ HEMIS loginingizning birinchi 3 ta raqami. ¦ Первые 3 цифры вашего логина HEMIS. ¦ The first 3 digits of your HEMIS login. ¦ HEMIS 登录名的前 3 位数字。
u.kodB ¦ Kodni yozing. ¦ Введите код. ¦ Enter the code. ¦ 请输入代码。
u.kodX ¦ Kod to'g'ri kelmadi. HEMIS loginingizni qarab, qayta yozing. ¦ Код не подошёл. Проверьте логин HEMIS и введите ещё раз. ¦ That code did not match. Check your HEMIS login and try again. ¦ 代码不正确。请核对 HEMIS 登录名后重试。
u.och ¦ Ochish ¦ Открыть ¦ Open ¦ 打开
u.ochildi ¦ Universitet bazasi ochildi ¦ База университета открыта ¦ University data is open ¦ 大学数据已打开
u.dars ¦ Mening darslarim ¦ Мои занятия ¦ My classes ¦ 我的课程
u.yuk ¦ Tekshirilmoqda ¦ Проверяем ¦ Checking ¦ 正在检查
u.kir ¦ Google bilan kirish ¦ Войти через Google ¦ Sign in with Google ¦ 使用 Google 登录
u.kirI ¦ Darslaringizni faqat o'zingiz ko'rishingiz uchun Google hisobingiz bilan kiring. ¦ Войдите через Google, чтобы ваши занятия видели только вы. ¦ Sign in with Google so that only you can see your classes. ¦ 请使用 Google 登录，确保只有您能看到自己的课程。
u.kirX ¦ Kirib bo'lmadi. Qayta urinib ko'ring. ¦ Войти не удалось. Попробуйте ещё раз. ¦ Could not sign in. Please try again. ¦ 登录失败，请重试。
u.tarmoq ¦ Server javob bermadi. Internetni tekshirib, qayta urinib ko'ring. ¦ Сервер не ответил. Проверьте интернет и попробуйте ещё раз. ¦ The server did not respond. Check your connection and try again. ¦ 服务器无响应。请检查网络后重试。
u.bekor ¦ Bu hisobga ruxsat yo'q yoki bekor qilingan. Savol bo'lsa, yozing: eduhakimov@gmail.com ¦ У этого аккаунта нет доступа или он отозван. Вопросы: eduhakimov@gmail.com ¦ This account has no access, or it was revoked. Questions: eduhakimov@gmail.com ¦ 此账号没有权限或权限已被撤销。如有疑问请联系：eduhakimov@gmail.com
u.bogI ¦ Hisobingizni HEMIS'dagi o'z nomingizga bog'lang. ¦ Привяжите аккаунт к своему имени в HEMIS. ¦ Link this account to your own name in HEMIS. ¦ 请将账号与您在 HEMIS 中的姓名绑定。
u.nom ¦ Familiya va bosh harflar, HEMIS'dagidek ¦ Фамилия и инициалы, как в HEMIS ¦ Surname and initials, as in HEMIS ¦ 姓氏和首字母（与 HEMIS 一致）
u.bir ¦ Faqat o'z nomingizni yozing. Bog'lanish bir marta qilinadi, keyin uni faqat sayt muallifi bekor qila oladi. ¦ Пишите только своё имя. Привязка делается один раз, отменить её может только автор сайта. ¦ Enter only your own name. Linking is done once, and only the site author can undo it. ¦ 请只填写本人姓名。绑定仅限一次，只有网站作者可以撤销。
u.top ¦ Bog'lash ¦ Привязать ¦ Link ¦ 绑定
u.nomB ¦ Familiya va bosh harflarni yozing, masalan: VALIYEV A. B. ¦ Введите фамилию и инициалы, например: VALIYEV A. B. ¦ Enter surname and initials, for example: VALIYEV A. B. ¦ 请输入姓氏和首字母，例如：VALIYEV A. B.
u.bogX ¦ Bog'lab bo'lmadi: bu nom bazada yo'q, boshqa hisobga bog'langan yoki kod almashgan. Yozing: eduhakimov@gmail.com ¦ Привязать не удалось: имени нет в базе, оно занято или код сменился. Напишите: eduhakimov@gmail.com ¦ Could not link: the name is not in the database, is already taken, or the code has changed. Write to eduhakimov@gmail.com ¦ 无法绑定：数据库中没有该姓名、已被其他账号绑定或代码已更换。请联系：eduhakimov@gmail.com
u.nusxa ¦ HEMIS'dan olingan nusxa: {s}. Butun semestr emas, shuning uchun har bir darsni va qaysi haftada bo'lishini tekshiring. ¦ Копия из HEMIS: {s}. Это не весь семестр, проверьте каждое занятие и недели. ¦ Copied from HEMIS: {s}. This is not the whole semester, so check each class and its weeks. ¦ HEMIS 副本：{s}。并非整个学期，请核对每节课及其周次。
u.faqat ¦ nusxada: {s} haftasi ¦ в копии: неделя с {s} ¦ in the copy: week of {s} ¦ 副本中：{s} 所在周
u.tak ¦ Takrorlanishi ¦ Повтор ¦ Repeats ¦ 重复
u.har ¦ Har hafta ¦ Каждую неделю ¦ Every week ¦ 每周
u.toq ¦ Toq hafta ¦ Нечётная неделя ¦ Odd weeks ¦ 单周
u.juft ¦ Juft hafta ¦ Чётная неделя ¦ Even weeks ¦ 双周
u.bosh ¦ Bu haftalarda sizga dars topilmadi. ¦ На этих неделях занятий не найдено. ¦ No classes found for these weeks. ¦ 这几周没有找到课程。
u.belgila ¦ Darslarni belgilang ¦ Отметьте занятия ¦ Tick the classes ¦ 请勾选课程
u.qosh ¦ Jadvalga qo'shish: {n} ta dars ¦ Добавить в расписание: {n} ¦ Add to schedule: {n} ¦ 添加到课表：{n} 节
u.qoshildi ¦ {n} ta dars jadvalga qo'shildi ¦ Добавлено занятий: {n} ¦ Classes added: {n} ¦ 已添加 {n} 节课
otm.xoch ¦ Xonalarni bino bo'yicha tanlash ¦ Выбрать аудитории по корпусам ¦ Pick rooms by building ¦ 按楼选择教室
otm.xqid ¦ Xona yoki bino nomi ¦ Аудитория или корпус ¦ Room or building ¦ 教室或楼名
otm.xsoni ¦ {n} ta xona ¦ аудиторий: {n} ¦ {n} rooms ¦ {n}间教室
otm.xbelgila ¦ Xonalarni belgilang ¦ Отметьте аудитории ¦ Tick the rooms ¦ 请勾选教室
otm.xyoq ¦ Bunday xona topilmadi. Uni ro'yxatga qo'lda yozib qo'shing. ¦ Такой аудитории нет. Добавьте её в список вручную. ¦ No such room. Add it to the list by hand. ¦ 未找到该教室，请手动添加。
otm.xkop ¦ Yana {n} ta bor, qidiruvni aniqlashtiring. ¦ Ещё {n}, уточните запрос. ¦ {n} more, refine your search. ¦ 还有{n}间，请缩小搜索范围。
otm.xmanba ¦ Xonalar ro'yxati {s} holatiga. ¦ Список аудиторий по состоянию на {s}. ¦ Room list as of {s}. ¦ 教室列表截至{s}。
otm.orin ¦ {n} o'rin ¦ мест: {n} ¦ {n} seats ¦ {n}座
otm.xonP ¦ Yana xona qo'shish: vergul bilan yozing ¦ Другие аудитории через запятую ¦ Other rooms, separated by commas ¦ 其他教室，用逗号分隔
otm.fanP ¦ Yana fan qo'shish: vergul bilan yozing ¦ Другие предметы через запятую ¦ Other subjects, separated by commas ¦ 其他课程，用逗号分隔
sz.roy ¦ Ro'yxatlar ¦ Списки ¦ Lists ¦ 列表
sz.royI ¦ Dars qo'shganda shulardan tanlanadi. Bir nechtasini vergul bilan birdan kiritish mumkin. ¦ Из них выбирают при добавлении занятия. Можно ввести сразу несколько через запятую. ¦ You pick from these when adding a class. Enter several at once, separated by commas. ¦ 添加课程时从中选择。可用逗号一次输入多个。
roy.fanlar ¦ Fan nomi ¦ Предмет ¦ Subject ¦ 课程名称
roy.guruhlar ¦ Guruh ¦ Группа ¦ Group ¦ 班级
roy.xonalar ¦ Xona ¦ Аудитория ¦ Room ¦ 教室
roy.binolar ¦ Bino ¦ Корпус ¦ Building ¦ 教学楼
fanlar ¦ Fanlar ¦ Предметы ¦ Subjects ¦ 课程
guruhlar ¦ Guruhlar ¦ Группы ¦ Groups ¦ 班级
xonalar ¦ Xonalar ¦ Аудитории ¦ Rooms ¦ 教室
binolar ¦ Binolar ¦ Корпуса ¦ Buildings ¦ 教学楼
fan ¦ Fan ¦ Предмет ¦ Subject ¦ 课程
guruh ¦ Guruh ¦ Группа ¦ Group ¦ 班级
xona ¦ Xona ¦ Аудитория ¦ Room ¦ 教室
bino ¦ Bino ¦ Корпус ¦ Building ¦ 教学楼
binosiz ¦ Bino tanlanmagan ¦ Без корпуса ¦ No building ¦ 未选楼
rang ¦ Rang ¦ Цвет ¦ Colour ¦ 颜色
qisqa ¦ Qisqa nomi ¦ Сокращение ¦ Short name ¦ 简称
kishi ¦ kishi ¦ чел. ¦ people ¦ 人数
talaba ¦ Talabalar soni ¦ Число студентов ¦ Number of students ¦ 学生人数
orin ¦ o'rin ¦ мест ¦ seats ¦ 座位
sigim ¦ O'rinlar soni ¦ Число мест ¦ Number of seats ¦ 座位数
yol ¦ Binolar orasidagi yo'l, daqiqa ¦ Путь между корпусами, мин ¦ Walk between buildings, min ¦ 楼间步行（分钟）
soatPara ¦ Bir para necha soat hisoblanadi ¦ Сколько часов в паре ¦ Hours per period ¦ 每节计学时
ism ¦ Ism-familiya (rasm va chop uchun) ¦ Имя (для печати и картинки) ¦ Your name (for print and image) ¦ 姓名（用于打印和图片）
qosh ¦ Qo'shish ¦ Добавить ¦ Add ¦ 添加
yangi ¦ Yangi ¦ Новое ¦ New ¦ 新建
ochir ¦ O'chirish ¦ Удалить ¦ Delete ¦ 删除
band ¦ O'chirib bo'lmaydi: {n} ta darsda ishlatilgan ¦ Нельзя удалить: используется в занятиях ({n}) ¦ Can't delete: used in {n} lesson series ¦ 无法删除：有{n}组课程在使用
bandX ¦ O'chirib bo'lmaydi: {n} ta xona shu binoda ¦ Нельзя удалить: в корпусе есть аудитории ({n}) ¦ Can't delete: {n} rooms are in this building ¦ 无法删除：该楼有{n}间教室
sz.sem ¦ Semestr ¦ Семестр ¦ Semester ¦ 学期
sz.semI ¦ Haftalar soni, toq va juft haftalar shu sanalardan hisoblanadi. ¦ По этим датам считаются недели, чётные и нечётные. ¦ Weeks, odd and even, are counted from these dates. ¦ 周次与单双周按此日期计算。
ishkun ¦ O'qish kunlari ¦ Учебные дни ¦ Teaching days ¦ 上课日
bayramlar ¦ Bayram va dam olish kunlari ¦ Праздники и выходные ¦ Holidays and days off ¦ 节假日
bay.izoh ¦ Bu kunlarda dars o'tilmaydi va sanoqqa kirmaydi. Hayit sanalari taxminiy: rasmiy e'londan keyin tuzatib tasdiqlang, shungacha darslarga ta'sir qilmaydi. ¦ В эти дни занятия не проводятся и не считаются. Даты хайитов примерные: исправьте и подтвердите после официального объявления, до этого они не влияют. ¦ Classes on these days are skipped and not counted. Eid dates are estimates: correct and confirm them once announced; until then they have no effect. ¦ 这些日子不上课也不计数。开斋节、宰牲节日期为估算，官方公布后请修改并确认，确认前不影响课程。
nomi ¦ Nomi ¦ Название ¦ Name ¦ 名称
bay.tasdiq ¦ Tasdiqlash ¦ Подтвердить ¦ Confirm ¦ 确认
bay.taklif ¦ O'zbekiston bayramlarini qo'shish ¦ Добавить праздники Узбекистана ¦ Add Uzbekistan's holidays ¦ 添加乌兹别克斯坦节日
bay.qosh ¦ O'zim qo'shaman ¦ Добавить свой ¦ Add my own ¦ 自行添加
bay.yangi ¦ Dam olish kuni ¦ Выходной ¦ Day off ¦ 假日
bay.bor ¦ Bayramlar allaqachon kiritilgan ¦ Праздники уже добавлены ¦ Holidays are already added ¦ 节日已添加
bay.qoshildi ¦ {n} ta kun qo'shildi. Ko'chirilgan dam olish kunlarini rasmiy qaror bilan solishtiring ¦ Добавлено дней: {n}. Сверьте переносы с официальным решением ¦ {n} days added. Check moved days off against the official decree ¦ 已添加{n}天，请按官方通知核对调休
by.yangiyil ¦ Yangi yil ¦ Новый год ¦ New Year ¦ 新年
by.xotinqiz ¦ Xotin-qizlar kuni ¦ Женский день ¦ Women's Day ¦ 妇女节
by.navroz ¦ Navro'z ¦ Навруз ¦ Navruz ¦ 纳乌鲁斯节
by.xotira ¦ Xotira va qadrlash kuni ¦ День памяти и почестей ¦ Day of Remembrance ¦ 纪念与荣誉日
by.mustaqillik ¦ Mustaqillik kuni ¦ День независимости ¦ Independence Day ¦ 独立日
by.ustoz ¦ O'qituvchi va murabbiylar kuni ¦ День учителя ¦ Teachers' Day ¦ 教师节
by.konstitutsiya ¦ Konstitutsiya kuni ¦ День Конституции ¦ Constitution Day ¦ 宪法日
by.ramazon ¦ Ramazon hayit ¦ Рамазан хайит ¦ Eid al-Fitr ¦ 开斋节
by.qurbon ¦ Qurbon hayit ¦ Курбан хайит ¦ Eid al-Adha ¦ 宰牲节
by.kochgan ¦ ko'chirilgan dam ¦ перенос ¦ day in lieu ¦ 补休
ul.ics ¦ Kalendar fayli ¦ Файл календаря ¦ Calendar file ¦ 日历文件
ul.icsI ¦ Google, Apple va Outlook kalendarlari tushunadigan .ics fayl. O'zgarishdan keyin yana kiritsangiz, darslar takrorlanmaydi, yangilanadi. ¦ Файл .ics для Google, Apple и Outlook. При повторном импорте занятия обновятся, а не задвоятся. ¦ An .ics file for Google, Apple and Outlook. Import it again after changes and classes update instead of duplicating. ¦ 适用于Google、Apple和Outlook的.ics文件。修改后重新导入会更新而不会重复。
eslatma ¦ Darsdan oldin eslatma ¦ Напоминание до занятия ¦ Reminder before class ¦ 课前提醒
esl.n ¦ {d} oldin ¦ за {d} ¦ {d} before ¦ 提前{d}
esl.yoq ¦ Eslatmasiz ¦ Без напоминания ¦ No reminder ¦ 不提醒
ul.icsY ¦ .ics yuklab olish ¦ Скачать .ics ¦ Download .ics ¦ 下载 .ics
ul.icsO ¦ .ics dan o'qish ¦ Загрузить .ics ¦ Import .ics ¦ 导入 .ics
ul.q1 ¦ Faylni yuklab oling. ¦ Скачайте файл. ¦ Download the file. ¦ 下载文件。
ul.q2 ¦ Kompyuterda Google Calendar'ni oching: Sozlamalar, keyin «Import va eksport». ¦ Откройте Google Календарь на компьютере: Настройки, затем «Импорт и экспорт». ¦ On a computer open Google Calendar: Settings, then “Import & export”. ¦ 在电脑上打开Google日历：设置，然后“导入和导出”。
ul.q3 ¦ Yangi alohida kalendar yarating va faylni o'shanga kiriting. Telefonda faylni bosish kifoya. ¦ Создайте отдельный календарь и импортируйте файл в него. На телефоне достаточно открыть файл. ¦ Create a separate calendar and import the file into it. On a phone, just open the file. ¦ 新建单独的日历并导入该文件。手机上直接打开文件即可。
g.izoh ¦ Alohida «Dars jadvalim» kalendari bilan ikki tomonlama ishlaydi: o'zgarishlar avval ro'yxatda ko'rsatiladi, boshqa kalendarlaringizga tegilmaydi. ¦ Двусторонняя связь с отдельным календарём «Моё расписание»: сначала показываем список изменений, другие календари не трогаем. ¦ Two-way sync with a separate “My timetable” calendar: changes are listed first, and your other calendars are never touched. ¦ 与单独的“我的课表”日历双向同步：先列出更改，绝不触碰其他日历。
g.ula ¦ Google Calendar'ga ulash ¦ Подключить Google Календарь ¦ Connect Google Calendar ¦ 连接Google日历
g.solishtir ¦ Solishtirish va yangilash ¦ Сравнить и обновить ¦ Compare and update ¦ 比较并更新
g.oxirgi ¦ Oxirgi solishtirish: {v} ¦ Последнее сравнение: {v} ¦ Last compared: {v} ¦ 上次比较：{v}
g.sozlanmagan ¦ To'g'ridan-to'g'ri ulash hali yoqilmagan: sayt egasi Google'da ruxsatni sozlashi kerak. Hozircha yuqoridagi .ics fayldan foydalaning. ¦ Прямое подключение ещё не включено: владелец сайта должен настроить доступ в Google. Пока используйте файл .ics выше. ¦ Direct sync isn't switched on yet: the site owner has to set up access with Google. Use the .ics file above for now. ¦ 直接同步尚未启用：需由网站所有者在Google完成设置。目前请使用上方的.ics文件。
g.ketmoqda ¦ Google bilan bog'lanmoqda… ¦ Соединяемся с Google… ¦ Connecting to Google… ¦ 正在连接Google…
g.kalyoq ¦ Google'dagi kalendar topilmadi. Yana bossangiz, yangisi yaratiladi; jadvalingiz o'zgarmadi ¦ Календарь в Google не найден. Нажмите ещё раз, чтобы создать новый; расписание не изменилось ¦ The Google calendar wasn't found. Press again to create a new one; your timetable is unchanged ¦ 未找到Google日历。再按一次可新建，课表未变
g.teng ¦ Ikkalasi bir xil, o'zgarish yo'q ¦ Всё совпадает, изменений нет ¦ Both are identical, nothing to change ¦ 两边一致，无需更改
g.reja ¦ {n} ta farq topildi. Belgilanganlari bajariladi; o'chirish va to'qnashuvlarni o'zingiz tanlaysiz. ¦ Найдено отличий: {n}. Выполнятся отмеченные; удаления и конфликты выбираете вы. ¦ {n} differences found. Ticked ones will be applied; deletions and conflicts are your choice. ¦ 发现{n}处差异。勾选的将执行；删除与冲突由您决定。
g.toqnash ¦ Ikki joyda ham o'zgargan ¦ Изменено с обеих сторон ¦ Changed in both places ¦ 两边都有更改
g.qoldir ¦ Tegilmasin ¦ Не трогать ¦ Leave as is ¦ 保持不变
g.men ¦ Jadvaldagisi qolsin ¦ Оставить из расписания ¦ Keep the timetable's ¦ 以课表为准
g.goog ¦ Google'dagisi qolsin ¦ Оставить из Google ¦ Keep Google's ¦ 以Google为准
g.yopiq ¦ Google'da qo'lda o'zgartiring ¦ Измените вручную в Google ¦ Edit it in Google ¦ 请在Google中修改
g.chiq-yangi ¦ Google'ga qo'shiladi ¦ Добавится в Google ¦ Add to Google ¦ 添加到Google
g.chiq-ozgar ¦ Google'da yangilanadi ¦ Обновится в Google ¦ Update in Google ¦ 更新Google
g.chiq-ochir ¦ Google'dan o'chiriladi ¦ Удалится из Google ¦ Delete from Google ¦ 从Google删除
g.kir-yangi ¦ Jadvalga qo'shiladi ¦ Добавится в расписание ¦ Add to timetable ¦ 添加到课表
g.kir-ozgar ¦ Jadvalda yangilanadi ¦ Обновится в расписании ¦ Update in timetable ¦ 更新课表
g.kir-ochir ¦ Jadvaldan o'chiriladi ¦ Удалится из расписания ¦ Delete from timetable ¦ 从课表删除
g.bajar ¦ Belgilanganlarni bajarish ¦ Выполнить отмеченное ¦ Apply ticked ¦ 执行所选
g.tayyor ¦ Tayyor: Google'ga {a} ta, jadvalga {b} ta o'zgarish ¦ Готово: в Google {a}, в расписание {b} ¦ Done: {a} to Google, {b} to the timetable ¦ 完成：Google {a}项，课表{b}项
g.xatoN ¦ {n} ta o'zgarish o'tmadi. Birozdan keyin yana urinib ko'ring ¦ Не выполнено: {n}. Попробуйте чуть позже ¦ {n} changes failed. Try again in a while ¦ {n}项失败，请稍后重试
g.ruxsat ¦ Google ruxsati berilmadi, hech narsa o'zgarmadi ¦ Доступ не выдан, ничего не изменено ¦ Access wasn't granted; nothing changed ¦ 未授权，未做任何更改
g.tarmoq ¦ Google bilan aloqa yo'q. Internetni tekshiring ¦ Нет связи с Google. Проверьте интернет ¦ Can't reach Google. Check your connection ¦ 无法连接Google，请检查网络
g.xato ¦ Google xato qaytardi {k}. Jadvalingiz joyida ¦ Google вернул ошибку {k}. Расписание не пострадало ¦ Google returned an error {k}. Your timetable is safe ¦ Google返回错误{k}，课表未受影响
ul.excel ¦ Excel yoki Word'dan ko'chirish ¦ Перенос из Excel или Word ¦ Paste from Excel or Word ¦ 从Excel或Word粘贴
ul.excelI ¦ Jadvalni belgilab nusxalang va shu yerga qo'ying. Kunlar tepada yoki yonda turgan to'r ham, «Kun, Para, Fan, Guruh, Xona» ustunli ro'yxat ham tushuniladi. ¦ Выделите и скопируйте таблицу, вставьте сюда. Подходит сетка с днями сверху или сбоку и список со столбцами «День, Пара, Предмет, Группа, Ауд.». ¦ Copy the table and paste it here. Works with a grid (days on top or side) or a list with Day, Period, Subject, Group, Room columns. ¦ 复制表格后粘贴到此处。支持网格（星期在上或在侧）或含“星期、节、课程、班、教室”列的列表。
ul.excelP ¦ Bu yerga qo'ying (Ctrl+V) ¦ Вставьте сюда (Ctrl+V) ¦ Paste here (Ctrl+V) ¦ 粘贴到此处（Ctrl+V）
ul.excelK ¦ Ko'rib chiqish ¦ Проверить ¦ Review ¦ 预览
ul.chop ¦ Chop etish va rasm ¦ Печать и картинка ¦ Print and image ¦ 打印与图片
ul.chopI ¦ Eshikka ilish yoki Telegram'ga yuborish uchun toza jadval. ¦ Аккуратное расписание, чтобы повесить на дверь или отправить в Telegram. ¦ A clean timetable for your door or to send in a chat. ¦ 整洁的课表，可贴在门上或发送到聊天。
rs.namuna ¦ Umumiy hafta ¦ Общая неделя ¦ Typical week ¦ 常规周
rs.hafta ¦ Ko'rilayotgan hafta ¦ Выбранная неделя ¦ Selected week ¦ 所选周
rs.hafta1 ¦ {a}–{b}-haftalar ¦ недели {a}–{b} ¦ weeks {a}–{b} ¦ 第{a}–{b}周
rs.tayyor ¦ Rasm tayyor ¦ Картинка готова ¦ Image is ready ¦ 图片已生成
ul.png ¦ Rasm (PNG) ¦ Картинка (PNG) ¦ Image (PNG) ¦ 图片（PNG）
ul.chopT ¦ Chop etish ¦ Печать ¦ Print ¦ 打印
ul.zax ¦ Zaxira ¦ Резервная копия ¦ Backup ¦ 备份
ul.zaxI ¦ Jadval faqat shu qurilmada saqlanadi, hech qayerga yuborilmaydi. Boshqa qurilmaga fayl bilan ko'chiring. ¦ Расписание хранится только на этом устройстве и никуда не отправляется. Переносите его файлом. ¦ Your timetable stays on this device and is sent nowhere. Move it to another device with a file. ¦ 课表仅保存在本设备，不会上传。可用文件转移到其他设备。
ul.zaxY ¦ Zaxira faylini olish ¦ Скачать копию ¦ Download backup ¦ 下载备份
ul.zaxT ¦ Zaxiradan tiklash ¦ Восстановить ¦ Restore ¦ 恢复
ul.toza ¦ Hammasini o'chirish ¦ Удалить всё ¦ Delete everything ¦ 全部删除
toza.s ¦ Jadval, ro'yxatlar va sozlamalar shu qurilmadan butunlay o'chadi. Avval zaxira faylini olib qo'ying: qaytarib bo'lmaydi. ¦ Расписание, списки и настройки будут удалены с устройства без возможности отмены. Сначала скачайте копию. ¦ The timetable, lists and settings will be erased from this device for good. Download a backup first. ¦ 课表、列表和设置将从本设备永久删除，请先下载备份。
zax.chiqdi ¦ Zaxira fayli tayyor ¦ Копия готова ¦ Backup is ready ¦ 备份已生成
zax.xato ¦ Bu fayl jadval zaxirasi emas ¦ Это не файл копии расписания ¦ This isn't a timetable backup ¦ 该文件不是课表备份
zax.tiklandi ¦ Jadval tiklandi ¦ Расписание восстановлено ¦ Timetable restored ¦ 课表已恢复
zax.s ¦ Hozirgi jadval ({a} ta dars qatori) fayldagisi ({b} ta) bilan almashadi. ¦ Текущее расписание (записей: {a}) будет заменено файлом (записей: {b}). ¦ The current timetable ({a} series) will be replaced by the file ({b}). ¦ 当前课表（{a}组）将被文件（{b}组）替换。
ics.xato ¦ Bu kalendar fayli emas ¦ Это не файл календаря ¦ This isn't a calendar file ¦ 该文件不是日历文件
ics.bir ¦ Hammasi jadvalda bor ({n} ta), o'zgarish yo'q ¦ Всё уже есть в расписании ({n}), изменений нет ¦ Everything is already in the timetable ({n}) ¦ 全部已在课表中（{n}）
ics.yoq ¦ Faylda dars topilmadi ¦ В файле нет занятий ¦ No classes found in the file ¦ 文件中没有课程
ics.tash ¦ semestrdan tashqarida ¦ вне семестра ¦ outside the semester ¦ 不在学期内
ics.yan ¦ yangilanadi ¦ обновится ¦ will update ¦ 将更新
ics.oralab ¦ hafta oralab ¦ через неделю ¦ every other week ¦ 隔周
ics.ochgan ¦ Faylda bekor qilingan ¦ В файле отменено ¦ Cancelled in the file ¦ 文件中已取消
ics.bosh ¦ Kalendardan kiritish ¦ Импорт из календаря ¦ Import from calendar ¦ 从日历导入
ics.topildi ¦ {n} ta topildi, {b} tasi jadvalda bor. ¦ Найдено: {n}, уже есть: {b}. ¦ {n} found, {b} already in the timetable. ¦ 找到{n}个，{b}个已存在。
ics.kunlik ¦ Kun bo'yi davom etadigan {n} ta tadbir olinmadi. ¦ События на весь день пропущены: {n}. ¦ {n} all-day events skipped. ¦ 跳过{n}个全天事件。
ics.murakkab ¦ Takrorlanishi murakkab {n} ta tadbir olinmadi. ¦ Пропущены события со сложным повтором: {n}. ¦ {n} events with complex repeats skipped. ¦ 跳过{n}个复杂重复事件。
ics.kirit ¦ Belgilanganlarni kiritish ¦ Добавить отмеченные ¦ Import ticked ¦ 导入所选
ics.kirdi ¦ {y} ta yangi, {z} ta yangilandi ¦ Новых: {y}, обновлено: {z} ¦ {y} new, {z} updated ¦ 新增{y}，更新{z}
ics.chiqdi ¦ Fayl tayyor: {n} ta dars qatori ¦ Файл готов: записей {n} ¦ File ready: {n} lesson series ¦ 文件已生成：{n}组课程
ex.xato ¦ Jadval tanilmadi: kun nomlari yoki ustun sarlavhalari bilan birga nusxalang ¦ Таблица не распознана: скопируйте вместе с днями или заголовками ¦ Table not recognised: copy it with day names or column headers ¦ 无法识别：请连同星期或表头一起复制
ex.bosh ¦ {n} ta dars topildi ¦ Найдено занятий: {n} ¦ {n} classes found ¦ 找到{n}节课
ex.izoh ¦ Tekshiring, kerak bo'lsa shu yerning o'zida tuzating. ¦ Проверьте и при необходимости исправьте прямо здесь. ¦ Check them and fix anything right here. ¦ 请核对，可直接在此修改。
ex.kirdi ¦ {n} ta dars jadvalga qo'shildi ¦ Добавлено занятий: {n} ¦ {n} classes added ¦ 已添加{n}节课
yop ¦ Yopish ¦ Закрыть ¦ Close ¦ 关闭
bekor ¦ Bekor qilish ¦ Отмена ¦ Cancel ¦ 取消
tikla ¦ Asl holiga qaytarish ¦ Вернуть как было ¦ Restore ¦ 恢复原状
tiklandi ¦ Asl holiga qaytdi ¦ Возвращено ¦ Restored ¦ 已恢复
turi ¦ Dars turi ¦ Вид занятия ¦ Class type ¦ 课型
qachon ¦ Qachon ¦ Когда ¦ When ¦ 时间
sanasi ¦ Sana ¦ Дата ¦ Date ¦ 日期
paraN ¦ {n} para ¦ Пар: {n} ¦ Periods: {n} ¦ {n}节
paraS ¦ {n}-para, {s} ¦ {n}-я пара, {s} ¦ Period {n}, {s} ¦ 第{n}节，{s}
boshqaV ¦ Boshqa vaqt ¦ Другое время ¦ Custom time ¦ 自定义时间
takrorlanish ¦ Takrorlanishi ¦ Повтор ¦ Repeats ¦ 重复
r.har ¦ Har hafta ¦ Каждую неделю ¦ Every week ¦ 每周
r.toq ¦ Toq haftalar ¦ Нечётные недели ¦ Odd weeks ¦ 单周
r.juft ¦ Juft haftalar ¦ Чётные недели ¦ Even weeks ¦ 双周
r.bir ¦ Bir marta ¦ Один раз ¦ Once ¦ 一次
danH ¦ Qaysi haftadan ¦ С недели ¦ From week ¦ 从第几周
gachaH ¦ Qaysi haftagacha ¦ По неделю ¦ To week ¦ 到第几周
hozirgiH ¦ Tanlangan kun: {n}-hafta, {t} ¦ Выбранный день: неделя {n}, {t} ¦ Selected day: week {n}, {t} ¦ 所选日期：第{n}周，{t}
izoh ¦ Izoh ¦ Заметка ¦ Note ¦ 备注
izohP ¦ Mavzu, kerakli jihoz, havola… ¦ Тема, оборудование, ссылка… ¦ Topic, equipment, link… ¦ 主题、设备、链接……
nusxala ¦ Nusxalash ¦ Копировать ¦ Duplicate ¦ 复制
nusxalandi ¦ Nusxalandi ¦ Скопировано ¦ Duplicated ¦ 已复制
jadvalga ¦ Jadvalga qo'shish ¦ Добавить в расписание ¦ Add to timetable ¦ 加入课表
yangiDars ¦ Yangi dars ¦ Новое занятие ¦ New class ¦ 新课程
saqla ¦ Saqlash ¦ Сохранить ¦ Save ¦ 保存
saqlandi ¦ Saqlandi ¦ Сохранено ¦ Saved ¦ 已保存
saqlanmadi ¦ Brauzer saqlashga ruxsat bermadi: sahifa yopilsa, jadval yo'qoladi. Zaxira faylini oling. ¦ Браузер не дал сохранить: при закрытии расписание пропадёт. Скачайте копию. ¦ The browser blocked saving: the timetable will be lost when you close the page. Download a backup. ¦ 浏览器禁止保存：关闭页面后课表将丢失，请下载备份。
qoshildi ¦ Qo'shildi ¦ Добавлено ¦ Added ¦ 已添加
ochdi ¦ O'chirildi ¦ Удалено ¦ Deleted ¦ 已删除
kochdi ¦ Ko'chirildi ¦ Перенесено ¦ Moved ¦ 已移动
kochdi1 ¦ Faqat shu dars boshqa haftaga ko'chirildi ¦ Только это занятие перенесено на другую неделю ¦ Only this class moved to another week ¦ 仅此课移到了另一周
birbir ¦ Boshqa haftaga ko'chirish va takrorlanishni bittadan o'zgartiring ¦ Меняйте перенос на другую неделю и повтор по отдельности ¦ Change the week and the repeat separately ¦ 请分别修改所在周和重复方式
qm.kochir ¦ Qaysi darslar ko'chsin? ¦ Какие занятия перенести? ¦ Which classes should move? ¦ 移动哪些课？
qm.choz ¦ Qaysi darslar uzaysin yoki qisqarsin? ¦ У каких занятий изменить длину? ¦ Which classes should change length? ¦ 更改哪些课的时长？
qm.saqla ¦ O'zgarish qaysi darslarga tegishli? ¦ К каким занятиям применить? ¦ Apply the change to which classes? ¦ 更改应用于哪些课？
qm.ochir ¦ Qaysi darslar o'chsin? ¦ Какие занятия удалить? ¦ Which classes should be deleted? ¦ 删除哪些课？
qm.bu ¦ Faqat shu dars ¦ Только это ¦ Just this class ¦ 仅此课
qm.keyin ¦ Shu va keyingilari ¦ Это и следующие ¦ This and later ¦ 此课及以后
qm.hamma ¦ Hammasi ¦ Все ¦ All of them ¦ 全部
joy.bosh ¦ To'ldirish uchun vaqt ¦ Время для отработки ¦ Make-up slot ¦ 补课时间
joy.izoh ¦ Sizda dars yo'q, bayramga tushmaydigan vaqtlar. Guruhning boshqa darslarini dekanatdan aniqlang. ¦ Время, когда у вас нет занятий и праздника. Занятость группы уточните в деканате. ¦ Times when you are free and it isn't a holiday. Check the group's other classes with the dean's office. ¦ 您空闲且非假日的时间。班级其他课程请与教务处核实。
joy.yoq ¦ Semestr oxirigacha bo'sh vaqt topilmadi. ¦ До конца семестра свободного времени нет. ¦ No free slot before the semester ends. ¦ 学期结束前没有空档。
joy.bkun ¦ o'sha kuni boshqa dars yo'q ¦ в этот день других занятий нет ¦ no other classes that day ¦ 当天无其他课
joy.qoyildi ¦ Dars {s} kuniga qo'yildi ¦ Занятие поставлено на {s} ¦ Class placed on {s} ¦ 课程已安排到{s}
kr.lead ¦ Universitet o'qituvchisining shaxsiy jadvali: paralar, toq va juft haftalar, ko'chirilgan darslar va soatlar hisobi bir joyda. ¦ Личное расписание преподавателя: пары, чётные и нечётные недели, переносы и учёт часов в одном месте. ¦ A university teacher's own timetable: periods, odd and even weeks, moved classes and hour counts in one place. ¦ 大学教师的个人课表：课节、单双周、调课与学时统计集于一处。
kr.boshla ¦ O'z jadvalimni tuzaman ¦ Составить своё расписание ¦ Build my timetable ¦ 创建我的课表
kr.namuna ¦ Namunani ko'rish ¦ Посмотреть пример ¦ See an example ¦ 查看示例
kr.zaxira ¦ Zaxira faylingiz bormi? ¦ Есть файл копии? ¦ Have a backup file? ¦ 有备份文件？
kr.fayl ¦ Faylni tanlash ¦ Выбрать файл ¦ Choose file ¦ 选择文件
kr.1 ¦ Qo'ng'iroqlar qachon? ¦ Когда звонки? ¦ When do the bells ring? ¦ 作息时间是？
kr.1i ¦ Namuna vaqtlar turibdi, o'zingiznikiga moslang. O'ngda qanday ko'rinishi darrov chiqadi. ¦ Стоит примерное время, подстройте под своё. Результат сразу виден рядом. ¦ Sample times are filled in; adjust them to yours. The preview updates right away. ¦ 已填入示例时间，请按实际调整，预览即时更新。
orasi ¦ {a} va {b}-para orasi, daq ¦ Между {a} и {b}, мин ¦ Between {a} and {b}, min ¦ 第{a}与{b}节间（分）
kr.2 ¦ Semestr qachon? ¦ Когда семестр? ¦ When is the semester? ¦ 学期时间是？
kr.2i ¦ Haftalar va dam olish kunlari shu sanalardan hisoblanadi. Keyin o'zgartirsa bo'ladi. ¦ По этим датам считаются недели и праздники. Позже можно изменить. ¦ Weeks and holidays are counted from these dates. You can change them later. ¦ 周次与假日按此日期计算，之后可修改。
kr.3 ¦ Nimani, kimga, qayerda o'tasiz? ¦ Что, кому и где ведёте? ¦ What, whom and where do you teach? ¦ 教什么、教谁、在哪里？
kr.3i ¦ Vergul bilan yozing. Bo'sh qoldirib, keyin qo'shsangiz ham bo'ladi. ¦ Пишите через запятую. Можно оставить пустым и добавить позже. ¦ Separate with commas. You can leave these empty and add later. ¦ 用逗号分隔，也可留空以后再加。
kr.fan ¦ Masalan: Rangshunoslik, Kompozitsiya ¦ Например: Цветоведение, Композиция ¦ For example: Colour theory, Composition ¦ 例如：色彩学, 构图
kr.guruh ¦ Masalan: 101, 102, 205 ¦ Например: 101, 102, 205 ¦ For example: 101, 102, 205 ¦ 例如：101, 102, 205
kr.xona ¦ Masalan: 12, 214 ¦ Например: 12, 214 ¦ For example: 12, 214 ¦ 例如：12, 214
orqa ¦ Orqaga ¦ Назад ¦ Back ¦ 返回
davomet ¦ Davom etish ¦ Дальше ¦ Continue ¦ 继续
kr.tayyor ¦ Jadvalni ochish ¦ Открыть расписание ¦ Open the timetable ¦ 打开课表
kr.tayyorX ¦ Tayyor. Bo'sh katakni bosib, birinchi darsni qo'shing ¦ Готово. Нажмите пустую ячейку и добавьте занятие ¦ Ready. Tap an empty slot to add your first class ¦ 已就绪。点击空格添加第一节课
namuna.bor ¦ Bu namuna jadval: nomlar o'ylab topilgan. Bemalol sudrab, o'zgartirib ko'ring. ¦ Это пример, названия вымышлены. Смело перетаскивайте и меняйте. ¦ This is an example with made-up names. Drag and change anything. ¦ 这是示例，名称均为虚构，可随意拖动修改。
namuna.ozim ¦ O'zimnikini boshlash ¦ Начать своё ¦ Start my own ¦ 开始创建
namuna.s ¦ Namuna jadval o'chadi va sozlash boshlanadi. ¦ Пример будет удалён, начнётся настройка. ¦ The example will be cleared and setup will start. ¦ 示例将被清除并开始设置。
namuna.ochildi ¦ Namuna ochildi ¦ Пример открыт ¦ Example opened ¦ 示例已打开
nm.fan ¦ Rangshunoslik|Kompozitsiya|Raqamli grafika|Shrift san'ati ¦ Цветоведение|Композиция|Цифровая графика|Искусство шрифта ¦ Colour theory|Composition|Digital graphics|Type design ¦ 色彩学|构图|数字图形|字体设计
nm.ism ¦ Namuna O'qituvchi ¦ Пример Преподаватель ¦ Example Teacher ¦ 示例教师
nm.guruh ¦ {n}-guruh ¦ Гр. {n} ¦ Group {n} ¦ {n}班
nm.bino ¦ {n}-bino ¦ Корпус {n} ¦ Building {n} ¦ {n}号楼
js ¦ Bu sahifa JavaScript bilan ishlaydi. Brauzer sozlamasidan yoqing. ¦ Странице нужен JavaScript. Включите его в настройках браузера. ¦ This page needs JavaScript. Turn it on in your browser settings. ¦ 本页需要JavaScript，请在浏览器设置中启用。
title ¦ Dars jadvalim: o'qituvchining shaxsiy jadvali va kalendari | Eduhakimov ¦ Моё расписание: личный график и календарь преподавателя | Eduhakimov ¦ My timetable: a teacher's personal schedule and calendar | Eduhakimov ¦ 我的课表：教师个人课表与日历 | Eduhakimov
desc ¦ Universitet o'qituvchisi uchun dars jadvali: paralar va tanaffuslar, toq va juft haftalar, darsni sudrab ko'chirish, soatlar hisobi, kalendar fayli va chop etish. Internetsiz ishlaydi. ¦ Расписание для преподавателя вуза: пары и перерывы, чётные и нечётные недели, перенос перетаскиванием, учёт часов, файл календаря и печать. Работает без интернета. ¦ A timetable for university teachers: periods and breaks, odd and even weeks, drag to move, hour counts, calendar file and print. Works offline. ¦ 大学教师课表：课节与课间、单双周、拖动调课、学时统计、日历文件与打印。可离线使用。`;
  const TIL = ['uz', 'ru', 'en', 'zh'], D = { uz: {}, ru: {}, en: {}, zh: {} };
  M.trim().split('\n').forEach(q => { const p = q.split(' ¦ '); TIL.forEach((t, i) => { D[t]['dj.' + p[0].trim()] = p[i + 1]; }); });
  if (typeof window !== 'undefined') { (window.I18N_D = window.I18N_D || []).push(D); window.DJ_TIL = (t, k) => D[t]['dj.' + k] || D.uz['dj.' + k] || k; }
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})();
