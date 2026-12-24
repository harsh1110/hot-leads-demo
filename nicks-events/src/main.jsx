import React,{useState,useEffect,useMemo} from 'react';import{createRoot}from'react-dom/client';import'./style.css';import'./responsive.css';
const PHONE='9724749009';
const waLink=t=>'https://wa.me/91'+PHONE+'?text='+encodeURIComponent(t||"Hi Nick's Events! I want to plan an event. Please share details.");
const inr=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const I={
spark:<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>,
rings:<svg viewBox="0 0 24 24"><circle cx="9" cy="14" r="6"/><circle cx="15" cy="14" r="6"/><path d="M12 3l-2 3h4z"/></svg>,
cal:<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,
users:<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M17 5a3.5 3.5 0 010 7M22 20c0-3-1.8-5-4.5-5.8"/></svg>,
music:<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
cake:<svg viewBox="0 0 24 24"><path d="M4 21h16M5 21v-6a2 2 0 012-2h10a2 2 0 012 2v6M5 17c2 1.5 4-1.5 7 0s5-1.5 7 0M12 13V9M12 6a1.6 1.6 0 100-3.2A1.6 1.6 0 0012 6z"/></svg>,
brief:<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 013-3v0a3 3 0 013 3v2M3 13h18"/></svg>,
flower:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6"/><path d="M12 9.4c-2.2-1-3-4.4-1-6.4 1.9 1.6 2.3 4.5 1 6.4zm2.5 1.1c.6-2.4 3.4-4 6-2.7-1 2.3-3.7 3.6-6 2.7zm.7 2.6c2.4.3 4.4 2.7 3.7 5.3-2.4-.5-4.2-2.8-3.7-5.3zm-2.3 1.5c1.8 1.7 1.9 4.7.2 6.5-1.8-1.7-1.9-4.7-.2-6.5zm-2.6-.7c-.3 2.4-2.7 4.4-5.3 3.7.5-2.4 2.8-4.2 5.3-3.7zm-.8-2.5c-2.4.6-5-.8-5.7-3.3 2.4-.7 5 .7 5.7 3.3z"/></svg>,
heart:<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.7-8 11-8 11z"/></svg>,
shield:<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>,
check:<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>,
phone:<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 005 5L15 12l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/></svg>,
chat:<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 10-3.4 6.9L21 20l-.9-3.2A8.9 8.9 0 0021 12z"/><path d="M8.5 10.5c.5 2.5 2.5 4.5 5 5l1.5-1.5 2.5 1c-.3 1.5-1.6 2.5-3 2.4-4-.3-7.4-3.7-7.7-7.7C6.7 7.3 7.7 6 9.2 5.7l1 2.5z"/></svg>,
pin:<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>,
clock:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>,
chart:<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>,
menu:<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>,
home:<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>,
grid:<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
gift:<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13"/><path d="M12 8v13M3 12h18M12 8a3 3 0 110-6c2 0 2 3 0 6zm0 0a3 3 0 100-6c-2 0-2 3 0 6z"/></svg>,
camera:<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/></svg>,
star:<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8L18.2 21 12 17.5 5.8 21l1.4-6.8L2 9.4l7-.8z"/></svg>};
const Ic=({n,c})=><span className={"ic "+(c||"")}>{I[n]}</span>;
/* Decorative SVG scene used instead of stock photos, so the demo is self-contained */
function Scene({tone,icon,label,small}){
 const tones={gold:['#2b1d3f','#7a4a12','#e8c37a'],rose:['#3a1030','#8c2b52','#f3b8c8'],teal:['#0d2b33','#14655e','#9fe0d2'],navy:['#101a38','#27407c','#a9c2f5'],plum:['#2a1038','#5b2a7a','#d3aef0'],amber:['#33200a','#96600f','#ffd98a']};
 const[a,b,c]=tones[tone]||tones.gold;const id=tone+icon+(label||'').replace(/\W/g,'');
 return <div className={"scene"+(small?" small":"")} role="img" aria-label={label||icon}>
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
   <defs><linearGradient id={'g'+id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient>
   <radialGradient id={'r'+id} cx=".72" cy=".2" r=".75"><stop offset="0" stopColor={c} stopOpacity=".55"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient></defs>
   <rect width="400" height="300" fill={'url(#g'+id+')'}/><rect width="400" height="300" fill={'url(#r'+id+')'}/>
   {[38,96,154,212,270,328].map((x,i)=><g key={x} stroke={c} strokeOpacity=".5"><path d={'M'+x+' 0v'+(34+(i%3)*16)} fill="none"/><circle cx={x} cy={42+(i%3)*16} r="4.5" fill={c} stroke="none"/></g>)}
   <path d="M0 252 Q100 214 200 244 T400 238 V300 H0Z" fill="#000" fillOpacity=".28"/>
   <path d="M70 252 V128 Q200 66 330 128 V252" fill="none" stroke={c} strokeOpacity=".75" strokeWidth="3"/>
   <path d="M92 252 V142 Q200 90 308 142 V252" fill="none" stroke={c} strokeOpacity=".4" strokeWidth="2"/>
   {[92,140,200,260,308].map((x,i)=><circle key={x} cx={x} cy={[150,116,100,116,150][i]} r="5" fill={c}/>)}
   <g transform="translate(164,136) scale(3)">{React.cloneElement(I[icon],{width:24,height:24,fill:'none',stroke:'#ffffff',strokeOpacity:.92,strokeWidth:1.4,strokeLinecap:'round',strokeLinejoin:'round'})}</g>
  </svg></div>}
const seedPackages=[
{id:1,name:'Royal Wedding',cat:'Wedding',price:299000,mrp:375000,guests:'300–800 guests',icon:'rings',tone:'gold',pop:1,desc:'Complete wedding planning — venue styling, mandap, catering coordination, entertainment and guest management.',inc:['Mandap & stage design','Catering coordination','DJ, dhol & entertainment','Guest & logistics desk']},
{id:2,name:'Intimate Wedding',cat:'Wedding',price:149000,mrp:185000,guests:'50–200 guests',icon:'heart',tone:'rose',desc:'A warm, elegant celebration for close family, styled beautifully without the stress.',inc:['Floral decor theme','Photography coordination','Family seating plan','On-day coordinator']},
{id:3,name:'Sangeet Night',cat:'Celebration',price:79000,mrp:99000,guests:'100–400 guests',icon:'music',tone:'plum',pop:1,desc:'LED stage, choreography support, anchor and a dance floor your family will remember.',inc:['LED backdrop & stage','Anchor / emcee','DJ & sound setup','Family performance cues']},
{id:4,name:'Haldi & Mehndi',cat:'Celebration',price:49000,mrp:62000,guests:'50–250 guests',icon:'flower',tone:'amber',desc:'Colourful daytime decor, dhol, mehndi artists and fun games for both families.',inc:['Yellow & floral theme','Mehndi artists','Dhol & folk singers','Games & props corner']},
{id:5,name:'Engagement & Reception',cat:'Wedding',price:99000,mrp:125000,guests:'150–500 guests',icon:'spark',tone:'navy',desc:'A grand entry, elegant stage and smooth flow from ring ceremony to dinner.',inc:['Couple entry concept','Stage & backdrop','Live counters coordination','Photo & video team']},
{id:6,name:'Birthday Bash',cat:'Birthday',price:24900,mrp:32000,guests:'30–150 guests',icon:'cake',tone:'rose',desc:'Theme decor, cake table, games and entertainment for kids and adults alike.',inc:['Custom theme decor','Cake & dessert table','Games host','Return-gift counter']},
{id:7,name:'Corporate Gala',cat:'Corporate',price:129000,mrp:159000,guests:'100–600 guests',icon:'brief',tone:'teal',desc:'Annual days, award nights and product launches with a polished, on-brand setup.',inc:['Branding & stage design','AV, lights & sound','Registration desk','Award ceremony flow']},
{id:8,name:'Baby Shower',cat:'Celebration',price:19900,mrp:26000,guests:'30–120 guests',icon:'gift',tone:'teal',desc:'Soft pastel styling, sweet games and a photo corner for the mom-to-be.',inc:['Pastel theme decor','Photo corner','Games & host','Dessert table']}];
const gallery=[['Royal Mandap Setup','gold','rings'],['Sangeet Dance Night','plum','music'],['Haldi Morning Colours','amber','flower'],['Reception Stage','navy','spark'],['Birthday Theme Decor','rose','cake'],['Corporate Award Night','teal','brief']];
const reviews=[['Priya & Rohan',5,'Our wedding felt like a dream. The team handled everything, so we only had to enjoy our day with family.'],['Kajal M.',5,'Booked the sangeet package. Stage, anchor, DJ — everything ran on time and guests are still talking about it.'],['Amit S.',5,'They managed our company annual day end to end. Professional, calm and completely dependable.']];
const NAMES=['Priya Shah','Rohan Mehta','Kajal Modi','Amit Shah','Neha Patel','Viral Desai','Simran Kaur','Harsh Trivedi','Meera Joshi','Divya Nair','Karan Bhatt','Anjali Rao','Rahul Verma','Sneha Kulkarni','Manav Shah','Isha Kapoor'];
const seedEnquiries=Array.from({length:30},(_,i)=>{const p=seedPackages[i%8];const past=i>4;return{
 id:'ENQ'+(2001+i),name:NAMES[i%16],phone:'98'+String(20000000+i*137913).slice(0,8),pkg:p.name,type:p.cat,
 date:new Date(Date.now()+(past?-(i%28):(i+2)*3)*864e5).toISOString().slice(0,10),
 guests:[80,150,250,400,120,300][i%6],budget:['₹50k–₹1 lakh','₹1–₹2 lakh','₹2–₹3 lakh','₹3 lakh+'][i%4],
 value:p.price,status:i<5?'Confirmed':i%9==0?'Cancelled':i%5==0?'Contacted':'Completed',
 created:new Date(Date.now()-((i*5)%28)*864e5).toISOString().slice(0,10),notes:''}});
function useLS(k,d){const[v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}});useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return[v,s]}
function App(){
 const[route,setRoute]=useState(location.hash||'#/');useEffect(()=>{const f=()=>{setRoute(location.hash||'#/');window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 const[enquiries,setEnquiries]=useLS('nicks-enquiries-v1',seedEnquiries);const[packages,setPackages]=useLS('nicks-packages-v1',seedPackages);
 const[toast,setToast]=useState('');const show=t=>{setToast(t);setTimeout(()=>setToast(''),3000)};
 if(route.startsWith('#/admin'))return<><Admin enquiries={enquiries} setEnquiries={setEnquiries} packages={packages} setPackages={setPackages} show={show}/>{toast&&<div className="toast">{toast}</div>}</>;
 return<><Site packages={packages} enquiries={enquiries} setEnquiries={setEnquiries} show={show}/>{toast&&<div className="toast">{toast}</div>}</>}
function Site({packages,enquiries,setEnquiries,show}){
 const[cat,setCat]=useState('All');const[menu,setMenu]=useState(false);const[book,setBook]=useState(null);
 const cats=['All',...new Set(packages.map(p=>p.cat))];const list=cat=='All'?packages:packages.filter(p=>p.cat==cat);
 const go=id=>e=>{setMenu(false);const el=document.getElementById(id);if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'})}};
 return<div>
 <div className="top">✦ Wedding season dates fill fast — check your date today ✦ Demo prices are illustrative</div>
 <header><a className="logo" href="#/" onClick={go('top')}><Ic n="spark"/> Nick's <span>Events</span></a>
 <nav className={'main-nav'+(menu?' open':'')}>
  <a href="#packages" onClick={go('packages')}>Packages</a><a href="#gallery" onClick={go('gallery')}>Gallery</a>
  <a href="#how" onClick={go('how')}>How It Works</a><a href="#reviews" onClick={go('reviews')}>Reviews</a>
  <a href="#contact" onClick={go('contact')}>Contact</a><a href="#/admin">Admin Demo</a></nav>
 <div className="hact"><button className="btn small" onClick={()=>packages[0]&&setBook(packages[0])}><Ic n="cal"/> Plan My Event</button>
 <button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>{menu?<span className="burger-x">✕</span>:<Ic n="menu"/>}</button></div></header>

 <section className="hero" id="top"><div className="heroTxt"><p className="eyebrow">Weddings • Sangeet • Corporate — Ahmedabad</p>
 <h1>Your Celebration,<br/>Planned to <em>Perfection</em></h1>
 <p>From the first haldi to the last dance, Nick's Events plans and manages your celebration end to end — decor, catering coordination, entertainment and guests — so you can simply enjoy your day.</p>
 <div className="heroBtns"><button className="btn big" onClick={()=>packages[0]&&setBook(packages[0])}><Ic n="cal"/> Check My Date</button>
 <a className="btn ghost big" href={waLink()} target="_blank" rel="noreferrer"><Ic n="chat"/> WhatsApp Us</a></div>
 <div className="stats"><div><b>8</b><span>Event Packages</span></div><div><b>End to End</b><span>Planning &amp; Execution</span></div><div><b>Ahmedabad</b><span>&amp; Nearby Venues</span></div></div></div>
 <div className="heroImg"><Scene tone="gold" icon="rings" label="Royal wedding mandap illustration"/>
 <div className="floatCard"><Ic n="heart"/><div><b>Royal Wedding</b><span>Packages from {inr(packages[0]?.price)}</span></div></div></div></section>

 <section className="perks">{[['shield','One Team, Zero Stress','Decor to dinner, one point of contact'],['spark','Custom Themes','Designed around your story & budget'],['users','Guest Management','Seating, hospitality & logistics handled'],['clock','On-Time Execution','Minute-by-minute event flow plan']].map(p=><div key={p[1]}><Ic n={p[0]}/><b>{p[1]}</b><span>{p[2]}</span></div>)}</section>

 <section id="packages" className="sec"><p className="eyebrow center">— Event Packages —</p><h2>Packages for Every Celebration</h2>
 <p className="sub">Demo prices are illustrative. Your final quote depends on venue, guest count and the theme you choose — confirmed after a free consultation call.</p>
 <div className="chips">{cats.map(c=><button key={c} className={cat==c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
 <div className="grid">{list.map(p=><article className="card" key={p.id}><div className="cardImg"><Scene tone={p.tone} icon={p.icon} label={p.name} small/>
 {p.pop&&<span className="badge">Most Booked</span>}{p.mrp>p.price&&<span className="off">{Math.round((1-p.price/p.mrp)*100)}% OFF</span>}</div>
 <div className="cardBody"><span className="cat">{p.cat}</span><h3>{p.name}</h3><p>{p.desc}</p>
 <ul className="inc">{(p.inc||[]).slice(0,4).map(x=><li key={x}><Ic n="check"/>{x}</li>)}</ul>
 <div className="meta"><span><Ic n="users"/> {p.guests}</span></div>
 <div className="priceRow"><div><span className="from">from</span> <b>{inr(p.price)}</b> {p.mrp>p.price&&<s>{inr(p.mrp)}</s>}</div>
 <button className="btn small" onClick={()=>setBook(p)}>Enquire</button></div></div></article>)}</div></section>

 <section id="gallery" className="sec alt"><p className="eyebrow center">— Gallery —</p><h2>Celebrations We Love to Create</h2>
 <p className="sub">Illustrative visuals for this demo — your real event photos will shine here.</p>
 <div className="gal">{gallery.map(g=><figure key={g[0]}><Scene tone={g[1]} icon={g[2]} label={g[0]}/><figcaption>{g[0]}</figcaption></figure>)}</div></section>

 <section id="how" className="sec"><p className="eyebrow center">— How It Works —</p><h2>From Enquiry to Celebration</h2>
 <div className="grid3 steps">{[['1','Send an Enquiry','Pick a package, share your date and guest count in under a minute.'],['2','Free Consultation','We call you, understand your theme and budget, and share a clear quote.'],['3','Relax & Celebrate','Our team executes everything on the day. You just enjoy with your family.']].map(s=>
 <div className="review step" key={s[0]}><span className="stepNo">{s[0]}</span><b>{s[1]}</b><p>{s[2]}</p></div>)}</div>
 <div className="offer"><div><p className="eyebrow">Limited Dates</p><h2>Planning a Wedding This Season?</h2>
 <p>Good venues and vendors get booked months ahead. Send your date now and we will confirm availability and a package quote on WhatsApp.</p>
 <button className="btn big light" onClick={()=>packages[0]&&setBook(packages[0])}>Check Date Availability</button></div>
 <Scene tone="rose" icon="heart" label="Wedding celebration illustration"/></div></section>

 <section id="reviews" className="sec alt"><p className="eyebrow center">— Reviews —</p><h2>What Families Say</h2>
 <p className="sub">Sample reviews shown for this demo.</p>
 <div className="grid3">{reviews.map(r=><div className="review" key={r[0]}><div className="stars">{'★'.repeat(r[1])}</div><p>“{r[2]}”</p><b>{r[0]}</b></div>)}</div></section>

 <section id="contact" className="sec visit"><div><p className="eyebrow">Contact</p><h2>Let's Plan Your Day</h2>
 <p><Ic n="pin"/> Nick's Events, Ahmedabad, Gujarat</p>
 <p><Ic n="phone"/> Call / WhatsApp: <a className="tel" href={'tel:+91'+PHONE}>+91 97247 49009</a></p>
 <p>Tell us your event type, date and guest count — we will reply with availability and a package quote.</p>
 <div className="heroBtns"><a className="btn big" href={waLink()} target="_blank" rel="noreferrer"><Ic n="chat"/> Chat on WhatsApp</a>
 <button className="btn ghost big" onClick={()=>packages[0]&&setBook(packages[0])}><Ic n="cal"/> Send Enquiry</button></div></div>
 <Scene tone="navy" icon="spark" label="Evening celebration illustration"/></section>

 <footer><b>Nick's Events</b><span>Weddings • Sangeet • Birthdays • Corporate — Ahmedabad</span>
 <a href={'tel:+91'+PHONE}>+91 97247 49009</a><a href="#/admin">Admin Panel Demo →</a><small>Demo website • Prices illustrative</small></footer>
 <a className="waFloat" href={waLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Ic n="chat"/></a>
 <nav className="mobNav"><a href="#/" onClick={go('top')}><Ic n="home"/>Home</a><a href="#packages" onClick={go('packages')}><Ic n="gift"/>Packages</a>
 <button onClick={()=>packages[0]&&setBook(packages[0])}><Ic n="cal"/>Enquire</button><a href="#gallery" onClick={go('gallery')}><Ic n="grid"/>Gallery</a>
 <a href="#/admin"><Ic n="chart"/>Admin</a></nav>
 {book&&<EnquiryModal p={book} packages={packages} close={()=>setBook(null)} done={e=>{setEnquiries([e,...enquiries]);setBook(null);show('Enquiry sent ✓ We will call you shortly')}}/>}
 </div>}
function EnquiryModal({p,packages,close,done}){
 const[step,setStep]=useState(1);const[sel,setSel]=useState(p.id);
 const[date,setDate]=useState(new Date(Date.now()+30*864e5).toISOString().slice(0,10));
 const[guests,setGuests]=useState(200);const[budget,setBudget]=useState('₹1–₹2 lakh');
 const[name,setName]=useState('');const[phone,setPhone]=useState('');const[notes,setNotes]=useState('');const[err,setErr]=useState('');
 const cur=packages.find(x=>x.id==sel)||packages[0]||p;
 const next=()=>{if(!date)return setErr('Please choose your event date');if(!(guests>0))return setErr('Please enter expected guests');setErr('');setStep(2)};
 const submit=()=>{if(name.trim().length<2)return setErr('Please enter your name');if(!/^[6-9]\d{9}$/.test(phone))return setErr('Please enter a valid 10-digit mobile number');
  done({id:'ENQ'+Math.floor(1000+Math.random()*9000),name:name.trim(),phone,pkg:cur.name,type:cur.cat,date,guests:+guests,budget,value:cur.price,status:'New',created:new Date().toISOString().slice(0,10),notes})};
 return<div className="overlay" onClick={close}><div className="modal" onClick={e=>e.stopPropagation()}><button className="x" onClick={close}>×</button>
 <h3><Ic n="cal"/> Plan Your Event</h3><div className="stepDots"><i className={step>=1?'on':''}/><i className={step>=2?'on':''}/></div>
 {step==1?<><label>Event Type / Package</label><select value={sel} onChange={e=>setSel(+e.target.value)}>{packages.map(x=><option key={x.id} value={x.id}>{x.name} — from {inr(x.price)}</option>)}</select>
 <label>Event Date</label><input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)}/>
 <label>Expected Guests</label><div className="slots">{[50,100,200,300,500,800].map(g=><button key={g} className={guests==g?'on':''} onClick={()=>setGuests(g)}>{g}</button>)}</div>
 <input type="number" min="10" value={guests} onChange={e=>setGuests(e.target.value)} aria-label="Guest count"/>
 <label>Budget Range</label><div className="slots">{['Under ₹50k','₹50k–₹1 lakh','₹1–₹2 lakh','₹2–₹3 lakh','₹3 lakh+'].map(b=><button key={b} className={budget==b?'on':''} onClick={()=>setBudget(b)}>{b}</button>)}</div>
 {err&&<p className="err">{err}</p>}<div className="sum"><span>{cur.name} • {cur.guests}</span><b>from {inr(cur.price)}</b></div>
 <button className="btn big full" onClick={next}>Continue</button></>
 :<><label>Your Name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Priya Shah"/>
 <label>Mobile Number</label><input value={phone} maxLength="10" inputMode="numeric" onChange={e=>setPhone(e.target.value.replace(/\D/g,''))} placeholder="10-digit number"/>
 <label>Anything we should know? (optional)</label><input value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Venue, theme ideas, functions..."/>
 {err&&<p className="err">{err}</p>}
 <div className="detailRows sumRows"><div><span>Package</span><b>{cur.name}</b></div><div><span>Date</span><b>{date}</b></div>
 <div><span>Guests</span><b>{guests}</b></div><div><span>Budget</span><b>{budget}</b></div><div><span>Package from</span><b>{inr(cur.price)}</b></div></div>
 <button className="btn big full" onClick={submit}>Confirm Enquiry</button>
 <button className="btn ghost big full backBtn" onClick={()=>setStep(1)}>Back</button>
 <small>We will call you to confirm availability and share a final quote. No advance needed for an enquiry.</small></>}
 </div></div>}
function Admin({enquiries,setEnquiries,packages,setPackages,show}){
 const[tab,setTab]=useState('Dashboard');const[days,setDays]=useState(7);const[q,setQ]=useState('');const[filter,setFilter]=useState('All');const[detail,setDetail]=useState(null);
 const done=enquiries.filter(e=>e.status=='Completed');const revenue=done.reduce((a,e)=>a+e.value,0);
 const chart=useMemo(()=>Array.from({length:days},(_,i)=>{const d=new Date(Date.now()-(days-1-i)*864e5).toISOString().slice(0,10);
  return{d:d.slice(5),v:enquiries.filter(e=>e.created==d&&e.status=='Completed').reduce((a,e)=>a+e.value,0)}}),[enquiries,days]);
 const max=Math.max(...chart.map(c=>c.v),1);
 const top=packages.map(p=>({...p,n:enquiries.filter(e=>e.pkg==p.name).length,rev:enquiries.filter(e=>e.pkg==p.name&&e.status=='Completed').reduce((a,e)=>a+e.value,0)})).sort((a,b)=>b.rev-a.rev);
 const customers=[...new Map(enquiries.map(e=>[e.name,e])).values()].map(c=>({...c,n:enquiries.filter(e=>e.name==c.name).length,spent:enquiries.filter(e=>e.name==c.name&&e.status=='Completed').reduce((a,e)=>a+e.value,0)})).sort((a,b)=>b.spent-a.spent);
 const setStatus=(id,st)=>{setEnquiries(enquiries.map(e=>e.id==id?{...e,status:st}:e));setDetail(d=>d&&d.id==id?{...d,status:st}:d);show('Enquiry marked '+st)};
 const Row=({e})=><div className="row" onClick={()=>setDetail(e)}><div className="lv"><span>Customer</span><b>{e.name}</b></div>
  <div className="lv"><span>Event</span><b>{e.pkg}</b></div><div className="lv"><span>Date</span><b>{e.date} • {e.guests} guests</b></div>
  <div className="lv"><span>Value</span><b>{inr(e.value)}</b></div><div className="lv"><span>Status</span><em className={e.status}>{e.status}</em></div></div>;
 return<div className="admin"><aside><a className="logo" href="#/"><Ic n="spark"/> Nick's <span>Events</span></a><small>Admin Panel Demo</small>
 {['Dashboard','Enquiries','Packages','Customers','Insights'].map(t=><button key={t} className={tab==t?'on':''} onClick={()=>setTab(t)}>{t}{t=='Enquiries'&&enquiries.some(e=>e.status=='New')?' •':''}</button>)}
 <a className="back" href="#/">← View Website</a></aside>
 <main><h1>{tab}</h1>
 {tab=='Dashboard'&&<><div className="kpis">{[['Completed Revenue',inr(revenue)],['Total Enquiries',enquiries.length],['New Enquiries',enquiries.filter(e=>e.status=='New').length],['Confirmed Events',enquiries.filter(e=>e.status=='Confirmed').length],['Avg Event Value',inr(Math.round(revenue/Math.max(done.length,1)))],['Customers',customers.length]].map(k=><div key={k[0]}><span>{k[0]}</span><b>{k[1]}</b></div>)}</div>
 <div className="panel"><div className="pHead"><h3><Ic n="chart"/> Revenue Chart</h3><div className="chips">{[7,30].map(d=><button key={d} className={days==d?'on':''} onClick={()=>setDays(d)}>{d} Days</button>)}</div></div>
 <div className="chart">{chart.map(c=><div key={c.d} title={c.d+' '+inr(c.v)}><i style={{height:Math.max(c.v/max*100,3)+'%'}}/><span>{days==7?c.d:''}</span></div>)}</div>
 <p className="note">Revenue from completed events, by enquiry date.</p></div>
 <div className="panel"><h3>Top Packages</h3>{top.slice(0,5).map(p=><div className="row" key={p.id}><div className="lv"><span>Package</span><b>{p.name}</b></div><div className="lv"><span>Enquiries</span><b>{p.n}</b></div><div className="lv"><span>Revenue</span><b>{inr(p.rev)}</b></div><div className="bar"><i style={{width:(p.rev/Math.max(top[0].rev,1)*100)+'%'}}/></div></div>)}</div>
 <div className="panel"><h3>Recent Enquiries</h3>{enquiries.slice(0,6).map(e=><Row key={e.id} e={e}/>)}</div></>}
 {tab=='Enquiries'&&<div className="panel"><input className="search" placeholder="Search by name or event..." value={q} onChange={e=>setQ(e.target.value)}/>
 <div className="chips left">{['All','New','Contacted','Confirmed','Completed','Cancelled'].map(s=><button key={s} className={filter==s?'on':''} onClick={()=>setFilter(s)}>{s}</button>)}</div>
 {enquiries.filter(e=>(filter=='All'||e.status==filter)&&(e.name+e.pkg).toLowerCase().includes(q.toLowerCase())).map(e=><Row key={e.id} e={e}/>)}
 {!enquiries.some(e=>(filter=='All'||e.status==filter)&&(e.name+e.pkg).toLowerCase().includes(q.toLowerCase()))&&<p className="note">No enquiries match.</p>}
 <p className="note">Tap any enquiry to view details and update its status. New website enquiries appear here instantly.</p></div>}
 {tab=='Packages'&&<div className="panel">{packages.map(p=><div className="row" key={p.id}><div className="lv"><span>Package</span><b>{p.name}</b></div>
 <div className="lv"><span>Category</span><b>{p.cat} • {p.guests}</b></div>
 <div className="lv"><span>Price ₹</span><input className="mini" type="number" value={p.price} onChange={e=>setPackages(packages.map(x=>x.id==p.id?{...x,price:+e.target.value}:x))}/></div>
 <div className="lv"><span>Action</span><span className="acts"><button onClick={()=>{setPackages(packages.map(x=>x.id==p.id?{...x,pop:x.pop?0:1}:x));show(p.pop?'Removed Most Booked badge':'Marked Most Booked')}}>{p.pop?'Unmark Popular':'Mark Popular'}</button>
 <button onClick={()=>{setPackages(packages.filter(x=>x.id!=p.id));show('Package deleted')}}>Delete</button></span></div></div>)}
 <p className="note">Change a price here and it updates on the website instantly.</p></div>}
 {tab=='Customers'&&<div className="panel">{customers.map(c=><div className="row" key={c.name}><div className="lv"><span>Customer</span><b>{c.name}</b></div>
 <div className="lv"><span>Phone</span><b>{c.phone||'—'}</b></div><div className="lv"><span>Enquiries</span><b>{c.n}{c.n>1?' ★ Repeat':''}</b></div>
 <div className="lv"><span>Total Spent</span><b>{inr(c.spent)}</b></div></div>)}</div>}
 {tab=='Insights'&&<><div className="panel"><h3>Best Selling Package</h3><p className="big2">{top[0].name} — {inr(top[0].rev)} completed revenue</p>
 <h3>Enquiry Conversion</h3><p className="big2">{Math.round(enquiries.filter(e=>['Confirmed','Completed'].includes(e.status)).length/Math.max(enquiries.length,1)*100)}% of enquiries become confirmed events</p>
 <h3>Repeat Customer Rate</h3><p className="big2">{Math.round(customers.filter(c=>c.n>1).length/Math.max(customers.length,1)*100)}% of customers enquire again</p></div>
 <div className="panel grow"><h3>How This Website Helps Your Business Grow</h3><div className="grid3">{[['24×7 Enquiries','Families can check packages and send their date any time, even at night.'],['No Lost Leads','Every enquiry lands in one dashboard with date, guests and budget.'],['Faster Follow-Up','See new enquiries instantly and call back before competitors do.'],['Premium Trust','Packages, gallery and reviews make families confident to book you.'],['Better Pricing','A professional website supports premium package pricing.'],['Data-Backed Decisions','Charts show which packages sell most, so you promote what works.']].map(g=><div key={g[0]}><Ic n="spark"/><b>{g[0]}</b><p>{g[1]}</p></div>)}</div></div></>}
 {detail&&<div className="overlay" onClick={()=>setDetail(null)}><div className="modal detailModal" onClick={e=>e.stopPropagation()}><button className="x" onClick={()=>setDetail(null)}>×</button>
 <h3>Enquiry {detail.id}</h3><div className="detailRows">
 <div><span>Customer</span><b>{detail.name}</b></div>{detail.phone&&<div><span>Mobile</span><b>{detail.phone}</b></div>}
 <div><span>Package</span><b>{detail.pkg}</b></div><div><span>Event Date</span><b>{detail.date}</b></div>
 <div><span>Guests</span><b>{detail.guests}</b></div><div><span>Budget</span><b>{detail.budget}</b></div>
 <div><span>Package Value</span><b>{inr(detail.value)}</b></div>{detail.notes&&<div><span>Notes</span><b>{detail.notes}</b></div>}
 <div><span>Status</span><em className={detail.status}>{detail.status}</em></div></div>
 <div className="detailBtns">
 {detail.phone&&<a className="btn big" href={'https://wa.me/91'+detail.phone+'?text='+encodeURIComponent('Hi '+detail.name+', thank you for your enquiry with Nick\'s Events for '+detail.pkg+' on '+detail.date+'.')} target="_blank" rel="noreferrer"><Ic n="chat"/> WhatsApp Customer</a>}
 {['New','Contacted','Confirmed','Completed','Cancelled'].filter(s=>s!=detail.status).map(s=><button key={s} className="btn ghost big" onClick={()=>setStatus(detail.id,s)}>Mark {s}</button>)}
 <button className="btn ghost big" onClick={()=>setDetail(null)}>Close</button></div></div></div>}
 </main></div>}
createRoot(document.getElementById('root')).render(<App/>);
