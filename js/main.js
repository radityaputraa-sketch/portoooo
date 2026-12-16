(function(){
  const $=(s)=>document.querySelector(s);
  const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e;};
  const D=DATA;
  const ICONS={
    whatsapp:"M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232",
    email:"M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z",
    instagram:"M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334",
    linkedin:"M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z",
    github:"M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"
  };
  const icon=(n)=>{
    if(!ICONS[n])return null;
    const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');
    s.setAttribute('viewBox','0 0 16 16');s.setAttribute('class','ico');s.setAttribute('aria-hidden','true');
    p.setAttribute('d',ICONS[n]);s.append(p);return s;
  };
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#name').textContent=D.name;
  $('#tagline').textContent=D.tagline;
  const GPA_MAX=4;
  const gpaOk=typeof D.gpa==='number'&&isFinite(D.gpa);
  const gpa=gpaOk?Math.min(GPA_MAX,Math.max(0,D.gpa)):null;
  const fmt=(n)=>n.toFixed(2).replace('.',',');
  $('#summary').textContent=D.summary.replace(/\{ipk\}/g,gpa!==null?fmt(gpa):'-');
  $('#foot').textContent='© '+new Date().getFullYear()+' '+D.name+' | '+D.location;
  D.links.forEach(l=>{
        const a=el('a',null,l.label);a.href=l.href;
    const ic=icon(l.label.toLowerCase());if(ic)a.prepend(ic);
    if(/^https?:/.test(l.href)){a.target='_blank';a.rel='noopener noreferrer';}
    $('#links').appendChild(a);
  });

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
      if(it.img){
        const f=el('figure','shot');
        const a=el('a');a.href=it.img;a.target='_blank';a.rel='noopener noreferrer';
        const im=el('img');im.src=it.img;im.alt=it.title;im.loading='lazy';
        a.append(im);f.append(a);e.append(f);
      }
      c.append(e);
    });
    (s.groups||[]).forEach(g=>{
      const w=el('div','group');w.append(el('h3',null,g.name));
      const u=el('ul','pads');g.list.forEach(t=>u.append(el('li',null,t)));w.append(u);c.append(w);
    });
    if(s.contacts){
      const dl=el('dl','contacts');
      s.contacts.forEach(k=>{
                const dt=el('dt'),ic=icon(k.icon);
        if(ic)dt.append(ic);
        dt.append(el('span',null,k.label));
        dl.append(dt);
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

  const cv=$('#scope');if(!cv)return;   
  const ctx=cv.getContext('2d');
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
    ctx.strokeStyle='#7dffb2';ctx.lineWidth=2;ctx.shadowColor='#7dffb2';ctx.shadowBlur=6;ctx.beginPath();
    const mid=split/2,amp=split*0.36;
    for(let x=0;x<=w;x+=2){
      const u=x/w;let y=0;
      comps.forEach(c=>{y+=c.a*Math.sin(2*Math.PI*c.f*(u*0.5)+t*c.f*0.35);});
      y=y/comps.reduce((s,c)=>s+c.a,0)+(Math.random()-.5)*0.04;
      x?ctx.lineTo(x,mid-y*amp):ctx.moveTo(x,mid-y*amp);
    }
    ctx.stroke();ctx.shadowBlur=0;
    ctx.strokeStyle='#d9a441';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,split);ctx.lineTo(w,split);ctx.stroke();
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
