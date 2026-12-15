/* Adamkó Apartmanház – viselkedés: tartalom felépítése az adatokból, betöltő, fejléc, menü, ÁSZF panel,
   galéria és lightbox, ajánlatkérő űrlap, simított görgetés, képek a keretükben, felbukkanások. */
(function(){
  'use strict';
  var D=document, W=window, H=D.documentElement, A=W.ADATOK||{}, T=W.TARTALOM||null;
  var $=function(s,c){return (c||D).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
  var clamp=function(v,a,b){return v<a?a:v>b?b:v};
  var ss=function(t){t=clamp(t,0,1);return t*t*(3-2*t)};
  var reduce=W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  if(location.hash) history.replaceState(null,'',location.pathname+location.search);
  W.scrollTo(0,0);
  function docTop(el){ var t=0; while(el){ t+=el.offsetTop; el=el.offsetParent; } return t; }
  function ft(n){ return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,' '); }
  function el(tag,cls,html){ var e=D.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
  var AR='<i class="ar a1"></i><i class="ar a2"></i>';
  function esc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  /* ======================= ADMINBÓL SZERKESZTETT TARTALOM (js/tartalom.js) =======================
     A közzététel az index.html képeit is átírja; ez csak tartalék arra az esetre, ha az index.html régebbi. */
  if(T && T.kepek){
    $$('img[data-kep]').forEach(function(im){
      var k=T.kepek[im.getAttribute('data-kep')]; if(!k || !k.src) return;
      if(im.getAttribute('src')!==k.src) im.setAttribute('src',k.src);
      if(k.alt!=null && im.getAttribute('alt')!==k.alt) im.setAttribute('alt',k.alt);
      if(k.pos) im.style.objectPosition=k.pos[0]+'% '+k.pos[1]+'%';
    });
  }
  if(T && T.galeriaCim){
    var gcl=$$('[data-szoveg="galeria-cim"] .st-l');
    T.galeriaCim.forEach(function(t,i){ if(gcl[i] && gcl[i].textContent!==t) gcl[i].textContent=t; });
  }
  if(T && T.arakEv){
    var acl=$$('[data-szoveg="arak-cim"] .st-l');
    if(acl[1] && acl[1].textContent!==T.arakEv+'.') acl[1].textContent=T.arakEv+'.';
  }
  /* az árak és a minimumok az adminból jönnek, ha ott már közzétették őket; különben az adatok.js-ből */
  var ARAK=(T&&T.arak)||A.arak||[], MINIMUM=(T&&T.minimum)||A.minimum||[];

  /* ======================= TARTALOM AZ ADATOKBÓL ======================= */
  /* apartmantípusok: létszám, leírás és a minimálisan fizetendő összeg */
  var capRow=$('#capRow');
  (A.tipusok||[]).forEach(function(t,i){
    var m=MINIMUM[i];
    capRow.appendChild(el('div','cp rv','<b>'+t[0]+'<small>fő</small></b><p>'+t[1]+'</p>'+(m?'<span>Minimum: '+esc(m[1])+' díja'+(m[2]?' '+esc(m[2]):'')+'</span>':'')));
  });
  /* díjmentes szolgáltatások */
  var svList=$('#svList'); (A.ingyenes||[]).forEach(function(s){ svList.appendChild(el('li','',s)); });
  /* ártáblázat */
  var prT=$('#prTable');
  prT.appendChild(el('div','pt-head','<span>Időszak</span><span>16 év felett</span><span>1–16 év között</span>'));
  ARAK.forEach(function(g){
    prT.appendChild(el('div','pt-g','<b>'+esc(g.cim)+'</b>'+(g.al?'<span>'+esc(g.al)+'</span>':'')));
    g.sorok.forEach(function(r){
      prT.appendChild(el('div','pt-row','<span>'+esc(r[0])+'</span><span class="pt-n">'+ft(r[1])+'<small>Ft + IFA</small></span><span class="pt-n">'+ft(r[2])+'<small>Ft</small></span>'));
    });
  });
  var prMin=$('#prMin'); MINIMUM.forEach(function(m){ prMin.appendChild(el('div','pm rv','<span>'+esc(m[0])+'</span><b>'+esc(m[1])+'</b>'+(m[2]?'<p>'+esc(m[2])+'</p>':''))); });
  var info=$('#info'); (A.tudnivalok||[]).forEach(function(t){ info.appendChild(el('li','rv','<b>'+t[0]+'</b><p>'+t[1]+'</p>')); });

  /* harmonika (programok és ÁSZF) */
  function accItem(num,title,bodyHtml,open){
    var w=el('div','ac'+(open?' open':'')), id='ac'+Math.random().toString(36).slice(2,8);
    var b=el('button','ac-b','<span class="mn">'+num+'</span><span class="ac-t">'+title+'</span><span class="ac-x" aria-hidden="true"></span>');
    b.type='button'; b.setAttribute('aria-expanded',open?'true':'false'); b.setAttribute('aria-controls',id);
    var p=el('div','ac-p',bodyHtml); p.id=id;
    b.addEventListener('click',function(){ var o=!w.classList.contains('open'); w.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false'); if(W.__measure) setTimeout(W.__measure,30); });
    w.appendChild(b); w.appendChild(p); return w;
  }
  var pgAcc=$('#pgAcc');
  (A.programok||[]).forEach(function(p,i){
    var h='';
    if(p.i) h+='<ul>'+p.i.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>';
    if(p.km) h+='<ul class="km">'+p.km.map(function(x){ return '<li><span>'+x[0]+'</span><b>'+x[1]+' km</b></li>'; }).join('')+'</ul>';
    if(p.hal) h+='<ul class="hal">'+p.hal.map(function(x){ return '<li><b>'+x[0]+'</b><span>'+x[1]+'</span></li>'; }).join('')+'</ul>';
    pgAcc.appendChild(accItem((i<9?'0':'')+(i+1),p.t,h,i===0));
  });
  var dwAcc=$('#dwAcc'), dwAdat=$('#dwAdat');
  (W.ASZF||[]).forEach(function(s){
    var h='<ul>'+s.i.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>';
    dwAcc.appendChild(accItem((s.n<10?'0':'')+s.n,s.t,h,false));
  });
  (W.ADATKEZELES||[]).forEach(function(s,i){
    var h='<ul>'+s.i.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>';
    dwAdat.appendChild(accItem((s.n<10?'0':'')+s.n,s.t,h,i===0));
  });

  /* szalag */
  var mqi=$('.mq-in'), mh='', mq=['7 éjszakától 10% kedvezmény','SZÉP kártyát elfogadunk','2 éjszakától foglalható','Saját stég a Pécsi-tavon','Állatbarát ház'];
  for(var m=0;m<4;m++) mq.forEach(function(t){ mh+='<span>'+t+'</span><i>✦</i>'; });
  mqi.innerHTML=mh+mh;

  /* ======================= GALÉRIA ======================= */
  var G=(T&&T.galeria)||A.galeria||[], glGrid=$('#glGrid'), glTabs=$('#glTabs'), glMore=$('#glMore'), SHOW=(T&&T.galeriaLathato)||12, glCat='mind', glAll=false;
  function thumb(o){ return o.t||(o.s?'assets/img/s/'+o.s+'.webp':'assets/img/t/'+o.f+'.webp'); }
  function full(o){ return o.g||(o.s?'assets/img/s/'+o.s+'.webp':'assets/img/g/'+o.f+'.webp'); }
  G.forEach(function(o,i){
    var b=el('button','gi rv'); b.type='button'; b.setAttribute('data-c',o.c); b.setAttribute('data-i',i); b.setAttribute('aria-label','Fotó megnyitása: '+o.a);
    b.innerHTML='<span class="fd"><span class="fd-i" data-k=".035" style="display:block"><img src="'+esc(thumb(o))+'" alt="'+esc(o.a)+'" loading="lazy" decoding="async"></span></span>'+(o.a?'<span class="gi-c" aria-hidden="true">'+esc(o.a)+'</span>':'');
    glGrid.appendChild(b);
  });
  var tabEls=[];
  ((T&&T.fulek)||A.galeriaFulek||[]).filter(function(t){ return t[0]==='mind' || G.some(function(o){ return o.c===t[0]; }); }).forEach(function(t,i){
    if(i){ var sep=el('span','tsep','/'); sep.setAttribute('aria-hidden','true'); glTabs.appendChild(sep); }
    var n=t[0]==='mind'?G.length:G.filter(function(o){ return o.c===t[0]; }).length;
    var b=el('button','tab',esc(t[1])+'<sup>('+n+')</sup>'); b.type='button'; b.setAttribute('role','tab'); b.setAttribute('aria-selected',i?'false':'true');
    b.addEventListener('click',function(){ glCat=t[0]; glAll=false; tabEls.forEach(function(x,j){ x.setAttribute('aria-selected',j===i?'true':'false'); }); layoutGallery(true); });
    glTabs.appendChild(b); tabEls.push(b);
  });
  var glKeskeny=W.matchMedia('(max-width:900px)');
  function glList(){ return $$('.gi',glGrid).filter(function(b){ return glCat==='mind'||b.getAttribute('data-c')===glCat; }); }
  function layoutGallery(changed){
    var all=$$('.gi',glGrid), list=glList(), k=0;
    all.forEach(function(b){ b.classList.add('hide'); b.classList.remove('big','wide'); });
    list.forEach(function(b,i){
      if(!glAll && i>=SHOW) return;
      b.classList.remove('hide');
      var r=k%10; if(r===0) b.classList.add('big'); else if(r===7) b.classList.add('wide');
      k++;
      if(changed){ b.classList.add('in'); }
    });
    if(glKeskeny.matches){ /* két hasáb: ha a sor végén egy kép magára maradna, széles lesz */
      var latszo=list.filter(function(b){ return !b.classList.contains('hide'); }), db=0;
      latszo.forEach(function(b){ if(b.classList.contains('big')||b.classList.contains('wide')) db=0; else db++; });
      if(db%2===1) latszo[latszo.length-1].classList.add('wide');
    }
    var more=list.length>SHOW;
    glMore.parentNode.style.display=more?'':'none';
    $('.pill-l',glMore).textContent=glAll?'Kevesebb fotó':'Összes fotó ('+list.length+')';
    if(W.__measure) setTimeout(W.__measure,40);
  }
  glMore.addEventListener('click',function(){ glAll=!glAll; layoutGallery(true); if(!glAll){ var y=docTop($('#galeria'))-20; W.scrollTo({top:y,behavior:reduce?'auto':'smooth'}); } });
  layoutGallery(false);
  if(glKeskeny.addEventListener) glKeskeny.addEventListener('change',function(){ layoutGallery(false); }); else if(glKeskeny.addListener) glKeskeny.addListener(function(){ layoutGallery(false); });

  /* ======================= BETŰNKÉNTI / TÜKÖR ÉS PILL MÉRÉS ======================= */
  /* (a tükröződés tisztán CSS, a data-t attribútumból) */

  /* ======================= GÖRGETÉSZÁR (menü, panel, lightbox) ======================= */
  var locks=0;
  function block(e){
    if(H.classList.contains('dw-open') && e.target.closest && e.target.closest('.dw-p')) return;
    if(e.type!=='keydown' || [32,33,34,35,36,38,40].indexOf(e.keyCode)>-1) e.preventDefault();
  }
  function lock(on){
    locks+=on?1:-1; if(locks<0) locks=0;
    var act=locks>0;
    if(act===lock._a) return; lock._a=act;
    ['wheel','touchmove','keydown'].forEach(function(t){ W[act?'addEventListener':'removeEventListener'](t,block,{passive:false}); });
  }

  /* ======================= MENÜ ======================= */
  var menu=$('#menu'), mbtn=$('#menuBtn');
  $$('.menu-in a').forEach(function(a,i){ a.style.setProperty('--k',i); });
  function setMenu(on){
    if(on===H.classList.contains('menu-open')) return;
    H.classList.toggle('menu-open',on); mbtn.setAttribute('aria-expanded',on?'true':'false'); menu.setAttribute('aria-hidden',on?'false':'true');
    lock(on);
    if(on) setTimeout(function(){ var f=$('.menu-in a'); f&&f.focus({preventScroll:true}); },900); else mbtn.focus({preventScroll:true});
  }
  mbtn.addEventListener('click',function(){ setMenu(!H.classList.contains('menu-open')); });

  /* ======================= ÁSZF / ADATKEZELÉS PANEL ======================= */
  var dw=$('#dw'), dwP=$('.dw-p',dw), dwRet=null, dwK=$('#dwK'), dwT=$('#dwT');
  var DW_MOD={aszf:['/ÁSZF · Adamkó Kft.','Általános szerződési feltételek'],adat:['/Adatkezelés · Adamkó Kft.','Adatkezelési tájékoztató']};
  function setDw(on,mod){
    if(on && mod){
      dwK.textContent=DW_MOD[mod][0]; dwT.textContent=DW_MOD[mod][1];
      dwAcc.hidden=mod!=='aszf'; dwAdat.hidden=mod!=='adat'; dwP.scrollTop=0;
    }
    if(on===H.classList.contains('dw-open')) return;
    if(on){ dwRet=D.activeElement; if(H.classList.contains('menu-open')) setMenu(false); }
    H.classList.toggle('dw-open',on); dw.setAttribute('aria-hidden',on?'false':'true'); lock(on);
    if(on) setTimeout(function(){ dwP.focus({preventScroll:true}); },400); else if(dwRet && dwRet.focus) dwRet.focus({preventScroll:true});
  }
  $$('.js-aszf').forEach(function(b){ b.addEventListener('click',function(e){ e.preventDefault(); setDw(true,'aszf'); }); });
  $$('.js-adat').forEach(function(b){ b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); setDw(true,'adat'); }); });
  $$('[data-close]',dw).forEach(function(b){ b.addEventListener('click',function(){ setDw(false); }); });

  /* ======================= TÉRKÉP: csak kattintásra kér a Google-tól ======================= */
  var map=$('#map'), mapBtn=$('#mapBtn');
  function terkepBe(fokusz){
    if(!map || map.classList.contains('is-on')) return;
    var f=D.createElement('iframe');
    f.src='https://maps.google.com/maps?q='+encodeURIComponent('Adamkó Apartmanház, 7677 Orfű, Dollár utca 34.')+'&z=15&hl=hu&output=embed';
    f.title='Térkép: Adamkó Apartmanház, 7677 Orfű, Dollár utca 34.'; f.loading='lazy'; f.setAttribute('allowfullscreen','');
    f.setAttribute('referrerpolicy','no-referrer-when-downgrade');
    map.appendChild(f); map.classList.add('is-on'); if(fokusz && f.focus) f.focus({preventScroll:true});
  }
  if(map && mapBtn) mapBtn.addEventListener('click',function(){ terkepBe(true); });

  /* ======================= SÜTI-ABLAK ======================= */
  /* Követő süti nincs; az egyetlen választható tétel a Google Térkép. Engedéllyel a Kapcsolat részhez érve magától betöltődik.
     A döntés a böngészőben marad (localStorage 'adamko_suti'); a lábléc és a menü „Sütik” gombja újranyitja. */
  var SK_KULCS='adamko_suti', sk=$('#sk'), skSet=$('#skSet'), skBeall=$('#skBeall'), skMap=$('#skMap'), skMin=$('#skMin'), skOk=$('#skOk');
  function skOlvas(){ try{ var v=JSON.parse(localStorage.getItem(SK_KULCS)||'null'); return v&&v.v===1?v:null; }catch(e){ return null; } }
  function skIr(terkep){ try{ localStorage.setItem(SK_KULCS,JSON.stringify({v:1,terkep:!!terkep,ido:new Date().toISOString()})); }catch(e){} }
  var skValasz=skOlvas(), skT=0;
  function skTerkepFigyel(){
    if(!map || !skValasz || !skValasz.terkep || map.classList.contains('is-on')) return;
    if('IntersectionObserver' in W){ var mio=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ mio.disconnect(); if(skValasz&&skValasz.terkep) terkepBe(false); } },{rootMargin:'300px 0px'}); mio.observe(map); }
    else terkepBe(false);
  }
  function skBeallMod(on){
    skSet.hidden=!on; skBeall.setAttribute('aria-expanded',on?'true':'false');
    $('.sk-bl',skMin).textContent=on?'Választás mentése':'Csak a szükségesek';
  }
  function skNyit(beall){
    if(!sk) return;
    clearTimeout(skT); skMap.checked=!!(skValasz&&skValasz.terkep); skBeallMod(!!beall);
    if(sk.hidden){ sk.hidden=false; void sk.offsetWidth; }
    sk.classList.add('on');
    if(beall) setTimeout(function(){ skMap.focus({preventScroll:true}); },400);
  }
  function skZar(terkep){
    skValasz={v:1,terkep:!!terkep}; skIr(terkep);
    sk.classList.remove('on'); skT=setTimeout(function(){ sk.hidden=true; },700);
    skTerkepFigyel();
  }
  if(sk){
    skBeall.addEventListener('click',function(){ skBeallMod(skSet.hidden); });
    skMin.addEventListener('click',function(){ skZar(!skSet.hidden && skMap.checked); });
    skOk.addEventListener('click',function(){ skZar(true); });
    $$('.js-suti').forEach(function(b){ b.addEventListener('click',function(e){ e.preventDefault(); if(H.classList.contains('menu-open')) setMenu(false); skNyit(true); }); });
    if(skValasz) skTerkepFigyel();
    else { /* a betöltő és a hős belépése után, az első görgetésre vagy pár másodperc múlva – ne a belépő animációt takarja */
      var skMutat=function(){ if(skMutat.k) return; skMutat.k=1; W.removeEventListener('scroll',skGorget); skNyit(false); };
      var skGorget=function(){ if(H.classList.contains('settled') && scrollY>60) skMutat(); };
      W.addEventListener('scroll',skGorget,{passive:true});
      (function var_(){ if(H.classList.contains('settled')) setTimeout(skMutat,3200); else setTimeout(var_,300); })();
    }
  }

  /* ======================= LIGHTBOX ======================= */
  var lb=$('#lb'), lbImg=$('#lbImg'), lbN=$('#lbN'), lbC=$('#lbC'), lbList=[], lbI=0, lbRet=null;
  function lbShow(i,instant){
    lbI=(i+lbList.length)%lbList.length; var o=G[lbList[lbI]];
    var go=function(){ lbImg.src=full(o); lbImg.alt=o.a; lbC.textContent=o.a; lbN.textContent=(lbI<9?'0':'')+(lbI+1)+' / '+(lbList.length<10?'0':'')+lbList.length;
      var n=G[lbList[(lbI+1)%lbList.length]]; if(n){ var pre=new Image(); pre.src=full(n); } };
    if(instant){ go(); return; }
    lbImg.classList.add('sw'); setTimeout(function(){ go(); var done=function(){ lbImg.classList.remove('sw'); }; if(lbImg.complete) requestAnimationFrame(done); else lbImg.onload=done; },220);
  }
  function lbOpen(idx){
    lbRet=D.activeElement; lbList=glList().map(function(b){ return +b.getAttribute('data-i'); });
    var start=lbList.indexOf(idx); if(start<0){ lbList=G.map(function(_,i){ return i; }); start=idx; }
    lbShow(start,true); H.classList.add('lb-open'); lb.setAttribute('aria-hidden','false'); lock(true);
    setTimeout(function(){ $('#lbX').focus({preventScroll:true}); },300);
  }
  function lbClose(){ if(!H.classList.contains('lb-open')) return; H.classList.remove('lb-open'); lb.setAttribute('aria-hidden','true'); lock(false); if(lbRet&&lbRet.focus) lbRet.focus({preventScroll:true}); }
  glGrid.addEventListener('click',function(e){ var b=e.target.closest('.gi'); if(b) lbOpen(+b.getAttribute('data-i')); });
  $('#lbPrev').addEventListener('click',function(){ lbShow(lbI-1); });
  $('#lbNext').addEventListener('click',function(){ lbShow(lbI+1); });
  $('#lbX').addEventListener('click',lbClose);
  lb.addEventListener('click',function(e){ if(e.target===lb||e.target.classList.contains('lb-st')) lbClose(); });
  (function(){ var sx=null; lb.addEventListener('pointerdown',function(e){ sx=e.clientX; }); lb.addEventListener('pointerup',function(e){ if(sx==null) return; var dx=e.clientX-sx; sx=null; if(Math.abs(dx)>60) lbShow(lbI+(dx<0?1:-1)); }); })();

  D.addEventListener('keydown',function(e){
    if(e.key==='Escape'){ if(H.classList.contains('lb-open')) lbClose(); else if(H.classList.contains('dw-open')) setDw(false); else if(H.classList.contains('menu-open')) setMenu(false); else closeCal(); }
    if(H.classList.contains('lb-open')){ if(e.key==='ArrowRight') lbShow(lbI+1); if(e.key==='ArrowLeft') lbShow(lbI-1); }
  });

  /* ======================= OLDALON BELÜLI LINKEK ======================= */
  var hd=$('#hd');
  D.addEventListener('click',function(e){
    var a=e.target.closest && e.target.closest('a[href^="#"]'); if(!a) return;
    var id=a.getAttribute('href').slice(1), t=id&&id!=='top'?D.getElementById(id):null; e.preventDefault();
    var pt=t?parseFloat(getComputedStyle(t).paddingTop)||0:0, y=t?Math.max(0,docTop(t)-Math.max(0,hd.offsetHeight+28-pt)):0;
    if(H.classList.contains('menu-open')){ W.scrollTo(0,y); SMY=y; dirty=true; setMenu(false); }
    else W.scrollTo({top:y,behavior:reduce?'auto':'smooth'});
  });

  /* ======================= ŰRLAP ======================= */
  $$('.step').forEach(function(s){
    var out=$('output',s), btns=$$('.st-b',s), min=+s.getAttribute('data-min'), max=+s.getAttribute('data-max');
    function set(v){ v=clamp(v,min,max); s.setAttribute('data-v',v); out.textContent=v; btns[0].disabled=v<=min; btns[1].disabled=v>=max; }
    btns.forEach(function(b){ b.addEventListener('click',function(){ set(+s.getAttribute('data-v')+(+b.getAttribute('data-d'))); }); });
    set(+s.getAttribute('data-v'));
  });
  var HU_M=['január','február','március','április','május','június','július','augusztus','szeptember','október','november','december'];
  var HU_D=['vasárnap','hétfő','kedd','szerda','csütörtök','péntek','szombat'];
  var cal=$('#cal'), dtBtn=$('#dtBtn'), dtVal=$('#dtVal'), dtSeason=$('#dtSeason'), dtIn=$('#dtIn');
  var today=new Date(); today.setHours(0,0,0,0);
  /* szezonális nyitvatartás: május 1. – szeptember 30.; a naptár csak ezeket a hónapokat mutatja */
  function nyitva(y,mo){ return mo>=4&&mo<=8; }
  function nyitoHo(y,mo,ir){ var d=new Date(y,mo,1); while(!nyitva(d.getFullYear(),d.getMonth())) d=new Date(d.getFullYear(),d.getMonth()+ir,1); return d; }
  var calMin=nyitoHo(today.getFullYear(),today.getMonth(),1), calM=calMin, sel=null;
  function season(d){ var m=d.getMonth()+1; if(m>=6&&m<=8) return 'Főszezon'; if(m===5||m===9) return 'Elő- és utószezon'; return ''; }
  function renderCal(){
    var y=calM.getFullYear(), mo=calM.getMonth(), first=(new Date(y,mo,1).getDay()+6)%7, days=new Date(y,mo+1,0).getDate();
    var h='<div class="cal-h"><button type="button" data-m="-1" aria-label="Előző hónap"'+(calM<=calMin?' disabled':'')+'><i class="ar ar-l a1" style="transform:none"></i></button><span>'+y+'. '+HU_M[mo]+'</span><button type="button" data-m="1" aria-label="Következő hónap"><i class="ar ar-r a1" style="transform:none"></i></button></div><div class="cal-g">';
    ['H','K','Sze','Cs','P','Szo','V'].forEach(function(d){ h+='<span>'+d+'</span>'; });
    for(var i=0;i<first;i++) h+='<span></span>';
    for(var dd=1;dd<=days;dd++){
      var dt=new Date(y,mo,dd), past=dt<today||!nyitva(y,mo), fo=season(dt)==='Főszezon', on=sel&&dt.getTime()===sel.getTime();
      h+='<button type="button" data-d="'+dd+'"'+(past?' disabled':'')+(fo?' class="s-fo"':'')+' aria-pressed="'+(on?'true':'false')+'" aria-label="'+y+'. '+HU_M[mo]+' '+dd+'., '+HU_D[dt.getDay()]+(fo?', főszezon':'')+'">'+dd+'</button>';
    }
    h+='</div><div class="cal-f"><span><i></i>Főszezon (jún.–aug.)</span><span>Nyitva: máj. 1. – szept. 30.</span></div>';
    cal.innerHTML=h;
  }
  function openCal(){ renderCal(); cal.hidden=false; dtBtn.setAttribute('aria-expanded','true'); var b=$('.cal-g button[aria-pressed=true]',cal)||$('.cal-g button:not([disabled])',cal); b&&b.focus({preventScroll:true}); }
  function closeCal(){ if(cal.hidden) return; cal.hidden=true; dtBtn.setAttribute('aria-expanded','false'); }
  dtBtn.addEventListener('click',function(){ cal.hidden?openCal():closeCal(); });
  cal.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.hasAttribute('data-m')){ var ir=+b.getAttribute('data-m'), uj=nyitoHo(calM.getFullYear(),calM.getMonth()+ir,ir); calM=uj<calMin?calMin:uj; renderCal(); var fb=$('.cal-h button[data-m="'+ir+'"]',cal); if(fb.disabled) fb=$('.cal-h button[data-m="'+(-ir)+'"]',cal); fb.focus(); return; }
    var d=new Date(calM.getFullYear(),calM.getMonth(),+b.getAttribute('data-d'));
    sel=d; dtVal.textContent=d.getFullYear()+'. '+HU_M[d.getMonth()]+' '+d.getDate()+'., '+HU_D[d.getDay()];
    dtSeason.textContent=season(d); dtIn.value=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
    closeCal(); dtBtn.focus();
  });
  D.addEventListener('pointerdown',function(e){ if(!cal.hidden && !e.target.closest('.fl-date')) closeCal(); });
  /* ajánlatkérés: ellenőrzés a böngészőben; a bemutatóban nincs küldés (lásd lent) */
  var fm=$('#fm'), fmMsg=$('#fmMsg'), fmBusy=false;
  function sv(n){ return +$('[data-name="'+n+'"]',fm).getAttribute('data-v'); }
  function msg(t,cls){ fmMsg.textContent=t; fmMsg.className='fm-msg'+(cls?' '+cls:''); }
  fm.addEventListener('input',function(e){ var f=e.target.closest && e.target.closest('.fl,.fm-ok'); if(f) f.classList.remove('err'); });
  fm.addEventListener('submit',function(e){
    e.preventDefault();
    if(fmBusy) return;
    var nev=fm.nev, em=fm.email, tel=fm.tel, ok=fm.adatkezeles, hiba=[];
    [nev,em,tel].forEach(function(i){ i.parentNode.classList.remove('err'); });
    ok.parentNode.classList.remove('err');
    if(!nev.value.trim()){ nev.parentNode.classList.add('err'); hiba.push(nev); }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){ em.parentNode.classList.add('err'); hiba.push(em); }
    if(tel.value.replace(/\D/g,'').length<6){ tel.parentNode.classList.add('err'); hiba.push(tel); }
    if(hiba.length){ msg('Kérjük, adja meg a nevét, egy érvényes e-mail címet és a telefonszámát.','is-err'); hiba[0].focus(); return; }
    if(!sv('apt2')&&!sv('apt24')&&!sv('apt46')){ msg('Kérjük, válasszon legalább egy apartmant.','is-err'); return; }
    if(!ok.checked){ ok.parentNode.classList.add('err'); msg('Kérjük, jelölje be, hogy elolvasta az adatkezelési tájékoztatót.','is-err'); ok.focus(); return; }
    /* BEMUTATÓ (GitHub Pages): nincs szerver, ezért nem küldünk semmit, csak jelezzük.
       Az élő oldalon (verzio2) itt megy a kérés az ajanlat.php-nak, ami e-mailben továbbítja. */
    msg('Ez a bemutató változat, innen nem megy el semmi. Az élő oldalon az ajánlatkérés innen egyenesen az Adamkó Apartmanház e-mail címére érkezik.','is-ok');
  });

  /* ======================= MÉRÉS ======================= */
  var vh=innerHeight, vw=innerWidth, M={tones:[]};
  var hero=$('#hero'), drift=$('#heroDrift'), heroL=$('#heroL'), heroR=$('#heroR'), heroT=$('#heroT');
  var fds=$$('.fd-i[data-k]'), toned=$$('main [data-tone], footer[data-tone]');
  function measure(){
    vh=innerHeight; vw=innerWidth; M.heroH=hero.offsetHeight;
    fds.forEach(function(e){
      var fr=e.parentNode; e._k=parseFloat(e.getAttribute('data-k'))||0; e._t=docTop(fr); e._h=fr.offsetHeight;
      var b=Math.ceil(e._k*(vh+e._h)/2)+3; e.style.top=e.style.bottom=(-b)+'px'; e._y=null;
    });
    M.tones=toned.map(function(e){ return {t:docTop(e),b:docTop(e)+e.offsetHeight,v:e.getAttribute('data-tone')}; });
    heroFit();
  }
  W.__measure=function(){ measure(); dirty=true; };

  /* ---------- hero: a cím lépcsőzetesen a tető vonala mentén, az égen ----------
     SL/SR = az ég bal (tetőél) és jobb (fenyő) széle a 1536×1024-es fotó minden 16 px-es sávjában (-1 = nincs ég).
     A fotó a drift dobozba cover-rel kerül (top −3%, magasság 106%, object-position 50% 0). */
  var SL=[0,286,286,305,332,358,385,411,436,463,488,514,541,566,591,617,643,667,693,719,745,771,797,823,850,876,900,926,951,979,1006],
      SR=[1320,1289,1289,1291,1288,1289,1298,1298,1306,1293,1279,1279,1274,1274,1304,1270,1270,1283,1294,1288,1288,1296,1257,1257,1259,1242,1159,1079,1065,1056,1051];
  var lns=$$('.ln',heroT);
  var heroSajat=!!(T && T.heroCsere);
  if(heroSajat) hero.classList.add('is-sajat');
  /* telefon és tablet (≤900 px): ugyanaz a gondolat álló képernyőn – a két sor az égen, a tetővonaltól
     jobbra lépcsőzve, a lehető legnagyobb méretben; a képernyő szélén a lap margója a határ */
  function heroFitMob(Wd,Hh,st,band){
    st.setProperty('--tf','100px');
    var w=lns.map(function(l){ return l.firstChild.offsetWidth/100; }), pad=Math.min(80,Math.max(20,Wd*.042)), hdB=hd.offsetHeight;
    if(heroSajat){ /* cserélt főkép: bal felső sáv, egymás alatt */
      var Fs=Math.max(34,Math.min((Wd-2*pad)/Math.max.apply(null,w),Hh*.1)), gy=hdB+Math.max(24,Hh*.045);
      st.setProperty('--tf',Fs+'px'); st.setProperty('--x0',pad+'px'); st.setProperty('--x1',pad+'px');
      st.setProperty('--y0',gy+'px'); st.setProperty('--y1',(gy+Fs)+'px'); M.hero={F:Fs,x:[pad,pad],y:gy};
      return;
    }
    var gap=Math.max(14,Wd*.035), best={F:0}, Fmax=Math.min(Wd*.2,130);
    for(var y0=hdB+Math.max(18,Hh*.028); y0<=Hh*.4; y0+=4){
      for(var F=Fmax; F>=best.F && F>=34; F-=1){
        var ok=true, xs=[];
        for(var i=0;i<lns.length;i++){
          var ya=y0+i*F+.12*F, yb=y0+(i+1)*F;
          var x=Math.max(pad,band(ya,yb,true)+gap), r=Math.min(Wd-pad,band(ya,yb,false)-gap);
          if(x+w[i]*F>r){ ok=false; break; } xs.push(x);
        }
        if(!ok) continue;
        if(F>best.F) best={F:F,y:y0,x:xs};
        break;
      }
    }
    if(!best.F){ var Fb=Math.max(34,(Wd-2*pad)/Math.max.apply(null,w)); best={F:Fb,y:hdB+24,x:[pad,pad]}; }
    st.setProperty('--tf',best.F+'px');
    st.setProperty('--x0',best.x[0].toFixed(1)+'px'); st.setProperty('--y0',best.y.toFixed(1)+'px');
    st.setProperty('--x1',best.x[1].toFixed(1)+'px'); st.setProperty('--y1',(best.y+best.F).toFixed(1)+'px');
    M.hero=best;
  }
  function heroFit(){
    var Wd=hero.offsetWidth, Hh=hero.offsetHeight, st=hero.style;
    if(heroSajat && Wd>=900){ /* cserélt főkép: a cím a bal felső sávban, a leghosszabb sor a szélesség ~58%-áig */
      st.setProperty('--tf','100px');
      var ew=Math.max.apply(null,lns.map(function(l){ return l.firstChild.offsetWidth/100; }))||5;
      var gpad=parseFloat(getComputedStyle(hero).paddingLeft)||0; if(gpad<20) gpad=Math.min(80,Math.max(20,Wd*.042));
      var Fg=Math.max(56,Math.min(196,Wd*.58/ew,Hh*.2)), gy=hd.offsetHeight+Math.max(28,Hh*.07);
      st.setProperty('--tf',Fg+'px'); st.setProperty('--x0',gpad+'px'); st.setProperty('--x1',gpad+'px');
      st.setProperty('--y0',gy+'px'); st.setProperty('--y1',(gy+Fg)+'px'); M.hero={F:Fg,x:[gpad,gpad],y:gy};
      return;
    }
    var boxT=-.03*Hh, s=Math.max(Wd/1536,1.06*Hh/1024), ox=(Wd-1536*s)/2;
    function band(y0,y1,left){ /* a legszigorúbb határ a [y0,y1] képernyő-sávban */
      var v=left?-1e9:1e9;
      for(var k=0;k<40;k++){ var a=boxT+k*16*s, b=a+16*s; if(b<y0||a>y1) continue; if(k>=SL.length||SL[k]<0) return left?1e9:-1e9; var x=ox+(left?SL[k]:SR[k])*s; v=left?Math.max(v,x):Math.min(v,x); }
      return v;
    }
    if(Wd<900){ heroFitMob(Wd,Hh,st,band); return; }
    st.setProperty('--tf','100px');
    var w=lns.map(function(l){ return l.firstChild.offsetWidth/100; });
    var gap=Math.max(26,Wd*.02), gapR=Math.max(30,Wd*.024), hdB=hd.offsetHeight;
    var best={F:0}, Fmax=Math.min(200,Wd*.112);
    for(var y0=hdB+Math.max(14,Hh*.018); y0<=Hh*.42; y0+=4){
      for(var F=Fmax; F>=best.F && F>=52; F-=2){
        var lh=1*F, ok=true, xs=[];
        for(var i=0;i<lns.length;i++){
          var ya=y0+i*lh+.12*F, yb=y0+(i+1)*lh;
          var x=band(ya,yb,true)+gap, r=band(ya,yb,false)-gapR;
          if(x+w[i]*F>r){ ok=false; break; } xs.push(x);
        }
        if(!ok) continue;
        if(F>best.F) best={F:F,y:y0,x:xs};
        break;
      }
    }
    if(!best.F){ best={F:Math.max(60,Wd*.06),y:hdB+60,x:[Wd*.46,Wd*.54]}; }
    var F=best.F, lh=1*F;
    st.setProperty('--tf',F+'px');
    st.setProperty('--x0',best.x[0].toFixed(1)+'px'); st.setProperty('--y0',best.y.toFixed(1)+'px');
    st.setProperty('--x1',best.x[1].toFixed(1)+'px'); st.setProperty('--y1',(best.y+lh).toFixed(1)+'px');
    M.hero={F:F,x:best.x,y:best.y};
  }

  var rT;
  W.addEventListener('resize',function(){ if(Math.abs(innerWidth-vw)<2 && Math.abs(innerHeight-vh)<220 && vw<700) return; clearTimeout(rT); rT=setTimeout(function(){ measure(); dirty=true; },120); });
  W.addEventListener('load',function(){ measure(); dirty=true; });
  if('ResizeObserver' in W){ var lastBH=0; new ResizeObserver(function(){ var bh=D.body.offsetHeight; if(Math.abs(bh-lastBH)>4){ lastBH=bh; measure(); dirty=true; } }).observe(D.body); }

  /* ======================= SIMÍTOTT GÖRGETÉS ======================= */
  var SMY=scrollY, last=performance.now(), dirty=true, lastSMY=-1, tone='photo', frost=false;
  function frame(now){
    var t=scrollY, dt=Math.min(64,now-last); last=now;
    if(reduce || Math.abs(t-SMY)>vh*1.5) SMY=t;
    else { SMY+=(t-SMY)*(1-Math.pow(1-.16,dt/16.67)); if(Math.abs(t-SMY)<.05) SMY=t; }
    if(SMY!==lastSMY || dirty){ lastSMY=SMY; dirty=false; update(); }
    requestAnimationFrame(frame);
  }
  function toneAt(y){ for(var i=0;i<M.tones.length;i++){ var o=M.tones[i]; if(y>=o.t && y<o.b) return o.v; } return 'light'; }
  function update(){
    var y=SMY;
    if(!reduce){
      var hp=clamp(y/(M.heroH||vh),0,1);
      drift.style.transform='translate3d(0,'+(hp*M.heroH*.05).toFixed(1)+'px,0)';
      var op=(1-ss(hp*1.6)).toFixed(3);
      heroL.style.transform='translate3d(0,'+(-hp*90).toFixed(1)+'px,0)'; heroL.style.opacity=op;
      heroR.style.transform='translate3d(0,'+(-hp*130).toFixed(1)+'px,0)'; heroR.style.opacity=op;
    }
    /* fejléc: a fotón átlátszó, görgetésre tejüveg, utána a szakasz saját színe – mindig ami az alsó éle alatt van */
    var hb=hd.offsetHeight, tv=toneAt(scrollY+hb);
    var ftn=M.tones[M.tones.length-1]; if(ftn && ftn.v==='pine' && scrollY+hb>=ftn.t-100) tv='pine';
    if(tv!==tone){ tone=tv; hd.setAttribute('data-tone',tv); }
    var fr=tv==='photo' && scrollY>8; if(fr!==frost){ frost=fr; hd.classList.toggle('is-frost',fr); }
    if(reduce) return;
    for(var f=0;f<fds.length;f++){
      var e=fds[f]; if(!e._h) continue;
      var c=(e._t+e._h/2)-(y+vh/2);
      if(Math.abs(c)>vh*1.6) continue;
      var fy=Math.round(-c*e._k*10)/10;
      if(fy!==e._y){ e._y=fy; e.style.transform='translate3d(0,'+fy+'px,0)'; }
    }
  }
  setInterval(function(){ if(Math.abs(scrollY-SMY)>.5) dirty=true; },180);

  /* ======================= ÉRINTŐKÉPERNYŐ ======================= */
  /* (hover:none): a beragadó :hover ki van kapcsolva (html.tch), a mozdulat koppintásra egyszer lejátszódik */
  var tchMq=W.matchMedia('(hover:none)');
  function tchSet(){ H.classList.toggle('tch',tchMq.matches); }
  tchSet(); if(tchMq.addEventListener) tchMq.addEventListener('change',tchSet);
  function tap(e,ms){ if(!e) return; clearTimeout(e._tap); e.classList.add('is-tap'); e._tap=setTimeout(function(){ e.classList.remove('is-tap'); },ms||900); }
  D.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse' || !e.target.closest) return;
    tap(e.target.closest('.pill, .circ, .gi, .badge, .rf, .pk, .dw-x'));
  },{passive:true});
  if('IntersectionObserver' in W){
    var capIo=new IntersectionObserver(function(es){ es.forEach(function(e){
      if(!e.isIntersecting || !H.classList.contains('tch') || e.target._capDone) return;
      e.target._capDone=1; var t=e.target; setTimeout(function(){ tap(t,1500); },500+Math.random()*500);
    }); },{threshold:.6});
    $$('.gi').forEach(function(g){ if($('.gi-c',g)) capIo.observe(g); });
  }

  /* ======================= FELBUKKANÁSOK ======================= */
  $$('main section, footer').forEach(function(sec){ $$('.rv',sec).forEach(function(e,i){ e.style.setProperty('--rd',(Math.min(i%6,5)*.07).toFixed(2)+'s'); }); });
  $$('.st .st-l').forEach(function(l){ l.style.setProperty('--sx',l.getAttribute('data-sx')||1); });
  function countUp(e){ if(e._done) return; e._done=1; var to=+e.getAttribute('data-count'), t0=performance.now();
    (function step(now){ var p=clamp((now-t0)/1500,0,1); e.textContent=Math.round(to*(1-Math.pow(1-p,4))); if(p<1) requestAnimationFrame(step); })(t0); }
  var obs=$$('.rv, .st');
  if('IntersectionObserver' in W && !reduce){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); var c=e.target.querySelector&&e.target.querySelector('[data-count]'); if(c) countUp(c); }
      else if(e.boundingClientRect.top>0) e.target.classList.remove('in');
    }); },{rootMargin:'0px 0px -7% 0px',threshold:0});
    obs.forEach(function(e){ io.observe(e); });
    var aio=new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle('amb-on',e.isIntersecting); }); });
    $$('[data-amb], .badge').forEach(function(e){ aio.observe(e); });
  } else { obs.forEach(function(e){ e.classList.add('in'); }); $$('[data-count]').forEach(function(c){ c.textContent=c.getAttribute('data-count'); }); }

  /* ======================= BETÖLTŐ: esteledik ======================= */
  var ld=$('#ld');
  function start(){ measure(); requestAnimationFrame(frame); }
  if(reduce || !ld){
    if(ld) ld.parentNode.removeChild(ld);
    H.classList.remove('is-loading'); H.classList.add('is-go','settled','is-in');
    if(D.fonts) D.fonts.ready.then(function(){ measure(); dirty=true; });
    start();
  } else (function(){
    lock(true);
    var content=$('#ldC'), lightsBox=$('#ldLights'), num=$('.ld-n',content), dusk=$('.ld-dusk',content), labs=$$('.ld-l',content), halves=$('#ldHalves');
    /* a part fényei: szabálytalan közökkel, mint egy esti tópart */
    var P=[2,6,9,15,19,21,27,33,36,41,44,50,53,58,61,64,70,73,79,82,88,91,95,98], L=[];
    P.forEach(function(p){ var li=el('i','ld-li'); li.style.left=p+'%'; lightsBox.appendChild(li); L.push(li); });
    requestAnimationFrame(function(){ ld.classList.add('on'); });
    var total=1, done=0, gate=function(){ done++; };
    if(D.fonts && D.fonts.ready) D.fonts.ready.then(gate); else gate();
    /* csak a főképet várjuk meg (a betűk mellett): a többi kép lejjebb van, lustán töltődik, és nem veheti el a sávszélt a hőstől */
    var heroImg=$('img[data-kep="hero"]');
    if(heroImg){ total++; (heroImg.decode?heroImg.decode():Promise.resolve()).then(gate,gate); }
    start();
    var t0=performance.now(), lastT=t0, shown=0, lastV=-1, held=0, lastLab=0, lit=0;
    function tick(now){
      var e=now-t0, dt=Math.min(64,now-lastT); lastT=now;
      var ready=e>6000?1:done/total, floor=Math.min(.92,e/3000), ceil=clamp((e-500)/1400,0,1);
      var tgt=Math.min(ceil,Math.max(floor,ready));
      shown+=(tgt-shown)*(1-Math.pow(1-.12,dt/16.67)); if(tgt>=1 && shown>.996) shown=1;
      var v=Math.round(shown*100);
      if(v!==lastV){
        lastV=v; num.textContent=(v<10?'00':v<100?'0':'')+v;
        dusk.style.opacity=(shown*.42).toFixed(3);
        var n=Math.round(shown*L.length); while(lit<n){ L[ORDER[lit]].classList.add('on'); lit++; }
        var li=shown<.42?0:shown<1?1:2; if(li!==lastLab){ labs[lastLab].classList.remove('is-on'); labs[li].classList.add('is-on'); lastLab=li; }
      }
      if(shown<1) return requestAnimationFrame(tick);
      if(!held){ held=now; return requestAnimationFrame(tick); }
      if(now-held<520) return requestAnimationFrame(tick);
      exit();
    }
    /* a fények a közepéről indulva, felváltva két irányba gyúlnak */
    var ORDER=P.map(function(p,i){ return i; }).sort(function(a,b){ return Math.abs(P[a]-50)-Math.abs(P[b]-50); });
    requestAnimationFrame(tick);
    function exit(){
      measure();
      var h=innerHeight, hz=Math.round(h*.58);
      halves.textContent='';
      var top=el('div','ld-half'), bot=el('div','ld-half');
      top.style.top='0px'; top.style.height=hz+'px';
      bot.style.top=hz+'px'; bot.style.height=(h-hz)+'px';
      var c1=content.cloneNode(true), c2=content.cloneNode(true);
      [c1,c2].forEach(function(c){ c.removeAttribute('id'); $$('[id]',c).forEach(function(x){ x.removeAttribute('id'); }); });
      c2.style.top=(-hz)+'px';
      top.appendChild(c1); bot.appendChild(c2); halves.appendChild(top); halves.appendChild(bot);
      ld.classList.add('exit'); H.classList.add('is-go'); setTimeout(function(){ H.classList.add('is-in'); },3400);
      var ez='cubic-bezier(.76,0,.2,1)';
      top.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d(0,-102%,0)'}],{duration:1300,easing:ez,fill:'forwards'});
      bot.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d(0,102%,0)'}],{duration:1300,delay:60,easing:ez,fill:'forwards'});
      setTimeout(function(){ if(ld.parentNode) ld.parentNode.removeChild(ld); lock(false); H.classList.remove('is-loading'); H.classList.add('settled'); dirty=true; },1420);
    }
  })();
})();
