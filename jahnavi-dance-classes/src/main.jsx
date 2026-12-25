import React,{useState,useEffect,useMemo} from 'react';import{createRoot}from'react-dom/client';import'./style.css';
const PHONE='8460455415';
const wa=msg=>`https://wa.me/91${PHONE}?text=${encodeURIComponent(msg||'Hello Jahnavi Dance Classes, I would like to enquire about dance classes.')}`;
const inr=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const P={spark:'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z',cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',clock:'M12 21a9 9 0 110-18 9 9 0 010 18zM12 7v5l3 3',heart:'M12 21s-8-5.3-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.7-8 11-8 11z',shield:'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM9 12l2 2 4-4',pin:'M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z',phone:'M5 3h4l2 5-2.5 1.5a12 12 0 005 5L15 12l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z',check:'M4 12l5 5L20 6',gift:'M3 8h18v13H3zM12 8v13M3 12h18M12 8a3 3 0 110-6c2 0 2 3 0 6zm0 0a3 3 0 100-6c-2 0-2 3 0 6z',chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',menu:'M3 6h18M3 12h18M3 18h18',home:'M3 11l9-8 9 8M5 10v10h14V10',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',book:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zm0 0a2 2 0 002 2h13',brush:'M18 3l3 3-9 9H9v-3zM9 12c-3 1-5 4-5 9 5 0 8-2 9-5',users:'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8',eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 15a3 3 0 100-6 3 3 0 000 6z',wa:'M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zM8.5 8.5c.5 3.5 3.5 6.5 7 7l1.5-2-3-1.5-1 .8a8 8 0 01-2.3-2.3l.8-1L10 6.5z',arrow:'M5 12h14M13 6l6 6-6 6',x:'M6 6l12 12M18 6L6 18'};
const Ic=({n,c})=> <span className={"ic "+(c||"")} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={P[n]}/></svg></span>;
const services=[
{id:1,name:'Bollywood Dance',cat:'Popular',price:1500,mrp:2000,time:60,img:'images/bollywood.jpg',desc:'Fun, high-energy Bollywood routines for all levels — learn the steps behind your favourite songs.',pop:1},
{id:2,name:'Kids Dance Batch',cat:'Kids',price:1200,mrp:1600,time:60,img:'images/kids.jpg',desc:'Joyful foundation classes that build rhythm, confidence and stage presence in young dancers.',pop:1},
{id:3,name:'Classical Dance',cat:'Classical',price:1800,mrp:2400,time:75,img:'images/classical.jpg',desc:'Graceful classical training with strong technique, expressions and traditional repertoire.'},
{id:4,name:'Garba & Folk',cat:'Folk',price:1000,mrp:1400,time:60,img:'images/garba.jpg',desc:'Celebrate Gujarat with energetic Garba and folk steps, perfect for Navratri season.'},
{id:5,name:'Hip Hop',cat:'Popular',price:1600,mrp:2200,time:60,img:'images/hiphop.jpg',desc:'Groove, freestyle and choreography with attitude — for teens and young adults.'},
{id:6,name:'Wedding Sangeet Choreography',cat:'Wedding',price:8000,mrp:11000,time:90,img:'images/sangeet.jpg',desc:'Couple, family and group performances choreographed to make your sangeet unforgettable.',pop:1},
{id:7,name:'Zumba & Fitness Dance',cat:'Fitness',price:1200,mrp:1600,time:45,img:'images/zumba.jpg',desc:'Dance your way fit with music-led cardio sessions that never feel like a workout.'},
{id:8,name:'Contemporary',cat:'Classical',price:1700,mrp:2300,time:75,img:'images/contemporary.jpg',desc:'Expressive movement, floor work and fluid choreography for serious learners.'}];
const offers=[
{id:1,name:'Free Trial Class',tag:'New Students',price:0,mrp:500,dur:'1 Class',img:'images/studio.jpg',desc:'Experience a full class before you join — meet the instructor, feel the energy, then decide.',points:['Any one batch of your choice','No obligation to enrol','Bring a friend along']},
{id:2,name:'Monthly Membership',tag:'Most Popular',price:1500,mrp:2000,dur:'Per Month',img:'images/hero.jpg',desc:'Unlimited learning in your chosen style with structured batches through the month.',points:['Structured weekly batches','Practice and performance opportunities','Progress guidance from instructors']},
{id:3,name:'Wedding Sangeet Package',tag:'Wedding',price:15000,mrp:20000,dur:'Full Event',img:'images/sangeet.jpg',desc:'Complete sangeet choreography for couple, family and friends — rehearsals included.',points:['Couple and group performances','Song selection and editing help','Rehearsals at your convenience']}];
const gallery=[['Bollywood Energy','images/bollywood.jpg'],['Classical Grace','images/classical.jpg'],['Kids Batch','images/kids.jpg'],['Garba Nights','images/garba.jpg'],['Sangeet Special','images/sangeet.jpg'],['Hip Hop Crew','images/hiphop.jpg']];
const names=['Priya S.','Kajal M.','Riya P.','Neha K.','Simran S.','Anjali M.','Meera P.','Divya K.','Harshita S.','Nisha M.'];
const seedBookings=Array.from({length:30},(_,i)=>{const item=services[i%8];
return{id:'BK'+(1001+i),kind:'Booking',name:names[i%10],phone:'',service:item.name,price:item.price,date:new Date(Date.now()-(i%16)*864e5).toISOString().slice(0,10),time:['8:00 AM','10:00 AM','12:00 PM','3:00 PM','5:00 PM','7:00 PM'][i%6],status:i<3?'Pending':i<7?'Confirmed':i%9==0?'Cancelled':'Completed',note:''}});
function useLS(k,d){const[v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}});useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return[v,s]}
function App(){
const[route,setRoute]=useState(location.hash||'#/');useEffect(()=>{const f=()=>setRoute(location.hash||'#/');addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
const[bookings,setBookings]=useLS('jahnavi-bookings-v1',seedBookings);const[svc,setSvc]=useLS('jahnavi-services-v1',services);
const[toast,setToast]=useState('');const show=t=>{setToast(t);setTimeout(()=>setToast(''),3400)};
const isAdmin=route.startsWith('#/admin');
useEffect(()=>{if(isAdmin)window.scrollTo(0,0)},[isAdmin]);
return<>{isAdmin
?<Admin bookings={bookings} setBookings={setBookings} svc={svc} setSvc={setSvc} show={show}/>
:<Site svc={svc} bookings={bookings} setBookings={setBookings} show={show}/>}
{toast&&<div className="toast"><Ic n="check"/>{toast}</div>}</>}
function Site({svc,bookings,setBookings,show}){
const[cat,setCat]=useState('All');const[menu,setMenu]=useState(false);const[book,setBook]=useState(null);
const cats=['All',...new Set(svc.map(s=>s.cat))];const list=cat=='All'?svc:svc.filter(s=>s.cat==cat);
const add=b=>{setBookings([b,...bookings])};
return<div className="site">
<div className="top"><Ic n="spark"/> Ahmedabad <span>·</span> Bollywood · Classical · Kids · Garba <span>·</span> Free Trial Class Available <Ic n="spark"/></div>
<header><a className="logo" href="#/"><span className="logoMark">J</span><span className="logoName">Jahnavi Dance Classes<small>DANCE ACADEMY · SOUTH BOPAL</small></span></a>
<nav className={'main-nav'+(menu?' open':'')} onClick={()=>setMenu(false)}><a href="#services">Services</a><a href="#offers">Offers &amp; Free Trial</a><a href="#gallery">Gallery</a><a href="#about">About</a><a href="#visit">Contact</a><a href="#/admin">Admin Demo</a></nav>
<div className="hact"><button className="btn small" onClick={()=>setBook(svc[0])}><Ic n="cal"/> Book Now</button><button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}><Ic n={menu?'x':'menu'}/></button></div></header>

<section className="hero"><div className="heroTxt"><p className="eyebrow">Dance Academy · South Bopal, Ahmedabad</p><h1>Find Your<br/>Rhythm. <em>Own</em><br/>The Stage.</h1>
<p>Bollywood, classical, kids, Garba and wedding sangeet training at Jahnavi Dance Classes, South Bopal — joyful classes for every age and level.</p>
<div className="heroBtns"><button className="btn big" onClick={()=>setBook(svc[0])}><Ic n="cal"/> Book Free Trial</button><a className="btn ghost big" href="#services">View Classes</a></div>
<div className="stats"><div><b>All Styles</b><span>Bollywood to Classical</span></div><div><b>Kids to Adults</b><span>Batches for Every Age</span></div><div><b>Free Trial</b><span>First Class On Us</span></div></div></div>
<div className="heroImg"><img src="images/hero.jpg" alt="Dance class at Jahnavi Dance Classes"/><div className="floatCard"><Ic n="heart"/><div><b>Bollywood Dance</b><span>Monthly batches · South Bopal</span></div></div></div></section>

<section className="perks">{[['spark','All Dance Styles','Bollywood, classical, Garba and more'],['brush','Batches for All Ages','Kids, teens and adults'],['shield','Stage Confidence','Performances and events'],['cal','Free Trial Class','Try before you join']].map(p=><div key={p[1]}><Ic n={p[0]}/><b>{p[1]}</b><span>{p[2]}</span></div>)}</section>

<section id="services" className="sec"><p className="eyebrow center">— Services &amp; Prices —</p><h2>Choose Your Class</h2>
<p className="sub">Prices shown are illustrative for this demo. Your final fees are confirmed on WhatsApp based on the batch you choose.</p>
<div className="chips">{cats.map(c=><button key={c} className={cat==c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
<div className="grid">{list.map(s=><article className="card" key={s.id}><div className="cardImg"><img src={s.img} alt={s.name} loading="lazy"/>{s.pop&&<span className="badge">Most Loved</span>}<span className="off">{Math.round((1-s.price/s.mrp)*100)}% OFF</span></div>
<div className="cardBody"><span className="cat">{s.cat}</span><h3>{s.name}</h3><p>{s.desc}</p>
<div className="meta"><span><Ic n="clock"/> {s.time} min</span><span><Ic n="pin"/> Ahmedabad</span></div>
<div className="priceRow"><div><b>{inr(s.price)}</b> <s>{inr(s.mrp)}</s></div><button className="btn small" onClick={()=>setBook(s)}>Book <Ic n="arrow"/></button></div></div></article>)}</div></section>

<section id="offers" className="sec alt"><p className="eyebrow center">— Offers &amp; Free Trial —</p><h2>Membership &amp; Packages</h2>
<p className="sub">Illustrative demo pricing. Enquire on WhatsApp for current offers, batch timings and exact fees.</p>
<div className="grid">{offers.map(o=><article className="card" key={o.id}><div className="cardImg"><img src={o.img} alt={o.name} loading="lazy"/><span className="badge">{o.tag}</span><span className="off">{o.dur}</span></div>
<div className="cardBody"><span className="cat">{o.tag}</span><h3>{o.name}</h3><p>{o.desc}</p>
<ul className="points">{o.points.map(x=><li key={x}><Ic n="check"/>{x}</li>)}</ul>
<div className="priceRow"><div><b>{inr(o.price)}</b> <s>{inr(o.mrp)}</s></div>
<a className="btn small" href={wa(`Hello Jahnavi Dance Classes, I would like to enquire about ${o.name}.`)} target="_blank" rel="noreferrer">Enquire</a></div></div></article>)}</div></section>

<section id="gallery" className="sec"><p className="eyebrow center">— Gallery —</p><h2>On The Floor</h2>
<div className="gal">{gallery.map(g=><figure key={g[0]}><img src={g[1]} alt={g[0]} loading="lazy"/><figcaption>{g[0]}</figcaption></figure>)}</div></section>

<section className="sec alt"><div className="offer"><div><p className="eyebrow light">The Jahnavi Energy</p><h2>Dance That<br/>Feels Like <em>Joy</em></h2>
<p>Every class blends technique, music and confidence — so students progress step by step and perform with pride.</p>
<div className="heroBtns"><button className="btn big light" onClick={()=>setBook(svc[0])}>Book Free Trial</button>
<a className="btn ghost big lightGhost" href={wa()} target="_blank" rel="noreferrer"><Ic n="wa"/> WhatsApp Us</a></div></div>
<img src="images/studio.jpg" alt="Dance studio class" loading="lazy"/></div></section>

<section id="about" className="sec about"><img src="images/studio.jpg" alt="Instructor teaching a dance class" loading="lazy"/>
<div><p className="eyebrow">About the Academy</p><h2>Meet Jahnavi Dance Classes</h2>
<p>A South Bopal dance academy teaching Bollywood, classical, Garba, hip hop and fitness dance — with dedicated kids batches and wedding sangeet choreography.</p>
<ul>{['Bollywood, classical, Garba and hip hop','Dedicated kids and adult batches','Wedding sangeet choreography','Free trial class for new students'].map(x=><li key={x}><Ic n="check"/>{x}</li>)}</ul>
<button className="btn big" onClick={()=>setBook(svc[0])}><Ic n="cal"/> Book Free Trial</button></div></section>

<section id="visit" className="sec alt visit"><div><p className="eyebrow">Get in Touch</p><h2>Book Free Trial</h2>
<p><Ic n="pin"/> Jahnavi Dance Classes, South Bopal, Ahmedabad, Gujarat</p>
<p><Ic n="phone"/> Call / WhatsApp: <a className="phoneLink" href={`tel:+91${PHONE}`}>+91 {PHONE}</a></p>
<p><Ic n="clock"/> Batches fill fast — enquire to check timings for your age group and style.</p>
<div className="heroBtns"><a className="btn big" href={wa()} target="_blank" rel="noreferrer"><Ic n="wa"/> Chat on WhatsApp</a>
<a className="btn ghost big" href={`tel:+91${PHONE}`}><Ic n="phone"/> Call Now</a></div></div>
<img src="images/garba.jpg" alt="Garba dance" loading="lazy"/></section>

<footer><span className="logoMark">J</span><b>Jahnavi Dance Classes</b><span>Bollywood · Classical · Kids · Garba · South Bopal</span>
<a href="#/admin">Admin Panel Demo <Ic n="arrow"/></a><small>Demo website · Prices illustrative</small></footer>
<a className="waFloat" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Ic n="wa"/></a>
<nav className="mobNav"><a href="#/"><Ic n="home"/>Home</a><a href="#services"><Ic n="spark"/>Services</a><button onClick={()=>setBook(svc[0])}><Ic n="cal"/>Book</button><a href="#gallery"><Ic n="eye"/>Gallery</a><a href="#/admin"><Ic n="chart"/>Admin</a></nav>
{book&&<BookModal s={book} svc={svc} close={()=>setBook(null)} done={add}/>}
</div>}
function BookModal({s,svc,close,done}){
const[step,setStep]=useState(1);const[sel,setSel]=useState(s.id);
const[date,setDate]=useState(new Date(Date.now()+7*864e5).toISOString().slice(0,10));const[time,setTime]=useState('10:00 AM');
const[name,setName]=useState('');const[phone,setPhone]=useState('');const[note,setNote]=useState('');const[err,setErr]=useState('');const[ref,setRef]=useState('');
const cur=svc.find(x=>x.id==sel)||svc[0];
const times=['6:00 AM','8:00 AM','10:00 AM','12:00 PM','2:00 PM','4:00 PM','6:00 PM','7:00 PM'];
const niceDate=new Date(date+'T00:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const next=()=>{setErr('');
if(step==2&&!date){setErr('Please choose your trial date');return}
if(step==3){if(name.trim().length<2){setErr('Please enter your name');return}
if(!/^[6-9]\d{9}$/.test(phone)){setErr('Please enter a valid 10-digit mobile number');return}}
setStep(step+1)};
const confirm=()=>{const id='BK'+Math.floor(1000+Math.random()*9000);setRef(id);
done({id,kind:'Booking',name:name.trim(),phone,service:cur.name,price:cur.price,date,time,status:'Pending',note});setStep(5)};
const summary=`Hello Jahnavi Dance Classes, I would like to book a free trial class.\n\nName: ${name}\nService: ${cur.name}\nDate: ${niceDate}\nTime: ${time}\nMonthly Fees (illustrative): ${inr(cur.price)}${note?'\nNote: '+note:''}${ref?'\nBooking Ref: '+ref:''}\n\nPlease confirm batch timing.`;
return<div className="overlay" onClick={close}><div className="modal" onClick={e=>e.stopPropagation()}>
<button className="x" onClick={close} aria-label="Close"><Ic n="x"/></button>
<h3><Ic n="cal"/> Book Free Trial</h3>
{step<5&&<div className="steps">{['Service','Date & Time','Your Details','Confirm'].map((t,i)=><span key={t} className={step==i+1?'on':step>i+1?'done':''}><i>{step>i+1?'✓':i+1}</i>{t}</span>)}</div>}
{step==1&&<><label>Choose a Class</label><div className="svcPick">{svc.map(x=><button key={x.id} className={sel==x.id?'on':''} onClick={()=>setSel(x.id)}>
<img src={x.img} alt=""/><span><b>{x.name}</b><small>{x.time} min · {x.cat}</small></span><strong>{inr(x.price)}</strong></button>)}</div></>}
{step==2&&<><label>Trial Date</label><input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)}/>
<label>Preferred Time</label><div className="slots">{times.map(t=><button key={t} className={time==t?'on':''} onClick={()=>setTime(t)}>{t}</button>)}</div>
<p className="hint">Batch timings are confirmed on WhatsApp — mention your preferred style in the note.</p></>}
{step==3&&<><label>Your Name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Priya Shah"/>
<label>Mobile Number</label><input value={phone} maxLength="10" inputMode="numeric" onChange={e=>setPhone(e.target.value.replace(/\D/g,''))} placeholder="10-digit number"/>
<label>Note <span className="hint">(optional — venue, outfit, number of people)</span></label>
<textarea rows="3" value={note} onChange={e=>setNote(e.target.value)} placeholder="e.g. Trial for my 8-year-old daughter, evening batch preferred"/></>}
{step==4&&<><div className="confirmCard">
<div><span>Service</span><b>{cur.name}</b></div><div><span>Date</span><b>{niceDate}</b></div>
<div><span>Time</span><b>{time}</b></div><div><span>Name</span><b>{name}</b></div>
<div><span>Mobile</span><b>+91 {phone}</b></div>{note&&<div><span>Note</span><b>{note}</b></div>}
<div className="total"><span>Illustrative Price</span><b>{inr(cur.price)}</b></div></div>
<p className="hint">This sends a trial enquiry. Your batch and timing are confirmed personally on WhatsApp, along with exact fees.</p></>}
{step==5&&<div className="success"><span className="successIc"><Ic n="check"/></span><h4>Request Received</h4>
<p>Thank you, {name.split(' ')[0]}. Your booking reference is <b>{ref}</b>. Send the summary on WhatsApp for the fastest confirmation of your trial class.</p>
<a className="btn big full waBtn" href={wa(summary)} target="_blank" rel="noreferrer"><Ic n="wa"/> Send Summary on WhatsApp</a>
<button className="btn ghost big full" onClick={close}>Done</button></div>}
{err&&<p className="err">{err}</p>}
{step<5&&<div className="modalBtns">{step>1&&<button className="btn ghost big" onClick={()=>setStep(step-1)}>Back</button>}
{step<4?<button className="btn big grow" onClick={next}>Continue <Ic n="arrow"/></button>
:<button className="btn big grow" onClick={confirm}><Ic n="check"/> Confirm Enquiry</button>}</div>}
{step==1&&<a className="waAlt" href={wa(`Hello Jahnavi Dance Classes, I want to enquire about ${cur.name}.`)} target="_blank" rel="noreferrer"><Ic n="wa"/> Or enquire directly on WhatsApp</a>}
</div></div>}
function Admin({bookings,setBookings,svc,setSvc,show}){
const[tab,setTab]=useState('Dashboard');const[days,setDays]=useState(7);const[q,setQ]=useState('');const[filter,setFilter]=useState('All');const[detail,setDetail]=useState(null);
const done=bookings.filter(b=>b.status=='Completed');const revenue=done.reduce((a,b)=>a+b.price,0);
const pending=bookings.filter(b=>b.status=='Pending');const confirmed=bookings.filter(b=>b.status=='Confirmed');
const chart=useMemo(()=>Array.from({length:days},(_,i)=>{const d=new Date(Date.now()-(days-1-i)*864e5);
const key=d.toISOString().slice(0,10);return{d:d.toLocaleDateString('en-IN',{day:'numeric',month:'short'}),v:bookings.filter(b=>b.date==key&&b.status=='Completed').reduce((a,b)=>a+b.price,0)}}),[bookings,days]);
const max=Math.max(...chart.map(c=>c.v),1);
const top=svc.map(s=>({...s,n:bookings.filter(b=>b.service==s.name).length,rev:bookings.filter(b=>b.service==s.name&&b.status=='Completed').reduce((a,b)=>a+b.price,0)})).sort((a,b)=>b.rev-a.rev);
const customers=[...new Map(bookings.map(b=>[b.name,b])).values()].map(c=>({...c,n:bookings.filter(b=>b.name==c.name).length,
spent:bookings.filter(b=>b.name==c.name&&b.status=='Completed').reduce((a,b)=>a+b.price,0),
last:bookings.filter(b=>b.name==c.name).map(b=>b.date).sort().reverse()[0]})).sort((a,b)=>b.spent-a.spent);
const setStatus=(id,st)=>{setBookings(bookings.map(b=>b.id==id?{...b,status:st}:b));
setDetail(d=>d&&d.id==id?{...d,status:st}:d);
show(st=='Confirmed'?'Booking confirmed — inform the customer on WhatsApp':'Booking marked '+st.toLowerCase())};
const tabs=[['Dashboard','grid'],['Bookings','cal'],['Services','brush'],['Customers','users'],['Insights','chart']];
const row=b=><button className="lvCard" key={b.id} onClick={()=>setDetail(b)}>
<div><span>Customer</span><b>{b.name}</b></div><div><span>Service</span><b>{b.service}</b></div>
<div><span>Date &amp; Time</span><b>{b.date} · {b.time}</b></div><div><span>Amount</span><b>{inr(b.price)}</b></div>
<div><span>Status</span><em className={'pill '+b.status}>{b.status}</em></div></button>;
return<div className="admin">
<aside><a className="logo" href="#/"><span className="logoMark">J</span><span className="logoName">Jahnavi Dance Classes<small>ADMIN PANEL · DEMO</small></span></a>
<nav className="adminTabs">{tabs.map(([t,ic])=><button key={t} className={tab==t?'on':''} onClick={()=>{setTab(t);window.scrollTo(0,0)}}>
<Ic n={ic}/>{t}{t=='Bookings'&&pending.length>0&&<i className="count">{pending.length}</i>}</button>)}</nav>
<a className="back" href="#/">← View Website</a></aside>
<main><div className="adminHead"><div><p className="eyebrow">Jahnavi Dance Classes</p><h1>{tab}</h1></div>
{pending.length>0&&<button className="pendingChip" onClick={()=>{setTab('Bookings');setFilter('Pending')}}>{pending.length} pending</button>}</div>

{tab=='Dashboard'&&<><div className="kpis">{[['Total Revenue',inr(revenue)],['Total Bookings',bookings.length],['Pending to Confirm',pending.length],['Upcoming Confirmed',confirmed.length],['Average Ticket',inr(Math.round(revenue/Math.max(done.length,1)))],['Customers',customers.length]].map(k=><div key={k[0]}><span>{k[0]}</span><b>{k[1]}</b></div>)}</div>
<div className="panel"><div className="pHead"><h3><Ic n="chart"/> Revenue</h3><div className="chips small">{[7,30].map(d=><button key={d} className={days==d?'on':''} onClick={()=>setDays(d)}>{d} Days</button>)}</div></div>
<div className="chart">{chart.map((c,i)=><div key={i} title={c.d+' · '+inr(c.v)}><i style={{height:Math.max(c.v/max*100,3)+'%'}}/>{days==7&&<span>{c.d}</span>}</div>)}</div>
<p className="note">Completed bookings only · last {days} days</p></div>
<div className="panel"><h3>Needs Your Confirmation</h3>{pending.length==0?<p className="note">No pending requests. New website enquiries will appear here instantly.</p>:pending.map(row)}</div>
<div className="panel"><h3>Top Services</h3>{top.slice(0,5).map(s=><div className="lvCard static" key={s.name}>
<div><span>Service</span><b>{s.name}</b></div><div><span>Bookings</span><b>{s.n}</b></div><div><span>Revenue</span><b>{inr(s.rev)}</b></div>
<div className="bar"><i style={{width:(s.rev/Math.max(top[0].rev,1)*100)+'%'}}/></div></div>)}</div>
<div className="panel"><h3>Recent Bookings</h3>{bookings.slice(0,6).map(row)}</div></>}

{tab=='Bookings'&&<div className="panel"><input className="search" placeholder="Search by customer or service..." value={q} onChange={e=>setQ(e.target.value)}/>
<div className="chips small scroll">{['All','Pending','Confirmed','Completed','Cancelled'].map(f=><button key={f} className={filter==f?'on':''} onClick={()=>setFilter(f)}>{f}</button>)}</div>
{bookings.filter(b=>(filter=='All'||b.status==filter)&&(b.name+b.service+b.id).toLowerCase().includes(q.toLowerCase())).map(row)}
{bookings.filter(b=>(filter=='All'||b.status==filter)&&(b.name+b.service+b.id).toLowerCase().includes(q.toLowerCase())).length==0&&<p className="note">No bookings match this view.</p>}</div>}

{tab=='Services'&&<div className="panel"><p className="note top">Change a price here and it updates on the website instantly.</p>
{svc.map(s=><div className="lvCard static" key={s.id}>
<div><span>Service</span><b>{s.name}</b></div><div><span>Category</span><b>{s.cat} · {s.time} min</b></div>
<div><span>Price (₹)</span><input className="mini" type="number" value={s.price} onChange={e=>setSvc(svc.map(x=>x.id==s.id?{...x,price:+e.target.value}:x))}/></div>
<div><span>Bookings</span><b>{bookings.filter(b=>b.service==s.name).length}</b></div></div>)}</div>}

{tab=='Customers'&&<div className="panel">{customers.map(c=><div className="lvCard static" key={c.name}>
<div><span>Customer</span><b>{c.name}{c.n>1?' · Repeat':''}</b></div><div><span>Bookings</span><b>{c.n}</b></div>
<div><span>Total Spent</span><b>{inr(c.spent)}</b></div><div><span>Last Booking</span><b>{c.last}</b></div></div>)}</div>}

{tab=='Insights'&&<><div className="kpis">{[['Best Earner',top[0].name],['Best Earner Revenue',inr(top[0].rev)],['Repeat Customer Rate',Math.round(customers.filter(c=>c.n>1).length/Math.max(customers.length,1)*100)+'%'],['Completion Rate',Math.round(done.length/Math.max(bookings.length,1)*100)+'%']].map(k=><div key={k[0]}><span>{k[0]}</span><b className="kpiText">{k[1]}</b></div>)}</div>
<div className="panel grow"><h3>How This Website Helps You Grow</h3><div className="grid3">
{[['Bookings While You Work','Students enquire and book trial classes online, even while you are teaching.'],
['Batches, Organised','Every enquiry and batch in one place, so admissions never get lost.'],
['Premium First Impression','A polished gallery and clear classes help parents and students choose you with confidence.'],
['WhatsApp, Organised','Every enquiry arrives with class, date and details — ready to confirm in one tap.'],
['Know What Earns','See exactly which batches bring the most revenue and promote them first.'],
['Repeat & Referral Students','Student history makes follow-ups, renewals and referrals effortless.']].map(g=>
<div key={g[0]}><Ic n="spark"/><b>{g[0]}</b><p>{g[1]}</p></div>)}</div></div></>}

{detail&&<div className="overlay sheetOverlay" onClick={()=>setDetail(null)}>
<div className="sheet" onClick={e=>e.stopPropagation()}><span className="grab"/>
<button className="x" onClick={()=>setDetail(null)} aria-label="Close"><Ic n="x"/></button>
<h3>Booking {detail.id}</h3>
<div className="confirmCard">
<div><span>Customer</span><b>{detail.name}</b></div>
{detail.phone&&<div><span>Mobile</span><b>+91 {detail.phone}</b></div>}
<div><span>Service</span><b>{detail.service}</b></div>
<div><span>Date</span><b>{detail.date}</b></div><div><span>Time</span><b>{detail.time}</b></div>
{detail.note&&<div><span>Note</span><b>{detail.note}</b></div>}
<div><span>Status</span><em className={'pill '+detail.status}>{detail.status}</em></div>
<div className="total"><span>Amount</span><b>{inr(detail.price)}</b></div></div>
<div className="flow">{['Pending','Confirmed','Completed'].map((st,i)=><span key={st} className={['Pending','Confirmed','Completed'].indexOf(detail.status)>=i?'on':''}><i>{i+1}</i>{st}</span>)}</div>
<div className="detailBtns">
{detail.status=='Pending'&&<button className="btn big full" onClick={()=>setStatus(detail.id,'Confirmed')}><Ic n="check"/> Confirm Booking</button>}
{detail.status=='Confirmed'&&<button className="btn big full" onClick={()=>setStatus(detail.id,'Completed')}><Ic n="check"/> Mark Completed</button>}
{(detail.status=='Pending'||detail.status=='Confirmed')&&<button className="btn ghost big full" onClick={()=>setStatus(detail.id,'Cancelled')}>Cancel Booking</button>}
{detail.phone&&<a className="btn ghost big full" href={`https://wa.me/91${detail.phone}?text=${encodeURIComponent('Hello '+detail.name+', this is Jahnavi Dance Classes regarding your '+detail.service+' trial class on '+detail.date+' at '+detail.time+'.')}`} target="_blank" rel="noreferrer"><Ic n="wa"/> WhatsApp Customer</a>}
<button className="btn ghost big full" onClick={()=>setDetail(null)}>Close</button></div>
</div></div>}
</main></div>}
createRoot(document.getElementById('root')).render(<App/>);
