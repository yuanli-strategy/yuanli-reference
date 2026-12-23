(()=>{
'use strict';
const $=q=>document.querySelector(q), all=(q,root=document)=>[...root.querySelectorAll(q)];
const entries=all('.entry'), books=all('.planbook'), keys=entries.map(el=>el.id);
let chosen=0, phase=0;
const setPressed=(els,idx)=>els.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===idx)));
const show=(arr,idx)=>arr.forEach((x,i)=>x.classList.toggle('active',i===idx));
function path(el,n){
 all('[data-path]',el).forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.path)===n)));
 show(all('.pathnote',el),n);
}
function plan(idx,stage){
 chosen=idx;phase=stage;
 show(books,chosen);show(all('.plan',books[chosen]),phase);
 setPressed(all('[data-pain]'),chosen);setPressed(all('[data-stage]'),phase);
 $('#toast').textContent='';$('#manual').hidden=true;
}
function brain(idx){
 setPressed(all('[data-brain]'),idx);
 show(all('.record'),idx);
}
function switchTo(idx){
 if(idx<0)return;
 show(entries,idx);brain(idx);
 all('#switch a').forEach((a,j)=>{if(j===idx)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
 plan(idx,phase)
}
function gotoSection(id){
 const n=keys.indexOf(id), el=n<0?document.getElementById(id):$('#reader');
 if(n>=0)switchTo(n);
 if(!el)return;
 if(id==='home'){window.scrollTo(0,0);return}
 el.scrollIntoView({block:'start'});
 if(n>=0)entries[n].querySelector('h3').focus({preventScroll:true})
}
function toText(){
 const active=$('.planbook.active .plan.active');
 return ['原力增长 · 企业大脑｜本周增长实验卡',active.querySelector('.planhd span:last-child').textContent,
 active.querySelector('h3').textContent,...all('dl div',active).map(d=>d.firstElementChild.textContent+'\n'+d.lastElementChild.textContent),
 active.querySelector('.labfoot').textContent,'负责人 __________　复盘时间 __________','实际观察 __________________________','下次决定　□ 继续　□ 调整　□ 暂停'].join('\n\n')
}
function manual(s){
 const field=$('#manual');field.value=s;field.hidden=false;field.focus();field.select();$('#toast').textContent='请复制下方已选中的实验卡内容。'
}
async function copy(){
 const str=toText();
 try{await navigator.clipboard.writeText(str);$('#toast').textContent='实验卡已复制，可以粘贴到下次经营会的议程里。';$('#manual').hidden=true}catch{manual(str)}
}
function download(){
 const t=toText();
 try{const blob=new Blob(['\ufeff'+t],{type:'text/plain;charset=utf-8'});
 const a=document.createElement('a'), url=URL.createObjectURL(blob);
 a.download='原力增长-'+books[chosen].querySelector('.planhd span:last-child').textContent.split(' · ')[0]+'-本周实验卡.txt';a.href=url;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
 $('#toast').textContent='若当前窗口未开始下载，可用「复制实验卡」带走内容。'
 }catch{manual(t)}
}
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 const id=a.getAttribute('href').slice(1);
 if(a.dataset.model!==undefined){const m=Number(a.dataset.model);brain(m);plan(m,phase)}
 try{if(location.hash!=='#'+id)history.pushState(null,'','#'+id)}catch{}
 gotoSection(id)
}));
all('[data-dim]').forEach(b=>b.addEventListener('click',()=>{
 const scope=b.closest('.comparepane'), idx=Number(b.dataset.dim);
 setPressed(all('[data-dim]',scope),idx);
 show(all('.hint',scope),idx);
}));
all('[data-brain]').forEach(b=>b.addEventListener('click',()=>{
 // Preserve the reading position when the preceding case changes height.
 const y=b.getBoundingClientRect().top;
 switchTo(Number(b.dataset.brain));
 window.scrollBy(0,b.getBoundingClientRect().top-y);
}));
all('[data-path]').forEach(b=>b.addEventListener('click',()=>path(b.closest('article'),Number(b.dataset.path))));
all('[data-pain]').forEach(b=>b.addEventListener('click',()=>plan(Number(b.dataset.pain),phase)));
all('[data-stage]').forEach(b=>b.addEventListener('click',()=>plan(chosen,Number(b.dataset.stage))));
$('#copy').addEventListener('click',copy);$('#save').addEventListener('click',download);
document.documentElement.classList.add('js');
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('popstate',()=>gotoSection(location.hash.slice(1)||'home'));
if(location.hash){
 const original=location.hash.slice(1);
 gotoSection(original);
 // Account for native fragment scrolling after the page is parsed.
 if(keys.includes(original))window.addEventListener('load',()=>{
  if(location.hash==='#'+original)requestAnimationFrame(()=>gotoSection(original));
 },{once:true});
}
})();
