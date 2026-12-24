/* ==========================================================================
   SNEAKERHUB — Home Sections, Catalog Filtering/Sorting & Product Details
   ========================================================================== */

(function (window) {
  'use strict';

  function initHomeSections() {
    const { PRODUCTS, createProductCardHTML, syncWishlistButtons } = window.SneakerHub;

    const trendingGrid = document.getElementById('trendingGrid');
    const newArrivalsGrid = document.getElementById('newArrivalsGrid');
    const bestSellersGrid = document.getElementById('bestSellersGrid');

    if (trendingGrid) {
      const trending = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
      trendingGrid.innerHTML = trending.map((p) => createProductCardHTML(p)).join('');
    }

    if (newArrivalsGrid) {
      const arrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
      newArrivalsGrid.innerHTML = arrivals.map((p) => createProductCardHTML(p)).join('');
    }

    if (bestSellersGrid) {
      const best = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
      bestSellersGrid.innerHTML = best.map((p) => createProductCardHTML(p)).join('');
    }

    syncWishlistButtons();
  }

  function initCatalogPage() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    const { PRODUCTS, createProductCardHTML, syncWishlistButtons } = window.SneakerHub;

    const searchInput = document.getElementById('productSearchInput');
    const searchClearBtn = document.getElementById('searchClearBtn');
    const sortSelect = document.getElementById('sortSelect');
    const resultsCount = document.getElementById('resultsCount');
    const emptyState = document.getElementById('catalogEmptyState');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const categoryButtons = document.querySelectorAll('[data-filter-category]');
    const collectionChips = document.querySelectorAll('[data-filter-collection]');

    const params = new URLSearchParams(window.location.search);
    const state = {
      search: params.get('search') || '',
      category: params.get('category') || 'All',
      collection: params.get('filter') || 'all',
      sort: params.get('sort') || 'featured',
    };

    if (searchInput && state.search) {
      searchInput.value = state.search;
    }
    if (sortSelect) {
      sortSelect.value = state.sort;
    }

    function syncControlStates() {
      categoryButtons.forEach((btn) => {
        const cat = btn.getAttribute('data-filter-category');
        btn.classList.toggle('active', cat.toLowerCase() === state.category.toLowerCase());
      });

      collectionChips.forEach((chip) => {
        const col = chip.getAttribute('data-filter-collection');
        chip.classList.toggle('active', col === state.collection);
      });

      if (searchClearBtn) {
        searchClearBtn.classList.toggle('visible', state.search.trim().length > 0);
      }
    }

    function renderCatalog() {
      syncControlStates();

      let filtered = PRODUCTS.slice();

      if (state.category !== 'All') {
        filtered = filtered.filter(
          (p) => p.category.toLowerCase() === state.category.toLowerCase()
        );
      }

      if (state.collection === 'new') {
        filtered = filtered.filter((p) => p.isNew);
      } else if (state.collection === 'popular') {
        filtered = filtered.filter((p) => p.isBestSeller || p.isTrending);
      } else if (state.collection === 'sale') {
        filtered = filtered.filter((p) => p.originalPrice && p.originalPrice > p.price);
      }

      const query = state.search.trim().toLowerCase();
      if (query) {
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.colorway.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
      }

      if (state.sort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (state.sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else if (state.sort === 'newest') {
        filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      }

      if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} ${
          filtered.length === 1 ? 'sneaker' : 'sneakers'
        }`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = '';
        grid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
      } else {
        grid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        grid.innerHTML = filtered.map((p) => createProductCardHTML(p)).join('');
        syncWishlistButtons();
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderCatalog();
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        state.search = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        renderCatalog();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderCatalog();
      });
    }

    categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-filter-category');
        renderCatalog();
      });
    });

    collectionChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const clicked = chip.getAttribute('data-filter-collection');
        state.collection = state.collection === clicked ? 'all' : clicked;
        renderCatalog();
      });
    });

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        state.search = '';
        state.category = 'All';
        state.collection = 'all';
        state.sort = 'featured';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';
        renderCatalog();
      });
    }

    renderCatalog();
  }

  function initProductDetailsPage() {
    const container = document.getElementById('productDetailContainer');
    if (!container) return;

    const {
      PRODUCTS,
      addToCart,
      toggleWishlist,
      isWishlisted,
      formatCurrency,
      getDiscountPercent,
      createProductCardHTML,
      syncWishlistButtons,
      escapeHTML,
      showToast,
    } = window.SneakerHub;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

    document.title = `${product.name} — SNEAKERHUB`;
    const breadcrumbCurrent = document.getElementById('detailBreadcrumbName');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = product.name;

    let selectedSize = product.sizes.includes('US 9.5') ? 'US 9.5' : product.sizes[0];
    let quantity = 1;
    const discount = getDiscountPercent(product.price, product.originalPrice);
    const wishlisted = isWishlisted(product.id);

    container.innerHTML = `
      <div class="detail-gallery reveal-up">
        <div class="detail-main-image">
          <div class="product-badges">
            ${discount > 0 ? `<span class="badge badge-sale">Save ${discount}%</span>` : ''}
            ${product.isNew ? '<span class="badge badge-new">New Release</span>' : ''}
          </div>
          <img src="${product.image}" alt="${escapeHTML(product.name)}" />
        </div>
        <div class="detail-highlights">
          <div class="detail-highlight-item">
            <strong>${escapeHTML(product.weight)}</strong>
            Single Shoe Weight
          </div>
          <div class="detail-highlight-item">
            <strong>${product.rating.toFixed(1)} / 5.0</strong>
            ${product.reviews} Reviews
          </div>
          <div class="detail-highlight-item">
            <strong>True to Size</strong>
            Verified Fit
          </div>
        </div>
      </div>

      <div class="detail-info reveal-up">
        <div class="detail-category-row">
          <span class="eyebrow">${escapeHTML(product.category)}</span>
          <span style="font-size:0.84rem;color:var(--color-grey-500);">${escapeHTML(product.colorway)}</span>
        </div>

        <h1 class="detail-title">${escapeHTML(product.name)}</h1>

        <div class="detail-price-block">
          <span class="detail-price-current">${formatCurrency(product.price)}</span>
          ${
            product.originalPrice
              ? `<span class="detail-price-old">${formatCurrency(product.originalPrice)}</span>
                 <span class="detail-discount-pill">${discount}% OFF</span>`
              : ''
          }
        </div>

        <p class="detail-description">${escapeHTML(product.description)}</p>

        <div class="detail-spec-list">
          ${product.specs.map((spec) => `<span class="spec-chip">${escapeHTML(spec)}</span>`).join('')}
        </div>

        <div>
          <div class="size-selector-header">
            <span class="size-selector-label">Select Size (<span id="selectedSizeText">${escapeHTML(selectedSize)}</span>)</span>
            <span class="size-guide-note">Standard US Men's / Unisex</span>
          </div>
          <div class="size-grid" id="sizeGrid">
            ${product.sizes
              .map(
                (sz) => `
                  <button type="button" class="size-btn ${sz === selectedSize ? 'selected' : ''}" data-size="${escapeHTML(sz)}">
                    ${escapeHTML(sz)}
                  </button>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="detail-purchase-row">
          <div class="qty-stepper" aria-label="Quantity selector">
            <button type="button" class="qty-btn" id="detailQtyMinus" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-value" id="detailQtyValue">1</span>
            <button type="button" class="qty-btn" id="detailQtyPlus" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-primary" id="detailAddToCartBtn" style="flex:1;">
            Add to Cart &mdash; ${formatCurrency(product.price)}
          </button>
          <button
            type="button"
            class="detail-wishlist-btn ${wishlisted ? 'active' : ''}"
            id="detailWishlistBtn"
            data-wishlist-id="${product.id}"
            aria-label="Toggle wishlist"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="detail-assurance">
          <div class="detail-assurance-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            <span>Complimentary express shipping on orders over $200</span>
          </div>
          <div class="detail-assurance-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            <span>100% authentic sneaker guarantee &amp; 30-day wear-free returns</span>
          </div>
        </div>
      </div>
    `;

    const sizeGrid = document.getElementById('sizeGrid');
    const selectedSizeText = document.getElementById('selectedSizeText');
    const qtyMinus = document.getElementById('detailQtyMinus');
    const qtyPlus = document.getElementById('detailQtyPlus');
    const qtyValue = document.getElementById('detailQtyValue');
    const addBtn = document.getElementById('detailAddToCartBtn');
    const wishlistBtn = document.getElementById('detailWishlistBtn');

    function updateAddBtnLabel() {
      addBtn.innerHTML = `Add to Cart &mdash; ${formatCurrency(product.price * quantity)}`;
    }

    sizeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.size-btn');
      if (!btn) return;
      selectedSize = btn.getAttribute('data-size');
      sizeGrid.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedSizeText.textContent = selectedSize;
    });

    qtyMinus.addEventListener('click', () => {
      if (quantity > 1) {
        quantity -= 1;
        qtyValue.textContent = quantity;
        updateAddBtnLabel();
      }
    });

    qtyPlus.addEventListener('click', () => {
      if (quantity < 10) {
        quantity += 1;
        qtyValue.textContent = quantity;
        updateAddBtnLabel();
      } else {
        showToast('Maximum 10 pairs per order');
      }
    });

    addBtn.addEventListener('click', () => {
      addToCart(product.id, selectedSize, quantity);
    });

    wishlistBtn.addEventListener('click', () => {
      toggleWishlist(product.id);
    });

    // Related Products
    const relatedGrid = document.getElementById('relatedProductsGrid');
    if (relatedGrid) {
      const sameCategory = PRODUCTS.filter(
        (p) => p.id !== product.id && p.category === product.category
      );
      const others = PRODUCTS.filter(
        (p) => p.id !== product.id && p.category !== product.category
      );
      const related = [...sameCategory, ...others].slice(0, 4);
      relatedGrid.innerHTML = related.map((p) => createProductCardHTML(p)).join('');
      syncWishlistButtons();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHomeSections();
    initCatalogPage();
    initProductDetailsPage();
  });
})(window);
