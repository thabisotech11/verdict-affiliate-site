/* ==========================================================================
   VERDICT — main.js
   Vanilla JS only. Handles: mobile nav, search panel + frontend search,
   filter chips, and lazy-load fallback.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------- Mobile navigation ---------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navPrimary = document.querySelector(".nav-primary");

  if (navToggle && navPrimary) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navPrimary.setAttribute("data-open", String(!isOpen));
      document.body.style.overflow = !isOpen ? "hidden" : "";
    });

    // Close mobile nav when a link is clicked
    navPrimary.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navPrimary.setAttribute("data-open", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------------- Search panel ---------------- */
  const searchToggle = document.querySelector(".search-toggle");
  const searchPanel = document.querySelector(".search-panel");
  const searchClose = document.querySelector(".search-close");
  const searchInput = document.querySelector("#searchInput");
  const searchResults = document.querySelector("#searchResults");
  const searchForm = document.querySelector("#searchForm");

  function openSearch() {
    if (!searchPanel) return;
    searchPanel.setAttribute("data-open", "true");
    document.body.style.overflow = "hidden";
    setTimeout(() => searchInput && searchInput.focus(), 50);
  }

  function closeSearch() {
    if (!searchPanel) return;
    searchPanel.setAttribute("data-open", "false");
    document.body.style.overflow = "";
  }

  if (searchToggle) searchToggle.addEventListener("click", openSearch);
  if (searchClose) searchClose.addEventListener("click", closeSearch);
  if (searchPanel) {
    searchPanel.addEventListener("click", (e) => {
      if (e.target === searchPanel) closeSearch();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSearch();
  });

  /**
   * Minimal client-side search index.
   * In production, replace this array with data generated from your
   * products / categories / blog content (e.g. a build-time JSON file).
   */
  const SEARCH_INDEX = [
    { type: "Product", title: "AI Writing Assistant Pro", url: "product/product-1.html", tags: "ai writing content assistant" },
    { type: "Product", title: "CloudSuite Business Manager", url: "product/product-2.html", tags: "software business management" },
    { type: "Product", title: "GrowthMail Email Platform", url: "product/product-3.html", tags: "marketing email newsletter" },
    { type: "Category", title: "AI Tools", url: "categories.html#ai-tools", tags: "ai tools automation" },
    { type: "Category", title: "Marketing", url: "categories.html#marketing", tags: "marketing ads email" },
    { type: "Category", title: "Finance", url: "categories.html#finance", tags: "finance budgeting invoicing" },
    { type: "Blog", title: "Best AI Tools for Small Businesses", url: "blog.html#ai-small-business", tags: "ai small business tools" },
    { type: "Blog", title: "How Affiliate Marketing Works", url: "blog.html#how-affiliate-marketing-works", tags: "affiliate marketing guide" },
  ];

  function renderResults(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();

    if (!q) {
      searchResults.innerHTML = "";
      return;
    }

    const matches = SEARCH_INDEX.filter((item) =>
      (item.title + " " + item.tags).toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `<p class="search-empty">No results for &ldquo;${escapeHtml(query)}&rdquo;. Try a different keyword like &ldquo;AI&rdquo; or &ldquo;marketing.&rdquo;</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (item) => `
        <div class="search-result-item">
          <a href="${item.url}">
            <span>${escapeHtml(item.title)}</span>
            <span class="tag">${escapeHtml(item.type)}</span>
          </a>
        </div>`
      )
      .join("");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => renderResults(e.target.value));
  }
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      renderResults(searchInput.value);
    });
  }

  /* ---------------- Filter chips (products / categories pages) ---------------- */
  const filterBar = document.querySelector("[data-filter-bar]");
  if (filterBar) {
    const chips = filterBar.querySelectorAll(".filter-chip");
    const items = document.querySelectorAll("[data-filter-item]");

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        const filter = chip.getAttribute("data-filter");

        items.forEach((item) => {
          const cats = (item.getAttribute("data-categories") || "").split(",");
          const show = filter === "all" || cats.includes(filter);
          item.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------------- Header shadow on scroll ---------------- */
  const header = document.querySelector(".site-header");
  if (header) {
    let lastY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        header.style.boxShadow = y > 8 ? "0 2px 16px rgba(12,18,32,0.06)" : "none";
        lastY = y;
      },
      { passive: true }
    );
  }
})();
