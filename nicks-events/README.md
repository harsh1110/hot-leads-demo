# Nick's Events — Premium Event Planner Demo
React + Vite, fully mobile responsive, hash routing, relative asset paths (`base:'./'`) for subpath hosting at demo.balkrishnainfotech.com/nicks-events/.

- Business: Nick's Events, Ahmedabad event/wedding planner. Phone/WhatsApp: 9724749009.
- No invented address, hours or ratings. Package prices are illustrative demo prices; reviews are generic samples, labelled as such.
- Gallery/hero visuals are inline SVG scenes (no stock photos), so the demo is self-contained.
- Features: 8 event packages (wedding, sangeet, haldi/mehndi, engagement, birthday, corporate, baby shower), gallery, 2-step enquiry flow (event type/date/guests/budget → name/phone → confirm), WhatsApp CTA, admin at `#/admin` (dashboard with 7/30-day revenue chart, enquiries list + detail bottom sheet + status changes, package price/popular edit, customers, insights + growth cards). Enquiries and package edits persist in localStorage; new website enquiries appear in admin instantly.

Run: `npm install && npm run build` → deploy `dist/` under the `/nicks-events/` subpath.
