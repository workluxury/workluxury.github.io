(()=>{
 const choices=[...document.querySelectorAll('[data-unit]')], panels=[...document.querySelectorAll('.unitPics article')];
 choices.forEach((btn,i)=>btn.onclick=()=>{
  choices.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
  panels.forEach((panel,j)=>panel.hidden=i!==j);
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(motion)panels[i].animate([{opacity:.3},{opacity:1}],{duration:480,easing:'ease-out'});
  if(innerWidth<=850)panels[i].scrollIntoView({behavior:motion?'smooth':'instant',block:'nearest'});
 });
})();
