/**
 * Urben Living — Cart & Wishlist Manager (localStorage-backed)
 * Handles persistent shopping cart, wishlist, header badge updates,
 * toast notifications, and the Cart / Mock Checkout page rendering.
 */

const CART_STORAGE_KEY = "urben_living_cart_v1";
const WISHLIST_STORAGE_KEY = "urben_living_wishlist_v1";

const UrbenStore = {
  getCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    this.updateBadges();
  },

  addToCart(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const cart = this.getCart();
    const existing = cart.find((item) => item.id === productId);
    const addQty = Math.max(1, parseInt(qty, 10) || 1);

    if (existing) {
      existing.qty += addQty;
    } else {
      cart.push({ id: productId, qty: addQty });
    }

    this.saveCart(cart);
    showToast(`Added "${product.name}" to your cart`);
  },

  updateQuantity(productId, newQty) {
    const qty = parseInt(newQty, 10);
    let cart = this.getCart();
    if (isNaN(qty) || qty <= 0) {
      cart = cart.filter((item) => item.id !== productId);
    } else {
      const target = cart.find((item) => item.id === productId);
      if (target) target.qty = Math.min(20, qty);
    }
    this.saveCart(cart);
  },

  removeFromCart(productId) {
    const cart = this.getCart().filter((item) => item.id !== productId);
    this.saveCart(cart);
    showToast("Item removed from cart");
  },

  clearCart() {
    this.saveCart([]);
  },

  getCartCount() {
    return this.getCart().reduce((sum, item) => sum + item.qty, 0);
  },

  getWishlist() {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveWishlist(list) {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
    this.updateBadges();
  },

  isWishlisted(productId) {
    return this.getWishlist().includes(productId);
  },

  toggleWishlist(productId) {
    const product = getProductById(productId);
    let list = this.getWishlist();
    let added = false;

    if (list.includes(productId)) {
      list = list.filter((id) => id !== productId);
      if (product) showToast(`Removed "${product.name}" from wishlist`);
    } else {
      list.push(productId);
      added = true;
      if (product) showToast(`Saved "${product.name}" to wishlist`);
    }

    this.saveWishlist(list);
    return added;
  },

  updateBadges() {
    const cartCount = this.getCartCount();
    const wishCount = this.getWishlist().length;

    document.querySelectorAll("[data-cart-badge]").forEach((el) => {
      el.textContent = cartCount;
      el.classList.toggle("empty", cartCount === 0);
    });

    document.querySelectorAll("[data-wishlist-badge]").forEach((el) => {
      el.textContent = wishCount;
      el.classList.toggle("empty", wishCount === 0);
    });
  }
};

/**
 * Toast feedback utility
 */
function showToast(message) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>✦</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

/**
 * Build reusable HTML for a Product Card
 */
function renderProductCardHTML(product) {
  const wishlisted = UrbenStore.isWishlisted(product.id);
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  let badgeHTML = "";
  if (product.tags.includes("bestseller")) {
    badgeHTML += `<span class="badge-tag badge-bestseller">Bestseller</span>`;
  } else if (product.isNew) {
    badgeHTML += `<span class="badge-tag badge-new">New</span>`;
  }
  if (discountPct > 0) {
    badgeHTML += `<span class="badge-tag badge-sale">${discountPct}% Off</span>`;
  }

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-card-media">
        <div class="product-badges">${badgeHTML}</div>
        <button
          type="button"
          class="wishlist-toggle ${wishlisted ? "active" : ""}"
          data-wish-btn="${product.id}"
          aria-label="${wishlisted ? "Remove from wishlist" : "Add to wishlist"}"
          aria-pressed="${wishlisted}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <a href="product.html?id=${encodeURIComponent(product.id)}">
          <img src="${product.images[0]}" alt="${product.name}" loading="lazy" />
        </a>
      </div>
      <div class="product-card-body">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>${product.material}</span>
        </div>
        <h3 class="product-title">
          <a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
        </h3>
        <p class="product-material">${product.finish}</p>
        <div class="product-price-row">
          <span class="price-current">${formatINR(product.price)}</span>
          ${product.originalPrice ? `<span class="price-original">${formatINR(product.originalPrice)}</span>` : ""}
        </div>
        <div class="product-card-actions">
          <button type="button" class="btn btn-primary btn-sm" data-add-cart="${product.id}">
            Add to Cart
          </button>
          <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn-outline btn-sm">
            View
          </a>
        </div>
      </div>
    </article>
  `;
}

/**
 * Bind delegated click handlers for Add to Cart & Wishlist buttons
 */
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-cart]");
  if (addBtn) {
    const id = addBtn.getAttribute("data-add-cart");
    const qtyInput = document.getElementById("pdp-qty");
    const qty = qtyInput && addBtn.id === "pdp-add-btn" ? qtyInput.value : 1;
    UrbenStore.addToCart(id, qty);
    if (document.getElementById("cart-items-container")) {
      renderCartPage();
    }
    return;
  }

  const wishBtn = e.target.closest("[data-wish-btn]");
  if (wishBtn) {
    const id = wishBtn.getAttribute("data-wish-btn");
    const added = UrbenStore.toggleWishlist(id);
    document.querySelectorAll(`[data-wish-btn="${id}"]`).forEach((btn) => {
      btn.classList.toggle("active", added);
      btn.setAttribute("aria-pressed", String(added));
    });
    if (document.getElementById("wishlist-section")) {
      renderWishlistSection();
    }
  }
});

/**
 * Cart Page & Mock Checkout Rendering
 */
let activePromoDiscount = 0;

function renderCartPage() {
  const container = document.getElementById("cart-items-container");
  const summaryEl = document.getElementById("cart-summary-container");
  if (!container || !summaryEl) return;

  const cart = UrbenStore.getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2 style="font-family: var(--font-serif); margin-bottom: 10px;">Your Shopping Cart is Empty</h2>
        <p style="color: var(--text-secondary); margin-bottom: 22px;">
          Explore our handcrafted solid wood beds, dining tables, and cane seating to furnish your space.
        </p>
        <a href="shop.html" class="btn btn-primary">Explore All Furniture</a>
      </div>
    `;
    summaryEl.innerHTML = `
      <div class="order-summary-card">
        <h2 style="font-family: var(--font-serif); font-size: 1.35rem; margin-bottom: 16px;">Order Summary</h2>
        <div class="summary-line"><span>Subtotal</span><span>₹0</span></div>
        <div class="summary-line"><span>White-Glove Delivery</span><span>Free</span></div>
        <div class="summary-total"><span>Total</span><span>₹0</span></div>
      </div>
    `;
    return;
  }

  let subtotal = 0;
  let originalTotal = 0;

  container.innerHTML = cart
    .map((entry) => {
      const product = getProductById(entry.id);
      if (!product) return "";
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;
      originalTotal += (product.originalPrice || product.price) * entry.qty;

      return `
        <div class="cart-item-card">
          <a href="product.html?id=${encodeURIComponent(product.id)}">
            <img src="${product.images[0]}" alt="${product.name}" class="cart-item-img" />
          </a>
          <div>
            <span style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted);">${product.category} • ${product.material}</span>
            <h3 style="font-family: var(--font-serif); font-size: 1.12rem; margin: 2px 0 6px;">
              <a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
            </h3>
            <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 10px;">${product.finish}</p>
            <strong style="color: var(--walnut);">${formatINR(product.price)}</strong>
            <span style="font-size: 0.8rem; color: var(--text-muted);"> × ${entry.qty} = ${formatINR(lineTotal)}</span>
          </div>
          <div class="cart-item-actions" style="display: flex; flex-direction: column; align-items: flex-end; gap: 10px;">
            <div class="qty-selector">
              <button type="button" aria-label="Decrease quantity" onclick="changeCartQty('${product.id}', ${entry.qty - 1})">−</button>
              <input type="number" min="1" max="20" value="${entry.qty}" aria-label="Quantity for ${product.name}" onchange="changeCartQty('${product.id}', this.value)" />
              <button type="button" aria-label="Increase quantity" onclick="changeCartQty('${product.id}', ${entry.qty + 1})">+</button>
            </div>
            <button type="button" style="font-size: 0.8rem; color: var(--danger); text-decoration: underline;" onclick="removeCartItem('${product.id}')">
              Remove
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  const savings = Math.max(0, originalTotal - subtotal);
  const promoAmount = Math.round(subtotal * activePromoDiscount);
  const finalTotal = Math.max(0, subtotal - promoAmount);

  summaryEl.innerHTML = `
    <div class="order-summary-card">
      <h2 style="font-family: var(--font-serif); font-size: 1.35rem; margin-bottom: 18px;">Order Summary</h2>
      <div class="summary-line"><span>Items Subtotal</span><span>${formatINR(subtotal)}</span></div>
      ${savings > 0 ? `<div class="summary-line" style="color: var(--success);"><span>Catalog Savings</span><span>− ${formatINR(savings)}</span></div>` : ""}
      ${promoAmount > 0 ? `<div class="summary-line" style="color: var(--success);"><span>Promo (URBEN10)</span><span>− ${formatINR(promoAmount)}</span></div>` : ""}
      <div class="summary-line"><span>White-Glove Delivery</span><span style="color: var(--success);">FREE</span></div>
      <div class="summary-line"><span>Estimated Assembly</span><span style="color: var(--success);">Included</span></div>
      <div class="summary-total"><span>Total (Incl. taxes)</span><span>${formatINR(finalTotal)}</span></div>

      <form id="promo-form" style="display: flex; gap: 8px; margin: 18px 0 16px;">
        <input type="text" id="promo-code-input" class="form-control" placeholder="Promo code (try URBEN10)" aria-label="Promo code" />
        <button type="submit" class="btn btn-outline btn-sm">Apply</button>
      </form>

      <button type="button" id="open-checkout-btn" class="btn btn-primary btn-lg" style="width: 100%;">
        Proceed to Mock Checkout
      </button>
      <p style="font-size: 0.75rem; color: var(--text-muted); text-align: center; margin-top: 12px;">
        Academic Demo: No real payment or order processing occurs.
      </p>
    </div>
  `;

  const promoForm = document.getElementById("promo-form");
  if (promoForm) {
    promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("promo-code-input").value.trim().toUpperCase();
      if (code === "URBEN10") {
        activePromoDiscount = 0.1;
        showToast("Promo code URBEN10 applied (10% off)");
        renderCartPage();
      } else {
        activePromoDiscount = 0;
        showToast("Invalid promo code. Try URBEN10.");
        renderCartPage();
      }
    });
  }

  const checkoutBtn = document.getElementById("open-checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const modal = document.getElementById("checkout-modal");
      if (modal) modal.classList.add("open");
    });
  }
}

window.changeCartQty = function (id, qty) {
  UrbenStore.updateQuantity(id, qty);
  renderCartPage();
};

window.removeCartItem = function (id) {
  UrbenStore.removeFromCart(id);
  renderCartPage();
};

function renderWishlistSection() {
  const wishWrap = document.getElementById("wishlist-section");
  if (!wishWrap) return;
  const ids = UrbenStore.getWishlist();
  const items = ids.map(getProductById).filter(Boolean);

  if (items.length === 0) {
    wishWrap.innerHTML = `<p style="color: var(--text-secondary);">You haven't saved any items to your wishlist yet.</p>`;
    return;
  }

  wishWrap.innerHTML = `<div class="products-grid">${items.map(renderProductCardHTML).join("")}</div>`;
}
