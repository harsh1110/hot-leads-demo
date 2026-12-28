import React,{useEffect,useMemo,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowRight,CalendarDays,Check,ChevronRight,ClipboardList,Flower2,Heart,Home,Images,Instagram,LayoutDashboard,MapPin,MessageCircle,Package,Phone,Plus,Search,Sparkles,Trash2,Users,X} from 'lucide-react'
import './style.css'

const PHONE='8849639924'
const img=n=>`images/${n}.jpg`
const CATS=['Kanku Pagla','Kankotri Lekhan','Vana Rasam','Home Decor','Baby Welcome']
const seedServices=[
 {id:1,name:'Kanku Pagla',cat:'Kanku Pagla',price:5100,unit:'per setup',image:img('kanku'),desc:'Kumkum footprints, flower rangoli, diyas and a warm welcome path for the bride.'},
 {id:2,name:'Kankotri Lekhan',cat:'Kankotri Lekhan',price:3100,unit:'per ceremony',image:img('kankotri'),desc:'Traditional invitation writing setup with kalash, flowers and sacred detailing.'},
 {id:3,name:'Vana Rasam Decor',cat:'Vana Rasam',price:7100,unit:'per setup',image:img('vana'),desc:'Marigold, banana leaves, drapes and ritual seating styled for Vana Rasam.'},
 {id:4,name:'Home Decor',cat:'Home Decor',price:6100,unit:'per setup',image:img('vana-2'),desc:'Festive home styling with flowers, fabric, lights and entrance decoration.'},
 {id:5,name:'Baby Welcome',cat:'Baby Welcome',price:8100,unit:'per setup',image:img('baby'),desc:'Soft pastel welcome decor with floral arch, cradle styling and photo corner.'},
]
const seedGallery=[
 ['kanku','Kanku Pagla','Welcome path'],['kanku-2','Kanku Pagla','Entrance detail'],['kanku-3','Kanku Pagla','Flower rangoli'],
 ['kankotri','Kankotri Lekhan','Invitation setup'],['kankotri-2','Kankotri Lekhan','Kalash detail'],['kankotri-3','Kankotri Lekhan','Sacred table'],
 ['vana','Vana Rasam','Ritual seating'],['vana-2','Home Decor','Festive corner'],['vana-3','Vana Rasam','Marigold detail'],
 ['baby','Baby Welcome','Pastel arch'],['baby-2','Baby Welcome','Floral cradle'],['baby-3','Baby Welcome','Photo corner'],
].map((g,i)=>({id:i+1,image:img(g[0]),cat:g[1],title:g[2]}))
const seedPackages=[
 {id:1,name:'Essential',price:5100,items:['One ritual setup','Fresh flower accents','Diyas and rangoli','Setup at venue']},
 {id:2,name:'Celebration',price:11100,items:['Two function setups','Entrance decoration','Drapes and lighting','Photo corner']},
 {id:3,name:'Signature Home',price:21100,items:['Full home decoration','Multiple ritual setups','Premium flowers','Complete styling']},
]
const seedEnquiries=[
 {id:101,name:'Demo Enquiry',phone:'98765 43210',event:'Kanku Pagla',date:'2027-01-18',area:'Surat',guests:'40',services:['Kanku Pagla','Home Decor'],message:'Morning welcome setup at home.',status:'New'},
 {id:102,name:'Demo Family',phone:'98765 43211',event:'Baby Welcome',date:'2027-01-24',area:'Surat',guests:'25',services:['Baby Welcome'],message:'Pastel theme preferred.',status:'Contacted'},
]
function useStore(key,seed){const [v,setV]=useState(()=>{try{const s=localStorage.getItem(key);return s?JSON.parse(s):seed}catch{return seed}});useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[key,v]);return [v,setV]}
function route(){return location.hash.replace('#/','').replace('#','')||'home'}
const money=n=>'₹'+Number(n).toLocaleString('en-IN')

function App(){
 const [r,setR]=useState(route())
 const [services,setServices]=useStore('gopi-services',seedServices)
 const [gallery,setGallery]=useStore('gopi-gallery',seedGallery)
 const [packages,setPackages]=useStore('gopi-packages',seedPackages)
 const [enquiries,setEnquiries]=useStore('gopi-enquiries',seedEnquiries)
 useEffect(()=>{const f=()=>{setR(route());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 const go=p=>location.hash=p==='home'?'#/':'#/'+p
 if(r==='admin')return <Admin {...{services,setServices,gallery,setGallery,packages,setPackages,enquiries,setEnquiries,go}}/>
 return <div>
  <header className="top"><button className="brand" onClick={()=>go('home')} aria-label="Gopi Decor home"><img className="logoImg" src="images/gopi-decor-logo.png" alt="Gopi Decor"/></button>
   <nav><button onClick={()=>go('home')}>Home</button><button onClick={()=>go('gallery')}>Gallery</button><button onClick={()=>go('book')}>Book</button></nav>
   <button className="btn small" onClick={()=>go('book')}><CalendarDays size={16}/> Book Consultation</button></header>
  {r==='gallery'?<Gallery gallery={gallery} go={go}/>:r==='book'?<Book go={go} add={e=>setEnquiries([e,...enquiries])}/>:<HomePage {...{services,gallery,packages,go}}/>}
  <footer><div className="foot"><div><img className="footLogo" src="images/gopi-decor-logo.png" alt="Gopi Decor"/><p>Kanku Pagla, Kankotri Lekhan, Vana Rasam, Home Decor and Baby Welcome in Surat.</p></div>
   <div><h4>Book</h4><button onClick={()=>go('book')}>Booking form</button><button onClick={()=>go('gallery')}>View gallery</button><a href={`tel:+91${PHONE}`}>Call 88496 39924</a></div>
   <div><h4>Follow</h4><a href="https://www.instagram.com/gopi.decor" target="_blank"><Instagram size={16}/> @gopi.decor</a><p>Demo concept. Prices illustrative.</p></div></div>
   <div className="copy">Decor by Gopi, Surat. Demo concept, prices illustrative.</div></footer>
  <button className="floatbook" onClick={()=>go('book')}><CalendarDays size={18}/> Book Your Date</button>
 </div>
}

function HomePage({services,gallery,packages,go}){
 const [cat,setCat]=useState('All')
 const shown=cat==='All'?gallery.slice(0,6):gallery.filter(g=>g.cat===cat).slice(0,6)
 return <main>
  <section className="hero"><div className="heroGlow"/><div className="heroCard">
   <span className="badge"><Sparkles size={12}/> Surat · Ritual and Home Decor</span>
   <h1>Welcome home,<span>beautifully.</span></h1>
   <p>Kanku Pagla, Kankotri Lekhan, Vana Rasam, Home Decor and Baby Welcome, styled with flowers, colour and care.</p>
   <div className="row"><button className="btn" onClick={()=>go('book')}><CalendarDays size={17}/> Book with Form</button><button className="btn ghost" onClick={()=>go('gallery')}><Images size={17}/> See Gallery</button></div>
   <div className="stats"><div><b>80+</b><span>Kanku Pagla</span></div><div><b>35+</b><span>Kankotri Lekhan</span></div><div><b>Surat</b><span>Home setups</span></div></div>
   <div className="heroStrip"><figure><img src={img('kanku')} alt="Kanku Pagla decoration"/><figcaption>Kanku Pagla</figcaption></figure><figure><img src={img('kankotri')} alt="Kankotri Lekhan setup"/><figcaption>Kankotri Lekhan</figcaption></figure><figure><img src={img('baby')} alt="Baby Welcome decoration"/><figcaption>Baby Welcome</figcaption></figure></div>
   </div></section>

  <section className="section"><p className="kicker">Our services</p><h2>Every ritual, styled with love</h2><p className="sub">Prices illustrative. Final quote depends on date, venue and design.</p>
   <div className="grid">{services.map(s=><article className="card" key={s.id}><img src={s.image} alt={s.name}/><div className="cardBody"><span className="badge soft"><Flower2 size={12}/> {s.cat}</span><h3>{s.name}</h3><p>{s.desc}</p><div className="priceRow"><b>{money(s.price)}</b><span>{s.unit}</span></div><button className="btn small wide" onClick={()=>go('book')}>Book this <ArrowRight size={15}/></button></div></article>)}</div></section>

  <section className="compare"><div><p className="kicker light">Easy booking</p><h2>First a proper form, then WhatsApp.</h2><p>Share your date, venue area, guests and services in one form. On submit, the full booking details open in WhatsApp as a formatted message to Decor by Gopi, and the enquiry also reaches the admin panel.</p>
   <ul><li><Check size={16}/> Date and event type clear</li><li><Check size={16}/> Services selected in advance</li><li><Check size={16}/> Formatted details ready in WhatsApp</li></ul>
   <button className="btn gold" onClick={()=>go('book')}><ClipboardList size={17}/> Open Booking Form</button></div><img src={img('kankotri')} alt="Kankotri Lekhan setup"/></section>

  <section className="section"><p className="kicker">Gallery</p><h2>See the work, not just words</h2>
   <div className="chips">{['All',...CATS].map(c=><button key={c} className={cat===c?'chip on':'chip'} onClick={()=>setCat(c)}>{c}</button>)}</div>
   <div className="gal">{shown.map(g=><figure key={g.id}><img src={g.image} alt={g.title}/><figcaption><b>{g.title}</b><span>{g.cat}</span></figcaption></figure>)}</div>
   <button className="btn ghost dark" onClick={()=>go('gallery')}>View full gallery <ChevronRight size={16}/></button></section>

  <section className="section tint"><p className="kicker">Packages</p><h2>Simple starting points</h2><p className="sub">Prices illustrative. Custom design is quoted after the form.</p>
   <div className="grid">{packages.map((p,i)=><article className={i===1?'pack hot':'pack'} key={p.id}>{i===1&&<span className="badge">Popular</span>}<h3>{p.name}</h3><div className="packPrice">{money(p.price)}<span> onwards</span></div><ul>{p.items.map(x=><li key={x}><Check size={15}/> {x}</li>)}</ul><button className="btn small wide" onClick={()=>go('book')}>Enquire</button></article>)}</div></section>

  <section className="section"><p className="kicker">Process</p><h2>From form to final reveal</h2><div className="steps">
   {[['1','Fill the form','Date, area, guests and services in one place.'],['2','Design discussion','Colours, flowers and layout are planned with you.'],['3','Setup day','The team styles the space before guests arrive.'],['4','Celebrate','You enjoy the ritual, the decor is ready.']].map(s=><div className="step" key={s[0]}><b>{s[0]}</b><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></section>

  <section className="cta"><img src={img('baby')} alt="Baby welcome decoration"/><div><p className="script">Your date, our decor</p><h2>Book Decor by Gopi</h2><p>Fill the short form and the team will respond with availability and design options.</p><button className="btn gold" onClick={()=>go('book')}><CalendarDays size={17}/> Start Booking</button></div></section>
 </main>
}

function Gallery({gallery,go}){
 const [cat,setCat]=useState('All');const [q,setQ]=useState('')
 const shown=gallery.filter(g=>(cat==='All'||g.cat===cat)&&(g.title+g.cat).toLowerCase().includes(q.toLowerCase()))
 return <main className="page"><p className="kicker">Gallery</p><h1>Decor Gallery</h1><p className="sub">Kanku Pagla, Kankotri Lekhan, Vana Rasam, Home Decor and Baby Welcome setups.</p>
  <label className="search"><Search size={17}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search gallery"/></label>
  <div className="chips">{['All',...CATS].map(c=><button key={c} className={cat===c?'chip on':'chip'} onClick={()=>setCat(c)}>{c}</button>)}</div>
  <div className="gal">{shown.map(g=><figure key={g.id}><img src={g.image} alt={g.title}/><figcaption><b>{g.title}</b><span>{g.cat}</span></figcaption></figure>)}</div>
  {shown.length===0&&<p className="empty">No photos found for this search.</p>}
  <button className="btn" onClick={()=>go('book')}><CalendarDays size={17}/> Book a Similar Setup</button></main>
}

const fmtDate=d=>{if(!d)return '';const x=new Date(d+'T00:00:00');return isNaN(x)?d:x.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
const bookingMessage=e=>{
 const lines=['Hello Decor by Gopi,','I want to book a decor service.','']
 const add=(k,v)=>{if(v!==undefined&&v!==null&&String(v).trim())lines.push(k+': '+String(v).trim())}
 add('Name',e.name);add('Phone',e.phone);add('Event',e.event);add('Event Date',fmtDate(e.date));add('Area/Venue',e.area);add('Guests',e.guests);add('Service',(e.services||[]).join(', '));add('Message',e.message)
 lines.push('','Please confirm availability and share next steps.')
 return lines.join('\n')}
const waLink=e=>`https://wa.me/91${PHONE}?text=${encodeURIComponent(bookingMessage(e))}`

function Book({go,add}){
 const [f,setF]=useState({name:'',phone:'',event:'Kanku Pagla',date:'',area:'',guests:'',services:[],message:''})
 const [done,setDone]=useState(null);const [err,setErr]=useState('');const [copied,setCopied]=useState(false)
 const set=(k,v)=>setF({...f,[k]:v})
 const toggle=s=>set('services',f.services.includes(s)?f.services.filter(x=>x!==s):[...f.services,s])
 const submit=e=>{e.preventDefault()
  if(!f.name.trim()||f.phone.replace(/\D/g,'').length<10||!f.date||!f.area.trim()){setErr('Please fill name, valid phone, event date and venue area.');return}
  const enq={id:Date.now(),...f,name:f.name.trim(),phone:f.phone.trim(),area:f.area.trim(),guests:f.guests.trim(),message:f.message.trim(),services:f.services.length?f.services:[f.event],status:'New'}
  add(enq);setDone(enq)
  window.open(waLink(enq),'_blank','noopener,noreferrer')}
 if(done)return <main className="page narrow"><div className="success"><span className="ok"><Check size={28}/></span><h1>Booking details ready</h1>
  <p>Thank you, {done.name}. Your booking details are saved in the admin panel and WhatsApp should now open with the full message ready to send to Decor by Gopi. Please press send in WhatsApp to share it from your number.</p>
  <div className="summary"><div><span>Event</span><b>{done.event}</b></div><div><span>Date</span><b>{fmtDate(done.date)}</b></div><div><span>Area</span><b>{done.area}</b></div><div><span>Services</span><b>{done.services.join(', ')}</b></div></div>
  <pre className="waPreview">{bookingMessage(done)}</pre>
  <div className="row"><a className="btn" href={waLink(done)} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Send on WhatsApp</a>
  <button className="btn ghost dark" onClick={async()=>{try{await navigator.clipboard.writeText(bookingMessage(done));setCopied(true)}catch{setCopied(false)}}}>{copied?'Copied':'Copy Details'}</button>
  <button className="btn ghost dark" onClick={()=>go('gallery')}>See Gallery</button></div></div></main>
 return <main className="page narrow"><p className="kicker">Booking form</p><h1>Book Your Date</h1><p className="sub">Fill the form and submit. Your full booking details will open in WhatsApp as a ready message to Decor by Gopi, so you can send it from your own number.</p>
  <form className="form" onSubmit={submit}>
   <label>Your name *<input value={f.name} onChange={e=>set('name',e.target.value)} placeholder="Full name"/></label>
   <label>Phone / WhatsApp *<input value={f.phone} onChange={e=>set('phone',e.target.value)} placeholder="10 digit mobile number" inputMode="tel"/></label>
   <div className="two"><label>Event type<select value={f.event} onChange={e=>set('event',e.target.value)}>{CATS.map(c=><option key={c}>{c}</option>)}</select></label>
   <label>Event date *<input type="date" value={f.date} onChange={e=>set('date',e.target.value)}/></label></div>
   <div className="two"><label>Venue / area *<input value={f.area} onChange={e=>set('area',e.target.value)} placeholder="Area in Surat"/></label>
   <label>Expected guests<input value={f.guests} onChange={e=>set('guests',e.target.value)} placeholder="Example 50" inputMode="numeric"/></label></div>
   <fieldset><legend>Services needed</legend><div className="checks">{CATS.map(c=><button type="button" key={c} className={f.services.includes(c)?'check on':'check'} onClick={()=>toggle(c)}>{f.services.includes(c)&&<Check size={14}/>} {c}</button>)}</div></fieldset>
   <label>Message<textarea value={f.message} onChange={e=>set('message',e.target.value)} placeholder="Theme, colours, timing or anything special" rows="3"/></label>
   {err&&<p className="err">{err}</p>}
   <button className="btn wide" type="submit"><MessageCircle size={17}/> Book and Send on WhatsApp</button>
   <p className="note">On submit, WhatsApp opens with your formatted booking details ready to send to Decor by Gopi on 88496 39924. The enquiry is also saved in the admin panel.</p></form></main>
}

function Admin({services,setServices,gallery,setGallery,packages,setPackages,enquiries,setEnquiries,go}){
 const [tab,setTab]=useState('Dashboard');const [sel,setSel]=useState(null);const [title,setTitle]=useState('');const [cat,setCat]=useState(CATS[0])
 const tabs=[['Dashboard',LayoutDashboard],['Enquiries',ClipboardList],['Services',Flower2],['Gallery',Images],['Packages',Package]]
 const newCount=enquiries.filter(e=>e.status==='New').length
 return <div className="admin"><header className="adminTop"><div className="adminBrand"><img className="adminLogo" src="images/gopi-decor-logo.png" alt="Gopi Decor"/><span>Admin Panel</span></div><button className="btn small ghost dark" onClick={()=>go('home')}><Home size={15}/> Website</button></header>
  <nav className="adminTabs">{tabs.map(([t,Icon])=><button key={t} className={tab===t?'on':''} onClick={()=>setTab(t)}><Icon size={16}/> {t}</button>)}</nav>
  <main className="adminMain">
  {tab==='Dashboard'&&<><h1>Dashboard</h1><div className="statGrid">
    <div className="stat"><ClipboardList/><b>{enquiries.length}</b><span>Total enquiries</span></div>
    <div className="stat"><Sparkles/><b>{newCount}</b><span>New enquiries</span></div>
    <div className="stat"><Flower2/><b>{services.length}</b><span>Services</span></div>
    <div className="stat"><Images/><b>{gallery.length}</b><span>Gallery photos</span></div></div>
    <h2>Latest enquiries</h2>{enquiries.slice(0,3).map(e=><EnquiryCard key={e.id} e={e} open={()=>setSel(e)}/>)}</>}
  {tab==='Enquiries'&&<><h1>Enquiries / Bookings</h1>{enquiries.map(e=><EnquiryCard key={e.id} e={e} open={()=>setSel(e)}/>)}</>}
  {tab==='Services'&&<><h1>Services</h1><p className="sub">Edit illustrative price. Changes show on the website.</p>{services.map(s=><div className="adminCard" key={s.id}><img src={s.image} alt=""/><div className="grow"><b>{s.name}</b><span>{s.cat}</span></div><label className="priceEdit">₹<input type="number" value={s.price} onChange={e=>setServices(services.map(x=>x.id===s.id?{...x,price:e.target.value}:x))}/></label></div>)}</>}
  {tab==='Gallery'&&<><h1>Gallery</h1><div className="addBox"><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Photo title"/><select value={cat} onChange={e=>setCat(e.target.value)}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
    <button className="btn small" onClick={()=>{if(title.trim()){setGallery([{id:Date.now(),image:img('kanku-2'),cat,title:title.trim()},...gallery]);setTitle('')}}}><Plus size={15}/> Add Photo</button></div>
    <div className="adminGal">{gallery.map(g=><figure key={g.id}><img src={g.image} alt=""/><figcaption>{g.title}<span>{g.cat}</span></figcaption><button aria-label="Remove" onClick={()=>setGallery(gallery.filter(x=>x.id!==g.id))}><Trash2 size={15}/></button></figure>)}</div></>}
  {tab==='Packages'&&<><h1>Packages</h1>{packages.map(p=><div className="adminCard" key={p.id}><Package/><div className="grow"><b>{p.name}</b><span>{p.items.join(', ')}</span></div><label className="priceEdit">₹<input type="number" value={p.price} onChange={e=>setPackages(packages.map(x=>x.id===p.id?{...x,price:e.target.value}:x))}/></label></div>)}</>}
  </main>
  {sel&&<div className="sheetWrap" onClick={()=>setSel(null)}><div className="sheet" onClick={e=>e.stopPropagation()}>
   <button className="close" onClick={()=>setSel(null)}><X size={18}/></button><h2>{sel.name}</h2>
   {[['Phone',sel.phone],['Event',sel.event],['Date',sel.date],['Area',sel.area],['Guests',sel.guests||'Not shared'],['Services',(sel.services||[]).join(', ')],['Message',sel.message||'No message'],['Status',sel.status]].map(([k,v])=><div className="kv" key={k}><span>{k}</span><b>{v}</b></div>)}
   <div className="row">{['New','Contacted','Confirmed','Closed'].map(s=><button key={s} className={sel.status===s?'btn small':'btn small ghost dark'} onClick={()=>{const u={...sel,status:s};setSel(u);setEnquiries(enquiries.map(e=>e.id===sel.id?u:e))}}>{s}</button>)}</div>
   <a className="btn wide" href={`tel:+91${String(sel.phone).replace(/\D/g,'').slice(-10)}`}><Phone size={16}/> Call Customer</a></div></div>}
 </div>
}
function EnquiryCard({e,open}){return <button className="enq" onClick={open}><span className="avatar">{e.name.slice(0,1)}</span><span className="grow"><b>{e.name}</b><small>{e.event} · {e.date} · {e.area}</small></span><span className={'badge '+(e.status==='New'?'':'soft')}>{e.status}</span><ChevronRight size={17}/></button>}

createRoot(document.getElementById('root')).render(<App/>)
