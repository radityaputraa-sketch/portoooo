(function(){
  const $=(s)=>document.querySelector(s);
  const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e;};
  const D=DATA;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- teks dasar
  $('#name').textContent=D.name;
  $('#tagline').textContent=D.tagline;
  // ---- IPK: satu sumber (D.gpa), dipakai teks ringkasan dan bar meteran
  const GPA_MAX=4;
  const gpaOk=typeof D.gpa==='number'&&isFinite(D.gpa);
  const gpa=gpaOk?Math.min(GPA_MAX,Math.max(0,D.gpa)):null;
  const fmt=(n)=>n.toFixed(2).replace('.',',');
  $('#summary').textContent=D.summary.replace(/\{ipk\}/g,gpa!==null?fmt(gpa):'-');
  $('#foot').textContent='© '+new Date().getFullYear()+' '+D.name+' | '+D.location;
  D.links.forEach(l=>{
    const a=el('a',null,l.label);a.href=l.href;
    if(/^https?:/.test(l.href)){a.target='_blank';a.rel='noopener noreferrer';}
    $('#links').appendChild(a);
  });

  // ---- section dari data
  const secs=$('#sections'),nav=$('#nav');
  D.sections.forEach((s,i)=>{
    const id='s-'+i;
    const a=el('a',null,s.title);a.href='#'+id;nav.appendChild(a);
    const c=el('section','chip'+(s.layout?' '+s.layout:''));c.id=id;c.setAttribute('aria-labelledby',id+'-h');
    const hd=el('div','chip-head');hd.append(el('span','ref',s.ref));
    const h=el('h2',null,s.title);h.id=id+'-h';hd.append(h);c.append(hd);
    (s.items||[]).forEach(it=>{
      const e=el('article','entry');
      e.append(el('h3',null,it.title));
      if(it.meta)e.append(el('p','meta',it.meta));
      if(it.showGpa&&gpa!==null){
        const m=el('div','gpa');
        m.setAttribute('role','meter');m.setAttribute('aria-label','IPK');
        m.setAttribute('aria-valuemin','0');m.setAttribute('aria-valuemax',String(GPA_MAX));
        m.setAttribute('aria-valuenow',String(gpa));
        m.setAttribute('aria-valuetext','IPK '+fmt(gpa)+' dari '+fmt(GPA_MAX));
        const num=el('div','gpa-num');num.append(el('strong',null,fmt(gpa)),el('span',null,'IPK / '+fmt(GPA_MAX)));
        const sc=el('div','gpa-scale'),tr=el('div','gpa-track'),fill=el('div','gpa-fill');
        tr.append(fill);
        for(let k=1;k<GPA_MAX;k++){const d=el('i');d.style.left=(k/GPA_MAX*100)+'%';tr.append(d);}
        const tk=el('ol','gpa-ticks');
        for(let k=0;k<=GPA_MAX;k++){const li=el('li',null,String(k));li.style.left=(k/GPA_MAX*100)+'%';tk.append(li);}
        sc.append(tr,tk);m.append(num,sc);e.append(m);
        const target=(gpa/GPA_MAX*100)+'%';
        if(reduceMotion||!('IntersectionObserver' in window)){fill.style.width=target;}
        else{
          const io=new IntersectionObserver((en)=>{
            if(en[0].isIntersecting){fill.style.width=target;io.disconnect();}
          },{threshold:.4});
          io.observe(m);
        }
      }
      if(it.points){const u=el('ul');it.points.forEach(p=>u.append(el('li',null,p)));e.append(u);}
      if(it.tags){const u=el('ul','pads');it.tags.forEach(t=>u.append(el('li',null,t)));e.append(u);}
      c.append(e);
    });
    (s.groups||[]).forEach(g=>{
      const w=el('div','group');w.append(el('h3',null,g.name));
      const u=el('ul','pads');g.list.forEach(t=>u.append(el('li',null,t)));w.append(u);c.append(w);
    });
    if(s.contacts){
      const dl=el('dl','contacts');
      s.contacts.forEach(k=>{
        dl.append(el('dt',null,k.label));
        const dd=el('dd'),a=el('a',null,k.value);a.href=k.href;
        if(/^https?:/.test(k.href)){a.target='_blank';a.rel='noopener noreferrer';}
        dd.append(a);dl.append(dd);
      });
      c.append(dl);
    }
    if(s.certs){
      const g=el('div','certs');
      s.certs.forEach(k=>{
        const f=el('figure','cert');
        const a=el('a');a.href=k.pdf;a.target='_blank';a.rel='noopener noreferrer';
        a.setAttribute('aria-label','Buka PDF: '+k.title);
        const im=el('img');im.src=k.img;im.alt=k.alt||k.title;im.loading='lazy';im.width=1754;im.height=1241;
        a.append(im);f.append(a);
        const cap=el('figcaption');cap.append(el('strong',null,k.title),el('span',null,k.meta));
        f.append(cap);g.append(f);
      });
      c.append(g);
    }
    if(s.list){const u=el('ul','plain');s.list.forEach(t=>u.append(el('li',null,t)));c.append(u);}
    secs.append(c);
  });

  // ---- osiloskop + FFT
  const cv=$('#scope'),ctx=cv.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ch=0,t=0;
  const tabs=$('#channels');
  D.channels.forEach((c,i)=>{
    const b=el('button',null,c.name);b.type='button';b.setAttribute('aria-pressed',i===0);
    b.onclick=()=>{ch=i;[...tabs.children].forEach((x,j)=>x.setAttribute('aria-pressed',j===i));if(reduce)draw();};
    tabs.append(b);
  });

  function fit(){
    const r=devicePixelRatio||1,w=cv.clientWidth;
    cv.width=w*r;cv.height=w*0.62*r;ctx.setTransform(r,0,0,r,0,0);
    cv.style.height=(w*0.62)+'px';
  }
  function grid(w,h){
    ctx.strokeStyle='#123a2b';ctx.lineWidth=1;ctx.beginPath();
    for(let x=0;x<=w;x+=w/10){ctx.moveTo(x,0);ctx.lineTo(x,h);}
    for(let y=0;y<=h;y+=h/8){ctx.moveTo(0,y);ctx.lineTo(w,y);}
    ctx.stroke();
  }
  function draw(){
    const w=cv.clientWidth,h=w*0.62,split=h*0.55,comps=D.channels[ch].comps;
    ctx.clearRect(0,0,w,h);grid(w,h);
    // domain waktu
    ctx.strokeStyle='#7dffb2';ctx.lineWidth=2;ctx.shadowColor='#7dffb2';ctx.shadowBlur=6;ctx.beginPath();
    const mid=split/2,amp=split*0.36;
    for(let x=0;x<=w;x+=2){
      const u=x/w;let y=0;
      comps.forEach(c=>{y+=c.a*Math.sin(2*Math.PI*c.f*(u*0.5)+t*c.f*0.35);});
      y=y/comps.reduce((s,c)=>s+c.a,0)+(Math.random()-.5)*0.04;
      x?ctx.lineTo(x,mid-y*amp):ctx.moveTo(x,mid-y*amp);
    }
    ctx.stroke();ctx.shadowBlur=0;
    // garis pemisah
    ctx.strokeStyle='#d9a441';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,split);ctx.lineTo(w,split);ctx.stroke();
    // spektrum
    const bins=48,bw=w/bins,base=h-14,sh=h-split-26;let peak=0,pf=0;
    for(let i=0;i<bins;i++){
      let m=0.03+Math.random()*0.03;
      comps.forEach(c=>{const d=Math.abs(i-c.f*1.6);if(d<1)m+=c.a*(1-d)*(0.95+Math.random()*0.08);});
      if(m>peak){peak=m;pf=i;}
      ctx.fillStyle=m>0.3?'#d9a441':'#2f8f66';
      ctx.fillRect(i*bw+1,base-m*sh,bw-2,m*sh);
    }
    ctx.fillStyle='#b4c4b6';ctx.font='11px IBM Plex Mono,monospace';
    ctx.fillText('Domain waktu',8,14);ctx.fillText('Spektrum FFT',8,split+14);
    $('#readout').textContent='Puncak: '+(pf/1.6).toFixed(1)+' Hz';
  }
  function loop(){t+=0.04;draw();requestAnimationFrame(loop);}
  addEventListener('resize',()=>{fit();draw();});
  fit();draw();
  if(!reduce)requestAnimationFrame(loop);
})();
