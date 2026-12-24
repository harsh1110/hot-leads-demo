import React,{useState,useEffect,useMemo} from 'react';import{createRoot}from'react-dom/client';import'./style.css';import'./responsive.css';
const PHONE='9429447209';
const wa=msg=>`https://wa.me/91${PHONE}?text=${encodeURIComponent(msg||'Hello Bhavika Makeup Studio, I would like to enquire about makeup / academy courses.')}`;
const I={spark:<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>,cal:<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,clock:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>,heart:<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.7-8 11-8 11z"/></svg>,shield:<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>,pin:<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>,phone:<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 005 5L15 12l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/></svg>,check:<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>,gift:<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13"/><path d="M12 8v13M3 12h18M12 8a3 3 0 110-6c2 0 2 3 0 6zm0 0a3 3 0 100-6c-2 0-2 3 0 6z"/></svg>,chart:<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>,menu:<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>,home:<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>,grid:<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,book:<svg viewBox="0 0 24 24"><path d="M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zm0 0a2 2 0 002 2h13"/></svg>,brush:<svg viewBox="0 0 24 24"><path d="M18 3l3 3-9 9H9v-3zM9 12c-3 1-5 4-5 9 5 0 8-2 9-5"/></svg>,wa:<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z"/><path d="M8.5 8.5c.5 3.5 3.5 6.5 7 7l1.5-2-3-1.5-1 .8a8 8 0 01-2.3-2.3l.8-1L10 6.5z"/></svg>};
const Ic=({n,c})=> <span className={"ic "+(c||"")}>{I[n]}</span>;
const services=[
{id:1,name:'Bridal Makeup',cat:'Bridal',price:15000,mrp:20000,time:150,img:'images/bridal.jpg',desc:'Timeless bridal glam with hairstyling and draping for your big day.',pop:1},
{id:2,name:'Party Makeup',cat:'Party',price:3500,mrp:5000,time:75,img:'images/party.jpg',desc:'Elegant, radiant party look tailored to your outfit and occasion.',pop:1},
{id:3,name:'Engagement Makeup',cat:'Bridal',price:8000,mrp:11000,time:120,img:'images/engagement.jpg',desc:'Soft, radiant elegance for your engagement celebration.'},
{id:4,name:'HD Makeup',cat:'HD & Airbrush',price:6000,mrp:8000,time:90,img:'images/hd.jpg',desc:'Flawless high-definition finish that looks perfect in photos.'},
{id:5,name:'Airbrush Makeup',cat:'HD & Airbrush',price:18000,mrp:24000,time:150,img:'images/airbrush.jpg',desc:'Lightweight, long-wear airbrush finish for bridal perfection.',pop:1},
{id:6,name:'Hairstyling',cat:'Hair',price:2500,mrp:3500,time:60,img:'images/hair.jpg',desc:'Bridal buns, soft curls, braids and elegant party hairstyles.'},
{id:7,name:'Saree Draping',cat:'Bridal',price:1000,mrp:1500,time:30,img:'images/saree.jpg',desc:'Neat, secure draping in classic and modern styles.'},
{id:8,name:'Makeup Trial',cat:'Party',price:1500,mrp:2000,time:60,img:'images/trial.jpg',desc:'Try your bridal look in advance and finalise it with confidence.'}];
const courses=[
{id:1,name:'Self-Makeup Masterclass',cat:'Masterclass',price:4999,mrp:7999,dur:'2 Days',img:'images/trial.jpg',desc:'Learn your own everyday-to-party look: base, eyes, lips and glow — with products you already own.',pop:1,points:['Personalised shade & product guidance','Day, party and festive looks','Hands-on practice with feedback']},
{id:2,name:'Professional Makeup Artist Course',cat:'Professional',price:35000,mrp:45000,dur:'4 Weeks',img:'images/kit.jpg',desc:'Complete training to start working as a makeup artist — theory, practice and client handling.',points:['HD and airbrush techniques','Bridal, party and reception looks','Portfolio and client practice']},
{id:3,name:'Bridal Makeup Course',cat:'Professional',price:25000,mrp:32000,dur:'2 Weeks',img:'images/bridal.jpg',desc:'Specialise in bridal looks for every function, from haldi glow to reception glam.',points:['Traditional and modern bridal looks','Hairstyling and draping included','Long-wear, photo-ready finish']},
{id:4,name:'Hairstyling Course',cat:'Hair',price:12000,mrp:16000,dur:'1 Week',img:'images/hair.jpg',desc:'Master buns, curls, braids and bridal hairstyles that stay in place all day.',points:['Bridal and party hairstyles','Hair prep and product knowledge','Practice on live models']}];
const gallery=[['Bridal Glam','images/bridal.jpg'],['Party Glow','images/party.jpg'],['Engagement Elegance','images/engagement.jpg'],['Airbrush Finish','images/airbrush.jpg'],['Reception Look','images/reception.jpg'],['The Studio Kit','images/kit.jpg']];
const seedBookings=Array.from({length:28},(_,i)=>{const isCourse=i%5==4;const item=isCourse?courses[i%4]:services[i%8];
return{id:(isCourse?'ENQ':'BK')+(1001+i),kind:isCourse?'Enquiry':'Booking',name:['Priya','Kajal','Riya','Neha','Simran','Anjali','Meera','Divya'][i%8]+' '+['S.','M.','P.','K.'][i%4],service:item.name,price:item.price,date:new Date(Date.now()-(i%14)*864e5).toISOString().slice(0,10),time:['9:00 AM','11:00 AM','1:00 PM','3:00 PM','5:00 PM','7:00 PM'][i%6],status:i<2?'Pending':i<5?'Confirmed':i%8==0?'Cancelled':'Completed'}});
function useLS(k,d){const[v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}});useEffect(()=>localStorage.setItem(k,JSON.stringify(v)),[k,v]);return[v,s]}
function App(){
const[route,setRoute]=useState(location.hash||'#/');useEffect(()=>{const f=()=>setRoute(location.hash||'#/');addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);useEffect(()=>{if(route.startsWith('#/admin'))window.scrollTo({top:0,behavior:'instant'})},[route]);
const[bookings,setBookings]=useLS('bhavika-bookings',seedBookings);const[svc,setSvc]=useLS('bhavika-services',services);const[crs,setCrs]=useLS('bhavika-courses',courses);
const[toast,setToast]=useState('');const show=t=>{setToast(t);setTimeout(()=>setToast(''),3000)};
if(route.startsWith('#/admin'))return<><Admin bookings={bookings} setBookings={setBookings} svc={svc} setSvc={setSvc} crs={crs} setCrs={setCrs} show={show}/>{toast&&<div className="toast">{toast}</div>}</>;
return<><Site svc={svc} crs={crs} bookings={bookings} setBookings={setBookings} show={show}/>{toast&&<div className="toast">{toast}</div>}</>}
function Site({svc,crs,bookings,setBookings,show}){
const[cat,setCat]=useState('All');const[menu,setMenu]=useState(false);const[book,setBook]=useState(null);const[enrol,setEnrol]=useState(null);
const cats=['All',...new Set(svc.map(s=>s.cat))];const list=cat=='All'?svc:svc.filter(s=>s.cat==cat);
const add=b=>{setBookings([b,...bookings]);setBook(null);setEnrol(null);show(b.kind=='Enquiry'?'Enquiry sent ✓ We will confirm on WhatsApp':'Booking request sent ✓ We will confirm shortly')};
return<div>
<div className="top">✦ Ahmedabad • Bridal &amp; Party Makeup • Academy • Open 24 Hours ✦</div>
<header><a className="logo" href="#/"><span className="logoMark">B</span><span className="logoName">Bhavika <span>Makeup Studio</span></span></a>
<nav className={'main-nav'+(menu?' open':'')} onClick={()=>setMenu(false)}><a href="#services">Services</a><a href="#academy">Academy</a><a href="#gallery">Gallery</a><a href="#about">About</a><a href="#visit">Visit Us</a><a href="#/admin">Admin Demo</a></nav>
<div className="hact"><button className="btn small" onClick={()=>setBook(svc[0])}><Ic n="cal"/> Book Now</button><button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>{menu?<span className="burger-x">✕</span>:<Ic n="menu"/>}</button></div></header>

<section className="hero"><div className="heroTxt"><p className="eyebrow">Bridal &amp; Party Makeup Studio • Academy</p><h1>Radiance for<br/>Your <em>Big Day</em></h1><p>Bridal and party makeup in Ahmedabad, crafted to enhance your natural beauty with a flawless, long-lasting finish for every celebration. Learn the art yourself at our academy.</p>
<div className="heroBtns"><button className="btn big" onClick={()=>setBook(svc[0])}><Ic n="cal"/> Book an Appointment</button><a className="btn ghost big" href="#academy">Explore Academy</a></div>
<div className="stats"><div><b>24 Hours</b><span>Studio Open</span></div><div><b>HD &amp; Airbrush</b><span>Makeup Available</span></div><div><b>Academy</b><span>Courses &amp; Masterclass</span></div></div></div>
<div className="heroImg"><img src="images/hero.jpg" alt="Bridal makeup by Bhavika Makeup Studio"/><div className="floatCard"><Ic n="heart"/><div><b>Bridal Makeup</b><span>Starting at ₹{(svc[0]?.price||15000).toLocaleString('en-IN')} • Open 24 hours</span></div></div></div></section>

<section className="perks">{[['clock','Open 24 Hours','Book a slot any time, day or night'],['spark','HD & Airbrush','Flawless, long-wear finish'],['brush','Personalised Looks','Designed around your features & outfit'],['book','Makeup Academy','Self-makeup to professional courses']].map(p=><div key={p[1]}><Ic n={p[0]}/><b>{p[1]}</b><span>{p[2]}</span></div>)}</section>

<section id="services" className="sec"><p className="eyebrow center">— Our Services —</p><h2>Services &amp; Prices</h2><p className="sub">Demo prices are illustrative. Your final price will be confirmed on WhatsApp based on the look you choose.</p>
<div className="chips">{cats.map(c=><button key={c} className={cat==c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
<div className="grid">{list.map(s=><article className="card" key={s.id}><div className="cardImg"><img src={s.img} alt={s.name}/>{s.pop&&<span className="badge">Most Loved</span>}<span className="off">{Math.round((1-s.price/s.mrp)*100)}% OFF</span></div>
<div className="cardBody"><span className="cat">{s.cat}</span><h3>{s.name}</h3><p>{s.desc}</p><div className="meta"><span><Ic n="clock"/> {s.time} min</span><span>Open 24 hours</span></div>
<div className="priceRow"><div><b>₹{s.price.toLocaleString('en-IN')}</b> <s>₹{s.mrp.toLocaleString('en-IN')}</s></div><button className="btn small" onClick={()=>setBook(s)}>Book</button></div></div></article>)}</div></section>

<section id="academy" className="sec alt"><p className="eyebrow center">— Bhavika Makeup Academy —</p><h2>Learn Makeup With Us</h2><p className="sub">From a self-makeup masterclass to a full professional course. Demo fees are illustrative — enquire for the next batch and exact fees.</p>
<div className="grid courses">{crs.map(c=><article className="card" key={c.id}><div className="cardImg"><img src={c.img} alt={c.name}/>{c.pop&&<span className="badge">Flagship</span>}<span className="off">{c.dur}</span></div>
<div className="cardBody"><span className="cat">{c.cat}</span><h3>{c.name}</h3><p>{c.desc}</p>
<ul className="coursePoints">{(c.points||[]).map(x=><li key={x}><Ic n="check"/> {x}</li>)}</ul>
<div className="priceRow"><div><b>₹{c.price.toLocaleString('en-IN')}</b> <s>₹{c.mrp.toLocaleString('en-IN')}</s></div><button className="btn small" onClick={()=>setEnrol(c)}>Enrol</button></div></div></article>)}</div></section>

<section id="gallery" className="sec"><p className="eyebrow center">— Gallery —</p><h2>Signature Looks</h2><div className="gal">{gallery.map(g=><figure key={g[0]}><img src={g[1]} alt={g[0]}/><figcaption>{g[0]}</figcaption></figure>)}</div></section>

<section className="sec alt"><div className="offer"><div><p className="eyebrow">The Bhavika Touch</p><h2>Your Look, <em>Perfected</em></h2><p>Personalised makeup that feels like you — on your most important days. The studio is open 24 hours, so early-morning bridal slots are never a worry.</p><div className="heroBtns"><button className="btn big light" onClick={()=>setBook(svc[0])}>Book Your Date</button><a className="btn ghost big lightGhost" href={wa()} target="_blank" rel="noreferrer"><Ic n="wa"/> WhatsApp Us</a></div></div><img src="images/studio.jpg" alt="Makeup application at the studio"/></div></section>

<section id="about" className="sec about"><img src="images/kit.jpg" alt="Premium makeup kit"/><div><p className="eyebrow">About Studio</p><h2>Premium Studio, Personal Care</h2><p>Bhavika Makeup Studio creates a custom look for every client — bridal, engagement, reception or party — and teaches the same art at its academy, from self-makeup to professional training.</p>
<ul>{['Bridal, party, HD and airbrush makeup','Hairstyling and saree draping','Academy courses incl. Self-Makeup Masterclass','Studio open 24 hours in Ahmedabad'].map(x=><li key={x}><Ic n="check"/> {x}</li>)}</ul></div></section>

<section id="visit" className="sec alt visit"><div><p className="eyebrow">Visit Us</p><h2>Studio Information</h2>
<p><Ic n="pin"/> Bhavika Makeup Studio, Ahmedabad, Gujarat</p>
<p><Ic n="clock"/> Open 24 Hours — every day</p>
<p><Ic n="phone"/> Call / WhatsApp: <a className="phoneLink" href={`tel:+91${PHONE}`}>+91 {PHONE}</a></p>
<div className="heroBtns"><a className="btn big" href={wa()} target="_blank" rel="noreferrer"><Ic n="wa"/> Chat on WhatsApp</a><a className="btn ghost big" href={`tel:+91${PHONE}`}><Ic n="phone"/> Call Now</a></div></div><img src="images/party.jpg" alt="Party makeup look"/></section>

<footer><b>Bhavika Makeup Studio</b><span>Bridal &amp; Party Makeup • Academy • Ahmedabad • Open 24 Hours</span><a href="#/admin">Admin Panel Demo →</a><small>Demo website • Prices illustrative</small></footer>
<a className="waFloat" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Ic n="wa"/></a>
<nav className="mobNav"><a href="#/"><Ic n="home"/>Home</a><a href="#services"><Ic n="spark"/>Services</a><button onClick={()=>setBook(svc[0])}><Ic n="cal"/>Book</button><a href="#academy"><Ic n="book"/>Academy</a><a href="#/admin"><Ic n="chart"/>Admin</a></nav>
{book&&<BookModal s={book} svc={svc} close={()=>setBook(null)} done={add}/>}
{enrol&&<EnrolModal c={enrol} crs={crs} close={()=>setEnrol(null)} done={add}/>}
</div>}
function useForm(){const[name,setName]=useState('');const[phone,setPhone]=useState('');const[err,setErr]=useState('');
const valid=()=>{if(name.trim().length<2){setErr('Please enter your name');return false}if(!/^[6-9]\d{9}$/.test(phone)){setErr('Please enter a valid 10-digit mobile number');return false}return true};
return{name,setName,phone,setPhone,err,valid}}
function BookModal({s,svc,close,done}){
const[sel,setSel]=useState(s.id);const[date,setDate]=useState(new Date(Date.now()+864e5).toISOString().slice(0,10));const[time,setTime]=useState('11:00 AM');const f=useForm();
const cur=svc.find(x=>x.id==sel)||svc[0];const times=['6:00 AM','8:00 AM','10:00 AM','12:00 PM','2:00 PM','4:00 PM','6:00 PM','8:00 PM'];
const submit=()=>{if(!f.valid())return;done({id:'BK'+Math.floor(1000+Math.random()*9000),kind:'Booking',name:f.name,phone:f.phone,service:cur.name,price:cur.price,date,time,status:'Pending'})};
return<div className="overlay" onClick={close}><div className="modal" onClick={e=>e.stopPropagation()}><button className="x" onClick={close}>×</button>
<h3><Ic n="cal"/> Book an Appointment</h3><label>Service</label><select value={sel} onChange={e=>setSel(+e.target.value)}>{svc.map(x=><option key={x.id} value={x.id}>{x.name} — ₹{x.price.toLocaleString('en-IN')}</option>)}</select>
<label>Date</label><input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)}/>
<label>Time Slot <span className="hint">(studio open 24 hours)</span></label><div className="slots">{times.map(t=><button key={t} className={time==t?'on':''} onClick={()=>setTime(t)}>{t}</button>)}</div>
<label>Your Name</label><input value={f.name} onChange={e=>f.setName(e.target.value)} placeholder="e.g. Priya Shah"/>
<label>Mobile Number</label><input value={f.phone} maxLength="10" inputMode="numeric" onChange={e=>f.setPhone(e.target.value.replace(/\D/g,''))} placeholder="10-digit number"/>
{f.err&&<p className="err">{f.err}</p>}<div className="sum"><span>{cur.name} • {cur.time} min</span><b>₹{cur.price.toLocaleString('en-IN')}</b></div>
<button className="btn big full" onClick={submit}>Send Booking Request</button>
<a className="btn ghost big full waAlt" href={wa(`Hello Bhavika Makeup Studio, I want to book ${cur.name} on ${date} at ${time}.`)} target="_blank" rel="noreferrer"><Ic n="wa"/> Or Book on WhatsApp</a>
<small>We confirm every booking personally. If an advance is required, we will confirm it on WhatsApp.</small></div></div>}
function EnrolModal({c,crs,close,done}){
const[sel,setSel]=useState(c.id);const[date,setDate]=useState(new Date(Date.now()+7*864e5).toISOString().slice(0,10));const f=useForm();
const cur=crs.find(x=>x.id==sel)||crs[0];
const submit=()=>{if(!f.valid())return;done({id:'ENQ'+Math.floor(1000+Math.random()*9000),kind:'Enquiry',name:f.name,phone:f.phone,service:cur.name,price:cur.price,date,time:'Academy Enquiry',status:'Pending'})};
return<div className="overlay" onClick={close}><div className="modal" onClick={e=>e.stopPropagation()}><button className="x" onClick={close}>×</button>
<h3><Ic n="book"/> Enrol Enquiry</h3><label>Course</label><select value={sel} onChange={e=>setSel(+e.target.value)}>{crs.map(x=><option key={x.id} value={x.id}>{x.name} — {x.dur}</option>)}</select>
<label>Preferred Start Date</label><input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)}/>
<label>Your Name</label><input value={f.name} onChange={e=>f.setName(e.target.value)} placeholder="e.g. Priya Shah"/>
<label>Mobile Number</label><input value={f.phone} maxLength="10" inputMode="numeric" onChange={e=>f.setPhone(e.target.value.replace(/\D/g,''))} placeholder="10-digit number"/>
{f.err&&<p className="err">{f.err}</p>}<div className="sum"><span>{cur.name} • {cur.dur}</span><b>₹{cur.price.toLocaleString('en-IN')}</b></div>
<button className="btn big full" onClick={submit}>Send Enrol Enquiry</button>
<a className="btn ghost big full waAlt" href={wa(`Hello Bhavika Makeup Studio, I want to enquire about the ${cur.name}.`)} target="_blank" rel="noreferrer"><Ic n="wa"/> Or Enquire on WhatsApp</a>
<small>Demo fee is illustrative. We will confirm the next batch, timing and exact fee on WhatsApp.</small></div></div>}
function Admin({bookings,setBookings,svc,setSvc,crs,setCrs,show}){
const[tab,setTab]=useState('Dashboard');useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[]);const[days,setDays]=useState(7);const[q,setQ]=useState('');const[detail,setDetail]=useState(null);
const done=bookings.filter(b=>b.status=='Completed');const revenue=done.reduce((a,b)=>a+b.price,0);
const pending=bookings.filter(b=>b.status=='Pending');const enquiries=bookings.filter(b=>b.kind=='Enquiry');
const chart=useMemo(()=>Array.from({length:days},(_,i)=>{const d=new Date(Date.now()-(days-1-i)*864e5).toISOString().slice(0,10);return{d:d.slice(5),v:bookings.filter(b=>b.date==d&&b.status=='Completed').reduce((a,b)=>a+b.price,0)}}),[bookings,days]);
const max=Math.max(...chart.map(c=>c.v),1);
const allItems=[...svc,...crs];
const top=allItems.map(s=>({...s,n:bookings.filter(b=>b.service==s.name).length,rev:bookings.filter(b=>b.service==s.name&&b.status=='Completed').reduce((a,b)=>a+b.price,0)})).sort((a,b)=>b.rev-a.rev);
const customers=[...new Map(bookings.map(b=>[b.name,b])).values()].map(c=>({...c,n:bookings.filter(b=>b.name==c.name).length,spent:bookings.filter(b=>b.name==c.name&&b.status=='Completed').reduce((a,b)=>a+b.price,0)})).sort((a,b)=>b.spent-a.spent);
const setStatus=(id,st)=>{setBookings(bookings.map(b=>b.id==id?{...b,status:st}:b));show(st=='Confirmed'?'Confirmed ✓ Customer can be informed on WhatsApp':'Marked '+st)};
const actions=b=><span className="acts"><button onClick={()=>setDetail(b)}>View</button>{b.status=='Pending'&&<button onClick={()=>setStatus(b.id,'Confirmed')}>Confirm</button>}{(b.status=='Pending'||b.status=='Confirmed')&&<><button onClick={()=>setStatus(b.id,'Completed')}>Complete</button><button onClick={()=>setStatus(b.id,'Cancelled')}>Cancel</button></>}</span>;
const editList=(items,setItems,label)=> <div className="panel">{items.map(s=><div className="row" key={s.id}><div className="lv"><span>{label}</span><b>{s.name}</b></div><div className="lv"><span>Category</span><b>{s.cat}{s.time?' • '+s.time+' min':''}{s.dur?' • '+s.dur:''}</b></div><div className="lv"><span>Price ₹</span><input className="mini" type="number" value={s.price} onChange={e=>setItems(items.map(x=>x.id==s.id?{...x,price:+e.target.value}:x))}/></div><div className="lv"><span>Action</span><span className="acts"><button onClick={()=>{setItems(items.filter(x=>x.id!=s.id));show(label+' deleted')}}>Delete</button></span></div></div>)}
<p className="note">Change a price here and it updates on the website instantly.</p></div>;
return<div className="admin"><aside><a className="logo" href="#/"><span className="logoMark">B</span><span className="logoName">Bhavika <span>Studio</span></span></a><small>Admin Panel Demo • Open 24 Hours</small>
{['Dashboard','Bookings','Services','Courses','Customers','Insights'].map(t=><button key={t} className={tab==t?'on':''} onClick={()=>{setTab(t);window.scrollTo({top:0,behavior:'instant'})}}>{t}{t=='Bookings'&&pending.length>0?' ('+pending.length+')':''}</button>)}<a className="back" href="#/">← View Website</a></aside>
<main><h1>{tab}</h1>
{tab=='Dashboard'&&<><div className="kpis">{[['Total Revenue','₹'+revenue.toLocaleString('en-IN')],['Bookings & Enquiries',bookings.length],['Pending to Confirm',pending.length],['Academy Enquiries',enquiries.length],['Avg Ticket','₹'+Math.round(revenue/Math.max(done.length,1)).toLocaleString('en-IN')],['Customers',customers.length]].map(k=><div key={k[0]}><span>{k[0]}</span><b>{k[1]}</b></div>)}</div>
<div className="panel"><div className="pHead"><h3><Ic n="chart"/> Revenue Chart</h3><div className="chips">{[7,30].map(d=><button key={d} className={days==d?'on':''} onClick={()=>setDays(d)}>{d} Days</button>)}</div></div>
<div className="chart">{chart.map(c=><div key={c.d} title={c.d+' ₹'+c.v}><i style={{height:Math.max(c.v/max*100,3)+'%'}}/><span>{days==7?c.d:''}</span></div>)}</div></div>
<div className="panel"><h3>Top Services &amp; Courses</h3>{top.slice(0,5).map(s=><div className="row" key={s.name}><div className="lv"><span>Item</span><b>{s.name}</b></div><div className="lv"><span>Revenue</span><b>₹{s.rev.toLocaleString('en-IN')}</b></div><div className="bar"><i style={{width:(s.rev/Math.max(top[0].rev,1)*100)+'%'}}/></div></div>)}</div>
<div className="panel"><h3>Needs Your Confirmation</h3>{pending.length==0?<p className="note">No pending requests. New website bookings and academy enquiries will appear here.</p>:pending.map(b=><div className="row" key={b.id}><div className="lv"><span>Customer</span><b>{b.name}</b></div><div className="lv"><span>{b.kind}</span><b>{b.service}</b></div><div className="lv"><span>When</span><b>{b.date} {b.time}</b></div><div className="lv"><span>Status</span><em className={b.status}>{b.status}</em></div><div className="lv"><span>Action</span>{actions(b)}</div></div>)}</div>
<div className="panel"><h3>Recent Bookings &amp; Enquiries</h3>{bookings.slice(0,6).map(b=><div className="row" key={b.id} onClick={()=>setDetail(b)}><div className="lv"><span>Customer</span><b>{b.name}</b></div><div className="lv"><span>{b.kind||'Booking'}</span><b>{b.service}</b></div><div className="lv"><span>When</span><b>{b.date} {b.time}</b></div><div className="lv"><span>Status</span><em className={b.status}>{b.status}</em></div></div>)}</div></>}
{tab=='Bookings'&&<div className="panel"><input className="search" placeholder="Search by name, service or course..." value={q} onChange={e=>setQ(e.target.value)}/>
{bookings.filter(b=>(b.name+b.service+(b.kind||'')).toLowerCase().includes(q.toLowerCase())).map(b=><div className="row" key={b.id}><div className="lv"><span>{b.kind||'Booking'}</span><b>{b.id} • {b.name}</b></div><div className="lv"><span>Service / Course</span><b>{b.service}</b></div><div className="lv"><span>When</span><b>{b.date} {b.time}</b></div><div className="lv"><span>Amount</span><b>₹{b.price.toLocaleString('en-IN')}</b></div><div className="lv"><span>Status</span><em className={b.status}>{b.status}</em></div><div className="lv"><span>Action</span>{actions(b)}</div></div>)}</div>}
{tab=='Services'&&editList(svc,setSvc,'Service')}
{tab=='Courses'&&editList(crs,setCrs,'Course')}
{tab=='Customers'&&<div className="panel">{customers.map(c=><div className="row" key={c.name}><div className="lv"><span>Customer</span><b>{c.name}</b></div><div className="lv"><span>Bookings</span><b>{c.n}{c.n>1?' ★ Repeat':''}</b></div><div className="lv"><span>Total Spent</span><b>₹{c.spent.toLocaleString('en-IN')}</b></div></div>)}</div>}
{tab=='Insights'&&<><div className="panel"><h3>Best Earner</h3><p className="big2">{top[0].name} — ₹{top[0].rev.toLocaleString('en-IN')} revenue</p>
<h3>Academy Enquiries</h3><p className="big2">{enquiries.length} enquiries received through the website</p>
<h3>Repeat Customer Rate</h3><p className="big2">{Math.round(customers.filter(c=>c.n>1).length/Math.max(customers.length,1)*100)}% of clients come back again</p></div>
<div className="panel grow"><h3>How This Website Helps Your Business Grow</h3><div className="grid3">{[['24×7 Booking','Clients can book any time — matching your 24-hour studio, even for early bridal slots.'],['Academy Enquiries','Course enquiries land in one place, ready to confirm on WhatsApp.'],['More Bridal Clients','New brides see your signature looks and book with confidence.'],['No Double Booking','Every date and slot in one place, so there is zero confusion.'],['Decisions Backed by Data','See clearly in the chart which services and courses earn the most.'],['Premium Brand','A professional website lets you charge premium prices with confidence.']].map(g=><div key={g[0]}><Ic n="spark"/><b>{g[0]}</b><p>{g[1]}</p></div>)}</div></div></>}
{detail&&<div className="overlay" onClick={()=>setDetail(null)}><div className="modal detailModal" onClick={e=>e.stopPropagation()}><button className="x" onClick={()=>setDetail(null)}>×</button><h3>{detail.kind||'Booking'} {detail.id}</h3><div className="detailRows"><div><span>Customer</span><b>{detail.name}</b></div>{detail.phone&&<div><span>Mobile</span><b>{detail.phone}</b></div>}<div><span>Service / Course</span><b>{detail.service}</b></div><div><span>Date</span><b>{detail.date}</b></div><div><span>Time</span><b>{detail.time}</b></div><div><span>Amount</span><b>₹{detail.price.toLocaleString('en-IN')}</b></div><div><span>Status</span><em className={detail.status}>{detail.status}</em></div></div><div className="detailBtns">{detail.status=='Pending'&&<button className="btn big" onClick={()=>{setStatus(detail.id,'Confirmed');setDetail(null)}}>Confirm {detail.kind=='Enquiry'?'Enquiry':'Booking'}</button>}{(detail.status=='Pending'||detail.status=='Confirmed')&&<><button className="btn big" onClick={()=>{setStatus(detail.id,'Completed');setDetail(null)}}>Mark Completed</button><button className="btn ghost big" onClick={()=>{setStatus(detail.id,'Cancelled');setDetail(null)}}>Cancel</button></>}{detail.phone&&<a className="btn ghost big" href={`https://wa.me/91${detail.phone}`} target="_blank" rel="noreferrer"><Ic n="wa"/> WhatsApp Customer</a>}<button className="btn ghost big" onClick={()=>setDetail(null)}>Close</button></div></div></div>}
</main></div>}
createRoot(document.getElementById('root')).render(<App/>);
