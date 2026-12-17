(function(){
  'use strict';
  var AUTO_DETECT=false;   
  var KEY='portfolio-lang',SUPPORTED=['en','id'];

  function rd(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function wr(v){try{localStorage.setItem(KEY,v);}catch(e){}}

  var qp=null;try{qp=new URLSearchParams(location.search).get('lang');}catch(e){}
  var lang='en';
  if(SUPPORTED.indexOf(qp)>-1){
    lang=qp;wr(lang);
    if(rd()===lang){   
      try{var u0=new URL(location.href);u0.searchParams.delete('lang');history.replaceState(null,'',u0.pathname+u0.search+u0.hash);}catch(e){}
    }
  }else if(SUPPORTED.indexOf(rd())>-1){lang=rd();}
  else if(AUTO_DETECT&&/^id/i.test(navigator.language||'')){lang='id';}

  var UI={
    en:{
      title:'Thufail Bima Putra Raditya | Computer Engineering, IoT & Hardware',
      desc:'Portfolio of Thufail Bima Putra Raditya, a Computer Engineering student at Diponegoro University. Embedded systems, IoT, and signal processing.',
      ogDesc:'Embedded systems, IoT, and signal processing.',
      home:'Home',mainNav:'Main navigation',
      photoAlt:'Photo of Thufail Bima Putra Raditya wearing the Diponegoro University alma mater jacket',
      gpa:'GPA',gpaText:'GPA {v} out of {max}',
      openImage:'Open image',openPdf:'Open PDF',
      switchTo:'Bahasa Indonesia',switchAria:'Switch language to Bahasa Indonesia',
      ghTitle:'GitHub Contributions',ghLoading:'Loading contribution data...',
      ghYear:' contributions in the last year by ',ghProfile:'View profile on GitHub',
      ghLess:'Less',ghMore:'More',ghTip:'{n} contributions on {date}',ghTip1:'{n} contribution on {date}',
      ghAria:'{n} GitHub contributions in the last year',
      ghFail:'The contribution graph could not be loaded right now. ',ghFailLink:'See it directly on GitHub',
      cvDownload:'Download CV',cvPreview:'Preview CV',cvDialog:'CV preview',
      cvNewTab:'Open in new tab',cvSave:'Download',cvClose:'Close preview',
      cvNoPdf:'Your browser cannot preview PDFs here. ',cvOpenLink:'Open the CV in a new tab'
    },
    id:{
      title:'Thufail Bima Putra Raditya | Teknik Komputer, IoT & Hardware',
      desc:'Portofolio Thufail Bima Putra Raditya, mahasiswa Teknik Komputer Universitas Diponegoro. Sistem tertanam, IoT, dan pemrosesan sinyal.',
      ogDesc:'Sistem tertanam, IoT, dan pemrosesan sinyal.',
      home:'Beranda',mainNav:'Navigasi utama',
      photoAlt:'Foto Thufail Bima Putra Raditya mengenakan jas almamater Universitas Diponegoro',
      gpa:'IPK',gpaText:'IPK {v} dari {max}',
      openImage:'Buka gambar',openPdf:'Buka PDF',
      switchTo:'English',switchAria:'Ganti bahasa ke English',
      ghTitle:'Kontribusi GitHub',ghLoading:'Memuat data kontribusi...',
      ghYear:' kontribusi dalam setahun terakhir oleh ',ghProfile:'Lihat profil di GitHub',
      ghLess:'Sedikit',ghMore:'Banyak',ghTip:'{n} kontribusi pada {date}',ghTip1:'{n} kontribusi pada {date}',
      ghAria:'{n} kontribusi GitHub dalam setahun terakhir',
      ghFail:'Grafik kontribusi tidak dapat dimuat saat ini. ',ghFailLink:'Lihat langsung di GitHub',
      cvDownload:'Unduh CV',cvPreview:'Pratinjau CV',cvDialog:'Pratinjau CV',
      cvNewTab:'Buka di tab baru',cvSave:'Unduh',cvClose:'Tutup pratinjau',
      cvNoPdf:'Browser kamu tidak dapat menampilkan PDF di sini. ',cvOpenLink:'Buka CV di tab baru'
    }
  };

  function t(key,vars){
    var s=(UI[lang]&&UI[lang][key]);if(s==null)s=UI.en[key];if(s==null)return key;
    return vars?s.replace(/\{(\w+)\}/g,function(m,n){return vars[n]!=null?vars[n]:m;}):s;
  }

  function resolve(v){
    if(Array.isArray(v))return v.map(resolve);
    if(v&&typeof v==='object'){
      var ks=Object.keys(v);
      if(ks.length===2&&('en' in v)&&('id' in v))return v[lang]!=null?v[lang]:v.en;
      var o={};ks.forEach(function(k){o[k]=resolve(v[k]);});return o;
    }
    return v;
  }

  var d=document;
  d.documentElement.lang=lang;
  d.title=t('title');
  function meta(sel,val){var m=d.querySelector(sel);if(m)m.setAttribute('content',val);}
  meta('meta[name="description"]',t('desc'));
  meta('meta[property="og:description"]',t('ogDesc'));
  var brand=d.querySelector('.brand');if(brand)brand.setAttribute('aria-label',t('home'));
  var nav0=d.getElementById('nav');if(nav0)nav0.setAttribute('aria-label',t('mainNav'));
  var ph=d.querySelector('.photo img');if(ph)ph.alt=t('photoAlt');

  function switchTo(l){
    wr(l);
    try{
      var u=new URL(location.href);u.searchParams.delete('lang');
      if(rd()!==l)u.searchParams.set('lang',l);          
      history.replaceState(null,'',u.pathname+u.search+u.hash);
    }catch(e){}
    try{
      var cur=null;
      Array.prototype.forEach.call(d.querySelectorAll('#sections > section'),function(s){
        if(s.getBoundingClientRect().top<=80)cur=s;
      });
      sessionStorage.setItem('langSwitch','1');
      sessionStorage.setItem('langAnchor',cur?cur.id:'');
      sessionStorage.setItem('langOffset',String(Math.round(cur?-cur.getBoundingClientRect().top:(window.scrollY||0))));
      history.scrollRestoration='manual';
    }catch(e){}
    location.reload();
  }

  function addButton(){
    var nav=d.getElementById('nav');
    if(!nav||nav.querySelector('.lang-btn'))return;
    var b=d.createElement('button');b.type='button';b.className='lang-btn';
    b.textContent=lang.toUpperCase();
    b.setAttribute('aria-label',t('switchAria'));
    b.dataset.tip=t('switchTo');
    if(matchMedia('(hover: none)').matches)b.title=t('switchTo');
    b.addEventListener('click',function(){switchTo(lang==='en'?'id':'en');});
    nav.appendChild(b);
  }

  d.addEventListener('DOMContentLoaded',function(){
    addButton();
    try{
      if(!sessionStorage.getItem('langSwitch'))return;
      var id=sessionStorage.getItem('langAnchor')||'';
      var off=parseInt(sessionStorage.getItem('langOffset')||'0',10)||0;
      ['langSwitch','langAnchor','langOffset'].forEach(function(k){sessionStorage.removeItem(k);});
      var touched=false;
      ['wheel','touchstart','keydown','mousedown'].forEach(function(ev){addEventListener(ev,function(){touched=true;},{once:true,passive:true});});
      Array.prototype.forEach.call(d.querySelectorAll('img[loading="lazy"]'),function(im){im.loading='eager';});
      var restore=function(){
        var el=id?d.getElementById(id):null;
        window.scrollTo({top:el?el.getBoundingClientRect().top+window.scrollY+off:off,left:0,behavior:'instant'});   
      };
      restore();
      addEventListener('load',function(){if(!touched){restore();}history.scrollRestoration='auto';});
    }catch(e){}
  });

  window.I18N={lang:lang,t:t,resolve:resolve};
})();
