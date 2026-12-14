(function(){
var SHOP='https://tulleluce.com',qs=new URLSearchParams(location.search),COUNTRY=(qs.get('country')||'US').toUpperCase();
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function img(src,w){if(!src)return'';src=src.replace(/^\/\//,'https://');return src.replace(/(\.\w+)(\?|$)/,'_'+w+'x$1$2')}
function money(v){return'$'+Number(v).toFixed(2)}
function track(){var t=new URLSearchParams();['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'].forEach(function(k){if(qs.get(k))t.set(k,qs.get(k))});
 if(!t.get('utm_source'))t.set('utm_source','landing');if(!t.get('utm_medium'))t.set('utm_medium','lp');if(!t.get('utm_campaign'))t.set('utm_campaign','quiz');if(!t.get('utm_content'))t.set('utm_content','quiz');return t.toString()}
function buy(id){return SHOP+'/cart/'+id+':1?'+track()}
function pageUrl(h){return SHOP+'/products/'+h+'?'+track()}
function jget(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function ev(n,d){try{if(window.fbq)window.fbq('trackCustom',n,d||{})}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push({event:n,quiz:d||{}})}catch(e){}}
function addBiz(n,from){var d=new Date(from||Date.now());var c=0;while(c<n){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)c++}return d}
function fmt(d){return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
document.querySelectorAll('a[data-shop]').forEach(function(a){a.href=SHOP+a.getAttribute('data-shop')+'?'+track()});

var STEPS=[
 {k:'occ',q:'What is the occasion?',s:'This helps us pick the right kind of dress.',o:[['first','First birthday'],['bday','Birthday party'],['wedding','Flower girl or wedding'],['holiday','Holiday or photo shoot']]},
 {k:'when',q:'When is the big day?',s:'We will show only what can reach you in time.',o:[['soon','In the next 2 weeks'],['mid','In 2 to 4 weeks'],['far','More than a month away'],['none','No date yet']]},
 {k:'size',q:'What size does she wear?',s:'Pick her age. If she is between sizes, choose the bigger one.',o:[['6-12','6-12 months'],['12-18','12-18 months'],['18-24','18-24 months'],['2-3','2-3 years'],['3-6','3-6 years']]},
 {k:'style',q:'What look do you love?',s:'Almost done.',o:[['tulle','Soft tulle and princess'],['lace','Lace and classic'],['floral','Flowers and bows'],['any','Surprise me']]},
 {k:'bud',q:'What feels right for her dress?',s:'Last question. We will also show one special pick just above it.',o:[['lo','Up to $40'],['mid','$40 to $60'],['hi','$60 and up'],['any','Show me everything']]}
];
var KW={tulle:/tulle|princess|ball|puffy|fluffy|tutu|gauze|mesh|sparkle|sequin/i,lace:/lace|vintage|classic|elegant|satin|pearl|embroider/i,floral:/flower|floral|bow|rose|butterfly|ruffle|petal/i};
var ANS={},I=0,POOL=null,root=$('#quiz');

function prog(){return'<div class="prog" aria-hidden="true"><i style="width:'+Math.round(I/STEPS.length*100)+'%"></i></div><div class="sans stp">Step '+(I+1)+' of '+STEPS.length+'</div>'}
function ask(){var s=STEPS[I];
 load();root.innerHTML='<div class="peek" id="peek"></div>'+prog()+'<h2>'+s.q+'</h2><p class="sub">'+s.s+'</p><div class="opts">'+s.o.map(function(o){return'<button class="opt-b'+(ANS[s.k]===o[0]?' on':'')+'" data-v="'+o[0]+'">'+esc(o[1])+'</button>'}).join('')+'</div>'+(s.k==='size'?'<details class="hh"><summary>Not sure of her size? Use her height</summary><p class="sans">Our sizes follow height. Measure her standing, then tap the closest range. If she is between two, choose the bigger one.</p><div class="opts">'+[['6-12','Up to 33 in (85 cm)'],['12-18','34 to 37 in (86-95 cm)'],['2-3','38 to 41 in (96-105 cm)'],['3-6','42 to 45 in (106-115 cm)']].map(function(o){return'<button class="opt-b" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div></details>':'')+(I>0?'<button class="back" id="back">&larr; Back</button>':'');
 peek();
 root.querySelectorAll('.opt-b').forEach(function(b){b.addEventListener('click',function(){ANS[s.k]=b.dataset.v;ev('QuizStep',{step:s.k,value:b.dataset.v});if(I===0&&!root.dataset.started){root.dataset.started=1;ev('QuizStart',{})}
  if(I<STEPS.length-1){I++;ask();window.scrollTo({top:0,behavior:'smooth'})}else results()})});
 var bk=$('#back');if(bk)bk.addEventListener('click',function(){I--;ask()});
}
function peek(){var el=$('#peek');if(!el||!POOL)return;Promise.all([POOL.baby,POOL.party]).then(function(r){var all=[].concat(r[0]||[],r[1]||[]),re=ANS.size?sizeRe(ANS.size):null;
 var l=all.filter(function(x){return!re||x.vs.some(function(v){return re.test(sizeOf(v,x.p))})}),seen={};l=l.filter(function(x){var k=x.t.toLowerCase();if(seen[k])return false;seen[k]=1;return true});
 if(!l.length||!$('#peek'))return;el.innerHTML='<div class="sans pk">'+l.length+' dresses ready to ship'+(ANS.size?' in her size':'')+'</div><div class="pk-row">'+l.slice(I*3,I*3+5).map(function(x){return'<img loading="lazy" src="'+img(x.imgs[0],240)+'" alt="">'}).join('')+'</div>'})}
function sizeOf(v,p){var names=p.options.map(function(o){return o.name.toLowerCase()});var i=names.indexOf('size');var k=i>-1?'option'+(i+1):'option1';return v[k]||v.title}
function prep(p){var vs=p.variants.filter(function(v){return v.available});if(!vs.length)return null;return{h:p.handle,t:p.title,imgs:p.images.map(function(i){return i.src}),vs:vs,p:p,tags:(p.tags||[]).join(' ')}}
var EX=/bodysuit|children.s body\b|\bbody\b|\bshoe|boot|sneaker|slipper|cap\b|hat\b|headband|pajama|sock|bag\b/i;
function load(){if(POOL)return;POOL={};
 POOL.baby=jget(SHOP+'/collections/dress-baby-0-24-months/products.json?limit=250&country='+COUNTRY).then(function(j){return j.products.map(prep).filter(Boolean).filter(function(x){return!EX.test(x.t)})}).catch(function(){return null});
 POOL.party=jget(SHOP+'/collections/party-dresses/products.json?limit=250&country='+COUNTRY).then(function(j){return j.products.map(prep).filter(Boolean).filter(function(x){return!EX.test(x.t)})}).catch(function(){return null});
 POOL.winter=jget(SHOP+'/collections/girls-clothes-0-3-years-winter/products.json?limit=250&country='+COUNTRY).then(function(j){return j.products.map(prep).filter(Boolean).filter(function(x){return/dress/i.test(x.t)&&!EX.test(x.t)})}).catch(function(){return null})}
function sizeRe(k){return k==='6-12'?/^(6-12|6-9|9-12)|\b(6-12|6-9|9-12) ?m/i:k==='12-18'?/12-18/i:k==='18-24'?/18-24/i:k==='2-3'?/^2-3/i:/^(3-4|4-5|5-6|3 |4 |5 |6 )/i}
function etaText(){var a=addBiz(7),b=addBiz(10),w=ANS.when;
 if(w==='soon')return{ok:true,t:'Your party is close, so choose Express at checkout and order today. Express arrives '+fmt(a)+' to '+fmt(b)+'. If your date is before that, it may not arrive in time.'};
 if(w==='mid')return{ok:true,t:'You have time. Order within the next few days with Express (arrives '+fmt(a)+' to '+fmt(b)+') or Standard (about 14 business days).'};
 if(w==='far')return{ok:true,t:'Plenty of time. Free standard shipping arrives in about 14 business days.'};
 return{ok:true,t:'Express arrives '+fmt(a)+' to '+fmt(b)+'. Free standard shipping takes about 14 business days.'}}
function score(x){var s=0,t=x.t+' '+x.tags;if(ANS.style&&KW[ANS.style]&&KW[ANS.style].test(t))s+=3;
 if(ANS.occ==='first'&&/birthday|1st|first|cake/i.test(t))s+=2;if(ANS.occ==='wedding'&&/wedding|flower girl|formal|party/i.test(t))s+=2;if(ANS.occ==='holiday'&&/christmas|holiday|winter|velvet|red|plaid/i.test(t))s+=2;if(ANS.occ==='bday'&&/birthday|party/i.test(t))s+=2;
 return s}
function results(){ev('QuizComplete',ANS);root.innerHTML='<div class="sk" style="height:260px"></div>';window.scrollTo({top:0});
 Promise.all([POOL.baby,POOL.party,POOL.winter]).then(function(r){
  if(!r[0]&&!r[1]&&!r[2]){fail();return}
  var big=(ANS.size==='2-3'||ANS.size==='3-6'),order=big?[r[1],r[0],r[2]]:[r[0],r[1],r[2]];
  var re=sizeRe(ANS.size),seen={},seenT={},list=[];
  order.forEach(function(arr,pi){(arr||[]).forEach(function(x){var tk=x.t.toLowerCase();if(seen[x.h]||seenT[tk])return;var fit=x.vs.filter(function(v){return re.test(sizeOf(v,x.p))});if(!fit.length)return;seen[x.h]=1;seenT[tk]=1;list.push({x:x,fit:fit[0],sc:score(x)+(pi===0?1:0)})})});
  list.sort(function(a,b){return b.sc-a.sc});
  var B={lo:[0,40],mid:[40,60],hi:[60,9999],any:[0,9999]}[ANS.bud]||[0,9999];
  function pr(m){return parseFloat(m.fit.price)}
  var inR=list.filter(function(m){return pr(m)>=B[0]&&pr(m)<=B[1]}),top=inR.slice(0,2);
  if(ANS.bud!=='any'&&ANS.bud!=='hi'){var up=list.filter(function(m){return pr(m)>B[1]&&top.indexOf(m)<0}).sort(function(a,b){return pr(a)-pr(b)})[0];if(up){up.treat=1;top.push(up)}}
  if(top.length<3){list.forEach(function(m){if(top.length<3&&top.indexOf(m)<0)top.push(m)})}
  if(!top.length){empty();return}
  var e=etaText(),sizeLbl=STEPS[2].o.filter(function(o){return o[0]===ANS.size})[0][1];
  root.innerHTML='<div class="eyebrow">Your matches</div><h2>Dresses for her, size '+esc(sizeLbl)+'</h2><p class="sans eta2">'+esc(e.t)+'</p><div class="res">'+top.map(function(m,i){var x=m.x;return'<article class="card"><a class="ph" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener"><img src="'+img(x.imgs[0],600)+'" alt="'+esc(x.t)+'">'+(m.treat?'<span class="tag">A special pick</span>':i===0?'<span class="tag">Best match</span>':'')+'</a><div class="info"><h3>'+esc(x.t)+'</h3><div class="price">'+money(m.fit.price)+'</div><select class="size" aria-label="Size">'+x.vs.map(function(v){return'<option value="'+v.id+'"'+(v.id===m.fit.id?' selected':'')+'>'+esc(v.title.replace(/ \/ /g,' · '))+'</option>'}).join('')+'</select><a class="buy" data-h="'+x.h+'" href="'+buy(m.fit.id)+'" target="_blank" rel="noopener">Add to bag</a><a class="more" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener">See details &amp; photos</a></div></article>'}).join('')+'</div><p class="sans sizeh">Not sure about the size? Open any dress for the size guide. Not the right fit? Contact us within 30 days of delivery to discuss your refund or exchange options.</p><div class="after"><a class="cta alt" href="../birthday/'+location.search+'">See more dresses</a><button class="back" id="again">Start over</button></div>';
  root.querySelectorAll('.card').forEach(function(c,i){var sel=c.querySelector('select'),b=c.querySelector('.buy'),pr=c.querySelector('.price'),x=top[i].x;sel.addEventListener('change',function(){b.href=buy(sel.value);var v=x.vs.filter(function(v){return String(v.id)===sel.value})[0];if(v)pr.textContent=money(v.price)});b.addEventListener('click',function(){ev('QuizAddToBag',{h:x.h})})});
  top.forEach(function(m,i){jget(SHOP+'/products/'+m.x.h+'.js?country='+COUNTRY).then(function(d){var vid=(d.media||[]).filter(function(q){return q.media_type==='video'})[0];if(!vid)return;var src=(vid.sources||[]).filter(function(z){return z.format==='mp4'&&/SD-480/.test(z.url)})[0]||(vid.sources||[]).filter(function(z){return z.format==='mp4'})[0];if(!src)return;var ph=root.querySelectorAll('.card .ph')[i];if(!ph)return;var v=document.createElement('video');v.src=src.url;v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.poster=img(m.x.imgs[0],600);v.className='vid';ph.insertBefore(v,ph.firstChild);var pl=v.play();if(pl&&pl.catch)pl.catch(function(){})}).catch(function(){})});
  $('#again').addEventListener('click',function(){ANS={};I=0;ask();window.scrollTo({top:0})})}).catch(fail)}
function fail(){root.innerHTML='<h2>We could not load the dresses just now</h2><p class="sub">Please <a data-shop="/collections/dress-baby-0-24-months" href="#">see the full collection</a>.</p>';var a=$('a[data-shop]',root);if(a)a.href=SHOP+'/collections/dress-baby-0-24-months?'+track()}
function empty(){root.innerHTML='<h2>No dresses in that size right now</h2><p class="sub">Try the next size up, or <a data-shop="/collections/dress-baby-0-24-months" href="#">see the full collection</a>.</p><button class="back" id="again">Start over</button>';var a=$('a[data-shop]',root);if(a)a.href=SHOP+'/collections/dress-baby-0-24-months?'+track();$('#again').addEventListener('click',function(){ANS={};I=0;ask()})}
ask();
})();
