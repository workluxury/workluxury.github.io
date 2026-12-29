(()=>{

const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),en=document.documentElement.lang==='en',t=(a,b)=>en?b:a,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

const mega=$('.mega'),more=$('.more');

mega.querySelector('summary').onclick=e=>{e.stopPropagation();more.open=false};

more.addEventListener('toggle',()=>{if(more.open)mega.open=false});

document.addEventListener('click',()=>mega.open=false);

document.addEventListener('keydown',e=>{if(e.key==='Escape')mega.open=false});

const lookup=$('#lookup'),field=lookup.querySelector('input'),results=$('.results');

function normalize(s){return s.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim()}

function search(){

 const words=normalize(field.value).split(/\s+/);

 const data=wlIndex.filter(([url,title,text])=>words.every(w=>normalize(title+' '+text+' '+url).includes(w))).sort((a,b)=>Number(normalize(b[1]).includes(words[0]))-Number(normalize(a[1]).includes(words[0])));

 results.replaceChildren();

 data.slice(0,18).forEach(([url,name,text,path])=>{

  const a=document.createElement('a'),img=new Image();

  a.href=url;img.src=path.replace('-hq.jpg','.jpg');img.alt='';a.append(img,name);a.onclick=()=>lookup.close();results.append(a)

 });

 if(!data.length)results.textContent=t('لا توجد نتائج. جرّب كلمة أقصر.','No results. Try a shorter term.');

}

$('.find').onclick=()=>{field.value='';search();lookup.showModal();field.focus()};

field.oninput=search;field.onkeydown=e=>{if(e.key==='Enter')results.querySelector('a')?.click()};

const hero=$('.panorama');

if(hero){

 const slides=[['#services',t('الرياض','Riyadh'),null],...[wlIndex[7],...wlIndex.slice(0,7)].map(([url,label,,path])=>[url,label,path])],dots=$('.ticks'),title=$('.sceneControls a'),toggle=$('.toggleHero');

 let sequence=0;let n=0,playing=!reduce,visible=true,interval;

 function update(){

  clearInterval(interval);hero.classList.toggle('still',!playing);

  toggle.textContent=playing?'Ⅱ':'▶';toggle.setAttribute('aria-label',playing?t('إيقاف صور الواجهة','Pause scenery'):t('تشغيل صور الواجهة','Play scenery'));

  if(playing&&visible&&!document.hidden)interval=setInterval(()=>{if(!$('dialog[open]')&&!mega.open&&!more.open)slide((n+1)%slides.length)},6900)

 }

 function slide(i){

  const ticket=++sequence;n=i;let [url,label,path]=slides[n];title.href=url;title.textContent=label+' ↗';

  $$('.ticks button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));

  let img=new Image();img.alt='';

  img.onload=()=>{if(ticket!==sequence)return;while(hero.children.length>1)hero.firstElementChild.remove();const old=hero.firstElementChild;const layer=document.createElement('div');
   layer.className=path?'sceneLayer':'sceneLayer sceneCity';
   layer.style.setProperty('--photo','url("'+img.src+'")');
   layer.append(img);hero.append(layer);
   if(!reduce)layer.animate([{opacity:0},{opacity:1}],{duration:950});if(old)setTimeout(()=>old.remove(),reduce?0:940)};

  img.src=path||(innerWidth<=760?'small.webp':'riyadh.webp');

 }

 slides.forEach((s,i)=>{const btn=document.createElement('button');btn.setAttribute('aria-label',s[1]);btn.onclick=()=>{slide(i);update()};dots.append(btn)});

 document.querySelectorAll('header a[href="#main-content"]').forEach(a=>a.addEventListener('click',e=>{

 e.preventDefault();history.replaceState(null,'',location.pathname);window.scrollTo({top:0,behavior:'instant'});slide(0);update()

 }));

 toggle.onclick=()=>{playing=!playing;update()};slide(0);update();

 new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe($('.hero'));

 document.addEventListener('visibilitychange',update);
 matchMedia('(max-width:760px)').addEventListener('change',()=>{if(n===0)slide(0)});

}

const reader=$('.reader');

if(reader&&$('#expand')){

 const expand=$('#expand');

 function setFull(on){

  reader.classList.toggle('wide',on);

  expand.textContent=on?t('عودة ✕','Exit ✕'):t('ملء الشاشة ⛶','Full screen ⛶');

  if(on)expand.focus();

 }

 expand.onclick=async()=>{

  if(document.fullscreenElement){await document.exitFullscreen();return}

  if(reader.classList.contains('wide')){setFull(false);return}

  setFull(true);try{await reader.requestFullscreen()}catch{}

 };

 document.addEventListener('fullscreenchange',()=>setFull(document.fullscreenElement===reader));

 document.addEventListener('keydown',e=>{if(!reader.classList.contains('wide'))return;if(e.key==='Escape'&&!document.fullscreenElement)setFull(false);if(!e.defaultPrevented&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const dir=((e.key==='ArrowRight')===en)?1:-1;reader.querySelector('[data-move="'+dir+'"]').click()}});

}

const devices=$$('[data-product]');

function filter(i){

 $$('[data-special]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.special===i)));

 devices.forEach((d,j)=>d.hidden=i!==0&&Math.floor(j/2)+1!==i);

}

$$('[data-special]').forEach(btn=>btn.onclick=()=>filter(+btn.dataset.special));

function focusDevice(){

 if(!/^#device[0-5]$/.test(location.hash))return;

 filter(0);$(location.hash)?.scrollIntoView({block:'center'});

}

addEventListener('hashchange',focusDevice);if(devices.length)focusDevice();

const light=$('#lightbox'),picture=light.querySelector('img'),mag=light.querySelector('.magnify');

let list=[],index=0;

function zoom(on){light.classList.toggle('zoomed',on);mag.textContent=on?t('تصغير','Zoom out'):t('تكبير','Zoom in')}

function show(i){

 zoom(false);index=(i+list.length)%list.length;

 const [src,label]=list[index];picture.src=src;picture.alt=label;

 light.querySelector('p').textContent=(index+1)+' / '+list.length+' · '+label;

 if(!light.open)light.showModal()

}

$$('.photoLink').forEach(btn=>btn.onclick=()=>{list=devices.filter(x=>!x.hidden).map(x=>[x.querySelector('img').src,x.querySelector('h3').textContent]);show(list.findIndex(item=>item[0]===btn.querySelector('img').src))});

if($('.gallery'))$('.gallery').onclick=()=>{list=$$('.folio').map(x=>[x.querySelector('img').src,x.textContent]);list.push(...$$('.medlist button').map(x=>[document.getElementById(x.dataset.dialog).querySelector('img').src,x.textContent]));show(0)};

mag.onclick=picture.onclick=()=>zoom(!light.classList.contains('zoomed'));

$$('[data-step]').forEach(b=>b.onclick=()=>show(index+Number(b.dataset.step)));

light.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(index+((e.key==='ArrowRight')===en?1:-1))};

})();





if(document.querySelector('#request form')){

 const form6=document.querySelector('#request form');

 const watchForm=()=>{const rect=form6.getBoundingClientRect();document.body.classList.toggle('form-visible',rect.height>0&&rect.top<innerHeight&&rect.bottom>0)};

 new IntersectionObserver(watchForm).observe(form6);

 watchForm();

}

