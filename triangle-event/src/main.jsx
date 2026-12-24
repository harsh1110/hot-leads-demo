import React,{useState,useEffect,useMemo} from 'react';import{createRoot}from'react-dom/client';import'./style.css';import'./responsive.css';
const PHONE='9998744209';
const waMsg=t=>`https://wa.me/91${PHONE}?text=${encodeURIComponent(t)}`;
const wa=waMsg('Hello Triangle Event Management, I want to plan an event. Please share details.');
const I={tri:<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2z"/><path d="M12 10l4.5 8h-9z"/></svg>,cal:<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,clock:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>,heart:<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.7-8 11-8 11z"/></svg>,shield:<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>,pin:<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>,phone:<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 005 5L15 12l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/></svg>,check:<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>,gift:<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13"/><path d="M12 8v13M3 12h18M12 8a3 3 0 110-6c2 0 2 3 0 6zm0 0a3 3 0 100-6c-2 0-2 3 0 6z"/></svg>,chart:<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>,users:<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M17 5a3.5 3.5 0 010 7M22 20c0-3-1.8-5-4.5-5.8"/></svg>,menu:<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>,home:<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>,grid:<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,brief:<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M2 13h20"/></svg>,spark:<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>,music:<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,cam:<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-3h5L16 6"/></svg>,food:<svg viewBox="0 0 24 24"><path d="M4 17h16M12 7a8 8 0 018 8H4a8 8 0 018-8zM12 7V5M10 3h4M3 21h18"/></svg>,flower:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2a3 3 0 013 3c0 2-3 4-3 4s-3-2-3-4a3 3 0 013-3zM12 22a3 3 0 01-3-3c0-2 3-4 3-4s3 2 3 4a3 3 0 01-3 3zM2 12a3 3 0 013-3c2 0 4 3 4 3s-2 3-4 3a3 3 0 01-3-3zM22 12a3 3 0 01-3 3c-2 0-4-3-4-3s2-3 4-3a3 3 0 013 3z"/></svg>,wa:<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z"/><path d="M9 8.5c.5 2.5 4 6 6.5 6.5l1-1.5 2.5 1c-.3 1.5-1.5 2.5-3 2.3C11 16 8 13 7.2 8c-.2-1.5.8-2.7 2.3-3l1 2.5z"/></svg>};
const Ic=({n,c})=> <span className={"ic "+(c||"")}>{I[n]}</span>;
const inr=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const packages=[
{id:1,name:'Royal Wedding Celebration',cat:'Wedding',price:249999,mrp:329999,guests:'300–800 guests',img:'images/wedding.jpg',pop:1,desc:'Complete wedding planning — mandap, stage, entry, lighting and guest management, handled end to end.',inc:['Theme decor & stage design','Bride–groom entry planning','Sound, lighting & DJ coordination','Guest & vendor management']},
{id:2,name:'Sangeet & Haldi Night',cat:'Wedding',price:89999,mrp:119999,guests:'100–400 guests',img:'images/sangeet.jpg',desc:'A colourful, high-energy pre-wedding celebration with music, dance floor and festive decor.',inc:['Colourful theme decor','DJ & dance floor setup','Anchor / host coordination','Photo-friendly backdrops']},
{id:3,name:'Corporate Event & Conference',cat:'Corporate',price:149999,mrp:199999,guests:'100–1,000 guests',img:'images/corporate.jpg',pop:1,desc:'Professional conferences, launches and office celebrations with stage, AV and registration desk.',inc:['Stage, LED & AV setup','Registration & help desk','Branding & backdrop design','Anchor & schedule management']},
{id:4,name:'Birthday Bash',cat:'Birthday',price:34999,mrp:49999,guests:'30–200 guests',img:'images/birthday.jpg',desc:'Theme birthdays for kids and adults — balloons, cake table, games and entertainment.',inc:['Theme balloon decor','Cake table & backdrop','Games & entertainer options','Return-gift coordination']},
{id:5,name:'Premium Decor & Stage Design',cat:'Decor',price:59999,mrp:79999,guests:'Any venue size',img:'images/decor.jpg',desc:'Elegant floral, drapes and lighting design that transforms any hall, lawn or banquet.',inc:['Floral & drape design','Entrance & stage styling','Ambient lighting design','Table & seating styling']},
{id:6,name:'Catering Coordination',cat:'Catering',price:44999,mrp:59999,guests:'100–1,000 guests',img:'images/catering.jpg',desc:'Menu planning and caterer coordination so food service runs smoothly for every guest.',inc:['Menu planning support','Trusted caterer coordination','Live-counter planning','Service flow management']},
{id:7,name:'Reception Evening',cat:'Wedding',price:129999,mrp:169999,guests:'200–600 guests',img:'images/reception.jpg',desc:'A graceful reception with stage, welcome experience and smooth guest flow.',inc:['Reception stage & seating','Welcome & entry experience','Music & lighting','Guest-flow management']},
{id:8,name:'Intimate Celebration',cat:'Birthday',price:19999,mrp:27999,guests:'20–80 guests',img:'images/balloons.jpg',desc:'Anniversaries, baby showers and small get-togethers, styled beautifully on a smart budget.',inc:['Elegant small-scale decor','Cake & table styling','Music setup','Photo corner']}];
const gallery=[['Wedding Stage & Mandap','images/hero.jpg'],['Reception Evening','images/reception.jpg'],['Sangeet Night','images/sangeet.jpg'],['Birthday Celebration','images/birthday.jpg'],['Table & Floral Decor','images/decor.jpg'],['Confetti Moments','images/confetti.jpg']];
const types=[['Wedding','heart'],['Corporate','brief'],['Birthday','gift'],['Decor Only','flower'],['Catering','food'],['Other Celebration','spark']];
const budgets=['Under ₹50,000','₹50,000 – ₹1 Lakh','₹1 – ₹3 Lakh','₹3 – ₹5 Lakh','Above ₹5 Lakh'];
const seedNames=['Amit Patel','Priya Shah','Rohan Mehta','Sneha Desai','Karan Joshi','Nisha Trivedi','Vivek Rana','Hetal Vyas'];
const seedEnq=Array.from({length:26},(_,i)=>{const p=packages[i%8];return{id:'ENQ'+(2001+i),name:seedNames[i%8],phone:'98'+String(10000000+i*137913).slice(0,8),type:p.cat,package:p.name,price:p.price,date:new Date(Date.now()-(i%27)*864e5).toISOString().slice(0,10),eventDate:new Date(Date.now()+((i%40)+7)*864e5).toISOString().slice(0,10),guests:[50,100,200,300,500,800][i%6],budget:budgets[i%5],note:i%3==0?'Venue in Ahmedabad, need full planning support.':'',status:i<4?'New':i%9==0?'Cancelled':i%4==0?'Confirmed':i%3==0?'Quoted':i%2==0?'Contacted':'Completed'}});
function useLS(k,d){const[v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}});useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return[v,s]}
function App(){
const[route,setRoute]=useState(location.hash||'#/');useEffect(()=>{const f=()=>{setRoute(location.hash||'#/');if((location.hash||'').startsWith('#/'))scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
const[enq,setEnq]=useLS('triangle-enquiries',seedEnq);const[pkgs,setPkgs]=useLS('triangle-packages',packages);
const[toast,setToast]=useState('');const show=t=>{setToast(t);setTimeout(()=>setToast(''),2800)};
if(route.startsWith('#/admin'))return<><Admin enq={enq} setEnq={setEnq} pkgs={pkgs} setPkgs={setPkgs} show={show}/>{toast&&<div className="toast">{toast}</div>}</>;
return<><Site pkgs={pkgs} enq={enq} setEnq={setEnq} show={show}/>{toast&&<div className="toast">{toast}</div>}</>}
function Site({pkgs,enq,setEnq,show}){
const[cat,setCat]=useState('All');const[menu,setMenu]=useState(false);const[book,setBook]=useState(null);
const cats=['All',...new Set(pkgs.map(s=>s.cat))];const list=cat=='All'?pkgs:pkgs.filter(s=>s.cat==cat);
return<div>
<div className="top">✦ Wedding & festive dates fill fast — check your date on WhatsApp ✦ Demo prices are illustrative</div>
<header><a className="logo" href="#/"><Ic n="tri" c="tri"/> Triangle <span>Event</span></a>
<nav className={'main-nav'+(menu?' open':'')} onClick={()=>setMenu(false)}><a href="#packages">Packages</a><a href="#gallery">Gallery</a><a href="#how">How It Works</a><a href="#about">About</a><a href="#contact">Contact</a><a href="#/admin">Admin Demo</a></nav>
<div className="hact"><button className="btn small" onClick={()=>setBook({type:'Wedding'})}><Ic n="cal"/> Plan My Event</button><button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>{menu?<span className="burger-x">✕</span>:<Ic n="menu"/>}</button></div></header>

<section className="hero"><div className="heroTxt"><p className="eyebrow">Weddings • Corporate • Birthdays • Ahmedabad</p><h1>Celebrations<br/>Planned to <em>Perfection</em></h1><p>From dreamy weddings to sharp corporate events, Triangle Event Management plans, designs and manages your celebration end to end — so you can simply enjoy your day with your guests.</p>
<div className="heroBtns"><button className="btn big" onClick={()=>setBook({type:'Wedding'})}><Ic n="cal"/> Check My Date</button><a className="btn ghost big" href="#packages">View Packages</a></div>
<div className="stats"><div><b>End-to-End</b><span>Planning & execution</span></div><div><b>Ahmedabad</b><span>Based & serving nearby</span></div><div><b>1 Team</b><span>Decor, food & music</span></div></div></div>
<div className="heroImg"><img src="images/hero.jpg" alt="Elegant wedding celebration setup"/><div className="floatCard"><Ic n="heart"/><div><b>Wedding Packages</b><span>Starting at {inr(pkgs[6]?pkgs[6].price:129999)}</span></div></div></div></section>

<section className="perks">{[['shield','One Point of Contact','Talk to one team for everything'],['flower','Custom Themes','Decor designed around your story'],['clock','On-Time Execution','Setup ready before guests arrive'],['users','Vendor Coordination','Catering, DJ, photo & more']].map(p=><div key={p[1]}><Ic n={p[0]}/><b>{p[1]}</b><span>{p[2]}</span></div>)}</section>

<section id="packages" className="sec"><p className="eyebrow center">— Event Packages —</p><h2>Packages for Every Celebration</h2><p className="sub">Demo prices are illustrative. Your final quotation depends on venue, guest count and the experience you choose — confirmed after a short discussion.</p>
<div className="chips">{cats.map(c=><button key={c} className={cat==c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
<div className="grid">{list.map(s=><article className="card" key={s.id}><div className="cardImg"><img src={s.img} alt={s.name}/>{s.pop&&<span className="badge">Most Booked</span>}<span className="off">{Math.round((1-s.price/s.mrp)*100)}% OFF</span></div>
<div className="cardBody"><span className="cat">{s.cat} • {s.guests}</span><h3>{s.name}</h3><p>{s.desc}</p>
<ul className="includes">{s.inc.map(x=><li key={x}><Ic n="check"/>{x}</li>)}</ul>
<div className="priceRow" style={{marginTop:14}}><div><b>{inr(s.price)}</b> <s>{inr(s.mrp)}</s><div style={{fontSize:12,color:'#6f8d87'}}>starting price</div></div><button className="btn small" onClick={()=>setBook({type:s.cat,package:s.name})}>Enquire</button></div></div></article>)}</div></section>

<section id="gallery" className="sec alt"><p className="eyebrow center">— Gallery —</p><h2>Moments We Create</h2><div className="gal">{gallery.map(g=><figure key={g[0]}><img src={g[1]} alt={g[0]}/><figcaption>{g[0]}</figcaption></figure>)}</div></section>

<section id="how" className="sec"><p className="eyebrow center">— Simple Process —</p><h2>How It Works</h2>
<div className="howGrid">{[['Tell Us Your Date','Share your event type, date, guests and budget in one minute — here or on WhatsApp.'],['Get a Clear Quotation','We discuss your venue and ideas, then share a transparent package quotation.'],['We Plan Everything','Decor, catering, music and vendors are coordinated by our team.'],['You Enjoy the Day','Walk in as a guest at your own celebration. We handle the rest.']].map((s,i)=><div key={s[0]}><div className="num">{i+1}</div><b>{s[0]}</b><p>{s[1]}</p></div>)}</div></section>

<section className="sec"><div className="offer"><div><p className="eyebrow">Planning a Wedding?</p><h2>Check Your Date Before It Is Booked</h2><p>Popular wedding and festive dates get reserved early. Send your date and guest count, and we will confirm availability and the best package for your budget.</p><button className="btn big light" onClick={()=>setBook({type:'Wedding'})}>Check Date Availability</button></div><img src="images/wedding.jpg" alt="Wedding celebration"/></div></section>

<section id="about" className="sec alt about"><img src="images/decor.jpg" alt="Elegant event decor"/><div><p className="eyebrow">About Triangle Event</p><h2>One Team for Your Whole Celebration</h2><p>Triangle Event Management, Ahmedabad, is led by Yash Panchal. Instead of chasing separate vendors for decor, food, music and photography, you get one responsible team that plans the flow and manages the day.</p>
<ul>{['Weddings, sangeet, haldi & reception','Corporate events, launches & conferences','Birthdays, anniversaries & baby showers','Decor, catering, DJ & photography coordination'].map(x=><li key={x}><Ic n="check"/> {x}</li>)}</ul></div></section>

<section id="contact" className="sec visit"><div><p className="eyebrow">Contact</p><h2>Let Us Plan Your Event</h2>
<p><Ic n="users"/> Yash Panchal — Triangle Event Management</p>
<p><Ic n="pin"/> Ahmedabad, Gujarat</p>
<p><Ic n="phone"/> Call / WhatsApp: <a href={'tel:+91'+PHONE} style={{fontWeight:600}}>+91 {PHONE}</a></p>
<div className="heroBtns"><a className="btn big waBtn" href={wa} target="_blank" rel="noreferrer"><Ic n="wa"/> Chat on WhatsApp</a><button className="btn ghost big" onClick={()=>setBook({type:'Wedding'})}>Send Enquiry</button></div></div><img src="images/confetti.jpg" alt="Celebration confetti"/></section>

<footer><b>Triangle Event Management</b><span>Weddings • Corporate • Birthdays • Decor • Catering Coordination</span><span>Ahmedabad • +91 {PHONE}</span><a href="#/admin">Admin Panel Demo →</a><small>Demo website • Prices illustrative</small></footer>
<a className="waFloat" href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Ic n="wa"/></a>
<nav className="mobNav"><a href="#/"><Ic n="home"/>Home</a><a href="#packages"><Ic n="gift"/>Packages</a><button onClick={()=>setBook({type:'Wedding'})}><Ic n="cal"/>Enquire</button><a href="#gallery"><Ic n="grid"/>Gallery</a><a href="#/admin"><Ic n="chart"/>Admin</a></nav>
{book&&<EnquiryModal init={book} pkgs={pkgs} close={()=>setBook(null)} done={b=>setEnq([b,...enq])}/>}
</div>}
function EnquiryModal({init,pkgs,close,done}){
const[step,setStep]=useState(1);const[type,setType]=useState(init.type||'Wedding');const[pkg,setPkg]=useState(init.package||'');
const[date,setDate]=useState(new Date(Date.now()+30*864e5).toISOString().slice(0,10));const[guests,setGuests]=useState(200);
const[budget,setBudget]=useState(budgets[2]);const[name,setName]=useState('');const[phone,setPhone]=useState('');const[note,setNote]=useState('');
const[err,setErr]=useState('');const[sent,setSent]=useState(null);
const match=pkgs.find(p=>p.name==pkg);
const submit=()=>{if(name.trim().length<2)return setErr('Please enter your name');if(!/^[6-9]\d{9}$/.test(phone))return setErr('Please enter a valid 10-digit mobile number');
const b={id:'ENQ'+Math.floor(2000+Math.random()*8000),name,phone,type,package:pkg||'Custom / Not decided',price:match?match.price:0,date:new Date().toISOString().slice(0,10),eventDate:date,guests,budget,note,status:'New'};
done(b);setSent(b)};
if(sent)return<div className="overlay" onClick={close}><div className="modal" onClick={e=>e.stopPropagation()}><button className="x" onClick={close}>×</button>
<div className="doneBox"><Ic n="check"/><h3 style={{margin:'10px 0 6px'}}>Enquiry Received!</h3>
<p style={{color:'#4d6b66',lineHeight:1.65}}>Thank you, {sent.name.split(' ')[0]}. Your {sent.type.toLowerCase()} enquiry for <b>{sent.eventDate}</b> ({sent.guests} guests) is saved. Yash will contact you on <b>{sent.phone}</b> to discuss your quotation.</p>
<div className="detailRows" style={{textAlign:'left',marginTop:14}}><div><span>Enquiry ID</span><b>{sent.id}</b></div><div><span>Event</span><b>{sent.type} • {sent.package}</b></div><div><span>Budget</span><b>{sent.budget}</b></div></div>
<a className="btn big full waBtn" href={waMsg(`Hello Triangle Event, I just sent an enquiry (${sent.id}) for a ${sent.type} on ${sent.eventDate}, ${sent.guests} guests, budget ${sent.budget}.`)} target="_blank" rel="noreferrer"><Ic n="wa"/> Continue on WhatsApp</a>
<button className="btn ghost big full" style={{marginTop:10}} onClick={close}>Done</button></div></div></div>;
return<div className="overlay" onClick={close}><div className="modal" onClick={e=>e.stopPropagation()}><button className="x" onClick={close}>×</button>
<h3><Ic n="cal"/> Plan Your Event</h3>
<div className="steps">{[1,2,3].map(i=><i key={i} className={step>=i?'on':''}/>)}</div>
<p className="stepLbl">Step {step} of 3 — {step==1?'Event type':step==2?'Date, guests & budget':'Your details'}</p>
{step==1&&<><label>What are you celebrating?</label><div className="typeGrid">{types.map(t=><button key={t[0]} className={type==t[0]?'on':''} onClick={()=>setType(t[0])}><Ic n={t[1]}/>{t[0]}</button>)}</div>
<label>Interested package (optional)</label><select value={pkg} onChange={e=>setPkg(e.target.value)}><option value="">Custom / Not decided yet</option>{pkgs.map(p=><option key={p.id} value={p.name}>{p.name} — from {inr(p.price)}</option>)}</select>
<button className="btn big full" style={{marginTop:20}} onClick={()=>setStep(2)}>Continue →</button></>}
{step==2&&<><label>Event date</label><input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)}/>
<label>Expected guests</label><div className="guestRow"><button onClick={()=>setGuests(Math.max(20,guests-50))}>−</button><b>{guests} guests</b><button onClick={()=>setGuests(Math.min(2000,guests+50))}>+</button></div>
<label>Your budget range</label><div className="slots">{budgets.map(b=><button key={b} className={budget==b?'on':''} onClick={()=>setBudget(b)}>{b}</button>)}</div>
<div style={{display:'flex',gap:10,marginTop:20}}><button className="btn ghost big" style={{flex:1}} onClick={()=>setStep(1)}>← Back</button><button className="btn big" style={{flex:2}} onClick={()=>setStep(3)}>Continue →</button></div></>}
{step==3&&<><label>Your name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Amit Patel"/>
<label>Mobile / WhatsApp number</label><input value={phone} maxLength="10" inputMode="numeric" onChange={e=>setPhone(e.target.value.replace(/\D/g,''))} placeholder="10-digit number"/>
<label>Anything we should know? (venue, theme…)</label><textarea rows="3" value={note} onChange={e=>setNote(e.target.value)} placeholder="Optional"/>
{err&&<p className="err">{err}</p>}
<div className="sum"><span>{type} • {date} • {guests} guests</span><b>{budget}</b></div>
<div style={{display:'flex',gap:10}}><button className="btn ghost big" style={{flex:1}} onClick={()=>setStep(2)}>← Back</button><button className="btn big" style={{flex:2}} onClick={submit}>Send Enquiry ✓</button></div>
<small>No payment now. We will call/WhatsApp you with availability and a quotation.</small></>}
</div></div>}
const FLOW=['New','Contacted','Quoted','Confirmed','Completed','Cancelled'];
function Admin({enq,setEnq,pkgs,setPkgs,show}){
const[tab,setTab]=useState('Dashboard');const[days,setDays]=useState(7);const[q,setQ]=useState('');const[detail,setDetail]=useState(null);const[fStatus,setFStatus]=useState('All');
const confirmed=enq.filter(b=>['Confirmed','Completed'].includes(b.status));
const revenue=confirmed.reduce((a,b)=>a+(b.price||0),0);
const chart=useMemo(()=>Array.from({length:days},(_,i)=>{const d=new Date(Date.now()-(days-1-i)*864e5).toISOString().slice(0,10);return{d:d.slice(5),v:enq.filter(b=>b.date==d&&['Confirmed','Completed'].includes(b.status)).reduce((a,b)=>a+(b.price||0),0),n:enq.filter(b=>b.date==d).length}}),[enq,days]);
const max=Math.max(...chart.map(c=>c.v),1);
const top=pkgs.map(s=>({...s,n:enq.filter(b=>b.package==s.name).length,rev:enq.filter(b=>b.package==s.name&&['Confirmed','Completed'].includes(b.status)).reduce((a,b)=>a+(b.price||0),0)})).sort((a,b)=>b.rev-a.rev);
const customers=[...new Map(enq.map(b=>[b.name,b])).values()].map(c=>({...c,n:enq.filter(b=>b.name==c.name).length,spent:enq.filter(b=>b.name==c.name&&['Confirmed','Completed'].includes(b.status)).reduce((a,b)=>a+(b.price||0),0)})).sort((a,b)=>b.spent-a.spent);
const setStatus=(id,st)=>{setEnq(enq.map(b=>b.id==id?{...b,status:st}:b));setDetail(d=>d&&d.id==id?{...d,status:st}:d);show('Enquiry marked '+st)};
const nextOf=st=>FLOW[Math.min(FLOW.indexOf(st)+1,4)];
const list=enq.filter(b=>(fStatus=='All'||b.status==fStatus)&&(b.name+b.type+b.package+b.id).toLowerCase().includes(q.toLowerCase()));
const Row=({b})=><div className="row"><div className="lv"><span>Customer</span><b>{b.name}</b></div><div className="lv"><span>Event</span><b>{b.type} • {b.guests} guests</b></div><div className="lv"><span>Event Date</span><b>{b.eventDate}</b></div><div className="lv"><span>Budget</span><b>{b.budget}</b></div><div className="lv"><span>Status</span><em className={b.status}>{b.status}</em></div><div className="lv"><span>Action</span><span className="acts"><button onClick={()=>setDetail(b)}>View</button>{!['Completed','Cancelled'].includes(b.status)&&<button onClick={()=>setStatus(b.id,nextOf(b.status))}>{nextOf(b.status)} →</button>}</span></div></div>;
return<div className="admin"><aside><a className="logo" href="#/"><Ic n="tri" c="tri"/> Triangle <span>Event</span></a><small>Admin Panel Demo — Yash Panchal</small>
{['Dashboard','Enquiries','Packages','Customers','Insights'].map(t=><button key={t} className={tab==t?'on':''} onClick={()=>setTab(t)}>{t}{t=='Enquiries'&&enq.some(b=>b.status=='New')?' ('+enq.filter(b=>b.status=='New').length+' new)':''}</button>)}<a className="back" href="#/">← View Website</a></aside>
<main><h1>{tab}</h1>
{tab=='Dashboard'&&<><div className="kpis">{[['Confirmed Revenue',inr(revenue)],['Total Enquiries',enq.length],['New Enquiries',enq.filter(b=>b.status=='New').length],['Confirmed Events',confirmed.length],['Avg Event Value',inr(Math.round(revenue/Math.max(confirmed.length,1)))],['Customers',customers.length]].map(k=><div key={k[0]}><span>{k[0]}</span><b>{k[1]}</b></div>)}</div>
<div className="panel"><div className="pHead"><h3><Ic n="chart"/> Revenue Chart</h3><div className="chips">{[7,30].map(d=><button key={d} className={days==d?'on':''} onClick={()=>setDays(d)}>{d} Days</button>)}</div></div>
<div className="chart">{chart.map(c=><div key={c.d} title={c.d+' '+inr(c.v)}><i style={{height:Math.max(c.v/max*100,3)+'%'}}/><span>{days==7?c.d:''}</span></div>)}</div></div>
<div className="panel"><h3>Top Packages by Revenue</h3>{top.slice(0,5).map(s=><div className="row" key={s.id}><div className="lv"><span>Package</span><b>{s.name}</b></div><div className="lv"><span>Enquiries</span><b>{s.n}</b></div><div className="lv"><span>Revenue</span><b>{inr(s.rev)}</b></div><div className="bar"><i style={{width:(s.rev/Math.max(top[0].rev,1)*100)+'%'}}/></div></div>)}</div>
<div className="panel"><h3>Latest Enquiries</h3>{enq.slice(0,6).map(b=><Row key={b.id} b={b}/>)}</div></>}
{tab=='Enquiries'&&<div className="panel"><input className="search" placeholder="Search name, event type or ID..." value={q} onChange={e=>setQ(e.target.value)}/>
<div className="chips" style={{justifyContent:'flex-start',margin:'4px 0 16px'}}>{['All',...FLOW].map(s=><button key={s} className={fStatus==s?'on':''} onClick={()=>setFStatus(s)}>{s}</button>)}</div>
{list.length?list.map(b=><Row key={b.id} b={b}/>):<p className="note">No enquiries match this filter.</p>}</div>}
{tab=='Packages'&&<div className="panel">{pkgs.map(s=><div className="row" key={s.id}><div className="lv"><span>Package</span><b>{s.name}</b></div><div className="lv"><span>Category</span><b>{s.cat} • {s.guests}</b></div><div className="lv"><span>Price ₹</span><input className="mini" type="number" value={s.price} onChange={e=>setPkgs(pkgs.map(x=>x.id==s.id?{...x,price:+e.target.value}:x))}/></div><div className="lv"><span>Action</span><span className="acts"><button onClick={()=>{setPkgs(pkgs.filter(x=>x.id!=s.id));show('Package deleted')}}>Delete</button></span></div></div>)}
<p className="note">Change a package price here and it updates on the website instantly.</p></div>}
{tab=='Customers'&&<div className="panel">{customers.map(c=><div className="row" key={c.name}><div className="lv"><span>Customer</span><b>{c.name}</b></div><div className="lv"><span>Phone</span><b>{c.phone||'—'}</b></div><div className="lv"><span>Enquiries</span><b>{c.n}{c.n>1?' ★ Repeat':''}</b></div><div className="lv"><span>Confirmed Value</span><b>{inr(c.spent)}</b></div></div>)}</div>}
{tab=='Insights'&&<><div className="panel"><h3>Best Selling Package</h3><p className="big2">{top[0].name} — {inr(top[0].rev)} confirmed revenue</p>
<h3>Enquiry to Confirmation</h3><p className="big2">{Math.round(confirmed.length/Math.max(enq.length,1)*100)}% of enquiries become confirmed events</p>
<h3>New Enquiries Waiting</h3><p className="big2">{enq.filter(b=>b.status=='New').length} — reply fast, event dates get booked by whoever responds first</p></div>
<div className="panel grow"><h3>How This Website Helps Your Business Grow</h3><div className="grid3">{[['Enquiries While You Sleep','Couples plan at night. Your website collects date, guests and budget 24×7 — you wake up to ready enquiries.'],['Budget Known Before the Call','Every enquiry arrives with a budget range, so you quote right and waste no time.'],['No Date Double-Booked','All event dates in one dashboard — see clashes before you commit.'],['Premium Image, Premium Price','A professional website with packages and gallery lets you charge confidently.'],['WhatsApp in One Tap','Interested visitors chat instantly instead of searching for your number.'],['Decisions Backed by Data','See which packages bring revenue and push those in your marketing.']].map(g=><div key={g[0]}><Ic n="spark"/><b>{g[0]}</b><p>{g[1]}</p></div>)}</div></div></>}
{detail&&<div className="overlay" onClick={()=>setDetail(null)}><div className="modal detailModal" onClick={e=>e.stopPropagation()}><button className="x" onClick={()=>setDetail(null)}>×</button><h3>Enquiry {detail.id}</h3><div className="detailRows"><div><span>Customer</span><b>{detail.name}</b></div><div><span>Mobile</span><b>{detail.phone||'—'}</b></div><div><span>Event Type</span><b>{detail.type}</b></div><div><span>Package</span><b>{detail.package}</b></div><div><span>Event Date</span><b>{detail.eventDate}</b></div><div><span>Guests</span><b>{detail.guests}</b></div><div><span>Budget</span><b>{detail.budget}</b></div>{detail.price>0&&<div><span>Package Price</span><b>{inr(detail.price)}</b></div>}{detail.note&&<div><span>Note</span><b>{detail.note}</b></div>}<div><span>Status</span><em className={detail.status}>{detail.status}</em></div></div>
<label style={{fontSize:13,fontWeight:600,color:'#4d6b66'}}>Move status</label><div className="slots" style={{margin:'8px 0 16px'}}>{FLOW.map(s=><button key={s} className={detail.status==s?'on':''} onClick={()=>setStatus(detail.id,s)}>{s}</button>)}</div>
<div className="detailBtns">{detail.phone&&<a className="btn big waBtn" href={waMsg('Hello '+detail.name.split(' ')[0]+', this is Yash from Triangle Event Management regarding your '+detail.type+' enquiry for '+detail.eventDate+'.')} target="_blank" rel="noreferrer"><Ic n="wa"/> WhatsApp Customer</a>}<button className="btn ghost big" onClick={()=>setDetail(null)}>Close</button></div></div></div>}
</main></div>}
createRoot(document.getElementById('root')).render(<App/>);
