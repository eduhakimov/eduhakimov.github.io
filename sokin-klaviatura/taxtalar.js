/* Klaviaturalar: joylashuv, rang, tovush */
const q=(s)=>s.split('');
const F=[['Tab',1.5],...q('QWERTYUIOP[]'),['\\',1.5]],G=[['Caps',1.75],...q("ASDFGHJKL;'"),['Enter',2.25]],H=[['Shift',2.25],...q('ZXCVBNM,./'),['ShiftR',2.75]],J=[['Ctrl',1.25],['Win',1.25],['Alt',1.25],['Space',6.25],['AltR',1.25],['Fn',1.25],['Menu',1.25],['CtrlR',1.25]];
function qator(R,y0,x0){const o=[];R.forEach((r,y)=>{let x=x0||0;r.forEach(k=>{if(typeof k==='number'){x+=k;return;}const [n,w=1,h=1]=Array.isArray(k)?k:[k];if(n)o.push({n,x:x+w/2,y:y0+y+h/2,w,h});x+=w;});});return o;}
const L60=()=>qator([['Esc',...q('1234567890-='),['Back',2]],F,G,H,J],0);
const L84=()=>[...qator([['Esc',1,'F1','F2','F3','F4',.5,'F5','F6','F7','F8',.5,'F9','F10','F11','F12']],0),...qator([['`',...q('1234567890-='),['Back',2]],F,G,H,J],1.25),...qator([['Ins','Home','PgUp'],['Del','End','PgDn']],1.25,15.25),...qator([[1,'Up'],['Left','Down','Right']],4.25,15.25)];
const L47=()=>qator([['Tab',...q('QWERTYUIOP'),'Back'],['Esc',...q('ASDFGHJKL;'),'Enter'],['Shift',...q('ZXCVBNM,./'),'ShiftR'],['Ctrl','Fn','Alt','Win',"'",['Space',2],'[','Left','Down','Up','Right']],0);
const L17=()=>qator([['Num','/','*','-'],['7','8','9',['+',1,2]],['4','5','6'],['1','2','3',['NEnter',1,2]],[['0',2],'.']],0);
const LYM=()=>[...qator([q('1234567890')],0,.25),...qator([q('QWERTYUIOP')],1.08,.5),...qator([q('ASDFGHJKL;')],2.16,.75),...qator([['Shift',...q('ZXCVBNM,.'),'Enter']],3.24,0),...qator([[['Space',6.25]]],4.36,2.4)];
export const TAXTALAR=[
 {id:'paxta',nom:'Paxta',izoh:'Yumshoq va tekis',j:L60,sv:0,tez:.94,kuch:.85,qop:'#f3eee3',mod:'#b9cdb9',aks:'#e7a99a',yoz:'#6a6f66',myoz:'#3f5745',korpus:'#ece5d8',poya:'#d9b7ad',yal:0,mato:['#46536e','#2c3854','#7387a8']},
 {id:'lojuvard',nom:'Lojuvard',izoh:'Mayin qirrali',j:L60,sv:1,tez:.98,kuch:.9,qop:'#1f489f',mod:'#122b6e',aks:'#e2a83e',yoz:'#f3cf83',myoz:'#e2b45c',korpus:'#0f1c4c',poya:'#a96a35',yal:1,mato:['#7a5a2c','#4d3517','#b98f4b']},
 {id:'anor',nom:'Anor',izoh:'Ixcham va to\'q',j:L47,sv:3,tez:.9,kuch:.95,qop:'#b32434',mod:'#efdcc4',aks:'#5d7f45',yoz:'#ffe6d4',myoz:'#8c1f2c',korpus:'#4c1017',poya:'#2b2b2e',yal:1,mato:['#39513a','#223423','#71906a']},
 {id:'yongoq',nom:'Yong\'oq',izoh:'Yog\'och korpusli',j:L84,sv:3,tez:1,kuch:.9,qop:'#e9dcc3',mod:'#8a6242',aks:'#c86b35',yoz:'#5b422d',myoz:'#f4e5cb',korpus:'yogoch',poya:'#30302f',yal:0,mato:['#274a4c','#17302f','#5a8c89']},
 {id:'tun',nom:'Tun',izoh:'Chertki, nur sochadi',j:L60,sv:2,tez:1,kuch:.72,qop:'#23252f',mod:'#191b24',aks:'#2c2f3c',yoz:'nur',myoz:'nur',korpus:'#0e0f15',poya:'#3c7fd1',yal:.4,mato:['#33284f','#1d1733','#64519a']},
 {id:'hisobchi',nom:'Hisobchi',izoh:'17 tugma, bir daqiqa',j:L17,sv:0,tez:.86,kuch:.9,qop:'#e9f0ec',mod:'#2c9a92',aks:'#ef8a43',yoz:'#28514f',myoz:'#f2fffb',korpus:'#1d5a58',poya:'#c4483f',yal:.5,mato:['#7a4a36','#4b2a1d','#bd8468']},
 {id:'mashinka',nom:'Mashinka',izoh:'Dumaloq, eski usul',j:LYM,sv:2,tez:.8,kuch:.8,doira:1,qop:'#f1e6cd',mod:'#26231f',aks:'#8d2b24',yoz:'#2a2521',myoz:'#f1e6cd',korpus:'#1f2b28',poya:'#8b8b88',yal:1,mato:['#6b2f35','#421a20','#a8606a']}
];
export const BELGI={Back:'⌫',Enter:'⏎',NEnter:'⏎',Shift:'⇧',ShiftR:'⇧',Tab:'⇥',Caps:'⇪',Win:'✦',AltR:'Alt',CtrlR:'Ctrl',Menu:'≡',Up:'↑',Down:'↓',Left:'←',Right:'→',Space:'',Num:'№','*':'×','/':'/','-':'−'};
export const MOD=/^(Esc|Back|Tab|Caps|Enter|NEnter|Shift|ShiftR|Ctrl|CtrlR|Win|Alt|AltR|Fn|Menu|Ins|Del|Home|End|PgUp|PgDn|Up|Down|Left|Right|F\d+|Num|\/n|\*|\+)$/;
export const KOD={Escape:'Esc',Backspace:'Back',Tab:'Tab',CapsLock:'Caps',Enter:'Enter',ShiftLeft:'Shift',ShiftRight:'ShiftR',ControlLeft:'Ctrl',ControlRight:'CtrlR',AltLeft:'Alt',AltRight:'AltR',MetaLeft:'Win',ContextMenu:'Menu',Space:'Space',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backquote:'`',ArrowUp:'Up',ArrowDown:'Down',ArrowLeft:'Left',ArrowRight:'Right',Insert:'Ins',Delete:'Del',Home:'Home',End:'End',PageUp:'PgUp',PageDown:'PgDn',NumLock:'Num',NumpadDivide:'/',NumpadMultiply:'*',NumpadSubtract:'-',NumpadAdd:'+',NumpadEnter:'NEnter',NumpadDecimal:'.'};
