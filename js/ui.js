/**
 * PARSA Refreshments — Shared UI Components & Interactions
 * Renders consistent header, shop status banner, floating cart bar,
 * mobile bottom nav, product cards, and toast notifications across all pages.
 */

(function (global) {
  function getPrefix() {
    // Handles pages inside /blogs/ subfolder cleanly
    return window.location.pathname.includes("/blogs/") ? "../" : "";
  }

  function showToast(message, actionLabel = "View Cart", actionHref = "cart.html") {
    let container = document.getElementById("parsa-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "parsa-toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast-item";
    const prefix = getPrefix();
    toast.innerHTML = `
      <span class="toast-msg"><i class="fas fa-check-circle"></i> ${escapeHtml(message)}</span>
      ${
        actionLabel
          ? `<a class="toast-action" href="${prefix}${actionHref}">${escapeHtml(actionLabel)}</a>`
          : ""
      }
    `;
    container.innerHTML = "";
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHeader({ activePage = "home", showSearch = false } = {}) {
    const header = document.getElementById("site-header");
    if (!header) return;

    const prefix = getPrefix();
    const { totalCount } = global.ParsaStore.getCartSummary();

    header.className = "site-header";
    header.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="${prefix}index.html" aria-label="PARSA Refreshments Home">
          <img src="${prefix}assets/images/brand/parsa-logo.png" alt="PARSA Logo" class="brand-logo">
          <span class="brand-text">
            <span class="brand-red">PARSA</span>
            <span class="brand-sub">Refreshments</span>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Primary Navigation">
          <a href="${prefix}index.html" class="dnav-link ${activePage === "home" ? "active" : ""}">Home</a>
          <a href="${prefix}menu.html" class="dnav-link ${activePage === "menu" ? "active" : ""}">Menu</a>
          <a href="${prefix}order-status.html" class="dnav-link ${activePage === "track" ? "active" : ""}">Track Order</a>
          <a href="${prefix}blogs/index.html" class="dnav-link ${activePage === "blog" ? "active" : ""}">Blog</a>
          <a href="${prefix}contact.html" class="dnav-link ${activePage === "contact" ? "active" : ""}">Info</a>
        </nav>

        <div class="header-actions">
          <a href="${prefix}cart.html" class="cart-pill" aria-label="Open Shopping Cart">
            <i class="fas fa-shopping-bag"></i>
            <span class="cart-pill-label">Cart</span>
            <span class="badge cart-count" id="cart-count">${totalCount}</span>
          </a>
        </div>

        ${
          showSearch
            ? `
          <form id="searchForm" class="search-form header-search" role="search" aria-label="Search snacks">
            <i class="fas fa-search search-icon-left" aria-hidden="true"></i>
            <input type="text" id="searchInput" class="search-input" placeholder="Search samosa, jalebi, chicken roll..." aria-label="Search snacks">
            <button type="button" id="searchClear" class="search-clear" aria-label="Clear search" hidden>&times;</button>
          </form>
        `
            : ""
        }
      </div>
    `;
  }

  function renderShopBanner() {
    const el = document.getElementById("shop-status-banner");
    if (!el) return;
    const settings = global.ParsaStore.getSettings();
    const isOpen = global.ParsaStore.isShopOpenNow();
    const openStr = global.ParsaStore.formatTime12h(settings.openTime);
    const closeStr = global.ParsaStore.formatTime12h(settings.closeTime);

    el.className = `status-banner ${isOpen ? "is-open" : "is-closed"}`;
    el.innerHTML = `
      <div class="container status-banner-inner">
        <span class="status-pill">
          <span class="status-dot"></span>
          ${isOpen ? "Open Now" : "Currently Closed"}
        </span>
        <span class="status-meta">
          <span><i class="far fa-clock"></i> ${openStr} – ${closeStr}</span>
          <span><i class="fas fa-motorcycle"></i> Delivery ${settings.estimatedDelivery}</span>
          <span><i class="fas fa-map-marker-alt"></i> Jinnah Garden & Nearby</span>
        </span>
      </div>
    `;
  }

  function renderBottomNav(activePage = "home") {
    const nav = document.getElementById("mobile-bottom-nav");
    if (!nav) return;
    const prefix = getPrefix();
    nav.className = "bottom-nav";
    nav.setAttribute("aria-label", "Mobile Navigation");
    nav.innerHTML = `
      <a class="bn-item ${activePage === "home" ? "active" : ""}" href="${prefix}index.html">
        <i class="fas fa-home"></i><span>Home</span>
      </a>
      <a class="bn-item ${activePage === "menu" ? "active" : ""}" href="${prefix}menu.html">
        <i class="fas fa-utensils"></i><span>Menu</span>
      </a>
      <a class="bn-item ${activePage === "track" ? "active" : ""}" href="${prefix}order-status.html">
        <i class="fas fa-receipt"></i><span>Track</span>
      </a>
      <a class="bn-item ${activePage === "contact" ? "active" : ""}" href="${prefix}contact.html">
        <i class="fas fa-info-circle"></i><span>Info</span>
      </a>
    `;
  }

  function renderFloatingCartBar() {
    const prefix = getPrefix();
    let bar = document.getElementById("floating-cart-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "floating-cart-bar";
      bar.className = "floating-cart-bar";
      document.body.appendChild(bar);
    }

    // Hide on cart & order status pages
    if (
      window.location.pathname.endsWith("cart.html") ||
      window.location.pathname.endsWith("order-status.html")
    ) {
      bar.classList.remove("visible");
      return;
    }

    const { totalCount, subtotal } = global.ParsaStore.getCartSummary();
    if (totalCount === 0) {
      bar.classList.remove("visible");
      return;
    }

    bar.innerHTML = `
      <a href="${prefix}cart.html" class="floating-cart-link">
        <div class="fcb-left">
          <span class="fcb-count">${totalCount} ${totalCount === 1 ? "Item" : "Items"}</span>
          <span class="fcb-total">${global.ParsaStore.formatPKR(subtotal)}</span>
        </div>
        <div class="fcb-right">
          <span>View Cart & Checkout</span>
          <i class="fas fa-arrow-right"></i>
        </div>
      </a>
    `;
    bar.classList.add("visible");
  }

  function syncCartUI() {
    const { totalCount } = global.ParsaStore.getCartSummary();
    document.querySelectorAll(".cart-count, #cart-count").forEach((el) => {
      el.textContent = totalCount;
    });
    renderFloatingCartBar();
  }

  function buildProductCardHTML(product, { showFullDescToggle = false } = {}) {
    const prefix = getPrefix();
    const cart = global.ParsaStore.getCart();
    const cfg = global.ParsaStore.getUnitConfig(product, "single");
    const defaultPlate = cfg.isPlate ? "single" : "";
    const cartKey = global.ParsaStore.getCartKey(product.id, defaultPlate);
    const cartItem = cart.find((i) => i.key === cartKey || i.id === product.id);
    const activePlate = cartItem?.plateOption || defaultPlate;
    const activeCfg = global.ParsaStore.getUnitConfig(product, activePlate || "single");
    const matchingItem = cart.find(
      (i) => i.key === global.ParsaStore.getCartKey(product.id, activePlate)
    );
    const qty = matchingItem ? matchingItem.qty : 0;
    const fav = global.ParsaStore.isFavorite(product.id);
    const outOfStock = product.inStock === false;
    const doublePrice = global.ParsaStore.getDoublePlatePrice(product);

    return `
      <article class="snack-card ${escapeHtml(product.variant)} ${outOfStock ? "is-sold-out" : ""}" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(activePlate)}">
        <button type="button" class="card-heart ${fav ? "is-fav" : ""}" data-action="favorite" data-id="${escapeHtml(product.id)}" aria-label="Save ${escapeHtml(product.name)} as favorite">
          <i class="${fav ? "fas" : "far"} fa-heart"></i>
        </button>

        <a href="${prefix}product.html?id=${encodeURIComponent(product.id)}" class="snack-card-media" aria-label="View ${escapeHtml(product.name)} details">
          <img src="${escapeHtml(global.ParsaStore.resolveImageUrl(product.img, prefix))}" alt="${escapeHtml(product.alt || product.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${prefix}assets/images/brand/parsa-logo.png';">
          ${outOfStock ? `<span class="sold-out-tag">Sold Out</span>` : ""}
        </a>

        <div class="snack-card-body">
          <a href="${prefix}product.html?id=${encodeURIComponent(product.id)}" class="snack-card-title-link">
            <h3 class="snack-title">${escapeHtml(product.name)}</h3>
            <span class="snack-urdu">${escapeHtml(product.urduName)}</span>
          </a>

          <p class="snack-desc">${escapeHtml(showFullDescToggle ? product.description : product.shortDesc)}</p>
          ${
            showFullDescToggle
              ? `<button type="button" class="read-more-btn" data-action="toggle-desc">Read more</button>`
              : ""
          }
          ${
            cfg.isPlate
              ? `
            <div class="plate-size-pills" role="group" aria-label="Plate size">
              <button type="button" class="plate-pill ${activePlate === "single" ? "active" : ""}" data-action="plate-select" data-id="${escapeHtml(product.id)}" data-plate-choice="single">Single · Rs ${product.price}</button>
              <button type="button" class="plate-pill ${activePlate === "double" ? "active" : ""}" data-action="plate-select" data-id="${escapeHtml(product.id)}" data-plate-choice="double">Double · Rs ${doublePrice}</button>
            </div>
          `
              : ""
          }

          <div class="snack-card-footer">
            <div class="snack-price-wrap">
              <span class="snack-price" data-card-price="${escapeHtml(product.id)}">PKR ${activeCfg.unitPrice}</span>
              <span class="snack-unit" data-card-unit="${escapeHtml(product.id)}">${escapeHtml(cfg.isPlate ? `/ ${activePlate} plate` : product.unitLabel)}</span>
              ${
                cfg.isKg
                  ? `<span class="snack-subhint">Min 250g (PKR ${cfg.minPrice})</span>`
                  : cfg.isDozen
                  ? `<span class="snack-subhint">1 dozen = 12 pcs</span>`
                  : ""
              }
            </div>

            <div class="snack-actions" data-card-actions="${escapeHtml(product.id)}">
              ${renderCardActionControls(product, qty, activePlate)}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCardActionControls(product, qty, plateOption = "") {
    if (product.inStock === false) {
      return `<button type="button" class="btn-card-disabled" disabled>Unavailable</button>`;
    }
    if (qty > 0) {
      const cfg = global.ParsaStore.getUnitConfig(product, plateOption || "single");
      const qtyText = cfg.isKg
        ? global.ParsaStore.formatQuantityDisplay(product, qty)
        : String(qty);
      return `
        <div class="inline-stepper" role="group" aria-label="Quantity for ${escapeHtml(product.name)}">
          <button type="button" class="stepper-btn" data-action="dec" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(plateOption)}" aria-label="Decrease quantity">-</button>
          <span class="stepper-qty">${escapeHtml(qtyText)}</span>
          <button type="button" class="stepper-btn" data-action="inc" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(plateOption)}" aria-label="Increase quantity">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="btn-add-quick" data-action="add" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(plateOption)}">
        <i class="fas fa-plus"></i> Add
      </button>
    `;
  }

  function bindProductGridEvents(gridElement) {
    if (!gridElement || gridElement.dataset.bound === "true") return;
    gridElement.dataset.bound = "true";

    gridElement.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;

      const action = btn.dataset.action;
      const productId = btn.dataset.id;

      if (action === "favorite") {
        const isFav = global.ParsaStore.toggleFavorite(productId);
        btn.classList.toggle("is-fav", isFav);
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = isFav ? "fas fa-heart" : "far fa-heart";
        }
        return;
      }

      if (action === "toggle-desc") {
        const desc = btn.previousElementSibling;
        if (desc) {
          const expanded = desc.classList.toggle("expanded");
          btn.textContent = expanded ? "Read less" : "Read more";
        }
        return;
      }

      const product = global.ParsaStore.getProductById(productId);
      if (!product) return;

      if (action === "plate-select") {
        const choice = btn.dataset.plateChoice === "double" ? "double" : "single";
        const card = btn.closest(".snack-card");
        if (card) {
          card.dataset.plate = choice;
          card.querySelectorAll(".plate-pill").forEach((pill) => {
            pill.classList.toggle("active", pill.dataset.plateChoice === choice);
          });
          const priceCfg = global.ParsaStore.getUnitConfig(product, choice);
          const priceEl = card.querySelector(`[data-card-price="${productId}"]`);
          const unitEl = card.querySelector(`[data-card-unit="${productId}"]`);
          if (priceEl) priceEl.textContent = `PKR ${priceCfg.unitPrice}`;
          if (unitEl) unitEl.textContent = `/ ${choice} plate`;
        }
        refreshGridSteppers(gridElement);
        return;
      }

      const card = btn.closest(".snack-card");
      const plateOption =
        btn.dataset.plate ||
        card?.dataset.plate ||
        (String(product.unitType || "").toLowerCase() === "plate" ? "single" : "");
      const cartKey = global.ParsaStore.getCartKey(productId, plateOption);

      if (action === "add") {
        const added = global.ParsaStore.addToCart(productId, undefined, "", plateOption);
        const unitMsg = added?.unitText ? ` (${added.unitText})` : "";
        showToast(`Added ${product.name}${unitMsg} to your cart`);
      } else if (action === "inc") {
        global.ParsaStore.stepCartQty(cartKey, 1, plateOption);
      } else if (action === "dec") {
        global.ParsaStore.stepCartQty(cartKey, -1, plateOption);
      }

      refreshGridSteppers(gridElement);
    });
  }

  function refreshGridSteppers(gridElement) {
    if (!gridElement) return;
    const cart = global.ParsaStore.getCart();
    gridElement.querySelectorAll("[data-card-actions]").forEach((wrap) => {
      const id = wrap.dataset.cardActions;
      const product = global.ParsaStore.getProductById(id);
      if (!product) return;
      const card = wrap.closest(".snack-card");
      const isPlate = String(product.unitType || "").toLowerCase() === "plate";
      const plateOption = isPlate
        ? card?.dataset.plate || "single"
        : "";
      const key = global.ParsaStore.getCartKey(id, plateOption);
      const item = cart.find((i) => i.key === key);
      wrap.innerHTML = renderCardActionControls(product, item ? item.qty : 0, plateOption);
    });
  }

  global.addEventListener("parsa:cart-updated", syncCartUI);
  global.addEventListener("storage", (e) => {
    if (e.key === "parsa_cart_v2") syncCartUI();
  });

  global.ParsaUI = {
    escapeHtml,
    showToast,
    renderHeader,
    renderShopBanner,
    renderBottomNav,
    renderFloatingCartBar,
    syncCartUI,
    buildProductCardHTML,
    bindProductGridEvents,
    refreshGridSteppers
  };
})(window);
