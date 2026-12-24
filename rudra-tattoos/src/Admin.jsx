import { useEffect, useMemo, useState } from 'react'
import Icon, { LogoMark } from './icons.jsx'
import { SERVICES, DESIGNS, CUSTOMERS, REVENUE_30, seedBookings, fmtINR, fmtDate, img } from './data.js'

const STATUSES = ['New enquiry', 'Consultation', 'Confirmed', 'Completed', 'Cancelled']
const NEXT = { 'New enquiry': 'Consultation', Consultation: 'Confirmed', Confirmed: 'Completed' }
const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'bookings', label: 'Bookings', icon: 'calendar' },
  { id: 'services', label: 'Services', icon: 'pen' },
  { id: 'designs', label: 'Designs', icon: 'image' },
  { id: 'customers', label: 'Customers', icon: 'users' },
  { id: 'insights', label: 'Insights', icon: 'chart' },
]

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback()
  } catch { return fallback() }
}

export default function Admin() {
  const [tab, setTab] = useState('dashboard')
  const [bookings, setBookings] = useState(() => load('rudra_bookings_v1', seedBookings))
  const [services, setServices] = useState(() => load('rudra_services_v1', () => SERVICES.map((s) => ({ ...s, active: true }))))
  const [designs, setDesigns] = useState(() => load('rudra_designs_v1', () => DESIGNS.map((d) => ({ ...d }))))
  const [sheet, setSheet] = useState(null) // {kind, item}
  const [range, setRange] = useState(7)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  useEffect(() => { localStorage.setItem('rudra_bookings_v1', JSON.stringify(bookings)) }, [bookings])
  useEffect(() => { localStorage.setItem('rudra_services_v1', JSON.stringify(services)) }, [services])
  useEffect(() => { localStorage.setItem('rudra_designs_v1', JSON.stringify(designs)) }, [designs])

  const revenue = REVENUE_30.slice(-range)
  const maxRev = Math.max(...revenue, 1)
  const monthRevenue = REVENUE_30.reduce((a, b) => a + b, 0)
  const newCount = bookings.filter((b) => b.status === 'New enquiry').length
  const upcoming = bookings.filter((b) => ['Confirmed', 'Consultation'].includes(b.status)).slice(0, 4)
  const pipeline = bookings.filter((b) => !['Completed', 'Cancelled'].includes(b.status)).reduce((a, b) => a + (b.amount || 0), 0)

  const setStatus = (id, status) => {
    setBookings((bs) => bs.map((b) => (b.id === id ? { ...b, status } : b)))
    setSheet((s) => (s && s.kind === 'booking' && s.item.id === id ? { ...s, item: { ...s.item, status } } : s))
  }

  const filteredBookings = useMemo(() => bookings.filter((b) =>
    (statusFilter === 'All' || b.status === statusFilter) &&
    (b.name + b.style + b.id).toLowerCase().includes(query.toLowerCase())), [bookings, query, statusFilter])

  const filteredCustomers = CUSTOMERS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))

  const styleDemand = useMemo(() => {
    const counts = {}
    bookings.forEach((b) => { counts[b.style] = (counts[b.style] || 0) + 1 })
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6)
  }, [bookings])
  const maxDemand = Math.max(...styleDemand.map(([, n]) => n), 1)

  return (
    <div className="admin">
      <div className="admin-head">
        <div className="admin-brand">
          <LogoMark size={40} />
          <div>
            <strong>Rudra Tattoos</strong>
            <span>Studio admin · Ahmedabad</span>
          </div>
        </div>
        <a className="admin-view" href="#/">View site</a>
      </div>
      <p className="admin-demo-note">Demo workspace — sample bookings and figures for preview. New website enquiries appear here automatically.</p>

      <nav className="admin-tabs" aria-label="Admin sections">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
            <Icon name={t.icon} size={17} />{t.label}
            {t.id === 'bookings' && newCount > 0 && <em>{newCount}</em>}
          </button>
        ))}
      </nav>

      <main className="admin-main">
        {tab === 'dashboard' && (
          <>
            <div className="kpi-grid">
              <div className="kpi"><span><Icon name="wallet" size={16} /> Revenue · 30 days</span><strong>{fmtINR(monthRevenue)}</strong><small>Illustrative demo figures</small></div>
              <div className="kpi"><span><Icon name="calendar" size={16} /> Open bookings</span><strong>{bookings.filter((b) => !['Completed', 'Cancelled'].includes(b.status)).length}</strong><small>{newCount} new enquiries waiting</small></div>
              <div className="kpi"><span><Icon name="chart" size={16} /> Pipeline value</span><strong>{fmtINR(pipeline)}</strong><small>Quoted, not yet completed</small></div>
              <div className="kpi"><span><Icon name="users" size={16} /> Customers</span><strong>{CUSTOMERS.length}</strong><small>{CUSTOMERS.filter((c) => c.visits > 1).length} returning clients</small></div>
            </div>

            <section className="panel">
              <div className="panel-head">
                <h3>Revenue</h3>
                <div className="seg">
                  {[7, 30].map((r) => <button key={r} className={range === r ? 'on' : ''} onClick={() => setRange(r)}>{r} days</button>)}
                </div>
              </div>
              <div className="chart" role="img" aria-label={`Revenue bar chart, last ${range} days`}>
                {revenue.map((v, i) => (
                  <div className="bar-wrap" key={i} title={fmtINR(v)}>
                    <div className="bar" style={{ height: `${Math.max(3, (v / maxRev) * 100)}%` }} />
                    {range === 7 && <small>{['6d', '5d', '4d', '3d', '2d', '1d', 'Today'][i]}</small>}
                  </div>
                ))}
              </div>
              <div className="rowline"><span>Total · {range} days</span><strong>{fmtINR(revenue.reduce((a, b) => a + b, 0))}</strong></div>
              <div className="rowline"><span>Daily average</span><strong>{fmtINR(Math.round(revenue.reduce((a, b) => a + b, 0) / range))}</strong></div>
              <div className="rowline"><span>Best day</span><strong>{fmtINR(maxRev)}</strong></div>
            </section>

            <section className="panel">
              <div className="panel-head"><h3>Coming up</h3><button className="linkbtn" onClick={() => setTab('bookings')}>All bookings</button></div>
              {upcoming.map((b) => (
                <button className="listcard" key={b.id} onClick={() => setSheet({ kind: 'booking', item: b })}>
                  <div className="rowline"><span className="lc-title">{b.name}</span><strong>{fmtINR(b.amount)}</strong></div>
                  <div className="rowline muted"><span>{b.style} · {b.placement}</span><span>{fmtDate(b.date)}</span></div>
                  <span className={`pill st-${b.status.replace(/\s/g, '')}`}>{b.status}</span>
                </button>
              ))}
            </section>
          </>
        )}

        {tab === 'bookings' && (
          <>
            <div className="searchbar"><Icon name="search" size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, style or ID…" /></div>
            <div className="chiprow">
              {['All', ...STATUSES].map((s) => <button key={s} className={statusFilter === s ? 'chip on' : 'chip'} onClick={() => setStatusFilter(s)}>{s}</button>)}
            </div>
            {filteredBookings.length === 0 && <p className="empty">No bookings match. New website enquiries will appear here.</p>}
            {filteredBookings.map((b) => (
              <article className="listcard static" key={b.id}>
                <button className="lc-main" onClick={() => setSheet({ kind: 'booking', item: b })}>
                  <div className="rowline"><span className="lc-title">{b.name}</span><strong>{fmtINR(b.amount)}</strong></div>
                  <div className="rowline muted"><span>{b.id} · {b.style}</span><span>{fmtDate(b.date)} · {b.time}</span></div>
                  <div className="rowline muted"><span>{b.placement} · {b.size}</span><span className={`pill st-${b.status.replace(/\s/g, '')}`}>{b.status}</span></div>
                </button>
                {NEXT[b.status] && (
                  <button className="advance" onClick={() => setStatus(b.id, NEXT[b.status])}>
                    Move to {NEXT[b.status]} <Icon name="arrow" size={15} />
                  </button>
                )}
              </article>
            ))}
          </>
        )}

        {tab === 'services' && (
          <>
            <p className="panel-note">Starting prices shown on the website. Edit a price or pause a service — changes save on this device.</p>
            {services.map((s) => (
              <article className="listcard static" key={s.id}>
                <div className="svc-row">
                  <img src={img(s.image)} alt="" />
                  <div className="svc-info">
                    <div className="rowline"><span className="lc-title">{s.name}</span><strong>{fmtINR(s.price)}+</strong></div>
                    <div className="rowline muted"><span>{s.duration}</span><span>{s.active ? 'Live on website' : 'Paused'}</span></div>
                  </div>
                </div>
                <div className="svc-actions">
                  <label>Starting price ₹
                    <input type="number" min="0" step="100" value={s.price}
                      onChange={(e) => setServices((ss) => ss.map((x) => x.id === s.id ? { ...x, price: Number(e.target.value) || 0 } : x))} />
                  </label>
                  <button className={s.active ? 'toggle on' : 'toggle'} aria-pressed={s.active}
                    onClick={() => setServices((ss) => ss.map((x) => x.id === s.id ? { ...x, active: !x.active } : x))}>
                    {s.active ? 'Live' : 'Paused'}
                  </button>
                </div>
              </article>
            ))}
          </>
        )}

        {tab === 'designs' && (
          <>
            <p className="panel-note">Gallery pieces shown on the website. Tap a design for details.</p>
            <div className="design-grid">
              {designs.map((d) => (
                <button className="design-card" key={d.id} onClick={() => setSheet({ kind: 'design', item: d })}>
                  <img src={img(d.image)} alt={d.title} />
                  <span className="dc-body"><strong>{d.title}</strong><small>{d.style} · {d.status}</small></span>
                </button>
              ))}
            </div>
          </>
        )}

        {tab === 'customers' && (
          <>
            <div className="searchbar"><Icon name="search" size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search customers…" /></div>
            {filteredCustomers.map((c) => (
              <button className="listcard" key={c.id} onClick={() => setSheet({ kind: 'customer', item: c })}>
                <div className="rowline"><span className="lc-title">{c.name}</span><strong>{fmtINR(c.spent)}</strong></div>
                <div className="rowline muted"><span>{c.phone}</span><span>{c.visits} visit{c.visits > 1 ? 's' : ''}</span></div>
                <div className="rowline muted"><span>Last style</span><span>{c.lastStyle}</span></div>
              </button>
            ))}
          </>
        )}

        {tab === 'insights' && (
          <>
            <section className="panel">
              <div className="panel-head"><h3>Most requested styles</h3></div>
              {styleDemand.map(([style, n]) => (
                <div className="demand" key={style}>
                  <div className="rowline"><span>{style}</span><strong>{n} enquir{n === 1 ? 'y' : 'ies'}</strong></div>
                  <div className="track"><div style={{ width: `${(n / maxDemand) * 100}%` }} /></div>
                </div>
              ))}
            </section>
            <section className="panel">
              <div className="panel-head"><h3>Enquiry funnel</h3></div>
              {STATUSES.slice(0, 4).map((s) => (
                <div className="rowline" key={s}><span>{s}</span><strong>{bookings.filter((b) => b.status === s).length}</strong></div>
              ))}
              <div className="rowline"><span>Returning customers</span><strong>{Math.round((CUSTOMERS.filter((c) => c.visits > 1).length / CUSTOMERS.length) * 100)}%</strong></div>
              <div className="rowline"><span>Average booking value</span><strong>{fmtINR(Math.round(bookings.reduce((a, b) => a + (b.amount || 0), 0) / Math.max(bookings.length, 1)))}</strong></div>
              <p className="panel-note">Demo insights from sample data — the live version would track real enquiries, sources and repeat visits.</p>
            </section>
          </>
        )}
      </main>

      {sheet && (
        <div className="sheet-backdrop" onClick={() => setSheet(null)}>
          <div className="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-grab" />
            <button className="sheet-x" onClick={() => setSheet(null)} aria-label="Close"><Icon name="x" size={20} /></button>
            {sheet.kind === 'booking' && (
              <>
                <h3>{sheet.item.name}</h3>
                <span className={`pill st-${sheet.item.status.replace(/\s/g, '')}`}>{sheet.item.status}</span>
                <div className="sheet-rows">
                  <div className="rowline"><span>Booking ID</span><strong>{sheet.item.id}</strong></div>
                  <div className="rowline"><span>Phone</span><strong>{sheet.item.phone}</strong></div>
                  <div className="rowline"><span>Style</span><strong>{sheet.item.style}</strong></div>
                  <div className="rowline"><span>Size</span><strong>{sheet.item.size}</strong></div>
                  <div className="rowline"><span>Placement</span><strong>{sheet.item.placement}</strong></div>
                  <div className="rowline"><span>Preferred date</span><strong>{fmtDate(sheet.item.date)} · {sheet.item.time}</strong></div>
                  <div className="rowline"><span>Quoted amount</span><strong>{fmtINR(sheet.item.amount)}</strong></div>
                </div>
                {sheet.item.notes && <p className="sheet-note">{sheet.item.notes}</p>}
                <div className="chiprow">
                  {STATUSES.map((s) => (
                    <button key={s} className={sheet.item.status === s ? 'chip on' : 'chip'} onClick={() => setStatus(sheet.item.id, s)}>{s}</button>
                  ))}
                </div>
              </>
            )}
            {sheet.kind === 'customer' && (
              <>
                <h3>{sheet.item.name}</h3>
                <div className="sheet-rows">
                  <div className="rowline"><span>Phone</span><strong>{sheet.item.phone}</strong></div>
                  <div className="rowline"><span>Visits</span><strong>{sheet.item.visits}</strong></div>
                  <div className="rowline"><span>Total spent</span><strong>{fmtINR(sheet.item.spent)}</strong></div>
                  <div className="rowline"><span>Last style</span><strong>{sheet.item.lastStyle}</strong></div>
                </div>
                <p className="sheet-note">{sheet.item.note}</p>
              </>
            )}
            {sheet.kind === 'design' && (
              <>
                <img className="sheet-img" src={img(sheet.item.image)} alt={sheet.item.title} />
                <h3>{sheet.item.title}</h3>
                <div className="sheet-rows">
                  <div className="rowline"><span>Style</span><strong>{sheet.item.style}</strong></div>
                  <div className="rowline"><span>Placement</span><strong>{sheet.item.placement}</strong></div>
                  <div className="rowline"><span>Size</span><strong>{sheet.item.size}</strong></div>
                  <div className="rowline"><span>Status</span><strong>{sheet.item.status}</strong></div>
                </div>
                <div className="chiprow">
                  {['Custom piece', 'Detail study', 'Studio'].map((s) => (
                    <button key={s} className={sheet.item.status === s ? 'chip on' : 'chip'}
                      onClick={() => {
                        setDesigns((ds) => ds.map((d) => d.id === sheet.item.id ? { ...d, status: s } : d))
                        setSheet({ ...sheet, item: { ...sheet.item, status: s } })
                      }}>{s}</button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
