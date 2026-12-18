(function(){
  'use strict';
  var lang=I18N.lang,D=I18N.resolve(DATA),c=D.credits;
  if(!c||typeof c.done!=='number'||typeof c.total!=='number'||!isFinite(c.done)||!isFinite(c.total)||c.total<=0)return;
  var host=document.querySelector('.gpa');          
  if(!host)return;

  var TXT=lang==='id'
    ?{unit:'SKS',text:'{d} dari {t} SKS'}
    :{unit:'Credits',text:'{d} of {t} credits'};
  var total=c.total,done=Math.min(total,Math.max(0,c.done));
  var STEPS=4;                                       
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t,cl,x){var e=document.createElement(t);if(cl)e.className=cl;if(x!=null)e.textContent=x;return e;}

  var m=el('div','gpa cr');
  m.setAttribute('role','meter');m.setAttribute('aria-label',TXT.unit);
  m.setAttribute('aria-valuemin','0');m.setAttribute('aria-valuemax',String(total));
  m.setAttribute('aria-valuenow',String(done));
  m.setAttribute('aria-valuetext',TXT.text.replace('{d}',done).replace('{t}',total));

  var num=el('div','gpa-num');
  num.append(el('strong',null,String(done)),el('span',null,TXT.unit+' / '+total));
  var sc=el('div','gpa-scale'),tr=el('div','gpa-track'),fill=el('div','gpa-fill');
  tr.append(fill);
  for(var k=1;k<STEPS;k++){var d=el('i');d.style.left=(k/STEPS*100)+'%';tr.append(d);}
  var tk=el('ol','gpa-ticks');
  for(var j=0;j<=STEPS;j++){var li=el('li',null,String(Math.round(total*j/STEPS)));li.style.left=(j/STEPS*100)+'%';tk.append(li);}
  sc.append(tr,tk);m.append(num,sc);
  host.insertAdjacentElement('afterend',m);

  var target=(done/total*100)+'%';
  if(reduce||!('IntersectionObserver' in window)){fill.style.width=target;}
  else{
    var io=new IntersectionObserver(function(en){
      if(en[0].isIntersecting){fill.style.width=target;io.disconnect();}
    },{threshold:.4});
    io.observe(m);
  }
})();
