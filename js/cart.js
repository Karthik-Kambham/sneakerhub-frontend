/* ==========================================================================
   SNEAKERHUB — Shopping Bag, Price Calculation & Checkout Validation
   ========================================================================== */

(function (window) {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 200;
  const SHIPPING_FEE = 12;

  function initCartPage() {
    const cartLayout = document.getElementById('cartLayout');
    const cartEmptyState = document.getElementById('cartEmptyState');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartItemCountLabel = document.getElementById('cartItemCountLabel');
    const clearCartBtn = document.getElementById('clearCartBtn');

    if (!cartItemsList) return;

    const {
      PRODUCTS,
      PROMO_CODES,
      getCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      getSavedPromo,
      savePromo,
      formatCurrency,
      showToast,
      escapeHTML,
    } = window.SneakerHub;

    const subtotalEl = document.getElementById('summarySubtotal');
    const shippingEl = document.getElementById('summaryShipping');
    const discountRowEl = document.getElementById('summaryDiscountRow');
    const discountLabelEl = document.getElementById('summaryDiscountLabel');
    const discountAmountEl = document.getElementById('summaryDiscountAmount');
    const totalEl = document.getElementById('summaryTotal');
    const shippingMessageEl = document.getElementById('shippingProgressText');
    const shippingFillEl = document.getElementById('shippingProgressFill');

    const promoForm = document.getElementById('promoCodeForm');
    const promoInput = document.getElementById('promoCodeInput');
    const promoFeedback = document.getElementById('promoFeedback');

    const openCheckoutBtn = document.getElementById('openCheckoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeCheckoutBtn = document.getElementById('closeCheckoutModal');
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutFormBody = document.getElementById('checkoutFormBody');
    const orderConfirmation = document.getElementById('orderConfirmation');
    const orderReferenceEl = document.getElementById('orderReferenceNumber');

    function getEnrichedCart() {
      return getCart()
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          if (!product) return null;
          return {
            ...entry,
            product,
            lineTotal: product.price * entry.quantity,
          };
        })
        .filter(Boolean);
    }

    function renderCart() {
      const items = getEnrichedCart();
      const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

      if (items.length === 0) {
        if (cartLayout) cartLayout.style.display = 'none';
        if (cartEmptyState) cartEmptyState.style.display = 'block';
        return;
      }

      if (cartLayout) cartLayout.style.display = 'grid';
      if (cartEmptyState) cartEmptyState.style.display = 'none';
      if (cartItemCountLabel) {
        cartItemCountLabel.textContent = `Your Bag (${totalUnits} ${
          totalUnits === 1 ? 'pair' : 'pairs'
        })`;
      }

      cartItemsList.innerHTML = items
        .map(({ product, size, quantity, lineTotal }) => {
          const detailUrl = `product-details.html?id=${encodeURIComponent(product.id)}`;
          return `
            <article class="cart-item" data-id="${escapeHTML(product.id)}" data-size="${escapeHTML(size)}">
              <a href="${detailUrl}" class="cart-item-img">
                <img src="${product.image}" alt="${escapeHTML(product.name)}" />
              </a>
              <div class="cart-item-info">
                <span class="cart-item-category">${escapeHTML(product.category)}</span>
                <a href="${detailUrl}" class="cart-item-title">${escapeHTML(product.name)}</a>
                <div class="cart-item-meta">
                  <span>Size: <strong>${escapeHTML(size)}</strong></span>
                  <span>Unit: <strong>${formatCurrency(product.price)}</strong></span>
                </div>
                <div class="cart-item-controls">
                  <div class="qty-stepper" aria-label="Quantity">
                    <button type="button" class="qty-btn" data-cart-action="decrease" data-id="${escapeHTML(product.id)}" data-size="${escapeHTML(size)}" aria-label="Decrease quantity">&minus;</button>
                    <span class="qty-value">${quantity}</span>
                    <button type="button" class="qty-btn" data-cart-action="increase" data-id="${escapeHTML(product.id)}" data-size="${escapeHTML(size)}" aria-label="Increase quantity">+</button>
                  </div>
                </div>
              </div>
              <div class="cart-item-right">
                <span class="cart-item-subtotal">${formatCurrency(lineTotal)}</span>
                <button type="button" class="remove-item-btn" data-cart-action="remove" data-id="${escapeHTML(product.id)}" data-size="${escapeHTML(size)}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg>
                  Remove
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      updateSummary(items);
    }

    function updateSummary(items) {
      const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
      const activePromoCode = getSavedPromo();
      const promoObj = activePromoCode ? PROMO_CODES[activePromoCode] : null;
      const discount = promoObj ? Math.round(subtotal * promoObj.rate * 100) / 100 : 0;
      const afterDiscount = Math.max(0, subtotal - discount);
      const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD || afterDiscount === 0 ? 0 : SHIPPING_FEE;
      const total = afterDiscount + shipping;

      if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
      if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
      if (totalEl) totalEl.textContent = formatCurrency(total);

      if (discountRowEl && discountLabelEl && discountAmountEl) {
        if (promoObj && discount > 0) {
          discountRowEl.style.display = 'flex';
          discountLabelEl.textContent = `Promo (${activePromoCode})`;
          discountAmountEl.textContent = `-${formatCurrency(discount)}`;
        } else {
          discountRowEl.style.display = 'none';
        }
      }

      if (promoInput && activePromoCode && !promoInput.value) {
        promoInput.value = activePromoCode;
      }

      if (shippingMessageEl && shippingFillEl) {
        if (afterDiscount >= FREE_SHIPPING_THRESHOLD) {
          shippingMessageEl.innerHTML = 'You unlocked <strong>Free Express Shipping</strong>!';
          shippingFillEl.style.width = '100%';
        } else {
          const remaining = FREE_SHIPPING_THRESHOLD - afterDiscount;
          const pct = Math.min(100, Math.round((afterDiscount / FREE_SHIPPING_THRESHOLD) * 100));
          shippingMessageEl.innerHTML = `Add <strong>${formatCurrency(remaining)}</strong> more for Free Express Shipping`;
          shippingFillEl.style.width = `${pct}%`;
        }
      }
    }

    cartItemsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;

      const action = btn.getAttribute('data-cart-action');
      const id = btn.getAttribute('data-id');
      const size = btn.getAttribute('data-size');

      if (action === 'increase') {
        updateCartQuantity(id, size, 1);
      } else if (action === 'decrease') {
        updateCartQuantity(id, size, -1);
      } else if (action === 'remove') {
        removeFromCart(id, size);
        showToast('Item removed from your bag');
      }
      renderCart();
    });

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => {
        clearCart();
        savePromo(null);
        renderCart();
        showToast('Shopping bag cleared');
      });
    }

    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = (promoInput.value || '').trim().toUpperCase();
        promoFeedback.className = 'form-feedback';

        if (!code) {
          savePromo(null);
          promoFeedback.textContent = 'Promo code cleared.';
          renderCart();
          return;
        }

        if (PROMO_CODES[code]) {
          savePromo(code);
          promoFeedback.textContent = `${code} applied: ${PROMO_CODES[code].label}!`;
          promoFeedback.classList.add('success');
          showToast(`Promo code ${code} applied`);
          renderCart();
        } else {
          promoFeedback.textContent = 'Invalid code. Try DROP20 or SNEAKER10.';
          promoFeedback.classList.add('error');
        }
      });
    }

    // Checkout Modal & Validation
    function setCheckoutModal(open) {
      if (!checkoutModal) return;
      checkoutModal.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && checkoutFormBody && orderConfirmation) {
        checkoutFormBody.style.display = 'block';
        orderConfirmation.style.display = 'none';
      }
    }

    if (openCheckoutBtn) {
      openCheckoutBtn.addEventListener('click', () => {
        if (getCart().length === 0) return;
        setCheckoutModal(true);
      });
    }

    if (closeCheckoutBtn) {
      closeCheckoutBtn.addEventListener('click', () => setCheckoutModal(false));
    }

    if (checkoutModal) {
      checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) setCheckoutModal(false);
      });
    }

    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fields = [
          {
            input: document.getElementById('checkoutName'),
            error: document.getElementById('checkoutNameError'),
            validate: (v) => v.trim().length >= 2 || 'Please enter your full name.',
          },
          {
            input: document.getElementById('checkoutEmail'),
            error: document.getElementById('checkoutEmailError'),
            validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address.',
          },
          {
            input: document.getElementById('checkoutAddress'),
            error: document.getElementById('checkoutAddressError'),
            validate: (v) => v.trim().length >= 5 || 'Please enter a valid street address.',
          },
          {
            input: document.getElementById('checkoutCity'),
            error: document.getElementById('checkoutCityError'),
            validate: (v) => v.trim().length >= 2 || 'Enter your city.',
          },
          {
            input: document.getElementById('checkoutPostal'),
            error: document.getElementById('checkoutPostalError'),
            validate: (v) => /^[A-Za-z0-9\s\-]{3,10}$/.test(v.trim()) || 'Enter a valid postal code.',
          },
        ];

        let isValid = true;
        fields.forEach(({ input, error, validate }) => {
          const result = validate(input.value || '');
          if (result !== true) {
            isValid = false;
            input.classList.add('invalid');
            error.textContent = result;
          } else {
            input.classList.remove('invalid');
            error.textContent = '';
          }
        });

        if (!isValid) return;

        const orderId = 'SH-' + Math.floor(100000 + Math.random() * 900000);
        if (orderReferenceEl) orderReferenceEl.textContent = orderId;

        clearCart();
        savePromo(null);
        checkoutForm.reset();
        checkoutFormBody.style.display = 'none';
        orderConfirmation.style.display = 'block';
        renderCart();
        showToast(`Order ${orderId} confirmed!`);
      });
    }

    renderCart();
  }

  document.addEventListener('DOMContentLoaded', initCartPage);
})(window);
