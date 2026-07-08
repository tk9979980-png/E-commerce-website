# LUMEN — Premium E-Commerce Website

A complete, responsive, multi-page e-commerce front end built with HTML5, CSS3, vanilla JavaScript, and Font Awesome (no build step required).

## Design

- **Brand:** LUMEN — a premium marketplace for considered audio, wearables, bags, footwear, laptops, cameras, and accessories.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (prices, SKUs, data).
- **Palette:** warm paper background, deep teal accent, amber secondary accent, with a full dark mode.
- **Signature details:** viewfinder-style corner brackets on the hero and product cards, plus a scrolling spec ticker under the hero — both nod to the camera/photography category in the catalog.

## Structure

```
/
├── index.html            Home page
├── products.html         Product listing with filters, sort, search, pagination
├── product-details.html  Gallery, tabs, variants, related & recently viewed
├── cart.html              Cart with coupon, shipping & tax calculation
├── checkout.html          Multi-section checkout form with validation
├── orders.html             Order history with tracking progress
├── services.html          Service/benefit cards
├── blog.html               Blog listing with search & category filter
├── blog-details.html      Full article layout
├── contact.html            Contact form, info, FAQ accordion
├── css/
│   ├── style.css          Design system & components
│   └── responsive.css     Breakpoints (desktop → 320px)
├── js/
│   ├── app.js              Theme toggle, mobile nav, toasts, reveal, FAQ, countdown
│   ├── cart.js              Cart/wishlist/checkout/orders logic (localStorage)
│   ├── search.js            Header live search
│   └── products.js          Product data + grid rendering + filtering/sorting
├── images/                 (placeholder images are loaded live from picsum.photos)
├── assets/
└── README.md
```

## Functionality implemented

- Responsive sticky header with live search, cart/wishlist counters, and a slide-in mobile menu
- Product grid with category/brand/price/rating filters, sorting, live search, and "Load More" pagination
- Product details page with gallery + zoom, color/size selectors, quantity stepper, tabs, related & recently viewed products
- Cart with quantity controls, coupon codes (`LUMEN10`, `WELCOME15`), shipping & tax calculation, and an empty state
- Checkout with validated multi-section form and payment method selection
- Orders page with status pills and a visual tracking progress bar
- Wishlist and cart persisted via `localStorage`
- Toast notifications, scroll-reveal animation, back-to-top button, light/dark theme toggle (persisted)
- Quick View modal, FAQ accordion, newsletter and contact form validation, flash-sale countdown timer

## Notes

- All product imagery uses `picsum.photos` as a lightweight, license-free placeholder source — swap the `img`/`img2` URLs in `js/products.js` for real product photography before going live.
- All data (products, orders, blog posts) lives in the JS files for easy editing without a backend.
- No external JS frameworks are required; only Font Awesome and Google Fonts are loaded from CDNs.
