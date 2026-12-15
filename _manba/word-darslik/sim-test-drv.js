(async()=>{
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const cfg=JSON.parse(document.getElementById('cfg').textContent);
const root=document.querySelector('.ww');const out=[];
const phs=()=>document.querySelector('[data-p].on').dataset.p;
function evEl(ev){return root.querySelector('[data-ev="'+ev+'"]')}
async function act(ev,val){
  if(ev==='dlg:name'){const i=root.querySelector('.adn');i.value=val||'Hisobot2';i.dispatchEvent(new Event('input',{bubbles:true}));return}
  if(ev==='dlg:type'||ev==='theme'){const s=evEl(ev);s.value=val;s.dispatchEvent(new Event('change',{bubbles:true}));return}
  if(ev==='search:type'){const i=root.querySelector('.asi');i.focus();i.value=val;i.dispatchEvent(new Event('input',{bubbles:true}));return}
  if(ev.indexOf('key:')===0){const k=ev.slice(4);const o={bubbles:true};if(k==='f12')o.key='F12';else if(k==='ctrl+f'){o.key='f';o.ctrlKey=true}else if(k==='alt+q'){o.key='q';o.altKey=true}else if(k==='ctrl+s'){o.key='s';o.ctrlKey=true}else if(k==='ctrl+f1'){o.key='F1';o.ctrlKey=true}root.focus();root.dispatchEvent(new KeyboardEvent('keydown',o));return}
  const e=evEl(ev);if(!e){out.push('NOEL '+ev);return}e.click();
}
const VAL={'dlg:type':'pdf','theme':'black','search:type':'ruler'};
const go=p=>document.querySelector('[data-p="'+p+'"]').click();
// bajar
go('bajar');await sl(300);
for(const st of cfg.bajar){await act(st.ev,VAL[st.ev]);await sl(120)}
await sl(500);
out.push('after bajar: phase='+phs()+' coach='+document.querySelector('.act').textContent.slice(0,70));
// sina / takror: eslab, ok ketma-ketligi bajar qadamlaridan olinadi
async function run(p,seq){go(p);await sl(300);for(const [ev,v] of seq){await act(ev,v);await sl(120)}await sl(700);
  const e=document.querySelector('.am-end');out.push(p+': ph='+phs()+' coach='+document.querySelector('.act').textContent.slice(0,40)+' end='+(!e.hidden)+' '+e.textContent.replace(/\s+/g,' ').slice(0,60))}
const SEQ=globalThis.__SEQ;await run("sina",SEQ[0]);await run("takror",SEQ[1]);
return out.join('\n');
})()
