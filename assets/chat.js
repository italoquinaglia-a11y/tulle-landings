(function(){
/* logo visivel tambem dentro do iframe (a pagina A nao tem mais cabecalho da loja) */
var SHOP='https://tulleluce.com',qs=new URLSearchParams(location.search),S=window.TL_S,LANGS=window.TL_LANGS,MODE=window.TL_MODE||'party',BASE=window.TL_BASE||'../../';
/* 16/12: loja Click Kids (mesmo chat, produtos e carrinho da clickidstore.com). Nada de numeros/avaliacoes da Tulle. */
var KIDS=(window.TL_STORE||qs.get('store'))==='kids';
if(qs.get('embed')==='1'){try{var es=document.createElement('style');es.textContent='.chead,#rvtop,.top,.bar,footer{display:none!important}';document.head.appendChild(es)}catch(e){}}
var KMAP={'dress-baby-0-24-months':'todlers-girls','girls-clothes-0-3-years-winter':'winter-girls-clothes','knitted-wear':'girls-clothes','christmas':'natal'};

if(KIDS){SHOP='https://clickidstore.com';
 var KS={hi_party:"Hi, I'm the Click Kids virtual assistant. Let's find her party dress in about a minute.",
  hi_winter:"Hi, I'm the Click Kids virtual assistant. Let's find something warm and adorable for her in about a minute.",
  hi_general:"Hi, I'm the Click Kids virtual assistant. Ask me anything, or tap an option below.",
  hi_best:"Hi, I'm the Click Kids virtual assistant. I'll show you some favorites in her size.",
  hi:"Hi, I'm the Click Kids virtual assistant. I'll help you find the perfect outfit in about a minute.",
  proofG:'Secure checkout and tracked orders.',h_trust:'Every order comes with a tracking link, and our team is here to help before and after you buy.',
  trust_s:'',revs_s:'',geobar:'Shipping to {c}',geobar0:'Worldwide shipping'};
 Object.keys(S).forEach(function(L){var o=S[L];Object.keys(o).forEach(function(k){if(typeof o[k]==='string'){o[k]=o[k].replace(/Tulle\s?Luce/gi,'Click Kids')}});
  Object.keys(KS).forEach(function(k){if(L==='en'||/Manu|100[.,\s ]?000/.test(o[k]||''))o[k]=KS[k]})});
}
var NOVID={'womens-childrens-fur-collar-coat':1};
var BUD={party:[50,80],winter:[35,55],best:[40,65],general:[40,65]};
var BEST=["Children's Fur Collar Coat","Children's Party Dress with Flowers","Pink Girls' Party Dress with Flowers","Children's Party Dress Flowers Puffant","Girls’ Christmas Plaid Outfit","Pink Feathered Party Dress for Girls","Red Children's Set with Bows","Enchanted Garden  Children's Party Dress","Shiny Sequin Party Dress","Green Party Dress with Wings","Enchanted Flower Party Dress","Shiny Children's Party Dress","Children's Dress with Bow and Puff Sleeves","Puffy Butterfly Children's Party Dress","Enchanted Garden Green Children's Party Dress","Long Floral Party Dress for Girls","Children's Bright Flowers Dress","Children's Knit Set with Flowers and Bows","Girls' Winter Infant Set Pelinhas and Palazzo","Children's Butterfly Sequin Party Dress","Gold Sequined Party Dress for Girls + Bow","Girls' Knitted Floral Set","Children's Sequin Party Dress","Bright Pink Children's Party Dress","Children's Party Dress Flowers","Blue Sparkly Feathered Party Dress","Children's Dress with Bow and Feathers","Children's Plush Pompom Bunny Coat","Children's Pink Party Dress with Flowers","Dress with Embroidered Blouse and Ruffle","Floral Embroidered Party Dress","Girls' Party Dress with Flowers"];
function nt(s){return String(s).toLowerCase().replace(/\s+/g,' ').trim()}
var TYPE_RE={coat:/coat|jacket|parka|puffer/i,set:/\bset\b|outfit|jumpsuit|romper|3[- ]piece|2[- ]piece/i,dress:/dress/i};
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

/* ===== regiao, idioma, moeda ===== */
var GEO={cc:null,city:null,guess:false},LANG='en',COUNTRY='US',CUR='USD',ZONE=false,LOC='en-US',LANGMANUAL=false,STATS=null;
var EUROPE='AD AL AT BA BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM VA XK'.split(' ');
var CURMAP={US:'USD',CA:'CAD',GB:'GBP',AU:'AUD',CH:'CHF',SE:'SEK',PL:'PLN',DK:'DKK',AE:'AED',NO:'USD',CZ:'USD',MX:'USD',NZ:'USD'};
'FR DE LU ES AT IT PT NL IE FI BE'.split(' ').forEach(function(c){CURMAP[c]='EUR'});
var FX={USD:1,EUR:1.06,GBP:.79,CAD:1.64,AUD:1.75,CHF:.99,SEK:11.9,PLN:4.7,DKK:7.85,AED:4.15};
var CLANG={IT:'it',ES:'es',MX:'es',AR:'es',CO:'es',CL:'es',PE:'es',DE:'de',AT:'de',CH:'de',LI:'de',FR:'fr',BE:'fr',LU:'fr',MC:'fr',SA:'ar',AE:'ar',KW:'ar',QA:'ar',EG:'ar',BH:'ar',OM:'ar',JO:'ar'};
var MAINC=['US','CA','GB','AU','IE','IT','ES','DE','FR'];
var ZIPRE={US:/^\d{5}(-\d{4})?$/,CA:/^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/,GB:/^[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2}$/,AU:/^\d{4}$/,IT:/^\d{5}$/,DE:/^\d{5}$/,FR:/^\d{5}$/,ES:/^\d{5}$/,FI:/^\d{5}$/,NL:/^\d{4} ?[A-Za-z]{2}$/,BE:/^\d{4}$/,AT:/^\d{4}$/,CH:/^\d{4}$/,DK:/^\d{4}$/,NO:/^\d{4}$/,PT:/^\d{4}(-\d{3})?$/,SE:/^\d{3} ?\d{2}$/,PL:/^\d{2}-\d{3}$/};
function langOK(l){return!!S[l]}
function pickLang(cc){var bl=(navigator.languages&&navigator.languages[0]||navigator.language||'en').slice(0,2).toLowerCase();
 if(langOK(bl))return bl;if(cc&&CLANG[cc])return CLANG[cc];return 'en'}
function regionName(cc,lang){try{return new Intl.DisplayNames([lang||LANG],{type:'region'}).of(cc)||cc}catch(e){return cc}}
function hFlag(cc){try{var l=document.querySelector('.chead>img');if(!l||!cc||!/^[A-Za-z]{2}$/.test(cc))return;var f=document.getElementById('hflag');if(!f){f=document.createElement('img');f.id='hflag';f.alt='';l.insertAdjacentElement('afterend',f)}f.src='https://flagcdn.com/48x36/'+cc.toLowerCase()+'.png'}catch(e){}}
function setRegion(cc){hFlag(cc);GEO.cc=cc;CUR=CURMAP[cc]||'USD';COUNTRY=CURMAP[cc]?cc:'US';ZONE=!KIDS&&(cc==='US'||cc==='CA'||cc==='AU'||EUROPE.indexOf(cc)>-1);setLoc()}
function setLoc(){var m={en:'en-US',es:'es-ES',it:'it-IT',de:'de-DE',fr:'fr-FR',ar:'ar-u-nu-latn'};LOC=m[LANG];if(LANG==='en'){LOC=({GB:'en-GB',AU:'en-AU',CA:'en-CA',IE:'en-IE'})[GEO.cc]||'en-US'}}
function t(k,v){var s=(S[LANG]&&S[LANG][k]!=null)?S[LANG][k]:S.en[k];if(s==null)s=k;if(v)Object.keys(v).forEach(function(x){s=s.split('{'+x+'}').join(v[x])});return s}
function cname(){return GEO.cc&&GEO.cc!=='XX'?regionName(GEO.cc):''}
function place(){var c=cname();return GEO.city&&!GEO.guess?GEO.city+', '+c:c}
function flag(cc,w){return'<img class="fl" src="https://flagcdn.com/'+(w||24)+'x'+Math.round((w||24)*.75)+'/'+String(cc).toLowerCase()+'.png" srcset="https://flagcdn.com/'+((w||24)*2)+'x'+Math.round((w||24)*1.5)+'/'+String(cc).toLowerCase()+'.png 2x" width="'+(w||24)+'" alt="">'}
function money(v){try{return new Intl.NumberFormat(LOC,{style:'currency',currency:CUR}).format(Number(v))}catch(e){return'$'+Number(v).toFixed(2)}}
function money0(v){try{return new Intl.NumberFormat(LOC,{style:'currency',currency:CUR,maximumFractionDigits:0}).format(Number(v))}catch(e){return'$'+Math.round(v)}}
function nice(x){return x<100?Math.round(x/5)*5:Math.round(x/50)*50}
function bLO(){return nice(BUD[MODE][0]*(FX[CUR]||1.1))}function bHI(){return nice(BUD[MODE][1]*(FX[CUR]||1.1))}
function addBiz(n){var d=new Date();var c=0;while(c<n){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)c++}return d}
function fmt(d){try{return d.toLocaleDateString(LOC,{weekday:'short',month:'short',day:'numeric'})}catch(e){return d.toDateString()}}
function proofLine(){var n=0;if(STATS&&GEO.cc&&STATS.orders&&STATS.asOf){var age=(Date.now()-new Date(STATS.asOf).getTime())/864e5;if(age<=21&&STATS.orders[GEO.cc]>=25)n=Math.floor(STATS.orders[GEO.cc]/10)*10}
 return n?t('proof',{n:n,country:cname()}):t('proofG')}

/* ===== utilidades ===== */
function img(src,w){if(!src)return'';src=src.replace(/^\/\//,'https://');return src.replace(/(\.\w+)(\?|$)/,'_'+w+'x$1$2')}
function track(){var tt=new URLSearchParams();['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'].forEach(function(k){if(qs.get(k))tt.set(k,qs.get(k))});
 if(!tt.get('utm_source'))tt.set('utm_source','landing');if(!tt.get('utm_medium'))tt.set('utm_medium','lp');if(!tt.get('utm_campaign'))tt.set('utm_campaign','chat_'+MODE);if(!tt.get('utm_content'))tt.set('utm_content','chat_'+(window.TL_PAGE||MODE));return tt.toString()}
var OFFER=window.TL_OFFER&&window.TL_OFFER.pct>0&&/^[A-Z0-9]{3,30}$/.test(window.TL_OFFER.code||'')?window.TL_OFFER:null;var COUPON=!!OFFER,CODE=OFFER?OFFER.code:'WELCOME10';
/* Oferta da página (dark site, 21/12): preço já com o desconto, riscando o preço cheio. */
function pp(v){v=Number(v);if(!OFFER)return money(v);return'<s class="was">'+money(v)+'</s> <b class="now">'+money(v*(1-OFFER.pct/100))+'</b> <span class="off">-'+OFFER.pct+'%</span>'}
function offerMsg(){var p=OFFER.pct,m={en:'🎁 Good news: today you get '+p+'% OFF any piece. The price I show you already has it, and it is applied automatically at checkout.',es:'🎁 Buenas noticias: hoy tienes '+p+'% de descuento en cualquier pieza. El precio que te muestro ya lo incluye y se aplica solo al pagar.',it:'🎁 Bella notizia: oggi hai il '+p+'% di sconto su qualsiasi capo. Il prezzo che ti mostro è già scontato e si applica da solo al pagamento.',de:'🎁 Gute Nachricht: Heute bekommst du '+p+'% Rabatt auf jedes Teil. Der Preis, den ich dir zeige, ist schon reduziert und wird an der Kasse automatisch abgezogen.',fr:'🎁 Bonne nouvelle : aujourd’hui tu as '+p+'% de réduction sur toutes les pièces. Le prix affiché l’inclut déjà et s’applique tout seul au paiement.'};return m[LANG]||m.en}
function buy(id){var ids=(id instanceof Array)?id:[id],q={};ids.forEach(function(i){q[i]=(q[i]||0)+1});var u=SHOP+'/cart/'+Object.keys(q).map(function(i){return i+':'+q[i]}).join(',')+'?'+track();
 if(GEO.cc&&GEO.cc!=='XX'&&!GEO.guess||ANS.ctryPicked)u+='&checkout[shipping_address][country]='+encodeURIComponent(regionName(GEO.cc,'en'));
 if(ANS.zip&&ANS.zip!=='skip')u+='&checkout[shipping_address][zip]='+encodeURIComponent(ANS.zip);
 ['occ','type','when','size','style','bud'].forEach(function(k){if(ANS[k])u+='&attributes[quiz_'+k+']='+encodeURIComponent(ANS[k])});u+='&attributes[quiz_mode]='+MODE;if(GEO.cc)u+='&attributes[quiz_country]='+GEO.cc;if(ANS.express)u+='&attributes[quiz_express]=yes';u+='&attributes[quiz_sid]='+SID;if(window.TL_PAGE)u+='&attributes[landing]='+encodeURIComponent(window.TL_PAGE);if(COUPON)u+='&discount='+CODE;return u}
function pageUrl(h){return SHOP+'/products/'+h+'?'+track()}
function jget(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
var SID=(function(){try{var x=sessionStorage.getItem('tl_sid');if(!x){x=Math.random().toString(36).slice(2,10)+Date.now().toString(36);sessionStorage.setItem('tl_sid',x)}return x}catch(e){return 'na'+Date.now().toString(36)}})();
var COLLECT=window.TL_COLLECT||'';
function send(n,d){try{var o={sid:SID,e:n,t:Date.now(),f:'chat',u:qs.get('utm_source')||'',c:qs.get('utm_campaign')||'',x:qs.get('utm_content')||'',cc:GEO.cc||'',l:LANG,d:d};var b=JSON.stringify(o);if(COLLECT&&navigator.sendBeacon)navigator.sendBeacon(COLLECT,b)}catch(e){}}
/* 16/12: passos do chat contados na Central (uma vez por sessao, sem dado pessoal) */
var FUNIL='https://central-gestao-teste.italoquinaglia.workers.dev/api/publico/funil-site/tulle-luce';
var FSID=(function(){var q=qs.get('fsid')||'';if(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(q))return q;try{var s=sessionStorage.getItem('tl_fsid');if(!s){s=crypto.randomUUID();sessionStorage.setItem('tl_fsid',s)}return s}catch(e){try{return crypto.randomUUID()}catch(e2){return null}}})();
function fz(e,v){if(KIDS||!FSID)return;try{var o={id:FSID,e:e};if(v)o.v=String(v).slice(0,40);fetch(FUNIL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o),keepalive:true,mode:'cors'}).catch(function(){})}catch(x){}}
function fmap(n,d){if(n==='QuizStep'){if(d.step==='occ')fz('chat_ocasiao',d.value);else if(d.step==='size')fz('chat_tamanho')}else if(n==='QuizComplete')fz('chat_resultado');else if(n==='QuizAddToBag')fz('chat_sacola');else if(n==='QuizCheckout')fz('chat_checkout');else if(n==='ChatSearch')fz('chat_digitou')}
function ev(n,d){d=d||{};try{fmap(n,d)}catch(x){}d.country=GEO.cc||'';d.lang=LANG;d.mode=MODE;send(n,d);try{if(window.fbq)window.fbq('trackCustom',n,d)}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push({event:n,quiz:d})}catch(e){}}
function link(a){return SHOP+a+'?'+track()}

/* ===== passos ===== */
var NAME='',NAMEMODE=false,ANS={},I=0,POOL=null,busy=false,CTRYMODE=false,chat=$('#chat'),opts=$('#opts'),form=$('#cform'),inp=$('#cin'),STEPS=[];
function sizeOpts(){var a=[['6-12',t('s6')],['12-18',t('s12')],['18-24',t('s18')],['2-3',t('s2')],['3-6',t('s3')]];if(MODE!=='winter')a.push(['7-10',t('s7')],['11-14',t('s11')]);return a}
function budStep(){return {k:'bud',q:function(){return t('q_bud',{ex:money0(nice(Math.round((BUD[MODE][0]+BUD[MODE][1])/2)*(FX[CUR]||1.1)))})},o:function(){var a=money0(bLO()),b=money0(bHI());return[['lo',t('b_lo',{a:a})],['mid',t('b_mid',{a:a,b:b})],['hi',t('b_hi',{b:b})],['any',t('b_any')]]}}}
function buildSteps(){
 var whenS={k:'when',q:function(){return t(MODE==='party'?'q_when':'q_when2')},o:function(){return[['soon',t('o_soon')],['mid',t('o_mid')],['far',t('o_far')],['none',t('o_none')]]}};
 var sizeS={k:'size',q:function(){return t('q_size')},o:sizeOpts};
 if(MODE==='general'){STEPS=[
  {k:'menu',q:function(){return t('q_menu')},o:function(){return[['G:help',t('g_help')],['G:find',t('g_find')],['G:size',t('g_size')],['G:ship',t('g_ship')],['G:ret',t('g_ret')],['G:team',t('g_team')]]}},
  {k:'occ',q:function(){return t('q_occG')},o:function(){return[['gparty',t('o_gparty')],['gxmas',t('o_gxmas')],['gcozy',t('o_gcozy')],['ggift',t('o_ggift')]]}},
  {k:'type',q:function(){return t('q_type')},o:function(){return[['dress',t('o_dress')],['coat',t('o_coat')],['set',t('o_dset')],['any',t('o_tany')]]}},
  whenS,sizeS,budStep()]}
 else if(MODE==='party'){var occS={k:'occ',q:function(){return t('q_occ')},o:function(){return[['bday',t('o_bday')],['first',t('o_first')],['wedding',t('o_wedding')],['holiday',t('o_holiday')]]}};STEPS=(window.TL_WHEN_FIRST?[whenS,occS]:[occS,whenS]).concat([sizeS,
  {k:'style',q:function(){return t('q_style')},o:function(){return[['tulle',t('o_tulle')],['lace',t('o_lace')],['floral',t('o_floral')],['any',t('o_any')]]}},
  budStep()])}
 else{STEPS=[
  {k:'type',q:function(){return t('q_type')},o:function(){return MODE==='best'?[['dress',t('o_dress')],['coat',t('o_coat')],['set',t('o_dset')],['any',t('o_tany')]]:[['coat',t('o_coat')],['set',t('o_dset')],['dress',t('o_wdress')],['any',t('o_tany')]]}},
  whenS,sizeS,
  {k:'style',q:function(){return t('q_style')},o:function(){return[['sweet',t('o_sweet')],['sparkle',t('o_sparkle')],['classic',t('o_classic')],['any',t('o_any')]]}},
  budStep()]}
 if(!GEO.cc)STEPS.push({k:'ctry',q:function(){return t('q_ctry')},o:function(){return ctryChips()}});
 STEPS.push({k:'zip',q:function(){return t('q_zip',{place:place()||t('o_other')})},o:function(){var l=[['skip',t('skip')]];if(GEO.cc&&GEO.cc!=='XX')l.push(['__ctry',t('notin',{country:cname()})]);return l}})}
function ctryChips(){return MAINC.map(function(c){return['C:'+c,regionName(c)]}).concat([['C:XX',t('o_other')]])}
function parseZip(s,c){s=s.trim().toUpperCase();var re=ZIPRE[c];if(re)return re.test(s)?s:null;return/^[A-Z0-9 -]{3,10}$/.test(s)?s:null}
var NAMES=null;
function parseCtry(s){if(!NAMES){NAMES=[];var codes=MAINC.concat(EUROPE,['MX','AE','NZ','BR','SA','KW','QA']);codes.forEach(function(c){LANGS.forEach(function(l){var n=regionName(c,l[0]);if(n)NAMES.push([n.toLowerCase(),c])})});NAMES.push(['usa','US'],['america','US'],['uk','GB'],['england','GB'],['britain','GB'],['scotland','GB'])}
 s=s.trim().toLowerCase();if(s.length<2)return null;if(/^[a-z]{2}$/.test(s)){var u=s.toUpperCase();if(MAINC.indexOf(u)>-1||EUROPE.indexOf(u)>-1)return u}
 for(var i=0;i<NAMES.length;i++)if(NAMES[i][0]===s)return NAMES[i][1];for(var j=0;j<NAMES.length;j++)if(NAMES[j][0].indexOf(s)===0&&s.length>=3)return NAMES[j][1];return null}
var KW2={sweet:/bow|bear|teddy|pompom|bunny|cherr|flower|heart|strawberr|apple|butterfl/i,sparkle:/sequin|sparkl|shiny|glitter|gold|feather|tulle|velvet|fur/i,classic:/classic|elegant|plaid|tweed|knit|pearl|lace|embroider|leopard/i};
var KW={tulle:/tulle|princess|ball|puffy|fluffy|tutu|gauze|mesh|sparkle|sequin/i,lace:/lace|vintage|classic|elegant|satin|pearl|embroider/i,floral:/flower|floral|bow|rose|butterfly|ruffle|petal/i};

/* ===== chat ===== */
function scroll(){if(chat.dataset.hold)return;var go=function(){chat.scrollTo({top:chat.scrollHeight,behavior:'smooth'})};requestAnimationFrame(go);setTimeout(go,300);setTimeout(go,900)}
var AV=KIDS?'<span class="av" style="background:#fff"><img src="https://clickidstore.com/cdn/shop/files/Click-kids-sem-fundo-02_2.png" alt="" style="object-fit:contain;padding:3px"></span>':'<span class="av"><img src="'+BASE+'assets/manu.jpg" alt=""></span>';
function setStatus(x,on){var e=$('#cstat');if(e){e.textContent=x;e.className=on?'on':''}}
function bot(html,cls){return new Promise(function(res){var plain=html.replace(/<[^>]+>/g,'');var d=cls==='wide'?350:Math.min(500+plain.length*16,1900);
 var row=document.createElement('div');row.className='row';row.innerHTML=(cls==='wide'?'':AV)+'<div class="msg bot typing"><i></i><i></i><i></i></div>';chat.appendChild(row);setStatus(t('typing'),1);scroll();
 setTimeout(function(){var m=row.querySelector('.msg');m.className='msg bot'+(cls?' '+cls:'');m.innerHTML=html;if(cls==='wide')row.className='row wide';setStatus(t('ai'));scroll();res(m)},d)})}
function heroShow(){load();return POOL.hero.then(function(l){if(!l)return;l=l.filter(function(x){return!NOVID[x.h]});var c=l.filter(function(x){return/tulle|flower|butterfly|princess|ball|sparkl|bow|ruffle/i.test(x.t)}).concat(l).filter(function(x,i,a){return a.indexOf(x)===i}).slice(0,14);
 return Promise.all(c.map(function(x){return jget(SHOP+'/products/'+x.h+'.js?country='+COUNTRY).then(function(d){var vid=(d.media||[]).filter(function(q){return q.media_type==='video'})[0];if(!vid)return null;var src=(vid.sources||[]).filter(function(z){return z.format==='mp4'&&/SD-480/.test(z.url)})[0]||(vid.sources||[]).filter(function(z){return z.format==='mp4'})[0];return src?{x:x,src:src.url,price:d.price/100}:null}).catch(function(){return null})})).then(function(r){r=r.filter(Boolean).slice(0,6);if(!r.length)return;var h=document.createElement('div');h.className='hero';h.id='hero';
  h.innerHTML='<div class="hrow">'+r.map(function(m){return'<a class="hv" href="'+pageUrl(m.x.h)+'" target="_blank" rel="noopener"><video src="'+m.src+'" poster="'+img(m.x.imgs[0],400)+'" muted loop autoplay playsinline></video></a>'}).join('')+'</div>';return h})}).catch(function(){return null})}
function goBack(){if(busy||I<=0||chat.dataset.done)return;I--;ask()}
function me(txt){var m=document.createElement('div');m.className='msg me';m.textContent=txt;chat.appendChild(m);scroll()}
function chips(list){opts.innerHTML=list.map(function(o){return'<button class="qr" data-v="'+esc(o[0])+'">'+esc(o[1])+'</button>'}).join('');opts.dataset.on=1;scroll()}
function clearChips(){opts.innerHTML='';opts.dataset.on=''}
function prog(){var f=$('#pbar i'),tt=$('#pnum'),bk=$('#back');if(f)f.style.width=(Math.min(I,5)/5*100)+'%';if(tt)tt.textContent=I<5?t('of',{a:I+1}):(I<STEPS.length?t('almost'):t('done'));if(bk)bk.style.visibility=(I>0&&!chat.dataset.done)?'visible':'hidden'}
function ask(){var s=STEPS[I];prog();busy=true;clearChips();var p=Promise.resolve();
 if(I===0&&!chat.dataset.hi){chat.dataset.hi=1;p=(MODE==='general'?Promise.resolve(null):heroShow()).then(function(h){return bot(esc(t('hi_'+MODE))).then(function(){return OFFER?bot(esc(offerMsg())):null}).then(function(){if(!h)return;var pb=document.getElementById('pbar');h.className='hero topstrip';pb.parentNode.insertBefore(h,pb.nextSibling);h.querySelectorAll('video').forEach(function(v){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})});scroll()})}).then(function(){
  if(!GEO.cc)return;return bot(esc(proofLine()))})}
 p.then(function(){if(false&&I===0&&!chat.dataset.named){chat.dataset.named=1;return bot(esc(t('q_name'))).then(function(){NAMEMODE=true;chips([['__noname',t('skip_name')]]);busy=false;return 'stop'})}}).then(function(r){if(r==='stop')return;return bot(esc(s.q())).then(function(){chips(s.o());busy=false})})}
function cleanName(x){x=(x||'').replace(/^(my name is|i am|i'm|im|me llamo|soy|mi chiamo|sono|ich bin|ich heiße|je m'appelle|je suis)\s+/i,'').trim();var w=x.split(/\s+/)[0]||'';w=w.replace(/[^\p{L}'\-]/gu,'').slice(0,20);return w?w.charAt(0).toUpperCase()+w.slice(1):''}
function nameDone(n,label){NAMEMODE=false;NAME=n;if(label)me(label);clearChips();busy=true;(n?bot(esc(t('a_name',{n:n}))):Promise.resolve()).then(function(){ask()})}
function ackFor(k,v){if(k==='occ'||k==='type')return t('a_'+v);if(k==='when'){if(v==='soon')return ZONE?t('a_soon',{a:fmt(addBiz(7)),b:fmt(addBiz(10))}):t('a_soon2');return t('a_'+v)}if(k==='ctry')return null;return null}
function answer(v,label){if(busy)return;var s=STEPS[I];ANS[s.k]=v;me(label);ev('QuizStep',{step:s.k,value:v});if(!chat.dataset.st){chat.dataset.st=1;ev('QuizStart',{})}
 var ack=ackFor(s.k,v);
 if(I<STEPS.length-1){I++;clearChips();busy=true;(ack?bot(esc(ack)):Promise.resolve()).then(function(){ask()})}else results()}
/* pais: troca manual */
function askCountry(){if(busy||chat.dataset.done)return;CTRYMODE=true;busy=true;clearChips();bot(esc(t('pickctry'))).then(function(){chips(ctryChips());busy=false})}
function pickCountry(cc,label){if(busy)return;me(label);CTRYMODE=false;ANS.ctryPicked=1;var known=cc!=='XX';
 if(known){setRegion(cc);GEO.city=null;GEO.guess=false}else{GEO.cc='XX';ZONE=false;GEO.city=null}
 renderStrip();POOL=null;load();var hadCtry=STEPS.some(function(x){return x.k==='ctry'});
 if(hadCtry&&STEPS[I]&&STEPS[I].k==='ctry'){ANS.ctry=cc;buildSteps();clearChips();busy=true;bot(esc(known?t('a_ctry',{country:cname()}):t('a_ctryX'))).then(function(){I=Math.min(I+1,STEPS.length-1);ask()});return}
 buildSteps();busy=true;bot(esc(known?t('a_ctry',{country:cname()}):t('a_ctryX'))).then(function(){if(!chat.dataset.done)ask();else{busy=false}})}
opts.addEventListener('click',function(e){var b=e.target.closest('.qr');if(!b)return;var v=b.dataset.v;
 if(v==='__noname'){nameDone('',b.textContent);return}
 if(v==='__reset'){reset();return}
 if(v==='__coupon'){COUPON=true;ev('QuizCoupon',{});me(b.textContent);clearChips();bot(esc(t('cp_ok'))).then(function(){rebuyLinks();done()});return}
 if(v==='__more'){if(BAG.length){var rs=chat.querySelector('.res');if(rs){rs.scrollIntoView({behavior:'smooth',block:'start'});return}}if(MODE==='general'){window.open(MORE(),'_top')}else location.href=MORE();return}
 if(v==='__ctry'){askCountry();return}
 if(v.indexOf('G:')===0){gMenu(v.slice(2),b.textContent);return}
 if(v.indexOf('C:')===0){pickCountry(v.slice(2),b.textContent);return}
 answer(v,b.textContent)});
chat.addEventListener('click',function(e){var a=e.target.closest('a.chg');if(a){e.preventDefault();askCountry()}});

/* ===== chat geral: menu livre + busca de produto ===== */
var SEARCHMODE=false;
function gMenuChips(extra){busy=false;var c=STEPS[0].o();if(extra)c=c.concat(extra);chips(c)}
function gMenu(k,label){if(busy)return;me(label);clearChips();busy=true;SEARCHMODE=false;
 if(k==='help'){I=1;ask();return}
 if(k==='find'){SEARCHMODE=true;bot(esc(t('g_findq'))).then(function(){busy=false;clearChips()});return}
 if(k==='team'){bot(t('g_teamr',{a:link('/pages/contact')})).then(function(){gMenuChips()});return}
 var key=k==='size'?'h_size':k==='ship'?'h_ship':'h_ret';
 var txt=k==='ship'&&!ZONE?t('h_ship2'):t(key);
 bot(esc(txt)).then(function(){gMenuChips()})}
var SYN={gown:'dress',dresses:'dress',jacket:'coat',coats:'coat',jackets:'coat',xmas:'christmas',sets:'set',outfits:'outfit',pajamas:'pajama',shoes:'shoe',boots:'boot'};
var STOP=/^(a|an|the|for|and|or|my|me|to|of|in|with|some|any|i|want|need|looking|find|show|please|do|you|have|girl|girls|baby|kid|kids|child|childrens|children|s)$/;
function searchProducts(x){busy=true;me(x);clearChips();load();
 var toks=x.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,' ').split(/\s+/).filter(function(w){return w&&!STOP.test(w)}).map(function(w){return SYN[w]||w});
 var g=POOL.g;
 return Promise.all([g.party,g.xmas,g.win,g.knit,g.baby]).then(function(r){var all=merge(r),out=[];window.__tlDbg={toks:toks,n:all.length,r:r.map(function(z){return z&&z.length})};
  if(toks.length){all.forEach(function(it){var tx=(it.t+' '+it.tags).toLowerCase(),n=0;toks.forEach(function(w){if(tx.indexOf(w)>-1)n++});if(n)out.push({it:it,n:n,v:VID[it.h]?1:0})});
   var full=out.filter(function(o){return o.n===toks.length});out=full.length?full:out.filter(function(o){return o.n>=Math.ceil(toks.length/2)&&toks.length>1});
   out.sort(function(a,b){return b.n-a.n||b.v-a.v})}
  return out.slice(0,4).map(function(o){return o.it})}).catch(function(e){window.__tlErr=String(e&&e.stack||e);return null}).then(function(r){
  ev('ChatSearch',{q:x.slice(0,60),n:r?r.length:-1});
  if(!r||!r.length){return bot(t('g_none',{a:link('/pages/contact')})).then(function(){SEARCHMODE=true;busy=false;gMenuChips()})}
  var html='<div class="res">'+r.map(function(it){var pr=Math.min.apply(null,it.vs.map(function(v){return parseFloat(v.price)}));
   return'<article class="card"><a class="ph" href="'+pageUrl(it.h)+'" target="_blank" rel="noopener"><img src="'+esc(img(it.imgs[0],600))+'" alt="'+esc(it.t)+'"></a><div class="info"><h3>'+esc(it.t)+'</h3><div class="price">'+pp(pr)+'</div><a class="buy" href="'+pageUrl(it.h)+'" target="_blank" rel="noopener">'+esc(t('g_view'))+'</a></div></article>'}).join('')+'</div>';
  return bot(esc(t('g_found'))).then(function(){return bot(html,'wide')}).then(function(){SEARCHMODE=true;busy=false;gMenuChips()})})}

/* ===== texto digitado ===== */
function parseSize(s){var m;s=s.replace(/,(\d)/g,'.$1');if(m=s.match(/(\d+(?:\.\d+)?)\s*(?:in|inch|inches|pulg\w*|pollici|zoll|pouces?|بوصة|")/i)){return cmSize(parseFloat(m[1])*2.54)}if(m=s.match(/(\d+(?:\.\d+)?)\s*(?:cm|سم)/i))return cmSize(parseFloat(m[1]));
 if(m=s.match(/(\d+)\s*(?:months?|mos?|m|mes(?:es)?|mesi|mese|monat\w*|mois|شهر\w*|أشهر)(?![a-z])/i)){var n=+m[1];return n<=12?'6-12':n<=18?'12-18':n<=24?'18-24':n<=36?'2-3':'3-6'}
 if(m=s.match(/(\d+)\s*(?:years?|yrs?|y|años?|anos?|anni|anno|jahr\w*|ans?|an|سن\w+|عام\w*)(?![a-z])/i)){var y=+m[1];return y<=1?'12-18':y===2?'2-3':y<=6?'3-6':y<=10?'7-10':'11-14'}return null}
function cmSize(c){return c<=85?'6-12':c<=95?'12-18':c<=105?'2-3':c<=120?'3-6':c<=140?'7-10':'11-14'}
function parseType(s){return/coat|jacket|parka|puffer|abrigo|cappotto|mantel|manteau/i.test(s)?'coat':/\bset\b|outfit|jumpsuit|romper|conjunto|completo|anzug|ensemble/i.test(s)?'set':/dress|vestido|vestito|kleid|robe/i.test(s)?'dress':/surprise|any|all|everything|sorpr|tutto|alles|tout/i.test(s)?'any':null}
function parseBud(s){var m=s.replace(/,(\d)/g,'.$1').match(/(\d+(?:\.\d+)?)/);if(!m)return/any|all|everything|todo|tutto|alles|tout|كل/i.test(s)?'any':null;var n=+m[1];return n<=bLO()?'lo':n<=bHI()?'mid':'hi'}
function helpReply(s){var a=fmt(addBiz(7)),b=fmt(addBiz(10));
 if(/hurry|rush|asap|urgent|fast|quick|need it by|in time|express|prisa|rápid|fretta|veloce|eilig|schnell|dringend|pressé|rapide|مستعجل|سريع|عاجل/i.test(s)){ANS.express=1;return ZONE?t('h_hurry',{a:a,b:b}):t('h_hurry2')}
 if(/ship|deliver|arrive|when.*get|time|env[ií]o|entrega|spedizione|consegna|versand|lieferung|livraison|exp[ée]dition|شحن|توصيل/i.test(s))return ZONE?t('h_ship'):t('h_ship2');
 if(/return|exchange|refund|fit|devol|cambio|reembols|reso|rimbors|rückgabe|umtausch|erstattung|retour|échange|remboursement|إرجاع|استبدال|استرجاع/i.test(s))return t('h_ret');
 if(/size|measure|height|talla|tamaño|taglia|misura|größe|grösse|taille|مقاس|حجم/i.test(s))return t('h_size');
 if(/real|legit|trust|scam|review|confiable|estafa|fiable|sicher|vertrauen|arnaque|موثوق|احتيال/i.test(s))return t('h_trust');
 return null}
form.addEventListener('submit',function(e){e.preventDefault();var x=inp.value.trim();if(!x||busy)return;inp.value='';
 if(NAMEMODE){var nm=cleanName(x);if(x.length>40||/\?/.test(x)||!nm){me(x);var rr=helpReply(x);bot(esc((rr?rr+' ':'')+t('q_name')));return}nameDone(nm,x);return}
 if(CTRYMODE){var c=parseCtry(x);pickCountry(c||'XX',x);return}
 if(I>=STEPS.length||chat.dataset.done){var r=helpReply(x);if(MODE==='general'&&!r){searchProducts(x);return}me(x);bot(esc(r||t('h_def')));return}
 var s=STEPS[I],v=null;
 if(MODE==='general'&&SEARCHMODE&&!chat.dataset.done&&I<=1){searchProducts(x);return}
 if(MODE==='general'&&s.k==='menu'){var hr=helpReply(x);if(hr){me(x);bot(esc(hr)).then(function(){gMenuChips()})}else searchProducts(x);return}
 if(s.k==='size')v=parseSize(x);else if(s.k==='type')v=parseType(x);else if(s.k==='bud')v=parseBud(x);
 else if(s.k==='ctry'){var cc=parseCtry(x);if(cc){pickCountry(cc,x);return}}
 else if(s.k==='zip'){if(/^(skip|omitir|salta|überspringen|passer|تخطي)/i.test(x)){v='skip'}else{var z=parseZip(x,GEO.cc);if(!z){me(x);bot(esc(t('zipbad')));return}v=z}}
 if(!v&&s.k!=='zip'&&s.k!=='ctry'&&s.k!=='type'){s.o().forEach(function(o){if(!v&&x.toLowerCase().indexOf(o[1].toLowerCase().split(' ')[0])>-1)v=o[0]})}
 if(v){var lab=(s.o().filter(function(o){return o[0]===v})[0]||[0,x])[1];answer(v,x+(lab!==x&&s.k!=='zip'?'  ('+lab+')':''));return}
 if(MODE==='general'){var r3=helpReply(x);if(!r3){searchProducts(x);return}}
 me(x);var r2=helpReply(x);bot(esc((r2?r2+' ':'')+t('h_cont')))});

/* ===== catalogo ===== */
var EX=/bodysuit|\bbody\b|\bshoe|boot|sneaker|slipper|cap\b|hat\b|headband|pajama|sock|bag\b/i;
function sizeOf(v,p){var names=p.options.map(function(o){return o.name.toLowerCase()});var i=names.findIndex(function(n){return /size/.test(n)});var k=i>-1?'option'+(i+1):'option1';return v[k]||v.title}
function prep(p){var vs=p.variants.filter(function(v){return v.available});if(!vs.length)return null;return{h:p.handle,t:p.title,imgs:p.images.map(function(i){return i.src}),vs:vs,p:p,tags:(p.tags||[]).join(' ')}}
function colp(c,pg){if(KIDS&&KMAP[c])c=KMAP[c];return jget(SHOP+'/collections/'+c+'/products.json?limit=250&page='+pg+'&country='+COUNTRY).then(function(j){return j.products}).catch(function(){return[]})}
function colAll(c,pages){var ps=[];for(var i=1;i<=pages;i++)ps.push(colp(c,i));return Promise.all(ps).then(function(r){return[].concat.apply([],r).map(prep).filter(Boolean).filter(function(x){return!EX.test(x.t)})}).catch(function(){return null})}
function merge(r){var seen={},out=[];r.forEach(function(a){(a||[]).forEach(function(x){if(!seen[x.h]){seen[x.h]=1;out.push(x)}})});return out}
function load(){if(POOL)return;POOL={};
 if(MODE==='party'){POOL.party=colAll('party-dresses',2);POOL.baby=colAll('dress-baby-0-24-months',1);POOL.hero=POOL.party;POOL.lists=Promise.all([POOL.party,POOL.baby])}
 else if(MODE==='general'){POOL.g={party:colAll('party-dresses',2),win:colAll('girls-clothes-0-3-years-winter',1),knit:colAll('knitted-wear',1),xmas:colAll('christmas',1),baby:colAll('dress-baby-0-24-months',1)};POOL.hero=POOL.g.party;POOL.lists=Promise.all([POOL.g.party,POOL.g.xmas,POOL.g.win,POOL.g.knit]).then(function(r){return{all:r}}).then(function(o){return o.all})}
 else if(MODE==='winter'){POOL.win=Promise.all([colAll('girls-clothes-0-3-years-winter',1),colAll('knitted-wear',1)]).then(merge);POOL.hero=POOL.win;POOL.lists=POOL.win.then(function(l){return[l]})}
 else{POOL.best=Promise.all([colAll('girls-clothes-0-3-years-winter',1),colAll('knitted-wear',1),colAll('party-dresses',2),colAll('christmas',1)]).then(function(r){var all=merge(r),map={};all.forEach(function(x){map[nt(x.t)]=x});var out=[];BEST.forEach(function(tt,i){var x=map[nt(tt)];if(x){x.rank=i;out.push(x)}});return out});POOL.hero=POOL.best;POOL.lists=POOL.best.then(function(l){return[l]})}}
function sizeRe(k){return k==='6-12'?/^(6-12|6-9|9-12)|\b(6-12|6-9|9-12) ?m/i:k==='12-18'?/12-18/i:k==='18-24'?/18-24/i:k==='2-3'?/^(2-3|24-36)/i:k==='7-10'?/^(6-7|6-8|7-8|7-9|7-10|8-9|8-10|9-10|7 |8 |9 |10 )/i:k==='11-14'?/^(10-11|10-12|11-12|11-13|11-14|12-13|12-14|13-14|11 |12 |13 |14 )/i:/^(3-4|4-5|5-6|3 |4 |5 |6 |36-48|48-60)/i}
function etaText(){var a=fmt(addBiz(7)),b=fmt(addBiz(10)),w=ANS.when;if(!ZONE)return t('e_nz');
 if(w==='soon')return t(MODE==='party'?'e_soon':'e_soonw',{a:a,b:b});if(w==='mid')return t('e_mid',{a:a,b:b});if(w==='far')return t('e_far');return t('e_def',{a:a,b:b})}
var VID={};
function vidScan(r){var re=sizeRe(ANS.size),items=[];r.forEach(function(arr){(arr||[]).filter(function(x){return x.vs.some(function(v){return re.test(sizeOf(v,x.p))})}).slice(0,24).forEach(function(x){if(NOVID[x.h])VID[x.h]=0;else if(!(x.h in VID))items.push(x)})});return Promise.all(items.map(function(x){return jget(SHOP+'/products/'+x.h+'.js?country='+COUNTRY).then(function(d){VID[x.h]=(d.media||[]).some(function(q){return q.media_type==='video'})?1:0}).catch(function(){VID[x.h]=0})}))}
function score(x){var s=VID[x.h]?(MODE==='best'?1:4):0;var tx=x.t+' '+x.tags;
 if(MODE==='best'&&x.rank!=null)s+=60-x.rank;
 if(MODE==='party'){if(ANS.style&&KW[ANS.style]&&KW[ANS.style].test(tx))s+=3;if(ANS.occ==='first'&&/birthday|1st|first|cake/i.test(tx))s+=2;if(ANS.occ==='wedding'&&/wedding|flower girl|formal|party/i.test(tx))s+=2;if(ANS.occ==='holiday'&&/christmas|holiday|winter|velvet|red|plaid/i.test(tx))s+=2;if(ANS.occ==='bday'&&/birthday|party/i.test(tx))s+=2}
 else if(ANS.style&&KW2[ANS.style]&&KW2[ANS.style].test(tx))s+=3;
 return s}
function cardHtml(m,i){var x=m.x;return'<article class="card"><a class="ph" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener"><img src="'+img(x.imgs[0],600)+'" alt="'+esc(x.t)+'">'+(m.treat?'<span class="tag">'+esc(t('tag_sp'))+'</span>':MODE==='best'?'<span class="tag">'+esc(t('tag_best'))+'</span>':i===0?'<span class="tag">'+esc(t('tag_top'))+'</span>':'')+'</a><div class="info"><h3>'+esc(x.t)+'</h3><div class="price">'+pp(m.fit.price)+'</div><select class="size" aria-label="Size">'+x.vs.map(function(v){return'<option value="'+v.id+'"'+(v.id===m.fit.id?' selected':'')+'>'+esc(v.title.replace(/ \/ /g,' · '))+'</option>'}).join('')+'</select><a class="buy" href="'+buy(m.fit.id)+'">'+esc(t('add'))+'</a><a class="more" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener">'+esc(t('det'))+'</a></div></article>'}
var COLL={general:'/collections/all',party:'/collections/party-dresses',winter:'/collections/girls-clothes-0-3-years-winter',best:'/collections/party-dresses'};
function MORE(){return MODE==='general'?link(COLL.general):MODE==='best'?link(COLL.best):BASE+(MODE==='party'?'party/':'winter/')+location.search}
function allLink(){return'<a href="'+link(COLL[MODE])+'">'+esc(t('r_all'))+'</a>'}
function results(){document.body.classList.add('qdone');ev('QuizComplete',ANS);clearChips();busy=true;chat.dataset.done=1;load();
 bot(esc(NAME?t('r_thinkN',{n:NAME}):t('r_think'))).then(function(){return POOL.lists}).then(function(r){return vidScan(r).then(function(){return r})}).then(function(r){
  if(r.every(function(z){return!z})){return bot(esc(t('r_fail'))+' '+allLink()+'.').then(done)}
  var order=r,prim=1,re=sizeRe(ANS.size),seen={},seenT={},list=[];
  if(MODE==='general'){var P=r[0],X=r[1],W=r[2],K=r[3];if(ANS.occ==='gxmas'){order=[X,P,W,K]}else if(ANS.occ==='gcozy'){order=[W,K,X,P];prim=2}else if(ANS.occ==='ggift'){order=[P,X,K,W];prim=4}else{order=[P,X,W,K]}}
  order.forEach(function(arr,pi){(arr||[]).forEach(function(x){var tk=x.t.toLowerCase();if(seen[x.h]||seenT[tk])return;var fit=x.vs.filter(function(v){return re.test(sizeOf(v,x.p))});if(!fit.length)return;seen[x.h]=1;seenT[tk]=1;list.push({x:x,fit:fit[0],sc:score(x)+(pi<prim?(MODE==='general'?20:1):0)})})});
  if(ANS.type&&ANS.type!=='any'&&TYPE_RE[ANS.type]){var l2=list.filter(function(m){return TYPE_RE[ANS.type].test(m.x.t+' '+m.x.tags)});if(l2.length)list=l2}
  list.sort(function(a,b){return b.sc-a.sc});
  var B={lo:[0,bLO()],mid:[bLO(),bHI()],hi:[bHI(),1e9],any:[0,1e9]}[ANS.bud]||[0,1e9];function pr(m){return parseFloat(m.fit.price)}
  var top=list.filter(function(m){return pr(m)>=B[0]&&pr(m)<=B[1]}).slice(0,2);
  if(ANS.bud!=='any'&&ANS.bud!=='hi'){var up=list.filter(function(m){return pr(m)>B[1]&&top.indexOf(m)<0}).sort(function(a,b){return pr(a)-pr(b)})[0];if(up){up.treat=1;top.push(up)}}
  list.forEach(function(m){if(top.length<3&&top.indexOf(m)<0)top.push(m)});
  if(!top.length){return bot(esc(t('r_none2'))+' '+allLink()+'.').then(done)}
  return bot(esc(t(MODE==='party'?'r_made':'r_made2',{n:top.length}))).then(function(){return bot('<div class="res">'+top.map(cardHtml).join('')+'</div>','wide')}).then(function(tt){
   tt.querySelectorAll('.card').forEach(function(c,i){var sel=c.querySelector('select'),b=c.querySelector('.buy'),p=c.querySelector('.price'),x=top[i].x;sel.addEventListener('change',function(){b.href=buy(sel.value);var v=x.vs.filter(function(v){return String(v.id)===sel.value})[0];if(v)p.innerHTML=pp(v.price)});b.addEventListener('click',function(e){e.preventDefault();ev('QuizAddToBag',{h:x.h});var v=x.vs.filter(function(v){return String(v.id)===sel.value})[0]||{};addBag({id:sel.value,t:x.t,sz:(v.title||'').replace(/ \/ /g,' · '),pr:v.price});});
    if(NOVID[x.h])return;jget(SHOP+'/products/'+x.h+'.js?country='+COUNTRY).then(function(d){var vid=(d.media||[]).filter(function(q){return q.media_type==='video'})[0];if(!vid)return;var src=(vid.sources||[]).filter(function(z){return z.format==='mp4'&&/SD-480/.test(z.url)})[0]||(vid.sources||[]).filter(function(z){return z.format==='mp4'})[0];if(!src)return;var ph=c.querySelector('.ph'),v=document.createElement('video');v.src=src.url;v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.poster=img(top[i].x.imgs[0],600);v.className='vid';ph.insertBefore(v,ph.firstChild);var q=v.play();if(q&&q.catch)q.catch(function(){})}).catch(function(){})});
   var rw=tt.closest('.row')||tt;chat.dataset.hold=1;setTimeout(function(){chat.scrollTo({top:Math.max(rw.offsetTop-chat.offsetTop-6,0),behavior:'smooth'})},200);return bot(esc(etaText()+' '+t('exch')))}).then(done)}).catch(function(){bot(esc(t('err'))+' '+allLink()+'.').then(done)})}
var BAG=[];
function addBag(it){BAG.push(it);var tot=BAG.reduce(function(a,b){return a+parseFloat(b.pr||0)},0);
 var rv=RV[1+(BAG.length%(RV.length-1))];
 var html='<div class="bagbox"><b>'+esc(t('bag'))+'</b>'+BAG.map(function(b){return'<div class="bl"><span>'+esc(b.t)+'<small>'+esc(b.sz)+'</small></span><em>'+pp(b.pr)+'</em></div>'}).join('')+'<div class="bl tot"><span>'+esc(t('sub'))+'</span><em>'+pp(tot)+'</em></div>'+(KIDS?'':'<div class="bq">&#9733;&#9733;&#9733;&#9733;&#9733; &ldquo;'+esc(rv[0])+'&rdquo; <small>'+esc(rv[1])+'</small></div>')+'<div class="bn">'+esc(ZONE?t('bag_note'):t('bag_note2'))+'</div><a class="buy go" href="'+buy(BAG.map(function(b){return b.id}))+'">'+esc(t('go'))+'</a></div>';
 clearChips();busy=true;delete chat.dataset.hold;bot(esc(t('bag_add'))).then(function(){return bot(html,'wide')}).then(function(tt){var a=tt.querySelector('.go');if(a)a.addEventListener('click',function(){a.textContent=t('opening');ev('QuizCheckout',{n:BAG.length})});busy=false;chips([['__more',t(MODE==='party'?'more':'more2')],['__reset',t('reset')]]);scroll();setTimeout(function(){var g=tt.querySelector('.go');if(g)g.scrollIntoView({behavior:'smooth',block:'center'})},450)})}
function rebuyLinks(){chat.querySelectorAll('a.buy').forEach(function(a){var h=a.getAttribute('href')||'';if(h.indexOf('/cart/')>-1&&h.indexOf('discount=')<0)a.setAttribute('href',h+(h.indexOf('?')>-1?'&':'?')+'discount='+CODE)})}
function done(){busy=false;var c=[['__more',t(MODE==='party'?'seemore':MODE==='winter'?'seemore_w':'seemore_b')],['__reset',t('reset')]];if(false&&!COUPON&&chat.querySelector('.res'))c.unshift(['__coupon',t('cp_btn')]);chips(c);scroll()}
function reset(){BAG.length=0;chat.dataset.hold='';document.body.classList.remove('qdone');ANS={};I=0;chat.innerHTML='';chat.dataset.hi='';chat.dataset.done='';chat.dataset.st='';CTRYMODE=false;buildSteps();ask()}
var RV=[['Trusted by 100,000+ families in 60+ countries',''],['It was Perfect! My daughter and I are both obsessed with the dress.','Diana R.'],['The dress fits perfectly! It suits my baby\'s fairy theme first birthday party!','Myla V.'],['Excellent experience with customer service and beautiful dresses purchased.','Tolu T.'],['Fast delivery and beautiful combo. Quality is good and colours are like on the pictures.','Marie M.'],['Absolutely Fantastic in Quality and Appearance.','Victoria S.']];

/* ===== faixa de regiao, idioma e textos fixos ===== */
function renderStrip(){var s=$('#rvtop');if(!s)return;var cc=GEO.cc&&GEO.cc!=='XX'?GEO.cc:null;
 var nm=cc?(cc==='US'&&LANG==='en'?'U.S.':cname()):'';
 s.className='geo';s.innerHTML=(cc?flag(cc,24):'')+'<span>'+esc(cc?t('geobar',{c:nm}):t('geobar0'))+'</span>';
 var tr=$('.trust .txt span');if(tr)tr.textContent=GEO.cc&&GEO.cc!=='XX'?proofLine():t('trust_s')}
document.addEventListener('click',function(){var m=$('#gm');if(m&&!m.hidden)m.hidden=true});
function applyLang(l){LANG=l;setLoc();document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(function(e){e.textContent=t(e.getAttribute('data-i'))});
 if(inp)inp.placeholder=t('ph');var bk=$('#back');if(bk)bk.setAttribute('aria-label',t('back'));setStatus(t('ai'));renderStrip();prog()}
function switchLang(l){if(l===LANG)return;applyLang(l);buildSteps();NAMES=null;
 if(chat.dataset.done||!chat.dataset.hi)return;
 if(I===0&&!ANS.occ&&!chat.querySelector('.msg.me')){reset();return}
 if(!busy&&opts.dataset.on&&STEPS[I]&&!CTRYMODE){chips(STEPS[I].o())}}
inp&&inp.addEventListener('focus',function(){document.body.classList.add('kb')});inp&&inp.addEventListener('blur',function(){setTimeout(function(){document.body.classList.remove('kb')},150)});
var bkb=$('#back');if(bkb)bkb.addEventListener('click',goBack);

/* ===== deteccao por IP (GeoJS, gratis) com limite de tempo ===== */
function getGeo(){return new Promise(function(res){
 var qc=(qs.get('country')||'').toUpperCase();if(/^[A-Z]{2}$/.test(qc)){res({cc:qc,city:qs.get('city')||null});return}
 try{var c=JSON.parse(sessionStorage.getItem('tl_geo')||'null');if(c&&c.cc){res(c);return}}catch(e){}
 var fin=false,tm=setTimeout(function(){if(!fin){fin=true;res(null)}},1800);
 fetch('https://get.geojs.io/v1/ip/geo.json').then(function(r){return r.json()}).then(function(j){if(fin)return;fin=true;clearTimeout(tm);if(j&&/^[A-Z]{2}$/.test(j.country_code||'')){var o={cc:j.country_code,city:j.city||null};try{sessionStorage.setItem('tl_geo',JSON.stringify(o))}catch(e){}res(o)}else res(null)}).catch(function(){if(!fin){fin=true;clearTimeout(tm);res(null)}})})}
function getStats(){if(KIDS)return Promise.resolve(null);return fetch(BASE+'assets/stats.json?v=1').then(function(r){return r.json()}).catch(function(){return null})}
function init(){
 document.querySelectorAll('a[data-shop]').forEach(function(a){a.href=SHOP+a.getAttribute('data-shop')+'?'+track()});
 Promise.all([getGeo(),getStats()]).then(function(r){var g=r[0];STATS=r[1];
  if(g&&g.cc){GEO.city=g.city;setRegion(g.cc)}
  else{var rg=((navigator.languages&&navigator.languages[0])||navigator.language||'').split('-')[1];if(rg&&/^[A-Za-z]{2}$/.test(rg)&&(MAINC.indexOf(rg.toUpperCase())>-1||EUROPE.indexOf(rg.toUpperCase())>-1)){GEO.guess=true;setRegion(rg.toUpperCase())}}
  var sl=null;try{sl=localStorage.getItem('tl_lang')}catch(e){}
  var ql=(qs.get('lang')||'').toLowerCase();
  if(langOK(ql)){LANG=ql;LANGMANUAL=true}else if(sl&&langOK(sl)){LANG=sl;LANGMANUAL=true}else LANG=pickLang(GEO.cc);
  applyLang(LANG);buildSteps();load();ask()})}
init();
fz('chat_inicio');
})();
