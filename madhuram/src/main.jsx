import React,{useEffect,useMemo,useState} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'

const PHONE='9825033963'
const inr=n=>'₹'+Number(n).toLocaleString('en-IN')

const I={
 menu:<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
 x:<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>,
 home:<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>,
 shop:<svg viewBox="0 0 24 24"><path d="M4 7l1-3h14l1 3M4 7v13h16V7M4 7a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0 2.5 2.5 0 0 0 5 0M9 20v-5h6v5"/></svg>,
 heart:<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.3-9.3-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 5C19 15.7 12 20 12 20z"/></svg>,
 cart:<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6"/></svg>,
 grid:<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>,
 search:<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>,
 phone:<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
 wa:<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M8.5 7.5c.3-.7 1.3-.7 1.6 0l.6 1.5-1 1a6.5 6.5 0 0 0 3.3 3.3l1-1 1.5.6c.7.3.7 1.3 0 1.6-3.8 1.7-8.7-3.2-7-7z"/></svg>,
 ig:<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>,
 truck:<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>,
 shield:<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
 refresh:<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4"/></svg>,
 spark:<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/></svg>,
 arrow:<svg viewBox="0 0 24 24"><path d="M5 12h14M14 6l6 6-6 6"/></svg>,
 back:<svg viewBox="0 0 24 24"><path d="M19 12H5M10 6l-6 6 6 6"/></svg>,
 check:<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>,
 trash:<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>,
 chart:<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>,
 box:<svg viewBox="0 0 24 24"><path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/></svg>,
 users:<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5a3.5 3.5 0 0 1 0 6.6M21 20c0-2.8-1.8-4.4-4.5-4.9"/></svg>,
 up:<svg viewBox="0 0 24 24"><path d="M4 16l6-6 4 4 6-7M14 7h6v6"/></svg>,
}
const Icon=({n,c=''})=><span className={'ic '+c} aria-hidden="true">{I[n]}</span>

/* Product visual: photorealistic product photo, CSS/SVG fallback */
function Visual({p,big}){
 const shapes={
  pan:<><circle cx="88" cy="108" r="52"/><circle cx="88" cy="108" r="36"/><path d="M126 72l42-30" strokeWidth="10"/><circle cx="172" cy="38" r="6"/></>,
  pot:<><path d="M45 78h110l-8 62a10 10 0 0 1-10 8H63a10 10 0 0 1-10-8z"/><path d="M40 78h120M78 62h44M100 62V50"/><circle cx="100" cy="46" r="6"/><path d="M45 96H32M155 96h13"/></>,
  plate:<><circle cx="100" cy="104" r="58"/><circle cx="100" cy="104" r="38"/><circle cx="100" cy="104" r="18"/></>,
  bowl:<><path d="M36 86h128a64 64 0 0 1-128 0z"/><path d="M74 152h52M52 72c14-10 82-10 96 0"/></>,
  bottle:<><path d="M88 42h24v14l10 16v72a12 12 0 0 1-12 12H90a12 12 0 0 1-12-12V72l10-16z"/><path d="M78 104h44M88 42h24"/></>,
  jar:<><rect x="58" y="62" width="84" height="92" rx="12"/><path d="M52 62h96M78 46h44v16H78zM58 104h84"/></>,
  cup:<><path d="M52 78h84v34a28 28 0 0 1-28 28h-28a28 28 0 0 1-28-28z"/><path d="M136 86h10a16 16 0 0 1 0 32h-12M44 158h104M74 60c0-8 8-8 8-16M98 60c0-8 8-8 8-16"/></>,
  glass:<><path d="M66 48h68l-8 104a8 8 0 0 1-8 8H82a8 8 0 0 1-8-8z"/><path d="M70 86h60M78 118h44"/></>,
  board:<><rect x="38" y="72" width="124" height="72" rx="16"/><circle cx="52" cy="86" r="5"/><path d="M62 108h76M62 124h52"/></>,
  stand:<><path d="M34 82h132M52 82a48 22 0 0 1 96 0"/><path d="M100 104v34M66 152h68M100 138l-24 14M100 138l24 14"/><circle cx="100" cy="54" r="7"/></>,
  spice:<><circle cx="100" cy="104" r="58"/><circle cx="100" cy="104" r="16"/><circle cx="100" cy="70" r="13"/><circle cx="130" cy="92" r="13"/><circle cx="118" cy="126" r="13"/><circle cx="82" cy="126" r="13"/><circle cx="70" cy="92" r="13"/></>,
  cutlery:<><path d="M64 42v34M52 42v22a12 12 0 0 0 24 0V42M64 76v82M116 42c14 14 14 38 0 52v64M116 94h-6M132 42v116"/></>,
 }
 if(p.img) return <div className={'visual photo '+(big?'big':'')}>
  <img src={p.img} alt={p.name} loading={big?'eager':'lazy'}/>
  <span className="visual-tag">{p.cat}</span>
 </div>
 return <div className={'visual '+(big?'big':'')} style={{background:`linear-gradient(145deg,${p.c1},${p.c2})`}}>
  <span className="visual-ring"/><span className="visual-ring r2"/>
  <svg viewBox="0 0 200 200" fill="none" stroke="rgba(255,252,245,.92)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">{shapes[p.shape]||shapes.plate}</svg>
  <span className="visual-tag">{p.cat}</span>
 </div>
}

const CATS=['All','Cookware','Crockery','Serveware','Storage','Dining']
const SEED=[
 {id:1,img:'images/p1.jpg',name:'Cast Iron Skillet — 26 cm',cat:'Cookware',price:2499,mrp:3299,stock:18,shape:'pan',c1:'#3a2e28',c2:'#7a4a2b',desc:'Pre-seasoned cast iron for searing, frying and oven-to-table serving. Even heat, naturally non-stick with use.',mat:'Cast iron',size:'26 cm'},
 {id:2,img:'images/p2.jpg',name:'Tri-Ply Stainless Kadai — 2.5 L',cat:'Cookware',price:1899,mrp:2499,stock:24,shape:'pot',c1:'#5b6670',c2:'#a8b4bc',desc:'Three-layer steel-aluminium-steel body for fast, even cooking with a fitted lid and stay-cool handles.',mat:'Tri-ply stainless steel',size:'2.5 litre'},
 {id:3,img:'images/p3.jpg',name:'Ceramic Dinner Set — 18 Pieces',cat:'Crockery',price:3999,mrp:5499,stock:12,shape:'plate',c1:'#8a5a3b',c2:'#c89b6d',desc:'Six dinner plates, six side plates and six bowls in a warm glazed ceramic finish for everyday and guests.',mat:'Glazed ceramic',size:'18 pieces · serves 6'},
 {id:4,img:'images/p4.jpg',name:'Stoneware Pasta Bowls — Set of 4',cat:'Crockery',price:1299,mrp:1799,stock:30,shape:'bowl',c1:'#43584f',c2:'#7d9b8a',desc:'Wide, shallow stoneware bowls for pasta, salads and curries. Microwave and dishwasher friendly.',mat:'Stoneware',size:'Set of 4 · 21 cm'},
 {id:5,img:'images/p5.jpg',name:'Pure Copper Water Bottle — 1 L',cat:'Storage',price:899,mrp:1299,stock:42,shape:'bottle',c1:'#7c3f21',c2:'#c97b4a',desc:'Classic hammered copper bottle with leak-proof cap for home, office and travel.',mat:'Copper',size:'1 litre'},
 {id:6,img:'images/p6.jpg',name:'Brass Serving Bowl with Lid',cat:'Serveware',price:1499,mrp:1999,stock:16,shape:'bowl',c1:'#6d5320',c2:'#c9a24d',desc:'A festive brass bowl for dals, sabzi and sweets, with a fitted lid to keep food warm at the table.',mat:'Brass',size:'1.2 litre'},
 {id:7,img:'images/p7.jpg',name:'Glass Storage Jars — Set of 6',cat:'Storage',price:1199,mrp:1699,stock:28,shape:'jar',c1:'#4d5f66',c2:'#93aeb5',desc:'Airtight glass jars for pulses, spices and dry fruits. See everything at a glance, stack neatly.',mat:'Glass · bamboo lids',size:'Set of 6 · 750 ml'},
 {id:8,img:'images/p8.jpg',name:'Non-Stick Dosa Tawa — 30 cm',cat:'Cookware',price:1099,mrp:1499,stock:36,shape:'pan',c1:'#2f3e46',c2:'#5f7d8c',desc:'Flat, heavy-base tawa for crisp dosas, uttapam and parathas with very little oil.',mat:'Hard-anodised · non-stick',size:'30 cm'},
 {id:9,img:'images/p9.jpg',name:'Porcelain Tea Set — 12 Pieces',cat:'Crockery',price:2199,mrp:2999,stock:14,shape:'cup',c1:'#6b4a5a',c2:'#b08296',desc:'Six cups and saucers in fine porcelain with a delicate rim detail, made for slow chai and coffee.',mat:'Porcelain',size:'12 pieces · serves 6'},
 {id:10,img:'images/p10.jpg',name:'Acacia Wood Serving Platter',cat:'Serveware',price:999,mrp:1399,stock:22,shape:'board',c1:'#5d4028',c2:'#a97c50',desc:'Hand-finished acacia platter for cheese, snacks and festive starters. Food-safe oil finish.',mat:'Acacia wood',size:'40 × 20 cm'},
 {id:11,img:'images/p11.jpg',name:'Enamel Dutch Oven — 4 L',cat:'Cookware',price:4499,mrp:5999,stock:9,shape:'pot',c1:'#5e2f2a',c2:'#a05244',desc:'Heavy enamelled cast iron for slow curries, biryani and baking. Goes from stove to table beautifully.',mat:'Enamelled cast iron',size:'4 litre'},
 {id:12,img:'images/p12.jpg',name:'Stainless Masala Dabba — 7 Bowls',cat:'Storage',price:1299,mrp:1699,stock:26,shape:'spice',c1:'#565d63',c2:'#9aa3ab',desc:'Seven spice bowls with a small spoon and see-through lid — every tadka within reach.',mat:'Stainless steel',size:'7 bowls'},
 {id:13,img:'images/p13.jpg',name:'Crystal Glass Tumblers — Set of 6',cat:'Dining',price:1599,mrp:2199,stock:20,shape:'glass',c1:'#3d5566',c2:'#7fa3b8',desc:'Heavy-base crystal tumblers for water, juices and mocktails. Clear, sturdy, gift-ready.',mat:'Crystal glass',size:'Set of 6 · 320 ml'},
 {id:14,img:'images/p14.jpg',name:'Marble Cake Stand',cat:'Serveware',price:1799,mrp:2499,stock:11,shape:'stand',c1:'#6e6259',c2:'#b8a99a',desc:'Polished marble stand that lifts cakes, mithai and fruit into a centrepiece.',mat:'Marble',size:'28 cm diameter'},
 {id:15,img:'images/p15.jpg',name:'Bamboo Cutlery Set — 12 Pieces',cat:'Dining',price:799,mrp:1099,stock:40,shape:'cutlery',c1:'#6a5a33',c2:'#b39b5e',desc:'Lightweight bamboo spoons, forks and knives for daily dining and picnics.',mat:'Bamboo',size:'12 pieces'},
 {id:16,img:'images/p16.jpg',name:'Ceramic Serving Platter — Large',cat:'Serveware',price:1399,mrp:1899,stock:17,shape:'plate',c1:'#54486e',c2:'#8d7fb3',desc:'A generous glazed platter for kebabs, starters and festive spreads.',mat:'Glazed ceramic',size:'36 × 24 cm'},
]
const SEED_ORDERS=[
 {id:'MDH-1042',name:'Priya Shah',phone:'98XXXXXX21',city:'Ahmedabad',items:[{name:'Ceramic Dinner Set — 18 Pieces',qty:1,price:3999}],total:3999,pay:'UPI',status:'Delivered',date:'22 Dec 2026'},
 {id:'MDH-1043',name:'Rahul Mehta',phone:'97XXXXXX08',city:'Ahmedabad',items:[{name:'Cast Iron Skillet — 26 cm',qty:1,price:2499},{name:'Bamboo Cutlery Set — 12 Pieces',qty:1,price:799}],total:3298,pay:'COD',status:'Shipped',date:'23 Dec 2026'},
 {id:'MDH-1044',name:'Sneha Patel',phone:'99XXXXXX64',city:'Gandhinagar',items:[{name:'Glass Storage Jars — Set of 6',qty:2,price:1199}],total:2398,pay:'UPI',status:'Packed',date:'24 Dec 2026'},
 {id:'MDH-1045',name:'Amit Desai',phone:'96XXXXXX37',city:'Ahmedabad',items:[{name:'Enamel Dutch Oven — 4 L',qty:1,price:4499}],total:4499,pay:'COD',status:'New',date:'24 Dec 2026'},
 {id:'MDH-1046',name:'Kavita Joshi',phone:'98XXXXXX90',city:'Ahmedabad',items:[{name:'Porcelain Tea Set — 12 Pieces',qty:1,price:2199},{name:'Marble Cake Stand',qty:1,price:1799}],total:3998,pay:'UPI',status:'New',date:'25 Dec 2026'},
]

function useRoute(){
 const [r,setR]=useState(location.hash||'#/')
 useEffect(()=>{const f=()=>{setR(location.hash||'#/');window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 return r
}
const go=h=>{location.hash=h}

export default function App(){
 const route=useRoute()
 const [products,setProducts]=useState(SEED)
 const [cart,setCart]=useState({3:1})
 const [wish,setWish]=useState([6,14])
 const [orders,setOrders]=useState(SEED_ORDERS)
 const [toast,setToast]=useState('')
 const [menu,setMenu]=useState(false)
 const [lastOrder,setLastOrder]=useState(null)
 const show=t=>{setToast(t);setTimeout(()=>setToast(''),2400)}
 const cartCount=Object.values(cart).reduce((a,b)=>a+b,0)
 const cartItems=Object.entries(cart).map(([id,qty])=>({...products.find(p=>p.id==id),qty})).filter(x=>x.name)
 const subtotal=cartItems.reduce((a,x)=>a+x.price*x.qty,0)
 const add=(id,q=1)=>{setCart(c=>({...c,[id]:(c[id]||0)+q}));show('Added to cart')}
 const toggleWish=id=>{setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);show(wish.includes(id)?'Removed from wishlist':'Saved to wishlist')}
 const isAdmin=route.startsWith('#/admin')
 const pid=route.startsWith('#/product/')?+route.split('/')[2]:null

 return <div className="app">
  {!isAdmin&&<>
   <div className="topstrip">Premium kitchenware & crockery · Ahmedabad · Illustrative demo prices</div>
   <header className="header">
    <button className="iconbtn menu-btn" onClick={()=>setMenu(m=>!m)} aria-label="Menu"><Icon n={menu?'x':'menu'}/></button>
    <a className="brand" href="#/"><span className="brand-mark">M</span><span><b>MADHURAM</b><small>luxurious kitchenware</small></span></a>
    <nav className="desk-nav">
     <a href="#/">Home</a><a href="#/shop">Shop</a><a href="#/wishlist">Wishlist</a><a href="#/admin">Admin demo</a>
    </nav>
    <div className="head-actions">
     <a className="iconbtn" href="#/wishlist" aria-label="Wishlist"><Icon n="heart"/>{wish.length>0&&<em>{wish.length}</em>}</a>
     <a className="iconbtn" href="#/cart" aria-label="Cart"><Icon n="cart"/>{cartCount>0&&<em>{cartCount}</em>}</a>
    </div>
    {menu&&<div className="mobile-menu">
     {[['#/','Home'],['#/shop','Shop all products'],['#/wishlist','Wishlist'],['#/cart','Cart'],['#/admin','Admin demo']].map(([h,l])=><a key={h} href={h} onClick={()=>setMenu(false)}>{l}<Icon n="arrow"/></a>)}
     <a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer" onClick={()=>setMenu(false)}>WhatsApp {PHONE}<Icon n="wa"/></a>
     <a href="https://instagram.com/madhuram.luxurious" target="_blank" rel="noreferrer" onClick={()=>setMenu(false)}>@madhuram.luxurious<Icon n="ig"/></a>
    </div>}
   </header>
  </>}

  <main className={isAdmin?'admin-main':''}>
   {isAdmin?<Admin products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} show={show}/>
   :pid?<Detail p={products.find(p=>p.id===pid)} add={add} wish={wish} toggleWish={toggleWish} products={products}/>
   :route.startsWith('#/shop')?<Shop products={products} add={add} wish={wish} toggleWish={toggleWish}/>
   :route.startsWith('#/cart')?<Cart items={cartItems} cart={cart} setCart={setCart} subtotal={subtotal}/>
   :route.startsWith('#/checkout')?<Checkout items={cartItems} subtotal={subtotal} done={o=>{setOrders([o,...orders]);setLastOrder(o);setCart({});go('#/success')}}/>
   :route.startsWith('#/success')?<Success o={lastOrder}/>
   :route.startsWith('#/wishlist')?<Wishlist products={products.filter(p=>wish.includes(p.id))} add={add} wish={wish} toggleWish={toggleWish}/>
   :<Home products={products} add={add} wish={wish} toggleWish={toggleWish}/>}
  </main>

  {!isAdmin&&<>
   <footer className="footer">
    <div className="foot-grid">
     <div><b className="foot-brand">MADHURAM</b><p>Premium kitchenware & crockery, Ahmedabad. Cookware, dinner sets, serveware and storage for homes that love to cook and host.</p></div>
     <div><h4>Shop</h4>{CATS.slice(1).map(c=><a key={c} href="#/shop">{c}</a>)}</div>
     <div><h4>Help</h4><a href="#/cart">Your cart</a><a href="#/wishlist">Wishlist</a><a href="#/admin">Admin demo</a></div>
     <div><h4>Contact</h4>
      <a href={`tel:+91${PHONE}`}><Icon n="phone"/> {PHONE}</a>
      <a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer"><Icon n="wa"/> WhatsApp us</a>
      <a href="https://instagram.com/madhuram.luxurious" target="_blank" rel="noreferrer"><Icon n="ig"/> @madhuram.luxurious</a>
      <p className="muted">Ahmedabad</p></div>
    </div>
    <p className="foot-note">Demo storefront · Prices shown are illustrative · Orders here are a demo checkout</p>
   </footer>
   <nav className="bottomnav">
    {[['#/','home','Home'],['#/shop','shop','Shop'],['#/wishlist','heart','Wishlist'],['#/cart','cart','Cart'],['#/admin','grid','Admin']].map(([h,ic,l])=>{
     const active=(h==='#/'&&route==='#/')||(h!=='#/'&&route.startsWith(h))
     return <a key={h} href={h} className={active?'on':''}><span className="bn-ic"><Icon n={ic}/>{l==='Cart'&&cartCount>0&&<em>{cartCount}</em>}</span>{l}</a>})}
   </nav>
   <a className="wa-float" href={`https://wa.me/91${PHONE}?text=${encodeURIComponent('Hello Madhuram, I want to enquire about a product.')}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon n="wa"/></a>
  </>}
  {toast&&<div className="toast"><Icon n="check"/>{toast}</div>}
 </div>
}

function Card({p,add,wish,toggleWish}){
 const off=Math.round((1-p.price/p.mrp)*100)
 return <article className="card">
  <a href={'#/product/'+p.id}><Visual p={p}/></a>
  <button className={'wish-btn '+(wish.includes(p.id)?'on':'')} onClick={()=>toggleWish(p.id)} aria-label="Wishlist"><Icon n="heart"/></button>
  {off>0&&<span className="off">{off}% off</span>}
  <div className="card-body">
   <small>{p.cat} · {p.size}</small>
   <a className="card-name" href={'#/product/'+p.id}>{p.name}</a>
   <div className="price-row"><b>{inr(p.price)}</b><s>{inr(p.mrp)}</s></div>
   <small className={p.stock<=10?'low':'muted'}>{p.stock===0?'Out of stock':p.stock<=10?`Only ${p.stock} left`:'In stock'}</small>
   <button className="btn small full" disabled={p.stock===0} onClick={()=>add(p.id)}>Add to cart</button>
  </div>
 </article>
}

function Home({products,add,wish,toggleWish}){
 return <>
  <section className="hero">
   <div className="hero-copy">
    <span className="eyebrow"><Icon n="spark"/> Ahmedabad · Premium kitchenware</span>
    <h1>The kitchen,<br/><i>beautifully</i> equipped.</h1>
    <p>Cookware, crockery and serveware chosen for homes that cook every day and host with pride. Order online, pay by UPI or cash on delivery.</p>
    <div className="hero-cta"><a className="btn" href="#/shop">Shop the collection <Icon n="arrow"/></a><a className="btn ghost" href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer"><Icon n="wa"/> WhatsApp us</a></div>
    <div className="hero-points"><span><Icon n="truck"/> Home delivery</span><span><Icon n="shield"/> Quality checked</span><span><Icon n="refresh"/> Easy replacement*</span></div>
   </div>
   <div className="hero-visual"><Visual p={{...products[10],img:'images/hero.jpg'}} big/><div className="hero-card"><small>Featured</small><b>Enamel Dutch Oven — 4 L</b><span>{inr(4499)} <s>{inr(5999)}</s> · illustrative</span><a href="#/product/11">View product <Icon n="arrow"/></a></div></div>
  </section>

  <section className="section"><div className="sec-head"><div><span className="eyebrow">Collections</span><h2>Shop by category</h2></div><a href="#/shop">View all <Icon n="arrow"/></a></div>
   <div className="cat-grid">{CATS.slice(1).map((c,i)=>{const p=products.find(x=>x.cat===c);return <a className="cat-tile" key={c} href="#/shop"><Visual p={p}/><b>{c}</b><small>{products.filter(x=>x.cat===c).length} products</small></a>})}</div>
  </section>

  <section className="section tint"><div className="sec-head"><div><span className="eyebrow">Most loved</span><h2>Bestsellers</h2></div><a href="#/shop">Shop all <Icon n="arrow"/></a></div>
   <div className="grid">{products.slice(0,8).map(p=><Card key={p.id} p={p} add={add} wish={wish} toggleWish={toggleWish}/>)}</div>
   <p className="note">Prices are illustrative for this demo.</p>
  </section>

  <section className="banner"><div><span className="eyebrow light">For gifting & new homes</span><h2>Dinner sets, tea sets<br/>& festive serveware</h2><p>Complete sets that arrive ready to gift — and ready for your first dinner party.</p><a className="btn light" href="#/shop">Explore crockery <Icon n="arrow"/></a></div><Visual p={products[2]} big/></section>

  <section className="section"><div className="sec-head"><div><span className="eyebrow">Why Madhuram</span><h2>Chosen with care</h2></div></div>
   <div className="why-grid">
    {[['spark','Premium materials','Cast iron, tri-ply steel, porcelain, brass and marble — built to last, finished to admire.'],
      ['shield','Checked before dispatch','Every piece is inspected and packed carefully before it leaves for your home.'],
      ['truck','Delivered to your door','Order from your phone with UPI or cash on delivery. No store visit needed.'],
      ['wa','Help on WhatsApp','Not sure which size or set? Message us and we will help you choose.']].map(([ic,t,d])=>
     <div className="why" key={t}><span className="why-ic"><Icon n={ic}/></span><b>{t}</b><p>{d}</p></div>)}
   </div>
   <p className="note">*Replacement terms confirmed at order time. This is a demo storefront.</p>
  </section>
 </>
}

function Shop({products,add,wish,toggleWish}){
 const [q,setQ]=useState(''),[cat,setCat]=useState('All'),[sort,setSort]=useState('featured'),[instock,setInstock]=useState(false)
 let list=products.filter(p=>(cat==='All'||p.cat===cat)&&(!instock||p.stock>0)&&(p.name+' '+p.cat+' '+p.mat).toLowerCase().includes(q.toLowerCase()))
 if(sort==='low')list=[...list].sort((a,b)=>a.price-b.price)
 if(sort==='high')list=[...list].sort((a,b)=>b.price-a.price)
 if(sort==='name')list=[...list].sort((a,b)=>a.name.localeCompare(b.name))
 return <section className="section page">
  <span className="eyebrow">Madhuram · Ahmedabad</span><h1 className="page-title">Shop all products</h1>
  <p className="muted">{list.length} products · prices illustrative for demo</p>
  <div className="shop-tools">
   <label className="search"><Icon n="search"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search kadai, dinner set, jars…"/></label>
   <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort">
    <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name A–Z</option>
   </select>
   <label className="checkline"><input type="checkbox" checked={instock} onChange={e=>setInstock(e.target.checked)}/> In stock only</label>
  </div>
  <div className="chips">{CATS.map(c=><button key={c} className={cat===c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
  {list.length?<div className="grid">{list.map(p=><Card key={p.id} p={p} add={add} wish={wish} toggleWish={toggleWish}/>)}</div>
  :<div className="empty"><Icon n="search"/><b>No products found</b><p>Try another search or category.</p><button className="btn ghost" onClick={()=>{setQ('');setCat('All')}}>Clear filters</button></div>}
 </section>
}

function Detail({p,add,wish,toggleWish,products}){
 const [qty,setQty]=useState(1)
 if(!p)return <section className="section page"><div className="empty"><b>Product not found</b><a className="btn" href="#/shop">Back to shop</a></div></section>
 const related=products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4)
 return <section className="section page">
  <a className="backlink" href="#/shop"><Icon n="back"/> Back to shop</a>
  <div className="detail">
   <div className="detail-visual"><Visual p={p} big/></div>
   <div>
    <span className="eyebrow">{p.cat}</span><h1 className="page-title">{p.name}</h1>
    <div className="price-row big-price"><b>{inr(p.price)}</b><s>{inr(p.mrp)}</s><span className="off inline">{Math.round((1-p.price/p.mrp)*100)}% off</span></div>
    <p className="muted">Illustrative demo price · {p.stock>0?`${p.stock} in stock`:'Out of stock'}</p>
    <p className="lead">{p.desc}</p>
    <div className="lv-grid">
     {[['Material',p.mat],['Size / pack',p.size],['Category',p.cat],['Payment','UPI or Cash on Delivery'],['Delivery','Home delivery · free above ₹999']].map(([k,v])=><div className="lv" key={k}><small>{k}</small><b>{v}</b></div>)}
    </div>
    <div className="buy-row">
     <div className="qty"><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b>{qty}</b><button onClick={()=>setQty(qty+1)}>+</button></div>
     <button className="btn grow" disabled={p.stock===0} onClick={()=>add(p.id,qty)}>Add to cart</button>
     <button className={'iconbtn bordered '+(wish.includes(p.id)?'on':'')} onClick={()=>toggleWish(p.id)} aria-label="Wishlist"><Icon n="heart"/></button>
    </div>
    <button className="btn dark full" disabled={p.stock===0} onClick={()=>{add(p.id,qty);go('#/checkout')}}>Buy now</button>
    <a className="wa-line" href={`https://wa.me/91${PHONE}?text=${encodeURIComponent('Hello Madhuram, I want to enquire about: '+p.name)}`} target="_blank" rel="noreferrer"><Icon n="wa"/> Ask about this on WhatsApp</a>
   </div>
  </div>
  {related.length>0&&<><h2 className="sub-title">You may also like</h2><div className="grid">{related.map(x=><Card key={x.id} p={x} add={add} wish={wish} toggleWish={toggleWish}/>)}</div></>}
 </section>
}

function Cart({items,setCart,subtotal}){
 const delivery=subtotal===0?0:subtotal>=999?0:79
 const setQ=(id,q)=>setCart(c=>{const n={...c};if(q<=0)delete n[id];else n[id]=q;return n})
 return <section className="section page narrow">
  <span className="eyebrow">Your order</span><h1 className="page-title">Cart</h1>
  {!items.length?<div className="empty"><Icon n="cart"/><b>Your cart is empty</b><p>Beautiful kitchens start with one good piece.</p><a className="btn" href="#/shop">Start shopping</a></div>
  :<div className="cart-layout"><div className="cart-list">
    {items.map(x=><div className="cart-row" key={x.id}><div className="cart-thumb"><Visual p={x}/></div>
     <div className="grow"><a href={'#/product/'+x.id}><b>{x.name}</b></a><small className="muted">{x.size} · {inr(x.price)} each</small>
      <div className="qty small-qty"><button onClick={()=>setQ(x.id,x.qty-1)}>−</button><b>{x.qty}</b><button onClick={()=>setQ(x.id,x.qty+1)}>+</button></div></div>
     <div className="cart-amt"><b>{inr(x.price*x.qty)}</b><button className="textbtn" onClick={()=>setQ(x.id,0)}><Icon n="trash"/> Remove</button></div>
    </div>)}
   </div>
   <aside className="summary"><h3>Order summary</h3>
    <div className="lv"><small>Subtotal</small><b>{inr(subtotal)}</b></div>
    <div className="lv"><small>Delivery</small><b>{delivery===0?'FREE':inr(delivery)}</b></div>
    {delivery>0&&<p className="muted">Add {inr(999-subtotal)} more for free delivery.</p>}
    <div className="lv total"><small>Total</small><b>{inr(subtotal+delivery)}</b></div>
    <a className="btn full" href="#/checkout">Proceed to checkout <Icon n="arrow"/></a>
    <a className="btn ghost full" href="#/shop">Continue shopping</a>
    <p className="note">Illustrative prices · demo checkout</p>
   </aside></div>}
 </section>
}

function Checkout({items,subtotal,done}){
 const [f,setF]=useState({name:'',phone:'',address:'',city:'Ahmedabad',pin:'',pay:'UPI',upi:''})
 const [err,setErr]=useState('')
 const delivery=subtotal>=999||subtotal===0?0:79,total=subtotal+delivery
 const set=(k,v)=>setF({...f,[k]:v})
 const place=e=>{e.preventDefault()
  if(!f.name.trim()||f.phone.replace(/\D/g,'').length<10||!f.address.trim()||f.pin.length<6){setErr('Please add your name, 10-digit phone, full address and 6-digit PIN code.');return}
  if(f.pay==='UPI'&&!f.upi.includes('@')){setErr('Please enter a valid UPI ID (for example name@upi), or choose Cash on Delivery.');return}
  done({id:'MDH-'+Math.floor(1047+Math.random()*400),name:f.name,phone:f.phone,city:f.city,address:f.address,pin:f.pin,
   items:items.map(x=>({name:x.name,qty:x.qty,price:x.price})),total,pay:f.pay,status:'New',date:'25 Dec 2026'})}
 if(!items.length)return <section className="section page narrow"><div className="empty"><Icon n="cart"/><b>Nothing to check out</b><a className="btn" href="#/shop">Go to shop</a></div></section>
 return <section className="section page narrow">
  <a className="backlink" href="#/cart"><Icon n="back"/> Back to cart</a>
  <span className="eyebrow">Demo checkout</span><h1 className="page-title">Checkout</h1>
  <form className="checkout" onSubmit={place}>
   <div className="form-card"><h3>Delivery details</h3>
    <label>Full name<input value={f.name} onChange={e=>set('name',e.target.value)} placeholder="Your name"/></label>
    <label>Phone / WhatsApp<input inputMode="tel" value={f.phone} onChange={e=>set('phone',e.target.value)} placeholder="10-digit mobile number"/></label>
    <label>Full address<textarea rows="3" value={f.address} onChange={e=>set('address',e.target.value)} placeholder="House / flat, street, landmark"/></label>
    <div className="two"><label>City<input value={f.city} onChange={e=>set('city',e.target.value)}/></label>
    <label>PIN code<input inputMode="numeric" maxLength="6" value={f.pin} onChange={e=>set('pin',e.target.value.replace(/\D/g,''))} placeholder="380001"/></label></div>
   </div>
   <div className="form-card"><h3>Payment</h3>
    {[['UPI','Pay now by UPI','GPay, PhonePe, Paytm and all UPI apps'],['COD','Cash on Delivery','Pay when your order arrives']].map(([v,t,d])=>
     <label className={'pay-opt '+(f.pay===v?'on':'')} key={v}><input type="radio" name="pay" checked={f.pay===v} onChange={()=>set('pay',v)}/><span><b>{t}</b><small>{d}</small></span></label>)}
    {f.pay==='UPI'&&<label>Your UPI ID<input value={f.upi} onChange={e=>set('upi',e.target.value)} placeholder="name@upi"/></label>}
    <div className="lv"><small>Items ({items.reduce((a,x)=>a+x.qty,0)})</small><b>{inr(subtotal)}</b></div>
    <div className="lv"><small>Delivery</small><b>{delivery===0?'FREE':inr(delivery)}</b></div>
    <div className="lv total"><small>Total to pay</small><b>{inr(total)}</b></div>
    {err&&<p className="error">{err}</p>}
    <button className="btn full" type="submit">Place demo order · {inr(total)}</button>
    <p className="note">Demo only — no real payment is taken and no real order is placed.</p>
   </div>
  </form>
 </section>
}

function Success({o}){
 return <section className="section page narrow center">
  <span className="success-ic"><Icon n="check"/></span>
  <h1 className="page-title">Order confirmed</h1>
  <p className="lead">Thank you{o?', '+o.name.split(' ')[0]:''}. This demo order now appears in the admin panel, exactly as a real order would.</p>
  {o&&<div className="summary left">
   <div className="lv"><small>Order ID</small><b>{o.id}</b></div>
   <div className="lv"><small>Payment</small><b>{o.pay==='COD'?'Cash on Delivery':'UPI'}</b></div>
   <div className="lv"><small>Deliver to</small><b>{o.city} {o.pin}</b></div>
   {o.items.map((x,i)=><div className="lv" key={i}><small>{x.name} × {x.qty}</small><b>{inr(x.price*x.qty)}</b></div>)}
   <div className="lv total"><small>Total</small><b>{inr(o.total)}</b></div>
  </div>}
  <div className="hero-cta center-cta"><a className="btn" href="#/admin">See it in admin <Icon n="arrow"/></a><a className="btn ghost" href="#/shop">Continue shopping</a></div>
 </section>
}

function Wishlist({products,add,wish,toggleWish}){
 return <section className="section page">
  <span className="eyebrow">Saved for later</span><h1 className="page-title">Wishlist</h1>
  {products.length?<div className="grid">{products.map(p=><Card key={p.id} p={p} add={add} wish={wish} toggleWish={toggleWish}/>)}</div>
  :<div className="empty"><Icon n="heart"/><b>Nothing saved yet</b><p>Tap the heart on any product to save it here.</p><a className="btn" href="#/shop">Browse products</a></div>}
 </section>
}

/* ---------- ADMIN: no site header/topbar, sticky tabs, label/value cards, bottom sheet ---------- */
function Admin({products,setProducts,orders,setOrders,show}){
 const [tab,setTab]=useState('Dashboard')
 const [sel,setSel]=useState(null)
 const revenue=orders.reduce((a,o)=>a+o.total,0)
 const aov=orders.length?Math.round(revenue/orders.length):0
 const week=[['Thu',8200],['Fri',11400],['Sat',15800],['Sun',13200],['Mon',9800],['Tue',12400],['Wed',revenue]]
 const max=Math.max(...week.map(w=>w[1]))
 const customers=useMemo(()=>{const m={};orders.forEach(o=>{if(!m[o.name])m[o.name]={name:o.name,phone:o.phone,city:o.city,orders:0,spent:0};m[o.name].orders++;m[o.name].spent+=o.total});return Object.values(m)},[orders])
 const setStatus=(id,s)=>{setOrders(orders.map(o=>o.id===id?{...o,status:s}:o));setSel(sel&&sel.id===id?{...sel,status:s}:sel);show('Order '+id+' → '+s)}
 const editP=(id,k,v)=>setProducts(products.map(p=>p.id===id?{...p,[k]:Math.max(0,+v||0)}:p))
 const TABS=[['Dashboard','grid'],['Orders','box'],['Products','shop'],['Customers','users'],['Insights','chart']]
 const statusCls=s=>({New:'st-new',Packed:'st-pack',Shipped:'st-ship',Delivered:'st-del',Cancelled:'st-can'}[s]||'')

 return <div className="admin">
  <div className="admin-head">
   <div><span className="eyebrow">Madhuram · Owner panel</span><h1>Admin</h1><p className="muted">Demo data · illustrative prices</p></div>
   <a className="btn ghost small" href="#/"><Icon n="home"/> Store</a>
  </div>
  <nav className="admin-tabs">{TABS.map(([t,ic])=><button key={t} className={tab===t?'on':''} onClick={()=>setTab(t)}><Icon n={ic}/>{t}{t==='Orders'&&orders.some(o=>o.status==='New')&&<em>{orders.filter(o=>o.status==='New').length}</em>}</button>)}</nav>

  {tab==='Dashboard'&&<>
   <div className="kpi-grid">
    {[['Revenue (demo period)',inr(revenue),'+18% vs last week'],['Orders',orders.length,orders.filter(o=>o.status==='New').length+' new to pack'],['Avg. order value',inr(aov),'+6% vs last week'],['Products live',products.length,products.filter(p=>p.stock<=10).length+' low on stock']].map(([k,v,d])=>
     <div className="lv kpi" key={k}><small>{k}</small><b>{v}</b><span className="growth"><Icon n="up"/>{d}</span></div>)}
   </div>
   <div className="panel"><div className="panel-head"><h3>Sales — last 7 days</h3><span className="muted">Illustrative</span></div>
    <div className="chart">{week.map(([d,v])=><div className="bar-wrap" key={d}><small>{inr(v).replace(',000','k')}</small><div className="bar" style={{height:Math.max(8,v/max*130)+'px'}}/><span>{d}</span></div>)}</div>
   </div>
   <div className="panel"><div className="panel-head"><h3>Recent orders</h3><button className="textbtn" onClick={()=>setTab('Orders')}>View all <Icon n="arrow"/></button></div>
    {orders.slice(0,4).map(o=><button className="order-row" key={o.id} onClick={()=>setSel(o)}><span className="grow"><b>{o.id} · {o.name}</b><small>{o.date} · {o.pay} · {o.city}</small></span><b>{inr(o.total)}</b><span className={'status '+statusCls(o.status)}>{o.status}</span></button>)}
   </div>
   <div className="panel"><h3>Low stock — reorder soon</h3>
    {products.filter(p=>p.stock<=12).map(p=><div className="lv" key={p.id}><small>{p.name}</small><b className="low">{p.stock} left</b></div>)}
   </div>
  </>}

  {tab==='Orders'&&<div className="panel flush">
   <div className="panel-head pad"><h3>All orders ({orders.length})</h3><span className="muted">Tap an order for details</span></div>
   {orders.map(o=><button className="order-row" key={o.id} onClick={()=>setSel(o)}><span className="grow"><b>{o.id} · {o.name}</b><small>{o.date} · {o.items.reduce((a,x)=>a+x.qty,0)} items · {o.pay} · {o.city}</small></span><b>{inr(o.total)}</b><span className={'status '+statusCls(o.status)}>{o.status}</span></button>)}
  </div>}

  {tab==='Products'&&<div className="panel flush">
   <div className="panel-head pad"><h3>Products ({products.length})</h3><span className="muted">Edit price / stock — store updates instantly</span></div>
   {products.map(p=><div className="prod-row" key={p.id}>
    <div className="cart-thumb"><Visual p={p}/></div>
    <div className="grow"><b>{p.name}</b><small className="muted">{p.cat} · {p.size}</small>
     <div className="edit-row">
      <label>Price ₹<input type="number" value={p.price} onChange={e=>editP(p.id,'price',e.target.value)}/></label>
      <label>Stock<input type="number" value={p.stock} onChange={e=>editP(p.id,'stock',e.target.value)}/></label>
      <button className="btn ghost small" onClick={()=>{editP(p.id,'stock',p.stock>0?0:20);show(p.stock>0?'Marked out of stock':'Back in stock')}}>{p.stock>0?'Mark out of stock':'Restock 20'}</button>
     </div></div>
   </div>)}
  </div>}

  {tab==='Customers'&&<div className="panel flush">
   <div className="panel-head pad"><h3>Customers ({customers.length})</h3><span className="muted">From demo orders</span></div>
   {customers.map(c=><div className="order-row static" key={c.name}><span className="avatar">{c.name[0]}</span><span className="grow"><b>{c.name}</b><small>{c.phone} · {c.city}</small></span><span className="right"><b>{inr(c.spent)}</b><small>{c.orders} order{c.orders>1?'s':''}</small></span></div>)}
  </div>}

  {tab==='Insights'&&<>
   <div className="kpi-grid">
    {[['Revenue growth','+18%','vs previous week'],['Repeat customers','32%','of demo orders'],['Avg. order value',inr(aov),'+6% this week'],['UPI share',Math.round(orders.filter(o=>o.pay==='UPI').length/Math.max(1,orders.length)*100)+'%','rest is COD']].map(([k,v,d])=>
     <div className="lv kpi" key={k}><small>{k}</small><b>{v}</b><span className="growth"><Icon n="up"/>{d}</span></div>)}
   </div>
   <div className="panel"><h3>Sales by category</h3>
    {CATS.slice(1).map((c,i)=>{const v=[86,72,58,44,31][i];return <div className="cat-bar" key={c}><span>{c}</span><div className="track"><div style={{width:v+'%'}}/></div><b>{v}%</b></div>})}
    <p className="note">Illustrative demo insights — real numbers appear once the store is live.</p>
   </div>
   <div className="panel"><h3>What this means</h3>
    <div className="lv"><small>Best category</small><b>Cookware drives most sales</b></div>
    <div className="lv"><small>Opportunity</small><b>Bundle dinner sets for gifting season</b></div>
    <div className="lv"><small>Watch</small><b>{products.filter(p=>p.stock<=10).length} products low on stock</b></div>
   </div>
  </>}

  {sel&&<div className="sheet-wrap" onClick={()=>setSel(null)}>
   <div className="sheet" onClick={e=>e.stopPropagation()}>
    <span className="sheet-grip"/>
    <div className="panel-head"><div><span className="eyebrow">Order detail</span><h3>{sel.id}</h3></div>
     <span className={'status '+statusCls(sel.status)}>{sel.status}</span>
     <button className="iconbtn bordered" onClick={()=>setSel(null)} aria-label="Close"><Icon n="x"/></button></div>
    <div className="lv-grid">
     {[['Customer',sel.name],['Phone',sel.phone],['City',sel.city+(sel.pin?' '+sel.pin:'')],['Date',sel.date],['Payment',sel.pay==='COD'?'Cash on Delivery':'UPI'],['Total',inr(sel.total)]].map(([k,v])=><div className="lv" key={k}><small>{k}</small><b>{v}</b></div>)}
    </div>
    {sel.address&&<div className="lv"><small>Address</small><b>{sel.address}</b></div>}
    <h4 className="sheet-sub">Items</h4>
    {sel.items.map((x,i)=><div className="lv" key={i}><small>{x.name} × {x.qty}</small><b>{inr(x.price*x.qty)}</b></div>)}
    <h4 className="sheet-sub">Update status</h4>
    <div className="status-btns">{['New','Packed','Shipped','Delivered','Cancelled'].map(s=><button key={s} className={sel.status===s?'on':''} onClick={()=>setStatus(sel.id,s)}>{s}</button>)}</div>
    <a className="btn ghost full" href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer"><Icon n="wa"/> Message customer on WhatsApp</a>
   </div>
  </div>}
 </div>
}

createRoot(document.getElementById('root')).render(<App/>)
