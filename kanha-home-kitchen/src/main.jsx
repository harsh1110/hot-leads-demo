import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Check, ChefHat, ChevronRight, ClipboardList,
  Clock3, Copy, Flame, Home, Images, IndianRupee, LayoutDashboard, Leaf, MapPin, Menu as MenuIcon,
  MessageCircle, Minus, PackageCheck, Phone, Plus, Search, ShoppingBag, Sparkles, Trash2, Truck,
  UserRound, Users, UtensilsCrossed, X
} from 'lucide-react'
import './style.css'

const PHONE = '9725726260'
const WA = '919725726260'
const img = n => `./images/${n}.jpg`
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN')

const seedMenu = [
  { id: 'gujarati-thali', name: 'Gujarati Thali', cat: 'Thali and Meals', price: 249, unit: 'per plate', image: 'thali', tag: 'Most loved', desc: 'A complete home style thali with seasonal shaak, dal, rice, rotli, farsan, sweet, salad and chaas.', includes: ['2 seasonal shaak', 'Dal and rice', 'Rotli and puri', 'Farsan and sweet', 'Salad, papad and chaas'] },
  { id: 'kathiyawadi-meal', name: 'Kathiyawadi Meal', cat: 'Thali and Meals', price: 279, unit: 'per plate', image: 'meal', tag: 'Bulk favourite', desc: 'Rustic flavours made for family functions, with bajra rotla style breads, shaak, dal and accompaniments.', includes: ['Seasonal shaak', 'Dal and rice', 'Rotla and rotli', 'Garlic chutney', 'Salad and chaas'] },
  { id: 'undhiyu-puri', name: 'Undhiyu and Puri', cat: 'Thali and Meals', price: 299, unit: 'per plate', image: 'undhiyu', tag: 'Seasonal', desc: 'Slow cooked mixed vegetables with muthiya, served with puri and sweet for festive gatherings.', includes: ['Surti style undhiyu', 'Puri', 'Sweet', 'Salad', 'Chaas'] },
  { id: 'paneer-combo', name: 'Paneer Combo Meal', cat: 'Thali and Meals', price: 319, unit: 'per plate', image: 'paneer', tag: 'Premium', desc: 'Creamy paneer sabzi with dal, jeera rice, breads, salad and sweet. A rich option for celebrations.', includes: ['Paneer sabzi', 'Dal fry', 'Jeera rice', 'Naan and rotli', 'Sweet and salad'] },
  { id: 'veg-biryani', name: 'Veg Biryani Handi', cat: 'Rice and Mains', price: 229, unit: 'per plate', image: 'biryani', tag: 'Party order', desc: 'Fragrant layered rice with vegetables and whole spices, served with raita and salad.', includes: ['Veg biryani', 'Raita', 'Salad', 'Papad', 'Sweet option'] },
  { id: 'pulao-dal', name: 'Pulao and Dal Combo', cat: 'Rice and Mains', price: 199, unit: 'per plate', image: 'pulao', tag: 'Light meal', desc: 'Comforting vegetable pulao with dal, salad and papad. Easy to serve for office and family orders.', includes: ['Vegetable pulao', 'Dal', 'Salad', 'Papad', 'Chaas'] },
  { id: 'curry-rice', name: 'Home Curry and Rice', cat: 'Rice and Mains', price: 219, unit: 'per plate', image: 'curry', tag: 'Home style', desc: 'Two homely curries with steamed rice and breads, made fresh for your order.', includes: ['2 curries', 'Steamed rice', 'Rotli', 'Salad', 'Pickle'] },
  { id: 'khaman', name: 'Khaman Platter', cat: 'Snacks and Farsan', price: 149, unit: 'per plate', image: 'khaman', tag: 'Tea time', desc: 'Soft, spongy khaman with tempering, coriander and green chutney.', includes: ['Khaman pieces', 'Green chutney', 'Tempering', 'Coriander garnish'] },
  { id: 'samosa', name: 'Samosa and Chutney', cat: 'Snacks and Farsan', price: 99, unit: 'per plate', image: 'samosa', tag: 'Snacks', desc: 'Crisp samosas with tangy and green chutneys, packed fresh for guests.', includes: ['Samosa', 'Green chutney', 'Sweet chutney'] },
  { id: 'paneer-tikka', name: 'Paneer Tikka Starter', cat: 'Snacks and Farsan', price: 249, unit: 'per plate', image: 'tikka', tag: 'Starter', desc: 'Charred paneer and peppers with mint chutney and onion salad.', includes: ['Paneer tikka', 'Mint chutney', 'Onion salad', 'Lemon'] },
  { id: 'pav-bhaji', name: 'Pav Bhaji Party Pack', cat: 'Snacks and Farsan', price: 189, unit: 'per plate', image: 'pavbhaji', tag: 'Party order', desc: 'Buttery bhaji with soft pav, chopped onion, lemon and coriander.', includes: ['Bhaji', 'Pav', 'Onion and lemon', 'Butter topping'] },
  { id: 'gulab-jamun', name: 'Gulab Jamun', cat: 'Sweets', price: 129, unit: 'per plate', image: 'sweet', tag: 'Sweet finish', desc: 'Warm, soft gulab jamun in fragrant syrup with pistachio garnish.', includes: ['Gulab jamun', 'Syrup', 'Pistachio garnish'] },
]

const packages = [
  { id: 'family', name: 'Family Gathering', price: 249, image: 'thali', desc: 'Thali, farsan, sweet and chaas for birthdays and family get togethers.', points: ['Custom thali menu', 'Farsan and sweet', 'Packed or served style'] },
  { id: 'function', name: 'Function Catering', price: 349, image: 'catering', desc: 'A fuller spread for engagements, housewarming, pooja and community functions.', points: ['Welcome snack', 'Main course spread', 'Sweet and chaas'] },
  { id: 'office', name: 'Office Bulk Meal', price: 199, image: 'meal', desc: 'Neatly packed meals for office lunches, training days and team events.', points: ['Packed plates', 'On time handover', 'Simple repeat ordering'] },
]

const seedOrders = [
  { id: 'KHK-1048', type: 'Order', name: 'Demo Customer', phone: '98XXXXXXXX', date: '2026-12-30', time: '12:30 PM', guests: 60, area: 'Nikol', occasion: 'Family lunch', items: [{ name: 'Gujarati Thali', qty: 60, price: 249 }], total: 14940, status: 'New', note: 'Less spicy please.' },
  { id: 'KHK-1047', type: 'Bulk', name: 'Demo Office', phone: '97XXXXXXXX', date: '2026-12-31', time: '1:00 PM', guests: 120, area: 'Naroda', occasion: 'Office lunch', items: [{ name: 'Office Bulk Meal', qty: 120, price: 199 }], total: 23880, status: 'Confirmed', note: 'Packed plates.' },
  { id: 'KHK-1046', type: 'Order', name: 'Demo Family', phone: '96XXXXXXXX', date: '2026-12-29', time: '7:30 PM', guests: 35, area: 'Nikol', occasion: 'Birthday dinner', items: [{ name: 'Paneer Combo Meal', qty: 35, price: 319 }], total: 11165, status: 'Preparing', note: 'Jain option for 5 plates.' },
]

function useHashRoute() {
  const [route, setRoute] = useState(location.hash.replace('#', '') || '/')
  useEffect(() => {
    const f = () => { setRoute(location.hash.replace('#', '') || '/'); window.scrollTo(0, 0) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  return route
}
const go = p => { location.hash = p }

function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v || fallback } catch { return fallback }
}

function App() {
  const route = useHashRoute()
  const [menu, setMenu] = useState(() => load('khk-menu', seedMenu))
  const [orders, setOrders] = useState(() => load('khk-orders', seedOrders))
  const [cart, setCart] = useState(() => load('khk-cart', {}))
  const [toast, setToast] = useState('')
  useEffect(() => localStorage.setItem('khk-menu', JSON.stringify(menu)), [menu])
  useEffect(() => localStorage.setItem('khk-orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('khk-cart', JSON.stringify(cart)), [cart])
  const cartItems = Object.entries(cart).map(([id, qty]) => ({ ...menu.find(m => m.id === id), qty })).filter(x => x.name && x.qty > 0)
  const cartCount = cartItems.reduce((s, x) => s + x.qty, 0)
  const cartTotal = cartItems.reduce((s, x) => s + x.qty * x.price, 0)
  const add = (id, qty = 1) => { setCart(c => ({ ...c, [id]: Math.max(0, (c[id] || 0) + qty) })); setToast('Added to your order'); setTimeout(() => setToast(''), 1800) }
  const setQty = (id, qty) => setCart(c => ({ ...c, [id]: Math.max(0, qty) }))

  if (route.startsWith('/admin')) return <Admin menu={menu} setMenu={setMenu} orders={orders} setOrders={setOrders} />

  const dishId = route.startsWith('/dish/') ? route.split('/')[2] : null
  const dish = menu.find(m => m.id === dishId)
  return <div className="site">
    <Header route={route} cartCount={cartCount} />
    {route === '/' && <HomePage menu={menu} add={add} />}
    {route === '/menu' && <MenuPage menu={menu} add={add} cart={cart} setQty={setQty} />}
    {dish && <DishPage dish={dish} menu={menu} add={add} />}
    {route === '/cart' && <CartPage items={cartItems} total={cartTotal} setQty={setQty} setCart={setCart} orders={orders} setOrders={setOrders} />}
    {route === '/bulk' && <BulkPage orders={orders} setOrders={setOrders} />}
    {route === '/gallery' && <GalleryPage />}
    {route === '/about' && <AboutPage />}
    {!['/', '/menu', '/cart', '/bulk', '/gallery', '/about'].includes(route) && !dish && <HomePage menu={menu} add={add} />}
    <Footer />
    <nav className="bottomNav">
      <button className={route === '/' ? 'on' : ''} onClick={() => go('/')}><Home size={19} /><span>Home</span></button>
      <button className={route === '/menu' ? 'on' : ''} onClick={() => go('/menu')}><UtensilsCrossed size={19} /><span>Menu</span></button>
      <button className={route === '/bulk' ? 'on' : ''} onClick={() => go('/bulk')}><Users size={19} /><span>Bulk</span></button>
      <button className={route === '/cart' ? 'on' : ''} onClick={() => go('/cart')}><ShoppingBag size={19} /><span>Order</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
    </nav>
    {toast && <div className="toast"><Check size={16} />{toast}</div>}
  </div>
}

function Header({ route, cartCount }) {
  const [open, setOpen] = useState(false)
  const links = [['/', 'Home'], ['/menu', 'Menu'], ['/bulk', 'Bulk Orders'], ['/gallery', 'Gallery'], ['/about', 'About and Contact']]
  return <header className="header">
    <button className="brand" onClick={() => go('/')}>
      <span className="brandMark"><ChefHat size={22} /></span>
      <span><strong>Kanha</strong><small>HOME KITCHEN</small></span>
    </button>
    <nav className="deskNav">{links.map(([p, l]) => <button key={p} className={route === p ? 'on' : ''} onClick={() => go(p)}>{l}</button>)}</nav>
    <div className="headActions">
      <a className="iconBtn" href={`tel:+91${PHONE}`} aria-label="Call"><Phone size={18} /></a>
      <button className="cartBtn" onClick={() => go('/cart')}><ShoppingBag size={18} /><span>Order</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
      <button className="iconBtn menuBtn" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={20} /> : <MenuIcon size={20} />}</button>
    </div>
    {open && <div className="mobileMenu">{links.map(([p, l]) => <button key={p} onClick={() => { go(p); setOpen(false) }}>{l}<ChevronRight size={16} /></button>)}</div>}
  </header>
}

function DishCard({ dish, add, qty, setQty }) {
  return <article className="dishCard">
    <button className="dishImg" onClick={() => go('/dish/' + dish.id)}><img src={img(dish.image)} alt={dish.name} /><span className="tag">{dish.tag}</span></button>
    <div className="dishBody">
      <small>{dish.cat}</small>
      <h3>{dish.name}</h3>
      <p>{dish.desc}</p>
      <div className="dishFoot">
        <div><strong>{money(dish.price)}</strong><span>{dish.unit}</span></div>
        {qty > 0 && setQty
          ? <div className="qty"><button onClick={() => setQty(dish.id, qty - 1)}><Minus size={15} /></button><b>{qty}</b><button onClick={() => setQty(dish.id, qty + 1)}><Plus size={15} /></button></div>
          : <button className="addBtn" onClick={() => add(dish.id)}><Plus size={16} />Add</button>}
      </div>
    </div>
  </article>
}

function HomePage({ menu, add }) {
  return <main>
    <section className="hero">
      <div className="heroText">
        <span className="eyebrow"><Leaf size={15} /> Naroda and Nikol, Ahmedabad</span>
        <h1>Ghar jevu jamvan,<br /><em>function mate ready.</em></h1>
        <p>Home catering and bulk orders made fresh for family functions, office lunches and celebrations. Choose your menu, add plates and send the full order on WhatsApp in one tap.</p>
        <div className="heroBtns">
          <button className="primary" onClick={() => go('/menu')}>Explore Menu <ArrowRight size={17} /></button>
          <button className="secondary" onClick={() => go('/bulk')}><Users size={17} /> Bulk Order</button>
        </div>
        <div className="trustRow">
          <span><BadgeCheck size={16} /> Fresh on order</span>
          <span><Users size={16} /> Bulk orders</span>
          <span><MessageCircle size={16} /> WhatsApp enquiry</span>
        </div>
      </div>
      <div className="heroImg"><img src={img('thali')} alt="Gujarati thali" /><div className="heroCard"><small>Home catering</small><strong>Thali, farsan, sweets and more</strong><span>Prices shown are illustrative for this demo.</span></div></div>
    </section>

    <section className="section">
      <div className="secHead"><div><span className="kicker">How it works</span><h2>Order in three simple steps</h2></div></div>
      <div className="steps">
        <div><span><UtensilsCrossed /></span><h3>Choose dishes</h3><p>Pick thali, snacks, sweets or a full bulk package.</p></div>
        <div><span><ClipboardList /></span><h3>Add order details</h3><p>Date, time, guests, area and occasion in one clean form.</p></div>
        <div><span><MessageCircle /></span><h3>Confirm on WhatsApp</h3><p>The full formatted order opens in WhatsApp for quick confirmation.</p></div>
      </div>
    </section>

    <section className="section soft">
      <div className="secHead"><div><span className="kicker">Popular choices</span><h2>Most loved for gatherings</h2></div><button className="textBtn" onClick={() => go('/menu')}>Full menu <ArrowRight size={16} /></button></div>
      <div className="grid">{menu.slice(0, 4).map(d => <DishCard key={d.id} dish={d} add={add} />)}</div>
      <p className="note">All prices on this demo are illustrative. Final menu and price are confirmed on WhatsApp.</p>
    </section>

    <section className="section">
      <div className="secHead"><div><span className="kicker">Bulk orders</span><h2>Packages for every occasion</h2></div></div>
      <div className="pkgGrid">{packages.map(p => <article className="pkgCard" key={p.id}>
        <img src={img(p.image)} alt={p.name} /><div><h3>{p.name}</h3><p>{p.desc}</p>
        <ul>{p.points.map(x => <li key={x}><Check size={15} />{x}</li>)}</ul>
        <div className="pkgFoot"><span>From <strong>{money(p.price)}</strong> per plate</span><button onClick={() => go('/bulk')}>Enquire</button></div></div>
      </article>)}</div>
    </section>

    <section className="cta">
      <img src={img('catering')} alt="Catering spread" />
      <div><span className="kicker light">Planning a function?</span><h2>Tell us the date and guests. We will plan the menu with you.</h2>
      <div className="heroBtns"><button className="primary" onClick={() => go('/bulk')}>Start Bulk Enquiry</button><a className="secondary lightBtn" href={`https://wa.me/${WA}`} target="_blank"><MessageCircle size={17} /> WhatsApp Us</a></div></div>
    </section>
  </main>
}

function MenuPage({ menu, add, cart, setQty }) {
  const cats = ['All', ...new Set(menu.map(m => m.cat))]
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const list = menu.filter(m => (cat === 'All' || m.cat === cat) && (m.name + m.desc).toLowerCase().includes(q.toLowerCase()))
  return <main className="page">
    <div className="pageHead"><span className="kicker">Our menu</span><h1>Fresh, homely and made for sharing</h1><p>Add plates to your order. Prices are illustrative for this demo and final pricing is confirmed on WhatsApp.</p></div>
    <label className="search"><Search size={18} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search thali, khaman, sweets" /></label>
    <div className="chips">{cats.map(c => <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
    {list.length ? <div className="grid">{list.map(d => <DishCard key={d.id} dish={d} add={add} qty={cart[d.id] || 0} setQty={setQty} />)}</div> : <div className="empty">No dish found. Try another search.</div>}
  </main>
}

function DishPage({ dish, menu, add }) {
  const [qty, setQtyLocal] = useState(25)
  return <main className="page">
    <button className="back" onClick={() => go('/menu')}><ArrowLeft size={17} /> Back to menu</button>
    <section className="dishDetail">
      <img src={img(dish.image)} alt={dish.name} />
      <div>
        <span className="tag static">{dish.tag}</span><small className="catLabel">{dish.cat}</small>
        <h1>{dish.name}</h1><p>{dish.desc}</p>
        <h3>What is included</h3>
        <ul className="includes">{dish.includes.map(x => <li key={x}><Check size={16} />{x}</li>)}</ul>
        <div className="priceBox"><div><small>Illustrative price</small><strong>{money(dish.price)} <span>{dish.unit}</span></strong></div><Leaf /></div>
        <label className="field"><span>How many plates?</span><div className="qty big"><button onClick={() => setQtyLocal(Math.max(1, qty - 5))}><Minus /></button><input type="number" value={qty} onChange={e => setQtyLocal(Math.max(1, Number(e.target.value) || 1))} /><button onClick={() => setQtyLocal(qty + 5)}><Plus /></button></div></label>
        <div className="heroBtns"><button className="primary" onClick={() => { add(dish.id, qty); go('/cart') }}><ShoppingBag size={17} /> Add {qty} plates</button><button className="secondary" onClick={() => go('/bulk')}>Ask for bulk price</button></div>
        <p className="note">Estimated total {money(dish.price * qty)}. Final menu, packing and delivery details are confirmed on WhatsApp.</p>
      </div>
    </section>
    <section className="section noPad"><div className="secHead"><div><span className="kicker">Pairs well with</span><h2>You may also like</h2></div></div>
      <div className="grid">{menu.filter(m => m.id !== dish.id).slice(0, 4).map(d => <DishCard key={d.id} dish={d} add={add} />)}</div></section>
  </main>
}

function orderMessage(o) {
  const lines = [
    'Hello Kanha Home Kitchen, I would like to place an order enquiry.',
    '',
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    `Date: ${o.date}`,
    `Time: ${o.time}`,
    `Guests: ${o.guests}`,
    `Area: ${o.area}`,
    `Occasion: ${o.occasion}`,
    '',
    'Order details:',
    ...o.items.map(i => `- ${i.name} x ${i.qty} = ${money(i.qty * i.price)}`),
    '',
    `Estimated total: ${money(o.total)} (illustrative demo price)`,
    o.note ? `Note: ${o.note}` : '',
    '',
    'Please confirm availability and share the next steps. Thank you.'
  ].filter(Boolean)
  return lines.join('\n')
}

function OrderForm({ items, total, onDone, bulk }) {
  const [f, setF] = useState({ name: '', phone: '', date: '', time: '12:30 PM', guests: bulk ? 50 : 25, area: '', occasion: bulk ? 'Family function' : 'Family lunch', pkg: packages[0].id, note: '' })
  const [err, setErr] = useState('')
  const set = (k, v) => setF(s => ({ ...s, [k]: v }))
  const submit = e => {
    e.preventDefault()
    if (!f.name.trim() || f.phone.replace(/\D/g, '').length < 10 || !f.date || !f.area.trim()) { setErr('Please add your name, 10 digit phone, date and area.'); return }
    let orderItems = items, orderTotal = total
    if (bulk) { const p = packages.find(x => x.id === f.pkg); orderItems = [{ name: p.name, qty: Number(f.guests), price: p.price }]; orderTotal = p.price * Number(f.guests) }
    onDone({ id: 'KHK-' + Math.floor(1000 + Math.random() * 9000), type: bulk ? 'Bulk' : 'Order', ...f, guests: Number(f.guests), items: orderItems, total: orderTotal, status: 'New' })
  }
  return <form className="formCard" onSubmit={submit}>
    <h2>{bulk ? 'Bulk order enquiry' : 'Your order details'}</h2>
    <p>Fill this once. Your full order will open ready to send on WhatsApp.</p>
    {bulk && <label className="field"><span>Choose package</span><select value={f.pkg} onChange={e => set('pkg', e.target.value)}>{packages.map(p => <option key={p.id} value={p.id}>{p.name}, from {money(p.price)} per plate</option>)}</select></label>}
    <div className="formGrid">
      <label className="field"><span>Your name</span><input value={f.name} onChange={e => set('name', e.target.value)} placeholder="Full name" /></label>
      <label className="field"><span>Phone number</span><input inputMode="tel" value={f.phone} onChange={e => set('phone', e.target.value)} placeholder="10 digit mobile" /></label>
      <label className="field"><span>Order date</span><input type="date" value={f.date} onChange={e => set('date', e.target.value)} /></label>
      <label className="field"><span>Preferred time</span><select value={f.time} onChange={e => set('time', e.target.value)}>{['9:00 AM', '11:00 AM', '12:30 PM', '1:00 PM', '4:00 PM', '6:00 PM', '7:30 PM', '8:00 PM'].map(t => <option key={t}>{t}</option>)}</select></label>
      <label className="field"><span>Guests or plates</span><input type="number" min="1" value={f.guests} onChange={e => set('guests', e.target.value)} /></label>
      <label className="field"><span>Area</span><input value={f.area} onChange={e => set('area', e.target.value)} placeholder="Nikol, Naroda or your area" /></label>
      <label className="field full"><span>Occasion</span><select value={f.occasion} onChange={e => set('occasion', e.target.value)}>{['Family lunch', 'Family function', 'Birthday', 'Pooja', 'Housewarming', 'Engagement', 'Office lunch', 'Community function', 'Other'].map(t => <option key={t}>{t}</option>)}</select></label>
      <label className="field full"><span>Note for kitchen</span><textarea value={f.note} onChange={e => set('note', e.target.value)} placeholder="Jain option, less spicy, packing style or anything else" /></label>
    </div>
    {err && <div className="error">{err}</div>}
    <button className="primary wide" type="submit"><MessageCircle size={18} /> {bulk ? 'Send Bulk Enquiry on WhatsApp' : 'Place Order on WhatsApp'}</button>
    <small className="formNote">No online payment in this demo. Availability and final price are confirmed on WhatsApp.</small>
  </form>
}

function Confirmation({ order }) {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const msg = orderMessage(order)
  const [copied, setCopied] = useState(false)
  return <main className="page narrow">
    <div className="confirm">
      <span className="successIcon"><PackageCheck size={30} /></span>
      <span className="kicker">Enquiry ready</span><h1>Thank you, {order.name.split(' ')[0]}.</h1>
      <p>Your order {order.id} is saved in this demo admin. Send the ready message on WhatsApp so Kanha Home Kitchen can confirm availability.</p>
      <div className="summaryRows">
        <div><span>Date and time</span><b>{order.date}, {order.time}</b></div>
        <div><span>Guests</span><b>{order.guests}</b></div>
        <div><span>Area</span><b>{order.area}</b></div>
        <div><span>Estimated total</span><b>{money(order.total)}</b></div>
      </div>
      <pre>{msg}</pre>
      <div className="heroBtns center">
        <a className="primary" href={`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`} target="_blank"><MessageCircle size={18} /> Send on WhatsApp</a>
        <button className="secondary" onClick={async () => { await navigator.clipboard.writeText(msg); setCopied(true) }}><Copy size={17} /> {copied ? 'Copied' : 'Copy Details'}</button>
      </div>
      <button className="textBtn" onClick={() => go('/menu')}>Back to menu</button>
    </div>
  </main>
}

function CartPage({ items, total, setQty, setCart, orders, setOrders }) {
  const [done, setDone] = useState(null)
  if (done) return <Confirmation order={done} />
  if (!items.length) return <main className="page narrow"><div className="empty bigEmpty"><ShoppingBag size={38} /><h1>Your order is empty</h1><p>Add thali, snacks or sweets from the menu, then send the full order on WhatsApp.</p><button className="primary" onClick={() => go('/menu')}>Explore Menu</button></div></main>
  const finish = o => { setOrders([o, ...orders]); setCart({}); setDone(o) }
  return <main className="page">
    <div className="pageHead"><span className="kicker">Your order</span><h1>Review and send on WhatsApp</h1><p>Prices are illustrative for this demo.</p></div>
    <div className="cartLayout">
      <section className="cartList">
        {items.map(i => <article className="cartRow" key={i.id}><img src={img(i.image)} alt={i.name} /><div><h3>{i.name}</h3><span>{money(i.price)} {i.unit}</span><strong>{money(i.price * i.qty)}</strong></div>
          <div className="qty"><button onClick={() => setQty(i.id, i.qty - 1)}><Minus size={15} /></button><b>{i.qty}</b><button onClick={() => setQty(i.id, i.qty + 1)}><Plus size={15} /></button></div>
          <button className="remove" onClick={() => setQty(i.id, 0)} aria-label="Remove"><Trash2 size={17} /></button></article>)}
        <div className="totalBox"><span>Estimated total</span><strong>{money(total)}</strong><small>Final price confirmed on WhatsApp.</small></div>
        <button className="textBtn" onClick={() => go('/menu')}><Plus size={16} /> Add more dishes</button>
      </section>
      <OrderForm items={items.map(i => ({ name: i.name, qty: i.qty, price: i.price }))} total={total} onDone={finish} />
    </div>
  </main>
}

function BulkPage({ orders, setOrders }) {
  const [done, setDone] = useState(null)
  if (done) return <Confirmation order={done} />
  return <main className="page">
    <div className="bulkHero"><img src={img('catering')} alt="Catering spread" /><div><span className="kicker light">Bulk orders</span><h1>Food for the whole gathering, planned calmly.</h1><p>Family functions, pooja, office lunches and celebrations in Naroda, Nikol and nearby Ahmedabad areas.</p>
      <div className="trustRow light"><span><Users size={16} /> Guest count based menu</span><span><Truck size={16} /> Packed or serving style</span><span><Leaf size={16} /> Jain option on request</span></div></div></div>
    <div className="pkgGrid">{packages.map(p => <article className="pkgCard" key={p.id}><img src={img(p.image)} alt={p.name} /><div><h3>{p.name}</h3><p>{p.desc}</p><ul>{p.points.map(x => <li key={x}><Check size={15} />{x}</li>)}</ul><div className="pkgFoot"><span>From <strong>{money(p.price)}</strong> per plate</span></div></div></article>)}</div>
    <div className="bulkLayout">
      <section className="infoCard"><h2>What happens next?</h2>
        {[['Share details', 'Date, guests, area and occasion.'], ['Menu discussion', 'Final dishes and price are confirmed on WhatsApp.'], ['Fresh preparation', 'Food is prepared for your order time.'], ['Easy handover', 'Packed plates or serving style as discussed.']].map(([t, d], i) => <div className="infoRow" key={t}><b>{i + 1}</b><div><h3>{t}</h3><p>{d}</p></div></div>)}
      </section>
      <OrderForm bulk items={[]} total={0} onDone={o => { setOrders([o, ...orders]); setDone(o) }} />
    </div>
  </main>
}

function GalleryPage() {
  const pics = [['thali', 'Gujarati thali'], ['catering', 'Function catering'], ['khaman', 'Khaman platter'], ['undhiyu', 'Undhiyu and puri'], ['paneer', 'Paneer combo'], ['biryani', 'Veg biryani'], ['samosa', 'Samosa and chutney'], ['sweet', 'Gulab jamun'], ['pavbhaji', 'Pav bhaji party pack']]
  const [sel, setSel] = useState(null)
  return <main className="page"><div className="pageHead"><span className="kicker">Gallery</span><h1>A look at the spread</h1><p>Demo food photography. Actual presentation is confirmed with your menu.</p></div>
    <div className="gallery">{pics.map(([n, t]) => <button key={n} onClick={() => setSel([n, t])}><img src={img(n)} alt={t} /><span>{t}</span></button>)}</div>
    {sel && <div className="lightbox" onClick={() => setSel(null)}><button><X /></button><img src={img(sel[0])} alt={sel[1]} /><strong>{sel[1]}</strong></div>}
  </main>
}

function AboutPage() {
  return <main className="page">
    <section className="aboutGrid"><img src={img('meal')} alt="Home meal" /><div><span className="kicker">About Kanha Home Kitchen</span><h1>Home catering from Naroda and Nikol, Ahmedabad.</h1>
      <p>Kanha Home Kitchen prepares home style food for bulk orders and family gatherings. The idea is simple: fresh food, clear menu planning and an easy WhatsApp confirmation, so hosts can enjoy their own function.</p>
      <div className="aboutPoints">
        <span><ChefHat /> Home style preparation</span><span><Users /> Bulk and function orders</span><span><Leaf /> Jain option on request</span><span><MessageCircle /> Easy WhatsApp enquiry</span>
      </div></div></section>
    <section className="contactGrid">
      <a href={`tel:+91${PHONE}`}><Phone /><span>Call us</span><strong>+91 {PHONE}</strong></a>
      <a href={`https://wa.me/${WA}`} target="_blank"><MessageCircle /><span>WhatsApp</span><strong>Chat and enquire</strong></a>
      <div><MapPin /><span>Area</span><strong>Naroda and Nikol, Ahmedabad</strong></div>
      <a href="https://www.instagram.com/kanha.home_kitchen" target="_blank"><Sparkles /><span>Instagram</span><strong>@kanha.home_kitchen</strong></a>
    </section>
    <section className="cta small"><div><h2>Planning food for guests?</h2><p>Share your date and guest count, and start the menu discussion.</p></div><button className="primary" onClick={() => go('/bulk')}>Bulk Enquiry</button></section>
  </main>
}

function Footer() {
  return <footer>
    <div><div className="brand lightBrand"><span className="brandMark"><ChefHat size={22} /></span><span><strong>Kanha</strong><small>HOME KITCHEN</small></span></div>
    <p>Home catering and bulk orders, Naroda and Nikol, Ahmedabad.</p></div>
    <div><h4>Explore</h4><button onClick={() => go('/menu')}>Menu</button><button onClick={() => go('/bulk')}>Bulk Orders</button><button onClick={() => go('/gallery')}>Gallery</button><button onClick={() => go('/admin')}>Admin Demo</button></div>
    <div><h4>Contact</h4><a href={`tel:+91${PHONE}`}>+91 {PHONE}</a><a href={`https://wa.me/${WA}`} target="_blank">WhatsApp enquiry</a><a href="https://www.instagram.com/kanha.home_kitchen" target="_blank">@kanha.home_kitchen</a></div>
    <small className="footNote">Demo website. Prices shown are illustrative and final details are confirmed on WhatsApp.</small>
  </footer>
}

function Admin({ menu, setMenu, orders, setOrders }) {
  const [tab, setTab] = useState('Dashboard')
  const [detail, setDetail] = useState(null)
  const [newItem, setNewItem] = useState({ name: '', cat: 'Thali and Meals', price: 199, desc: '' })
  const tabs = [['Dashboard', LayoutDashboard], ['Orders', ClipboardList], ['Bulk Orders', Users], ['Menu Items', UtensilsCrossed], ['Customers', UserRound]]
  const revenue = orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0)
  const customers = useMemo(() => {
    const map = {}
    orders.forEach(o => { if (!map[o.phone]) map[o.phone] = { name: o.name, phone: o.phone, area: o.area, orders: 0, total: 0 }; map[o.phone].orders++; map[o.phone].total += o.total })
    return Object.values(map)
  }, [orders])
  const setStatus = (id, status) => { setOrders(orders.map(o => o.id === id ? { ...o, status } : o)); if (detail?.id === id) setDetail({ ...detail, status }) }
  const list = tab === 'Bulk Orders' ? orders.filter(o => o.type === 'Bulk') : orders
  return <div className="admin">
    <aside>
      <div className="brand lightBrand"><span className="brandMark"><ChefHat size={22} /></span><span><strong>Kanha</strong><small>ADMIN DEMO</small></span></div>
      <nav>{tabs.map(([t, Icon]) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}><Icon size={18} />{t}</button>)}</nav>
      <button className="backSite" onClick={() => go('/')}><Home size={17} /> View Website</button>
    </aside>
    <main className="adminMain">
      <div className="adminHead"><div><span className="kicker">Kanha Home Kitchen</span><h1>{tab}</h1></div><span className="adminBadge"><Flame size={15} /> Demo data</span></div>
      <div className="adminTabs">{tabs.map(([t, Icon]) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}><Icon size={16} />{t}</button>)}</div>

      {tab === 'Dashboard' && <>
        <div className="statGrid">
          <div><span><ClipboardList /></span><small>Total enquiries</small><strong>{orders.length}</strong><p>{orders.filter(o => o.status === 'New').length} need action</p></div>
          <div><span><Users /></span><small>Bulk orders</small><strong>{orders.filter(o => o.type === 'Bulk').length}</strong><p>Function and office</p></div>
          <div><span><IndianRupee /></span><small>Estimated value</small><strong>{money(revenue)}</strong><p>Illustrative demo total</p></div>
          <div><span><UtensilsCrossed /></span><small>Menu items</small><strong>{menu.length}</strong><p>Live on website</p></div>
        </div>
        <section className="adminCard"><div className="cardHead"><h2>Needs action today</h2><button onClick={() => setTab('Orders')}>View orders</button></div>
          {orders.slice(0, 4).map(o => <OrderRow key={o.id} o={o} onClick={() => setDetail(o)} />)}</section>
      </>}

      {(tab === 'Orders' || tab === 'Bulk Orders') && <section className="adminCard">
        <div className="cardHead"><h2>{tab}</h2><span>{list.length} records</span></div>
        {list.length ? list.map(o => <OrderRow key={o.id} o={o} onClick={() => setDetail(o)} setStatus={setStatus} />) : <div className="empty">No records yet.</div>}
      </section>}

      {tab === 'Menu Items' && <>
        <section className="adminCard"><div className="cardHead"><h2>Menu items</h2><span>Edit price, website updates in demo</span></div>
          {menu.map(m => <div className="menuRow" key={m.id}><img src={img(m.image)} alt={m.name} /><div><h3>{m.name}</h3><span>{m.cat}</span></div>
            <label><span>₹</span><input type="number" value={m.price} onChange={e => setMenu(menu.map(x => x.id === m.id ? { ...x, price: Number(e.target.value) || 0 } : x))} /></label></div>)}
        </section>
        <form className="adminCard addForm" onSubmit={e => { e.preventDefault(); if (!newItem.name.trim()) return; setMenu([...menu, { id: 'item-' + Date.now(), ...newItem, price: Number(newItem.price), unit: 'per plate', image: 'thali', tag: 'New', desc: newItem.desc || 'Fresh home style dish.', includes: ['Fresh preparation'] }]); setNewItem({ name: '', cat: 'Thali and Meals', price: 199, desc: '' }) }}>
          <h2>Add menu item</h2>
          <div className="formGrid">
            <label className="field"><span>Dish name</span><input value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} placeholder="New dish name" /></label>
            <label className="field"><span>Category</span><select value={newItem.cat} onChange={e => setNewItem({ ...newItem, cat: e.target.value })}>{['Thali and Meals', 'Rice and Mains', 'Snacks and Farsan', 'Sweets'].map(c => <option key={c}>{c}</option>)}</select></label>
            <label className="field"><span>Price per plate</span><input type="number" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })} /></label>
            <label className="field"><span>Description</span><input value={newItem.desc} onChange={e => setNewItem({ ...newItem, desc: e.target.value })} placeholder="Short description" /></label>
          </div>
          <button className="primary"><Plus size={17} /> Add Item</button>
        </form>
      </>}

      {tab === 'Customers' && <section className="adminCard"><div className="cardHead"><h2>Customers</h2><span>{customers.length} customers</span></div>
        {customers.map(c => <div className="customerRow" key={c.phone}><span className="avatar">{c.name.slice(0, 1)}</span><div><h3>{c.name}</h3><span>{c.phone} · {c.area}</span></div><div className="custMeta"><b>{c.orders} orders</b><span>{money(c.total)}</span></div></div>)}
      </section>}
    </main>

    {detail && <div className="sheetWrap" onClick={() => setDetail(null)}><section className="sheet" onClick={e => e.stopPropagation()}>
      <button className="sheetClose" onClick={() => setDetail(null)}><X /></button>
      <span className="kicker">{detail.type} enquiry</span><h2>{detail.id}</h2>
      <div className="labelGrid">
        {[['Customer', detail.name], ['Phone', detail.phone], ['Date', detail.date], ['Time', detail.time], ['Guests', detail.guests], ['Area', detail.area], ['Occasion', detail.occasion], ['Estimated total', money(detail.total)]].map(([l, v]) => <div key={l}><span>{l}</span><b>{v}</b></div>)}
      </div>
      <h3>Items</h3>{detail.items.map((i, x) => <div className="sheetItem" key={x}><span>{i.name} x {i.qty}</span><b>{money(i.qty * i.price)}</b></div>)}
      {detail.note && <p className="sheetNote">Note: {detail.note}</p>}
      <label className="field"><span>Status</span><select value={detail.status} onChange={e => setStatus(detail.id, e.target.value)}>{['New', 'Confirmed', 'Preparing', 'Delivered', 'Cancelled'].map(s => <option key={s}>{s}</option>)}</select></label>
      <a className="primary wide" href={`https://wa.me/${WA}?text=${encodeURIComponent(orderMessage(detail))}`} target="_blank"><MessageCircle size={17} /> Open WhatsApp Message</a>
    </section></div>}
  </div>
}

function OrderRow({ o, onClick, setStatus }) {
  return <article className="orderRow" onClick={onClick}>
    <span className="orderIcon">{o.type === 'Bulk' ? <Users size={19} /> : <ShoppingBag size={19} />}</span>
    <div><h3>{o.name} <small>{o.id}</small></h3><span><CalendarDays size={14} /> {o.date}, {o.time} · {o.guests} guests · {o.area}</span></div>
    <div className="orderMeta"><strong>{money(o.total)}</strong>
      {setStatus
        ? <select value={o.status} onClick={e => e.stopPropagation()} onChange={e => setStatus(o.id, e.target.value)}>{['New', 'Confirmed', 'Preparing', 'Delivered', 'Cancelled'].map(s => <option key={s}>{s}</option>)}</select>
        : <span className={'status ' + o.status.toLowerCase()}>{o.status}</span>}
    </div>
  </article>
}

createRoot(document.getElementById('root')).render(<App />)
