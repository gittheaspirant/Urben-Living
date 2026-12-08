/**
 * Urben Living — Core Site Interactions & Page Initializers
 * Handles navigation, search drawer, scroll animations, accordions,
 * product detail view, lightbox, forms, and checkout simulation.
 */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof UrbenStore !== "undefined") {
    UrbenStore.updateBadges();
  }

  initHeaderAndDrawers();
  initScrollEffects();
  initAccordions();
  initHomeShowcase();
  initProductDetailPage();
  initCartAndCheckout();
  initNewsletterForms();
  initContactForm();
});

function initHeaderAndDrawers() {
  const header = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const mobileCloseBtn = document.getElementById("mobile-nav-close");

  const searchToggleBtn = document.getElementById("search-toggle-btn");
  const searchDrawer = document.getElementById("search-bar-drawer");
  const headerSearchForm = document.getElementById("header-search-form");

  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    });
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileDrawer.classList.add("open");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    });

    const closeDrawer = () => {
      mobileDrawer.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    };

    if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", closeDrawer);
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  if (searchToggleBtn && searchDrawer) {
    searchToggleBtn.addEventListener("click", () => {
      const isOpen = searchDrawer.classList.toggle("open");
      searchToggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        const input = searchDrawer.querySelector("input");
        if (input) input.focus();
      }
    });
  }

  if (headerSearchForm) {
    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = headerSearchForm.querySelector("input");
      const q = input ? input.value.trim() : "";
      window.location.href = q ? `shop.html?q=${encodeURIComponent(q)}` : "shop.html";
    });
  }
}

function initScrollEffects() {
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 420);
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
}

function initAccordions() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function initHomeShowcase() {
  const bestsellersGrid = document.getElementById("home-bestsellers-grid");
  if (bestsellersGrid && typeof PRODUCTS !== "undefined") {
    const featuredIds = [
      "ul-bed-01",
      "ul-sto-01",
      "ul-sea-01",
      "ul-din-01",
      "ul-din-02",
      "ul-sea-05",
      "ul-bed-02",
      "ul-din-03"
    ];
    const items = featuredIds.map(getProductById).filter(Boolean);
    bestsellersGrid.innerHTML = items.map(renderProductCardHTML).join("");
  }
}

/**
 * Product Detail Page (product.html?id=...)
 */
function initProductDetailPage() {
  const pdpRoot = document.getElementById("product-detail-root");
  if (!pdpRoot || typeof PRODUCTS === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || PRODUCTS[0].id;
  const product = getProductById(id) || PRODUCTS[0];

  document.title = `${product.name} | Urben Living`;

  const bcCurrent = document.getElementById("pdp-breadcrumb-name");
  if (bcCurrent) bcCurrent.textContent = product.name;

  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  pdpRoot.innerHTML = `
    <div class="product-detail-grid">
      <div>
        <div class="gallery-main" id="pdp-gallery-main" role="button" tabindex="0" aria-label="Click to zoom image">
          <img id="pdp-main-img" src="${product.images[0]}" alt="${product.name}" />
          <span class="gallery-zoom-hint">Click to Zoom</span>
        </div>
        <div class="gallery-thumbs" id="pdp-thumbs">
          ${product.images
            .map(
              (src, idx) => `
              <button type="button" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-thumb-src="${src}" aria-label="View angle ${idx + 1}">
                <img src="${src}" alt="${product.name} view ${idx + 1}" />
              </button>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="pdp-info">
        <span class="eyebrow">${product.category} • ${product.room}</span>
        <h1>${product.name}</h1>
        <p style="color: var(--text-secondary); margin-bottom: 16px;">${product.description}</p>

        <div class="pdp-price-box">
          <span class="pdp-price-current">${formatINR(product.price)}</span>
          ${product.originalPrice ? `<span class="pdp-price-original">${formatINR(product.originalPrice)}</span>` : ""}
          ${discountPct > 0 ? `<span class="price-discount">Save ${discountPct}%</span>` : ""}
        </div>

        <div class="pdp-actions-row">
          <div class="qty-selector">
            <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">−</button>
            <input type="number" id="pdp-qty" value="1" min="1" max="10" aria-label="Quantity" />
            <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" id="pdp-add-btn" class="btn btn-primary btn-lg" data-add-cart="${product.id}">
            Add to Cart
          </button>
          <button type="button" id="pdp-enquire-btn" class="btn btn-outline btn-lg">
            Enquire Now
          </button>
          <button type="button" class="btn btn-outline btn-lg ${UrbenStore.isWishlisted(product.id) ? "active" : ""}" data-wish-btn="${product.id}">
            ♡ Save
          </button>
        </div>

        <table class="specs-table" aria-label="Product Specifications">
          <tbody>
            <tr><th>Primary Material</th><td>${product.materialsList}</td></tr>
            <tr><th>Finish</th><td>${product.finish}</td></tr>
            <tr><th>Dimensions</th><td>${product.dimensions}</td></tr>
            <tr><th>Approx. Weight</th><td>${product.weight}</td></tr>
            <tr><th>Warranty</th><td>${product.warranty}</td></tr>
            <tr><th>Delivery</th><td>${product.delivery}</td></tr>
          </tbody>
        </table>

        <div class="accordion-item open">
          <button type="button" class="accordion-trigger" aria-expanded="true">
            <span>Care & Maintenance Instructions</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">${product.care}</div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger" aria-expanded="false">
            <span>Shipping, Assembly & Returns</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            ${product.delivery}. Includes complimentary room-of-choice placement and packaging removal. 14-day easy return policy on unused items in original condition.
          </div>
        </div>
      </div>
    </div>
  `;

  // Re-bind accordions inside injected PDP
  pdpRoot.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Quantity controls
  const qtyInput = document.getElementById("pdp-qty");
  document.getElementById("pdp-qty-dec")?.addEventListener("click", () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
  });
  document.getElementById("pdp-qty-inc")?.addEventListener("click", () => {
    qtyInput.value = Math.min(10, Number(qtyInput.value) + 1);
  });

  // Gallery thumbnail switch
  const mainImg = document.getElementById("pdp-main-img");
  document.querySelectorAll(".gallery-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".gallery-thumb").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      mainImg.src = btn.getAttribute("data-thumb-src");
    });
  });

  // Lightbox Zoom
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const galleryMain = document.getElementById("pdp-gallery-main");
  if (lightbox && lightboxImg && galleryMain) {
    const openLightbox = () => {
      lightboxImg.src = mainImg.src;
      lightboxImg.alt = product.name;
      lightbox.classList.add("open");
    };
    galleryMain.addEventListener("click", openLightbox);
    galleryMain.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.closest("[data-close-modal]")) {
        lightbox.classList.remove("open");
      }
    });
  }

  // Enquire Now Modal
  const enquireModal = document.getElementById("enquire-modal");
  const enquireBtn = document.getElementById("pdp-enquire-btn");
  const enquireProductInput = document.getElementById("enquire-product-name");
  if (enquireModal && enquireBtn) {
    enquireBtn.addEventListener("click", () => {
      if (enquireProductInput) enquireProductInput.value = product.name;
      enquireModal.classList.add("open");
    });
    enquireModal.addEventListener("click", (e) => {
      if (e.target === enquireModal || e.target.closest("[data-close-modal]")) {
        enquireModal.classList.remove("open");
      }
    });
    const enquireForm = document.getElementById("enquire-form");
    enquireForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      enquireModal.classList.remove("open");
      enquireForm.reset();
      showToast("Enquiry recorded (academic demo). Our team would respond within 24 hours.");
    });
  }

  // Related Products
  const relatedGrid = document.getElementById("related-products-grid");
  if (relatedGrid) {
    const related = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.room === product.room)).slice(0, 4);
    relatedGrid.innerHTML = related.map(renderProductCardHTML).join("");
  }
}

function initCartAndCheckout() {
  if (document.getElementById("cart-items-container")) {
    renderCartPage();
  }
  if (document.getElementById("wishlist-section")) {
    renderWishlistSection();
  }

  const modal = document.getElementById("checkout-modal");
  const checkoutForm = document.getElementById("mock-checkout-form");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close-modal]")) {
        modal.classList.remove("open");
      }
    });
  }

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      checkoutForm.querySelectorAll("[required]").forEach((field) => {
        const group = field.closest(".form-group");
        if (!field.value.trim()) {
          group?.classList.add("has-error");
          valid = false;
        } else {
          group?.classList.remove("has-error");
        }
      });

      if (!valid) return;

      const orderId = "UL-" + Math.floor(100000 + Math.random() * 900000);
      UrbenStore.clearCart();
      renderCartPage();
      modal.classList.remove("open");
      checkoutForm.reset();

      const container = document.getElementById("cart-items-container");
      if (container) {
        container.innerHTML = `
          <div class="empty-state" style="border-style: solid; border-color: var(--brass);">
            <span class="eyebrow">Mock Order Confirmed</span>
            <h2 style="font-family: var(--font-serif); font-size: 1.7rem; margin-bottom: 10px;">Thank You for Exploring Urben Living</h2>
            <p style="color: var(--text-secondary); margin-bottom: 14px;">
              Illustrative Order Reference: <strong>${orderId}</strong>
            </p>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 22px;">
              This is a front-end academic simulation. No real payment was charged and no physical shipment was scheduled.
            </p>
            <a href="shop.html" class="btn btn-primary">Continue Browsing</a>
          </div>
        `;
      }
      showToast(`Demo order ${orderId} placed successfully!`);
    });
  }
}

function initNewsletterForms() {
  document.querySelectorAll(".js-newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value.includes("@")) {
        showToast("Please enter a valid email address.");
        return;
      }
      input.value = "";
      showToast("Subscribed to Urben Living journal updates (demo).");
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("contact-form-status");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll("[required]").forEach((field) => {
      const group = field.closest(".form-group");
      const val = field.value.trim();
      let fieldOk = val.length > 0;
      if (field.type === "email") {
        fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }
      if (!fieldOk) {
        group?.classList.add("has-error");
        valid = false;
      } else {
        group?.classList.remove("has-error");
      }
    });

    if (!valid) {
      showToast("Please fix the highlighted fields before submitting.");
      return;
    }

    form.reset();
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.innerHTML = `
        <strong>Message Recorded (Academic Demo):</strong> Thank you for contacting Urben Living. Since this static site has no backend, no email was transmitted.
      `;
    }
    showToast("Message validated & submitted (demo).");
  });
}
