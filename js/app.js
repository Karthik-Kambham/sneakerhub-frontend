/* ==========================================================================
   SNEAKERHUB — Core Catalog, LocalStorage State & Shared UI Helpers
   ========================================================================== */

(function (window) {
  'use strict';

  const STORAGE_KEYS = {
    CART: 'sneakerhub_cart_v1',
    WISHLIST: 'sneakerhub_wishlist_v1',
    PROMO: 'sneakerhub_promo_v1',
    NEWSLETTER: 'sneakerhub_newsletter_v1',
  };

  const PROMO_CODES = {
    DROP20: { rate: 0.2, label: '20% Off Launch Drop' },
    SNEAKER10: { rate: 0.1, label: '10% Member Perk' },
  };

  const PRODUCTS = [
    {
      id: 'aero-stride-x1',
      name: 'Aero Stride X1',
      category: 'Running',
      price: 165,
      originalPrice: 195,
      rating: 4.9,
      reviews: 248,
      image: 'images/products/aero-stride-x1.jpg',
      isNew: true,
      isTrending: true,
      isBestSeller: true,
      sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
      colorway: 'Pure White / Hyper Orange / Carbon',
      weight: '238g',
      description:
        'Engineered with dual-density nitrogen-infused foam and a breathable monofilament mesh upper, the Aero Stride X1 delivers effortless energy return from daily tempo miles to race morning.',
      specs: ['Nitrogen Foam Midsole', 'Monofilament Mesh', 'High-Abrasion Rubber'],
    },
    {
      id: 'obsidian-court-pro',
      name: 'Obsidian Court Pro',
      category: 'Basketball',
      price: 189,
      originalPrice: 220,
      rating: 4.8,
      reviews: 192,
      image: 'images/products/obsidian-court-pro.jpg',
      isNew: true,
      isTrending: true,
      isBestSeller: true,
      sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
      colorway: 'Matte Obsidian / Slate / Signal Orange',
      weight: '362g',
      description:
        'Built for explosive lateral cuts and locked-down ankle stability. Full-grain matte leather meets ballistic ripstop panels and a multi-directional herringbone traction outsole.',
      specs: ['Locked Heel Cage', 'Herringbone Outsole', 'Full-Grain Leather'],
    },
    {
      id: 'cloud-pulse-90',
      name: 'Cloud Pulse 90',
      category: 'Lifestyle',
      price: 145,
      originalPrice: null,
      rating: 4.7,
      reviews: 314,
      image: 'images/products/cloud-pulse-90.jpg',
      isNew: true,
      isTrending: true,
      isBestSeller: false,
      sizes: ['US 6.5', 'US 7', 'US 8', 'US 9', 'US 9.5', 'US 10', 'US 11'],
      colorway: 'Alabaster / Cool Grey / Bone',
      weight: '310g',
      description:
        'Architectural 90s proportions refined in brushed calf suede and breathable open-cell mesh. Sculpted EVA cushioning keeps all-day city walking feather-light.',
      specs: ['Brushed Calf Suede', 'Sculpted EVA Sole', 'Ortholite Footbed'],
    },
    {
      id: 'apex-nitro-orange',
      name: 'Apex Nitro Carbon',
      category: 'Running',
      price: 215,
      originalPrice: 250,
      rating: 5.0,
      reviews: 167,
      image: 'images/products/apex-nitro-orange.jpg',
      isNew: true,
      isTrending: true,
      isBestSeller: true,
      sizes: ['US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11'],
      colorway: 'Safety Orange / Jet Black',
      weight: '204g',
      description:
        'Our fastest marathon silhouette. A full-length spooned carbon fiber plate embedded inside dual-stack PEBA foam propels every stride with race-day precision.',
      specs: ['Full Carbon Plate', 'PEBA Superfoam', '204g Ultralight'],
    },
    {
      id: 'monolith-low-01',
      name: 'Monolith Air Low',
      category: 'Lifestyle',
      price: 128,
      originalPrice: null,
      rating: 4.8,
      reviews: 520,
      image: 'images/products/monolith-low-01.jpg',
      isNew: false,
      isTrending: false,
      isBestSeller: true,
      sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
      colorway: 'Triple White / Tonal Stitch',
      weight: '340g',
      description:
        'An enduring minimalist court icon crafted from supple tumbled leather with a perforated toe box, tonal flat laces, and encapsulated air-cushion midsole.',
      specs: ['Tumbled Leather', 'Encapsulated Cushion', 'Non-Marking Cupsole'],
    },
    {
      id: 'vortex-trail-gtx',
      name: 'Vortex Olive 247',
      category: 'Trail',
      price: 158,
      originalPrice: 185,
      rating: 4.7,
      reviews: 138,
      image: 'images/products/vortex-trail-gtx.jpg',
      isNew: false,
      isTrending: true,
      isBestSeller: false,
      sizes: ['US 8', 'US 8.5', 'US 9', 'US 10', 'US 10.5', 'US 11', 'US 12'],
      colorway: 'Tactical Olive / Obsidian / Cloud White',
      weight: '295g',
      description:
        'Designed for urban ridges and gravel commutes alike. Neoprene bootie construction hugs the midfoot while a responsive lightweight midsole absorbs uneven terrain.',
      specs: ['Ripstop & Neoprene', 'REVlite Midsole', 'All-Terrain Lug Tread'],
    },
    {
      id: 'phantom-dunk-hi',
      name: 'Phantom Court Hi',
      category: 'Basketball',
      price: 175,
      originalPrice: 210,
      rating: 4.9,
      reviews: 412,
      image: 'images/products/phantom-dunk-hi.jpg',
      isNew: false,
      isTrending: true,
      isBestSeller: true,
      sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
      colorway: 'Obsidian Black / Crimson / Sail',
      weight: '385g',
      description:
        'Heritage hardwood silhouette updated with reinforced heel counter padding, supple color-blocked leather overlays, and a high-grip concentric pivot outsole.',
      specs: ['Padded High Collar', 'Pivot-Point Traction', 'Premium Smooth Leather'],
    },
    {
      id: 'veloce-knit-racer',
      name: 'Veloce Knit Fly',
      category: 'Running',
      price: 139,
      originalPrice: 165,
      rating: 4.6,
      reviews: 205,
      image: 'images/products/veloce-knit-racer.jpg',
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      sizes: ['US 7', 'US 7.5', 'US 8', 'US 9', 'US 9.5', 'US 10', 'US 11'],
      colorway: 'Crimson Knit / Alabaster Sole',
      weight: '216g',
      description:
        'Seamless one-piece Flyknit upper molds like a second skin, paired with laser-siped flex grooves that let your foot articulate naturally at high cadence.',
      specs: ['Seamless Knit Upper', 'Auxetic Flex Sole', '216g Featherweight'],
    },
    {
      id: 'street-metro-suede',
      name: 'Metro Shadow Low',
      category: 'Lifestyle',
      price: 134,
      originalPrice: 155,
      rating: 4.7,
      reviews: 184,
      image: 'images/products/street-metro-suede.jpg',
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      sizes: ['US 6', 'US 7', 'US 8', 'US 8.5', 'US 9', 'US 10', 'US 11'],
      colorway: 'Chalk / Lilac Mist / Soft Sand',
      weight: '330g',
      description:
        'Deconstructed double-layered panels and elevated platform foxing bring expressive editorial styling to a durable everyday leather street sneaker.',
      specs: ['Double-Stacked Foxing', 'Layered Leather Panels', 'Cushioned Foam Tongue'],
    },
    {
      id: 'titan-slam-mid',
      name: 'Heritage Terrace Gum',
      category: 'Lifestyle',
      price: 118,
      originalPrice: null,
      rating: 4.9,
      reviews: 619,
      image: 'images/products/titan-slam-mid.jpg',
      isNew: false,
      isTrending: true,
      isBestSeller: true,
      sizes: ['US 6.5', 'US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11'],
      colorway: 'Cloud White / Core Black / Gum',
      weight: '305g',
      description:
        'Timeless indoor-terrace DNA featuring a soft full-grain leather body, signature suede T-toe reinforcement, and low-profile natural gum rubber outsole.',
      specs: ['Suede T-Toe Overlay', 'Natural Gum Outsole', 'Gold Foil Detailing'],
    },
    {
      id: 'terracore-ridge',
      name: 'TerraCore GTX',
      category: 'Trail',
      price: 179,
      originalPrice: 205,
      rating: 4.8,
      reviews: 153,
      image: 'images/products/terracore-ridge.jpg',
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
      colorway: 'Carbon Black / Flame Orange',
      weight: '312g',
      description:
        'Weatherproof GORE-TEX Invisible Fit membrane seals out rain and slush while segmented crash-pad cushioning keeps wet trail descents planted and smooth.',
      specs: ['GORE-TEX Waterproof', 'DNA Loft Cushioning', '360° Reflective Trim'],
    },
    {
      id: 'eclipse-slip-runner',
      name: 'Eclipse Nomad R1',
      category: 'Running',
      price: 149,
      originalPrice: 175,
      rating: 4.7,
      reviews: 289,
      image: 'images/products/eclipse-slip-runner.jpg',
      isNew: false,
      isTrending: false,
      isBestSeller: true,
      sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11', 'US 12'],
      colorway: 'Core Black / Crimson Plug',
      weight: '278g',
      description:
        'Responsive bead-foam midsole meets signature stability heel plugs and a stretchy sock-like knit upper made for non-stop urban exploration.',
      specs: ['Stretch Prime Knit', 'Stability EVA Plugs', 'Responsive Bead Foam'],
    },
  ];

  // Safe Storage Helpers
  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore quota/storage errors gracefully
    }
  }

  // Cart Operations
  function getCart() {
    const items = readStorage(STORAGE_KEYS.CART, []);
    return Array.isArray(items) ? items : [];
  }

  function saveCart(cart) {
    writeStorage(STORAGE_KEYS.CART, cart);
    updateHeaderBadges();
    window.dispatchEvent(new CustomEvent('sneakerhub:cart-updated', { detail: { cart } }));
  }

  function addToCart(productId, size, quantity) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return false;

    const chosenSize = size || product.sizes[Math.min(3, product.sizes.length - 1)] || 'US 9';
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId && item.size === chosenSize);

    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({
        id: product.id,
        size: chosenSize,
        quantity: qty,
      });
    }

    saveCart(cart);
    showToast(`Added ${product.name} (${chosenSize}) to bag`);
    return true;
  }

  function updateCartQuantity(productId, size, delta) {
    const cart = getCart();
    const idx = cart.findIndex((item) => item.id === productId && item.size === size);
    if (idx === -1) return;

    const nextQty = cart[idx].quantity + delta;
    if (nextQty <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].quantity = nextQty;
    }
    saveCart(cart);
  }

  function removeFromCart(productId, size) {
    const cart = getCart().filter((item) => !(item.id === productId && item.size === size));
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + (item.quantity || 0), 0);
  }

  // Wishlist Operations
  function getWishlist() {
    const list = readStorage(STORAGE_KEYS.WISHLIST, []);
    return Array.isArray(list) ? list : [];
  }

  function saveWishlist(list) {
    writeStorage(STORAGE_KEYS.WISHLIST, list);
    updateHeaderBadges();
    window.dispatchEvent(new CustomEvent('sneakerhub:wishlist-updated', { detail: { wishlist: list } }));
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return false;

    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;

    if (idx === -1) {
      list.push(productId);
      added = true;
      showToast(`Saved ${product.name} to wishlist`);
    } else {
      list.splice(idx, 1);
      showToast(`Removed ${product.name} from wishlist`);
    }

    saveWishlist(list);
    syncWishlistButtons();
    return added;
  }

  function syncWishlistButtons() {
    const list = getWishlist();
    document.querySelectorAll('[data-wishlist-id]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-id');
      const active = list.includes(id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.setAttribute('title', active ? 'Remove from wishlist' : 'Save to wishlist');
    });
  }

  // Promo Storage
  function getSavedPromo() {
    return readStorage(STORAGE_KEYS.PROMO, null);
  }

  function savePromo(code) {
    writeStorage(STORAGE_KEYS.PROMO, code);
  }

  // Formatting
  function formatCurrency(amount) {
    return '$' + Number(amount).toFixed(2).replace(/\.00$/, '');
  }

  function getDiscountPercent(price, originalPrice) {
    if (!originalPrice || originalPrice <= price) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  // Header Badges
  function updateHeaderBadges() {
    const cartCount = getCartCount();
    const wishlistCount = getWishlist().length;

    document.querySelectorAll('[data-cart-badge]').forEach((el) => {
      el.textContent = cartCount;
      el.classList.toggle('empty', cartCount === 0);
    });

    document.querySelectorAll('[data-wishlist-badge]').forEach((el) => {
      el.textContent = wishlistCount;
      el.classList.toggle('empty', wishlistCount === 0);
    });
  }

  // Toast Notifications
  function ensureToastContainer() {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message) {
    const container = ensureToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>${escapeHTML(message)}</span>
    `;
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add('hiding');
      window.setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Reusable Product Card Template
  function createProductCardHTML(product, options = {}) {
    const wishlisted = isWishlisted(product.id);
    const discount = getDiscountPercent(product.price, product.originalPrice);
    const detailUrl = `product-details.html?id=${encodeURIComponent(product.id)}`;

    const badges = [];
    if (discount > 0) {
      badges.push(`<span class="badge badge-sale">-${discount}%</span>`);
    }
    if (product.isNew) {
      badges.push('<span class="badge badge-new">New</span>');
    } else if (product.isBestSeller) {
      badges.push('<span class="badge badge-hot">Popular</span>');
    }

    const actionsHTML = options.wishlistMode
      ? `
        <div class="product-actions">
          <button type="button" class="add-cart-btn" data-action="move-wishlist-to-cart" data-id="${product.id}">
            Move to Bag
          </button>
          <button type="button" class="quick-view-btn" data-action="remove-wishlist" data-id="${product.id}" aria-label="Remove ${escapeHTML(product.name)} from wishlist" title="Remove">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>
          </button>
        </div>
      `
      : `
        <div class="product-actions">
          <button type="button" class="add-cart-btn" data-action="quick-add" data-id="${product.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            Add to Cart
          </button>
          <a href="${detailUrl}" class="quick-view-btn" aria-label="View ${escapeHTML(product.name)} details" title="View Details">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
          </a>
        </div>
      `;

    return `
      <article class="product-card reveal-up">
        <div class="product-media">
          <div class="product-badges">${badges.join('')}</div>
          <button
            type="button"
            class="wishlist-toggle-btn ${wishlisted ? 'active' : ''}"
            data-action="toggle-wishlist"
            data-wishlist-id="${product.id}"
            aria-label="Toggle wishlist for ${escapeHTML(product.name)}"
            aria-pressed="${wishlisted ? 'true' : 'false'}"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <a href="${detailUrl}" class="product-media-link">
            <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
          </a>
        </div>
        <div class="product-body">
          <div class="product-meta-row">
            <span>${escapeHTML(product.category)}</span>
            <span class="product-rating">
              <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              ${product.rating.toFixed(1)}
            </span>
          </div>
          <a href="${detailUrl}" class="product-title">${escapeHTML(product.name)}</a>
          <div class="product-price-row">
            <span class="price-current">${formatCurrency(product.price)}</span>
            ${
              product.originalPrice
                ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>`
                : ''
            }
          </div>
          ${actionsHTML}
        </div>
      </article>
    `;
  }

  // Navigation & Mobile Drawer
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const drawer = document.getElementById('mobileDrawer');
    const closeBtn = document.getElementById('mobileDrawerClose');
    const backdrop = document.getElementById('mobileDrawerBackdrop');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 10);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    }

    if (toggleBtn) toggleBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
        setDrawer(false);
      }
    });
  }

  // Newsletter Form Validation
  function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (emailInput.value || '').trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      feedback.className = 'form-feedback';
      if (!email) {
        feedback.textContent = 'Please enter your email address.';
        feedback.classList.add('error');
        emailInput.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        feedback.textContent = 'Please enter a valid email address (e.g. alex@domain.com).';
        feedback.classList.add('error');
        emailInput.focus();
        return;
      }

      const subscribers = readStorage(STORAGE_KEYS.NEWSLETTER, []);
      if (!subscribers.includes(email.toLowerCase())) {
        subscribers.push(email.toLowerCase());
        writeStorage(STORAGE_KEYS.NEWSLETTER, subscribers);
      }

      feedback.textContent = 'Welcome to SneakerHub! Check your inbox for code DROP20.';
      feedback.classList.add('success');
      form.reset();
      showToast('Subscribed to SneakerHub Drops!');
    });
  }

  // Global Delegated Card Actions
  function initGlobalActions() {
    document.addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      const action = actionEl.getAttribute('data-action');
      const id = actionEl.getAttribute('data-id') || actionEl.getAttribute('data-wishlist-id');

      if (action === 'quick-add' && id) {
        addToCart(id, null, 1);
      } else if (action === 'toggle-wishlist' && id) {
        toggleWishlist(id);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initNewsletterForm();
    initGlobalActions();
    updateHeaderBadges();
    syncWishlistButtons();
  });

  window.SneakerHub = {
    PRODUCTS,
    PROMO_CODES,
    getCart,
    saveCart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getCartCount,
    getWishlist,
    saveWishlist,
    isWishlisted,
    toggleWishlist,
    syncWishlistButtons,
    getSavedPromo,
    savePromo,
    formatCurrency,
    getDiscountPercent,
    createProductCardHTML,
    updateHeaderBadges,
    showToast,
    escapeHTML,
  };
})(window);
