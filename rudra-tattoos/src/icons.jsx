const P = {
  pen: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
  portrait: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" /></>,
  geometric: <><path d="M12 2.5 21 8v8l-9 5.5L3 16V8Z" /><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5V8.8M21 8l-5.6 2.4M3 8l5.6 2.4M12 21.5v-6.3" /></>,
  blackwork: <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" /></>,
  colour: <><path d="M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 1 1-12 0C6 10.6 8.5 7.2 12 3Z" /><circle cx="9.5" cy="14" r="1.4" /></>,
  fineline: <><path d="M4 20c6-1 14-9 16-16-7 2-15 10-16 16Z" /><path d="M4 20c2-6 6-10 11-13" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  ring: <><circle cx="12" cy="14" r="6.5" /><circle cx="12" cy="5" r="2.2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  shield: <><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6Z" /><path d="m9 12 2 2 4-4.5" /></>,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  arrow: <><path d="M4 12h15M13 6l6 6-6 6" /></>,
  back: <><path d="M20 12H5M11 6l-6 6 6 6" /></>,
  x: <path d="M5 5l14 14M19 5L5 19" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  chat: <><path d="M21 12a9 9 0 1 1-4.4-7.6L21 3l-1.2 4.2c.8 1.4 1.2 3 1.2 4.8Z" /><path d="M8.5 10.5c.5 2.5 2.5 4.5 5 5l1.5-1.5 3 1c-.3 1.7-1.6 2.5-3.2 2.2C10 16.4 7.6 14 6.8 9.2 6.5 7.6 7.3 6.3 9 6l1 3Z" /></>,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 5.2a3.5 3.5 0 0 1 0 6.3M18.5 14.9c1.7.8 2.7 2.4 3 5.1" /></>,
  grid: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m4 18 5-5 3 3 4-4 4 4" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.6-4.6" /></>,
  wallet: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M16.5 15h.01" /></>,
  ruler: <><rect x="2.5" y="9" width="19" height="7" rx="1" /><path d="M7 9v3M11 9v3M15 9v3" /></>,
  pin: <><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></>,
  droplet: <path d="M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 1 1-12 0C6 10.6 8.5 7.2 12 3Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.5 4.5l1.8 1.8M17.7 17.7l1.8 1.8M19.5 4.5l-1.8 1.8M6.3 17.7l-1.8 1.8" /></>,
  heart: <path d="M12 20.5S3.5 15 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3c0 5.7-8.5 11.2-8.5 11.2Z" />,
}

export default function Icon({ name, size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name] || P.spark}
    </svg>
  )
}

export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="21.5" stroke="#c9974f" strokeWidth="1.6" />
      <path d="M24 9v22M24 15c-5 0-8-2.5-8-7M24 15c5 0 8-2.5 8-7M16 8v6M32 8v6M24 31l-3.5 7h7Z" stroke="#f3ead9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
