/**
 * PARSA Refreshments — Shared Catalog Filter & Grid Controller
 * Powers both index.html (Best Sellers) and menu.html (Full Menu) with unified
 * category filtering + live search + quick Add/Stepper controls.
 */

(function (global) {
  function initCatalogPage({ gridId, onlyBestSellers = false, showFullDescToggle = false }) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    const searchInput = document.getElementById("searchInput");
    const searchForm = document.getElementById("searchForm");
    const searchClear = document.getElementById("searchClear");
    const emptyState = document.getElementById("catalog-empty");
    const categoryButtons = Array.from(document.querySelectorAll(".category-btn"));

    let activeCategory = "all";
    let searchQuery = "";

    function matches(product) {
      const catOk =
        activeCategory === "all" ||
        (Array.isArray(product.categories) && product.categories.includes(activeCategory));

      if (!catOk) return false;
      if (!searchQuery) return true;

      const haystack = [
        product.name,
        product.urduName,
        product.shortDesc,
        product.description,
        (product.categories || []).join(" "),
        String(product.price)
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(searchQuery);
    }

    function render() {
      const allProducts = global.ParsaStore.getProducts({ onlyBestSellers });
      const filtered = allProducts.filter(matches);

      if (filtered.length === 0) {
        grid.innerHTML = "";
        if (emptyState) emptyState.hidden = false;
      } else {
        if (emptyState) emptyState.hidden = true;
        grid.innerHTML = filtered
          .map((product) => global.ParsaUI.buildProductCardHTML(product, { showFullDescToggle }))
          .join("");
      }
    }

    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category || "all";
        categoryButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render();
      });
    });

    if (searchInput) {
      let debounceTimer = null;
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        if (searchClear) searchClear.hidden = !searchQuery;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(render, 120);
      });

      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          searchInput.value = "";
          searchQuery = "";
          if (searchClear) searchClear.hidden = true;
          render();
        }
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        searchClear.hidden = true;
        render();
        searchInput.focus();
      });
    }

    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        render();
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    global.ParsaUI.bindProductGridEvents(grid);
    global.addEventListener("parsa:cart-updated", () => global.ParsaUI.refreshGridSteppers(grid));
    global.addEventListener("parsa:catalog-updated", render);

    render();
  }

  global.ParsaCatalogPage = { init: initCatalogPage };
})(window);
