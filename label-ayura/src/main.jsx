import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const PHONE = '9327076005'
const WA = `https://wa.me/91${PHONE}`
const img = n => `images/${n}.jpg`
const inr = n => '₹' + Number(n).toLocaleString('en-IN')
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const SEED_PRODUCTS = [
  { id: 1, name: 'Sage Block-Print Straight Kurta Set', cat: 'Kurta Sets', price: 1899, mrp: 2999, img: 'p2', fabric: 'Cotton blend', colour: 'Sage green', occasion: 'Everyday & office', stock: 24, tag: 'Bestseller', desc: 'A calm sage straight kurta with delicate block-print detailing and matching bottoms — breathable, polished and easy to wear all day.' },
  { id: 2, name: 'Lilac Floral A-Line Kurta Set', cat: 'Kurta Sets', price: 1699, mrp: 2599, img: 'p3', fabric: 'Rayon', colour: 'Lilac', occasion: 'Day outings', stock: 18, tag: 'New', desc: 'Soft lilac florals on a flowing A-line silhouette, paired with crisp white bottoms for a fresh, feminine look.' },
  { id: 3, name: 'Rose Abstract High-Low Kurti', cat: 'Kurtis', price: 1299, mrp: 1999, img: 'p4', fabric: 'Georgette blend', colour: 'Rose multi', occasion: 'Casual & brunch', stock: 31, tag: '', desc: 'A playful abstract print with a dramatic high-low hem that moves beautifully — style it with leggings or jeans.' },
  { id: 4, name: 'Mint Pastel Printed Straight Kurti', cat: 'Kurtis', price: 1199, mrp: 1899, img: 'p5', fabric: 'Cotton', colour: 'Mint', occasion: 'Everyday & office', stock: 27, tag: '', desc: 'Pastel mint with fine floral prints and a neat mandarin collar. A wardrobe staple for work and everyday elegance.' },
  { id: 5, name: 'Coral Red Border-Print Kurti', cat: 'Kurtis', price: 1099, mrp: 1699, img: 'p6', fabric: 'Cotton blend', colour: 'Coral red', occasion: 'Everyday', stock: 35, tag: 'Value pick', desc: 'Vibrant coral with a traditional border print at the hem — bright, comfortable and effortlessly festive for daily wear.' },
  { id: 6, name: 'Sky Blue Embroidered Festive Kurta', cat: 'Festive', price: 2199, mrp: 3499, img: 'p7', fabric: 'Chanderi silk blend', colour: 'Sky blue', occasion: 'Festive & pooja', stock: 12, tag: 'Festive edit', desc: 'Shimmering sky-blue chanderi with fine embroidery at the neckline — understated festive grace with a soft sheen.' },
  { id: 7, name: 'Marigold Mustard Printed Kurti', cat: 'Kurtis', price: 1249, mrp: 1899, img: 'p8', fabric: 'Cotton', colour: 'Mustard', occasion: 'Day outings', stock: 22, tag: '', desc: 'Sunshine mustard with heritage-inspired prints. Pair with white bottoms for a look that brightens any day.' },
  { id: 8, name: 'Peach Pink Palazzo Kurta Set', cat: 'Kurta Sets', price: 1999, mrp: 3199, img: 'p9', fabric: 'Rayon blend', colour: 'Peach & navy', occasion: 'Office & gatherings', stock: 16, tag: 'Bestseller', desc: 'A peach printed kurta with contrast navy palazzos — structured, comfortable and ready for long days.' },
  { id: 9, name: 'Ivory Chikankari-Style Kurta Set', cat: 'Kurta Sets', price: 2299, mrp: 3699, img: 'p10', fabric: 'Mulmul cotton', colour: 'Ivory', occasion: 'Festive & daytime events', stock: 14, tag: 'New', desc: 'Ivory mulmul with delicate tonal embroidery and a matching dupatta — timeless, airy and quietly luxurious.' },
  { id: 10, name: 'Blush Anarkali with Sky Dupatta Set', cat: 'Anarkali', price: 2799, mrp: 4499, img: 'p11', fabric: 'Georgette', colour: 'Blush & sky', occasion: 'Festive & sangeet', stock: 9, tag: 'Festive edit', desc: 'A blush printed Anarkali with a flowing sky-blue dupatta — twirl-ready festive dressing with graceful drape.' },
  { id: 11, name: 'Indigo Blue Printed Dupatta Set', cat: 'Kurta Sets', price: 2099, mrp: 3299, img: 'p12', fabric: 'Cotton blend', colour: 'Indigo blue', occasion: 'Festive & office', stock: 15, tag: '', desc: 'Deep indigo prints across kurta, bottoms and dupatta for a coordinated three-piece look with artisanal charm.' },
  { id: 12, name: 'Pink-Yellow Festive Anarkali Set', cat: 'Anarkali', price: 3199, mrp: 4999, img: 'p13', fabric: 'Silk blend', colour: 'Pink & yellow', occasion: 'Weddings & festive', stock: 8, tag: 'Bestseller', desc: 'A show-stopping pink and yellow Anarkali with golden detailing — made for celebrations, photos and compliments.' },
  { id: 13, name: 'Olive Floral Anarkali Dupatta Set', cat: 'Anarkali', price: 2899, mrp: 4599, img: 'p15', fabric: 'Georgette blend', colour: 'Olive multi', occasion: 'Festive & mehendi', stock: 11, tag: '', desc: 'Olive florals, a flared Anarkali silhouette and a printed dupatta — festive colour with an earthy, elegant base.' },
  { id: 14, name: 'Rust Red Printed Anarkali Set', cat: 'Festive', price: 2999, mrp: 4799, img: 'p16', fabric: 'Rayon silk blend', colour: 'Rust red', occasion: 'Weddings & festive', stock: 10, tag: 'Festive edit', desc: 'Rich rust-red prints with a sweeping flare and dupatta — warm, regal and perfect for evening celebrations.' },
  { id: 15, name: 'Dusty Rose Stripe Dupatta Set', cat: 'Festive', price: 2499, mrp: 3999, img: 'p17', fabric: 'Chanderi blend', colour: 'Dusty rose', occasion: 'Festive & pooja', stock: 13, tag: 'New', desc: 'Dusty rose stripes with a soft dupatta drape — gentle festive dressing that photographs beautifully.' },
  { id: 16, name: 'Grey-Blue Flared Anarkali Gown', cat: 'Anarkali', price: 3399, mrp: 5299, img: 'p18', fabric: 'Georgette', colour: 'Grey blue', occasion: 'Reception & festive', stock: 7, tag: 'Limited', desc: 'A full-flared grey-blue Anarkali gown with fine all-over print — maximum twirl, minimum effort.' },
]
const CATS = ['All', 'Kurtis', 'Kurta Sets', 'Anarkali', 'Festive']

const SEED_ORDERS = [
  { id: 'LA-1042', name: 'Priya Shah', phone: '98XXXXXX21', city: 'Ahmedabad', date: 'Today', items: [{ name: 'Pink-Yellow Festive Anarkali Set', size: 'M', qty: 1, price: 3199 }], total: 3199, pay: 'UPI', status: 'New' },
  { id: 'LA-1041', name: 'Kavya Patel', phone: '97XXXXXX08', city: 'Surat', date: 'Today', items: [{ name: 'Sage Block-Print Straight Kurta Set', size: 'L', qty: 1, price: 1899 }, { name: 'Coral Red Border-Print Kurti', size: 'L', qty: 1, price: 1099 }], total: 2998, pay: 'COD', status: 'Packed' },
  { id: 'LA-1040', name: 'Meera Desai', phone: '99XXXXXX54', city: 'Vadodara', date: 'Yesterday', items: [{ name: 'Ivory Chikankari-Style Kurta Set', size: 'S', qty: 1, price: 2299 }], total: 2299, pay: 'UPI', status: 'Shipped' },
  { id: 'LA-1039', name: 'Anjali Verma', phone: '96XXXXXX77', city: 'Rajkot', date: 'Yesterday', items: [{ name: 'Indigo Blue Printed Dupatta Set', size: 'XL', qty: 1, price: 2099 }], total: 2099, pay: 'COD', status: 'Delivered' },
  { id: 'LA-1038', name: 'Ritu Jain', phone: '98XXXXXX33', city: 'Ahmedabad', date: '2 days ago', items: [{ name: 'Sky Blue Embroidered Festive Kurta', size: 'M', qty: 2, price: 2199 }], total: 4398, pay: 'UPI', status: 'Delivered' },
]
const SEED_CUSTOMERS = [
  { name: 'Priya Shah', city: 'Ahmedabad', orders: 4, spent: 9846, last: 'Today' },
  { name: 'Kavya Patel', city: 'Surat', orders: 3, spent: 7245, last: 'Today' },
  { name: 'Meera Desai', city: 'Vadodara', orders: 2, spent: 4598, last: 'Yesterday' },
  { name: 'Anjali Verma', city: 'Rajkot', orders: 2, spent: 3898, last: 'Yesterday' },
  { name: 'Ritu Jain', city: 'Ahmedabad', orders: 5, spent: 12495, last: '2 days ago' },
  { name: 'Sana Khan', city: 'Gandhinagar', orders: 1, spent: 1699, last: '3 days ago' },
]

const ICONS = {
  menu: 'M4 7h16M4 12h16M4 17h16', x: 'M6 6l12 12M18 6L6 18',
  search: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm4.5 10.5L20 20',
  heart: 'M12 20s-7-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4 5.2 5.2 0 0 1 21.3 11C19 15.4 12 20 12 20z',
  bag: 'M6 8h12l-1 12H7L6 8zm3 0a3 3 0 0 1 6 0',
  home: 'M4 11l8-7 8 7v9h-6v-6h-4v6H4z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  chat: 'M21 12a9 9 0 1 1-4-7.5L21 4l-1 4A8.96 8.96 0 0 1 21 12zM8.5 10.5c.5 2.5 2.5 4.5 5 5l1.5-1.5 3 1c-.5 2-2 3-4 2.5C9.5 16.5 7.5 14.5 7 10c-.5-2 1-3.5 3-4l1 3z',
  phone: 'M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z',
  arrow: 'M5 12h14m-6-6 6 6-6 6', back: 'M19 12H5m6-6-6 6 6 6',
  check: 'M5 13l4 4L19 7', truck: 'M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4',
  ruler: 'M3 17L17 3l4 4L7 21zM8 16l1.5 1.5M11 13l1.5 1.5M14 10l1.5 1.5',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
  chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c0-3.5 3-5.5 7-5.5s7 2 7 5.5M17 4a4 4 0 0 1 0 7.5M21 20c0-3-1.8-4.8-4.5-5.3',
  dash: 'M4 5h16v6H4zM4 15h7v5H4zM15 15h5v5h-5z',
  edit: 'M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17zM13.5 6.5l3 3',
  trash: 'M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
  pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  cash: 'M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10h.01M18 14h.01',
  up: 'M4 16l6-6 4 4 6-7M15 7h5v5',
}
const I = ({ n, s = 20 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[n]} /></svg>
)

function useHashRoute() {
  const [hash, setHash] = useState(location.hash || '#/')
  useEffect(() => {
    const f = () => { setHash(location.hash || '#/'); window.scrollTo(0, 0) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  return hash.replace(/^#/, '') || '/'
}
const go = p => { location.hash = '#' + p }
function load(key, fallback) { try { const v = JSON.parse(localStorage.getItem('la-' + key)); return v ?? fallback } catch { return fallback } }
function save(key, v) { try { localStorage.setItem('la-' + key, JSON.stringify(v)) } catch {} }

function ProductCard({ p, wished, onWish, onQuick }) {
  const off = Math.round((1 - p.price / p.mrp) * 100)
  return (
    <article className="card">
      <div className="card-img" onClick={() => go('/product/' + p.id)}>
        <img src={img(p.img)} alt={p.name} loading="lazy" />
        {p.tag && <span className="tag">{p.tag}</span>}
        <span className="off">{off}% off</span>
        <button className={'wish-btn' + (wished ? ' on' : '')} aria-label="Add to wishlist" onClick={e => { e.stopPropagation(); onWish(p.id) }}><I n="heart" s={18} /></button>
      </div>
      <div className="card-body">
        <p className="card-cat">{p.cat} · {p.colour}</p>
        <h3 onClick={() => go('/product/' + p.id)}>{p.name}</h3>
        <p className="price">{inr(p.price)} <s>{inr(p.mrp)}</s></p>
        <p className="sizes-line">Sizes {SIZES.join(' · ')}</p>
        <button className="btn small full" onClick={() => onQuick(p)}>Select size &amp; add</button>
      </div>
    </article>
  )
}

function Sheet({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close"><I n="x" /></button></div>
        {children}
      </div>
    </div>
  )
}
const LV = ({ k, v }) => <div className="lv"><span>{k}</span><b>{v}</b></div>

function App() {
  const route = useHashRoute()
  const [products, setProducts] = useState(() => load('products', SEED_PRODUCTS))
  const [cart, setCart] = useState(() => load('cart', []))
  const [wish, setWish] = useState(() => load('wish', []))
  const [orders, setOrders] = useState(() => load('orders', SEED_ORDERS))
  const [menu, setMenu] = useState(false)
  const [toast, setToast] = useState('')
  const [quick, setQuick] = useState(null)
  const [lastOrder, setLastOrder] = useState(null)
  useEffect(() => save('products', products), [products])
  useEffect(() => save('cart', cart), [cart])
  useEffect(() => save('wish', wish), [wish])
  useEffect(() => save('orders', orders), [orders])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) }, [toast])

  const cartCount = cart.reduce((a, c) => a + c.qty, 0)
  const byId = id => products.find(p => p.id === id)
  const addToCart = (p, size, qty = 1) => {
    setCart(c => {
      const i = c.findIndex(x => x.id === p.id && x.size === size)
      if (i >= 0) { const n = [...c]; n[i] = { ...n[i], qty: n[i].qty + qty }; return n }
      return [...c, { id: p.id, size, qty }]
    })
    setToast(`Added to bag · Size ${size}`)
  }
  const toggleWish = id => { setWish(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]); setToast(wish.includes(id) ? 'Removed from wishlist' : 'Saved to wishlist') }
  const ctx = { products, setProducts, cart, setCart, wish, toggleWish, addToCart, orders, setOrders, setToast, setQuick, byId, lastOrder, setLastOrder }

  if (route.startsWith('/admin')) return <><Admin {...ctx} />{toast && <div className="toast">{toast}</div>}</>

  const prodMatch = route.match(/^\/product\/(\d+)/)
  return (
    <div className="app">
      <div className="topbar">Festive edit is live · COD &amp; UPI available · Order help on WhatsApp {PHONE}</div>
      <header className="header">
        <button className="icon-btn only-mobile" onClick={() => setMenu(true)} aria-label="Menu"><I n="menu" /></button>
        <a className="logo" href="#/"><span className="logo-mark">A</span><span>Label <em>Ayura</em><small>Ahmedabad · Ethnic Wear</small></span></a>
        <nav className="main-nav">
          <a href="#/">Home</a><a href="#/shop">Shop all</a>
          <a href="#/shop?cat=Kurtis">Kurtis</a><a href="#/shop?cat=Kurta Sets">Kurta sets</a>
          <a href="#/shop?cat=Anarkali">Anarkali</a><a href="#/shop?cat=Festive">Festive</a>
        </nav>
        <div className="head-actions">
          <a className="icon-btn" href="#/shop" aria-label="Search"><I n="search" /></a>
          <a className="icon-btn badge-wrap" href="#/wishlist" aria-label="Wishlist"><I n="heart" />{wish.length > 0 && <b className="badge">{wish.length}</b>}</a>
          <a className="icon-btn badge-wrap" href="#/cart" aria-label="Bag"><I n="bag" />{cartCount > 0 && <b className="badge">{cartCount}</b>}</a>
        </div>
      </header>

      {menu && (
        <div className="overlay" onClick={() => setMenu(false)}>
          <aside className="drawer" onClick={e => e.stopPropagation()}>
            <div className="sheet-head"><span className="logo"><span className="logo-mark">A</span><span>Label <em>Ayura</em></span></span>
              <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><I n="x" /></button></div>
            {[['Home', '#/'], ['Shop all', '#/shop'], ['Kurtis', '#/shop?cat=Kurtis'], ['Kurta sets', '#/shop?cat=Kurta Sets'], ['Anarkali', '#/shop?cat=Anarkali'], ['Festive edit', '#/shop?cat=Festive'], ['Wishlist', '#/wishlist'], ['My bag', '#/cart']].map(([t, h]) => (
              <a key={t} className="drawer-link" href={h} onClick={() => setMenu(false)}>{t}<I n="arrow" s={16} /></a>
            ))}
            <a className="btn wa full" href={WA} target="_blank" rel="noreferrer"><I n="chat" s={18} /> Chat on WhatsApp</a>
            <a className="drawer-call" href={'tel:+91' + PHONE}><I n="phone" s={17} /> Call {PHONE}</a>
            <p className="drawer-note">Women's ethnic wear label · Ahmedabad</p>
          </aside>
        </div>
      )}

      <main>
        {route === '/' && <Home {...ctx} />}
        {route.startsWith('/shop') && <Shop key={route} {...ctx} route={route} />}
        {prodMatch && <ProductPage {...ctx} id={+prodMatch[1]} />}
        {route === '/cart' && <CartPage {...ctx} />}
        {route === '/checkout' && <Checkout {...ctx} />}
        {route === '/wishlist' && <WishlistPage {...ctx} />}
        {route === '/confirmed' && <Confirmed {...ctx} />}
      </main>

      <footer className="footer">
        <div className="foot-grid">
          <div><span className="logo light"><span className="logo-mark">A</span><span>Label <em>Ayura</em></span></span>
            <p>Women's ethnic wear from Ahmedabad — kurtis, kurta sets, Anarkalis and festive sets made for everyday grace and celebration.</p></div>
          <div><h4>Shop</h4><a href="#/shop?cat=Kurtis">Kurtis</a><a href="#/shop?cat=Kurta Sets">Kurta sets</a><a href="#/shop?cat=Anarkali">Anarkali</a><a href="#/shop?cat=Festive">Festive edit</a></div>
          <div><h4>Help</h4><a href="#/cart">My bag</a><a href="#/wishlist">Wishlist</a><a href={WA} target="_blank" rel="noreferrer">Size help on WhatsApp</a><a href="#/admin">Store admin (demo)</a></div>
          <div><h4>Contact</h4><p className="foot-line"><I n="pin" s={16} /> Ahmedabad, Gujarat</p>
            <a className="foot-line" href={'tel:+91' + PHONE}><I n="phone" s={16} /> {PHONE}</a>
            <a className="foot-line" href={WA} target="_blank" rel="noreferrer"><I n="chat" s={16} /> WhatsApp us</a></div>
        </div>
        <p className="foot-base">© Label Ayura · Demo store — prices shown are illustrative. COD &amp; UPI checkout shown for demonstration.</p>
      </footer>

      <nav className="bottom-nav">
        <a href="#/" className={route === '/' ? 'on' : ''}><I n="home" /><span>Home</span></a>
        <a href="#/shop" className={route.startsWith('/shop') ? 'on' : ''}><I n="grid" /><span>Shop</span></a>
        <a href="#/wishlist" className={route === '/wishlist' ? 'on' : ''}><I n="heart" /><span>Wishlist</span></a>
        <a href="#/cart" className={'badge-wrap' + (route === '/cart' ? ' on' : '')}><I n="bag" /><span>Bag</span>{cartCount > 0 && <b className="badge nav-badge">{cartCount}</b>}</a>
        <a href={WA} target="_blank" rel="noreferrer"><I n="chat" /><span>WhatsApp</span></a>
      </nav>
      <a className="wa-float" href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><I n="chat" s={24} /></a>
      {quick && <QuickAdd p={quick} onClose={() => setQuick(null)} addToCart={addToCart} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function QuickAdd({ p, onClose, addToCart }) {
  const [size, setSize] = useState('')
  return (
    <Sheet title="Select size" onClose={onClose}>
      <div className="quick-row"><img src={img(p.img)} alt={p.name} /><div><h4>{p.name}</h4><p className="price">{inr(p.price)} <s>{inr(p.mrp)}</s></p></div></div>
      <div className="size-row">{SIZES.map(s => <button key={s} className={'size' + (size === s ? ' on' : '')} onClick={() => setSize(s)}>{s}</button>)}</div>
      {!size && <p className="hint">Please choose a size to continue.</p>}
      <button className="btn full" disabled={!size} onClick={() => { addToCart(p, size); onClose(); go('/cart') }}>Add to bag</button>
    </Sheet>
  )
}

function Home({ products, wish, toggleWish, setQuick }) {
  const best = products.filter(p => p.tag === 'Bestseller' || p.tag === 'Festive edit').slice(0, 4)
  const fresh = products.slice(0, 8)
  const cats = [
    ['Kurtis', 'p6', 'Everyday & office'], ['Kurta Sets', 'p12', 'Complete looks'],
    ['Anarkali', 'p13', 'Flared & festive'], ['Festive', 'p16', 'Celebration edit'],
  ]
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><I n="spark" s={15} /> New festive edit · Ahmedabad</p>
          <h1>Ethnic wear that feels <em>made for you.</em></h1>
          <p className="hero-sub">Kurtis, kurta sets and Anarkalis from Label Ayura — soft fabrics, honest prices and sizes XS to XXL, delivered to your door with COD &amp; UPI.</p>
          <div className="hero-cta">
            <a className="btn" href="#/shop">Shop the collection <I n="arrow" s={17} /></a>
            <a className="btn ghost" href={WA} target="_blank" rel="noreferrer"><I n="chat" s={17} /> Order on WhatsApp</a>
          </div>
          <div className="hero-points">
            <span><I n="cash" s={17} /> COD &amp; UPI</span>
            <span><I n="ruler" s={17} /> Sizes XS–XXL</span>
            <span><I n="truck" s={17} /> Doorstep delivery</span>
          </div>
        </div>
        <div className="hero-img"><img src={img('p14')} alt="Label Ayura festive Anarkali" />
          <div className="hero-card"><span>Festive Anarkali edit</span><b>From {inr(2499)}</b><a href="#/shop?cat=Anarkali">Explore <I n="arrow" s={14} /></a></div>
        </div>
      </section>

      <section className="section">
        <div className="sec-head"><div><p className="eyebrow">Shop by style</p><h2>Find your look</h2></div><a className="see-all" href="#/shop">View all <I n="arrow" s={15} /></a></div>
        <div className="cat-grid">
          {cats.map(([c, im, sub]) => (
            <a key={c} className="cat-card" href={'#/shop?cat=' + encodeURIComponent(c)}>
              <img src={img(im)} alt={c} loading="lazy" /><div><h3>{c}</h3><p>{sub}</p></div>
            </a>
          ))}
        </div>
      </section>

      <section className="section tint">
        <div className="sec-head"><div><p className="eyebrow">Most loved</p><h2>Bestsellers &amp; festive picks</h2></div><a className="see-all" href="#/shop">View all <I n="arrow" s={15} /></a></div>
        <div className="grid">{best.map(p => <ProductCard key={p.id} p={p} wished={wish.includes(p.id)} onWish={toggleWish} onQuick={setQuick} />)}</div>
      </section>

      <section className="banner">
        <img src={img('p13')} alt="Festive Anarkali set" loading="lazy" />
        <div className="banner-copy">
          <p className="eyebrow light">The celebration edit</p>
          <h2>Anarkalis for weddings, sangeet &amp; festive evenings</h2>
          <p>Flared silhouettes, rich colours and dupatta sets — pick your size and check out in under a minute.</p>
          <a className="btn light-btn" href="#/shop?cat=Anarkali">Shop Anarkalis <I n="arrow" s={16} /></a>
        </div>
      </section>

      <section className="section">
        <div className="sec-head"><div><p className="eyebrow">Just in</p><h2>New arrivals</h2></div><a className="see-all" href="#/shop">View all <I n="arrow" s={15} /></a></div>
        <div className="grid">{fresh.map(p => <ProductCard key={p.id} p={p} wished={wish.includes(p.id)} onWish={toggleWish} onQuick={setQuick} />)}</div>
      </section>

      <section className="section why">
        <div className="sec-head"><div><p className="eyebrow">Why Label Ayura</p><h2>Shopping, made simple</h2></div></div>
        <div className="why-grid">
          <div className="why-card"><I n="cash" s={26} /><h3>COD &amp; UPI</h3><p>Pay on delivery or by UPI — whichever is easier for you. No card needed.</p></div>
          <div className="why-card"><I n="ruler" s={26} /><h3>Size help on WhatsApp</h3><p>Not sure between sizes? Message us on {PHONE} and we will help you pick the right fit.</p></div>
          <div className="why-card"><I n="shield" s={26} /><h3>Checked before dispatch</h3><p>Every piece is quality-checked and packed with care before it leaves Ahmedabad.</p></div>
          <div className="why-card"><I n="spark" s={26} /><h3>Fresh edits, often</h3><p>New kurtis and festive sets are added regularly — save favourites to your wishlist.</p></div>
        </div>
        <div className="cta-strip">
          <div><h3>Prefer ordering on chat?</h3><p>Send us a screenshot or product name on WhatsApp and we will take it from there.</p></div>
          <a className="btn wa" href={WA} target="_blank" rel="noreferrer"><I n="chat" s={18} /> {PHONE}</a>
        </div>
      </section>
    </>
  )
}

function Shop({ products, wish, toggleWish, setQuick, route }) {
  const initCat = decodeURIComponent((route.split('cat=')[1] || 'All').split('&')[0])
  const [cat, setCat] = useState(CATS.includes(initCat) ? initCat : 'All')
  const [q, setQ] = useState('')
  const [size, setSize] = useState('All')
  const [sort, setSort] = useState('featured')
  const list = useMemo(() => {
    let l = products.filter(p => (cat === 'All' || p.cat === cat) &&
      (p.name + p.cat + p.colour + p.fabric).toLowerCase().includes(q.toLowerCase()))
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price)
    if (sort === 'discount') l = [...l].sort((a, b) => (1 - b.price / b.mrp) - (1 - a.price / a.mrp))
    return l
  }, [products, cat, q, sort])
  return (
    <section className="section page">
      <p className="eyebrow">Label Ayura · Ahmedabad</p>
      <h1 className="page-title">{cat === 'All' ? 'Shop all ethnic wear' : cat}</h1>
      <p className="page-sub">{list.length} styles · Sizes XS–XXL · COD &amp; UPI available</p>
      <div className="shop-tools">
        <label className="search-box"><I n="search" s={18} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search kurtis, colours, fabric…" /></label>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
          <option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option><option value="discount">Discount</option>
        </select>
      </div>
      <div className="chips">
        {CATS.map(c => <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="chips small-chips">
        <span className="chips-label">Size</span>
        {['All', ...SIZES].map(s => <button key={s} className={'chip' + (size === s ? ' on' : '')} onClick={() => setSize(s)}>{s}</button>)}
        {size !== 'All' && <span className="hint inline">Showing styles available in size {size}</span>}
      </div>
      {list.length === 0
        ? <div className="empty"><I n="search" s={34} /><h3>No styles match</h3><p>Try a different search or category.</p><button className="btn" onClick={() => { setQ(''); setCat('All') }}>Clear filters</button></div>
        : <div className="grid">{list.map(p => <ProductCard key={p.id} p={p} wished={wish.includes(p.id)} onWish={toggleWish} onQuick={setQuick} />)}</div>}
    </section>
  )
}

function ProductPage({ products, id, wish, toggleWish, addToCart, setQuick, setToast }) {
  const p = products.find(x => x.id === id)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  if (!p) return <section className="section page"><div className="empty"><h3>Product not found</h3><a className="btn" href="#/shop">Back to shop</a></div></section>
  const off = Math.round((1 - p.price / p.mrp) * 100)
  const related = products.filter(x => x.cat === p.cat && x.id !== p.id).concat(products.filter(x => x.cat !== p.cat)).slice(0, 4)
  const needSize = () => { if (!size) { setToast('Please select a size first'); return true } return false }
  return (
    <section className="section page">
      <button className="back-link" onClick={() => go('/shop')}><I n="back" s={16} /> Back to shop</button>
      <div className="pdp">
        <div className="pdp-img"><img src={img(p.img)} alt={p.name} />{p.tag && <span className="tag">{p.tag}</span>}<span className="off">{off}% off</span></div>
        <div className="pdp-info">
          <p className="card-cat">{p.cat} · {p.colour}</p>
          <h1>{p.name}</h1>
          <p className="price big">{inr(p.price)} <s>{inr(p.mrp)}</s> <span className="save">Save {inr(p.mrp - p.price)}</span></p>
          <p className="pdp-desc">{p.desc}</p>
          <div className="lv-grid">
            <LV k="Fabric" v={p.fabric} /><LV k="Colour" v={p.colour} />
            <LV k="Occasion" v={p.occasion} /><LV k="Availability" v={p.stock > 0 ? `In stock (${p.stock})` : 'Out of stock'} />
          </div>
          <div className="size-head"><h4>Select size</h4><a href={WA} target="_blank" rel="noreferrer">Size help on WhatsApp</a></div>
          <div className="size-row">{SIZES.map(s => <button key={s} className={'size' + (size === s ? ' on' : '')} onClick={() => setSize(s)}>{s}</button>)}</div>
          <div className="qty-row">
            <span>Quantity</span>
            <div className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease"><I n="minus" s={15} /></button><b>{qty}</b><button onClick={() => setQty(Math.min(5, qty + 1))} aria-label="Increase"><I n="plus" s={15} /></button></div>
          </div>
          <div className="pdp-cta">
            <button className="btn ghost" onClick={() => { if (!needSize()) addToCart(p, size, qty) }}><I n="bag" s={17} /> Add to bag</button>
            <button className="btn" onClick={() => { if (!needSize()) { addToCart(p, size, qty); go('/checkout') } }}>Buy now</button>
            <button className={'icon-btn bordered' + (wish.includes(p.id) ? ' wished' : '')} aria-label="Wishlist" onClick={() => toggleWish(p.id)}><I n="heart" /></button>
          </div>
          <a className="btn wa full" href={`${WA}?text=${encodeURIComponent('Hi Label Ayura, I am interested in: ' + p.name + ' (' + inr(p.price) + ')' + (size ? ', size ' + size : ''))}`} target="_blank" rel="noreferrer"><I n="chat" s={18} /> Ask / order on WhatsApp</a>
          <div className="pdp-points">
            <span><I n="cash" s={17} /> COD &amp; UPI accepted</span>
            <span><I n="truck" s={17} /> Dispatched from Ahmedabad</span>
            <span><I n="shield" s={17} /> Quality-checked piece</span>
          </div>
        </div>
      </div>
      <div className="sec-head rel-head"><div><p className="eyebrow">You may also like</p><h2>More from Label Ayura</h2></div></div>
      <div className="grid">{related.map(r => <ProductCard key={r.id} p={r} wished={wish.includes(r.id)} onWish={toggleWish} onQuick={setQuick} />)}</div>
    </section>
  )
}

function cartTotals(cart, byId) {
  const sub = cart.reduce((a, c) => a + (byId(c.id)?.price || 0) * c.qty, 0)
  const mrp = cart.reduce((a, c) => a + (byId(c.id)?.mrp || 0) * c.qty, 0)
  const ship = sub === 0 || sub >= 1499 ? 0 : 79
  return { sub, mrp, ship, total: sub + ship, save: mrp - sub }
}
function Summary({ cart, byId }) {
  const t = cartTotals(cart, byId)
  return (
    <div className="summary">
      <h3>Order summary</h3>
      <LV k="Subtotal" v={inr(t.sub)} />
      <LV k="You save" v={'− ' + inr(t.save)} />
      <LV k="Delivery" v={t.ship === 0 ? 'FREE' : inr(t.ship)} />
      {t.ship > 0 && <p className="hint">Add {inr(1499 - t.sub)} more for free delivery.</p>}
      <div className="lv total"><span>Total to pay</span><b>{inr(t.total)}</b></div>
    </div>
  )
}

function CartPage({ cart, setCart, byId }) {
  const setQty = (i, q) => setCart(c => q <= 0 ? c.filter((_, j) => j !== i) : c.map((x, j) => j === i ? { ...x, qty: q } : x))
  if (!cart.length) return (
    <section className="section page"><div className="empty"><I n="bag" s={38} /><h3>Your bag is empty</h3>
      <p>Add a kurti or festive set you love and it will show up here.</p><a className="btn" href="#/shop">Start shopping</a></div></section>
  )
  return (
    <section className="section page">
      <h1 className="page-title">Your bag</h1><p className="page-sub">{cart.reduce((a, c) => a + c.qty, 0)} item(s) · Free delivery above {inr(1499)}</p>
      <div className="two-col">
        <div className="cart-list">
          {cart.map((c, i) => { const p = byId(c.id); if (!p) return null; return (
            <div className="cart-item" key={c.id + c.size}>
              <img src={img(p.img)} alt={p.name} onClick={() => go('/product/' + p.id)} />
              <div className="cart-info">
                <h4 onClick={() => go('/product/' + p.id)}>{p.name}</h4>
                <p>Size {c.size} · {p.colour}</p>
                <p className="price">{inr(p.price * c.qty)} <s>{inr(p.mrp * c.qty)}</s></p>
                <div className="cart-actions">
                  <div className="qty"><button onClick={() => setQty(i, c.qty - 1)} aria-label="Decrease"><I n="minus" s={14} /></button><b>{c.qty}</b><button onClick={() => setQty(i, Math.min(5, c.qty + 1))} aria-label="Increase"><I n="plus" s={14} /></button></div>
                  <button className="remove" onClick={() => setQty(i, 0)}><I n="trash" s={15} /> Remove</button>
                </div>
              </div>
            </div>) })}
          <a className="see-all" href="#/shop"><I n="back" s={15} /> Continue shopping</a>
        </div>
        <div>
          <Summary cart={cart} byId={byId} />
          <button className="btn full big-btn" onClick={() => go('/checkout')}>Proceed to checkout <I n="arrow" s={17} /></button>
          <p className="hint center">COD &amp; UPI available at checkout.</p>
        </div>
      </div>
    </section>
  )
}

function Checkout({ cart, setCart, byId, orders, setOrders, setLastOrder, setToast }) {
  const [f, setF] = useState({ name: '', phone: '', address: '', city: '', pin: '', pay: 'COD', upi: '' })
  const [err, setErr] = useState('')
  const set = (k, v) => setF({ ...f, [k]: v })
  if (!cart.length) return (
    <section className="section page"><div className="empty"><I n="bag" s={38} /><h3>Nothing to check out</h3>
      <p>Your bag is empty. Add something you love first.</p><a className="btn" href="#/shop">Shop now</a></div></section>
  )
  const t = cartTotals(cart, byId)
  const place = () => {
    if (f.name.trim().length < 3) return setErr('Please enter your full name.')
    if (!/^[6-9]\d{9}$/.test(f.phone.trim())) return setErr('Please enter a valid 10-digit mobile number.')
    if (f.address.trim().length < 10) return setErr('Please enter your full delivery address.')
    if (!f.city.trim()) return setErr('Please enter your city.')
    if (!/^\d{6}$/.test(f.pin.trim())) return setErr('Please enter a valid 6-digit PIN code.')
    if (f.pay === 'UPI' && !/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(f.upi.trim())) return setErr('Please enter a valid UPI ID (for example name@okhdfc).')
    const order = {
      id: 'LA-' + (1043 + orders.filter(o => o.mine).length), name: f.name.trim(), phone: f.phone.trim(),
      city: f.city.trim(), address: f.address.trim(), pin: f.pin.trim(), date: 'Just now', mine: true,
      items: cart.map(c => { const p = byId(c.id); return { name: p.name, size: c.size, qty: c.qty, price: p.price } }),
      total: t.total, pay: f.pay, status: 'New',
    }
    setOrders([order, ...orders]); setLastOrder(order); setCart([]); setToast('Order placed successfully'); go('/confirmed')
  }
  return (
    <section className="section page">
      <h1 className="page-title">Checkout</h1><p className="page-sub">Demo checkout — no real payment is taken.</p>
      <div className="two-col">
        <div className="form-card">
          <h3>Delivery details</h3>
          <label>Full name<input value={f.name} onChange={e => set('name', e.target.value)} placeholder="Your name" /></label>
          <label>Mobile number<input value={f.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile" inputMode="numeric" /></label>
          <label>Delivery address<textarea value={f.address} onChange={e => set('address', e.target.value)} placeholder="House no., street, area, landmark" rows="3" /></label>
          <div className="form-row">
            <label>City<input value={f.city} onChange={e => set('city', e.target.value)} placeholder="City" /></label>
            <label>PIN code<input value={f.pin} onChange={e => set('pin', e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="380001" inputMode="numeric" /></label>
          </div>
          <h3 className="pay-head">Payment method</h3>
          <div className="pay-opts">
            <button className={'pay-opt' + (f.pay === 'COD' ? ' on' : '')} onClick={() => set('pay', 'COD')}><I n="cash" s={22} /><span><b>Cash on Delivery</b><small>Pay {inr(t.total)} when your order arrives</small></span>{f.pay === 'COD' && <I n="check" s={18} />}</button>
            <button className={'pay-opt' + (f.pay === 'UPI' ? ' on' : '')} onClick={() => set('pay', 'UPI')}><I n="shield" s={22} /><span><b>UPI</b><small>GPay, PhonePe, Paytm &amp; more (demo)</small></span>{f.pay === 'UPI' && <I n="check" s={18} />}</button>
          </div>
          {f.pay === 'UPI' && <label>Your UPI ID<input value={f.upi} onChange={e => set('upi', e.target.value)} placeholder="name@okhdfc" /></label>}
          {err && <p className="error">{err}</p>}
        </div>
        <div>
          <div className="summary items-summary"><h3>Items ({cart.reduce((a, c) => a + c.qty, 0)})</h3>
            {cart.map(c => { const p = byId(c.id); return p && (
              <div className="mini-item" key={c.id + c.size}><img src={img(p.img)} alt="" /><div><b>{p.name}</b><small>Size {c.size} · Qty {c.qty}</small></div><span>{inr(p.price * c.qty)}</span></div>) })}
          </div>
          <Summary cart={cart} byId={byId} />
          <button className="btn full big-btn" onClick={place}>{f.pay === 'COD' ? `Place order · Pay ${inr(t.total)} on delivery` : `Pay ${inr(t.total)} via UPI (demo)`}</button>
          <p className="hint center">Questions? WhatsApp us on {PHONE}.</p>
        </div>
      </div>
    </section>
  )
}

function Confirmed({ lastOrder }) {
  const o = lastOrder
  return (
    <section className="section page">
      <div className="confirm">
        <span className="confirm-icon"><I n="check" s={34} /></span>
        <h1>Order placed successfully</h1>
        {o ? <>
          <p>Thank you, {o.name.split(' ')[0]}. Your Label Ayura order is confirmed{o.pay === 'COD' ? ` — please keep ${inr(o.total)} ready on delivery` : ' and paid via UPI (demo)'}.</p>
          <div className="summary confirm-sum">
            <LV k="Order ID" v={o.id} /><LV k="Payment" v={o.pay} /><LV k="Total" v={inr(o.total)} />
            <LV k="Deliver to" v={`${o.city} — ${o.pin}`} /><LV k="Status" v="New · Being prepared" />
          </div>
          <div className="confirm-items">{o.items.map((it, i) => <p key={i}>{it.name} · Size {it.size} · Qty {it.qty} — <b>{inr(it.price * it.qty)}</b></p>)}</div>
        </> : <p>Your order has been placed. We will confirm on WhatsApp shortly.</p>}
        <div className="hero-cta center-cta">
          <a className="btn" href="#/shop">Continue shopping</a>
          <a className="btn wa" href={WA} target="_blank" rel="noreferrer"><I n="chat" s={17} /> Track on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

function WishlistPage({ products, wish, toggleWish, setQuick }) {
  const list = products.filter(p => wish.includes(p.id))
  return (
    <section className="section page">
      <h1 className="page-title">Your wishlist</h1><p className="page-sub">{list.length} saved style(s)</p>
      {list.length === 0
        ? <div className="empty"><I n="heart" s={38} /><h3>Nothing saved yet</h3><p>Tap the heart on any style to save it here for later.</p><a className="btn" href="#/shop">Explore styles</a></div>
        : <div className="grid">{list.map(p => <ProductCard key={p.id} p={p} wished onWish={toggleWish} onQuick={setQuick} />)}</div>}
    </section>
  )
}

const STATUSES = ['New', 'Packed', 'Shipped', 'Delivered', 'Cancelled']
function Admin({ products, setProducts, orders, setOrders, setToast }) {
  const [tab, setTab] = useState('dashboard')
  const [selOrder, setSelOrder] = useState(null)
  const [editP, setEditP] = useState(null)
  const [oFilter, setOFilter] = useState('All')
  const revenue = orders.filter(o => o.status !== 'Cancelled').reduce((a, o) => a + o.total, 0) + 48650
  const week = [['Mon', 42], ['Tue', 55], ['Wed', 48], ['Thu', 71], ['Fri', 88], ['Sat', 104], ['Sun', 92]]
  const max = Math.max(...week.map(w => w[1]))
  const lowStock = products.filter(p => p.stock <= 10)
  const setStatus = (id, status) => {
    setOrders(os => os.map(o => o.id === id ? { ...o, status } : o))
    setSelOrder(o => o && o.id === id ? { ...o, status } : o)
    setToast(`Order ${id} marked ${status}`)
  }
  const tabs = [['dashboard', 'Dashboard', 'dash'], ['orders', 'Orders', 'box'], ['products', 'Products', 'grid'], ['customers', 'Customers', 'users'], ['insights', 'Insights', 'chart']]
  return (
    <div className="admin">
      <div className="admin-top">
        <span className="logo"><span className="logo-mark">A</span><span>Label <em>Ayura</em><small>Store admin · Demo data</small></span></span>
        <a className="btn ghost small" href="#/">View store</a>
      </div>
      <nav className="admin-tabs">
        {tabs.map(([k, t, ic]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><I n={ic} s={17} />{t}{k === 'orders' && orders.some(o => o.status === 'New') && <b className="badge tab-badge">{orders.filter(o => o.status === 'New').length}</b>}</button>)}
      </nav>
      <main className="admin-main">
        {tab === 'dashboard' && <>
          <h1>Namaste, Label Ayura</h1><p className="page-sub">Here is how your store is doing. Demo figures for illustration.</p>
          <div className="stat-grid">
            <div className="stat"><span>Total revenue</span><b>{inr(revenue)}</b><small className="up"><I n="up" s={13} /> 18% vs last week</small></div>
            <div className="stat"><span>Orders</span><b>{orders.length + 37}</b><small className="up"><I n="up" s={13} /> {orders.filter(o => o.status === 'New').length} new to pack</small></div>
            <div className="stat"><span>Products live</span><b>{products.length}</b><small>{lowStock.length} low on stock</small></div>
            <div className="stat"><span>Avg. order value</span><b>{inr(2418)}</b><small className="up"><I n="up" s={13} /> 6% this month</small></div>
          </div>
          <div className="panel">
            <div className="panel-head"><h3>Sales this week</h3><span className="chip on">Orders per day</span></div>
            <div className="chart">
              {week.map(([d, v]) => <div className="bar-wrap" key={d}><span className="bar-val">{v}</span><div className="bar" style={{ height: (v / max * 100) + '%' }} /><span className="bar-day">{d}</span></div>)}
            </div>
          </div>
          <div className="admin-two">
            <div className="panel"><div className="panel-head"><h3>Latest orders</h3><button className="see-all" onClick={() => setTab('orders')}>All orders <I n="arrow" s={14} /></button></div>
              {orders.slice(0, 4).map(o => <button className="row-item" key={o.id} onClick={() => setSelOrder(o)}><span><b>{o.id}</b><small>{o.name} · {o.city}</small></span><span className="row-right"><b>{inr(o.total)}</b><em className={'status s-' + o.status}>{o.status}</em></span></button>)}
            </div>
            <div className="panel"><div className="panel-head"><h3>Low stock alert</h3><button className="see-all" onClick={() => setTab('products')}>Manage <I n="arrow" s={14} /></button></div>
              {lowStock.map(p => <div className="row-item static" key={p.id}><img src={img(p.img)} alt="" /><span><b>{p.name}</b><small>{p.cat}</small></span><em className="status s-New">{p.stock} left</em></div>)}
            </div>
          </div>
        </>}

        {tab === 'orders' && <>
          <h1>Orders</h1><p className="page-sub">Tap an order to see details and update its status.</p>
          <div className="chips">{['All', ...STATUSES].map(s => <button key={s} className={'chip' + (oFilter === s ? ' on' : '')} onClick={() => setOFilter(s)}>{s}</button>)}</div>
          <div className="panel">
            {orders.filter(o => oFilter === 'All' || o.status === oFilter).map(o => (
              <button className="row-item" key={o.id} onClick={() => setSelOrder(o)}>
                <span><b>{o.id}</b><small>{o.name} · {o.city} · {o.date}</small></span>
                <span className="row-right"><b>{inr(o.total)}</b><em className={'status s-' + o.status}>{o.status}</em><small>{o.pay}</small></span>
              </button>))}
            {orders.filter(o => oFilter === 'All' || o.status === oFilter).length === 0 && <p className="hint pad">No orders in this status yet.</p>}
          </div>
        </>}

        {tab === 'products' && <>
          <h1>Products</h1><p className="page-sub">{products.length} styles live · Tap edit to change price or stock.</p>
          <div className="panel">
            {products.map(p => (
              <div className="row-item static" key={p.id}>
                <img src={img(p.img)} alt="" />
                <span className="grow"><b>{p.name}</b><small>{p.cat} · {p.colour}</small></span>
                <span className="row-right"><b>{inr(p.price)}</b><small className={p.stock <= 10 ? 'warn' : ''}>Stock {p.stock}</small></span>
                <button className="icon-btn bordered" aria-label={'Edit ' + p.name} onClick={() => setEditP({ ...p })}><I n="edit" s={17} /></button>
              </div>))}
          </div>
        </>}

        {tab === 'customers' && <>
          <h1>Customers</h1><p className="page-sub">Your repeat buyers and recent shoppers (demo data).</p>
          <div className="stat-grid">
            <div className="stat"><span>Total customers</span><b>128</b><small className="up"><I n="up" s={13} /> 12 new this week</small></div>
            <div className="stat"><span>Repeat buyers</span><b>46</b><small>36% of customers</small></div>
            <div className="stat"><span>Top city</span><b>Ahmedabad</b><small>54% of orders</small></div>
          </div>
          <div className="panel">
            {SEED_CUSTOMERS.map(c => (
              <div className="row-item static" key={c.name}>
                <span className="avatar">{c.name.split(' ').map(w => w[0]).join('')}</span>
                <span className="grow"><b>{c.name}</b><small>{c.city} · Last order {c.last}</small></span>
                <span className="row-right"><b>{inr(c.spent)}</b><small>{c.orders} orders</small></span>
              </div>))}
          </div>
        </>}

        {tab === 'insights' && <>
          <h1>Insights</h1><p className="page-sub">What is growing, and where to focus next (demo data).</p>
          <div className="stat-grid">
            <div className="stat growth"><span>Revenue growth</span><b>+18%</b><small>vs last week</small></div>
            <div className="stat growth"><span>Order growth</span><b>+24%</b><small>vs last week</small></div>
            <div className="stat growth"><span>WhatsApp enquiries</span><b>+31%</b><small>Size help converts best</small></div>
            <div className="stat growth"><span>COD share</span><b>58%</b><small>UPI growing at 42%</small></div>
          </div>
          <div className="panel"><h3>Sales by category</h3>
            {[['Anarkali', 86], ['Kurta Sets', 74], ['Kurtis', 63], ['Festive', 58]].map(([c, v]) => (
              <div className="meter-row" key={c}><span>{c}</span><div className="meter"><i style={{ width: v + '%' }} /></div><b>{v}%</b></div>))}
          </div>
          <div className="panel"><h3>Growth ideas for Label Ayura</h3>
            <div className="idea"><I n="spark" s={19} /><p><b>Festive Anarkalis are your growth engine.</b> Add 4–5 new colours before the wedding season and feature them on the home page.</p></div>
            <div className="idea"><I n="chat" s={19} /><p><b>WhatsApp size help closes sales.</b> Most enquiries ask about size — a size chart image on WhatsApp can lift conversion further.</p></div>
            <div className="idea"><I n="up" s={19} /><p><b>Free delivery above {inr(1499)} works.</b> Average order value is up 6% — bundle kurti + dupatta sets to push it higher.</p></div>
          </div>
        </>}
      </main>

      {selOrder && (
        <Sheet title={'Order ' + selOrder.id} onClose={() => setSelOrder(null)}>
          <div className="lv-grid">
            <LV k="Customer" v={selOrder.name} /><LV k="Phone" v={selOrder.phone} />
            <LV k="City" v={selOrder.city} /><LV k="Placed" v={selOrder.date} />
            <LV k="Payment" v={selOrder.pay} /><LV k="Total" v={inr(selOrder.total)} />
          </div>
          {selOrder.address && <p className="hint">{selOrder.address}, {selOrder.city} — {selOrder.pin}</p>}
          <h4 className="sheet-sub">Items</h4>
          {selOrder.items.map((it, i) => <div className="lv" key={i}><span>{it.name} · Size {it.size} × {it.qty}</span><b>{inr(it.price * it.qty)}</b></div>)}
          <h4 className="sheet-sub">Update status</h4>
          <div className="chips">{STATUSES.map(s => <button key={s} className={'chip' + (selOrder.status === s ? ' on' : '')} onClick={() => setStatus(selOrder.id, s)}>{s}</button>)}</div>
          <a className="btn wa full" href={WA} target="_blank" rel="noreferrer"><I n="chat" s={17} /> Message customer on WhatsApp</a>
        </Sheet>
      )}
      {editP && (
        <Sheet title="Edit product" onClose={() => setEditP(null)}>
          <div className="quick-row"><img src={img(editP.img)} alt="" /><div><h4>{editP.name}</h4><p className="hint">{editP.cat} · {editP.colour}</p></div></div>
          <div className="form-card flat">
            <label>Product name<input value={editP.name} onChange={e => setEditP({ ...editP, name: e.target.value })} /></label>
            <div className="form-row">
              <label>Price (₹)<input type="number" value={editP.price} onChange={e => setEditP({ ...editP, price: +e.target.value })} /></label>
              <label>MRP (₹)<input type="number" value={editP.mrp} onChange={e => setEditP({ ...editP, mrp: +e.target.value })} /></label>
            </div>
            <div className="form-row">
              <label>Stock<input type="number" value={editP.stock} onChange={e => setEditP({ ...editP, stock: Math.max(0, +e.target.value) })} /></label>
              <label>Badge tag<input value={editP.tag} onChange={e => setEditP({ ...editP, tag: e.target.value })} placeholder="e.g. Bestseller" /></label>
            </div>
          </div>
          <button className="btn full" onClick={() => {
            setProducts(ps => ps.map(p => p.id === editP.id ? editP : p)); setEditP(null); setToast('Product updated on store')
          }}>Save changes</button>
        </Sheet>
      )}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
