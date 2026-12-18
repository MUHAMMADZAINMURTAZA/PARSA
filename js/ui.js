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
          <a href="${prefix}catering.html" class="dnav-link ${activePage === "catering" ? "active" : ""}">Catering</a>
          <a href="${prefix}order-status.html" class="dnav-link ${activePage === "track" ? "active" : ""}">Track Order</a>
          <a href="${prefix}blogs/index.html" class="dnav-link ${activePage === "blog" ? "active" : ""}">Blog</a>
          <a href="${prefix}contact.html" class="dnav-link ${activePage === "contact" ? "active" : ""}">Info</a>
        </nav>

        <div class="header-actions">
          <button type="button" id="btn-pwa-install" class="pwa-install-pill" data-pwa-install hidden aria-label="Install PARSA App">
            <i class="fas fa-mobile-alt"></i>
            <span class="install-label-full">Install App</span>
          </button>
          <div id="header-account-slot" class="account-slot"></div>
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
    renderAccountControl();
    syncInstallButtons();
    renderFooter();
  }

  let deferredInstallPrompt = null;

  function isStandaloneMode() {
    return (
      window.matchMedia?.("(display-mode: standalone)")?.matches ||
      window.navigator.standalone === true
    );
  }

  function isIosBrowser() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent || "") && !window.MSStream;
  }

  function canShowInstallUI() {
    if (isStandaloneMode()) return false;
    return Boolean(deferredInstallPrompt) || isIosBrowser();
  }

  function syncInstallButtons() {
    const show = canShowInstallUI();
    document.querySelectorAll("[data-pwa-install]").forEach((btn) => {
      btn.hidden = !show;
      if (!btn.dataset.pwaBound) {
        btn.dataset.pwaBound = "true";
        btn.addEventListener("click", promptInstall);
      }
    });
  }

  async function promptInstall() {
    if (isStandaloneMode()) {
      showToast("PARSA App is already installed on your device!", "", "");
      return false;
    }
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      syncInstallButtons();
      if (choice && choice.outcome === "accepted") {
        showToast("PARSA App installed! Open it anytime from your home screen.", "", "");
        return true;
      }
      return false;
    }
    if (isIosBrowser()) {
      showToast("On iPhone: tap Share at the bottom, then choose 'Add to Home Screen'.", "", "");
      return false;
    }
    showToast("Open browser menu and tap 'Install app' or 'Add to Home screen'.", "", "");
    return false;
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
      return;
    }
    const prefix = getPrefix();
    const swUrl = `${prefix}sw.js`;
    const scope = prefix || "./";
    navigator.serviceWorker.register(swUrl, { scope }).catch(() => {});
  }

  function renderFooter() {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;
    const prefix = getPrefix();
    const settings = global.ParsaStore?.getSettings ? global.ParsaStore.getSettings() : {};
    const phone = escapeHtml(settings.phoneDisplay || "0321-5038600");
    const waDigits = escapeHtml(settings.whatsappNumber || "923215038600");

    footer.innerHTML = `
      <div class="container site-footer-inner">
        <div class="site-footer-brand">
          <strong>PARSA Refreshments</strong>
          <span>Hygienically fried in pure Dalda Banaspati &bull; Jinnah Garden, Islamabad</span>
        </div>
        <nav class="site-footer-links" aria-label="Footer Navigation">
          <a href="${prefix}index.html">Home</a>
          <a href="${prefix}menu.html">Menu</a>
          <a href="${prefix}catering.html">Catering</a>
          <a href="${prefix}order-status.html">Track Order</a>
          <a href="${prefix}profile.html">My Profile</a>
          <a href="${prefix}blogs/index.html">Blog</a>
          <a href="${prefix}contact.html">About &amp; Contact</a>
          <a href="https://wa.me/${waDigits}" target="_blank" rel="noopener">WhatsApp (${phone})</a>
          <button type="button" class="footer-install-btn" data-pwa-install hidden>
            <i class="fas fa-download"></i> Install App
          </button>
        </nav>
        <small class="site-footer-copy">&copy; 2026 PARSA Refreshments — Jinnah Garden, Islamabad. All rights reserved.</small>
      </div>
    `;
    syncInstallButtons();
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
    renderAccountControl();
  }

  function getGoogleIconSvg(size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink:0;">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"/>
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.07.72-2.44 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.09A11.99 11.99 0 0 0 12 24z"/>
      <path fill="#FBBC05" d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.63H1.28A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.28 5.37l4-3.09z"/>
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.28 6.63l4 3.09c.95-2.85 3.6-4.97 6.72-4.97z"/>
    </svg>`;
  }

  function renderAccountControl() {
    const slot = document.getElementById("header-account-slot");
    if (!slot || !global.ParsaStore) return;

    const prefix = getPrefix();
    const user = global.ParsaStore.getCurrentUser();

    if (!user) {
      slot.innerHTML = `
        <button type="button" class="google-signin-pill" id="btn-header-google-signin" aria-label="Sign in with Google">
          ${getGoogleIconSvg(16)}
          <span class="signin-label-full">Sign in</span>
        </button>
      `;
      const btn = document.getElementById("btn-header-google-signin");
      if (btn) {
        btn.addEventListener("click", async () => {
          btn.disabled = true;
          try {
            const signedUser = await global.ParsaStore.signInWithGoogle();
            if (signedUser) {
              showToast(`Welcome, ${signedUser.displayName || signedUser.email}!`, "", "");
            }
          } catch (err) {
            showToast(err?.message || "Google Sign-In failed.", "", "");
          } finally {
            btn.disabled = false;
          }
        });
      }
      return;
    }

    const firstName = (user.displayName || user.email || "Account").split(" ")[0];
    const avatarUrl = user.photoUrl || "";
    const initial = escapeHtml((firstName[0] || "U").toUpperCase());

    slot.innerHTML = `
      <div class="account-menu-wrap">
        <button type="button" class="account-chip" id="btn-account-menu" aria-haspopup="true" aria-expanded="false">
          ${
            avatarUrl
              ? `<img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(firstName)}" class="account-avatar" referrerpolicy="no-referrer">`
              : `<span class="account-avatar account-avatar-fallback">${initial}</span>`
          }
          <span class="account-chip-name">${escapeHtml(firstName)}</span>
          <i class="fas fa-chevron-down" style="font-size:0.68rem;opacity:0.7;"></i>
        </button>
        <div class="account-dropdown" id="account-dropdown" hidden>
          <div class="account-dropdown-head">
            <strong>${escapeHtml(user.displayName || "PARSA Customer")}</strong>
            <small>${escapeHtml(user.email || "")}</small>
          </div>
          <a href="${prefix}profile.html" class="account-dd-item">
            <i class="fas fa-user-cog"></i> Profile &amp; Addresses
          </a>
          <a href="${prefix}order-status.html" class="account-dd-item">
            <i class="fas fa-receipt"></i> My Orders &amp; Tracking
          </a>
          <button type="button" class="account-dd-item account-dd-signout" id="btn-header-signout">
            <i class="fas fa-sign-out-alt"></i> Sign Out
          </button>
        </div>
      </div>
    `;

    const menuBtn = document.getElementById("btn-account-menu");
    const dropdown = document.getElementById("account-dropdown");
    const signOutBtn = document.getElementById("btn-header-signout");

    menuBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = dropdown.hidden;
      dropdown.hidden = !willOpen;
      menuBtn.setAttribute("aria-expanded", String(willOpen));
    });

    signOutBtn?.addEventListener("click", async () => {
      dropdown.hidden = true;
      await global.ParsaStore.signOutAccount();
      showToast("Signed out of your account.", "", "");
    });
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
      <a class="bn-item ${activePage === "catering" ? "active" : ""}" href="${prefix}catering.html">
        <i class="fas fa-users"></i><span>Catering</span>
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

    const totals = global.ParsaStore.calculateCheckoutTotals("delivery");
    const freeMsg = totals.amountForFreeDelivery > 0
      ? `Add ${global.ParsaStore.formatPKR(totals.amountForFreeDelivery)} more for FREE Delivery`
      : "FREE Delivery Unlocked!";

    bar.innerHTML = `
      <a href="${prefix}cart.html" class="floating-cart-link">
        <div class="fcb-top-row">
          <div class="fcb-left">
            <span class="fcb-count">${totalCount} ${totalCount === 1 ? "Item" : "Items"}</span>
            <span class="fcb-total">${global.ParsaStore.formatPKR(subtotal)}</span>
          </div>
          <div class="fcb-right">
            <span>View Cart &amp; Checkout</span>
            <i class="fas fa-arrow-right"></i>
          </div>
        </div>
        <div class="fcb-progress-wrap">
          <div class="fcb-progress-track">
            <div class="fcb-progress-fill" style="width:${totals.freeProgressPercent}%"></div>
          </div>
          <span class="fcb-progress-text">${totals.amountForFreeDelivery === 0 ? "&#10003; " : ""}${escapeHtml(freeMsg)}</span>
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
    const baseCfg = global.ParsaStore.getUnitConfig(product, "");
    const defaultOption = baseCfg.activeOption;
    const cartKey = global.ParsaStore.getCartKey(product.id, defaultOption);
    const cartItem = cart.find((i) => i.key === cartKey || i.id === product.id);
    const activeOption = cartItem?.plateOption || defaultOption;
    const activeCfg = global.ParsaStore.getUnitConfig(product, activeOption);
    const activeChoice = activeCfg.choices.find((c) => c.key === activeCfg.activeOption);
    const matchingItem = cart.find(
      (i) => i.key === global.ParsaStore.getCartKey(product.id, activeCfg.activeOption)
    );
    const qty = matchingItem ? matchingItem.qty : 0;
    const fav = global.ParsaStore.isFavorite(product.id);
    const outOfStock = product.inStock === false;
    const unitLabelDisplay = activeChoice ? activeChoice.unitSuffix : product.unitLabel;

    return `
      <article class="snack-card ${escapeHtml(product.variant)} ${outOfStock ? "is-sold-out" : ""}" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(activeCfg.activeOption)}">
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
            activeCfg.hasChoices
              ? `
            <div class="plate-size-pills" role="group" aria-label="Select option">
              ${activeCfg.choices
                .map(
                  (c) =>
                    `<button type="button" class="plate-pill ${activeCfg.activeOption === c.key ? "active" : ""}" data-action="plate-select" data-id="${escapeHtml(product.id)}" data-plate-choice="${escapeHtml(c.key)}">${escapeHtml(c.shortLabel)} · Rs ${c.price}</button>`
                )
                .join("")}
            </div>
          `
              : ""
          }

          <div class="snack-card-footer">
            <div class="snack-price-wrap">
              <span class="snack-price" data-card-price="${escapeHtml(product.id)}">PKR ${activeCfg.unitPrice}</span>
              <span class="snack-unit" data-card-unit="${escapeHtml(product.id)}">${escapeHtml(unitLabelDisplay)}</span>
              ${
                activeCfg.isKg
                  ? `<span class="snack-subhint">Min 250g (PKR ${activeCfg.minPrice})</span>`
                  : activeCfg.isDozen
                  ? `<span class="snack-subhint">${activeCfg.activeOption === "half" ? "6 pieces" : "12 pieces"}</span>`
                  : ""
              }
            </div>

            <div class="snack-actions" data-card-actions="${escapeHtml(product.id)}">
              ${renderCardActionControls(product, qty, activeCfg.activeOption)}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCardActionControls(product, qty, sizeOption = "") {
    if (product.inStock === false) {
      return `<button type="button" class="btn-card-disabled" disabled>Unavailable</button>`;
    }
    if (qty > 0) {
      const cfg = global.ParsaStore.getUnitConfig(product, sizeOption);
      const qtyText = cfg.isKg
        ? global.ParsaStore.formatQuantityDisplay(product, qty)
        : String(qty);
      return `
        <div class="inline-stepper" role="group" aria-label="Quantity for ${escapeHtml(product.name)}">
          <button type="button" class="stepper-btn" data-action="dec" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(sizeOption)}" aria-label="Decrease quantity">-</button>
          <span class="stepper-qty">${escapeHtml(qtyText)}</span>
          <button type="button" class="stepper-btn" data-action="inc" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(sizeOption)}" aria-label="Increase quantity">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="btn-add-quick" data-action="add" data-id="${escapeHtml(product.id)}" data-plate="${escapeHtml(sizeOption)}">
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
        const choice = btn.dataset.plateChoice || "";
        const priceCfg = global.ParsaStore.getUnitConfig(product, choice);
        const chosenObj = priceCfg.choices.find((c) => c.key === priceCfg.activeOption);
        const card = btn.closest(".snack-card");
        if (card) {
          card.dataset.plate = priceCfg.activeOption;
          card.querySelectorAll(".plate-pill").forEach((pill) => {
            pill.classList.toggle("active", pill.dataset.plateChoice === priceCfg.activeOption);
          });
          const priceEl = card.querySelector(`[data-card-price="${productId}"]`);
          const unitEl = card.querySelector(`[data-card-unit="${productId}"]`);
          const subhintEl = card.querySelector(".snack-subhint");
          if (priceEl) priceEl.textContent = `PKR ${priceCfg.unitPrice}`;
          if (unitEl && chosenObj) unitEl.textContent = chosenObj.unitSuffix;
          if (subhintEl && priceCfg.isDozen) {
            subhintEl.textContent = priceCfg.activeOption === "half" ? "6 pieces" : "12 pieces";
          }
        }
        refreshGridSteppers(gridElement);
        return;
      }

      const card = btn.closest(".snack-card");
      const rawOption = btn.dataset.plate || card?.dataset.plate || "";
      const resolvedCfg = global.ParsaStore.getUnitConfig(product, rawOption);
      const sizeOption = resolvedCfg.activeOption;
      const cartKey = global.ParsaStore.getCartKey(productId, sizeOption);

      if (action === "add") {
        const added = global.ParsaStore.addToCart(productId, undefined, "", sizeOption);
        const unitMsg = added?.unitText ? ` (${added.unitText})` : "";
        showToast(`Added ${product.name}${unitMsg} to your cart`);
      } else if (action === "inc") {
        global.ParsaStore.stepCartQty(cartKey, 1, sizeOption);
      } else if (action === "dec") {
        global.ParsaStore.stepCartQty(cartKey, -1, sizeOption);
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
      const cfg = global.ParsaStore.getUnitConfig(product, card?.dataset.plate || "");
      const key = global.ParsaStore.getCartKey(id, cfg.activeOption);
      const item = cart.find((i) => i.key === key);
      wrap.innerHTML = renderCardActionControls(product, item ? item.qty : 0, cfg.activeOption);
    });
  }

  global.addEventListener("parsa:cart-updated", syncCartUI);
  global.addEventListener("parsa:auth-changed", renderAccountControl);
  function buildReviewCardHTML(r, { showItems = false } = {}) {
    const stars = "&#9733;".repeat(Math.min(5, Math.max(1, Number(r.rating) || 5)));
    const ownerLikedHtml = r.ownerLiked
      ? `<span class="review-owner-like"><i class="fas fa-heart"></i> Liked by PARSA</span>`
      : "";
    const ownerReplyText = String(r.ownerReply || "").trim();
    const ownerReplyHtml = ownerReplyText
      ? `<div class="review-owner-reply"><div class="review-owner-reply-label"><i class="fas fa-store"></i> PARSA Owner Reply</div><div>${escapeHtml(ownerReplyText)}</div></div>`
      : "";
    const itemsText = showItems ? String(r.itemsSummary || "").trim() : "";
    const itemsHtml = itemsText
      ? `<span class="review-item-badge"><i class="fas fa-shopping-bag"></i> ${escapeHtml(itemsText)}</span>`
      : "";
    const name = String(r.customerName || "Customer").trim();
    const initial = escapeHtml((name[0] || "C").toUpperCase());
    const avatarHtml = r.customerPhotoUrl
      ? `<img src="${escapeHtml(r.customerPhotoUrl)}" alt="${escapeHtml(name)}" class="reviewer-avatar-img" referrerpolicy="no-referrer">`
      : `<span class="reviewer-avatar-fallback">${initial}</span>`;

    return `
      <article class="review-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div class="review-stars" aria-label="${r.rating} out of 5 stars">${stars}</div>
          ${ownerLikedHtml}
        </div>
        ${itemsHtml}
        <p class="review-comment">&ldquo;${escapeHtml(r.comment)}&rdquo;</p>
        ${ownerReplyHtml}
        <div class="review-meta">
          <button type="button" class="reviewer-identity-btn" data-reviewer-order="${escapeHtml(r.orderId || "")}" title="Tap to view verified Google account &amp; order details">
            ${avatarHtml}
            <span class="reviewer-btn-text">
              <strong>${escapeHtml(name)}</strong>
              <small>${escapeHtml(r.areaName || "Islamabad")} &bull; <span class="reviewer-verify-hint">${getGoogleIconSvg(11)} View ID</span></small>
            </span>
          </button>
          <span class="verified-pill"><i class="fas fa-check"></i> Verified</span>
        </div>
      </article>
    `;
  }

  function openReviewerIdentityModal(review) {
    if (!review) return;
    let modal = document.getElementById("parsa-reviewer-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "parsa-reviewer-modal";
      modal.className = "parsa-modal-backdrop";
      modal.hidden = true;
      document.body.appendChild(modal);
    }

    const name = String(review.customerName || "Verified Customer").trim();
    const initial = escapeHtml((name[0] || "C").toUpperCase());
    const avatar = review.customerPhotoUrl
      ? `<img src="${escapeHtml(review.customerPhotoUrl)}" alt="${escapeHtml(name)}" class="reviewer-modal-avatar" referrerpolicy="no-referrer">`
      : `<span class="reviewer-modal-avatar reviewer-modal-avatar-fallback">${initial}</span>`;
    const googleIdDisplay = review.customerGoogleId
      ? review.customerGoogleId
      : review.customerUid
      ? `Verified Google Account (UID: ${String(review.customerUid).slice(0, 8)}...)`
      : "Verified Google Account";
    const dateText = review.createdAt
      ? new Date(review.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })
      : "";

    modal.innerHTML = `
      <div class="parsa-modal-card" role="dialog" aria-modal="true" aria-labelledby="reviewer-modal-title">
        <button type="button" class="parsa-modal-close" id="btn-close-reviewer-modal" aria-label="Close popup">&times;</button>
        <div class="reviewer-modal-head">
          ${avatar}
          <div>
            <div class="reviewer-modal-badge">${getGoogleIconSvg(14)} Google Verified Buyer</div>
            <h3 id="reviewer-modal-title" style="margin:4px 0 2px;">${escapeHtml(name)}</h3>
            <div style="font-size:0.82rem;color:var(--muted);">${escapeHtml(review.areaName || "Islamabad")}${dateText ? ` &bull; ${dateText}` : ""}</div>
          </div>
        </div>
        <div class="reviewer-modal-proof-box">
          <div class="proof-row">
            <span>Google ID</span>
            <strong>${escapeHtml(googleIdDisplay)}</strong>
          </div>
          <div class="proof-row">
            <span>Verified Order</span>
            <strong>#${escapeHtml(review.orderId || "PARSA")}</strong>
          </div>
          ${
            review.customerUid
              ? `<div class="proof-row"><span>Account Reference</span><strong>${escapeHtml(String(review.customerUid).slice(0, 10))}...</strong></div>`
              : ""
          }
          ${
            review.itemsSummary
              ? `<div class="proof-row"><span>Ordered Items</span><strong>${escapeHtml(review.itemsSummary)}</strong></div>`
              : ""
          }
        </div>
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--muted);line-height:1.45;">
          <i class="fas fa-shield-alt" style="color:var(--brand-green);"></i> Only signed-in Google customers whose order was marked Delivered can submit a verified review on PARSA.
        </p>
      </div>
    `;
    modal.hidden = false;

    const close = () => {
      modal.hidden = true;
    };
    document.getElementById("btn-close-reviewer-modal")?.addEventListener("click", close);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) close();
    });
  }

  document.addEventListener("click", (e) => {
    const revBtn = e.target.closest("[data-reviewer-order]");
    if (revBtn && global.ParsaStore?.getReviews) {
      const targetId = revBtn.dataset.reviewerOrder;
      const rev = global.ParsaStore.getReviews().find((r) => String(r.orderId || "") === String(targetId));
      if (rev) openReviewerIdentityModal(rev);
      return;
    }
    const dd = document.getElementById("account-dropdown");
    const wrap = e.target.closest(".account-menu-wrap");
    if (dd && !dd.hidden && !wrap) {
      dd.hidden = true;
      document.getElementById("btn-account-menu")?.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById("parsa-reviewer-modal");
      if (modal && !modal.hidden) modal.hidden = true;
    }
  });
  global.addEventListener("storage", (e) => {
    if (e.key === "parsa_cart_v2") syncCartUI();
  });

  global.addEventListener("parsa:catalog-updated", renderFooter);

  global.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    syncInstallButtons();
  });

  global.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    syncInstallButtons();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registerServiceWorker);
  } else {
    registerServiceWorker();
  }

  global.ParsaUI = {
    escapeHtml,
    showToast,
    getGoogleIconSvg,
    renderHeader,
    renderAccountControl,
    renderShopBanner,
    renderBottomNav,
    renderFloatingCartBar,
    renderFooter,
    promptInstall,
    syncInstallButtons,
    syncCartUI,
    buildProductCardHTML,
    buildReviewCardHTML,
    openReviewerIdentityModal,
    bindProductGridEvents,
    refreshGridSteppers
  };
})(window);
