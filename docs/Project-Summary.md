# Urben Living — Academic Project Summary Document

**Brand Name:** Urben Living  
**Tagline:** *Designed to Define Your Space*  
**Project Type:** Static Multi-Page Furniture E-Commerce Website (College Submission)  
**Target Hosting:** GitHub Pages (Static HTML5 / CSS3 / Vanilla JS)

---

## 1. Executive Summary & Assumed Business Profile

Urben Living is positioned as an established, mass-premium Indian furniture and lifestyle brand bridging traditional Indian woodworking craftsmanship with clean, contemporary urban silhouettes.

- **Core Material DNA:** Seasoned solid Sheesham wood, solid walnut, natural split rattan cane webbing, honed Indian marble, cast iron, solid brushed brass hardware, and jewel-toned velvet or linen upholstery.
- **Price Architecture (Illustrative INR):** Accessible heirloom pricing spanning ₹13,499 (bedside tables) to ₹72,999 (solid four-poster canopy beds).
- **Geographic Scope (Illustrative):** Flagship studio showroom concept in Bengaluru with pan-India white-glove delivery and assembly.
- **Note:** All business credentials, showroom addresses, phone numbers (`+91 00000 00000`), emails (`hello@urbenliving.example`), prices, and sample testimonials are illustrative for academic demonstration.

---

## 2. Website Goals

1. **Brand Positioning:** Convey an established, editorial furniture brand aesthetic rather than a basic academic prototype.
2. **Product Discovery:** Enable intuitive browsing across 24 furniture pieces via category, material, room, budget slider, sort options, and live keyword search.
3. **Interactive E-Commerce Experience:** Provide dynamic product detail views, image zoom/lightbox, `localStorage`-backed shopping cart and wishlist persistence, promo code evaluation (`URBEN10`), and a simulated checkout flow—all without a backend.
4. **Deployment Readiness:** Run reliably from any static server or GitHub Pages repository subpath (`/urben-living/`) using strictly relative asset paths.

---

## 3. Target Audience

- **Homeowners & Families:** Seeking durable solid Sheesham beds, 6–8 seater dining tables, and timeless storage credenzas.
- **Young Urban Professionals:** Furnishing modern apartments with compact rattan bedside tables, study desks, and accent velvet seating.
- **Interior Designers & Architects:** Looking for cohesive material palettes (walnut + brass + cane + navy velvet) and custom enquiry workflows.
- **Cafes & Boutique Hospitality:** Sourcing commercial-ready marble bistro tables, cast-iron pedestals, seagrass chairs, and bar-height stools.

---

## 4. Required & Implemented Features

- **13 Linked Static Pages:** Home, Shop Catalog, Dynamic Product Detail (`product.html?id=...`), Collections, About Us, Contact, Cart & Wishlist, FAQ, Shipping & Returns, Warranty & Care, Privacy Policy, Terms & Conditions, and custom 404.
- **Catalog Engine (`js/products.js` & `js/filter.js`):** 24 structured products filtered simultaneously across Category, Material, Room, Maximum Price, Live Search, and Sort Order (`Popularity`, `New Arrivals`, `Price Low–High`, `Price High–Low`, `Name A–Z`), with URL query-parameter deep linking and removable filter chips.
- **Persistent Cart & Wishlist (`js/cart.js`):** `localStorage` persistence, quantity steppers, savings breakdown, demo promo code (`URBEN10`), and validated mock checkout confirmation.
- **UI/UX Enhancements:** Sticky navigation header, mobile slide-out drawer, expandable search drawer, smooth scroll-reveal animations (`IntersectionObserver` with `prefers-reduced-motion` support), image lightbox zoom, accordions, toast notifications, and back-to-top button.
- **SEO & Accessibility:** Semantic HTML5 landmarks, skip-to-content link, ARIA states, keyboard-focusable controls, Open Graph metadata, SVG favicon, `robots.txt`, and `sitemap.xml`.

---

## 5. Design System & Visual Decisions

| Element | Decision | Rationale |
| :--- | :--- | :--- |
| **Color Palette** | Ivory/Cream (`#FBF7F2`, `#F5E6D3`), Rich Walnut (`#5A2E12`), Terracotta (`#B8651B`), Brushed Brass (`#C9A24B`), Deep Navy (`#142B47`), Black (`#000000`) | Extracted directly from the supplied product photography and logo. The `#000000` header/footer paired with `mix-blend-mode: screen` integrates the provided white-on-black logo seamlessly without altering the original asset. |
| **Typography** | `Playfair Display` (Headings) + `Poppins` (Body & UI) via Google Fonts | Balances editorial serif warmth with crisp geometric legibility for prices, specs, and filters. |
| **Layout** | CSS Grid & Flexbox, Mobile-First Breakpoints (`360px`, `768px`, `1024px`, `1440px`) | Zero CSS framework overhead, fast first paint, and full control over responsive card density. |
| **Data Layer** | Client-side `PRODUCTS` JS array (`js/products.js`) | Guarantees zero CORS issues if opened locally via `file://` as well as on GitHub Pages HTTP(S). |

---

## 6. Tools & Technologies Used

- **HTML5 & CSS3:** Semantic markup, CSS Custom Properties, Grid, Flexbox, responsive media queries.
- **Vanilla JavaScript (ES6+):** DOM rendering, URLSearchParams routing, `localStorage` state management, client-side form validation, `IntersectionObserver`.
- **Visual Assets Strategy:**
  - All 10 user-provided brand & product photographs preserved and organized under `assets/images/`.
  - 4 high-resolution product detail crops derived from user-provided multi-item lifestyle scenes.
  - 4 studio photographs generated via AI image generation matching the warm cream/walnut lighting style.
  - 8 bespoke architectural studio SVG elevations crafted in the exact Urben Living palette where image generation quota was reached.
- **Version Control & Hosting Target:** Git + GitHub Pages (`main` branch root or GitHub Actions).
