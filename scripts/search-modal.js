/**
 * PX KABEL — Global Search Modal System (Ctrl+K / Cmd+K)
 * Real-time unified search across 12 product lines, CPR DoP technical documentation, and FAQ.
 */
(() => {
  /** Escapes untrusted values before they reach innerHTML. */
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const PX_SEARCH_MODAL = {
    dialog: null,
    input: null,
    resultsList: null,

    init() {
      this.dialog = document.getElementById("px-search-dialog");
      this.input = document.getElementById("px-search-dialog-input");
      this.resultsList = document.getElementById("px-search-results");

      if (!this.dialog) return;

      this.bindTriggers();
      this.bindKeyboard();
      this.bindResultNavigation();
    },

    bindTriggers() {
      // Header search buttons
      const searchBtns = document.querySelectorAll("[data-open-search]");
      searchBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          this.open();
        });
      });

      // Close button
      const closeBtn = document.getElementById("px-search-dialog-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
          e.preventDefault();
          this.close();
        });
      }

      // Backdrop click closes dialog
      this.dialog.addEventListener("click", (e) => {
        const rect = this.dialog.getBoundingClientRect();
        const isInDialog = (
          rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
          rect.left <= e.clientX && e.clientX <= rect.left + rect.width
        );
        if (!isInDialog) {
          this.close();
        }
      });

      // Live search input
      if (this.input) {
        this.input.addEventListener("input", (e) => {
          const query = e.target.value.toLowerCase().trim();
          this.renderResults(query);
        });
      }
    },

    /**
     * Single delegated handler for every result link, so the markup needs no
     * inline onclick attributes and the page stays compatible with a strict CSP.
     */
    bindResultNavigation() {
      if (!this.resultsList) return;
      this.resultsList.addEventListener("click", (e) => {
        if (e.target.closest(".px-search-result-item, .px-search-no-results a")) {
          this.close();
        }
      });
    },

    bindKeyboard() {
      window.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          if (this.dialog.open) {
            this.close();
          } else {
            this.open();
          }
        } else if (e.key === "Escape" && this.dialog?.open) {
          this.close();
        }
      });
    },

    open() {
      if (!this.dialog) return;
      if (typeof this.dialog.showModal === "function") {
        this.dialog.showModal();
      } else {
        this.dialog.setAttribute("open", "true");
      }
      document.body.classList.add("px-modal-open");
      if (this.input) {
        this.input.value = "";
        this.input.focus();
        this.renderResults("");
      }
    },

    close() {
      if (!this.dialog) return;
      if (typeof this.dialog.close === "function") {
        this.dialog.close();
      } else {
        this.dialog.removeAttribute("open");
      }
      document.body.classList.remove("px-modal-open");
    },

    renderResults(query) {
      if (!this.resultsList) return;
      const data = window.PX_DATA || {};
      const products = data.ALL_PRODUCTS || [];
      const docs = data.DOCUMENTS_DATA || [];
      const faqs = data.FAQ_DATA || [];

      if (!query) {
        // Show popular quick suggestions
        this.resultsList.innerHTML = `
          <div class="px-search-section-title">Popularne wyszukiwania</div>
          <div class="px-search-quick-tags">
            <button type="button" class="px-search-tag" data-set-query="H1Z2Z2-K">Kable solarne H1Z2Z2-K</button>
            <button type="button" class="px-search-tag" data-set-query="SWA">Kable pancerne SWA</button>
            <button type="button" class="px-search-tag" data-set-query="N2XH">Bezhalogenowe N2XH (CPR)</button>
            <button type="button" class="px-search-tag" data-set-query="Średnie Napięcie">Średnie napięcie 20kV</button>
            <button type="button" class="px-search-tag" data-set-query="DoP">Deklaracje DoP CPR</button>
          </div>
        `;
        const tagBtns = this.resultsList.querySelectorAll("[data-set-query]");
        tagBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            const q = btn.getAttribute("data-set-query");
            if (this.input) {
              this.input.value = q;
              this.renderResults(q.toLowerCase());
            }
          });
        });
        return;
      }

      // Filter products
      const matchingProducts = products.filter((p) =>
        p.name.toLowerCase().includes(query) ||
        p.cat.toLowerCase().includes(query) ||
        p.spec.toLowerCase().includes(query) ||
        p.norm.toLowerCase().includes(query)
      );

      // Filter docs
      const matchingDocs = docs.filter((d) =>
        d.title.toLowerCase().includes(query) ||
        d.norm.toLowerCase().includes(query) ||
        d.type.toLowerCase().includes(query)
      );

      // Filter FAQs
      const matchingFaqs = faqs.filter((f) =>
        f.q.toLowerCase().includes(query) ||
        f.a.toLowerCase().includes(query)
      );

      const totalMatches = matchingProducts.length + matchingDocs.length + matchingFaqs.length;

      if (totalMatches === 0) {
        this.resultsList.innerHTML = `
          <div class="px-search-no-results">
            <div style="font-size:16px;font-weight:600;color:#f5f5f7">Brak wyników dla: „${esc(query)}”</div>
            <div style="font-size:13px;color:#949499;margin-top:4px">Sprawdź pisownię lub zapytaj bezpośrednio naszego inżyniera sprzedaży: <a href="#contact" style="color:#2997ff">Formularz RFQ ›</a></div>
          </div>
        `;
        return;
      }

      let html = "";

      if (matchingProducts.length > 0) {
        html += `<div class="px-search-section-title">Kable i Asortyment (${matchingProducts.length})</div>`;
        matchingProducts.forEach((p) => {
          html += `
            <a href="#products" class="px-search-result-item">
              <div class="px-search-item-badge">${esc(p.cat)}</div>
              <div class="px-search-item-title">${esc(p.name)}</div>
              <div class="px-search-item-meta">${esc(p.spec)} · ${esc(p.norm)}</div>
            </a>
          `;
        });
      }

      if (matchingDocs.length > 0) {
        html += `<div class="px-search-section-title">Dokumentacja & Certyfikaty DoP (${matchingDocs.length})</div>`;
        matchingDocs.forEach((d) => {
          html += `
            <a href="#documentation" class="px-search-result-item">
              <div class="px-search-item-badge" style="color:#30d158;background:rgba(48,209,88,0.1)">${esc(d.type)}</div>
              <div class="px-search-item-title">${esc(d.title)}</div>
              <div class="px-search-item-meta">${esc(d.norm)} · ${esc(d.certBody)} (${esc(d.fileSize)})</div>
            </a>
          `;
        });
      }

      if (matchingFaqs.length > 0) {
        html += `<div class="px-search-section-title">Często Zadawane Pytania (${matchingFaqs.length})</div>`;
        matchingFaqs.forEach((f) => {
          html += `
            <a href="#faq" class="px-search-result-item">
              <div class="px-search-item-badge" style="color:#bf5af2;background:rgba(191,90,242,0.1)">FAQ</div>
              <div class="px-search-item-title">${esc(f.q)}</div>
              <div class="px-search-item-meta">${esc(f.a.slice(0, 110))}...</div>
            </a>
          `;
        });
      }

      this.resultsList.innerHTML = html;
    }
  };

  window.PX_SEARCH_MODAL = PX_SEARCH_MODAL;
})();
