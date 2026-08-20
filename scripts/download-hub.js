/**
 * PX KABEL — Documentation & CPR DoP Download Center Controller
 * Fast searchable and filterable hub for Declarations of Performance, TDS, and TÜV Certificates.
 */
(() => {
  /** Escapes untrusted values before they reach innerHTML. */
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const getDocIcon = (type) => {
    const t = String(type || "").toLowerCase();
    if (t.includes("dop") || t.includes("cpr")) {
      // Apple SF-Style Shield with Checkmark (CPR DoP)
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <polyline points="9 12 11 14 15 10"></polyline>
      </svg>`;
    }
    if (t.includes("cert") || t.includes("certyfikat")) {
      // Apple SF-Style Quality Ribbon Seal (TÜV / VDE)
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="6"></circle>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
      </svg>`;
    }
    // Apple SF-Style Technical Spec Document (TDS)
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="8" y1="13" x2="16" y2="13"></line>
      <line x1="8" y1="17" x2="13" y2="17"></line>
    </svg>`;
  };

  const PX_DOWNLOAD_HUB = {
    docs: [],
    activeFilter: "Wszystkie",
    searchQuery: "",

    init() {
      const data = window.PX_DATA || {};
      this.docs = data.DOCUMENTS_DATA || [];
      this.bindEvents();
      this.render();
    },

    bindEvents() {
      const container = document.getElementById("px-documentation-hub");
      if (!container) return;

      // Filter chips
      const filterBtns = container.querySelectorAll("[data-doc-filter]");
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          filterBtns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          this.activeFilter = btn.getAttribute("data-doc-filter") || "Wszystkie";
          this.render();
        });
      });

      // Search input
      const searchInput = document.getElementById("doc-search-input");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          this.searchQuery = e.target.value.toLowerCase().trim();
          this.render();
        });
      }
    },

    render() {
      const listEl = document.getElementById("px-docs-list");
      if (!listEl) return;

      const filtered = this.docs.filter((doc) => {
        const matchesFilter = this.activeFilter === "Wszystkie" || doc.type.toLowerCase().includes(this.activeFilter.toLowerCase());
        const matchesSearch = !this.searchQuery ||
          doc.title.toLowerCase().includes(this.searchQuery) ||
          doc.norm.toLowerCase().includes(this.searchQuery) ||
          doc.cprClass.toLowerCase().includes(this.searchQuery) ||
          doc.certBody.toLowerCase().includes(this.searchQuery);
        return matchesFilter && matchesSearch;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = `
          <div class="px-doc-empty-state">
            <span class="px-doc-empty-icon">📂</span>
            <div style="font-size:16px;font-weight:600;color:#f5f5f7">Brak dokumentów spełniających kryteria</div>
            <div style="font-size:13px;color:#949499">Spróbuj zmienić filtr lub wpisać inną frazę (np. "H1Z2Z2-K", "CPR", "TÜV").</div>
          </div>
        `;
        return;
      }

      listEl.innerHTML = filtered.map((doc) => `
        <div class="px-doc-card" data-reveal="1">
          <div class="px-doc-card-icon" aria-hidden="true">
            ${getDocIcon(doc.type)}
          </div>
          <div class="px-doc-card-body">
            <div class="px-doc-card-badges">
              <span class="px-doc-badge-type">${esc(doc.type)}</span>
              <span class="px-doc-badge-norm">${esc(doc.norm)}</span>
            </div>
            <h3 class="px-doc-card-title">${esc(doc.title)}</h3>
            <div class="px-doc-card-meta">
              <span>Jednostka: <strong>${esc(doc.certBody)}</strong></span>
              <span>Klasa / Parametr: <strong>${esc(doc.cprClass)}</strong></span>
              <span>Format: <strong>${esc(doc.format)} (${esc(doc.fileSize)})</strong></span>
            </div>
          </div>
          <button type="button" class="px-doc-download-btn" data-doc-download="${esc(doc.id)}"
            aria-label="${doc.href ? `Pobierz plik: ${esc(doc.title)}` : `Poproś o dokument: ${esc(doc.title)}`}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>${doc.href ? "Pobierz PDF" : "Poproś o dokument"}</span>
          </button>
        </div>
      `).join("");

      // Bind download buttons
      const dlBtns = listEl.querySelectorAll("[data-doc-download]");
      dlBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const docId = btn.getAttribute("data-doc-download");
          const found = this.docs.find((d) => d.id === docId);
          this.requestDocument(found || { title: "Dokumentacja techniczna PX Kabel" });
        });
      });
    },

    /**
     * Requests a document.
     *
     * A Declaration of Performance is a legally binding document under CPR 305/2011 /
     * PN-EN 50575 and may only ever be served as the genuine file issued by the notified
     * body. This function therefore NEVER fabricates one: if `doc.href` points at a real
     * asset we hand that file over, otherwise we route the visitor to the RFQ form with
     * the request pre-filled and say plainly that the document is sent on request.
     */
    requestDocument(doc) {
      if (doc && doc.href) {
        const a = document.createElement("a");
        a.href = doc.href;
        a.download = "";
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        a.remove();
        this.showToast("Pobieranie rozpoczęte", `${doc.title} (${doc.format || "PDF"})`);
        return;
      }

      this.prefillRfqWithDocument(doc);
      this.showToast(
        "Dokument wysyłamy na żądanie",
        "Przenieśliśmy Cię do formularza — potwierdź dane, a odeślemy oryginał."
      );
    },

    /**
     * Drops the document request into the RFQ message field and moves focus there,
     * so the visitor lands on a form that already knows what they asked for.
     */
    prefillRfqWithDocument(doc) {
      const message = document.getElementById("contact-message");
      const title = (doc && doc.title) || "dokumentacja techniczna";
      const norm = doc && doc.norm ? ` (${doc.norm})` : "";

      if (message) {
        const line = `Proszę o przesłanie dokumentu: ${title}${norm}.`;
        message.value = message.value.trim() ? `${message.value.trim()}\n${line}` : line;
      }

      const contact = document.getElementById("contact");
      if (contact) {
        contact.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (message) {
        setTimeout(() => {
          message.focus({ preventScroll: true });
        }, 500);
      }
    },

    showToast(title, desc) {
      const toast = document.createElement("div");
      toast.className = "px-download-toast";

      const icon = document.createElement("div");
      icon.className = "px-download-toast-icon";
      icon.textContent = "✓";

      const content = document.createElement("div");
      content.className = "px-download-toast-content";

      const titleEl = document.createElement("div");
      titleEl.className = "px-download-toast-title";
      titleEl.textContent = title;

      const descEl = document.createElement("div");
      descEl.className = "px-download-toast-desc";
      descEl.textContent = desc;

      content.append(titleEl, descEl);
      toast.append(icon, content);
      document.body.appendChild(toast);

      setTimeout(() => {
        toast.classList.add("is-visible");
      }, 20);

      setTimeout(() => {
        toast.classList.remove("is-visible");
        setTimeout(() => toast.remove(), 400);
      }, 3500);
    }
  };

  window.PX_DOWNLOAD_HUB = PX_DOWNLOAD_HUB;
})();
