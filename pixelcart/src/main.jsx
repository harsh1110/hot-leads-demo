import React, {useMemo, useState} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'

/* TODO (Boss): replace with the real client WhatsApp number, e.g. '919876543210'.
   Until then, enquiries go to Instagram DM @pixelcart.web so nothing is broken. */
const WHATSAPP_NUMBER = ''
/* Enquiries are stored in the PixelCart Enquiries Google Sheet through this
   deployed Google Apps Script web app endpoint (source:
   pixelcart/enquiry-apps-script.gs in this repo). */
const ENQUIRY_ENDPOINT = 'https://script.google.com/macros/s/AKfycby4f38cEyUnuEHtEw4RsDcu0JTws8AfiW_d1yK45INcGRxvNNif-6qUXiA5ezWCOL76dw/exec'
const INSTAGRAM = 'https://www.instagram.com/pixelcart.web/'

const Icon = ({d, size=22}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>
)
const icons = {
  store:'M4 7l1.5-3h13L20 7M4 7v13h16V7M4 7h16M9 20v-6h6v6',
  cart:'M3 4h2l2.4 12.2A2 2 0 0 0 9.4 18h8.9a2 2 0 0 0 2-1.6L22 8H6M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm11 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  calendar:'M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',
  app:'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  code:'M8 6l-6 6 6 6M16 6l6 6-6 6',
  panel:'M4 4h16v16H4zM4 9h16M9 9v11M13 14h4M13 17h4',
  spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z',
  phone:'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  chat:'M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5zM8.5 11h.01M12 11h.01M15.5 11h.01',
  check:'M4 12.5l5 5L20 6.5',
  arrow:'M4 12h15M13 6l6 6-6 6',
  shield:'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4',
  bolt:'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
  heart:'M12 20.5C6 16.5 3 13.3 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.7-3 6.9-9 10.9z',
}

const services = [
  {icon:'store', title:'Business Website', text:'A premium home for your business on Google, services, photos, prices, location and one-tap enquiry, designed to turn visitors into customers.', tags:['Showcase','Services','Google-ready']},
  {icon:'cart', title:'Online Store', text:'Your full catalogue with cart, checkout and orders in one place. Customers browse, add to cart and order without waiting for a reply.', tags:['Catalogue','Cart & checkout','Orders']},
  {icon:'calendar', title:'Booking Website', text:'Appointments, classes, tables or event enquiries, customers pick a slot and book in under a minute, day or night.', tags:['Appointments','Trials','Enquiries']},
  {icon:'app', title:'Custom App', text:'A mobile app built around your exact workflow, for customers, your team, or both. No template limits, no compromises.', tags:['Android & iOS','Custom flows','Notifications']},
  {icon:'code', title:'Custom Web App', text:'Portals, dashboards and internal tools that replace spreadsheets and manual follow-ups with one clean system.', tags:['Portals','Dashboards','Automation']},
  {icon:'panel', title:'Admin Panel & Care', text:'Every PixelCart site comes with a simple phone-friendly admin panel, so you update products, prices and bookings yourself, no developer needed.', tags:['Phone-first admin','Easy updates','Support']},
]

const work = [
  {img:'images/work-jalaram.jpg', name:'Jalaram Selection', type:'Online Store', text:'Premium saree store with full catalogue, cart, checkout and a detailed admin panel the owner runs from a phone.', url:'https://harsh1110.github.io/jalaram-selection/', cat:'Store'},
  {img:'images/work-luxe.jpg', name:'Luxe Nails Studio', type:'Booking Website', text:'Nail studio site with services, online booking flow and a phone-friendly admin panel for appointments.', url:'https://harsh1110.github.io/nail-art-demo/', cat:'Booking'},
]

const steps = [
  {n:'01', title:'See your demo first', text:'We design a free concept homepage for your actual business, your name, your services, your style. You see it before you commit to anything.'},
  {n:'02', title:'We shape it together', text:'A short call to finalise pages, features and content. You approve the design before we build the full site.'},
  {n:'03', title:'We build it properly', text:'Real development, not a template, fast, mobile-first, with your admin panel, payments or booking wired in as needed.'},
  {n:'04', title:'Launch & grow', text:'Your site goes live on your domain. We show you the admin panel on your phone and stay around for support as orders come in.'},
]

const plans = [
  {name:'Launch', for:'For businesses getting online for the first time', points:['Premium business website','Services, gallery & enquiry','WhatsApp chat button','Google Maps & Instagram linked','Phone-friendly admin panel'], cta:'Start with Launch'},
  {name:'Store', for:'For businesses ready to sell or take bookings online', points:['Everything in Launch','Full catalogue or booking system','Cart, checkout & payments','Orders & bookings dashboard','Offers, wishlist & customer accounts'], cta:'Start with Store', hot:true},
  {name:'Custom', for:'For bigger ideas, apps, portals & platforms', points:['Custom web or mobile app','Built around your exact workflow','Admin, roles & reports','Third-party integrations','Priority support'], cta:'Discuss Custom'},
]

const faqs = [
  {q:'What does the free demo include?', a:'A concept homepage designed for your business, your name, services and style, so you can see exactly how your website could look before deciding. It costs nothing and there is no obligation.'},
  {q:'How long does a website take?', a:'Most business websites and stores are ready in about 2–3 weeks once content is finalised. Custom apps depend on scope, we agree a clear timeline before starting.'},
  {q:'Can I update products and prices myself?', a:'Yes. Every site includes a simple admin panel designed for your phone. Add products, change prices, see orders and bookings, no technical knowledge needed, and we walk you through it.'},
  {q:'What do I need to provide?', a:'Your business details, services or product list, and photos if you have them. If you do not have photos or content ready, we help you plan what is needed.'},
  {q:'How is pricing decided?', a:'Pricing depends on scope, a showcase site, a store with payments, and a custom app are very different builds. Tell us what you need and we give one clear quotation before any work begins. No hidden charges.'},
  {q:'Do you work outside Ahmedabad?', a:'Yes. We are based in Ahmedabad and work with businesses anywhere, everything from demo to launch happens over calls and WhatsApp.'},
]

const niches = ['Salons & Studios','Boutiques','Cafés & Bakeries','Jewellers','Event Planners','Clinics','Photographers','Dance & Fitness','Home Decor','Gift Stores','Tattoo Studios','Restaurants']

function App(){
  const [menu,setMenu]=useState(false)
  const [filter,setFilter]=useState('All')
  const [openFaq,setOpenFaq]=useState(0)
  const [form,setForm]=useState({name:'',phone:'',business:'',type:'Salon / Studio',need:'Business Website'})
  const [sending,setSending]=useState(false)
  const [sent,setSent]=useState(false)
  const [sendError,setSendError]=useState('')
  const [copied,setCopied]=useState(false)

  const shown = filter==='All' ? work : work.filter(w=>w.cat===filter)
  const message = useMemo(()=>{
    const who = form.name ? `I am ${form.name}.` : 'Hello PixelCart,'
    const biz = form.business ? ` My business is ${form.business} (${form.type}).` : ` I run a ${form.type} business.`
    return `Hello PixelCart, ${who}${biz} I am interested in a ${form.need}. Please share details and a free demo concept for my business.`
  },[form])
  const enquiryHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : INSTAGRAM

  const copyMsg = async()=>{
    try{ await navigator.clipboard.writeText(message); setCopied(true); setTimeout(()=>setCopied(false),2200) }catch(e){}
  }
  const submitEnquiry = async(e)=>{
    e.preventDefault()
    if(sending) return
    setSendError('')
    if(!form.name.trim() || !form.phone.trim()){ setSendError('Please add your name and phone number so we can reach you.'); return }
    if(!ENQUIRY_ENDPOINT){ setSendError('Direct sending is being set up. Please copy the message below and send it on Instagram DM for now.'); return }
    setSending(true)
    try{
      const body = new URLSearchParams({name:form.name,phone:form.phone,business:form.business,type:form.type,need:form.need,message:message,source:'PixelCart website'})
      await fetch(ENQUIRY_ENDPOINT,{method:'POST',mode:'no-cors',body})
      setSent(true)
    }catch(err){ setSendError('Could not send right now. Please copy the message and send it on Instagram DM.') }
    setSending(false)
  }
  const go = (id)=>{ setMenu(false); document.getElementById(id)?.scrollIntoView({behavior:'smooth'}) }

  return (
    <div className="page">
      <div className="glow g1"/><div className="glow g2"/><div className="glow g3"/>

      <header className="nav">
        <a className="brand" href="#" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}>
          <img src="images/logo.jpg" alt="PixelCart logo"/>
          <span>Pixel<b>Cart</b></span>
        </a>
        <nav className={menu?'links open':'links'}>
          <button onClick={()=>go('services')}>Services</button>
          <button onClick={()=>go('work')}>Our Work</button>
          <button onClick={()=>go('process')}>Process</button>
          <button onClick={()=>go('pricing')}>Pricing</button>
          <button onClick={()=>go('faq')}>FAQ</button>
          <a className="nav-cta" href={INSTAGRAM} target="_blank" rel="noreferrer">DM on Instagram</a>
        </nav>
        <button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}><span/><span/><span/></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><Icon d={icons.spark} size={16}/> Websites &amp; Apps · Ahmedabad</p>
          <h1>Your business,<br/><span className="grad">beautifully online.</span></h1>
          <p className="lead">PixelCart builds premium websites, online stores and booking experiences for local businesses, designed around how your customers actually buy, book and enquire.</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={()=>go('contact')}>Get my free demo <Icon d={icons.arrow} size={18}/></button>
            <button className="btn ghost" onClick={()=>go('work')}>See live work</button>
          </div>
          <ul className="hero-points">
            <li><Icon d={icons.check} size={16}/> Free demo concept before you decide</li>
            <li><Icon d={icons.phone} size={16}/> Admin panel that runs from your phone</li>
            <li><Icon d={icons.chat} size={16}/> Orders &amp; enquiries straight to WhatsApp</li>
          </ul>
        </div>
        <div className="hero-visual">
          <div className="logo-card"><img src="images/logo.jpg" alt="PixelCart, pixel shopping bag logo"/></div>
          <div className="float-card fc1"><Icon d={icons.cart} size={18}/><div><b>New order received</b><small>Your store, open 24×7</small></div></div>
          <div className="float-card fc2"><Icon d={icons.calendar} size={18}/><div><b>Booking confirmed</b><small>Customers book themselves in</small></div></div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="track">{[...niches,...niches].map((n,i)=><span key={i}>{n}<i>◆</i></span>)}</div></div>

      <section id="services" className="section">
        <p className="eyebrow center">What we build</p>
        <h2>Everything your business needs to <span className="grad">sell online</span></h2>
        <p className="sub">One team for your website, store, bookings and app, designed as one premium experience, not stitched-together templates.</p>
        <div className="grid services">
          {services.map(s=>(
            <article className="card" key={s.title}>
              <div className="card-icon"><Icon d={icons[s.icon]} size={24}/></div>
              <h3>{s.title}</h3><p>{s.text}</p>
              <div className="tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section why">
        <div className="why-copy">
          <p className="eyebrow">Why PixelCart</p>
          <h2>See it first.<br/><span className="grad">Then decide.</span></h2>
          <p className="sub left">Most agencies ask you to pay first and imagine the result. We do the opposite, we design a concept for your actual business first, so you judge real work, not promises.</p>
          <button className="btn primary" onClick={()=>go('contact')}>Request my free concept <Icon d={icons.arrow} size={18}/></button>
        </div>
        <div className="why-list">
          {[
            ['spark','Designed for your business','Your colours, your services, your customers, never a copy-paste template with your name swapped in.'],
            ['bolt','Fast on every phone','Most of your customers are on mobile. Every PixelCart site is built phone-first and loads in a blink.'],
            ['panel','You stay in control','Update products, prices and bookings from a simple admin panel on your own phone, anytime.'],
            ['shield','Clear pricing, real support','One quotation before we start, agreed timelines, and a team that answers after launch, not just before payment.'],
          ].map(([ic,t,d])=>(
            <div className="why-item" key={t}><div className="card-icon small"><Icon d={icons[ic]} size={20}/></div><div><h3>{t}</h3><p>{d}</p></div></div>
          ))}
        </div>
      </section>

      <section id="work" className="section">
        <p className="eyebrow center">Live concepts &amp; builds</p>
        <h2>Tap in. <span className="grad">This is the standard.</span></h2>
        <p className="sub">Real, working websites we have designed for local businesses, open any of them and try the store, booking and admin flows yourself.</p>
        <div className="filters">
          {['All','Store','Booking'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}
        </div>
        <div className="grid work-grid">
          {shown.map(w=>(
            <a className="work-card" key={w.name} href={w.url} target="_blank" rel="noreferrer">
              <div className="work-img"><img src={w.img} alt={`${w.name} website`} loading="lazy"/><span className="work-type">{w.type}</span></div>
              <div className="work-body"><h3>{w.name}</h3><p>{w.text}</p><span className="work-link">View live site <Icon d={icons.arrow} size={16}/></span></div>
            </a>
          ))}
        </div>
      </section>

      <section id="process" className="section">
        <p className="eyebrow center">How it works</p>
        <h2>From first demo to <span className="grad">first order</span></h2>
        <div className="grid steps">
          {steps.map(s=>(
            <article className="step" key={s.n}><span className="step-n">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></article>
          ))}
        </div>
      </section>

      <section id="pricing" className="section">
        <p className="eyebrow center">Pricing</p>
        <h2>Pick your starting point. <span className="grad">We quote exactly.</span></h2>
        <p className="sub">Every business is different, so we do not hide behind fixed packages. Choose a direction, tell us about your business, and get one clear quotation, before any commitment.</p>
        <div className="grid plans">
          {plans.map(p=>(
            <article className={p.hot?'plan hot':'plan'} key={p.name}>
              {p.hot && <span className="hot-badge">Most popular</span>}
              <h3>{p.name}</h3><p className="plan-for">{p.for}</p>
              <ul>{p.points.map(pt=><li key={pt}><Icon d={icons.check} size={16}/>{pt}</li>)}</ul>
              <button className="btn primary full" onClick={()=>{setForm({...form,need:p.name==='Launch'?'Business Website':p.name==='Store'?'Online Store / Booking':'Custom App'});go('contact')}}>{p.cta}</button>
            </article>
          ))}
        </div>
        <p className="fine">Domain &amp; hosting are charged at actual cost. Final quotation depends on scope and is shared before work begins.</p>
      </section>

      <section id="faq" className="section narrow">
        <p className="eyebrow center">Questions</p>
        <h2>Before you ask</h2>
        <div className="faqs">
          {faqs.map((f,i)=>(
            <div className={openFaq===i?'faq open':'faq'} key={f.q}>
              <button onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i}>{f.q}<span>{openFaq===i?'−':'+'}</span></button>
              {openFaq===i && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="contact-card">
          <div className="contact-copy">
            <img className="contact-logo" src="images/logo.jpg" alt="PixelCart logo"/>
            <h2>Let us design your<br/><span className="grad">free demo concept.</span></h2>
            <p>Tell us a little about your business. We will design a concept homepage for it and share it with you, free, and with no obligation to continue.</p>
            <ul className="hero-points">
              <li><Icon d={icons.check} size={16}/> Designed for your actual business</li>
              <li><Icon d={icons.check} size={16}/> Clear quotation with the demo</li>
              <li><Icon d={icons.heart} size={16}/> Ahmedabad based, working everywhere</li>
            </ul>
            <a className="insta-link" href={INSTAGRAM} target="_blank" rel="noreferrer">@pixelcart.web on Instagram <Icon d={icons.arrow} size={16}/></a>
          </div>
          <form className="enquiry" onSubmit={submitEnquiry}>
            <label>Your name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Priya Shah"/></label>
            <label>Phone / WhatsApp<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="e.g. 98765 43210" inputMode="tel"/></label>
            <label>Business name<input value={form.business} onChange={e=>setForm({...form,business:e.target.value})} placeholder="e.g. Glow Studio"/></label>
            <label>Business type
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                {['Salon / Studio','Boutique / Fashion','Café / Bakery / Restaurant','Jewellery','Events','Clinic / Wellness','Photography','Classes / Fitness','Home & Decor','Other'].map(t=><option key={t}>{t}</option>)}
              </select>
            </label>
            <label>I need
              <select value={form.need} onChange={e=>setForm({...form,need:e.target.value})}>
                {['Business Website','Online Store / Booking','Custom App','Not sure, advise me'].map(t=><option key={t}>{t}</option>)}
              </select>
            </label>
            <div className="msg-preview">{message}</div>
            {sent
              ? <div className="msg-preview" role="status">Thank you, your enquiry is saved. We will contact you shortly with your free demo concept.</div>
              : <button type="submit" className="btn primary full" disabled={sending}>{sending?'Sending...':'Send enquiry'} <Icon d={icons.arrow} size={18}/></button>}
            {sendError && <div className="msg-preview" role="alert">{sendError}</div>}
            <a className="btn ghost full" href={enquiryHref} target="_blank" rel="noreferrer">{WHATSAPP_NUMBER?'Send on WhatsApp instead':'Send via Instagram DM instead'}</a>
            <button type="button" className="btn ghost full" onClick={copyMsg}>{copied?'Message copied ✓':'Copy message instead'}</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="brand"><img src="images/logo.jpg" alt="PixelCart logo"/><span>Pixel<b>Cart</b></span></div>
        <p>Websites &amp; apps for local businesses · Ahmedabad, India</p>
        <div className="footer-links">
          <button onClick={()=>go('services')}>Services</button>
          <button onClick={()=>go('work')}>Work</button>
          <button onClick={()=>go('pricing')}>Pricing</button>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <small>© {new Date().getFullYear()} PixelCart. Crafted pixel by pixel.</small>
      </footer>

      <a className="sticky-cta" href={INSTAGRAM} target="_blank" rel="noreferrer"><Icon d={icons.chat} size={19}/> Get my free demo</a>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App/>)
