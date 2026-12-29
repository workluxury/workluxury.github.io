const menu=document.querySelector('#menu'), nav=document.querySelector('nav');
function setOpen(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'}
menu.onclick=()=>setOpen(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setOpen(false);menu.focus()}});
const form=document.querySelector('form'),english=document.documentElement.lang==='en',lang=document.querySelector('.lang');
function track(event,info={}){(window.dataLayer=window.dataLayer||[]).push({event,...info})}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 if(a.protocol==='tel:')track('phone_click');
 if(a.hostname==='wa.me')track('whatsapp_click');
 if(a.hasAttribute('download'))track('profile_download');
 if(a.hash==='#request')track('quote_click');
});
if(form){
 const {service,client,phone,note}=form.elements;
 const pre=new URLSearchParams(location.search).get('service');
 if([...service.options].some(o=>o.value===pre))service.value=pre;
 service.onchange=()=>{lang.search='?service='+service.value;lang.hash='#request'};service.onchange();
 phone.oninput=()=>phone.setCustomValidity(phone.value.replace(/[^0-9٠-٩]/g,'').length<7?(english?'Enter a valid phone number':'أدخل رقم هاتف صحيحًا'):'');
}
