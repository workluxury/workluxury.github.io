(()=> {
const $=s=>document.querySelector(s), many=s=>[...document.querySelectorAll(s)], en=document.documentElement.lang==='en', t=(ar,eng)=>en?eng:ar;
const create=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
const button=(label,cls,fn)=>{const b=create('button',cls,label);b.type='button';b.onclick=fn;return b};
const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
function reveal(el){if(motion)el.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})}
const sectors=t(['التجارة','الصحة','المال','السفر','الفعاليات','العقار','البنية التحتية','النفط والغاز'],['Trade','Healthcare','Finance','Travel','Events','Property','Infrastructure','Oil and gas']);
many('.mega a:not(.allServices)').forEach((a,i)=>a.prepend(create('b','',sectors[i])));
many('footer .columns>div').forEach((d,i)=>d.prepend(create('strong','',t(['استكشف','مكاتبنا','معلومات الشركة'],['Explore','Offices','Company'])[i])));
const grid=$('#services .grid');
if(grid){
 const items=[...grid.children], list=create('div','sectorList'),shell=create('div','sectorPicker');
 grid.before(shell);shell.append(list,grid);
 function pick(i){
  items.forEach((el,j)=>{el.hidden=i!==j;list.children[j].setAttribute('aria-pressed',String(i===j))});
  reveal(items[i])
 }
 items.forEach((el,i)=>{
  const b=button(el.querySelector('h3').textContent,'',()=>pick(i));
  b.prepend(create('span','',String(i+1).padStart(2,'0')));
  list.append(b)
 });
 grid.setAttribute('aria-live','polite');pick(0)
}
const topics=many('.guideChoices button'),pages=many('.guidePages article');
 function openTopic(i){
  topics.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));pages[j].hidden=i!==j});
  reveal(pages[i])
 }
 topics.forEach((b,i)=>b.onclick=()=>openTopic(i));
 if(topics.length)openTopic(0);
const faq=many('#faq details');
if(faq.length){
 const tags=t(['الكل','الشركة','التجهيزات الطبية','التوريد','الاستثمار','التواصل'],['All','Company','Medical','Supply','Investment','Contact']);
 const bar=create('div','tools faqFilters'), groups=[1,2,5,5,3,4,2];
 $('.faqIntro').append(bar);
 faq.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)faq.forEach(x=>{if(x!==d)x.open=false})}));
 tags.forEach((label,i)=>{
  const b=button(label,'',()=>{
   [...bar.children].forEach(x=>x.setAttribute('aria-pressed',String(b===x)));
   faq.forEach((d,j)=>{d.hidden=!!i&&groups[j]!==i;d.open=i>0&&groups.indexOf(i)===j})
  });
  b.setAttribute('aria-pressed',String(!i));bar.append(b)
 })
}
many('.folio').forEach((el,i)=>{
 el.append(create('span','folioInfo',t(['إدارة السفر للأفراد والشركات','تنظيم الفعاليات والإنتاج الإعلامي','توريد مستلزمات قطاع الضيافة'],['Individual and corporate travel','Event management and production','Hospitality supplies'])[i]));
 el.append(create('small','',t('ملف الشركة · ص ','Profile · p. ')+el.dataset.page))
});
const devices=many('[data-product]'),basket=$('.basket'),order=$('#order');
if(basket){
 const line=create('div','cartLine'),panel=create('dialog','compareView'),body=create('div','compareBody');
 const close=button(t('إغلاق','Close'),'btn',()=>panel.close());
 panel.setAttribute('aria-label',t('مقارنة الأجهزة','Compare equipment'));
 panel.append(close,body);document.body.append(panel);
 const checks=devices.map(d=>{
  const l=create('label','checkDevice',t('للمقارنة','Compare')),c=create('input','');
  c.type='checkbox';c.setAttribute('aria-label',t('مقارنة ','Compare ')+d.querySelector('h3').textContent);l.prepend(c);d.append(l);return c
 });
 const cmp=button('','compareBtn',()=>{
  body.replaceChildren();
  checks.forEach((c,i)=>{
   if(!c.checked)return;
   const d=devices[i],col=create('article',''),[q,s]=d.querySelectorAll('input');
   col.append(create('h3','',d.querySelector('h3').textContent));
   const labels=t(['القسم','عناصر المقارنة','المواصفات المطلوبة','الكمية'],['Department','Selection criteria','Requested specifications','Quantity']);
   [many('[data-special]')[1+Math.floor(i/2)].textContent,d.querySelector('p').textContent,s.value||'—',q.value||'0'].forEach((text,j)=>col.append(create('b','',labels[j]),create('p','',text)));
   col.append(button(t('تعديل','Edit'),'btn',()=>{panel.close();$('[data-special]').click();q.focus();d.scrollIntoView({block:'center'})}));
   body.append(col)
  });
  panel.showModal()
 });
 basket.prepend(line);basket.insertBefore(cmp,order);
 function refresh(){
  const n=checks.filter(x=>x.checked).length;
  checks.forEach(c=>c.disabled=n===3&&!c.checked);
  cmp.hidden=!n;cmp.disabled=n<2;cmp.textContent=n===1?t('اختر جهازًا آخر','Choose another'):t('مقارنة ','Compare ')+n;
  const names=devices.map(d=>{const q=d.querySelector('input');return q.validity.valid&&+q.value?d.querySelector('h3').textContent+' × '+q.value:''}).filter(Boolean);
  line.hidden=!names.length;line.textContent=names.join('   ·   ');
 }
 $('#products').addEventListener('input',refresh);
 $('#clear').addEventListener('click',()=>{checks.forEach(c=>c.checked=false);refresh()});refresh()
}
const f=$('#request form');
if(f){
 const status=f.querySelector('[role=status]'),submit=f.querySelector('[data-action]'),{client,phone,city,due,note,service}=f.elements;
 const steps=create('div','quoteSteps'),actions=create('div','stepActions'),summary=$('#summary');
 const labels=t(['الطلب','التواصل','المعاينة'],['Request','Contact','Review']);
 labels.forEach((label,i)=>{const step=create('span','',label);step.prepend(create('b','',String(i+1)));steps.append(step)});
 f.prepend(steps);status.before(actions);
 const back=button(t('السابق','Back'),'stepBack',()=>go(current-1));
 const next=button(t('التالي','Next'),'btn',()=>{
  if(!note.value.trim()&&!(service.value==='medical'&&summary.textContent.includes('×'))){
   note.setCustomValidity(t('اكتب تفاصيل الطلب','Enter request details'));note.reportValidity();note.setCustomValidity('');return
  }
  if(service.reportValidity()&&due.reportValidity())go(1)
 });
 actions.append(back,next,submit);
 const first=[service,city,due,note].map(x=>x.closest('label')).concat(summary),second=[client,phone].map(x=>x.closest('label'));
 let current=0;
 function validatePhone(){
  const digits=phone.value.replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632)).replace(/ /g,'');
  phone.setCustomValidity(/^[+]?[0-9]{7,15}$/.test(digits)&&/[1-9]/.test(digits)?'':t('أدخل رقم جوال صحيحًا من ٧ إلى ١٥ رقمًا','Enter a valid phone number of 7 to 15 digits'));
 }
 phone.oninput=validatePhone;
 const handoff='wl-quote-transfer';
 const fields=[city,due,note,client,phone];
 document.addEventListener('click',e=>{
  const link=e.target.closest('.lang,#summary a');
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const editing=summary.contains(link),inForm=!f.closest('[hidden]')&&(current>0||fields.some(x=>x.value)||location.hash==='#request');
  if(!editing&&!inForm)return;
  const dest=new URL(link.href);
  if(!editing){dest.hash='request';link.href=dest.href}
  try{sessionStorage.setItem(handoff,JSON.stringify({to:dest.pathname,at:Date.now(),step:editing?0:current,editing,service:service.value,values:fields.map(x=>x.value)}))}catch{}
 });
 function go(i,focus=true){
  current=i;
  const hint=f.querySelector('p:not([role])');
  hint.className='quoteHint';
  hint.textContent=t(['حدّد احتياجاتك وأي موعد مفضّل للتسليم.','أدخل اسمك ورقم التواصل لمراجعة الطلب.','راجع طلبك هنا، ثم اختر فتح واتساب.'],['Describe your request and preferred delivery date.','Enter your name and phone number to review.','Review your request before opening WhatsApp.'])[i];
  first.forEach(x=>x.hidden=i!==0);second.forEach(x=>x.hidden=i!==1);
  [...steps.children].forEach((x,j)=>x.setAttribute('aria-current',i===j?'step':'false'));
  back.hidden=i===0;next.hidden=i!==0;submit.hidden=i!==1;
  status.hidden=i!==2;
  hint.hidden=i===2;
  f.classList.toggle('review12',i===2);
  back.textContent=i===2?t('تعديل بيانات التواصل','Edit contact details'):t('السابق','Back');
  if(i!==2)status.replaceChildren();
  if(focus){f.scrollIntoView({block:'start',behavior:motion?'smooth':'instant'});(i===0?note:i===1?client:back).focus({preventScroll:true});reveal(f)}
 }
 f.noValidate=true;
 const preview=f.onsubmit;
 f.onsubmit=e=>{
  e.preventDefault();
  if(current===0){next.click();return}
  validatePhone();if(current!==1||!client.reportValidity()||!phone.reportValidity())return;
  if(!client.value.trim()){client.focus();return}
  preview(e);
  if(status.querySelector('pre')){
   const ready=create('div','ready12');
   const title=create('strong','',t('طلبك جاهز للمراجعة','Your request is ready'));
   const desc=create('p','',t('لم يُرسل الطلب بعد. نزّل نسخة PDF أو افتح واتساب وأكّد الإرسال هناك.','Nothing has been sent yet. Download a PDF or open WhatsApp and confirm sending there.'));
   ready.append(title,desc);
   status.prepend(ready);
   status.querySelector('a').textContent=t('فتح واتساب','Open WhatsApp');
   status.querySelector('.pdf').textContent=t('تحميل الطلب PDF','Download PDF');
   const edit=button(t('تعديل تفاصيل الطلب','Edit request'),'edit12',()=>go(0));
   status.append(edit);
   go(2);
  }
 };
 order?.addEventListener('click',()=>go(0,false));
 if(devices.length)$('#products').addEventListener('input',e=>{if(e.target.type!=='checkbox')go(0,false)});
 go(0,false);
 let saved;
 try{saved=JSON.parse(sessionStorage.getItem(handoff));sessionStorage.removeItem(handoff)}catch{}
 if(saved&&saved.to===location.pathname&&Date.now()-saved.at<60000){
  fields.forEach((x,i)=>x.value=saved.values[i]);
  if(!devices.length){service.value=saved.service;service.dispatchEvent(new Event('change'))}
  if(!saved.editing){
   if(order&&!order.disabled)order.click();
   if(saved.step>0){go(1,false);if(saved.step===2)f.requestSubmit()}
  }
 }
}
const foot=$('footer');
if(foot){
 const mq=matchMedia('(max-width:800px)');
 const mobileBar=create('div','mobileLinks');
 const wa=$('.whats'),up=$('#top');
 function dock(){
  if(mq.matches){foot.before(mobileBar);mobileBar.append(wa,up)}
  else if(mobileBar.isConnected){document.body.append(wa,up);mobileBar.remove()}
 }
 dock();mq.addEventListener('change',dock)
}
})();
