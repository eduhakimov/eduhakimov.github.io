# lingvix-reading/index.html: ruxsat kelguncha vaqtinchalik sahifa
import io,json,os
q=io.open('kutubxona/index.html',encoding='utf-8').read()
pre=q[q.index('<script>try'):q.index('<link rel="stylesheet" href="zal.css')]
hd=q[q.index('<header'):q.index('</header>')+9].replace('href="../"','href="/"')
S={'t':("Lingvix Reading | Eduhakimov","Lingvix Reading | Eduhakimov","Lingvix Reading | Eduhakimov","Lingvix Reading | Eduhakimov"),
'h':("Reading testlari vaqtincha yopiq","Reading tests are closed for now","Тесты Reading временно закрыты","阅读测试暂时关闭"),
'p':("Matnlar mualliflar va nashriyotlardan ruxsat kelguncha olib turildi. Natijalaringiz shu qurilmada saqlanib turibdi.","The texts are offline until the authors and publishers give permission. Your results are still saved on this device.","Тексты убраны до получения разрешения авторов и издательств. Ваши результаты сохранены на этом устройстве.","在获得作者和出版社许可之前，文章已下线。您的成绩仍保存在此设备上。"),
'g':("Hozircha shu yerda davom eting","Keep learning here","Продолжайте здесь","先在这里继续学习"),
'v':("So'zlar, testlar va takrorlash","Words, tests and review","Слова, тесты и повторение","单词、测试与复习"),
'm':("Grammatika darslari va mashqlari","Grammar lessons and exercises","Уроки и упражнения по грамматике","语法课程与练习"),
'k':("Kitob o'qish zali","Reading room","Читальный зал","阅读室"),
'e':("Bitta ochiq test: matn, tarjima va savollar","One open test: text, translation and questions","Один открытый тест: текст, перевод и вопросы","一套开放测试：文章、翻译与题目"),
'kd':("Kitobni varaqlab o'qing va belgilang","Page through and highlight","Листайте и выделяйте","翻阅并标注")}
L=('uz','en','ru','zh');I={l:{'lr.'+k:v[i] for k,v in S.items()} for i,l in enumerate(L)}
d=lambda k,t:f'<{t} data-i18n="lr.{k}">{S[k][0]}</{t}>'
h=f'''<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title data-i18n="lr.t">{S['t'][0]}</title><meta name="description" content="{S['h'][0]}"><meta name="robots" content="noindex">
{pre}<link rel="stylesheet" href="/kutubxona/zal.css?v=9"><link rel="icon" href="/favicon.ico" sizes="any">
<style>.lr{{max-width:none;padding:clamp(28px,7vw,84px) 0 72px}}.lr h1{{max-width:16ch;text-wrap:balance}}.lr>p{{max-width:56ch}}.lr h2{{margin:44px 0 14px;font-size:20px}}.lr ul{{list-style:none;margin:0;padding:0;display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr))}}.lr li a{{display:block;padding:22px;border-radius:18px;text-decoration:none;color:inherit;border:1px solid color-mix(in srgb,currentColor 16%,transparent);background:linear-gradient(150deg,color-mix(in srgb,#ff8a3c 20%,transparent),transparent 62%)}}.lr li b{{display:block;font-size:18px}}.lr li span{{opacity:.78;font-size:16px}}</style></head><body>
{hd}
<main class="wrap"><section class="kz-h lr">{d('h','h1')}{d('p','p')}{d('g','h2')}<ul>
<li><a href="/lingvix-reading/eski/"><b lang="en">Catching the Wind</b>{d('e','span')}</a></li><li><a href="/lingvix-vocabulary/"><b>Lingvix Vocabulary</b>{d('v','span')}</a></li><li><a href="/grammatika-metro/"><b>Grammatika Metro</b>{d('m','span')}</a></li><li><a href="/kutubxona/">{d('k','b')}{d('kd','span')}</a></li></ul></section></main>
<script>(window.I18N_D=window.I18N_D||[]).push({json.dumps(I,ensure_ascii=False)})</script>
<script src="/i18n.js"></script><script src="/mavzu.js"></script>
</body></html>
'''
io.open('lingvix-reading/index.html','w',encoding='utf-8',newline='\n').write(h)
