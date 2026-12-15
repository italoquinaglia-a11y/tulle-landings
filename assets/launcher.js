/* Tulle Luce: botao "Need help choosing?" (canto direito) que abre o chat da Manu numa janela.
   Carregado pelo tema com 1 linha. Nada daqui mexe no resto do site.
   Desligar: ENABLED=false (continua visivel so com ?tlchat=1).
   15/12/2026: botao unico. MERGE=true esconde o botao da Manu enquanto o botao do presente (10% + gift) estiver ativo;
   a Manu vira uma opcao dentro do chat do presente. Voltar ao jeito anterior (dois botoes): MERGE=false.
   15/12 19h50 fluxo v2 do chat do presente (revisado com o GPT): canto inferior direito no computador, logo no cabecalho, 3 bolhas a menos, caixa abre sozinha, Manu no rodape.
   Medicao (GA4 + Meta + dataLayer): tl_gift_show, tl_gift_open, tl_gift_answer, tl_gift_done, tl_gift_close, tl_gift_ask_manu. */
(function(){
var ENABLED=true;
var MERGE=true;
var HOST='https://chat.tulleluce.com';
try{
 if(window.top!==window)return;
 if(window.Shopify&&Shopify.designMode)return;
 var qs=new URLSearchParams(location.search);
 if(qs.get('tlchat')==='1'){try{sessionStorage.setItem('tl_help_preview','1')}catch(e){}}
 if(qs.get('tlchat')==='0'){try{sessionStorage.removeItem('tl_help_preview')}catch(e){}}
 var preview=false;try{preview=sessionStorage.getItem('tl_help_preview')==='1'}catch(e){}
 if(!ENABLED&&!preview)return;
 var p=location.pathname;
 if(/^\/(cart|checkouts?|account|password|challenge)(\/|$)/.test(p)||/\/(orders|checkouts)\//.test(p))return;
 if(window.__tlHelp)return;window.__tlHelp=1;
}catch(e){return}

var PARTY=/^\/collections\/party-dresses(\/|$)/.test(location.pathname);
var MODE=PARTY?'party':'general';

var css='.tlh,.tlh *{box-sizing:border-box}'
+'.tlh{font-family:"Red Hat Text","DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif}'
+'.tlh__fab{position:fixed;right:16px;bottom:16px;z-index:2147481000;display:flex;align-items:center;gap:10px;height:52px;padding:0 18px 0 6px;border:0;border-radius:999px;background:#203449;color:#fff;font:600 15px/1 "Red Hat Text","DM Sans",system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25);transition:transform .15s,opacity .3s;opacity:0;transform:translateY(8px)}'
+'.tlh__fab.on{opacity:1;transform:none}.tlh__fab:hover{transform:translateY(-1px)}.tlh__fab:focus-visible{outline:3px solid #C9A45C;outline-offset:2px}'
+'.tlh__av{position:relative;flex:0 0 40px;width:40px;height:40px;border-radius:50%;overflow:hidden;border:2px solid #C9A45C;background:#fff}.tlh__av img{width:100%;height:100%;object-fit:cover;display:block}'
+'.tlh__dot{position:absolute;right:-1px;bottom:-1px;width:11px;height:11px;border-radius:50%;background:#2fb344;border:2px solid #203449}'
+'.tlh__av{overflow:visible}.tlh__av img{border-radius:50%}'
+'.tlh__tip{position:fixed;right:16px;bottom:78px;z-index:2147481000;max-width:250px;background:#fff;color:#203449;border:1px solid #E8DCC5;border-radius:14px 14px 4px 14px;padding:11px 32px 11px 14px;font-size:14px;line-height:1.35;box-shadow:0 6px 20px rgba(0,0,0,.18);cursor:pointer;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}'
+'.tlh__tip.on{opacity:1;transform:none}.tlh__tip b{font-weight:600}'
+'.tlh__tipx{position:absolute;top:2px;right:2px;width:28px;height:28px;border:0;background:none;color:#7a7a7a;font-size:18px;line-height:1;cursor:pointer}'
+'.tlh__box{position:fixed;right:16px;bottom:16px;z-index:2147481500;width:384px;height:min(640px,calc(100vh - 32px));background:#FAF8F4;border-radius:18px;overflow:hidden;box-shadow:0 12px 48px rgba(0,0,0,.32);display:none}'
+'.tlh__box.on{display:block}.tlh__box iframe{width:100%;height:100%;border:0;display:block;background:#FAF8F4}'
+'.tlh__x{position:absolute;top:6px;right:8px;z-index:2;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:#203449;font-size:26px;line-height:1;cursor:pointer}.tlh__x:focus-visible{outline:3px solid #C9A45C}'
+'@media (max-width:640px){.tlh__fab{height:48px;font-size:14px;right:12px;bottom:12px;padding-right:14px}.tlh__tip{right:12px;bottom:70px}'
+'.tlh__box{right:0;bottom:0;left:0;top:0;width:100%;height:100%;border-radius:0}}'
+'.tlh--merged .tlh__fab,.tlh--merged .tlh__tip{display:none!important}'
+'.tlh__ask{border:.8px solid #203449;background:#fff;color:#203449;border-radius:999px;padding:8px 16px;font:600 14px "Red Hat Text",sans-serif;cursor:pointer}'
+'.tlh__glogo{display:block;margin-right:auto;height:26px;width:auto;max-width:190px;filter:brightness(0) invert(1)}'
+'body .tl-gift .tl-gift__head .tl-gift__av,body .tl-gift .tl-gift__head .tl-gift__who{display:none!important}'
+'body .tl-gift .tl-gift__thread>.tl-gift__msg--bot:nth-child(2),body .tl-gift .tl-gift__thread>.tl-gift__msg--bot:nth-child(5),body .tl-gift .tl-gift__thread>.tl-gift__msg--bot:nth-child(8){display:none!important}'
+'body .tl-gift .tl-gift__tap{display:none!important}'
+'.tl-gift__box{position:relative!important}'
+'.tlh__mpanel{position:absolute;left:0;right:0;bottom:0;background:#FAF8F4;display:none;flex-direction:column;z-index:5}'
+'.tlh__mpanel.on{display:flex}'
+'.tlh__mpanel iframe{flex:1 1 auto;width:100%;border:0;background:#FAF8F4;min-height:0}'
+'.tlh__mback{flex:0 0 auto;border:0;border-bottom:1px solid #EFE3D3;background:#FBF4EC;padding:9px 14px;text-align:left;color:#203449;font:600 13px/1.2 "Red Hat Text","DM Sans",system-ui,sans-serif;cursor:pointer}'
+'body .tl-gift .tl-gift__fab{left:auto!important;right:16px!important}'
+'.tlh__askbar{flex:0 0 auto;text-align:center;padding:9px 12px 11px;font:400 13px/1.2 "Red Hat Text","DM Sans",system-ui,sans-serif;color:#6b6b6b;background:#FBF4EC;border-top:1px solid #EFE3D3}'
+'.tlh__askbar button{border:0;background:none;padding:0;margin-left:4px;color:#203449;font:600 13px/1.2 "Red Hat Text","DM Sans",system-ui,sans-serif;text-decoration:underline;cursor:pointer}'
+'@media (min-width:641px){body .tl-gift .tl-gift__modal{align-items:flex-end!important;justify-content:flex-end!important;padding:16px!important;background:none!important;pointer-events:none!important}'
+'body .tl-gift .tl-gift__backdrop{display:none!important}'
+'body .tl-gift .tl-gift__box{pointer-events:auto!important;width:384px!important;height:min(560px,calc(100vh - 32px))!important}}'
+'@media (prefers-reduced-motion:reduce){.tlh__fab,.tlh__tip{transition:none}}';

function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function ev(n,d){try{if(window.fbq)window.fbq('trackCustom',n,d||{})}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push({event:n,help_chat:d||{}})}catch(e){}}
function src(){var q=new URLSearchParams(),k=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'],has=false;
 k.forEach(function(x){var v=new URLSearchParams(location.search).get(x);if(v){q.set(x,v);has=true}});
 if(!has){q.set('utm_source','site');q.set('utm_medium','widget');q.set('utm_campaign','help_chat');q.set('utm_content','help_'+MODE)}
 q.set('from',location.pathname.slice(0,80));return HOST+'/chat/'+MODE+'/?'+q.toString()}

var LOGO_FALLBACK='https://www.tulleluce.com/cdn/shop/files/04-SEM-FUNDO_1_c30521e8-e215-446e-93d8-09add032d117.png?v=1756908152&width=300';
function logoSrc(){try{var l=document.querySelector('header img');if(l&&(l.currentSrc||l.src))return l.currentSrc||l.src}catch(e){}return LOGO_FALLBACK}
function gev(n,d){d=d||{};d.merged=MERGE;d.path=location.pathname.slice(0,60);
 try{if(window.gtag)window.gtag('event',n,d)}catch(e){}
 try{if(window.fbq)window.fbq('trackCustom',n,d)}catch(e){}
 try{(window.dataLayer=window.dataLayer||[]).push({event:n,tl_gift:d})}catch(e){}}

function build(){
 var st=el('style',null,css);document.head.appendChild(st);
 var root=el('div','tlh');
 var fab=el('button','tlh__fab','<span class="tlh__av"><img src="'+HOST+'/assets/manu.jpg" alt="" width="40" height="40"><i class="tlh__dot"></i></span><span>Need help choosing?</span>');
 fab.type='button';fab.setAttribute('aria-haspopup','dialog');fab.setAttribute('aria-label','Need help choosing? Chat with Manu\'s assistant');
 var tip=el('div','tlh__tip','<b>Can\'t find it?</b> Ask Manu\'s assistant, we\'ll help you find the right one.<button type="button" class="tlh__tipx" aria-label="Close">&times;</button>');
 tip.setAttribute('role','status');
 var box=el('div','tlh__box');box.setAttribute('role','dialog');box.setAttribute('aria-label','Chat with Manu\'s assistant');
 var x=el('button','tlh__x','&times;');x.type='button';x.setAttribute('aria-label','Close chat');
 box.appendChild(x);root.appendChild(fab);root.appendChild(tip);root.appendChild(box);document.body.appendChild(root);
 var frame=null,tipShown=false,tipDone=false;
 try{tipDone=sessionStorage.getItem('tl_help_tip')==='1'}catch(e){}
 function hideTip(){tip.classList.remove('on');tipDone=true;try{sessionStorage.setItem('tl_help_tip','1')}catch(e){}setTimeout(function(){tip.style.display='none'},400)}
 function open(){if(!frame){frame=document.createElement('iframe');frame.src=src();frame.title='Chat with Manu\'s assistant';frame.setAttribute('allow','');box.appendChild(frame)}
  box.classList.add('on');fab.style.display='none';hideTip();ev('HelpChatOpen',{mode:MODE,path:location.pathname});x.focus()}
 function close(){box.classList.remove('on');fab.style.display='';ev('HelpChatClose',{mode:MODE});fab.focus()}
 fab.addEventListener('click',open);tip.addEventListener('click',function(e){if(e.target.classList.contains('tlh__tipx')){hideTip();return}open()});
 x.addEventListener('click',close);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on'))close()});
 setTimeout(function(){fab.classList.add('on');ev('HelpChatShow',{mode:MODE})},1200);
 if(tipDone){tip.style.display='none'}
 else{var t=setTimeout(showTip,PARTY?10000:14000);function showTip(){if(tipShown||tipDone||box.classList.contains('on'))return;tipShown=true;tip.classList.add('on');setTimeout(function(){if(tip.classList.contains('on'))hideTip()},12000)}}

 /* ---- botao unico + medicao do presente ---- */
 var gShown=false,gOpened=false,gSteps=0,gDone=false;
 function gel(){return document.querySelector('.tl-gift')}
 function giftActive(){var g=gel();if(!g)return false;var m=g.querySelector('.tl-gift__modal'),f=g.querySelector('.tl-gift__fab');
  return !!((m&&!m.hidden)||(f&&getComputedStyle(f).display!=='none'))}

 function mpanel(bx,url,back){var g=gel(),pn=bx.querySelector('.tlh__mpanel'+(back?'.tlh__free':'.tlh__gq'));
  if(!pn){pn=el('div','tlh__mpanel'+(back?' tlh__free':' tlh__gq'));
   if(back){var bb=el('button','tlh__mback','\u2190 Back to my gift');bb.type='button';bb.addEventListener('click',function(ev2){ev2.stopPropagation();pn.classList.remove('on')});pn.appendChild(bb)}
   var fr=document.createElement('iframe');fr.src=url;fr.title='Chat with Manu\'s assistant';fr.setAttribute('allow','');pn.appendChild(fr);bx.appendChild(pn)}
  var hh=g&&g.querySelector('.tl-gift__head');pn.style.top=(hh?hh.offsetHeight:56)+'px';pn.classList.add('on');return pn}
 var gAns=[];
 function gUrl(){var u=src().replace(/\/chat\/[a-z]+\//,'/chat/general/'),w=(gAns[1]||'').toLowerCase(),o=/christmas/.test(w)?'gxmas':/winter|coat|knit/.test(w)?'gcozy':'gparty';
  return u+(u.indexOf('?')>-1?'&':'?')+'gift=1&occ='+o+'&who='+encodeURIComponent((gAns[0]||'').slice(0,20))}
 window.addEventListener('message',function(e){var d=e.data;if(!d||d.tl!=='gift_claim')return;
  var g=gel();if(!g)return;var q=g.querySelector('.tlh__gq');if(q)q.classList.remove('on');gev('tl_gift_claim');
  var pr=g.querySelector('.tl-gift__present:not(.is-open)');if(pr)try{pr.click()}catch(x){}});
 function sync(){var a=giftActive();
  if(MERGE)root.classList.toggle('tlh--merged',a);
  var g=gel();if(!g)return;
  var f=g.querySelector('.tl-gift__fab');
  if(a&&!gShown&&f&&getComputedStyle(f).display!=='none'){gShown=true;gev('tl_gift_show')}
  var m=g.querySelector('.tl-gift__modal');
  if(m&&!m.hidden&&!gOpened){gOpened=true;gev('tl_gift_open')}
  if(m&&m.hidden&&gOpened){gOpened=false;if(!gDone)gev('tl_gift_close',{steps:gSteps})}
  /* fluxo v2 do chat do presente: logo, rodape da Manu, 1a mensagem curta, caixa abre sozinha */
  if(m&&!m.hidden){
   var hd=g.querySelector('.tl-gift__head');
   if(hd&&!hd.querySelector('.tlh__glogo')){var im=document.createElement('img');im.className='tlh__glogo';im.alt='TulleLuce';im.src=logoSrc();hd.insertBefore(im,hd.firstChild)}
   var bx=g.querySelector('.tl-gift__box');
   if(MERGE&&bx&&!bx.querySelector('.tlh__askbar')){var bar=el('div','tlh__askbar','Questions?');
    var ab=el('button',null,'Chat with Manu');ab.type='button';
    ab.addEventListener('click',function(e){e.stopPropagation();gev('tl_gift_ask_manu',{steps:gSteps});mpanel(bx,src(),true)});
    bar.appendChild(ab);bx.appendChild(bar)}
   var m1=g.querySelector('.tl-gift__thread>.tl-gift__msg--bot');
   if(m1&&!m1.getAttribute('data-tlh')&&/^\s*Hi! You.ve unlocked 10% OFF/.test(m1.textContent||'')){m1.setAttribute('data-tlh','1');m1.textContent='You\u2019ve unlocked 10% OFF + a surprise gift! \uD83C\uDF81'}
   var pr=g.querySelector('.tl-gift__present:not(.is-open)');
   if(pr&&!pr.getAttribute('data-tlh')){pr.setAttribute('data-tlh','1');setTimeout(function(){try{pr.click();gev('tl_gift_auto_open')}catch(e){}},1100)}
  }
 }
 document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('.tl-gift__chip');
  if(!t)return;gSteps++;gev('tl_gift_answer',{step:gSteps,answer:(t.textContent||'').trim().slice(0,30)});
  gAns.push((t.textContent||'').trim());
  if(gSteps===2&&!gDone){gDone=true;gev('tl_gift_done');setTimeout(function(){var g=gel(),bx=g&&g.querySelector('.tl-gift__box');if(bx){gev('tl_gift_quiz_start');mpanel(bx,gUrl(),false)}},350)}},true);
 try{new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','style','class']})}catch(e){}
 setInterval(sync,1000);setTimeout(sync,300);
 window.tlHelpOpen=open;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
