import React,{useEffect,useMemo,useState} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'

const WA='919426286647'
const img=n=>`images/${n}`
const inr=n=>'₹'+n.toLocaleString('en-IN')

const PACKAGES=[
 {id:'wedding',name:'Royal Wedding Story',cat:'Wedding',price:45000,unit:'full wedding day',img:'wedding1.jpg',tag:'Most booked',desc:'Complete wedding-day coverage from getting ready to vidaai, with candid and traditional teams working together.',includes:['2 photographers + 1 videographer','Candid + traditional coverage','600+ edited photographs','Online gallery for family','Teaser film within 7 days']},
 {id:'prewedding',name:'Pre-Wedding Shoot',cat:'Pre-Wedding',price:15000,unit:'half-day shoot',img:'prewed1.jpg',desc:'A relaxed, styled shoot at a location you love — heritage streets, lakeside light or a studio setup.',includes:['Up to 4 hours, 2 locations','3 outfit changes','80+ edited photographs','Styling & pose guidance','Print-ready high-resolution files']},
 {id:'engagement',name:'Engagement & Ring Ceremony',cat:'Engagement',price:18000,unit:'per event',img:'engagement1.jpg',desc:'Elegant coverage of the ring exchange, family portraits and every candid smile in between.',includes:['Up to 5 hours coverage','Candid + family portraits','300+ edited photographs','Same-week sneak peek','Online gallery']},
 {id:'birthday',name:'Birthday Celebration',cat:'Birthday',price:8000,unit:'per event',img:'birthday.jpg',desc:'Joyful, colourful coverage for birthdays and baby showers — décor, cake-cutting and candid moments.',includes:['Up to 4 hours coverage','Décor & detail shots','200+ edited photographs','Family group portraits','48-hour preview set']},
 {id:'corporate',name:'Corporate & Brand Events',cat:'Corporate',price:20000,unit:'per event day',img:'corporate.jpg',desc:'Sharp, professional coverage for conferences, launches and office celebrations, delivered fast.',includes:['Up to 8 hours coverage','Stage, audience & networking','Next-day highlight set','Brand-ready edited files','Usage rights included']},
 {id:'candid',name:'Candid Photography',cat:'Candid',price:25000,unit:'per day',img:'candid.jpg',tag:'Signature style',desc:'Unposed, emotional storytelling — real tears, real laughter, captured exactly as it happens.',includes:['Dedicated candid photographer','Full-day unposed coverage','400+ edited photographs','Story-style online gallery','Fine-art colour grading']},
 {id:'traditional',name:'Traditional Photography',cat:'Traditional',price:20000,unit:'per day',img:'traditional.jpg',desc:'Classic, complete ritual coverage so every ceremony and every elder is respectfully documented.',includes:['Full ritual coverage','Family & group portraits','500+ edited photographs','Stage & mandap coverage','Album-ready selection']},
 {id:'album',name:'Premium Album & Prints',cat:'Album',price:12000,unit:'per album',img:'album.jpg',desc:'A handcrafted lay-flat album with premium paper, designed page by page around your story.',includes:['40-page lay-flat album','Premium matte paper','Custom cover design','2 revision rounds','Matching mini parent album option']},
]

const GALLERY=[
 {img:'wedding1.jpg',cat:'Wedding',title:'The First Look'},
 {img:'prewed1.jpg',cat:'Pre-Wedding',title:'Hands, Held Tight'},
 {img:'engagement1.jpg',cat:'Engagement',title:'She Said Yes'},
 {img:'candid.jpg',cat:'Wedding',title:'Pure Joy, Unposed'},
 {img:'birthday.jpg',cat:'Events',title:'Birthday Lights'},
 {img:'wedding3.jpg',cat:'Wedding',title:'Walking Into Forever'},
 {img:'prewed2.jpg',cat:'Pre-Wedding',title:'Golden Hour Promise'},
 {img:'corporate.jpg',cat:'Events',title:'Celebrating Together'},
 {img:'engagement2.jpg',cat:'Engagement',title:'The Ring Exchange'},
 {img:'wedding2.jpg',cat:'Wedding',title:'A Moment Just for Two'},
 {img:'event.jpg',cat:'Events',title:'An Evening to Remember'},
 {img:'reception.jpg',cat:'Events',title:'Reception Under the Lights'},
]
const ADDONS=[{id:'drone',name:'Drone coverage',price:8000},{id:'film',name:'Cinematic wedding film',price:25000},{id:'album',name:'Premium album',price:12000},{id:'extra',name:'Extra photographer',price:6000}]

const SEED=[
 {id:'ENQ-1042',name:'Priya & Rohan Shah',phone:'98XXXXXX21',pkg:'Royal Wedding Story',date:'2027-02-14',venue:'Aurelia Lawns, SG Highway',guests:'450',status:'New',source:'Website',amount:45000,created:'Today, 9:42 AM',notes:'Haldi + wedding same venue. Wants candid team.'},
 {id:'ENQ-1041',name:'Kavita Desai',phone:'97XXXXXX08',pkg:'Engagement & Ring Ceremony',date:'2027-01-24',venue:'The Fern, Sola',guests:'180',status:'Contacted',source:'WhatsApp',amount:18000,created:'Yesterday, 6:15 PM',notes:'Asked for sample engagement gallery.'},
 {id:'ENQ-1040',name:'Mehul Patel',phone:'99XXXXXX73',pkg:'Pre-Wedding Shoot',date:'2027-01-10',venue:'Sabarmati Riverfront',guests:'2',status:'Quoted',source:'Website',amount:15000,created:'Yesterday, 11:03 AM',notes:'Sunrise shoot preferred. Quote sent.'},
 {id:'ENQ-1039',name:'Shree Events Co.',phone:'96XXXXXX45',pkg:'Corporate & Brand Events',date:'2027-01-18',venue:'Gift City Convention Centre',guests:'600',status:'Confirmed',source:'Referral',amount:20000,created:'2 days ago',notes:'Advance received. Next-day highlights needed.'},
 {id:'ENQ-1038',name:'Anjali & Vikram',phone:'95XXXXXX19',pkg:'Royal Wedding Story',date:'2026-12-28',venue:'Rajpath Club',guests:'700',status:'Confirmed',source:'Website',amount:70000,created:'3 days ago',notes:'Wedding + film + drone. Full team booked.'},
 {id:'ENQ-1037',name:'Ritu Mehta',phone:'94XXXXXX62',pkg:'Birthday Celebration',date:'2027-01-05',venue:'Home, Bodakdev',guests:'60',status:'Completed',source:'WhatsApp',amount:8000,created:'5 days ago',notes:'Preview set delivered in 24 hours.'},
 {id:'ENQ-1036',name:'Sneha & Arjun',phone:'98XXXXXX90',pkg:'Candid Photography',date:'2027-03-02',venue:'Madhav Farm, Sanand',guests:'350',status:'Quoted',source:'Instagram',amount:25000,created:'6 days ago',notes:'Comparing candid-only vs full package.'},
 {id:'ENQ-1035',name:'Hardik Joshi',phone:'97XXXXXX34',pkg:'Traditional Photography',date:'2027-02-20',venue:'Community Hall, Maninagar',guests:'500',status:'Cancelled',source:'Website',amount:20000,created:'1 week ago',notes:'Date shifted; will re-enquire.'},
]
const STATUSES=['New','Contacted','Quoted','Confirmed','Completed','Cancelled']

const I={ // inline SVG icons
 camera:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>,
 heart:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>,
 cal:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,
 pin:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
 check:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 12.5 9.5 18 20 6"/></svg>,
 clock:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
 users:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5 6.5-5s5.7 1.5 6.5 5M16 5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2 3.7 5"/></svg>,
 spark:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>,
 wa:<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z"/></svg>,
 phone:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
 chart:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>,
 book:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h14"/></svg>,
 arrow:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
 x:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18"/></svg>,
}
const Icon=({n,c=''})=><span className={'ic '+c}>{I[n]}</span>

function useHash(){const[h,setH]=useState(location.hash);useEffect(()=>{const f=()=>{setH(location.hash);window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return h}

function Header(){
 const[open,setOpen]=useState(false)
 const links=[['#/','Home'],['#/packages','Packages'],['#/gallery','Gallery'],['#/book','Book a Date']]
 return <header className="hdr"><a className="brand" href="#/"><span className="brand-mark">{I.camera}</span><span>Prince<em>Photography</em></span></a>
 <nav className={open?'nav open':'nav'}>{links.map(([h,l])=><a key={h} href={h} onClick={()=>setOpen(false)}>{l}</a>)}
 <a className="btn btn-gold btn-sm" href="#/book" onClick={()=>setOpen(false)}>Check Availability</a></nav>
 <button className="burger" aria-label="Menu" onClick={()=>setOpen(!open)}><span/><span/><span/></button></header>
}
function Footer(){return <footer className="ftr"><div className="wrap ftr-grid">
 <div><div className="brand light"><span className="brand-mark">{I.camera}</span><span>Prince<em>Photography</em></span></div>
 <p>Wedding and event photography in Ahmedabad — candid emotion, traditional completeness, and albums your family will open for years.</p></div>
 <div><h4>Explore</h4><a href="#/packages">Packages</a><a href="#/gallery">Gallery</a><a href="#/book">Book a Date</a><a href="#/admin">Studio Admin</a></div>
 <div><h4>Contact</h4><p><Icon n="pin"/> Ahmedabad, Gujarat</p><p><Icon n="phone"/> +91 94262 86647</p><p><Icon n="clock"/> Enquiries, 9 AM – 9 PM</p></div>
 </div><div className="wrap ftr-base">© {new Date().getFullYear()} Prince Photography, Ahmedabad · Prices shown are illustrative — final quote on enquiry.</div></footer>}

function PkgCard({p}){
 return <article className="pkg"><div className="pkg-img"><img src={img(p.img)} alt={p.name}/>{p.tag&&<span className="tag">{p.tag}</span>}</div>
 <div className="pkg-body"><div className="pkg-cat">{p.cat}</div><h3>{p.name}</h3><p>{p.desc}</p>
 <ul>{p.includes.slice(0,4).map(i=><li key={i}><Icon n="check"/>{i}</li>)}</ul>
 <div className="pkg-foot"><div><span className="from">from</span><strong>{inr(p.price)}</strong><small> / {p.unit}</small></div>
 <a className="btn btn-gold btn-sm" href={`#/book?pkg=${p.id}`}>Book</a></div></div></article>
}

function Home(){
 return <main>
 <section className="hero"><img src={img('hero.jpg')} alt="Wedding couple photographed by Prince Photography"/><div className="hero-shade"/>
 <div className="wrap hero-in"><div className="eyebrow light"><Icon n="spark"/> Ahmedabad · Weddings & Events</div>
 <h1>Your day, remembered<br/><em>exactly as it felt.</em></h1>
 <p>Candid emotion and complete traditional coverage for weddings, engagements and celebrations across Ahmedabad.</p>
 <div className="hero-cta"><a className="btn btn-gold" href="#/book">Check Your Date <Icon n="arrow"/></a><a className="btn btn-ghost" href="#/gallery">View Gallery</a></div>
 <div className="hero-stats"><div><strong>8</strong><span>Signature packages</span></div><div><strong>48 hrs</strong><span>Preview set</span></div><div><strong>600+</strong><span>Edited photos, wedding</span></div></div>
 </div></section>

 <section className="wrap sec"><div className="eyebrow">What we shoot</div><h2 className="h2">Every celebration, covered beautifully</h2>
 <div className="svc-grid">{[['heart','Weddings','Haldi to vidaai — candid and traditional teams together.'],['spark','Pre-Wedding','Styled shoots at locations that mean something to you.'],['camera','Candid Stories','Unposed moments, graded like fine-art film.'],['users','Corporate & Birthdays','Sharp event coverage with fast delivery.']].map(([i,t,d])=>
 <div className="svc" key={t}><span className="svc-ic">{I[i]}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section>

 <section className="band"><div className="wrap band-grid"><img src={img('camera.jpg')} alt="Photographer at work"/>
 <div><div className="eyebrow light">Why Prince Photography</div><h2 className="h2 light">Calm on the day.<br/>Obsessive about the details.</h2>
 {[['Two styles, one team','Candid storytellers and traditional photographers who plan together, so nothing is missed and nothing feels staged.'],['Fast previews','A hand-picked preview set within 48 hours, so you can relive it while it still feels like yesterday.'],['Albums that last','Lay-flat premium albums designed page by page — made to be opened at every family gathering.']].map(([t,d])=>
 <div className="why" key={t}><Icon n="check"/><div><h3>{t}</h3><p>{d}</p></div></div>)}
 <a className="btn btn-gold" href="#/packages">See Packages & Prices</a></div></div></section>

 <section className="wrap sec"><div className="sec-head"><div><div className="eyebrow">Packages</div><h2 className="h2">Most loved packages</h2></div><a className="link" href="#/packages">All 8 packages <Icon n="arrow"/></a></div>
 <div className="pkg-grid">{PACKAGES.filter(p=>['wedding','prewedding','candid'].includes(p.id)).map(p=><PkgCard key={p.id} p={p}/>)}</div>
 <p className="note">Prices are illustrative starting points. Your final quote depends on date, venue and coverage hours — confirmed on WhatsApp before any booking.</p></section>

 <section className="wrap sec"><div className="sec-head"><div><div className="eyebrow">Gallery</div><h2 className="h2">Recent frames</h2></div><a className="link" href="#/gallery">Full gallery <Icon n="arrow"/></a></div>
 <div className="gal-grid home-gal">{GALLERY.slice(0,6).map(g=><figure key={g.title}><img src={img(g.img)} alt={g.title}/><figcaption><span>{g.cat}</span>{g.title}</figcaption></figure>)}</div></section>

 <section className="cta"><div className="wrap"><h2>Your date may already be someone else's.</h2><p>Wedding dates fill months ahead. Send your date and venue — we reply on WhatsApp with availability and a clear quote.</p>
 <div className="hero-cta center"><a className="btn btn-gold" href="#/book">Start Booking Enquiry</a>
 <a className="btn btn-wa" href={`https://wa.me/${WA}?text=${encodeURIComponent('Hello Prince Photography, I want to enquire about photography for my event.')}`} target="_blank" rel="noreferrer"><Icon n="wa"/> WhatsApp Us</a></div></div></section>
 </main>
}

function PackagesPage(){return <main className="wrap sec page"><div className="eyebrow">Packages & Pricing</div><h1 className="h1">Choose your coverage</h1>
<p className="lead">Illustrative starting prices. Every package can be customised — add a cinematic film, drone coverage or a premium album at booking.</p>
<div className="pkg-grid">{PACKAGES.map(p=><PkgCard key={p.id} p={p}/>)}</div>
<div className="info-strip"><Icon n="cal"/><p><strong>How booking works:</strong> send an enquiry → we confirm availability and final quote on WhatsApp → date is blocked on advance payment.</p><a className="btn btn-gold btn-sm" href="#/book">Book a Date</a></div></main>}

function GalleryPage(){
 const cats=['All','Wedding','Pre-Wedding','Engagement','Events'];const[c,setC]=useState('All');const[sel,setSel]=useState(null)
 const list=GALLERY.filter(g=>c==='All'||g.cat===c)
 return <main className="wrap sec page"><div className="eyebrow">Gallery</div><h1 className="h1">Stories in frames</h1>
 <p className="lead">A glimpse of recent weddings, shoots and celebrations. Tap any frame to view it larger.</p>
 <div className="chips">{cats.map(x=><button key={x} className={c===x?'chip on':'chip'} onClick={()=>setC(x)}>{x}</button>)}</div>
 <div className="gal-grid">{list.map(g=><figure key={g.title} onClick={()=>setSel(g)}><img src={img(g.img)} alt={g.title}/><figcaption><span>{g.cat}</span>{g.title}</figcaption></figure>)}</div>
 {sel&&<div className="lightbox" onClick={()=>setSel(null)}><button aria-label="Close">{I.x}</button><img src={img(sel.img)} alt={sel.title}/><div>{sel.cat} · {sel.title}</div></div>}
 </main>
}

function BookPage({initial}){
 const[step,setStep]=useState(1);const[done,setDone]=useState(false);const[err,setErr]=useState('')
 const[f,setF]=useState({pkg:initial||'wedding',date:'',venue:'',name:'',phone:'',guests:'',notes:'',addons:[]})
 const set=(k,v)=>setF(s=>({...s,[k]:v}))
 const pkg=PACKAGES.find(p=>p.id===f.pkg)||PACKAGES[0]
 const total=pkg.price+f.addons.reduce((s,id)=>s+(ADDONS.find(a=>a.id===id)?.price||0),0)
 const toggleAddon=id=>set('addons',f.addons.includes(id)?f.addons.filter(x=>x!==id):[...f.addons,id])
 const next=()=>{setErr('')
  if(step===2&&(!f.date||!f.venue.trim()))return setErr('Please add your event date and venue so we can check availability.')
  if(step===3&&(!f.name.trim()||f.phone.replace(/\D/g,'').length<10))return setErr('Please add your name and a valid 10-digit WhatsApp number.')
  setStep(step+1)}
 const msg=`Hello Prince Photography, I would like to enquire about a booking.\n\nPackage: ${pkg.name} (from ${inr(pkg.price)})\nDate: ${f.date}\nVenue: ${f.venue}\nName: ${f.name}\nPhone: ${f.phone}\nGuests: ${f.guests||'-'}\nAdd-ons: ${f.addons.map(id=>ADDONS.find(a=>a.id===id).name).join(', ')||'None'}\nEstimated total: ${inr(total)}\nNotes: ${f.notes||'-'}\n\nPlease confirm availability and final quote.`
 const confirm=()=>{try{const old=JSON.parse(localStorage.getItem('pp-enquiries')||'[]')
  old.unshift({id:'ENQ-'+Math.floor(1043+Math.random()*800),name:f.name,phone:f.phone,pkg:pkg.name,date:f.date,venue:f.venue,guests:f.guests||'-',status:'New',source:'Website',amount:total,created:'Just now',notes:f.notes||'—'})
  localStorage.setItem('pp-enquiries',JSON.stringify(old))}catch(e){} setDone(true)}
 if(done)return <main className="wrap sec page narrow"><div className="done"><span className="done-ic">{I.check}</span>
 <h1 className="h1">Enquiry ready, {f.name.split(' ')[0]}!</h1>
 <p className="lead">One last tap — send it to us on WhatsApp and we will confirm availability for <strong>{f.date}</strong> at <strong>{f.venue}</strong> with your final quote.</p>
 <div className="sum-card">{[['Package',pkg.name],['Date',f.date],['Venue',f.venue],['Estimated total',inr(total)]].map(([k,v])=><div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>
 <a className="btn btn-wa big" href={`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer"><Icon n="wa"/> Send Enquiry on WhatsApp</a>
 <a className="link center" href="#/gallery">Browse the gallery meanwhile</a></div></main>
 const steps=['Package','Date & Venue','Your Details','Confirm']
 return <main className="wrap sec page"><div className="eyebrow">Booking Enquiry</div><h1 className="h1">Check your date</h1>
 <div className="steps">{steps.map((s,i)=><div key={s} className={step===i+1?'step on':step>i+1?'step done-s':'step'}><span>{step>i+1?'✓':i+1}</span>{s}</div>)}</div>
 <div className="book-grid"><div className="book-main">
 {step===1&&<><h2 className="h3">1 · Choose a package</h2><div className="pick-grid">{PACKAGES.map(p=>
  <button key={p.id} className={f.pkg===p.id?'pick on':'pick'} onClick={()=>set('pkg',p.id)}><img src={img(p.img)} alt=""/><span><strong>{p.name}</strong><small>from {inr(p.price)} / {p.unit}</small></span>{f.pkg===p.id&&<span className="pick-check">{I.check}</span>}</button>)}</div>
  <h3 className="h4">Add-ons (optional)</h3><div className="addon-grid">{ADDONS.map(a=>
  <label key={a.id} className={f.addons.includes(a.id)?'addon on':'addon'}><input type="checkbox" checked={f.addons.includes(a.id)} onChange={()=>toggleAddon(a.id)}/><span>{a.name}</span><strong>+{inr(a.price)}</strong></label>)}</div></>}
 {step===2&&<><h2 className="h3">2 · Date & venue</h2>
  <label className="fld"><span>Event date</span><input type="date" value={f.date} min={new Date().toISOString().slice(0,10)} onChange={e=>set('date',e.target.value)}/></label>
  <label className="fld"><span>Venue / location</span><input placeholder="e.g. Aurelia Lawns, SG Highway, Ahmedabad" value={f.venue} onChange={e=>set('venue',e.target.value)}/></label>
  <label className="fld"><span>Expected guests (approx.)</span><input inputMode="numeric" placeholder="e.g. 400" value={f.guests} onChange={e=>set('guests',e.target.value)}/></label>
  <p className="hint"><Icon n="pin"/> We shoot across Ahmedabad and travel for destination weddings — mention the city in the venue.</p></>}
 {step===3&&<><h2 className="h3">3 · Your details</h2>
  <label className="fld"><span>Your name</span><input placeholder="e.g. Priya Shah" value={f.name} onChange={e=>set('name',e.target.value)}/></label>
  <label className="fld"><span>WhatsApp number</span><input inputMode="tel" placeholder="10-digit mobile number" value={f.phone} onChange={e=>set('phone',e.target.value)}/></label>
  <label className="fld"><span>Anything we should know?</span><textarea rows="3" placeholder="Functions, timings, must-have shots…" value={f.notes} onChange={e=>set('notes',e.target.value)}/></label></>}
 {step===4&&<><h2 className="h3">4 · Confirm your enquiry</h2>
  <div className="sum-card">{[['Package',pkg.name],['Add-ons',f.addons.map(id=>ADDONS.find(a=>a.id===id).name).join(', ')||'None'],['Date',f.date],['Venue',f.venue],['Guests',f.guests||'—'],['Name',f.name],['WhatsApp',f.phone],['Notes',f.notes||'—']].map(([k,v])=><div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>
  <p className="hint">No payment now. We confirm availability and the final quote on WhatsApp; your date is blocked only after advance payment.</p></>}
 {err&&<p className="err">{err}</p>}
 <div className="book-nav">{step>1&&<button className="btn btn-outline" onClick={()=>setStep(step-1)}>Back</button>}
 {step<4?<button className="btn btn-gold" onClick={next}>Continue <Icon n="arrow"/></button>
 :<button className="btn btn-gold" onClick={confirm}>Confirm Enquiry <Icon n="check"/></button>}</div>
 </div>
 <aside className="book-side"><img src={img(pkg.img)} alt={pkg.name}/><div className="side-body"><div className="pkg-cat">{pkg.cat}</div><h3>{pkg.name}</h3>
 <ul>{pkg.includes.map(i=><li key={i}><Icon n="check"/>{i}</li>)}</ul>
 <div className="side-total"><span>Estimated total</span><strong>{inr(total)}</strong><small>Illustrative — final quote on WhatsApp</small></div></div></aside>
 </div></main>
}

/* ---------- ADMIN (Luxe-style: no site header) ---------- */
function Admin(){
 const[tab,setTab]=useState('Dashboard');const[range,setRange]=useState(7);const[sel,setSel]=useState(null);const[filter,setFilter]=useState('All')
 const[enq,setEnq]=useState(()=>{try{const extra=JSON.parse(localStorage.getItem('pp-enquiries')||'[]');return[...extra,...SEED]}catch(e){return SEED}})
 const[Pkgs,setPkgs]=useState(PACKAGES.map(p=>({...p,active:true})))
 const setStatus=(id,s)=>{setEnq(list=>list.map(e=>e.id===id?{...e,status:s}:e));setSel(x=>x&&x.id===id?{...x,status:s}:x)}
 const revenue=enq.filter(e=>['Confirmed','Completed'].includes(e.status)).reduce((s,e)=>s+e.amount,0)
 const pipeline=enq.filter(e=>['New','Contacted','Quoted'].includes(e.status)).reduce((s,e)=>s+e.amount,0)
 const chart=range===7?[3,5,2,6,4,8,5]:[2,4,3,5,4,6,3,5,7,4,6,8,5,4,7,6,5,8,6,7,5,9,6,7,8,6,7,9,7,8]
 const max=Math.max(...chart)
 const customers=useMemo(()=>{const m={};enq.forEach(e=>{(m[e.name]=m[e.name]||{name:e.name,phone:e.phone,bookings:0,spent:0,last:e.pkg}).bookings++;if(['Confirmed','Completed'].includes(e.status))m[e.name].spent+=e.amount});return Object.values(m)},[enq])
 const tabs=['Dashboard','Enquiries','Packages','Customers','Insights']
 const Row=({k,v})=><div className="kv"><span>{k}</span><strong>{v}</strong></div>
 return <div className="admin">
 <div className="adm-top"><div className="brand light"><span className="brand-mark">{I.camera}</span><span>Prince<em>Photography · Studio</em></span></div><a className="adm-exit" href="#/">View Site ↗</a></div>
 <nav className="adm-tabs">{tabs.map(t=><button key={t} className={tab===t?'on':''} onClick={()=>setTab(t)}>{t}{t==='Enquiries'&&<b>{enq.filter(e=>e.status==='New').length}</b>}</button>)}</nav>
 <div className="adm-body">
 {tab==='Dashboard'&&<>
  <div className="kpi-grid">
   {[['New enquiries',enq.filter(e=>e.status==='New').length,'Awaiting first reply'],['Confirmed bookings',enq.filter(e=>e.status==='Confirmed').length,'Dates blocked'],['Confirmed revenue',inr(revenue),'Confirmed + completed'],['Pipeline value',inr(pipeline),'Open enquiries']].map(([k,v,s])=>
   <div className="kpi" key={k}><span>{k}</span><strong>{v}</strong><small>{s}</small></div>)}
  </div>
  <div className="adm-card"><div className="adm-card-head"><h3>Enquiries received</h3>
   <div className="seg">{[7,30].map(r=><button key={r} className={range===r?'on':''} onClick={()=>setRange(r)}>{r} days</button>)}</div></div>
   <div className="chart">{chart.map((v,i)=><div key={i} className="bar-wrap"><span>{range===7?v:''}</span><div className="bar" style={{height:(v/max*100)+'%'}}/><small>{range===7?['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]:(i%5===0?i+1:'')}</small></div>)}</div></div>
  <div className="adm-card"><h3>Needs attention</h3>{enq.filter(e=>e.status==='New').map(e=>
   <button className="list-row" key={e.id} onClick={()=>setSel(e)}><span className="avatar">{e.name[0]}</span><span className="lr-main"><strong>{e.name}</strong><small>{e.pkg} · {e.date}</small></span><span className="pill New">New</span></button>)}
   {!enq.some(e=>e.status==='New')&&<p className="empty">All caught up — no new enquiries.</p>}</div>
 </>}
 {tab==='Enquiries'&&<>
  <div className="chips adm-chips">{['All',...STATUSES].map(s=><button key={s} className={filter===s?'chip on':'chip'} onClick={()=>setFilter(s)}>{s}</button>)}</div>
  <div className="adm-card">{enq.filter(e=>filter==='All'||e.status===filter).map(e=>
   <button className="list-row" key={e.id} onClick={()=>setSel(e)}><span className="avatar">{e.name[0]}</span>
   <span className="lr-main"><strong>{e.name}</strong><small>{e.pkg} · {e.date} · {e.venue}</small></span>
   <span className="lr-right"><strong>{inr(e.amount)}</strong><span className={'pill '+e.status}>{e.status}</span></span></button>)}
   {!enq.some(e=>filter==='All'||e.status===filter)&&<p className="empty">No enquiries with this status.</p>}</div>
 </>}
 {tab==='Packages'&&<div className="adm-pkg-grid">{Pkgs.map((p,i)=>
  <div className="adm-card adm-pkg" key={p.id}><img src={img(p.img)} alt=""/><div>
  <div className="pkg-cat">{p.cat}</div><h3>{p.name}</h3>
  <Row k="Starting price" v={inr(p.price)}/><Row k="Unit" v={p.unit}/>
  <Row k="Enquiries" v={enq.filter(e=>e.pkg===p.name).length}/>
  <label className="switch-row"><span>{p.active?'Listed on website':'Hidden'}</span>
  <button className={p.active?'switch on':'switch'} aria-label="Toggle listing" onClick={()=>setPkgs(list=>list.map((x,j)=>j===i?{...x,active:!x.active}:x))}><span/></button></label>
  </div></div>)}</div>}
 {tab==='Customers'&&<div className="adm-card">{customers.map(c=>
  <div className="list-row static" key={c.name}><span className="avatar">{c.name[0]}</span>
  <span className="lr-main"><strong>{c.name}</strong><small>{c.phone} · Last: {c.last}</small></span>
  <span className="lr-right"><strong>{c.spent?inr(c.spent):'—'}</strong><small>{c.bookings} enquir{c.bookings>1?'ies':'y'}</small></span></div>)}</div>}
 {tab==='Insights'&&<>
  <div className="adm-card"><h3>Most enquired packages</h3>{PACKAGES.map(p=>{const n=enq.filter(e=>e.pkg===p.name).length;return n?<div className="meter" key={p.id}><span>{p.name}</span><div><i style={{width:(n/Math.max(...PACKAGES.map(x=>enq.filter(e=>e.pkg===x.name).length)))*100+'%'}}/></div><strong>{n}</strong></div>:null})}</div>
  <div className="adm-card"><h3>Enquiry sources</h3>{['Website','WhatsApp','Instagram','Referral'].map(s=>{const n=enq.filter(e=>e.source===s).length;return <div className="meter" key={s}><span>{s}</span><div><i style={{width:(n/Math.max(1,enq.length))*100+'%'}}/></div><strong>{n}</strong></div>})}</div>
  <div className="adm-card"><h3>Booking funnel</h3>{STATUSES.slice(0,5).map(s=><Row key={s} k={s} v={enq.filter(e=>e.status===s).length}/>) }
  <Row k="Conversion (confirmed ÷ total)" v={Math.round(enq.filter(e=>['Confirmed','Completed'].includes(e.status)).length/Math.max(1,enq.length)*100)+'%'}/></div>
 </>}
 </div>
 {sel&&<div className="sheet-bg" onClick={()=>setSel(null)}><div className="sheet" onClick={e=>e.stopPropagation()}>
  <div className="sheet-grab"/><div className="sheet-head"><span className="avatar big">{sel.name[0]}</span>
  <div><h3>{sel.name}</h3><small>{sel.id} · {sel.created} · via {sel.source}</small></div>
  <button className="sheet-x" aria-label="Close" onClick={()=>setSel(null)}>{I.x}</button></div>
  <Row k="Package" v={sel.pkg}/><Row k="Event date" v={sel.date}/><Row k="Venue" v={sel.venue}/>
  <Row k="Guests" v={sel.guests}/><Row k="Phone" v={sel.phone}/><Row k="Quoted amount" v={inr(sel.amount)}/>
  <Row k="Notes" v={sel.notes}/>
  <h4 className="sheet-sub">Update status</h4>
  <div className="status-flow">{STATUSES.map(s=><button key={s} className={sel.status===s?'chip on':'chip'} onClick={()=>setStatus(sel.id,s)}>{s}</button>)}</div>
  <a className="btn btn-wa big" href={`https://wa.me/${WA}?text=${encodeURIComponent('Hello '+sel.name+', this is Prince Photography regarding your '+sel.pkg+' enquiry for '+sel.date+'.')}`} target="_blank" rel="noreferrer"><Icon n="wa"/> Message on WhatsApp</a>
 </div></div>}
 </div>
}

function App(){
 const h=useHash()
 if(h.startsWith('#/admin'))return <Admin/>
 const route=h.replace('#','').split('?')[0]||'/'
 const pkgParam=new URLSearchParams(h.split('?')[1]||'').get('pkg')
 return <><Header/>
 {route==='/packages'?<PackagesPage/>:route==='/gallery'?<GalleryPage/>:route==='/book'?<BookPage initial={pkgParam}/>:<Home/>}
 <Footer/>
 <a className="wa-float" aria-label="Chat on WhatsApp" href={`https://wa.me/${WA}?text=${encodeURIComponent('Hello Prince Photography, I want to enquire about photography for my event.')}`} target="_blank" rel="noreferrer">{I.wa}</a>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
