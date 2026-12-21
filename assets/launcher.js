/* 16/12 noite (relatorio Clarity Tulle, itens B e C). Bloco separado: roda so em tulleluce.com.
   B: o botao do presente (e o da Manu) fica invisivel so enquanto estiver EM CIMA de cor, tamanho,
      quantidade, Add to cart, botao de pagar ou do carrinho lateral aberto. Saiu de cima, volta.
   C: ao tocar em Add to cart o botao mostra "Adding..." na hora e ignora toques repetidos ate o
      carrinho abrir (ou 4 s). Antes cada toque extra somava mais 1 unidade.
   Desligar: BUYFIX=false. */
(function(){
var BUYFIX=true;
var ADDFIX=false; /* 21/12: loja fica igual a novembro; o "Adding..." segue desligado. true religa. */
try{
 if(!BUYFIX)return;
 if(!/(^|\.)tulleluce\.com$/.test(location.hostname))return;
 if(window.top!==window||(window.Shopify&&Shopify.designMode))return;
 if(window.__tlBuyFix)return;window.__tlBuyFix=1;
}catch(e){return}
var LANG=((document.documentElement.lang||'en').slice(0,2)).toLowerCase();
var ADDING={en:'Adding…',es:'Añadiendo…',it:'Aggiunta…',de:'Wird hinzugefügt…',fr:'Ajout…',ar:'جارٍ الإضافة…'}[LANG]||'Adding…';
function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
function drawerOpen(){try{var t=document.querySelector('.Vtl-CartDrawerHeader__Title');if(!t)return false;var r=t.getBoundingClientRect();return r.width>0&&r.right>0&&r.left<innerWidth-4&&r.bottom>0&&r.top<innerHeight}catch(e){return false}}
ready(function(){
 var st=document.createElement('style');
 st.textContent='.tl-fab-off{opacity:0!important;pointer-events:none!important;transition:opacity .15s!important}'
 +'button.tl-adding{cursor:progress!important;opacity:.85}'
 +'body .tl-gift .tl-gift__fab{left:auto!important;right:16px!important;background:#203449!important;color:#fff!important}'
 +'@media (max-width:640px){body .tl-gift .tl-gift__fab{right:12px!important;bottom:12px!important}}'
 +'body .tl-gift .tl-gift__head{background:#203449!important}'; /* 16/12: no /cart o launcher nao roda; presente sempre a direita e azul da marca */
 document.head.appendChild(st);
 /* ---- B ---- */
 /* 21/12: olha o que está de fato embaixo do botão. Só some se for algo de compra clicável (opção, seletor, quantidade, comprar), nunca por linha vazia (rótulo "Quantity" e link das estrelas ocupam a largura toda e não contam). */
 var BUY='.product__info-container fieldset label,.product__info-container fieldset button,.product__info-container select,.product__info-container quantity-input button,.product__info-container quantity-input input,product-form [name=add],.shopify-payment-button';
 var FABS='.tl-gift__fab,.tlh__fab,.tlh__tip';
 function cobre(r){for(var a=0;a<=4;a++)for(var b=0;b<=3;b++){var x=r.left-4+(r.width+8)*a/4,y=r.top-4+(r.height+8)*b/3;
  if(x<0||y<0||x>=innerWidth||y>=innerHeight)continue;var es=document.elementsFromPoint(x,y);
  for(var k=0;k<es.length;k++){var e=es[k];if(e.closest('.tlh,.tl-gift'))continue;if(e.closest(BUY))return true}}return false}
 var raf=0;
 function check(){raf=0;try{
  var fabs=document.querySelectorAll(FABS);if(!fabs.length)return;
  var dOpen=drawerOpen();
  for(var j=0;j<fabs.length;j++){var f=fabs[j];
   f.classList.remove('tl-fab-off');
   var fr=f.getBoundingClientRect();
   var off=false;
   if(fr.width>0&&fr.height>0){off=dOpen||cobre(fr)}
   if(off)f.classList.add('tl-fab-off');
  }
 }catch(e){}}
 function q(){if(!raf)raf=requestAnimationFrame(check)}
 addEventListener('scroll',q,{passive:true});addEventListener('resize',q);
 setInterval(q,500);q();
 /* ---- C ---- */
 if(!ADDFIX)return;
 var busy=null;
 function release(){if(!busy)return;var b=busy;busy=null;try{b.btn.classList.remove('tl-adding');b.btn.removeAttribute('aria-busy');if(b.span&&b.span.textContent===ADDING)b.span.textContent=b.txt;clearInterval(b.iv);clearTimeout(b.to)}catch(e){}}
 window.addEventListener('click',function(e){try{
  var btn=e.target&&e.target.closest&&e.target.closest('product-form [name=add]');
  if(!btn)return;
  if(busy&&busy.btn===btn){e.preventDefault();e.stopImmediatePropagation();return}
  if(btn.disabled||btn.getAttribute('aria-disabled')==='true')return;
  if(busy)release();
  var span=btn.querySelector('span');
  var wasOpen=drawerOpen();
  var b=busy={btn:btn,span:span,txt:span?span.textContent:'',t0:Date.now()};
  btn.classList.add('tl-adding');btn.setAttribute('aria-busy','true');
  if(span)span.textContent=ADDING;
  var form=btn.closest('product-form');
  b.iv=setInterval(function(){try{
   if(busy!==b){clearInterval(b.iv);return}
   if(!wasOpen&&drawerOpen()){release();q();return}
   var er=form&&form.querySelector('.product-form__error-message-wrapper');
   if(er&&!er.hidden&&er.textContent.trim()&&Date.now()-b.t0>300){release();return}
  }catch(x){release()}},100);
  b.to=setTimeout(function(){if(busy===b)release()},wasOpen?1500:4000);
 }catch(x){}},true);
});
})();

/* Tulle Luce: botao "Need help choosing?" (canto direito) que abre o chat da Manu numa janela.
   Carregado pelo tema com 1 linha. Nada daqui mexe no resto do site.
   Desligar: ENABLED=false (continua visivel so com ?tlchat=1). */
(function(){
var ENABLED=true;
var FAB=true; /* 21/12 (Ítalo + Evelyn): botão redondo de contato no site (ajuda primeiro, venda só se a pessoa quiser), separado do presente. FAB=false tira. */
// /* 16/12: pop-up do presente (botao e janela) no canto DIREITO. sem botao da Manu no site; a Manu aparece dentro do pop-up do presente (logo + oferta no fim). FAB=true volta o botao. */
var HOST='https://chat.tulleluce.com';
var KIDS=/(^|\.)clickidstore\.com$/.test(location.hostname); /* 16/12: mesma logica na Click Kids, com o chat da Kids */
try{
 if(window.top!==window)return;
 if(window.Shopify&&Shopify.designMode)return;
 var qs=new URLSearchParams(location.search);
 if(qs.get('tlchat')==='1'){try{sessionStorage.setItem('tl_help_preview','1')}catch(e){}}
 if(qs.get('tlchat')==='0'){try{sessionStorage.removeItem('tl_help_preview')}catch(e){}}
 var preview=false;try{preview=sessionStorage.getItem('tl_help_preview')==='1'}catch(e){}
 if(!ENABLED&&!preview)return;
 var p=location.pathname;
 if(/^(\/[a-z]{2}(-[a-z]{2})?)?\/(cart|checkouts?|account|password|challenge)(\/|$)/i.test(p)||/\/(orders|checkouts)\//.test(p))return;
 if(window.__tlHelp)return;window.__tlHelp=1;
}catch(e){return}

/* ---- WhatsApp e SMS por região (Ítalo, 21/12). Sem número = só o chat da Manu. Formato: só dígitos com DDI, ex.: '13055550100'.
   Europa: o botão vira WhatsApp. EUA e Canadá: o botão abre 3 opções (chat, SMS, WhatsApp). Prévia sem número real: ?tlcanais=eu ou ?tlcanais=na */
var CANAIS={eu:{zap:''},na:{zap:'',sms:''}};
var EU='AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM VA XK GG JE IM GI FO AX'.split(' ');
var PC=qs.get('tlcanais');if(PC==='eu'||PC==='na')CANAIS={eu:{zap:'15555550100'},na:{zap:'15555550100',sms:'15555550100'}};
var REG=PC==='eu'||PC==='na'?PC:(function(){var c='';try{c=Shopify.country||''}catch(e){}return EU.indexOf(c)>-1?'eu':(c==='US'||c==='CA'?'na':'')})();
var CN=KIDS?{}:(CANAIS[REG]||{});
var TC={en:['Chat on WhatsApp','Chat here now','Text us (SMS)','WhatsApp','Hi Manu! I need help with'],es:['Escríbenos por WhatsApp','Chatear aquí','Enviar SMS','WhatsApp','¡Hola Manu! Necesito ayuda con'],it:['Scrivici su WhatsApp','Chatta qui','Invia un SMS','WhatsApp','Ciao Manu! Mi serve aiuto con'],de:['Per WhatsApp schreiben','Hier chatten','SMS senden','WhatsApp','Hallo Manu! Ich brauche Hilfe bei'],fr:['Écris-nous sur WhatsApp','Discuter ici','Envoyer un SMS','WhatsApp','Bonjour Manu ! J’ai besoin d’aide pour'],ar:['راسلينا على واتساب','الدردشة هنا','إرسال رسالة نصية','WhatsApp','مرحبًا مانو! أحتاج مساعدة بخصوص']};
function txt(){var h=document.querySelector('.product__title h1,.product__title,h1'),n=/\/products\//.test(location.pathname)&&h?h.textContent.trim().split('\n')[0].slice(0,80):'TulleLuce';return TC[LG][4]+': '+n}
function urlZap(){return'https://wa.me/'+CN.zap+'?text='+encodeURIComponent(txt())}
function urlSms(){return'sms:+'+CN.sms+(/iPhone|iPad|Mac/i.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(txt())}
var IZ='<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.900-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.7 2.300.7 3.100.6.500-.1 1.500-.6 1.700-1.200s.2-1.100.1-1.200-.3-.2-.5-.3Z"/></svg>';
var LG=((document.documentElement.lang||'en').slice(0,2)).toLowerCase();
var TX={en:['Contact us','Need help?','Sizes, delivery or your order: chat with us.'],es:['Contáctanos','¿Necesitas ayuda?','Tallas, envío o tu pedido: escríbenos.'],it:['Contattaci','Serve aiuto?','Taglie, spedizione o il tuo ordine: scrivici.'],de:['Kontakt','Brauchst du Hilfe?','Größe, Versand oder deine Bestellung: schreib uns.'],fr:['Contacte-nous','Besoin d’aide ?','Taille, livraison ou commande : écris-nous.'],ar:['تواصلي معنا','هل تحتاجين مساعدة؟','المقاسات أو التوصيل أو طلبك: راسلينا.']};
var IC='<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.500a8.400 8.400 0 0 1-8.500 8.3 8.7 8.700 0 0 1-3.800-.9L3.500 20.500l1.500-4.800a8.100 8.100 0 0 1-1-4.200A8.400 8.400 0 0 1 12.500 3.200 8.400 8.400 0 0 1 21 11.500Z"/><path d="M8.700 11.600h.01M12.500 11.600h.01M16.300 11.600h.01" stroke-width="2.400"/></svg>';
if(!TX[LG])LG='en';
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
+'.tlh__box{position:fixed;right:16px;bottom:16px;z-index:2147483600;width:384px;height:min(640px,calc(100vh - 32px));background:#FAF8F4;border-radius:18px;overflow:hidden;box-shadow:0 12px 48px rgba(0,0,0,.32);display:none}'
+'.tlh__box.on{display:block}.tlh__box iframe{width:100%;height:100%;border:0;display:block;background:#FAF8F4}'
+'.tlh__x{position:absolute;top:6px;right:8px;z-index:2;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:#203449;font-size:26px;line-height:1;cursor:pointer}.tlh__x:focus-visible{outline:3px solid #C9A45C}'
+'.tlh__lbl2{display:none}'
+'@media (max-width:640px){.tlh__fab{height:48px;font-size:14px;right:12px;bottom:12px;padding-right:14px}.tlh__tip{right:12px;bottom:70px}'
+'.tlh__box{right:0;bottom:0;left:0;top:0;width:100%;height:100%;height:100dvh;border-radius:0}'
+'.tlh__lbl2{display:inline}.tlh__lbl1{display:none}}'
+'html.tlh-open .tl-gift__fab,html.tlh-open .tl-gift__modal,html.tlh-open .tl-es{display:none!important}'
+'@media (max-width:640px){html.tlh-open,html.tlh-open body{overflow:hidden!important}}'
+'.tlh__menu{position:fixed;right:16px;bottom:78px;z-index:2147481000;display:none;flex-direction:column;gap:8px;width:230px;padding:10px;background:#fff;border:1px solid #E8DCC5;border-radius:16px;box-shadow:0 8px 28px rgba(0,0,0,.22)}.tlh__menu.on{display:flex}.tlh__menu button,.tlh__menu a{display:flex;align-items:center;justify-content:center;height:46px;border:0;border-radius:12px;background:#203449;color:#fff;font:600 15px/1 "Red Hat Text","DM Sans",system-ui,sans-serif;text-decoration:none;cursor:pointer}.tlh__menu a.z,.tlh__fab.z{background:#128C4B}.tlh__menu a.s{background:#fff;color:#203449;border:1.5px solid #203449}.tlh__fab.z{padding-left:14px}'
/* 21/12: formato redondo + balão com nome, "online" e pontinha (referência do Ítalo). A Click Kids segue no formato antigo. */
+'.tlh__fab.r{width:60px;height:60px;padding:0;justify-content:center;border-radius:50%}.tlh__fab.r svg{display:block}.tlh__fab.r.z svg{width:34px;height:34px}'
+'.tlh__tip.r{bottom:92px;width:290px;max-width:calc(100vw - 32px);border:0;border-radius:16px;padding:14px 40px 15px 16px;font-size:15px;line-height:1.4;color:#2b2f36;box-shadow:0 8px 30px rgba(0,0,0,.18)}'
+'.tlh__tip.r::after{content:"";position:absolute;right:21px;bottom:-8px;border:9px solid transparent;border-bottom:0;border-top-color:#fff}'
+'.tlh__tip.r .h{display:flex;align-items:center;gap:7px;margin-bottom:4px;font-size:15px}.tlh__tip.r .h b{font-weight:700;color:#203449}.tlh__tip.r .h i{width:9px;height:9px;border-radius:50%;background:#2fb344}.tlh__tip.r .h em{font-style:normal;font-size:12px;letter-spacing:.03em;color:#5f6670}'
+'.tlh__tip.r .q{display:block;font-weight:600}.tlh__tip.r .tlh__tipx{top:6px;right:6px;width:32px;height:32px;font-size:22px;color:#5f6670}'
+'.tlh__menu{bottom:88px}'
+'@media (max-width:640px){.tlh__fab.r{width:56px;height:56px}.tlh__tip.r{bottom:82px;width:270px;font-size:14.5px}.tlh__tip.r::after{right:19px}.tlh__menu{right:12px;bottom:80px}}'
+'@media (prefers-reduced-motion:reduce){.tlh__fab,.tlh__tip{transition:none}}';

/* 16/12: passos do pop-up contados na Central (uma vez por sessao, sem dado pessoal). Tulle apenas. */
var FUNIL='https://central-gestao-teste.italoquinaglia.workers.dev/api/publico/funil-site/tulle-luce';
var FSID=(function(){try{var s=sessionStorage.getItem('tl_fsid');if(!s){s=crypto.randomUUID();sessionStorage.setItem('tl_fsid',s)}return s}catch(e){try{return crypto.randomUUID()}catch(e2){return null}}})();
var FEITO={};
function fz(e,v,rep){if(KIDS||!FSID)return;if(!rep&&FEITO[e])return;FEITO[e]=1;try{var o={id:FSID,e:e};if(v)o.v=String(v).replace(/[^\p{L}0-9 .,\/+()-]/gu,'').trim().slice(0,40);fetch(FUNIL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o),keepalive:true,mode:'cors'}).catch(function(){})}catch(x){}}
function pbar(show){try{var w=document.getElementById('PBarNextFrameWrapper');if(!w)return;if(show){w.style.display='';if(w.showPopover&&!w.matches(':popover-open'))w.showPopover()}else{if(w.hidePopover&&w.matches(':popover-open'))w.hidePopover();w.style.display='none'}}catch(e){}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function ev(n,d){try{if(window.fbq)window.fbq('trackCustom',n,d||{})}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push({event:n,help_chat:d||{}})}catch(e){}}
function src(){var q=new URLSearchParams(),k=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'],has=false;
 k.forEach(function(x){var v=new URLSearchParams(location.search).get(x);if(v){q.set(x,v);has=true}});
 if(!has){q.set('utm_source','site');q.set('utm_medium','widget');q.set('utm_campaign','help_chat');q.set('utm_content','help_'+MODE)}
 q.set('from',location.pathname.slice(0,80));return HOST+'/chat/'+(KIDS?'kids':MODE)+'/?'+q.toString()}

/* Chat vendedor com IA (chat.tulleluce.com/vendedor/) dentro da loja */
/* Idioma do chat: o da loja, se a pessoa está em es/it/de/ar; com a loja em inglês, o do aparelho dela. Depois segue o que ela escrever. */
function lgChat(){var ok=['en','es','it','de','fr','pt','nl','ar'],d=((document.documentElement.lang||'en').slice(0,2)).toLowerCase(),n=((navigator.language||'en').slice(0,2)).toLowerCase();
 return d!=='en'&&ok.indexOf(d)>-1?d:(ok.indexOf(n)>-1?n:'en')}
function srcVend(){var q=new URLSearchParams({embed:'1',lang:lgChat(),origem:location.origin,utm_source:'site',utm_medium:'widget',utm_campaign:'chat_manu_site'});
 var m=location.pathname.match(/\/products\/([a-z0-9][a-z0-9-]*)/);if(m)q.set('p',m[1]);
 try{if(Shopify.country)q.set('cc',Shopify.country);if(Shopify.currency&&Shopify.currency.active)q.set('cur',Shopify.currency.active)}catch(e){}
 if(preview&&qs.get('teste')==='1')q.set('teste','1');
 return HOST+'/vendedor/?'+q.toString()}
var RAIZ=(window.Shopify&&Shopify.routes&&Shopify.routes.root)||'/';
function pj(u,b){return fetch(RAIZ+u,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(b)}).then(function(r){if(!r.ok)throw r.status;return r.json()})}
var MEXEU=false;
function ouvir(frame){addEventListener('message',function(e){if(e.origin!==HOST||!frame()||e.source!==frame().contentWindow||!e.data)return;var d=e.data;
 function resp(ok){try{e.source.postMessage({tlm:'resposta',rid:d.rid,ok:ok},HOST)}catch(x){}}
 if(d.tlm==='add'&&/^\d{5,20}$/.test(d.id)){pj('cart/add.js',{items:[{id:Number(d.id),quantity:1}]}).then(function(){MEXEU=true;resp(true);
   return pj('cart/update.js',{attributes:{chat_vendedor:String(d.sid||'').slice(0,8),chat_origem:'site'}})}).catch(function(){resp(false)})}
 if(d.tlm==='checkout'){resp(true);location.href=RAIZ+'checkout'}})}

function build(){
 var giftOn=(function(){var g=document.querySelector('.tl-gift');return !!(g&&!g.hidden)})();
 if((giftOn||(!FAB&&!KIDS))&&!preview)css+='.tlh__fab,.tlh__tip{display:none!important}';
 var st=el('style',null,css);document.head.appendChild(st);
 var root=el('div','tlh');
 var fab=KIDS?el('button','tlh__fab','<span class="tlh__av"><img src="https://clickidstore.com/cdn/shop/files/Click-kids-sem-fundo-02_2.png" alt="" width="40" height="40" style="object-fit:contain;padding:3px"><i class="tlh__dot"></i></span><span class="tlh__lbl1">Need help choosing?</span><span class="tlh__lbl2">Help?</span>'):el('button','tlh__fab r',IC);
 fab.type='button';fab.setAttribute('aria-haspopup','dialog');fab.setAttribute('aria-label',KIDS?'Need help choosing? Chat with us':TX[LG][0]);
 var tip=el('div',KIDS?'tlh__tip':'tlh__tip r',(KIDS?'<b>Can\'t find it?</b> Ask our assistant, we\'ll help you find the right one.':'<span class="h"><b>TulleLuce</b><i></i><em>ONLINE</em></span><span class="q">'+TX[LG][1]+'</span>'+TX[LG][2])+'<button type="button" class="tlh__tipx" aria-label="Close">&times;</button>');
 tip.setAttribute('role','status');
 var box=el('div','tlh__box');box.setAttribute('role','dialog');box.setAttribute('aria-label',KIDS?'Chat with us':TX[LG][0]);
 var x=el('button','tlh__x','&times;');x.type='button';x.setAttribute('aria-label','Close chat');
 if(!KIDS){x.style.color='#fff';x.style.top='10px'}
 box.appendChild(x);root.appendChild(fab);root.appendChild(tip);root.appendChild(box);document.body.appendChild(root);
 var frame=null,tipShown=false,tipDone=false;
 if(!KIDS)ouvir(function(){return frame});
 try{tipDone=sessionStorage.getItem('tl_help_tip')==='1'}catch(e){}
 function hideTip(){tip.classList.remove('on');tipDone=true;try{sessionStorage.setItem('tl_help_tip','1')}catch(e){}setTimeout(function(){tip.style.display='none'},400)}
 function open(){if(!frame){frame=document.createElement('iframe');frame.src=KIDS?src():srcVend();frame.title=KIDS?'Chat with us':TX[LG][0];frame.setAttribute('allow','');box.appendChild(frame)}
  box.classList.add('on');document.documentElement.classList.add('tlh-open');pbar(0);fab.style.display='none';hideTip();ev('HelpChatOpen',{mode:MODE,path:location.pathname});x.focus()}
 function close(){box.classList.remove('on');document.documentElement.classList.remove('tlh-open');pbar(1);fab.style.display='';ev('HelpChatClose',{mode:MODE});if(MEXEU){location.reload();return} /* sacola do site atualizada */ fab.focus()}
 var menu=null;
 if(REG==='eu'&&CN.zap){fab.classList.add('z');fab.innerHTML=IZ;fab.setAttribute('aria-label',TC[LG][0])}
 if(REG==='na'&&(CN.zap||CN.sms)){menu=el('div','tlh__menu');var m1=el('button',null,TC[LG][1]);m1.type='button';m1.addEventListener('click',function(){menu.classList.remove('on');open()});menu.appendChild(m1);
  if(CN.sms){var m2=el('a','s',TC[LG][2]);m2.href=urlSms();m2.addEventListener('click',function(){ev('HelpSMS',{path:location.pathname})});menu.appendChild(m2)}
  if(CN.zap){var m3=el('a','z',TC[LG][3]);m3.href=urlZap();m3.target='_blank';m3.rel='noopener';m3.addEventListener('click',function(){ev('HelpWhatsApp',{path:location.pathname})});menu.appendChild(m3)}
  root.appendChild(menu)}
 function clicar(){if(REG==='eu'&&CN.zap){ev('HelpWhatsApp',{path:location.pathname});window.open(urlZap(),'_blank','noopener');hideTip();return}if(menu){hideTip();menu.classList.toggle('on');return}open()}
 fab.addEventListener('click',clicar);tip.addEventListener('click',function(e){if(e.target.classList.contains('tlh__tipx')){hideTip();return}clicar()});
 x.addEventListener('click',close);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on'))close()});
 setTimeout(function(){fab.classList.add('on');ev('HelpChatShow',{mode:MODE})},1200);
 if(tipDone){tip.style.display='none'}
 else{var t=setTimeout(showTip,KIDS?(PARTY?10000:14000):6000);function showTip(){if(tipShown||tipDone||box.classList.contains('on'))return;tipShown=true;tip.classList.add('on');setTimeout(function(){if(tip.classList.contains('on'))hideTip()},12000)}}
 /* ---- pop-up do presente: logo da marca + oferta da Manu no fim ---- */
 var LOGO_FALLBACK='https://www.tulleluce.com/cdn/shop/files/04-SEM-FUNDO_1_c30521e8-e215-446e-93d8-09add032d117.png?v=1756908152&width=300';
 function logoSrc(){try{var l=document.querySelector('header img');if(l&&(l.currentSrc||l.src))return l.currentSrc||l.src}catch(e){}return LOGO_FALLBACK}
 var gcss='.tl-gift .tl-gift__head .tl-gift__av,.tl-gift .tl-gift__head .tl-gift__who{display:none!important}'
 +'.tlh__glogo{display:block;margin-right:auto;height:26px;width:auto;max-width:190px;filter:brightness(0) invert(1)}'
 +'.tlh__offer p{margin:0 0 10px}.tlh__offer button{display:inline-flex;align-items:center;gap:8px;border:1px solid #203449;background:#fff;color:#203449;border-radius:999px;padding:8px 14px 8px 6px;font:600 14px/1 "Red Hat Text","DM Sans",system-ui,sans-serif;cursor:pointer}'
 +'body .tl-gift .tl-gift__fab{left:auto!important;right:16px!important}'
 +'@media (max-width:640px){body .tl-gift .tl-gift__fab{right:12px!important;bottom:12px!important}}'
 +'@media (min-width:641px){body .tl-gift .tl-gift__modal{align-items:flex-end!important;justify-content:flex-end!important;padding:16px!important}'
 +'body .tl-gift .tl-gift__box{max-height:calc(100vh - 32px)!important}}'
 +'.tl-gift__box{position:relative!important}'
 +'@media (max-width:640px){.tl-gift__box.tlh-m{height:100dvh!important;max-height:100dvh!important;border-radius:0!important}}'
 +'.tlh__inl{flex:0 0 auto;width:100%;margin:6px 0 0;border-radius:14px;overflow:hidden;background:#FAF8F4;border:1px solid #EFE3D3}.tlh__inl iframe{display:block;width:100%;height:100%;border:0;background:#FAF8F4}'
 +'.tlh__gbar{flex:0 0 auto;position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:8px;justify-content:space-between;margin:-2px 0 8px;padding:8px 10px;background:#FFF7EE;border:1px solid #EFD9BF;border-radius:12px;font:500 12.5px/1.3 "Red Hat Text","DM Sans",system-ui,sans-serif;color:#203449;box-shadow:0 2px 8px rgba(0,0,0,.06)}'
 +'.tlh__gbar b{font-weight:700}.tlh__gbar button{flex:0 0 auto;border:0;border-radius:999px;background:#111;color:#fff;padding:7px 12px;font:600 12px/1 "Red Hat Text","DM Sans",system-ui,sans-serif;cursor:pointer}'
 +(KIDS?'':'body .tl-gift .tl-gift__head{background:#203449!important}body .tl-gift .tl-gift__fab{background:#203449!important;color:#fff!important}body .tl-gift .tl-gift__chip:hover{border-color:#203449!important}')
 +'.tlh__offer img{width:28px;height:28px;border-radius:50%;object-fit:cover;border:1.5px solid #C9A45C}';
 document.head.appendChild(el('style',null,gcss));
 /* 16/12: UM chat so. A Manu continua dentro da mesma janela do presente (mesmo topo, sem outra janela). */
 function inGift(g){var bx=g.querySelector('.tl-gift__box'),th=g.querySelector('.tl-gift__thread');if(!bx||!th)return;
  bx.classList.add('tlh-m');
  var off=th.querySelector('.tlh__offer');if(off){var ob=off.querySelector('button');if(ob){ob.disabled=true;ob.style.opacity='.55'}}
  /* faixa fixa no topo da conversa: o presente continua visivel */
  if(!th.querySelector('.tlh__gbar')){var card=th.querySelector('.tl-gift__msg--card .tl-gift__list');
   var txt=card?[].map.call(card.querySelectorAll('li'),function(li){return (li.textContent||'').replace(/^\s*✓\s*/,'').replace(/\s*\(.*?\)\s*/,' ').replace(/\s*(your order|with your order)\s*$/i,'').trim()}).join(' + '):'Your gifts';
   var gb=el('div','tlh__gbar','<span>🎁 <b>Your gifts are saved:</b> '+txt.replace(/[<>&]/g,'')+'</span>');
   var ub=el('button',null,'Use my gifts');ub.type='button';ub.addEventListener('click',function(e){e.stopPropagation();var c=th.querySelector('.tl-gift__msg--card .tl-gift__cta');if(c)c.click()});
   gb.appendChild(ub);th.insertBefore(gb,th.firstChild)}
  /* a conversa da Manu continua AQUI EMBAIXO, na mesma conversa */
  var inl=th.querySelector('.tlh__inl');
  if(!inl){inl=el('div','tlh__inl');var fr=document.createElement('iframe');fr.src=src()+'&embed=1'+(FSID?'&fsid='+FSID:'');fr.title='Chat';fr.setAttribute('allow','');inl.appendChild(fr);th.appendChild(inl)}
  setTimeout(function(){var gb2=th.querySelector('.tlh__gbar');inl.style.height=Math.max(380,th.clientHeight-(gb2?gb2.offsetHeight:0)-12)+'px';try{th.scrollTo({top:inl.offsetTop-(gb2?gb2.offsetHeight:0)-6,behavior:'smooth'})}catch(e){th.scrollTop=inl.offsetTop}},120)}
 var gResp=0;
 document.addEventListener('click',function(e){var t=e.target&&e.target.closest;if(!t)return;
  var c=e.target.closest('.tl-gift__chip');if(c){gResp++;fz(gResp===1?'pop_resp1':'pop_resp2',(c.textContent||'').trim())}
  if(e.target.closest('.tl-gift__present'))fz('pop_caixa');
  if(e.target.closest('.tl-gift__cta')||e.target.closest('.tlh__gbar button'))fz('pop_usar');
  if(e.target.closest('.tl-gift__x'))fz('pop_fechou')},true);
 function gsync(){var g=document.querySelector('.tl-gift');if(!g)return;var gf=g.querySelector('.tl-gift__fab');if(!g.hidden&&gf&&getComputedStyle(gf).display!=='none')fz('pop_botao');var m=g.querySelector('.tl-gift__modal');if(!m||m.hidden)return;fz('pop_aberto');
  var hd=g.querySelector('.tl-gift__head');
  if(hd&&!hd.querySelector('.tlh__glogo')){var im=document.createElement('img');im.className='tlh__glogo';im.alt='TulleLuce';im.src=logoSrc();hd.insertBefore(im,hd.firstChild)}
  var th=g.querySelector('.tl-gift__thread'),card=th&&th.querySelector('.tl-gift__msg--card');
  var ex=th&&th.querySelector('.tlh__offer');
  if(ex&&!th.querySelector('.tlh__inl')&&ex!==th.lastElementChild){th.appendChild(ex);setTimeout(function(){try{th.scrollTop=th.scrollHeight}catch(e){}},50)}
  if(card&&!ex){
   var o=el('div','tl-gift__msg tl-gift__msg--bot tlh__offer','<p>Want help finding the perfect look? I can help you choose.</p>');
   var b=el('button',null,KIDS?'<img src="https://clickidstore.com/cdn/shop/files/Click-kids-sem-fundo-02_2.png" alt="" style="object-fit:contain;background:#fff">Chat with us':'<img src="'+HOST+'/assets/manu.jpg" alt="">Chat with Manu');b.type='button';
   b.addEventListener('click',function(e){e.stopPropagation();ev('HelpChatFromGift',{mode:MODE});fz('pop_manu');inGift(g)});
   o.appendChild(b);th.appendChild(o);setTimeout(function(){try{th.scrollTop=th.scrollHeight}catch(e){}},50);ev('HelpChatOfferShow',{mode:MODE});fz('pop_oferta')}
 }
 try{new MutationObserver(gsync).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']})}catch(e){}
 setTimeout(gsync,300);
 window.tlHelpOpen=open;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
