(function(){
  // Hanya untuk perangkat dengan mouse. Layar sentuh tetap pakai kursor bawaan.
  if(!matchMedia('(hover: hover) and (pointer: fine)').matches)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root=document.documentElement;
  const NS='http://www.w3.org/2000/svg';

  // crosshair presisi (mengikuti pointer tanpa jeda)
  const cross=document.createElementNS(NS,'svg');
  cross.setAttribute('viewBox','0 0 26 26');cross.setAttribute('class','cur cur-cross');cross.setAttribute('aria-hidden','true');
  [[13,1,13,9],[13,17,13,25],[1,13,9,13],[17,13,25,13]].forEach(a=>{
    const l=document.createElementNS(NS,'line');
    ['x1','y1','x2','y2'].forEach((k,i)=>l.setAttribute(k,a[i]));cross.append(l);
  });
  const dot=document.createElementNS(NS,'circle');
  dot.setAttribute('cx',13);dot.setAttribute('cy',13);dot.setAttribute('r',1.6);cross.append(dot);

  // bingkai bracket seperti test-point; mengunci ke elemen interaktif
  const frame=document.createElement('div');frame.className='cur cur-frame';frame.setAttribute('aria-hidden','true');
  for(let i=0;i<4;i++)frame.append(document.createElement('i'));

  // readout koordinat ala cursor measurement osiloskop
  const read=document.createElement('div');read.className='cur cur-read';read.setAttribute('aria-hidden','true');

  document.body.append(frame,cross,read);
  root.classList.add('has-cursor');

  const SIZE=34,LOCKABLE='a,button,[role="button"]';
  let mx=-100,my=-100,locked=null;
  let cx=mx,cy=my,cw=SIZE,ch=SIZE;       // posisi/ukuran bingkai saat ini
  const pad=(n,l=4)=>String(Math.max(0,Math.round(n))).padStart(l,'0');

  function target(){
    if(locked&&locked.isConnected){
      const r=locked.getBoundingClientRect(),p=5;
      return{x:r.left-p,y:r.top-p,w:r.width+p*2,h:r.height+p*2};
    }
    return{x:mx-SIZE/2,y:my-SIZE/2,w:SIZE,h:SIZE};
  }
  function render(){
    const t=target(),k=reduce?1:0.28;
    cx+=(t.x-cx)*k;cy+=(t.y-cy)*k;cw+=(t.w-cw)*k;ch+=(t.h-ch)*k;
    frame.style.transform='translate('+cx+'px,'+cy+'px)';
    frame.style.width=cw+'px';frame.style.height=ch+'px';
    requestAnimationFrame(render);
  }

  addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    cross.style.transform='translate('+mx+'px,'+my+'px)';
    read.style.transform='translate('+(mx+20)+'px,'+(my+18)+'px)';
    const el=e.target.closest&&e.target.closest(LOCKABLE);
    if(el!==locked){
      locked=el;
      frame.classList.toggle('lock',!!el);read.classList.toggle('lock',!!el);
    }
    read.textContent=locked?'PROBE LOCK  X:'+pad(mx)+' Y:'+pad(my):'X:'+pad(mx)+' Y:'+pad(my);
    root.classList.add('cur-on');
  },{passive:true});
  document.addEventListener('mouseleave',()=>root.classList.remove('cur-on'));
  document.addEventListener('mouseenter',()=>root.classList.add('cur-on'));
  addEventListener('mousedown',()=>root.classList.add('cur-down'));
  addEventListener('mouseup',()=>root.classList.remove('cur-down'));
  addEventListener('blur',()=>root.classList.remove('cur-on','cur-down'));

  requestAnimationFrame(render);
})();
