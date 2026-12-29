(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),en=document.documentElement.lang==='en',motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lanes=$('.lanes'),pause=$('#pause'),matches=$('.matches');
if(lanes){
 const setPause=stop=>{
 lanes.classList.toggle('stopped',stop);
 pause.setAttribute('aria-pressed',String(stop));
 pause.textContent=stop?(en?'▶ Play':'▶ تشغيل الحركة'):(en?'Ⅱ Pause':'Ⅱ إيقاف الحركة');
 };
 setPause(motion);
 pause.onclick=()=>setPause(!lanes.classList.contains('stopped'));
 const original=all('.belt > div:first-child .partner');
 all('[data-filter]').forEach(el=>el.onclick=()=>{
  const kind=el.dataset.filter;
  all('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(el===btn)));
  matches.hidden=kind==='all'; lanes.hidden=pause.hidden=!matches.hidden;
  matches.replaceChildren(...original.filter(item=>item.dataset.kind===kind).map(item=>item.cloneNode(true)));
 });
}
all('[data-dialog]').forEach(btn=>btn.onclick=()=>document.getElementById(btn.dataset.dialog).showModal());
all('dialog').forEach(d=>{
 d.querySelector('.dismiss').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left||e.target===d&&e.clientX>d.getBoundingClientRect().right)d.close()}
});
all('[data-copy]').forEach(btn=>btn.onclick=async()=>{
 const original=btn.textContent;
 try{await navigator.clipboard.writeText(btn.dataset.copy);btn.textContent=en?'Copied':'تم النسخ'}
 catch{const r=document.createRange();r.selectNodeContents(btn.previousElementSibling);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent=en?'Select & copy':'انسخ النص المحدد'}
 setTimeout(()=>btn.textContent=original,1800);
});
const more=$('.more');
more.querySelector('summary').addEventListener('click',e=>e.stopPropagation());
document.addEventListener('click',e=>{if(!more.contains(e.target)||e.target.closest('a'))more.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')more.open=false});
const progress=$('.progress'),topBtn=$('#top');
function scrollState(){
 progress.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
 topBtn.hidden=scrollY<450;
}
topBtn.onclick=()=>scrollTo({top:0,behavior:motion?'instant':'smooth'});
addEventListener('scroll',scrollState,{passive:true});scrollState();
if(!motion&&'IntersectionObserver' in window){
 const ob=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;
 const node=e.target,total=Number(node.textContent),start=performance.now();ob.unobserve(node);
 function step(now){const t=Math.min(1,(now-start)/1050);node.textContent=Math.round(total*(1-(1-t)**3));if(t<1)requestAnimationFrame(step)}
 requestAnimationFrame(step)
 }));
 all('.numbers strong').forEach(el=>ob.observe(el));
}
const alt=$('.lang');
function sync(){if(!document.querySelector('form')||!location.search){alt.hash=location.hash}}
sync();addEventListener('hashchange',sync);
})();
(()=>{
const host=document.querySelector('.medlist');
if(!host)return;
const en=document.documentElement.lang==='en',choices=Array.from(host.querySelectorAll('button'));
const viewer=document.createElement('div');viewer.className='showcase';
viewer.innerHTML='<img alt=""><div><small></small><h3></h3><p></p><button class="btn"></button><div class="tools"><button class="previous"></button><button class="play"></button><button class="next"></button></div></div>';
host.before(viewer);
const q=s=>viewer.querySelector(s);
q('.previous').textContent=en?'Previous':'السابق';q('.next').textContent=en?'Next':'التالي';
q('.btn').textContent=en?'View details':'عرض التفاصيل';
let i=0,timer;
function show(index){
 i=(index+choices.length)%choices.length;
 const d=document.getElementById(choices[i].dataset.dialog);
 q('img').src=d.querySelector('img').src;
 q('small').textContent='0'+(i+1)+' / 07';
 q('h3').textContent=d.querySelector('h3').textContent;
 q('p').textContent=d.querySelector('p').textContent;
 choices.forEach((c,n)=>c.classList.toggle('selected',i===n));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)q('img').animate([{opacity:.65},{opacity:1}],{duration:550});
}
function auto(run){
 clearInterval(timer);timer=null;
 if(run)timer=setInterval(()=>{if(!document.hidden&&!document.querySelector('dialog[open]')&&viewer.getBoundingClientRect().bottom>0&&viewer.getBoundingClientRect().top<innerHeight)show(i+1)},6500);
 q('.play').textContent=run?(en?'Pause':'إيقاف'):(en?'Play':'تشغيل');
}
q('.next').onclick=()=>{auto(false);show(i+1)};
q('.previous').onclick=()=>{auto(false);show(i-1)};
q('.play').onclick=()=>auto(!timer);
q('.btn').onclick=()=>document.getElementById(choices[i].dataset.dialog).showModal();
choices.forEach((c,n)=>c.addEventListener('click',()=>{auto(false);show(n)}));
show(0);auto(!matchMedia('(prefers-reduced-motion: reduce)').matches);
})();
