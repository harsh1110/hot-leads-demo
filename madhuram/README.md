# Madhuram — Premium Kitchenware & Crockery Demo

Demo e-commerce storefront for **Madhuram** (@madhuram.luxurious), Ahmedabad.
Phone / WhatsApp: 9825033963. No address, hours or ratings are shown (none provided).
All prices are illustrative and marked as demo prices in the UI.

## Run
```bash
npm install
npm run dev     # local dev
npm run build   # production build into dist/ (base './', hash routing — works from any subpath)
```

## What's inside
- Home: hero, shop-by-category, bestsellers, gifting banner, why-Madhuram
- Shop: 16 kitchenware/crockery products, search, category filter, sort, in-stock filter
- Product detail: specs (label/value), quantity, add to cart, buy now, wishlist, WhatsApp enquiry
- Cart: quantity edit, free delivery above ₹999, order summary
- Checkout: delivery form + UPI / Cash on Delivery (demo, no real payment), order confirmation
- Wishlist
- Admin at `#/admin` (no site header/topbar, sticky tabs): Dashboard with sales chart,
  Orders with bottom-sheet detail + status update, Products price/stock editing,
  Customers, Insights growth cards. Demo orders placed in checkout appear in admin.
- Mobile: hamburger dropdown menu, pinned bottom navigation, WhatsApp float button
- Product visuals are self-contained CSS/SVG illustrations (no external images)
