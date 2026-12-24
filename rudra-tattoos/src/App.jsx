import { useEffect, useMemo, useState } from 'react'
import Icon, { LogoMark } from './icons.jsx'
import Admin from './Admin.jsx'
import { SERVICES, DESIGNS, GALLERY_FILTERS, SIZES, PLACEMENTS, TIME_PREFS, WA_NUMBER, WA_DISPLAY, fmtINR, fmtDate, img, seedBookings } from './data.js'

const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => { setHash(window.location.hash); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHashRoute()
  if (hash.startsWith('#/admin')) return <Admin />
  return <Site />
}

function Site() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const [presetStyle, setPresetStyle] = useState('')
  const designs = useMemo(() => (filter === 'All' ? DESIGNS : DESIGNS.filter((d) => d.style === filter)), [filter])

  const bookStyle = (name) => { setPresetStyle(name); scrollToId('book') }

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <LogoMark size={40} />
          <span><strong>Rudra Tattoos</strong><small>Ahmedabad</small></span>
        </a>
        <nav className="nav">
          <button onClick={() => scrollToId('styles')}>Styles</button>
          <button onClick={() => scrollToId('gallery')}>Designs</button>
          <button onClick={() => scrollToId('aftercare')}>Aftercare</button>
          <button onClick={() => scrollToId('faq')}>FAQ</button>
        </nav>
        <div className="header-cta">
          <a className="icon-btn wa" href={waLink('Hi Rudra Tattoos, I would like to enquire about a tattoo.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Icon name="chat" size={20} /></a>
          <button className="btn btn-gold btn-sm" onClick={() => scrollToId('book')}>Book enquiry</button>
        </div>
      </header>

      <section className="hero">
        <img className="hero-img" src={img('hero.jpg')} alt="Tattoo artist at work in a dark, premium studio" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">Tattoo studio · Ahmedabad</p>
          <h1>Ink with intention.<br /><em>Crafted to last.</em></h1>
          <p className="hero-sub">Custom tattoos designed around your story — portrait realism, geometric dotwork, blackwork, colour and cover-ups, planned with you before the needle ever touches skin.</p>
          <div className="hero-ctas">
            <button className="btn btn-gold" onClick={() => scrollToId('book')}>Start a booking enquiry <Icon name="arrow" size={17} /></button>
            <button className="btn btn-ghost" onClick={() => scrollToId('gallery')}>View designs</button>
          </div>
          <ul className="hero-chips">
            <li><Icon name="pen" size={15} /> Custom artwork</li>
            <li><Icon name="chat" size={15} /> Consultation first</li>
            <li><Icon name="shield" size={15} /> Aftercare guidance</li>
          </ul>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <span>Custom · Portrait · Geometric · Blackwork · Colour · Fine Line · Cover-Up · Piercing ·&nbsp;</span>
        <span>Custom · Portrait · Geometric · Blackwork · Colour · Fine Line · Cover-Up · Piercing ·&nbsp;</span>
      </div>

      <section className="section" id="styles">
        <p className="eyebrow">Styles &amp; services</p>
        <h2>Choose your style</h2>
        <p className="lede">Starting prices are illustrative for this demo. Your final quote depends on size, detail and placement — confirmed with you before booking.</p>
        <div className="service-grid">
          {SERVICES.map((s) => (
            <article className="service-card" key={s.id}>
              <div className="service-img"><img src={img(s.image)} alt={`${s.name} example`} loading="lazy" /></div>
              <div className="service-body">
                <div className="service-top">
                  <span className="service-icon"><Icon name={s.icon} size={20} /></span>
                  <h3>{s.name}</h3>
                </div>
                <p>{s.blurb}</p>
                <div className="rowline"><span>Starting at*</span><strong>{fmtINR(s.price)} {s.unit}</strong></div>
                <div className="rowline muted"><span>Session</span><span>{s.duration}</span></div>
                <button className="btn btn-outline" onClick={() => bookStyle(s.name)}>Enquire for this style</button>
              </div>
            </article>
          ))}
        </div>
        <p className="fineprint">* Illustrative starting prices. A small, simple piece sits near the starting price; larger or highly detailed work is quoted after consultation.</p>
      </section>

      <section className="section alt" id="gallery">
        <p className="eyebrow">Gallery</p>
        <h2>Recent design directions</h2>
        <p className="lede">Every piece is drawn for one person. Use these as direction — your design starts from your idea, not a copy.</p>
        <div className="chiprow">
          {GALLERY_FILTERS.map((f) => <button key={f} className={filter === f ? 'chip on' : 'chip'} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <div className="gallery-grid">
          {designs.map((d) => (
            <button className="gallery-card" key={d.id} onClick={() => setLightbox(d)}>
              <img src={img(d.image)} alt={`${d.title} — ${d.style} tattoo`} loading="lazy" />
              <span className="gallery-meta"><strong>{d.title}</strong><small>{d.style} · {d.placement}</small></span>
            </button>
          ))}
        </div>
      </section>

      <section className="section process">
        <p className="eyebrow">How it works</p>
        <h2>From idea to healed ink</h2>
        <div className="steps">
          {[
            ['chat', 'Share your idea', 'Send the booking enquiry with your style, size and placement. Reference photos help.'],
            ['pen', 'Design consultation', 'We refine the concept, placement and quote together — no surprises on the day.'],
            ['spark', 'Your session', 'Stencil placed and checked with you first, then tattooed at a comfortable pace.'],
            ['heart', 'Heal & aftercare', 'Clear aftercare guidance and a check-in while your tattoo settles.'],
          ].map(([icon, title, text], i) => (
            <article className="step" key={title}>
              <span className="step-num">{i + 1}</span>
              <span className="service-icon"><Icon name={icon} size={20} /></span>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
        <div className="studio-strip">
          <img src={img('studio.jpg')} alt="Inside the studio during a tattoo session" loading="lazy" />
          <div>
            <h3>A calm studio, unhurried work</h3>
            <p>Good tattoos take time — in the drawing, in the session and in the healing. Tell us what you are imagining and we will talk honestly about what will work on skin, at your size and placement.</p>
            <a className="btn btn-outline" href={waLink('Hi Rudra Tattoos, I have an idea I would like to discuss.')} target="_blank" rel="noreferrer"><Icon name="chat" size={17} /> Discuss on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="section alt" id="aftercare">
        <p className="eyebrow">Aftercare</p>
        <h2>Look after it, and it lasts</h2>
        <div className="aftercare-grid">
          <img src={img('aftercare.jpg')} alt="Healed geometric tattoo detail" loading="lazy" />
          <div className="timeline">
            {[
              ['Day 1', 'Keep the wrap on as advised. Wash gently with clean hands, lukewarm water and mild soap, then pat dry.'],
              ['Days 2–3', 'Apply a thin layer of recommended ointment. Slight redness and tenderness are normal.'],
              ['Week 1', 'Light flaking and itching begin — do not scratch or pick. Keep it moisturised and out of direct sun.'],
              ['Weeks 2–4', 'The surface settles and colour softens to its healed tone. Keep moisturising and use sunscreen once healed.'],
            ].map(([when, what]) => (
              <div className="tl-item" key={when}><strong>{when}</strong><p>{what}</p></div>
            ))}
          </div>
        </div>
        <div className="do-dont">
          <div className="dd do">
            <h3><Icon name="check" size={18} /> Do</h3>
            <ul><li>Wash with clean hands only</li><li>Wear loose, clean clothing over it</li><li>Stay hydrated and rest well</li><li>Message us with any healing question</li></ul>
          </div>
          <div className="dd dont">
            <h3><Icon name="x" size={18} /> Avoid</h3>
            <ul><li>Swimming, sauna and soaking baths</li><li>Scratching, picking or peeling</li><li>Direct sunlight and tanning</li><li>Heavy workouts on the tattooed area</li></ul>
          </div>
        </div>
        <p className="fineprint">General guidance only — always follow the specific aftercare your artist gives you. If you notice spreading redness, swelling, heat or discharge, seek medical advice promptly.</p>
      </section>

      <Booking presetStyle={presetStyle} />

      <section className="section" id="faq">
        <p className="eyebrow">Questions</p>
        <h2>Before you book</h2>
        <Faq items={[
          ['How much will my tattoo cost?', 'It depends on size, detail and placement. Starting prices above are illustrative; send an enquiry with your idea and we will confirm a clear quote before you commit.'],
          ['Do I need a reference photo?', 'It helps, but it is not required. Describe the idea in your own words and we will develop the design with you at consultation.'],
          ['Can you cover an old tattoo?', 'Often, yes. Share a clear, well-lit photo of the existing tattoo on WhatsApp and we will honestly assess what is possible.'],
          ['How do I confirm my slot?', 'Send the booking enquiry — it opens in WhatsApp with your details ready. We reply there to confirm the design, quote and appointment time.'],
          ['What should I do before my session?', 'Sleep well, eat beforehand, stay hydrated and avoid alcohol the day before. Wear clothing that gives easy access to the placement.'],
        ]} />
      </section>

      <footer className="footer">
        <LogoMark size={44} />
        <strong>Rudra Tattoos</strong>
        <span>Custom tattoo studio · Ahmedabad</span>
        <a href={waLink('Hi Rudra Tattoos, I would like to enquire about a tattoo.')} target="_blank" rel="noreferrer"><Icon name="chat" size={17} /> {WA_DISPLAY}</a>
        <p>Demo website preview. Prices shown are illustrative; final quotes are confirmed at consultation.</p>
        <a className="footer-admin" href="#/admin">Studio admin</a>
      </footer>

      <div className="mobile-bar">
        <a href={waLink('Hi Rudra Tattoos, I would like to enquire about a tattoo.')} target="_blank" rel="noreferrer"><Icon name="chat" size={19} /> WhatsApp</a>
        <button onClick={() => scrollToId('book')}>Book enquiry</button>
      </div>

      {lightbox && (
        <div className="sheet-backdrop" onClick={() => setLightbox(null)}>
          <div className="sheet lightbox" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-grab" />
            <button className="sheet-x" onClick={() => setLightbox(null)} aria-label="Close"><Icon name="x" size={20} /></button>
            <img className="sheet-img tall" src={img(lightbox.image)} alt={`${lightbox.title} — ${lightbox.style} tattoo`} />
            <h3>{lightbox.title}</h3>
            <div className="sheet-rows">
              <div className="rowline"><span>Style</span><strong>{lightbox.style}</strong></div>
              <div className="rowline"><span>Suggested placement</span><strong>{lightbox.placement}</strong></div>
              <div className="rowline"><span>Size</span><strong>{lightbox.size}</strong></div>
            </div>
            <button className="btn btn-gold btn-block" onClick={() => { setLightbox(null); bookStyle(SERVICES.find((s) => s.name.toLowerCase().startsWith(lightbox.style.split(' ')[0].toLowerCase()))?.name || 'Custom Tattoo') }}>
              Enquire for something similar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div className={open === i ? 'faq-item open' : 'faq-item'} key={q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {q}<Icon name="chevron" size={18} />
          </button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  )
}

function Booking({ presetStyle }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(null)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', style: '', size: '', placement: '', date: '', time: 'Flexible', idea: '', budget: '' })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  useEffect(() => { if (presetStyle) set('style', presetStyle) }, [presetStyle])

  const today = new Date().toISOString().slice(0, 10)
  const steps = ['Style', 'Size & placement', 'Date & details', 'Review']

  const validate = () => {
    if (step === 0 && !form.style) return 'Please choose a style to continue.'
    if (step === 1 && (!form.size || !form.placement)) return 'Please choose a size and placement.'
    if (step === 2) {
      if (form.name.trim().length < 2) return 'Please add your name.'
      if (form.phone.replace(/\D/g, '').length < 10) return 'Please add a valid 10-digit phone number.'
      if (!form.date) return 'Please pick a preferred date.'
    }
    return ''
  }
  const next = () => {
    const e = validate()
    setError(e)
    if (!e) setStep((s) => Math.min(s + 1, 3))
  }

  const summaryText = () => [
    'Hi Rudra Tattoos, I would like to enquire about a tattoo.',
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Style: ${form.style}`,
    `Size: ${form.size}`,
    `Placement: ${form.placement}`,
    `Preferred date: ${fmtDate(form.date)} (${form.time})`,
    form.budget ? `Budget: ${form.budget}` : null,
    form.idea ? `My idea: ${form.idea}` : null,
  ].filter(Boolean).join('\n')

  const confirm = () => {
    const id = 'RT-' + Math.floor(1000 + Math.random() * 9000)
    try {
      const existing = JSON.parse(localStorage.getItem('rudra_bookings_v1') || 'null') || seedBookings()
      const svc = SERVICES.find((s) => s.name === form.style)
      existing.unshift({
        id, name: form.name, phone: form.phone, style: form.style, size: form.size,
        placement: form.placement, date: form.date, time: form.time,
        amount: svc ? svc.price : 0, status: 'New enquiry', notes: form.idea || 'Website enquiry.',
      })
      localStorage.setItem('rudra_bookings_v1', JSON.stringify(existing))
    } catch { /* enquiry still goes via WhatsApp */ }
    setDone(id)
  }

  return (
    <section className="section book" id="book">
      <p className="eyebrow">Booking enquiry</p>
      <h2>Tell us your idea</h2>
      <p className="lede">Four quick steps. At the end, your enquiry opens in WhatsApp — ready to send to {WA_DISPLAY}.</p>

      {done ? (
        <div className="book-card done-card">
          <span className="done-icon"><Icon name="check" size={30} /></span>
          <h3>Enquiry ready, {form.name.split(' ')[0]}</h3>
          <p>Reference <strong>{done}</strong>. Send it on WhatsApp and the studio will reply to confirm your design, quote and slot.</p>
          <div className="sheet-rows">
            <div className="rowline"><span>Style</span><strong>{form.style}</strong></div>
            <div className="rowline"><span>Size · Placement</span><strong>{form.size} · {form.placement}</strong></div>
            <div className="rowline"><span>Preferred date</span><strong>{fmtDate(form.date)} · {form.time}</strong></div>
          </div>
          <a className="btn btn-gold btn-block" href={waLink(summaryText())} target="_blank" rel="noreferrer"><Icon name="chat" size={18} /> Send enquiry on WhatsApp</a>
          <button className="linkbtn" onClick={() => { setDone(null); setStep(0) }}>Make another enquiry</button>
        </div>
      ) : (
        <div className="book-card">
          <ol className="book-steps">
            {steps.map((s, i) => (
              <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''}>
                <span>{i < step ? <Icon name="check" size={13} /> : i + 1}</span>{s}
              </li>
            ))}
          </ol>
          <div className="progress"><div style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>

          {step === 0 && (
            <div className="field">
              <label>Which style are you thinking?</label>
              <div className="option-grid">
                {SERVICES.map((s) => (
                  <button key={s.id} className={form.style === s.name ? 'option on' : 'option'} onClick={() => set('style', s.name)}>
                    <Icon name={s.icon} size={20} /><span>{s.name}</span><small>from {fmtINR(s.price)}*</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <>
              <div className="field">
                <label><Icon name="ruler" size={16} /> Approximate size</label>
                <div className="chiprow wrap">
                  {SIZES.map((s) => <button key={s} className={form.size === s ? 'chip on' : 'chip'} onClick={() => set('size', s)}>{s}</button>)}
                </div>
              </div>
              <div className="field">
                <label><Icon name="pin" size={16} /> Placement</label>
                <div className="chiprow wrap">
                  {PLACEMENTS.map((p) => <button key={p} className={form.placement === p ? 'chip on' : 'chip'} onClick={() => set('placement', p)}>{p}</button>)}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="form-grid">
                <div className="field"><label>Your name</label><input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Full name" autoComplete="name" /></div>
                <div className="field"><label>Phone / WhatsApp</label><input value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="10-digit number" inputMode="tel" autoComplete="tel" /></div>
                <div className="field"><label><Icon name="calendar" size={15} /> Preferred date</label><input type="date" min={today} value={form.date} onChange={(e) => set('date', e.target.value)} /></div>
                <div className="field"><label><Icon name="clock" size={15} /> Preferred time</label>
                  <div className="chiprow wrap">{TIME_PREFS.map((t) => <button key={t} className={form.time === t ? 'chip on' : 'chip'} onClick={() => set('time', t)}>{t}</button>)}</div>
                </div>
                <div className="field"><label>Budget range (optional)</label>
                  <select value={form.budget} onChange={(e) => set('budget', e.target.value)}>
                    <option value="">Prefer to discuss</option>
                    <option>Under ₹3,000</option><option>₹3,000 – ₹6,000</option>
                    <option>₹6,000 – ₹12,000</option><option>₹12,000+</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Describe your idea</label>
                <textarea rows="3" value={form.idea} onChange={(e) => set('idea', e.target.value)} placeholder="Theme, elements, meaning, reference style — anything that helps us picture it." />
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="sheet-rows">
                <div className="rowline"><span>Name</span><strong>{form.name}</strong></div>
                <div className="rowline"><span>Phone</span><strong>{form.phone}</strong></div>
                <div className="rowline"><span>Style</span><strong>{form.style}</strong></div>
                <div className="rowline"><span>Size</span><strong>{form.size}</strong></div>
                <div className="rowline"><span>Placement</span><strong>{form.placement}</strong></div>
                <div className="rowline"><span>Preferred date</span><strong>{fmtDate(form.date)} · {form.time}</strong></div>
                {form.budget && <div className="rowline"><span>Budget</span><strong>{form.budget}</strong></div>}
                {form.idea && <div className="rowline"><span>Your idea</span><strong className="wrap-strong">{form.idea}</strong></div>}
              </div>
              <p className="fineprint">This is an enquiry, not a confirmed booking. The studio confirms design, final quote and slot with you on WhatsApp.</p>
            </>
          )}

          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="book-nav">
            {step > 0 && <button className="btn btn-ghost" onClick={() => { setStep(step - 1); setError('') }}><Icon name="back" size={16} /> Back</button>}
            {step < 3
              ? <button className="btn btn-gold grow" onClick={next}>Continue <Icon name="arrow" size={16} /></button>
              : <button className="btn btn-gold grow" onClick={confirm}><Icon name="check" size={16} /> Confirm enquiry</button>}
          </div>
        </div>
      )}
    </section>
  )
}
