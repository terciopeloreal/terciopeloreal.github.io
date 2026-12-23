document.addEventListener('DOMContentLoaded',function(){
  var btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
  if(btn&&menu){btn.addEventListener('click',function(){
    var open=menu.classList.toggle('open');
    btn.setAttribute('aria-expanded',open?'true':'false');
  });}
});
document.addEventListener('DOMContentLoaded',function(){
  var el=document.getElementById('today');
  if(el){try{el.textContent=new Intl.DateTimeFormat('es-ES',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());}catch(e){}}
});
