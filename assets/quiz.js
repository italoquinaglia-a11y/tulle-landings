(function(){
var SHOP='https://tulleluce.com',qs=new URLSearchParams(location.search),COUNTRY=(qs.get('country')||'US').toUpperCase();
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function img(src,w){if(!src)return'';src=src.replace(/^\/\//,'https://');return src.replace(/(\.\w+)(\?|$)/,'_'+w+'x$1$2')}
function money(v){return'$'+Number(v).toFixed(2)}
function track(){var t=new URLSearchParams();['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'].forEach(function(k){if(qs.get(k))t.set(k,qs.get(k))});
 if(!t.get('utm_source'))t.set('utm_source','landing');if(!t.get('utm_medium'))t.set('utm_medium','lp');if(!t.get('utm_campaign'))t.set('utm_campaign','quiz');if(!t.get('utm_content'))t.set('utm_content','quiz');return t.toString()}
function buy(id){var ids=(id instanceof Array)?id:[id],q={};ids.forEach(function(i){q[i]=(q[i]||0)+1});var u=SHOP+'/cart/'+Object.keys(q).map(function(i){return i+':'+q[i]}).join(',')+'?'+track();if(ANS.ctry&&CN[ANS.ctry])u+='&checkout[shipping_address][country]='+encodeURIComponent(CN[ANS.ctry]);if(ANS.zip&&ANS.zip!=='skip')u+='&checkout[shipping_address][zip]='+encodeURIComponent(ANS.zip);
 ['occ','when','size','style','bud'].forEach(function(k){if(ANS[k])u+='&attributes[quiz_'+k+']='+encodeURIComponent(ANS[k])});if(ANS.express)u+='&attributes[quiz_express]=yes';return u}
function pageUrl(h){return SHOP+'/products/'+h+'?'+track()}
function jget(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function ev(n,d){try{if(window.fbq)window.fbq('trackCustom',n,d||{})}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push({event:n,quiz:d||{}})}catch(e){}}
function addBiz(n){var d=new Date();var c=0;while(c<n){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)c++}return d}
function fmt(d){return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
document.querySelectorAll('a[data-shop]').forEach(function(a){a.href=SHOP+a.getAttribute('data-shop')+'?'+track()});

var STEPS=[
 {k:'occ',q:"What is the occasion?",o:[['first','First birthday'],['bday','Birthday party'],['wedding','Flower girl or wedding'],['holiday','Holiday or photo shoot']]},
 {k:'when',q:'Lovely! When is the big day?',o:[['soon','In the next 2 weeks'],['mid','In 2 to 4 weeks'],['far','More than a month away'],['none','No date yet']]},
 {k:'size',q:'What size does she wear? You can tap one, or just type her height or age, like "34 in", "90 cm" or "18 months".',o:[['6-12','6-12 months'],['12-18','12-18 months'],['18-24','18-24 months'],['2-3','2-3 years'],['3-6','3-6 years']]},
 {k:'style',q:'What look do you love?',o:[['tulle','Soft tulle and princess'],['lace','Lace and classic'],['floral','Flowers and bows'],['any','Surprise me']]},
 {k:'bud',q:'Last one. What feels right for her dress? Tap one, or type a number like "$50". I will also show one special pick just above it.',o:[['lo','Up to $40'],['mid','$40 to $60'],['hi','$60 and up'],['any','Show me everything']]},
 {k:'ctry',q:'Almost there! Where are we shipping to? It lets me show the right prices and delivery dates.',o:[['US','United States'],['CA','Canada'],['GB','United Kingdom'],['AU','Australia'],['XX','Somewhere else']]},
 {k:'zip',q:'And her ZIP or postal code? I will fill it in at checkout for you. You can skip this.',o:[['skip','Skip for now']]}
];
var CN={US:'United States',CA:'Canada',GB:'United Kingdom',AU:'Australia'};
var ZIPRE={US:/^\d{5}(-\d{4})?$/,CA:/^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/,GB:/^[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2}$/,AU:/^\d{4}$/};
function parseZip(t,c){t=t.trim().toUpperCase();var re=ZIPRE[c];if(re)return re.test(t)?t:null;return/^[A-Z0-9 -]{3,10}$/.test(t)?t:null}
function parseCtry(t){if(/united states|usa|\bus\b|america/i.test(t))return'US';if(/canada/i.test(t))return'CA';if(/united kingdom|\buk\b|england|scotland|wales|britain/i.test(t))return'GB';if(/australia/i.test(t))return'AU';return null}
var KW={tulle:/tulle|princess|ball|puffy|fluffy|tutu|gauze|mesh|sparkle|sequin/i,lace:/lace|vintage|classic|elegant|satin|pearl|embroider/i,floral:/flower|floral|bow|rose|butterfly|ruffle|petal/i};
var ANS={},I=0,POOL=null,busy=false,chat=$('#chat'),opts=$('#opts'),form=$('#cform'),inp=$('#cin');

function scroll(){if(chat.dataset.hold)return;var go=function(){chat.scrollTo({top:chat.scrollHeight,behavior:'smooth'})};requestAnimationFrame(go);setTimeout(go,300);setTimeout(go,900)}
var AV='<span class="av"><img src="../assets/manu.jpg" alt=""></span>';
function setStatus(t){var e=$('#cstat');if(e)e.textContent=t;var e2=$('#cstat');if(e2)e2.className=/typing/.test(t)?'on':''}
function bot(html,cls){return new Promise(function(res){var plain=html.replace(/<[^>]+>/g,'');var d=cls==='wide'?350:Math.min(500+plain.length*16,1900);
 var row=document.createElement('div');row.className='row';row.innerHTML=(cls==='wide'?'':AV)+'<div class="msg bot typing"><i></i><i></i><i></i></div>';chat.appendChild(row);setStatus('Typing...');scroll();
 setTimeout(function(){var m=row.querySelector('.msg');m.className='msg bot'+(cls?' '+cls:'');m.innerHTML=html;if(cls==='wide')row.className='row wide';setStatus('AI assistant');scroll();res(m)},d)})}
function heroShow(){load();return POOL.party.then(function(l){if(!l)return;var c=l.filter(function(x){return/tulle|flower|butterfly|princess|ball|sparkl|bow|ruffle/i.test(x.t)}).concat(l).filter(function(x,i,a){return a.indexOf(x)===i}).slice(0,14);
 return Promise.all(c.map(function(x){return jget(SHOP+'/products/'+x.h+'.js?country='+COUNTRY).then(function(d){var vid=(d.media||[]).filter(function(q){return q.media_type==='video'})[0];if(!vid)return null;var src=(vid.sources||[]).filter(function(z){return z.format==='mp4'&&/SD-480/.test(z.url)})[0]||(vid.sources||[]).filter(function(z){return z.format==='mp4'})[0];return src?{x:x,src:src.url,price:d.price/100}:null}).catch(function(){return null})})).then(function(r){r=r.filter(Boolean).slice(0,6);if(!r.length)return;var h=document.createElement('div');h.className='hero';h.id='hero';
  h.innerHTML='<div class="hrow">'+r.map(function(m){return'<a class="hv" href="'+pageUrl(m.x.h)+'" target="_blank" rel="noopener"><video src="'+m.src+'" poster="'+img(m.x.imgs[0],400)+'" muted loop autoplay playsinline></video></a>'}).join('')+'</div>';return h})}).catch(function(){return null})}
function heroHide(){}
function goBack(){if(busy||I<=0||chat.dataset.done)return;I--;ask()}
function me(txt){var m=document.createElement('div');m.className='msg me';m.textContent=txt;chat.appendChild(m);scroll()}
function chips(list){opts.innerHTML=list.map(function(o){return'<button class="qr" data-v="'+esc(o[0])+'">'+esc(o[1])+'</button>'}).join('');opts.dataset.on=1;scroll()}
function clearChips(){opts.innerHTML='';opts.dataset.on=''}

function prog(){var f=$('#pbar i'),t=$('#pnum'),bk=$('#back');if(f)f.style.width=(Math.min(I,5)/5*100)+'%';if(t)t.textContent=I<5?(I+1)+' of 5':(I<STEPS.length?'Almost done':'Done');if(bk)bk.style.visibility=(I>0&&!chat.dataset.done)?'visible':'hidden'}
function ask(){var s=STEPS[I];prog();busy=true;clearChips();var p=Promise.resolve();if(I===0&&!chat.dataset.hi){chat.dataset.hi=1;p=heroShow().then(function(h){return bot("Hi, I'm Manu's virtual assistant here at Tulle Luce. I'll help you find her perfect dress in about a minute.").then(function(){if(!h)return;var row=document.createElement('div');row.className='row wide hrowwrap';row.appendChild(h);chat.appendChild(row);h.querySelectorAll('video').forEach(function(v){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})});scroll()})})}p.then(function(){return bot(esc(s.q))}).then(function(){chips(s.o);busy=false})}
function answer(v,label){if(busy)return;heroHide();var s=STEPS[I];ANS[s.k]=v;me(label);ev('QuizStep',{step:s.k,value:v});if(!chat.dataset.st){chat.dataset.st=1;ev('QuizStart',{})}
 var AK={occ:{first:'A first birthday! Such a special day.',bday:'A birthday party, how fun!',wedding:'Aww, a flower girl! So sweet.',holiday:'Photos in a pretty dress, love it.'},when:{soon:'Soon! Express shipping takes 7 to 10 business days. If you order today, it should arrive '+fmt(addBiz(7))+' to '+fmt(addBiz(10))+'. You choose Express at checkout. Standard shipping is free and takes about 14 business days.',mid:'Perfect, plenty of time to choose.',far:'Great, you have lots of time.',none:'No rush, then.'},size:null,style:null,ctry:{US:'Great, shipping to the United States.',CA:'Great, shipping to Canada.',GB:'Great, shipping to the United Kingdom.',AU:'Great, shipping to Australia.',XX:'Got it. The exact delivery options and price show at checkout.'}};
 var ack=AK[s.k];ack=ack&&typeof ack==='object'?ack[v]:ack;
 if(I<STEPS.length-1){I++;clearChips();busy=true;(ack?bot(esc(ack)):Promise.resolve()).then(function(){return null}).then(function(){ask()})}else results()}
opts.addEventListener('click',function(e){var b=e.target.closest('.qr');if(!b)return;if(b.dataset.v==='__reset'){reset();return}if(b.dataset.v==='__more'){if(BAG.length){var rs=chat.querySelector('.res');if(rs){rs.scrollIntoView({behavior:'smooth',block:'start'});return}}location.href='../party/'+location.search;return}answer(b.dataset.v,b.textContent)});

/* typed text */
function parseSize(t){var m;if(m=t.match(/(\d+(?:\.\d+)?)\s*(?:in|inch|inches|")/i)){return cmSize(parseFloat(m[1])*2.54)}if(m=t.match(/(\d+(?:\.\d+)?)\s*cm/i))return cmSize(parseFloat(m[1]));
 if(m=t.match(/(\d+)\s*(?:months?|mos?|m)\b/i)){var n=+m[1];return n<=12?'6-12':n<=18?'12-18':n<=24?'18-24':n<=36?'2-3':'3-6'}
 if(m=t.match(/(\d+)\s*(?:years?|yrs?|y)\b/i)){var y=+m[1];return y<=1?'12-18':y===2?'2-3':y<=2?'2-3':'3-6'}return null}
function cmSize(c){return c<=85?'6-12':c<=95?'12-18':c<=105?'2-3':'3-6'}
function parseBud(t){var m=t.match(/(\d+)/);if(!m)return/any|all|everything/i.test(t)?'any':null;var n=+m[1];return n<=40?'lo':n<=60?'mid':'hi'}
function helpReply(t){if(/hurry|rush|asap|urgent|fast|quick|need it by|in time|express/i.test(t)){ANS.express=1;return'In a hurry? Express shipping takes 7 to 10 business days. If you order today, it should arrive '+fmt(addBiz(7))+' to '+fmt(addBiz(10))+'. You choose Express at checkout, where the exact price is shown for your address.'}
 if(/ship|deliver|arrive|when.*get|time/i.test(t))return'Standard shipping is free and takes about 14 business days. Express, chosen at checkout, takes 7 to 10 business days.';
 if(/return|exchange|refund|fit/i.test(t))return'Not the right fit? Contact us within 30 days of delivery to discuss your refund or exchange options.';
 if(/size|measure|height|small|big|large/i.test(t))return'Our sizes follow height: 6-12 months is about 31 in (80 cm), 12-18 months about 35 in (90 cm), 2-3 years about 39 in (100 cm) and 3-4 years about 43 in (110 cm). If she is between sizes, choose the bigger one.';
 if(/real|legit|trust|scam|review/i.test(t))return'Tulle Luce has shipped to families in 60+ countries, and every review on this page is from a verified purchase.';
 return null}
form.addEventListener('submit',function(e){e.preventDefault();var t=inp.value.trim();if(!t||busy)return;inp.value='';
 if(I>=STEPS.length||chat.dataset.done){me(t);var r=helpReply(t);bot(esc(r||'I can help with sizes, delivery and returns. Tap an option below to keep going.'));return}
 var s=STEPS[I],v=null;
 if(s.k==='size')v=parseSize(t);else if(s.k==='bud')v=parseBud(t);
 else if(s.k==='ctry'){v=parseCtry(t);if(!v&&/^\d{5}(-\d{4})?$/.test(t)){ANS.zip=t;v='US'}if(!v&&/^[a-z ]{3,}$/i.test(t))v='XX'}
 else if(s.k==='zip'){if(/^skip/i.test(t)){v='skip'}else{var z=parseZip(t,ANS.ctry);if(!z){me(t);bot('That ZIP or postal code does not look right. Please check it, or tap Skip for now.');return}v=z}}
 if(!v){s.o.forEach(function(o){if(!v&&t.toLowerCase().indexOf(o[1].toLowerCase().split(' ')[0])>-1)v=o[0]})}
 if(v){var lab=(s.o.filter(function(o){return o[0]===v})[0]||[0,t])[1];answer(v,t+(lab!==t?'  ('+lab+')':''));return}
 me(t);var r2=helpReply(t);bot(esc((r2?r2+' ':'')+'Now, '+s.q.split('? ')[0].replace(/^Hi!.*?\. /,'').toLowerCase().replace(/^./,function(c){return c})+'?'))});

/* data */
var EX=/bodysuit|\bbody\b|\bshoe|boot|sneaker|slipper|cap\b|hat\b|headband|pajama|sock|bag\b/i;
function sizeOf(v,p){var names=p.options.map(function(o){return o.name.toLowerCase()});var i=names.indexOf('size');var k=i>-1?'option'+(i+1):'option1';return v[k]||v.title}
function prep(p){var vs=p.variants.filter(function(v){return v.available});if(!vs.length)return null;return{h:p.handle,t:p.title,imgs:p.images.map(function(i){return i.src}),vs:vs,p:p,tags:(p.tags||[]).join(' ')}}
function load(){if(POOL)return;POOL={};
 function col(c,f){return jget(SHOP+'/collections/'+c+'/products.json?limit=250&country='+COUNTRY).then(function(j){var l=j.products.map(prep).filter(Boolean).filter(function(x){return!EX.test(x.t)});return f?l.filter(f):l}).catch(function(){return null})}
 POOL.baby=col('dress-baby-0-24-months');POOL.party=col('party-dresses');POOL.winter=col('girls-clothes-0-3-years-winter',function(x){return/dress/i.test(x.t)})}
function sizeRe(k){return k==='6-12'?/^(6-12|6-9|9-12)|\b(6-12|6-9|9-12) ?m/i:k==='12-18'?/12-18/i:k==='18-24'?/18-24/i:k==='2-3'?/^2-3/i:/^(3-4|4-5|5-6|3 |4 |5 |6 )/i}
function etaText(){var a=addBiz(7),b=addBiz(10),w=ANS.when;
 if(w==='soon')return'Your party is close, so choose Express at checkout and order today. Express arrives '+fmt(a)+' to '+fmt(b)+'. If your date is before that, it may not arrive in time.';
 if(w==='mid')return'You have time. Order within the next few days with Express (arrives '+fmt(a)+' to '+fmt(b)+') or Standard (about 14 business days).';
 if(w==='far')return'Plenty of time. Free standard shipping arrives in about 14 business days.';
 return'Express arrives '+fmt(a)+' to '+fmt(b)+'. Free standard shipping takes about 14 business days.'}
var VID={};
function vidScan(r){var re=sizeRe(ANS.size),items=[];r.forEach(function(arr){(arr||[]).filter(function(x){return x.vs.some(function(v){return re.test(sizeOf(v,x.p))})}).slice(0,24).forEach(function(x){if(!(x.h in VID))items.push(x)})});return Promise.all(items.map(function(x){return jget(SHOP+'/products/'+x.h+'.js?country='+COUNTRY).then(function(d){VID[x.h]=(d.media||[]).some(function(q){return q.media_type==='video'})?1:0}).catch(function(){VID[x.h]=0})}))}
function score(x){var s=VID[x.h]?4:0;t=x.t+' '+x.tags;if(ANS.style&&KW[ANS.style]&&KW[ANS.style].test(t))s+=3;
 if(ANS.occ==='first'&&/birthday|1st|first|cake/i.test(t))s+=2;if(ANS.occ==='wedding'&&/wedding|flower girl|formal|party/i.test(t))s+=2;if(ANS.occ==='holiday'&&/christmas|holiday|winter|velvet|red|plaid/i.test(t))s+=2;if(ANS.occ==='bday'&&/birthday|party/i.test(t))s+=2;return s}
function cardHtml(m,i){var x=m.x;return'<article class="card"><a class="ph" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener"><img src="'+img(x.imgs[0],600)+'" alt="'+esc(x.t)+'">'+(m.treat?'<span class="tag">A special pick</span>':i===0?'<span class="tag">Top pick</span>':'')+'</a><div class="info"><h3>'+esc(x.t)+'</h3><div class="price">'+money(m.fit.price)+'</div><select class="size" aria-label="Size">'+x.vs.map(function(v){return'<option value="'+v.id+'"'+(v.id===m.fit.id?' selected':'')+'>'+esc(v.title.replace(/ \/ /g,' · '))+'</option>'}).join('')+'</select><a class="buy" href="'+buy(m.fit.id)+'">Add to bag</a><a class="more" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener">See details &amp; photos</a></div></article>'}
function results(){document.body.classList.add('qdone');ev('QuizComplete',ANS);clearChips();busy=true;chat.dataset.done=1;load();
 bot('Thank you! Let me find the best dresses for her…').then(function(){return Promise.all([POOL.baby,POOL.party,POOL.winter])}).then(function(r){return vidScan(r).then(function(){return r})}).then(function(r){
  if(!r[0]&&!r[1]&&!r[2]){return bot('Sorry, I could not load the dresses just now. <a href="'+SHOP+'/collections/dress-baby-0-24-months?'+track()+'">See the full collection</a>.').then(done)}
  var big=(ANS.size==='2-3'||ANS.size==='3-6'),order=big?[r[1],r[0],r[2]]:[r[0],r[1],r[2]],re=sizeRe(ANS.size),seen={},seenT={},list=[];
  order.forEach(function(arr,pi){(arr||[]).forEach(function(x){var tk=x.t.toLowerCase();if(seen[x.h]||seenT[tk])return;var fit=x.vs.filter(function(v){return re.test(sizeOf(v,x.p))});if(!fit.length)return;seen[x.h]=1;seenT[tk]=1;list.push({x:x,fit:fit[0],sc:score(x)+(pi===0?1:0)})})});
  list.sort(function(a,b){return b.sc-a.sc});
  var B={lo:[0,40],mid:[40,60],hi:[60,9999],any:[0,9999]}[ANS.bud]||[0,9999];function pr(m){return parseFloat(m.fit.price)}
  var top=list.filter(function(m){return pr(m)>=B[0]&&pr(m)<=B[1]}).slice(0,2);
  if(ANS.bud!=='any'&&ANS.bud!=='hi'){var up=list.filter(function(m){return pr(m)>B[1]&&top.indexOf(m)<0}).sort(function(a,b){return pr(a)-pr(b)})[0];if(up){up.treat=1;top.push(up)}}
  list.forEach(function(m){if(top.length<3&&top.indexOf(m)<0)top.push(m)});
  if(!top.length){return bot('I could not find a dress in that size in stock right now. Try the next size up, or <a href="'+SHOP+'/collections/dress-baby-0-24-months?'+track()+'">see the full collection</a>.').then(done)}
  return bot('Made for her moment. Here are '+top.length+' dresses I picked just for her.').then(function(){return bot('<div class="res">'+top.map(cardHtml).join('')+'</div>','wide')}).then(function(t){
   t.querySelectorAll('.card').forEach(function(c,i){var sel=c.querySelector('select'),b=c.querySelector('.buy'),p=c.querySelector('.price'),x=top[i].x;sel.addEventListener('change',function(){b.href=buy(sel.value);var v=x.vs.filter(function(v){return String(v.id)===sel.value})[0];if(v)p.textContent=money(v.price)});b.addEventListener('click',function(e){e.preventDefault();ev('QuizAddToBag',{h:x.h});var v=x.vs.filter(function(v){return String(v.id)===sel.value})[0]||{};addBag({id:sel.value,t:x.t,sz:(v.title||'').replace(/ \/ /g,' · '),pr:v.price});});
    jget(SHOP+'/products/'+x.h+'.js?country='+COUNTRY).then(function(d){var vid=(d.media||[]).filter(function(q){return q.media_type==='video'})[0];if(!vid)return;var src=(vid.sources||[]).filter(function(z){return z.format==='mp4'&&/SD-480/.test(z.url)})[0]||(vid.sources||[]).filter(function(z){return z.format==='mp4'})[0];if(!src)return;var ph=c.querySelector('.ph'),v=document.createElement('video');v.src=src.url;v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.poster=img(top[i].x.imgs[0],600);v.className='vid';ph.insertBefore(v,ph.firstChild);var q=v.play();if(q&&q.catch)q.catch(function(){})}).catch(function(){})});
   var rw=t.closest('.row')||t;chat.dataset.hold=1;setTimeout(function(){chat.scrollTo({top:Math.max(rw.offsetTop-chat.offsetTop-6,0),behavior:'smooth'})},200);return bot(esc(etaText()+' Not the right fit? You have 30 days to exchange.'))}).then(done)}).catch(function(){bot('Sorry, something went wrong. <a href="'+SHOP+'/collections/dress-baby-0-24-months?'+track()+'">See the full collection</a>.').then(done)})}
var BAG=[];
function addBag(it){BAG.push(it);var tot=BAG.reduce(function(a,b){return a+parseFloat(b.pr||0)},0);
 var rv=RV[1+(BAG.length%(RV.length-1))];
 var html='<div class="bagbox"><b>Your bag</b>'+BAG.map(function(b){return'<div class="bl"><span>'+esc(b.t)+'<small>'+esc(b.sz)+'</small></span><em>'+money(b.pr)+'</em></div>'}).join('')+'<div class="bl tot"><span>Subtotal</span><em>'+money(tot)+'</em></div><div class="bq">&#9733;&#9733;&#9733;&#9733;&#9733; &ldquo;'+esc(rv[0])+'&rdquo; <small>'+esc(rv[1])+'</small></div><div class="bn">Free standard shipping (about 14 business days) &middot; Express (7 to 10 business days) at checkout &middot; 30-day exchanges</div><a class="buy go" href="'+buy(BAG.map(function(b){return b.id}))+'">Continue to checkout</a></div>';
 clearChips();busy=true;bot('Added! Here is your bag.').then(function(){return bot(html,'wide')}).then(function(t){var a=t.querySelector('.go');if(a)a.addEventListener('click',function(){a.textContent='Opening checkout...';ev('QuizCheckout',{n:BAG.length})});busy=false;chips([['__more','Add another dress'],['__reset','Start over']]);scroll()})}
function done(){busy=false;chips([['__more','See more dresses'],['__reset','Start over']]);scroll()}
function reset(){chat.dataset.hold='';document.body.classList.remove('qdone');ANS={};I=0;chat.innerHTML='';chat.dataset.hi='';chat.dataset.done='';chat.dataset.st='';ask()}
var RV=[['Trusted by 100,000+ families in 60+ countries',''],['It was Perfect! My daughter and I are both obsessed with the dress.','Diana R.'],['The dress fits perfectly! It suits my baby\'s fairy theme first birthday party!','Myla V.'],['Excellent experience with customer service and beautiful dresses purchased.','Tolu T.'],['Fast delivery and beautiful combo. Quality is good and colours are like on the pictures.','Marie M.'],['Absolutely Fantastic in Quality and Appearance.','Victoria S.']],ri=0,rt=$('#rvtop');
function showRv(){if(!rt)return;var r=RV[ri%RV.length];rt.style.opacity=0;setTimeout(function(){rt.innerHTML=r[1]?'<span class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</span> &ldquo;'+esc(r[0])+'&rdquo; <small>'+esc(r[1])+'</small>':'<span class="st">&#9733;</span> '+esc(r[0]);rt.style.opacity=1;ri++},250)}
showRv();
inp.addEventListener('focus',function(){document.body.classList.add('kb')});inp.addEventListener('blur',function(){setTimeout(function(){document.body.classList.remove('kb')},150)});
var bk=$('#back');if(bk)bk.addEventListener('click',goBack);load();ask();
})();
