(function(){
  'use strict';
  var T=I18N.t,lang=I18N.lang;
  var D=I18N.resolve(DATA);
  var FALLBACK_USER='radityaputraa-sketch';
  var lk=(D.links||[]).find(function(l){return /github\.com\//.test(l.href||'');});
  var m=lk&&lk.href.match(/github\.com\/([^\/?#]+)/);
  var user=m?m[1]:FALLBACK_USER;
  var profile='https://github.com/'+user;
  var box=document.getElementById('sections');
  if(!box)return;

  var NS='http://www.w3.org/2000/svg';
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};

  var sec=el('section','chip gh');sec.id='github';sec.setAttribute('aria-labelledby','github-h');
  var hd=el('div','chip-head');hd.append(el('span','ref','GH'));
  var h=el('h2',null,T('ghTitle'));h.id='github-h';hd.append(h);sec.append(hd);
  var sum=el('p','gh-sum',T('ghLoading'));
  var scroll=el('div','gh-scroll');
  var foot=el('div','gh-foot');
  sec.append(sum,scroll,foot);
  box.insertBefore(sec,box.lastElementChild);

  var nav=document.getElementById('nav');
  if(nav){var na=el('a',null,'GitHub');na.href='#github';nav.insertBefore(na,nav.lastElementChild);}

  var levelOf=function(c){return c<=0?0:c<=2?1:c<=5?2:c<=9?3:4;};
  var MON=lang==='id'
    ?['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des']
    :['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var fmtDate=function(d){return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear();};
  var nf=function(n){return n.toLocaleString(lang==='id'?'id-ID':'en');};

  function legend(){
    foot.textContent='';
    var a=el('a',null,T('ghProfile'));a.href=profile;a.target='_blank';a.rel='noopener noreferrer';
    var lg=el('div','gh-legend');lg.setAttribute('aria-hidden','true');
    lg.append(el('span',null,T('ghLess')));
    for(var i=0;i<5;i++)lg.append(el('i','sw l'+i));
    lg.append(el('span',null,T('ghMore')));
    foot.append(a,lg);
  }

  function render(data){
    var list=(Array.isArray(data.contributions)?data.contributions:[]).slice().sort(function(a,b){return a.date<b.date?-1:1;});
    if(!list.length)throw new Error('empty');
    var P=14,S=11,TOP=18;
    var pad=new Date(list[0].date+'T00:00:00').getDay();      
    var weeks=Math.ceil((pad+list.length)/7);
    var svg=document.createElementNS(NS,'svg');
    svg.setAttribute('viewBox','0 0 '+(weeks*P)+' '+(TOP+7*P));
    svg.setAttribute('class','gh-svg');svg.setAttribute('role','img');
    var total=0,lastMonth=-1,lastCol=-9;
    list.forEach(function(d,i){
      var idx=pad+i,col=Math.floor(idx/7),row=idx%7;
      var dt=new Date(d.date+'T00:00:00'),mo=dt.getMonth();
      var n=Number(d.count)||0;total+=n;
      if((row===0||i===0)&&mo!==lastMonth&&col-lastCol>=3){
        var tx=document.createElementNS(NS,'text');tx.setAttribute('x',col*P);tx.setAttribute('y',11);tx.textContent=MON[mo];
        svg.append(tx);lastMonth=mo;lastCol=col;
      }
      var r=document.createElementNS(NS,'rect');
      r.setAttribute('x',col*P);r.setAttribute('y',TOP+row*P);r.setAttribute('width',S);r.setAttribute('height',S);r.setAttribute('rx',2);
      var lv=(typeof d.level==='number')?d.level:levelOf(n);
      r.setAttribute('class','l'+Math.max(0,Math.min(4,lv)));
      var tt=document.createElementNS(NS,'title');
      tt.textContent=T(n===1?'ghTip1':'ghTip',{n:n,date:fmtDate(dt)});
      r.append(tt);svg.append(r);
    });
    var yr=data.total&&typeof data.total.lastYear==='number'?data.total.lastYear:total;
    svg.setAttribute('aria-label',T('ghAria',{n:nf(yr)}));
    scroll.textContent='';scroll.append(svg);
    sum.textContent='';
    var b=el('strong',null,nf(yr));
    sum.append(b,document.createTextNode(T('ghYear')));
    var a=el('a',null,'@'+user);a.href=profile;a.target='_blank';a.rel='noopener noreferrer';sum.append(a);
    legend();
    scroll.scrollLeft=scroll.scrollWidth;      
  }

  function fail(){
    sum.textContent=T('ghFail');
    var a=el('a',null,T('ghFailLink'));a.href=profile;a.target='_blank';a.rel='noopener noreferrer';sum.append(a);
    scroll.textContent='';foot.textContent='';
  }

  var LOCAL='data/github-contributions.json';
  var API='https://github-contributions-api.jogruber.de/v4/'+encodeURIComponent(user)+'?y=last';
  var getJSON=function(url,opt){return fetch(url,opt).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});};
  getJSON(LOCAL,{cache:'no-cache'})
    .then(function(d){if(!d||!Array.isArray(d.contributions)||!d.contributions.length)throw new Error('empty');return d;})
    .catch(function(){return getJSON(API);})
    .then(render).catch(fail);
})();
