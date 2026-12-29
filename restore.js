(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const en=document.documentElement.lang==='en', reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce && 'IntersectionObserver' in window){
 const enter=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;
 enter.unobserve(e.target);
 e.target.animate([{opacity:.15,transform:'translateY(17px)'},{opacity:1,transform:'translateY(0)'}],{duration:620,easing:'cubic-bezier(.18,.7,.3,1)'})
 }),{threshold:.08});
 all('section h2,.panels article,.oldmed button,#mapview article,.values,.directory,.links').forEach(el=>enter.observe(el));
}
const reader=$('.reader');
if(!reader)return;
const thumbnails=all('[data-number]'),frame=$('.frame'),image=$('#sheet'),play=frame,track=$('.thumbs');
let current=0, canRun=false, timer, playing=!reduce, startX=0,startY=0;
const interval=6500;
function reset(){
 clearTimeout(timer);
 if(!playing||!canRun||document.hidden||document.querySelector('dialog[open]'))return;

 timer=setTimeout(()=>show(current+1),interval);
}
function show(n,manual=false){
 if(manual)playing=false;

 current=(n+27)%28+1;
 play.setAttribute('aria-label',playing?(en?'Pause slideshow':'إيقاف العرض'):(en?'Play slideshow':'تشغيل العرض'));
 play.setAttribute('aria-pressed',String(playing));
 const src='images/page'+current+'.jpg';
 if(image.getAttribute('src')!==src){
  const outgoing=frame.querySelector('.outgoing');
  image.onload=null;
  if(!reduce && image.complete && image.naturalWidth){
   outgoing?.remove();
   const prev=image.cloneNode();
   prev.removeAttribute('id');prev.alt='';prev.className='outgoing';prev.loading='eager';
   frame.append(prev);
  }
  const prev=frame.querySelector('.outgoing');
  if(prev){
   image.onload=()=>{
    image.onload=null;
    const fade=prev.animate([{opacity:1},{opacity:0}],{duration:800,easing:'ease-in-out',fill:'forwards'});
    fade.onfinish=()=>prev.remove();
   };
  }
  image.src=src;
 }
 image.alt=(en?'Work Luxury profile, page ':'ملف الشركة، صفحة ')+current;

 thumbnails.forEach((btn,i)=>btn.setAttribute('aria-current',String(i===current-1)));
 const active=thumbnails[current-1];
 track.scrollTo({left:active.offsetLeft-(track.clientWidth-active.clientWidth)/2,behavior:reduce?'instant':'smooth'});
 if(canRun){const next=new Image();next.src='images/page'+(current%28+1)+'.jpg'}
 reset();
}
let swipeEnd=0;play.onclick=()=>{if(performance.now()-swipeEnd<350)return;playing=!playing;show(current)};
all('[data-move]').forEach(btn=>btn.onclick=()=>show(current+Number(btn.dataset.move),true));
thumbnails.forEach(btn=>btn.onclick=()=>show(Number(btn.dataset.number),true));
all('[data-page]').forEach(btn=>btn.onclick=()=>{show(Number(btn.dataset.page),true);$('#profile').scrollIntoView({behavior:reduce?'instant':'smooth'})});
frame.setAttribute('role','button');frame.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();play.click()}});
frame.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(current+((e.key==='ArrowRight')===en?1:-1),true)}});
frame.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
frame.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>34&&Math.abs(dx)>1.3*Math.abs(dy)){swipeEnd=performance.now();show(current+((dx<0)===en?1:-1),true)}},{passive:true});
document.addEventListener('visibilitychange',reset);
all('dialog').forEach(d=>d.addEventListener('close',reset));
const first=Number(new URLSearchParams(location.search).get('page'));
show(Number.isInteger(first)&&first>0&&first<=28?first:1,first>0);
new IntersectionObserver(([e])=>{canRun=e.intersectionRatio>=.32;reset()},{threshold:[0,.32]}).observe(frame);
})();

(()=>{
 const head=document.querySelector('header');
 const navLinks=[...head.querySelectorAll('nav > a')];
 const localHome=document.querySelector('.hero');
 if(!localHome)return;
 function mark(){
 const sections=[...document.querySelectorAll('main section[id]')];
 const current=sections.filter(s=>s.getBoundingClientRect().top<=110).pop();
 const id=current?.id||'';
 const target=['contact','request','offices','maps'].includes(id)?'#contact':id==='medical'?'#medical':'#'+id;
 navLinks.forEach(a=>{
 const selected=(a.hash===target)||(!a.hash&&a.href.includes('index.html')&&!id);
 if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 });
 }
 window.addEventListener('scroll',mark,{passive:true});mark();
})();
