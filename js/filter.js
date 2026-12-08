/**
 * Urben Living — Shop Catalog Filtering, Searching & Sorting
 * Powers shop.html with real-time filtering across Category, Room,
 * Material, Maximum Price, Live Search, and Sort Order.
 */

(function initShopCatalog() {
  const gridEl = document.getElementById("catalog-grid");
  if (!gridEl || typeof PRODUCTS === "undefined") return;

  const searchInput = document.getElementById("catalog-search");
  const sortSelect = document.getElementById("catalog-sort");
  const priceRange = document.getElementById("price-range");
  const priceLabel = document.getElementById("price-range-value");
  const countEl = document.getElementById("results-count");
  const chipsEl = document.getElementById("active-filters-bar");
  const clearBtn = document.getElementById("clear-filters-btn");
  const filterSidebar = document.getElementById("filter-sidebar");
  const mobileFilterBtn = document.getElementById("mobile-filter-toggle");

  // Parse initial URL parameters (e.g. ?category=Beds&room=Dining&q=walnut)
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");
  const initialRoom = params.get("room");
  const initialQuery = params.get("q");
  const initialTag = params.get("tag");

  if (initialCategory) {
    const cb = document.querySelector(`input[name="category"][value="${initialCategory}"]`);
    if (cb) cb.checked = true;
  }
  if (initialRoom) {
    const cb = document.querySelector(`input[name="room"][value="${initialRoom}"]`);
    if (cb) cb.checked = true;
  }
  if (initialQuery && searchInput) {
    searchInput.value = initialQuery;
  }

  let activeTagFilter = initialTag || "";

  if (mobileFilterBtn && filterSidebar) {
    mobileFilterBtn.addEventListener("click", () => {
      const open = filterSidebar.classList.toggle("open");
      mobileFilterBtn.setAttribute("aria-expanded", String(open));
    });
  }

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
  }

  function applyFilters() {
    const categories = getCheckedValues("category");
    const materials = getCheckedValues("material");
    const rooms = getCheckedValues("room");
    const maxPrice = priceRange ? Number(priceRange.value) : 100000;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const sortBy = sortSelect ? sortSelect.value : "popular";

    if (priceLabel) {
      priceLabel.textContent = formatINR(maxPrice);
    }

    let filtered = PRODUCTS.filter((p) => {
      if (categories.length && !categories.includes(p.category)) return false;
      if (materials.length && !materials.includes(p.material)) return false;
      if (rooms.length && !rooms.includes(p.room)) return false;
      if (p.price > maxPrice) return false;
      if (activeTagFilter && !p.tags.includes(activeTagFilter)) return false;
      if (query) {
        const hay = `${p.name} ${p.category} ${p.material} ${p.materialsList} ${p.finish} ${p.room} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    // Sort
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
        break;
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "popular":
      default:
        filtered.sort((a, b) => b.popularity - a.popularity);
        break;
    }

    renderActiveChips(categories, materials, rooms, maxPrice, query);

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} pieces`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 style="font-family: var(--font-serif); font-size: 1.4rem; margin-bottom: 8px;">No Furniture Matches Your Filters</h3>
          <p style="color: var(--text-secondary); margin-bottom: 18px;">
            Try broadening your price ceiling, clearing a material selection, or searching another keyword.
          </p>
          <button type="button" class="btn btn-primary" onclick="resetShopFilters()">Reset All Filters</button>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered.map(renderProductCardHTML).join("");
  }

  function renderActiveChips(categories, materials, rooms, maxPrice, query) {
    if (!chipsEl) return;
    const chips = [];

    categories.forEach((c) => chips.push({ type: "category", value: c, label: `Category: ${c}` }));
    materials.forEach((m) => chips.push({ type: "material", value: m, label: `Material: ${m}` }));
    rooms.forEach((r) => chips.push({ type: "room", value: r, label: `Room: ${r}` }));
    if (activeTagFilter) chips.push({ type: "tag", value: activeTagFilter, label: `Collection: ${activeTagFilter}` }));
    if (maxPrice < 85000) chips.push({ type: "price", value: maxPrice, label: `Up to ${formatINR(maxPrice)}` }));
    if (query) chips.push({ type: "query", value: query, label: `Search: "${query}"` }));

    if (chips.length === 0) {
      chipsEl.innerHTML = "";
      return;
    }

    chipsEl.innerHTML = chips
      .map(
        (ch) => `
        <span class="filter-chip">
          ${ch.label}
          <button type="button" aria-label="Remove ${ch.label}" data-clear-chip="${ch.type}" data-chip-val="${ch.value}">×</button>
        </span>`
      )
      .join("");
  }

  window.resetShopFilters = function () {
    document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach((cb) => {
      cb.checked = false;
    });
    if (priceRange) priceRange.value = priceRange.max;
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "popular";
    activeTagFilter = "";
    applyFilters();
  };

  if (chipsEl) {
    chipsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-clear-chip]");
      if (!btn) return;
      const type = btn.getAttribute("data-clear-chip");
      const val = btn.getAttribute("data-chip-val");

      if (type === "category" || type === "material" || type === "room") {
        const cb = document.querySelector(`input[name="${type}"][value="${val}"]`);
        if (cb) cb.checked = false;
      } else if (type === "price" && priceRange) {
        priceRange.value = priceRange.max;
      } else if (type === "query" && searchInput) {
        searchInput.value = "";
      } else if (type === "tag") {
        activeTagFilter = "";
      }
      applyFilters();
    });
  }

  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", applyFilters);
  });

  if (priceRange) priceRange.addEventListener("input", applyFilters);
  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (sortSelect) sortSelect.addEventListener("change", applyFilters);
  if (clearBtn) clearBtn.addEventListener("click", window.resetShopFilters);

  applyFilters();
})();
