# Rudra Tattoos — Demo Site

Premium React + Vite demo for Rudra Tattoos, Ahmedabad (WhatsApp +91 79908 06905).

- Relative base (`./`) + hash routing — serve `dist/` from any sub-path.
- Public site: hero, 8 styles/services with illustrative starting prices, filterable
  gallery with detail sheet, process, aftercare, FAQ, and a 4-step booking enquiry
  (style → size/placement → date/details → review/confirm) that opens a pre-filled
  WhatsApp summary to wa.me/917990806905 and saves the enquiry to the admin.
- Admin: `#/admin` — dashboard KPIs + 7/30-day revenue chart, bookings with status
  flow (New enquiry → Consultation → Confirmed → Completed), services with editable
  starting prices and live/paused toggle, designs, customers, insights. Detail views
  open as bottom sheets. Demo data persists in localStorage.
- Images live in `public/images/` and as base64 in `images-b64/*.b64`
  (decode each `.b64` back to `public/images/<name>` to restore).

```sh
npm install
npm run build   # -> dist/
```

Prices are illustrative demo figures. No address, ratings or review counts are shown.
