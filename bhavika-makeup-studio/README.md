# Bhavika Makeup Studio — Demo Website

Premium demo site: bridal/party/HD/airbrush makeup, hairstyling, makeup academy
(incl. Self-Makeup Masterclass), gallery, booking + enrol-enquiry flow, WhatsApp CTA
(+91 9429447209), Ahmedabad, studio open 24 hours. No address/ratings invented;
prices and course fees are illustrative.

- React + Vite, `base: './'`, hash routing (`#/admin` for the admin demo),
  relative image paths — works from any subpath (e.g. GitHub Pages project site).
- Admin demo: dashboard + revenue chart, bookings/enquiries with detail bottom
  sheet and Pending → Confirmed → Completed/Cancelled status, services and
  courses price editing (updates the site instantly), customers, growth insights.
- Data is stored in the browser (localStorage keys `bhavika-*`); it is a demo,
  not a live booking backend.

Run: `npm install && npm run dev` · Build: `npm run build` (output in `dist/`)
