const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],tr=(a,b)=>english?b:a;

const prefix=english?'en-':'';

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

if(!reduced&&'IntersectionObserver' in window){

 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.35,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:410,easing:'ease-out'});observer.unobserve(e.target)}}));

 all('.card,.numbers,.rail,.folio').forEach(c=>observer.observe(c))

}

const rail=one('.rail');

if(rail){

 const shift=d=>{const end=rail.scrollWidth-rail.clientWidth, x=Math.abs(rail.scrollLeft);

 const next=d>0&&x>=end-2?0:d<0&&x<2?end:x+d*(rail.firstElementChild.offsetWidth+16);

 rail.scrollTo({left:(english?1:-1)*next,behavior:reduced?'instant':'smooth'})};

 all('[data-slide]').forEach(b=>b.onclick=()=>shift(+b.dataset.slide));

}

const productLabels=[['كرسي فحص','جهاز سونار','شاشة مراقبة المرضى','مضخة محاليل','طاولة عمليات','كشاف جراحي'],['Examination chair','Ultrasound console','Patient monitor','Infusion pump','Operating table','Surgical light']][+english];

const cards=all('[data-product]');

let cart={};

try{cart=JSON.parse(sessionStorage.getItem('wl-cart')||'{}')}catch{}

const save=()=>{try{sessionStorage.setItem('wl-cart',JSON.stringify(cart))}catch{}};

if(cards.length){

 function refresh(){

  cart={};let count=0;

  cards.forEach((card,i)=>{const [q,s]=card.querySelectorAll('input');if(q.validity.valid&&+q.value>0){cart[i]=[+q.value,s.value];count+=+q.value}});

  one('.basket output').value=tr('عدد الأجهزة ','Units ')+count;

  one('#order').disabled=!count&&!cards.some(c=>!c.querySelector('input').validity.valid);save();one('#request').hidden=true;form.querySelector('[role=status]').replaceChildren();

 }

 cards.forEach((c,i)=>{const [q,s]=c.querySelectorAll('input');if(cart[i])[q.value,s.value]=cart[i];q.oninput=s.oninput=refresh});

 one('#clear').onclick=()=>{cards.forEach(c=>{const [q,s]=c.querySelectorAll('input');q.value=0;s.value=''});refresh()};

 one('#order').onclick=()=>{const bad=all('.products input').find(i=>!i.validity.valid);if(bad){one('[data-special]').click();bad.reportValidity();return}track('catalog_review');one('#request').hidden=false;form.elements.service.value='medical';form.elements.service.dispatchEvent(new Event('change'));one('#request').scrollIntoView()};

 refresh();

}

if(form){

 const {service,client,phone,note,city,due}=form.elements;

 let include=!!cards.length||new URLSearchParams(location.search).has('cart');

 const cartText=()=>include&&service.value==='medical'?Object.entries(cart).map(([i,[qty,s]])=>productLabels[i]+' × '+qty+' '+s).join('\n'):'';

 function summary(){

 const box=one('#summary');box.replaceChildren();

 if(cartText())box.textContent=cartText()+'\n';

 const edit=document.createElement('a');edit.href=prefix+'catalog.html#products';edit.textContent=cartText()?tr('تعديل الأجهزة','Edit items'):tr('إضافة أجهزة','Add equipment');

 if(service.value==='medical'){if(cards.length)edit.href='#products';box.append(edit)}

 if(include&&!cards.length)lang.search='?service='+service.value+'&cart=1';if(cards.length){lang.search='';lang.hash='#products'}

 }

 service.addEventListener('change',summary);summary();

 note.oninput=()=>note.setCustomValidity('');

 const previous=phone.oninput;

 due.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);

 if(cards.length)service.disabled=true;

 form.onsubmit=e=>{

 e.preventDefault();previous();if(!phone.reportValidity())return;

 if(!note.value.trim()&&!cartText()){note.setCustomValidity(tr('أضف تفاصيل الطلب','Add request details'));note.reportValidity();note.setCustomValidity('');return}

 const lines=[tr('طلب عرض سعر','Quote enquiry'),service.selectedOptions[0].textContent,client.value,phone.value,city.value,due.value,cartText(),note.value].filter(Boolean);

 const preview=document.createElement('pre');lines.forEach((line,i)=>{
  if(i)preview.append('\n');
  if(i===3){const tel=document.createElement('bdi');tel.dir='ltr';tel.textContent=line;preview.append(tel)}
  else preview.append(line)
 });

 const a=document.createElement('a');a.href='https://wa.me/966549941540?text='+encodeURIComponent(preview.textContent);a.target='_blank';a.rel='noopener noreferrer';a.className='btn';a.textContent=form.querySelector('[data-action]').dataset.action;

 a.onclick=()=>track('quote_whatsapp_open',{service:service.value});

 const pdf=document.createElement('button');pdf.type='button';pdf.className='btn pdf';pdf.textContent=tr('تنزيل الطلب PDF','Download request PDF');pdf.onclick=()=>window.makeQuote([service.selectedOptions[0].textContent,client.value,phone.value,city.value,due.value,cartText(),note.value]);form.querySelector('[role=status]').replaceChildren(preview,pdf,a);form.querySelector('[role=status]').scrollIntoView({block:'nearest'});track('quote_review',{service:service.value});

 };

 form.addEventListener('input',()=>form.querySelector('[role=status]').replaceChildren());

 form.querySelector('button').textContent=tr('معاينة الطلب','Preview request');

}



