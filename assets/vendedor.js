/* Chat vendedor aberto da Tulle Luce (20/12/2026). A IA roda na Central; preço, foto e tamanho vêm ao vivo da loja. */
(function(){
var SHOP='https://tulleluce.com',API='https://central-gestao-teste.italoquinaglia.workers.dev/api/publico/vendedor/tulle-luce/';
var FUNIL='https://central-gestao-teste.italoquinaglia.workers.dev/api/publico/funil-site/tulle-luce',PIXEL='3264035277258029';
var qs=new URLSearchParams(location.search),PAD=/^[a-z0-9][a-z0-9-]{0,119}$/.test(qs.get('p')||'')?qs.get('p'):'',$=function(s){return document.querySelector(s)};
var chat=$('#chat'),qr=$('#qr'),form=$('#f'),inp=$('#in'),bagEl=$('#bag');
var EUROPE='AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM VA XK'.split(' ');
var CURMAP={US:'USD',CA:'CAD',GB:'GBP',AU:'AUD',CH:'CHF',SE:'SEK',PL:'PLN',DK:'DKK',AE:'AED'};
var LANGS=['en','es','it','de','fr'],LANG=(function(){var l=(qs.get('lang')||navigator.language||'en').slice(0,2).toLowerCase();return LANGS.indexOf(l)>-1?l:'en'})();
var CC='',COUNTRY='US',CUR='USD',busy=false,BAG=[],CUPOM=false,PRODS={},TESTE=qs.get('teste')==='1';
function uuid(){if(crypto.randomUUID)return crypto.randomUUID();return'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,function(c){return(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)})}
var SID=(function(){try{var s=sessionStorage.getItem('tl_vend');if(s)return s;s=uuid();sessionStorage.setItem('tl_vend',s);return s}catch(e){return uuid()}})();
var T={
 en:{hia:"Hi! I'm Manu from Tulle Luce 😊 You came from our ad for this dress. How old is your little one? I'll pick the right size.",outros:"Show me other dresses",hi2:"Hi! I'm Manu from Tulle Luce 😊 Here are our most-loved party dresses. How old is your little one? I'll pick her size.",dl:"Free shipping · arrives in up to 14 business days (Express 7–10)",ages:["Under 1 year", "1–2 years", "2–3 years", "4+ years", "Christmas outfit", "Winter coat"],hi:"Hi! I'm Manu from Tulle Luce 😊 Tell me who you're shopping for and the occasion, and I'll find the perfect piece.",ph:'Type a message',c:['Birthday dress','Christmas outfit','Winter coat','Sizes & delivery'],add:'Add to bag',added:'Added ✓',more:'See photos',bag:'Bag',chk:'Checkout →',err:'Sorry, I lost the connection for a second. Could you send that again?',trust:'100,000+ families in 60+ countries · Free standard shipping · Free gift bag',shop:'Shop ↗',online:'online',typing:'typing…'},
 es:{hia:"¡Hola! Soy Manu de Tulle Luce 😊 Viniste por nuestro anuncio de este vestido. ¿Cuántos años tiene tu peque? Te ayudo con la talla.",outros:"Ver otros vestidos",hi2:"¡Hola! Soy Manu de Tulle Luce 😊 Estos son nuestros vestidos de fiesta favoritos. ¿Cuántos años tiene tu peque? Te ayudo con la talla.",dl:"Envío gratis · llega en hasta 14 días hábiles (Express 7–10)",ages:["Menos de 1 año", "1–2 años", "2–3 años", "4+ años", "Look de Navidad", "Abrigo"],hi:'¡Hola! Soy Manu de Tulle Luce 😊 Cuéntame para quién es y la ocasión, y te encuentro la prenda perfecta.',ph:'Escribe un mensaje',c:['Vestido de cumpleaños','Look de Navidad','Abrigo de invierno','Tallas y envío'],add:'Añadir a la bolsa',added:'Añadido ✓',more:'Ver fotos',bag:'Bolsa',chk:'Pagar →',err:'Perdón, perdí la conexión un segundo. ¿Me lo envías de nuevo?',trust:'Más de 100.000 familias en 60+ países · Envío estándar gratis · Bolsa de regalo gratis',shop:'Tienda ↗',online:'en línea',typing:'escribiendo…'},
 it:{hia:"Ciao! Sono Manu di Tulle Luce 😊 Sei arrivata dal nostro annuncio di questo vestito. Quanti anni ha la tua bimba? Ti aiuto con la taglia.",outros:"Vedi altri vestiti",hi2:"Ciao! Sono Manu di Tulle Luce 😊 Ecco i nostri vestiti da festa più amati. Quanti anni ha la tua bimba? Ti aiuto con la taglia.",dl:"Spedizione gratuita · arriva entro 14 giorni lavorativi (Express 7–10)",ages:["Meno di 1 anno", "1–2 anni", "2–3 anni", "4+ anni", "Look di Natale", "Cappotto"],hi:'Ciao! Sono Manu di Tulle Luce 😊 Dimmi per chi è e per quale occasione, e ti trovo il capo perfetto.',ph:'Scrivi un messaggio',c:['Vestito compleanno','Look di Natale','Cappotto invernale','Taglie e spedizione'],add:'Aggiungi alla borsa',added:'Aggiunto ✓',more:'Vedi foto',bag:'Borsa',chk:'Cassa →',err:'Scusa, ho perso la connessione un attimo. Puoi rimandarlo?',trust:'Oltre 100.000 famiglie in 60+ paesi · Spedizione standard gratuita · Sacchetto regalo gratis',shop:'Negozio ↗',online:'online',typing:'sta scrivendo…'},
 de:{hia:"Hallo! Ich bin Manu von Tulle Luce 😊 Du kommst von unserer Anzeige für dieses Kleid. Wie alt ist dein Kind? Ich helfe bei der Größe.",outros:"Andere Kleider zeigen",hi2:"Hallo! Ich bin Manu von Tulle Luce 😊 Hier sind unsere beliebtesten Partykleider. Wie alt ist dein Kind? Ich helfe bei der Größe.",dl:"Kostenloser Versand · bis zu 14 Werktage (Express 7–10)",ages:["Unter 1 Jahr", "1–2 Jahre", "2–3 Jahre", "4+ Jahre", "Weihnachtsoutfit", "Wintermantel"],hi:'Hallo! Ich bin Manu von Tulle Luce 😊 Sag mir, für wen es ist und zu welchem Anlass, und ich finde das perfekte Teil.',ph:'Nachricht schreiben',c:['Geburtstagskleid','Weihnachtsoutfit','Wintermantel','Größen & Versand'],add:'In die Tasche',added:'Hinzugefügt ✓',more:'Fotos ansehen',bag:'Tasche',chk:'Zur Kasse →',err:'Entschuldige, kurz keine Verbindung. Schickst du es noch einmal?',trust:'Über 100.000 Familien in 60+ Ländern · Kostenloser Standardversand · Gratis Geschenkbeutel',shop:'Shop ↗',online:'online',typing:'schreibt…'},
 fr:{hia:"Bonjour ! Je suis Manu de Tulle Luce 😊 Tu viens de notre pub pour cette robe. Quel âge a ton enfant ? Je t’aide pour la taille.",outros:"Voir d’autres robes",hi2:"Bonjour ! Je suis Manu de Tulle Luce 😊 Voici nos robes de fête préférées. Quel âge a ton enfant ? Je t’aide pour la taille.",dl:"Livraison gratuite · jusqu’à 14 jours ouvrés (Express 7–10)",ages:["Moins d’1 an", "1–2 ans", "2–3 ans", "4+ ans", "Tenue de Noël", "Manteau d’hiver"],hi:'Bonjour ! Je suis Manu de Tulle Luce 😊 Dis-moi pour qui c’est et pour quelle occasion, et je te trouve la tenue parfaite.',ph:'Écris un message',c:['Robe d’anniversaire','Tenue de Noël','Manteau d’hiver','Tailles et livraison'],add:'Ajouter au sac',added:'Ajouté ✓',more:'Voir les photos',bag:'Sac',chk:'Paiement →',err:'Désolée, j’ai perdu la connexion une seconde. Tu peux renvoyer ?',trust:'Plus de 100 000 familles dans 60+ pays · Livraison standard gratuite · Sac cadeau offert',shop:'Boutique ↗',online:'en ligne',typing:'écrit…'}
};
function t(k){return(T[LANG]||T.en)[k]}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function hora(){var d=new Date();return d.toLocaleTimeString(LANG,{hour:'2-digit',minute:'2-digit'})}
function scroll(){requestAnimationFrame(function(){chat.scrollTop=chat.scrollHeight});setTimeout(function(){chat.scrollTop=chat.scrollHeight},350)}
function money(v){try{return new Intl.NumberFormat(LANG+'-'+(CC||'US'),{style:'currency',currency:CUR}).format(Number(v))}catch(e){return'$'+Number(v).toFixed(2)}}
function utm(){var p=new URLSearchParams();['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid'].forEach(function(k){if(qs.get(k))p.set(k,qs.get(k))});
 if(!p.get('utm_source'))p.set('utm_source','chat_vendedor');if(!p.get('utm_medium'))p.set('utm_medium','chat');if(!p.get('utm_campaign'))p.set('utm_campaign','chat_vendedor');return p}
function utmObj(){var o={};utm().forEach(function(v,k){if(k.indexOf('utm_')===0)o[k]=v});return o}
function post(acao,o,keep){return fetch(API+acao,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o),keepalive:!!keep,mode:'cors'})}
function ev(e,h,v,n){try{post('evento',{id:SID,e:e,h:h||'',v:v,n:n},true).catch(function(){})}catch(x){}}
function fz(e,v){try{var o={id:SID,e:e};if(v)o.v=String(v).slice(0,40);fetch(FUNIL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o),keepalive:true,mode:'cors'}).catch(function(){})}catch(x){}}
function px(n,d){try{if(window.fbq)window.fbq('track',n,d||{})}catch(e){}}
function pixel(){if(!CC||EUROPE.indexOf(CC)>-1)return;/* fora da Europa (sem banner de cookies aqui); a compra é medida pela loja */
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 window.fbq('init',PIXEL);window.fbq('track','PageView')}

function msg(txt,who){var d=document.createElement('div');d.className='m '+who;d.textContent=txt;var s=document.createElement('small');s.textContent=hora();d.appendChild(s);chat.appendChild(d);scroll();return d}
function typing(on){var e=$('#typ');$('#st').textContent=on?t('typing'):t('online');if(on&&!e){e=document.createElement('div');e.id='typ';e.className='typing';e.innerHTML='<i></i><i></i><i></i>';chat.appendChild(e);scroll()}if(!on&&e)e.remove()}
function chips(list){qr.innerHTML='';(list||[]).forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=function(){if(/checkout|pagar|cassa|kasse|paiement/i.test(c)&&BAG.length){bagEl.click();location.href=checkoutUrl();return}enviar(c)};qr.appendChild(b)})}

function produto(h){if(PRODS[h])return PRODS[h];
 PRODS[h]=fetch(SHOP+'/products/'+encodeURIComponent(h)+'.json?country='+COUNTRY).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return j.product}).catch(function(){return null});return PRODS[h]}
function card(p,h,tam){var vs=(p.variants||[]).filter(function(v){return v.available!==false});if(!vs.length)vs=p.variants||[];
 var img=(p.image&&p.image.src)||((p.images||[])[0]||{}).src||'';img=img.replace(/(\.\w+)(\?|$)/,'_600x$1$2');
 var el=document.createElement('article');el.className='card';
 var v0=vs[0],cmp=v0&&v0.compare_at_price&&Number(v0.compare_at_price)>Number(v0.price)?'<s>'+money(v0.compare_at_price)+'</s>':'';
 var link=SHOP+'/products/'+h+'?'+utm().toString();
 el.innerHTML='<a class="ph" href="'+link+'" target="_blank" rel="noopener"><img loading="lazy" src="'+esc(img)+'" alt="'+esc(p.title)+'"></a><div class="in"><h3>'+esc(p.title)+'</h3><div class="pr">'+money(v0.price)+cmp+'</div>'+
  (vs.length>1?'<select aria-label="Size">'+vs.map(function(v){return'<option value="'+v.id+'" data-p="'+v.price+'">'+esc(v.title.replace(/ \/ /g,' · '))+'</option>'}).join('')+'</select>':'')+
  '<div class="dl">'+esc(t('dl'))+'</div><button type="button">'+esc(t('add'))+'</button><a class="more" href="'+link+'" target="_blank" rel="noopener">'+esc(t('more'))+'</a></div>';
 var sel=el.querySelector('select'),pr=el.querySelector('.pr'),bt=el.querySelector('button');
 if(sel&&tam){var alvo=String(tam).toLowerCase().replace(/[^a-z0-9]/g,'');for(var i=0;i<sel.options.length;i++){var o=sel.options[i].text.toLowerCase().replace(/[^a-z0-9]/g,'');if(alvo&&o.indexOf(alvo)>-1){sel.selectedIndex=i;pr.textContent=money(sel.options[i].dataset.p);break}}}
 if(sel)sel.onchange=function(){var o=sel.options[sel.selectedIndex];pr.textContent=money(o.dataset.p)};
 bt.onclick=function(){var id=sel?sel.value:v0.id,price=sel?sel.options[sel.selectedIndex].dataset.p:v0.price;BAG.push({id:id,h:h,p:Number(price)});bt.textContent=t('added');bt.className='ok';setTimeout(function(){bt.textContent=t('add');bt.className=''},1600);
  bagUp();ev('sacola',h,Number(price),BAG.length);if(BAG.length===1)msg(({en:'Added to your bag 🎀 Tap the gold button below to check out, or ask me anything.',es:'¡Añadido a tu bolsa! 🎀 Toca el botón dorado de abajo para pagar.',it:'Aggiunto alla borsa 🎀 Tocca il pulsante dorato qui sotto per la cassa.',de:'In der Tasche 🎀 Tippe unten auf den goldenen Button zur Kasse.',fr:'Ajouté au sac 🎀 Touche le bouton doré en bas pour payer.'})[LANG]||'Added to your bag 🎀','y');fz('chat_sacola');px('AddToCart',{content_ids:[String(id)],content_type:'product',value:Number(price),currency:CUR})};
 el.querySelector('.ph').onclick=function(){ev('produto',h)};
 px('ViewContent',{content_ids:[String(v0.id)],content_type:'product',value:Number(v0.price),currency:CUR});return el}
function cards(handles,tam){if(!handles||!handles.length)return Promise.resolve();var wrap=document.createElement('div');wrap.className='cards';chat.appendChild(wrap);
 return Promise.all(handles.map(function(h){return produto(h).then(function(p){return p?card(p,h,tam):null})})).then(function(els){els.forEach(function(e){if(e)wrap.appendChild(e)});if(!wrap.children.length)wrap.remove();scroll()})}
function abertura(){return fetch(SHOP+'/collections/party-dresses/products.json?limit=12&country='+COUNTRY).then(function(r){return r.json()}).then(function(j){
 var hs=(j.products||[]).filter(function(p){return (p.variants||[]).some(function(v){return v.available})}).slice(0,3).map(function(p){return p.handle});return cards(hs)}).catch(function(){chips(t('c'))})}
function checkoutUrl(){var q={};BAG.forEach(function(b){q[b.id]=(q[b.id]||0)+1});var p=utm();p.set('attributes[chat_vendedor]',SID.slice(0,8));p.set('attributes[origem]','chat_vendedor');if(CUPOM)p.set('discount','WELCOME10');
 return SHOP+'/cart/'+Object.keys(q).map(function(i){return i+':'+q[i]}).join(',')+'?'+p.toString()}
function bagUp(){var n=BAG.length,tot=BAG.reduce(function(a,b){return a+b.p},0);bagEl.classList.toggle('on',n>0);$('#bagn').textContent=t('bag')+' ('+n+') · '+money(tot);$('#bagt').textContent=t('chk');bagEl.href=n?checkoutUrl():'#'}
bagEl.onclick=function(){if(!BAG.length)return false;bagEl.href=checkoutUrl();ev('checkout','',BAG.reduce(function(a,b){return a+b.p},0),BAG.length);fz('chat_checkout')};

var primeira=true;
function enviar(txt){txt=String(txt||'').trim();if(!txt||busy)return;busy=true;chips([]);msg(txt,'v');if(primeira){primeira=false;fz('chat_digitou')}
 typing(true);var t0=Date.now();
 post('mensagem',{id:SID,texto:txt,idioma:LANG,pais:CC,utm:utmObj(),bolsa:BAG.length,anuncio:PAD,teste:TESTE}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(j){
  var espera=Math.max(0,700-(Date.now()-t0));return new Promise(function(res){setTimeout(function(){res(j)},espera)})}).then(function(j){
  typing(false);if(TESTE&&j.via)console.log('via',j.via);msg(j.fala,'y');if(j.cupom)CUPOM=true;bagUp();
  return cards(j.produtos,j.tamanho).then(function(){chips(j.opcoes);if(j.checkout&&BAG.length)bagEl.animate&&bagEl.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:500,iterations:2})})
 }).catch(function(){typing(false);msg(t('err'),'y')}).then(function(){busy=false;inp.focus({preventScroll:true})})}
form.addEventListener('submit',function(e){e.preventDefault();var x=inp.value;inp.value='';enviar(x)});

function aplicarTextos(){inp.placeholder=t('ph');$('#trust').textContent=t('trust');$('#shop').textContent=t('shop');$('#st').textContent=t('online');$('#shop').href=SHOP+'?'+utm().toString();document.documentElement.lang=LANG}
function geo(){return new Promise(function(res){var fim=false,tm=setTimeout(function(){fim=true;res(null)},1800);
 try{var s=sessionStorage.getItem('tl_geo');if(s){clearTimeout(tm);return res(JSON.parse(s))}}catch(e){}
 fetch('https://get.geojs.io/v1/ip/country.json').then(function(r){return r.json()}).then(function(j){if(fim)return;clearTimeout(tm);fim=true;res(j&&j.country?{cc:j.country}:null)}).catch(function(){if(!fim){fim=true;clearTimeout(tm);res(null)}})})}
aplicarTextos();
geo().then(function(g){CC=g&&/^[A-Z]{2}$/.test(g.cc)?g.cc:'';if(CURMAP[CC]){CUR=CURMAP[CC];COUNTRY=CC}pixel();
 setTimeout(function(){if(PAD){produto(PAD).then(function(pr){if(!pr||!(pr.variants||[]).some(function(v){return v.available!==false}))throw 0;msg(t('hia'),'y');return cards([PAD]).then(function(){chips(t('ages').slice(0,4).concat([t('outros')]))})}).catch(function(){msg(t('hi2'),'y');abertura().then(function(){chips(t('ages'))})})}else{msg(t('hi2'),'y');abertura().then(function(){chips(t('ages'))})}},350);ev('abriu');fz('chat_inicio')});
})();
