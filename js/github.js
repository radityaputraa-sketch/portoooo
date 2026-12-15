(function(){
  'use strict';
  const D=(typeof DATA!=='undefined')?DATA:{};
  const FALLBACK_USER='radityaputraa-sketch';
  const lk=(D.links||[]).find(l=>/github\.com\//.test(l.href||''));
  const m=lk&&lk.href.match(/github\.com\/([^\/?#]+)/);
  const user=m?m[1]:FALLBACK_USER;
  const profile='https://github.com/'+user;
  const box=document.getElementById('sections');
  if(!box)return;

  const NS='http://www.w3.org/2000/svg';
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};

  const sec=el('section','chip gh');sec.id='github';sec.setAttribute('aria-labelledby','github-h');
  const hd=el('div','chip-head');hd.append(el('span','ref','GH'));
  const h=el('h2',null,'GitHub Contributions');h.id='github-h';hd.append(h);sec.append(hd);
  const sum=el('p','gh-sum','Loading contribution data...');
  const scroll=el('div','gh-scroll');
  const foot=el('div','gh-foot');
  sec.append(sum,scroll,foot);
  box.insertBefore(sec,box.lastElementChild);

  const nav=document.getElementById('nav');
  if(nav){const a=el('a',null,'GitHub');a.href='#github';nav.insertBefore(a,nav.lastElementChild);}

  const levelOf=c=>c<=0?0:c<=2?1:c<=5?2:c<=9?3:4;
  const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const fmtDate=d=>d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear();

  function legend(){
    foot.textContent='';
    const a=el('a',null,'View profile on GitHub');a.href=profile;a.target='_blank';a.rel='noopener noreferrer';
    const lg=el('div','gh-legend');lg.setAttribute('aria-hidden','true');
    lg.append(el('span',null,'Less'));
    for(let i=0;i<5;i++)lg.append(el('i','sw l'+i));
    lg.append(el('span',null,'More'));
    foot.append(a,lg);
  }

  function render(data){
    const list=(Array.isArray(data.contributions)?data.contributions:[]).slice().sort((a,b)=>a.date<b.date?-1:1);
    if(!list.length)throw new Error('empty');
    const P=14,S=11,TOP=18;
    const pad=new Date(list[0].date+'T00:00:00').getDay();      
    const weeks=Math.ceil((pad+list.length)/7);
    const svg=document.createElementNS(NS,'svg');
    svg.setAttribute('viewBox','0 0 '+(weeks*P)+' '+(TOP+7*P));
    svg.setAttribute('class','gh-svg');svg.setAttribute('role','img');
    let total=0,lastMonth=-1,lastCol=-9;
    list.forEach((d,i)=>{
      const idx=pad+i,col=Math.floor(idx/7),row=idx%7;
      const dt=new Date(d.date+'T00:00:00'),mo=dt.getMonth();
      const n=Number(d.count)||0;total+=n;
      if((row===0||i===0)&&mo!==lastMonth&&col-lastCol>=3){
        const t=document.createElementNS(NS,'text');t.setAttribute('x',col*P);t.setAttribute('y',11);t.textContent=MON[mo];
        svg.append(t);lastMonth=mo;lastCol=col;
      }
      const r=document.createElementNS(NS,'rect');
      r.setAttribute('x',col*P);r.setAttribute('y',TOP+row*P);r.setAttribute('width',S);r.setAttribute('height',S);r.setAttribute('rx',2);
      const lv=(typeof d.level==='number')?d.level:levelOf(n);
      r.setAttribute('class','l'+Math.max(0,Math.min(4,lv)));
      const tt=document.createElementNS(NS,'title');
      tt.textContent=n+(n===1?' contribution':' contributions')+' on '+fmtDate(dt);
      r.append(tt);svg.append(r);
    });
    const yr=data.total&&typeof data.total.lastYear==='number'?data.total.lastYear:total;
    svg.setAttribute('aria-label',yr+' GitHub contributions in the last year');
    scroll.textContent='';scroll.append(svg);
    sum.textContent='';
    const b=el('strong',null,yr.toLocaleString('en'));
    sum.append(b,document.createTextNode(' contributions in the last year by '));
    const a=el('a',null,'@'+user);a.href=profile;a.target='_blank';a.rel='noopener noreferrer';sum.append(a);
    legend();
    scroll.scrollLeft=scroll.scrollWidth;      
  }

  function fail(){
    sum.textContent='The contribution graph could not be loaded right now. ';
    const a=el('a',null,'See it directly on GitHub');a.href=profile;a.target='_blank';a.rel='noopener noreferrer';sum.append(a);
    scroll.textContent='';foot.textContent='';
  }

  const LOCAL='data/github-contributions.json';
  const API='https://github-contributions-api.jogruber.de/v4/'+encodeURIComponent(user)+'?y=last';
  const getJSON=(url,opt)=>fetch(url,opt).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
  getJSON(LOCAL,{cache:'no-cache'})
    .then(d=>{if(!d||!Array.isArray(d.contributions)||!d.contributions.length)throw new Error('empty');return d;})
    .catch(()=>getJSON(API))
    .then(render).catch(fail);
})();
