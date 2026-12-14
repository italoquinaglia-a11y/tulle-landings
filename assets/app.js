(function(){
var P=window.PAGE||{},SHOP='https://tulleluce.com';
var qs=new URLSearchParams(location.search);
var COUNTRY=(qs.get('country')||'US').toUpperCase();
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function img(src,w){if(!src)return'';src=src.replace(/^\/\//,'https://');return src.replace(/(\.\w+)(\?|$)/,'_'+w+'x$1$2')}
function money(v){return'$'+Number(v).toFixed(2)}
function track(){var t=new URLSearchParams();['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'].forEach(function(k){if(qs.get(k))t.set(k,qs.get(k))});if(!t.get('utm_source')){t.set('utm_source','landing');t.set('utm_medium','lp');t.set('utm_campaign',P.slug||'lp')}return t.toString()}
function buy(id){return SHOP+'/cart/'+id+':1?'+track()}
function pageUrl(h){return SHOP+'/products/'+h+'?'+track()}
function jget(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
document.querySelectorAll('a[data-shop]').forEach(function(a){a.href=SHOP+a.getAttribute('data-shop')+(a.getAttribute('data-shop').indexOf('?')>-1?'&':'?')+track()});
function addBiz(n){var d=new Date();var c=0;while(c<n){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)c++}return d}
function fmt(d){return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
var ETA='Order today with Express and it arrives '+fmt(addBiz(7))+' to '+fmt(addBiz(10))+'.';
var eta=document.getElementById('eta');if(eta)eta.textContent=ETA;
var st=$('#sticky a');if(st)st.addEventListener('click',function(e){var s=$('#shop');if(s){e.preventDefault();s.scrollIntoView()}});

/* ---------- GRID MODE ---------- */
var ALL=[],VIEW=[],SHOWN=0,STEP=12,FILTER=null,TYPE=null,SORT='feat';
function sizeOf(v,p){var names=p.options.map(function(o){return o.name.toLowerCase()});var i=names.indexOf('size');var k=i>-1?'option'+(i+1):'option1';return v[k]||v.title}
function prep(p){var vs=p.variants.filter(function(v){return v.available});if(!vs.length)return null;var prices=vs.map(function(v){return parseFloat(v.price)});
 return{h:p.handle,t:p.title,imgs:p.images.map(function(i){return i.src}),vs:vs,min:Math.min.apply(null,prices),p:p}}
function matches(x,f){if(TYPE&&!TYPE.test(x.t))return false;if(!f)return true;return x.vs.some(function(v){return f.test(sizeOf(v,x.p))})}
function card(x){var f=FILTER,vs=x.vs,pre=f?vs.filter(function(v){return f.test(sizeOf(v,x.p))})[0]:null;
 var opts=vs.map(function(v){var l=v.title.replace(/ \/ /g,' · ');return'<option value="'+v.id+'"'+(pre&&pre.id===v.id?' selected':'')+'>'+esc(l)+'</option>'}).join('');
 var first=pre||vs[0];
 return'<article class="card"><a class="ph" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+img(x.imgs[0],600)+'" alt="'+esc(x.t)+'">'+(x.imgs[1]?'<img class="b" loading="lazy" src="'+img(x.imgs[1],600)+'" alt="">':'')+'</a><div class="info"><h3>'+esc(x.t)+'</h3><div class="price">'+money(first.price)+'</div>'+(vs.length<=3?'<div class="low">Only a few left in her size</div>':'')+'<select class="size" aria-label="Size">'+opts+'</select><a class="buy" href="'+buy(first.id)+'" target="_blank" rel="noopener">Add to bag</a><a class="more" href="'+pageUrl(x.h)+'" target="_blank" rel="noopener">See details &amp; photos</a></div></article>'}
function render(){var g=$('#grid');var list=VIEW;if(SORT==='lo')list=list.slice().sort(function(a,b){return a.min-b.min});if(SORT==='hi')list=list.slice().sort(function(a,b){return b.min-a.min});
 var part=list.slice(0,SHOWN);if(!part.length){g.innerHTML='<div class="empty" style="grid-column:1/-1">No dresses in this size right now. Try another size or <a data-shop="'+(P.shopPath||'/')+'">browse the full collection</a>.</div>';var a=g.querySelector('a');if(a)a.href=SHOP+(P.shopPath||'/')}else g.innerHTML=part.map(card).join('');
 g.querySelectorAll('.card').forEach(function(c){var sel=c.querySelector('select'),b=c.querySelector('.buy'),pr=c.querySelector('.price');var x=part[[].indexOf.call(g.children,c)];sel.addEventListener('change',function(){b.href=buy(sel.value);var v=x.vs.filter(function(v){return String(v.id)===sel.value})[0];if(v)pr.textContent=money(v.price)})});
 var m=$('#more');if(m)m.style.display=SHOWN<list.length?'inline-block':'none';var n=$('#count');if(n)n.textContent=list.length+' styles ready to ship'}
function apply(){VIEW=ALL.filter(function(x){return matches(x,FILTER)});SHOWN=STEP;render()}
function chips(){var box=$('#chips');if(!box||!P.chips)return;box.innerHTML=P.chips.map(function(c,i){return'<button class="chip'+(i===0?' on':'')+'" data-i="'+i+'">'+esc(c.label)+'</button>'}).join('')+'<select class="sort" id="sort" aria-label="Sort"><option value="feat">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select>';
 box.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;box.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on')});b.classList.add('on');var c=P.chips[+b.dataset.i];FILTER=c.re?new RegExp(c.re,'i'):null;apply()});
 $('#sort').addEventListener('change',function(e){SORT=e.target.value;SHOWN=STEP;render()})}
function types(){var box=$('#types');if(!box||!P.types)return;box.innerHTML=P.types.map(function(c,i){return'<button class="chip'+(i===0?' on':'')+'" data-i="'+i+'">'+esc(c.label)+'</button>'}).join('');box.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;box.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on')});b.classList.add('on');var c=P.types[+b.dataset.i];TYPE=c.re?new RegExp(c.re,'i'):null;apply()})}
function hero(){var c=$('#collage');if(!c)return;var top=ALL.filter(function(x){return x.imgs[0]}).slice(0,3);c.innerHTML=top.map(function(x){return'<img src="'+img(x.imgs[0],700)+'" alt="'+esc(x.t)+'">'}).join('')}
function grid(){chips();types();var m=$('#more');if(m)m.addEventListener('click',function(){SHOWN+=STEP;render()});
 jget(SHOP+'/collections/'+P.collection+'/products.json?limit=250&country='+COUNTRY).then(function(j){var list=j.products.map(prep).filter(Boolean);
 if(P.exclude){var ex=new RegExp(P.exclude,'i');list=list.filter(function(x){return!ex.test(x.t)})}
 if(P.include){var inc=new RegExp(P.include,'i');list=list.filter(function(x){return inc.test(x.t)})}
 ALL=list;hero();apply()}).catch(function(){$('#grid').innerHTML='<div class="empty" style="grid-column:1/-1">We could not load the dresses just now. <a data-shop="'+(P.shopPath||'/')+'">See the full collection</a></div>';var a=$('#grid a');if(a)a.href=SHOP+(P.shopPath||'/')})}

/* ---------- SINGLE PRODUCT MODE ---------- */
function single(){jget(SHOP+'/products/'+P.handle+'.js?country='+COUNTRY).then(function(p){var sel=[],vs=p.variants;p.options.forEach(function(o,i){sel[i]=null});
 var avail=vs.filter(function(v){return v.available});var f=avail[0]||vs[0];sel=[f.option1,f.option2,f.option3];
 var root=$('#single');
 function cur(){return vs.filter(function(v){return v.option1===sel[0]&&(sel[1]==null||v.option2===sel[1])&&(sel[2]==null||v.option3===sel[2])})[0]}
 function paint(){var v=cur()||f;var imgs=p.images;var mainSrc=(v.featured_image&&v.featured_image.src)||imgs[0];
  var opts=p.options.map(function(o,i){var vals=[];vs.forEach(function(v){var val=v['option'+(i+1)];if(vals.indexOf(val)<0)vals.push(val)});
   return'<div class="opt"><label>'+esc(o.name)+': <span style="font-weight:500">'+esc(sel[i])+'</span></label><div class="sizes">'+vals.map(function(val){var ok=vs.some(function(v){if(v['option'+(i+1)]!==val||!v.available)return false;for(var k=0;k<p.options.length;k++){if(k!==i&&sel[k]!=null&&v['option'+(k+1)]!==sel[k])return false}return true});return'<button class="sz'+(val===sel[i]?' on':'')+(ok?'':' off')+'" data-i="'+i+'" data-v="'+esc(val)+'"'+(ok?'':' disabled')+'>'+esc(val)+'</button>'}).join('')+'</div></div>'}).join('');
  root.innerHTML='<div class="gal"><div class="th">'+imgs.slice(0,8).map(function(s){return'<img src="'+img(s,160)+'" data-big="'+s+'" class="'+(s===mainSrc?'on':'')+'" alt="">'}).join('')+'</div><img class="main" id="bigimg" src="'+img(mainSrc,900)+'" alt="'+esc(p.title)+'"></div><div><div class="eyebrow">Best seller</div><h1 style="font-size:clamp(28px,4vw,42px);margin:8px 0 10px">'+esc(p.title)+'</h1><div class="price" style="font-size:26px">'+money(v.price/100)+'</div><p class="sans" style="color:var(--soft);margin:6px 0 0">Free standard shipping &middot; Express available at checkout</p><p class="sans" style="color:var(--ok);font-weight:600;font-size:14px;margin:6px 0 0">'+ETA+'</p>'+opts+'<p class="sans" style="margin:0 0 12px"><a href="'+pageUrl(P.handle)+'#size-guide" target="_blank" rel="noopener" style="font-size:14px">Size guide (inches and cm)</a></p><a class="cta" id="buybtn" style="display:block;text-align:center" href="'+(v.available?buy(v.id):'#')+'" target="_blank" rel="noopener">'+(v.available?'Add to bag':'Sold out in this size')+'</a><p class="sans" style="font-size:13px;color:var(--soft);margin-top:12px">Not the right fit? Contact us within 30 days of delivery to discuss your refund or exchange options.</p><div class="ticks"><span>Secure checkout</span><span>Tracked shipping</span><span>30-day exchange window</span></div></div>';
  root.querySelectorAll('.sz').forEach(function(b){b.addEventListener('click',function(){sel[+b.dataset.i]=b.dataset.v;var c=cur();if(!c){var m=vs.filter(function(v){return v['option'+(+b.dataset.i+1)]===b.dataset.v&&v.available})[0]||vs.filter(function(v){return v['option'+(+b.dataset.i+1)]===b.dataset.v})[0];sel=[m.option1,m.option2,m.option3]}paint()})});
  root.querySelectorAll('.th img').forEach(function(t){t.addEventListener('click',function(){$('#bigimg').src=img(t.dataset.big,900);root.querySelectorAll('.th img').forEach(function(x){x.classList.remove('on')});t.classList.add('on')})})}
 paint();var d=$('#desc');if(d&&p.description)d.innerHTML=p.description.replace(/<img[^>]*>/g,'').replace(/<(\/?)(h1|h2)/g,'<$1h3')}).catch(function(){$('#single').innerHTML='<div class="empty">We could not load this style right now. <a data-shop="/products/'+P.handle+'">Open it on the store</a></div>';var a=$('#single a');if(a)a.href=SHOP+'/products/'+P.handle})}
if(P.mode==='single')single();else grid();
})();
