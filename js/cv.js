(function(){
  'use strict';
  var T=I18N.t,lang=I18N.lang;
  var FILES={
    en:'assets/CV_Thufail_Bima_Putra_Raditya.pdf',     
    id:'assets/CV_Thufail_Bima_Putra_Raditya.pdf'
  };
  var FILE=FILES[lang]||FILES.en;
  var NAME=FILE.split('/').pop();                       

  var links=document.getElementById('links');
  if(!links)return;
  var root=document.documentElement,NS='http://www.w3.org/2000/svg';
  var ICON={
    dl:"M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5 M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z",
    eye:"M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"
  };
  function icon(k){
    var s=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');
    s.setAttribute('viewBox','0 0 16 16');s.setAttribute('aria-hidden','true');
    p.setAttribute('d',ICON[k]);s.appendChild(p);return s;
  }
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}

  var box=el('div','cv-actions');
  var dl=el('a','cv-btn solid');dl.href=FILE;dl.setAttribute('download',NAME);
  dl.append(icon('dl'),document.createTextNode(T('cvDownload')));
  var pv=el('button','cv-btn');pv.type='button';
  pv.append(icon('eye'),document.createTextNode(T('cvPreview')));
  box.append(dl,pv);
  links.insertAdjacentElement('afterend',box);

  var dlg=el('dialog','cv-dialog');dlg.setAttribute('aria-label',T('cvDialog'));
  var wrap=el('div','cv-box'),bar=el('div','cv-bar');
  bar.append(el('strong',null,'CV | Thufail Bima Putra Raditya'));
  var acts=el('span','cv-bar-actions');
  var nt=el('a',null,T('cvNewTab'));nt.href=FILE;nt.target='_blank';nt.rel='noopener noreferrer';
  var d2=el('a',null,T('cvSave'));d2.href=FILE;d2.setAttribute('download',NAME);
  var x=el('button','cv-x','\u00d7');x.type='button';x.setAttribute('aria-label',T('cvClose'));
  acts.append(nt,d2,x);bar.append(acts);
  var frame=el('div','cv-frame');
  wrap.append(bar,frame);dlg.append(wrap);document.body.append(dlg);

  var coarse=matchMedia('(hover: none) and (pointer: coarse)').matches;
  function build(){
    if(frame.firstChild)return;
    var o=document.createElement('object');
    o.data=FILE+'#view=FitH&navpanes=0';o.type='application/pdf';
    o.setAttribute('aria-label','CV Thufail Bima Putra Raditya');
    var p=el('p','cv-fallback',T('cvNoPdf'));
    var a=el('a',null,T('cvOpenLink'));a.href=FILE;a.target='_blank';a.rel='noopener noreferrer';
    p.append(a);o.append(p);frame.append(o);
  }
  function open(){
    if(coarse||typeof dlg.showModal!=='function'){window.open(FILE,'_blank','noopener');return;}
    build();dlg.showModal();root.classList.add('cv-open');
  }
  pv.addEventListener('click',open);
  x.addEventListener('click',function(){dlg.close();});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});   
  dlg.addEventListener('close',function(){root.classList.remove('cv-open');pv.focus();});
})();
