import json
HEAD='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><meta name="description" content="{desc}"><meta name="robots" content="noindex"><link rel="stylesheet" href="{b}assets/style.css?v=11"></head><body>
<div class="bar">Free standard shipping &middot; Express available at checkout &middot; 30-day exchange window</div>
<header class="top"><a class="logo" data-shop="/" href="#"><img src="https://tulleluce.com/cdn/shop/files/04-SEM-FUNDO_1_36e7dbc2-8976-40cd-add2-70805527c0e0.png?v=1756908471&width=360" alt="Tulle Luce"></a><a class="shop" data-shop="{shoppath}" href="#">Shop all</a></header>'''
TRUST='''<div class="trust"><div class="big">100k+</div><div class="txt"><b>Loved worldwide</b><span>Families in 60+ countries trust Tulle Luce for their special moments.</span></div></div>'''
REVS='''<section class="revs"><h2>What our customers say</h2><p class="sub">100,000+ customers around the world</p><div class="rg"><div class="rv"><div class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>It was Perfect! My daughter and I are both obsessed with the dress.</p><small>Diana R. &middot; Verified purchase</small></div><div class="rv"><div class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>The dress fits perfectly! It suits my baby's fairy theme first birthday party! Thanks Tulleluce!</p><small>Myla V. &middot; Verified purchase</small></div><div class="rv"><div class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Absolutely Fantastic in Quality and Appearance. Will be ordering another for my nieces sister.</p><small>Victoria S. &middot; Verified purchase</small></div><div class="rv"><div class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Excellent experience with customer service and beautiful dresses purchased.</p><small>Tolu T. &middot; Verified purchase</small></div><div class="rv"><div class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Fast delivery and beautiful combo. Quality is good and colours are like on the pictures.</p><small>Marie M. &middot; Verified purchase</small></div><div class="rv"><div class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>I honestly had my doubts that it would look exactly like the advertised photo and even ordered a back up dress just in case. It was perfect and exactly as seen in the advertised pic. I would not hesitate to buy from this company again.</p><small>Sharnie M. &middot; Verified purchase</small></div></div></section>'''
PILLS='''<section class="block"><div class="pills"><div class="pill"><b>Ships tracked</b><p>Free standard shipping on every order. Pick Express at checkout when the date is close.</p></div><div class="pill"><b>Easy exchanges</b><p>Not the right fit? Contact us within 30 days of delivery to discuss your refund or exchange options.</p></div><div class="pill"><b>Only what is in stock</b><p>You only see styles and sizes that are available to ship right now.</p></div></div></section>'''
FOOT='''<footer>&copy; Tulle Luce &middot; <a data-shop="/policies/shipping-policy" href="#">Shipping</a> &middot; <a data-shop="/policies/refund-policy" href="#">Returns</a> &middot; <a data-shop="/pages/contact" href="#">Contact</a></footer>
{stickyhtml}
<script>window.PAGE={cfg}</script><script src="{b}assets/app.js?v=3"></script></body></html>'''
def faq(items):
    return '<section class="block"><h2>Questions, answered</h2><p class="sub">The things moms ask us most.</p>'+''.join('<details><summary>%s</summary><p>%s</p></details>'%i for i in items)+'</section>'
def final(h,btn):
    return '<div class="final"><h2 style="font-size:clamp(26px,3.6vw,38px);margin-bottom:14px">%s</h2><a class="cta" href="#shop">%s</a></div>'%(h,btn)
SHIPFAQ=("How fast will it arrive?","Express shipping arrives in 7 to 10 business days and Standard in about 14 business days to the US, counted from the day you order. If you have a date, choose Express at checkout and order early.")
RETFAQ=("What if it does not fit?","Contact us within 30 days of delivery and we will walk you through your refund or exchange options.")
def grid_page(slug,title,desc,eyebrow,h1,lead,ticks,cfg,faqs,sub,final_h,sticky,shoppath):
    cfg=dict(cfg,slug=slug,shopPath=shoppath,mode='grid')
    h=HEAD.format(title=title,desc=desc,b='../',shoppath=shoppath)
    h+='<section class="hero"><div><div class="eyebrow">%s</div><h1>%s</h1><p class="lead">%s</p><a class="cta" href="#shop">See the dresses</a><p class="eta sans" id="eta"></p><div class="ticks">%s</div></div><div class="collage" id="collage"><div class="sk"></div><div class="sk"></div></div></section>'%(eyebrow,h1,lead,''.join('<span>%s</span>'%t for t in ticks))
    h+=TRUST
    h+='<section class="block" id="shop"><h2>%s</h2><p class="sub" id="count">%s</p><div class="chips" id="chips"></div><div class="chips" id="types"></div><div class="grid" id="grid">%s</div><p style="text-align:center;margin-top:24px"><button class="chip" id="more" style="display:none">Show more styles</button></p></section>'%(sub[0],sub[1],'<div class="sk"></div>'*8)
    h+=REVS+PILLS+faq(faqs)+final(final_h,sticky)
    h+=FOOT.format(stickyhtml="",cfg=json.dumps(cfg),b="../")
    return h
EX='bodysuit|shoe|boot|sneaker|slipper|cap\\b|hat\\b|headband|pajama|sock|bag\\b'
pages={}
pages['birthday']=grid_page('birthday','First Birthday Dresses | Tulle Luce','Tulle and lace dresses for her first birthday, in baby sizes that are ready to ship.',
 'First birthday','The dress she will be photographed in forever','Soft tulle, lace and bows in baby sizes from 6 months. Pick her size and see only what is ready to ship.',
 ['Baby sizes 6-24 months','Ready to ship','Soft, light fabrics'],
 {'collection':'dress-baby-0-24-months','exclude':EX,'chips':[{'label':'All sizes','re':None},{'label':'6-12 months','re':'^(6-12|6-9|9-12)|\\b(6-12|6-9|9-12) ?m'},{'label':'12-18 months','re':'12-18'},{'label':'18-24 months','re':'18-24'}]},
 [("How do I choose the size?","Sizes are listed by age. Tap her age above and we show only the dresses available in that size. Each dress has a size guide on its page."),SHIPFAQ,RETFAQ,("Can I buy two?","Yes. Add each dress to your bag and check out together.")],
 ('Choose her dress','Loading the dresses that are ready to ship'),'Her big day deserves a dress she can twirl in','See the dresses','/collections/dress-baby-0-24-months')
pages['party']=grid_page('party','Party Dresses for Girls | Tulle Luce','Party dresses for birthdays, weddings and holidays, ready to ship.',
 'Party collection','Dresses made for her special day','Tulle, lace and satin dresses for birthdays, weddings and holidays. Pick her size and see only what is ready to ship.',
 ['Baby to 6 years','Ready to ship','Free standard shipping'],
 {'collection':'party-dresses','exclude':EX,'chips':[{'label':'All sizes','re':None},{'label':'Baby (0-12 months)','re':'^(0-6|6-12|0-3|3-6|6-9|9-12)|\\b(0-6|6-12) ?m'},{'label':'1-2 years','re':'^(1-2|12-18|18-24)'},{'label':'2-3 years','re':'^2-3'},{'label':'3-6 years','re':'^(3-4|4-5|5-6|3 |4 |5 |6 )'}]},
 [("How do I choose the size?","Sizes are listed by age. Tap her age above and we show only the dresses available in that size."),SHIPFAQ,RETFAQ,("Can I buy two?","Yes. Add each dress to your bag and check out together.")],
 ('Choose her dress','Loading the dresses that are ready to ship'),'Find the dress for her big day','See the dresses','/collections/party-dresses')
pages['winter']=grid_page('winter','Winter Outfits for Girls | Tulle Luce','Warm coats, knit sets and cozy winter outfits for girls, ready to ship.',
 'Winter collection','Warm enough for snow. Cute enough for photos.','Coats, knit sets and cozy outfits for the cold months. Pick her size and see what is ready to ship.',
 ['Coats and knit sets','Ready to ship','Sizes from baby to 6 years'],
 {'types':[{'label':'All styles','re':None},{'label':'Coats','re':'coat|jacket|parka'},{'label':'Dresses','re':'dress'},{'label':'Sets','re':'set|outfit|jumpsuit|romper'},{'label':'Knitwear','re':'knit|sweater|cardigan'}],'collection':'girls-clothes-0-3-years-winter','exclude':'bodysuit|\\bshoe|boot|sneaker|slipper|cap\\b|hat\\b','chips':[{'label':'All sizes','re':None},{'label':'Baby (0-12 months)','re':'^(0-6|6-12|0-3|3-6|6-9|9-12)|\\b(0-6|6-12) ?m'},{'label':'1-2 years','re':'^(1-2|12-18)'},{'label':'2-3 years','re':'^2-3'},{'label':'3-6 years','re':'^(3-4|4-5|5-6|3 |4 |5 |6 )'}]},
 [("How do I choose the size?","Sizes are listed by age. Tap her age above and we show only the pieces available in that size."),SHIPFAQ,RETFAQ,("Are the coats warm?","Each product page lists the fabric and lining so you can check before you buy.")],
 ('Winter styles','Loading what is ready to ship'),'Cold weather is here. Get her ready.','See winter styles','/collections/girls-clothes-0-3-years-winter')
# single
cfg={'mode':'single','handle':'womens-childrens-fur-collar-coat','slug':'coat'}
h=HEAD.format(title="Children's Fur Collar Coat | Tulle Luce",desc="Our best-selling winter coat for kids, with a soft fur collar.",b='../',shoppath='/collections/girls-clothes-0-3-years-winter')
h+='<section class="block" id="shop"><div class="single" id="single"><div class="sk"></div><div class="sk"></div></div></section>'+TRUST
h+='<section class="block"><h2>About this coat</h2><div id="desc" class="sans" style="color:var(--soft);max-width:760px"></div></section>'+PILLS
h+=faq([("How do I choose the size?","Pick the size above. Sizes that are sold out are crossed out. The product page on the store has the full size guide."),SHIPFAQ,RETFAQ])
h+=FOOT.format(stickyhtml='<div class="sticky" id="sticky"><a class="cta" href="#shop">Choose size and add to bag</a></div>',cfg=json.dumps(cfg),b="../")
pass
for k,v in pages.items():
    open(k+'/index.html','w').write(v)
open('index.html','w').write('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Tulle Luce previews</title><link rel="stylesheet" href="assets/style.css?v=11"></head><body><section class="block"><h1>Tulle Luce - page previews</h1><p class="sub">For approval. Nothing here is live on the store.</p><div class="pills"><a class="pill" href="birthday/"><b>First birthday dresses</b><p>Page for first birthday traffic.</p></a><a class="pill" href="winter/"><b>Winter outfits</b><p>Coats, knit sets and cozy outfits.</p></a><a class="pill" href="quiz/"><b>Find her perfect dress (quiz)</b><p>4 questions, then 3 matching dresses.</p></a><a class="pill" href="party/"><b>Party dresses</b><p>Birthdays, weddings and holidays.</p></a></div></section></body></html>''')
print('built')
