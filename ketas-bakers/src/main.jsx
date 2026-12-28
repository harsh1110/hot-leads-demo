import React,{useEffect,useMemo,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {CakeSlice,CalendarDays,Check,ChefHat,ChevronRight,Clock,GraduationCap,Heart,Home,IndianRupee,Instagram,LayoutDashboard,MapPin,Menu,MessageCircle,Minus,Package,Phone,Plus,Search,ShoppingBag,ShoppingCart,Sparkles,Trash2,Users,UtensilsCrossed,X,ClipboardList,Mail,Star,ArrowRight,CircleCheck,Video,Play,Lock,Download,MonitorPlay,Radio,Eye,Truck,Tag,LayoutGrid,Cake,Cookie,Donut,Signal,CalendarCheck,BookOpen,Send,ArrowLeft,ListVideo,UserCheck,PackageCheck,CircleX,Timer,Ticket,CheckCheck} from 'lucide-react'
import './style.css'

const PHONE='7567039033'
const WA='https://wa.me/91'+PHONE
const img=n=>'images/'+n+'.jpg'
const money=n=>'₹'+Number(n).toLocaleString('en-IN')

const PRODUCTS0=[
 {id:'custom-cake',name:'Custom Cake',cat:'Custom Cakes',price:899,img:'p-custom',desc:'A cake designed around your occasion, flavour and theme, baked fresh to order in Satellite.',options:['500 g','1 kg','2 kg'],tag:'Made to order'},
 {id:'birthday-cake',name:'Birthday Cake',cat:'Custom Cakes',price:699,img:'p-birthday',desc:'Soft, fresh birthday cakes with your message, colours and favourite flavour.',options:['500 g','1 kg','2 kg'],tag:'Bestseller'},
 {id:'cupcakes-6',name:'Cupcakes (6)',cat:'Cupcakes',price:399,img:'p-cupcakes',desc:'A box of six swirled cupcakes in assorted flavours, perfect for gifting and parties.',options:['Box of 6','Box of 12'],tag:'Assorted'},
 {id:'brownie-box',name:'Brownie Box',cat:'Desserts',price:499,img:'p-brownie',desc:'Rich, fudgy chocolate brownies baked in small batches.',options:['Box of 6','Box of 12'],tag:'Small batch'},
 {id:'cheesecake',name:'Cheesecake',cat:'Desserts',price:999,img:'p-cheesecake',desc:'Creamy baked cheesecake topped with fresh berries.',options:['500 g','1 kg'],tag:'Premium'},
 {id:'theme-cake',name:'Theme Cake',cat:'Custom Cakes',price:1299,img:'p-theme',desc:'Character and theme cakes crafted for kids birthdays and special celebrations.',options:['1 kg','2 kg','3 kg'],tag:'Custom theme'},
 {id:'dessert-jar',name:'Dessert Jar',cat:'Desserts',price:199,img:'p-jar',desc:'Layered dessert jars, easy to serve and lovely to gift.',options:['Single jar','Pack of 4','Pack of 8'],tag:'Gifting'},
 {id:'cupcake-party',name:'Cupcake Party Box',cat:'Cupcakes',price:749,img:'cat-cupcakes',desc:'Colourful cupcakes for birthdays, office treats and celebrations.',options:['Box of 12','Box of 24'],tag:'Party'},
]
const CLASSES0=[
 {id:'baking-basics',name:'Beginner Baking Basics',date:'Sun, 4 Jan 2027',time:'11:00 AM to 2:00 PM',level:'Beginner',duration:'3 hours',seats:12,filled:7,price:1499,img:'p-class',desc:'Start from zero with Chef Siddhi. Learn batter basics, oven settings, sponges and simple frosting, and take home what you bake.',learn:['Cake sponge basics','Oven and tin guide','Whipping and frosting','Storage and serving tips']},
 {id:'cake-decoration',name:'Cake Decoration Masterclass',date:'Sat, 10 Jan 2027',time:'11:00 AM to 3:00 PM',level:'Intermediate',duration:'4 hours',seats:10,filled:6,price:2499,img:'cat-classes',desc:'Level up your finishing with smooth icing, piping, floral touches and clean edges.',learn:['Smooth buttercream finish','Piping borders and flowers','Colour mixing','Photo ready presentation']},
 {id:'cupcakes-frosting',name:'Cupcakes and Frosting',date:'Sun, 11 Jan 2027',time:'12:00 PM to 3:00 PM',level:'Beginner',duration:'3 hours',seats:12,filled:4,price:1299,img:'cat-cupcakes',desc:'Bake soft cupcakes and master swirls, fillings and toppings.',learn:['Cupcake batter','Frosting swirls','Fillings and toppings','Boxing for gifting']},
 {id:'cheesecake-special',name:'Cheesecake Special',date:'Sat, 17 Jan 2027',time:'11:00 AM to 2:00 PM',level:'Intermediate',duration:'3 hours',seats:8,filled:5,price:1999,img:'p-cheesecake',desc:'Baked and no bake cheesecakes with berry toppings and clean slices.',learn:['Crust and filling','Baking without cracks','Berry compote','Chilling and slicing']},
 {id:'theme-cake-workshop',name:'Theme Cake Workshop',date:'Sun, 18 Jan 2027',time:'10:00 AM to 3:00 PM',level:'Advanced',duration:'5 hours',seats:8,filled:3,price:3499,img:'p-theme',desc:'Plan, stack and decorate a full theme cake from sketch to finish.',learn:['Theme planning','Stacking and support','Fondant accents','Transport safely']},
 {id:'kids-baking',name:'Kids Baking Fun',date:'Sat, 24 Jan 2027',time:'11:00 AM to 1:00 PM',level:'Kids',duration:'2 hours',seats:15,filled:9,price:999,img:'hero-cupcakes',desc:'A joyful hands on class where kids bake and decorate their own cupcakes.',learn:['Mixing and measuring','Decorating cupcakes','Kitchen safety','Take home box']},
]

const ONLINE_CLASSES=[
 {id:'online-baking-basics',name:'Online Beginner Baking',mode:'online',date:'Starts Sun, 4 Jan 2027',time:'Live 4:00 PM to 5:30 PM',level:'Beginner',duration:'4 live sessions',seats:30,filled:18,price:999,img:'p-class',desc:'Learn baking from home with live sessions by Chef Siddhi, recordings and recipe sheets for enrolled students.',learn:['Cake sponge basics','Oven and tin guide','Whipping and frosting','Live doubt solving']},
 {id:'online-decoration',name:'Online Cake Decoration',mode:'online',date:'Starts Sat, 10 Jan 2027',time:'Live 5:00 PM to 6:30 PM',level:'Intermediate',duration:'4 live sessions',seats:25,filled:11,price:1799,img:'cat-classes',desc:'Piping, smooth icing and floral decoration, live online with recordings to revise anytime.',learn:['Smooth buttercream finish','Piping borders and flowers','Colour mixing','Photo ready presentation']},
 {id:'online-cheesecake',name:'Online Cheesecake Special',mode:'online',date:'Starts Sat, 17 Jan 2027',time:'Live 4:00 PM to 5:30 PM',level:'Intermediate',duration:'2 live sessions',seats:20,filled:8,price:1299,img:'p-cheesecake',desc:'Baked and no bake cheesecake from your own kitchen, with recordings and recipe PDF.',learn:['Crust and filling','Baking without cracks','Berry compote','Chilling and slicing']},
]
CLASSES0.forEach(c=>c.mode='offline')
const LESSONS0=[
 {id:'LS-1',classId:'online-baking-basics',title:'Session 1: Sponge Cake Basics',type:'Recording',when:'4 Jan 2027',duration:'1 hr 24 min',link:'Recording available'},
 {id:'LS-2',classId:'online-baking-basics',title:'Session 2: Whipping and Frosting',type:'Live',when:'11 Jan 2027, 4:00 PM',duration:'1 hr 30 min',link:'Join link shared to enrolled students'},
 {id:'LS-3',classId:'online-baking-basics',title:'Recipe Sheet: Vanilla Sponge',type:'Material',when:'PDF',duration:'2 pages',link:'Download for enrolled students'},
 {id:'LS-4',classId:'online-decoration',title:'Session 1: Smooth Icing Finish',type:'Recording',when:'10 Jan 2027',duration:'1 hr 10 min',link:'Recording available'},
 {id:'LS-5',classId:'online-decoration',title:'Session 2: Piping Flowers Live',type:'Live',when:'17 Jan 2027, 5:00 PM',duration:'1 hr 30 min',link:'Join link shared to enrolled students'},
 {id:'LS-6',classId:'baking-basics',title:'Class Notes: Baking Basics',type:'Material',when:'PDF',duration:'3 pages',link:'For offline batch students'},
]
const ORDERS0=[
 {id:'KB-1042',customer:'Priya Shah',phone:'98XXXXXX21',items:'Birthday Cake 1 kg x1',total:899,status:'New',when:'Today, 10:24 AM',note:'Message: Happy Birthday Aarav'},
 {id:'KB-1041',customer:'Rohan Mehta',phone:'97XXXXXX08',items:'Cupcakes (6) x2',total:798,status:'Confirmed',when:'Today, 9:10 AM',note:'Pickup in evening'},
 {id:'KB-1040',customer:'Neha Desai',phone:'99XXXXXX55',items:'Cheesecake 500 g x1',total:999,status:'Delivered',when:'Yesterday',note:'Berry topping'},
]
const STUDENTS0=[
 {id:'ST-201',name:'Aisha Khan',phone:'98XXXXXX14',cls:'Beginner Baking Basics',seats:1,status:'Confirmed',when:'4 Jan 2027'},
 {id:'ST-202',name:'Kavya Patel',phone:'97XXXXXX62',cls:'Cake Decoration Masterclass',seats:2,status:'Enquiry',when:'10 Jan 2027'},
 {id:'ST-203',name:'Meera Joshi',phone:'99XXXXXX37',cls:'Kids Baking Fun',seats:1,status:'Confirmed',when:'24 Jan 2027'},
]
const ENQ0=[
 {id:'EN-301',name:'Sneha Rao',phone:'98XXXXXX90',type:'Custom cake',detail:'2 kg theme cake for daughter birthday next week',status:'New'},
 {id:'EN-300',name:'Viral Shah',phone:'97XXXXXX41',type:'Class enquiry',detail:'Weekend batch for beginners, 2 seats',status:'Replied'},
]

function useHash(){
 const [h,setH]=useState(location.hash||'#/')
 useEffect(()=>{const f=()=>{setH(location.hash||'#/');window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 return h.replace(/^#\/?/,'')
}
const go=p=>{location.hash='#/'+p}

function App(){
 const route=useHash()
 const [products,setProducts]=useState(PRODUCTS0)
 const [classes,setClasses]=useState([...CLASSES0,...ONLINE_CLASSES])
 const [lessons,setLessons]=useState(LESSONS0)
 const [enrolled,setEnrolled]=useState(['online-baking-basics','baking-basics'])
 const [orders,setOrders]=useState(ORDERS0)
 const [students,setStudents]=useState(STUDENTS0)
 const [enquiries,setEnquiries]=useState(ENQ0)
 const [cart,setCart]=useState([])
 const [toast,setToast]=useState('')
 const show=m=>{setToast(m);setTimeout(()=>setToast(''),2600)}
 const addCart=(p,opt)=>{setCart(c=>{const k=p.id+'|'+opt;const f=c.find(x=>x.key===k);return f?c.map(x=>x.key===k?{...x,qty:x.qty+1}:x):[...c,{key:k,id:p.id,name:p.name,img:p.img,price:p.price,opt,qty:1}]});show(p.name+' added to cart')}
 const ctx={products,setProducts,classes,setClasses,orders,setOrders,students,setStudents,enquiries,setEnquiries,cart,setCart,addCart,show,lessons,setLessons,enrolled,setEnrolled}
 if(route==='admin')return <><Admin ctx={ctx}/>{toast&&<div className="toast"><Check size={16}/>{toast}</div>}</>
 let page=<HomePage ctx={ctx}/>
 if(route==='shop')page=<Shop ctx={ctx}/>
 else if(route.startsWith('product/'))page=<ProductPage ctx={ctx} id={route.split('/')[1]}/>
 else if(route==='cart')page=<CartPage ctx={ctx}/>
 else if(route==='checkout')page=<Checkout ctx={ctx}/>
 else if(route==='classes')page=<Classes ctx={ctx}/>
 else if(route.startsWith('class/'))page=<ClassPage ctx={ctx} id={route.split('/')[1]}/>
 else if(route.startsWith('enrol/'))page=<Enrol ctx={ctx} id={route.split('/')[1]}/>
 else if(route==='my-classes')page=<MyClasses ctx={ctx}/>
 else if(route==='custom')page=<Custom ctx={ctx}/>
 return <div className="site"><Header cart={cart} route={route}/><main>{page}</main><Footer/>{toast&&<div className="toast"><Check size={16}/>{toast}</div>}<a className="wa-float" href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={24}/></a></div>
}

function Logo({light}){
 return <a className={'logo'+(light?' light':'')} href="#/">
  <span className="logo-k">K</span>
  <span className="logo-text"><strong>Keta's Bakers</strong><em>by Chef Siddhi</em></span>
 </a>
}
function Header({cart,route}){
 const [open,setOpen]=useState(false)
 useEffect(()=>setOpen(false),[route])
 const count=cart.reduce((a,c)=>a+c.qty,0)
 const links=[['Home',''],['Shop','shop'],['Classes','classes'],['Custom Cake','custom'],['My Classes','my-classes'],['Admin','admin']]
 return <header className="header">
  <Logo/>
  <nav className="desk-nav">{links.map(([l,p])=><a key={l} href={'#/'+p}>{l}</a>)}</nav>
  <div className="head-actions">
   <a className="icon-btn" href="#/cart" aria-label="Cart"><ShoppingBag size={20}/>{count>0&&<b>{count}</b>}</a>
   <a className="btn small desk-only" href="#/classes"><CalendarCheck size={15}/> Book Class</a>
   <button className="icon-btn menu-btn" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X size={21}/>:<Menu size={21}/>}</button>
  </div>
  {open&&<nav className="mobile-nav">{links.map(([l,p])=><a key={l} href={'#/'+p} onClick={()=>setOpen(false)}>{l}<ChevronRight size={16}/></a>)}
   <a className="btn" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a></nav>}
 </header>
}
function Footer(){
 return <footer className="footer">
  <Logo light/>
  <p className="foot-line"><MapPin size={15}/> Satellite, Ahmedabad</p>
  <p className="foot-line"><Phone size={15}/> <a href={'tel:+91'+PHONE}>+91 {PHONE}</a></p>
  <p className="foot-line"><Instagram size={15}/> @ketasbakersbychefsiddhi</p>
  <div className="foot-links"><a href="#/shop">Shop</a><a href="#/classes">Baking Classes</a><a href="#/custom">Custom Cake</a><a href="#/admin">Admin</a></div>
  <p className="demo-note">Demo concept, prices illustrative</p>
 </footer>
}

function HomePage({ctx}){
 return <>
 <section className="hero">
  <div className="hero-copy">
   <p className="eyebrow">Home Bakery and Baking Classes in Satellite, Ahmedabad</p>
   <h1>Cakes Baked<br/>With <span className="script">Love</span></h1>
   <p className="lead">Custom cakes, desserts and baking classes made fresh in Satellite, Ahmedabad, baked to order for your sweetest moments.</p>
   <div className="hero-cta">
    <a className="btn" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Book Now</a>
    <a className="btn ghost" href="#/classes"><GraduationCap size={16}/> View Classes</a>
   </div>
   <p className="hero-points"><UtensilsCrossed size={15}/> Made fresh <span>•</span> Custom designs <span>•</span> Small batches</p>
  </div>
  <div className="hero-media">
   <div className="arch"><img src={img('hero-cake')} alt="Pink celebration cake"/></div>
   <div className="hero-round"><img src={img('hero-cupcakes')} alt="Assorted cupcakes"/></div>
  </div>
 </section>

 <section className="section">
  <h2 className="explore-title"><span/>Explore<span/></h2>
  <div className="cat-grid">
   {[['Custom Cakes','cat-cakes','shop'],['Cupcakes','cat-cupcakes','shop'],['Classes','cat-classes','classes'],['Desserts','cat-desserts','shop']].map(([n,i,p])=>
    <a className="cat-card" key={n} href={'#/'+p}><img src={img(i)} alt={n}/><span>{n}</span></a>)}
  </div>
 </section>

 <section className="section tint">
  <h2 className="sec-title">Our <em>Services</em></h2>
  <p className="sec-sub">Prices illustrative, final quote on WhatsApp</p>
  <div className="prod-grid">{ctx.products.slice(0,8).map(p=><ProductCard key={p.id} p={p} ctx={ctx}/>)}</div>
  <div className="center"><a className="btn ghost" href="#/shop"><ShoppingBag size={16}/> View Shop</a></div>
 </section>

 <section className="section">
  <div className="academy-head">
   <div><p className="eyebrow"><GraduationCap size={15}/> Baking Academy</p>
   <h2 className="sec-title left">Learn to Bake with <em>Chef Siddhi</em></h2>
   <p className="lead small">Offline at the academy or live online from home, with recordings and recipe sheets for enrolled students.</p></div>
   <a className="btn" href="#/classes"><GraduationCap size={16}/> All Classes</a>
  </div>
  <div className="class-grid">{ctx.classes.slice(0,3).map(c=><ClassCard key={c.id} c={c}/>)}</div>
 </section>

 <section className="banner">
  <div className="banner-copy"><h2>Sweet Moments,<br/><span className="script">Made Fresh</span></h2>
  <a className="btn light" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a></div>
  <img src={img('banner')} alt="Celebration cake table"/>
 </section>

 <section className="benefits">
  {[[CakeSlice,'Made To Order','Freshly baked for every occasion.'],[Sparkles,'Custom Themes','Designed around your taste and style.'],[ChefHat,'Baking Classes','Learn, bake and create with Chef Siddhi.']].map(([Icon,t,d])=>
   <div className="benefit" key={t}><Icon size={26}/><h3>{t}</h3><p>{d}</p></div>)}
 </section>
 </>
}
function ProductCard({p,ctx}){
 return <article className="prod-card">
  <a href={'#/product/'+p.id}><img src={img(p.img)} alt={p.name}/></a>
  <span className="tag"><Tag size={11}/>{p.tag}</span>
  <h3>{p.name}</h3>
  <p className="price">{money(p.price)} <small>onwards</small></p>
  <div className="card-actions">
   <a className="btn ghost small" href={'#/product/'+p.id}><Eye size={15}/> View</a>
   <button className="btn small" onClick={()=>ctx.addCart(p,p.options[0])}><ShoppingCart size={15}/> Add</button>
  </div>
 </article>
}
function ClassCard({c}){
 const left=c.seats-c.filled
 return <article className="class-card">
  <a href={'#/class/'+c.id}><img src={img(c.img)} alt={c.name}/></a>
  <div className="class-body">
   <span className="tag pink">{c.mode==='online'?<><Video size={11}/> Online Live</>:<><Signal size={11}/> {c.level}</>}</span>
   <h3>{c.name}</h3>
   <p className="meta"><CalendarDays size={15}/> {c.date}</p>
   <p className="meta"><Clock size={15}/> {c.time} · {c.duration}</p>
   <p className="meta">{c.mode==='online'?<><Video size={15}/> Live online + recordings</>:<><MapPin size={15}/> Satellite, Ahmedabad</>}</p>
   <div className="seatbar"><i style={{width:Math.min(100,c.filled/c.seats*100)+'%'}}/></div>
   <p className="seats"><Users size={15}/> {left>0?left+' seats left of '+c.seats:'Batch full'}</p>
   <div className="class-foot"><span className="price">{money(c.price)}</span>
   <a className="btn small" href={'#/enrol/'+c.id}><Ticket size={15}/> Book Seat</a></div>
  </div>
 </article>
}

function Shop({ctx}){
 const cats=[['All',LayoutGrid],['Custom Cakes',Cake],['Cupcakes',Donut],['Desserts',Cookie]]
 const [cat,setCat]=useState('All');const [q,setQ]=useState('')
 const list=ctx.products.filter(p=>(cat==='All'||p.cat===cat)&&p.name.toLowerCase().includes(q.toLowerCase()))
 return <section className="section page">
  <h2 className="sec-title">Our <em>Shop</em></h2>
  <p className="sec-sub">Fresh cakes and desserts, prices illustrative</p>
  <label className="search"><Search size={17}/><input placeholder="Search cakes, cupcakes, desserts" value={q} onChange={e=>setQ(e.target.value)}/></label>
  <div className="chips">{cats.map(([c,Icon])=><button key={c} className={cat===c?'chip on':'chip'} onClick={()=>setCat(c)}><Icon size={14}/>{c}</button>)}</div>
  <div className="prod-grid">{list.map(p=><ProductCard key={p.id} p={p} ctx={ctx}/>)}</div>
  {list.length===0&&<p className="empty">Nothing matched. Try another search.</p>}
 </section>
}
function ProductPage({ctx,id}){
 const p=ctx.products.find(x=>x.id===id)||ctx.products[0]
 const [opt,setOpt]=useState(p.options[0]);const [qty,setQty]=useState(1);const [note,setNote]=useState('')
 return <section className="section page detail">
  <a className="back" href="#/shop"><ArrowLeft size={15}/> Back to Shop</a>
  <div className="detail-grid">
   <img className="detail-img" src={img(p.img)} alt={p.name}/>
   <div>
    <span className="tag"><CakeSlice size={11}/>{p.cat}</span>
    <h2 className="detail-title">{p.name}</h2>
    <p className="price big">{money(p.price)} <small>onwards, illustrative</small></p>
    <p className="lead small">{p.desc}</p>
    <p className="field-label">Choose size or pack</p>
    <div className="chips">{p.options.map(o=><button key={o} className={opt===o?'chip on':'chip'} onClick={()=>setOpt(o)}>{o}</button>)}</div>
    <p className="field-label">Message on cake or note</p>
    <input className="input" placeholder="Example: Happy Birthday Aarav" value={note} onChange={e=>setNote(e.target.value)}/>
    <div className="qty-row">
     <div className="qty"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={16}/></button><b>{qty}</b><button onClick={()=>setQty(qty+1)}><Plus size={16}/></button></div>
     <button className="btn grow" onClick={()=>{for(let i=0;i<qty;i++)ctx.addCart(p,opt);go('cart')}}><ShoppingCart size={17}/> Add to Cart</button>
    </div>
    <a className="btn ghost full" href={WA+'?text='+encodeURIComponent('Hello, I want to order '+p.name+' ('+opt+'). '+(note?'Note: '+note:''))} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Order</a>
    <p className="meta"><MapPin size={15}/> Satellite, Ahmedabad · Made fresh to order</p>
   </div>
  </div>
 </section>
}
function CartPage({ctx}){
 const total=ctx.cart.reduce((a,c)=>a+c.price*c.qty,0)
 const setQty=(k,q)=>ctx.setCart(c=>q<1?c.filter(x=>x.key!==k):c.map(x=>x.key===k?{...x,qty:q}:x))
 return <section className="section page narrow">
  <h2 className="sec-title">Your <em>Cart</em></h2>
  {ctx.cart.length===0?<div className="empty-box"><ShoppingBag size={34}/><p>Your cart is empty.</p><a className="btn" href="#/shop"><ShoppingBag size={16}/> Browse Shop</a></div>:
  <>
   {ctx.cart.map(c=><div className="cart-row" key={c.key}>
    <img src={img(c.img)} alt={c.name}/>
    <div className="grow"><h3>{c.name}</h3><p className="meta">{c.opt}</p><p className="price">{money(c.price*c.qty)}</p></div>
    <div className="qty"><button onClick={()=>setQty(c.key,c.qty-1)}><Minus size={15}/></button><b>{c.qty}</b><button onClick={()=>setQty(c.key,c.qty+1)}><Plus size={15}/></button></div>
    <button className="icon-btn danger" onClick={()=>setQty(c.key,0)} aria-label="Remove"><Trash2 size={17}/></button>
   </div>)}
   <div className="total-card"><span>Total, illustrative</span><b>{money(total)}</b></div>
   <a className="btn full" href="#/checkout"><ShoppingCart size={16}/> Checkout</a>
   <a className="btn ghost full" href={WA+'?text='+encodeURIComponent('Hello, I want to order: '+ctx.cart.map(c=>c.name+' '+c.opt+' x'+c.qty).join(', '))} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Order</a>
  </>}
 </section>
}
function Checkout({ctx}){
 const [f,setF]=useState({name:'',phone:'',date:'',note:''});const [done,setDone]=useState(null)
 const total=ctx.cart.reduce((a,c)=>a+c.price*c.qty,0)
 const submit=e=>{e.preventDefault();const id='KB-'+(1043+ctx.orders.length)
  ctx.setOrders(o=>[{id,customer:f.name||'Guest',phone:f.phone,items:ctx.cart.map(c=>c.name+' '+c.opt+' x'+c.qty).join(', '),total,status:'New',when:'Just now',note:f.note},...o])
  ctx.setCart([]);setDone(id)}
 if(done)return <section className="section page narrow center"><CircleCheck size={54} className="ok-icon"/><h2 className="sec-title">Order <em>Placed</em></h2>
  <p className="lead small">Order {done} received. Keta's Bakers will confirm on WhatsApp shortly.</p>
  <a className="btn" href="#/classes"><GraduationCap size={16}/> View Classes</a></section>
 if(ctx.cart.length===0)return <section className="section page narrow center"><p className="empty">Cart is empty.</p><a className="btn" href="#/shop"><ShoppingBag size={16}/> Browse Shop</a></section>
 return <section className="section page narrow">
  <h2 className="sec-title">Check<em>out</em></h2>
  <form className="form" onSubmit={submit}>
   <label>Your name<input required className="input" value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="Full name"/></label>
   <label>WhatsApp number<input required className="input" inputMode="tel" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} placeholder="10 digit number"/></label>
   <label>Pickup or delivery date<input type="date" className="input" value={f.date} onChange={e=>setF({...f,date:e.target.value})}/></label>
   <label>Note<textarea className="input" rows="3" value={f.note} onChange={e=>setF({...f,note:e.target.value})} placeholder="Cake message, flavour, address area"/></label>
   <div className="total-card"><span>Total, illustrative</span><b>{money(total)}</b></div>
   <button className="btn full" type="submit"><PackageCheck size={16}/> Place Order</button>
   <p className="meta center">Payment and delivery confirmed on WhatsApp. No online payment in this demo.</p>
  </form>
 </section>
}
function Classes({ctx}){
 const [mode,setMode]=useState('all')
 const levels=['All','Beginner','Intermediate','Advanced','Kids']
 const [lv,setLv]=useState('All')
 const list=ctx.classes.filter(c=>(mode==='all'||c.mode===mode)&&(lv==='All'||c.level===lv))
 return <section className="section page">
  <p className="eyebrow center"><GraduationCap size={16}/> Keta's Baking Academy</p>
  <h2 className="sec-title">Baking <em>Classes</em></h2>
  <p className="sec-sub">Learn at the academy in Satellite, Ahmedabad, or live online from home. Online recordings and materials open only for students enrolled in that class. Prices illustrative.</p>
  <div className="mode-tabs">
   {[['all','All',LayoutGrid],['offline','Offline',MapPin],['online','Online Live',Video]].map(([k,l,Icon])=>
    <button key={k} className={mode===k?'on':''} onClick={()=>setMode(k)}><Icon size={16}/>{l}</button>)}
  </div>
  <div className="chips center">{levels.map(l=><button key={l} className={lv===l?'chip on':'chip'} onClick={()=>setLv(l)}>{l==='All'?<LayoutGrid size={14}/>:<Signal size={14}/>}{l}</button>)}</div>
  <div className="class-grid">{list.map(c=><ClassCard key={c.id} c={c}/>)}</div>
  {list.length===0&&<p className="empty">No classes in this filter yet.</p>}
  <div className="student-cta"><MonitorPlay size={26}/><div><h3>Already a student?</h3><p>Open your enrolled classes, live sessions and recordings.</p></div><a className="btn" href="#/my-classes"><MonitorPlay size={16}/> My Classes</a></div>
 </section>
}
function ClassPage({ctx,id}){
 const c=ctx.classes.find(x=>x.id===id)||ctx.classes[0]
 const left=c.seats-c.filled
 return <section className="section page detail">
  <a className="back" href="#/classes"><ArrowLeft size={15}/> All Classes</a>
  <div className="detail-grid">
   <img className="detail-img" src={img(c.img)} alt={c.name}/>
   <div>
    <span className="tag pink">{c.mode==='online'?<Video size={11}/>:<Signal size={11}/>} {c.mode==='online'?'Online Live':c.level}</span> <span className="tag"><Timer size={11}/>{c.duration}</span>
    <h2 className="detail-title">{c.name}</h2>
    <p className="price big">{money(c.price)} <small>per seat, illustrative</small></p>
    <p className="lead small">{c.desc}</p>
    <div className="info-grid">
     <div><CalendarDays size={18}/><span>Date</span><b>{c.date}</b></div>
     <div><Clock size={18}/><span>Time</span><b>{c.time}</b></div>
     <div><Users size={18}/><span>Seats</span><b>{left} left of {c.seats}</b></div>
     {c.mode==='online'?<div><Video size={18}/><span>Place</span><b>Live Online</b></div>:<div><MapPin size={18}/><span>Place</span><b>Satellite, Ahmedabad</b></div>}
    </div>
    <h3 className="mini-title">What you will learn</h3>
    <ul className="learn">{c.learn.map(l=><li key={l}><Check size={16}/>{l}</li>)}</ul>
    {c.mode==='online'&&<div className="online-box">
     <h3 className="mini-title"><Video size={19}/> Live Sessions and Recordings</h3>
     {ctx.lessons.filter(l=>l.classId===c.id).map(l=><div className="lesson-row" key={l.id}>
      <span className="lesson-icon">{l.type==='Live'?<Radio size={17}/>:l.type==='Material'?<Download size={17}/>:<Play size={17}/>}</span>
      <span className="grow"><b>{l.title}</b><small>{l.type} · {l.when} · {l.duration}</small></span>
      <Lock size={16} className="lock-icon"/>
     </div>)}
     <p className="access-note"><Lock size={15}/> Join link, recordings and recipe sheets open only for students enrolled in this class.</p>
    </div>}
    <a className="btn full" href={'#/enrol/'+c.id}><Ticket size={16}/> Book Seat</a>
    <a className="btn ghost full" href={WA+'?text='+encodeURIComponent('Hello, I want to join '+c.name+' on '+c.date)} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Ask on WhatsApp</a>
   </div>
  </div>
 </section>
}
function Enrol({ctx,id}){
 const c=ctx.classes.find(x=>x.id===id)||ctx.classes[0]
 const [f,setF]=useState({name:'',phone:'',seats:1,note:''});const [done,setDone]=useState(false)
 const submit=e=>{e.preventDefault()
  ctx.setStudents(s=>[{id:'ST-'+(204+s.length),name:f.name,phone:f.phone,cls:c.name,seats:Number(f.seats),status:'Enquiry',when:c.date},...s])
  ctx.setEnrolled(en=>en.includes(c.id)?en:[...en,c.id])
  ctx.setClasses(cs=>cs.map(x=>x.id===c.id?{...x,filled:Math.min(x.seats,x.filled+Number(f.seats))}:x))
  setDone(true)}
 if(done)return <section className="section page narrow center"><CircleCheck size={54} className="ok-icon"/>
  <h2 className="sec-title">Seat <em>Requested</em></h2>
  <p className="lead small">{f.name}, your enquiry for {c.name} on {c.date} is received. Chef Siddhi will confirm your seat on WhatsApp.</p>
  <div className="total-card"><span>{f.seats} seat, illustrative</span><b>{money(c.price*f.seats)}</b></div>
  <div className="hero-cta center-cta"><a className="btn" href="#/my-classes"><MonitorPlay size={16}/> My Classes</a><a className="btn ghost" href="#/classes"><GraduationCap size={16}/> More Classes</a></div></section>
 return <section className="section page narrow">
  <a className="back" href={'#/class/'+c.id}><ArrowLeft size={15}/> Class Details</a>
  <h2 className="sec-title">Book Your <em>Seat</em></h2>
  <div className="class-summary"><img src={img(c.img)} alt={c.name}/><div><h3>{c.name}</h3>
   <p className="meta"><CalendarDays size={15}/> {c.date} · {c.time}</p>
   <p className="meta"><Users size={15}/> {c.seats-c.filled} seats left · {money(c.price)} per seat</p></div></div>
  <form className="form" onSubmit={submit}>
   <label>Student name<input required className="input" value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="Full name"/></label>
   <label>WhatsApp number<input required className="input" inputMode="tel" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} placeholder="10 digit number"/></label>
   <label>Number of seats<select className="input" value={f.seats} onChange={e=>setF({...f,seats:e.target.value})}>{[1,2,3,4].map(n=><option key={n} value={n}>{n} seat{n>1?'s':''}</option>)}</select></label>
   <label>Note, optional<textarea className="input" rows="2" value={f.note} onChange={e=>setF({...f,note:e.target.value})} placeholder="Experience level or questions"/></label>
   <div className="total-card"><span>Total, illustrative</span><b>{money(c.price*f.seats)}</b></div>
   <button className="btn full" type="submit"><CalendarCheck size={16}/> Request Seat</button>
   <p className="meta center">Seat confirmed on WhatsApp after enquiry. No online payment in this demo.</p>
  </form>
 </section>
}
function MyClasses({ctx}){
 const mine=ctx.classes.filter(c=>ctx.enrolled.includes(c.id))
 const myLessons=ctx.lessons.filter(l=>ctx.enrolled.includes(l.classId))
 const live=myLessons.filter(l=>l.type==='Live')
 const recs=myLessons.filter(l=>l.type!=='Live')
 const progress={'online-baking-basics':45,'baking-basics':70}
 return <section className="section page">
  <p className="eyebrow center"><MonitorPlay size={16}/> Student Area</p>
  <h2 className="sec-title">My <em>Classes</em></h2>
  <p className="sec-sub">Welcome, Aisha. Your enrolled classes, live sessions and recordings are here. Only classes you are enrolled in are open for you.</p>
  {live.length>0&&<><h3 className="mini-title"><Radio size={19}/> Upcoming Live Sessions</h3>
  {live.map(l=>{const c=ctx.classes.find(x=>x.id===l.classId);return <div className="live-card" key={l.id}>
   <span className="live-dot"/><div className="grow"><h3>{l.title}</h3><p className="meta">{c?c.name:''} · {l.when} · {l.duration}</p></div>
   <button className="btn small" onClick={()=>ctx.show('Live join link opens here for enrolled students')}><Video size={15}/> Join Class</button></div>})}</>}
  <h3 className="mini-title">Enrolled Classes</h3>
  <div className="class-grid">{mine.map(c=><div className="class-card" key={c.id}>
   <img src={img(c.img)} alt={c.name}/>
   <div className="class-body"><span className="tag pink">{c.mode==='online'?<><Video size={11}/> Online Live</>:<><MapPin size={11}/> Offline</>}</span>
   <h3>{c.name}</h3><p className="meta"><CalendarDays size={15}/> {c.date}</p>
   <p className="meta"><Clock size={15}/> {c.time}</p>
   <div className="seatbar"><i style={{width:(progress[c.id]||20)+'%'}}/></div>
   <p className="seats">{progress[c.id]||20}% completed</p>
   <a className="btn small" href={'#/class/'+c.id}><BookOpen size={15}/> Open Class</a></div></div>)}</div>
  <h3 className="mini-title"><Play size={19}/> Recordings and Materials</h3>
  <div className="online-box">
   {recs.map(l=>{const c=ctx.classes.find(x=>x.id===l.classId);return <div className="lesson-row" key={l.id}>
    <span className="lesson-icon">{l.type==='Material'?<Download size={17}/>:<Play size={17}/>}</span>
    <span className="grow"><b>{l.title}</b><small>{c?c.name:''} · {l.type} · {l.duration}</small></span>
    <button className="btn ghost small" onClick={()=>ctx.show(l.type==='Material'?'Recipe sheet download starts here':'Recording plays here for enrolled students')}>{l.type==='Material'?<><Download size={15}/> Download</>:<><Play size={15}/> Watch</>}</button>
   </div>})}
   <p className="access-note"><Lock size={15}/> Recordings uploaded by the academy are available only to students enrolled in that class.</p>
  </div>
 </section>
}
function Custom({ctx}){
 const [f,setF]=useState({name:'',phone:'',detail:''});const [done,setDone]=useState(false)
 const submit=e=>{e.preventDefault();ctx.setEnquiries(x=>[{id:'EN-'+(302+x.length),name:f.name,phone:f.phone,type:'Custom cake',detail:f.detail,status:'New'},...x]);setDone(true)}
 if(done)return <section className="section page narrow center"><CircleCheck size={54} className="ok-icon"/><h2 className="sec-title">Enquiry <em>Sent</em></h2>
  <p className="lead small">Thank you {f.name}. Your custom cake enquiry is received and will be answered on WhatsApp.</p><a className="btn" href="#/shop"><ShoppingBag size={16}/> Browse Shop</a></section>
 return <section className="section page narrow">
  <h2 className="sec-title">Custom Cake <em>Enquiry</em></h2>
  <p className="sec-sub">Tell us the occasion, theme and date. We reply on WhatsApp with design and quote.</p>
  <img className="wide-img" src={img('hero-cake')} alt="Custom celebration cake"/>
  <form className="form" onSubmit={submit}>
   <label>Your name<input required className="input" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
   <label>WhatsApp number<input required className="input" inputMode="tel" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/></label>
   <label>Cake details<textarea required className="input" rows="4" value={f.detail} onChange={e=>setF({...f,detail:e.target.value})} placeholder="Occasion, date, flavour, weight, theme"/></label>
   <button className="btn full" type="submit"><Send size={16}/> Send Enquiry</button>
  </form>
 </section>
}

/* Admin */
function Admin({ctx}){
 const [tab,setTab]=useState('dashboard')
 const [sheet,setSheet]=useState(null)
 const tabs=[['dashboard','Dashboard',LayoutDashboard],['orders','Orders',ClipboardList],['products','Products',CakeSlice],['classes','Classes',GraduationCap],['students','Students',Users],['online','Online',Video],['enquiries','Enquiries',Mail]]
 const revenue=ctx.orders.filter(o=>o.status!=='Cancelled').reduce((a,o)=>a+o.total,0)
 const seatsFilled=ctx.classes.reduce((a,c)=>a+c.filled,0),seatsTotal=ctx.classes.reduce((a,c)=>a+c.seats,0)
 return <div className="admin">
  <div className="admin-head">
   <div><p className="eyebrow">Keta's Bakers</p><h1>Admin Panel</h1><p className="meta">Orders, academy classes and students, one place.</p></div>
   <a className="btn ghost small" href="#/"><Home size={16}/> View Site</a>
  </div>
  <nav className="admin-tabs">{tabs.map(([k,l,Icon])=><button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}><Icon size={17}/>{l}</button>)}</nav>

  {tab==='dashboard'&&<div className="admin-body">
   <div className="stat-grid">
    {[[IndianRupee,'Order value',money(revenue)],[ClipboardList,'Orders',ctx.orders.length],[GraduationCap,'Class seats filled',seatsFilled+' / '+seatsTotal],[Users,'Students',ctx.students.length],[Mail,'New enquiries',ctx.enquiries.filter(e=>e.status==='New').length],[Video,'Online lessons',ctx.lessons.length]].map(([Icon,l,v])=>
     <div className="stat" key={l}><Icon size={21}/><b>{v}</b><span>{l}</span></div>)}
   </div>
   <h3 className="mini-title">Needs action today</h3>
   {ctx.orders.filter(o=>o.status==='New').map(o=><AdminRow key={o.id} title={o.customer+' · '+o.id} sub={o.items} right={money(o.total)} badge={o.status} badgeIcon={o.status==='Delivered'?Truck:o.status==='Confirmed'?Check:Sparkles} onClick={()=>setSheet({type:'order',data:o})}/>)}
   {ctx.students.filter(s=>s.status==='Enquiry').map(s=><AdminRow key={s.id} title={s.name} sub={s.cls+' · '+s.seats+' seat'} right={s.when} badge="Seat enquiry" badgeIcon={Ticket} onClick={()=>setSheet({type:'student',data:s})}/>)}
   <h3 className="mini-title">Upcoming classes</h3>
   {ctx.classes.slice(0,3).map(c=><AdminRow key={c.id} img={c.img} title={c.name} sub={c.date+' · '+c.time} right={c.filled+'/'+c.seats+' seats'} badge={c.level} badgeIcon={Signal} onClick={()=>setSheet({type:'class',data:c})}/>)}
  </div>}

  {tab==='orders'&&<div className="admin-body"><h3 className="mini-title">All orders</h3>
   {ctx.orders.map(o=><AdminRow key={o.id} title={o.customer+' · '+o.id} sub={o.items+' · '+o.when} right={money(o.total)} badge={o.status} badgeIcon={o.status==='Delivered'?Truck:o.status==='Confirmed'?Check:Sparkles} onClick={()=>setSheet({type:'order',data:o})}/>)}</div>}

  {tab==='products'&&<div className="admin-body"><h3 className="mini-title">Products and prices</h3>
   {ctx.products.map(p=><AdminRow key={p.id} img={p.img} title={p.name} sub={p.cat} right={money(p.price)} badge={p.tag} badgeIcon={Tag} onClick={()=>setSheet({type:'product',data:p})}/>)}</div>}

  {tab==='classes'&&<ClassesAdmin ctx={ctx} setSheet={setSheet}/>}
  {tab==='students'&&<div className="admin-body"><h3 className="mini-title">Students and seat enquiries</h3>
   {ctx.students.map(s=><AdminRow key={s.id} title={s.name} sub={s.cls+' · '+s.seats+' seat · '+s.phone} right={s.when} badge={s.status} badgeIcon={s.status==='Confirmed'?UserCheck:Ticket} onClick={()=>setSheet({type:'student',data:s})}/>)}</div>}
  {tab==='online'&&<OnlineAdmin ctx={ctx}/>}
  {tab==='enquiries'&&<div className="admin-body"><h3 className="mini-title">Enquiries</h3>
   {ctx.enquiries.map(e=><AdminRow key={e.id} title={e.name+' · '+e.type} sub={e.detail} right={e.phone} badge={e.status} badgeIcon={Mail} onClick={()=>setSheet({type:'enquiry',data:e})}/>)}</div>}

  {sheet&&<Sheet ctx={ctx} sheet={sheet} close={()=>setSheet(null)}/>}
 </div>
}
function AdminRow({img:im,title,sub,right,badge,badgeIcon:BI=Tag,onClick}){
 return <button className="admin-row" onClick={onClick}>
  {im?<img src={img(im)} alt=""/>:<span className="row-icon"><Package size={18}/></span>}
  <span className="grow left"><b>{title}</b><small>{sub}</small><em className="badge"><BI size={11}/>{badge}</em></span>
  <span className="row-right">{right}<ChevronRight size={16}/></span>
 </button>
}
function ClassesAdmin({ctx,setSheet}){
 const [showForm,setShowForm]=useState(false)
 const [f,setF]=useState({name:'',date:'',time:'11:00 AM to 2:00 PM',level:'Beginner',duration:'3 hours',seats:10,price:1499})
 const add=e=>{e.preventDefault();const id='class-'+Date.now()
  ctx.setClasses(c=>[{id,...f,seats:Number(f.seats),price:Number(f.price),filled:0,img:'p-class',desc:'New academy batch by Chef Siddhi.',learn:['Hands on practice','Take home your bake']},...c])
  setShowForm(false);ctx.show('Class added')}
 return <div className="admin-body">
  <div className="admin-sec-head"><h3 className="mini-title">Academy classes and batches</h3>
  <button className="btn small" onClick={()=>setShowForm(!showForm)}><Plus size={15}/> Add Class</button></div>
  {showForm&&<form className="form card-form" onSubmit={add}>
   <label>Class name<input required className="input" value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="Example: Brownie Special"/></label>
   <div className="form-2">
    <label>Date<input required className="input" value={f.date} onChange={e=>setF({...f,date:e.target.value})} placeholder="Sun, 1 Feb 2027"/></label>
    <label>Time<input className="input" value={f.time} onChange={e=>setF({...f,time:e.target.value})}/></label>
    <label>Level<select className="input" value={f.level} onChange={e=>setF({...f,level:e.target.value})}><option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Kids</option></select></label>
    <label>Duration<input className="input" value={f.duration} onChange={e=>setF({...f,duration:e.target.value})}/></label>
    <label>Total seats<input type="number" min="1" className="input" value={f.seats} onChange={e=>setF({...f,seats:e.target.value})}/></label>
    <label>Price per seat<input type="number" min="0" className="input" value={f.price} onChange={e=>setF({...f,price:e.target.value})}/></label>
   </div>
   <button className="btn full" type="submit"><Check size={16}/> Save Class</button>
  </form>}
  {ctx.classes.map(c=><div key={c.id} className="class-admin">
   <AdminRow img={c.img} title={c.name} sub={c.date+' · '+c.time+' · '+c.level} right={money(c.price)} badge={c.filled+'/'+c.seats+' filled'} badgeIcon={Users} onClick={()=>setSheet({type:'class',data:c})}/>
   <div className="seatbar"><i style={{width:Math.min(100,c.filled/c.seats*100)+'%'}}/></div>
  </div>)}
 </div>
}
function OnlineAdmin({ctx}){
 const [showForm,setShowForm]=useState(false)
 const [f,setF]=useState({title:'',classId:ctx.classes.find(c=>c.mode==='online')?.id||'',type:'Recording',when:'',duration:'1 hr',link:''})
 const add=e=>{e.preventDefault()
  ctx.setLessons(l=>[{id:'LS-'+Date.now(),...f,link:f.link||(f.type==='Live'?'Join link shared to enrolled students':f.type==='Material'?'Download for enrolled students':'Recording available')},...l])
  setShowForm(false);ctx.show('Online lesson uploaded for enrolled students')}
 const online=ctx.classes.filter(c=>c.mode==='online')
 return <div className="admin-body">
  <div className="admin-sec-head"><h3 className="mini-title">Online classes and uploads</h3>
  <button className="btn small" onClick={()=>setShowForm(!showForm)}><ListVideo size={15}/> Upload</button></div>
  <p className="access-note"><Lock size={15}/> Uploaded live sessions, recordings and materials are available only to students enrolled in that class.</p>
  {showForm&&<form className="form card-form" onSubmit={add}>
   <label>Lesson title<input required className="input" value={f.title} onChange={e=>setF({...f,title:e.target.value})} placeholder="Example: Session 3: Chocolate Cake"/></label>
   <div className="form-2">
    <label>Assign to class<select className="input" value={f.classId} onChange={e=>setF({...f,classId:e.target.value})}>
     {ctx.classes.map(c=><option key={c.id} value={c.id}>{c.name} ({c.mode})</option>)}</select></label>
    <label>Type<select className="input" value={f.type} onChange={e=>setF({...f,type:e.target.value})}><option>Recording</option><option>Live</option><option>Material</option></select></label>
    <label>Date and time<input className="input" value={f.when} onChange={e=>setF({...f,when:e.target.value})} placeholder="18 Jan 2027, 4:00 PM"/></label>
    <label>Duration<input className="input" value={f.duration} onChange={e=>setF({...f,duration:e.target.value})}/></label>
   </div>
   <label>Live join link or video link<input className="input" value={f.link} onChange={e=>setF({...f,link:e.target.value})} placeholder="Paste meeting or recording link"/></label>
   <button className="btn full" type="submit"><Send size={16}/> Upload Lesson</button>
  </form>}
  <h3 className="mini-title">Online batches and student access</h3>
  {online.map(c=><div className="class-admin" key={c.id}>
   <AdminRow img={c.img} title={c.name} sub={c.date+' · '+c.time} right={c.filled+' students'} badge={ctx.lessons.filter(l=>l.classId===c.id).length+' lessons'} badgeIcon={ListVideo} onClick={()=>{}}/>
   <div className="seatbar"><i style={{width:Math.min(100,c.filled/c.seats*100)+'%'}}/></div>
  </div>)}
  <h3 className="mini-title">Uploaded lessons</h3>
  {ctx.lessons.map(l=>{const c=ctx.classes.find(x=>x.id===l.classId);return <AdminRow key={l.id}
   title={l.title} sub={(c?c.name:'')+' · '+l.when+' · '+l.duration} right={l.type} badge="Enrolled only" badgeIcon={Lock} onClick={()=>ctx.show(l.link)}/>})}
 </div>
}
function Sheet({ctx,sheet,close}){
 const d=sheet.data
 const rows=[]
 if(sheet.type==='order')rows.push(['Customer',d.customer],['Phone',d.phone],['Items',d.items],['Total',money(d.total)],['When',d.when],['Note',d.note||'None'],['Status',d.status])
 if(sheet.type==='student')rows.push(['Student',d.name],['Phone',d.phone],['Class',d.cls],['Seats',d.seats],['Class date',d.when],['Status',d.status])
 if(sheet.type==='enquiry')rows.push(['Name',d.name],['Phone',d.phone],['Type',d.type],['Detail',d.detail],['Status',d.status])
 if(sheet.type==='product')rows.push(['Product',d.name],['Category',d.cat],['Price',money(d.price)+' onwards'],['Options',d.options.join(', ')],['About',d.desc])
 if(sheet.type==='class'){
  const c=ctx.classes.find(x=>x.id===d.id)||d
  rows.push(['Class',c.name],['Date',c.date],['Time',c.time],['Level',c.level],['Duration',c.duration],['Seats filled',c.filled+' of '+c.seats],['Seats left',Math.max(0,c.seats-c.filled)],['Price per seat',money(c.price)])
 }
 const title={order:'Order '+d.id,student:'Student details',enquiry:'Enquiry details',product:d.name,class:d.name}[sheet.type]
 return <div className="sheet-wrap" onClick={close}><div className="sheet" onClick={e=>e.stopPropagation()}>
  <div className="sheet-head"><h3>{title}</h3><button className="icon-btn" onClick={close} aria-label="Close"><X size={19}/></button></div>
  {rows.map(([k,v])=><div className="kv" key={k}><span>{k}</span><b>{v}</b></div>)}
  {sheet.type==='order'&&<div className="sheet-actions">{[['Confirmed',Check],['Delivered',Truck],['Cancelled',CircleX]].map(([s,Icon])=>
   <button key={s} className="btn ghost small" onClick={()=>{ctx.setOrders(o=>o.map(x=>x.id===d.id?{...x,status:s}:x));ctx.show('Order marked '+s);close()}}><Icon size={15}/>{s}</button>)}</div>}
  {sheet.type==='student'&&d.status!=='Confirmed'&&<button className="btn full" onClick={()=>{ctx.setStudents(s=>s.map(x=>x.id===d.id?{...x,status:'Confirmed'}:x));ctx.show('Seat confirmed');close()}}><UserCheck size={16}/> Confirm Seat</button>}
  {sheet.type==='enquiry'&&<button className="btn full" onClick={()=>{ctx.setEnquiries(x=>x.map(e=>e.id===d.id?{...e,status:'Replied'}:e));ctx.show('Marked replied');close()}}><CheckCheck size={16}/> Mark Replied</button>}
  {sheet.type==='class'&&<ClassEdit ctx={ctx} id={d.id} close={close}/>}
  {sheet.type==='product'&&<ProductEdit ctx={ctx} id={d.id} close={close}/>}
 </div></div>
}
function ClassEdit({ctx,id,close}){
 const c=ctx.classes.find(x=>x.id===id)
 const [f,setF]=useState({date:c.date,time:c.time,seats:c.seats,price:c.price})
 const save=()=>{ctx.setClasses(cs=>cs.map(x=>x.id===id?{...x,date:f.date,time:f.time,seats:Number(f.seats),price:Number(f.price)}:x));ctx.show('Class updated');close()}
 const students=ctx.students.filter(s=>s.cls===c.name)
 return <div className="edit-box">
  <h4>Edit batch</h4>
  <div className="form-2">
   <label>Date<input className="input" value={f.date} onChange={e=>setF({...f,date:e.target.value})}/></label>
   <label>Time<input className="input" value={f.time} onChange={e=>setF({...f,time:e.target.value})}/></label>
   <label>Total seats<input type="number" min="1" className="input" value={f.seats} onChange={e=>setF({...f,seats:e.target.value})}/></label>
   <label>Price<input type="number" min="0" className="input" value={f.price} onChange={e=>setF({...f,price:e.target.value})}/></label>
  </div>
  <button className="btn full" onClick={save}><Check size={16}/> Save Changes</button>
  <h4>Students in this class</h4>
  {students.length===0?<p className="meta">No students yet in this demo list.</p>:students.map(s=>
   <div className="kv" key={s.id}><span>{s.name} · {s.seats} seat</span><b>{s.status}</b></div>)}
 </div>
}
function ProductEdit({ctx,id,close}){
 const p=ctx.products.find(x=>x.id===id);const [price,setPrice]=useState(p.price)
 return <div className="edit-box"><h4>Edit price</h4>
  <label>Price onwards<input type="number" min="0" className="input" value={price} onChange={e=>setPrice(e.target.value)}/></label>
  <button className="btn full" onClick={()=>{ctx.setProducts(ps=>ps.map(x=>x.id===id?{...x,price:Number(price)}:x));ctx.show('Price updated');close()}}><Check size={16}/> Save Price</button></div>
}

createRoot(document.getElementById('root')).render(<App/>)
