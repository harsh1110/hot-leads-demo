import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeft, ArrowRight, BadgeCheck, BatteryCharging, Bike, CarFront, Check, ChevronRight,
  ClipboardList, Copy, Home, IndianRupee, Instagram, LayoutDashboard, MapPin, Menu as MenuIcon,
  MessageCircle, Minus, Package, PackageCheck, Phone, Plus, Search, ShieldCheck, ShoppingBag,
  Sparkles, Trash2, Truck, UserRound, Users, X
} from 'lucide-react'
import './style.css'

const PHONE = '7069851596'
const WA = '917069851596'
const img = n => `./images/${n}.jpg`
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN')

const seedProducts = [
  { id:'red-ride-on-car', name:'Red Ride-On Car', cat:'Battery Cars', age:'2 to 6 years', price:8999, mrp:11999, stock:14, image:'red-car', tag:'Bestseller', desc:'A sporty battery operated ride-on car with smooth drive, music and lights. Easy for parents to guide with remote control.', features:['Battery operated with charger','Parent remote control','Music and LED lights','Comfort seat with belt'] },
  { id:'blue-ride-on-jeep', name:'Blue Ride-On Jeep', cat:'Battery Cars', age:'3 to 8 years', price:11499, mrp:14999, stock:9, image:'blue-jeep', tag:'Premium', desc:'A bold jeep style ride-on with strong wheels, roomy seat and a real driving feel for growing kids.', features:['Battery operated with charger','Parent remote control','Opening doors','Music, lights and horn'] },
  { id:'blue-sport-car', name:'Blue Sport Ride-On Car', cat:'Battery Cars', age:'2 to 6 years', price:9499, mrp:12499, stock:7, image:'blue-car', tag:'New', desc:'A sleek blue sport car ride-on with glossy finish, smooth steering and fun sound effects.', features:['Battery operated with charger','Parent remote control','LED headlights','Soft start drive'] },
  { id:'green-ride-on-jeep', name:'Green Adventure Jeep', cat:'Battery Cars', age:'3 to 8 years', price:11999, mrp:15499, stock:5, image:'green-jeep', tag:'Limited', desc:'An adventure jeep ride-on made for outdoor play, with sturdy build and comfortable seating.', features:['Battery operated with charger','Parent remote control','Strong grip wheels','Music and lights'] },
  { id:'kids-battery-bike', name:'Kids Battery Bike', cat:'Battery Bikes', age:'3 to 7 years', price:5999, mrp:7999, stock:18, image:'battery-bike', tag:'Bestseller', desc:'A stylish battery bike with training support, lights and music. A favourite first bike for young riders.', features:['Battery operated with charger','Training wheels','Music and lights','Easy twist start'] },
  { id:'sport-battery-bike', name:'Sport Battery Bike', cat:'Battery Bikes', age:'4 to 8 years', price:6499, mrp:8499, stock:11, image:'sport-bike', tag:'Sporty', desc:'A racing look battery bike with sporty body, bright lights and stable ride for confident kids.', features:['Battery operated with charger','Training wheels','Racing style body','Music and horn'] },
  { id:'pink-kids-cycle', name:'Pink Kids Cycle', cat:'Kids Cycles', age:'4 to 7 years', price:3999, mrp:5299, stock:16, image:'pink-cycle', tag:'Girls favourite', desc:'A pretty pink cycle with front basket, comfortable seat and support wheels for safe learning.', features:['Front basket','Support wheels','Comfort seat','Strong steel frame'] },
  { id:'kids-tricycle', name:'Kids Tricycle', cat:'Kids Cycles', age:'1 to 4 years', price:2499, mrp:3299, stock:22, image:'tricycle', tag:'First ride', desc:'A stable first tricycle with parent handle, front basket and soft seat for toddlers.', features:['Parent push handle','Front basket','Stable three wheels','Soft comfortable seat'] },
  { id:'balance-bike', name:'Wooden Balance Bike', cat:'Kids Cycles', age:'2 to 5 years', price:3199, mrp:4199, stock:13, image:'balance-bike', tag:'Learning', desc:'A light balance bike that helps children learn balance before pedals, with adjustable seat.', features:['Adjustable seat','Lightweight frame','Soft grip handles','Smooth wheels'] },
  { id:'toy-scooter', name:'Kids Kick Scooter', cat:'Ride-Ons and Toys', age:'3 to 8 years', price:1899, mrp:2499, stock:25, image:'scooter', tag:'Everyday fun', desc:'A foldable kick scooter with smooth wheels and height adjustable handle for daily play.', features:['Height adjustable handle','Foldable design','Smooth PU wheels','Rear brake'] },
  { id:'ride-on-horse', name:'Ride-On Rocking Horse', cat:'Ride-Ons and Toys', age:'1 to 5 years', price:2999, mrp:3899, stock:8, image:'horse', tag:'Classic', desc:'A soft plush rocking horse on a sturdy wooden base, gentle and safe for little ones.', features:['Soft plush body','Wooden rocker base','Easy grip handles','Stable design'] },
  { id:'building-blocks', name:'Building Blocks Set', cat:'Ride-Ons and Toys', age:'3 to 10 years', price:999, mrp:1399, stock:40, image:'blocks', tag:'Learning toy', desc:'A colourful building blocks set that builds creativity, focus and motor skills through play.', features:['Colourful blocks','Safe rounded edges','Storage pack','Learning through play'] },
]
const cats = ['All', 'Battery Cars', 'Battery Bikes', 'Kids Cycles', 'Ride-Ons and Toys']
const ages = ['All ages', '1 to 4 years', '2 to 6 years', '3 to 8 years', '4 to 10 years']

const seedOrders = [
  { id:'PT-1042', name:'Demo Customer', phone:'98XXXXXXXX', city:'Rajkot', address:'Demo address, Rajkot', date:'31 Dec 2026', items:[{name:'Red Ride-On Car', qty:1, price:8999}], total:8999, status:'New', payment:'COD', note:'Please confirm delivery time.' },
  { id:'PT-1041', name:'Demo Parent', phone:'97XXXXXXXX', city:'Morbi', address:'Demo address, Morbi', date:'30 Dec 2026', items:[{name:'Kids Battery Bike', qty:1, price:5999},{name:'Building Blocks Set', qty:2, price:999}], total:7997, status:'Confirmed', payment:'UPI', note:'Birthday gift.' },
  { id:'PT-1040', name:'Demo Family', phone:'96XXXXXXXX', city:'Jamnagar', address:'Demo address, Jamnagar', date:'29 Dec 2026', items:[{name:'Blue Ride-On Jeep', qty:1, price:11499}], total:11499, status:'Shipped', payment:'UPI', note:'Shipping enquiry confirmed.' },
  { id:'PT-1039', name:'Demo Buyer', phone:'95XXXXXXXX', city:'Rajkot', address:'Demo address, Rajkot', date:'28 Dec 2026', items:[{name:'Pink Kids Cycle', qty:1, price:3999}], total:3999, status:'Delivered', payment:'COD', note:'' },
]
const seedEnquiries = [
  { id:'ENQ-208', name:'Demo Enquiry', phone:'98XXXXXXXX', topic:'Battery car for 4 year old', message:'Please share best options and shipping charge.', date:'31 Dec 2026', status:'New' },
  { id:'ENQ-207', name:'Demo Visitor', phone:'97XXXXXXXX', topic:'Kids cycle size', message:'Which cycle size is right for a 6 year old?', date:'30 Dec 2026', status:'Replied' },
]

function useHashRoute(){
  const [route,setRoute]=useState(location.hash.replace('#','')||'/')
  useEffect(()=>{ const f=()=>{setRoute(location.hash.replace('#','')||'/');window.scrollTo(0,0)}; addEventListener('hashchange',f); return ()=>removeEventListener('hashchange',f) },[])
  return route
}
const go=p=>{location.hash=p}
function load(k,f){ try{ const v=JSON.parse(localStorage.getItem(k)); return v||f }catch{ return f } }
function save(k,v){ try{localStorage.setItem(k,JSON.stringify(v))}catch{} }

function Logo({light}){
  return <button className="logo" onClick={()=>go('/')} aria-label="Pagali Toys home">
    <span className="logo-mark"><CarFront size={20}/></span>
    <span className={light?'logo-text light':'logo-text'}>Pagali <em>Toys</em><small>RAJKOT</small></span>
  </button>
}

function App(){
  const route=useHashRoute()
  const [products,setProducts]=useState(()=>load('pt-products',seedProducts))
  const [orders,setOrders]=useState(()=>load('pt-orders',seedOrders))
  const [enquiries,setEnquiries]=useState(()=>load('pt-enquiries',seedEnquiries))
  const [cart,setCart]=useState(()=>load('pt-cart',[]))
  const [menu,setMenu]=useState(false)
  const [toast,setToast]=useState('')
  useEffect(()=>save('pt-products',products),[products])
  useEffect(()=>save('pt-orders',orders),[orders])
  useEffect(()=>save('pt-enquiries',enquiries),[enquiries])
  useEffect(()=>save('pt-cart',cart),[cart])
  const cartCount=cart.reduce((a,c)=>a+c.qty,0)
  const cartItems=cart.map(c=>({...products.find(p=>p.id===c.id),qty:c.qty})).filter(x=>x.name)
  const subtotal=cartItems.reduce((a,c)=>a+c.price*c.qty,0)
  const notify=t=>{setToast(t); setTimeout(()=>setToast(''),2400)}
  const addToCart=(id,qty=1)=>{ setCart(prev=>{ const f=prev.find(c=>c.id===id); return f?prev.map(c=>c.id===id?{...c,qty:c.qty+qty}:c):[...prev,{id,qty}] }); notify('Added to cart') }
  const ctx={products,setProducts,orders,setOrders,enquiries,setEnquiries,cart,setCart,cartItems,subtotal,addToCart,notify}

  if(route.startsWith('/admin')) return <Admin {...ctx} route={route}/>

  let page
  if(route==='/shop') page=<Shop {...ctx}/>
  else if(route.startsWith('/product/')) page=<ProductPage {...ctx} id={route.split('/')[2]}/>
  else if(route==='/cart') page=<CartPage {...ctx}/>
  else if(route==='/checkout') page=<Checkout {...ctx}/>
  else if(route.startsWith('/confirm/')) page=<Confirm {...ctx} id={route.split('/')[2]}/>
  else if(route==='/about') page=<About {...ctx}/>
  else page=<HomePage {...ctx}/>

  return <div className={'site'+(route==='/cart'?' on-cart':'')+(['/cart','/checkout'].includes(route)||route.startsWith('/confirm/')?' hide-wa':'')}>
    <div className="topbar">Demo concept · Prices illustrative · Shipping available</div>
    <header className="header">
      <Logo/>
      <nav className="nav">
        <button onClick={()=>go('/')}>Home</button>
        <button onClick={()=>go('/shop')}>Shop</button>
        <button onClick={()=>go('/about')}>About</button>
        <button onClick={()=>go('/about')}>Contact</button>
      </nav>
      <div className="head-actions">
        <a className="icon-btn" href={`tel:+91${PHONE}`} aria-label="Call Pagali Toys"><Phone size={18}/></a>
        <button className="icon-btn cart-btn" onClick={()=>go('/cart')} aria-label="Cart"><ShoppingBag size={18}/>{cartCount>0&&<span>{cartCount}</span>}</button>
        <button className="icon-btn only-mobile" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X size={19}/>:<MenuIcon size={19}/>}</button>
      </div>
    </header>
    {menu&&<div className="mobile-menu">
      <button onClick={()=>{go('/');setMenu(false)}}>Home</button>
      <button onClick={()=>{go('/shop');setMenu(false)}}>Shop all toys</button>
      <button onClick={()=>{go('/cart');setMenu(false)}}>Cart ({cartCount})</button>
      <button onClick={()=>{go('/about');setMenu(false)}}>About and contact</button>
      <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp enquiry</a>
    </div>}
    <main>{page}</main>
    <footer className="footer">
      <div className="footer-grid">
        <div><Logo light/><p>Kids bikes, battery operated cars and bikes, and ride-on toys for ages 1 to 14.</p></div>
        <div><h4>Shop</h4>{cats.slice(1).map(c=><button key={c} onClick={()=>go('/shop')}>{c}</button>)}</div>
        <div><h4>Contact</h4>
          <p><MapPin size={15}/> Kotharia, Rolex Road, Rajkot</p>
          <p><Phone size={15}/> <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a></p>
          <p><Instagram size={15}/> @pagali_toys_rajkot</p>
        </div>
      </div>
      <div className="footer-note">Demo concept · Prices illustrative · Final price and shipping confirmed on WhatsApp</div>
    </footer>
    <a className="wa-float" href={`https://wa.me/${WA}?text=${encodeURIComponent('Hello Pagali Toys, I want to enquire about a toy.')}`} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"><MessageCircle size={22}/></a>
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>
}

function ProductCard({p,addToCart}){
  const off=Math.round((1-p.price/p.mrp)*100)
  return <article className="card">
    <button className="card-img" onClick={()=>go('/product/'+p.id)}>
      <img src={img(p.image)} alt={p.name} loading="lazy"/>
      {p.tag&&<span className="badge">{p.tag}</span>}
      <span className="off">{off}% off</span>
    </button>
    <div className="card-body">
      <small>{p.cat} · {p.age}</small>
      <button className="card-name" onClick={()=>go('/product/'+p.id)}>{p.name}</button>
      <div className="price-row"><strong>{money(p.price)}</strong><s>{money(p.mrp)}</s></div>
      <button className="btn primary small" onClick={()=>addToCart(p.id)} disabled={p.stock===0}><Plus size={15}/>{p.stock===0?'Out of stock':'Add to cart'}</button>
    </div>
  </article>
}

function HomePage(ctx){
  const featured=ctx.products.slice(0,8)
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Rajkot · Ride-ons · Bikes · Toys</p>
        <h1>Ride-On Fun <em>for Little</em> Drivers</h1>
        <p>Kids bikes, battery operated cars and ride-on toys for ages 1 to 14, now easy to browse and order online.</p>
        <div className="hero-cta">
          <button className="btn primary" onClick={()=>go('/shop')}>Shop ride-ons <ArrowRight size={16}/></button>
          <a className="btn ghost" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a>
        </div>
        <div className="hero-points">
          <span><Truck size={15}/> Shipping available</span>
          <span><ShieldCheck size={15}/> Quality checked</span>
          <span><BadgeCheck size={15}/> Ages 1 to 14</span>
        </div>
      </div>
      <div className="hero-img"><img src={img('hero')} alt="Child enjoying a red ride-on car at Pagali Toys"/></div>
    </section>

    <section className="section">
      <div className="cat-grid">
        {[['Battery Cars','red-car2'],['Battery Bikes','sport-bike'],['Kids Cycles','pink-cycle'],['Ride-Ons and Toys','toys']].map(([c,im])=>
          <button key={c} className="cat-card" onClick={()=>go('/shop')}>
            <img src={img(im)} alt={c} loading="lazy"/><span>{c}<ArrowRight size={15}/></span>
          </button>)}
      </div>
    </section>

    <section className="section">
      <p className="eyebrow center">Curated for play</p>
      <h2 className="h2">Shop by <em>Age and Style</em></h2>
      <p className="sub">Ride-ons, cycles and toys for everyday play. Prices are illustrative in this demo.</p>
      <div className="grid">{featured.map(p=><ProductCard key={p.id} p={p} addToCart={ctx.addToCart}/>)}</div>
      <div className="center-row"><button className="btn navy" onClick={()=>go('/shop')}>View all products <ArrowRight size={16}/></button></div>
    </section>

    <section className="section">
      <div className="ship-banner">
        <div>
          <p className="eyebrow">In store and online</p>
          <h2 className="h2 left">Shipping <em>Available</em></h2>
          <p>Ride-on cars, bikes and toys can be shipped to your city. Add to cart, place your order, and confirm shipping on WhatsApp.</p>
          <button className="btn primary" onClick={()=>go('/shop')}>Start shopping <ArrowRight size={16}/></button>
        </div>
        <img src={img('store')} alt="Pagali Toys store with ride-on cars" loading="lazy"/>
      </div>
      <div className="trust-grid">
        <div><BatteryCharging size={20}/><strong>Battery ride-ons</strong><span>Cars and bikes with charger</span></div>
        <div><Truck size={20}/><strong>Shipping available</strong><span>Across cities, confirmed on order</span></div>
        <div><MessageCircle size={20}/><strong>WhatsApp ordering</strong><span>Easy enquiry and confirmation</span></div>
        <div><Sparkles size={20}/><strong>Ages 1 to 14</strong><span>Toys for every stage</span></div>
      </div>
    </section>
  </>
}

function Shop(ctx){
  const [cat,setCat]=useState('All'); const [age,setAge]=useState('All ages'); const [q,setQ]=useState(''); const [sort,setSort]=useState('featured')
  const ageMatch=p=>{
    if(age==='All ages') return true
    const [a,b]=p.age.replace(' years','').split(' to ').map(Number)
    const [x,y]=age.replace(' years','').split(' to ').map(Number)
    return a<=y && b>=x
  }
  let list=ctx.products.filter(p=>(cat==='All'||p.cat===cat)&&ageMatch(p)&&(p.name+' '+p.cat).toLowerCase().includes(q.toLowerCase()))
  if(sort==='low') list=[...list].sort((a,b)=>a.price-b.price)
  if(sort==='high') list=[...list].sort((a,b)=>b.price-a.price)
  return <section className="section page">
    <p className="eyebrow">Pagali Toys Rajkot</p>
    <h1 className="h2 left">Shop <em>All Toys</em></h1>
    <p className="sub left">Prices illustrative. Final price and shipping confirmed on WhatsApp.</p>
    <div className="shop-tools">
      <label className="search"><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search cars, bikes, cycles"/></label>
      <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products">
        <option value="featured">Featured</option><option value="low">Price low to high</option><option value="high">Price high to low</option>
      </select>
    </div>
    <div className="chips">{cats.map(c=><button key={c} className={cat===c?'chip on':'chip'} onClick={()=>setCat(c)}>{c}</button>)}</div>
    <div className="chips">{ages.map(a=><button key={a} className={age===a?'chip on':'chip'} onClick={()=>setAge(a)}>{a}</button>)}</div>
    <p className="count">{list.length} products</p>
    {list.length===0?<div className="empty"><Package size={28}/><p>No toys match this filter. Try another category or age.</p></div>
    :<div className="grid">{list.map(p=><ProductCard key={p.id} p={p} addToCart={ctx.addToCart}/>)}</div>}
  </section>
}

function ProductPage(ctx){
  const p=ctx.products.find(x=>x.id===ctx.id)||ctx.products[0]
  const [qty,setQty]=useState(1)
  const related=ctx.products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4)
  const off=Math.round((1-p.price/p.mrp)*100)
  return <section className="section page">
    <button className="back" onClick={()=>go('/shop')}><ArrowLeft size={16}/> Back to shop</button>
    <div className="detail">
      <div className="detail-img"><img src={img(p.image)} alt={p.name}/>{p.tag&&<span className="badge">{p.tag}</span>}</div>
      <div className="detail-copy">
        <small className="eyebrow">{p.cat} · {p.age}</small>
        <h1>{p.name}</h1>
        <div className="price-row big"><strong>{money(p.price)}</strong><s>{money(p.mrp)}</s><span className="off-inline">{off}% off</span></div>
        <p className="note">Illustrative price. Final price and shipping confirmed on WhatsApp.</p>
        <p>{p.desc}</p>
        <ul className="features">{p.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul>
        <p className={p.stock>0?'stock in':'stock out'}>{p.stock>0?`In stock (${p.stock} available in demo)`:'Out of stock'}</p>
        <div className="buy-row">
          <div className="qty"><button onClick={()=>setQty(Math.max(1,qty-1))} aria-label="Decrease quantity"><Minus size={15}/></button><span>{qty}</span><button onClick={()=>setQty(qty+1)} aria-label="Increase quantity"><Plus size={15}/></button></div>
          <button className="btn primary" onClick={()=>ctx.addToCart(p.id,qty)} disabled={p.stock===0}><ShoppingBag size={16}/> Add to cart</button>
          <button className="btn navy" onClick={()=>{ctx.addToCart(p.id,qty);go('/checkout')}} disabled={p.stock===0}>Buy now</button>
        </div>
        <div className="detail-points">
          <span><Truck size={15}/> Shipping available</span>
          <span><MessageCircle size={15}/> WhatsApp confirmation</span>
          <span><ShieldCheck size={15}/> Quality checked before dispatch</span>
        </div>
      </div>
    </div>
    {related.length>0&&<><h2 className="h2 left small-h">You may also like</h2>
    <div className="grid">{related.map(x=><ProductCard key={x.id} p={x} addToCart={ctx.addToCart}/>)}</div></>}
  </section>
}

function CartPage(ctx){
  const setQty=(id,qty)=>ctx.setCart(prev=>qty<=0?prev.filter(c=>c.id!==id):prev.map(c=>c.id===id?{...c,qty}:c))
  return <section className="section page narrow">
    <h1 className="h2 left">Your <em>Cart</em></h1>
    {ctx.cartItems.length===0?<div className="empty"><ShoppingBag size={30}/><p>Your cart is empty.</p><button className="btn primary" onClick={()=>go('/shop')}>Shop toys</button></div>
    :<>
      <div className="cart-list">{ctx.cartItems.map(p=>
        <div key={p.id} className="cart-row">
          <img src={img(p.image)} alt={p.name}/>
          <div className="cart-info"><strong>{p.name}</strong><small>{p.cat} · {p.age}</small><span>{money(p.price)} each</span></div>
          <button className="icon-btn danger cart-remove" onClick={()=>setQty(p.id,0)} aria-label={'Remove '+p.name}><Trash2 size={16}/></button>
          <div className="cart-controls">
            <div className="qty"><button onClick={()=>setQty(p.id,p.qty-1)} aria-label="Decrease quantity"><Minus size={15}/></button><span>{p.qty}</span><button onClick={()=>setQty(p.id,p.qty+1)} aria-label="Increase quantity"><Plus size={15}/></button></div>
            <strong className="line-total">{money(p.price*p.qty)}</strong>
          </div>
        </div>)}
      </div>
      <div className="summary">
        <div><span>Subtotal</span><strong>{money(ctx.subtotal)}</strong></div>
        <div><span>Shipping</span><span>Confirmed on WhatsApp</span></div>
        <div className="total"><span>Total to confirm</span><strong>{money(ctx.subtotal)}</strong></div>
        <button className="btn primary full" onClick={()=>go('/checkout')}>Checkout <ArrowRight size={16}/></button>
        <button className="btn ghost full" onClick={()=>go('/shop')}>Continue shopping</button>
      </div>
    </>}
  </section>
}

function Checkout(ctx){
  const [form,setForm]=useState({name:'',phone:'',city:'',address:'',pincode:'',note:'',payment:'COD'})
  const [err,setErr]=useState('')
  const set=(k,v)=>setForm({...form,[k]:v})
  if(ctx.cartItems.length===0) return <section className="section page narrow"><div className="empty"><ShoppingBag size={30}/><p>Your cart is empty, add a toy first.</p><button className="btn primary" onClick={()=>go('/shop')}>Shop toys</button></div></section>
  const place=()=>{
    if(!form.name.trim()||form.phone.replace(/\D/g,'').length<10||!form.city.trim()||!form.address.trim()){ setErr('Please fill name, 10 digit phone, city and address.'); return }
    const id='PT-'+Math.floor(1043+Math.random()*800)
    const order={ id, name:form.name, phone:form.phone, city:form.city, address:form.address+(form.pincode?', '+form.pincode:''), date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}), items:ctx.cartItems.map(p=>({name:p.name,qty:p.qty,price:p.price})), total:ctx.subtotal, status:'New', payment:form.payment, note:form.note }
    ctx.setOrders([order,...ctx.orders]); ctx.setCart([]); go('/confirm/'+id)
  }
  return <section className="section page narrow">
    <button className="back" onClick={()=>go('/cart')}><ArrowLeft size={16}/> Back to cart</button>
    <h1 className="h2 left">Checkout</h1>
    <p className="sub left">Fill your details. Your order is confirmed on WhatsApp, shipping charge shared before dispatch.</p>
    <div className="form-card">
      <label>Full name<input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="Your name"/></label>
      <label>Phone / WhatsApp number<input value={form.phone} onChange={e=>set('phone',e.target.value)} placeholder="10 digit mobile number" inputMode="tel"/></label>
      <div className="form-2">
        <label>City<input value={form.city} onChange={e=>set('city',e.target.value)} placeholder="City"/></label>
        <label>Pincode<input value={form.pincode} onChange={e=>set('pincode',e.target.value)} placeholder="Pincode" inputMode="numeric"/></label>
      </div>
      <label>Full address<textarea value={form.address} onChange={e=>set('address',e.target.value)} placeholder="House, street, area, landmark" rows={3}/></label>
      <label>Note (optional)<input value={form.note} onChange={e=>set('note',e.target.value)} placeholder="Gift wrap, delivery time, colour choice"/></label>
      <div className="pay-row">
        {['COD','UPI'].map(m=><button key={m} className={form.payment===m?'chip on':'chip'} onClick={()=>set('payment',m)}>{m==='COD'?'Cash on delivery':'UPI on confirmation'}</button>)}
      </div>
      {err&&<p className="err">{err}</p>}
      <div className="summary inline">
        {ctx.cartItems.map(p=><div key={p.id}><span>{p.name} x {p.qty}</span><strong>{money(p.price*p.qty)}</strong></div>)}
        <div><span>Shipping</span><span>Confirmed on WhatsApp</span></div>
        <div className="total"><span>Total to confirm</span><strong>{money(ctx.subtotal)}</strong></div>
      </div>
      <button className="btn primary full" onClick={place}><PackageCheck size={16}/> Place order</button>
    </div>
  </section>
}

function orderMessage(o){
  return ['Hello Pagali Toys, I placed an order on your website.','',
  'Order ID: '+o.id,'Name: '+o.name,'Phone: '+o.phone,'City: '+o.city,'Address: '+o.address,'',
  'Items:',...o.items.map(i=>`- ${i.name} x ${i.qty} = ${money(i.price*i.qty)}`),'',
  'Total: '+money(o.total)+' (shipping to confirm)','Payment: '+o.payment,
  o.note?'Note: '+o.note:'','Please confirm my order and shipping charge. Thank you.'].filter(x=>x!=='').join('\n')
}

function Confirm(ctx){
  const o=ctx.orders.find(x=>x.id===ctx.id)
  const [copied,setCopied]=useState(false)
  if(!o) return <section className="section page narrow"><div className="empty"><p>Order not found in this demo.</p><button className="btn primary" onClick={()=>go('/shop')}>Shop toys</button></div></section>
  const msg=orderMessage(o)
  return <section className="section page narrow">
    <div className="confirm-card">
      <span className="confirm-icon"><PackageCheck size={26}/></span>
      <h1 className="h2">Order Placed</h1>
      <p className="sub">Order ID <strong>{o.id}</strong> · Total <strong>{money(o.total)}</strong> plus shipping to confirm.</p>
      <p>Send this order on WhatsApp so Pagali Toys can confirm stock, shipping charge and delivery time.</p>
      <pre className="wa-preview">{msg}</pre>
      <a className="btn primary full" href={`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Send order on WhatsApp</a>
      <button className="btn ghost full" onClick={()=>{navigator.clipboard&&navigator.clipboard.writeText(msg);setCopied(true)}}><Copy size={15}/>{copied?'Copied':'Copy order details'}</button>
      <button className="btn navy full" onClick={()=>go('/shop')}>Continue shopping</button>
    </div>
  </section>
}

function About(ctx){
  const [form,setForm]=useState({name:'',phone:'',topic:'',message:''})
  const [sent,setSent]=useState(false)
  const submit=()=>{
    if(!form.name.trim()||form.phone.replace(/\D/g,'').length<10||!form.message.trim()){ ctx.notify('Fill name, phone and message'); return }
    ctx.setEnquiries([{id:'ENQ-'+Math.floor(209+Math.random()*700),...form,topic:form.topic||'General enquiry',date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}),status:'New'},...ctx.enquiries])
    setSent(true); setForm({name:'',phone:'',topic:'',message:''})
  }
  return <section className="section page">
    <div className="about-grid">
      <div>
        <p className="eyebrow">About Pagali Toys</p>
        <h1 className="h2 left">Toys, Bikes and Ride-Ons <em>for Every Age</em></h1>
        <p>Pagali Toys Rajkot brings kids bikes, battery operated cars and bikes, and ride-on toys for children from 1 to 14 years, all in one place.</p>
        <p>Browse the catalogue online, place your order, and confirm on WhatsApp. Shipping is available, so your child favourite ride can reach your city.</p>
        <div className="contact-list">
          <p><MapPin size={16}/> Kotharia, Rolex Road, Rajkot</p>
          <p><Phone size={16}/> <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a></p>
          <p><Instagram size={16}/> @pagali_toys_rajkot</p>
          <p><Truck size={16}/> Shipping available</p>
        </div>
        <img className="about-img" src={img('store')} alt="Inside Pagali Toys store" loading="lazy"/>
      </div>
      <div className="form-card">
        <h3>Send an enquiry</h3>
        <p className="note">Ask about a model, age size, stock or shipping.</p>
        {sent&&<p className="success"><Check size={15}/> Enquiry saved in demo admin. In the live website it reaches the store instantly.</p>}
        <label>Your name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>
        <label>Phone / WhatsApp<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="10 digit mobile number" inputMode="tel"/></label>
        <label>Topic<input value={form.topic} onChange={e=>setForm({...form,topic:e.target.value})} placeholder="Battery car, cycle size, shipping"/></label>
        <label>Message<textarea rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your question"/></label>
        <button className="btn primary full" onClick={submit}><MessageCircle size={16}/> Send enquiry</button>
        <a className="btn ghost full" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">Chat on WhatsApp instead</a>
      </div>
    </div>
  </section>
}

/* ---------------- Admin ---------------- */
function Admin(ctx){
  const [tab,setTab]=useState('dashboard')
  const [orderFilter,setOrderFilter]=useState('All')
  const [selected,setSelected]=useState(null)
  const revenue=ctx.orders.filter(o=>o.status!=='Cancelled').reduce((a,o)=>a+o.total,0)
  const pending=ctx.orders.filter(o=>o.status==='New').length
  const customers=useMemo(()=>{
    const map={}
    ctx.orders.forEach(o=>{ const k=o.phone; if(!map[k]) map[k]={name:o.name,phone:o.phone,city:o.city,orders:0,spent:0}; map[k].orders++; map[k].spent+=o.total })
    return Object.values(map)
  },[ctx.orders])
  const setStatus=(id,status)=>{ ctx.setOrders(ctx.orders.map(o=>o.id===id?{...o,status}:o)); if(selected&&selected.id===id) setSelected({...selected,status}); ctx.notify('Order '+status.toLowerCase()) }
  const tabs=[['dashboard','Dashboard',LayoutDashboard],['orders','Orders',ClipboardList],['products','Products',Package],['customers','Customers',Users],['enquiries','Enquiries',MessageCircle]]
  return <div className="admin">
    <aside className="admin-side">
      <Logo/>
      <p className="admin-tag">Store admin · Demo data</p>
      <nav>{tabs.map(([k,label,Icon])=><button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}><Icon size={17}/>{label}{k==='orders'&&pending>0&&<span className="pill">{pending}</span>}</button>)}</nav>
      <button className="admin-view" onClick={()=>go('/')}><Home size={16}/> View store</button>
    </aside>
    <main className="admin-main">
      <div className="admin-head">
        <div><h1>{tabs.find(t=>t[0]===tab)[1]}</h1><p>Pagali Toys Rajkot · Manage your store from your phone</p></div>
        <button className="btn navy small" onClick={()=>go('/')}><Home size={15}/> Store</button>
      </div>

      {tab==='dashboard'&&<>
        <div className="stat-grid">
          <div className="stat"><IndianRupee size={19}/><strong>{money(revenue)}</strong><span>Total sales (demo)</span></div>
          <div className="stat"><ClipboardList size={19}/><strong>{ctx.orders.length}</strong><span>Orders</span></div>
          <div className="stat"><PackageCheck size={19}/><strong>{pending}</strong><span>New orders to confirm</span></div>
          <div className="stat"><Package size={19}/><strong>{ctx.products.length}</strong><span>Products live</span></div>
          <div className="stat"><Users size={19}/><strong>{customers.length}</strong><span>Customers</span></div>
          <div className="stat"><MessageCircle size={19}/><strong>{ctx.enquiries.filter(e=>e.status==='New').length}</strong><span>New enquiries</span></div>
        </div>
        <h3 className="admin-h">Needs action today</h3>
        {ctx.orders.filter(o=>o.status==='New').length===0?<p className="note">No new orders waiting. All caught up.</p>
        :ctx.orders.filter(o=>o.status==='New').map(o=><OrderRow key={o.id} o={o} onOpen={()=>setSelected(o)}/>)}
        <h3 className="admin-h">Low stock watch</h3>
        <div className="admin-list">{ctx.products.filter(p=>p.stock<=8).map(p=>
          <div key={p.id} className="admin-row"><img src={img(p.image)} alt={p.name}/><div><strong>{p.name}</strong><small>{p.cat}</small></div><span className="status warn">{p.stock} left</span></div>)}
        </div>
        <h3 className="admin-h">Recent orders</h3>
        {ctx.orders.slice(0,4).map(o=><OrderRow key={o.id} o={o} onOpen={()=>setSelected(o)}/>)}
      </>}

      {tab==='orders'&&<>
        <div className="chips">{['All','New','Confirmed','Shipped','Delivered','Cancelled'].map(s=><button key={s} className={orderFilter===s?'chip on':'chip'} onClick={()=>setOrderFilter(s)}>{s}</button>)}</div>
        {ctx.orders.filter(o=>orderFilter==='All'||o.status===orderFilter).map(o=><OrderRow key={o.id} o={o} onOpen={()=>setSelected(o)}/>)}
        {ctx.orders.filter(o=>orderFilter==='All'||o.status===orderFilter).length===0&&<p className="note">No orders in this status.</p>}
      </>}

      {tab==='products'&&<div className="admin-list">
        {ctx.products.map(p=><div key={p.id} className="admin-row product-row">
          <img src={img(p.image)} alt={p.name}/>
          <div className="grow"><strong>{p.name}</strong><small>{p.cat} · {p.age} · Stock {p.stock}</small>
            <label className="price-edit">₹<input type="number" value={p.price} onChange={e=>ctx.setProducts(ctx.products.map(x=>x.id===p.id?{...x,price:Number(e.target.value)||0}:x))}/></label>
          </div>
          <button className={p.stock>0?'btn ghost small':'btn primary small'} onClick={()=>ctx.setProducts(ctx.products.map(x=>x.id===p.id?{...x,stock:x.stock>0?0:10}:x))}>{p.stock>0?'Mark out':'Restock'}</button>
        </div>)}
        <p className="note">Price edits and stock changes reflect on the store instantly in this demo.</p>
      </div>}

      {tab==='customers'&&<div className="admin-list">
        {customers.map(c=><div key={c.phone} className="admin-row"><span className="avatar"><UserRound size={17}/></span>
          <div className="grow"><strong>{c.name}</strong><small>{c.phone} · {c.city}</small></div>
          <div className="right"><strong>{money(c.spent)}</strong><small>{c.orders} order{c.orders>1?'s':''}</small></div></div>)}
      </div>}

      {tab==='enquiries'&&<div className="admin-list">
        {ctx.enquiries.map(e=><div key={e.id} className="admin-row col">
          <div className="row-top"><strong>{e.name}</strong><span className={e.status==='New'?'status warn':'status ok'}>{e.status}</span></div>
          <small>{e.phone} · {e.date} · {e.topic}</small><p>{e.message}</p>
          {e.status==='New'&&<button className="btn primary small" onClick={()=>ctx.setEnquiries(ctx.enquiries.map(x=>x.id===e.id?{...x,status:'Replied'}:x))}><Check size={14}/> Mark replied</button>}
        </div>)}
      </div>}
    </main>

    <nav className="admin-bottom">{tabs.map(([k,label,Icon])=><button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}><Icon size={18}/><span>{label}</span></button>)}</nav>

    {selected&&<div className="sheet-wrap" onClick={()=>setSelected(null)}>
      <div className="sheet" onClick={e=>e.stopPropagation()}>
        <div className="row-top"><h3>Order {selected.id}</h3><button className="icon-btn" onClick={()=>setSelected(null)} aria-label="Close"><X size={17}/></button></div>
        <p><strong>{selected.name}</strong> · {selected.phone}</p>
        <p className="note">{selected.address} · {selected.city} · {selected.date} · {selected.payment}</p>
        <div className="summary inline">
          {selected.items.map((i,ix)=><div key={ix}><span>{i.name} x {i.qty}</span><strong>{money(i.price*i.qty)}</strong></div>)}
          <div className="total"><span>Total</span><strong>{money(selected.total)}</strong></div>
        </div>
        {selected.note&&<p className="note">Note: {selected.note}</p>}
        <p className="note">Current status: <strong>{selected.status}</strong></p>
        <div className="status-actions">
          {['Confirmed','Shipped','Delivered','Cancelled'].map(s=><button key={s} className={selected.status===s?'btn navy small':'btn ghost small'} onClick={()=>setStatus(selected.id,s)}>{s}</button>)}
        </div>
        <a className="btn primary full" href={`https://wa.me/${WA}?text=${encodeURIComponent(orderMessage(selected))}`} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp order details</a>
      </div>
    </div>}
  </div>
}

function OrderRow({o,onOpen}){
  return <button className="admin-row order-row" onClick={onOpen}>
    <span className="avatar"><ClipboardList size={16}/></span>
    <span className="grow"><strong>{o.id} · {o.name}</strong><small>{o.items.map(i=>i.name+' x '+i.qty).join(', ')} · {o.city} · {o.date}</small></span>
    <span className="right"><strong>{money(o.total)}</strong><span className={'status '+(o.status==='New'?'warn':o.status==='Cancelled'?'bad':'ok')}>{o.status}</span></span>
    <ChevronRight size={16}/>
  </button>
}

createRoot(document.getElementById('root')).render(<App/>)
