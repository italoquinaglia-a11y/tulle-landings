(function(){
var M=window.SHOP,SHOP='https://tulleluce.com',U='?utm_source=site&utm_medium=colecao&utm_campaign=shop_'+M.id;
var BEST=window.SHOP_BEST||[];
function norm(s){return (s||'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim()}
function get(c,p){return fetch(SHOP+'/collections/'+c+'/products.json?limit=250&page='+p).then(function(r){return r.json()}).then(function(j){return j.products||[]}).catch(function(){return[]})}
Promise.all(M.cols.map(function(c){return Promise.all([1,2].slice(0,c[1]).map(function(p){return get(c[0],p)}))})).then(function(a){
 var seen={},L=[];a.forEach(function(g){g.forEach(function(ps){ps.forEach(function(x){if(seen[x.handle]||/pajama|pyjama|sleepwear|nightgown|fleece pajamas/i.test(x.title))return;seen[x.handle]=1;
  var vs=x.variants.filter(function(v){return v.available});if(!vs.length||!x.images.length)return;
  var pr=Math.min.apply(null,vs.map(function(v){return parseFloat(v.price)}));
  var t=x.title,k=/coat|jacket|cape|poncho|vest/i.test(t)?'Coats & jackets':/dress|gown|tutu|romper/i.test(t)&&!/\bset\b|outfit|sweater/i.test(t)?'Dresses':'Sets & outfits';
  var sz={};vs.forEach(function(v){var m=(v.title+' '+(v.option1||'')+' '+(v.option2||'')).match(/(\d+)\s*-\s*(\d+)\s*(years?|months?|y|m)\b/i);if(m){sz[m[1]+'-'+m[2]+' '+(/^m/i.test(m[3])?'Months':'Years')]=1}});
  L.push({sz:sz,h:x.handle,t:t,p:pr,img:x.images[0].src.replace(/(\.\w+)(\?|$)/,'_600x$1$2'),k:k,r:BEST.indexOf(norm(t))})})})});
 if(M.id==='best'){L=L.filter(function(x){return x.r>=0}).sort(function(a,b){return a.r-b.r});L.forEach(function(x,i){if(i<8)x.tag='Best seller'})}
 var hero=L[0];if(hero)document.querySelector('.hero').style.backgroundImage="url("+hero.img.replace('_600x','_1200x')+")";
 var cats={};L.forEach(function(x){cats[x.k]=(cats[x.k]||0)+1});
 var N=24,SZ='',rx=null,f='All',under=false,sort=M.id==='best'?'feat':'feat';
 var chips=document.getElementById('chips'),grid=document.getElementById('grid'),cnt=document.getElementById('cnt');
 var allsz={};L.forEach(function(x){for(var k in x.sz)allsz[k]=1});var szk=Object.keys(allsz).sort(function(a,b){var u=function(z){return (/Months/.test(z)?0:100)+parseInt(z)};return u(a)-u(b)});var ss=document.getElementById('size');ss.innerHTML='<option value="">All sizes</option>'+szk.map(function(k){return '<option>'+k+'</option>'}).join('');ss.onchange=function(){SZ=this.value;N=24;draw()};
 var names=['All'].concat(Object.keys(cats)).concat(['Under $40']);
var VC={};function getVid(h){return VC[h]||(VC[h]=new Promise(function(res){setTimeout(function(){res(null)},6000);(function(){return fetch(SHOP+'/products/'+h+'.js').then(function(r){return r.json()}).then(function(p){var m=(p.media||[]).filter(function(m){return m.media_type==='video'})[0];var u=null;if(m){var ss=(m.sources||[]).filter(function(s){return s.format==='mp4'}).sort(function(a,b){return a.width-b.width});u=ss.length?ss[ss.length>1?1:0].url:null}res(u)}).catch(function(){res(null)})})()}))}
function vid(){var cs=[].slice.call(document.querySelectorAll('.card'));window.__vt=(window.__vt||0)+1;var tk=window.__vt;cs.reduce(function(p,c){return p.then(function(){if(tk!==window.__vt)return;return getVid(c.getAttribute('data-h')).then(function(u){if(!u||tk!==window.__vt)return;var im=c.querySelector('.im');if(!im||im.querySelector('video'))return;var v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';v.src=u;im.appendChild(v);var t=document.createElement('span');t.className='tag';t.style.cssText='top:auto;bottom:10px;left:10px;background:rgba(28,22,19,.7)';t.textContent='Video';im.appendChild(t);var pp=v.play();if(pp&&pp.catch)pp.catch(function(){})})})},Promise.resolve())}
 function draw(){chips.innerHTML=names.map(function(n){return '<button class="'+((n===f||(n==='Under $40'&&under))?'on':'')+'" data-n="'+n+'">'+n+'</button>'}).join('');
  var R=L.filter(function(x){return (f==='All'||x.k===f)&&(!under||x.p<40)&&(!rx||rx.test(x.t))&&(!SZ||x.sz[SZ])});
  if(sort==='lo')R.sort(function(a,b){return a.p-b.p});if(sort==='hi')R.sort(function(a,b){return b.p-a.p});
  cnt.textContent=(R.length<=60?R.length+' styles · ':'')+'Free tracked U.S. shipping';
  var T=R.length;R=R.slice(0,N);grid.innerHTML=R.map(function(x){return '<a class="card" data-h="'+x.h+'" href="'+SHOP+'/products/'+x.h+U+'"><div class="im">'+(x.tag?'<span class="tag">'+x.tag+'</span>':'')+(x.p<40?'<span class="tag" style="left:auto;right:10px;background:#a77f73">Under $40</span>':'')+'<img loading="lazy" src="'+x.img+'" alt="'+x.t.replace(/"/g,'')+'"></div><h3>'+x.t+'</h3><div class="p">$'+x.p.toFixed(2)+'</div><div class="s">Free U.S. shipping</div><span class="v">View '+M.noun+'</span></a>'}).join('')+(T>N?'<div style="grid-column:1/-1;text-align:center;margin-top:20px"><button id="more" class="btn" style="all:unset;cursor:pointer;background:#2b221e;color:#f6f1e9;padding:14px 26px;font-size:11px;letter-spacing:.18em;text-transform:uppercase">Show more ('+(T-N)+')</button></div>':'');vid();var mb=document.getElementById('more');if(mb)mb.onclick=function(){N+=24;draw()}}
 chips.onclick=function(e){var n=e.target.dataset.n;if(!n)return;N=24;rx=null;if(n==='Under $40'){under=!under}else{f=n}draw()};
 document.querySelectorAll('a[href="#shop"]').forEach(function(a){a.addEventListener('click',function(){f='All';under=false;rx=null;N=24;SZ='';ss.value='';draw()})});document.getElementById('sort').onchange=function(){sort=this.value;draw()};
 document.querySelectorAll('.occ button').forEach(function(b){b.onclick=function(){f=b.dataset.f||'All';under=b.dataset.u==='1';rx=b.dataset.r?new RegExp(b.dataset.r,'i'):null;N=24;draw();document.getElementById('shop').scrollIntoView({behavior:'smooth'})}});
 draw()})})();
