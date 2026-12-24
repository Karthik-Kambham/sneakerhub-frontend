/* ==========================================================================
   SNEAKERHUB — Wishlist Page Rendering & Actions
   ========================================================================== */

(function (window) {
  'use strict';

  function initWishlistPage() {
    const wishlistGrid = document.getElementById('wishlistGrid');
    if (!wishlistGrid) return;

    const emptyState = document.getElementById('wishlistEmptyState');
    const controlsBar = document.getElementById('wishlistControlsBar');
    const countLabel = document.getElementById('wishlistCountLabel');
    const moveAllBtn = document.getElementById('moveAllToCartBtn');
    const clearAllBtn = document.getElementById('clearWishlistBtn');

    const {
      PRODUCTS,
      getWishlist,
      saveWishlist,
      addToCart,
      toggleWishlist,
      createProductCardHTML,
      showToast,
    } = window.SneakerHub;

    function renderWishlist() {
      const ids = getWishlist();
      const products = ids
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter(Boolean);

      if (countLabel) {
        countLabel.textContent = `${products.length} Saved ${
          products.length === 1 ? 'Sneaker' : 'Sneakers'
        }`;
      }

      if (products.length === 0) {
        wishlistGrid.innerHTML = '';
        wishlistGrid.style.display = 'none';
        if (controlsBar) controlsBar.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      wishlistGrid.style.display = 'grid';
      if (controlsBar) controlsBar.style.display = 'flex';
      if (emptyState) emptyState.style.display = 'none';

      wishlistGrid.innerHTML = products
        .map((product) => createProductCardHTML(product, { wishlistMode: true }))
        .join('');
    }

    wishlistGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;

      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id') || btn.getAttribute('data-wishlist-id');
      if (!id) return;

      if (action === 'move-wishlist-to-cart') {
        const product = PRODUCTS.find((p) => p.id === id);
        if (product) {
          addToCart(product.id, null, 1);
          const next = getWishlist().filter((itemId) => itemId !== id);
          saveWishlist(next);
          renderWishlist();
        }
      } else if (action === 'remove-wishlist') {
        toggleWishlist(id);
        renderWishlist();
      }
    });

    window.addEventListener('sneakerhub:wishlist-updated', () => {
      renderWishlist();
    });

    if (moveAllBtn) {
      moveAllBtn.addEventListener('click', () => {
        const ids = getWishlist();
        if (ids.length === 0) return;
        ids.forEach((id) => addToCart(id, null, 1));
        saveWishlist([]);
        renderWishlist();
        showToast('Moved all saved sneakers to your bag');
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        saveWishlist([]);
        renderWishlist();
        showToast('Wishlist cleared');
      });
    }

    renderWishlist();
  }

  document.addEventListener('DOMContentLoaded', initWishlistPage);
})(window);
