(()=>{
function assemble(images){
 const enc=new TextEncoder(),chunks=[],offsets=[0];let size=0;
 function write(x){const data=typeof x==='string'?enc.encode(x):x;chunks.push(data);size+=data.length}
 function obj(i,s){offsets[i]=size;write(i+' 0 obj\n'+s+'\nendobj\n')}
 write('%PDF-1.4\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>');
 images.forEach((img,i)=>{
  const id=3+i*3,script='q 595 0 0 842 0 0 cm /Pic Do Q\n';
  obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents '+(id+1)+' 0 R /Resources << /XObject << /Pic '+(id+2)+' 0 R >> >> >>');
  obj(id+1,'<< /Length '+script.length+' >>\nstream\n'+script+'endstream');
  offsets[id+2]=size;write((id+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n');write(img);write('\nendstream\nendobj\n')
 });
 const pos=size;write('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
 offsets.slice(1).forEach(x=>write(String(x).padStart(10,'0')+' 00000 n \n'));
 write('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF\n');
 return new Blob(chunks,{type:'application/pdf'})
}
window.makeQuote=async values=>{
 const en=document.documentElement.lang==='en',canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;
 const ctx=canvas.getContext('2d'),pages=[],x=en?94:1146;
 const labels=en?['Service','Organisation / name','Phone','Delivery city','Preferred date','Equipment & quantities','Request details']:['الخدمة','الجهة أو الاسم','رقم التواصل','مدينة التسليم','الموعد المطلوب','الأجهزة والكميات','تفاصيل الطلب'];
 const date=new Date().toLocaleDateString(en?'en-GB':'ar-EG',{day:'numeric',month:'long',year:'numeric'});
 let y;
 function paint(txt,sz,col,weight=400){ctx.fillStyle=col;ctx.font=weight+' '+sz+'px Arial, sans-serif';ctx.fillText(txt,x,y)}
 function begin(){
 ctx.direction=en?'ltr':'rtl';ctx.textAlign=en?'left':'right';
 ctx.fillStyle='#fffdf9';ctx.fillRect(0,0,1240,1754);
 const ink=ctx.createLinearGradient(0,0,1240,260);
 ink.addColorStop(0,'#0e1113');ink.addColorStop(1,'#183738');ctx.fillStyle=ink;ctx.fillRect(0,0,1240,255);
 ctx.save();ctx.translate(en?987:94,68);ctx.scale(1.5,1.5);
 const gold=ctx.createLinearGradient(0,0,100,80);gold.addColorStop(0,'#ffe08e');gold.addColorStop(1,'#ba8336');
 ctx.fillStyle=gold;
 document.querySelectorAll('header .brand svg path').forEach(path=>ctx.fill(new Path2D(path.getAttribute('d'))));
 ctx.restore();
 y=92;paint('WORK LUXURY',35,'#efcd8c',700);
 y=182;paint(en?'Request for quotation':'طلب عرض سعر',54,'#fffaf1',700);
 ctx.fillStyle='#c49650';ctx.fillRect(0,254,1240,6);
 y=320;paint(date,25,'#725328');y=405
 }
 function finish(){
 ctx.fillStyle='#122c2f';ctx.fillRect(0,1604,1240,150);
 ctx.fillStyle='#d9b16e';ctx.fillRect(0,1604,1240,4);
 y=1660;paint((en?'Enquiry only  ·  Page ':'طلب مبدئي للتسعير  ·  صفحة ')+(pages.length+1),26,'#efd09a',700);
 ctx.direction='ltr';y=1710;paint('Sattamka99@gmail.com     |     +966 54 994 1540',24,'#fffaf1');
  pages.push(Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.94).split(',')[1]),s=>s.charCodeAt(0)))
 }
 begin();
 values.forEach((value,i)=>{
  if(!value.trim())return;
  if(y>1460){finish();begin()}
  function label(continued=false){
   ctx.fillStyle='#f4ebdb';ctx.fillRect(88,y-34,1064,52);
   ctx.fillStyle='#c0914e';ctx.fillRect(en?72:1162,y-34,6,52);
   paint(labels[i]+(continued?(en?' (continued)':' (تابع)'):''),27,'#78521e',700);y+=62;
  }
  label();
  function row(text){if(y>1560){finish();begin();label(true)}if(i===2||i===4)ctx.direction='ltr';paint(text,32,'#122d34');ctx.direction=en?'ltr':'rtl';y+=47}
  ctx.font='400 32px Arial, sans-serif';
  for(const line of value.split('\n')){
   let part='';
   for(const word of line.split(/\s+/)){
    const next=part?part+' '+word:word;
    if(ctx.measureText(next).width<=1035){part=next;continue}
    if(part)row(part);part='';
    for(const chr of word){if(ctx.measureText(part+chr).width>1035){row(part);part=''}part+=chr}
   }
   if(part)row(part)
  }
  y+=39
 });
 finish();
 const url=URL.createObjectURL(assemble(pages)),a=document.createElement('a');a.download='Work-Luxury-RFQ.pdf';a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
})();
