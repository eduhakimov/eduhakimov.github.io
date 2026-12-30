/* Klaviaturalar: joylashuv, rang, tovush */
const q=(s)=>s.split('');
const F=[['Tab',1.5],...q('QWERTYUIOP[]'),['\\',1.5]],G=[['Caps',1.75],...q("ASDFGHJKL;'"),['Enter',2.25]],H=[['Shift',2.25],...q('ZXCVBNM,./'),['ShiftR',2.75]],J=[['Ctrl',1.25],['Win',1.25],['Alt',1.25],['Space',6.25],['AltR',1.25],['Fn',1.25],['Menu',1.25],['CtrlR',1.25]];
function qator(R,y0,x0){const o=[];R.forEach((r,y)=>{let x=x0||0;r.forEach(k=>{if(typeof k==='number'){x+=k;return;}const [n,w=1,h=1]=Array.isArray(k)?k:[k];if(n)o.push({n,x:x+w/2,y:y0+y+h/2,w,h});x+=w;});});return o;}
const L60=()=>qator([['Esc',...q('1234567890-='),['Back',2]],F,G,H,J],0);
const L84=()=>[...qator([['Esc',1,'F1','F2','F3','F4',.5,'F5','F6','F7','F8',.5,'F9','F10','F11','F12']],0),...qator([['`',...q('1234567890-='),['Back',2]],F,G,H,J],1.25),...qator([['Ins','Home','PgUp'],['Del','End','PgDn']],1.25,15.25),...qator([[1,'Up'],['Left','Down','Right']],4.25,15.25)];
const L47=()=>qator([['Tab',...q('QWERTYUIOP'),'Back'],['Esc',...q('ASDFGHJKL;'),'Enter'],['Shift',...q('ZXCVBNM,./'),'ShiftR'],['Ctrl','Fn','Alt','Win',"'",['Space',2],'[','Left','Down','Up','Right']],0);
const L17=()=>qator([['Num','/','*','-'],['7','8','9',['+',1,2]],['4','5','6'],['1','2','3',['NEnter',1,2]],[['0',2],'.']],0);
const LYM=()=>[...qator([q('1234567890')],0,.25),...qator([q('QWERTYUIOP')],1.08,.5),...qator([q('ASDFGHJKL;')],2.16,.75),...qator([['Shift',...q('ZXCVBNM,.'),'Enter']],3.24,0),...qator([[['Space',6.25]]],4.36,2.4)];
const O='1234567890-=',P1=[['Ctrl',1.25],['Win',1.25],['Alt',1.25],['Space',6.25],'AltR','Fn','CtrlR','Left','Down','Right'],H1=[['Shift',2.25],...q('ZXCVBNM,./'),['ShiftR',1.75],'Up'],FQ=['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12'];
const L65=()=>qator([['Esc',...q(O),['Back',2],'Del'],[...F,'Home'],[...G,'PgUp'],[...H1,'PgDn'],P1],0);
const L75=()=>[...qator([['Esc',...FQ,'Ins','Del','Menu']],0),...qator([['`',...q(O),['Back',2],'Home'],[...F,'PgUp'],[...G,'PgDn'],[...H1,'End'],P1],1.15)];
const L96=()=>[...qator([['Esc',...FQ,'Ins','Del','Home','End','PgUp','PgDn']],0),...qator([['`',...q(O),['Back',2],'Num','N/','N*','N-'],[...F,'N7','N8','N9',['N+',1,2]],[...G,'N4','N5','N6'],[...H1,'N1','N2','N3',['NEnter',1,2]],[...P1,'N0','N.']],1.15)];
const L100=()=>[...L84(),...qator([['Num','N/','N*','N-'],['N7','N8','N9',['N+',1,2]],['N4','N5','N6'],['N1','N2','N3',['NEnter',1,2]],[['N0',2],'N.']],1.25,18.5)];
/* o'lchamlar: foiz to'liq klaviaturaga nisbatan */
export const OLCHAM=[
 {id:'17',nom:'Raqamlar',foiz:'Numpad',izoh:'Eng tez teriladi',j:L17},{id:'40',nom:'40%',foiz:'40%',izoh:'Telefonda qulay',j:L47},{id:'60',nom:'60%',foiz:'60%',izoh:'Strelkasiz, ixcham',j:L60},{id:'65',nom:'65%',foiz:'65%',izoh:'Strelkalari bor',j:L65},{id:'75',nom:'75%',foiz:'75%',izoh:'F qatori bilan',j:L75},{id:'80',nom:'80% (TKL)',foiz:'80%',izoh:'Raqamlar bloki yo\'q',j:L84},{id:'96',nom:'96%',foiz:'96%',izoh:'To\'liq, lekin zich',j:L96},{id:'100',nom:'100%',foiz:'100%',izoh:'To\'liq klaviatura',j:L100},{id:'eski',nom:'Mashinka',foiz:'Eski usul',izoh:'Dumaloq tugmalar',j:LYM,doira:1}];
/* switchlar: har biri haqiqiy yozuvdan. tur: s silliq, z sezilarli, c chertki, b boshqa */
export const SVITCH=[
 {id:'mayin',nom:'Mayin',tur:'s',izoh:'Yumshoq, past ovoz',tana:'#5a5560',poya:'#d9b7ad',tez:.96,kuch:.85},
 {id:'gateron-qora',nom:'Gateron Black',tur:'s',izoh:'Silliq va to\'q',tana:'#5b606b',poya:'#26262b',tez:1,kuch:.9},
 {id:'cherry-qora',nom:'Cherry MX Black',tur:'s',izoh:'Qalin, og\'ir zarb',tana:'#45454f',poya:'#1d1d21',tez:.95,kuch:.92},
 {id:'yigma',nom:'Qo\'lda yig\'ilgan',tur:'s',izoh:'Moylangan, bo\'g\'iq',tana:'#cfc6b6',poya:'#7a5cc0',tez:1,kuch:.9},
 {id:'cherry-jigar',nom:'Cherry MX Brown',tur:'z',izoh:'Yengil do\'ngligi bor',tana:'#45454f',poya:'#8a5a33',tez:1,kuch:.88},
 {id:'qirrali',nom:'Qirrali',tur:'z',izoh:'Aniq va ravshan',tana:'#4a4a55',poya:'#c98a4a',tez:.98,kuch:.9},
 {id:'kenguru',nom:'Baby Kangaroo',tur:'z',izoh:'Keskin do\'nglik',tana:'#e7dcc6',poya:'#e0b23c',tez:1,kuch:.9},
 {id:'topre',nom:'Topre',tur:'z',izoh:'Rezinali, yumshoq "tuk"',tana:'#6d6f78',poya:'#8d7fb5',tez:1,kuch:.82},
 {id:'alps',nom:'Alps Orange',tur:'z',izoh:'Eski Apple klaviaturasi',tana:'#4a4a4a',poya:'#ef7d2b',tez:1,kuch:.88},
 {id:'cherry-kok',nom:'Cherry MX Blue',tur:'c',izoh:'Mashhur "chiq-chiq"',tana:'#cfd8e8',poya:'#3c7fd1',tez:1,kuch:.74},
 {id:'gateron-kok',nom:'Gateron Blue',tur:'c',izoh:'Yorqin chertki',tana:'#dfe7ee',poya:'#2f9bd8',tez:1,kuch:.76},
 {id:'model-f',nom:'IBM Model F',tur:'c',izoh:'1980-yillar, prujinali',tana:'#8a8578',poya:'#3b3a36',tez:1,kuch:.78},
 {id:'prujina',nom:'Prujinali',tur:'c',izoh:'Prujina "jaranglaydi"',tana:'#a59f8e',poya:'#54504a',tez:1,kuch:.78},
 {id:'mashinka',nom:'Yozuv mashinkasi',tur:'b',izoh:'Bolg\'acha zarbi',tana:'#6b655c',poya:'#a9a49a',tez:1,kuch:.78},
 {id:'membrana',nom:'Membrana',tur:'b',izoh:'Oddiy ofis klaviaturasi',tana:'#b9bcc2',poya:'#e8e8ea',tez:1,kuch:.75},
 {id:'noutbuk',nom:'Noutbuk',tur:'b',izoh:'Past, tez bosiladi',tana:'#7c828c',poya:'#d5d8dd',tez:1,kuch:.68},
 {id:'apple',nom:'Apple',tur:'b',izoh:'Yupqa, quruq ovoz',tana:'#c9ccd1',poya:'#ffffff',tez:1,kuch:.7}];
export const TURLAR={s:'Silliq',z:'Sezilarli',c:'Chertki',b:'Boshqa'};
export const RANG=[
 {id:'paxta',nom:'Paxta',qop:'#f3eee3',mod:'#b9cdb9',aks:'#e7a99a',yoz:'#6a6f66',myoz:'#3f5745',korpus:'#ece5d8',yal:0,mato:['#46536e','#2c3854','#7387a8'],ayoz:'#5c2a20',jim:1},
 {id:'lojuvard',nom:'Lojuvard',qop:'#1f489f',mod:'#122b6e',aks:'#e2a83e',yoz:'#f3cf83',myoz:'#e2b45c',korpus:'#0f1c4c',yal:1,mato:['#7a5a2c','#4d3517','#b98f4b'],ayoz:'#2a1a05'},
 {id:'anor',nom:'Anor',qop:'#b32434',mod:'#efdcc4',aks:'#5d7f45',yoz:'#ffe6d4',myoz:'#8c1f2c',korpus:'#4c1017',yal:1,mato:['#39513a','#223423','#71906a']},
 {id:'yongoq',nom:'Yong\'oq',qop:'#e9dcc3',mod:'#8a6242',aks:'#c86b35',yoz:'#5b422d',myoz:'#f4e5cb',korpus:'yogoch',yal:0,mato:['#274a4c','#17302f','#5a8c89'],jim:1},
 {id:'tun',nom:'Tun nuri',qop:'#23252f',mod:'#191b24',aks:'#2c2f3c',yoz:'nur',myoz:'nur',korpus:'#0e0f15',yal:.4,mato:['#33284f','#1d1733','#64519a'],jim:1},
 {id:'marjon',nom:'Marjon',qop:'#e9f0ec',mod:'#2c9a92',aks:'#ef8a43',yoz:'#28514f',myoz:'#f2fffb',korpus:'#1d5a58',yal:.5,mato:['#7a4a36','#4b2a1d','#bd8468']},
 {id:'mashinka',nom:'Eski yozuv',qop:'#f1e6cd',mod:'#26231f',aks:'#8d2b24',yoz:'#2a2521',myoz:'#f1e6cd',korpus:'#1f2b28',yal:1,mato:['#6b2f35','#421a20','#a8606a'],jim:1},
 {id:'qor',nom:'Qor',qop:'#f7f9fb',mod:'#cfdbe6',aks:'#6ea8d8',yoz:'#4a5968',myoz:'#33475a',korpus:'#dfe6ec',yal:.3,mato:['#3c5a70','#233a4b','#7fa3bb'],ayoz:'#12324c'},
 {id:'shaftoli',nom:'Shaftoli',qop:'#ffd9c7',mod:'#f2a68c',aks:'#e0604c',yoz:'#8a3c2c',myoz:'#5c1f14',korpus:'#f6e6dc',yal:0,mato:['#7d4a52','#50292f','#bf8289']},
 {id:'zaytun',nom:'Zaytun',qop:'#d9d6b0',mod:'#66703a',aks:'#c58a2b',yoz:'#4a4e26',myoz:'#f0edce',korpus:'#3a4022',yal:0,mato:['#6a4a2a','#432c16','#a77c4c']},
 {id:'binafsha',nom:'Binafsha',qop:'#c9b8ec',mod:'#5b3fa0',aks:'#f0a3c8',yoz:'#43307a',myoz:'#efe6ff',korpus:'#2c1f52',yal:.4,mato:['#2d3f66','#182540','#5f7bb0'],ayoz:'#54193a'},
 {id:'zafaron',nom:'Za\'faron',qop:'#f0b429',mod:'#3a2f2a',aks:'#b3392b',yoz:'#4a2c05',myoz:'#f4c95a',korpus:'#2a211d',yal:.6,mato:['#31504c','#1a312e','#66908a']},
 {id:'komir',nom:'Ko\'mir',qop:'#2f3137',mod:'#1d1e22',aks:'#e2542f',yoz:'#e8e6e0',myoz:'#b9b6ae',korpus:'#141518',yal:.2,mato:['#56585e','#35373c','#85888f']},
 {id:'firuza',nom:'Firuza',qop:'#35b6ad',mod:'#0f6f74',aks:'#f4e3c0',yoz:'#eafffb',myoz:'#d8fff9',korpus:'#e9e2d2',yal:1,mato:['#7b3b2a','#4c2016','#b9725a'],ayoz:'#2a4a48'}];
/* tayyor to'plamlar */
export const TAXTALAR=[['paxta','Paxta','60','mayin','paxta'],['lojuvard','Lojuvard','60','qirrali','lojuvard'],['anor','Anor','40','cherry-qora','anor'],['yongoq','Yong\'oq','80','cherry-qora','yongoq'],['tun','Tun','60','cherry-kok','tun'],['hisobchi','Hisobchi','17','mayin','marjon'],['mashinka','Mashinka','eski','mashinka','mashinka']].map(([id,nom,o,s,r])=>({id,nom,o,s,r}));
export function yasa(o,s,r){const a=OLCHAM.find(x=>x.id===o)||OLCHAM[2],b=SVITCH.find(x=>x.id===s)||SVITCH[0],c=RANG.find(x=>x.id===r)||RANG[0];return{...c,o:a.id,j:a.j,doira:a.doira,sv:b.id,tez:b.tez,kuch:b.kuch,tana:b.tana,poya:b.poya,s:b.id,r:c.id,kod:a.id+b.id+c.id};}
export const BELGI={Back:'⌫',Enter:'⏎',NEnter:'⏎',Shift:'⇧',ShiftR:'⇧',Tab:'⇥',Caps:'⇪',Win:'✦',AltR:'Alt',CtrlR:'Ctrl',Menu:'≡',Up:'↑',Down:'↓',Left:'←',Right:'→',Space:'',Num:'№',N0:'0',N1:'1',N2:'2',N3:'3',N4:'4',N5:'5',N6:'6',N7:'7',N8:'8',N9:'9','N.':'.','N/':'/','N*':'×','N-':'−','N+':'+','*':'×','/':'/','-':'−'};
export const MOD=/^(Esc|Back|Tab|Caps|Enter|NEnter|Shift|ShiftR|Ctrl|CtrlR|Win|Alt|AltR|Fn|Menu|Ins|Del|Home|End|PgUp|PgDn|Up|Down|Left|Right|F\d+|Num|N[\/*+-]|\/n|\*|\+)$/;
export const KOD={Escape:'Esc',Backspace:'Back',Tab:'Tab',CapsLock:'Caps',Enter:'Enter',ShiftLeft:'Shift',ShiftRight:'ShiftR',ControlLeft:'Ctrl',ControlRight:'CtrlR',AltLeft:'Alt',AltRight:'AltR',MetaLeft:'Win',ContextMenu:'Menu',Space:'Space',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backquote:'`',ArrowUp:'Up',ArrowDown:'Down',ArrowLeft:'Left',ArrowRight:'Right',Insert:'Ins',Delete:'Del',Home:'Home',End:'End',PageUp:'PgUp',PageDown:'PgDn',NumLock:'Num',NumpadDivide:'/',NumpadMultiply:'*',NumpadSubtract:'-',NumpadAdd:'+',NumpadEnter:'NEnter',NumpadDecimal:'.'};
