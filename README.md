# Urben Living — Designed to Define Your Space

A complete, responsive, static multi-page e-commerce website for **Urben Living**, a timeless-meets-modern Indian furniture brand crafted in solid Sheesham, roasted walnut, handwoven rattan cane, Indian marble, brushed brass, and plush velvet.

> **Academic Project Notice:** This website was created for a college web development project. Product specifications, INR prices, showroom addresses, testimonials, and checkout flows are illustrative.

---

## Key Features

- **24-Product Dynamic Catalog (`js/products.js`):** Across 5 categories (*Beds*, *Dining*, *Seating*, *Tables*, *Storage*) and 4 room collections (*Bedroom*, *Dining*, *Living*, *Cafe & Hospitality*).
- **Real-Time Filtering, Sorting & Search (`js/filter.js`):** Multi-select Category, Material, and Room filters, max-price slider, live search input, active filter chips, URL query-parameter pre-filtering (`shop.html?category=Beds`), and 5 sort modes.
- **Reusable Product Detail Template (`product.html?id=...`):** Multi-image gallery with click-to-zoom lightbox, specification table, quantity selector, care/delivery accordions, *Enquire Now* modal, and related products.
- **Persistent Cart & Wishlist (`js/cart.js`):** `localStorage`-backed cart and wishlist counters across all pages, quantity updates, savings calculation, demo promo code (`URBEN10`), and validated mock checkout.
- **13 Complete Static Pages:** Home, Shop, Product Detail, Collections, About Us, Contact (with validation & SVG map placeholder), Cart & Wishlist, FAQ, Shipping & Returns, Warranty & Care, Privacy Policy, Terms & Conditions, and 404.
- **Responsive & Accessible:** Tested across `360px`, `768px`, `1024px`, and `1440px` viewports with sticky header, mobile drawer, skip-to-content link, ARIA attributes, and keyboard support.

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (Custom Properties, Grid, Flexbox, responsive breakpoints), Google Fonts (`Playfair Display`, `Poppins`)
- **Interactivity:** Vanilla JavaScript (ES6+, `localStorage`, `URLSearchParams`, `IntersectionObserver`)
- **Hosting:** Zero-build static architecture ready for **GitHub Pages** using relative asset paths throughout.

---

## Folder Structure

```text
urben-living/
├── index.html
├── shop.html
├── product.html
├── collections.html
├── about.html
├── contact.html
├── cart.html
├── faq.html
├── shipping-returns.html
├── warranty-care.html
├── privacy-policy.html
├── terms.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── .gitignore
├── README.md
├── .github/
│   └── workflows/
│       └── pages.yml
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── products.js
│   ├── cart.js
│   ├── filter.js
│   └── main.js
├── docs/
│   ├── Project-Summary.md
│   └── wireframes/
│       ├── README.md
│       ├── home.svg
│       ├── shop.svg
│       ├── product.svg
│       ├── about.svg
│       └── contact.svg
└── assets/
    ├── icons/
    │   └── favicon.svg
    └── images/
        ├── beds/
        ├── brand/
        ├── dining/
        ├── seating/
        ├── storage/
        └── tables/
```

---

## How to Run Locally

Because the data layer is loaded via `js/products.js` (not `fetch()` on local JSON), the site works both over a local web server and directly in a browser:

1. **Recommended (local HTTP server):**
   - With VS Code **Live Server**, right-click `index.html` → *Open with Live Server*.
   - Or with Python: `python -m http.server 8080` and visit `http://localhost:8080`.
2. **Direct file open:** Double-click `index.html` to open it in Chrome, Edge, or Firefox.

---

## Deploying to GitHub Pages

1. Create a new public GitHub repository named `urben-living`.
2. Initialize Git in this folder and push to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial complete Urben Living static e-commerce site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/urben-living.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save** (or select **GitHub Actions** to use the included `.github/workflows/pages.yml`).
5. Your live site will publish at `https://<your-username>.github.io/urben-living/`.

---

## Assumptions Made

- **Brand & Currency:** Assumed India-focused mass-premium pricing in INR (`₹13,499` – `₹72,999`) with complimentary white-glove delivery and 2–5 year illustrative warranties.
- **Logo Integration:** Preserved the exact white-on-black `Urben Living` logo untouched inside a `#000000` header and footer with `mix-blend-mode: screen`.
- **Contact & Team Details:** Used safe placeholder details (`hello@urbenliving.example`, `+91 00000 00000`, `Sample Showroom Address, Indiranagar, Bengaluru, India`, and generic team role placeholders).
- **Testimonials:** Marked all sample reviews explicitly as *"Sample customer feedback for academic project"*.
- **No Backend:** Contact, newsletter, product enquiry, and checkout flows run client-side with validation and confirmation UI; cart and wishlist persist via `localStorage`.

---

## Image Credits & Visual Strategy

1. **User-Provided Reference Images (10):** Used directly for the brand logo (`brand/urben-living-logo.jpg`), hero & signature products (`jaipur-carved-sheesham-bed.jpg`, `cane-weave-bedside-table.jpg`, `amber-velvet-cane-armchair.jpg`, `nizam-oval-dining-table.jpg`, `carrara-marble-bistro-table.jpg`, `walnut-x-base-joinery.jpg`, `deccan-live-edge-dining-table.jpg`, `heritage-four-poster-bed.jpg`, `noir-marble-bar-table.jpg`).
2. **Studio Crops from Provided Scenes (4):** Cropped cleanly from the user's multi-piece photography (`saddle-woven-dining-chair.jpg`, `parisian-seagrass-chair.jpg`, `ivory-boucle-bar-stool.jpg`, `colonial-three-drawer-nightstand.jpg`).
3. **AI-Generated Studio Photographs (4):** Generated in matching warm cream (`#F5E6D3`) studio lighting (`jodhpur-cane-platform-bed.jpg`, `udaipur-wingback-velvet-bed.jpg`, `malabar-sheesham-dining-table.jpg`, `rajputana-velvet-sofa.jpg`).
4. **Custom Studio SVG Elevations (8):** Hand-authored architectural SVG renderings in the exact cream/walnut/rattan/brass palette for the remaining 8 catalog pieces (`awadh-low-profile-bed.svg`, `kochi-rattan-lounge-chair.svg`, `solapur-fluted-coffee-table.svg`, `bikaner-marble-nesting-tables.svg`, `varanasi-cane-console-table.svg`, `jaipur-sheesham-study-desk.svg`, `surya-cane-sideboard.svg`, `darbar-sheesham-bookshelf.svg`) after image-generation quota limits were reached.
